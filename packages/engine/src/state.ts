// Tillståndet och hur en händelse ändrar det. Allt är deterministiskt: spelomgången återskapas genom att
// köra om händelseloggen mot samma innehållsversion. Det gör en provbedömning möjlig att återge i efterhand.
import { recommend, svarighetFor, tillgangligt } from "./assess.ts";
import { RULES_VERSION } from "./versions.ts";
import {
  PLAYER,
  type Choice,
  type Compose,
  type Course,
  type Ctx,
  type Effect,
  type GameEvent,
  type Level,
  type ObsSpec,
  type Outcome,
  type Quest,
  type Scene,
  type Offer,
  type Utforskning,
  type WorldState,
} from "./types.ts";

export type EngineErrorCode =
  "STALE" | "UNAVAILABLE" | "INVALID" | "FINISHED" | "NO_UNDO" | "NO_HINT" | "VERSION";

export class EngineError extends Error {
  constructor(
    readonly code: EngineErrorCode,
    message: string,
  ) {
    super(`${code}: ${message}`);
  }
}

/** Tillståndet och ögonblicksbilderna före varje val, så att ett omval i övning kan återställa läget. */
export interface Game {
  state: WorldState;
  stack: WorldState[];
}

/**
 * Historiken växer med varje val och ändras aldrig i efterhand: nya poster läggs till, och en post som ersätts
 * byts mot en ny. Den delas därför mellan lägen i stället för att kopieras, så att ett val kostar lika mycket i
 * början som efter tvåhundra val. Resten av läget är litet och kopieras helt.
 */
const DELAD_HISTORIK = ["log", "observations", "trustLog", "knownLog", "utforskningar"] as const;

function clone(v: WorldState): WorldState {
  const { utforskar, ...rest } = v;
  const delat: Partial<WorldState> = {};
  for (const k of DELAD_HISTORIK) {
    (delat as Record<string, unknown>)[k] = rest[k];
    delete (rest as Partial<WorldState>)[k];
  }
  // structuredClone är över dubbelt så snabb som en JSON-rundtur. Läget innehåller bara data.
  const kopia = structuredClone(rest) as WorldState;
  for (const k of DELAD_HISTORIK) {
    const lista = delat[k] as unknown[] | undefined;
    if (lista !== undefined) (kopia as unknown as Record<string, unknown>)[k] = lista.slice();
  }
  // Läget före ett utforskande omspel ändras aldrig. Det kopieras när omspelet avslutas.
  if (utforskar) kopia.utforskar = { case: utforskar.case, fore: utforskar.fore };
  return kopia;
}

export function sceneOf(course: Course, id: string): Scene {
  const s = course.scenes[id];
  if (!s) throw new EngineError("INVALID", `Scenen ${id} finns inte.`);
  return s;
}

export function ctx(course: Course, s: WorldState): Ctx {
  const scene = course.scenes[s.scene];
  return {
    s,
    clock: s.clock,
    mode: scene?.mode ?? "ovning",
    flag: (k) => s.flags[k],
    is: (k) => Boolean(s.flags[k]),
    num: (k) => {
      const v = s.flags[k];
      return typeof v === "number" ? v : 0;
    },
    knows: (who, fact) => (s.known[who] ?? []).includes(fact),
    trust: (who) => s.trust[who] ?? 0,
    promise: (id) => s.promises.find((p) => p.id === id),
    visited: (id) => s.visited.includes(id),
    attempt: () => s.attempts[scene?.case ?? ""] ?? 1,
    svarighet: () => s.caseLevel?.[scene?.case ?? ""] ?? "normal",
    time: (min) => course.clockLabel(min ?? s.clock),
  };
}

/** Personerna får veta något. Returnerar vilka som inte visste det förut. */
function learn(s: WorldState, who: string[], fact: string): string[] {
  const nya: string[] = [];
  for (const w of who) {
    const list = (s.known[w] ??= []);
    if (!list.includes(fact)) {
      list.push(fact);
      nya.push(w);
      s.knownLog.push({ seq: s.seq, scene: s.scene, who: w, fact });
      if (w === PLAYER) s.factScene[fact] = s.scene;
    }
  }
  return nya;
}

/** Nyckel för "personen lärde sig faktan i det här fallet". */
const lard = (who: string, fact: string) => `${who}|${fact}`;

/** Det aktuella fallets register över vad det ändrat. Knutpunkten räknas inte som ett fall. */
function track(course: Course, s: WorldState) {
  const c = course.scenes[s.scene]?.case;
  if (!c || c === "knut") return undefined;
  return (s.caseState[c] ??= { flags: [], facts: [], promises: [], scheduled: [] });
}

function remember(list: string[] | undefined, v: string): void {
  if (list && !list.includes(v)) list.push(v);
}

/**
 * Börjar om ett fall: tar bort det fallet ändrat och räknar upp försöket. Det nya försöket ersätter det gamla,
 * också i berättelsen: förtroendet som det förra försöket ändrade räknas tillbaka, och det personerna lärde sig
 * då glöms. Historiken behåller det gamla försöket, märkt som ersatt. Läsningen ligger kvar.
 */
function restart(course: Course, s: WorldState, caseId: string): void {
  const sceneIds = new Set(
    Object.values(course.scenes)
      .filter((x) => x.case === caseId)
      .map((x) => x.id),
  );
  // Posterna byts mot nya i stället för att ändras: historiken delas med tidigare lägen.
  s.trustLog = s.trustLog.map((x) => {
    if (x.ersatt || !sceneIds.has(x.scene)) return x;
    s.trust[x.who] = (s.trust[x.who] ?? 0) - x.d;
    return { ...x, ersatt: true };
  });
  s.log = s.log.map((l) => (sceneIds.has(l.scene) && !l.ersatt ? { ...l, ersatt: true } : l));
  s.knownLog = s.knownLog.filter((x) => !sceneIds.has(x.scene));
  const st = s.caseState[caseId];
  if (st) {
    for (const k of st.flags) delete s.flags[k];
    // Bara det som lärdes i fallet tas bort. Det personerna visste innan ligger kvar.
    for (const k of st.facts) {
      const [w = "", f = ""] = k.split("|");
      s.known[w] = (s.known[w] ?? []).filter((x) => x !== f);
      if (w === PLAYER) delete s.factScene[f];
    }
    s.promises = s.promises.filter((p) => !st.promises.includes(p.id));
    s.scheduled = s.scheduled.filter((x) => !st.scheduled.includes(x.id));
  }
  delete s.caseState[caseId];
  // Svårigheten bestäms på nytt när fallet börjar om, utifrån allt spelaren visat sedan dess.
  delete s.caseLevel[caseId];
  s.utmaningsfall = (s.utmaningsfall ?? []).filter((c) => c !== caseId);
  if (s.utmaningsfall.length === 0) delete s.utmaningsfall;
  const scenes = new Set(
    Object.values(course.scenes)
      .filter((x) => x.case === caseId)
      .map((x) => x.id),
  );
  s.visited = s.visited.filter((id) => !scenes.has(id));
  s.supported = s.supported.filter((id) => !scenes.has(id));
  s.attempts[caseId] = (s.attempts[caseId] ?? 1) + 1;
}

function applyEffect(course: Course, s: WorldState, e: Effect): void {
  const st = e.t === "restart" ? undefined : track(course, s);
  switch (e.t) {
    case "restart":
      restart(course, s, e.case);
      if (e.reserv) s.reservprov = { ...(s.reservprov ?? {}), [e.case]: s.attempts[e.case]! };
      return;
    case "pausa": {
      const sc = course.scenes[s.scene];
      if (sc) s.pausade = [...(s.pausade ?? []), { case: sc.case, scene: sc.id, clock: s.clock, seq: s.seq }];
      return;
    }
    case "fortsatt": {
      const p = (s.pausade ?? []).find((x) => x.case === e.case);
      if (!p) return;
      s.pausade = (s.pausade ?? []).filter((x) => x.case !== e.case);
      s.clock = p.clock;
      return;
    }
    case "utforska": {
      const fore = clone(s);
      delete fore.utforskar;
      s.utforskar = { case: e.case, fore };
      restart(course, s, e.case);
      return;
    }
    case "set":
      s.flags[e.k] = e.v;
      remember(st?.flags, e.k);
      return;
    case "add": {
      const v = s.flags[e.k];
      s.flags[e.k] = (typeof v === "number" ? v : 0) + e.d;
      remember(st?.flags, e.k);
      return;
    }
    case "learn":
      for (const w of learn(s, e.who, e.fact)) remember(st?.facts, lard(w, e.fact));
      return;
    case "promise":
      // Samma löfte kan inte ges två gånger. Ett omladdat val skapar alltså inte två åtaganden.
      if (s.promises.some((p) => p.id === e.id)) return;
      s.promises.push({ id: e.id, to: e.to, what: e.what, due: e.due, made: s.clock, status: "open" });
      for (const w of learn(s, [PLAYER, ...e.to], `lofte:${e.id}`))
        remember(st?.facts, lard(w, `lofte:${e.id}`));
      remember(st?.promises, e.id);
      // Löftet hör till fallet: att det hölls eller bröts glöms också när fallet görs om.
      for (const w of [PLAYER, ...e.to])
        for (const f of [`hallet:${e.id}`, `brutet:${e.id}`]) remember(st?.facts, lard(w, f));
      remember(st?.flags, `brutet:${e.id}`);
      s.log.push({ seq: s.seq, clock: s.clock, scene: s.scene, kind: "lofte", text: `Du lovade: ${e.what}` });
      return;
    case "keep": {
      const p = s.promises.find((x) => x.id === e.id);
      if (p && p.status === "open") {
        p.status = "kept";
        learn(s, [PLAYER, ...p.to], `hallet:${e.id}`);
      }
      return;
    }
    case "trust": {
      s.trust[e.who] = (s.trust[e.who] ?? 0) + e.d;
      if (e.d === 0) return;
      // Vilka som talade i scenen när förtroendet ändrades. Ett samband, inte nödvändigtvis en orsak.
      const scene = course.scenes[s.scene];
      const present = scene
        ? [...new Set(scene.body(ctx(course, s)).flatMap((p) => (p.who && p.who !== e.who ? [p.who] : [])))]
        : [];
      s.trustLog.push({
        seq: s.seq,
        clock: s.clock,
        scene: s.scene,
        who: e.who,
        d: e.d,
        present,
        ...(e.why ? { why: e.why } : {}),
        ...(e.refs?.length ? { refs: e.refs } : {}),
      });
      return;
    }
    case "schedule":
      if (!s.scheduled.some((x) => x.id === e.id))
        s.scheduled.push({ id: e.id, at: e.at, set: e.set, done: false });
      remember(st?.scheduled, e.id);
      remember(st?.flags, e.set);
      return;
    case "log":
      s.log.push({ seq: s.seq, clock: s.clock, scene: s.scene, kind: "folj", text: e.text });
      return;
  }
}

/** Löften som passerat sin tid förfaller, och fördröjda följder som nått sin tid inträffar. */
function settle(course: Course, s: WorldState): void {
  for (const p of s.promises) {
    if (p.status === "open" && s.clock > p.due) {
      p.status = "broken";
      s.flags[`brutet:${p.id}`] = true;
      learn(s, [PLAYER, ...p.to], `brutet:${p.id}`);
      s.log.push({
        seq: s.seq,
        clock: p.due,
        scene: s.scene,
        kind: "folj",
        text: `Löftet förföll ${course.clockLabel(p.due)}: ${p.what}`,
      });
    }
  }
  for (const x of s.scheduled) {
    if (!x.done && s.clock >= x.at) {
      x.done = true;
      s.flags[x.set] = true;
    }
  }
}

/**
 * Ett utforskande omspel är klart: det som hände sparas som en jämförelse, och resten av tillståndet blir som
 * före omspelet. Förtroende, minnen och bedömning är oförändrade. Utforskandet räknas för medaljerna för
 * utforskande, som uppmärksammar handlingen.
 */
function avslutaUtforskning(course: Course, s: WorldState): void {
  const u = s.utforskar;
  if (!u) return;
  const f = clone(u.fore);
  const sammanfattning: Utforskning = {
    case: u.case,
    seq: s.seq,
    observations: s.observations.slice(f.observations.length),
    log: s.log.slice(f.log.length).filter((l) => l.kind === "val"),
    trust: s.trustLog
      .slice(f.trustLog.length)
      .map((x) => ({ who: x.who, d: x.d, why: x.why, scene: x.scene })),
  };
  const behall = { seq: s.seq, opened: s.opened, retries: s.retries };
  for (const k of Object.keys(s) as (keyof WorldState)[]) delete s[k];
  Object.assign(s, f, behall);
  s.utforskningar = [...(f.utforskningar ?? []), sammanfattning];
  s.log.push({
    seq: s.seq,
    clock: s.clock,
    scene: "knut",
    kind: "folj",
    text: `Du provade en annan väg i ${course.cases?.[u.case]?.title ?? u.case}. Det räknades inte i bedömningen och ändrade inga relationer.`,
  });
}

function enter(course: Course, s: WorldState, id: string): void {
  const scene = sceneOf(course, id);
  if (scene.knot && s.utforskar) avslutaUtforskning(course, s);
  s.scene = id;
  if (scene.case !== "knut" && !(scene.case in s.caseLevel)) {
    // Utmaningsläget som spelaren valt går före anpassningen.
    s.caseLevel[scene.case] = s.utmaning ? "utmaning" : svarighetFor(course, s);
    if (s.utmaning && !s.utforskar) s.utmaningsfall = [...new Set([...(s.utmaningsfall ?? []), scene.case])];
  }
  if (scene.setClock !== undefined && (scene.freshCase || scene.setClock > s.clock)) s.clock = scene.setClock;
  if (!s.visited.includes(id)) s.visited.push(id);
  settle(course, s);
  for (const e of scene.onEnter?.(ctx(course, s)) ?? []) applyEffect(course, s, e);
  // Personer som talar i scenen har spelaren mött. Perspektivscener räknas inte: där är det någon annan som ser.
  if (!scene.perspective && !scene.knot) {
    const mott = new Set(s.mott ?? []);
    for (const p of scene.body(ctx(course, s))) if (p.who && p.who !== PLAYER) mott.add(p.who);
    s.mott = [...mott];
  }
  if (scene.end) s.finished = true;
}

export function newGame(course: Course, start: string = course.startScene): Game {
  const s: WorldState = {
    course: course.id,
    version: course.version,
    scene: start,
    clock: course.startClock,
    flags: {},
    known: {},
    trust: {},
    promises: [],
    scheduled: [],
    observations: [],
    log: [],
    supported: [],
    visited: [],
    factScene: {},
    opened: [],
    retries: 0,
    attempts: {},
    caseState: {},
    trustLog: [],
    caseLevel: {},
    efterarbete: {},
    knownLog: [],
    seq: 0,
    finished: false,
  };
  enter(course, s, start);
  return { state: s, stack: [] };
}

/** Spelaren har mött personen: hen har talat i en scen spelaren varit i, eller förtroendet har ändrats. */
export function harMott(s: WorldState, who: string): boolean {
  return (s.mott ?? []).includes(who) || who in s.trust || s.trustLog.some((t) => t.who === who);
}

/** Sidouppdrag som går att ta nu: villkoret uppfyllt och uppdraget inte påbörjat. */
export function openQuests(course: Course, s: WorldState): Quest[] {
  const c = ctx(course, s);
  // Ett sidouppdrag med en person erbjuds bara när spelaren har mött personen.
  return (course.quests ?? []).filter((q) => !s.visited.includes(q.scene) && harMott(s, q.who) && q.when(c));
}

/** Valen vid en knutpunkt byggs av anpassningen. Sidouppdrag kommer efter förslagen och är frivilliga. */
/**
 * Det spelaren får välja själv i kursbanken: övningar, kapitel, perspektiv och repetitioner som är öppna och
 * inte redan påbörjade. Prov och likvärdiga uppgifter erbjuds bara av anpassningen, när de passar, så att ett
 * prov mäter det det ska. Ett erbjudande med "efter" öppnas när det fallet spelats.
 */
export function valbara(course: Course, s: WorldState): Offer[] {
  const spelat = (c?: string) => !c || s.visited.some((id) => course.scenes[id]?.case === c);
  return course.offers.filter(
    (o) =>
      ["ovning", "kapitel", "perspektiv", "repetition"].includes(o.kind) &&
      !s.visited.includes(o.scene) &&
      spelat(o.efter) &&
      tillgangligt(course, s, o),
  );
}

function knotChoices(course: Course, s: WorldState): Choice[] {
  const recs = recommend(course, s);
  const main: Choice[] =
    recs.length === 0
      ? [
          {
            id: "avsluta",
            label: "Avsluta och se din profil",
            resolve: () => ({ next: course.finalScene, log: "Du avslutade omgången." }),
          },
        ]
      : recs.map((r) => ({
          id: r.offer.id,
          label: r.offer.label,
          detail: r.why,
          resolve: () =>
            r.omprov
              ? {
                  effects: [{ t: "restart", case: r.omprov, reserv: true }],
                  next: r.offer.scene,
                  log: `Du valde: ${r.offer.label}.`,
                }
              : { next: r.offer.scene, log: `Du valde: ${r.offer.label}.` },
        }));
  // Varje förslag går att hoppa över. Ett annat förslag tar dess plats om det finns ett.
  const hoppa: Choice[] = recs.map((r) => ({
    id: `hoppa-${r.offer.id}`,
    label: `Hoppa över: ${r.offer.label}`,
    resolve: () => ({
      effects: [{ t: "set", k: `hoppad:${r.offer.id}`, v: true }],
      next: "knut",
      log: `Du hoppade över ${r.offer.label}.`,
    }),
  }));
  // Uppskjutna uppgifter går att ta tillbaka, så att ett överhopp aldrig blir slutgiltigt.
  const tillbaka: Choice[] = course.offers
    .filter((o) => s.flags[`hoppad:${o.id}`] && !s.visited.includes(o.scene))
    .map((o) => ({
      id: `ateruppta-${o.id}`,
      label: `Ta tillbaka: ${o.label}`,
      resolve: () => ({
        effects: [{ t: "set", k: `hoppad:${o.id}`, v: false }],
        next: "knut",
        log: `Du tog tillbaka ${o.label}.`,
      }),
    }));
  const side: Choice[] = openQuests(course, s).map((q) => ({
    id: `sq-${q.id}`,
    label: `Sidouppdrag: ${q.label}`,
    detail: q.why,
    resolve: () => ({ next: q.scene, log: `Du tog sidouppdraget: ${q.label}.` }),
  }));
  // Fritt valda fall från kursbanken. Valen börjar med "valj-" och visas inte som förslag.
  const fritt: Choice[] = valbara(course, s)
    .filter((o) => !main.some((m) => m.id === o.id))
    .map((o) => ({
      id: `valj-${o.id}`,
      label: o.label,
      resolve: () => ({ next: o.scene, log: `Du valde själv i kursbanken: ${o.label}.` }),
    }));
  // Pågående fall: det spelaren lämnat för nu går att fortsätta där det slutade.
  const fortsatt: Choice[] = (s.pausade ?? []).map((p) => {
    const titel = course.cases?.[p.case]?.title ?? p.case;
    return {
      id: `fortsatt-${p.case}`,
      label: `Fortsätt: ${titel}`,
      detail: `Du lämnade fallet vid ${course.scenes[p.scene]?.title ?? p.scene}.`,
      resolve: () => ({
        effects: [{ t: "fortsatt", case: p.case }],
        next: p.scene,
        log: `Du fortsatte med ${titel}.`,
      }),
    };
  });
  return [
    ...fortsatt,
    ...main,
    ...hoppa,
    ...tillbaka,
    ...side,
    ...retakeChoices(course, s),
    ...exploreChoices(course, s),
    ...fritt,
  ];
}

/** Fall som spelats klart och går att göra om, med startscen. Ett fall per id, i den ordning de spelades. */
export function retakeable(course: Course, s: WorldState): { case: string; scene: string; title: string }[] {
  const starts = [...course.offers.map((o) => o.scene), ...(course.quests ?? []).map((q) => q.scene)];
  const out: { case: string; scene: string; title: string }[] = [];
  for (const id of s.visited) {
    if (!starts.includes(id)) continue;
    const c = course.scenes[id]?.case;
    if (!c || out.some((x) => x.case === c)) continue;
    // Ett pågående fall fortsätts, det görs inte om.
    if ((s.pausade ?? []).some((p) => p.case === c)) continue;
    out.push({ case: c, scene: id, title: course.cases?.[c]?.title ?? course.scenes[id]?.title ?? c });
  }
  return out;
}

/** Omtag: varje fall som spelats går att göra om hur många gånger som helst. Valen börjar med "om-". */
function retakeChoices(course: Course, s: WorldState): Choice[] {
  return retakeable(course, s).map((r): Choice => {
    // Finns en ospelad variant av samma kärna erbjuds den i stället: samma sak prövas, men i en ny miljö
    // med nya personer. Den är ett nytt fall och räknas som ett sådant.
    const karna = course.cases?.[r.case]?.karna;
    const variant = karna
      ? course.offers.find((o) => o.karna === karna && !s.visited.includes(o.scene))
      : undefined;
    if (variant)
      return {
        id: `om-${r.case}`,
        label: `Ny variant: ${variant.label.replace(/^[^:]+: /, "")}`,
        detail: `Samma kärna som ${r.title}, men en ny miljö och nya personer. Ett nytt fall: det räknas som ${variant.kind === "prov" ? "prov" : "övning"}.`,
        resolve: () => ({ next: variant.scene, log: `Du valde en ny variant av ${r.title}.` }),
      };
    const prov = course.scenes[r.scene]?.mode === "prov";
    const n = (s.attempts[r.case] ?? 1) + 1;
    return {
      id: `om-${r.case}`,
      label: `Ersätt mitt försök: ${r.title}`,
      detail: prov
        ? `Försök ${n}. Du känner redan fallet, så det räknas som övning. Ett prov räknas bara första gången. Relationer och minnen från förra försöket ersätts.`
        : `Försök ${n}. Det nya försöket ersätter det förra, också om det går sämre: din status kan sjunka. Relationer och minnen från förra försöket ersätts.`,
      resolve: () => ({
        effects: [{ t: "restart", case: r.case }],
        next: r.scene,
        log: `Du gjorde om ${r.title} (försök ${n}).`,
      }),
    };
  });
}

/** Utforskande omspel: samma fall, en annan väg, utan att något i spelet ändras. Valen börjar med "utforska-". */
function exploreChoices(course: Course, s: WorldState): Choice[] {
  return retakeable(course, s).map((r): Choice => ({
    id: `utforska-${r.case}`,
    label: `Prova en annan väg: ${r.title}`,
    detail:
      "Räknas inte i bedömningen och ändrar inga relationer eller minnen. Efteråt ser du vägen bredvid ditt bedömda försök. Att utforska kan ge en medalj.",
    resolve: () => ({
      effects: [{ t: "utforska", case: r.case }],
      next: r.scene,
      log: `Du provade en annan väg i ${r.title}.`,
    }),
  }));
}

/** Får fallet lämnas här? Inte under en utforskad väg och inte med ett öppet löfte i fallet. */
function kanPausa(course: Course, s: WorldState): boolean {
  const scene = sceneOf(course, s.scene);
  if (!scene.pausable || s.utforskar) return false;
  const egna = s.caseState[scene.case]?.promises ?? [];
  return !s.promises.some((p) => p.status === "open" && egna.includes(p.id));
}

export function availableChoices(course: Course, s: WorldState): Choice[] {
  const scene = sceneOf(course, s.scene);
  if (scene.knot) return knotChoices(course, s);
  const c = ctx(course, s);
  const val = (scene.choices ?? []).filter((ch) => !ch.when || ch.when(c));
  if (!kanPausa(course, s)) return val;
  const titel = course.cases?.[scene.case]?.title ?? scene.case;
  return [
    ...val,
    {
      id: "pausa",
      label: "Lämna fallet för nu och gör något annat",
      detail: `${titel} väntar på dig vid knutpunkten, här i scenen. Inget du valt hittills ändras.`,
      resolve: () => ({ effects: [{ t: "pausa" }], next: "knut", log: `Du lämnade ${titel} för nu.` }),
    },
  ];
}

export function availableCompose(course: Course, s: WorldState): Compose[] {
  const scene = sceneOf(course, s.scene);
  const c = ctx(course, s);
  return (scene.compose ?? []).filter((x) => !x.when || x.when(c));
}

export const BETYG_MIN = 1;
export const BETYG_MAX = 5;
const NIVAVARDE: Record<Level, number> = { visat: 2, delvis: 1, ej: 0 };

/** Alternativen som bedöms i en scen med formatet Bedöm varje alternativ. Att pausa räknas inte. */
export function betygsatta(course: Course, s: WorldState): Choice[] {
  return availableChoices(course, s).filter((x) => x.id !== "pausa");
}

/** Varje alternativ har ett helt värde 1–5, och valet är ett av dem med högst värde. Annars en felbeskrivning. */
export function ogiltigaBetyg(
  course: Course,
  s: WorldState,
  val: string,
  betyg: Record<string, number>,
): string | null {
  const alt = betygsatta(course, s);
  for (const a of alt) {
    const b = betyg[a.id];
    if (typeof b !== "number" || !Number.isInteger(b) || b < BETYG_MIN || b > BETYG_MAX)
      return "Sätt ett värde på varje alternativ.";
  }
  if (Object.keys(betyg).some((k) => !alt.some((a) => a.id === k)))
    return "Ett värde gäller ett alternativ som inte finns.";
  const max = Math.max(...alt.map((a) => betyg[a.id]!));
  if (betyg[val] !== max) return "Välj ett av de alternativ du värderade högst.";
  return null;
}

/**
 * Bedömningen i formatet Bedöm varje alternativ, per kriterium: hur väl spelarens värden ordnar alternativen
 * som bedömningen gör (visat före delvis före ej). Varje par med olika nivå räknas; lika värden ger halv poäng.
 * Visat kräver att ordningen nästan helt stämmer och att det högst värderade alternativet är ett som visar
 * kriteriet. Återkopplingen säger vad som stämde och pekar på det starkaste alternativet i scenen.
 */
export function bedomOrdning(
  course: Course,
  s: WorldState,
  betyg: Record<string, number>,
  val: string,
): ObsSpec[] {
  const c = ctx(course, s);
  const alt = betygsatta(course, s).map((a) => ({ a, obs: a.resolve(c).observe ?? [] }));
  const krit = [...new Set(alt.flatMap((x) => x.obs.map((o) => `${o.skill}.${o.crit}`)))];
  // Det spelaren gör: ett av de högst värderade alternativen.
  const topp = alt.find((x) => x.a.id === val) ?? alt[0]!;
  return krit.map((k) => {
    const [skill, crit] = k.split(".") as [string, string];
    const nyckel = alt
      .map((x) => ({ a: x.a, o: x.obs.find((o) => o.skill === skill && o.crit === crit) }))
      .filter((x): x is { a: Choice; o: ObsSpec } => Boolean(x.o));
    let par = 0;
    let poang = 0;
    for (let i = 0; i < nyckel.length; i++)
      for (let j = i + 1; j < nyckel.length; j++) {
        const d = NIVAVARDE[nyckel[i]!.o.level] - NIVAVARDE[nyckel[j]!.o.level];
        if (d === 0) continue;
        par += 1;
        const e = betyg[nyckel[i]!.a.id]! - betyg[nyckel[j]!.a.id]!;
        if (e === 0) poang += 0.5;
        else if (Math.sign(e) === Math.sign(d)) poang += 1;
      }
    const andel = par === 0 ? 1 : poang / par;
    const toppNiva = topp.obs.find((o) => o.skill === skill && o.crit === crit)?.level;
    const level: Level =
      andel >= 0.85 && toppNiva === "visat" ? "visat" : andel >= 0.5 && toppNiva !== "ej" ? "delvis" : "ej";
    const bast = nyckel.find((x) => x.o.level === "visat") ?? nyckel.find((x) => x.o.level === "delvis");
    const omdome =
      level === "visat"
        ? "Du ordnade alternativen som bedömningen gör och satte det starkaste högst."
        : level === "delvis"
          ? "Ordningen stämmer delvis med bedömningen, men inte hela vägen."
          : "Ordningen skiljer sig från bedömningen: ett svagare alternativ fick ett högre värde än ett starkare.";
    const why = bast
      ? `${omdome} Det starkaste alternativet var ”${bast.a.label}”: ${bast.o.why}`
      : `${omdome} ${nyckel[0]?.o.why ?? ""}`;
    return { skill, crit, level, why };
  });
}

/** Kontrollerar att varje fack har ett tillåtet val. Returnerar felbeskrivning eller null. */
export function invalidPicks(
  course: Course,
  s: WorldState,
  comp: Compose,
  picks: Record<string, string>,
): string | null {
  const c = ctx(course, s);
  for (const slot of comp.slots) {
    const pick = picks[slot.id];
    const opt = slot.options.find((o) => o.id === pick);
    if (!opt || (opt.when && !opt.when(c))) return `Välj något för ”${slot.label}”.`;
  }
  return null;
}

function applyOutcome(
  course: Course,
  s: WorldState,
  out: Outcome,
  reflection: string | undefined,
  sakerhet?: number,
  valId?: string,
): void {
  const scene = sceneOf(course, s.scene);
  const basis = [...(s.known[PLAYER] ?? [])];
  const supported = s.supported.includes(scene.id);
  // Bedömningen läses före följderna: den bygger på vad spelaren kunde veta när beslutet fattades.
  for (const o of out.observe ?? []) {
    s.observations.push({
      ...o,
      seq: s.seq,
      scene: scene.id,
      case: scene.case,
      mode: scene.mode,
      supported,
      basis,
      clock: s.clock,
      rules: RULES_VERSION,
      attempt: s.attempts[scene.case] ?? 1,
      ...(sakerhet === undefined ? {} : { sakerhet }),
    });
  }
  if (out.log)
    s.log.push({
      seq: s.seq,
      clock: s.clock,
      scene: scene.id,
      kind: "val",
      text: out.log,
      basis,
      ...(valId ? { val: valId } : {}),
    });
  if (reflection && reflection.trim()) s.flags[`reflektion:${scene.id}`] = reflection.trim().slice(0, 2000);
  for (const e of out.effects ?? []) applyEffect(course, s, e);
  // Ett fall är klart när spelaren går från det till knutpunkten, utan att ha lämnat det för nu.
  if (!scene.knot && course.scenes[out.next]?.knot && !(s.pausade ?? []).some((p) => p.case === scene.case))
    s.klara = [...new Set([...(s.klara ?? []), scene.case])];
  s.clock += out.minutes ?? 0;
  settle(course, s);
  enter(course, s, out.next);
}

/** Tillämpar en händelse. Kastar EngineError om den inte är tillåten; då är tillståndet oförändrat. */
export function step(course: Course, game: Game, ev: GameEvent): Game {
  if (game.state.version !== course.version)
    throw new EngineError("VERSION", "Spelomgången startades med en annan innehållsversion.");
  if (ev.seq !== game.state.seq)
    throw new EngineError("STALE", `Väntade händelse ${game.state.seq}, fick ${ev.seq}.`);

  if (ev.kind === "undo") {
    const prev = game.stack[game.stack.length - 1];
    if (!prev) throw new EngineError("NO_UNDO", "Det finns inget val att göra om.");
    // I ett prov ligger valen fast, också det första: ett prov går inte att lämna genom ett omval.
    if (sceneOf(course, prev.scene).mode !== "ovning" || sceneOf(course, game.state.scene).mode !== "ovning")
      throw new EngineError("NO_UNDO", "I ett prov ligger valen fast.");
    const s = clone(prev);
    s.seq = game.state.seq + 1;
    // Det spelaren läst och hur många omval som gjorts följer med: omvalet ändrar valet, inte historiken.
    s.opened = [...game.state.opened];
    s.retries = game.state.retries + 1;
    if (!s.supported.includes(s.scene)) s.supported.push(s.scene);
    s.log.push({
      seq: s.seq,
      clock: s.clock,
      scene: s.scene,
      kind: "folj",
      text: "Du gjorde om valet i övningsläget.",
    });
    return { state: s, stack: game.stack.slice(0, -1) };
  }

  if (ev.kind === "start") {
    if (ev.seq !== 0) throw new EngineError("INVALID", "Den startscenen går inte att välja.");
    // Med svaren från startprovet räknas resultatet fram här, och provets förslag blir tillåtna startscener.
    let profil: ReturnType<NonNullable<Course["diagnos"]>> | undefined;
    try {
      profil = ev.diagnos && course.diagnos ? course.diagnos(ev.diagnos) : undefined;
    } catch (e) {
      throw new EngineError(
        "INVALID",
        e instanceof Error ? e.message : "Startprovets svar går inte att läsa.",
      );
    }
    const tillaten =
      (course.starts ?? []).includes(ev.scene) ||
      (profil && (ev.scene === course.startScene || profil.forslag.some((f) => f.scene === ev.scene)));
    if (!tillaten) throw new EngineError("INVALID", "Den startscenen går inte att välja.");
    const fresh = newGame(course, ev.scene).state;
    if (profil) {
      fresh.diagnos = profil;
      fresh.flags["diagnos"] = profil.kalibrering;
    }
    fresh.seq = 1;
    return { state: fresh, stack: [] };
  }

  const s = clone(game.state);
  const scene = sceneOf(course, s.scene);
  // Kort går att läsa också när omgången är slut, t.ex. från återblicken.
  if (ev.kind === "efterarbete") {
    const spelat = Object.values(course.scenes).some((x) => x.case === ev.case && s.visited.includes(x.id));
    if (!spelat || ev.case === "knut") throw new EngineError("INVALID", "Fallet har inte spelats.");
    const kort = (x?: string) => (x && x.trim() ? x.trim().slice(0, 1000) : undefined);
    s.efterarbete[ev.case] = {
      bad: kort(ev.bad),
      antog: kort(ev.antog),
      foljupp: kort(ev.foljupp),
      prova: kort(ev.prova),
      seq: s.seq,
    };
    s.seq += 1;
    return { state: s, stack: game.stack };
  }

  if (ev.kind === "experiment") {
    const lista = [...(s.experiment ?? [])];
    const i = lista.findIndex((x) => x.id === ev.id && x.klar === undefined);
    const fore = i >= 0 ? lista[i]! : { id: ev.id, start: s.seq, steg: [] };
    const nytt = {
      ...fore,
      steg: (ev.steg ?? fore.steg).slice(0, 5),
      ...(ev.reflektion?.trim() ? { reflektion: ev.reflektion.trim().slice(0, 1000) } : {}),
      ...(ev.klar ? { klar: s.seq } : {}),
    };
    if (i >= 0) lista[i] = nytt;
    else lista.push(nytt);
    s.experiment = lista;
    s.seq += 1;
    return { state: s, stack: game.stack };
  }

  if (ev.kind === "ledarsyfte") {
    const kort = (x?: string) => (x && x.trim() ? x.trim().slice(0, 1000) : undefined);
    const svar = {
      vara: kort(ev.vara),
      driver: kort(ev.driver),
      utveckla: kort(ev.utveckla),
      hur: kort(ev.hur),
    };
    if (!Object.values(svar).some(Boolean))
      throw new EngineError("INVALID", "Skriv något i minst en av frågorna.");
    s.ledarsyfte = [...(s.ledarsyfte ?? []), { ...svar, seq: s.seq }];
    s.seq += 1;
    return { state: s, stack: game.stack };
  }

  if (ev.kind === "read") {
    if (!course.cards?.[ev.card]) throw new EngineError("INVALID", `Kortet ${ev.card} finns inte.`);
    if (!s.opened.includes(ev.card)) s.opened.push(ev.card);
    s.seq += 1;
    return { state: s, stack: game.stack };
  }

  if (s.finished) throw new EngineError("FINISHED", "Omgången är avslutad.");

  if (ev.kind === "utmaning") {
    s.utmaning = ev.pa;
    s.seq += 1;
    return { state: s, stack: game.stack };
  }

  if (ev.kind === "verksamhet") {
    if (ev.arena !== null && !course.arenas?.[ev.arena])
      throw new EngineError("INVALID", "Verksamheten finns inte.");
    if (ev.arena === null) delete s.verksamhet;
    else s.verksamhet = ev.arena;
    s.seq += 1;
    return { state: s, stack: game.stack };
  }

  if (ev.kind === "hint") {
    if (scene.mode !== "ovning" || !scene.hint)
      throw new EngineError("NO_HINT", "Det finns ingen ledtråd här.");
    if (iUtmaning(s, scene.case))
      throw new EngineError("NO_HINT", "Ledtrådar är avstängda i utmaningsläget.");
    if (!s.supported.includes(scene.id)) s.supported.push(scene.id);
    s.seq += 1;
    return { state: s, stack: game.stack };
  }

  // Läget före valet ändras aldrig (allt nytt skrivs i kopian s), så omvalsstacken kan peka på det direkt.
  const before = game.state;
  const c = ctx(course, s);
  const choice = availableChoices(course, s).find((x) => x.id === ev.choice);
  let out: Outcome;
  if (choice) {
    out = choice.resolve(c);
    if (scene.rateAll && ev.kind === "choose" && ev.betyg) {
      const fel = ogiltigaBetyg(course, s, ev.choice, ev.betyg);
      if (fel) throw new EngineError("INVALID", fel);
      out = { ...out, observe: bedomOrdning(course, s, ev.betyg, ev.choice) };
    }
    // Utan värden bedöms valet som vanligt. Gruppläget och äldre klienter väljer så.
  } else {
    const comp = availableCompose(course, s).find((x) => x.id === ev.choice);
    if (!comp) throw new EngineError("UNAVAILABLE", `Valet ${ev.choice} finns inte här.`);
    const picks = ev.picks ?? {};
    const bad = invalidPicks(course, s, comp, picks);
    if (bad) throw new EngineError("INVALID", bad);
    out = comp.resolve(c, picks);
    if (out.minutes === undefined) out = { ...out, minutes: comp.minutes };
  }
  if (choice && out.minutes === undefined) out = { ...out, minutes: choice.minutes };
  const sakerhet =
    ev.kind === "choose" && typeof ev.sakerhet === "number" && ev.sakerhet >= 0 && ev.sakerhet <= 100
      ? Math.round(ev.sakerhet)
      : undefined;
  applyOutcome(course, s, out, ev.kind === "choose" ? ev.reflection : undefined, sakerhet, ev.choice);
  s.seq += 1;
  // Omval går som längst MAX_OMVAL val bakåt. Hela historiken ligger i loggen; stacken behövs bara för omval,
  // och utan gräns växer den med en hel kopia av läget per val.
  const stack = [...game.stack, before];
  return { state: s, stack: stack.length > MAX_OMVAL ? stack.slice(-MAX_OMVAL) : stack };
}

/** Hur många val bakåt ett omval kan gå. Ett omval görs i övningsläget, inom ett fall. */
export const MAX_OMVAL = 30;

/** Återskapar spelomgången från händelseloggen. */
export function replay(course: Course, events: GameEvent[]): Game {
  let g = newGame(course);
  for (const ev of events) g = step(course, g, ev);
  return g;
}

/** Fallet spelas i utmaningsläget som spelaren valt själv: inga ledtrådar, och säkerheten frågas före varje val. */
export function iUtmaning(s: WorldState, caseId: string): boolean {
  return (s.utmaningsfall ?? []).includes(caseId) && s.caseLevel[caseId] === "utmaning";
}

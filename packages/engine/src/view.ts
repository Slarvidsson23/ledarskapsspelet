// Vad spelaren ser. Räknas fram ur tillståndet, både i webbläsaren och på servern.
import { availableChoices, availableCompose, ctx, iUtmaning, sceneOf, type Game } from "./state.ts";
import { SVARIGHET_TEXT } from "./assess.ts";
import {
  PLAYER,
  type Ctx,
  type Scene,
  type Svarighet,
  type Course,
  type Mode,
  type Observation,
  type Paragraph,
  type Level,
  type WorldState,
} from "./types.ts";

export interface SceneView {
  seq: number;
  finished: boolean;
  mode: Mode;
  sceneId: string;
  caseId: string;
  title: string;
  /** Scenen visas ur den här personens ögon. */
  perspective?: string;
  /** Försöket i fallet, från 1. */
  attempt: number;
  /** Svårigheten i fallet och varför. */
  svarighet: Svarighet;
  svarighetText: string;
  clock: string;
  paragraphs: (Paragraph & { name?: string })[];
  choices: { id: string; label: string; detail?: string; minutes?: number }[];
  compose: {
    id: string;
    label: string;
    detail?: string;
    minutes?: number;
    slots: { id: string; label: string; options: { id: string; label: string }[] }[];
  }[];
  hintAvailable: boolean;
  /** Fallet spelas i utmaningsläget som spelaren valt: inga ledtrådar, säkerheten frågas före varje val. */
  utmaning: boolean;
  /** Spelaren har valt utmaningsläget för kommande fall. */
  utmaningValt: boolean;
  /** Visas först när spelaren bett om den. */
  hint?: string;
  reflect?: string;
  canUndo: boolean;
  knot: boolean;
  /** Formatet Bedöm varje alternativ: ett värde per alternativ i stället för ett val. */
  bedomVarje: boolean;
  /** Spelaren utforskar en annan väg i det här fallet. Ingenting räknas eller ändras. */
  utforskar?: string;
  promises: { id: string; what: string; due: string; to: string; overdueSoon: boolean }[];
}

/** FNV-1a. Stabil över körningar och plattformar. */
function hash(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h;
}

/**
 * Alternativen visas i en ordning som bestäms av en hash, inte av författaren. Annars hamnar det bästa svaret
 * lätt först och avslöjar sig. Ordningen är densamma varje gång, så att en omladdning inte flyttar om något.
 */
function shuffle<T extends { id: string }>(xs: T[], salt: string): T[] {
  return [...xs].sort((a, b) => hash(`${salt}/${a.id}`) - hash(`${salt}/${b.id}`));
}

/**
 * Valens ordning i en scen. Bland alternativen i fallen stod det bästa oftast sist, så ordningen kunde ge bort
 * svaret. Därför blandas de, fast och lika varje gång för samma scen och försök, så att ett omtag kan få en ny
 * ordning. Knutpunkten behåller sin ordning, och att pausa eller hoppa över ligger alltid sist.
 */
/** En valpunkt där minst två alternativ bedöms. Bara där blandas ordningen; annars kan ordningen betyda något. */
function bedomdValpunkt(scene: Scene, c: Ctx): boolean {
  let n = 0;
  for (const ch of scene.choices ?? []) {
    if (ch.when && !ch.when(c)) continue;
    if ((ch.resolve(c).observe ?? []).length > 0) n += 1;
    if (n >= 2) return true;
  }
  return false;
}

function ordnaVal<T extends { id: string }>(val: T[], salt: string | null): T[] {
  if (!salt) return val;
  const sist = (x: T) => /^(pausa|hoppa-|fortsatt-|ateruppta-)/.test(x.id);
  return [
    ...shuffle(
      val.filter((x) => !sist(x)),
      salt,
    ),
    ...val.filter(sist),
  ];
}

export function view(course: Course, game: Game): SceneView {
  const s = game.state;
  const scene = sceneOf(course, s.scene);
  const c = ctx(course, s);
  const name = (id: string) => course.characters[id]?.name ?? id;
  const prev = game.stack[game.stack.length - 1];
  return {
    seq: s.seq,
    finished: s.finished,
    mode: scene.mode,
    sceneId: scene.id,
    caseId: scene.case,
    title: scene.title,
    perspective: scene.perspective ? name(scene.perspective) : undefined,
    utforskar: s.utforskar ? (course.cases?.[s.utforskar.case]?.title ?? s.utforskar.case) : undefined,
    attempt: s.attempts[scene.case] ?? 1,
    svarighet: c.svarighet(),
    svarighetText: SVARIGHET_TEXT[c.svarighet()],
    clock: course.clockLabel(s.clock),
    paragraphs: scene.body(c).map((p) => (p.who ? { ...p, name: name(p.who) } : p)),
    choices: ordnaVal(
      availableChoices(course, s).filter((ch) => !ch.hidden?.(ctx(course, s))),
      !scene.knot && bedomdValpunkt(scene, c) ? `${scene.id}/${s.attempts[scene.case] ?? 1}` : null,
    ).map(({ id, label, detail, minutes }) => ({
      id,
      label,
      detail,
      minutes,
    })),
    compose: availableCompose(course, s).map((x) => ({
      id: x.id,
      label: x.label,
      detail: x.detail,
      minutes: x.minutes,
      slots: x.slots.map((sl) => ({
        id: sl.id,
        label: sl.label,
        options: shuffle(
          sl.options.filter((o) => !o.when || o.when(c)).map(({ id, label }) => ({ id, label })),
          `${x.id}/${sl.id}`,
        ),
      })),
    })),
    hintAvailable: scene.mode === "ovning" && Boolean(scene.hint) && !iUtmaning(s, scene.case),
    utmaning: iUtmaning(s, scene.case),
    utmaningValt: Boolean(s.utmaning),
    hint: s.supported.includes(scene.id) ? scene.hint : undefined,
    reflect: scene.reflect,
    canUndo: Boolean(
      prev && sceneOf(course, prev.scene).mode === "ovning" && scene.mode === "ovning" && !s.finished,
    ),
    knot: Boolean(scene.knot),
    bedomVarje: Boolean(scene.rateAll),
    promises: s.promises
      .filter((p) => p.status === "open")
      .map((p) => ({
        id: p.id,
        what: p.what,
        due: course.clockLabel(p.due),
        to: p.to.map(name).join(", "),
        overdueSoon: p.due - s.clock <= 10,
      })),
  };
}

/** Förhandsvisning av ett meddelande som spelaren sätter ihop. */
export function preview(
  course: Course,
  game: Game,
  composeId: string,
  picks: Record<string, string>,
): string {
  const comp = availableCompose(course, game.state).find((x) => x.id === composeId);
  return comp ? comp.preview(ctx(course, game.state), picks) : "";
}

export interface RetroEntry {
  /** Händelsens nummer. För ett val: nyckeln till minnet. */
  seq: number;
  clock: string;
  scene: string;
  sceneTitle: string;
  kind: "val" | "folj" | "lofte";
  text: string;
  knew: string[];
  feedback: Observation[];
  /** Försöket ersattes av ett senare försök i samma fall. */
  ersatt?: boolean;
}

export interface Jamforelse {
  case: string;
  title: string;
  /** Valen i det bedömda försöket och i den utforskade vägen. */
  bedomt: { text: string; feedback: Observation[] }[];
  utforskat: { text: string; feedback: Observation[] }[];
  /** Förtroendeförändringar som den utforskade vägen hade gett. Räknades inte. */
  trust: { who: string; name: string; d: number; why?: string }[];
}

/** Den senaste utforskade vägen bredvid det bedömda försöket i samma fall. */
export function jamforelse(course: Course, game: Game): Jamforelse | null {
  const s = game.state;
  const u = s.utforskningar?.[s.utforskningar.length - 1];
  if (!u) return null;
  const iFallet = (scene: string) => course.scenes[scene]?.case === u.case;
  const sista = Math.max(0, ...s.observations.filter((o) => o.case === u.case).map((o) => o.attempt ?? 1));
  const bedomt = s.log
    .filter((l) => l.kind === "val" && !l.ersatt && iFallet(l.scene))
    .map((l) => ({
      text: l.text,
      feedback: s.observations.filter((o) => o.seq === l.seq && (o.attempt ?? 1) === sista),
    }));
  const utforskat = u.log
    .filter((l) => iFallet(l.scene))
    .map((l) => ({ text: l.text, feedback: u.observations.filter((o) => o.seq === l.seq) }));
  return {
    case: u.case,
    title: course.cases?.[u.case]?.title ?? u.case,
    bedomt,
    utforskat,
    trust: u.trust.map((t) => ({ ...t, name: course.characters[t.who]?.name ?? t.who })),
  };
}

/**
 * Återblicken: vad du visste vid varje beslut, vad du gjorde och vad som följde. Bedömningen visas vid
 * valet den gäller, så att spelaren ser att den bygger på läget då och inte på utfallet.
 */
export function retrospect(course: Course, game: Game, caseId?: string): RetroEntry[] {
  const s = game.state;
  return s.log
    .filter((e) => !caseId || course.scenes[e.scene]?.case === caseId)
    .map((e) => ({
      seq: e.seq,
      clock: course.clockLabel(e.clock),
      scene: e.scene,
      sceneTitle: course.scenes[e.scene]?.title ?? e.scene,
      kind: e.kind,
      text: e.text,
      knew:
        e.kind === "val"
          ? (e.basis ?? [])
              // Bara det spelaren fick veta i samma fall: tidigare fall har sina egna rader i återblicken.
              .filter((f) => course.scenes[s.factScene[f] ?? ""]?.case === course.scenes[e.scene]?.case)
              .map((f) => course.facts[f])
              .filter((x): x is string => Boolean(x))
          : [],
      feedback: e.kind === "val" ? s.observations.filter((o) => o.seq === e.seq) : [],
      ersatt: e.ersatt,
    }));
}

/**
 * Vad en karaktär vet, i läsbar form. Med caseId bara det spelaren fick veta i det fallet, så att ett nytt fall
 * inte visar kunskap från en annan berättelse. Tidigare kunskap finns kvar i återblicken.
 */
export function knownBy(course: Course, game: Game, who: string = PLAYER, caseId?: string): string[] {
  const s = game.state;
  return (s.known[who] ?? [])
    .filter((f) => !caseId || who !== PLAYER || course.scenes[s.factScene[f] ?? ""]?.case === caseId)
    .map((f) => course.facts[f] ?? f);
}

/** En väg i vägkartan: ett val i en scen och hur spelaren förhåller sig till det. */
export interface Vag {
  id: string;
  label: string;
  /** "din": vägen som räknas. "provad": i ett ersatt försök eller när spelaren provade en annan väg. */
  status: "din" | "provad" | "okand";
}

export interface VagkartaSteg {
  scene: string;
  title: string;
  vagar: Vag[];
}

/**
 * Vägkartan för ett fall: varje scen där spelaren valt, med alla vägar i scenen. Visar vilken väg som räknas,
 * vilka som provats och vilka som ännu är okända. Ingen bedömning: kartan säger inget om vilken väg som var
 * bäst. Val utan id (äldre omgångar) matchas inte, och då visas scenen utan markerad väg.
 */
export function vagkarta(course: Course, game: Game, caseId: string): VagkartaSteg[] {
  const s = game.state;
  const iFallet = (scene: string) => course.scenes[scene]?.case === caseId;
  const valen = s.log.filter((l) => l.kind === "val" && iFallet(l.scene));
  const provade = new Set(
    [
      ...valen.filter((l) => l.ersatt),
      ...(s.utforskningar ?? []).filter((u) => u.case === caseId).flatMap((u) => u.log),
    ]
      .filter((l) => l.kind === "val" && l.val)
      .map((l) => `${l.scene}|${l.val}`),
  );
  // En scen kan ha flera val som räknas, till exempel en fråga som leder tillbaka till samma scen.
  const dina = new Map<string, Set<string>>();
  for (const l of valen.filter((x) => !x.ersatt && x.val))
    dina.set(l.scene, new Set([...(dina.get(l.scene) ?? []), l.val!]));
  const ut: VagkartaSteg[] = [];
  for (const l of valen.filter((x) => !x.ersatt)) {
    if (ut.some((x) => x.scene === l.scene)) continue;
    const sc = course.scenes[l.scene];
    if (!sc) continue;
    const alla = [
      ...(sc.choices ?? []).map((c) => ({ id: c.id, label: c.label })),
      ...(sc.compose ?? []).map((c) => ({ id: c.id, label: c.label })),
    ];
    // Samma knapptext kan finnas i flera villkorade val; kartan visar den en gång.
    const vagar: Vag[] = [];
    for (const a of alla) {
      const status: Vag["status"] = dina.get(l.scene)?.has(a.id)
        ? "din"
        : provade.has(`${l.scene}|${a.id}`)
          ? "provad"
          : "okand";
      const finns = vagar.find((v) => v.label === a.label);
      if (finns) {
        if (status === "din" || (status === "provad" && finns.status === "okand")) finns.status = status;
        continue;
      }
      vagar.push({ id: a.id, label: a.label, status });
    }
    if (vagar.length > 1) ut.push({ scene: l.scene, title: sc.title, vagar });
  }
  return ut;
}

export interface VeckansFall {
  case: string;
  title: string;
  /** Valet vid knutpunkten för en annan väg utan risk, och för ett omtag som ersätter försöket. */
  utforska?: string;
  om?: string;
}

/**
 * Veckans fall: ett fall spelaren spelat för en tid sedan, att gå tillbaka till (spridd övning). Samma förslag
 * hela veckan. Det senast spelade fallet föreslås inte, så att det blir ett avstånd. Veckan skickas in av
 * den som anropar, eftersom motorn inte läser klockan. Null utanför knutpunkten eller när inget fall passar.
 */
export function veckansFall(course: Course, game: Game, vecka: string): VeckansFall | null {
  const s = game.state;
  if (!sceneOf(course, s.scene).knot) return null;
  const val = new Set(view(course, game).choices.map((c) => c.id));
  const klara = s.klara ?? [];
  const nyligen = new Set(klara.slice(-1));
  const kandidater = klara.filter((c) => !nyligen.has(c) && (val.has(`utforska-${c}`) || val.has(`om-${c}`)));
  if (kandidater.length === 0) return null;
  const c = [...kandidater].sort((a, b) => hash(`${vecka}/${a}`) - hash(`${vecka}/${b}`))[0]!;
  return {
    case: c,
    title: course.cases?.[c]?.title ?? c,
    ...(val.has(`utforska-${c}`) ? { utforska: `utforska-${c}` } : {}),
    ...(val.has(`om-${c}`) ? { om: `om-${c}` } : {}),
  };
}

/** Samma val, olika bedömning i två fall: vad som skilde. */
export interface BedomningsSkillnad {
  skill: string;
  crit: string;
  /** Valets id, samma i båda fallen. */
  val: string;
  har: { fall: string; titel: string; niva: Level; varfor: string; avgor?: string };
  dar: { fall: string; titel: string; niva: Level; varfor: string; avgor?: string };
}

/**
 * Valen i det senaste försöket i ett fall som spelaren gjort likadant i ett tidigare fall, men som bedömdes
 * olika. Bedömningen gäller läget, inte valet i sig, så skillnaden förklaras med det som avgör i varje valpunkt.
 */
export function skillnaderMotTidigare(course: Course, s: WorldState, caseId: string): BedomningsSkillnad[] {
  const valVid = (seq: number, scene: string) =>
    s.log.find((l) => l.seq === seq && l.scene === scene && l.kind === "val" && !l.ersatt)?.val;
  const forsok = Math.max(0, ...s.observations.filter((o) => o.case === caseId).map((o) => o.attempt ?? 1));
  const har = s.observations.filter((o) => o.case === caseId && (o.attempt ?? 1) === forsok);
  const ut: BedomningsSkillnad[] = [];
  for (const o of har) {
    const val = valVid(o.seq, o.scene);
    if (!val || ut.some((x) => x.skill === o.skill && x.crit === o.crit)) continue;
    const dar = [...s.observations]
      .reverse()
      .find(
        (p) =>
          p.case !== caseId &&
          p.skill === o.skill &&
          p.crit === o.crit &&
          p.level !== o.level &&
          valVid(p.seq, p.scene) === val,
      );
    if (!dar) continue;
    const info = (x: typeof o) => ({
      fall: x.case,
      titel: course.cases?.[x.case]?.title ?? x.case,
      niva: x.level,
      varfor: x.why,
      ...(course.scenes[x.scene]?.avgor ? { avgor: course.scenes[x.scene]!.avgor } : {}),
    });
    ut.push({ skill: o.skill, crit: o.crit, val, har: info(o), dar: info(dar) });
  }
  return ut;
}

// Administratörens analys: användning, resultat och tider på total-, grupp- och personnivå, och regler som
// upptäcker avvikelser och föreslår utvecklingssteg. Ingen databas och ingen klocka: tiden "nu" skickas in.
// Testas med deno test. Fritexter lämnar aldrig modulen, utom i personvyn för den som samtyckt.
import {
  PLAYER,
  sceneOf,
  step,
  newGame,
  POANGREGLER,
  summarize,
  type Course,
  type Game,
  type GameEvent,
} from "@ledarskapsspelet/engine";
import type {
  Status,
  Niva,
  Omrade,
  Regel,
  Avvikelse,
  Steg,
  ScenStat,
  KritStat,
  FallStat,
  Svarighet,
  PersonRad,
  GruppStat,
  Anvandning,
  Oversikt,
  Steg1,
  PersonDetalj,
} from "./analys_typer.ts";
export type * from "./analys_typer.ts";

// ———————————————————————————————————————————— Indata (från admin_export och admin_person)

export interface User {
  id: string;
  email: string | null;
  skapad: string;
  namn: string | null;
  grupp: string | null;
  samtycke: boolean;
}
export interface Grupp {
  id: string;
  namn: string;
  kod: string;
  skapad: string;
}
export interface Omgang {
  id: string;
  user: string;
  kurs: string;
  version: string;
  status: "active" | "finished" | "abandoned";
  skapad: string;
  andrad: string;
}
export interface Handelse {
  p: string;
  s: number;
  e: GameEvent;
  t: string;
}
export interface Spar {
  u: string;
  sid: string;
  k: "session" | "vy" | "scen" | "oppna" | "klick" | "fel" | "tema";
  tg: string | null;
  sc: string | null;
  ms: number | null;
  t: string;
}
export interface Bedomning {
  scen: string;
  krit: string;
  motor: string | null;
  a: string | null;
  b: string | null;
}
export interface Notering {
  nyckel: string;
  status: Status;
  notering: string | null;
  andrad: string;
}

export interface Indata {
  users: User[];
  grupper: Grupp[];
  omgangar: Omgang[];
  handelser: Handelse[];
  spar: Spar[];
  bedomning: Bedomning[];
  noteringar: Notering[];
}

// ———————————————————————————————————————————— Regler

/** Paus: ett uppehåll längre än så räknas inte som tid i spelet och startar ett nytt besök. */
export const PAUS_MS = 20 * 60_000;
/** En spelare som inte varit aktiv på så här länge mitt i ett fall räknas som avhoppad där. */
export const AVHOPP_MS = 3 * 86_400_000;

/** Reglerna visas för administratören, så att det går att se varför något flaggas. */
export const REGLER: Regel[] = [
  {
    id: "avhopp",
    omrade: "innehall",
    rubrik: "Många slutar i en scen",
    villkor: "Minst 25 % av dem som nådde scenen har inte gjort något på tre dygn och står kvar där.",
    minsta: "Minst 3 som stannat och minst 5 som nått scenen.",
    forslag:
      "Läs scenen högt. Är valen begripliga, är texten för lång, finns ett tekniskt fel? Testa med en person.",
  },
  {
    id: "tid-lang",
    omrade: "innehall",
    rubrik: "En scen tar ovanligt lång tid",
    villkor: "Mediantiden i scenen är mer än 2,5 gånger medianen för alla scener.",
    minsta: "Minst 5 val i scenen.",
    forslag:
      "Korta prosan, flytta fakta till underlaget, gör valen tydligare. Lång tid kan också vara bra: kolla fritexterna.",
  },
  {
    id: "tid-kort",
    omrade: "innehall",
    rubrik: "Ett bedömt val görs mycket snabbt",
    villkor: "Mediantiden i en bedömd scen är under 35 % av medianen för alla scener.",
    minsta: "Minst 5 val i scenen.",
    forslag:
      "Valet kan vara för uppenbart. Gör alternativen jämnstarka och se över om formuleringen avslöjar svaret.",
  },
  {
    id: "val-dominant",
    omrade: "innehall",
    rubrik: "Ett alternativ dominerar",
    villkor: "Ett alternativ väljs av minst 85 % där det finns minst tre att välja på.",
    minsta: "Minst 8 val i scenen.",
    forslag:
      "Skriv de andra alternativen så att de är rimliga för någon som inte kan kriteriet. Ett svar som alla väljer mäter inget.",
  },
  {
    id: "val-oanvant",
    omrade: "innehall",
    rubrik: "Ett alternativ väljs aldrig",
    villkor: "Ett alternativ har inte valts en enda gång.",
    minsta: "Minst 12 val i scenen. Kan bero på att alternativet bara visas under vissa villkor.",
    forslag:
      "Gör alternativet mer lockande eller ta bort det. Kontrollera villkoret om det bara visas ibland.",
  },
  {
    id: "ledtrad",
    omrade: "innehall",
    rubrik: "Många ber om ledtråd",
    villkor: "Minst 40 % ber om ledtråd i scenen.",
    minsta: "Minst 5 som nått scenen.",
    forslag: "Det spelaren behöver veta saknas kanske i scenen. Lägg det i underlaget eller i en replik.",
  },
  {
    id: "omval",
    omrade: "innehall",
    rubrik: "Många gör om valet",
    villkor: "Minst 30 % ångrar valet i scenen.",
    minsta: "Minst 5 som nått scenen.",
    forslag:
      "Följden kan komma som en överraskning. Se över om detaljen till valet beskriver vad det ger och kostar.",
  },
  {
    id: "underlag",
    omrade: "innehall",
    rubrik: "Underlaget öppnas sällan",
    villkor: "Färre än 20 % av dem som såg scenen öppnade underlaget.",
    minsta: "Minst 5 med samtycke som sett scenen.",
    forslag: "Gör underlaget synligare, eller låt en person i scenen hänvisa till det.",
  },
  {
    id: "kriterium-latt",
    omrade: "bedomning",
    rubrik: "Ett kriterium visas nästan alltid",
    villkor: "Minst 90 % av observationerna är visat.",
    minsta: "Minst 10 observationer.",
    forslag:
      "Valen som prövar kriteriet kan vara för lätta. Lägg till ett svårare läge eller ett lockande fel.",
  },
  {
    id: "kriterium-svart",
    omrade: "bedomning",
    rubrik: "Ett kriterium visas nästan aldrig",
    villkor: "Högst 10 % av observationerna är visat.",
    minsta: "Minst 10 observationer.",
    forslag:
      "Kontrollera att det som krävs går att veta i scenen, och att återkopplingen förklarar vad som saknades.",
  },
  {
    id: "oenighet",
    omrade: "bedomning",
    rubrik: "Motorn och bedömarna är oense",
    villkor: "Där bedömarna är överens håller motorn med i mindre än 60 % av fallen.",
    minsta: "Minst 5 val med två bedömningar.",
    forslag: "Läs oenigheterna i bedömarläget och justera bedömningen i scenen. Höj CONTENT_VERSION.",
  },
  {
    id: "bedomare-oense",
    omrade: "bedomning",
    rubrik: "Bedömarna är oense med varandra",
    villkor: "De två bedömarna är överens i mindre än 60 % av fallen.",
    minsta: "Minst 5 val med två bedömningar.",
    forslag:
      "Kriteriets beskrivning (vad man letar efter) är kanske otydlig. Skriv om den och kalibrera med exempel.",
  },
  {
    id: "fullfoljer",
    omrade: "anvandning",
    rubrik: "Få spelar klart ett fall",
    villkor: "Under hälften av spelarna har spelat klart minst ett fall.",
    minsta: "Minst 8 spelare som börjat.",
    forslag:
      "Se var de slutar (avhopp) och hur lång tid första fallet tar. Ett kortare första fall kan hjälpa.",
  },
  {
    id: "snabbklick",
    omrade: "anvandning",
    rubrik: "Många klickar sig igenom",
    villkor: "Minst 25 % av spelarna har en mediantid per val under 6 sekunder.",
    minsta: "Minst 8 spelare med minst 5 val.",
    forslag: "Tydliggör varför valen spelar roll, och överväg att visa följden tydligare innan nästa val.",
  },
  {
    id: "aterkommer",
    omrade: "anvandning",
    rubrik: "Få kommer tillbaka",
    villkor: "Under 30 % av spelarna har spelat vid mer än ett tillfälle.",
    minsta: "Minst 8 spelare.",
    forslag: "Påminnelser, ett tydligt 'Väntar på dig' och korta fall gör det lättare att komma tillbaka.",
  },
  {
    id: "rum-oanvant",
    omrade: "anvandning",
    rubrik: "Ett rum hittas sällan",
    villkor: "Färre än 10 % av besökarna har öppnat rummet.",
    minsta: "Minst 8 med samtycke.",
    forslag: "Länka till rummet där det behövs, till exempel från scenen eller efter ett fall.",
  },
  {
    id: "fel",
    omrade: "teknik",
    rubrik: "Fel i webbläsaren",
    villkor: "Samma fel har inträffat minst 3 gånger eller hos minst 2 spelare.",
    minsta: "Gäller bara dem med samtycke.",
    forslag: "Återskapa felet med webbläsaren och skärmbredden i spåret. Rätta och lägg till ett test.",
  },
  {
    id: "omspelning",
    omrade: "teknik",
    rubrik: "En omgång går inte att spela om",
    villkor: "Händelseloggen går inte att spela om med innehållet som gäller nu.",
    minsta: "Varje omgång.",
    forslag:
      "Oftast en äldre innehållsversion. Spelaren får börja om; kontrollera att flytten mellan versioner fungerar.",
  },
  {
    id: "person-snabb",
    omrade: "person",
    rubrik: "Klickar sig igenom",
    villkor: "Mediantiden per val är under 6 sekunder.",
    minsta: "Minst 5 val.",
    forslag: "Fråga personen hur hon upplevde valen. Resultatet säger kanske mer om tempot än om förmågan.",
  },
  {
    id: "person-stod",
    omrade: "person",
    rubrik: "Tar mycket stöd",
    villkor: "Ber om ledtråd eller gör om valet i minst hälften av valen.",
    minsta: "Minst 6 val.",
    forslag:
      "Kan vara ett bra sätt att lära. Kan också betyda att nivån är för svår: titta på vilka kriterier.",
  },
  {
    id: "person-avstannad",
    omrade: "person",
    rubrik: "Har stannat mitt i ett fall",
    villkor: "Inte aktiv på 7 dygn, med ett fall påbörjat men inte klart.",
    minsta: "Senast aktiv för högst 60 dygn sedan.",
    forslag: "En påminnelse, eller en fråga om vad som fick personen att sluta.",
  },
  {
    id: "grupp-avviker",
    omrade: "grupp",
    rubrik: "En grupp avviker från helheten",
    villkor: "Andelen visat på ett kriterium skiljer minst 30 procentenheter från alla spelare.",
    minsta: "Minst 4 spelare i gruppen och 10 observationer totalt.",
    forslag:
      "Skillnaden kan bero på gruppens förkunskaper eller på hur spelet introducerades. Fråga gruppens ledare.",
  },
];

const REGEL = Object.fromEntries(REGLER.map((r) => [r.id, r])) as Record<string, Regel>;

// ———————————————————————————————————————————— Hjälpfunktioner

/** Minsta antal spelare innan ett fall får en svårighetsgrad. Färre ger för osäkra tal. */
export const SVARIGHET_MIN_SPELARE = 5;

/**
 * Svårighetsgrad per fall ur spelarnas andel av maxpoängen i första försöket (klassisk p-värdesanalys). Över 0,7
 * lätt, under 0,4 svår. Fall med färre än SVARIGHET_MIN_SPELARE spelare får ingen grad och ingen rang.
 */
export function svarighetsrang(andelar: Map<string, number[]>): Map<string, Svarighet> {
  const out = new Map<string, Svarighet>();
  for (const [c, xs] of andelar) {
    const andel = xs.length ? Math.round((xs.reduce((a, x) => a + x, 0) / xs.length) * 100) / 100 : null;
    const nog = xs.length >= SVARIGHET_MIN_SPELARE && andel !== null;
    out.set(c, {
      spelare: xs.length,
      andel,
      grad: !nog ? null : andel! >= 0.7 ? "latt" : andel! < 0.4 ? "svar" : "medel",
      rang: null,
    });
  }
  const rangade = [...out.entries()]
    .filter(([, v]) => v.grad !== null)
    .sort((a, b) => a[1].andel! - b[1].andel! || a[0].localeCompare(b[0]));
  rangade.forEach(([, v], i) => (v.rang = i + 1));
  return out;
}

export function median(xs: number[]): number | null {
  if (xs.length === 0) return null;
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m]! : (s[m - 1]! + s[m]!) / 2;
}

function kvantil(xs: number[], q: number): number | null {
  if (xs.length === 0) return null;
  const s = [...xs].sort((a, b) => a - b);
  const pos = (s.length - 1) * q;
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  return s[lo]! + (s[hi]! - s[lo]!) * (pos - lo);
}

const andel = (a: number, b: number) => (b > 0 ? a / b : 0);
const pct = (x: number) => `${Math.round(x * 100)} %`;
/** Tal i text med decimalkomma. */
const tal = (x: number | null) => (x === null ? "–" : String(x).replace(".", ","));
const avrunda = (x: number | null, d = 1) => (x === null ? null : Math.round(x * 10 ** d) / 10 ** d);
const ms = (iso: string) => Date.parse(iso);

/** Val som bara förflyttar spelaren (knutpunkt, paus, utforskning) räknas inte som innehållsval. */
const NAVIGERING = /^(om|utforska|hoppa|ateruppta|fortsatt|valj)-|^pausa$/;

// ———————————————————————————————————————————— Omspelning av en omgång

export interface Omspelad {
  omgang: Omgang;
  steg: Steg1[];
  game: Game | null;
  fel: string | null;
  /** Scener där spelaren fick ett nytt underlag när hon kom in. */
  underlagScener: Set<string>;
}

function underlagKant(course: Course, g: Game): Set<string> {
  const out = new Set<string>();
  for (const f of g.state.known[PLAYER] ?? []) if (course.facts[f]?.startsWith("Underlag:")) out.add(f);
  return out;
}

export function spelaOm(course: Course, omgang: Omgang, handelser: Handelse[]): Omspelad {
  const evs = [...handelser].sort((a, b) => a.s - b.s);
  const steg: Steg1[] = [];
  const underlagScener = new Set<string>();
  let g: Game = newGame(course);
  let forra = ms(omgang.skapad);
  let iScen = 0;
  let kant = underlagKant(course, g);
  if (kant.size > 0) underlagScener.add(g.state.scene);
  try {
    for (const h of evs) {
      const t = ms(h.t);
      const gap = Math.max(0, t - forra);
      iScen += gap > PAUS_MS ? 0 : gap;
      const fore = g;
      const scen = fore.state.scene;
      g = step(course, fore, h.e);
      const ev = h.e;
      const rad: Steg1 = {
        seq: ev.seq,
        kind: ev.kind,
        t,
        scen,
        tidMs: ev.kind === "choose" ? iScen : null,
        gapMs: gap,
        obs: [],
        utforskar: Boolean(fore.state.utforskar || g.state.utforskar),
      };
      if (ev.kind === "choose") {
        rad.val = ev.choice;
        rad.picks = ev.picks;
        rad.fritext = ev.reflection;
        rad.sakerhet = ev.sakerhet;
        rad.text = g.state.log.find((l) => l.seq === ev.seq && l.kind === "val")?.text ?? ev.choice;
        if (!rad.utforskar)
          rad.obs = g.state.observations
            .filter((o) => o.seq === ev.seq)
            .map((o) => ({ krit: `${o.skill}.${o.crit}`, niva: o.level }));
      }
      if (ev.kind === "efterarbete")
        rad.fritext = [ev.bad, ev.antog, ev.foljupp, ev.prova].filter(Boolean).join(" · ");
      if (ev.kind === "ledarsyfte")
        rad.fritext = [ev.vara, ev.driver, ev.utveckla, ev.hur].filter(Boolean).join(" · ");
      if (ev.kind === "experiment" && ev.reflektion) rad.fritext = ev.reflektion;
      steg.push(rad);
      forra = t;
      if (g.state.scene !== scen || ev.kind === "choose" || ev.kind === "undo" || ev.kind === "start") {
        iScen = 0;
        const ny = underlagKant(course, g);
        for (const f of ny) if (!kant.has(f)) underlagScener.add(g.state.scene);
        kant = ny;
      }
    }
    return { omgang, steg, game: g, fel: null, underlagScener };
  } catch (e) {
    return { omgang, steg, game: null, fel: e instanceof Error ? e.message : String(e), underlagScener };
  }
}

// ———————————————————————————————————————————— Per person

function sessioner(tider: number[]): number {
  if (tider.length === 0) return 0;
  const s = [...tider].sort((a, b) => a - b);
  let n = 1;
  for (let i = 1; i < s.length; i++) if (s[i]! - s[i - 1]! > PAUS_MS) n++;
  return n;
}

function personRad(course: Course, u: User, oms: Omspelad[], nu: number): PersonRad {
  const steg = oms.flatMap((o) => o.steg);
  const val = steg.filter((s) => s.kind === "choose" && !NAVIGERING.test(s.val ?? ""));
  const tider = steg.map((s) => s.t);
  const aktiv = steg.reduce((sum, s) => sum + (s.gapMs !== null && s.gapMs <= PAUS_MS ? s.gapMs : 0), 0);
  const senaste = oms.filter((o) => o.game).sort((a, b) => ms(b.omgang.andrad) - ms(a.omgang.andrad))[0];
  const g = senaste?.game ?? null;
  const kriterier: Record<string, string> = {};
  if (g)
    for (const sk of summarize(course, g.state))
      for (const c of sk.crits) kriterier[`${sk.skill.id}.${c.crit.id}`] = c.status;
  const klara = g?.state.klara?.length ?? 0;
  const paborjade = g ? Object.keys(g.state.caseLevel).length : 0;
  const valtider = val.map((s) => s.tidMs).filter((x): x is number => x !== null && x > 0);
  const senast = tider.length ? Math.max(...tider) : null;
  const rad: PersonRad = {
    id: u.id,
    namn: u.namn,
    email: u.email,
    gast: !u.email,
    grupp: u.grupp,
    samtycke: u.samtycke,
    start: tider.length ? new Date(Math.min(...tider)).toISOString() : null,
    senast: senast === null ? null : new Date(senast).toISOString(),
    aktivMin: Math.round(aktiv / 60_000),
    besok: sessioner(tider),
    val: val.length,
    ledtrad: steg.filter((s) => s.kind === "hint").length,
    omval: steg.filter((s) => s.kind === "undo").length,
    lasningar: steg.filter((s) => s.kind === "read").length,
    fallKlara: klara,
    fallPaborjade: paborjade,
    medianValS: avrunda(median(valtider) === null ? null : median(valtider)! / 1000),
    avslutad: Boolean(g?.state.finished),
    plats: g ? g.state.scene : null,
    kriterier,
    flaggor: [],
    omspelningsfel: oms.some((o) => o.fel !== null),
  };
  if (rad.val >= 5 && rad.medianValS !== null && rad.medianValS < 6) rad.flaggor.push("person-snabb");
  if (rad.val >= 6 && (rad.ledtrad + rad.omval) / rad.val >= 0.5) rad.flaggor.push("person-stod");
  const tyst = senast === null ? 0 : nu - senast;
  if (g && !g.state.finished && paborjade > klara && tyst > 7 * 86_400_000 && tyst < 60 * 86_400_000)
    rad.flaggor.push("person-avstannad");
  if (rad.omspelningsfel) rad.flaggor.push("omspelning");
  return rad;
}

// ———————————————————————————————————————————— Användningsspåret

export function anvandning(spar: Spar[], users: Set<string>): Anvandning {
  const rader = spar.filter((s) => users.has(s.u));
  const samtyckt = new Set(rader.map((s) => s.u)).size;
  const besok = new Set(rader.map((s) => s.sid)).size;
  const vyer = new Map<string, { besokare: Set<string>; ganger: number; tid: number }>();
  const perBesok = new Map<string, Spar[]>();
  for (const s of rader) {
    const l = perBesok.get(s.sid) ?? [];
    l.push(s);
    perBesok.set(s.sid, l);
  }
  for (const l of perBesok.values()) {
    l.sort((a, b) => ms(a.t) - ms(b.t));
    for (let i = 0; i < l.length; i++) {
      const s = l[i]!;
      if (s.k !== "vy" || !s.tg) continue;
      const v = vyer.get(s.tg) ?? { besokare: new Set(), ganger: 0, tid: 0 };
      v.besokare.add(s.u);
      v.ganger++;
      const nasta = l.slice(i + 1).find((x) => x.k === "vy");
      const slut = nasta ? ms(nasta.t) : ms(l[l.length - 1]!.t);
      const d = slut - ms(s.t);
      if (d > 0 && d <= PAUS_MS) v.tid += d;
      vyer.set(s.tg, v);
    }
  }
  const rakna = (k: Spar["k"]) => {
    const m = new Map<string, { n: number; p: Set<string> }>();
    for (const s of rader)
      if (s.k === k && s.tg) {
        const x = m.get(s.tg) ?? { n: 0, p: new Set() };
        x.n++;
        x.p.add(s.u);
        m.set(s.tg, x);
      }
    return [...m.entries()]
      .map(([target, x]) => ({ target, n: x.n, personer: x.p.size }))
      .sort((a, b) => b.n - a.n);
  };
  return {
    samtyckt,
    besok,
    vyer: [...vyer.entries()]
      .map(([target, v]) => ({
        target,
        besokare: v.besokare.size,
        ganger: v.ganger,
        tidMin: Math.round(v.tid / 6000) / 10,
      }))
      .sort((a, b) => b.besokare - a.besokare),
    oppnat: rakna("oppna").slice(0, 40),
    klick: rakna("klick")
      .slice(0, 30)
      .map(({ target, n }) => ({ target, n })),
    fel: rakna("fel").slice(0, 20),
    skarmar: rakna("session").map(({ target, n }) => ({ target, n })),
    teman: rakna("tema").map(({ target, n }) => ({ target, n })),
  };
}

// ———————————————————————————————————————————— Översikten

const RANK: Record<Niva, number> = { hog: 3, medel: 2, lag: 1 };

export function analysera(
  course: Course,
  data: Indata,
  opts: { nu: number; grupp?: string | null },
): Oversikt {
  const nu = opts.nu;
  const valdGrupp = opts.grupp ?? null;
  const allaUsers = new Map(data.users.map((u) => [u.id, u]));
  const iGrupp = (u: User | undefined) =>
    !valdGrupp || (valdGrupp === "ingen" ? !u?.grupp : u?.grupp === valdGrupp);

  const perOmgang = new Map<string, Handelse[]>();
  for (const h of data.handelser) {
    const l = perOmgang.get(h.p) ?? [];
    l.push(h);
    perOmgang.set(h.p, l);
  }
  const omspelade: Omspelad[] = data.omgangar
    .filter((o) => o.kurs === course.id && iGrupp(allaUsers.get(o.user)))
    .map((o) => spelaOm(course, o, perOmgang.get(o.id) ?? []));
  const perUser = new Map<string, Omspelad[]>();
  for (const o of omspelade) {
    const l = perUser.get(o.omgang.user) ?? [];
    l.push(o);
    perUser.set(o.omgang.user, l);
  }
  // Också de som skapat en profil men inte börjat spela: att de aldrig kom igång är en del av bilden.
  const users = data.users.filter((u) => iGrupp(u));
  const personer = users.map((u) => personRad(course, u, perUser.get(u.id) ?? [], nu));

  // ——— Scener
  const scener = new Map<string, ScenStat & { tider: number[]; naddeSet: Set<string> }>();
  const harUnderlag = new Set<string>();
  for (const o of omspelade) for (const s of o.underlagScener) harUnderlag.add(s);
  const scen = (id: string) => {
    let s = scener.get(id);
    if (!s) {
      let sc;
      try {
        sc = sceneOf(course, id);
      } catch {
        sc = null;
      }
      const alt = sc
        ? (sc.choices?.length ?? 0) + (sc.compose?.reduce((n, c) => n + c.slots.length, 0) ?? 0)
        : 0;
      s = {
        id,
        titel: sc?.title ?? id,
        fall: sc?.case ?? "?",
        fallTitel: (sc && course.cases?.[sc.case]?.title) ?? sc?.case ?? "?",
        bedomd: false,
        harUnderlag: harUnderlag.has(id),
        nadde: 0,
        val: 0,
        medianS: null,
        q1S: null,
        q3S: null,
        stannade: 0,
        ledtrad: 0,
        omval: 0,
        fordelning: [],
        alternativ: sc?.compose?.length
          ? Math.max(...sc.compose.map((c) => Math.max(...c.slots.map((x) => x.options.length))))
          : alt,
        obs: { visat: 0, delvis: 0, ej: 0 },
        sett: 0,
        underlagOppnat: 0,
        tider: [],
        naddeSet: new Set(),
      };
      scener.set(id, s);
    }
    return s;
  };
  const ledtradSet = new Map<string, Set<string>>();
  const omvalSet = new Map<string, Set<string>>();
  const add = (m: Map<string, Set<string>>, k: string, u: string) => {
    const x = m.get(k) ?? new Set();
    x.add(u);
    m.set(k, x);
  };
  const fordelning = new Map<string, Map<string, { text: string; n: number }>>();
  for (const o of omspelade) {
    const u = o.omgang.user;
    for (const st of o.steg) {
      if (st.utforskar) continue;
      const s = scen(st.scen);
      s.naddeSet.add(u);
      if (st.kind === "hint") add(ledtradSet, st.scen, u);
      if (st.kind === "undo") add(omvalSet, st.scen, u);
      if (st.kind !== "choose" || NAVIGERING.test(st.val ?? "")) continue;
      let sc;
      try {
        sc = sceneOf(course, st.scen);
      } catch {
        sc = null;
      }
      if (sc?.knot) continue;
      s.val++;
      if (st.tidMs !== null && st.tidMs > 0) s.tider.push(st.tidMs);
      for (const ob of st.obs) {
        s.bedomd = true;
        if (ob.niva === "visat" || ob.niva === "delvis" || ob.niva === "ej") s.obs[ob.niva]++;
      }
      const f = fordelning.get(st.scen) ?? new Map();
      if (st.picks && Object.keys(st.picks).length) {
        for (const [slot, opt] of Object.entries(st.picks)) {
          const comp = sc?.compose?.find((c) => c.id === st.val);
          const sl = comp?.slots.find((x) => x.id === slot);
          const label = sl?.options.find((x) => x.id === opt)?.label ?? opt;
          const k = `${slot}=${opt}`;
          const x = f.get(k) ?? { text: `${sl?.label ?? slot}: ${label}`, n: 0 };
          x.n++;
          f.set(k, x);
        }
      } else {
        const x = f.get(st.val!) ?? { text: st.text ?? st.val!, n: 0 };
        x.n++;
        f.set(st.val!, x);
      }
      fordelning.set(st.scen, f);
    }
    // Där spelaren står nu, om hon inte gjort något på länge och inte är klar.
    const sista = o.steg[o.steg.length - 1];
    const tyst = sista ? nu - sista.t : nu - ms(o.omgang.skapad);
    if (o.game && !o.game.state.finished && o.omgang.status === "active" && tyst > AVHOPP_MS) {
      const s = scen(o.game.state.scene);
      s.naddeSet.add(u);
      s.stannade++;
    }
  }
  // Alla valbara alternativ i scenen, även de som aldrig valts.
  for (const [id, s] of scener) {
    let sc;
    try {
      sc = sceneOf(course, id);
    } catch {
      sc = null;
    }
    const f = fordelning.get(id) ?? new Map();
    if (sc && !sc.knot) {
      for (const c of sc.choices ?? [])
        if (!NAVIGERING.test(c.id) && !f.has(c.id)) f.set(c.id, { text: c.label, n: 0 });
      for (const comp of sc.compose ?? [])
        for (const sl of comp.slots)
          for (const op of sl.options) {
            const k = `${sl.id}=${op.id}`;
            if (!f.has(k)) f.set(k, { text: `${sl.label}: ${op.label}`, n: 0 });
          }
    }
    s.fordelning = [...f.entries()].map(([fid, x]) => ({ id: fid, text: x.text, n: x.n }));
    s.nadde = s.naddeSet.size;
    s.ledtrad = ledtradSet.get(id)?.size ?? 0;
    s.omval = omvalSet.get(id)?.size ?? 0;
    s.medianS = avrunda(median(s.tider) === null ? null : median(s.tider)! / 1000);
    s.q1S = avrunda(kvantil(s.tider, 0.25) === null ? null : kvantil(s.tider, 0.25)! / 1000);
    s.q3S = avrunda(kvantil(s.tider, 0.75) === null ? null : kvantil(s.tider, 0.75)! / 1000);
  }

  // ——— Spåret per scen: hur många såg scenen och öppnade underlaget.
  const userSet = new Set(users.map((u) => u.id));
  const samtyckare = new Set(users.filter((u) => u.samtycke).map((u) => u.id));
  const settScen = new Map<string, Set<string>>();
  const oppnadeUnderlag = new Map<string, Set<string>>();
  for (const s of data.spar) {
    if (!samtyckare.has(s.u) || !s.sc) continue;
    if (s.k === "scen") add(settScen, s.sc, s.u);
    if (s.k === "oppna" && s.tg?.startsWith("underlag:")) add(oppnadeUnderlag, s.sc, s.u);
  }
  for (const [id, s] of scener) {
    s.sett = settScen.get(id)?.size ?? 0;
    s.underlagOppnat = oppnadeUnderlag.get(id)?.size ?? 0;
  }
  const scenLista: ScenStat[] = [...scener.values()]
    .filter((s) => s.nadde > 0)
    .map(({ tider: _t, naddeSet: _n, ...rest }) => rest)
    .sort((a, b) => b.nadde - a.nadde || a.id.localeCompare(b.id));

  // ——— Fall
  const fallMap = new Map<string, { paborjade: Set<string>; klara: Set<string> }>();
  for (const o of omspelade) {
    if (!o.game) continue;
    for (const c of Object.keys(o.game.state.caseLevel)) {
      const f = fallMap.get(c) ?? { paborjade: new Set(), klara: new Set() };
      f.paborjade.add(o.omgang.user);
      if (o.game.state.klara?.includes(c)) f.klara.add(o.omgang.user);
      fallMap.set(c, f);
    }
  }
  // Svårigheten: varje spelares första försök i fallet, snittet av poängen för valen delat med maxpoängen.
  const forsta = new Map<string, Map<string, number[]>>();
  for (const o of omspelade) {
    if (!o.game) continue;
    for (const ob of o.game.state.observations) {
      if (ob.attempt !== 1) continue;
      const perSpelare = forsta.get(ob.case) ?? new Map<string, number[]>();
      const xs = perSpelare.get(o.omgang.user) ?? [];
      xs.push(POANGREGLER.niva[ob.level] / POANGREGLER.niva.visat);
      perSpelare.set(o.omgang.user, xs);
      forsta.set(ob.case, perSpelare);
    }
  }
  const andelar = new Map<string, number[]>();
  for (const [c, perSpelare] of forsta)
    andelar.set(
      c,
      [...perSpelare.values()].map((xs) => xs.reduce((a, x) => a + x, 0) / xs.length),
    );
  const grader = svarighetsrang(andelar);
  const fall: FallStat[] = [...fallMap.entries()]
    .map(([id, f]) => ({
      id,
      titel: course.cases?.[id]?.title ?? id,
      arena: course.cases?.[id]?.arena ?? "",
      paborjade: f.paborjade.size,
      klara: f.klara.size,
      svarighet: grader.get(id) ?? { spelare: 0, andel: null, grad: null, rang: null },
    }))
    .sort((a, b) => b.paborjade - a.paborjade);

  // ——— Kriterier
  const kritLabel = (k: string) => {
    const [sk, id] = k.split(".");
    return course.skills[sk!]?.criteria.find((c) => c.id === id)?.label ?? k;
  };
  const krit = new Map<string, KritStat>();
  const kr = (k: string) => {
    let x = krit.get(k);
    if (!x) {
      x = {
        nyckel: k,
        label: kritLabel(k),
        obs: { visat: 0, delvis: 0, ej: 0 },
        personer: { visat: 0, delvis: 0, ej: 0, otillrackligt: 0 },
        bedomning: { n: 0, bedomareEniga: 0, motorEnig: 0 },
      };
      krit.set(k, x);
    }
    return x;
  };
  for (const sk of Object.values(course.skills)) for (const c of sk.criteria) kr(`${sk.id}.${c.id}`);
  for (const o of omspelade)
    for (const st of o.steg)
      for (const ob of st.obs)
        if (ob.niva === "visat" || ob.niva === "delvis" || ob.niva === "ej") kr(ob.krit).obs[ob.niva]++;
  for (const p of personer)
    for (const [k, v] of Object.entries(p.kriterier))
      if (v === "visat" || v === "delvis" || v === "ej" || v === "otillrackligt") kr(k).personer[v]++;
  // Bedömarnas överensstämmelse gäller alla, oavsett grupp: den säger något om innehållet, inte om spelarna.
  for (const b of data.bedomning) {
    const x = kr(b.krit);
    x.bedomning.n++;
    if (b.a && b.a === b.b) {
      x.bedomning.bedomareEniga++;
      if (b.motor === b.a) x.bedomning.motorEnig++;
    }
  }
  const kriterier = [...krit.values()].filter(
    (k) =>
      k.obs.visat + k.obs.delvis + k.obs.ej + k.bedomning.n > 0 || Object.values(k.personer).some(Boolean),
  );

  // ——— Grupper (bara i helheten)
  const totVisat = (k: string) => {
    const x = krit.get(k);
    if (!x) return null;
    const n = x.obs.visat + x.obs.delvis + x.obs.ej;
    return n ? { andel: x.obs.visat / n, n } : null;
  };
  const grupper: GruppStat[] = data.grupper
    .filter((g) => !valdGrupp || g.id === valdGrupp)
    .map((g) => {
      const ps = personer.filter((p) => p.grupp === g.id);
      const ids = new Set(ps.map((p) => p.id));
      const kk: Record<string, { visat: number; n: number }> = {};
      for (const o of omspelade)
        if (ids.has(o.omgang.user))
          for (const st of o.steg)
            for (const ob of st.obs) {
              const x = kk[ob.krit] ?? { visat: 0, n: 0 };
              x.n++;
              if (ob.niva === "visat") x.visat++;
              kk[ob.krit] = x;
            }
      const tot = Object.values(kk).reduce((a, x) => ({ v: a.v + x.visat, n: a.n + x.n }), { v: 0, n: 0 });
      return {
        id: g.id,
        namn: g.namn,
        kod: g.kod,
        spelare: ps.length,
        aktiva7: ps.filter((p) => p.senast && nu - ms(p.senast) < 7 * 86_400_000).length,
        medianAktivMin: median(ps.map((p) => p.aktivMin)),
        fallKlaraMedian: median(ps.map((p) => p.fallKlara)),
        visatAndel: tot.n ? avrunda(tot.v / tot.n, 2) : null,
        kriterier: kk,
      };
    });

  // ——— Aktivitet per dag, de senaste 30 dagarna
  const dagar = new Map<string, { spelare: Set<string>; val: number }>();
  for (let i = 29; i >= 0; i--) {
    const d = new Date(nu - i * 86_400_000).toISOString().slice(0, 10);
    dagar.set(d, { spelare: new Set(), val: 0 });
  }
  for (const o of omspelade)
    for (const st of o.steg) {
      const d = dagar.get(new Date(st.t).toISOString().slice(0, 10));
      if (!d) continue;
      d.spelare.add(o.omgang.user);
      if (st.kind === "choose") d.val++;
    }
  const perDag = [...dagar.entries()].map(([dag, d]) => ({ dag, spelare: d.spelare.size, val: d.val }));

  // ——— Nyckeltal
  const valtider = personer.map((p) => p.medianValS).filter((x): x is number => x !== null);
  const nyckeltal = {
    spelare: personer.length,
    inloggade: personer.filter((p) => !p.gast).length,
    gaster: personer.filter((p) => p.gast).length,
    aktiva7: personer.filter((p) => p.senast && nu - ms(p.senast) < 7 * 86_400_000).length,
    samtyckt: personer.filter((p) => p.samtycke).length,
    omgangar: omspelade.length,
    avslutade: omspelade.filter((o) => o.game?.state.finished).length,
    val: personer.reduce((s, p) => s + p.val, 0),
    ledtradar: personer.reduce((s, p) => s + p.ledtrad, 0),
    omval: personer.reduce((s, p) => s + p.omval, 0),
    medianAktivMin: median(personer.map((p) => p.aktivMin)),
    medianValS: avrunda(median(valtider)),
    fallKlara: personer.reduce((s, p) => s + p.fallKlara, 0),
    medianFallKlara: median(personer.map((p) => p.fallKlara)),
    aterkommer: personer.filter((p) => p.besok > 1).length,
  };

  const anv = anvandning(data.spar, new Set([...userSet].filter((u) => samtyckare.has(u))));

  // ——— Avvikelser
  const noter = new Map(data.noteringar.map((n) => [n.nyckel, n]));
  const avv: Avvikelse[] = [];
  const flagga = (
    regel: string,
    nyckel: string,
    niva: Niva,
    beskrivning: string,
    n: number,
    extra: Partial<Avvikelse> = {},
  ) => {
    const r = REGEL[regel]!;
    const no = noter.get(nyckel);
    avv.push({
      nyckel,
      regel,
      omrade: r.omrade,
      niva,
      rubrik: r.rubrik,
      beskrivning,
      forslag: r.forslag,
      n,
      status: no?.status ?? "ny",
      notering: no?.notering ?? null,
      ...extra,
    });
  };
  const scenNamn = (s: ScenStat) => `”${s.titel}” (${s.fallTitel})`;

  const medianer = scenLista.map((s) => s.medianS).filter((x): x is number => x !== null);
  const allaMedian = median(medianer);
  for (const s of scenLista) {
    if (s.nadde >= 5 && s.stannade >= 3 && andel(s.stannade, s.nadde) >= 0.25)
      flagga(
        "avhopp",
        `avhopp:${s.id}`,
        andel(s.stannade, s.nadde) >= 0.4 ? "hog" : "medel",
        `${s.stannade} av ${s.nadde} (${pct(andel(s.stannade, s.nadde))}) har stannat i ${scenNamn(s)}.`,
        s.stannade,
        { scen: s.id },
      );
    if (allaMedian && s.val >= 5 && s.medianS !== null) {
      if (s.medianS > 2.5 * allaMedian)
        flagga(
          "tid-lang",
          `tid-lang:${s.id}`,
          s.medianS > 4 * allaMedian ? "medel" : "lag",
          `Mediantiden i ${scenNamn(s)} är ${tal(s.medianS)} s, mot ${tal(avrunda(allaMedian))} s för alla scener.`,
          s.val,
          { scen: s.id },
        );
      if (s.bedomd && s.medianS < 0.35 * allaMedian)
        flagga(
          "tid-kort",
          `tid-kort:${s.id}`,
          "lag",
          `Det bedömda valet i ${scenNamn(s)} görs på ${tal(s.medianS)} s i median, mot ${tal(avrunda(allaMedian))} s för alla scener.`,
          s.val,
          { scen: s.id },
        );
    }
    if (s.val >= 8 && s.alternativ >= 3) {
      // För sammansatta val räknas varje del för sig.
      const delar = new Map<string, { id: string; text: string; n: number }[]>();
      for (const f of s.fordelning) {
        const del = f.id.includes("=") ? f.id.split("=")[0]! : "";
        const l = delar.get(del) ?? [];
        l.push(f);
        delar.set(del, l);
      }
      for (const [del, l] of delar) {
        const tot = l.reduce((a, x) => a + x.n, 0);
        if (l.length < 3 || tot < 8) continue;
        const topp = [...l].sort((a, b) => b.n - a.n)[0]!;
        if (andel(topp.n, tot) >= 0.85)
          flagga(
            "val-dominant",
            `val-dominant:${s.id}${del ? `:${del}` : ""}`,
            s.bedomd ? "medel" : "lag",
            `”${topp.text}” väljs av ${pct(andel(topp.n, tot))} (${topp.n} av ${tot}) i ${scenNamn(s)}.`,
            tot,
            { scen: s.id },
          );
        if (tot >= 12)
          for (const x of l.filter((x) => x.n === 0))
            flagga(
              "val-oanvant",
              `val-oanvant:${s.id}:${x.id}`,
              "lag",
              `”${x.text}” har inte valts på ${tot} val i ${scenNamn(s)}.`,
              tot,
              { scen: s.id },
            );
      }
    }
    if (s.nadde >= 5 && andel(s.ledtrad, s.nadde) >= 0.4)
      flagga(
        "ledtrad",
        `ledtrad:${s.id}`,
        andel(s.ledtrad, s.nadde) >= 0.6 ? "medel" : "lag",
        `${s.ledtrad} av ${s.nadde} (${pct(andel(s.ledtrad, s.nadde))}) bad om ledtråd i ${scenNamn(s)}.`,
        s.ledtrad,
        { scen: s.id },
      );
    if (s.nadde >= 5 && andel(s.omval, s.nadde) >= 0.3)
      flagga(
        "omval",
        `omval:${s.id}`,
        andel(s.omval, s.nadde) >= 0.5 ? "medel" : "lag",
        `${s.omval} av ${s.nadde} (${pct(andel(s.omval, s.nadde))}) gjorde om valet i ${scenNamn(s)}.`,
        s.omval,
        { scen: s.id },
      );
    if (s.harUnderlag && s.sett >= 5 && andel(s.underlagOppnat, s.sett) < 0.2)
      flagga(
        "underlag",
        `underlag:${s.id}`,
        "medel",
        `${s.underlagOppnat} av ${s.sett} som såg ${scenNamn(s)} öppnade underlaget.`,
        s.sett,
        { scen: s.id },
      );
  }

  for (const k of kriterier) {
    const n = k.obs.visat + k.obs.delvis + k.obs.ej;
    if (n >= 10 && andel(k.obs.visat, n) >= 0.9)
      flagga(
        "kriterium-latt",
        `kriterium-latt:${k.nyckel}`,
        "medel",
        `${k.nyckel} ${k.label}: ${pct(andel(k.obs.visat, n))} av ${n} observationer är visat.`,
        n,
        { krit: k.nyckel },
      );
    if (n >= 10 && andel(k.obs.visat, n) <= 0.1)
      flagga(
        "kriterium-svart",
        `kriterium-svart:${k.nyckel}`,
        andel(k.obs.ej, n) >= 0.6 ? "hog" : "medel",
        `${k.nyckel} ${k.label}: ${pct(andel(k.obs.visat, n))} av ${n} observationer är visat, ${pct(andel(k.obs.ej, n))} ej visat.`,
        n,
        { krit: k.nyckel },
      );
    const b = k.bedomning;
    if (b.n >= 5 && andel(b.bedomareEniga, b.n) < 0.6)
      flagga(
        "bedomare-oense",
        `bedomare-oense:${k.nyckel}`,
        "medel",
        `${k.nyckel} ${k.label}: bedömarna är överens i ${b.bedomareEniga} av ${b.n} val.`,
        b.n,
        { krit: k.nyckel },
      );
    if (b.bedomareEniga >= 5 && andel(b.motorEnig, b.bedomareEniga) < 0.6)
      flagga(
        "oenighet",
        `oenighet:${k.nyckel}`,
        andel(b.motorEnig, b.bedomareEniga) < 0.4 ? "hog" : "medel",
        `${k.nyckel} ${k.label}: där bedömarna är överens håller motorn med i ${b.motorEnig} av ${b.bedomareEniga}.`,
        b.bedomareEniga,
        { krit: k.nyckel },
      );
  }

  const borjat = personer.filter((p) => p.fallPaborjade > 0);
  if (borjat.length >= 8 && andel(borjat.filter((p) => p.fallKlara > 0).length, borjat.length) < 0.5)
    flagga(
      "fullfoljer",
      "fullfoljer",
      "hog",
      `${borjat.filter((p) => p.fallKlara > 0).length} av ${borjat.length} som börjat har spelat klart minst ett fall.`,
      borjat.length,
    );
  const medVal = personer.filter((p) => p.val >= 5);
  const snabba = medVal.filter((p) => p.flaggor.includes("person-snabb"));
  if (medVal.length >= 8 && andel(snabba.length, medVal.length) >= 0.25)
    flagga(
      "snabbklick",
      "snabbklick",
      "medel",
      `${snabba.length} av ${medVal.length} spelare har en mediantid per val under 6 sekunder.`,
      snabba.length,
    );
  if (personer.length >= 8 && andel(nyckeltal.aterkommer, personer.length) < 0.3)
    flagga(
      "aterkommer",
      "aterkommer",
      "medel",
      `${nyckeltal.aterkommer} av ${personer.length} har spelat vid mer än ett tillfälle.`,
      personer.length,
    );
  if (anv.samtyckt >= 8)
    for (const rum of ["register", "utveckling", "losblad", "evidens", "begrepp"]) {
      const v = anv.vyer.find((x) => x.target === rum);
      const n = v?.besokare ?? 0;
      if (andel(n, anv.samtyckt) < 0.1)
        flagga(
          "rum-oanvant",
          `rum-oanvant:${rum}`,
          "lag",
          `${n} av ${anv.samtyckt} med samtycke har öppnat ${rum}.`,
          anv.samtyckt,
        );
    }
  for (const f of anv.fel)
    if (f.n >= 3 || f.personer >= 2)
      flagga(
        "fel",
        `fel:${f.target.slice(0, 120)}`,
        f.personer >= 3 ? "hog" : "medel",
        `”${f.target}” har inträffat ${f.n} gånger hos ${f.personer} spelare.`,
        f.personer,
      );
  const trasiga = omspelade.filter((o) => o.fel);
  if (trasiga.length)
    flagga(
      "omspelning",
      "omspelning",
      trasiga.length >= 3 ? "hog" : "medel",
      `${trasiga.length} omgångar går inte att spela om (versioner: ${[...new Set(trasiga.map((o) => o.omgang.version))].join(", ")}).`,
      trasiga.length,
    );

  for (const p of personer)
    for (const f of p.flaggor) {
      if (f === "omspelning") continue;
      const namn = p.namn ?? p.email ?? `gäst ${p.id.slice(0, 8)}`;
      const text =
        f === "person-snabb"
          ? `${namn}: ${tal(p.medianValS)} s per val i median, på ${p.val} val.`
          : f === "person-stod"
            ? `${namn}: ${p.ledtrad} ledtrådar och ${p.omval} omval på ${p.val} val.`
            : `${namn}: senast aktiv ${p.senast?.slice(0, 10)}, ${p.fallKlara} av ${p.fallPaborjade} fall klara.`;
      flagga(f, `${f}:${p.id}`, "lag", text, 1, { person: p.id });
    }

  if (!valdGrupp)
    for (const g of grupper) {
      if (g.spelare < 4) continue;
      for (const [k, x] of Object.entries(g.kriterier)) {
        const tot = totVisat(k);
        if (!tot || tot.n < 10 || x.n < 4) continue;
        const d = x.visat / x.n - tot.andel;
        if (Math.abs(d) >= 0.3)
          flagga(
            "grupp-avviker",
            `grupp-avviker:${g.id}:${k}`,
            Math.abs(d) >= 0.45 ? "medel" : "lag",
            `${g.namn}: ${k} ${kritLabel(k)} visas i ${pct(x.visat / x.n)} mot ${pct(tot.andel)} för alla (${d > 0 ? "högre" : "lägre"}).`,
            g.spelare,
            { grupp: g.id, krit: k },
          );
      }
    }

  avv.sort((a, b) => RANK[b.niva] - RANK[a.niva] || b.n - a.n || a.nyckel.localeCompare(b.nyckel));

  return {
    nu: new Date(nu).toISOString(),
    grupp: valdGrupp,
    nyckeltal,
    perDag,
    grupper,
    fall,
    scener: scenLista,
    kriterier,
    personer: personer.sort((a, b) => (b.senast ?? "").localeCompare(a.senast ?? "")),
    anvandning: anv,
    avvikelser: avv,
    steg: utvecklingssteg(avv, scenLista),
    regler: REGLER,
  };
}

// ———————————————————————————————————————————— Utvecklingssteg

/**
 * Lärdomarna som åtgärder: avvikelser i samma scen eller samma kriterium blir ett steg, och stegen ordnas efter
 * hur allvarligt och hur många som berörs. Hanterade avvikelser (åtgärdad, ignorerad) ger inga steg.
 */
export function utvecklingssteg(avv: Avvikelse[], scener: ScenStat[]): Steg[] {
  const oppna = avv.filter(
    (a) => a.status !== "atgardad" && a.status !== "ignorerad" && a.omrade !== "person",
  );
  const grupper = new Map<string, Avvikelse[]>();
  for (const a of oppna) {
    const k = a.scen ? `scen:${a.scen}` : a.krit && a.omrade === "bedomning" ? `krit:${a.krit}` : a.regel;
    const l = grupper.get(k) ?? [];
    l.push(a);
    grupper.set(k, l);
  }
  const titel = (id: string) => scener.find((s) => s.id === id);
  const steg: Steg[] = [...grupper.entries()]
    .map(([nyckel, l]) => {
      const varst = Math.max(...l.map((a) => RANK[a.niva]));
      const poang = varst * 10 + l.length * 3 + Math.min(10, Math.max(...l.map((a) => a.n)));
      const forsta = l[0]!;
      const s = forsta.scen ? titel(forsta.scen) : undefined;
      const rubrik = forsta.scen
        ? `Se över scenen ”${s?.titel ?? forsta.scen}” i ${s?.fallTitel ?? "fallet"}`
        : nyckel.startsWith("krit:")
          ? `Kalibrera ${forsta.krit}`
          : forsta.rubrik;
      return {
        nyckel,
        omrade: forsta.omrade,
        prioritet: (poang >= 33 ? 1 : poang >= 22 ? 2 : 3) as 1 | 2 | 3,
        rubrik,
        signaler: l.map((a) => a.beskrivning),
        forslag: [...new Set(l.map((a) => a.forslag))],
        berorda: Math.max(...l.map((a) => a.n)),
        avvikelser: l.map((a) => a.nyckel),
        _poang: poang,
      };
    })
    .sort((a, b) => b._poang - a._poang)
    .map(({ _poang, ...rest }) => rest);
  return steg;
}

// ———————————————————————————————————————————— En person i detalj

export function personDetalj(course: Course, data: Indata, userId: string, nu: number): PersonDetalj | null {
  const u = data.users.find((x) => x.id === userId);
  if (!u) return null;
  const perOmgang = new Map<string, Handelse[]>();
  for (const h of data.handelser) {
    const l = perOmgang.get(h.p) ?? [];
    l.push(h);
    perOmgang.set(h.p, l);
  }
  const oms = data.omgangar
    .filter((o) => o.user === userId && o.kurs === course.id)
    .map((o) => spelaOm(course, o, perOmgang.get(o.id) ?? []));
  const rad = personRad(course, u, oms, nu);
  const titel = (id: string) => {
    try {
      const s = sceneOf(course, id);
      return { titel: s.title, fall: course.cases?.[s.case]?.title ?? s.case };
    } catch {
      return { titel: id, fall: "" };
    }
  };
  const spar = u.samtycke ? data.spar.filter((s) => s.u === userId) : [];
  const perBesok = new Map<string, Spar[]>();
  for (const s of spar) {
    const l = perBesok.get(s.sid) ?? [];
    l.push(s);
    perBesok.set(s.sid, l);
  }
  const besok = [...perBesok.entries()]
    .map(([sid, l]) => {
      l.sort((a, b) => ms(a.t) - ms(b.t));
      const start = l[0]!.t;
      const slut = l[l.length - 1]!.t;
      return {
        sid,
        start,
        slut,
        min: Math.round((ms(slut) - ms(start)) / 6000) / 10,
        vyer: l.filter((s) => s.k === "vy" && s.tg).map((s) => s.tg!),
        skarm: l.find((s) => s.k === "session")?.tg ?? null,
      };
    })
    .sort((a, b) => b.start.localeCompare(a.start));
  return {
    rad,
    grupp: data.grupper.find((g) => g.id === u.grupp)?.namn ?? null,
    omgangar: oms.map((o) => ({
      id: o.omgang.id,
      version: o.omgang.version,
      status: o.omgang.status,
      skapad: o.omgang.skapad,
      fel: o.fel,
      steg: o.steg.map(({ fritext, ...s }) => ({
        ...s,
        ...titel(s.scen),
        // Fritexterna visas bara för den som samtyckt till att användningen studeras.
        ...(u.samtycke && fritext ? { fritext } : {}),
      })),
    })),
    anvandning: anvandning(spar, new Set([userId])),
    besok,
  };
}

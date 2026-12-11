// Gruppläget: en grupp spelar ett fall tillsammans, till exempel i ett klassrum med en skärm. Alla röstar på
// samma valpunkt, sedan visas hur gruppen röstade och hur varje alternativ bedöms, och gruppen samtalar innan
// berättelsen går vidare på det val som ledaren för passet väljer (oftast det flesta röstade på).
//
// Bedömningen gäller valet, inte utfallet: varje alternativ bedöms ur läget före valet, precis som i spelet, och
// poängen för en röst kommer bara ur den bedömningen. Modulen är ren: ingen slump, ingen klocka, ingen databas.
import { newGame, sceneOf, step, type Game } from "./state.ts";
import { view } from "./view.ts";
import { POANGREGLER } from "./poang.ts";
import type { Course, Level } from "./types.ts";

export interface GruppFall {
  id: string;
  titel: string;
  arena: string;
  /** Scenen där fallet börjar. */
  scen: string;
  mode: "ovning" | "prov";
}

export interface GruppAlternativ {
  id: string;
  label: string;
  detail?: string;
}

export interface GruppSteg {
  scen: string;
  fall: string;
  titel: string;
  klocka: string;
  berattelse: { who?: string; name?: string; text: string; kind?: string }[];
  alternativ: GruppAlternativ[];
  /** Fallet är slut: ingen fler valpunkt i det här fallet. Slutscenens text visas ändå i berättelsen. */
  slut: boolean;
  /** Ett enda sätt att gå vidare: en passage att läsa, inte ett beslut att rösta om. */
  passage: boolean;
  /** Valet här är det sista: efter det är fallet slut. */
  sista: boolean;
}

export interface GruppBedomning {
  kriterium: string;
  label: string;
  niva: Level;
  varfor: string;
}

export interface GruppAlternativBedomning {
  /** Poängen för en röst på alternativet: snittet av nivåpoängen, avrundat, 0–3. Noll utan bedömning. */
  poang: number;
  /** Den högsta nivån bland bedömningarna, eller null om alternativet inte bedöms. */
  niva: Level | null;
  bedomning: GruppBedomning[];
}

/** Val som inte hör hemma i en gemensam röstning: att pausa, hoppa över eller återuppta något annat. */
const SIDOVAL = /^(pausa|hoppa-|fortsatt-|ateruppta-)/;

/** Fall som går att spela i grupp: de har en ingång och inga scener där man bygger ett eget svar av delar. */
export function gruppFall(course: Course): GruppFall[] {
  const ut: GruppFall[] = [];
  const sedda = new Set<string>();
  for (const o of course.offers) {
    const sc = course.scenes[o.scene];
    if (!sc || sedda.has(sc.case) || sc.case === "knut") continue;
    const scener = Object.values(course.scenes).filter((x) => x.case === sc.case);
    if (scener.some((x) => (x.compose ?? []).length > 0)) continue;
    sedda.add(sc.case);
    const info = course.cases?.[sc.case];
    ut.push({
      id: sc.case,
      titel: info?.title ?? sc.case,
      arena: info?.arena ?? "",
      scen: o.scene,
      mode: sc.mode,
    });
  }
  return ut.sort((a, b) => a.titel.localeCompare(b.titel, "sv"));
}

/** Spelar gruppens gemensamma väg: fallets första scen och sedan valen i ordning. Kastar om ett val är ogiltigt. */
export function gruppSpel(course: Course, fall: string, val: string[]): Game {
  const f = gruppFall(course).find((x) => x.id === fall);
  if (!f) throw new Error(`Fallet ${fall} går inte att spela i grupp.`);
  let g = newGame(course, f.scen);
  for (const v of val) g = step(course, g, { kind: "choose", seq: g.state.seq, choice: v });
  return g;
}

/** Läget för gruppen: berättelsen fram till valet och alternativen att rösta på. */
export function gruppSteg(course: Course, game: Game, fall: string): GruppSteg {
  const v = view(course, game);
  const scene = sceneOf(course, game.state.scene);
  const alternativ = v.choices.filter((c) => !SIDOVAL.test(c.id));
  // Var hamnar gruppen efter ett val? Utanför fallet (knutpunkten) betyder att fallet är slut.
  const efterVal = (g: Game, id: string) => step(course, g, { kind: "choose", seq: g.state.seq, choice: id });
  const lamnarFran = (g: Game, id: string) => {
    const efter = efterVal(g, id);
    return efter.state.finished || sceneOf(course, efter.state.scene).case !== fall;
  };
  const lamnar = (id: string) => lamnarFran(game, id);
  // Efter valet återstår bara fallets slutscen, vars enda väg leder ut ur fallet.
  const slutar = (id: string) => {
    if (lamnar(id)) return true;
    const efter = efterVal(game, id);
    const nasta = view(course, efter).choices.filter((c) => !SIDOVAL.test(c.id));
    return nasta.length === 0 || nasta.every((c) => lamnarFran(efter, c.id));
  };
  // Slutscenen: alla vägar härifrån leder ut ur fallet. Den läses, men röstas inte om.
  const slut =
    v.finished ||
    v.knot ||
    scene.case !== fall ||
    alternativ.length === 0 ||
    alternativ.every((a) => lamnar(a.id));
  const passage = !slut && alternativ.length === 1;
  return {
    scen: v.sceneId,
    fall,
    titel: v.title,
    klocka: v.clock,
    berattelse: v.paragraphs.map((p) => ({ who: p.who, name: p.name, text: p.text, kind: p.kind })),
    alternativ: slut ? [] : alternativ.map(({ id, label, detail }) => ({ id, label, detail })),
    slut,
    passage,
    sista: !slut && alternativ.every((a) => slutar(a.id)),
  };
}

/**
 * Bedömningen av varje alternativ i läget före valet. Den läses ur de observationer motorn gör när valet tas,
 * innan något av följderna har hänt i berättelsen.
 */
export function bedomAlternativ(
  course: Course,
  game: Game,
  fall: string,
): Record<string, GruppAlternativBedomning> {
  const ut: Record<string, GruppAlternativBedomning> = {};
  const fore = game.state.observations.length;
  for (const a of gruppSteg(course, game, fall).alternativ) {
    const efter = step(course, game, { kind: "choose", seq: game.state.seq, choice: a.id });
    const nya = efter.state.observations.slice(fore);
    const bedomning = nya.map((o) => {
      const krit = course.skills[o.skill]?.criteria.find((c) => c.id === o.crit);
      return {
        kriterium: `${o.skill}.${o.crit}`,
        label: krit?.label ?? o.crit,
        niva: o.level,
        varfor: o.why,
      };
    });
    const summa = nya.reduce((s, o) => s + POANGREGLER.niva[o.level], 0);
    const ordning: Level[] = ["visat", "delvis", "ej"];
    ut[a.id] = {
      poang: nya.length ? Math.round(summa / nya.length) : 0,
      niva: nya.length ? (ordning.find((l) => nya.some((o) => o.level === l)) ?? null) : null,
      bedomning,
    };
  }
  return ut;
}

/** Det alternativ flest röstade på. Lika: det som står först bland alternativen. Null utan röster. */
export function flestRoster(alternativ: GruppAlternativ[], roster: Record<string, number>): string | null {
  let bast: string | null = null;
  for (const a of alternativ)
    if ((roster[a.id] ?? 0) > 0 && (bast === null || roster[a.id]! > roster[bast]!)) bast = a.id;
  return bast;
}

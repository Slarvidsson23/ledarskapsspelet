// Grupplägets logik i spelservern, utan databas: spela gruppens väg, räkna poängen för en röst och bygga
// svaret till klienten. Bedömningen av alternativen skickas bara när ledaren har öppnat visningen, så att
// ingen kan läsa sig till det bästa svaret medan röstningen pågår. Testas med deno test.
import {
  bedomAlternativ,
  gruppFall,
  gruppSpel,
  gruppSteg,
  type Course,
  type GruppAlternativBedomning,
  type GruppSteg,
} from "@ledarskapsspelet/engine";

export type Fas = "samlas" | "rosta" | "visa" | "slut";

/** En rad ur databasens las_klassrum. */
export interface KlassrumRad {
  kod: string;
  fall: string;
  val: string[];
  steg: number;
  runda: 0 | 1;
  fas: Fas;
  antal_lag: number;
  ledare: boolean;
  deltagare: number;
  svar: number;
  jag: {
    alias: string;
    lag: number | null;
    synas: boolean;
    rost: string | null;
    forsta: string | null;
    poang: number;
  } | null;
  fordelning: Record<string, number> | null;
  fordelning_forsta: Record<string, number> | null;
  lag: { lag: number; medlemmar: number; snitt: number | null }[] | null;
  lyft: { alias: string; lyft: number }[] | null;
}

export interface KlassrumSvar extends Omit<KlassrumRad, "val"> {
  titel: string;
  stegInfo: GruppSteg;
  /** Antal valpunkter gruppen gått igenom. */
  valpunkter: number;
  /** Bara i visningsfasen. */
  bedomning: Record<string, GruppAlternativBedomning> | null;
}

const ID = /^[a-z0-9_.\-]{1,64}$/i;

export function kanSpelasIGrupp(course: Course, fall: unknown): fall is string {
  return typeof fall === "string" && ID.test(fall) && gruppFall(course).some((f) => f.id === fall);
}

/** Läget för klienten. Bedömningen följer med bara när ledaren visar den. */
export function byggSvar(course: Course, rad: KlassrumRad): KlassrumSvar {
  const game = gruppSpel(course, rad.fall, rad.val);
  const stegInfo = gruppSteg(course, game, rad.fall);
  const { val: _val, ...rest } = rad;
  return {
    ...rest,
    titel: course.cases?.[rad.fall]?.title ?? rad.fall,
    stegInfo,
    valpunkter: rad.val.length,
    bedomning: rad.fas === "visa" && !stegInfo.slut ? bedomAlternativ(course, game, rad.fall) : null,
  };
}

/** Poängen för en röst, ur motorns bedömning av alternativet. Null om alternativet inte finns här. */
export function poangForRost(course: Course, fall: string, val: string[], rost: unknown): number | null {
  if (typeof rost !== "string" || !ID.test(rost)) return null;
  const game = gruppSpel(course, fall, val);
  const b = bedomAlternativ(course, game, fall);
  return rost in b ? b[rost]!.poang : null;
}

/** Gruppens nya väg när berättelsen går vidare på valet. Null om valet inte finns i valpunkten. */
export function vidare(course: Course, fall: string, val: string[], nytt: unknown): string[] | null {
  if (typeof nytt !== "string" || !ID.test(nytt)) return null;
  const steg = gruppSteg(course, gruppSpel(course, fall, val), fall);
  if (steg.slut || !steg.alternativ.some((a) => a.id === nytt)) return null;
  return [...val, nytt];
}

/** Är gruppens väg slut efter valen? */
export function arSlut(course: Course, fall: string, val: string[]): boolean {
  return gruppSteg(course, gruppSpel(course, fall, val), fall).slut;
}

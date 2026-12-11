// Grupplägets logik i spelservern, utan databas: spela gruppens väg, räkna poängen för en röst och bygga
// svaret till klienten. Bedömningen av alternativen skickas bara när ledaren har öppnat visningen, så att
// ingen kan läsa sig till det bästa svaret medan röstningen pågår. Testas med deno test.
import {
  bedomAlternativ,
  flestRoster,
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
  /** Bedömningen av alternativen visas först efter andra röstningen. */
  analys_efter?: boolean;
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
  lag: { lag: number; medlemmar: number; svar?: number; snitt: number | null }[] | null;
  lyft: { alias: string; lyft: number }[] | null;
  /** Skälen till att byta i andra röstningen, utan alias. Från tre röster. */
  skal?: string[] | null;
  /** När passet är slut: röster per valpunkt och runda. */
  historik?: { steg: number; runda: 0 | 1; svar: number; fordelning: Record<string, number> | null }[] | null;
}

/** En valpunkt i sammanfattningen när passet är slut. */
export interface Sammanfattning {
  titel: string;
  alternativ: { id: string; label: string; niva: string | null }[];
  /** Det berättelsen gick vidare med. */
  valt: string;
  /** Flest röster i den senaste röstningen, när fördelningen går att visa. */
  flest: string | null;
  fore: Record<string, number> | null;
  efter: Record<string, number> | null;
  svar: number;
}

export interface KlassrumSvar extends Omit<KlassrumRad, "val"> {
  titel: string;
  stegInfo: GruppSteg;
  /** Antal valpunkter gruppen gått igenom. */
  valpunkter: number;
  /** Bara i visningsfasen, och med analys_efter först efter andra röstningen. */
  bedomning: Record<string, GruppAlternativBedomning> | null;
  /** Bara när passet är slut. */
  sammanfattning: Sammanfattning[] | null;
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
  const analysNu = rad.fas === "visa" && !stegInfo.slut && (!rad.analys_efter || rad.runda === 1);
  return {
    ...rest,
    titel: course.cases?.[rad.fall]?.title ?? rad.fall,
    stegInfo,
    valpunkter: rad.val.length,
    bedomning: analysNu ? bedomAlternativ(course, game, rad.fall) : null,
    sammanfattning: rad.fas === "slut" ? sammanfatta(course, rad) : null,
  };
}

/** Gruppens väg valpunkt för valpunkt, med röster före och efter samtalet när de går att visa. */
export function sammanfatta(course: Course, rad: KlassrumRad): Sammanfattning[] {
  const ut: Sammanfattning[] = [];
  for (let i = 0; i < rad.val.length; i++) {
    const g = gruppSpel(course, rad.fall, rad.val.slice(0, i));
    const s = gruppSteg(course, g, rad.fall);
    // En sidvändning (ett enda sätt att gå vidare) är inget beslut och hör inte hemma i sammanfattningen.
    if (s.passage) continue;
    const b = bedomAlternativ(course, g, rad.fall);
    const h = (runda: 0 | 1) => (rad.historik ?? []).find((x) => x.steg === i && x.runda === runda);
    const fore = h(0)?.fordelning ?? null;
    const efter = h(1)?.fordelning ?? null;
    const sist = efter ?? fore;
    ut.push({
      titel: s.titel,
      alternativ: s.alternativ.map((a) => ({ id: a.id, label: a.label, niva: b[a.id]?.niva ?? null })),
      valt: rad.val[i]!,
      flest: sist ? flestRoster(s.alternativ, sist) : null,
      fore,
      efter,
      svar: Math.max(h(0)?.svar ?? 0, h(1)?.svar ?? 0),
    });
  }
  return ut;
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

// Spelmotorns datatyper. Innehållet (kapitel, scener, kriterier) beskrivs med de här typerna i packages/content.
// Allt är rena data eller rena funktioner av tillståndet: samma händelser ger alltid samma tillstånd.

/** Övning: ledtrådar och omval finns. Prov: villkoren är fasta och stöd registreras. */
export type Mode = "ovning" | "prov";

/** Tre lägen per kriterium i pilotbedömningen, enligt arbetsboken. */
export type Level = "visat" | "delvis" | "ej";

/** Sammanfattat läge för ett kriterium. "otillrackligt" när ingen scen har gett underlag. */
export type CritStatus = Level | "otillrackligt";

export type Value = number | boolean | string;

/** Spelaren heter alltid "du" i karaktärsminnet. */
export const PLAYER = "du";

export interface Character {
  id: string;
  name: string;
  /** Kort roll, t.ex. "verksamhetschef". Visas i rollistan. */
  role: string;
  /** Mandat, kunskap och inflytande, som spelaren kan läsa i rollistan. */
  mandate: string;
}

export interface Skill {
  id: string;
  label: string;
  /** Lärandemålet som en observerbar handling. */
  goal: string;
  criteria: Criterion[];
  /** Antal olika fall med självständigt visat kriterium som krävs. Pilotregel: 2. */
  requiredCases: number;
}

export interface Criterion {
  id: string;
  label: string;
  /** Vad bedömaren letar efter. */
  lookFor: string;
}

export interface Paragraph {
  /** Karaktärens id för en replik. Saknas: berättartext. */
  who?: string;
  text: string;
  /** "tanke" visas som spelarens egen iakttagelse, "notis" som ett meddelande eller en skärm. */
  kind?: "tanke" | "notis";
}

export type Effect =
  | { t: "set"; k: string; v: Value }
  | { t: "add"; k: string; d: number }
  /** Personerna får veta något. Används för vem som bevittnat eller hört vad. */
  | { t: "learn"; who: string[]; fact: string }
  /** Ett uttryckligt åtagande med tidsgräns. Förfaller av sig självt om det inte hålls i tid. */
  | { t: "promise"; id: string; to: string[]; what: string; due: number }
  | { t: "keep"; id: string }
  | { t: "trust"; who: string; d: number }
  /** En fördröjd följd: flaggan sätts när klockan når fram. */
  | { t: "schedule"; id: string; at: number; set: string }
  | { t: "log"; text: string };

export interface ObsSpec {
  skill: string;
  crit: string;
  level: Level;
  /** Återkopplingen, förankrad i villkoren i just den här scenen. */
  why: string;
}

/** Det spelaren gör: en handling i världen som kan ge bedömningsunderlag. */
export interface Outcome {
  minutes?: number;
  effects?: Effect[];
  observe?: ObsSpec[];
  next: string;
  /** Vad som hände, med spelarens ord. Visas i återblicken. */
  log?: string;
}

export interface Choice {
  id: string;
  label: string;
  detail?: string;
  /** Tidsåtgång visas för spelaren så att tid kan gå genom valen i stället för genom läshastighet. */
  minutes?: number;
  when?: (c: Ctx) => boolean;
  resolve: (c: Ctx) => Outcome;
}

export interface SlotOption {
  id: string;
  label: string;
  when?: (c: Ctx) => boolean;
}

export interface Slot {
  id: string;
  label: string;
  options: SlotOption[];
}

/**
 * Ett konstruerat svar: spelaren sätter ihop ett meddelande av delar (mottagare, budskap, begäran, löfte).
 * Kombinationen avgör följden och bedömningen. Det mäter mer än att känna igen ett färdigt alternativ.
 */
export interface Compose {
  id: string;
  label: string;
  detail?: string;
  minutes?: number;
  when?: (c: Ctx) => boolean;
  slots: Slot[];
  /** Förhandsvisning av meddelandet, i spelarens röst. */
  preview: (c: Ctx, picks: Record<string, string>) => string;
  resolve: (c: Ctx, picks: Record<string, string>) => Outcome;
}

export interface Scene {
  id: string;
  /** Fallet scenen hör till. Bedömningen räknar fall, inte scener. */
  case: string;
  title: string;
  mode: Mode;
  /** Scenens klocka sätts när spelaren kommer in, om den anges (minuter från kapitlets måndag 00.00). */
  setClock?: number;
  /** Ett nytt fall i en annan arbetsvecka: klockan sätts även om den går bakåt. */
  freshCase?: boolean;
  onEnter?: (c: Ctx) => Effect[];
  body: (c: Ctx) => Paragraph[];
  choices?: Choice[];
  compose?: Compose[];
  /** Ledtråd i övning. Att använda den registreras som stöd. */
  hint?: string;
  /** Fråga efter valet. Svaret sparas för mänskliga bedömare och poängsätts inte av motorn. */
  reflect?: string;
  /** Knutpunkt där anpassningen väljer nästa steg. Valen byggs av motorn. */
  knot?: boolean;
  end?: boolean;
}

/** Ett erbjudande som anpassningen kan välja vid en knutpunkt. */
export interface Offer {
  id: string;
  scene: string;
  kind: "prov" | "ovning" | "likvardig";
  skill: string;
  /** Kriterier uppgiften gör synliga. */
  crits: string[];
  label: string;
}

export interface Course {
  id: string;
  version: string;
  title: string;
  startScene: string;
  startClock: number;
  characters: Record<string, Character>;
  /** Fakta som kan bli kända. Texten används i återblicken: "Det här visste du". */
  facts: Record<string, string>;
  skills: Record<string, Skill>;
  scenes: Record<string, Scene>;
  offers: Offer[];
  /** Scen när inget erbjudande återstår. */
  finalScene: string;
  clockLabel: (minutes: number) => string;
}

export interface PromiseState {
  id: string;
  to: string[];
  what: string;
  due: number;
  made: number;
  status: "open" | "kept" | "broken";
}

export interface Observation extends ObsSpec {
  seq: number;
  scene: string;
  case: string;
  mode: Mode;
  /** Spelaren fick en ledtråd eller gjorde ett omval före svaret. */
  supported: boolean;
  /** Det spelaren visste när valet gjordes. Bedömningen utgår från det, inte från hur det gick. */
  basis: string[];
  clock: number;
  rules: string;
}

export interface LogEntry {
  seq: number;
  clock: number;
  scene: string;
  text: string;
  kind: "val" | "folj" | "lofte";
  /** Det spelaren visste vid valet. Bara för kind "val". */
  basis?: string[];
}

export interface WorldState {
  course: string;
  version: string;
  scene: string;
  clock: number;
  flags: Record<string, Value>;
  /** Karaktärsminne: vem som vet vad. Spelaren heter "du". */
  known: Record<string, string[]>;
  trust: Record<string, number>;
  promises: PromiseState[];
  scheduled: { id: string; at: number; set: string; done: boolean }[];
  observations: Observation[];
  log: LogEntry[];
  /** Scener där spelaren tagit stöd (ledtråd eller omval). */
  supported: string[];
  visited: string[];
  /** Scenen där spelaren fick veta varje fakta. Används för att visa det aktuella fallets kunskap. */
  factScene: Record<string, string>;
  /** Antal godtagna händelser. Nästa händelse måste ange samma nummer. */
  seq: number;
  finished: boolean;
}

/** Läsvänligt omslag kring tillståndet för innehållets villkor och texter. */
export interface Ctx {
  readonly s: WorldState;
  readonly clock: number;
  readonly mode: Mode;
  flag(k: string): Value | undefined;
  is(k: string): boolean;
  num(k: string): number;
  knows(who: string, fact: string): boolean;
  trust(who: string): number;
  promise(id: string): PromiseState | undefined;
  visited(scene: string): boolean;
  time(min?: number): string;
}

export type GameEvent =
  | {
      kind: "choose";
      seq: number;
      choice: string;
      picks?: Record<string, string>;
      /** Fritextsvar på scenens reflektionsfråga. Lagras, poängsätts inte. */
      reflection?: string;
    }
  | { kind: "hint"; seq: number }
  | { kind: "undo"; seq: number };

/** En händelse innan den fått sitt nummer. */
export type EventInput = GameEvent extends infer E ? (E extends GameEvent ? Omit<E, "seq"> : never) : never;

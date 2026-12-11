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
  /** Antal av de fallen som måste vara prov. Saknas: 1. */
  requiredProv?: number;
  /** Nivån i kompetensmodellen, t.ex. "N08". Kopplar färdigheten till kategori och steg. */
  niva?: string;
  /**
   * Steget i kompetensmodellen. Färdigheter på steg A och B är grunden: de går att spela innan startkapitlet,
   * för den som börjar där efter startprovet.
   */
  steg?: "A" | "B" | "C" | "D";
}

/** Var ett fall utspelar sig. Arenor utan intyg är övningsplatser: fallen där räknas inte mot godkänt. */
export interface ArenaInfo {
  id: string;
  label: string;
  intyg: boolean;
}

/** Stöd: tydligare signaler och mer tid. Utmaning: mer tvetydighet och tidspress. */
export type Svarighet = "stod" | "normal" | "utmaning";

export interface CaseInfo {
  id: string;
  title: string;
  arena: string;
  /** "delat": ett problem utan ensam ägare, där processen bedöms snarare än lösningen. */
  typ?: "delat";
  /** Kärnan i variantbanken. */
  karna?: string;
  /** En rad om roll, uppgift och tidsgräns, som visas högst upp i fallets scener. */
  uppdrag?: string;
  /**
   * Spåret fallet hör till: en serie fall på samma arbetsplats med återkommande personer. Fallen i ett spår
   * öppnas i ordning (med efter), och följder av tidigare val märks i senare fall.
   */
  spar?: string;
  /** Fallet har text som ändras med svårigheten. Annars visas ingen svårighet för fallet. */
  anpassad?: boolean;
  /** Spelarens ansvarsnivå i fallet, t.ex. "samordnare". */
  ansvar?: string;
}

/**
 * Ett frivilligt sidouppdrag om en relation. "reparera" erbjuds när relationen blivit ansträngd, "buffra" när
 * den är stabil nog att bygga vidare på. Uppdraget är genomfört när spelaren nått slutscenen, oavsett utfall.
 */
export interface Quest {
  id: string;
  kind: "reparera" | "buffra";
  /** Personen relationen gäller. */
  who: string;
  label: string;
  /** Varför uppdraget erbjuds, i spelarens ögon. */
  why: string;
  scene: string;
  final: string;
  when: (c: Ctx) => boolean;
}

export type CardKind = "kalla" | "citat" | "myt" | "metod" | "malkonflikt" | "jamforelse";

/** Fördjupning bakom ett val: källa, citat, myt, pedagogiskt grepp eller målkonflikt. */
export interface Card {
  id: string;
  kind: CardKind;
  title: string;
  text: string[];
  /** Poster i forskningsregistret, t.ex. "22" eller "T27". */
  refs: string[];
  citat?: { text: string; upphov: string; kalla: string; status: "verifierat" | "felattribuerat" | "okant" };
  /** Läsning för den som vill veta mer. Fullständiga referenser. */
  lasMer?: string[];
}

/**
 * Det medaljer får bygga på: vad spelaren gjorde. Varken flaggor, förtroende eller bedömningar finns med, så
 * att ingen medalj kan ges för hur berättelsen slutade eller hur ett val bedömdes.
 */
export interface MedalFacts {
  scenes: number;
  cases: string[];
  arenas: string[];
  cardsRead: string[];
  cardKindsRead: CardKind[];
  questsDone: { id: string; kind: Quest["kind"] }[];
  reflections: number;
  /** Omval i övning. */
  retries: number;
  /** Fall spelade fram till knutpunkten. */
  klara: number;
  /** Fall som spelaren tagit om minst en gång. */
  omtag: number;
  /** Avslutade utforskande omspel. */
  utforskningar: number;
  /** Vardagsexperiment påbörjade och genomförda. */
  experimentStartade: number;
  experimentKlara: number;
  /** Sparade versioner av ledarfrågorna. */
  ledarsyfte: number;
  /** Scener där spelaren tog stöd (ledtråd eller omval). */
  stod: number;
  /** Efterarbeten där alla fyra frågorna besvarats. */
  efterarbeteHela: number;
  /** Spelade fall per slag av erbjudande. */
  kapitel: number;
  perspektiv: number;
  repetitioner: number;
  /** Spelade fall där problemet saknar ensam ägare. */
  delade: number;
  /** Den längsta följd av kapiteldelar spelaren spelat, med fallet de bygger på. */
  kedja: number;
  /** Val där spelaren angav hur säker hon var. */
  sakerhet: number;
  /** Fall spelaren påbörjat i utmaningsläget hon valt själv, och av dem de som spelats klart. */
  utmaningar: number;
  utmaningarKlara: number;
  /** Personer spelaren haft att göra med. */
  personer: number;
}

export interface Medal {
  id: string;
  kind: "utforskande" | "fordjupning" | "relation" | "reflektion" | "uthallighet";
  label: string;
  /** Iakttagelse i efterhand, t.ex. "Du läste tre källor bakom dina val." */
  text: string;
  earned: (m: MedalFacts) => boolean;
}

/** Ett diplom i en kategori på ett steg: alla färdigheter godkända, i tillräckligt många arenor med intyg. */
export interface Diploma {
  id: string;
  label: string;
  kategori: string;
  steg: "A" | "B" | "C" | "D";
  skills: string[];
  arenas: number;
  /** Nivåer i kategorin som saknar innehåll. Så länge listan inte är tom kan diplomet inte bli klart. */
  pending?: string[];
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
  /**
   * "tanke" visas som spelarens egen iakttagelse, "notis" som ett meddelande eller en skärm. "efterord" står
   * utanför berättelsen: det som sägs om övningen eller provet när scenen är slut, i en egen övergång efter det
   * sista skönlitterära stycket.
   */
  kind?: "tanke" | "notis" | "efterord";
}

export type Effect =
  | { t: "set"; k: string; v: Value }
  | { t: "add"; k: string; d: number }
  /** Personerna får veta något. Används för vem som bevittnat eller hört vad. */
  | { t: "learn"; who: string[]; fact: string }
  /** Ett uttryckligt åtagande med tidsgräns. Förfaller av sig självt om det inte hålls i tid. */
  | { t: "promise"; id: string; to: string[]; what: string; due: number }
  | { t: "keep"; id: string }
  /** Förtroendet ändras. why och refs gör reaktionen granskningsbar: varför, och vilken forskning som stöder det. */
  | { t: "trust"; who: string; d: number; why?: string; refs?: string[] }
  /** En fördröjd följd: flaggan sätts när klockan når fram. */
  | { t: "schedule"; id: string; at: number; set: string }
  | { t: "log"; text: string }
  /** Ett fall börjar om: det fallet ändrat i flaggor, fakta, löften och besök tas bort, och försöket räknas upp. */
  /** Börjar om ett fall. Med reserv räknas det nya försöket som prov: ett nytt bedömningstillfälle när alla prov
   * för färdigheten är spelade. */
  | { t: "restart"; case: string; reserv?: boolean }
  /**
   * Ett utforskande omspel börjar: tillståndet sparas, fallet börjar om, och när spelaren är tillbaka vid
   * knutpunkten återställs allt. Det som hände sparas bara som en jämförelse.
   */
  | { t: "utforska"; case: string }
  /** Fallet lämnas för nu och läggs bland pågående fall, med scen och klocka. */
  | { t: "pausa" }
  /** Ett pågående fall fortsätter där det lämnades, med fallets egen klocka. */
  | { t: "fortsatt"; case: string };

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
  /**
   * Valet visas inte när villkoret gäller, men går fortfarande att spela om. Används när ett val ersatts i en ny
   * innehållsversion, så att omgångar där det redan valts kan flyttas med.
   */
  hidden?: (c: Ctx) => boolean;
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
  /**
   * Det som avgör bedömningen i den här valpunkten, i en mening. Visas när samma val bedömts olika i ett annat
   * fall, så att spelaren ser vilken omständighet som gjorde skillnaden.
   */
  avgor?: string;
  /** Fråga efter valet. Svaret sparas för mänskliga bedömare och poängsätts inte av motorn. */
  reflect?: string;
  /** Scenen visas ur en annan persons ögon (personens id). Perspektivscener bedöms inte. */
  perspective?: string;
  /** Fördjupningskort som hör till scenen. Visas i återblicken. */
  cards?: string[];
  /** Knutpunkt där anpassningen väljer nästa steg. Valen byggs av motorn. */
  knot?: boolean;
  /**
   * Formatet Bedöm varje alternativ: spelaren sätter ett värde på varje alternativ (1–5) i stället för att bara
   * välja ett. Bedömningen gäller hur väl ordningen stämmer med bedömningen av alternativen, och berättelsen
   * går vidare på det alternativ spelaren satte högst.
   */
  rateAll?: boolean;
  /**
   * Spelaren kan lämna fallet här och fortsätta senare, efter ett annat fall. Så kan flera fall pågå samtidigt.
   * Inte när ett löfte i fallet är öppet, eftersom klockan i andra fall inte är fallets klocka.
   */
  pausable?: boolean;
  end?: boolean;
}

/** Ett erbjudande som anpassningen kan välja vid en knutpunkt. */
export interface Offer {
  id: string;
  scene: string;
  /**
   * "kapitel" erbjuds alltid tills det spelats. "repetition" erbjuds när fallet i `efter` spelats och spelaren
   * har spelat minst två andra fall sedan dess (spridd övning).
   */
  kind: "prov" | "ovning" | "likvardig" | "kapitel" | "repetition" | "perspektiv";
  /**
   * För en repetition, ett perspektiv eller ett fortsättningskapitel: fallet det följer upp. Erbjuds när det
   * fallet spelats.
   */
  efter?: string;
  skill: string;
  /** Kriterier uppgiften gör synliga. */
  crits: string[];
  label: string;
  /** Motivering för ett kapitel. */
  why?: string;
  /** Kärnan i variantbanken: fall med samma kärna prövar samma sak i olika miljöer. */
  karna?: string;
}

export interface Course {
  id: string;
  version: string;
  title: string;
  startScene: string;
  startClock: number;
  /** Andra tillåtna startscener, som spelaren kan välja med händelsen start. */
  starts?: string[];
  /** Startprovet: räknar fram resultatet ur svaren. Rent, så att servern får samma resultat. */
  diagnos?: (svar: DiagnosSvar) => DiagnosProfil;
  characters: Record<string, Character>;
  /** Fakta som kan bli kända. Texten används i återblicken: "Det här visste du". */
  facts: Record<string, string>;
  skills: Record<string, Skill>;
  scenes: Record<string, Scene>;
  offers: Offer[];
  /** Scen när inget erbjudande återstår. */
  finalScene: string;
  clockLabel: (minutes: number) => string;
  arenas?: Record<string, ArenaInfo>;
  /** Fallen med arena och titel. Ett fall som saknas här antas höra till en arena med intyg. */
  cases?: Record<string, CaseInfo>;
  quests?: Quest[];
  cards?: Record<string, Card>;
  medals?: Medal[];
  diplomas?: Diploma[];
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
  /** Vilket försök i fallet, från 1. */
  attempt: number;
  /** Hur säker spelaren sa sig vara före valet, 0–100. Påverkar inte nivån. */
  sakerhet?: number;
}

export interface LogEntry {
  seq: number;
  clock: number;
  scene: string;
  text: string;
  kind: "val" | "folj" | "lofte";
  /** Det spelaren visste vid valet. Bara för kind "val". */
  basis?: string[];
  /** Valets id, för vägkartan. Bara för kind "val". Saknas i äldre omgångar. */
  val?: string;
  /** Försöket gjordes om och ersattes. Syns i historiken, men inte som en del av berättelsen. */
  ersatt?: boolean;
}

/** Svaren på ledarfrågorna. */
export interface LedarsyfteSvar {
  vara?: string;
  driver?: string;
  utveckla?: string;
  hur?: string;
}

/** Ett utforskande omspel: vad som hände på den andra vägen. Ändrar ingenting i spelet. */
export interface Utforskning {
  case: string;
  /** Händelsens nummer när utforskningen slutade. */
  seq: number;
  observations: Observation[];
  log: LogEntry[];
  trust: { who: string; d: number; why?: string; scene: string }[];
}

/** Svaren i startprovet: igenkänning 0–4 per vardagsläge, och per fråga tio poäng fördelade och säkerhet. */
export interface DiagnosSvar {
  kanner: number[];
  svar: { fraga: string; poang: number[]; sakerhet: number }[];
  arena?: string | null;
}

export interface DiagnosForslag {
  scene: string;
  titel: string;
  kategori: string;
  why: string;
}

/** Resultatet av startprovet. Inget betyg: en startpunkt per kategori och förslag med skäl. */
export interface DiagnosProfil {
  /** Startsteg per kategori. */
  steg: Record<string, "A" | "B" | "C">;
  arena: string | null;
  /** 0–4: hur många lägen som valdes väl. Kalibrerar svårigheten i de första fallen. */
  kalibrering: number;
  /** Säkerheten minus träffen i snitt, −1–1. Nära noll: säkerheten följde hur väl det gick. */
  sakerhetMotTraff: number;
  /** Hur ofta spelaren känner igen lägena i varje kategori. */
  relevans: Record<string, number>;
  forslag: DiagnosForslag[];
}

export interface WorldState {
  /** Resultatet av startprovet, om spelaren gjorde det. */
  diagnos?: DiagnosProfil;
  /** Personer som talat i en scen spelaren varit i, i den ordning de mötts. */
  mott?: string[];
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
  /** Fördjupningskort spelaren har öppnat. */
  opened: string[];
  /** Antal omval i övning. */
  retries: number;
  /** Försök per fall. Saknas: första försöket. */
  attempts: Record<string, number>;
  /** Varje förändring av förtroendet, med vilka som talade i scenen. Underlag för personernas historik. */
  trustLog: {
    seq: number;
    clock: number;
    scene: string;
    who: string;
    d: number;
    present: string[];
    why?: string;
    refs?: string[];
    /** Försöket gjordes om och ersattes: förändringen räknas inte längre. */
    ersatt?: boolean;
  }[];
  /** Pågående utforskande omspel, med tillståndet som ska återställas. */
  utforskar?: { case: string; fore: WorldState };
  /**
   * Nya bedömningstillfällen: fall → det försök som räknas som prov. Ges bara när alla prov för färdigheten är
   * spelade och ett kriterium ännu saknar ett prov, så att ett intyg alltid går att nå.
   */
  reservprov?: Record<string, number>;
  /** Vardagsexperiment spelaren påbörjat, med det som bockats av. Saknas i omgångar från före fas 4c. */
  experiment?: { id: string; start: number; steg: boolean[]; reflektion?: string; klar?: number }[];
  /** Spelaren har valt utmaningsläget för kommande fall. */
  utmaning?: boolean;
  /**
   * Den verksamhet spelaren valt som ingång, t.ex. "offentlig". Förslagen vid knutpunkten tar då fall därifrån
   * först, så länge färdigheten inte behöver en ny arena för att räknas mot diplom. Ändrar aldrig bedömningen.
   */
  verksamhet?: string;
  /** Fall som påbörjades i utmaningsläget som spelaren valt själv. */
  utmaningsfall?: string[];
  /** Fall som spelats klart, fram till knutpunkten. Saknas i omgångar från före robusthetsfasen. */
  klara?: string[];
  /** Fall som spelaren lämnat för nu, med scenen och klockan att fortsätta på. */
  pausade?: { case: string; scene: string; clock: number; seq: number }[];
  /** Ledarfrågorna, varje version spelaren sparat. Saknas i omgångar från före fas 3h. */
  ledarsyfte?: (LedarsyfteSvar & { seq: number })[];
  /** Avslutade utforskande omspel. Saknas i omgångar från före fas 3g. */
  utforskningar?: Utforskning[];
  /** Efterarbete per fall. */
  efterarbete: Record<
    string,
    { bad?: string; antog?: string; foljupp?: string; prova?: string; seq: number }
  >;
  /** Svårigheten i varje fall, bestämd när fallet börjar utifrån det spelaren visat dittills. */
  caseLevel: Record<string, Svarighet>;
  /** När varje person fick veta något. */
  knownLog: { seq: number; scene: string; who: string; fact: string }[];
  /** Vad varje fall har ändrat, så att fallet kan göras om från början. */
  caseState: Record<string, { flags: string[]; facts: string[]; promises: string[]; scheduled: string[] }>;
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
  /** Försöket i det aktuella fallet, från 1. */
  attempt(): number;
  /** Svårigheten i det aktuella fallet. */
  svarighet(): Svarighet;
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
      /**
       * Hur säker spelaren var före valet, 0–100. Frivilligt. Påverkar varken bedömning, intyg eller berättelse;
       * används bara för att visa om säkerheten stämmer med besluten över tid.
       */
      sakerhet?: number;
      /** Formatet Bedöm varje alternativ: ett värde 1–5 per alternativ. Valet är ett av de högst värderade. */
      betyg?: Record<string, number>;
    }
  | { kind: "hint"; seq: number }
  /**
   * Första händelsen kan välja en annan startscen. Med svaren från startprovet kan den också vara ett av
   * provets förslag; motorn räknar fram resultatet ur svaren och sparar det.
   */
  | { kind: "start"; seq: number; scene: string; diagnos?: DiagnosSvar }
  /**
   * Efterarbete efter ett fall: vad personen bad om, vad spelaren antog, vad som ska följas upp och ett litet
   * beteende att pröva i verkligheten. Frivilligt, poängsätts inte.
   */
  | {
      kind: "efterarbete";
      seq: number;
      case: string;
      bad?: string;
      antog?: string;
      foljupp?: string;
      prova?: string;
    }
  /** Spelaren öppnade ett fördjupningskort. Påverkar varken berättelsen eller bedömningen. */
  | { kind: "read"; seq: number; card: string }
  /**
   * Ledarfrågorna: vilken ledare spelaren vill vara, vad som driver, vad som behöver utvecklas och hur. Kan
   * skrivas om när som helst. Bedöms aldrig och påverkar inga intyg.
   */
  | ({ kind: "ledarsyfte"; seq: number } & LedarsyfteSvar)
  /**
   * Ett vardagsexperiment: ett litet beteende att pröva i verkligheten, med steg att bocka av och en
   * reflektion. Självrapporterat. Bedöms aldrig och påverkar inga intyg.
   */
  | { kind: "experiment"; seq: number; id: string; steg?: boolean[]; reflektion?: string; klar?: boolean }
  | { kind: "undo"; seq: number }
  /** Spelaren väljer utmaningsläget för kommande fall, eller lämnar det. */
  | { kind: "utmaning"; seq: number; pa: boolean }
  /** Spelaren väljer en verksamhet som ingång (en arena), eller tar bort valet med null. */
  | { kind: "verksamhet"; seq: number; arena: string | null };

/** En händelse innan den fått sitt nummer. */
export type EventInput = GameEvent extends infer E ? (E extends GameEvent ? Omit<E, "seq"> : never) : never;

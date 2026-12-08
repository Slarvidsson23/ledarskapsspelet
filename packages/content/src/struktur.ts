// Arenor, fall, medaljer och diplom för kursen. Arenorna speglar ramverkets lista (packages/ramverk), som
// innehållstesterna jämför mot. Innehållet beror inte på ramverket, så att spelservern bara behöver motor och
// innehåll.
import type { ArenaInfo, CaseInfo, Diploma, Medal } from "@ledarskapsspelet/engine";

export const arenas: Record<string, ArenaInfo> = {
  naringsliv: { id: "naringsliv", label: "Näringsliv", intyg: true },
  offentlig: { id: "offentlig", label: "Offentlig sektor", intyg: true },
  forening: { id: "forening", label: "Förening och ideellt arbete", intyg: true },
  idrott: { id: "idrott", label: "Idrott och lag", intyg: true },
  familj: { id: "familj", label: "Familj och föräldraskap", intyg: false },
  relationer: { id: "relationer", label: "Nära relationer", intyg: false },
  sjalv: { id: "sjalv", label: "Självledarskap", intyg: false },
};

/** Fallen som är skrivna direkt i TypeScript. Fall i skrivformatet anger sin arena själva. */
export const handskrivnaFall: Record<string, CaseInfo> = {
  S1: {
    id: "S1",
    title: "Leveransen på fredag",
    arena: "naringsliv",
    ansvar: "samordnare",
    uppdrag:
      "Du samordnar leveransen men är inte chef. Lin äger beslutet. Rapporten ska till kunden klockan 15.00.",
  },
  P1: {
    id: "P1",
    title: "Exporten klockan 14.00",
    arena: "naringsliv",
    ansvar: "samordnare",
    uppdrag:
      "Du leder arbetslaget. Nadia, produktägare, kan stoppa publiceringen. Exporten publiceras 14.00.",
  },
  P2: {
    id: "P2",
    title: "Schemat som beslutas i morgon",
    arena: "offentlig",
    ansvar: "samordnare",
    uppdrag: "Du samordnar införandet av schemat. Ylva beslutar om det i morgon klockan 08.00.",
  },
  P3: {
    id: "P3",
    title: "Frågan som aldrig kom upp",
    arena: "naringsliv",
    ansvar: "medarbetare",
    uppdrag: "Du lovade ta med Petras fråga till planeringsmötet och glömde. Nu vill hon prata.",
  },
  P4: {
    id: "P4",
    title: "Analysen som blev din",
    arena: "naringsliv",
    ansvar: "informell",
    uppdrag: "Du presenterade Karims analys som ”vi”. Nu vill han prata om torsdagen.",
  },
};

/**
 * Medaljer belönar vad spelaren gjorde, aldrig utfall (ramverkets medaljregler, T27). De får bara läsa
 * MedalFacts, som saknar flaggor, förtroende och bedömningar.
 */
export const medals: Medal[] = [
  {
    id: "kallkritiker",
    kind: "fordjupning",
    label: "Läser bakom valen",
    text: "Du läste tre fördjupningar om varför valen ser ut som de gör.",
    earned: (m) => m.cardsRead.length >= 3,
  },
  {
    id: "mytjagare",
    kind: "fordjupning",
    label: "Mytjägare",
    text: "Du läste om en ledarskapsmyt och vad forskningen faktiskt säger.",
    earned: (m) => m.cardKindsRead.includes("myt"),
  },
  {
    id: "utforskare",
    kind: "utforskande",
    label: "Prövade en annan väg",
    text: "Du gjorde om ett val i en övning för att se vad som händer. Det är vad övningarna är till för.",
    earned: (m) => m.retries >= 1,
  },
  {
    id: "ny_arena",
    kind: "utforskande",
    label: "Bytte arena",
    text: "Du spelade fall i mer än en arena.",
    earned: (m) => m.arenas.length >= 2,
  },
  {
    id: "lagade",
    kind: "relation",
    label: "Tog tag i det",
    text: "Du tog ett sidouppdrag för att reparera en relation som tagit skada.",
    earned: (m) => m.questsDone.some((q) => q.kind === "reparera"),
  },
  {
    id: "byggde",
    kind: "relation",
    label: "Byggde i förväg",
    text: "Du lade tid på en relation innan något hade gått snett.",
    earned: (m) => m.questsDone.some((q) => q.kind === "buffra"),
  },
  {
    id: "eftertanke",
    kind: "reflektion",
    label: "Eftertanke",
    text: "Du skrev egna reflektioner efter tre val.",
    earned: (m) => m.reflections >= 3,
  },
];

/**
 * Diplom per kategori och steg (ramverkets diplomregler). En kategori kan ha nivåer som saknar innehåll än.
 * Då kan diplomet inte bli klart, och profilen säger det.
 */
export const diplomas: Diploma[] = [
  {
    id: "C-paverkan",
    label: "Förtroendeingivande · Påverka utan mandat",
    kategori: "paverkan",
    steg: "C",
    skills: ["F1"],
    arenas: 2,
    pending: ["Nivå 12, Sätta gräns och eskalera: inget innehåll ännu."],
  },
  {
    id: "C-relationer",
    label: "Förtroendeingivande · Relationer och förtroende",
    kategori: "relationer",
    steg: "C",
    skills: ["F2"],
    arenas: 2,
    pending: [],
  },
  {
    id: "D-utveckling",
    label: "Stringent · Utveckla hur vi arbetar",
    kategori: "utveckling",
    steg: "D",
    skills: ["F3"],
    arenas: 2,
    pending: ["Nivå 16, Få förbättringen att hålla: inget innehåll ännu."],
  },
];

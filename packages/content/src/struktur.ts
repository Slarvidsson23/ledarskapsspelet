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
  {
    id: "tre_arenor",
    kind: "utforskande",
    label: "Tre arenor",
    text: "Du spelade fall i tre olika arenor.",
    earned: (m) => m.arenas.length >= 3,
  },
  {
    id: "fem_arenor",
    kind: "utforskande",
    label: "Rör sig mellan världar",
    text: "Du spelade fall i fem arenor. Det är så man ser vad som går att föra över.",
    earned: (m) => m.arenas.length >= 5,
  },
  {
    id: "omtag",
    kind: "utforskande",
    label: "Tog om ett fall",
    text: "Du spelade om ett fall från början för att pröva igen.",
    earned: (m) => m.omtag >= 1,
  },
  {
    id: "tre_omtag",
    kind: "utforskande",
    label: "Övar på det svåra",
    text: "Du tog om tre olika fall.",
    earned: (m) => m.omtag >= 3,
  },
  {
    id: "utforskade",
    kind: "utforskande",
    label: "Spelade om för att se",
    text: "Du spelade om ett avsnitt bara för att se vad som händer på en annan väg.",
    earned: (m) => m.utforskningar >= 1,
  },
  {
    id: "nyfiken",
    kind: "utforskande",
    label: "Nyfiken på alternativen",
    text: "Du prövade andra vägar i övningar tre gånger.",
    earned: (m) => m.retries >= 3,
  },
  {
    id: "delat",
    kind: "utforskande",
    label: "Ett problem utan ägare",
    text: "Du spelade ett fall där ingen ensam äger problemet.",
    earned: (m) => m.delade >= 1,
  },
  {
    id: "vidare",
    kind: "utforskande",
    label: "Följde berättelsen vidare",
    text: "Du spelade en fortsättning på ett fall du redan spelat.",
    earned: (m) => m.kapitel >= 1,
  },
  {
    id: "tre_delar",
    kind: "utforskande",
    label: "Ett kapitel i tre delar",
    text: "Du följde samma berättelse genom tre fall.",
    earned: (m) => m.kedja >= 3,
  },
  {
    id: "stod",
    kind: "utforskande",
    label: "Bad om stöd",
    text: "Du tog en ledtråd eller gjorde om ett val när läget var oklart. Att be om stöd är en del av att lära sig.",
    earned: (m) => m.stod >= 1,
  },
  {
    id: "experiment",
    kind: "utforskande",
    label: "Provade i vardagen",
    text: "Du påbörjade ett vardagsexperiment utanför spelet.",
    earned: (m) => m.experimentStartade >= 1,
  },
  {
    id: "kallan",
    kind: "fordjupning",
    label: "Gick till källan",
    text: "Du läste en fördjupning om forskningen bakom ett val.",
    earned: (m) => m.cardKindsRead.includes("kalla"),
  },
  {
    id: "malkonflikt",
    kind: "fordjupning",
    label: "Såg målkonflikten",
    text: "Du läste om en målkonflikt, där två rimliga mål drar åt olika håll.",
    earned: (m) => m.cardKindsRead.includes("malkonflikt"),
  },
  {
    id: "jamforde",
    kind: "fordjupning",
    label: "Jämförde",
    text: "Du läste en jämförelse mellan två sätt att se på samma sak.",
    earned: (m) => m.cardKindsRead.includes("jamforelse"),
  },
  {
    id: "metod",
    kind: "fordjupning",
    label: "Bakom kulisserna",
    text: "Du läste om hur spelet är byggt och varför.",
    earned: (m) => m.cardKindsRead.includes("metod"),
  },
  {
    id: "allsidig",
    kind: "fordjupning",
    label: "Allsidig läsare",
    text: "Du läste fördjupningar av alla slag: källor, myter, metod, målkonflikter och jämförelser.",
    earned: (m) =>
      (["kalla", "myt", "metod", "malkonflikt", "jamforelse"] as const).every((k) =>
        m.cardKindsRead.includes(k),
      ),
  },
  {
    id: "tio_kort",
    kind: "fordjupning",
    label: "Bokmal",
    text: "Du läste tio fördjupningar.",
    earned: (m) => m.cardsRead.length >= 10,
  },
  {
    id: "perspektiv",
    kind: "relation",
    label: "Såg det från andra sidan",
    text: "Du spelade ett fall ur en annan persons perspektiv.",
    earned: (m) => m.perspektiv >= 1,
  },
  {
    id: "tre_perspektiv",
    kind: "relation",
    label: "Många sidor",
    text: "Du spelade tre fall ur andras perspektiv.",
    earned: (m) => m.perspektiv >= 3,
  },
  {
    id: "tio_personer",
    kind: "relation",
    label: "Tio personer",
    text: "Du har haft att göra med tio personer i spelet.",
    earned: (m) => m.personer >= 10,
  },
  {
    id: "galleri",
    kind: "relation",
    label: "Ett helt galleri",
    text: "Du har haft att göra med trettio personer i spelet.",
    earned: (m) => m.personer >= 30,
  },
  {
    id: "bada_uppdrag",
    kind: "relation",
    label: "Lagade och byggde",
    text: "Du tog både ett uppdrag för att reparera och ett för att bygga i förväg.",
    earned: (m) =>
      m.questsDone.some((q) => q.kind === "reparera") && m.questsDone.some((q) => q.kind === "buffra"),
  },
  {
    id: "forsta_tanken",
    kind: "reflektion",
    label: "Första eftertanken",
    text: "Du skrev din första egna reflektion.",
    earned: (m) => m.reflections >= 1,
  },
  {
    id: "tio_tankar",
    kind: "reflektion",
    label: "Skrivande ledare",
    text: "Du skrev tio egna reflektioner.",
    earned: (m) => m.reflections >= 10,
  },
  {
    id: "hela_vagen",
    kind: "reflektion",
    label: "Gick hela vägen",
    text: "Du svarade på alla fyra frågorna i ett efterarbete: vad personen bad om, vad du antog, vad som ska följas upp och vad du vill pröva i ett riktigt möte.",
    earned: (m) => m.efterarbeteHela >= 1,
  },
  {
    id: "syfte",
    kind: "reflektion",
    label: "Formulerade ditt syfte",
    text: "Du svarade på ledarfrågorna om vad du vill med ditt ledarskap.",
    earned: (m) => m.ledarsyfte >= 1,
  },
  {
    id: "kalibrerar",
    kind: "reflektion",
    label: "Kalibrerar",
    text: "Du sa hur säker du var före fem val.",
    earned: (m) => m.sakerhet >= 5,
  },
  {
    id: "valde_utmaningen",
    kind: "utforskande",
    label: "Valde utmaningen",
    text: "Du valde själv utmaningsläget: inga ledtrådar och säkerheten före varje val.",
    earned: (m) => m.utmaningar >= 1,
  },
  {
    id: "tre_utmaningar",
    kind: "uthallighet",
    label: "Tre fall i motvind",
    text: "Du spelade tre fall till slut i utmaningsläget du valt.",
    earned: (m) => m.utmaningarKlara >= 3,
  },
  {
    id: "forsta_fallet",
    kind: "uthallighet",
    label: "Första fallet",
    text: "Du spelade ditt första fall till slut.",
    earned: (m) => m.klara >= 1,
  },
  {
    id: "fem_fall",
    kind: "uthallighet",
    label: "Fem fall",
    text: "Du har spelat fem fall.",
    earned: (m) => m.klara >= 5,
  },
  {
    id: "tio_fall",
    kind: "uthallighet",
    label: "Tio fall",
    text: "Du har spelat tio fall.",
    earned: (m) => m.klara >= 10,
  },
  {
    id: "tjugo_fall",
    kind: "uthallighet",
    label: "Tjugo fall",
    text: "Du har spelat tjugo fall.",
    earned: (m) => m.klara >= 20,
  },
  {
    id: "fyrtio_fall",
    kind: "uthallighet",
    label: "Långdistans",
    text: "Du har spelat fyrtio fall.",
    earned: (m) => m.klara >= 40,
  },
  {
    id: "hundra_scener",
    kind: "uthallighet",
    label: "Hundra scener",
    text: "Du har varit i hundra scener.",
    earned: (m) => m.scenes >= 100,
  },
  {
    id: "repetition",
    kind: "uthallighet",
    label: "Kom tillbaka",
    text: "Du gick tillbaka till ett fall efter en tid, när spelet erbjöd en repetition.",
    earned: (m) => m.repetitioner >= 1,
  },
  {
    id: "skrev_om",
    kind: "uthallighet",
    label: "Skrev om ditt syfte",
    text: "Du gick tillbaka till ledarfrågorna och skrev en ny version.",
    earned: (m) => m.ledarsyfte >= 2,
  },
  {
    id: "genomforde",
    kind: "uthallighet",
    label: "Genomförde ett experiment",
    text: "Du bockade av ett vardagsexperiment hela vägen.",
    earned: (m) => m.experimentKlara >= 1,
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
    skills: ["F1", "F14"],
    arenas: 2,
    pending: [],
  },
  {
    id: "C-omdome",
    label: "Förtroendeingivande · Omdöme och beslut",
    kategori: "omdome",
    steg: "C",
    skills: ["F12", "F13"],
    arenas: 2,
    pending: [],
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
    skills: ["F3", "F4"],
    arenas: 2,
    pending: [],
  },
];

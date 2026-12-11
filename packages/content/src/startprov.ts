// Det diagnostiska startprovet. Två delar: vilka vardagslägen spelaren känner igen (det ger kategori och
// arena), och ett läge per kategori där spelaren fördelar tio poäng mellan alternativen och säger hur säker hen
// är. Den som svarar bra och säkert får nästa fråga på ett högre steg. Resultatet är en startpunkt per kategori
// och tre föreslagna fall med skälen, inget betyg. Provet ger inget bedömningsunderlag och räknas inte mot intyg.
//
// Allt här är rent: samma svar ger samma resultat i webbläsaren och i spelservern.
import type { Course, DiagnosForslag, DiagnosProfil, DiagnosSvar, Level } from "@ledarskapsspelet/engine";

// Bara typer från motorn: innehållet ska gå att läsa utan att motorns kod laddas. Motorn gör fel här till
// sina egna fel.
const caseArena = (course: Course, caseId: string) => course.cases?.[caseId]?.arena;

export type KategoriId = "relationer" | "omdome" | "paverkan" | "samverkan" | "utveckling";

/** Kategorierna i kompetensmodellen och deras nivåer (samma som i ramverket; ett test håller dem lika). */
export const STARTPROV_KATEGORIER: { id: KategoriId; namn: string; nivaer: number[] }[] = [
  { id: "relationer", namn: "Relationer och förtroende", nivaer: [2, 5, 11] },
  { id: "omdome", namn: "Omdöme och beslut", nivaer: [1, 3, 9, 10] },
  { id: "paverkan", namn: "Påverka utan mandat", nivaer: [4, 7, 8, 12] },
  { id: "samverkan", namn: "Samverkan och att leda genom andra", nivaer: [6, 13, 14] },
  { id: "utveckling", namn: "Utveckla hur vi arbetar", nivaer: [15, 16] },
];

export interface Igenkanning {
  text: string;
  kategori: KategoriId;
}

/** Del 1: vardagslägen. Spelaren säger hur ofta hen är med om dem, från aldrig (0) till varje vecka (4). */
export const IGENKANNING: Igenkanning[] = [
  { text: "Någon som brukar säga mycket har blivit tyst på mötena.", kategori: "relationer" },
  { text: "Du har lovat något och inte hunnit hålla det.", kategori: "relationer" },
  { text: "Ett beslut ska fattas, men alla har inte sagt vad de vet.", kategori: "omdome" },
  { text: "Det är oklart vem som egentligen får bestämma.", kategori: "omdome" },
  { text: "Du ser ett problem i något som någon annan äger beslutet om.", kategori: "paverkan" },
  { text: "Du vill ändra hur något görs, men har inget mandat att bestämma det.", kategori: "paverkan" },
  {
    text: "Två grupper behöver samma tid eller resurs, och ingen är chef över den andra.",
    kategori: "samverkan",
  },
  { text: "Ett arbete ska lämnas över mellan två grupper eller pass.", kategori: "samverkan" },
  { text: "Samma problem kommer tillbaka, fast ni har bestämt hur det ska lösas.", kategori: "utveckling" },
  { text: "En förbättring ni införde har börjat glida tillbaka.", kategori: "utveckling" },
];

export const IGENKANNING_SKALA = ["Aldrig", "Sällan", "Ibland", "Ofta", "Varje vecka"];

export interface StartprovFraga {
  id: string;
  kategori: KategoriId;
  /** Grunden eller fördjupningen. Den som svarar bra och säkert får fördjupningen härnäst. */
  niva: "grund" | "fordjupning";
  rubrik: string;
  lage: string[];
  alternativ: { id: string; text: string; niva: Level; varfor: string }[];
}

/** Del 2: ett läge per kategori, i två svårigheter. Inga verkliga personer. Skrivna med det starkaste först. */
const SKRIVNA: StartprovFraga[] = [
  {
    id: "rel-grund",
    kategori: "relationer",
    niva: "grund",
    rubrik: "Den tysta kollegan",
    lage: [
      "Maja brukar ha många idéer på veckomötet. De senaste tre veckorna har hon inte sagt något alls.",
      "Efter dagens möte går hon snabbt till sin plats.",
    ],
    alternativ: [
      {
        id: "fraga",
        text: "Fråga henne efteråt, på tu man hand, hur hon tycker att mötena fungerar för henne.",
        niva: "visat",
        varfor:
          "En öppen fråga i enrum ger henne möjlighet att berätta utan publik, och du gissar inte vad det beror på.",
      },
      {
        id: "lyfta",
        text: "Säg på nästa möte att det vore bra att höra Majas idéer igen.",
        niva: "delvis",
        varfor: "Välment, men det pekar ut henne inför gruppen innan du vet vad tystnaden handlar om.",
      },
      {
        id: "vanta",
        text: "Låt det vara. Alla har perioder när de är tysta.",
        niva: "ej",
        varfor: "Det kan stämma, men tre veckor är ett mönster, och ingen får veta om något har hänt.",
      },
    ],
  },
  {
    id: "rel-fordjupning",
    kategori: "relationer",
    niva: "fordjupning",
    rubrik: "Det brutna löftet",
    lage: [
      "Du lovade Jonas att skicka underlaget före lunch i går. Du glömde. Han fick sitta en timme med kunden utan det.",
      "Nu står han i dörren: ”Jag fick improvisera. Det var inte kul.”",
    ],
    alternativ: [
      {
        id: "namnge",
        text: "”Jag lovade och höll det inte. Vad kostade det dig, och vad behöver du nu?”",
        niva: "visat",
        varfor:
          "Du säger vad du gjorde utan bortförklaring, frågar vad det ledde till och vad som behövs framåt.",
      },
      {
        id: "forklara",
        text: "”Förlåt, det var en galen dag. Jag hade tre deadlines samtidigt.”",
        niva: "delvis",
        varfor: "En ursäkt finns där, men förklaringen tar platsen från det som hände honom.",
      },
      {
        id: "skicka",
        text: "”Jag skickar det direkt.” Och så gör du det.",
        niva: "ej",
        varfor: "Det rättar saken framåt, men det han bar i går blir osagt och förtroendet repareras inte.",
      },
    ],
  },
  {
    id: "omd-grund",
    kategori: "omdome",
    niva: "grund",
    rubrik: "Det snabba beslutet",
    lage: [
      "Gruppen ska välja leverantör i dag. Alla verkar överens om den billigaste.",
      "Du vet att Sam, som inte är med, har jobbat med just den leverantören förut.",
    ],
    alternativ: [
      {
        id: "sam",
        text: "Föreslå att ni hör Sams erfarenhet innan ni bestämmer, och fråga om beslutet kan vänta till i morgon.",
        niva: "visat",
        varfor:
          "Du ser att en viktig kunskap saknas i rummet och ger gruppen en möjlighet att få in den innan beslutet.",
      },
      {
        id: "saga",
        text: "Säg att du har hört att leverantören kan vara krånglig.",
        niva: "delvis",
        varfor:
          "Du lyfter en risk, men som ett rykte i andra hand, och den som vet något är fortfarande inte med.",
      },
      {
        id: "folja",
        text: "Följ gruppen. Det är ett rimligt beslut och alla verkar överens.",
        niva: "ej",
        varfor: "Enighet utan all information är ett vanligt sätt att gå fel tillsammans.",
      },
    ],
  },
  {
    id: "omd-fordjupning",
    kategori: "omdome",
    niva: "fordjupning",
    rubrik: "Två mål som krockar",
    lage: [
      "Teamet har lovat en kund leverans på fredag. Samtidigt har två i teamet sagt att de är nära gränsen och behöver gå ner i tempo.",
      "Chefen säger: ”Lös det ni, ni vet bäst.”",
    ],
    alternativ: [
      {
        id: "synliggor",
        text: "Samla teamet, lägg båda målen på bordet och kom överens om vad som ska prioriteras bort, och vem som säger det till kunden.",
        niva: "visat",
        varfor:
          "Du gör målkonflikten synlig och låter dem det gäller väga den, i stället för att någon bär den tyst.",
      },
      {
        id: "fordela",
        text: "Fördela om uppgifterna så att de två får lättare saker fram till fredag.",
        niva: "delvis",
        varfor:
          "Det avlastar, men avvägningen görs av dig ensam och kunden får inte veta att något har ändrats.",
      },
      {
        id: "kora",
        text: "Kör på mot fredag och ta tempot efteråt.",
        niva: "ej",
        varfor:
          "Det ena målet väljs bort utan att någon har bestämt det, och de som sagt ifrån får bära kostnaden.",
      },
    ],
  },
  {
    id: "pav-grund",
    kategori: "paverkan",
    niva: "grund",
    rubrik: "Felet i rapporten",
    lage: [
      "Du hittar en siffra som inte stämmer i en rapport som ska till ledningen i eftermiddag.",
      "Det är Lena som har tagit fram den och som godkänner den.",
    ],
    alternativ: [
      {
        id: "lena",
        text: "Gå till Lena nu, visa siffran, säg vad du vet och inte vet, och fråga vad hon vill göra.",
        niva: "visat",
        varfor:
          "Du för fram invändningen till den som kan besluta, i tid, och skiljer på det du vet och det du tror.",
      },
      {
        id: "mejl",
        text: "Skicka ett mejl till Lena med en fråga om siffran.",
        niva: "delvis",
        varfor: "Rätt person, men ett mejl kan bli liggande när det är bråttom.",
      },
      {
        id: "rattaj",
        text: "Rätta siffran själv i dokumentet, så slipper ni krångel.",
        niva: "ej",
        varfor:
          "Det kan bli rätt i sak, men du tar ett beslut som inte är ditt, och ingen vet vad som ändrats.",
      },
    ],
  },
  {
    id: "pav-fordjupning",
    kategori: "paverkan",
    niva: "fordjupning",
    rubrik: "Gränsen som passeras",
    lage: [
      "En kollega har för tredje gången bett dig hoppa över ett säkerhetssteg ”för att vi har bråttom”.",
      "Ni har samma chef. Chefen är på resa i två dagar.",
    ],
    alternativ: [
      {
        id: "grans",
        text: "Säg nej till kollegan och varför, och skriv till chefen i dag att det här har hänt tre gånger och vad du behöver.",
        niva: "visat",
        varfor:
          "Du håller gränsen och eskalerar mönstret till den som kan göra något, med det som har hänt, utan att vänta.",
      },
      {
        id: "nej",
        text: "Säg nej till kollegan, och ta upp det med chefen när hen är tillbaka.",
        niva: "delvis",
        varfor: "Gränsen håller i dag, men mönstret ligger kvar i två dagar till.",
      },
      {
        id: "ja",
        text: "Gör som kollegan ber den här gången. Det är bara två dagar.",
        niva: "ej",
        varfor: "Det är just så gränser flyttas: en gång till, av goda skäl.",
      },
    ],
  },
  {
    id: "sam-grund",
    kategori: "samverkan",
    niva: "grund",
    rubrik: "Rummet som två vill ha",
    lage: [
      "Ditt lag och lag Syd har bokat samma lokal på torsdag. Båda har en viktig träff.",
      "Ingen av er är chef över den andra.",
    ],
    alternativ: [
      {
        id: "prata",
        text: "Ring lag Syds samordnare, säg vad ni behöver och varför, fråga vad de behöver, och sök en lösning tillsammans.",
        niva: "visat",
        varfor: "Ni möts i det båda behöver, inte i vem som bokade först.",
      },
      {
        id: "chef",
        text: "Be en chef avgöra vem som får rummet.",
        niva: "delvis",
        varfor: "Det kan behövas till sist, men först finns en lösning ni kan hitta själva.",
      },
      {
        id: "forst",
        text: "Skriv att ni bokade först, så rummet är ert.",
        niva: "ej",
        varfor: "Formellt kanske rätt, men samarbetet nästa gång blir svårare.",
      },
    ],
  },
  {
    id: "sam-fordjupning",
    kategori: "samverkan",
    niva: "fordjupning",
    rubrik: "Överlämningen mellan passen",
    lage: [
      "Kvällspasset lämnar över till nattpasset. Två gånger den här månaden har något viktigt fallit mellan stolarna.",
      "Båda passen tycker att det är den andra gruppens fel.",
    ],
    alternativ: [
      {
        id: "gemensam",
        text: "Bjud in en från varje pass, gå igenom de två tillfällena tillsammans och kom överens om vad en överlämning måste innehålla.",
        niva: "visat",
        varfor:
          "Ni gör om skuld till ett gemensamt problem, med båda gruppernas kunskap, och får något som går att följa.",
      },
      {
        id: "lista",
        text: "Skriv en checklista för överlämningen och skicka den till båda passen.",
        niva: "delvis",
        varfor: "En lista kan hjälpa, men den bygger bara på din bild och ingen av grupperna har varit med.",
      },
      {
        id: "chefen",
        text: "Säg till chefen att nattpasset måste skärpa sig.",
        niva: "ej",
        varfor:
          "Det tar ställning i en konflikt utan att ta reda på vad som hände, och problemet ligger kvar.",
      },
    ],
  },
  {
    id: "utv-grund",
    kategori: "utveckling",
    niva: "grund",
    rubrik: "Problemet som kommer tillbaka",
    lage: [
      "För tredje gången på en månad saknas material när jobbet ska börja.",
      "Varje gång har någon sprungit och fixat det, och sedan har ingen pratat mer om det.",
    ],
    alternativ: [
      {
        id: "orsak",
        text: "Föreslå att ni tar tio minuter för att se varför det händer, innan ni bestämmer vad som ska ändras.",
        niva: "visat",
        varfor:
          "Du flyttar fokus från att släcka bränder till orsaken, och gör det tillsammans med dem som jobbar med det.",
      },
      {
        id: "regel",
        text: "Inför en regel: den som tar sista förpackningen beställer ny.",
        niva: "delvis",
        varfor: "Kan fungera, men det är en gissning om orsaken och ingen har bett om regeln.",
      },
      {
        id: "fixa",
        text: "Fixa det själv igen. Det går snabbast.",
        niva: "ej",
        varfor: "Det löser dagen, och garanterar nästa gång.",
      },
    ],
  },
  {
    id: "utv-fordjupning",
    kategori: "utveckling",
    niva: "fordjupning",
    rubrik: "Förbättringen som glider",
    lage: [
      "För ett halvår sedan införde ni en kort avstämning varje morgon. Den fungerade bra.",
      "Nu hoppas den över allt oftare, och ingen säger något.",
    ],
    alternativ: [
      {
        id: "varfor",
        text: "Fråga gruppen vad avstämningen ger dem i dag och vad som gör att den hoppas över, och justera den utifrån det.",
        niva: "visat",
        varfor:
          "Du tar reda på varför den glider och låter de som använder den forma den, så att den kan hålla.",
      },
      {
        id: "paminn",
        text: "Påminn alla om att avstämningen gäller, och sätt den i kalendern.",
        niva: "delvis",
        varfor: "Påminnelsen kan ge en kort effekt, men orsaken till att den glider finns kvar.",
      },
      {
        id: "slopa",
        text: "Låt den somna in. Uppenbarligen behövs den inte längre.",
        niva: "ej",
        varfor: "Den kan ha slutat användas av skäl som går att åtgärda, och det som fungerade försvinner.",
      },
    ],
  },
];

/**
 * Alternativen roteras fast per fråga, så att det starkaste inte alltid står först. Ordningen är densamma i
 * webben och i servern, eftersom poängen anges i den här ordningen.
 */
const ROTATION = [2, 1, 0, 2, 1, 1, 0, 2, 1, 0];
export const STARTPROV_FRAGOR: StartprovFraga[] = SKRIVNA.map((f, i) => {
  const k = ROTATION[i % ROTATION.length]!;
  return { ...f, alternativ: [...f.alternativ.slice(k), ...f.alternativ.slice(0, k)] };
});

/** Kategoriernas ordning i provet. Varje kategori får en fråga. */
const ORDNING: KategoriId[] = ["relationer", "omdome", "paverkan", "samverkan", "utveckling"];

/** Andelen av de tio poängen som hamnade på bra alternativ: visat helt, delvis till hälften. 0–1. */
export function traff(fraga: StartprovFraga, poang: number[]): number {
  let s = 0;
  fraga.alternativ.forEach((a, i) => {
    const p = poang[i] ?? 0;
    s += a.niva === "visat" ? p : a.niva === "delvis" ? p / 2 : 0;
  });
  const summa = poang.reduce((x, y) => x + y, 0);
  return summa > 0 ? s / summa : 0;
}

const BRA = 0.6;

/**
 * Nästa fråga, eller null när provet är klart. Den första frågan är grunden; därefter grunden eller fördjupningen
 * beroende på hur förra svaret gick: bra och säkert ger fördjupningen, svagt ger grunden, annars samma som förut.
 */
export function nastaFraga(svar: DiagnosSvar["svar"]): StartprovFraga | null {
  const kategori = ORDNING[svar.length];
  if (!kategori) return null;
  let niva: StartprovFraga["niva"] = "grund";
  const forra = svar.at(-1);
  if (forra) {
    const f = STARTPROV_FRAGOR.find((x) => x.id === forra.fraga);
    const t = f ? traff(f, forra.poang) : 0;
    niva = t >= BRA && forra.sakerhet >= 50 ? "fordjupning" : t < 0.4 ? "grund" : (f?.niva ?? "grund");
  }
  return STARTPROV_FRAGOR.find((x) => x.kategori === kategori && x.niva === niva) ?? null;
}

function validera(svar: DiagnosSvar): void {
  const fel = (m: string) => {
    throw new Error(m);
  };
  if (!Array.isArray(svar.kanner) || svar.kanner.length !== IGENKANNING.length) fel("Igenkänningen saknas.");
  if (svar.kanner.some((x) => !Number.isInteger(x) || x < 0 || x > 4)) fel("Igenkänningen är 0–4.");
  if (!Array.isArray(svar.svar) || svar.svar.length !== ORDNING.length) fel("Frågorna saknas.");
  // Frågorna ska vara de som provet självt valde, i ordning.
  svar.svar.forEach((x, i) => {
    const vantad = nastaFraga(svar.svar.slice(0, i));
    if (!vantad || vantad.id !== x.fraga) fel("Frågorna kom i fel ordning.");
    if (x.poang.length !== vantad!.alternativ.length) fel("Poängen gäller fel antal alternativ.");
    if (x.poang.some((p) => !Number.isInteger(p) || p < 0 || p > 10)) fel("Poängen är 0–10.");
    if (x.poang.reduce((a, b) => a + b, 0) !== 10) fel("Fördela tio poäng.");
    if (!Number.isInteger(x.sakerhet) || x.sakerhet < 0 || x.sakerhet > 100) fel("Säkerheten är 0–100.");
  });
}

function kategoriFor(course: Course, skill: string): KategoriId | undefined {
  const nr = Number((course.skills[skill]?.niva ?? "").replace(/^N/, ""));
  return STARTPROV_KATEGORIER.find((k) => k.nivaer.includes(nr))?.id;
}

/** Resultatet av provet: startpunkt per kategori, kalibrering av de första fallen och tre förslag med skäl. */
export function startprovProfil(course: Course, svar: DiagnosSvar): DiagnosProfil {
  validera(svar);
  const steg: Record<string, "A" | "B" | "C"> = {};
  const traffar: Record<string, number> = {};
  for (const x of svar.svar) {
    const f = STARTPROV_FRAGOR.find((q) => q.id === x.fraga)!;
    const t = traff(f, x.poang);
    traffar[f.kategori] = t;
    steg[f.kategori] = f.niva === "grund" ? (t >= BRA ? "B" : "A") : t >= BRA ? "C" : "B";
  }
  const relevans: Record<string, number> = {};
  IGENKANNING.forEach((g, i) => (relevans[g.kategori] = (relevans[g.kategori] ?? 0) + (svar.kanner[i] ?? 0)));
  const bra = Object.values(traffar).filter((t) => t >= BRA).length;
  // Säkerheten jämfört med träffen, i snitt: nära noll betyder att säkerheten följde hur väl det gick.
  const kalib =
    svar.svar.reduce((s, x) => {
      const f = STARTPROV_FRAGOR.find((q) => q.id === x.fraga)!;
      return s + (x.sakerhet / 100 - traff(f, x.poang));
    }, 0) / svar.svar.length;

  // Förslagen: kategorierna man känner igen mest först, och bland lika den där man börjar lägst.
  const ordning = [...ORDNING].sort(
    (a, b) => (relevans[b] ?? 0) - (relevans[a] ?? 0) || "ABC".indexOf(steg[a]!) - "ABC".indexOf(steg[b]!),
  );
  const forslag: DiagnosForslag[] = [];
  const kapitel = (k: KategoriId) => {
    if (forslag.some((f) => f.scene === course.startScene)) return;
    forslag.push({
      scene: course.startScene,
      titel: course.cases?.[course.scenes[course.startScene]?.case ?? ""]?.title ?? "Kapitel 1",
      kategori: k,
      why:
        steg[k] === "C"
          ? `Du valde säkert och väl i ${namn(k).toLowerCase()}. Fallen på steg C och D öppnas efter Kapitel 1, så börja där.`
          : `${namn(k)} tränas mest på de senare stegen, som öppnas efter Kapitel 1.`,
    });
  };
  for (const k of ordning) {
    if (forslag.length >= 3) break;
    if (steg[k] === "C") {
      kapitel(k);
      continue;
    }
    // Övningar i kategorin på startsteget, eller på steg B om kategorin saknar steg A.
    const skills = Object.values(course.skills).filter((s) => kategoriFor(course, s.id) === k);
    const pa = (st: string) => skills.filter((s) => s.steg === st).map((s) => s.id);
    const kandidater = pa(steg[k]!).length ? pa(steg[k]!) : pa("B");
    const ovningar = course.offers.filter(
      (o) => kandidater.includes(o.skill) && o.kind === "ovning" && !forslag.some((f) => f.scene === o.scene),
    );
    const hemma = ovningar.find(
      (o) => svar.arena && caseArena(course, course.scenes[o.scene]?.case ?? "") === svar.arena,
    );
    const o = hemma ?? ovningar[0];
    if (!o) {
      kapitel(k);
      continue;
    }
    const sk = course.skills[o.skill]!;
    const kanner = IGENKANNING.filter((g, i) => g.kategori === k && (svar.kanner[i] ?? 0) >= 2);
    forslag.push({
      scene: o.scene,
      titel: course.cases?.[course.scenes[o.scene]?.case ?? ""]?.title ?? o.id,
      kategori: k,
      why: `${kanner.length ? `Du känner igen lägen som ”${kanner[0]!.text.replace(/\.$/, "").toLowerCase()}”. ` : ""}Du börjar på steg ${sk.steg} i ${namn(k).toLowerCase()}, och fallet tränar ${sk.label.toLowerCase()}.`,
    });
  }
  // Färre än tre förslag (till exempel för den som börjar på steg C nästan överallt): fyll på med en övning på
  // steg B i de kategorier man känner igen mest, som uppvärmning före kapitlet.
  for (const k of ordning) {
    if (forslag.length >= 3) break;
    const skills = Object.values(course.skills)
      .filter((x) => kategoriFor(course, x.id) === k && x.steg === "B")
      .map((x) => x.id);
    const o =
      course.offers.find(
        (x) =>
          skills.includes(x.skill) &&
          x.kind === "ovning" &&
          !forslag.some((f) => f.scene === x.scene) &&
          svar.arena &&
          caseArena(course, course.scenes[x.scene]?.case ?? "") === svar.arena,
      ) ??
      course.offers.find(
        (x) => skills.includes(x.skill) && x.kind === "ovning" && !forslag.some((f) => f.scene === x.scene),
      );
    if (!o) continue;
    forslag.push({
      scene: o.scene,
      titel: course.cases?.[course.scenes[o.scene]?.case ?? ""]?.title ?? o.id,
      kategori: k,
      why: `En uppvärmning på steg B i ${namn(k).toLowerCase()} innan kapitlet. Fallet tränar ${course.skills[o.skill]!.label.toLowerCase()}.`,
    });
  }
  if (forslag.length === 0) kapitel("omdome");

  return {
    steg,
    arena: svar.arena ?? null,
    kalibrering: Math.min(4, bra),
    sakerhetMotTraff: Math.round(kalib * 100) / 100,
    relevans,
    forslag,
  };
}

function namn(k: KategoriId): string {
  return STARTPROV_KATEGORIER.find((x) => x.id === k)!.namn;
}

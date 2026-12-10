// Kompetensmodellen: 16 nivåer från projektplanens kompetensstege, grupperade i fyra steg.
// Varje nivå har 2–4 observerbara kriterier. Ett kriterium beskriver en handling som går att se i en scen,
// aldrig en egenskap hos personen. Allt innehåll (scener, lärmoduler, prov) kopplas till ett kriterium här.
//
// Status: utkast 2026-12-08. Nivåerna och deras korta beskrivning kommer från projektplanen. Kriterierna,
// villkoren och förkunskaperna är förslag som ska granskas av ämnesgranskare och prövas med målgruppen.

export type StegId = "A" | "B" | "C" | "D";
export type LageId = "framgang" | "forvaltning" | "kris" | "utveckling" | "innovation";
export type KvalitetId = "medmansklighet" | "generositet" | "odmjukhet" | "utveckling_av_andra";

export interface Steg {
  id: StegId;
  namn: string;
  fraga: string;
  nivaer: number[];
}

export interface Kriterium {
  /** T.ex. "N08.K2". Stabilt: bedömningar och scener hänvisar hit. */
  id: string;
  namn: string;
  /** Den handling bedömaren letar efter. */
  visar: string;
  /** Vanlig brist, som hjälper författaren skriva ett trovärdigt men svagare alternativ. */
  brist: string;
}

export interface Niva {
  nr: number;
  id: string;
  steg: StegId;
  namn: string;
  /** Projektplanens formulering av vad spelaren visar. */
  mal: string;
  kriterier: Kriterium[];
  /** Villkor i scenen som gör kriterierna synliga. Utan dem ger scenen otillräckligt underlag. */
  synsNar: string[];
  /** Nivåer som bör vara visade först. Mjuka krav: anpassningen kan ändå erbjuda nivån. */
  forkunskap: number[];
  /** Poster i forskningsregistret (1–100) eller tillägg (T01…) som bär kriterierna. */
  evidens: string[];
  /** Lägen där nivån blir särskilt synlig. */
  lagen: LageId[];
  /** Var nivån prövas i dag. Tomt = inget innehåll ännu. */
  innehall: string[];
}

export const steg: Steg[] = [
  {
    id: "A",
    namn: "Förstå läget",
    fraga: "Vad händer, vad vet vi och vem kan göra något?",
    nivaer: [1, 2, 3],
  },
  {
    id: "B",
    namn: "Agera i vardagen",
    fraga: "Hur tar jag ett steg som andra kan ta ställning till och följa?",
    nivaer: [4, 5, 6, 7],
  },
  {
    id: "C",
    namn: "Agera under tryck",
    fraga: "Hur håller mitt omdöme när status, tid, mål eller relationer drar åt olika håll?",
    nivaer: [8, 9, 10, 11, 12],
  },
  {
    id: "D",
    namn: "Förändra hur gruppen arbetar",
    fraga: "Hur gör vi så att samma dilemma blir lättare nästa gång?",
    nivaer: [13, 14, 15, 16],
  },
];

const k = (nr: number, n: number, namn: string, visar: string, brist: string): Kriterium => ({
  id: `N${String(nr).padStart(2, "0")}.K${n}`,
  namn,
  visar,
  brist,
});

export const nivaer: Niva[] = [
  {
    nr: 1,
    id: "N01",
    steg: "A",
    namn: "Se vad som händer",
    mal: "Skiljer en observation från ett antagande om någons motiv.",
    kriterier: [
      k(
        1,
        1,
        "Iakttagelse före tolkning",
        "Beskriver vad som faktiskt sades eller gjordes, utan att lägga till ett motiv.",
        "Återger händelsen med en tolkning inbakad: ”Erik struntar i oss”.",
      ),
      k(
        1,
        2,
        "Alternativa förklaringar",
        "Prövar minst en annan rimlig förklaring innan en slutsats dras.",
        "Väljer den första förklaringen och agerar på den.",
      ),
      k(
        1,
        3,
        "Uppdaterar bilden",
        "Ändrar sin bedömning när en ny uppgift kommer.",
        "Håller fast vid första tolkningen trots nya uppgifter.",
      ),
    ],
    synsNar: [
      "En tvetydig händelse, t.ex. ett kort mejl eller ett missat möte.",
      "Uppgifter som kommer i etapper.",
    ],
    forkunskap: [],
    evidens: ["37", "34", "33", "T25", "T26"],
    lagen: ["kris", "forvaltning"],
    innehall: ["F5 Se vad som händer: övningen Måndagsmötet (A1) och provet Lördagen som inte blev av (A2)."],
  },
  {
    nr: 2,
    id: "N02",
    steg: "A",
    namn: "Fråga för att förstå",
    mal: "Ställer en fråga som gör viktig information tillgänglig.",
    kriterier: [
      k(
        2,
        1,
        "Öppen fråga",
        "Ställer en fråga som öppnar för ny information i stället för att bekräfta en slutsats.",
        "Ställer en ledande fråga: ”Det var väl ett misstag?”",
      ),
      k(
        2,
        2,
        "Rätt person",
        "Frågar den som sannolikt har den unika uppgiften, inte den som är närmast eller högst.",
        "Frågar den som är lättast att nå.",
      ),
      k(
        2,
        3,
        "Kontrollerar förståelsen",
        "Återger eller stämmer av svaret så att båda vet att de menar samma sak.",
        "Går vidare på ett svar som kan förstås på två sätt.",
      ),
    ],
    synsNar: [
      "Avgörande information finns hos en tyst eller ny person.",
      "En snabb slutsats ligger nära till hands.",
    ],
    forkunskap: [1],
    evidens: ["31", "45", "41"],
    lagen: ["kris", "utveckling"],
    innehall: [
      "F6 Fråga för att förstå: övningen Kvällsrundan (A3) och provet Leverantören (A4).",
      "S1.start: ”Fråga Samira” finns men bedöms inte som F6.",
    ],
  },
  {
    nr: 3,
    id: "N03",
    steg: "A",
    namn: "Förstå mandatet",
    mal: "Hittar vem som kan besluta och vad spelaren själv kan göra.",
    kriterier: [
      k(
        3,
        1,
        "Vem beslutar",
        "Identifierar den som kan ändra beslutet och går dit, direkt eller via en tydlig väg.",
        "Går till den som har mest inflytande eller är lättast att nå.",
      ),
      k(
        3,
        2,
        "Eget handlingsutrymme",
        "Skiljer det spelaren själv kan göra från det som kräver någon annans beslut.",
        "Väntar på lov för något som ligger i den egna rollen, eller tar beslut som inte är ens egna.",
      ),
      k(
        3,
        3,
        "Beroenden",
        "Ser vem som behöver vad av vem, och ger personer en roll som motsvarar det.",
        "Ser bara den formella linjen och missar vem som har kunskapen eller resursen.",
      ),
    ],
    synsNar: [
      "Mandat, kunskap och inflytande ligger hos olika personer.",
      "Den formella linjen och den faktiska vägen skiljer sig.",
    ],
    forkunskap: [],
    evidens: ["11", "12", "64"],
    lagen: ["kris", "forvaltning"],
    innehall: [
      "F7 Förstå mandatet: övningen Gympasalen (A5) och provet Semesterbytet (A6).",
      "Kapitel 1: N03.K1 bedöms också som F1.K1.",
    ],
  },
  {
    nr: 4,
    id: "N04",
    steg: "B",
    namn: "Ta initiativ",
    mal: "Föreslår ett avgränsat nästa steg som gruppen kan ta ställning till.",
    kriterier: [
      k(
        4,
        1,
        "Avgränsat förslag",
        "Föreslår ett konkret nästa steg med omfattning och tid.",
        "Säger att ”någon borde” eller föreslår något för stort för att pröva.",
      ),
      k(
        4,
        2,
        "Går att ta ställning till",
        "Gör det möjligt för gruppen att säga ja, nej eller ändra, i stället för att köra över.",
        "Genomför själv utan att andra kan påverka, eller frågar så öppet att ingen vet vad som föreslås.",
      ),
      k(
        4,
        3,
        "Svarar mot behovet",
        "Förslaget svarar mot det gruppen behöver just nu, t.ex. riktning, struktur eller uppföljning.",
        "Tar initiativ på det spelaren själv tycker är roligt eller viktigt.",
      ),
    ],
    synsNar: [
      "Ett möte där ingen äger nästa steg.",
      "Flera möjliga initiativ, varav ett svarar mot gruppens behov.",
    ],
    forkunskap: [1, 3],
    evidens: ["1", "3", "4", "20", "T20", "T21", "T22"],
    lagen: ["innovation", "forvaltning"],
    innehall: ["F8 Ta initiativ: övningen De sista tio minuterna (B1) och provet Retron (B2)."],
  },
  {
    nr: 5,
    id: "N05",
    steg: "B",
    namn: "Ge återkoppling",
    mal: "Beskriver en handling, dess följd och vad som behöver ändras.",
    kriterier: [
      k(
        5,
        1,
        "Konkret handling",
        "Beskriver vad personen gjorde, inte vad personen är.",
        "Uttalar sig om personen: ”Du är slarvig”.",
      ),
      k(
        5,
        2,
        "Följden",
        "Säger vad handlingen ledde till, för vem.",
        "Lämnar följden osagd, så att mottagaren inte förstår varför det spelar roll.",
      ),
      k(
        5,
        3,
        "Ändring och dialog",
        "Säger vad som behöver ändras och frågar efter mottagarens bild.",
        "Ger en dom utan att fråga eller utan att säga vad som ska bli annorlunda.",
      ),
      k(
        5,
        4,
        "Forum",
        "Väljer enskilt eller öppet med skäl.",
        "Rättar någon inför gruppen när det inte behövs.",
      ),
    ],
    synsNar: [
      "En kollegas handling har en konkret följd för andra.",
      "Det finns ett offentligt och ett enskilt sätt att ta upp det.",
    ],
    forkunskap: [1],
    evidens: ["T01", "29", "37"],
    lagen: ["utveckling", "framgang"],
    innehall: ["F9 Ge återkoppling: övningen Morgnarna (B3) och provet Replikerna (B4)."],
  },
  {
    nr: 6,
    id: "N06",
    steg: "B",
    namn: "Nå en överenskommelse",
    mal: "Klargör vem som gör vad och när det följs upp.",
    kriterier: [
      k(
        6,
        1,
        "Ägare",
        "Ser till att en namngiven person äger nästa steg.",
        "Avslutar med ”vi tittar på det”, så att ingen gör det.",
      ),
      k(6, 2, "Tid för uppföljning", "Bestämmer när och hur det följs upp.", "Lämnar uppföljningen öppen."),
      k(
        6,
        3,
        "Samma bild",
        "Kontrollerar att alla har uppfattat samma sak.",
        "Utgår från att alla förstått, trots tecken på motsatsen.",
      ),
    ],
    synsNar: [
      "Flera känner till ett problem och var och en kan tro att någon annan tar det.",
      "Ett beslut som kan förstås på två sätt.",
    ],
    forkunskap: [2],
    evidens: ["28", "41", "42"],
    lagen: ["forvaltning", "kris"],
    innehall: [
      "F10 Nå en överenskommelse: övningen Vi tittar på det (B5) och provet Källaren (B6).",
      "Kapitel 1: löftet till Lin med tid är en överenskommelse, men bedöms inte under N06.",
    ],
  },
  {
    nr: 7,
    id: "N07",
    steg: "B",
    namn: "Påverka en kollega",
    mal: "Förstår kollegans intresse och föreslår något som båda har skäl att stödja.",
    kriterier: [
      k(
        7,
        1,
        "Kollegans intresse",
        "Tar reda på vad kollegan behöver eller oroar sig för innan förslaget.",
        "Argumenterar bara utifrån det egna behovet.",
      ),
      k(
        7,
        2,
        "Strategi efter läge",
        "Väljer sakargument, samråd eller stöd från andra utifrån mottagaren och frågan.",
        "Använder samma påtryckning oavsett läge, eller går över huvudet direkt.",
      ),
      k(
        7,
        3,
        "Respekterar ett nej",
        "Lämnar kollegan verkligt utrymme att avböja och letar då efter ett annat sätt.",
        "Ökar trycket när kollegan tvekar.",
      ),
    ],
    synsNar: [
      "Spelaren behöver något från en kollega som inte har skyldighet att ge det.",
      "Kollegan har ett eget, rimligt intresse.",
    ],
    forkunskap: [2, 3],
    evidens: ["17", "18", "19", "58"],
    lagen: ["innovation", "forvaltning"],
    innehall: [
      "F11 Påverka en kollega: övningen Två dagar av Sixtens tid (B7) och provet Fredagarna i idrottshallen (B8).",
    ],
  },
  {
    nr: 8,
    id: "N08",
    steg: "C",
    namn: "Lyfta en invändning",
    mal: "Väljer mottagare, tidpunkt och underlag under status- eller tidspress.",
    kriterier: [
      k(
        8,
        1,
        "Mandat",
        "För invändningen till den som kan ändra beslutet och ger andra en tydlig roll.",
        "Låter någon utan mandat föra frågan, eller väntar på att någon annan ska göra det.",
      ),
      k(
        8,
        2,
        "Tid och osäkerhet",
        "Väljer en tidpunkt som lämnar handlingsutrymme och säger vad som är känt och vad som behöver verifieras.",
        "Tonar ner, överdriver säkerheten eller använder tiden till att bli säker innan beslutsfattaren vet något.",
      ),
      k(
        8,
        3,
        "Exponering",
        "Väljer med skäl hur den som väckt frågan involveras, och vad som delas.",
        "Nämner eller döljer den som väckt frågan utan att ta hänsyn till hennes läge eller önskan.",
      ),
    ],
    synsNar: [
      "Ett beslut nära i tid.",
      "Den som väckt frågan har låg status eller är ny.",
      "Underlaget är ofullständigt.",
    ],
    forkunskap: [3],
    evidens: ["11", "12", "21", "22", "13", "23"],
    lagen: ["kris", "framgang"],
    innehall: [
      "Kapitel 1, torsdag",
      "P1 Exporten klockan 14.00 (prov)",
      "P2 Schemat som beslutas i morgon (övning)",
    ],
  },
  {
    nr: 9,
    id: "N09",
    steg: "C",
    namn: "Leda ett gruppbeslut",
    mal: "Får fram utspridd information och prövar invändningar före beslut.",
    kriterier: [
      k(
        9,
        1,
        "Utspridd information",
        "Får fram det som bara enskilda vet innan gruppen låser sig.",
        "Låter mötet diskutera det alla redan vet.",
      ),
      k(
        9,
        2,
        "Prövar invändningar",
        "Bjuder in tvivel och avvikande uppgifter, också från den med lägst status.",
        "Tolkar tystnad som medhåll.",
      ),
      k(
        9,
        3,
        "Tydligt beslut",
        "Skiljer diskussion från beslut och säger vad som beslutats och av vem.",
        "Avslutar mötet utan att det är klart om något beslutats.",
      ),
    ],
    synsNar: [
      "Tre personer har varsin avgörande uppgift.",
      "En populär lösning ser rimlig ut tills uppgifterna läggs ihop.",
    ],
    forkunskap: [2, 6],
    evidens: ["31", "27", "32", "22"],
    lagen: ["kris", "innovation"],
    innehall: ["F12 Leda ett gruppbeslut: övningen Utskrivningen (C1) och provet Cupen (C2)."],
  },
  {
    nr: 10,
    id: "N10",
    steg: "C",
    namn: "Hantera målkonflikt",
    mal: "Gör en verklig avvägning och identifierar vem som påverkas.",
    kriterier: [
      k(
        10,
        1,
        "Synliggör konflikten",
        "Namnger de mål som står mot varandra.",
        "Låtsas att båda målen går att nå fullt ut.",
      ),
      k(
        10,
        2,
        "Vem bär kostnaden",
        "Identifierar vem som påverkas och vem som tar kostnaden för varje val.",
        "Ser bara den egna gruppens del.",
      ),
      k(
        10,
        3,
        "Verklig avvägning",
        "Väljer med skäl och säger vad som prioriteras bort.",
        "Lovar allt till alla, eller skjuter valet till någon annan utan att säga det.",
      ),
    ],
    synsNar: [
      "Två rimliga mål som inte båda kan nås fullt ut.",
      "Någon utanför rummet bär en del av kostnaden.",
    ],
    forkunskap: [3, 7],
    evidens: ["53", "30", "33", "35"],
    lagen: ["framgang", "forvaltning", "kris"],
    innehall: ["F13 Hantera målkonflikt: övningen Ordern till fredag (C3) och provet Matkassarna (C4)."],
  },
  {
    nr: 11,
    id: "N11",
    steg: "C",
    namn: "Reparera förtroende",
    mal: "Tar ansvar för sin del, lyssnar och håller en överenskommelse i en senare scen.",
    kriterier: [
      k(
        11,
        1,
        "Ansvar",
        "Namnger den egna handlingen konkret, utan att förklara bort den.",
        "Ber om ursäkt allmänt eller förklarar med omständigheterna.",
      ),
      k(
        11,
        2,
        "Lyssna",
        "Ger den andra möjlighet att beskriva vad handlingen ledde till.",
        "Gissar hur det kändes, eller går direkt till lösningen.",
      ),
      k(
        11,
        3,
        "Hålla",
        "Föreslår en uppföljning som går att genomföra och håller den i en senare scen.",
        "Lovar något vagt eller något spelaren inte rår över.",
      ),
    ],
    synsNar: [
      "Spelaren har själv orsakat en skada eller ett brutet löfte.",
      "Det finns en senare scen där överenskommelsen prövas.",
    ],
    forkunskap: [6],
    evidens: ["51", "60", "52", "85"],
    lagen: ["utveckling", "kris"],
    innehall: ["Kapitel 1, fredag och måndag", "P3 Frågan som aldrig kom upp"],
  },
  {
    nr: 12,
    id: "N12",
    steg: "C",
    namn: "Sätta gräns och eskalera",
    mal: "Känner igen när det egna mandatet är slut och för frågan vidare proportionerligt.",
    kriterier: [
      k(
        12,
        1,
        "Mandatets gräns",
        "Känner igen när frågan ligger utanför det spelaren kan eller får avgöra.",
        "Fortsätter bära en fråga som någon annan borde avgöra.",
      ),
      k(
        12,
        2,
        "Proportionerlig väg",
        "Väljer en väg som motsvarar allvaret, och den formella vägen när den är rimlig.",
        "Eskalerar för högt för tidigt, eller aldrig.",
      ),
      k(
        12,
        3,
        "Gräns med alternativ",
        "Säger nej eller sätter en gräns och erbjuder vad som går att göra.",
        "Säger ja till allt, eller nej utan att hjälpa till med nästa steg.",
      ),
    ],
    synsNar: [
      "En förfrågan som överstiger spelarens mandat eller kapacitet.",
      "En informell väg som frestar men inte räcker.",
    ],
    forkunskap: [3, 8],
    evidens: ["64", "20", "25", "84"],
    lagen: ["kris", "forvaltning"],
    innehall: [
      "F14 Sätta gräns och eskalera: övningen Kreditgränsen (C5) och provet Samtalet från nämnden (C6).",
    ],
  },
  {
    nr: 13,
    id: "N13",
    steg: "D",
    namn: "Samordna över gruppgränser",
    mal: "Hittar beroenden mellan grupper och skapar en fungerande överlämning.",
    kriterier: [
      k(
        13,
        1,
        "Beroenden mellan grupper",
        "Ser hur den egna gruppens arbete hänger ihop med en annan grupps.",
        "Optimerar den egna gruppens del och flyttar problemet till nästa.",
      ),
      k(
        13,
        2,
        "Fungerande överlämning",
        "Skapar en överlämning med vad, vem, när och en kvittens.",
        "Lämnar över genom ett mejl utan att veta om det togs emot.",
      ),
      k(
        13,
        3,
        "Kontakt där den saknas",
        "Bygger en kontakt till den grupp eller person som har information eller resurs.",
        "Stannar i den egna kretsen.",
      ),
    ],
    synsNar: ["Ett fel uppstår i skarven mellan två grupper.", "Ingen äger överlämningen."],
    forkunskap: [3, 6],
    evidens: ["49", "50", "48", "14", "15", "T23", "T24"],
    lagen: ["forvaltning", "innovation"],
    innehall: [
      "F15 Samordna över gruppgränser: övningen Lastkajen (D1) och systerproven Flytten upp (D2) och Läxhjälpen i augusti (D3).",
    ],
  },
  {
    nr: 14,
    id: "N14",
    steg: "D",
    namn: "Fördela ledarskapet",
    mal: "Ger andra möjlighet att leda när deras kunskap, mandat eller förtroende behövs.",
    kriterier: [
      k(
        14,
        1,
        "Ser vem som är bäst placerad",
        "Känner igen när någon annan har bättre kunskap, mandat eller förtroende för uppgiften.",
        "Behåller ledningen av vana eller för att det känns tryggt.",
      ),
      k(
        14,
        2,
        "Lämnar över på riktigt",
        "Ger mandat och stöd, inte bara uppgiften.",
        "Delegerar arbetet men behåller besluten.",
      ),
      k(
        14,
        3,
        "Följer upp utan att ta tillbaka",
        "Är tillgänglig och följer upp, utan att ta över när det blir svårt.",
        "Tar tillbaka uppgiften vid första problem.",
      ),
    ],
    synsNar: [
      "En kollega har kunskap som spelaren saknar.",
      "En lugn variant där det finns tid att låta någon annan lära sig.",
    ],
    forkunskap: [4, 6],
    evidens: ["2", "3", "4", "93", "72"],
    lagen: ["utveckling", "innovation"],
    innehall: [
      "F16 Fördela ledarskapet: övningen Workshoparna (D4) och systerproven Temadagen (D5) och Mötet med hyresvärden (D6).",
    ],
  },
  {
    nr: 15,
    id: "N15",
    steg: "D",
    namn: "Ändra en återkommande rutin",
    mal: "Ändrar ett arbetssätt så att samma dilemma går lättare att hantera nästa gång.",
    kriterier: [
      k(
        15,
        1,
        "Ser mönstret",
        "Kopplar ihop återkommande problem med regeln eller rutinen bakom.",
        "Rättar felet varje gång utan att fråga varför det återkommer.",
      ),
      k(
        15,
        2,
        "Prövbar ändring",
        "Föreslår en avgränsad ändring med ett kriterium för vad som räknas som förbättring och när försöket avbryts.",
        "Inför en stor ändring utan att kunna se om den fungerar.",
      ),
      k(
        15,
        3,
        "Involverar de berörda",
        "Tar med dem som rutinen påverkar i utformningen.",
        "Ändrar rutinen över huvudet på dem som ska leva med den.",
      ),
    ],
    synsNar: ["Samma dilemma har uppstått flera gånger.", "Rutinen bärs av en enskild person."],
    forkunskap: [10, 13],
    evidens: ["82", "89", "88", "90", "30"],
    lagen: ["innovation", "forvaltning"],
    innehall: [],
  },
  {
    nr: 16,
    id: "N16",
    steg: "D",
    namn: "Få förbättringen att hålla",
    mal: "Undersöker följderna över tid, justerar upplägget och lämnar över till gruppen.",
    kriterier: [
      k(
        16,
        1,
        "Följer upp över tid",
        "Undersöker vad ändringen faktiskt ledde till, också för dem som inte syns.",
        "Förklarar förbättringen lyckad efter första veckan.",
      ),
      k(
        16,
        2,
        "Justerar",
        "Ändrar upplägget utifrån vad uppföljningen visar.",
        "Försvarar ursprungsidén mot nya uppgifter.",
      ),
      k(
        16,
        3,
        "Lämnar över ägarskapet",
        "Ger gruppen gemensamma regler och uppföljning så att förbättringen inte hänger på spelaren.",
        "Förblir den enda som håller rutinen vid liv.",
      ),
    ],
    synsNar: ["Flera avsnitt efter en ändring.", "En del av effekten syns först hos en annan grupp."],
    forkunskap: [15],
    evidens: ["87", "38", "46", "90"],
    lagen: ["forvaltning", "framgang"],
    innehall: [],
  },
];

export interface Kvalitet {
  id: KvalitetId;
  namn: string;
  visar: string;
  evidens: string[];
}

/**
 * Mänskliga kvaliteter från tillägget Ledarskap i olika lägen. De bedöms på tvären, i vilken nivå som helst där
 * scenen ger tillfälle, och påverkar inte nivåbyten i piloten. Underlaget används först för återkoppling.
 */
export const kvaliteter: Kvalitet[] = [
  {
    id: "medmansklighet",
    namn: "Medmänsklighet",
    visar:
      "Märker att situationen belastar någon, frågar vad som skulle hjälpa och följer upp ett genomförbart stöd.",
    evidens: ["T14", "30"],
  },
  {
    id: "generositet",
    namn: "Generositet",
    visar:
      "Ger tid, kunskap, erkännande eller en möjlighet att växa, med tydliga gränser för vad spelaren kan bära.",
    evidens: ["T15", "30"],
  },
  {
    id: "odmjukhet",
    namn: "Ödmjukhet",
    visar:
      "Säger vad spelaren är osäker på, ber den som kan mer att bidra och reviderar när ny information kommer.",
    evidens: ["T08"],
  },
  {
    id: "utveckling_av_andra",
    namn: "Utveckling av andra",
    visar:
      "Frågar vad kollegan redan kan, erbjuder en rimlig nästa utmaning och låter kollegan pröva självständigt senare.",
    evidens: ["T09", "T10", "93"],
  },
];

export interface Lage {
  id: LageId;
  namn: string;
  prioritet: string;
  dilemma: string;
}

export const lagen: Lage[] = [
  {
    id: "framgang",
    namn: "Framgång",
    prioritet: "Förstå vad som faktiskt bidrog innan det kopieras.",
    dilemma: "Gruppen vill skala upp direkt efter en lyckad leverans.",
  },
  {
    id: "forvaltning",
    namn: "Förvaltning",
    prioritet: "Kontinuitet, kvalitet och hanterbara överlämningar.",
    dilemma: "En rutin fungerar så länge samma specialist rycker in.",
  },
  {
    id: "kris",
    namn: "Kris",
    prioritet: "Begränsa följder, samordna mandat och säg vad som är känt.",
    dilemma: "Två personer ger motstridiga besked och ett beslut behövs nu.",
  },
  {
    id: "utveckling",
    namn: "Utveckling",
    prioritet: "Hjälpa människor och team bli bättre i befintligt arbete.",
    dilemma: "En kollega behöver lära sig hantera avvikelser.",
  },
  {
    id: "innovation",
    namn: "Innovation",
    prioritet: "Minska osäkerhet genom att pröva nya arbetssätt i liten skala.",
    dilemma: "Gruppen vill prova en annan kontrollrutin.",
  },
];

/** Svårighetsvillkor. Projektplanen: ändra ett villkor i taget när ni vill förstå varför spelaren fastnar. */
export const svarighet = [
  { id: "tid", lag: "God tid", hog: "Minuter till beslut" },
  { id: "mandat", lag: "Tydligt mandat", hog: "Delat eller oklart mandat" },
  { id: "underlag", lag: "Fullständigt underlag", hog: "Ofullständigt eller motstridigt underlag" },
  { id: "status", lag: "Jämlika parter", hog: "Stor statusskillnad" },
  { id: "relation", lag: "Neutral relation", hog: "Den det gäller är beroende av spelaren eller tvärtom" },
  { id: "kanal", lag: "I samma rum", hog: "På distans eller skriftligt" },
] as const;

/**
 * Regler för nivåbyten. Pilotregler som ska kalibreras med målgruppen.
 * Samma regel gäller i motorn i dag (RULES_VERSION pilot-1) för de två nivåer som har innehåll.
 */
export const progression = {
  fallKravs: 2,
  provKravs: 1,
  inomFall: "Det svagaste valet i fallet räknas.",
  snabbspar:
    "En ingångsprövning per steg: två provfall som täcker stegets nivåer. Visas alla kriterier självständigt hoppar spelaren över steget.",
  kvar: "Den som inte visar ett kriterium får ett nytt fall där ett villkor i taget ändras, med ledtrådar i övningsläge.",
  otillrackligt:
    "En väg som inte gav tillfälle att visa ett kriterium ger en likvärdig uppgift, inte ett underkänt.",
} as const;

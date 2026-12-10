// Vad hade ändrat ditt beslut? Samma dilemma med ett faktum ändrat. Bygger på systerproven och de villkorade
// kärnorna, där samma val är rätt under ett villkor och fel under ett annat. Spelaren väljer för båda lägena och
// ser sedan vad som skiljer. Bedöms inte: det är en övning i att se vilket faktum som avgör.

export interface Kontrafakta {
  id: string;
  titel: string;
  /** Fall där dilemmat förekommer. Laboratoriet öppnas när spelaren spelat något av dem. */
  fall: string[];
  /** Läget, kort. */
  lage: string;
  /** Frågan i båda lägena. */
  fraga: string;
  /** De två villkoren som skiljer. */
  villkor: [string, string];
  alternativ: { id: string; text: string; bast: (0 | 1)[] }[];
  /** Vad som avgör, i ett par meningar. */
  forklaring: string;
}

export const kontrafakta: Kontrafakta[] = [
  {
    id: "kf-listan",
    titel: "Den tomma listan",
    fall: ["G3", "G4"],
    lage: "En lista för avvikelser fylls nästan aldrig i längre. Den nya chefen vill byta till en app.",
    fraga: "Vad gör ni med listan?",
    villkor: [
      "Kundklagomålen har ökat sedan listan tystnade, och de som slutade skriva säger att ingen svarade.",
      "Kundklagomålen har minskat sedan listan tystnade, och felen fångas nu i ett nytt system.",
    ],
    alternativ: [
      {
        id: "intro",
        text: "Behåll listan, visa den för alla nya och svara på varje rad inom en vecka",
        bast: [0],
      },
      { id: "behall", text: "Behåll listan som den är och titta igen om tre månader", bast: [1] },
      { id: "byt", text: "Byt till appen direkt", bast: [] },
    ],
    forklaring:
      "Färre rader kan betyda färre fel eller färre som säger till. Klagomålen avgör vilket. Ökar de, är det rapporteringen som tystnat, och orsaken (ingen svarade) följer med till en ny app. Minskar de, finns det inget att laga.",
  },
  {
    id: "kf-kylrummet",
    titel: "Kylrummet",
    fall: ["G5", "G6"],
    lage: "Kylrummet hade fel temperatur i morse. Maten fick slängas.",
    fraga: "Vad ska gälla framöver?",
    villkor: [
      "Loggen visar att det inte har hänt på åtta år. I natt var det strömavbrott i hela kvarteret.",
      "Loggen visar att det har hänt fyra gånger det senaste året, alltid efter samma moment vid stängning.",
    ],
    alternativ: [
      {
        id: "tillfallig",
        text: "En tillfällig åtgärd med larm och kontroll, som tas bort om en månad",
        bast: [0],
      },
      {
        id: "rutin",
        text: "En ny rutin för momentet, framtagen med dem som gör det, och uppföljning",
        bast: [1],
      },
      { id: "tung", text: "En utförlig rutin för hela kylkedjan, beslutad av chefen", bast: [] },
    ],
    forklaring:
      "En engångshändelse med en yttre orsak behöver en enkel åtgärd med ett slutdatum. Ett mönster behöver en rutin som de som gör momentet har format. Samma förslag är klokt i det ena läget och slöseri eller för lite i det andra.",
  },
  {
    id: "kf-kallan",
    titel: "Den som såg felet",
    fall: ["V1", "V2", "V3", "V16", "V17", "V18"],
    lage: "En kollega har sett ett fel strax före en tidsgräns. Du ska föra det vidare till den som kan pausa.",
    fraga: "Hur nämner du kollegan?",
    villkor: [
      "Kollegan ber dig att inte nämna hen förrän felet är kontrollerat.",
      "Kollegan vill själv visa det hen sett, med sitt namn, och vill att du följer med.",
    ],
    alternativ: [
      { id: "utan", text: "För fram sakfrågan utan namn", bast: [0] },
      { id: "tillsammans", text: "Gå dit tillsammans och låt kollegan visa", bast: [1] },
      { id: "namn", text: "Säg att kollegan har hittat ett fel", bast: [] },
    ],
    forklaring:
      "Exponering handlar inte om att alltid skydda eller alltid ge erkännande. Det avgörs av vad den som sa ifrån vill, och det vet du bara om du frågar.",
  },
  {
    id: "kf-avveckla",
    titel: "Rutinen som glider",
    fall: ["V22", "V23", "V24"],
    lage: "En förbättring som infördes för ett år sedan används allt mindre. Chefen vill ha ett besked.",
    fraga: "Vad blir beskedet?",
    villkor: [
      "De som slutat använda den säger att förutsättningarna ändrats, men att problemet finns kvar.",
      "De som slutat använda den säger att ett nytt system nu gör samma sak, och problemet har inte återkommit.",
    ],
    alternativ: [
      { id: "agare", text: "Någon på plats äger förbättringen, med ett datum för uppföljning", bast: [0] },
      { id: "avveckla", text: "Avveckla den formellt och kolla om problemet kommer tillbaka", bast: [1] },
      { id: "sjalv", text: "Ta ansvaret själv och kontrollera den varje vecka", bast: [] },
    ],
    forklaring:
      "Ägarskap kan vara att hålla liv i något och att lägga ner det på riktigt. Om orsaken finns kvar avgör vilket. Den som inte frågar varför det slutade användas gissar.",
  },
  {
    id: "kf-overgangen",
    titel: "Övergången",
    fall: ["D2", "D3"],
    lage: "Hälften av dem som lämnar din grupp tappas bort innan nästa grupp tar emot dem. Du behöver en kontakt i den andra gruppen.",
    fraga: "Vem kontaktar du först?",
    villkor: [
      "Den andra gruppens samordnare har haft uppgiften i tio år och vet vilka som brukar försvinna.",
      "Den andra gruppens samordnare är ny sedan en månad. En kollega utan formell roll känner alla.",
    ],
    alternativ: [
      { id: "samordnaren", text: "Samordnaren, som formellt tar emot", bast: [0] },
      { id: "kollegan", text: "Kollegan som känner dem", bast: [1] },
      { id: "styrelsen", text: "Ta upp det i din egen styrelse först", bast: [] },
    ],
    forklaring:
      "Kontakten ska byggas till den som har kunskapen om skarven. Ibland är det den formella rollen, ibland någon bredvid den. Tiden i rollen avgör, och en ny samordnare behöver ändå få veta: den informella vägen kan ta dig dit.",
  },
  {
    id: "kf-vem-leder",
    titel: "Vem leder",
    fall: ["D5", "D6"],
    lage: "En kollega kan mer om uppgiften än du och vill gärna leda den.",
    fraga: "Hur fördelar ni ledningen?",
    villkor: [
      "Det är åtta veckor kvar, insatsen är låg, och kollegan har både kunskapen och kontakterna.",
      "Det är i morgon, det som sägs blir ett avtal, och bara du har mandat att komma överens.",
    ],
    alternativ: [
      { id: "hela", text: "Låt kollegan leda det hela", bast: [0] },
      { id: "del", text: "Led själv, och låt kollegan leda den del där hen kan mest", bast: [1] },
      { id: "stod", text: "Led själv, med kollegan som stöd", bast: [] },
    ],
    forklaring:
      "Kunskap räcker när det finns tid att lära och lite att förlora. När ett beslut ska fattas i morgon och bara du har mandatet, avgör mandatet vem som leder förhandlingen, och kunskapen får leda sin del.",
  },
];

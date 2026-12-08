// Berättelsebibeln: världen, de återkommande karaktärerna och säsongerna, kopplade till kompetensmodellen.
// Allt är fiktivt. Kapitel 1 (Leveransen på fredag) är källan för Samira, Lin och Erik: det som står här
// får inte motsäga det som redan spelas. Status: utkast 2026-12-08.

export const varld = {
  organisation: "Kvarnbacka Analys",
  beskrivning:
    "Ett analysföretag med omkring 60 anställda i en mellanstor svensk stad. Det analyserar transporter och kostnader åt logistikföretag och levererar kvartalsrapporter som kunderna använder inför sina egna ledningar.",
  grupper: [
    {
      id: "leverans",
      namn: "Leveransgruppen",
      vad: "Sammanställer och skickar rapporterna. Spelaren samordnar den.",
    },
    { id: "data", namn: "Datagruppen", vad: "Äger källdata, migreringar och den nya automatiseringen." },
    { id: "ledning", namn: "Ledningen", vad: "Lin leder leverans och data. Över henne vd:n." },
  ],
  kunder: [
    {
      namn: "Hallbergs Logistik",
      vad: "Största kunden, ungefär en tredjedel av omsättningen. Ingrid Sandberg är ekonomichef.",
    },
    { namn: "Nordfrakt", vad: "Mellanstor kund med samma datakälla som Hallbergs." },
    { namn: "Bergs Åkeri", vad: "Liten kund som Samira börjar granska i kapitel 1." },
  ],
  platser: [
    "Kontorslandskapet på tredje våningen",
    "Glasrummet",
    "Whiteboarden vid avstämningen",
    "Gruppchatten",
    "Kundmötet",
  ],
  ton: [
    "Ingen är skurk. Alla agerar rimligt utifrån sin position, sin information och sitt tryck.",
    "Vardagligt och torrt. Humor finns men gör aldrig någon till ett skämt.",
    "Konsekvenser är proportionerliga. Ett misstag förstör inte en karriär, men det märks.",
    "Svensk arbetsplats: medarbetarskap, avstämningar och fika som social arena, utan att bli kuliss.",
  ],
} as const;

export interface Karaktar {
  id: string;
  namn: string;
  roll: string;
  grupp: string;
  drivs: string;
  radd: string;
  /** Det spelaren kan få veta, beroende på förtroende och val. Avslöjas aldrig av sig självt. */
  hemlighet: string;
  bage: string;
  /** Hur karaktären låter. Hjälper författare hålla rösten. */
  rost: string;
  /** Nivåer där karaktären bär dilemmat. */
  nivaer: number[];
  forst: string;
}

export const karaktarer: Karaktar[] = [
  {
    id: "samira",
    namn: "Samira Haddad",
    roll: "Ekonom, ny sedan fyra månader",
    grupp: "leverans",
    drivs: "Att göra rätt och bli tagen på allvar.",
    radd: "Att verka besvärlig, och att stå ensam med ett fynd som visar sig vara fel.",
    hemlighet:
      "Lämnade förra jobbet efter att ha sagt ifrån om ett fel i ett bokslut och sedan blivit utfrusen. Det förklarar varför hon vill vara säker innan hennes namn kommer upp.",
    bage: "Från tyst upptäckare till den som lär upp andra att se avvikelser. I säsong 3 kan hon leda en del av rutinen.",
    rost: "Noggrann, torr, självironisk. Säger ”troligen inget” när hon menar ”något”.",
    nivaer: [2, 5, 8, 11, 14],
    forst: "Kapitel 1",
  },
  {
    id: "lin",
    namn: "Lin Berg",
    roll: "Verksamhetschef för leverans och data",
    grupp: "ledning",
    drivs: "Kundens förtroende och en leverans som håller.",
    radd: "Att tappa Hallbergs, och att stå handfallen inför en kund.",
    hemlighet:
      "Vd:n har sagt att leveransarbetet kan läggas ut om marginalerna inte blir bättre. Det driver hennes vilja att skala upp snabbt.",
    bage: "Från att hålla i allt själv till att lämna verkligt mandat till gruppen. Spelaren ser henne från andra hållet i sidouppdraget Glasrummet.",
    rost: "Snabb och rak. ”Ge mig tre meningar.” Uppskattar besked i tid mer än fullständiga besked.",
    nivaer: [3, 8, 10, 12, 14],
    forst: "Kapitel 1",
  },
  {
    id: "erik",
    namn: "Erik Lundqvist",
    roll: "Senioranalytiker, tolv år i gruppen",
    grupp: "data",
    drivs: "Kvalitet, och att vara den som kan.",
    radd: "Att bli överflödig när automatiseringen kommer.",
    hemlighet:
      "Rättar varje månad för hand ett fel i en import som ingen annan känner till. Rutinen fungerar bara för att han rycker in.",
    bage: "Från grindvakt för källdatan till den som delar med sig. Hans ensamma rutin blir säsong 2:s förvaltningsdilemma och säsong 3:s överlämning.",
    rost: "Saklig och lite tjurig. Blir defensiv om sitt arbete, generös när han får vara med och lösa.",
    nivaer: [5, 7, 13, 15],
    forst: "Kapitel 1",
  },
  {
    id: "tobias",
    namn: "Tobias Rehn",
    roll: "Teamledare i Datagruppen",
    grupp: "data",
    drivs: "Att hinna med automatiseringen som ledningen väntar på.",
    radd: "Att leveransgruppen tar hans folk när det brinner.",
    hemlighet:
      "Automatiseringen han driver gör Eriks manuella rutin överflödig, och han har inte sagt det till Erik.",
    bage: "Från revirvakt till partner i överlämningen mellan grupperna.",
    rost: "Vänlig men alltid på väg någonstans. Räknar i timmar.",
    nivaer: [7, 10, 13],
    forst: "Säsong 1, avsnitt 5",
  },
  {
    id: "ingrid",
    namn: "Ingrid Sandberg",
    roll: "Ekonomichef på Hallbergs Logistik",
    grupp: "kund",
    drivs: "Att kunna lita på siffrorna hon visar sin egen ledning.",
    radd: "Att stå med fel siffror igen.",
    hemlighet: "Har redan fått frågan från sin vd om Hallbergs ska byta leverantör.",
    bage: "Kundens förtroende vinns tillbaka eller förloras, beroende på hur kapitel 1 och säsong 2 hanteras.",
    rost: "Formell i mejl, direkt i telefon.",
    nivaer: [6, 10, 11],
    forst: "Kapitel 1, nämnd. Säsong 1 sidouppdrag",
  },
  {
    id: "amina",
    namn: "Amina Yusuf",
    roll: "Analytiker, nyanställd",
    grupp: "leverans",
    drivs: "Att lära sig snabbt och klara sig själv.",
    radd: "Att visa att hon inte kan.",
    hemlighet: "Har sett samma importfel som Erik rättar, men tror att det är hon som gör fel.",
    bage: "Från beroende till självständig. Spelarens chans att utveckla någon annan, och att låta henne leda senare.",
    rost: "Snabb, frågar sällan, säger ”det löser sig”.",
    nivaer: [2, 5, 14],
    forst: "Säsong 2, avsnitt 2",
  },
  {
    id: "goran",
    namn: "Göran Holm",
    roll: "Logistikanalytiker och skyddsombud",
    grupp: "leverans",
    drivs: "Att arbetet ska gå att göra på arbetstid.",
    radd: "Att kunskapen försvinner när han går.",
    hemlighet: "Går i pension om ett år och har inte berättat det för gruppen.",
    bage: "Säger stopp i säsong 2 och lämnar över i säsong 3.",
    rost: "Lugn, långsam, har sett allt förut. Börjar gärna med ”när vi gjorde det här 2009 …”.",
    nivaer: [2, 12, 16],
    forst: "Säsong 1 sidouppdrag",
  },
  {
    id: "torbjorn",
    namn: "Torbjörn Asp",
    roll: "Vd",
    grupp: "ledning",
    drivs: "Lönsamhet och en organisation som klarar sig utan honom i detaljerna.",
    radd: "Att Kvarnbacka blir för liten för sina största kunder.",
    hemlighet: "Har redan en offert på att lägga ut leveransarbetet.",
    bage: "Syns sällan. Hans beslut är ramen som säsong 2 och 3 spelar inom.",
    rost: "Vänlig och kort. Frågar alltid ”vad betyder det för kunden?”.",
    nivaer: [10, 12],
    forst: "Säsong 2",
  },
];

export interface Avsnitt {
  nr: number;
  namn: string;
  lage: string;
  nivaer: number[];
  dilemma: string;
}

export interface Sasong {
  nr: number;
  namn: string;
  steg: string[];
  huvudintrig: string;
  avsnitt: Avsnitt[];
  bintriger: string[];
  sidouppdrag: string[];
}

export const sasonger: Sasong[] = [
  {
    nr: 1,
    namn: "Leveransen",
    steg: ["A", "B"],
    huvudintrig:
      "Spelaren tar över samordningen av kvartalsrapporten till Hallbergs och ska få den i mål. Säsongen slutar med Leveransen på fredag.",
    avsnitt: [
      {
        nr: 1,
        namn: "Första veckan",
        lage: "Förvaltning",
        nivaer: [1, 2],
        dilemma:
          "Eriks korta mejl kan läsas som ett nej. Vad vet spelaren egentligen, och vem ska den fråga?",
      },
      {
        nr: 2,
        namn: "Vem bestämmer?",
        lage: "Förvaltning",
        nivaer: [3],
        dilemma: "Leveransplanen behöver tre godkännanden, men ingen vet vilka.",
      },
      {
        nr: 3,
        namn: "Whiteboarden",
        lage: "Innovation",
        nivaer: [4, 6],
        dilemma: "Ett möte där alla är överens om problemet och ingen äger nästa steg.",
      },
      {
        nr: 4,
        namn: "Det sena underlaget",
        lage: "Utveckling",
        nivaer: [5],
        dilemma: "Erik lämnar underlag sent för tredje gången. Återkoppling inför gruppen eller enskilt?",
      },
      {
        nr: 5,
        namn: "Datagruppens tid",
        lage: "Förvaltning",
        nivaer: [7],
        dilemma: "Spelaren behöver Eriks tid. Tobias behöver den också.",
      },
      {
        nr: 6,
        namn: "Leveransen på fredag",
        lage: "Kris",
        nivaer: [3, 8, 11],
        dilemma: "Finns. Samiras fynd, Lins beslut 15.00 och vad som händer på fredagen.",
      },
    ],
    bintriger: [
      "Samiras tystnad: hur hon bemöts avgör när hon säger nästa sak och om hon berättar varför.",
      "Eriks ensamma rutin: spår av ett fel som bara han rättar.",
      "Lins tryck uppifrån: varför hon vill skynda.",
    ],
    sidouppdrag: [
      "Glasrummet: spela Lin och ta emot en obekväm invändning (N08 från andra hållet).",
      "Ingrids fråga: kunden ringer spelaren direkt (N06).",
      "Fika med Göran: den som vet mest säger minst (N02).",
    ],
  },
  {
    nr: 2,
    namn: "Medvind och motvind",
    steg: ["C"],
    huvudintrig:
      "Leveransen lyckades och Lin vill kopiera arbetssättet till alla kunder. Samtidigt växer trycket uppifrån. Bygger på bågen i Ledarskap i olika lägen.",
    avsnitt: [
      {
        nr: 1,
        namn: "Efter leveransen",
        lage: "Framgång",
        nivaer: [9, 5],
        dilemma: "Vad var det som faktiskt höll, vem gjorde arbetet och vilka genvägar togs?",
      },
      {
        nr: 2,
        namn: "Nästa arbetspass",
        lage: "Förvaltning",
        nivaer: [6, 14],
        dilemma: "Samira är borta och Amina är ny. Överlämningen avgör nästa avsnitt.",
      },
      {
        nr: 3,
        namn: "Leveransen hotas",
        lage: "Kris",
        nivaer: [8, 9, 12],
        dilemma: "En avvikelse strax före beslut, motstridiga besked och fem minuter.",
      },
      {
        nr: 4,
        namn: "Efteråt",
        lage: "Utveckling",
        nivaer: [5, 11],
        dilemma: "Hur får Amina återkoppling, och vad lär sig gruppen?",
      },
      {
        nr: 5,
        namn: "Två mål",
        lage: "Framgång",
        nivaer: [10],
        dilemma: "Lin vill skala upp till alla kunder. Kvaliteten för Hallbergs kostar.",
      },
      {
        nr: 6,
        namn: "Göran säger stopp",
        lage: "Förvaltning",
        nivaer: [12],
        dilemma: "Arbetsbelastningen. Var går spelarens mandat, och vart går frågan sedan?",
      },
    ],
    bintriger: [
      "Aminas utveckling: från tyst till självständig, beroende på hur spelaren lär ut.",
      "Tobias hemlighet om automatiseringen.",
      "Ingrids förtroende och frågan om Hallbergs stannar.",
    ],
    sidouppdrag: [
      "Erik visar sin rutin, om spelaren har förtjänat det.",
      "Samiras berättelse om förra jobbet, om förtroendet räcker.",
    ],
  },
  {
    nr: 3,
    namn: "Rutinen",
    steg: ["D"],
    huvudintrig:
      "Automatiseringen kommer och Göran ska gå. Gruppen behöver ändra hur arbetet går till så att det håller utan hjältar.",
    avsnitt: [
      {
        nr: 1,
        namn: "Skarven",
        lage: "Förvaltning",
        nivaer: [13],
        dilemma: "Ett fel uppstår i överlämningen mellan Data och Leverans. Ingen äger skarven.",
      },
      {
        nr: 2,
        namn: "Någon annan leder",
        lage: "Utveckling",
        nivaer: [14],
        dilemma: "Amina eller Samira kan mer om rutinen än spelaren.",
      },
      {
        nr: 3,
        namn: "Ett kontrollerat försök",
        lage: "Innovation",
        nivaer: [15],
        dilemma: "En ny kontrollrutin. Vad räknas som förbättring och när avbryter ni?",
      },
      {
        nr: 4,
        namn: "Det håller inte",
        lage: "Förvaltning",
        nivaer: [16],
        dilemma: "Tre månader senare. Vem bär kostnaden för den nya rutinen?",
      },
      {
        nr: 5,
        namn: "Görans sista vecka",
        lage: "Förvaltning",
        nivaer: [14, 16],
        dilemma: "Det han vet ska finnas kvar när han har gått.",
      },
    ],
    bintriger: [
      "Eriks plats när det han kunde bäst automatiseras.",
      "Lins beslut om att lägga ut leveransarbetet.",
    ],
    sidouppdrag: ["Ostroms regler: gruppen skriver sina egna regler för en gemensam resurs (N16)."],
  },
];

/** Regler för alla som skriver. Testerna och granskningen utgår från dem. */
export const forfattarregler = [
  "Varje scen anger vilka kriterier den kan pröva och vilka villkor som gör dem synliga. Annars ger den otillräckligt underlag.",
  "Karaktärer reagerar bara på det de vet. Det som en karaktär inte bevittnat eller hört får den inte kommentera.",
  "Varje val har en trovärdig svagare variant: den vanliga bristen från kompetensmodellen, inte ett uppenbart fel.",
  "Bedömningen gäller valet utifrån vad spelaren visste, aldrig hur berättelsen gick.",
  "Inga verkliga personer, företag eller händelser i fallen. Forskningens exempel (Asch, Kelsey, Toyota) inspirerar, de spelas inte.",
  "Granska vem som får gehör: variera status, ålder, bakgrund och kön utan att låta en grupp alltid stå för samma roll.",
  "Neurovetenskap förklarar, den föreskriver aldrig. Inget från neuromytlistan (T07).",
  "Text som spelaren redan läst ska inte bytas ut under hennes ögon. Nytt läggs till efter det gamla.",
] as const;

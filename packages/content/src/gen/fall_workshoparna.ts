// Genererad från packages/content/fall/workshoparna.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_workshoparna: FallFil = {
  info: {
    id: "D4",
    title: "Workshoparna",
    arena: "naringsliv",
    ansvar: "samordnare",
    uppdrag:
      "Du leder ett projekt som ska ta fram ett nytt bokningssystem åt en kedja av tandvårdskliniker. Tre månader, sex workshoppar med kliniker.",
  },
  quest: undefined,
  facts: {
    d4_signe:
      "Signe har arbetat på fyra av kundens kliniker och vet hur bokningen faktiskt går till vid receptionen, också det som inte står i någon process.",
    d4_klagomal:
      "Bertil säger att den första workshopen blev för detaljerad för klinikcheferna. Tandsköterskorna tyckte att det var första gången någon förstod dem.",
    dok_projekt:
      "Underlag: Projektplanen | Sex workshoppar med kliniker, en varannan vecka. ¶ Du: projektledare, leder workshopparna enligt planen. ¶ Signe: verksamhetsutvecklare, tidigare tandsköterska. ¶ Budget för workshopparna: 60 000 kr, du attesterar.",
  },
  characters: {
    signe: {
      id: "signe",
      name: "Signe Hall",
      role: "verksamhetsutvecklare",
      mandate: "Arbetade som tandsköterska i tolv år innan hon kom till företaget. I projektet sedan start.",
    },
    bertil_k: {
      id: "bertil_k",
      name: "Bertil Kron",
      role: "klinikchef hos kunden",
      mandate: "Kundens kontaktperson. Tar emot projektet.",
    },
  },
  start: false,
  offer: {
    id: "o-D4",
    scene: "D4.start",
    kind: "ovning",
    skill: "F16",
    crits: ["Y1", "Y2", "Y3"],
    label: "Steg D, övning: Workshoparna",
  },
  scenes: [
    {
      id: "D4.start",
      case: "D4",
      title: "Vem leder",
      mode: "ovning",
      setClock: 20700,
      freshCase: true,
      cards: ["kalla_fordela"],
      hint: "Vem är bäst placerad att leda samtalet med klinikerna?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_projekt" }],
      body: () => [
        {
          text: "Projektrummet har en vägg full av gula lappar från förstudien. På varje lapp står ett problem som någon på en klinik har berättat om. Signe har skrivit hälften av dem, med en handstil som lutar framåt.",
        },
        {
          text: "Du har lett workshoppar förut. Det står i planen att du gör det här också. Det känns tryggt; du vet hur man håller i en whiteboardpenna och när man ska ta paus.",
        },
        { text: "Signe sitter mittemot dig och läser en lapp om väntrumstider." },
        {
          who: "signe",
          text: "”Den här. Det här händer varje måndag i Kungsbacka. Receptionen dubbelbokar för att patienterna inte kommer. Ingen skriver ner det.”",
        },
        { text: "Hon sätter tillbaka lappen." },
      ],
      choices: [
        {
          id: "sjalv",
          label: "Led workshopparna själv, som det står i planen",
          detail: "Du vet hur det går till, och kunden har fått din plan. Det är det tryggaste.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F16",
                crit: "Y1",
                level: "ej",
                why: "Du behöll ledningen för att det står i planen och känns tryggt. Signe vet hur bokningen går till på klinikerna; du vet hur man leder en workshop.",
              },
            ],
            next: "D4.mandat",
            log: "Du ledde workshopparna själv.",
          }),
        },
        {
          id: "hjalp",
          label: "Led workshopparna själv, och be Signe hjälpa till med frågorna",
          detail: "Hon får vara med och bidra, och du har fortfarande kontroll. Det är så det brukar göras.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            observe: [
              {
                skill: "F16",
                crit: "Y1",
                level: "delvis",
                why: "Du ser att Signe kan något du inte kan, men behåller ledningen. Klinikerna kommer att prata med dig och titta på henne.",
              },
            ],
            next: "D4.mandat",
            log: "Du bad Signe hjälpa till med frågorna.",
          }),
        },
        {
          id: "signe",
          label: "Fråga Signe om hon vill leda workshopparna, med dig som stöd",
          detail: "Du ger bort det du är bra på, och kunden har fått en annan plan. Hon kan säga nej.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [
              { t: "learn", who: ["du"], fact: "d4_signe" },
              { t: "set", k: "signe", v: true },
            ],
            observe: [
              {
                skill: "F16",
                crit: "Y1",
                level: "visat",
                why: "Du kände igen att Signe är bättre placerad: hon har stått i receptionen och vet det som inte står i någon process. Klinikerna lyssnar på någon som har varit en av dem.",
              },
            ],
            next: "D4.mandat",
            log: "Du frågade Signe om hon ville leda workshopparna.",
          }),
        },
      ],
    },
    {
      id: "D4.mandat",
      case: "D4",
      title: "Vad hon får",
      mode: "ovning",
      setClock: 23880,
      hint: "Har hon uppgiften, eller också besluten?",
      body: (c) => [
        ...(c.is("signe")
          ? [
              {
                text: "Signe sa ja efter en dag. Hon sa att hon hade väntat på frågan, och sedan att hon var rädd för den.",
              },
            ]
          : []),
        ...(!c.is("signe")
          ? [
              {
                text: "Signe har börjat skriva frågor till workshopparna. Hon frågar om hon får boka lokalen själv.",
              },
            ]
          : []),
        {
          text: "Workshopparna kostar pengar: lokal, fika, ersättning till klinikerna för personal som går ifrån. Det är du som attesterar budgeten.",
        },
      ],
      choices: [
        {
          id: "godkann",
          label: "Låt Signe planera allt, och godkänn varje upplägg och utgift innan det gäller",
          detail:
            "Du har ansvaret för budgeten, och det är en trygghet för henne också. Hon får vänta på dig.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F16",
                crit: "Y2",
                level: "ej",
                why: "Du delegerade arbetet men behöll besluten. Signe får göra planerna, men inte bestämma över dem.",
              },
            ],
            next: "D4.krisen",
            log: "Du lät Signe planera och godkände varje beslut.",
          }),
        },
        {
          id: "fraga",
          label: "Ge Signe uppgiften, och säg att hon kan fråga dig om hon behöver något",
          detail:
            "Fritt och förtroendefullt. Hon vet inte vad hon får bestämma själv, eller hur mycket pengar som finns.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F16",
                crit: "Y2",
                level: "delvis",
                why: "Du lämnade över uppgiften, men inte tydligt besluten. Utan att veta budgeten och mandatet får hon fråga om allt ändå.",
              },
            ],
            next: "D4.krisen",
            log: "Du gav Signe uppgiften och sa att hon kan fråga.",
          }),
        },
        {
          id: "mandat",
          label:
            "Ge Signe mandat över upplägget och 60 000 kronor att disponera, och boka en halvtimme varannan fredag där hon säger vad hon behöver av dig",
          detail:
            "Du ger bort budgeten du ansvarar för. Om något går fel är det fortfarande du som får förklara det.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "set", k: "mandat", v: true }],
            observe: [
              {
                skill: "F16",
                crit: "Y2",
                level: "visat",
                why: "Du lämnade över på riktigt: uppgiften, besluten och pengarna, och stöd på en bestämd tid.",
              },
            ],
            next: "D4.krisen",
            log: "Du gav Signe mandat, budget och en tid för stöd.",
          }),
        },
      ],
    },
    {
      id: "D4.krisen",
      case: "D4",
      title: "Efter första workshopen",
      mode: "ovning",
      setClock: 40830,
      hint: "Vad behöver hon nu, och vad behöver du?",
      body: () => [
        {
          text: "Bertil ringer klockan halv nio på måndagen. Han är vänlig, som man är när man ska säga något obekvämt.",
        },
        {
          who: "bertil_k",
          text: "”Workshopen i torsdags … Klinikcheferna tyckte att det blev väldigt detaljerat. Kan du inte hålla i nästa?”",
        },
        { text: "Signe sitter i rummet bredvid. Du ser henne genom glasväggen. Hon har inte hört samtalet." },
      ],
      choices: [
        {
          id: "ta_over",
          label: "Säg till Bertil att du tar nästa workshop",
          detail: "Kunden är nöjd, och du vet att du kan. Signe får veta det i efterhand.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F16",
                crit: "Y3",
                level: "ej",
                why: "Du tog tillbaka uppgiften vid första problemet, utan att prata med den som har den.",
              },
            ],
            next: "D4.slut",
            log: "Du sa till Bertil att du tar nästa workshop.",
          }),
        },
        {
          id: "lat_vara",
          label: "Säg till Bertil att Signe leder dem, och låt det vara",
          detail: "Du står bakom henne, och det är hennes uppdrag. Hon vet inte att kunden har synpunkter.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "latit", v: true }],
            observe: [
              {
                skill: "F16",
                crit: "Y3",
                level: "delvis",
                why: "Du tog inte tillbaka uppgiften, vilket är bra. Men du följde inte upp, och Signe får inte veta det hon behöver för nästa.",
              },
            ],
            next: "D4.slut",
            log: "Du sa att Signe leder dem och lät det vara.",
          }),
        },
        {
          id: "folja_upp",
          label:
            "Säg till Bertil att du tar det med Signe. Gå in till henne, berätta vad han sa och fråga vad hon tänker göra och vad hon behöver av dig.",
          detail:
            "Tio minuter och ett samtal som kan göra henne osäker. Hon kan vilja lämna tillbaka uppdraget.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "d4_klagomal" },
              { t: "set", k: "uppfoljt", v: true },
            ],
            observe: [
              {
                skill: "F16",
                crit: "Y3",
                level: "visat",
                why: "Du följde upp utan att ta tillbaka: hon fick veta vad kunden sa, och fick själv välja vad hon gör, med dig tillgänglig.",
              },
            ],
            next: "D4.slut",
            log: "Du berättade för Signe vad Bertil sa och frågade vad hon behöver.",
          }),
        },
      ],
    },
    {
      id: "D4.slut",
      case: "D4",
      title: "Mars",
      mode: "ovning",
      setClock: 127680,
      cards: ["kalla_fordela"],
      body: (c) => [
        ...(c.is("mandat") && c.is("uppfoljt")
          ? [
              {
                text: "Sista workshopen har två delar: en för klinikcheferna på trettio minuter och en för receptionerna på två timmar. Signe delade upp den själv efter Bertils samtal. På väggen sitter en ny lapp i hennes handstil: ”Måndagar i Kungsbacka: löst.”",
              },
            ]
          : []),
        ...(c.is("uppfoljt") && !c.is("mandat")
          ? [
              {
                text: "Workshopparna blev bättre efter Bertils samtal. Signe frågade om lov för varje ändring, och den sista blev en vecka sen.",
              },
            ]
          : []),
        ...(c.is("latit")
          ? [
              {
                text: "Workshopparna fortsatte som den första. Bertil ringde en gång till, och sedan inte mer. Signe fick aldrig veta varför klinikcheferna slutade komma.",
              },
            ]
          : []),
        ...(!c.is("uppfoljt") && !c.is("latit")
          ? [
              {
                text: "Du ledde de sista workshopparna. De gick bra. Signe har sökt en tjänst i ett annat projekt.",
              },
            ]
          : []),
        {
          kind: "tanke" as const,
          text: "Övningen är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.",
        },
      ],
      choices: [
        {
          id: "tillbaka",
          label: "Tillbaka till knutpunkten",
          resolve: () => ({ next: "knut" }),
        },
      ],
    },
  ],
};

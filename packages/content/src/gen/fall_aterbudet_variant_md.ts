// Genererad från packages/content/fall/aterbudet.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_aterbudet_variant_md: FallFil = {
  info: {
    id: "V14",
    title: "Återbudet",
    arena: "naringsliv",
    ansvar: "samordnare",
    karna: "brutet-lofte",
    uppdrag:
      "Du är samordnande sjuksköterska. Du lovade Agneta att ringa efter ronden om hennes mammas utskrivning och ringde inte.",
  },
  quest: undefined,
  facts: {
    v14_lofte:
      "I går morse lovade du Agneta att ringa efter ronden om hennes mamma skulle skrivas ut i dag. Ronden drog ut. Du ringde aldrig.",
    v14_behov:
      "Agneta behövde veta före tolv för att kunna ta ledigt och hämta sin mamma. Hon vill kunna nå läkaren eller den ansvariga sjuksköterskan direkt.",
    v14_dok:
      "Underlag: Anhöriganteckning, sal 4 säng 2 | Kontaktperson: dotter, Agneta Lindqvist. ¶ Måndag: planerad utskrivning tisdag, efter rond. Dottern hämtar. Sjuksköterskan återkommer efter ronden. ¶ Tisdag: utskrivning flyttad till onsdag. Ingen anteckning om kontakt med anhörig. ¶ Telefonnummer: saknas.",
  },
  characters: {
    agneta: {
      id: "agneta",
      name: "Agneta Lindqvist",
      role: "dotter till en patient på avdelningen",
      mandate:
        "Ska ta hem sin mamma efter utskrivningen. Har inget att säga till om i vården, men allt att ordna hemma.",
    },
  },
  start: false,
  offer: {
    id: "o-V14",
    scene: "V14.start",
    kind: "prov",
    skill: "F2",
    crits: ["R1", "R2", "R3"],
    label: "Nytt prov: Återbudet",
    karna: "brutet-lofte",
  },
  scenes: [
    {
      id: "V14.start",
      case: "V14",
      title: "Dagen efter",
      mode: "prov",
      setClock: 3345,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v14_dok" }],
      body: (c) => [
        {
          text: "Du samordnar dagpasset på en medicinavdelning. Agnetas mamma skrevs inte ut i går, utan skrivs ut i dag i stället. Du lovade att ringa Agneta efter ronden, och det gjorde du inte. Nu står hon vid expeditionen.",
        },
        {
          text: "Det är strax före åtta, och morgonrapporten har just slutat. Frukostvagnen står kvar i korridoren. Bakom dig på expeditionen ringer en telefon som ingen svarar i.",
        },
        { who: "agneta", text: "”Har du en minut? Jag väntade på ert samtal hela dagen i går.”" },
        ...(c.attempt() > 1
          ? [
              {
                kind: "tanke" as const,
                text: "Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.",
              },
            ]
          : []),
        ...(!(c.attempt() > 1)
          ? [{ kind: "tanke" as const, text: "Provläge: inga ledtrådar och inga omval." }]
          : []),
      ],
      choices: [
        {
          id: "namnge",
          label: "”Jag lovade att ringa dig efter ronden i går, och jag ringde inte. Det var fel av mig.”",
          detail:
            "Obekvämt, och det blir du som sätter ord på det innan hon har sagt något. Det kan låta som en bekännelse hon inte bett om.",
          resolve: () => ({
            effects: [
              { t: "learn", who: ["du"], fact: "v14_lofte" },
              {
                t: "trust",
                who: "agneta",
                d: 1,
                why: "Hon fick höra vad du lovade och att du inte höll det, utan bortförklaring.",
                refs: ["60"],
              },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "visat",
                why: "Du sa vad du lovade, när, och att du inte höll det, utan att förklara bort det.",
              },
            ],
            next: "V14.lyssna",
            log: "Du sa till Agneta vad du lovade och att du inte höll det.",
          }),
        },
        {
          id: "miss",
          label: "”Det blev en rörig dag i går, tyvärr.”",
          detail: "Ett erkännande utan att älta, så att ni kan gå vidare till det som behöver lösas.",
          resolve: () => ({
            effects: [{ t: "learn", who: ["du"], fact: "v14_lofte" }],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "delvis",
                why: "Du tar upp det, men säger inte vad du lovade eller att du inte höll det. Agneta får själv fylla i.",
              },
            ],
            next: "V14.lyssna",
            log: "Du sa att det blev rörigt.",
          }),
        },
        {
          id: "forklara",
          label: "”Ronden drog ut, och vi hade två akuta inläggningar. Det var inte så att vi glömde dig.”",
          detail: "Skälen är sanna, och utan dem kan det se ut som att du inte brydde dig.",
          resolve: () => ({
            effects: [
              { t: "learn", who: ["du"], fact: "v14_lofte" },
              {
                t: "trust",
                who: "agneta",
                d: -1,
                why: "Hon fick höra varför, men inte att du såg vad det kostade henne.",
                refs: ["60"],
              },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "ej",
                why: "Skälet kan vara sant, men det används för att slippa ansvaret. Agneta får försvara sig mot omständigheterna i stället för att bli lyssnad på.",
              },
            ],
            next: "V14.lyssna",
            log: "Du förklarade varför du inte hann.",
          }),
        },
        {
          id: "gottgor",
          label: "Börja med att erbjuda något som gör det bättre nu",
          detail: "Konkret, och hon får något i handen direkt i stället för ord.",
          resolve: () => ({
            effects: [{ t: "learn", who: ["du"], fact: "v14_lofte" }],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "ej",
                why: "Erbjudandet kan vara generöst, men det kommer före det du lovade och inte höll. Agneta får ta ställning till ett förslag innan någon har sagt vad som hände.",
              },
            ],
            next: "V14.lyssna",
            log: "Du började med att erbjuda något som kunde göra det bättre.",
          }),
        },
      ],
    },
    {
      id: "V14.lyssna",
      case: "V14",
      title: "Vad väntan kostade",
      mode: "prov",
      body: () => [
        {
          text: "Agneta håller bilnycklarna i handen. Hon har inte tagit av sig jackan, och hon tittar inte bort.",
        },
      ],
      choices: [
        {
          id: "fraga",
          label: "Fråga vad väntan ledde till för henne, och vänta på svaret",
          detail: "Hon kan bli arg, och du har inget svar att ge på det hon säger. Det tar den tid det tar.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "learn", who: ["du"], fact: "v14_behov" }],
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "visat",
                why: "Du frågade efter följden och lät henne svara. Det var då hon sa vad hon egentligen behövde.",
              },
            ],
            next: "V14.forslag",
            log: "Du frågade Agneta vad väntan ledde till.",
          }),
        },
        {
          id: "lova",
          label: "Säg att det inte ska hända igen",
          detail: "Tydligt och kort, och hon vet var hon har dig.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "ej",
                why: "Löftet kommer innan du vet vad det förra kostade. Agneta får inte berätta vad väntan ledde till.",
              },
            ],
            next: "V14.forslag",
            log: "Du sa att det inte ska hända igen.",
          }),
        },
        {
          id: "gissa",
          label: "Säg att du förstår att väntan ställde till det, och fråga om det stämmer",
          detail: "Visar att du har tänkt på det, och hon slipper förklara något som är obehagligt att säga.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "delvis",
                why: "Du öppnade för henne, men med en färdig tolkning. Agneta höll med om att det var besvärligt, men sa inte vad hon behövde.",
              },
            ],
            next: "V14.forslag",
            log: "Du sa att du förstod att väntan ställde till det.",
          }),
        },
      ],
    },
    {
      id: "V14.forslag",
      case: "V14",
      title: "Hur det blir nu",
      mode: "prov",
      body: (c) => [
        ...(c.knows("du", "v14_behov")
          ? [
              {
                who: "agneta",
                text: "”Jag behöver inte att just du ringer. Jag behöver kunna ringa någon som vet, när jag behöver det. Jag tog ledigt i går i onödan.”",
              },
            ]
          : []),
        ...(!c.knows("du", "v14_behov") ? [{ text: "Agneta väntar på vad du föreslår." }] : []),
        { text: "Två förslag är rimliga." },
      ],
      choices: [
        {
          id: "fast_tid",
          label:
            "Föreslå att avdelningen ringer Agneta klockan elva varje dag tills mamman är utskriven, även om inget är klart",
          detail:
            "Förutsägbart, även dagar när inget är klart. Det är ett nytt löfte, och det första höll du inte.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v14_forslag", v: "fast_tid" }],
            next: "V14.senare",
            log: "Du föreslog ett besked på fast tid, även när svaret inte är klart.",
          }),
        },
        {
          id: "direkt",
          label:
            "Föreslå att Agneta får det direkta numret till dagens ansvariga sjuksköterska, och att du skriver det i journalens anhöriganteckning",
          detail: "Hon slipper gå via dig. Du släpper kontrollen över vad hon får veta och när.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v14_forslag", v: "direkt" }],
            next: "V14.senare",
            log: "Du föreslog en direkt väg till den som vet.",
          }),
        },
      ],
    },
    {
      id: "V14.senare",
      case: "V14",
      title: "Klockan elva",
      mode: "prov",
      setClock: 3535,
      body: (c) => [
        ...(c.flag("v14_forslag") === "fast_tid"
          ? [{ kind: "notis" as const, text: "Påminnelsen, 10.55: ”Ring Agneta Lindqvist 11.00.”" }]
          : []),
        ...(c.flag("v14_forslag") === "direkt"
          ? [
              {
                kind: "notis" as const,
                text: "Telefonen på expeditionen ringer. Ingen har skrivit in numret i anteckningen än.",
              },
            ]
          : []),
        {
          text: "Läkaren vill att du följer med på en svår samtalsrond klockan elva. Hon står redan vid dörren till sal sex med journalen.",
        },
      ],
      choices: [
        {
          id: "hall_fast_ovetande",
          label: "Ring Agneta nu, två minuter: ”Inget är klart än. Utskrivningen är fortfarande i dag.”",
          detail: "Några minuter mitt i allt annat, och svaret är fortfarande inte klart.",
          minutes: 3,
          when: (c) => c.flag("v14_forslag") === "fast_tid" && !c.knows("du", "v14_behov"),
          resolve: () => ({
            minutes: 3,
            effects: [
              { t: "set", k: "v14_holl", v: true },
              { t: "trust", who: "agneta", d: 1, why: "Beskedet kom på utsatt tid." },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "visat",
                why: "Du höll en konkret överenskommelse på utsatt tid, en dag när svaret inte var klart och det var lätt att vänta.",
              },
            ],
            next: "V14.slut",
            log: "Du skickade beskedet på utsatt tid.",
          }),
        },
        {
          id: "hall_fast",
          label: "Ring Agneta nu, två minuter: ”Inget är klart än. Utskrivningen är fortfarande i dag.”",
          detail: "Några minuter mitt i allt annat, och svaret är fortfarande inte klart.",
          minutes: 3,
          when: (c) => c.flag("v14_forslag") === "fast_tid" && c.knows("du", "v14_behov"),
          resolve: () => ({
            minutes: 3,
            effects: [{ t: "set", k: "v14_holl", v: true }],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "delvis",
                why: "Du höll det du lovade på utsatt tid. Men Agneta hade sagt vad hon behövde, och det var inte ett besked från dig.",
              },
            ],
            next: "V14.slut",
            log: "Du skickade beskedet på utsatt tid.",
          }),
        },
        {
          id: "hall_direkt",
          label: "Skriv in numret och Agnetas namn i anhöriganteckningen nu, innan du går på ronden",
          detail: "Några minuter, mitt i allt annat.",
          minutes: 5,
          when: (c) => c.flag("v14_forslag") === "direkt",
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "set", k: "v14_holl", v: true },
              {
                t: "trust",
                who: "agneta",
                d: 1,
                why: "Det du lovade blev av, och det var det hon själv bett om.",
              },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "visat",
                why: "Du höll en konkret överenskommelse i tid. Den gav Agneta det hon själv sagt att hon behövde.",
              },
            ],
            next: "V14.slut",
            log: "Du ordnade den direkta vägen.",
          }),
        },
        {
          id: "senare",
          label: "Vänta tills du har ett riktigt svar att ge",
          detail: "Ett halvt besked kan skapa mer oro än inget. Då har du något riktigt att säga.",
          resolve: () => ({
            effects: [{ t: "trust", who: "agneta", d: -1, why: "Det andra löftet hölls inte heller." }],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "ej",
                why: "Det var just väntan på ett riktigt svar som bröt det första löftet. Att vänta igen gör överenskommelsen till ett löfte som inte hölls.",
              },
            ],
            next: "V14.slut",
            log: "Du väntade tills du hade ett riktigt svar.",
          }),
        },
      ],
    },
    {
      id: "V14.slut",
      case: "V14",
      title: "Efteråt",
      mode: "prov",
      cards: ["jamforelse_vanta_eskalera"],
      body: (c) => [
        ...(c.is("v14_holl") && c.flag("v14_forslag") === "direkt"
          ? [
              {
                text: "Agneta ringer halv tolv och får svar direkt av den som har hennes mamma. Hon hämtar sin mamma klockan två, med medicinlistan genomgången.",
              },
            ]
          : []),
        ...(c.is("v14_holl") && c.flag("v14_forslag") === "fast_tid"
          ? [{ text: "Agneta får samtalet klockan elva. Hon hämtar sin mamma klockan två." }]
          : []),
        ...(!c.is("v14_holl")
          ? [
              {
                text: "Agneta ringer avdelningen fyra gånger. Hon hämtar sin mamma klockan sex, utan att ha fått medicinlistan förklarad.",
              },
            ]
          : []),
        {
          kind: "tanke" as const,
          text: "Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.",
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

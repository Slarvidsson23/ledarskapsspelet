// Genererad från packages/content/fall/protokollet.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_protokollet_variant_md: FallFil = {
  info: {
    id: "V13",
    title: "Protokollet",
    arena: "naringsliv",
    ansvar: "fortroendevald",
    karna: "brutet-lofte",
    uppdrag:
      "Du är ordförande i samverkansgruppen. Du lovade Siri besked om hennes punkt före fredag och hörde inte av dig.",
  },
  quest: undefined,
  facts: {
    v13_lofte:
      "På mötet i måndags lovade du Siri besked senast fredag om punkten om nattbelysning kommer med på nästa möte. Fredagen gick. Du hörde inte av dig.",
    v13_behov:
      "Siri behövde veta i tid för att kunna förbereda nattskiftet. Hon vill kunna fråga sekreteraren direkt om dagordningen.",
    v13_dok:
      "Underlag: Dagordning, samverkansgruppen torsdag | 1. Föregående protokoll. ¶ 2. Sjukfrånvaro, kvartal 3. ¶ 3. Ny lastkaj, tidsplan. ¶ 4. Nattbelysning i gång D–F (anmäld av skyddsombudet). ¶ 5. Övrigt. ¶ Utskickad fredag 21.14 av sekreteraren. Underlag till punkterna skickas till sekreteraren senast onsdag.",
  },
  characters: {
    siri: {
      id: "siri",
      name: "Siri Holmqvist",
      role: "skyddsombud på lagret, ledamot i samverkansgruppen",
      mandate: "Anmälde punkten om nattbelysningen. Kan inte själv sätta upp den på dagordningen.",
    },
  },
  start: false,
  offer: {
    id: "o-V13",
    scene: "V13.start",
    kind: "prov",
    skill: "F2",
    crits: ["R1", "R2", "R3"],
    label: "Nytt prov: Protokollet",
    karna: "brutet-lofte",
  },
  scenes: [
    {
      id: "V13.start",
      case: "V13",
      title: "Måndag morgon",
      mode: "prov",
      setClock: 10565,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v13_dok" }],
      body: (c) => [
        {
          text: "Du leder samverkansgruppen på ett distributionslager. Dagordningen för torsdagens möte gick ut i fredags kväll. Punkten om nattbelysningen kom med, men det var sekreteraren Lotta som lade till den. Du lovade Siri besked på fredagen och skrev aldrig.",
        },
        {
          text: "Det är måndag morgon och dagskiftet har just börjat. Du står i dörren till ditt kontor med kaffet när Siri kommer gående från omklädningsrummet. Hon har fortfarande nattskiftets reflexväst på sig.",
        },
        { who: "siri", text: "”Har du fem minuter? Det gäller punkten om belysningen.”" },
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
          label:
            "”Jag lovade dig besked i fredags om din punkt, och jag hörde inte av mig. Det var fel av mig.”",
          detail:
            "Obekvämt, och det blir du som sätter ord på det innan hon har sagt något. Det kan låta som en bekännelse hon inte bett om.",
          resolve: () => ({
            effects: [
              { t: "learn", who: ["du"], fact: "v13_lofte" },
              {
                t: "trust",
                who: "siri",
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
            next: "V13.lyssna",
            log: "Du sa till Siri vad du lovade och att du inte höll det.",
          }),
        },
        {
          id: "miss",
          label: "”Det blev rörigt med dagordningen i fredags.”",
          detail: "Ett erkännande utan att älta, så att ni kan gå vidare till det som behöver lösas.",
          resolve: () => ({
            effects: [{ t: "learn", who: ["du"], fact: "v13_lofte" }],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "delvis",
                why: "Du tar upp det, men säger inte vad du lovade eller att du inte höll det. Siri får själv fylla i.",
              },
            ],
            next: "V13.lyssna",
            log: "Du sa att det blev rörigt.",
          }),
        },
        {
          id: "forklara",
          label: "”Jag satt i budgetmöten hela fredagen. Det var inte så att jag glömde dig.”",
          detail: "Skälen är sanna, och utan dem kan det se ut som att du inte brydde dig.",
          resolve: () => ({
            effects: [
              { t: "learn", who: ["du"], fact: "v13_lofte" },
              {
                t: "trust",
                who: "siri",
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
                why: "Skälet kan vara sant, men det används för att slippa ansvaret. Siri får försvara sig mot omständigheterna i stället för att bli lyssnad på.",
              },
            ],
            next: "V13.lyssna",
            log: "Du förklarade varför du inte hann.",
          }),
        },
        {
          id: "gottgor",
          label: "Börja med att erbjuda något som gör det bättre nu",
          detail: "Konkret, och hon får något i handen direkt i stället för ord.",
          resolve: () => ({
            effects: [{ t: "learn", who: ["du"], fact: "v13_lofte" }],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "ej",
                why: "Erbjudandet kan vara generöst, men det kommer före det du lovade och inte höll. Siri får ta ställning till ett förslag innan någon har sagt vad som hände.",
              },
            ],
            next: "V13.lyssna",
            log: "Du började med att erbjuda något som kunde göra det bättre.",
          }),
        },
      ],
    },
    {
      id: "V13.lyssna",
      case: "V13",
      title: "Vad väntan kostade",
      mode: "prov",
      body: () => [
        {
          text: "Siri har mappen med nattskiftets anmälningar under armen. Hon flyttar den till andra armen och tittar förbi dig, in mot kontoret.",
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
            effects: [{ t: "learn", who: ["du"], fact: "v13_behov" }],
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "visat",
                why: "Du frågade efter följden och lät henne svara. Det var då hon sa vad hon egentligen behövde.",
              },
            ],
            next: "V13.forslag",
            log: "Du frågade Siri vad väntan ledde till.",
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
                why: "Löftet kommer innan du vet vad det förra kostade. Siri får inte berätta vad väntan ledde till.",
              },
            ],
            next: "V13.forslag",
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
                why: "Du öppnade för henne, men med en färdig tolkning. Siri höll med om att det var besvärligt, men sa inte vad hon behövde.",
              },
            ],
            next: "V13.forslag",
            log: "Du sa att du förstod att väntan ställde till det.",
          }),
        },
      ],
    },
    {
      id: "V13.forslag",
      case: "V13",
      title: "Hur det blir nu",
      mode: "prov",
      body: (c) => [
        ...(c.knows("du", "v13_behov")
          ? [
              {
                who: "siri",
                text: "”Jag behöver inget besked från dig. Jag behöver kunna fråga Lotta direkt när dagordningen är klar, så att nattskiftet hinner skriva ner vad de sett.”",
              },
            ]
          : []),
        ...(!c.knows("du", "v13_behov") ? [{ text: "Siri väntar på vad du föreslår." }] : []),
        { text: "Två förslag är rimliga." },
      ],
      choices: [
        {
          id: "fast_tid",
          label:
            "Föreslå att du skickar ett besked till Siri varje onsdag före ett möte, även när dagordningen inte är klar",
          detail:
            "Förutsägbart, även dagar när inget är klart. Det är ett nytt löfte, och det första höll du inte.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v13_forslag", v: "fast_tid" }],
            next: "V13.senare",
            log: "Du föreslog ett besked på fast tid, även när svaret inte är klart.",
          }),
        },
        {
          id: "direkt",
          label: "Föreslå att Siri får fråga sekreteraren Lotta direkt, och att du säger till Lotta i dag",
          detail: "Hon slipper gå via dig. Du släpper kontrollen över vad hon får veta och när.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v13_forslag", v: "direkt" }],
            next: "V13.senare",
            log: "Du föreslog en direkt väg till den som vet.",
          }),
        },
      ],
    },
    {
      id: "V13.senare",
      case: "V13",
      title: "Onsdag",
      mode: "prov",
      setClock: 13900,
      body: (c) => [
        ...(c.flag("v13_forslag") === "fast_tid"
          ? [{ kind: "notis" as const, text: "Kalendern, 15.30: ”Besked till Siri om dagordningen.”" }]
          : []),
        ...(c.flag("v13_forslag") === "direkt"
          ? [
              {
                kind: "notis" as const,
                text: "Lotta, 15.30: ”Är det okej att jag svarar Siri om dagordningen? Hon har frågat.”",
              },
            ]
          : []),
        {
          text: "Du har en budgetrevision klockan fyra och ett halvt kapitel av den kvar. Dokumentet står uppe på skärmen med markören blinkande mitt i en mening.",
        },
      ],
      choices: [
        {
          id: "hall_fast_ovetande",
          label: "Skicka Siri ett kort besked nu: ”Dagordningen är inte klar. Din punkt står kvar.”",
          detail: "Några minuter mitt i allt annat, och svaret är fortfarande inte klart.",
          minutes: 3,
          when: (c) => c.flag("v13_forslag") === "fast_tid" && !c.knows("du", "v13_behov"),
          resolve: () => ({
            minutes: 3,
            effects: [
              { t: "set", k: "v13_holl", v: true },
              { t: "trust", who: "siri", d: 1, why: "Beskedet kom på utsatt tid." },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "visat",
                why: "Du höll en konkret överenskommelse på utsatt tid, en dag när svaret inte var klart och det var lätt att vänta.",
              },
            ],
            next: "V13.slut",
            log: "Du skickade beskedet på utsatt tid.",
          }),
        },
        {
          id: "hall_fast",
          label: "Skicka Siri ett kort besked nu: ”Dagordningen är inte klar. Din punkt står kvar.”",
          detail: "Några minuter mitt i allt annat, och svaret är fortfarande inte klart.",
          minutes: 3,
          when: (c) => c.flag("v13_forslag") === "fast_tid" && c.knows("du", "v13_behov"),
          resolve: () => ({
            minutes: 3,
            effects: [{ t: "set", k: "v13_holl", v: true }],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "delvis",
                why: "Du höll det du lovade på utsatt tid. Men Siri hade sagt vad hon behövde, och det var inte ett besked från dig.",
              },
            ],
            next: "V13.slut",
            log: "Du skickade beskedet på utsatt tid.",
          }),
        },
        {
          id: "hall_direkt",
          label: "Svara Lotta nu: ”Ja, svara henne direkt, nu och framöver.”",
          detail: "Några minuter, mitt i allt annat.",
          minutes: 5,
          when: (c) => c.flag("v13_forslag") === "direkt",
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "set", k: "v13_holl", v: true },
              {
                t: "trust",
                who: "siri",
                d: 1,
                why: "Det du lovade blev av, och det var det hon själv bett om.",
              },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "visat",
                why: "Du höll en konkret överenskommelse i tid. Den gav Siri det hon själv sagt att hon behövde.",
              },
            ],
            next: "V13.slut",
            log: "Du ordnade den direkta vägen.",
          }),
        },
        {
          id: "senare",
          label: "Vänta tills du har ett riktigt svar att ge",
          detail: "Ett halvt besked kan skapa mer oro än inget. Då har du något riktigt att säga.",
          resolve: () => ({
            effects: [{ t: "trust", who: "siri", d: -1, why: "Det andra löftet hölls inte heller." }],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "ej",
                why: "Det var just väntan på ett riktigt svar som bröt det första löftet. Att vänta igen gör överenskommelsen till ett löfte som inte hölls.",
              },
            ],
            next: "V13.slut",
            log: "Du väntade tills du hade ett riktigt svar.",
          }),
        },
      ],
    },
    {
      id: "V13.slut",
      case: "V13",
      title: "Efteråt",
      mode: "prov",
      cards: ["jamforelse_vanta_eskalera"],
      body: (c) => [
        ...(c.is("v13_holl") && c.flag("v13_forslag") === "direkt"
          ? [
              {
                text: "På torsdagen har Siri med sig tre anteckningar från nattskiftet, med tider och platser. Punkten om belysningen beslutas på mötet.",
              },
            ]
          : []),
        ...(c.is("v13_holl") && c.flag("v13_forslag") === "fast_tid"
          ? [
              {
                text: "Siri får ett besked varje onsdag. Nattskiftet hinner skriva ner en sak inför torsdagen.",
              },
            ]
          : []),
        ...(!c.is("v13_holl")
          ? [
              {
                text: "Punkten om belysningen tas upp utan underlag från nattskiftet och bordläggs. Siri anmäler nästa punkt direkt till Arbetsmiljöverket.",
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

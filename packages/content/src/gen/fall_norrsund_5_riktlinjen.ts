// Genererad från packages/content/fall/norrsund-5-riktlinjen.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_norrsund_5_riktlinjen: FallFil = {
  info: {
    id: "N5",
    title: "Riktlinjen",
    arena: "offentlig",
    ansvar: "informell",
    uppdrag:
      "Saga har hittat något i besluten efter den nya riktlinjen. Nämnden följer upp riktlinjen på torsdag. Du är hennes kollega, inte hennes chef.",
    spar: "norrsund",
  },
  quest: undefined,
  facts: {
    n5_fynd:
      "Av 40 beslut om städ sedan riktlinjen kom har 9 fått exakt 2 timmar varannan vecka, fast utredningen visar större behov. Ingen individuell bedömning är dokumenterad.",
    n5_gunvor: "Ett av de nio besluten gäller Gunvor Ek.",
    n5_okant: "Saga har gått igenom 40 av cirka 110 beslut. Hur det ser ut i resten vet ingen.",
    n5_lag: "Socialtjänstlagen kräver en individuell bedömning. En riktlinje får inte ersätta den.",
    dok_sagas:
      "Underlag: Sagas genomgång, tisdag vecka 46 | Granskade beslut: 40 av cirka 110 ¶ Exakt 2 tim städ varannan vecka trots större bedömt behov: 9 ¶ Individuell bedömning dokumenterad i de nio: 0 ¶ Nämndens uppföljning av riktlinjen: torsdag vecka 46 kl. 13 ¶ Thereses underlag till nämnden ska vara klart: onsdag kl. 12",
  },
  characters: {
    goransson: {
      id: "goransson",
      name: "Bo Göransson",
      role: "ordförande i socialnämnden",
      mandate: "Leder nämndens möte. Tar emot ärenden från förvaltningen, inte från enskilda handläggare.",
    },
  },
  start: false,
  offer: {
    id: "o-N5",
    scene: "N5.start",
    kind: "prov",
    skill: "F1",
    crits: ["K1", "K2", "K3"],
    label: "Spåret i Norrsund, steg C: Riktlinjen",
    efter: "N4",
  },
  scenes: [
    {
      id: "N5.start",
      case: "N5",
      title: "Tisdag eftermiddag",
      mode: "prov",
      setClock: 455980,
      freshCase: true,
      cards: ["kalla_trygghet", "jamforelse_ratta_presentera"],
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_sagas" }],
      body: (c) => [
        {
          text: "Saga står i din dörr med en utskrift. Hon har vikt den på mitten, som om den vore ett brev.",
        },
        ...(c.is("n1_saga_hord")
          ? [
              {
                who: "saga",
                text: "”Du sa en gång att listan inte visade det den såg ut att visa. Jag tror att det här är likadant.”",
              },
            ]
          : []),
        ...(!c.is("n1_saga_hord")
          ? [{ who: "saga", text: "”Förlåt att jag stör. Jag vet inte vem jag ska visa det här för.”" }]
          : []),
        {
          text: "Hon har gått igenom fyrtio beslut om städ sedan nämndens nya riktlinje kom i augusti. Nio har fått exakt två timmar varannan vecka, fast utredningen visar mer. Ingen individuell bedömning finns dokumenterad.",
        },
        {
          kind: "tanke" as const,
          text: "Gunvors namn står på listan. Inga-Lills initialer står vid sex av de nio.",
        },
        {
          text: "Nämnden följer upp riktlinjen på torsdag klockan ett. Therese skickar sitt underlag i morgon klockan tolv.",
        },
      ],
      choices: [
        {
          id: "ordforande",
          label: "Mejla nämndens ordförande, Bo Göransson, i kväll så att han vet inför torsdag",
          detail:
            "Han är den som kan ändra riktlinjen, och det går fort. Du har hans adress från en utbildning.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "ej",
                why: "Nämnden ändrar riktlinjen, men den tar emot ärenden från förvaltningen. Therese föredrar uppföljningen på torsdag och kan få med det i sitt underlag. Du gick förbi den som kan föra det dit på rätt sätt.",
              },
            ],
            next: "N5.nar",
            log: "Du mejlade nämndens ordförande.",
          }),
        },
        {
          id: "ingalill",
          label: "Ta det med Inga-Lill först, eftersom hon fattade de flesta besluten",
          detail: "Det är schysst mot henne, och hon kan rätta sina beslut själv.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "delvis",
                why: "Inga-Lill kan ändra sina beslut, men inte riktlinjen eller det som ska till nämnden på torsdag. Frågan är större än hennes ärenden.",
              },
            ],
            next: "N5.nar",
            log: "Du tog det med Inga-Lill först.",
          }),
        },
        {
          id: "therese",
          label:
            "Ta det till Therese, som skriver nämndens underlag och kan begära att riktlinjen tas upp igen",
          detail:
            "Hon är ny som chef, riktlinjen kom under hennes första månader, och hon kan uppleva det som kritik.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "n5_therese", v: true }],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Therese är den som för det till nämnden, och hon kan göra det i tid. Det är där frågan kan ändra något.",
              },
            ],
            next: "N5.nar",
            log: "Du valde att ta det till Therese.",
          }),
        },
      ],
    },
    {
      id: "N5.nar",
      case: "N5",
      title: "När, och hur säkert",
      mode: "prov",
      setClock: 456000,
      body: (c) => [
        ...(c.is("n5_therese")
          ? [
              {
                text: "Therese har ett möte till halv fem. Sedan går hon hem. Underlaget ska vara klart i morgon klockan tolv.",
              },
            ]
          : []),
        ...(!c.is("n5_therese")
          ? [{ text: "Klockan är fyra. Thereses underlag ska vara klart i morgon klockan tolv." }]
          : []),
        {
          kind: "tanke" as const,
          text: "Fyrtio av ungefär hundratio. Det kan vara värre i resten. Det kan vara bättre.",
        },
      ],
      choices: [
        {
          id: "vanta",
          label: "Vänta tills Saga gått igenom alla hundratio, så att det är säkert",
          detail: "Med alla besluten kan ingen ifrågasätta siffran. Det tar ett par veckor.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F1",
                crit: "K2",
                level: "ej",
                why: "Torsdagens uppföljning är tillfället, och den går förbi medan ni räknar. Det ni vet räcker för att det ska tas upp. Det ni inte vet kan sägas.",
              },
            ],
            next: "N5.saga",
            log: "Du valde att vänta tills alla beslut är granskade.",
          }),
        },
        {
          id: "nio",
          label: "Säg i morgon bitti att nio beslut bryter mot lagen",
          detail: "Det är tydligt och kommer att tas på allvar. Det ger Therese något att agera på.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F1",
                crit: "K2",
                level: "delvis",
                why: "Tidpunkten är rätt, men du sa mer än ni vet. Om bedömningen saknas i dokumentationen eller i själva beslutet vet ni inte än, och ni har bara sett en tredjedel.",
              },
            ],
            next: "N5.saga",
            log: "Du sa att nio beslut bryter mot lagen.",
          }),
        },
        {
          id: "kant",
          label:
            "Ta det i morgon klockan åtta: säg vad ni sett i fyrtio beslut, att resten inte är granskat, och vad som behöver kontrolleras",
          detail:
            "Det blir en mindre tydlig sak att lägga fram, och Therese kan tycka att det är för osäkert för nämnden.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "set", k: "n5_i_tid", v: true },
              { t: "learn", who: ["du"], fact: "n5_okant" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Du gav Therese tid att få med det i underlaget, och skilde det ni vet från det som behöver kontrolleras.",
              },
            ],
            next: "N5.saga",
            log: "Du valde att ta det i morgon bitti och säga vad som är känt och okänt.",
          }),
        },
      ],
    },
    {
      id: "N5.saga",
      case: "N5",
      title: "Vem som säger det",
      mode: "prov",
      setClock: 456010,
      body: (c) => [
        { text: "Saga står kvar. Hon har vikt upp utskriften och vikt ihop den igen." },
        {
          who: "saga",
          text: "”Jag vill inte att Inga-Lill ska tro att jag har gått bakom ryggen på henne.”",
        },
        ...(c.is("n4_kemal")
          ? [{ text: "Hon tillägger, nästan som en fråga: ”Kemal sa att jag skulle visa någon.”" }]
          : []),
      ],
      choices: [
        {
          id: "sjalv",
          label: "”Jag tar det. Du behöver inte vara med.”",
          detail:
            "Hon slipper stå inför chefen med något som kan låta som kritik mot en kollega. Hon ser lättad ut redan innan du sagt klart.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [
              { t: "set", k: "n5_saga", v: "du_tar" },
              { t: "add", k: "saga_beroende", d: 1 },
              { t: "trust", who: "saga", d: 1, why: "Hon slapp, och det var skönt.", refs: ["7"] },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Du skyddade henne, men utan att fråga hur hon ville ha det. Det var hennes arbete, och nu är det ditt. Hon lärde sig att någon annan tar det svåra.",
              },
            ],
            next: "N5.inga",
            log: "Du sa att du tar det själv.",
          }),
        },
        {
          id: "namn",
          label: "”Det här är ditt arbete, så du ska stå för det. Följ med till Therese i morgon.”",
          detail:
            "Hon får erkännandet, och det blir tydligt vem som hittat det. Hon är ny och har aldrig gjort något sådant.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [
              { t: "set", k: "n5_saga", v: "hon_ensam" },
              { t: "add", k: "saga_utrymme", d: 1 },
              {
                t: "trust",
                who: "saga",
                d: -1,
                why: "Hon blev ställd fram utan att få säga hur.",
                refs: ["7"],
              },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Du gav henne erkännandet, men bestämde åt henne hur synlig hon ska vara. Hon sa just att hon är rädd för hur det ser ut mot Inga-Lill.",
              },
            ],
            next: "N5.inga",
            log: "Du sa att hon ska stå för det själv.",
          }),
        },
        {
          id: "fraga",
          label:
            "”Hur vill du ha det? Jag kan ta det, vi kan gå tillsammans, eller så går du och jag är med. Och vi pratar om riktlinjen, inte om vem som fattade besluten.”",
          detail: "Det tar tid du inte riktigt har, och hon kanske inte vet. Hon kan välja att du gör det.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "set", k: "n5_saga", v: "tillsammans" },
              { t: "add", k: "saga_utrymme", d: 1 },
              {
                t: "trust",
                who: "saga",
                d: 1,
                why: "Hon fick välja, och visste att någon fanns bredvid.",
                refs: ["7", "41"],
              },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K3",
                level: "visat",
                why: "Du lät henne välja hur hon syns, och höll frågan på riktlinjen så att ingen pekas ut. Hon valde att gå med, och att du börjar.",
              },
            ],
            next: "N5.inga",
            log: "Du frågade Saga hur hon vill ha det och sa att ni pratar om riktlinjen, inte om personer.",
          }),
        },
      ],
    },
    {
      id: "N5.inga",
      case: "N5",
      title: "Onsdag förmiddag",
      mode: "prov",
      setClock: 457180,
      body: (c) => [
        ...(c.is("n5_i_tid") && c.is("n5_therese")
          ? [
              {
                text: "Therese har lagt till ett stycke i underlaget: förvaltningen har sett ett mönster i fyrtio beslut och föreslår att alla granskas. Hon har inte skrivit något namn.",
              },
            ]
          : []),
        ...(!c.is("n5_i_tid")
          ? [{ text: "Thereses underlag har gått iväg. Det står ingenting om besluten i det." }]
          : []),
        ...(c.flag("n5_saga") === "tillsammans"
          ? [
              {
                text: "Saga sa två meningar själv på mötet med Therese. Den andra var: ”Jag tror inte att det är någons fel, jag tror att riktlinjen läses så.”",
              },
            ]
          : []),
        ...(c.flag("n5_saga") === "du_tar"
          ? [
              {
                text: "Saga var inte med. När du kom ut från Therese satt hon kvar vid sin dator och frågade bara: ”Gick det bra?”",
              },
            ]
          : []),
        ...(c.flag("n5_saga") === "hon_ensam"
          ? [{ text: "Saga var med och sa ingenting. När Therese frågade henne något svarade du." }]
          : []),
        { text: "I korridoren går Inga-Lill förbi. Hon har inte hört något. Än." },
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

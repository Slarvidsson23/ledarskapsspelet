// Genererad från packages/content/fall/norrsund-7-uppfoljningen.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_norrsund_7_uppfoljningen: FallFil = {
  info: {
    id: "N7",
    title: "Uppföljningen",
    arena: "offentlig",
    ansvar: "samordnare",
    uppdrag:
      "Therese har bett dig leda granskningen av alla beslut efter riktlinjen. Den ska vara klar i februari. Du får bestämma hur, men inte vad besluten ska bli.",
    spar: "norrsund",
  },
  quest: undefined,
  facts: {
    n7_metod:
      "Sagas metod: för varje beslut jämförs bedömt behov i utredningen med beviljad tid, och det noteras om en individuell bedömning finns.",
    n7_tid: "Therese kan avsätta en dag i veckan till granskningen, december till februari.",
    n7_gransen:
      "Den som granskar kan föreslå omprövning, men det är den som fattade beslutet som omprövar det. Riktlinjen ändras bara av nämnden.",
    dok_uppdrag:
      "Underlag: Uppdrag från socialnämnden | Granska samtliga beslut om städ efter riktlinjen från augusti, cirka 110 stycken. ¶ Redovisning: nämndens möte i februari. ¶ Förvaltningen föreslår vem som leder arbetet. ¶ Anteckning från Therese: ”Kan du ta det här? Du får bestämma hur.”",
  },
  characters: {},
  start: false,
  offer: {
    id: "o-N7",
    scene: "N7.start",
    kind: "ovning",
    skill: "F16",
    crits: ["Y1", "Y2", "Y3"],
    label: "Spåret i Norrsund, steg D: Uppföljningen",
    efter: "N5",
  },
  scenes: [
    {
      id: "N7.start",
      case: "N7",
      title: "Uppdraget",
      mode: "ovning",
      setClock: 484350,
      freshCase: true,
      cards: ["kalla_fordela", "jamforelse_leda_lata"],
      hint: "Vem har kunskapen, och vem har förtroendet för just den här uppgiften?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_uppdrag" }],
      body: (c) => [
        ...(c.is("n5_i_tid")
          ? [
              {
                text: "Nämnden gav uppdraget på torsdagens möte. Therese har skrivit ut det och lagt det på ditt skrivbord med en gul lapp.",
              },
            ]
          : []),
        ...(!c.is("n5_i_tid")
          ? [
              {
                text: "Nämnden gav uppdraget först i december, efter att två av besluten överklagats. Ett av dem var Gunvors. Therese har lagt det på ditt skrivbord med en gul lapp.",
              },
            ]
          : []),
        {
          kind: "tanke" as const,
          text: "Therese frågade dig. Det betyder inte att det är du som ska leda det.",
        },
        ...(c.num("saga_utrymme") >= 2
          ? [
              {
                text: "Saga har redan skickat ett dokument till dig: Hur vi kan granska resten. Det är tre sidor och har en tabell.",
              },
            ]
          : []),
        ...(c.num("saga_beroende") >= 1
          ? [
              {
                text: "Saga har frågat två gånger om du vet vad som händer med granskningen. Hon har inte gjort något mer med den sedan torsdagen.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "sjalv",
          label: "Leda det själv. Therese frågade dig, och du har överblicken.",
          detail: "Det blir som Therese tänkt sig, och du vet att det blir gjort.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "n7_ledare", v: "du" }],
            observe: [
              {
                skill: "F16",
                crit: "Y1",
                level: "ej",
                why: "Den som har metoden och har gjort jobbet är Saga. Att chefen frågade dig säger något om vem hon litar på, inte om vem som är bäst placerad.",
              },
            ],
            next: "N7.therese",
            log: "Du bestämde dig för att leda granskningen själv.",
          }),
        },
        {
          id: "ingalill",
          label: "Föreslå Inga-Lill, som kan praxis bättre än någon och har störst förtroende i gruppen",
          detail: "Det gör det lättare för henne att ta det, och ingen ifrågasätter henne.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "n7_ledare", v: "ingalill" }],
            observe: [
              {
                skill: "F16",
                crit: "Y1",
                level: "delvis",
                why: "Inga-Lill har förtroendet och kunskapen om praxis, men hon fattade många av besluten som ska granskas. Hon är rätt person att vara med, inte att leda.",
              },
            ],
            next: "N7.therese",
            log: "Du föreslog att Inga-Lill leder granskningen.",
          }),
        },
        {
          id: "saga",
          label: "Föreslå Saga som ledare, med Inga-Lill som stöd i praxis och Kemal för listorna",
          detail:
            "Hon är ny och har aldrig lett något. Therese kan undra varför du inte tar det du blev ombedd att ta.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "set", k: "n7_ledare", v: "saga" },
              { t: "learn", who: ["du"], fact: "n7_metod" },
              { t: "add", k: "saga_utrymme", d: 1 },
            ],
            observe: [
              {
                skill: "F16",
                crit: "Y1",
                level: "visat",
                why: "Saga har metoden och vet var mönstret finns. Inga-Lill har praxis, Kemal har listorna. Du lät uppgiften avgöra vem som leder, inte vem som blev tillfrågad.",
              },
            ],
            next: "N7.therese",
            log: "Du föreslog Saga som ledare med Inga-Lill och Kemal som stöd.",
          }),
        },
      ],
    },
    {
      id: "N7.therese",
      case: "N7",
      title: "Samtidigt hos Therese",
      mode: "ovning",
      setClock: 484575,
      perspective: "therese",
      body: (c) => [
        {
          text: "Therese äter lunch vid skrivbordet. Förvaltningschefen ringde i morse och frågade hur det kunde bli så här. Hon svarade att riktlinjen kom innan hon börjat, vilket var sant, och kändes som en ursäkt.",
        },
        { text: "Hon har varit chef i åtta månader. Hon vet inte än vem i gruppen hon kan luta sig mot." },
        ...(c.flag("n7_ledare") === "saga"
          ? [
              {
                text: "Hon fick ett förslag om att Saga ska leda. Hennes första tanke var att det är för riskabelt. Hennes andra tanke var att det var Saga som såg det, och ingen annan.",
              },
            ]
          : []),
        ...(c.flag("n7_ledare") === "du"
          ? [{ text: "Hon fick ett ja. Det var skönt. Hon tänker inte mer på det." }]
          : []),
        ...(c.flag("n7_ledare") === "ingalill"
          ? [
              {
                text: "Hon fick ett förslag om Inga-Lill. Hon undrar om Inga-Lill själv vill granska sina egna beslut.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "vidare",
          label: "Vidare",
          resolve: () => ({ next: "N7.overlamning" }),
        },
      ],
    },
    {
      id: "N7.overlamning",
      case: "N7",
      title: "Att lämna över",
      mode: "ovning",
      setClock: 485880,
      hint: "Vad får den som leder bestämma, med vilken tid, och var går gränsen?",
      body: (c) => [
        ...(c.flag("n7_ledare") === "saga"
          ? [
              {
                text: "Therese sa ja. Saga sitter mittemot dig med Thereses mejl utskrivet. Hon har strukit under ordet ”leder”.",
              },
            ]
          : []),
        ...(c.flag("n7_ledare") === "du"
          ? [
              {
                text: "Therese sa att det var bra. Du har bokat ett möte med Saga, eftersom hon har metoden.",
              },
            ]
          : []),
        ...(c.flag("n7_ledare") === "ingalill"
          ? [
              {
                text: "Inga-Lill sa nej. ”Jag ska inte granska mig själv.” Therese bad Saga leda i stället. Saga sitter mittemot dig.",
              },
            ]
          : []),
        ...(c.is("n4_kemal")
          ? [
              {
                text: "Kemal har skickat ett kort mejl: ”Om ni behöver hjälp med listorna har jag tid i januari.”",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "sag_till",
          label: "”Det är ditt nu. Säg till om du behöver något.”",
          detail: "Det visar att du litar på henne, och hon slipper ha dig över axeln.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F16",
                crit: "Y2",
                level: "delvis",
                why: "Uppgiften är överlämnad, men inte tiden, inte vad hon får bestämma och inte var gränsen går. Den som är ny ber sällan om något.",
              },
            ],
            next: "N7.januari",
            log: "Du sa till Saga att det är hennes nu.",
          }),
        },
        {
          id: "kolla",
          label: "”Du gör granskningen, och så går vi igenom varje beslut tillsammans innan det går vidare.”",
          detail: "Det är tryggt för henne och för dig, och ingenting blir fel.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "add", k: "saga_beroende", d: 1 }],
            observe: [
              {
                skill: "F16",
                crit: "Y2",
                level: "ej",
                why: "Allt hon gör passerar dig. Då leder hon inte granskningen, hon utför den åt dig.",
              },
            ],
            next: "N7.januari",
            log: "Du sa att ni går igenom varje beslut tillsammans.",
          }),
        },
        {
          id: "mandat",
          label:
            "”Du har en dag i veckan till februari. Du bestämmer metoden och vem som gör vad. Omprövningen gör den som fattat beslutet, riktlinjen är nämndens. Vi ses en kvart varje fredag, och du bestämmer vad vi pratar om.”",
          detail:
            "Det blir mycket på en gång för någon som aldrig lett något. Du lämnar ifrån dig något Therese bad dig ta.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "set", k: "n7_mandat", v: true },
              { t: "learn", who: ["du"], fact: "n7_tid" },
              { t: "learn", who: ["du"], fact: "n7_gransen" },
              { t: "add", k: "saga_utrymme", d: 1 },
            ],
            observe: [
              {
                skill: "F16",
                crit: "Y2",
                level: "visat",
                why: "Du gav henne mandat, tid och stöd på en bestämd tid, och sa var gränsen går. Det är mer än uppgiften.",
              },
            ],
            next: "N7.januari",
            log: "Du gav Saga tid, mandat, en gräns och en fast avstämning.",
          }),
        },
      ],
    },
    {
      id: "N7.januari",
      case: "N7",
      title: "Mötet i januari",
      mode: "ovning",
      setClock: 25320,
      hint: "Hur står du bakom henne utan att ta över?",
      body: (c) => [
        { text: "Granskningen är halvvägs. Saga har bokat ett möte med dem som fattat besluten." },
        ...(c.is("saga_talat")
          ? [
              {
                text: "Inga-Lill har tagit med sig sina egna anteckningar från augusti, ett kollegieblock med gula flikar. Hon säger att hon vill förstå var hon tänkte fel.",
              },
            ]
          : []),
        ...(!c.is("saga_talat")
          ? [{ text: "Inga-Lill har armarna i kors och kollegieblocket från augusti framför sig." }]
          : []),
        {
          who: "ingalill",
          text: "”Två av de där besluten är rätt. Här gör vi hembesök innan vi skriver, det har vi alltid gjort. Det står bara inte i beslutet.”",
        },
        {
          text: "Hon slår upp blocket. Vid det ena namnet står det, i hennes prydliga handstil: ”Sonen städar varannan vecka. Vill inte ha främmande i sovrummet.” Det är en individuell bedömning. Den finns bara inte där granskningen letar.",
        },
        { text: "Saga börjar svara. Hon tappar tråden. Hon tittar på dig." },
        ...(c.num("saga_beroende") >= 2
          ? [{ text: "Det är inte första gången. Hon har tittat på dig på varje möte." }]
          : []),
      ],
      choices: [
        {
          id: "ta",
          label: "Ta över ordet och avgör frågan om de två besluten",
          detail: "Du kan praxis och Inga-Lill lyssnar på dig. Det går fort, och Saga slipper.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "add", k: "saga_beroende", d: 1 },
              { t: "trust", who: "saga", d: 1, why: "Någon räddade henne.", refs: ["7"] },
            ],
            observe: [
              {
                skill: "F16",
                crit: "Y3",
                level: "ej",
                why: "Du räddade mötet och tog tillbaka ledningen. Alla i rummet såg vem som avgör.",
              },
            ],
            next: "N7.slut",
            log: "Du tog över och avgjorde frågan.",
          }),
        },
        {
          id: "tyst",
          label: "Säga ingenting. Det är hennes möte.",
          detail: "Du tar inte över, och det är viktigt att hon får leda på riktigt.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            effects: [
              { t: "trust", who: "saga", d: -1, why: "Hon tittade på någon som inte svarade.", refs: ["7"] },
            ],
            observe: [
              {
                skill: "F16",
                crit: "Y3",
                level: "delvis",
                why: "Du tog inte över, men du stod inte heller bakom henne. När hon tittade på dig fick hon tystnad.",
              },
            ],
            next: "N7.slut",
            log: "Du sa ingenting.",
          }),
        },
        {
          id: "bakom",
          label:
            "”Saga leder det här. Saga, vad behöver du veta om de två besluten för att kunna avgöra det?”",
          detail: "Det kan bli en lång tystnad, och hon kan uppleva att du sätter henne på plats.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "set", k: "n7_bakom", v: true },
              { t: "add", k: "saga_utrymme", d: 1 },
              {
                t: "trust",
                who: "saga",
                d: 1,
                why: "Någon stod bakom henne och lämnade ordet tillbaka.",
                refs: ["7", "41"],
              },
            ],
            observe: [
              {
                skill: "F16",
                crit: "Y3",
                level: "visat",
                why: "Du visade inför Inga-Lill vem som leder, och gav Saga en fråga att arbeta med i stället för ett svar.",
              },
            ],
            next: "N7.slut",
            log: "Du sa att Saga leder och frågade vad hon behöver veta.",
          }),
        },
      ],
    },
    {
      id: "N7.slut",
      case: "N7",
      title: "Februari",
      mode: "ovning",
      setClock: 65610,
      body: (c) => [
        ...(c.num("saga_utrymme") >= 4
          ? [
              {
                text: "Saga redovisar granskningen för nämnden själv. Hon har en lapp i handen och tittar på den två gånger. Bo Göransson frågar om metoden, och hon svarar utan att se på någon annan.",
              },
            ]
          : []),
        ...(c.num("saga_utrymme") < 4 && c.num("saga_beroende") < 2
          ? [
              {
                text: "Saga och du redovisar granskningen tillsammans. Hon tar siffrorna, du tar slutsatserna. När Bo Göransson frågar om metoden tittar hon på dig.",
              },
            ]
          : []),
        ...(c.num("saga_beroende") >= 2 && c.num("saga_utrymme") < 4
          ? [
              {
                text: "Du redovisar granskningen för nämnden. Saga sitter längst bak. Efteråt frågar hon om du vill att hon gör något mer.",
              },
            ]
          : []),
        ...(c.is("n7_bakom")
          ? [
              {
                text: "På mötet i januari tog det fyrtio sekunder innan Saga svarade. Sedan bad hon Inga-Lill gå igenom brukarna en i taget. Efter mötet lade hon till en kolumn i granskningen: anteckningar utanför beslutet. Tre beslut till visade sig vara riktiga. De andra tog Inga-Lill själv till omprövning, ett i taget, med blocket bredvid.",
              },
            ]
          : []),
        {
          kind: "efterord" as const,
          text: "Bedömningen bygger på vad du visste när du valde, inte på hur det gick.",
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

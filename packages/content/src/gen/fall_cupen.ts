// Genererad från packages/content/fall/cupen.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_cupen: FallFil = {
  info: {
    id: "C2",
    title: "Cupen",
    arena: "idrott",
    ansvar: "fortroendevald",
    karna: "gruppbeslutet",
    uppdrag:
      "Du är tävlingsledare för en fotbollsförenings ungdomscup. Klockan sju på morgonen ska ni bestämma om cupen spelas, flyttas eller ställs in.",
  },
  quest: undefined,
  facts: {
    c2_aska:
      "Selma har kollat varningstjänsten: risk för åska mellan elva och tre. Under åska ska spel avbrytas, och det finns inget tak för fyrahundra barn.",
    c2_plan:
      "Aida säger att konstgräset klarar regnet, men att gräsplanerna tre och fyra blir obrukbara efter en timme.",
    c2_buss:
      "William säger att sex av de tolv lagen redan sitter på bussar, och att två av dem inte kan komma en annan helg.",
    dok_cup:
      "Underlag: Cupens schema och prognosen kl 06.30 | 48 lag, 400 spelare, åldrarna 10–12. ¶ Matcher 09.00–16.00 på fyra planer. ¶ Prognos: regn hela dagen, 15–20 mm. ¶ Reservdag enligt inbjudan: söndag om två veckor.",
  },
  characters: {
    goran: {
      id: "goran",
      name: "Göran Lilja",
      role: "ordförande i föreningen",
      mandate:
        "Har ordnat cupen i femton år. Beslutar tillsammans med tävlingsledaren om den ska ställas in.",
    },
    selma: {
      id: "selma",
      name: "Selma Nord",
      role: "sjukvårdsansvarig volontär",
      mandate: "Sjuksköterska till vardags. Första året i föreningen.",
    },
    aida: {
      id: "aida",
      name: "Aida Karimi",
      role: "planansvarig",
      mandate: "Sköter planerna och vet hur de klarar regn.",
    },
    william: {
      id: "william",
      name: "William Berg",
      role: "ansvarig för bussar och lag utifrån",
      mandate: "Har kontakten med de tolv lag som reser in.",
    },
  },
  start: false,
  offer: {
    id: "o-C2",
    scene: "C2.start",
    kind: "prov",
    skill: "F12",
    crits: ["D1", "D2", "D3"],
    label: "Steg C, prov: Cupen",
    karna: "gruppbeslutet",
  },
  scenes: [
    {
      id: "C2.start",
      case: "C2",
      title: "Klubbstugan, 06.55",
      mode: "prov",
      setClock: 229375,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_cup" }],
      body: (c) => [
        {
          text: "Regnet trummar på plåttaket så att man måste höja rösten. I klubbstugan luktar det kaffe och korv som ingen har börjat steka än. Fyrtioåtta lagskyltar ligger staplade på bordet.",
        },
        { text: "Göran har bestämt sig. Det syns på hur han står, med båda händerna runt muggen." },
        {
          who: "goran",
          text: "”Vi har spelat i regn förr. Barnen tycker det är roligt. Vi kör.” Han ser sig om. ”Eller hur?”",
        },
        {
          text: "Aida har lerstövlar på och en karta över planerna. William har två telefoner, och båda lyser. Selma sitter längst bort, vid dörren, med sjukvårdsväskan i knät. Hon har tittat på sin telefon hela tiden.",
        },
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
          id: "kor",
          label:
            "Föreslå att ni går på Görans bedömning: han har femton års erfarenhet av cupen, och ni kör som planerat",
          detail:
            "Göran har femton års erfarenhet, och det är bråttom: första matchen är om två timmar. Alla nickar.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F12",
                crit: "D1",
                level: "ej",
                why: "Ni diskuterade det alla redan vet, regnet. Det Aida, William och Selma har med sig fick aldrig komma fram innan beslutet.",
              },
            ],
            next: "C2.selma",
            log: "Du föreslog att ni går på Görans bedömning och kör.",
          }),
        },
        {
          id: "prognos",
          label: "”Låt mig kolla varningarna och föreningens mejl först.”",
          detail:
            "Fem minuter vid datorn medan Göran väntar. Det är objektivt, och du får mer än regnet. Det som finns i de andras huvuden står inte där.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F12",
                crit: "D1",
                level: "delvis",
                why: "Du letade efter mer, men på egen hand. Det som bara Aida, William och Selma vet finns inte i någon prognos.",
              },
            ],
            next: "C2.selma",
            log: "Du kollade prognosen och mejlen.",
          }),
        },
        {
          id: "var_sin",
          label:
            "”En minut var innan vi bestämmer. Aida, planerna. William, lagen. Selma, något från sjukvården?”",
          detail: "Tre minuter som Göran inte vill ge. Han suckar hörbart.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [
              { t: "learn", who: ["du"], fact: "c2_plan" },
              { t: "learn", who: ["du"], fact: "c2_buss" },
              { t: "set", k: "runda", v: true },
            ],
            observe: [
              {
                skill: "F12",
                crit: "D1",
                level: "visat",
                why: "Du fick fram det som var och en visste innan gruppen låste sig: att två planer blir obrukbara och att sex lag redan är på väg.",
              },
            ],
            next: "C2.selma",
            log: "Du bad Aida, William och Selma om en minut var.",
          }),
        },
      ],
    },
    {
      id: "C2.selma",
      case: "C2",
      title: "Selma",
      mode: "prov",
      setClock: 229385,
      body: (c) => [
        ...(c.is("runda")
          ? [
              {
                text: "Aida sa planerna tre och fyra. William sa bussarna. Selma sa ”inget särskilt” och höll kvar blicken på telefonen.",
              },
            ]
          : []),
        { text: "Göran har ställt ner muggen." },
        { who: "goran", text: "”Bra. Då vet vi. Inga fler frågor?”" },
        {
          text: "Selma har inte tittat upp. Det är hennes första år, och Göran har ordnat cupen sedan hon själv var tio.",
        },
      ],
      choices: [
        {
          id: "vidare",
          label: "Tacka för synpunkterna och gå vidare till beslutet, eftersom tiden är knapp",
          detail: "Tiden är knapp, och Selma sa ”inget särskilt”. Det går att ta henne på orden.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F12",
                crit: "D2",
                level: "ej",
                why: "Du tolkade tystnad som medhåll, från den med lägst status i rummet. Hon tittade på telefonen hela mötet, och ingen frågade vad hon såg.",
              },
            ],
            next: "C2.beslut",
            log: "Du gick vidare till beslutet.",
          }),
        },
        {
          id: "nagon",
          label: "”Någon som har något emot det?”",
          detail: "Alla får en chans till, och ingen pekas ut. Göran står mitt i rummet.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F12",
                crit: "D2",
                level: "delvis",
                why: "Du bjöd in invändningar, men till rummet i stort, när den med mest status just sagt att ni vet. Den som tvekar mest behövde en fråga riktad till sig.",
              },
            ],
            next: "C2.beslut",
            log: "Du frågade om någon hade något emot det.",
          }),
        },
        {
          id: "telefonen",
          label: "”Selma, du har tittat på telefonen hela mötet. Vad ser du?”",
          detail:
            "Selma får frågan inför Göran, och det kan låta som en anklagelse. Hon kan behöva säga emot femton år av erfarenhet.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "learn", who: ["du"], fact: "c2_aska" },
              { t: "set", k: "aska", v: true },
            ],
            observe: [
              {
                skill: "F12",
                crit: "D2",
                level: "visat",
                why: "Du bjöd in tvivel från den med lägst status, med en fråga hon kunde svara på. Då kom åskvarningen fram, något som ändrar allt.",
              },
            ],
            next: "C2.beslut",
            log: "Du frågade Selma vad hon såg på telefonen.",
          }),
        },
      ],
    },
    {
      id: "C2.beslut",
      case: "C2",
      title: "Beslutet",
      mode: "prov",
      setClock: 229395,
      rateAll: true,
      body: (c) => [
        ...(c.is("aska")
          ? [{ text: "Selma sa åska mellan elva och tre. Det blev tyst. Göran tittade ut på regnet länge." }]
          : []),
        { text: "Göran tar på sig regnjackan." },
        { who: "goran", text: "”Vi får ta det som det kommer. Jag går och kollar planerna.”" },
        {
          text: "Han går ut. William frågar vad han ska säga till bussarna. Aida frågar om hon ska sätta ut målen på planerna tre och fyra.",
        },
      ],
      choices: [
        {
          id: "kommer",
          label: "”Vi håller det öppet och stämmer av klockan tio, när vi ser hur vädret blir.”",
          detail:
            "Det är vad ordföranden lutar åt, och det låter flexibelt. Men bussarna och planerna behöver besked klockan nio.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F12",
                crit: "D3",
                level: "ej",
                why: "Mötet slutade utan att det är klart om något beslutats. William vet inte vad han ska säga till bussarna, och Aida vet inte vilka planer som gäller.",
              },
            ],
            next: "C2.slut",
            log: "Du sa att ni stämmer av klockan tio.",
          }),
        },
        {
          id: "sjalv",
          label:
            "”Vi spelar på konstgräset till elva och flyttar resten till reservdagen.” Du skickar ut det direkt.",
          detail:
            "Tydligt, och det tar hänsyn till allt som kommit fram. Göran beslutar tillsammans med dig, och han är ute på planerna.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F12",
                crit: "D3",
                level: "delvis",
                why: "Beslutet är tydligt och rimligt, men det fattades utan den du beslutar tillsammans med. Det kan bli två besked samma morgon.",
              },
            ],
            next: "C2.slut",
            log: "Du beslutade och skickade ut det.",
          }),
        },
        {
          id: "gemensamt",
          label:
            "Gå ut till Göran på planen med ett förslag, besluta tillsammans och säg sedan till alla vad som gäller och vem som beslutat",
          detail:
            "Fem minuter i regnet med en ordförande som inte vill ställa in sin cup. Bussarna väntar på besked.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "beslutat", v: true }],
            observe: [
              {
                skill: "F12",
                crit: "D3",
                level: "visat",
                why: "Du skilde diskussionen från beslutet och fick det fattat av dem som beslutar. Alla vet vad som gäller och vem som beslutat.",
              },
            ],
            next: "C2.slut",
            log: "Du beslutade med Göran och sa till alla vad som gäller.",
          }),
        },
      ],
    },
    {
      id: "C2.slut",
      case: "C2",
      title: "Klockan tolv",
      mode: "prov",
      setClock: 229680,
      cards: ["kalla_gruppbeslut", "jamforelse_tystnad_medhall"],
      body: (c) => [
        ...(c.is("beslutat") && c.is("aska")
          ? [
              {
                text: "Klockan tolv mullrar det över skogen. Konstgräset är tomt. Fyrahundra barn sitter i bussarna och i skolans aula, och någon har startat en straffsparkstävling med en badboll i korridoren.",
              },
            ]
          : []),
        ...(c.is("beslutat") && !c.is("aska")
          ? [
              {
                text: "Ni spelar på konstgräset. Klockan tolv mullrar det. Selma blåser i en visselpipa hon lånat av en domare, och det tar tolv minuter att få av alla barn planerna.",
              },
            ]
          : []),
        ...(!c.is("beslutat")
          ? [
              {
                text: "Klockan tolv mullrar det. Två planer är lera, och tre lag spelar fortfarande på dem eftersom ingen sa något annat.",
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

// Genererad från packages/content/fall/startprovet.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_startprovet: FallFil = {
  info: { id: "D0", title: "Startprovet", arena: "sjalv" },
  quest: undefined,
  facts: {},
  characters: {},
  start: true,
  offer: undefined,
  scenes: [
    {
      id: "D0.start",
      case: "D0",
      title: "Startprovet",
      mode: "ovning",
      body: () => [
        { text: "Fyra korta lägen innan kapitlet börjar. Välj det du faktiskt skulle göra." },
        {
          kind: "tanke" as const,
          text: "Det här ger inga betyg. Spelet använder svaren för att välja hur tydliga signalerna ska vara och hur mycket tid du får i de första fallen.",
        },
      ],
      choices: [
        {
          id: "borja",
          label: "Börja startprovet",
          resolve: () => ({ next: "D0.se" }),
        },
        {
          id: "hoppa",
          label: "Hoppa över startprovet och börja kapitlet",
          resolve: () => ({ next: "S1.start" }),
        },
      ],
    },
    {
      id: "D0.se",
      case: "D0",
      title: "Ett möte",
      mode: "ovning",
      body: () => [
        {
          text: "På veckomötet säger en kollega som brukar prata mycket ingenting alls. Efteråt går hon snabbt.",
        },
      ],
      choices: [
        {
          id: "fraga",
          label: "Fråga henne senare, på tu man hand, hur hon har det",
          resolve: () => ({
            effects: [
              { t: "add", k: "diagnos", d: 1 },
              { t: "set", k: "diag_omdome", v: 1 },
            ],
            next: "D0.invandning",
          }),
        },
        {
          id: "chatten",
          label: "Skriv i gruppchatten att alla verkar trötta i dag",
          resolve: () => ({
            effects: [
              { t: "add", k: "diagnos", d: 0 },
              { t: "set", k: "diag_omdome", v: 0 },
            ],
            next: "D0.invandning",
          }),
        },
        {
          id: "inget",
          label: "Låt det vara, alla har dåliga dagar ibland",
          resolve: () => ({
            effects: [
              { t: "add", k: "diagnos", d: 0 },
              { t: "set", k: "diag_omdome", v: 0 },
            ],
            next: "D0.invandning",
          }),
        },
      ],
    },
    {
      id: "D0.invandning",
      case: "D0",
      title: "Ett beslut i morgon",
      mode: "ovning",
      body: () => [
        {
          text: "En kollega har sett att siffrorna i ett underlag inte stämmer. Er chef beslutar om underlaget i morgon klockan nio.",
        },
      ],
      choices: [
        {
          id: "chefen",
          label: "Säg till chefen i dag vad ni vet, vad ni inte vet och vad ni ber om",
          resolve: () => ({
            effects: [
              { t: "add", k: "diagnos", d: 1 },
              { t: "set", k: "diag_paverkan", v: 1 },
            ],
            next: "D0.reparera",
          }),
        },
        {
          id: "efter",
          label: "Ta upp det på mötet efter beslutet, när ni vet mer",
          resolve: () => ({
            effects: [
              { t: "add", k: "diagnos", d: 0 },
              { t: "set", k: "diag_paverkan", v: 0 },
            ],
            next: "D0.reparera",
          }),
        },
        {
          id: "kollegan",
          label: "Uppmuntra kollegan att ta det med chefen själv, det är hennes fynd",
          resolve: () => ({
            effects: [
              { t: "add", k: "diagnos", d: 0 },
              { t: "set", k: "diag_paverkan", v: 0 },
            ],
            next: "D0.reparera",
          }),
        },
      ],
    },
    {
      id: "D0.reparera",
      case: "D0",
      title: "Ett glömt löfte",
      mode: "ovning",
      body: () => [
        {
          text: "Du lovade en kollega att skicka ett underlag i går. Du glömde. Hon frågar om det i korridoren.",
        },
      ],
      choices: [
        {
          id: "namnge",
          label: "Säg att du lovade det i går och inte höll det, och fråga när hon behöver det",
          resolve: () => ({
            effects: [
              { t: "add", k: "diagnos", d: 1 },
              { t: "set", k: "diag_relationer", v: 1 },
            ],
            next: "D0.samverkan",
          }),
        },
        {
          id: "stress",
          label: "Förklara vad som hände och hur mycket du har haft att göra",
          resolve: () => ({
            effects: [
              { t: "add", k: "diagnos", d: 0 },
              { t: "set", k: "diag_relationer", v: 0 },
            ],
            next: "D0.samverkan",
          }),
        },
        {
          id: "skicka",
          label: "Säg att det kommer snart, utan att lägga tid på ursäkter",
          resolve: () => ({
            effects: [
              { t: "add", k: "diagnos", d: 0 },
              { t: "set", k: "diag_relationer", v: 0 },
            ],
            next: "D0.samverkan",
          }),
        },
      ],
    },
    {
      id: "D0.samverkan",
      case: "D0",
      title: "Två team",
      mode: "ovning",
      body: () => [
        {
          text: "Två team du samarbetar med vill ha samma resurs samma vecka. Ingen av er är chef över den andra.",
        },
      ],
      choices: [
        {
          id: "samla",
          label:
            "Föreslå ett kort möte där båda teamen säger vad som står på spel, och vem som kan avgöra om ni inte blir överens",
          resolve: () => ({
            effects: [
              { t: "add", k: "diagnos", d: 1 },
              { t: "set", k: "diag_samverkan", v: 1 },
            ],
            next: "D0.slut",
          }),
        },
        {
          id: "snabbast",
          label: "Ge resursen till det team som frågade först, så att arbetet kommer igång",
          resolve: () => ({
            effects: [
              { t: "add", k: "diagnos", d: 0 },
              { t: "set", k: "diag_samverkan", v: 0 },
            ],
            next: "D0.slut",
          }),
        },
        {
          id: "dela",
          label: "Dela resursen lika mellan teamen, så att ingen blir förfördelad",
          resolve: () => ({
            effects: [
              { t: "add", k: "diagnos", d: 0 },
              { t: "set", k: "diag_samverkan", v: 0 },
            ],
            next: "D0.slut",
          }),
        },
      ],
    },
    {
      id: "D0.slut",
      case: "D0",
      title: "Ditt utgångsläge",
      mode: "ovning",
      body: (c) => [
        ...(c.num("diagnos") >= 3
          ? [
              {
                text: "Du valde det rimligaste i de flesta lägena. Grunden kan du troligen redan, så kapitlet passar som start. Fall som anpassas efter dig blir mer tvetydiga och har mindre tid.",
              },
            ]
          : []),
        ...(c.num("diagnos") === 2
          ? [
              {
                text: "Du valde det rimligaste i ungefär hälften av lägena. Båda vägarna passar: grunden först, eller kapitlet direkt. Fall som anpassas efter dig får normal svårighet.",
              },
            ]
          : []),
        ...(c.num("diagnos") <= 1
          ? [
              {
                text: "Du valde det rimligaste i ett läge eller inget. Det är där de flesta börjar. Grunden passar som start: tre korta övningar i att se läget, fråga rätt person och hitta vem som beslutar. Fall som anpassas efter dig ger tydligare signaler och mer tid.",
              },
            ]
          : []),
        ...(c.num("diag_omdome") === 0
          ? [
              {
                kind: "tanke" as const,
                text: "Att skilja det du ser från det du tror om andras skäl är där grunden börjar, i Måndagsmötet.",
              },
            ]
          : []),
        ...(c.num("diag_paverkan") === 0
          ? [
              {
                kind: "tanke" as const,
                text: "Att föra en fråga vidare i tid är det kapitlet börjar med. Där finns det mest att hämta för dig.",
              },
            ]
          : []),
        ...(c.num("diag_relationer") === 0
          ? [
              {
                kind: "tanke" as const,
                text: "Att reparera efter ett misstag kommer i fallen efter kapitlet.",
              },
            ]
          : []),
        {
          kind: "tanke" as const,
          text: "Startprovet ger inga betyg och syns inte i profilen. Valet av start låser ingenting: kapitlet och grunden finns kvar vid knutpunkten, och svårigheten följer sedan det du faktiskt visar.",
        },
      ],
      choices: [
        {
          id: "grunden_forst",
          label: "Börja med grunden: steg A, Måndagsmötet",
          when: (c) => c.num("diagnos") <= 1,
          resolve: () => ({ next: "A1.start" }),
        },
        {
          id: "kapitlet",
          label: "Börja kapitlet Leveransen på fredag",
          resolve: () => ({ next: "S1.start" }),
        },
        {
          id: "grunden",
          label: "Börja med grunden ändå: steg A, Måndagsmötet",
          when: (c) => c.num("diagnos") >= 2,
          resolve: () => ({ next: "A1.start" }),
        },
      ],
    },
  ],
};

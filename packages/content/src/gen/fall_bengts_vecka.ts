// Genererad från packages/content/fall/bengts-vecka.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_bengts_vecka: FallFil = {
  info: {
    id: "PB1",
    title: "Bengts vecka",
    arena: "familj",
    ansvar: "privat",
    uppdrag: "Samma vecka som i Pappas kök, ur pappas ögon. Det är hans liv som bestäms om. Inga betyg.",
  },
  quest: undefined,
  facts: {},
  characters: {},
  start: false,
  offer: {
    id: "o-PB1",
    scene: "PB1.start",
    kind: "perspektiv",
    skill: "",
    crits: [],
    label: "Perspektiv: Bengts vecka",
    efter: "H1",
  },
  scenes: [
    {
      id: "PB1.start",
      case: "PB1",
      title: "Måndag kväll",
      mode: "ovning",
      setClock: 444675,
      freshCase: true,
      perspective: "bengt",
      body: () => [
        {
          text: "Gröten har bränt fast. Bengt skrapar i kastrullen med en träslev och hör bilen svänga in på gården.",
        },
        {
          text: "På kylskåpet sitter två lappar med hans egen handstil: ”SPISEN!” Han satte upp dem i förra veckan. Han har inte berättat det för någon.",
        },
        { kind: "tanke" as const, text: "Det är ingen fara. Det var bara gröten." },
        {
          kind: "tanke" as const,
          text: "Pappa sa också att det var ingen fara. Sedan kom de en tisdag med en bil och en väska han inte hade packat själv.",
        },
      ],
      choices: [
        {
          id: "vidare",
          label: "Öppna dörren",
          resolve: () => ({ next: "PB1.mitt" }),
        },
      ],
    },
    {
      id: "PB1.mitt",
      case: "PB1",
      title: "Veckan",
      mode: "ovning",
      setClock: 447240,
      perspective: "bengt",
      body: (c) => [
        ...(c.knows("du", "h1_pappa_vill")
          ? [
              {
                text: "I måndags frågade det yngsta barnet hur han hade det, innan någon sa något om spisen. Bengt svarade ärligt, och blev förvånad över att han gjorde det.",
              },
            ]
          : []),
        ...(!c.knows("du", "h1_pappa_vill")
          ? [
              {
                text: "I måndags sa det yngsta barnet att det inte går längre. Bengt sa ”jaha” och diskade kastrullen en gång till, fast den redan var ren.",
              },
            ]
          : []),
        ...(c.flag("h1_vag") === "fragat"
          ? [
              {
                text: "Sedan ringde barnet igen och frågade om det fick berätta för Anna och Viktor. Bengt sa ja. Han skrev tre punkter på baksidan av ett kuvert.",
              },
            ]
          : []),
        ...(c.flag("h1_vag") === "berattat"
          ? [
              {
                text: "På onsdagen ringde Viktor: ”Varför har du inte sagt något till mig?” Bengt förstod att det han sagt i köket hade gått vidare.",
              },
            ]
          : []),
        ...(c.flag("h1_vag") === "torsdag"
          ? [
              {
                text: "Klockan halv två hämtade Viktor honom för att titta på Solgården. Bengt satt i bilen och sa ingenting. Det luktade likadant där som det hade gjort hos pappa.",
              },
            ]
          : []),
        ...(c.flag("h1_vag") === "vanta"
          ? [
              {
                text: "Viktor ringde och sa att visningen var flyttad. Han förklarade inte varför. Bengt undrade vad barnen hade pratat om.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "vidare",
          label: "Torsdag",
          resolve: () => ({ next: "PB1.motet" }),
        },
      ],
    },
    {
      id: "PB1.motet",
      case: "PB1",
      title: "Mötet",
      mode: "ovning",
      setClock: 448440,
      reflect: "Vad behövde Bengt för att kunna säga vad han ville?",
      perspective: "bengt",
      body: (c) => [
        { text: "Handläggaren har en mapp och en kopp te. Hon frågar vad Bengt själv tänker." },
        {
          text: "Innan han hinner svara säger Viktor, ur telefonen mitt på bordet, det om hallgolvet i juli. Bengt bad honom att inte göra det. Han hör sin egen röst säga ”det var ingenting”, och den låter som hans pappas.",
        },
        ...(c.flag("h1_mote") === "pappa_forst"
          ? [{ text: "Barnen säger ingenting. De väntar. Bengt tar fram kuvertet." }]
          : []),
        ...(c.flag("h1_mote") === "plan"
          ? [
              {
                text: "Innan Bengt hinner svara börjar ett av barnen läsa upp en plan. Spisvakt. Hemtjänst på kvällen. En provperiod.",
              },
            ]
          : []),
        ...(c.flag("h1_mote") === "lena"
          ? [{ text: "Handläggaren ställer frågorna. Barnen sitter tysta, som om de var på besök." }]
          : []),
      ],
      choices: [
        {
          id: "rad",
          label: "Säg att du är rädd att bränna ner huset, och att du vill bo kvar",
          resolve: () => ({ effects: [{ t: "set", k: "pb1_beslut", v: "vardighet" }], next: "PB1.slut" }),
        },
        {
          id: "ja",
          label: "Säg ja till det som föreslås. Det är enklast så.",
          resolve: () => ({ effects: [{ t: "set", k: "pb1_beslut", v: "punkt" }], next: "PB1.slut" }),
        },
      ],
    },
    {
      id: "PB1.slut",
      case: "PB1",
      title: "Efteråt",
      mode: "ovning",
      perspective: "bengt",
      body: (c) => [
        ...(c.flag("pb1_beslut") === "vardighet"
          ? [
              {
                text: "Det blev en spisvakt och hemtjänst på kvällarna. Det var hans förslag, nästan exakt. På kvällen ringer han Anna och berättar om sin pappa, som han aldrig har gjort förut.",
              },
            ]
          : []),
        ...(c.flag("pb1_beslut") === "punkt"
          ? [
              {
                text: "Det blev en spisvakt och hemtjänst på kvällarna. Bengt säger att det är bra. När alla har åkt tar han ned lapparna från kylskåpet. Han sitter vid köksbordet med dem framför sig, mellan händerna.",
              },
            ]
          : []),
        {
          kind: "efterord" as const,
          text: "Om Bengt fick tala först berodde på om någon frågade honom innan de bestämde. Vad hade han behövt för att säga det han skrev på kuvertet?",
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

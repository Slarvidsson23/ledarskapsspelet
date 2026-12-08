// Genererad från packages/content/fall/jonnas-tisdag.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_jonnas_tisdag: FallFil = {
  info: {
    id: "PJ1",
    title: "Jonnas tisdag",
    arena: "idrott",
    ansvar: "medarbetare",
    uppdrag:
      "Dagarna efter Nivågrupperna, ur Jonnas ögon. Nitton år, den yngsta ledaren, och Henrik var hennes tränare. Inga betyg.",
  },
  quest: undefined,
  facts: {},
  characters: {},
  start: false,
  offer: {
    id: "o-PJ1",
    scene: "PJ1.start",
    kind: "perspektiv",
    skill: "",
    crits: [],
    label: "Perspektiv: Jonnas tisdag",
    efter: "I1",
  },
  scenes: [
    {
      id: "PJ1.start",
      case: "PJ1",
      title: "Tisdag",
      mode: "ovning",
      setClock: 2550,
      freshCase: true,
      perspective: "jonna",
      body: (c) => [
        {
          text: "Klubbstugan luktar fortfarande som när hon var nio. Våta skor, kaffe, och något sött från kiosken.",
        },
        ...(c.flag("i1_namn") === "tillsammans"
          ? [
              {
                text: "Henrik har två koppar framme när hon kommer. ”Du tar listorna, jag tar testprotokollen.” Han säger det som till en kollega.",
              },
            ]
          : []),
        ...(c.flag("i1_namn") === "inget"
          ? [
              {
                text: "Henrik sitter ensam med testprotokollen. Han nickar när hon går förbi. Han vet inte att det var hon som såg felet.",
              },
            ]
          : []),
        ...(c.flag("i1_namn") === "pekat"
          ? [{ text: "Henrik ställer konerna i ordning och tittar inte upp när hon kommer in." }]
          : []),
        ...(c.flag("i1_namn") === "vagt"
          ? [{ text: "Listorna sitter uppe på anslagstavlan. Alvas namn står under grupp 3." }]
          : []),
        ...(c.flag("i1_namn") === "chatt"
          ? [{ text: "Två tränare säger hej lite för hjärtligt. En av dem säger ”modigt” och blinkar." }]
          : []),
        ...(c.flag("i1_namn") === "mote"
          ? [
              {
                text: "Två tränare säger hej lite för hjärtligt. I morgon ska det tas upp på mötet, och alla verkar redan veta varför.",
              },
            ]
          : []),
        {
          kind: "tanke" as const,
          text: "Hon vet inte, men hon vet. Noor har ett resultat från testdagen som inte kan stämma. Fyra sekunder på trettio meter.",
        },
      ],
      choices: [
        {
          id: "vidare",
          label: "Titta på Noors resultat",
          resolve: () => ({ next: "PJ1.noor" }),
        },
      ],
    },
    {
      id: "PJ1.noor",
      case: "PJ1",
      title: "Noors resultat",
      mode: "ovning",
      setClock: 2570,
      reflect: "Vad behövde Jonna för att kunna säga emot den som lärde henne allt?",
      perspective: "jonna",
      body: (c) => [
        { text: "Det är Henriks handstil. Fyra komma noll. Det borde vara fem komma noll." },
        ...(c.flag("i1_namn") === "tillsammans"
          ? [
              {
                kind: "tanke" as const,
                text: "Han bad om hennes hjälp. Om hon säger det nu är det för att han bad.",
              },
            ]
          : []),
        ...(c.flag("i1_namn") === "pekat"
          ? [{ kind: "tanke" as const, text: "Han tror redan att hon går bakom ryggen på honom." }]
          : []),
        ...(!(c.flag("i1_namn") === "tillsammans") && !(c.flag("i1_namn") === "pekat")
          ? [
              {
                kind: "tanke" as const,
                text: "Ingen vet att det var hon förra gången. Hon kan låta bli den här gången också.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "saga",
          label: "Säg det till Henrik, direkt och själv",
          resolve: () => ({ effects: [{ t: "set", k: "pj1_beslut", v: "vuxen" }], next: "PJ1.slut" }),
        },
        {
          id: "lata",
          label: "Låt det vara. Det är bara en siffra.",
          resolve: () => ({ effects: [{ t: "set", k: "pj1_beslut", v: "tacksam" }], next: "PJ1.slut" }),
        },
      ],
    },
    {
      id: "PJ1.slut",
      case: "PJ1",
      title: "Efteråt",
      mode: "ovning",
      perspective: "jonna",
      body: (c) => [
        ...(c.flag("pj1_beslut") === "vuxen" && c.flag("i1_namn") === "pekat"
          ? [
              {
                text: "Henrik tittar länge på protokollet. ”Du hade rätt förra gången också.” Det är inte en ursäkt, men det är nära.",
              },
            ]
          : []),
        ...(c.flag("pj1_beslut") === "vuxen" && !(c.flag("i1_namn") === "pekat")
          ? [
              {
                text: "Henrik rättar siffran med sin penna. ”Bra. Vill du ta testdagen i vår? Du ser sånt jag inte ser.” Jonna skriver i ledarchatten senare samma kväll. Ett utropstecken, inte tre.",
              },
            ]
          : []),
        ...(c.flag("pj1_beslut") === "tacksam"
          ? [
              {
                text: "Noor hamnar i grupp 1 och har svårt att hänga med. Jonna ser det varje träning. Hon säger att hon inte vet, men hon vet.",
              },
            ]
          : []),
        {
          kind: "tanke" as const,
          text: "Det här var Jonnas tisdag. Det som gjorde det möjligt att säga emot var att någon tidigare hade frågat henne hur hon ville göra.",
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

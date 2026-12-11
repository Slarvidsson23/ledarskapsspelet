// Genererad från packages/content/fall/rep-analysen.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_rep_analysen: FallFil = {
  info: {
    id: "R2",
    title: "Repetition: Analysen",
    arena: "naringsliv",
    uppdrag: "En kort fråga om ett fall du spelade för ett tag sedan. Inga betyg.",
  },
  quest: undefined,
  facts: {},
  characters: {},
  start: false,
  offer: {
    id: "o-R2",
    scene: "R2.start",
    kind: "repetition",
    skill: "",
    crits: [],
    label: "Repetition: Analysen som blev din",
    efter: "P4",
  },
  scenes: [
    {
      id: "R2.start",
      case: "R2",
      title: "Analysen, en tid senare",
      mode: "ovning",
      cards: ["jamforelse_ratta_presentera"],
      reflect: "Vad var det som avgjorde vilket förslag som hjälpte Karim mest?",
      body: () => [
        { text: "Minns du Karim? Du presenterade hans analys som ”vi”, och han ville prata om det." },
        {
          kind: "tanke" as const,
          text: "Skriv först med egna ord vad som avgjorde. Sedan får du se tre sätt att säga det.",
        },
      ],
      choices: [
        {
          id: "visa",
          label: "Visa alternativen",
          resolve: () => ({ next: "R2.val" }),
        },
        {
          id: "fragade",
          label:
            "Det avgjorde vad Karim själv sa att han ville: att bli rättad i efterhand eller att få presentera nästa gång.",
          hidden: (c) => !c.is("rep_aldrig"),
          resolve: () => ({
            effects: [
              {
                t: "log",
                text: "Ja. Båda förslagen var rimliga, och det han berättade avgjorde vilket som hjälpte honom mest.",
              },
            ],
            next: "R2.slut",
            log: "Du svarade att det Karim själv sa avgjorde.",
          }),
        },
        {
          id: "ratta",
          label: "Det bästa är alltid att rätta vem som gjorde arbetet.",
          hidden: (c) => !c.is("rep_aldrig"),
          resolve: () => ({
            effects: [
              {
                t: "log",
                text: "Inte alltid. Att rätta återställer historien, men om personen vill synas med sitt arbete hjälper det mer att låta henne eller honom presentera själv.",
              },
            ],
            next: "R2.slut",
            log: "Du svarade att det alltid är bäst att rätta.",
          }),
        },
        {
          id: "ursakt",
          label: "Det viktigaste var att be om ursäkt. Resten löser sig.",
          hidden: (c) => !c.is("rep_aldrig"),
          resolve: () => ({
            effects: [
              {
                t: "log",
                text: "En ursäkt som säger vad du gjorde är början. Men utan en uppföljning som hålls blir den lätt bara ord.",
              },
            ],
            next: "R2.slut",
            log: "Du svarade att ursäkten var det viktigaste.",
          }),
        },
      ],
    },
    {
      id: "R2.val",
      case: "R2",
      title: "Vad som avgjorde",
      mode: "ovning",
      body: () => [{ text: "Vilket ligger närmast det du skrev?" }],
      choices: [
        {
          id: "fragade",
          label:
            "Det avgjorde vad Karim själv sa att han ville: att bli rättad i efterhand eller att få presentera nästa gång.",
          resolve: () => ({
            effects: [
              {
                t: "log",
                text: "Ja. Båda förslagen var rimliga, och det han berättade avgjorde vilket som hjälpte honom mest.",
              },
            ],
            next: "R2.ny",
            log: "Du svarade att det Karim själv sa avgjorde.",
          }),
        },
        {
          id: "ratta",
          label: "Det bästa är alltid att rätta vem som gjorde arbetet.",
          resolve: () => ({
            effects: [
              {
                t: "log",
                text: "Inte alltid. Att rätta återställer historien, men om personen vill synas med sitt arbete hjälper det mer att låta henne eller honom presentera själv.",
              },
            ],
            next: "R2.ny",
            log: "Du svarade att det alltid är bäst att rätta.",
          }),
        },
        {
          id: "ursakt",
          label: "Det viktigaste var att be om ursäkt. Resten löser sig.",
          resolve: () => ({
            effects: [
              {
                t: "log",
                text: "En ursäkt som säger vad du gjorde är början. Men utan en uppföljning som hålls blir den lätt bara ord.",
              },
            ],
            next: "R2.ny",
            log: "Du svarade att ursäkten var det viktigaste.",
          }),
        },
      ],
    },
    {
      id: "R2.ny",
      case: "R2",
      title: "Ett annat läge",
      mode: "ovning",
      body: () => [
        {
          text: "Ett halvår senare presenterar du ett projekt där Lisa gjorde det mesta av analysen. Hon säger i förbifarten att hon helst slipper stå framför ledningen.",
        },
      ],
      choices: [
        {
          id: "fraga",
          label: "Fråga Lisa hur hon vill bli nämnd, och sätt hennes namn på analysen i bilderna om hon vill",
          resolve: () => ({
            effects: [{ t: "set", k: "r2_ny", v: "fraga" }],
            next: "R2.slut",
            log: "I det nya läget frågade du Lisa hur hon ville bli nämnd.",
          }),
        },
        {
          id: "presentera",
          label: "Låt Lisa presentera sin del, som Karim fick göra",
          resolve: () => ({
            effects: [{ t: "set", k: "r2_ny", v: "presentera" }],
            next: "R2.slut",
            log: "I det nya läget lät du Lisa presentera.",
          }),
        },
      ],
    },
    {
      id: "R2.slut",
      case: "R2",
      title: "Efteråt",
      mode: "ovning",
      body: (c) => [
        ...(c.flag("r2_ny") === "fraga"
          ? [
              {
                text: "Ja. Karim ville synas, Lisa vill inte stå framme. Det de själva vill avgör, och du fick veta det genom att fråga.",
              },
            ]
          : []),
        ...(c.flag("r2_ny") === "presentera"
          ? [
              {
                text: "Karim ville presentera. Lisa har sagt att hon helst slipper. Det som hjälpte honom kan vara det hon mest vill undvika.",
              },
            ]
          : []),
        {
          kind: "tanke" as const,
          text: "Att lyssna är inte bara artigt. Det är så du får veta vilket förslag som faktiskt hjälper.",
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

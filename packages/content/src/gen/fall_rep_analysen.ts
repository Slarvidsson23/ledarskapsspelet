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
      body: () => [
        { text: "Minns du Karim? Du presenterade hans analys som ”vi”, och han ville prata om det." },
      ],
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
            next: "R2.slut",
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
            next: "R2.slut",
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
            next: "R2.slut",
            log: "Du svarade att ursäkten var det viktigaste.",
          }),
        },
      ],
    },
    {
      id: "R2.slut",
      case: "R2",
      title: "Efteråt",
      mode: "ovning",
      body: () => [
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

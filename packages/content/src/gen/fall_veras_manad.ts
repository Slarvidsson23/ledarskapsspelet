// Genererad från packages/content/fall/veras-manad.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_veras_manad: FallFil = {
  info: {
    id: "PV1",
    title: "Veras första månad",
    arena: "naringsliv",
    ansvar: "medarbetare",
    uppdrag:
      "Samma höst som i Ett halvår senare, ur Veras ögon. Ny, duktig och ensam på kvällarna. Inga betyg.",
  },
  quest: undefined,
  facts: {},
  characters: {},
  start: false,
  offer: {
    id: "o-PV1",
    scene: "PV1.start",
    kind: "perspektiv",
    skill: "",
    crits: [],
    label: "Perspektiv: Veras första månad",
    efter: "L1",
  },
  scenes: [
    {
      id: "PV1.start",
      case: "PV1",
      title: "Andra veckan",
      mode: "ovning",
      setClock: 256070,
      freshCase: true,
      perspective: "vera",
      body: () => [
        {
          text: "Kontoret är tomt sedan sex. Vera har läst introduktionsdokumentet två gånger. Det står ingenting om vad man gör när siffrorna ser konstiga ut.",
        },
        { text: "Novembersiffrorna ser konstiga ut." },
        {
          kind: "tanke" as const,
          text: "Alla andra vet säkert hur man gör. Det är bara jag som inte har fått veta.",
        },
        {
          text: "Hon googlar ”avvikelse rapport rutin” och hittar ingenting om hur man gör på lagret i Kvarnbacka.",
        },
      ],
      choices: [
        {
          id: "skriv_sjalv",
          label: "Skriv en anteckning till dig själv och ta det i morgon",
          resolve: () => ({ effects: [{ t: "set", k: "pv1_lapp", v: true }], next: "PV1.fragan" }),
        },
        {
          id: "fraga_nagon",
          label: "Skriv till någon i gruppchatten, trots att det är kväll",
          resolve: () => ({ effects: [{ t: "set", k: "pv1_fragade", v: true }], next: "PV1.fragan" }),
        },
      ],
    },
    {
      id: "PV1.fragan",
      case: "PV1",
      title: "Någon frågar",
      mode: "ovning",
      setClock: 276245,
      perspective: "vera",
      body: (c) => [
        ...(c.is("pv1_fragade")
          ? [
              {
                text: "Ingen svarade i gruppchatten den kvällen. På morgonen hade någon reagerat med en tumme.",
              },
            ]
          : []),
        ...(c.is("pv1_lapp")
          ? [{ text: "Anteckningen ligger kvar i hennes block. Hon har glömt vad den gällde." }]
          : []),
        ...(c.knows("du", "l1_orsak")
          ? [
              {
                text: "Två veckor senare frågar samordnaren henne hur hon gör när något ser konstigt ut. Vera säger ”självklart” av gammal vana, och sedan, för första gången, ”jag vet faktiskt inte”.",
              },
            ]
          : []),
        ...(!c.knows("du", "l1_orsak")
          ? [{ text: "Ingen frågar henne något. Hon antar att det betyder att hon gör rätt." }]
          : []),
      ],
      choices: [
        {
          id: "vidare",
          label: "Fortsätt",
          resolve: () => ({ next: "PV1.slut" }),
        },
      ],
    },
    {
      id: "PV1.slut",
      case: "PV1",
      title: "Det som kom efter",
      mode: "ovning",
      reflect: "Vad behövde Vera, som hon inte kunde be om?",
      perspective: "vera",
      body: (c) => [
        ...(c.knows("du", "l1_orsak") && c.is("l1_agarskap_vera")
          ? [
              {
                text: "Vera visar listan för nästa person som börjar, en kille som heter Hampus. Hon säger: ”Ingen visade mig. Så nu gör jag det.” Hon skriver introduktionen hon själv saknade.",
              },
            ]
          : []),
        ...(!c.knows("du", "l1_orsak")
          ? [
              {
                text: "Vera stannar till åtta varje kväll i tre månader till. Sedan söker hon ett annat jobb.",
              },
            ]
          : []),
        ...(c.knows("du", "l1_orsak") && !c.is("l1_agarskap_vera")
          ? [
              {
                text: "Vera vet nu att listan finns. Hon skriver i den ibland. Ingen frågar henne vad som skulle göra den bättre.",
              },
            ]
          : []),
        {
          kind: "efterord" as const,
          text: "Det som för Vera skilde ett ”självklart” från ett ”jag vet faktiskt inte” var att någon frågade.",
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

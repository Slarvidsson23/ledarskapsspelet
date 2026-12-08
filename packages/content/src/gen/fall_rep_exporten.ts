// Genererad från packages/content/fall/rep-exporten.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_rep_exporten: FallFil = {
  info: {
    id: "R1",
    title: "Repetition: Exporten",
    arena: "naringsliv",
    uppdrag: "En kort fråga om ett fall du spelade för ett tag sedan. Inga betyg.",
  },
  quest: undefined,
  facts: {},
  characters: {},
  start: false,
  offer: {
    id: "o-R1",
    scene: "R1.start",
    kind: "repetition",
    skill: "",
    crits: [],
    label: "Repetition: Exporten klockan 14.00",
    efter: "P1",
  },
  scenes: [
    {
      id: "R1.start",
      case: "R1",
      title: "Exporten, en tid senare",
      mode: "ovning",
      cards: ["jamforelse_vanta_eskalera"],
      body: () => [
        {
          text: "Minns du exporten klockan 14.00? Jonas såg att norska kunder kom med i den svenska listan, fem minuter innan den publicerades. Han ville själv visa felet.",
        },
        {
          kind: "tanke" as const,
          text: "I Leveransen på fredag ville Samira vänta och kontrollera först. Här var läget ett annat.",
        },
      ],
      choices: [
        {
          id: "tid",
          label:
            "Det var fem minuter kvar, så det gick inte att vänta på en kontroll. Och Jonas ville visa själv, så det var rätt att nämna honom.",
          resolve: () => ({
            effects: [
              {
                t: "log",
                text: "Ja. Tiden avgjorde att frågan måste vidare direkt, och det Jonas själv ville avgjorde hur han skulle nämnas.",
              },
            ],
            next: "R1.slut",
            log: "Du svarade att tiden och Jonas egen önskan avgjorde.",
          }),
        },
        {
          id: "alltid",
          label: "Man ska alltid nämna den som har sett felet.",
          resolve: () => ({
            effects: [
              {
                t: "log",
                text: "Inte alltid. Samira ville inte bli nämnd innan hon kontrollerat. Det är vad personen själv vill som avgör.",
              },
            ],
            next: "R1.slut",
            log: "Du svarade att man alltid ska nämna den som sett felet.",
          }),
        },
        {
          id: "aldrig",
          label: "Man ska aldrig nämna den som har sett felet, för att skydda personen.",
          resolve: () => ({
            effects: [
              {
                t: "log",
                text: "Inte alltid. Jonas ville visa själv, och Nadia behövde veta att det fanns någon som kunde förklara.",
              },
            ],
            next: "R1.slut",
            log: "Du svarade att man aldrig ska nämna den som sett felet.",
          }),
        },
      ],
    },
    {
      id: "R1.slut",
      case: "R1",
      title: "Efteråt",
      mode: "ovning",
      body: () => [
        {
          kind: "tanke" as const,
          text: "Samma handling kan vara klok i ett läge och fel i ett annat. Det som avgör är villkoren: tiden, vad som går att ändra efteråt och vad personen själv vill.",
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

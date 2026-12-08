// Genererad från packages/content/fall/samiras-torsdag.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_samiras_torsdag: FallFil = {
  info: {
    id: "PS1",
    title: "Samiras torsdag",
    arena: "naringsliv",
    ansvar: "medarbetare",
    uppdrag:
      "Samma torsdag, ur Samiras ögon. Det du gjorde i kapitlet avgör vad hon får uppleva. Inga betyg.",
  },
  quest: undefined,
  facts: {
    ps1_marie:
      "Marie var den enda på Samiras förra jobb som fortsatte att äta lunch med henne efter bokslutet.",
  },
  characters: {},
  start: false,
  offer: {
    id: "o-PS1",
    scene: "PS1.start",
    kind: "perspektiv",
    skill: "",
    crits: [],
    label: "Perspektiv: Samiras torsdag",
    efter: "S1",
  },
  scenes: [
    {
      id: "PS1.start",
      case: "PS1",
      title: "Två flikar",
      mode: "ovning",
      setClock: 5180,
      freshCase: true,
      reflect: "Vad är det Samira egentligen är rädd för?",
      perspective: "samira",
      body: () => [
        {
          text: "Oktober ser konstigt ut. Samira har haft siffrorna uppe i tjugo minuter och vet redan vad hon ser, men hon låtsas att hon inte gör det.",
        },
        {
          text: "Volymerna är nästan dubbelt så höga som i september. Antalet leveranser är detsamma. Kostnaden per enhet sjunker. Det är för vackert, och vackra siffror brukar vara fel.",
        },
        { kind: "tanke" as const, text: "Det är säkert inget. Det är säkert jag." },
        { text: "Hon har en penna i handen. Hon har inte skrivit något med den på hela dagen." },
        {
          kind: "tanke" as const,
          text: "På förra jobbet var siffrorna också vackra. Hon hade rätt den gången också. Sedan åt hon lunch ensam i ett halvår.",
        },
        { text: "Om fyrtio minuter går rapporten till Hallbergs." },
      ],
      choices: [
        {
          id: "ga",
          label: "Rulla fram stolen till samordnarens skrivbord innan du hinner ångra dig",
          resolve: () => ({ next: "PS1.mitt" }),
        },
        {
          id: "rakna",
          label: "Räkna en tredje gång först. Bara för att vara säker.",
          resolve: () => ({ effects: [{ t: "set", k: "ps1_raknade", v: true }], next: "PS1.mitt" }),
        },
      ],
    },
    {
      id: "PS1.mitt",
      case: "PS1",
      title: "Det som hände sedan",
      mode: "ovning",
      setClock: 5230,
      perspective: "samira",
      body: (c) => [
        ...(c.is("ps1_raknade")
          ? [
              {
                text: "Den tredje räkningen gav samma svar som de två första. Det tog åtta minuter hon inte hade. Hon gick ändå.",
              },
            ]
          : []),
        ...(c.is("fragat_samira")
          ? [
              {
                text: "Samordnaren frågade hur hon ville ha det. Samira visste inte vad hon skulle svara, för ingen hade frågat henne det förut. Hon sa att hon ville vänta med sitt namn. Det kändes som att be om för mycket.",
              },
            ]
          : []),
        ...(c.is("kollat_med_samira")
          ? [
              {
                text: "De satt tillsammans med hennes två flikar. När samordnaren sa ”exakt dubbelt” högt, som en bekräftelse och inte en fråga, släppte något i hennes axlar.",
              },
            ]
          : []),
        ...(c.is("samira_namngiven")
          ? [
              {
                text: "På avstämningen sa Erik det inför alla, sakligt, som en punkt på dagordningen. ”Samira tycker att oktobersiffrorna i Hallbergsrapporten är fel.” Sex ansikten vändes mot henne. Hon höll pennan med båda händerna. Hon hörde inte vad hon själv svarade. Hon hörde bara förra jobbets tystnad, den som kom efteråt.",
              },
            ]
          : []),
        ...(c.is("kalla_samira_lin") && !c.is("samira_namngiven")
          ? [
              {
                text: "Hon såg Lin läsa något i telefonen och sedan titta ut genom glasväggen, rakt mot henne. ”Samira? Den nya?” Samira vände sig mot skärmen och låtsades skriva.",
              },
            ]
          : []),
        ...(c.is("fel_bekraftat")
          ? [
              {
                text: "Erik körde sin fråga mot källtabellerna. ”Den är dubbel. Hela oktober.” Hon hade rätt. Det borde ha känts bättre än det gjorde.",
              },
            ]
          : []),
        ...(c.is("rapport_skickad")
          ? [
              {
                text: "Klockan 15.00 såg hon rapporten gå. Hon sa ingenting. Hon tänkte att någon annan säkert hade sett samma sak och bedömt att det var okej.",
              },
            ]
          : []),
        ...(c.is("samira_erkand")
          ? [
              {
                text: "Senare sa samordnaren till Lin att det var Samira som hade sett felet. Kontrollerat, i lugn och ro, inte inför sex ansikten. Samira låtsades att hon inte hörde. Hon hörde.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "vidare",
          label: "Gå hem",
          resolve: () => ({ next: "PS1.kvall" }),
        },
      ],
    },
    {
      id: "PS1.kvall",
      case: "PS1",
      title: "Torsdag kväll",
      mode: "ovning",
      setClock: 5620,
      reflect: "Vilket beslut fattade Samira i kväll, och vad i din torsdag ledde dit?",
      perspective: "samira",
      body: (c) => [
        {
          text: "Köket är tyst. Samira sitter med telefonen och ett nytt meddelande till Marie, den enda från förra jobbet som fortfarande hör av sig.",
        },
        ...(c.is("samira_namngiven")
          ? [{ kind: "tanke" as const, text: "Det hände igen. Inte lika illa. Men det hände." }]
          : []),
        ...(c.is("samira_erkand") && !c.is("samira_namngiven")
          ? [
              {
                kind: "tanke" as const,
                text: "Någon sa hennes namn när det var säkert att säga det. Hon vet inte vad hon ska göra med den känslan.",
              },
            ]
          : []),
        ...(c.is("rapport_skickad")
          ? [
              {
                kind: "tanke" as const,
                text: "Hallbergs har fått en rapport med fel i. Hon visste. Hon sa ingenting.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "skriv_bra",
          label: "Skriv till Marie: ”Jag sa något i dag. Det gick bra.”",
          when: (c) => !c.is("samira_namngiven") && !c.is("rapport_skickad"),
          resolve: () => ({ effects: [{ t: "set", k: "ps1_beslut", v: "rosten" }], next: "PS1.slut" }),
        },
        {
          id: "skriv_igen",
          label: "Skriv till Marie: ”Det hände igen.”",
          when: (c) => c.is("samira_namngiven"),
          resolve: () => ({ effects: [{ t: "set", k: "ps1_beslut", v: "tystnaden" }], next: "PS1.slut" }),
        },
        {
          id: "tyst",
          label: "Radera meddelandet och lova dig själv att vara tyst nästa gång",
          resolve: () => ({ effects: [{ t: "set", k: "ps1_beslut", v: "tystnaden" }], next: "PS1.slut" }),
        },
        {
          id: "mandag",
          label: "Bestäm dig för att ta upp det på måndagsmötet, vad som än händer",
          resolve: () => ({ effects: [{ t: "set", k: "ps1_beslut", v: "rosten" }], next: "PS1.slut" }),
        },
      ],
    },
    {
      id: "PS1.slut",
      case: "PS1",
      title: "Det som kom efter",
      mode: "ovning",
      perspective: "samira",
      body: (c) => [
        ...(c.flag("ps1_beslut") === "rosten"
          ? [
              {
                text: "På måndagen tar Samira upp oktoberfelet på mötet. Hon har skrivit tre punkter i förväg. Hon läser dem från telefonen och tittar inte upp förrän hon är klar. Ingen skrattar. Lin säger ”bra”.",
              },
            ]
          : []),
        ...(c.flag("ps1_beslut") === "tystnaden"
          ? [
              {
                text: "Nästa avvikelse hittar Samira tre veckor senare. Hon skriver ner den i ett eget dokument, med datum, och stänger det. Hon vill vara säker först.",
              },
            ]
          : []),
        {
          kind: "tanke" as const,
          text: "Det här var Samiras torsdag. Hennes beslut i kväll var hennes, men det var din torsdag som gav henne något att bygga det på.",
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

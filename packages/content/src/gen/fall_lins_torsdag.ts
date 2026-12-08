// Genererad från packages/content/fall/lins-torsdag.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_lins_torsdag: FallFil = {
  info: {
    id: "PL1",
    title: "Lins torsdag",
    arena: "naringsliv",
    ansvar: "chef",
    uppdrag:
      "Samma torsdag, ur Lins ögon. Hon äger beslutet och bär något ingen i gruppen vet om. Inga betyg.",
  },
  quest: undefined,
  facts: {
    pl1_vd:
      "Vd:n skrev i morse: ”Hallbergs är en tredjedel av omsättningen. Om leveransen inte håller tittar vi på att lägga ut den.”",
  },
  characters: {},
  start: false,
  offer: {
    id: "o-PL1",
    scene: "PL1.start",
    kind: "perspektiv",
    skill: "",
    crits: [],
    label: "Perspektiv: Lins torsdag",
    efter: "S1",
  },
  scenes: [
    {
      id: "PL1.start",
      case: "PL1",
      title: "Telefonen",
      mode: "ovning",
      setClock: 5195,
      freshCase: true,
      perspective: "lin",
      body: () => [
        {
          text: "Ingrid Sandberg på Hallbergs har ringt för tredje gången den här veckan. Lin har rapporten uppe på skärmen och telefonen mot örat och svarar ”absolut” på saker hon inte hunnit höra.",
        },
        {
          text: "Bakom glasväggen sitter gruppen. Hon ser dem hela tiden. Hon har gjort det sedan hennes förra grupp tappade en kund medan hon var föräldraledig och ingen sa något förrän det var för sent.",
        },
        {
          kind: "notis" as const,
          text: "Vd:n, 08.12: ”Hallbergs är en tredjedel av omsättningen. Om leveransen inte håller tittar vi på att lägga ut den.”",
        },
        {
          kind: "tanke" as const,
          text: "Klockan tre trycker jag på skicka. Det är mitt jobb att det håller.",
        },
      ],
      choices: [
        {
          id: "vidare",
          label: "Lägg på och läs det som kommit in",
          resolve: () => ({ next: "PL1.besked" }),
        },
      ],
    },
    {
      id: "PL1.besked",
      case: "PL1",
      title: "Det som kom fram till henne",
      mode: "ovning",
      setClock: 5225,
      perspective: "lin",
      body: (c) => [
        ...(c.is("lin_pausat") && !c.is("rapport_skickad")
          ? [
              {
                text: "Ett meddelande från samordnaren, före tre. Kort och med ett förslag. Lin läste det två gånger, inte för att det var oklart utan för att det var så sällsynt. Någon hade tänkt ett steg längre än hon.",
              },
            ]
          : []),
        ...(c.is("lin_pausat") && c.is("kalla_samira_lin")
          ? [
              {
                text: "Det stod ett namn i meddelandet. Samira, den nya. Lin noterade det och tänkte, inte för första gången, att hon inte vet hur gruppen pratar om varandra när hon inte är där.",
              },
            ]
          : []),
        ...(c.is("samira_namngiven")
          ? [
              {
                text: "Hon fick höra det på avstämningen, inför alla. Det kändes som att få veta något sist i sitt eget hus.",
              },
            ]
          : []),
        ...(c.is("rapport_skickad")
          ? [
              {
                text: "Klockan 15.00 tryckte hon på skicka. Ingen hade sagt något. Fyrtio minuter senare såg hon samordnarens ansikte genom glasväggen och förstod att någon hade vetat.",
              },
            ]
          : []),
        ...(c.is("rattelse")
          ? [
              {
                text: "I kväll ska en rättelse till Hallbergs. Hon skriver den själv. Ingrid kommer att vara formell i mejlet och direkt i telefon.",
              },
            ]
          : []),
        {
          kind: "tanke" as const,
          text: "Det spelar ingen roll hur det gick. Det som spelar roll är om jag kan lita på att jag får veta.",
        },
      ],
      choices: [
        {
          id: "vidare",
          label: "Gå hem och svara vd:n",
          resolve: () => ({ next: "PL1.kvall" }),
        },
      ],
    },
    {
      id: "PL1.kvall",
      case: "PL1",
      title: "Svaret till vd:n",
      mode: "ovning",
      setClock: 5655,
      reflect: "Vad avgjorde om Lin kunde släppa taget eller höll hårdare?",
      perspective: "lin",
      body: () => [
        { text: "Vd:ns meddelande ligger obesvarat sedan i morse. Lin sitter i soffan med datorn i knät." },
      ],
      choices: [
        {
          id: "gruppen",
          label:
            "Skriv: ”Gruppen fångade ett fel i tid i dag. Leveransen håller. Jag vill ge dem mer mandat, inte mindre.”",
          when: (c) => c.is("lin_pausat") && !c.is("rapport_skickad"),
          resolve: () => ({ effects: [{ t: "set", k: "pl1_beslut", v: "slappa" }], next: "PL1.slut" }),
        },
        {
          id: "kontroll",
          label: "Skriv: ”Jag inför en kontroll: inget går till kund utan att jag har sett underlaget.”",
          resolve: () => ({ effects: [{ t: "set", k: "pl1_beslut", v: "kontroll" }], next: "PL1.slut" }),
        },
        {
          id: "vanta",
          label: "Stäng datorn. Svara i morgon.",
          resolve: () => ({ effects: [{ t: "set", k: "pl1_beslut", v: "kontroll" }], next: "PL1.slut" }),
        },
      ],
    },
    {
      id: "PL1.slut",
      case: "PL1",
      title: "Det som kom efter",
      mode: "ovning",
      perspective: "lin",
      body: (c) => [
        ...(c.flag("pl1_beslut") === "slappa"
          ? [
              {
                text: "Två månader senare fångar gruppen ett fel medan Lin är på kundmöte. Hon får veta det i ett meddelande med ett förslag och ett ”vi har redan pausat”. Hon går hem i tid den kvällen. Det har inte hänt på ett år.",
              },
            ]
          : []),
        ...(c.flag("pl1_beslut") === "kontroll"
          ? [
              {
                text: "Under resten av kvartalet går allt via Lin. Hon hinner inte läsa allt. Gruppen slutar föreslå saker och väntar i stället på besked.",
              },
            ]
          : []),
        {
          kind: "tanke" as const,
          text: "Det här var Lins torsdag. Det hon kan släppa beror på vad hon får veta, och när.",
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

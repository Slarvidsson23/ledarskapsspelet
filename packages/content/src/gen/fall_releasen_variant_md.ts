// Genererad från packages/content/fall/releasen.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_releasen_variant_md: FallFil = {
  info: {
    id: "V46",
    title: "Releasen på fredag",
    arena: "naringsliv",
    ansvar: "samordnare",
    karna: "gruppbeslutet",
    uppdrag:
      "Du är releaseansvarig. Klockan två ska ni bestämma om den nya versionen av betalappen går ut i dag, som utlovat till kunderna.",
  },
  quest: undefined,
  facts: {
    v46_bitar:
      "Driften säger att servrarna klarar lasten. Supporten säger att tre stora kunder väntar på en funktion i releasen.",
    v46_avgorande:
      "Ylva såg i natt att betalningar i euro avrundas fel i en av tio körningar. Hon har skrivit det i ett ärende som ingen läst.",
    v46_dok:
      "Underlag: Releasechecklistan | Automatiska tester: gröna. ¶ Prestandatest: godkänt. ¶ Manuella tester: betalflödet, testat av Y. Tran i natt. Status: ”se ärende”. ¶ Kunderna har fått besked: fredag.",
  },
  characters: {
    bjorn: {
      id: "bjorn",
      name: "Björn Kvist",
      role: "teknisk chef",
      mandate: "Beslutar om releaser tillsammans med releaseansvarig. Har lovat kunderna fredag.",
    },
    ylva_t: {
      id: "ylva_t",
      name: "Ylva Tran",
      role: "testare, praktikant",
      mandate: "Har varit på företaget i sex veckor. Testade betalflödet i natt.",
    },
  },
  start: false,
  offer: {
    id: "o-V46",
    scene: "V46.start",
    kind: "prov",
    skill: "F12",
    crits: ["D1", "D2", "D3"],
    label: "Steg C, prov: Releasen på fredag",
    karna: "gruppbeslutet",
  },
  scenes: [
    {
      id: "V46.start",
      case: "V46",
      title: "Klockan två",
      mode: "prov",
      setClock: 107400,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v46_dok" }],
      body: (c) => [
        {
          text: "Mötesrummet har en skärm med en stor grön bock. Björn står vid den. Driften och supporten sitter vid bordet. Ylva sitter längst bort med datorn i knät; hon har varit vaken sedan fem.",
        },
        { who: "bjorn", text: "”Allt är grönt. Vi kör. Några invändningar?”" },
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
          label: "”Ja, vi kör. Testerna är gröna.”",
          detail: "Det är bråttom, och den som bestämt sig har erfarenhet. Alla nickar.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F12",
                crit: "D1",
                level: "ej",
                why: "Ni diskuterade det alla redan vet. Det de andra har med sig fick aldrig komma fram innan beslutet.",
              },
            ],
            next: "V46.tystnaden",
            log: "Du gick med på det som föreslogs.",
          }),
        },
        {
          id: "sjalv",
          label: "”Låt mig gå igenom checklistan och ärendena en gång till först.”",
          detail: "Fem minuter vid datorn. Det som finns i de andras huvuden står inte där.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F12",
                crit: "D1",
                level: "delvis",
                why: "Du letade efter mer, men på egen hand. Det som bara de andra vet finns inte i något dokument.",
              },
            ],
            next: "V46.tystnaden",
            log: "Du letade själv efter mer underlag.",
          }),
        },
        {
          id: "runda",
          label: "”En minut var innan vi bestämmer. Driften, supporten, Ylva.”",
          detail: "Tre minuter som den som bestämt sig inte vill ge.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [
              { t: "learn", who: ["du"], fact: "v46_bitar" },
              { t: "set", k: "v46_runda", v: true },
            ],
            observe: [
              {
                skill: "F12",
                crit: "D1",
                level: "visat",
                why: "Du fick fram det som var och en visste innan gruppen låste sig.",
              },
            ],
            next: "V46.tystnaden",
            log: "Du bad var och en om sin bit.",
          }),
        },
      ],
    },
    {
      id: "V46.tystnaden",
      case: "V46",
      title: "Ylva",
      mode: "prov",
      setClock: 107406,
      body: () => [
        {
          text: "Driften sa servrarna. Supporten sa kunderna. Ylva sa ”det mesta såg bra ut” och tittade på sin skärm.",
        },
        { who: "bjorn", text: "”Bra. Då kör vi?”" },
      ],
      choices: [
        {
          id: "vidare",
          label: "Tacka för synpunkterna och gå vidare till beslutet, eftersom tiden är knapp",
          detail: "Tiden är knapp, och hen hade chansen.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F12",
                crit: "D2",
                level: "ej",
                why: "Du tolkade tystnad som medhåll, från den med lägst status i rummet.",
              },
            ],
            next: "V46.beslut",
            log: "Du gick vidare.",
          }),
        },
        {
          id: "nagon",
          label: "”Någon som har något emot det?”",
          detail: "Alla får en chans till. Den med mest status står mitt i rummet.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F12",
                crit: "D2",
                level: "delvis",
                why: "Du bjöd in invändningar, men till rummet i stort. Den som tvekar mest behövde en fråga riktad till sig.",
              },
            ],
            next: "V46.beslut",
            log: "Du frågade om någon hade invändningar.",
          }),
        },
        {
          id: "riktad",
          label: "”Ylva, du testade betalflödet i natt. Vad är ’det mesta’?”",
          detail: "Hen får frågan inför den med mest status och kan behöva säga emot.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "learn", who: ["du"], fact: "v46_avgorande" },
              { t: "set", k: "v46_avgorande", v: true },
            ],
            observe: [
              {
                skill: "F12",
                crit: "D2",
                level: "visat",
                why: "Du bjöd in tvivel från den med lägst status, med en fråga hen kunde svara på. Då kom det avgörande fram.",
              },
            ],
            next: "V46.beslut",
            log: "Du frågade den tysta direkt.",
          }),
        },
      ],
    },
    {
      id: "V46.beslut",
      case: "V46",
      title: "Beslutet",
      mode: "prov",
      setClock: 107415,
      body: () => [
        {
          text: "Björn tittar på klockan. ”Vi får se under eftermiddagen. Jag har ett kundmöte.” Han går. Supporten frågar vad de ska säga till kunderna.",
        },
      ],
      choices: [
        {
          id: "luddigt",
          label: "”Vi håller releasen öppen och stämmer av klockan tre.”",
          detail: "Det låter flexibelt, och ingen behöver säga emot.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F12",
                crit: "D3",
                level: "ej",
                why: "Mötet slutade utan att det är klart om något beslutats.",
              },
            ],
            next: "V46.slut",
            log: "Du avslutade utan ett tydligt beslut.",
          }),
        },
        {
          id: "ensam",
          label: "”Vi väntar till måndag.” Du skickar ut det direkt.",
          detail: "Tydligt och rimligt. Den du beslutar med är inte med.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F12",
                crit: "D3",
                level: "delvis",
                why: "Beslutet är tydligt, men det fattades utan den som har mandatet tillsammans med dig.",
              },
            ],
            next: "V46.slut",
            log: "Du beslutade själv.",
          }),
        },
        {
          id: "tydligt",
          label:
            "Gå efter Björn till hissen med ett förslag, besluta tillsammans och säg sedan till alla vad som gäller och vem som beslutat",
          detail: "Några minuter till med någon som är sen.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [{ t: "set", k: "v46_beslutat", v: true }],
            observe: [
              {
                skill: "F12",
                crit: "D3",
                level: "visat",
                why: "Du skilde diskussionen från beslutet och fick det fattat av den som beslutar. Alla vet vad som gäller och vem som beslutat.",
              },
            ],
            next: "V46.slut",
            log: "Du fick beslutet fattat och sagt.",
          }),
        },
      ],
    },
    {
      id: "V46.slut",
      case: "V46",
      title: "Måndag",
      mode: "prov",
      setClock: 111420,
      cards: ["kalla_gruppbeslut", "jamforelse_tystnad_medhall"],
      body: (c) => [
        ...(c.is("v46_beslutat") && c.is("v46_avgorande")
          ? [
              {
                text: "Releasen gick ut på måndagen, med avrundningen rättad. Kunderna fick ett mejl på fredagen om varför. Ylvas ärende har en kommentar från Björn: ”Tack.”",
              },
            ]
          : []),
        ...(c.is("v46_beslutat") && !c.is("v46_avgorande")
          ? [{ text: "Releasen gick ut på måndagen. På tisdagen ringer en kund om fel belopp i euro." }]
          : []),
        ...(!c.is("v46_beslutat")
          ? [
              {
                text: "Supporten sa till kunderna att releasen kommer i dag. Driften väntade på besked till sju och gick hem.",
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

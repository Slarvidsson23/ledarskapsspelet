// Genererad från packages/content/fall/badet.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_badet_variant_md: FallFil = {
  info: {
    id: "V48",
    title: "Badet som skulle öppna",
    arena: "offentlig",
    ansvar: "samordnare",
    karna: "gruppbeslutet",
    uppdrag:
      "Du är driftledare på ett badhus. Klockan sex ska ni bestämma om badet öppnar som vanligt efter helgens underhåll.",
  },
  quest: undefined,
  facts: {
    v48_bitar:
      "Tekniken säger att reningsverket är igång igen. Receptionen säger att simklubben har sextio barn bokade klockan sju.",
    v48_avgorande:
      "Oliver fick ett klorvärde under gränsvärdet i djupa bassängen klockan fem. Han tog om provet och fick samma värde. Han har skrivit det i loggboken.",
    v48_dok:
      "Underlag: Driftloggen | Underhåll lör–sön: byte av klorpump. ¶ Tekniken 05.30: ”Rening igång.” ¶ Vattenprov 05.00: se loggbok. ¶ Simklubben: 60 barn kl 07.00.",
  },
  characters: {
    margareta: {
      id: "margareta",
      name: "Margareta Ulf",
      role: "badhuschef",
      mandate: "Beslutar om öppning tillsammans med driftledaren. Har lovat simklubben morgonpasset.",
    },
    oliver: {
      id: "oliver",
      name: "Oliver Hed",
      role: "badvärd, vikarie",
      mandate: "Andra veckan på badhuset. Tog vattenproverna klockan fem.",
    },
  },
  start: false,
  offer: {
    id: "o-V48",
    scene: "V48.start",
    kind: "prov",
    skill: "F12",
    crits: ["D1", "D2", "D3"],
    label: "Steg C, prov: Badet som skulle öppna",
    karna: "gruppbeslutet",
  },
  scenes: [
    {
      id: "V48.start",
      case: "V48",
      title: "Klockan sex",
      mode: "prov",
      setClock: 50760,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v48_dok" }],
      body: (c) => [
        {
          text: "Det luktar klor och kaffe i personalrummet. Margareta har nyckelkortet i handen. Tekniken och receptionen är där. Oliver står vid dörren i badvärdströjan och håller i loggboken.",
        },
        { who: "margareta", text: "”Pumpen är bytt och reningen igång. Vi öppnar. Några frågor?”" },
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
          label: "”Ja, vi öppnar. Tekniken har sagt att det är igång.”",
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
            next: "V48.tystnaden",
            log: "Du gick med på det som föreslogs.",
          }),
        },
        {
          id: "sjalv",
          label: "”Låt mig gå igenom driftloggen först.”",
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
            next: "V48.tystnaden",
            log: "Du letade själv efter mer underlag.",
          }),
        },
        {
          id: "runda",
          label: "”En minut var innan vi bestämmer. Tekniken, receptionen, Oliver.”",
          detail: "Tre minuter som den som bestämt sig inte vill ge.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [
              { t: "learn", who: ["du"], fact: "v48_bitar" },
              { t: "set", k: "v48_runda", v: true },
            ],
            observe: [
              {
                skill: "F12",
                crit: "D1",
                level: "visat",
                why: "Du fick fram det som var och en visste innan gruppen låste sig.",
              },
            ],
            next: "V48.tystnaden",
            log: "Du bad var och en om sin bit.",
          }),
        },
      ],
    },
    {
      id: "V48.tystnaden",
      case: "V48",
      title: "Oliver",
      mode: "prov",
      setClock: 50766,
      body: () => [
        {
          text: "Tekniken sa reningen. Receptionen sa simklubben. Oliver sa ”proverna är tagna” och höll hårdare i loggboken.",
        },
        { who: "margareta", text: "”Bra. Då öppnar vi.”" },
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
            next: "V48.beslut",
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
            next: "V48.beslut",
            log: "Du frågade om någon hade invändningar.",
          }),
        },
        {
          id: "riktad",
          label: "”Oliver, du tog proverna klockan fem. Vad visade de?”",
          detail: "Hen får frågan inför den med mest status och kan behöva säga emot.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "learn", who: ["du"], fact: "v48_avgorande" },
              { t: "set", k: "v48_avgorande", v: true },
            ],
            observe: [
              {
                skill: "F12",
                crit: "D2",
                level: "visat",
                why: "Du bjöd in tvivel från den med lägst status, med en fråga hen kunde svara på. Då kom det avgörande fram.",
              },
            ],
            next: "V48.beslut",
            log: "Du frågade den tysta direkt.",
          }),
        },
      ],
    },
    {
      id: "V48.beslut",
      case: "V48",
      title: "Beslutet",
      mode: "prov",
      setClock: 50775,
      body: () => [
        {
          text: "Margareta tittar på klockan. ”Vi får se hur det ser ut vid sju. Jag ska ringa förvaltningen.” Hon går. Receptionen frågar vad de ska säga till simklubben.",
        },
      ],
      choices: [
        {
          id: "luddigt",
          label: "”Vi håller det öppet och stämmer av igen vid sju.”",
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
            next: "V48.slut",
            log: "Du avslutade utan ett tydligt beslut.",
          }),
        },
        {
          id: "ensam",
          label: "”Djupa bassängen håller stängt.” Du säger det till receptionen direkt.",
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
            next: "V48.slut",
            log: "Du beslutade själv.",
          }),
        },
        {
          id: "tydligt",
          label:
            "Gå efter Margareta med ett förslag, besluta tillsammans och säg sedan till alla vad som gäller och vem som beslutat",
          detail: "Några minuter till med någon som är sen.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [{ t: "set", k: "v48_beslutat", v: true }],
            observe: [
              {
                skill: "F12",
                crit: "D3",
                level: "visat",
                why: "Du skilde diskussionen från beslutet och fick det fattat av den som beslutar. Alla vet vad som gäller och vem som beslutat.",
              },
            ],
            next: "V48.slut",
            log: "Du fick beslutet fattat och sagt.",
          }),
        },
      ],
    },
    {
      id: "V48.slut",
      case: "V48",
      title: "Klockan nio",
      mode: "prov",
      setClock: 50940,
      cards: ["kalla_gruppbeslut", "jamforelse_tystnad_medhall"],
      body: (c) => [
        ...(c.is("v48_beslutat") && c.is("v48_avgorande")
          ? [
              {
                text: "Simklubben tränar i den lilla bassängen. Klockan halv nio är klorvärdet rätt i den djupa, och den öppnar. Margareta har skrivit en rad i loggboken under Olivers: ”Rätt.”",
              },
            ]
          : []),
        ...(c.is("v48_beslutat") && !c.is("v48_avgorande")
          ? [
              {
                text: "Simklubben tränade i den djupa bassängen. Klockan åtta ringer en förälder om ett barn med röda ögon.",
              },
            ]
          : []),
        ...(!c.is("v48_beslutat")
          ? [
              {
                text: "Receptionen släppte in simklubben klockan sju. Tekniken stängde djupa bassängen klockan halv åtta. Sextio barn står i duschen och väntar.",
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

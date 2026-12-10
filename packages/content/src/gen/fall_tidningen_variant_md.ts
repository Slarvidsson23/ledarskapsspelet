// Genererad från packages/content/fall/tidningen.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_tidningen_variant_md: FallFil = {
  info: {
    id: "V51",
    title: "Utrymmet i tidningen",
    arena: "naringsliv",
    ansvar: "chef",
    karna: "malkonflikten",
    uppdrag:
      "Du är nyhetschef på en lokaltidning. I kväll ska morgondagens tidning sättas, och det finns plats för hälften av det redaktionen vill få in.",
  },
  quest: undefined,
  facts: {
    v51_utanfor:
      "Siv säger att kommunens beslut om att stänga biblioteket i Norrby tas på mötet i övermorgon, och att ingen annan bevakar det. Läsarna i Norrby har inga andra nyheter.",
    v51_dok:
      "Underlag: Morgondagens tidning | Plats: 12 sidor (förut 16). ¶ Planerat: 22 sidor. ¶ Annonser: 4 sidor, sålda. ¶ Ordning enligt praxis: det som har bilder och klick först.",
  },
  characters: {
    siv_l: {
      id: "siv_l",
      name: "Siv Lund",
      role: "redigerare",
      mandate: "Sätter tidningen. Har arbetat på tidningen i trettio år.",
    },
    anders: {
      id: "anders",
      name: "Anders Hägg",
      role: "chefredaktör",
      mandate: "Har sista ordet om tidningens innehåll.",
    },
  },
  start: false,
  offer: {
    id: "o-V51",
    scene: "V51.start",
    kind: "prov",
    skill: "F13",
    crits: ["M1", "M2", "M3"],
    label: "Steg C, prov: Utrymmet i tidningen",
    karna: "malkonflikten",
  },
  scenes: [
    {
      id: "V51.start",
      case: "V51",
      title: "Klockan sex",
      mode: "prov",
      setClock: 407160,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v51_dok" }],
      body: (c) => [
        {
          text: "Redaktionen tömmer sig. Siv har sidplanen uppe på den stora skärmen, med alla artiklar som gröna rutor som inte får plats. Hon har satt tidningen i trettio år och har aldrig sett så lite utrymme.",
        },
        { who: "siv_l", text: "”Det går inte in. Vad stryker vi?”" },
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
          id: "bada",
          label: "”Vi kortar allt till hälften. Då får allt plats.”",
          detail: "Ingen blir besviken i dag, och det låter rättvist.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F13",
                crit: "M1",
                level: "ej",
                why: "Det ser ut som att båda målen nås, men inget av dem gör det fullt ut, och det säger lösningen inget om.",
              },
            ],
            next: "V51.vem",
            log: "Du föreslog något som ser ut att ge alla allt.",
          }),
        },
        {
          id: "regel",
          label: "”Vi följer praxis: det som ger mest klick först.”",
          detail: "Det går att försvara inför alla. Det väljer bort någon utan att säga det.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F13",
                crit: "M1",
                level: "delvis",
                why: "Du väljer en tydlig princip, men namnger inte vad som står mot vad.",
              },
            ],
            next: "V51.vem",
            log: "Du föll tillbaka på regeln.",
          }),
        },
        {
          id: "namnge",
          label:
            "”Vi kan inte göra allt ordentligt i morgon. Antingen gör vi hälften väl, eller allt dåligt. Vi måste välja, och säga det.”",
          detail: "Det blir tyst. Det är något ingen vill säga högt.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F13",
                crit: "M1",
                level: "visat",
                why: "Du namngav de mål som står mot varandra. Ingen behöver låtsas att båda går.",
              },
            ],
            next: "V51.vem",
            log: "Du sa vad som står mot vad.",
          }),
        },
      ],
    },
    {
      id: "V51.vem",
      case: "V51",
      title: "Vem som inte syns",
      mode: "prov",
      setClock: 407180,
      body: () => [
        {
          text: "Siv scrollar ner. ”Det är mycket sport och trafik. Och Norrby har inte haft något på två veckor.”",
        },
      ],
      choices: [
        {
          id: "har",
          label: "Räkna på klicken: vad läste folk mest förra veckan?",
          detail: "Det är de som är här och det är dem ni ska ge till.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F13",
                crit: "M2",
                level: "delvis",
                why: "Du räknar på dem som påverkas här och nu. Den som bär en del av kostnaden finns utanför rummet.",
              },
            ],
            next: "V51.avvagning",
            log: "Du räknade på dem som är här.",
          }),
        },
        {
          id: "utanfor",
          label: "Fråga Siv vad som händer i Norrby, och vem som skriver om det annars",
          detail: "Fem minuter av den tid ni har kvar. Svaret kan göra valet svårare.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "learn", who: ["du"], fact: "v51_utanfor" }],
            observe: [
              {
                skill: "F13",
                crit: "M2",
                level: "visat",
                why: "Du tog reda på vem som bär kostnaden utanför rummet.",
              },
            ],
            next: "V51.avvagning",
            log: "Du frågade efter dem som inte är här.",
          }),
        },
        {
          id: "egna",
          label: "Tänk på reportrarna: vems text blir struken, och vem blir besviken?",
          detail: "Det är er kväll, och den blir svår. Ni är också värda att skydda.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F13",
                crit: "M2",
                level: "ej",
                why: "Du ser bara den egna gruppens del. Kostnaden bärs av andra.",
              },
            ],
            next: "V51.avvagning",
            log: "Du tänkte på din egen grupp.",
          }),
        },
      ],
    },
    {
      id: "V51.avvagning",
      case: "V51",
      title: "Chefredaktören",
      mode: "prov",
      setClock: 407205,
      body: (c) => [
        ...(c.knows("du", "v51_utanfor")
          ? [
              {
                kind: "tanke" as const,
                text: "Biblioteket i Norrby beslutas i övermorgon. Ingen annan bevakar det.",
              },
            ]
          : []),
        { who: "anders", text: "”Gör det du tycker är rätt. Jag litar på dig.”" },
      ],
      choices: [
        {
          id: "skjut",
          label: "”Det här är ditt beslut, Anders.”",
          detail: "Det är hens ansvar. Hen har just sagt att hen litar på dig.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F13",
                crit: "M3",
                level: "ej",
                why: "Du sköt valet vidare utan att säga vad du väger eller föreslår.",
              },
            ],
            next: "V51.slut",
            log: "Du sköt beslutet vidare.",
          }),
        },
        {
          id: "lova",
          label: "Ta det som ger mest klick och lova de strukna plats på lördag",
          detail: "Det ger besked. Det lovar något senare som inte finns.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F13",
                crit: "M3",
                level: "delvis",
                why: "Du väljer och ger besked, men lovar något som inte finns. Det du prioriterar bort säger du inte till dem som bär det.",
              },
            ],
            next: "V51.slut",
            log: "Du gav besked och lovade mer senare.",
          }),
        },
        {
          id: "avvag_utanfor",
          label:
            "Ta in biblioteket i Norrby på en helsida och stryk trafiken till notiser. Säg till reportrarna varför, och lägg sporten på nätet",
          detail:
            "Någon kommer att bli besviken, och du avviker från det vanliga utan att den som beslutar sett hur.",
          minutes: 5,
          when: (c) => c.knows("du", "v51_utanfor"),
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "v51_avvagt", v: true }],
            observe: [
              {
                skill: "F13",
                crit: "M3",
                level: "visat",
                why: "Du valde med skäl och sa vad som prioriteras bort och för vem, också för dem som inte är i rummet.",
              },
            ],
            next: "V51.slut",
            log: "Du gjorde en avvägning och sa vad som väljs bort.",
          }),
        },
        {
          id: "avvag",
          label:
            "Prioritera det som inte kan vänta, och lägg resten på nätet. Säg till reportrarna varför innan de går hem",
          detail: "Någon kommer att bli besviken, och du får säga det till dem.",
          minutes: 5,
          when: (c) => !c.knows("du", "v51_utanfor"),
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "v51_avvagt", v: true }],
            observe: [
              {
                skill: "F13",
                crit: "M3",
                level: "visat",
                why: "Du valde med skäl och sa vad som prioriteras bort, till dem som bär det, innan det blev av.",
              },
            ],
            next: "V51.slut",
            log: "Du gjorde en avvägning och sa vad som väljs bort.",
          }),
        },
      ],
    },
    {
      id: "V51.slut",
      case: "V51",
      title: "Fredag",
      mode: "prov",
      setClock: 409500,
      cards: ["kalla_malkonflikt", "jamforelse_alla_avvagning"],
      body: (c) => [
        ...(c.is("v51_avvagt") && c.knows("du", "v51_utanfor")
          ? [
              {
                text: "Fyrtio personer kom till kommunens möte om biblioteket. Två av dem hade tidningen med sig. Beslutet sköts upp en månad.",
              },
            ]
          : []),
        ...(c.is("v51_avvagt") && !c.knows("du", "v51_utanfor")
          ? [
              {
                text: "Tidningen blev tydlig och läsbar. Beslutet om biblioteket i Norrby togs utan att någon skrev om det i förväg.",
              },
            ]
          : []),
        ...(!c.is("v51_avvagt")
          ? [{ text: "Tidningen var full av korta texter. Biblioteket i Norrby nämndes inte." }]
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

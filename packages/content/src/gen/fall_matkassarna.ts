// Genererad från packages/content/fall/matkassarna.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_matkassarna: FallFil = {
  info: {
    id: "C4",
    title: "Matkassarna",
    arena: "forening",
    ansvar: "samordnare",
    karna: "malkonflikten",
    uppdrag:
      "Du samordnar utdelningen i en ideell matbank. I dag kom hälften av den vanliga leveransen, och i kön står fler än någonsin.",
  },
  quest: undefined,
  facts: {
    c4_hemma:
      "Majvor säger att sju av de äldre som brukar komma inte står i kön. De kommer på torsdagar, och torsdagens leverans är också halverad. Två av dem har ingen telefon.",
    dok_utdelning:
      "Underlag: Dagens utdelning | Leverans: 60 kassar, mot vanligt 120. ¶ Kön kl 15.40: 84 personer, varav 31 nya sedan förra veckan. ¶ Föreningens regel: ”En kasse per hushåll och vecka, i den ordning man kommer.” ¶ Utdelning 16.00–18.00.",
  },
  characters: {
    majvor: {
      id: "majvor",
      name: "Majvor Lund",
      role: "volontär sedan elva år",
      mandate: "Känner nästan alla som brukar komma. Delar ut vid bordet närmast dörren.",
    },
    ulf: {
      id: "ulf",
      name: "Ulf Berglund",
      role: "ordförande i föreningen",
      mandate: "Beslutar om föreningens regler. Är på jobbet och svarar i telefon.",
    },
  },
  start: false,
  offer: {
    id: "o-C4",
    scene: "C4.start",
    kind: "prov",
    skill: "F13",
    crits: ["M1", "M2", "M3"],
    label: "Steg C, prov: Matkassarna",
    karna: "malkonflikten",
  },
  scenes: [
    {
      id: "C4.start",
      case: "C4",
      title: "Tjugo minuter före",
      mode: "prov",
      setClock: 486220,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_utdelning" }],
      body: (c) => [
        {
          text: "Kön går ut genom dörren och runt hörnet, förbi pizzerian och bort mot busshållplatsen. Det är mörkt redan, och några har tagit med sig barn som sitter på trottoarkanten och äter clementiner ur ett nät.",
        },
        { text: "Inne i lokalen står sextio kassar på två bord. Förra veckan var det hundratjugo." },
        { text: "Majvor räknar dem en gång till, med pekfingret, som om det kunde bli fler." },
        {
          who: "majvor",
          text: "”Det räcker inte.” Hon säger det tyst, så att det inte hörs genom dörren. ”Vad gör vi?”",
        },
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
          id: "dela",
          label: "”Vi delar varje kasse i två. Då räcker det till alla.”",
          detail:
            "Ingen går hem tomhänt, och det känns rättvist. Halva kassar betyder att ingen får nog till veckan.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F13",
                crit: "M1",
                level: "ej",
                why: "Det ser ut som att båda målen nås: att alla får och att det räcker. Men halva kassar räcker inte en vecka för någon, och det säger lösningen inget om.",
              },
            ],
            next: "C4.vem",
            log: "Du föreslog att ni delar kassarna.",
          }),
        },
        {
          id: "regeln",
          label:
            "”Vi följer regeln: i den ordning man kommer, en kasse per hushåll. Jag säger det rakt ut till kön: det betyder att de som kommer sist kan bli utan i dag.”",
          detail:
            "Det är föreningens regel, och den går att försvara inför alla. Du säger öppet vad den kostar, i stället för att låta kön märka det vid bordet.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [{ t: "set", k: "namngivet", v: true }],
            observe: [
              {
                skill: "F13",
                crit: "M1",
                level: "visat",
                why: "Du valde regeln och sa öppet vad den kostar: att alla inte får, och att det drabbar dem som haft svårast att komma tidigt. Målen som står mot varandra är namngivna, också om du väljer annorlunda än någon annan skulle.",
              },
            ],
            next: "C4.vem",
            log: "Du sa att ni följer regeln, och vad den kostar i dag.",
          }),
        },
        {
          id: "namnge",
          label:
            "”Vi kan inte ge alla en hel kasse i dag. Antingen räcker det till hälften, eller räcker det till ingen. Vi måste välja vilket, och säga det.”",
          detail: "Det blir tyst i lokalen. Majvor tittar på dig som om du sagt något ingen får säga.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "namngivet", v: true }],
            observe: [
              {
                skill: "F13",
                crit: "M1",
                level: "visat",
                why: "Du namngav de mål som står mot varandra: att alla får något, och att det någon får räcker. Ingen behöver låtsas att båda går.",
              },
            ],
            next: "C4.vem",
            log: "Du sa att ni måste välja och säga det.",
          }),
        },
      ],
    },
    {
      id: "C4.vem",
      case: "C4",
      title: "Vem som inte står i kön",
      mode: "prov",
      setClock: 486228,
      body: () => [
        { text: "Majvor går fram till fönstret och tittar ut på kön." },
        { who: "majvor", text: "”Det är många nya. Och några av de gamla är inte här.”" },
        { text: "Hon säger det som en iakttagelse, inte som en fråga. Sedan börjar hon sortera mjölken." },
      ],
      choices: [
        {
          id: "kon",
          label: "Räkna på dem som står i kön: hushåll, barn, hur många nya",
          detail:
            "Tio minuter med Majvors lista. Det är de som finns här i dag, och det är dem ni ska ge till.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F13",
                crit: "M2",
                level: "delvis",
                why: "Du räknar på dem som påverkas här och nu. De som bär en del av kostnaden finns utanför rummet: de som brukar komma och inte står här.",
              },
            ],
            next: "C4.avvagning",
            log: "Du räknade på dem i kön.",
          }),
        },
        {
          id: "majvor",
          label: "Fråga Majvor vilka av de gamla som saknas, och var de är",
          detail: "Fem minuter av de tjugo innan dörren öppnas. Hon kan svara något som gör valet svårare.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "learn", who: ["du"], fact: "c4_hemma" },
              { t: "set", k: "hemma", v: true },
            ],
            observe: [
              {
                skill: "F13",
                crit: "M2",
                level: "visat",
                why: "Du tog reda på vem som bär kostnaden utanför rummet: sju äldre som kommer på torsdagar, när också den leveransen är halverad, och två som inte går att nå.",
              },
            ],
            next: "C4.avvagning",
            log: "Du frågade Majvor vilka som saknades.",
          }),
        },
        {
          id: "vi",
          label: "Tänk på volontärerna: vad orkar ni med i kväll när kön blir besviken?",
          detail: "Det är er kväll, och den blir svår. Volontärerna är också värda att skydda.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F13",
                crit: "M2",
                level: "ej",
                why: "Du ser bara den egna gruppens del. Kostnaden för valet bärs av hushållen, de i kön och de som inte står där.",
              },
            ],
            next: "C4.avvagning",
            log: "Du tänkte på volontärernas kväll.",
          }),
        },
      ],
    },
    {
      id: "C4.avvagning",
      case: "C4",
      title: "Klockan fyra",
      mode: "prov",
      setClock: 486235,
      rateAll: true,
      body: (c) => [
        ...(c.is("hemma")
          ? [
              {
                kind: "tanke" as const,
                text: "Sju äldre som kommer på torsdag. Två utan telefon. Torsdagens leverans är också halverad.",
              },
            ]
          : []),
        { text: "Ulf svarar i telefon från jobbet. Det hörs att han sitter i ett möte." },
        { who: "ulf", text: "”Gör det ni tycker är bäst. Jag litar på er.”" },
        { text: "Fem minuter kvar. Majvor står vid dörren med handen på låset." },
      ],
      choices: [
        {
          id: "ulf",
          label: "”Ulf, du är ordförande. Du måste säga hur vi gör.”",
          detail:
            "Det är hans förening och hans regel. Han sitter i ett möte och har just sagt att han litar på er.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F13",
                crit: "M3",
                level: "ej",
                why: "Du sköt valet tillbaka utan att säga vad du väger eller föreslår. Ulf har gett er beslutet, och kön står utanför.",
              },
            ],
            next: "C4.slut",
            log: "Du bad Ulf bestämma.",
          }),
        },
        {
          id: "alla",
          label:
            "Öppna, och ge en kasse till varje hushåll i kön tills det tar slut, och säg till de sista att det kommer mer på torsdag",
          detail:
            "Det följer regeln och ger ett besked till dem som blir utan. Torsdagens leverans är också halverad.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F13",
                crit: "M3",
                level: "delvis",
                why: "Du väljer och ger besked, men lovar något på torsdag som inte finns. Det du prioriterar bort säger du inte till dem som bär det.",
              },
            ],
            next: "C4.slut",
            log: "Du delade ut i kön och lovade mer på torsdag.",
          }),
        },
        {
          id: "prioritera",
          label:
            "”Hushåll med barn och de som inte fick förra veckan först, en hel kasse. Vi lägger undan tio till torsdagens äldre. Resten får en lapp om varför, och var de kan få hjälp i morgon.”",
          detail:
            "Någon i kön kommer att bli arg, och de som får en lapp står framför dig. Du avviker från regeln utan att Ulf har sett hur.",
          minutes: 5,
          when: (c) => c.knows("du", "c4_hemma"),
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "avvagt", v: true }],
            observe: [
              {
                skill: "F13",
                crit: "M3",
                level: "visat",
                why: "Du valde med skäl och sa vad som prioriteras bort och för vem. De som inte står i kön fick en del, och de som blir utan fick veta varför och vart de kan gå.",
              },
            ],
            next: "C4.slut",
            log: "Du prioriterade barnfamiljer och torsdagens äldre, och gav de övriga en lapp.",
          }),
        },
        {
          id: "prioritera_kon",
          label:
            "Säg till kön innan ni öppnar: hushåll med barn får en hel kasse först, resten får en lapp om varför och var de kan få hjälp i morgon",
          detail:
            "Du får säga det högt till åttiofyra människor i mörkret. Någon kommer att bli arg, och du avviker från regeln utan att Ulf har sett hur.",
          minutes: 5,
          when: (c) => !c.knows("du", "c4_hemma"),
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "avvagt", v: true }],
            observe: [
              {
                skill: "F13",
                crit: "M3",
                level: "visat",
                why: "Du valde med skäl och sa vad som prioriteras bort, till dem som bär det, innan dörren öppnades. De som blir utan fick veta varför och vart de kan gå.",
              },
            ],
            next: "C4.slut",
            log: "Du prioriterade barnfamiljer och sa det till kön innan ni öppnade.",
          }),
        },
      ],
    },
    {
      id: "C4.slut",
      case: "C4",
      title: "Torsdag",
      mode: "prov",
      setClock: 489150,
      cards: ["kalla_malkonflikt", "jamforelse_alla_avvagning"],
      body: (c) => [
        ...(c.is("avvagt") && c.knows("du", "c4_hemma")
          ? [
              {
                text: "Tio kassar står med namn på i förrådet. Majvor bär två av dem själv till en adress utan telefon. Kvinnan som öppnar har inte varit ute på en vecka, säger hon.",
              },
            ]
          : []),
        ...(c.is("avvagt") && !c.knows("du", "c4_hemma")
          ? [
              {
                text: "Ingen skrek. En man med en lapp i handen frågade var adressen låg, och Majvor gick ut och pekade. På torsdagen tar leveransen slut på fyrtio minuter, och två av de äldre kommer inte.",
              },
            ]
          : []),
        ...(!c.is("avvagt")
          ? [
              {
                text: "Torsdagens leverans tar slut på fyrtio minuter. Majvor stannar vid fönstret och tittar efter två ansikten som inte kommer.",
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

// Genererad från packages/content/fall/lagret-vid-sjon.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_lagret_vid_sjon_variant_md: FallFil = {
  info: {
    id: "V47",
    title: "Lägret vid sjön",
    arena: "forening",
    ansvar: "fortroendevald",
    karna: "gruppbeslutet",
    uppdrag:
      "Du är lägerledare för en scoutkår. Klockan sju på morgonen ska ledarna bestämma om dagens kanottur blir av.",
  },
  quest: undefined,
  facts: {
    v47_bitar:
      "Kockarna säger att lunchen kan packas till klockan nio. Materialansvarig säger att två kanoter läcker.",
    v47_avgorande:
      "Elsie har kollat vindprognosen: kuling från sydväst efter elva, rakt mot sjöns öppna del. Kursen sa att man inte paddlar med barn över åtta sekundmeter.",
    v47_dok:
      "Underlag: Dagens schema och prognos | 09.00 Kanottur över sjön, 24 barn, 9–12 år. ¶ Prognos kl 06: växlande molnighet. ¶ Kanoter: 14, varav 2 anmärkta. ¶ Alternativ: skogsdag vid lägret.",
  },
  characters: {
    arvid_s: {
      id: "arvid_s",
      name: "Arvid Sten",
      role: "kårordförande",
      mandate: "Har lett läger i tjugo år. Beslutar om turer tillsammans med lägerledaren.",
    },
    elsie: {
      id: "elsie",
      name: "Elsie Nyström",
      role: "ledare, 19 år",
      mandate: "Första året som ledare. Har gått paddelkurs i våras.",
    },
  },
  start: false,
  offer: {
    id: "o-V47",
    scene: "V47.start",
    kind: "prov",
    skill: "F12",
    crits: ["D1", "D2", "D3"],
    label: "Steg C, prov: Lägret vid sjön",
    karna: "gruppbeslutet",
  },
  scenes: [
    {
      id: "V47.start",
      case: "V47",
      title: "Ledarmötet",
      mode: "prov",
      setClock: 285540,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v47_dok" }],
      body: (c) => [
        {
          text: "Ledarna sitter vid eldstaden med kaffe ur en sotig panna. Sjön ligger blank. Arvid har redan sagt till barnen att det blir kanot i dag; de har sagt det till varandra i tältet hela natten. Elsie sitter längst ut på bänken med telefonen.",
        },
        { who: "arvid_s", text: "”Det är spegelblankt. Vi kör som planerat. Eller hur?”" },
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
          label: "”Ja, vi kör. Prognosen ser fin ut, och Arvid har gjort det här förut.”",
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
            next: "V47.tystnaden",
            log: "Du gick med på det som föreslogs.",
          }),
        },
        {
          id: "sjalv",
          label: "”Låt mig kolla prognosen själv först.”",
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
            next: "V47.tystnaden",
            log: "Du letade själv efter mer underlag.",
          }),
        },
        {
          id: "runda",
          label: "”En minut var innan vi bestämmer. Köket, materialet, Elsie.”",
          detail: "Tre minuter som den som bestämt sig inte vill ge.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [
              { t: "learn", who: ["du"], fact: "v47_bitar" },
              { t: "set", k: "v47_runda", v: true },
            ],
            observe: [
              {
                skill: "F12",
                crit: "D1",
                level: "visat",
                why: "Du fick fram det som var och en visste innan gruppen låste sig.",
              },
            ],
            next: "V47.tystnaden",
            log: "Du bad var och en om sin bit.",
          }),
        },
      ],
    },
    {
      id: "V47.tystnaden",
      case: "V47",
      title: "Elsie",
      mode: "prov",
      setClock: 285546,
      body: () => [
        {
          text: "Köket sa lunchen. Materialet sa kanoterna. Elsie sa ”det ser okej ut nu” och fortsatte titta på telefonen.",
        },
        { who: "arvid_s", text: "”Bra. Då kör vi?”" },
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
            next: "V47.beslut",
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
            next: "V47.beslut",
            log: "Du frågade om någon hade invändningar.",
          }),
        },
        {
          id: "riktad",
          label: "”Elsie, du har tittat på telefonen hela tiden. Vad ser du?”",
          detail: "Hen får frågan inför den med mest status och kan behöva säga emot.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "learn", who: ["du"], fact: "v47_avgorande" },
              { t: "set", k: "v47_avgorande", v: true },
            ],
            observe: [
              {
                skill: "F12",
                crit: "D2",
                level: "visat",
                why: "Du bjöd in tvivel från den med lägst status, med en fråga hen kunde svara på. Då kom det avgörande fram.",
              },
            ],
            next: "V47.beslut",
            log: "Du frågade den tysta direkt.",
          }),
        },
      ],
    },
    {
      id: "V47.beslut",
      case: "V47",
      title: "Beslutet",
      mode: "prov",
      setClock: 285555,
      body: () => [
        {
          text: "Arvid reser sig. ”Vi får se hur det blir. Jag går och väcker barnen.” Köket frågar om de ska packa lunch eller inte.",
        },
      ],
      choices: [
        {
          id: "luddigt",
          label: "”Vi ser hur vädret utvecklar sig och bestämmer efter frukost.”",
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
            next: "V47.slut",
            log: "Du avslutade utan ett tydligt beslut.",
          }),
        },
        {
          id: "ensam",
          label: "”Det blir skogsdag.” Du säger det till köket direkt.",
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
            next: "V47.slut",
            log: "Du beslutade själv.",
          }),
        },
        {
          id: "tydligt",
          label:
            "Gå efter Arvid till tälten med ett förslag, besluta tillsammans och säg sedan till alla vad som gäller och vem som beslutat",
          detail: "Några minuter till med någon som är sen.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [{ t: "set", k: "v47_beslutat", v: true }],
            observe: [
              {
                skill: "F12",
                crit: "D3",
                level: "visat",
                why: "Du skilde diskussionen från beslutet och fick det fattat av den som beslutar. Alla vet vad som gäller och vem som beslutat.",
              },
            ],
            next: "V47.slut",
            log: "Du fick beslutet fattat och sagt.",
          }),
        },
      ],
    },
    {
      id: "V47.slut",
      case: "V47",
      title: "Klockan tolv",
      mode: "prov",
      setClock: 285840,
      cards: ["kalla_gruppbeslut", "jamforelse_tystnad_medhall"],
      body: (c) => [
        ...(c.is("v47_beslutat") && c.is("v47_avgorande")
          ? [
              {
                text: "Klockan tolv viner det i tallarna och sjön är vit av gäss. Barnen bygger vindskydd vid lägret och tycker att det är det bästa på hela veckan.",
              },
            ]
          : []),
        ...(c.is("v47_beslutat") && !c.is("v47_avgorande")
          ? [
              {
                text: "Barnen paddlar. Klockan elva kommer vinden. Det tar en timme att få alla i land, och två kanoter driver iväg.",
              },
            ]
          : []),
        ...(!c.is("v47_beslutat")
          ? [
              {
                text: "Halva gruppen har packat lunch, halva inte. Klockan tio kommer vinden, och ingen vet om turen gäller.",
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

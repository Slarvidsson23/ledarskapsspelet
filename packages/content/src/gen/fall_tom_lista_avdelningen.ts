// Genererad från packages/content/fall/tom-lista-avdelningen.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_tom_lista_avdelningen: FallFil = {
  info: {
    id: "G4",
    title: "Den tomma pärmen",
    arena: "offentlig",
    ansvar: "informell",
    uppdrag:
      "Avdelningen har fått en ny enhetschef, Eva. Hon undrar varför pärmen för avvikelser på natten nästan är tom.",
  },
  quest: undefined,
  facts: {
    g4_klag:
      "Klagomålen från anhöriga och patienter om natten har minskat från fem till en i månaden sedan i våras.",
    g4_kv:
      "Nattpersonalen säger att det händer mindre sedan apoteket började leverera färdiga dospåsar i våras.",
    g4_dok:
      "Underlag: Det digitala avvikelsesystemet, från regionen | Rapportering från datorerna på expeditionen. ¶ Utbildning: 45 minuter per medarbetare. ¶ Används i dag av regionens övriga medicinavdelningar.",
  },
  characters: {
    eva: {
      id: "eva",
      name: "Eva Strand",
      role: "ny enhetschef, efterträdare till Britt",
      mandate: "Beslutar om avdelningens rutiner. Har varit chef i en månad.",
    },
  },
  start: false,
  offer: {
    id: "o-G4",
    scene: "G4.start",
    kind: "prov",
    skill: "F4",
    crits: ["H1", "H2", "H3"],
    label: "Nytt prov: Den tomma pärmen",
  },
  scenes: [
    {
      id: "G4.start",
      case: "G4",
      title: "Listan är nästan tom",
      mode: "prov",
      setClock: 393630,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "g4_dok" }],
      body: (c) => [
        {
          text: "Britt har gått i pension. Pärmen för nattens avvikelser fick tio anteckningar i månaden förra året. Sedan chefsbytet har den fått en.",
        },
        {
          who: "eva",
          text: "”Pärmen är nästan tom. Jag tänkte att vi byter till det digitala avvikelsesystemet. Kan vi bestämma det i dag?”",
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
          id: "byt_nu",
          label: "Säg ja till att byta direkt",
          detail: "Kostar ingenting nu. Alla får lära sig ett nytt verktyg.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "ej",
                why: "Du bestämde innan du visste varför listan blivit tom. Det kan betyda färre problem eller färre som rapporterar.",
              },
            ],
            next: "G4.val",
            log: "Du sa ja till att byta direkt.",
          }),
        },
        {
          id: "tolka",
          label: "Säg att färre rader nog betyder färre fel",
          detail: "Kostar ingenting.",
          resolve: () => ({
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "ej",
                why: "Färre rader kan betyda båda sakerna. Utan att titta efter vet du inte vilket.",
              },
            ],
            next: "G4.val",
            log: "Du sa att färre rader nog betyder färre fel.",
          }),
        },
        {
          id: "kolla",
          label:
            "Be om en vecka: jämför kundklagomålen före och efter, och fråga nattpersonalen hur de använder pärmen för avvikelser i dag",
          detail: "Kostar en vecka och två timmar av din tid. Eva vill gärna ha ett svar nu.",
          minutes: 120,
          resolve: () => ({
            minutes: 120,
            effects: [
              { t: "learn", who: ["du"], fact: "g4_klag" },
              { t: "learn", who: ["du"], fact: "g4_kv" },
            ],
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "visat",
                why: "Du tog reda på det med både uppgifter och dem som använder listan, innan något bestämdes.",
              },
            ],
            next: "G4.val",
            log: "Du jämförde klagomålen och frågade nattpersonalen.",
          }),
        },
        {
          id: "bara_kv",
          label: "Fråga nattpersonalen hur de använder pärmen för avvikelser i dag",
          detail: "Kostar en kvart.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "learn", who: ["du"], fact: "g4_kv" }],
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "delvis",
                why: "Du frågade dem som använder listan, men tittade inte på om problemen faktiskt minskat.",
              },
            ],
            next: "G4.val",
            log: "Du frågade nattpersonalen.",
          }),
        },
      ],
    },
    {
      id: "G4.val",
      case: "G4",
      title: "Vad ni gör",
      mode: "prov",
      body: (c) => [
        ...(c.knows("du", "g4_kv")
          ? [
              {
                who: "leo",
                text: "”Det är helt enkelt lugnare. Sedan vi fick färdiga dospåsar blir det nästan aldrig fel på natten.”",
              },
            ]
          : []),
        ...(c.knows("du", "g4_klag")
          ? [
              {
                kind: "tanke" as const,
                text: "Klagomålen från anhöriga och patienter om natten har minskat från fem till en i månaden sedan i våras.",
              },
            ]
          : []),
        { text: "Eva vill ha ett beslut." },
      ],
      choices: [
        {
          id: "introduktion",
          label:
            "Behåll listan men gör om introduktionen: alla nya får den visad första veckan, och någon svarar på varje rad inom en vecka",
          detail: "Kostar en timme per ny medarbetare och fem minuter per rad.",
          minutes: 10,
          when: (c) => c.knows("du", "g4_klag"),
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g4_beslut", v: "introduktion" }],
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "delvis",
                why: "Introduktionen skadar inte, men klagomålen har minskat och kvällsskiftet ser färre fel. Ni lägger kraft på ett problem som inte finns.",
              },
            ],
            next: "G4.agare",
            log: "Du valde: behåll listan men gör om introduktionen: alla nya får den visad första veckan, och någon svarar på varje rad inom en vecka.",
          }),
        },
        {
          id: "introduktion_ovetande",
          label:
            "Behåll listan men gör om introduktionen: alla nya får den visad första veckan, och någon svarar på varje rad inom en vecka",
          detail: "Kostar en timme per ny medarbetare och fem minuter per rad.",
          minutes: 10,
          when: (c) => !c.knows("du", "g4_klag"),
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g4_beslut", v: "introduktion" }],
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "delvis",
                why: "Valet kan vara rimligt, men du visste inte om klagomålen ökat eller minskat, och det är det som avgör.",
              },
            ],
            next: "G4.agare",
            log: "Du valde: behåll listan men gör om introduktionen: alla nya får den visad första veckan, och någon svarar på varje rad inom en vecka.",
          }),
        },
        {
          id: "behall",
          label: "Behåll listan som den är och titta på den igen om tre månader",
          detail: "Kostar ingenting nu.",
          minutes: 10,
          when: (c) => c.knows("du", "g4_klag"),
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g4_beslut", v: "behall" }],
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "visat",
                why: "Klagomålen har minskat och kvällsskiftet ser färre fel sedan leverantören byttes. Listan är tom för att det fungerar, och uppföljningen visar om det håller.",
              },
            ],
            next: "G4.agare",
            log: "Du valde: behåll listan som den är och titta på den igen om tre månader.",
          }),
        },
        {
          id: "behall_ovetande",
          label: "Behåll listan som den är och titta på den igen om tre månader",
          detail: "Kostar ingenting nu.",
          minutes: 10,
          when: (c) => !c.knows("du", "g4_klag"),
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g4_beslut", v: "behall" }],
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "delvis",
                why: "Valet kan vara rimligt, men du visste inte om klagomålen ökat eller minskat, och det är det som avgör.",
              },
            ],
            next: "G4.agare",
            log: "Du valde: behåll listan som den är och titta på den igen om tre månader.",
          }),
        },
        {
          id: "byt",
          label: "Byt till appen som Eva föreslår",
          detail: "Kostar en utbildning för alla och en övergångsperiod.",
          minutes: 10,
          when: (c) => c.knows("du", "g4_klag"),
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g4_beslut", v: "byt" }],
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "ej",
                why: "Att byta kanal kostar tid och vana, och det finns inget som tyder på att kanalen är problemet.",
              },
            ],
            next: "G4.agare",
            log: "Du valde: byt till appen som eva föreslår.",
          }),
        },
        {
          id: "byt_ovetande",
          label: "Byt till appen som Eva föreslår",
          detail: "Kostar en utbildning för alla och en övergångsperiod.",
          minutes: 10,
          when: (c) => !c.knows("du", "g4_klag"),
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g4_beslut", v: "byt" }],
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "ej",
                why: "Att byta kanal utan att veta varför listan blev tom kostar mycket på en gissning.",
              },
            ],
            next: "G4.agare",
            log: "Du valde: byt till appen som eva föreslår.",
          }),
        },
      ],
    },
    {
      id: "G4.agare",
      case: "G4",
      title: "Vem som håller i det",
      mode: "prov",
      body: () => [{ text: "Det som återstår är vem som håller i det och när ni tittar igen." }],
      choices: [
        {
          id: "agare",
          label: "Låt Leo äga det på plats, med en genomgång med Eva om en månad",
          detail: "Kostar en halvtimme i månaden för två personer.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "visat",
                why: "Någon som finns där listan används äger den, och det finns ett datum för nästa uppföljning.",
              },
            ],
            next: "G4.slut",
            log: "Du lät Leo äga det, med en genomgång om en månad.",
          }),
        },
        {
          id: "chefen",
          label: "Låt Eva äga det själv",
          detail: "Kostar inget för gruppen. Eva är sällan på plats när listan används.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "delvis",
                why: "Det finns en ägare med mandat, men ingen som finns där listan används.",
              },
            ],
            next: "G4.slut",
            log: "Du lät Eva äga det.",
          }),
        },
        {
          id: "ingen",
          label: "Bestäm inget mer. Det får visa sig.",
          detail: "Ni har gjort mycket redan. Det får visa sig om det håller.",
          resolve: () => ({
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "ej",
                why: "Utan ägare och utan datum är det så rutiner glider.",
              },
            ],
            next: "G4.slut",
            log: "Du bestämde inget om uppföljning.",
          }),
        },
      ],
    },
    {
      id: "G4.slut",
      case: "G4",
      title: "Tre månader senare",
      mode: "prov",
      cards: ["jamforelse_skarpa_justera", "kalla_halla"],
      body: (c) => [
        ...(c.flag("g4_beslut") === "behall"
          ? [
              {
                text: "Pärmen fortsätter att få några få anteckningar, klagomålen ligger kvar på en i månaden, och ingen har behövt lära sig ett nytt system.",
              },
            ]
          : []),
        ...(!(c.flag("g4_beslut") === "behall")
          ? [
              {
                text: "Det nya som infördes tog tid från natten. Klagomålen ligger kvar på ungefär en i månaden.",
              },
            ]
          : []),
        {
          kind: "tanke" as const,
          text: "Provet är slut. Samma val kan vara rätt i ett läge och fel i ett annat. Det som avgjorde här var hur klagomålen hade utvecklats.",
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

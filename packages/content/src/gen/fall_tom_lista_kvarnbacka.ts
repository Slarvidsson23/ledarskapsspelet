// Genererad från packages/content/fall/tom-lista-kvarnbacka.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_tom_lista_kvarnbacka: FallFil = {
  info: {
    id: "G3",
    title: "Den tomma listan",
    arena: "naringsliv",
    ansvar: "samordnare",
    uppdrag: "Lin har gått vidare. Den nya chefen Johan undrar varför listan för avvikelser nästan är tom.",
  },
  quest: undefined,
  facts: {
    g3_klag: "Kundklagomålen om fel i rapporterna har ökat från två till sju i månaden sedan chefsbytet.",
    g3_kv: "Kvällsskiftet slutade skriva i listan när ingen längre svarade på det de skrev.",
    g3_dok:
      "Underlag: Avvikelseappen, från koncernen | Licens: 49 kr per användare och månad. ¶ Införande: två veckor. ¶ Avvikelser registreras med kategori, allvarlighet och ansvarig. ¶ Används i dag av fyra av koncernens sju avdelningar.",
  },
  characters: {
    johan: {
      id: "johan",
      name: "Johan Berg",
      role: "ny chef för analysgruppen, efterträdare till Lin",
      mandate: "Beslutar om gruppens rutiner. Har varit chef i en månad.",
    },
  },
  start: false,
  offer: {
    id: "o-G3",
    scene: "G3.start",
    kind: "prov",
    skill: "F4",
    crits: ["H1", "H2", "H3"],
    label: "Nytt prov: Den tomma listan",
  },
  scenes: [
    {
      id: "G3.start",
      case: "G3",
      title: "Listan är nästan tom",
      mode: "prov",
      setClock: 393660,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "g3_dok" }],
      body: (c) => [
        {
          text: "Lin har bytt jobb. Den delade listan för avvikelser fick tolv rader i månaden förra året. Sedan chefsbytet har den fått en.",
        },
        {
          who: "johan",
          text: "”Listan är nästan tom. Jag tänkte att vi byter till avvikelseappen som resten av företaget har. Kan vi bestämma det i dag?”",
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
            next: "G3.val",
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
            next: "G3.val",
            log: "Du sa att färre rader nog betyder färre fel.",
          }),
        },
        {
          id: "kolla",
          label:
            "Be om en vecka: jämför kundklagomålen före och efter, och fråga kvällsskiftet hur de använder den delade listan i dag",
          detail: "Kostar en vecka och två timmar av din tid. Johan vill gärna ha ett svar nu.",
          minutes: 120,
          resolve: () => ({
            minutes: 120,
            effects: [
              { t: "learn", who: ["du"], fact: "g3_klag" },
              { t: "learn", who: ["du"], fact: "g3_kv" },
            ],
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "visat",
                why: "Du tog reda på det med både uppgifter och dem som använder listan, innan något bestämdes.",
              },
            ],
            next: "G3.val",
            log: "Du jämförde klagomålen och frågade kvällsskiftet.",
          }),
        },
        {
          id: "bara_kv",
          label: "Fråga kvällsskiftet hur de använder den delade listan i dag",
          detail: "Kostar en kvart.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "learn", who: ["du"], fact: "g3_kv" }],
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "delvis",
                why: "Du frågade dem som använder listan, men tittade inte på om problemen faktiskt minskat.",
              },
            ],
            next: "G3.val",
            log: "Du frågade kvällsskiftet.",
          }),
        },
      ],
    },
    {
      id: "G3.val",
      case: "G3",
      title: "Vad ni gör",
      mode: "prov",
      body: (c) => [
        ...(c.knows("du", "g3_kv")
          ? [
              {
                who: "vera",
                text: "”Vi slutade skriva. Ingen svarade efter att Lin slutade, så det kändes meningslöst.”",
              },
            ]
          : []),
        ...(c.knows("du", "g3_kv") && c.is("l1_agarskap_vera")
          ? [
              {
                who: "vera",
                text: "”Jag visar fortfarande listan för alla nya. Men de frågar varför de ska skriva när ingen läser.”",
              },
            ]
          : []),
        ...(c.knows("du", "g3_klag")
          ? [
              {
                kind: "tanke" as const,
                text: "Kundklagomålen om fel i rapporterna har ökat från två till sju i månaden sedan chefsbytet.",
              },
            ]
          : []),
        { text: "Johan har redan öppnat appens beställningssida i en flik. Han vill ha ett beslut." },
      ],
      choices: [
        {
          id: "introduktion",
          label:
            "Behåll listan men gör om introduktionen: alla nya får den visad första veckan, och någon svarar på varje rad inom en vecka",
          detail: "Kostar en timme per ny medarbetare och fem minuter per rad.",
          minutes: 10,
          when: (c) => c.knows("du", "g3_klag"),
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g3_beslut", v: "introduktion" }],
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "visat",
                why: "Klagomålen har ökat och kvällsskiftet slutade skriva när ingen svarade. Att svara på varje rad och visa nya listan tar bort orsaken.",
              },
            ],
            next: "G3.agare",
            log: "Du valde: behåll listan men gör om introduktionen: alla nya får den visad första veckan, och någon svarar på varje rad inom en vecka.",
          }),
        },
        {
          id: "introduktion_ovetande",
          label:
            "Behåll listan men gör om introduktionen: alla nya får den visad första veckan, och någon svarar på varje rad inom en vecka",
          detail: "Kostar en timme per ny medarbetare och fem minuter per rad.",
          minutes: 10,
          when: (c) => !c.knows("du", "g3_klag"),
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g3_beslut", v: "introduktion" }],
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "delvis",
                why: "Valet kan vara rimligt, men du visste inte om klagomålen ökat eller minskat, och det är det som avgör.",
              },
            ],
            next: "G3.agare",
            log: "Du valde: behåll listan men gör om introduktionen: alla nya får den visad första veckan, och någon svarar på varje rad inom en vecka.",
          }),
        },
        {
          id: "behall",
          label: "Behåll listan som den är och titta på den igen om tre månader",
          detail: "Kostar ingenting nu.",
          minutes: 10,
          when: (c) => c.knows("du", "g3_klag"),
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g3_beslut", v: "behall" }],
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "ej",
                why: "Klagomålen har ökat. Färre rader betyder att problemen inte längre syns, inte att de har blivit färre.",
              },
            ],
            next: "G3.agare",
            log: "Du valde: behåll listan som den är och titta på den igen om tre månader.",
          }),
        },
        {
          id: "behall_ovetande",
          label: "Behåll listan som den är och titta på den igen om tre månader",
          detail: "Kostar ingenting nu.",
          minutes: 10,
          when: (c) => !c.knows("du", "g3_klag"),
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g3_beslut", v: "behall" }],
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "delvis",
                why: "Valet kan vara rimligt, men du visste inte om klagomålen ökat eller minskat, och det är det som avgör.",
              },
            ],
            next: "G3.agare",
            log: "Du valde: behåll listan som den är och titta på den igen om tre månader.",
          }),
        },
        {
          id: "byt",
          label: "Byt till appen som Johan föreslår",
          detail: "Kostar en utbildning för alla och en övergångsperiod.",
          minutes: 10,
          when: (c) => c.knows("du", "g3_klag"),
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g3_beslut", v: "byt" }],
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "delvis",
                why: "En ny kanal kan hjälpa, men orsaken var att ingen svarade. Den följer med till appen.",
              },
            ],
            next: "G3.agare",
            log: "Du valde: byt till appen som johan föreslår.",
          }),
        },
        {
          id: "byt_ovetande",
          label: "Byt till appen som Johan föreslår",
          detail: "Kostar en utbildning för alla och en övergångsperiod.",
          minutes: 10,
          when: (c) => !c.knows("du", "g3_klag"),
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g3_beslut", v: "byt" }],
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "ej",
                why: "Att byta kanal utan att veta varför listan blev tom kostar mycket på en gissning.",
              },
            ],
            next: "G3.agare",
            log: "Du valde: byt till appen som johan föreslår.",
          }),
        },
      ],
    },
    {
      id: "G3.agare",
      case: "G3",
      title: "Vem som håller i det",
      mode: "prov",
      body: () => [{ text: "Det som återstår är vem som håller i det och när ni tittar igen." }],
      choices: [
        {
          id: "agare",
          label: "Låt Vera äga det på plats, med en genomgång med Johan om en månad",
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
            next: "G3.slut",
            log: "Du lät Vera äga det, med en genomgång om en månad.",
          }),
        },
        {
          id: "chefen",
          label: "Låt Johan äga det själv",
          detail: "Kostar inget för gruppen. Johan är sällan på plats när listan används.",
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
            next: "G3.slut",
            log: "Du lät Johan äga det.",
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
            next: "G3.slut",
            log: "Du bestämde inget om uppföljning.",
          }),
        },
      ],
    },
    {
      id: "G3.slut",
      case: "G3",
      title: "Tre månader senare",
      mode: "prov",
      cards: ["jamforelse_skarpa_justera", "kalla_halla"],
      body: (c) => [
        ...(c.flag("g3_beslut") === "introduktion"
          ? [{ text: "Listan får nio rader i månaden igen, och klagomålen går ned till tre." }]
          : []),
        ...(!(c.flag("g3_beslut") === "introduktion")
          ? [{ text: "Klagomålen ligger kvar på sju i månaden. Listan, eller appen, får nästan inga rader." }]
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

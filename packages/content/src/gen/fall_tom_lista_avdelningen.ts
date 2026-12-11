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
      title: "Pärmen är nästan tom",
      mode: "prov",
      setClock: 393630,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "g4_dok" }],
      body: (c) => [
        {
          text: "Britt har gått i pension. Hennes kaktus står kvar i fönstret i expeditionen, och ingen har vågat vattna den. Eva har varit enhetschef i en månad. Hon har redan bytt ut whiteboarden mot en skärm med beläggningen i realtid, och hon har börjat varje morgonmöte med en siffra.",
        },
        {
          text: "Pärmen för nattens avvikelser står där den alltid har stått, på hyllan ovanför faxen som ingen använder. Den fick tio anteckningar i månaden förra året. Sedan chefsbytet har den fått en.",
        },
        {
          who: "eva",
          text: "”Jag tittade i pärmen i helgen.” Hon håller upp den, lätt, som om den vägde ingenting. ”En anteckning sedan augusti. Antingen är natten fantastisk, eller så skriver ingen. Regionen har ett digitalt system som de andra medicinavdelningarna redan använder.”",
        },
        {
          who: "eva",
          text: "”Kan vi bestämma det i dag? Jag ska träffa verksamhetschefen på onsdag, och det vore bra att kunna säga att vi är med.”",
        },
        { text: "Hon låter entusiastisk. Det är första gången hon ber dig om något." },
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
          id: "kolla",
          label:
            "Be om en vecka: jämför klagomålen före och efter, och fråga nattpersonalen hur de använder pärmen i dag",
          detail:
            "En vecka och två timmar av din tid, varav en natt du får komma in sent. Eva får inget till onsdag.",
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
          id: "byt_nu",
          label: "Säg ja till det digitala systemet direkt",
          detail:
            "Fem minuter. Eva får stöd i sitt första beslut, och avdelningen hamnar i samma system som resten av regionen. Pärmen har sett sina bästa dagar.",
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
          id: "bara_kv",
          label: "Ring nattsjuksköterskan i kväll och fråga hur de använder pärmen",
          detail: "En kvart. De som skriver i pärmen vet bäst, och Eva kan få ett svar i morgon.",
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
        {
          id: "tolka",
          label: "Säg att det är ett gott tecken att pärmen är tom",
          detail:
            "Ingen tid. Avdelningen har jobbat hårt med läkemedelssäkerheten, och det är rimligt att det syns. Eva får något positivt att ta med sig.",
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
      ],
    },
    {
      id: "G4.val",
      case: "G4",
      title: "Vad ni gör",
      mode: "prov",
      avgor:
        "Klagomålen har minskat sedan apoteket började med dospåsar. Pärmen är tom för att det fungerar, så det räcker att följa upp den.",
      body: (c) => [
        ...(c.knows("du", "g4_kv")
          ? [
              {
                text: "Leo har nattpasset och svarar i telefon från läkemedelsrummet. Du hör hur han räknar tabletter medan han pratar.",
              },
            ]
          : []),
        ...(c.knows("du", "g4_kv")
          ? [
              {
                who: "leo",
                text: "”Det är helt enkelt lugnare. Sedan vi fick färdiga dospåsar blir det nästan aldrig fel på natten.” Han tystnar en stund. ”Vi skriver när något händer. Det händer inte så ofta längre.”",
              },
            ]
          : []),
        ...(c.knows("du", "g4_klag")
          ? [
              {
                kind: "tanke" as const,
                text: "Klagomålen från anhöriga och patienter om natten har minskat från fem till en i månaden sedan i våras, när apoteket började leverera färdiga dospåsar.",
              },
            ]
          : []),
        {
          text: "Eva har bokat in en utbildning i det digitala systemet i kalendern med ett frågetecken. Hon vill ha ett beslut.",
        },
      ],
      choices: [
        {
          id: "byt",
          label: "Byt till det digitala systemet som Eva föreslår",
          detail:
            "En utbildning på 45 minuter för alla, och en övergång mitt i semesterplaneringen. Avdelningen blir som de andra, och rapporterna går att följa på regionnivå.",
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
          label: "Byt till det digitala systemet som Eva föreslår",
          detail:
            "En utbildning på 45 minuter för alla, och en övergång mitt i semesterplaneringen. Avdelningen blir som de andra, och rapporterna går att följa på regionnivå.",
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
        {
          id: "behall",
          label: "Behåll pärmen som den är och titta på den igen om tre månader",
          detail:
            "Ingen kostnad nu, men Eva får inget att visa verksamhetschefen. Det kan se ut som att avdelningen inte hänger med.",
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
                why: "Klagomålen har minskat och nattpersonalen ser färre fel sedan apoteket började med dospåsar. Pärmen är tom för att det fungerar, och uppföljningen visar om det håller.",
              },
            ],
            next: "G4.agare",
            log: "Du valde: behåll listan som den är och titta på den igen om tre månader.",
          }),
        },
        {
          id: "behall_ovetande",
          label: "Behåll pärmen som den är och titta på den igen om tre månader",
          detail:
            "Ingen kostnad nu, men Eva får inget att visa verksamhetschefen. Det kan se ut som att avdelningen inte hänger med.",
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
          id: "introduktion",
          label:
            "Behåll pärmen, men visa den för alla nya första veckan och se till att någon svarar på varje anteckning inom en vecka",
          detail:
            "En timme per ny medarbetare och fem minuter per anteckning. Det visar att avvikelser tas på allvar, också när det är lugnt.",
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
                why: "Introduktionen skadar inte, men klagomålen har minskat och nattpersonalen ser färre fel. Ni lägger kraft på ett problem som inte finns.",
              },
            ],
            next: "G4.agare",
            log: "Du valde: behåll listan men gör om introduktionen: alla nya får den visad första veckan, och någon svarar på varje rad inom en vecka.",
          }),
        },
        {
          id: "introduktion_ovetande",
          label:
            "Behåll pärmen, men visa den för alla nya första veckan och se till att någon svarar på varje anteckning inom en vecka",
          detail:
            "En timme per ny medarbetare och fem minuter per anteckning. Det visar att avvikelser tas på allvar, också när det är lugnt.",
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
      ],
    },
    {
      id: "G4.agare",
      case: "G4",
      title: "Vem som håller i det",
      mode: "prov",
      body: () => [
        {
          text: "Eva skriver något på sin telefon och tittar upp. Det som återstår är vem som håller i det och när ni tittar igen.",
        },
      ],
      choices: [
        {
          id: "ingen",
          label: "Låt alla på avdelningen ta ansvar tillsammans",
          detail: "Ingen ny roll mitt i semesterplaneringen. Pärmen är allas, och det ska den vara.",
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
        {
          id: "agare",
          label: "Låt Leo äga det på plats, med en genomgång med Eva om en månad",
          detail:
            "En halvtimme i månaden för två personer, och Leo måste komma in på dagtid för genomgången.",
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
          detail: "Hon har mandatet och vill ha frågan. Hon är sällan på avdelningen när pärmen används.",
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
                text: "Pärmen fortsätter att få några få anteckningar, klagomålen ligger kvar på en i månaden, och ingen har behövt lära sig ett nytt system. Kaktusen i fönstret har fått en ny knopp.",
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

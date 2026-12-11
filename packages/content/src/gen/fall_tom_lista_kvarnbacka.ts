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
          text: "Lin har bytt jobb. Hennes avskedstårta stod i kylskåpet i en vecka, och någon skrev ”Lycka till!” på whiteboarden som fortfarande inte är bortsuddad. Johan har tagit över hennes rum men inte flyttat in ordentligt; hans väska står på golvet och på väggen hänger fortfarande Lins kalender från i våras.",
        },
        {
          text: "Den delade listan för avvikelser fick tolv rader i månaden förra året. Sedan chefsbytet har den fått en.",
        },
        {
          who: "johan",
          text: "”Jag har gått igenom våra verktyg.” Han vänder skärmen mot dig. ”Listan är nästan tom. Antingen är vi väldigt bra, eller så används den inte. Jag tänkte att vi byter till avvikelseappen som resten av koncernen har. Då slipper vi ett eget system.”",
        },
        {
          who: "johan",
          text: "”Kan vi bestämma det i dag? Jag har ett möte med koncernens kvalitetschef på torsdag och vill gärna ha något att säga.”",
        },
        {
          text: "Han ler när han säger det, och han menar det vänligt. Han har varit chef i en månad och vill visa att något händer.",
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
          label: "Säg ja till appen direkt, så att Johan har något till torsdag",
          detail:
            "Fem minuter. Johan får stöd från dig i sin första stora fråga, och gruppen hamnar på samma verktyg som resten av koncernen. Alla får lära sig något nytt.",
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
          id: "kolla",
          label:
            "Be om en vecka: jämför kundklagomålen före och efter, och fråga kvällsskiftet hur de använder listan i dag",
          detail:
            "En vecka och två timmar av din tid. Johan får inget till torsdag, och det kan se ut som att du bromsar honom första månaden.",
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
          id: "tolka",
          label: "Säg att färre rader nog betyder att gruppen har lärt sig efter oktober",
          detail:
            "Ingen tid. Gruppen har faktiskt jobbat med det här, och det är rimligt att det har gett resultat. Johan får en positiv bild att ta med sig.",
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
          id: "bara_kv",
          label: "Gå förbi kvällsskiftet och fråga hur de använder listan i dag",
          detail:
            "En kvart. De som skriver i listan vet bäst, och du kan ge Johan ett svar redan i eftermiddag.",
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
      avgor:
        "Klagomålen har ökat, och kvällsskiftet slutade skriva när ingen svarade. Listan är tom för att problemen inte längre syns, så orsaken behöver åtgärdas.",
      body: (c) => [
        ...(c.knows("du", "g3_kv")
          ? [
              {
                text: "Vera sitter med kvällsskiftets kaffe i en termosmugg med en fotbollsklubbs logga. Hon tänker efter innan hon svarar.",
              },
            ]
          : []),
        ...(c.knows("du", "g3_kv")
          ? [
              {
                who: "vera",
                text: "”Vi slutade skriva. Ingen svarade efter att Lin slutade, så det kändes meningslöst.” Hon rycker på axlarna. ”Det är inte så att vi inte ser saker.”",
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
                text: "Kundklagomålen om fel i rapporterna har ökat från två till sju i månaden sedan chefsbytet. Det står i kundtjänstens rapport, som ingen i gruppen brukar läsa.",
              },
            ]
          : []),
        {
          text: "Johan har redan öppnat appens beställningssida i en flik. Han vill ha ett beslut, och han har frågat två gånger om du har hunnit titta.",
        },
      ],
      choices: [
        {
          id: "byt",
          label: "Byt till appen som Johan föreslår",
          detail:
            "En utbildning för alla och två veckors övergång. Ett nytt verktyg kan ge en nystart, och appen har påminnelser och ansvariga inbyggt.",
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
          detail:
            "En utbildning för alla och två veckors övergång. Ett nytt verktyg kan ge en nystart, och appen har påminnelser och ansvariga inbyggt.",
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
        {
          id: "introduktion",
          label:
            "Behåll listan, men visa den för alla nya första veckan och se till att någon svarar på varje rad inom en vecka",
          detail:
            "En timme per ny medarbetare och fem minuter per rad, varje vecka, för alltid. Johan får inget nytt att visa koncernen.",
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
            "Behåll listan, men visa den för alla nya första veckan och se till att någon svarar på varje rad inom en vecka",
          detail:
            "En timme per ny medarbetare och fem minuter per rad, varje vecka, för alltid. Johan får inget nytt att visa koncernen.",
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
          detail:
            "Ingen kostnad nu, och ingen ändring mitt i ett chefsbyte. Om tre månader vet ni mer om hur det går.",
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
          detail:
            "Ingen kostnad nu, och ingen ändring mitt i ett chefsbyte. Om tre månader vet ni mer om hur det går.",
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
      ],
    },
    {
      id: "G3.agare",
      case: "G3",
      title: "Vem som håller i det",
      mode: "prov",
      body: () => [
        {
          text: "Johan nickar och skriver något i sin anteckningsbok, som han har köpt för att han är ny chef. Det som återstår är vem som håller i det och när ni tittar igen.",
        },
      ],
      choices: [
        {
          id: "chefen",
          label: "Låt Johan äga det själv",
          detail:
            "Han har mandatet, han vill ha frågan, och det visar gruppen att den nya chefen tar avvikelser på allvar. Han är sällan på plats när listan används.",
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
          label: "Låt gruppen ta ansvar tillsammans, utan att peka ut någon",
          detail: "Ingen ny roll och ingen ny möteskarusell. Det är allas lista, och det ska den vara.",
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
        {
          id: "agare",
          label: "Låt Vera äga det på plats, med en genomgång med Johan om en månad",
          detail:
            "En halvtimme i månaden för två personer. Vera har inte bett om det, och hon har redan mycket på kvällarna.",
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
          ? [
              {
                text: "Listan får nio rader i månaden igen, och klagomålen går ned till tre. Vera har satt upp en lapp vid kaffemaskinen: ”Svarat på allt i listan den här veckan. /V”.",
              },
            ]
          : []),
        ...(!(c.flag("g3_beslut") === "introduktion")
          ? [
              {
                text: "Klagomålen ligger kvar på sju i månaden. Listan, eller appen, får nästan inga rader. Johan har slutat fråga om den.",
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

// Genererad från packages/content/fall/leveransen-april.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_leveransen_april: FallFil = {
  info: {
    id: "Q1",
    title: "Leveransen i april",
    arena: "naringsliv",
    ansvar: "samordnare",
    uppdrag:
      "Du samordnar leveransen. Kvartalsrapporten till Hallbergs går torsdag 12.00. Ingrid Sandberg presenterar den för sin ledning 13.00.",
  },
  quest: undefined,
  facts: {
    q1_vast: "Väst har dubbelt så många rader i mars som i februari. Övriga terminaler ser ut som vanligt.",
    q1_amina_tror: "Amina tror att hon har gjort fel när hon körde importen. Hon har kört om den tre gånger.",
    q1_amina_vill:
      "Amina vill inte att Lin ska tro att hon inte klarar jobbet. Hon har inget emot att det kommer fram att hon såg felet, om det inte låter som att hon orsakade det.",
    q1_feb:
      "Amina såg något liknande i februari och tog bort raderna för hand. Hon sa inget, eftersom hon trodde att det var hon.",
    q1_tobias:
      "Den nya importen godkändes av valideringen i mars. Valideringen kontrollerar format och kolumner, inte dubbletter.",
    q1_erik:
      "Väst skickar ibland två filer samma dag, och då dubbleras raderna. Erik har tagit bort dubbletterna för hand den första varje månad i flera år.",
    q1_dok:
      "Underlag: Torsdagens hållpunkter | 12.00 Kvartalsrapporten Q1 till Hallbergs. Lin skickar. ¶ 13.00 Ingrid Sandberg presenterar siffrorna för Hallbergs ledning. ¶ Lin sitter i glasrummet hela förmiddagen, dörren öppen. ¶ Samira på kurs i Göteborg, tisdag till fredag. ¶ Erik på semester vecka 15.",
    q1_rader:
      "Underlag: Aminas flik, rader i importen per terminal | Norr: januari 4 210, februari 4 180, mars 4 240. ¶ Syd: 3 950, 3 910, 3 990. ¶ Väst: 3 120, 3 090, 6 180. ¶ Öst: 3 400, 3 380, 3 420. ¶ Valideringen, mars: grön.",
  },
  characters: {
    amina: {
      id: "amina",
      name: "Amina Yusuf",
      role: "analytiker, ny sedan tre veckor",
      mandate:
        "Byggde underlaget till Hallbergs den här gången. Kan köra om importen men inte ändra i källtabellerna. Inget mandat över utskicket.",
    },
    tobias: {
      id: "tobias",
      name: "Tobias Rehn",
      role: "teamledare i Datagruppen",
      mandate: "Äger den nya automatiska importen. Kan inte stoppa utskicket till kunden.",
    },
  },
  start: false,
  offer: {
    id: "o-Q1",
    scene: "Q1.start",
    kind: "kapitel",
    skill: "",
    crits: [],
    label: "Nytt kapitel: Leveransen i april",
    why: "Lagret i Kvarnbacka, ett kvartal senare. Samira är på kurs och Erik har semester. Amina, som är ny, sitter med något hon tror är hennes eget fel, och rapporten till Hallbergs går klockan tolv.",
    efter: "S1",
  },
  scenes: [
    {
      id: "Q1.start",
      case: "Q1",
      title: "Torsdag 10.40",
      mode: "ovning",
      setClock: 146080,
      freshCase: true,
      cards: ["kalla_trygghet"],
      hint: "Vad sitter Amina med, och vad vill hon att du gör med det?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "q1_dok" }],
      body: (c) => [
        {
          text: "Någon har satt upp en påsklilja i en pappmugg på whiteboarden, och den har börjat luta. Under den står det fortfarande ”Hallbergs Q1 – torsdag 12.00” med Samiras handstil.",
        },
        ...(c.flag("ps1_beslut") === "rosten"
          ? [
              {
                text: "Amina kommer fram till ditt skrivbord med datorn under armen. amina: ”Samira sa att man ska säga till även om man är osäker. Så jag säger till. Det är nog ingenting.”",
              },
            ]
          : []),
        ...(!(c.flag("ps1_beslut") === "rosten")
          ? [
              {
                text: "Amina sitter böjd över skärmen. Du ser samma körning starta för tredje gången på tjugo minuter. När du går förbi säger hon ”det löser sig” utan att du har frågat något.",
              },
            ]
          : []),
        ...(c.flag("g1_rutin") === "enkel"
          ? [{ kind: "notis" as const, text: "Avvikelselistan, 10.32: ”Väst mars?? /A”" }]
          : []),
        ...(c.flag("pl1_beslut") === "kontroll"
          ? [
              {
                kind: "tanke" as const,
                text: "Lin har bett att allt som rör Hallbergs ska gå via henne. Hon sitter i glasrummet.",
              },
            ]
          : []),
        ...(c.flag("pl1_beslut") === "slappa"
          ? [
              {
                kind: "tanke" as const,
                text: "Lin sa i vintras att gruppen avgör om underlaget håller. Hon skickar när ni säger till. Hon sitter i glasrummet.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "fraga",
          label: "Sätt dig bredvid Amina och fråga vad hon ser, och vad hon vill att du gör med det",
          detail: "Fem minuter. Hon har inte bett om hjälp, och det kan låta som att du kontrollerar henne.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "learn", who: ["du"], fact: "q1_vast" },
              { t: "learn", who: ["du"], fact: "q1_amina_tror" },
              { t: "learn", who: ["du"], fact: "q1_amina_vill" },
              { t: "learn", who: ["du"], fact: "q1_feb" },
              { t: "set", k: "q1_fragat", v: true },
              {
                t: "trust",
                who: "amina",
                d: 1,
                why: "Du frågade vad hon såg innan du drog någon slutsats om vem som gjort fel.",
              },
            ],
            next: "Q1.amina",
            log: "Du frågade Amina vad hon såg och vad hon ville.",
          }),
        },
        {
          id: "ta_over",
          label: "Be Amina skicka filerna, så går du igenom dem själv",
          detail: "Tjugo minuter av din tid. Du ser själv vad som är fel, och Amina kan fortsätta med annat.",
          minutes: 20,
          resolve: () => ({
            minutes: 20,
            effects: [
              { t: "learn", who: ["du"], fact: "q1_vast" },
              { t: "set", k: "q1_tagit", v: true },
              {
                t: "trust",
                who: "amina",
                d: -1,
                why: "Hon uppfattade det som att du inte trodde att hon klarade det.",
              },
            ],
            next: "Q1.nav",
            log: "Du tog över Aminas filer och gick igenom dem själv.",
          }),
        },
        {
          id: "lita",
          label: "Säg att du finns här om hon behöver, och låt henne arbeta klart",
          detail:
            "Amina får lösa det själv, som hon vill, och hon slipper känna sig övervakad. Du vet inte vad det gäller.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "q1_sent", v: true }],
            next: "Q1.vantan",
            log: "Du lät Amina arbeta klart.",
          }),
        },
      ],
    },
    {
      id: "Q1.amina",
      case: "Q1",
      title: "Aminas skärm",
      mode: "ovning",
      setClock: 146085,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "q1_rader" }],
      body: () => [
        {
          who: "amina",
          text: "”Väst. Det är dubbelt. Jag har kört om importen tre gånger och det blir samma.” Hon tar av sig hårsnodden och sätter på den igen. ”Det var likadant i februari. Då tog jag bort raderna. Jag trodde att det var jag.”",
        },
        { who: "amina", text: "”Säg inte till Lin att jag har gjort fel. Jag har varit här i tre veckor.”" },
        {
          kind: "tanke" as const,
          text: "Hon har inte gjort något fel som du kan se. Hon har bara sett det.",
        },
      ],
      choices: [
        {
          id: "vidare",
          label: "Tillbaka till ditt skrivbord",
          resolve: () => ({ next: "Q1.nav" }),
        },
      ],
    },
    {
      id: "Q1.vantan",
      case: "Q1",
      title: "11.40",
      mode: "ovning",
      setClock: 146140,
      body: () => [
        {
          text: "Amina står vid ditt skrivbord. Datorn är uppslagen på armen, och hon har den vänd mot dig innan hon börjar prata.",
        },
        {
          who: "amina",
          text: "”Det löste sig inte. Väst är dubbelt i mars. Jag har kört om det fem gånger.”",
        },
        { kind: "tanke" as const, text: "Det är tjugo minuter kvar." },
      ],
      choices: [
        {
          id: "vidare",
          label: "Titta på det hon visar",
          resolve: () => ({ effects: [{ t: "learn", who: ["du"], fact: "q1_vast" }], next: "Q1.nav" }),
        },
      ],
    },
    {
      id: "Q1.nav",
      case: "Q1",
      title: "Vad du vet",
      mode: "ovning",
      setClock: 146100,
      reflect: "Vad visste du, vad visste du inte, och vem behövde få veta det före tolv?",
      body: (c) => [
        ...(c.is("q1_sent")
          ? [{ kind: "notis" as const, text: "Klockan är 11.42. Rapporten går 12.00." }]
          : []),
        ...(!c.is("q1_sent") ? [{ kind: "notis" as const, text: "Rapporten går 12.00." }] : []),
        ...(c.knows("du", "q1_tobias")
          ? [{ kind: "tanke" as const, text: "Valideringen är grön, men den letar inte efter dubbletter." }]
          : []),
        ...(c.knows("du", "q1_erik")
          ? [
              {
                kind: "tanke" as const,
                text: "Det är Väst som skickar två filer. Det har hänt förut, och Erik har rättat det varje månad.",
              },
            ]
          : []),
        ...(c.is("q1_erik_fragat") && !c.knows("du", "q1_erik")
          ? [{ kind: "notis" as const, text: "Inget svar från Erik än. Han är sex timmar före." }]
          : []),
      ],
      choices: [
        {
          id: "tobias",
          label: "Fråga Tobias om den nya importen",
          detail: "Tio minuter. Han äger importen, men han har ont om tid och kan uppfatta det som kritik.",
          minutes: 10,
          when: (c) => !c.knows("du", "q1_tobias") && !c.is("q1_sent"),
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "learn", who: ["du"], fact: "q1_tobias" }],
            next: "Q1.tobias",
            log: "Du frågade Tobias om importen.",
          }),
        },
        {
          id: "erik_lapp",
          label: "Läs Eriks anteckning om källtabellerna",
          detail: "Tre minuter. Han skrev den i vintras, och den kan vara inaktuell.",
          minutes: 3,
          when: (c) => c.flag("pe1_beslut") === "dela" && !c.knows("du", "q1_erik"),
          resolve: () => ({
            minutes: 3,
            effects: [{ t: "learn", who: ["du"], fact: "q1_erik" }],
            next: "Q1.lapp",
            log: "Du läste Eriks anteckning om källtabellerna.",
          }),
        },
        {
          id: "erik_sms",
          label: "Skicka ett sms till Erik, som har semester",
          detail: "En minut. Han vet mer än alla andra om tabellerna, men han har semester.",
          minutes: 1,
          when: (c) => !(c.flag("pe1_beslut") === "dela") && !c.is("q1_erik_fragat"),
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "q1_erik_fragat", v: true }],
            next: "Q1.nav",
            log: "Du skickade ett sms till Erik.",
          }),
        },
        {
          id: "vanta_erik",
          label: "Vänta på Eriks svar innan du går till Lin",
          detail: "Du vet mer när han svarar, och Lin får ett säkrare besked. Du vet inte när det blir.",
          minutes: 45,
          when: (c) => c.is("q1_erik_fragat") && !c.knows("du", "q1_erik") && !c.is("q1_sent"),
          resolve: () => ({
            minutes: 45,
            effects: [
              { t: "learn", who: ["du"], fact: "q1_erik" },
              { t: "set", k: "q1_sent", v: true },
            ],
            next: "Q1.erik",
            log: "Du väntade på Eriks svar.",
          }),
        },
        {
          id: "lin",
          label: "Gå till Lin i glasrummet",
          detail: "Rapporten är hennes beslut, och hon vill ha korta besked. Du har inte allt klart än.",
          resolve: () => ({ next: "Q1.lin" }),
        },
        {
          id: "ratta",
          label: "Ta bort dubbletterna i Väst tillsammans med Amina, och låt rapporten gå 12.00 som vanligt",
          detail:
            "Ingen behöver störas, och rapporten går i tid. Ni har inte kontrollerat att det bara är dubbletter.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "set", k: "q1_ratta", v: true }],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "ej",
                why: "Rapporten är Lins beslut och Ingrids underlag inför hennes ledning. Ni ändrade siffrorna i den utan att den som skickar vet om det, och utan att någon kontrollerat att felet bara är dubbletter.",
              },
            ],
            next: "Q1.slut",
            log: "Du och Amina tog bort dubbletterna och lät rapporten gå.",
          }),
        },
      ],
    },
    {
      id: "Q1.tobias",
      case: "Q1",
      title: "Datagruppen",
      mode: "ovning",
      setClock: 146105,
      body: () => [
        { text: "Tobias står upp vid skrivbordet med jackan på. Han ska till ett möte i andra huset." },
        {
          who: "tobias",
          text: "”Mars gick igenom valideringen. Grönt på allt.” Han tittar på klockan. ”Den kollar format och kolumner. Dubbletter, nej. Det var nästa steg.”",
        },
      ],
      choices: [
        {
          id: "vidare",
          label: "Tacka och gå tillbaka",
          resolve: () => ({ next: "Q1.nav" }),
        },
      ],
    },
    {
      id: "Q1.lapp",
      case: "Q1",
      title: "Eriks anteckning",
      mode: "ovning",
      setClock: 146102,
      body: () => [
        {
          text: "Anteckningen ligger överst i gruppens mapp och heter ”Saker bara jag vet (inte längre)”. Fjärde punkten:",
        },
        {
          kind: "notis" as const,
          text: "”Väst skickar ibland två filer samma dag. Då dubbleras raderna. Jag har tagit bort dem för hand den första varje månad sedan 2016. Skriptet heter vast_dubbletter. Kör det och jämför antalet med förra månaden. /E”",
        },
        {
          kind: "tanke" as const,
          text: "Nu vet du varför. Du vet inte om det är hela förklaringen den här gången.",
        },
      ],
      choices: [
        {
          id: "vidare",
          label: "Tillbaka till ditt skrivbord",
          resolve: () => ({ next: "Q1.nav" }),
        },
      ],
    },
    {
      id: "Q1.erik",
      case: "Q1",
      title: "Eriks svar",
      mode: "ovning",
      setClock: 146148,
      body: () => [
        {
          kind: "notis" as const,
          text: "Erik, 11.47: ”Väst skickar två filer ibland. Dubbletter. Jag tar bort dem den första varje månad. Har ingen gjort det?? Jag är på en strand.”",
        },
        { kind: "tanke" as const, text: "Det är tolv minuter kvar." },
      ],
      choices: [
        {
          id: "vidare",
          label: "Tillbaka till ditt skrivbord",
          resolve: () => ({ next: "Q1.nav" }),
        },
      ],
    },
    {
      id: "Q1.lin",
      case: "Q1",
      title: "Glasrummet",
      mode: "ovning",
      setClock: 146110,
      hint: "Vad vet ni, och vad vet ni inte än?",
      body: (c) => [
        ...(c.is("q1_sent") ? [{ kind: "tanke" as const, text: "Klockan är 11.50." }] : []),
        {
          text: "Lin har rapporten uppe på skärmen och Ingrids senaste mejl i ett fönster bredvid. Ämnesraden är ”Q1 – kl 12?”.",
        },
        ...(c.knows("du", "rapport_skickad")
          ? [
              {
                kind: "tanke" as const,
                text: "I höstas gick rapporten till Hallbergs med ett fel. Ingrid skrev efteråt att hon behövde kunna lita på siffrorna.",
              },
            ]
          : []),
        { who: "lin", text: "”Tre meningar.”" },
      ],
      choices: [
        {
          id: "saklig",
          label:
            "”Väst har dubbelt så många rader i mars som i februari, troligen dubbletter i importen. Det är inte kontrollerat än. Amina och Tobias kan kontrollera på en halvtimme. Kan du hålla rapporten till 12.45 och säga till Ingrid?”",
          detail:
            "Säger vad ni vet och vad ni inte vet, och ber om en halvtimme. Ingrid får rapporten 45 minuter före sitt möte i stället för en timme.",
          when: (c) => !c.is("q1_sent"),
          resolve: () => ({
            effects: [
              { t: "set", k: "q1_paus", v: true },
              {
                t: "trust",
                who: "lin",
                d: 1,
                why: "Hon fick det hon behövde för att besluta, i tid och på tre meningar.",
              },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Du gick till Lin, som skickar rapporten, och gav Amina och Tobias en uppgift som Lin kunde ta ställning till.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Det var femtio minuter kvar. Du sa vad som var känt och vad som återstod att kontrollera, och bad om en bestämd tid i stället för ett stopp.",
              },
            ],
            next: "Q1.vem",
            log: "Du bad Lin hålla rapporten till 12.45 medan Amina och Tobias kontrollerade.",
          }),
        },
        {
          id: "saklig_sent",
          label:
            "”Väst har dubbelt så många rader i mars som i februari, troligen dubbletter i importen. Det är inte kontrollerat än. Amina och Tobias kan kontrollera på en halvtimme. Kan du hålla rapporten till 12.45 och säga till Ingrid?”",
          detail:
            "Säger vad ni vet och vad ni inte vet, och ber om en halvtimme. Ingrid får rapporten 45 minuter före sitt möte i stället för en timme.",
          when: (c) => c.is("q1_sent"),
          resolve: () => ({
            effects: [
              { t: "set", k: "q1_paus", v: true },
              {
                t: "trust",
                who: "lin",
                d: 1,
                why: "Hon fick det hon behövde för att besluta, på tre meningar.",
              },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Du gick till Lin, som skickar rapporten, och gav Amina och Tobias en uppgift som Lin kunde ta ställning till.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "delvis",
                why: "Du sa vad som var känt och vad som återstod, och bad om en bestämd tid. Men det var tio minuter kvar. Amina hade suttit med det sedan före elva, och Lin hade kunnat få frågan när det fanns tid att välja.",
              },
            ],
            next: "Q1.vem",
            log: "Du bad Lin hålla rapporten till 12.45, tio minuter före utskicket.",
          }),
        },
        {
          id: "saker",
          label: "”Väst är fel i rapporten. Den kan inte gå 12.00.”",
          detail: "Kort och tydligt, och Lin behöver inte väga något. Du är säker nog för att säga det.",
          resolve: () => ({
            effects: [
              { t: "set", k: "q1_paus", v: true },
              {
                t: "trust",
                who: "lin",
                d: -1,
                why: "Hon stoppade en kundrapport på ett besked som visade sig vara mer osäkert än det lät.",
              },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "delvis",
                why: "Du gick till Lin, som kan hålla rapporten. Men ingen fick en uppgift, och Lin vet inte vem som ska ta reda på resten.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "ej",
                why: "Du sa det som säkert. Ni visste att Väst var dubbelt, inte varför eller om det var hela felet. Lin kan inte skilja det kontrollerade från det misstänkta, och ett stopp är mer än vad som behövdes.",
              },
            ],
            next: "Q1.vem",
            log: "Du sa till Lin att Väst var fel och att rapporten inte kunde gå.",
          }),
        },
        {
          id: "tona",
          label: "”Väst ser lite konstigt ut, men valideringen är grön. Jag tror att vi kan skicka.”",
          detail: "Lin slipper skjuta på en kund som redan frågat två gånger. Valideringen är faktiskt grön.",
          resolve: () => ({
            effects: [{ t: "set", k: "q1_skickad", v: true }],
            observe: [
              {
                skill: "F1",
                crit: "K2",
                level: "ej",
                why: "Ni visste att Väst var dubbelt i mars. Du gav Lin den gröna valideringen men inte det ni hade sett, och då kan hon inte väga det.",
              },
              {
                skill: "F1",
                crit: "K1",
                level: "delvis",
                why: "Du gick till den som beslutar, men med ett besked som inte gav henne något att besluta om.",
              },
            ],
            next: "Q1.slut",
            log: "Du sa till Lin att valideringen var grön och att ni kunde skicka.",
          }),
        },
      ],
    },
    {
      id: "Q1.vem",
      case: "Q1",
      title: "Vem som såg det",
      mode: "ovning",
      setClock: 146115,
      hint: "Vad är Amina rädd för, och vad behöver Lin veta?",
      body: (c) => [
        ...(c.is("q1_sent") ? [{ kind: "tanke" as const, text: "Klockan är 11.53." }] : []),
        { text: "Lin skriver redan till Ingrid. Hon tittar upp utan att sluta skriva." },
        { who: "lin", text: "”Vem hittade det? Jag vill veta vem jag ska fråga om Ingrid ringer.”" },
        ...(c.is("q1_fragat")
          ? [
              {
                kind: "tanke" as const,
                text: "Amina sa: ”Säg inte till Lin att jag har gjort fel.” Hon sa inte att Lin inte fick veta att hon såg det.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "adress",
          label: "”Amina såg det. Det ser ut som importen, inte något hon gjort. Hon kan visa dig.”",
          detail:
            "Amina får äran för fyndet, och felet får sin adress. Hon har inte sagt ja till att visa Lin.",
          when: (c) => c.is("q1_fragat"),
          resolve: () => ({
            effects: [
              { t: "set", k: "q1_namn", v: "adress" },
              {
                t: "trust",
                who: "amina",
                d: 1,
                why: "Hon fick höra att hon hittat något, inte att hon orsakat det.",
              },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K3",
                level: "visat",
                why: "Amina var rädd att verka oduglig, inte att bli känd som den som såg felet. Lin behövde veta vem hon skulle fråga. Du gav henne namnet och felet dess rätta adress, importen.",
              },
            ],
            next: "Q1.slut",
            log: "Du sa till Lin att Amina såg felet och att det ser ut som importen.",
          }),
        },
        {
          id: "adress_ofragad",
          label: "”Amina såg det. Det ser ut som importen, inte något hon gjort. Hon kan visa dig.”",
          detail:
            "Amina får äran för fyndet, och felet får sin adress. Du vet inte hur hon vill att det förs fram.",
          when: (c) => !c.is("q1_fragat"),
          resolve: () => ({
            effects: [
              { t: "set", k: "q1_namn", v: "adress" },
              {
                t: "trust",
                who: "amina",
                d: 1,
                why: "Hon fick höra att hon hittat något, inte att hon orsakat det.",
              },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Lin fick veta vem hon skulle fråga, och felet fick sin adress. Men du hade inte frågat Amina hur hon såg på det, så du visste inte att det var just det här hon var rädd för. Det var en tur att valet blev rätt.",
              },
            ],
            next: "Q1.slut",
            log: "Du sa till Lin att Amina såg felet och att det ser ut som importen.",
          }),
        },
        {
          id: "ingen",
          label: "”Det spelar ingen roll vem. Vi kontrollerar och återkommer.”",
          detail: "Ingen pekas ut, och fokus ligger på det som ska göras. Lin får inget namn att ringa.",
          resolve: () => ({
            effects: [{ t: "set", k: "q1_namn", v: "ingen" }],
            observe: [
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Ingen pekades ut, och det är ett försvarbart skäl. Men Lin behövde veta vem som kan visa felet om Ingrid ringer, och Amina får aldrig höra att det var importen och inte hon.",
              },
            ],
            next: "Q1.slut",
            log: "Du sa till Lin att det inte spelade någon roll vem som sett felet.",
          }),
        },
        {
          id: "hennes",
          label: "”Amina har kört importen den här gången. Vi rättar det.”",
          detail: "Sant och kort. Lin vet vem hon ska fråga om detaljerna.",
          resolve: () => ({
            effects: [
              { t: "set", k: "q1_namn", v: "hennes" },
              { t: "trust", who: "amina", d: -1, why: "Det lät som att felet var hennes." },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K3",
                level: "ej",
                why: "Lin vet nu vem hon ska fråga, men det låter som att Amina orsakade felet. Inget ni visste pekade åt det hållet, och det var just det hon var rädd för.",
              },
            ],
            next: "Q1.slut",
            log: "Du sa till Lin att Amina hade kört importen och att ni rättar det.",
          }),
        },
      ],
    },
    {
      id: "Q1.slut",
      case: "Q1",
      title: "Fredag",
      mode: "ovning",
      setClock: 147435,
      cards: ["jamforelse_vanta_eskalera"],
      pausable: true,
      body: (c) => [
        {
          text: "Påskliljan har fallit ur pappmuggen på whiteboarden. Den ligger kvar på hyllan under, och ingen har slängt den.",
        },
        ...(c.is("q1_paus")
          ? [
              {
                text: "Amina och Tobias jämförde Väst rad för rad med februari. Det var bara dubbletter. Rapporten gick 12.40, och Ingrid presenterade rätt siffror för sin ledning. Hon skrev ett mejl efteråt med en enda rad: ”Tack för att ni sa till i tid.”",
              },
            ]
          : []),
        ...(c.is("q1_skickad")
          ? [
              {
                text: "Ingrid ringer Lin 09.02. Väst är dubbelt så stort som i februari, och någon i Hallbergs ledning frågade varför. Lin står i glasrummet med telefonen mot örat och tittar ut mot er.",
              },
            ]
          : []),
        ...(c.is("q1_skickad") && c.knows("du", "rapport_skickad")
          ? [{ kind: "tanke" as const, text: "Det är andra gången." }]
          : []),
        ...(c.flag("q1_namn") === "adress"
          ? [
              {
                text: "Amina sitter i köket med en kopp te när du kommer in. Hon säger att Lin frågade henne hur hon hittade det.",
              },
            ]
          : []),
        ...(c.flag("q1_namn") === "adress"
          ? [{ who: "amina", text: "”Jag sa att jag såg det i februari också. Hon skrev upp det.”" }]
          : []),
        ...(c.flag("q1_namn") === "adress"
          ? [
              {
                text: "Senare, i avvikelselistan, står en ny rad i hennes namn: ”Väst skickar ibland två filer samma dag. Kolla dubbletter den första i månaden. /A”",
              },
            ]
          : []),
        ...(c.flag("q1_namn") === "hennes"
          ? [
              {
                text: "Amina har bokat ett samtal med Lin. Ämnet är ”Importen i mars”. Hon har skrivit ett utkast till en ursäkt, och du ser det på hennes skärm när du går förbi.",
              },
            ]
          : []),
        ...(c.flag("q1_namn") === "ingen"
          ? [
              {
                text: "Amina har kört om februari för att se om hon gjorde fel då också. Ingen har sagt något annat till henne.",
              },
            ]
          : []),
        ...(c.flag("pe1_beslut") === "grind"
          ? [
              {
                kind: "notis" as const,
                text: "Erik, 08.40: ”Ni måste ta bort dubbletterna i Väst varje månad. Jag trodde att någon visste.”",
              },
            ]
          : []),
        ...(c.is("q1_ratta")
          ? [
              {
                text: "Rapporten gick 12.00 med rätt siffror för Väst. På eftermiddagen frågade Tobias Lin varför någon hade ändrat i importen. Lin kommer förbi ditt skrivbord.",
              },
            ]
          : []),
        ...(c.is("q1_ratta") ? [{ who: "lin", text: "”Jag hade velat veta. Det var min rapport.”" }] : []),
        {
          kind: "efterord" as const,
          text: "Den som såg avvikelsen trodde att den var hennes. Den som visste varför var på semester. Och valideringen sa grönt, för den letade inte efter det.",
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

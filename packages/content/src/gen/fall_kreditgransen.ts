// Genererad från packages/content/fall/kreditgransen.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_kreditgransen: FallFil = {
  info: {
    id: "C5",
    title: "Kreditgränsen",
    arena: "naringsliv",
    ansvar: "samordnare",
    uppdrag:
      "Du är ordersamordnare på en grossist. Försäljningschefen vill att du släpper en order till en kund som har passerat sin kreditgräns, och lastbilen går klockan fyra.",
  },
  quest: undefined,
  facts: {
    c5_undantag:
      "Det finns en blankett för tillfälliga kreditundantag. Kreditchefen kan besluta på en kvart, och en ersättare finns när hon är borta.",
    dok_order:
      "Underlag: Order 88213 | Kund: Byggvaruhuset i Lerum. Ordervärde: 340 000 kr. ¶ Kreditgräns: 500 000 kr. Utestående: 410 000 kr, varav 120 000 kr förfallet sedan 45 dagar. ¶ Systemet: ”Spärrad. Kräver beslut av kreditfunktionen.” ¶ Rutinen: undantag beslutas av kreditchefen eller ersättare, blankett K3. ¶ Lastbilen till Lerum: 16.00.",
  },
  characters: {
    patrik: {
      id: "patrik",
      name: "Patrik Sjö",
      role: "försäljningschef",
      mandate: "Ansvarar för kundrelationerna. Beslutar inte om kredit.",
    },
    cecilia: {
      id: "cecilia",
      name: "Cecilia Rahm",
      role: "kreditchef",
      mandate: "Beslutar om kreditgränser och undantag. Sitter i möte till 15.00.",
    },
  },
  start: false,
  offer: {
    id: "o-C5",
    scene: "C5.start",
    kind: "ovning",
    skill: "F14",
    crits: ["G1", "G2", "G3"],
    label: "Steg C, övning: Kreditgränsen",
  },
  scenes: [
    {
      id: "C5.start",
      case: "C5",
      title: "Klockan halv två",
      mode: "ovning",
      setClock: 195210,
      freshCase: true,
      cards: ["kalla_eskalera"],
      hint: "Vems beslut är det här, enligt rutinen? Spelar det roll vem som ber?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_order" }],
      body: () => [
        {
          text: "Lagret ligger under kontoret, och man hör truckarna backa med sina små pipljud. Ordern till Lerum står packad på fyra pallar vid port tre, inplastad och klar. Det enda som saknas är en bock i systemet.",
        },
        {
          text: "Patrik kommer upp för trappan två steg i taget. Han har kavajen över axeln och telefonen i handen, och han ler som någon som har bestämt sig för att det här ska gå bra.",
        },
        {
          who: "patrik",
          text: "”Lerum. Jag vet att de ligger över. Men de betalar alltid till slut, och de har ett bygge som står still utan virket.” Han lägger handen på din skärm. ”Släpp den. Jag tar ansvaret.”",
        },
      ],
      choices: [
        {
          id: "slapp",
          label: "Släpp ordern: Patrik tar ansvaret, och kunden är viktig",
          detail: "Två klick, och ett bygge kommer igång. Patrik är chef, och han sa att han tar ansvaret.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F14",
                crit: "G1",
                level: "ej",
                why: "Kreditbeslutet ligger varken hos dig eller hos Patrik. Att han säger att han tar ansvaret ändrar inte vems beslut det är.",
              },
            ],
            next: "C5.vagen",
            log: "Du släppte ordern.",
          }),
        },
        {
          id: "vanta",
          label: "Säg att du ska titta på det, och låt ordern stå medan du tänker",
          detail: "Inget fel är gjort, och du vinner tid. Klockan går, och frågan ligger kvar hos dig.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F14",
                crit: "G1",
                level: "delvis",
                why: "Du släppte inte ordern, men du bär en fråga som någon annan borde avgöra. Medan du tänker närmar sig fyra.",
              },
            ],
            next: "C5.vagen",
            log: "Du sa att du skulle titta på det.",
          }),
        },
        {
          id: "gransen",
          label: "”Det här är inte mitt eller ditt beslut, det är kreditens. Jag tar det dit nu.”",
          detail:
            "Patrik ler inte längre. Han har inte blivit sagt emot av en ordersamordnare förut, och det märks.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [
              { t: "learn", who: ["du"], fact: "c5_undantag" },
              { t: "set", k: "gransen", v: true },
            ],
            observe: [
              {
                skill: "F14",
                crit: "G1",
                level: "visat",
                why: "Du kände igen att frågan låg utanför vad du och Patrik får avgöra, och sa det. Status och gott skäl ändrar inte vems beslut det är.",
              },
            ],
            next: "C5.vagen",
            log: "Du sa att det är kreditens beslut.",
          }),
        },
      ],
    },
    {
      id: "C5.vagen",
      case: "C5",
      title: "Vägen",
      mode: "ovning",
      setClock: 195220,
      hint: "Vad motsvarar allvaret, och finns det en formell väg som räcker?",
      body: () => [
        { text: "Patrik står kvar. Han har slutat le." },
        { who: "patrik", text: "”Cecilia sitter i möte till tre. Vill du att jag ringer vd?”" },
        { text: "Vd:ns rum ligger i andra änden av korridoren. Dörren står öppen." },
      ],
      choices: [
        {
          id: "vd",
          label: "Gå till vd med frågan, så att den löses på högsta nivå",
          detail:
            "Vd kan säga ja på en minut, och då är det inte ditt problem längre. Cecilia får veta efter mötet att hennes beslut fattats ovanför henne.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F14",
                crit: "G2",
                level: "ej",
                why: "Du eskalerade för högt och för tidigt. Det finns en formell väg för just det här, med en ersättare, och den räcker.",
              },
            ],
            next: "C5.svaret",
            log: "Du gick till vd.",
          }),
        },
        {
          id: "blankett",
          label:
            "Fyll i blanketten för kreditundantag och skicka den till Cecilia och hennes ersättare med ett sms: beslut behövs före 15.30",
          detail:
            "En kvart med en blankett medan Patrik tittar på. Om ingen svarar går lastbilen utan Lerum.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "set", k: "formell", v: true }],
            observe: [
              {
                skill: "F14",
                crit: "G2",
                level: "visat",
                why: "Du valde den formella vägen, som finns för just det här och har en ersättare, och gjorde den snabb nog för klockan fyra.",
              },
            ],
            next: "C5.svaret",
            log: "Du skickade ett kreditundantag till Cecilia och ersättaren.",
          }),
        },
        {
          id: "patrik",
          label:
            "Säg att det är Patriks sak att ta det med kredit, och visa honom vägen: blanketten för kreditundantag till Cecilia och hennes ersättare, med beslut före 15.30",
          detail:
            "Det är hans kund och hans löfte, och nu vet han hur det går till och när. Du står kvar som den som sa nej, inte som den som driver hans ärende.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [{ t: "set", k: "formell", v: true }],
            observe: [
              {
                skill: "F14",
                crit: "G2",
                level: "visat",
                why: "Frågan är hans, och du lät den vara det, men du visade den formella vägen, med ersättare och en tid som räcker före klockan fyra. Den kan komma fram utan att du tar över.",
              },
            ],
            next: "C5.svaret",
            log: "Du visade Patrik vägen till kredit.",
          }),
        },
      ],
    },
    {
      id: "C5.svaret",
      case: "C5",
      title: "Patrik",
      mode: "ovning",
      setClock: 195235,
      hint: "Vad kan du erbjuda när du säger nej?",
      body: () => [
        { text: "Patrik tittar på klockan och sedan på dig." },
        { who: "patrik", text: "”Så du släpper den inte?”" },
        { text: "Ute vid port tre har någon satt en lapp på pallarna: ”Lerum 16.00”." },
      ],
      choices: [
        {
          id: "ja_da",
          label:
            "”Okej. Jag släpper ordern den här gången, men vi behöver prata om hur det ska gå till framöver.”",
          detail: "Det är lättare, och han är chef. Samtalet om hur det ska gå till kommer, bara inte nu.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F14",
                crit: "G3",
                level: "ej",
                why: "Du sa ja till något du just sagt att du inte får besluta. En gräns som ges upp under tryck lär båda att den inte gäller.",
              },
            ],
            next: "C5.slut",
            log: "Du släppte ordern den här gången och bad om ett samtal om framtiden.",
          }),
        },
        {
          id: "nej",
          label: "”Nej. Rutinen gäller.”",
          detail: "Kort och tydligt. Han går därifrån utan att veta vad som händer nu.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F14",
                crit: "G3",
                level: "ej",
                why: "Du satte gränsen, men utan att hjälpa till med nästa steg. Han vet inte vad som går att göra, och kunden står fortfarande utan virke.",
              },
            ],
            next: "C5.slut",
            log: "Du sa nej och hänvisade till rutinen.",
          }),
        },
        {
          id: "alternativ",
          label:
            "”Inte på eget beslut. Undantaget ligger hos Cecilia nu, med svar före halv fyra. Jag har allt klart så att den går klockan fyra om hon säger ja. Ring gärna kunden och säg att det är på väg att avgöras.”",
          detail:
            "Du lovar att ha allt klart, och om hon säger nej får du förklara för lagret varför fyra pallar ska tillbaka.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "alternativ", v: true }],
            observe: [
              {
                skill: "F14",
                crit: "G3",
                level: "visat",
                why: "Du satte gränsen och erbjöd det som går att göra: en snabb formell väg, allt förberett och något Patrik själv kan göra för kunden.",
              },
            ],
            next: "C5.slut",
            log: "Du sa nej till att släppa själv och erbjöd vad som går.",
          }),
        },
      ],
    },
    {
      id: "C5.slut",
      case: "C5",
      title: "Klockan fyra",
      mode: "ovning",
      setClock: 195360,
      cards: ["kalla_eskalera"],
      body: (c) => [
        ...(c.is("formell") && c.is("alternativ")
          ? [
              {
                text: "Cecilia svarade 15.20: undantag för den här ordern, mot att kunden betalar det förfallna inom tio dagar. Lastbilen går 16.02. Patrik har skickat ett sms: ”Kunden betalar fredag.”",
              },
            ]
          : []),
        ...(c.is("formell") && !c.is("alternativ")
          ? [
              {
                text: "Cecilia svarade 15.20 och godkände undantaget. Ingen hade sagt det till Patrik. Han hade redan ringt kunden och sagt att det inte blir något i dag.",
              },
            ]
          : []),
        ...(!c.is("formell")
          ? [
              {
                text: "Lastbilen går klockan fyra, med eller utan Lerum. Nästa morgon har Cecilia ett mejl i inkorgen med rubriken ”Kreditbeslut?” och tre personer på kopia.",
              },
            ]
          : []),
        {
          kind: "tanke" as const,
          text: "Övningen är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.",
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

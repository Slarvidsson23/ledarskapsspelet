// Genererad från packages/content/fall/gympasalen.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_gympasalen: FallFil = {
  info: {
    id: "A5",
    title: "Gympasalen",
    arena: "forening",
    ansvar: "fortroendevald",
    uppdrag:
      "Du sitter i styrelsen för en innebandyförening. Föräldrar vill att barnen får träna på lördagar, och du har lovat att ta reda på om det går.",
  },
  quest: undefined,
  facts: {
    a5_bokning:
      "Lediga tider i kommunens hallar bokas av föreningens bokningskontakt direkt hos fritidsförvaltningens bokning. Ansökan för hösten ska vara inne senast den 1 september.",
    a5_ledig:
      "Arvid säger att salen står tom på lördagar sedan badmintonklubben slutade i våras. Han har nycklarna och vet att lampan i förrådet är trasig.",
    a5_ledare:
      "Två föräldrar har sagt att de kan leda träningen om någon visar dem hur man öppnar och larmar av.",
    dok_protokoll:
      "Underlag: Protokoll från årsmötet, mars | § 9 Val av funktionärer: Till föreningens bokningskontakt mot kommunen valdes du. ¶ § 11 Styrelsen får besluta om nya träningsgrupper. Den som har ett uppdrag får sköta det inom ramen för uppdraget. ¶ Mejl från fritidsförvaltningen, juni: ”Ansökan om tider för hösten: senast 1 september, via bokningskontakten.”",
  },
  characters: {
    sofie: {
      id: "sofie",
      name: "Sofie Strand",
      role: "ordförande i föreningen",
      mandate: "Leder styrelsen. Känner kommunalråden och brukar ”fixa saker”.",
    },
    arvid: {
      id: "arvid",
      name: "Arvid Holm",
      role: "vaktmästare i skolan där gympasalen ligger",
      mandate: "Öppnar och låser salen. Anställd av kommunen.",
    },
  },
  start: false,
  offer: {
    id: "o-A5",
    scene: "A5.start",
    kind: "ovning",
    skill: "F7",
    crits: ["B1", "B2", "B3"],
    label: "Steg A, övning: Gympasalen",
  },
  scenes: [
    {
      id: "A5.start",
      case: "A5",
      title: "Söndag kväll",
      mode: "ovning",
      setClock: 342510,
      freshCase: true,
      cards: ["kalla_mandat"],
      hint: "Vem kan faktiskt ge er tiden, och vad står det om din egen roll?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_protokoll" }],
      body: () => [
        {
          text: "Föräldragruppens chatt har fått fyrtio nya meddelanden sedan lunch. Någon har lagt in en bild på en tom gympasal med ribbstolar och ett skolbord i hörnet, och under bilden har sex föräldrar skrivit ungefär samma sak: varför inte här, varför inte lördagar?",
        },
        {
          text: "Barnen är nio och tio år. De har tränat en gång i veckan hela förra säsongen, och nu vill de ha två.",
        },
        {
          text: "Du har lovat att ta reda på det. Det var i förbifarten, vid kiosken, och det kändes inte som ett löfte då.",
        },
        { text: "Sofie har skickat ett sms: ”Ska jag ringa någon på kommunen? Jag känner ju folk.”" },
      ],
      choices: [
        {
          id: "sofie",
          label: "Tacka ja till Sofies erbjudande: hon känner folk på kommunen och får saker gjorda",
          detail:
            "Ingen tid för dig. Hon har kontakterna och ordförandens tyngd. Hon brukar ringa kommunalråd, inte bokningen.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F7",
                crit: "B1",
                level: "ej",
                why: "Sofie har mest inflytande, men det är inte hon eller de hon känner som delar ut tider. Det gör fritidsförvaltningens bokning, via föreningens bokningskontakt.",
              },
            ],
            next: "A5.mandag",
            log: "Du lät Sofie ringa någon hon känner på kommunen.",
          }),
        },
        {
          id: "arvid",
          label:
            "Fråga vaktmästaren Arvid om salen är ledig, och ta sedan hans svar till fritidsförvaltningens bokning",
          detail:
            "Tio minuter i morgon med Arvid, och sedan ett mejl. Han vet mer om salen än någon annan, men han kan inte boka den åt er.",
          minutes: 20,
          resolve: () => ({
            minutes: 20,
            effects: [
              { t: "learn", who: ["du"], fact: "a5_ledig" },
              { t: "learn", who: ["du"], fact: "a5_bokning" },
            ],
            observe: [
              {
                skill: "F7",
                crit: "B1",
                level: "visat",
                why: "Du tog reda på det den som känner salen vet, och vände dig sedan till dem som delar ut tiderna. En väg via kunskapen före beslutet, i stället för direkt till bokningen.",
              },
            ],
            next: "A5.mandag",
            log: "Du frågade Arvid om salen och tog svaret till bokningen.",
          }),
        },
        {
          id: "bokning",
          label: "Läs vad som gäller och vänd dig till fritidsförvaltningens bokning, som delar ut tiderna",
          detail:
            "En halvtimme med protokoll och kommunens webbsida en söndagskväll. Föräldrarna väntar på ett svar i chatten, och det här är inget svar.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "learn", who: ["du"], fact: "a5_bokning" }],
            observe: [
              {
                skill: "F7",
                crit: "B1",
                level: "visat",
                why: "Du tog reda på vem som faktiskt delar ut tiderna och hur man når dem. Det är varken den med mest inflytande eller den som är lättast att nå.",
              },
            ],
            next: "A5.mandag",
            log: "Du tog reda på att bokningen delar ut tiderna.",
          }),
        },
      ],
    },
    {
      id: "A5.mandag",
      case: "A5",
      title: "Måndag",
      mode: "ovning",
      setClock: 333690,
      hint: "Står det något i protokollet om vad du själv får göra?",
      body: (c) => [
        ...(c.knows("du", "a5_bokning")
          ? [
              {
                kind: "tanke" as const,
                text: "Ansökan ska in senast den 1 september, via bokningskontakten. Det är om åtta dagar.",
              },
            ]
          : []),
        ...(c.knows("du", "a5_ledig")
          ? [{ kind: "tanke" as const, text: "Salen står tom på lördagar sedan i våras." }]
          : []),
        {
          text: "Styrelsemötet är på torsdag. Sofie har satt upp ”lördagsträning” som sista punkt, efter budgeten och klubbdräkterna. Sista punkten brukar inte hinnas med.",
        },
        { text: "En pappa skriver i chatten: ”Så blir det lördagar eller inte?”" },
      ],
      choices: [
        {
          id: "vanta",
          label: "Vänta på styrelsens beslut på torsdag innan du gör något",
          detail:
            "Ingen tid nu, och ingen kan säga att du gått förbi styrelsen. Sista punkten brukar flyttas till nästa möte, i oktober.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F7",
                crit: "B2",
                level: "ej",
                why: "Att söka tider är ditt uppdrag som bokningskontakt, och styrelsen behöver inte besluta det. Att vänta på lov för det riskerar fristen.",
              },
            ],
            next: "A5.vem",
            log: "Du väntade på styrelsens beslut.",
          }),
        },
        {
          id: "lova",
          label: "Skriv i chatten att det blir lördagar från september",
          detail:
            "Två minuter. Föräldrarna får sitt svar, och det är troligt att det går. Tiden är inte beviljad, och ingen har sagt vem som leder.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F7",
                crit: "B2",
                level: "ej",
                why: "Du lovade något som varken du eller styrelsen kan besluta: tiden delas ut av kommunen. Att ta ett beslut som inte är ens eget är lika mycket fel som att vänta på lov.",
              },
            ],
            next: "A5.vem",
            log: "Du lovade föräldrarna lördagsträning från september.",
          }),
        },
        {
          id: "ansok",
          label:
            "Skicka ansökan nu, som bokningskontakt, och skriv i chatten vad som är gjort och vad som återstår",
          detail:
            "En kvart. Sofie kan tycka att det borde ha tagits på styrelsemötet, och föräldrarna får ett ”kanske” i stället för ett ja.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "set", k: "ansokt", v: true }],
            observe: [
              {
                skill: "F7",
                crit: "B2",
                level: "visat",
                why: "Att söka tider är ditt uppdrag enligt protokollet, så du gjorde det. Att lova tiden låg inte hos dig, så det gjorde du inte. Du skilde det ena från det andra.",
              },
            ],
            next: "A5.vem",
            log: "Du sökte tiden som bokningskontakt och berättade vad som återstår.",
          }),
        },
      ],
    },
    {
      id: "A5.vem",
      case: "A5",
      title: "Vem behövs",
      mode: "ovning",
      setClock: 336480,
      hint: "Vem behöver vad av vem för att det ska fungera en lördag?",
      body: (c) => [
        ...(c.is("ansokt")
          ? [
              {
                text: "Bokningen har svarat: salen är ledig lördagar 10–12, och tiden är preliminärt er om ni kan visa vem som ansvarar på plats.",
              },
            ]
          : []),
        ...(!c.is("ansokt")
          ? [
              {
                text: "Det har inte hänt något med tiden än. Arvid har satt upp en lapp på salens dörr: ”Lördagar: ingen verksamhet.”",
              },
            ]
          : []),
        {
          text: "En lördag i en gympasal kräver någon som låser upp, någon som larmar av, och någon som leder tjugo barn i två timmar. Ingen av de tränare ni har kan på lördagar.",
        },
      ],
      choices: [
        {
          id: "sofie_fixar",
          label: "Lämna åt Sofie att lösa det praktiska: hon är ordförande",
          detail:
            "Det sparar dig tid, och hon är bra på att få saker gjorda. Det praktiska kräver nycklar hon inte har och ledare hon inte frågat.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F7",
                crit: "B3",
                level: "ej",
                why: "Du ser bara den formella linjen. Sofie har ansvaret, men varken nycklarna, kunskapen om salen eller ledarna. Det har andra.",
              },
            ],
            next: "A5.slut",
            log: "Du lämnade det praktiska åt Sofie.",
          }),
        },
        {
          id: "betala",
          label: "Föreslå att föreningen köper in larmtjänst och anlitar en betald tränare",
          detail:
            "Det löser allt på en gång, och ingen förälder behöver ta ansvar. Det kostar mer än en termins medlemsavgifter.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F7",
                crit: "B3",
                level: "delvis",
                why: "Du ser vad som behövs, men inte vem som redan har det. Arvid har nycklarna och kunskapen, och två föräldrar har erbjudit sig.",
              },
            ],
            next: "A5.slut",
            log: "Du föreslog betald tränare och larmtjänst.",
          }),
        },
        {
          id: "roller",
          label:
            "Be Arvid visa två föräldrar som vill leda hur man öppnar och larmar av, och föreslå att de blir ledare med Sofie som ansvarig mot kommunen",
          detail:
            "Två samtal och en halvtimme i salen en vardagskväll. Arvid får ett extra jobb, och det är ingen som betalar honom för det.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "learn", who: ["du"], fact: "a5_ledare" }],
            observe: [
              {
                skill: "F7",
                crit: "B3",
                level: "visat",
                why: "Du såg vem som har vad: Arvid nycklarna och kunskapen om salen, föräldrarna tiden, Sofie ansvaret mot kommunen. Var och en fick en roll som motsvarar det.",
              },
            ],
            next: "A5.slut",
            log: "Du gav Arvid, två föräldrar och Sofie var sin roll.",
          }),
        },
      ],
    },
    {
      id: "A5.slut",
      case: "A5",
      title: "En lördag i september",
      mode: "ovning",
      setClock: 370680,
      cards: ["kalla_mandat"],
      body: (c) => [
        ...(c.is("ansokt") && c.knows("du", "a5_ledare")
          ? [
              {
                text: "Klockan tio är salen upplåst och lampan i förrådet utbytt. Två föräldrar har visselpipor runt halsen som de inte riktigt vet hur man använder. Tjugo barn springer runt ribbstolarna.",
              },
            ]
          : []),
        ...(c.is("ansokt") && !c.knows("du", "a5_ledare")
          ? [
              {
                text: "Tiden är beviljad, men ingen har nycklarna. Klockan tio står tjugo barn utanför en låst dörr i regnet. Någon ringer Sofie.",
              },
            ]
          : []),
        ...(!c.is("ansokt")
          ? [
              {
                text: "Salen är mörk. På dörren sitter Arvids lapp kvar, nu med en ny rad: ”Badmintonklubben från oktober.”",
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

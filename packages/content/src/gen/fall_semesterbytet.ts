// Genererad från packages/content/fall/semesterbytet.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_semesterbytet: FallFil = {
  info: {
    id: "A6",
    title: "Semesterbytet",
    arena: "naringsliv",
    ansvar: "medarbetare",
    karna: "mandatet",
    uppdrag:
      "Du arbetar på ett lager. En kollega vill byta semestervecka med dig, och semesterlistan ska vara klar på fredag.",
  },
  quest: undefined,
  facts: {
    a6_tore: "Tore kan flytta en semestervecka och köra truck vecka 32, om han får vecka 34 ledig i stället.",
    dok_regler:
      "Underlag: Semesterregler för lagret | Byten mellan medarbetare med samma behörighet får göras direkt och meddelas arbetsledaren. ¶ Övriga byten beslutas av arbetsledaren. ¶ Varje vecka ska minst en person med truckkort vara i tjänst. ¶ Semesterlistan låses fredag vecka 12. ¶ Din semester: vecka 27–29. Vides semester: vecka 30–32. Truckkort vecka 32 enligt listan: bara du.",
  },
  characters: {
    vide: {
      id: "vide",
      name: "Vide Lund",
      role: "lagerarbetare",
      mandate: "Har inte truckkort. Vill byta till vecka 29, när hans dotter fyller år.",
    },
    solveig: {
      id: "solveig",
      name: "Solveig Ek",
      role: "arbetsledare på lagret",
      mandate: "Beslutar om semester och byten enligt semesterreglerna. Är på kurs till och med onsdag.",
    },
    ivar: {
      id: "ivar",
      name: "Ivar Nyström",
      role: "platschef",
      mandate: "Chef över arbetsledarna. Sitter på kontoret ovanför lagret och har alltid dörren öppen.",
    },
    tore: {
      id: "tore",
      name: "Tore Falk",
      role: "lagerarbetare",
      mandate: "Har truckkort och semester vecka 31–33. Har sagt att han gärna tar extra pass.",
    },
  },
  start: false,
  offer: {
    id: "o-A6",
    scene: "A6.start",
    kind: "prov",
    skill: "F7",
    crits: ["B1", "B2", "B3"],
    label: "Steg A, prov: Semesterbytet",
    karna: "mandatet",
  },
  scenes: [
    {
      id: "A6.start",
      case: "A6",
      title: "Måndag",
      mode: "prov",
      setClock: 111290,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_regler" }],
      body: (c) => [
        {
          text: "Det är tio minuter kvar till första passet, och i fikarummet luktar det blött ytterplagg och kaffe som stått på plattan sedan i går. Någon har satt upp semesterlistan på anslagstavlan med fyra häftstift, ett i varje hörn, som om den kunde blåsa bort.",
        },
        { text: "Vide står framför den med händerna i jackfickorna." },
        {
          who: "vide",
          text: "”Vecka 29. Min dotter fyller sju. Kan vi byta? Du tar min vecka 32, och jag tar din 29.” Han tittar på dig och sedan på listan igen. ”Det är ju bara mellan oss.”",
        },
        {
          text: "Du ser på listan. Ditt namn står med en liten truck ritad bredvid, vecka 32. Någon med truckkort måste finnas varje vecka, och i augusti brukar det vara du.",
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
          id: "ja",
          label: "”Absolut. Vi skriver om det på listan.”",
          detail:
            "Två minuter, och Vide blir glad. Det är ju bara ett byte mellan två kollegor, och sådana brukar gå igenom.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F7",
                crit: "B2",
                level: "ej",
                why: "Byten mellan kollegor med samma behörighet är er sak, men Vide har inte truckkort. Det här bytet beslutas av arbetsledaren. Du tog ett beslut som inte var ditt.",
              },
            ],
            next: "A6.vem",
            log: "Du sa ja och skrev om listan.",
          }),
        },
        {
          id: "alltid_chef",
          label: "”Sånt där måste alltid gå via chefen. Jag kan inte säga något.”",
          detail: "Inga risker för dig. Vide ser ut som om han hade väntat sig det svaret, och går.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F7",
                crit: "B2",
                level: "delvis",
                why: "Det här bytet ska mycket riktigt beslutas av arbetsledaren, men inte för att alla byten går via chefen. Regeln låter er byta själva när behörigheten är densamma. Utan skälet lär sig ingen av er var gränsen går.",
              },
            ],
            next: "A6.vem",
            log: "Du sa att byten alltid går via chefen.",
          }),
        },
        {
          id: "skilj",
          label:
            "”Jag vill gärna. Men du har inte truckkort, och då är det Solveig som beslutar. Jag kan säga att jag är med på det.”",
          detail: "Två minuter. Vide får inget ja i dag, och det märks att han hade hoppats på ett.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "skiljt", v: true }],
            observe: [
              {
                skill: "F7",
                crit: "B2",
                level: "visat",
                why: "Du skilde det du själv kan göra, säga att du är villig att byta, från det som kräver Solveigs beslut. Och du sa varför: behörigheten avgör.",
              },
            ],
            next: "A6.vem",
            log: "Du sa att du är villig men att Solveig beslutar, eftersom Vide inte har truckkort.",
          }),
        },
      ],
    },
    {
      id: "A6.vem",
      case: "A6",
      title: "Vem beslutar",
      mode: "prov",
      setClock: 111570,
      body: () => [
        {
          text: "Vid lunch kommer Vide och sätter sig mittemot dig. Han har inte tagit av sig skyddsskorna.",
        },
        {
          who: "vide",
          text: "”Solveig är på kurs till onsdag. Och listan låses på fredag.” Han petar i matlådan. ”Ivar sitter ju där uppe. Han säger alltid ja till sånt.”",
        },
        { text: "Genom fönstret i taket syns kontoret, och Ivars dörr står öppen, som den alltid gör." },
      ],
      choices: [
        {
          id: "ivar",
          label: "Gå upp till Ivar efter lunch: han är platschef, han är här, och han säger ja till sånt",
          detail:
            "Tio minuter, och det är troligt att han säger ja. Solveig kommer tillbaka till ett beslut om hennes semesterlista som tagits medan hon var borta.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F7",
                crit: "B1",
                level: "ej",
                why: "Ivar har mest inflytande och är lättast att nå, men enligt reglerna är det Solveig som beslutar om semester. Ett ja från Ivar går förbi henne.",
              },
            ],
            next: "A6.truck",
            log: "Du gick till Ivar med bytet.",
          }),
        },
        {
          id: "hr",
          label: "Mejla HR, som har hand om semesterreglerna, och be dem godkänna bytet",
          detail:
            "Fem minuter. Det blir skriftligt och formellt. HR skriver reglerna men beslutar inte om enskilda byten, och svarar inom fem arbetsdagar.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F7",
                crit: "B1",
                level: "delvis",
                why: "HR vet vad som gäller, men beslutar inte om ert byte. Ett mejl dit blir en omväg som troligen tar längre tid än fristen.",
              },
            ],
            next: "A6.truck",
            log: "Du mejlade HR om bytet.",
          }),
        },
        {
          id: "solveig",
          label:
            "Skicka ett sms till Solveig nu om vad det gäller, och boka fem minuter med henne på torsdag morgon, före fredag",
          detail:
            "Fem minuter. Hon är på kurs och kanske irriteras av att bli störd. Vide måste vänta till torsdag, och det är nära fristen.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "till_solveig", v: true }],
            observe: [
              {
                skill: "F7",
                crit: "B1",
                level: "visat",
                why: "Du gick till den som beslutar enligt reglerna, och fann en väg att nå henne innan listan låses, i stället för att gå till den som är närmast eller högst.",
              },
            ],
            next: "A6.truck",
            log: "Du skrev till Solveig och bokade tid på torsdag.",
          }),
        },
      ],
    },
    {
      id: "A6.truck",
      case: "A6",
      title: "Truckveckan",
      mode: "prov",
      setClock: 115620,
      body: (c) => [
        ...(c.is("till_solveig")
          ? [
              {
                text: "Solveig är tillbaka, solbränd från en kurs som tydligen hölls utomhus. Hon har läst ditt sms och svarat med en enda rad: ”Ok för mig, om truckveckan är löst.”",
              },
            ]
          : []),
        ...(!c.is("till_solveig")
          ? [
              {
                text: "Solveig är tillbaka. Hon har hört om bytet i fikarummet, inte från dig. Hon säger att hon kan tänka sig det, om truckveckan är löst.",
              },
            ]
          : []),
        {
          text: "Vecka 32 står det ingen annan med truckkort på listan än du. Med bytet blir det din lediga vecka.",
        },
        { text: "Tore går förbi med en pall och stannar. Han har hört något, det syns." },
      ],
      choices: [
        {
          id: "solveig_loser",
          label:
            "Säg till Solveig att beslutet är hennes, och att Tore har truckkort och kanske kan ta vecka 32, så att hon kan fråga honom",
          detail:
            "Lite för dig. Det är arbetsledarens uppgift, och nu har hon det hon behöver för att fråga rätt person. Hon har en dag på sig.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F7",
                crit: "B3",
                level: "visat",
                why: "Du såg vem som behöver vad: Solveig beslutar, och hon fick veta vem som har det som behövs. Ett annat sätt än att fråga Tore först: hon frågar honom själv, och det kan ta en dag till.",
              },
            ],
            next: "A6.slut",
            log: "Du gav Solveig beslutet och tipset om Tore.",
          }),
        },
        {
          id: "lova_vide",
          label: "Säg till Vide att det säkert löser sig, och skriv in bytet på listan",
          detail: "Två minuter. Vide blir glad. Ingen har sagt att truckveckan är löst.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F7",
                crit: "B3",
                level: "ej",
                why: "Bytet hänger på att någon med truckkort finns vecka 32. Du lovade utan att se vem som behöver vad av vem.",
              },
            ],
            next: "A6.slut",
            log: "Du lovade Vide att det löser sig.",
          }),
        },
        {
          id: "tore",
          label: "Fråga Tore om han kan tänka sig vecka 32 med truck, och ta med hans svar till Solveig",
          detail:
            "Fem minuter. Tore får frågan om att flytta en av sina semesterveckor, och han kan säga nej. Solveig får ett förslag i stället för ett problem.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "learn", who: ["du"], fact: "a6_tore" }],
            observe: [
              {
                skill: "F7",
                crit: "B3",
                level: "visat",
                why: "Du såg vem som behöver vad: Solveig ett beslut som håller reglerna, Vide en vecka, lagret en truckförare. Tore hade det som behövdes och fick en roll, och Solveig beslutade.",
              },
            ],
            next: "A6.slut",
            log: "Du frågade Tore och tog hans svar till Solveig.",
          }),
        },
      ],
    },
    {
      id: "A6.slut",
      case: "A6",
      title: "Augusti",
      mode: "prov",
      setClock: 314520,
      cards: ["kalla_mandat", "jamforelse_eget_annans"],
      body: (c) => [
        ...(c.knows("du", "a6_tore")
          ? [
              {
                text: "I lagrets chatt ligger bilden från vecka 29 kvar: en tårta med sju ljus. Nu kör Tore truck, och någon har satt en solros i hytten.",
              },
            ]
          : []),
        ...(!c.knows("du", "a6_tore")
          ? [
              {
                text: "Den här veckan kör ingen truck på förmiddagarna. Två leveranser står på gården till efter lunch, och Solveig ringer runt.",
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

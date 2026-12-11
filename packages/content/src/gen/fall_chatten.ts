// Genererad från packages/content/fall/chatten.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_chatten: FallFil = {
  info: {
    id: "A8",
    title: "Nej i styrelsen",
    arena: "forening",
    ansvar: "fortroendevald",
    uppdrag:
      "Du sitter i styrelsen för en idrottsförenings stödförening. En ledamot har röstat nej två gånger och slutat svara i chatten, och ordföranden tycker att hon motarbetar styrelsen.",
  },
  quest: undefined,
  facts: {
    a8_chatten:
      "Solbritt finns inte med i styrelsens chatt sedan den 3:e. Hon har fått förslagen bara via föreningens e-postlista, där bilagorna inte följer med.",
    dok_styrelsen:
      "Underlag: Styrelsens e-postlista och chatt | Förslag 1, loppis i maj, budget i bilaga. Solbritts svar via e-post: ”Nej, underlaget saknas.” ¶ Förslag 2, nya tröjor, offert i bilaga. Solbritts svar: ”Nej, se ovan.” ¶ Chatten: 41 meddelanden sedan den 3:e, inga från Solbritt. ¶ Chattens medlemslista: 6 av 7 ledamöter.",
  },
  characters: {
    solbritt: {
      id: "solbritt",
      name: "Solbritt Hagman",
      role: "ledamot, kassör tidigare år",
      mandate: "Har suttit i styrelsen i åtta år. Bytte telefon i början av månaden.",
    },
    orvar: {
      id: "orvar",
      name: "Orvar Lindqvist",
      role: "ordförande",
      mandate: "Leder styrelsen. Föreslog både den nya loppisen och de nya tröjorna.",
    },
  },
  start: true,
  offer: {
    id: "o-A8",
    scene: "A8.start",
    kind: "ovning",
    skill: "F5",
    crits: ["O1", "O2", "O3"],
    label: "Steg A, övning: Nej i styrelsen",
  },
  scenes: [
    {
      id: "A8.start",
      case: "A8",
      title: "Tisdag kväll",
      mode: "ovning",
      setClock: 143760,
      freshCase: true,
      cards: ["kalla_attribution"],
      hint: "Vad har Solbritt faktiskt skrivit, och vad har du lagt till?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_styrelsen" }],
      body: () => [
        {
          text: "Orvar ringer medan du diskar. Han har två röster i telefonen, den vänliga och den andra, och det är den andra nu.",
        },
        {
          who: "orvar",
          text: "”Hon har röstat nej två gånger. Och i chatten är hon helt tyst. Jag tror att hon motarbetar oss sedan valet i mars. Vad tror du?”",
        },
        {
          text: "Du torkar händerna. Det var Solbritt som var kassör i sex år, och som räknade loppiskassan på köksbordet med en miniräknare som skrev ut på papper.",
        },
      ],
      choices: [
        {
          id: "motarbetar",
          label: "”Jag undrar om det sitter kvar från valet, att hon inte blev omvald som kassör.”",
          detail:
            "Det är ärligt och kan stämma. Orvar får ett motiv, och han kommer att minnas att det var du som sa det.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "bild", v: "motiv" }],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "ej",
                why: "Du gav Orvar ett motiv: att hon är sårad efter valet. Det du faktiskt vet är två nej och en tystnad. Motivet lade du till.",
              },
            ],
            next: "A8.forklaringar",
            log: "Du sa att Solbritt nog inte kommit över valet.",
          }),
        },
        {
          id: "upptagen",
          label: "”Hon har säkert mycket annat nu. Vi ska inte vara hårda mot henne.”",
          detail:
            "Vänligt, och det skyddar henne. Det är en gissning om varför, och Orvar kan börja planera efter den.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "bild", v: "vanlig" }],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "delvis",
                why: "Du varnar för att döma, men lägger själv till en förklaring. Också en vänlig gissning styr hur Orvar läser det som hänt.",
              },
            ],
            next: "A8.forklaringar",
            log: "Du sa att Solbritt säkert har mycket annat.",
          }),
        },
        {
          id: "beskriv",
          label:
            "”Hon har svarat nej två gånger med ’underlaget saknas’, och hon har inte skrivit i chatten. Varför vet jag inte än.”",
          detail: "Exakt, och det låter som att du tar hennes parti. Orvar ville ha en åsikt.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "bild", v: "oppen" }],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "visat",
                why: "Du beskrev vad hon faktiskt skrivit, också orden ”underlaget saknas”, och sa att orsaken är okänd.",
              },
            ],
            next: "A8.forklaringar",
            log: "Du beskrev vad Solbritt skrivit, utan att gissa varför.",
          }),
        },
      ],
    },
    {
      id: "A8.forklaringar",
      case: "A8",
      title: "Innan mötet",
      mode: "ovning",
      setClock: 145080,
      hint: "Går någon förklaring att kontrollera?",
      body: (c) => [
        ...(c.flag("bild") === "motiv"
          ? [
              {
                text: "Orvar sa att han har tänkt likadant och att han tänker ta upp det på torsdagens möte.",
              },
            ]
          : []),
        ...(c.flag("bild") === "vanlig" ? [{ text: "Orvar sa ”kanske” och att ni får se på torsdag." }] : []),
        ...(c.flag("bild") === "oppen"
          ? [{ text: "Orvar var tyst en stund och sa sedan att han inte tänkt på vad hon skrev." }]
          : []),
        { text: "Styrelsemötet är i morgon. Du har chatten och e-postlistan i telefonen." },
      ],
      choices: [
        {
          id: "rakt",
          label:
            "Skriv i chatten att ni behöver vara överens i styrelsen och att nej utan förklaring sätter stopp för allt",
          detail: "Två minuter. Alla förstår vem det gäller.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F5",
                crit: "O2",
                level: "ej",
                why: "Meddelandet bygger på en förklaring, att hon säger nej för att sätta stopp. Du prövade inte om det stämmer, och hon kanske inte ens läser chatten.",
              },
            ],
            next: "A8.nytt",
            log: "Du skrev i chatten om att vara överens.",
          }),
        },
        {
          id: "fraga_annan",
          label: "Fråga vice ordföranden vad hon tror om Solbritt",
          detail:
            "Fem minuter. Hon känner Solbritt sedan länge. Det blir ett samtal om Solbritt utan Solbritt.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F5",
                crit: "O2",
                level: "delvis",
                why: "Du sökte en annan bild, men frågade efter en tolkning, inte efter något som går att kontrollera.",
              },
            ],
            next: "A8.nytt",
            log: "Du frågade vice ordföranden vad hon tror.",
          }),
        },
        {
          id: "kolla",
          label:
            "Skriv upp tre möjliga förklaringar och kontrollera den som går: vilka finns i chatten, och vad skickades via e-postlistan?",
          detail: "En kvart med två appar och en lista. Det känns som att utreda en vän.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "learn", who: ["du"], fact: "a8_chatten" }],
            observe: [
              {
                skill: "F5",
                crit: "O2",
                level: "visat",
                why: "Du prövade fler förklaringar och kontrollerade den som gick: Solbritt finns inte i chatten, och bilagorna följer inte med på e-postlistan.",
              },
            ],
            next: "A8.nytt",
            log: "Du kontrollerade chatten och e-postlistan.",
          }),
        },
      ],
    },
    {
      id: "A8.nytt",
      case: "A8",
      title: "Styrelsemötet",
      mode: "ovning",
      setClock: 146590,
      hint: "Vad säger det nya om bilden du hade?",
      body: (c) => [
        ...(c.knows("du", "a8_chatten")
          ? [
              {
                kind: "tanke" as const,
                text: "Hon finns inte i chatten sedan hon bytte telefon. Bilagorna kom aldrig fram.",
              },
            ]
          : []),
        {
          text: "Solbritt kommer till mötet med en plastficka. Hon lägger den på bordet innan någon hunnit säga något.",
        },
        {
          who: "solbritt",
          text: "”Jag har mejlat två gånger och bett om budgeten och offerten. Jag röstar inte på något jag inte sett. Och chatten har tystnat för mig sedan jag bytte telefon.”",
        },
        { text: "Det blir tyst. Orvar tittar på plastfickan." },
        { who: "orvar", text: "”Du kunde ha ringt.”" },
      ],
      choices: [
        {
          id: "ringt",
          label: "Håll med Orvar om att hon kunde ha ringt någon, och föreslå att ni tar det med henne",
          detail: "Det stämmer, och det är lättare att inte gå emot ordföranden.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F5",
                crit: "O3",
                level: "ej",
                why: "Det nya säger att hon inte sett underlaget och inte varit med i chatten. Du höll fast vid den del av den första bilden som nu är det minsta i saken.",
              },
            ],
            next: "A8.slut",
            log: "Du höll med Orvar om att hon kunde ha ringt.",
          }),
        },
        {
          id: "glom",
          label: "Föreslå att ni glömmer det och röstar om igen",
          detail: "Det skonar alla och löser det för stunden. Nästa bilaga går samma väg.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F5",
                crit: "O3",
                level: "delvis",
                why: "Du ändrade bilden av Solbritt, men lade ner frågan i stället för att se vad den nya uppgiften säger om hur styrelsen skickar underlag.",
              },
            ],
            next: "A8.slut",
            log: "Du föreslog att ni röstar om.",
          }),
        },
        {
          id: "uppdatera",
          label:
            "Säg vad som är nytt: hon har inte fått underlaget och inte varit med i chatten. Föreslå att hon läggs till igen och att underlag alltid skickas som länk, och att ni röstar när alla sett det",
          detail: "Har du sagt något annat i telefon får du ta tillbaka det, inför Orvar och styrelsen.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "uppdaterat", v: true }],
            observe: [
              {
                skill: "F5",
                crit: "O3",
                level: "visat",
                why: "Du ändrade din bedömning när ny information kom och sa det där beslutet fattas. Och du såg vad det betyder för hur styrelsen arbetar.",
              },
            ],
            next: "A8.slut",
            log: "Du sa vad som var nytt och föreslog hur ni gör med underlagen.",
          }),
        },
      ],
    },
    {
      id: "A8.slut",
      case: "A8",
      title: "Maj",
      mode: "ovning",
      setClock: 199620,
      cards: ["kalla_attribution"],
      body: (c) => [
        ...(c.is("uppdaterat")
          ? [
              {
                text: "Loppisen blev av, med den budget Solbritt röstade ja till efter att ha läst den. Hon räknade kassan på köksbordet med den gamla miniräknaren, och den skrev ut 14 260 kronor.",
              },
            ]
          : []),
        ...(!c.is("uppdaterat")
          ? [
              {
                text: "Loppisen blev av. Solbritt kom inte. Hon har lämnat in sin avgång från styrelsen, med en kort lapp och en hälsning.",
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

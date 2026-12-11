// Genererad från packages/content/fall/utskrivningen.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_utskrivningen: FallFil = {
  info: {
    id: "C1",
    title: "Utskrivningen",
    arena: "offentlig",
    ansvar: "samordnare",
    uppdrag:
      "Du är samordnande sjuksköterska på en medicinavdelning. Överläkaren vill skriva ut en patient i dag, och du leder mötet där det bestäms.",
  },
  quest: undefined,
  facts: {
    c1_trappan:
      "Minna såg i går att patienten inte klarar trappan. Det finns fjorton trappsteg upp till hennes lägenhet och ingen hiss.",
    c1_natten:
      "Ebba såg att patienten var förvirrad i natt och inte visste var hon var vid tretiden. Det står inte i journalen än.",
    c1_hemtjanst:
      "Hemtjänsten kan börja tidigast måndag. Jesper har sagt det i ett mejl till avdelningens gemensamma brevlåda.",
    dok_rond:
      "Underlag: Ronden, patient i sal 4 | Gertrud, 84 år. Inlagd för lunginflammation, feberfri i två dygn. ¶ Harald: ”Medicinskt klar. Utskrivning i dag.” ¶ Fysioterapi: bedömning gjord i går, anteckning ej signerad. ¶ Natten: ”Lugn natt.” ¶ Avdelningen: 3 patienter väntar på plats på akuten.",
  },
  characters: {
    harald: {
      id: "harald",
      name: "Harald Ström",
      role: "överläkare",
      mandate: "Beslutar medicinskt om utskrivning. Har tolv patienter och en rond kvar.",
    },
    minna: {
      id: "minna",
      name: "Minna Kask",
      role: "fysioterapeut",
      mandate: "Bedömer rörlighet och hjälpmedel. Ny på avdelningen sedan en månad.",
    },
    ebba: {
      id: "ebba",
      name: "Ebba Lööf",
      role: "undersköterska",
      mandate: "Arbetade natt i natt och går hem klockan tio. Har inte sagt något på ronden.",
    },
    jesper: {
      id: "jesper",
      name: "Jesper Alm",
      role: "biståndshandläggare i kommunen",
      mandate: "Beslutar om hemtjänst. Deltar i mötet per telefon.",
    },
  },
  start: false,
  offer: {
    id: "o-C1",
    scene: "C1.start",
    kind: "ovning",
    skill: "F12",
    crits: ["D1", "D2", "D3"],
    label: "Steg C, övning: Utskrivningen",
  },
  scenes: [
    {
      id: "C1.start",
      case: "C1",
      title: "Mötet klockan nio",
      mode: "ovning",
      setClock: 46620,
      freshCase: true,
      cards: ["kalla_gruppbeslut"],
      hint: "Vem i rummet vet något som inte står på papperet?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_rond" }],
      body: () => [
        {
          text: "Mötesrummet har ett fönster mot parkeringen och en högtalartelefon som surrar när ingen talar. Jesper är med i den, från kommunhuset. Man hör hur han skriver.",
        },
        { text: "Harald står kvar vid dörren. Han har inte satt sig, och han tänker inte göra det." },
        {
          who: "harald",
          text: "”Gertrud är medicinskt klar. Akuten har tre som väntar. Vi skriver ut i dag.” Han tittar på klockan. ”Några invändningar?”",
        },
        {
          text: "Minna har en mapp i knät och tittar ner i den. Ebba sitter vid fönstret med jackan redan på. Hennes pass slutade för en timme sedan, och hon stannade för mötet utan att någon bad henne.",
        },
        { text: "Ingen säger något. Telefonen surrar." },
      ],
      choices: [
        {
          id: "vidare",
          label: "”Då kör vi på det. Vi planerar för utskrivning efter lunch.”",
          detail:
            "Det är fredag, akuten är full, och Harald har rätt i att hon är medicinskt klar. Ingen sa emot.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F12",
                crit: "D1",
                level: "ej",
                why: "Mötet hade bara det som står i ronden, som alla redan vet. Minna har en osignerad bedömning, Ebba har arbetat natt, och Jesper har inte fått säga något. Det som bara de vet kom aldrig fram.",
              },
            ],
            next: "C1.tystnaden",
            log: "Du planerade för utskrivning efter lunch.",
          }),
        },
        {
          id: "runda",
          label:
            "”Innan vi bestämmer: en mening var om Gertrud från er som träffat henne. Minna, Ebba, Jesper.”",
          detail: "Tre minuter som Harald inte tänkt ge. Han blir stående, och det syns att han räknar.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [
              { t: "learn", who: ["du"], fact: "c1_trappan" },
              { t: "learn", who: ["du"], fact: "c1_hemtjanst" },
              { t: "set", k: "runda", v: true },
            ],
            observe: [
              {
                skill: "F12",
                crit: "D1",
                level: "visat",
                why: "Du fick fram det som bara enskilda visste innan gruppen låste sig: trappan och hemtjänsten. Det tog tre minuter av någon som inte hade dem.",
              },
            ],
            next: "C1.tystnaden",
            log: "Du bad var och en som träffat Gertrud om en mening.",
          }),
        },
        {
          id: "journal",
          label: "”Låt oss kolla journalen och mejlen en gång till först.”",
          detail:
            "Fem minuter vid datorn. Det är objektivt och kränker ingen. Det som inte är skrivet än finns inte där.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "learn", who: ["du"], fact: "c1_hemtjanst" }],
            observe: [
              {
                skill: "F12",
                crit: "D1",
                level: "delvis",
                why: "Du hittar Jespers mejl om hemtjänsten, men det som bara finns i huvudet på Minna och Ebba står inte i någon journal.",
              },
            ],
            next: "C1.tystnaden",
            log: "Du kollade journalen och mejlen.",
          }),
        },
      ],
    },
    {
      id: "C1.tystnaden",
      case: "C1",
      title: "Ebba",
      mode: "ovning",
      setClock: 46626,
      hint: "Vad betyder det att Ebba inte har sagt något?",
      body: (c) => [
        ...(c.is("runda")
          ? [
              {
                text: "Minna sa trappan, med låg röst och utan att titta på Harald. Jesper sa måndag. Ebba sa ”hon var lite orolig” och tittade ut genom fönstret.",
              },
            ]
          : []),
        ...(!c.is("runda") ? [{ text: "Harald har satt handen på dörrhandtaget." }] : []),
        {
          text: "Ebba har sett på dig två gånger. Hon har inte sagt något om natten, och i ronden står det ”Lugn natt”. Det var hon som skrev det, klockan sex, innan något hade hänt eller efter.",
        },
        { who: "harald", text: "”Bra. Fler synpunkter?”" },
      ],
      choices: [
        {
          id: "tyst",
          label: "Tolka tystnaden som att det inte finns mer, och gå vidare till beslutet",
          detail: "Det sparar tid, och Ebba är trött och har redan stannat över. Hon hade kunnat säga något.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F12",
                crit: "D2",
                level: "ej",
                why: "Du tolkade tystnad som medhåll, från den med lägst status i rummet och efter ett nattpass. Det hon tittade på dig för fick hon aldrig säga.",
              },
            ],
            next: "C1.beslut",
            log: "Du gick vidare till beslutet.",
          }),
        },
        {
          id: "alla",
          label: "”Någon som tvekar? Det är bra att säga det nu.”",
          detail:
            "En öppning för alla, och ingen pekas ut. Med Harald i dörren är det svårt att vara den som räcker upp handen.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F12",
                crit: "D2",
                level: "delvis",
                why: "Du bjöd in tvivel, men till rummet i stort, med den högsta statusen stående vid dörren. Den som tvekar mest behövde en fråga riktad till sig.",
              },
            ],
            next: "C1.beslut",
            log: "Du frågade om någon tvekade.",
          }),
        },
        {
          id: "ebba",
          label: "”Ebba, du var hos henne i natt. Hur var natten, faktiskt?”",
          detail:
            "Ebba får frågan inför Harald, och hon kan behöva säga emot det hon själv skrivit i ronden. Det tar tid av en som redan har gått hem.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [
              { t: "learn", who: ["du"], fact: "c1_natten" },
              { t: "set", k: "natten", v: true },
            ],
            observe: [
              {
                skill: "F12",
                crit: "D2",
                level: "visat",
                why: "Du bjöd in tvivel från den med lägst status och minst lust att tala, med en fråga hon kunde svara på. Då kom det fram att Gertrud var förvirrad i natt, något som ändrar bilden.",
              },
            ],
            next: "C1.beslut",
            log: "Du frågade Ebba hur natten faktiskt var.",
          }),
        },
      ],
    },
    {
      id: "C1.beslut",
      case: "C1",
      title: "Beslutet",
      mode: "ovning",
      setClock: 46634,
      hint: "Vad är det som har beslutats, och av vem?",
      body: (c) => [
        ...(c.is("natten")
          ? [
              {
                text: "Ebba sa att Gertrud inte visste var hon var vid tretiden. Hon sa det snabbt, som för att bli av med det. Harald satte sig för första gången.",
              },
            ]
          : []),
        { text: "Harald tittar på klockan igen. Han har en rond som väntar och tre patienter på akuten." },
        { who: "harald", text: "”Okej. Vi ser hur det blir.”" },
        {
          text: "Han går. Minna stänger sin mapp. Telefonen surrar, och Jesper frågar om han ska boka hemtjänst eller inte.",
        },
      ],
      choices: [
        {
          id: "ser",
          label: "Avsluta mötet med det Harald sa: ni avvaktar och tar ställning under dagen",
          detail: "Harald har gått, och ingen vill hålla kvar de andra. Det är vad han sa.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F12",
                crit: "D3",
                level: "ej",
                why: "Mötet slutade utan att det är klart om något beslutats. Jesper vet inte om han ska boka, och avdelningen vet inte om det blir en utskrivning efter lunch.",
              },
            ],
            next: "C1.slut",
            log: "Du avslutade mötet med att ni får se.",
          }),
        },
        {
          id: "du",
          label: "”Då skriver vi ut på måndag, när hemtjänsten kan börja.”",
          detail:
            "Det är tydligt och rimligt, och alla kan gå. Utskrivning är Haralds beslut, och han har inte sagt det.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F12",
                crit: "D3",
                level: "delvis",
                why: "Du var tydlig, men sa ett beslut som inte är ditt att fatta. Det är Harald som beslutar om utskrivning.",
              },
            ],
            next: "C1.slut",
            log: "Du sa att ni skriver ut på måndag.",
          }),
        },
        {
          id: "tydligt",
          label:
            "Gå efter Harald i korridoren: ”Vad bestämmer du: i dag, eller måndag med hemtjänst? Jag säger det till Jesper och skriver in det.”",
          detail:
            "Två minuter i en korridor med en överläkare som är sen. Han kan svara ”i dag”, och då är det beslutet.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "beslutat", v: true }],
            observe: [
              {
                skill: "F12",
                crit: "D3",
                level: "visat",
                why: "Du skilde diskussionen från beslutet och fick det sagt av den som fattar det. Alla vet vad som beslutats och av vem, också den som satt i telefonen.",
              },
            ],
            next: "C1.slut",
            log: "Du bad Harald besluta och sa att du för det vidare.",
          }),
        },
      ],
    },
    {
      id: "C1.slut",
      case: "C1",
      title: "Måndag",
      mode: "ovning",
      setClock: 51060,
      cards: ["kalla_gruppbeslut"],
      body: (c) => [
        ...(c.is("beslutat") && c.is("natten")
          ? [
              {
                text: "Gertrud åker hem på måndagen, med en rullator och hemtjänst som möter vid porten. En demensutredning är bokad. På fredagen gick en av de tre från akuten upp till sal 4 i stället.",
              },
            ]
          : []),
        ...(c.is("beslutat") && !c.is("natten")
          ? [
              {
                text: "Gertrud åker hem på måndagen med hemtjänst. Ingen har skrivit något om natten. Hemtjänsten ringer på tisdagen: hon har inte tagit sina mediciner.",
              },
            ]
          : []),
        ...(!c.is("beslutat")
          ? [
              {
                text: "Det blev ingen utskrivning på fredagen, och ingen bokade hemtjänsten. Gertrud ligger kvar till onsdagen. På akuten ligger någon på en brits i korridoren.",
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

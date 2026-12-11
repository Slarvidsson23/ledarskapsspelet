// Genererad från packages/content/fall/nils-kvall.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_nils_kvall: FallFil = {
  info: {
    id: "PN1",
    title: "Nils kväll",
    arena: "naringsliv",
    ansvar: "medarbetare",
    uppdrag:
      "Samma onsdagskväll som i Rutinen för avvikelser, ur Nils ögon. Ny, ensam kvar och osäker. Inga betyg.",
  },
  quest: undefined,
  facts: {},
  characters: {},
  start: false,
  offer: {
    id: "o-PN1",
    scene: "PN1.start",
    kind: "perspektiv",
    skill: "",
    crits: [],
    label: "Perspektiv: Nils kväll",
    efter: "G1",
  },
  scenes: [
    {
      id: "PN1.start",
      case: "PN1",
      title: "Kvart över åtta",
      mode: "ovning",
      setClock: 4095,
      freshCase: true,
      perspective: "nils",
      body: (c) => [
        {
          text: "Städaren har gått. Ventilationen slår av klockan åtta, och sedan hörs bara kylskåpet i pentryt.",
        },
        { text: "Nils har novemberexporten uppe. Samma kund står två gånger, med olika kundnummer." },
        {
          kind: "tanke" as const,
          text: "Det är säkert något jag har missförstått. Erik skulle se det på en sekund.",
        },
        {
          text: "På callcentret fanns en tavla med hur många gånger var och en hade ringt till teamledaren. Nils hade minst. Han var stolt över det.",
        },
        ...(c.is("g1_tillsammans")
          ? [
              {
                kind: "tanke" as const,
                text: "I förra veckan frågade någon honom hur kvällsskiftet skulle få veta saker. Ingen hade frågat honom något förut.",
              },
            ]
          : []),
        ...(!c.is("g1_tillsammans")
          ? [
              {
                kind: "tanke" as const,
                text: "Han har hört att det ska finnas en ny rutin. Ingen har berättat hur den fungerar på kvällen.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "vidare",
          label: "Leta upp rutinen",
          resolve: () => ({ next: "PN1.rutinen" }),
        },
      ],
    },
    {
      id: "PN1.rutinen",
      case: "PN1",
      title: "Rutinen",
      mode: "ovning",
      setClock: 4105,
      reflect: "Vad behövde Nils för att kunna säga till, klockan kvart över åtta?",
      perspective: "nils",
      body: (c) => [
        ...(c.flag("g1_rutin") === "enkel"
          ? [
              {
                text: "Den delade listan har tre kolumner: vad, var, hur säker. Längst ner står det: ”Osäker räcker.”",
              },
            ]
          : []),
        ...(c.flag("g1_rutin") === "tung"
          ? [
              {
                text: "Formuläret har nio fält. Fält tre frågar efter ”bekräftad orsak”. Nils läser det två gånger.",
              },
            ]
          : []),
        ...(c.flag("g1_rutin") === "princip"
          ? [
              {
                text: "På intranätet står det att alla ska säga ifrån när något ser fel ut. Det står inte till vem.",
              },
            ]
          : []),
        ...(!c.visited("G1.form")
          ? [{ text: "Nils hittar ingen rutin. Han hittar en lapp från i somras om att städa kylskåpet." }]
          : []),
      ],
      choices: [
        {
          id: "sa_gick",
          label: "Fortsätt: så gick kvällen",
          detail: "Det som hände den kvällen, med rutinen du byggde.",
          when: (c) => c.visited("G1.senare"),
          resolve: () => ({ next: "PN1.slut", log: "Nils kväll gick som i Rutinen för avvikelser." }),
        },
        {
          id: "annan",
          label: "Se vad som kunde ha hänt om Nils väntat",
          detail:
            "Det här hände inte. Samma kväll, om Nils hade låtit bli att skriva. Det ändrar ingenting i ditt fall.",
          when: (c) => c.visited("G1.senare"),
          hidden: (c) => !(c.flag("g1_rutin") === "enkel"),
          resolve: () => ({
            effects: [{ t: "set", k: "pn1_annan", v: true }],
            next: "PN1.slut",
            log: "Du såg vad som kunde ha hänt om Nils väntat.",
          }),
        },
        {
          id: "annan_skriv",
          label: "Se vad som kunde ha hänt om Nils sagt till ändå",
          detail:
            "Det här hände inte. Samma kväll, om Nils hade gått runt rutinen och sagt till ändå. Det ändrar ingenting i ditt fall.",
          when: (c) => c.visited("G1.senare") && !(c.flag("g1_rutin") === "enkel"),
          resolve: () => ({
            effects: [{ t: "set", k: "pn1_annan", v: true }],
            next: "PN1.slut",
            log: "Du såg vad som kunde ha hänt om Nils sagt till ändå.",
          }),
        },
        {
          id: "skriv",
          label: "Skriv en rad, fast du inte är säker",
          hidden: (c) => c.visited("G1.senare"),
          resolve: () => ({ effects: [{ t: "set", k: "pn1_beslut", v: "skrev" }], next: "PN1.slut" }),
        },
        {
          id: "vanta",
          label: "Skriv en lapp till dig själv och ta det i morgon",
          hidden: (c) => c.visited("G1.senare"),
          resolve: () => ({ effects: [{ t: "set", k: "pn1_beslut", v: "vantade" }], next: "PN1.slut" }),
        },
      ],
    },
    {
      id: "PN1.slut",
      case: "PN1",
      title: "Det som kom efter",
      mode: "ovning",
      perspective: "nils",
      body: (c) => [
        ...(c.visited("G1.senare") &&
        !c.is("pn1_annan") &&
        !c.is("pn1_beslut") &&
        c.flag("g1_rutin") === "enkel"
          ? [
              {
                text: "Han skriver: ”Kanske dubbletter i novemberexporten. Osäker. /Nils.” Det tar en minut. På fredagen tar Lin upp det och säger hans namn, och felet rättas innan rapporten går ut. Nils tittar ner i bordet. Han ler.",
              },
            ]
          : []),
        ...(c.visited("G1.senare") &&
        !c.is("pn1_annan") &&
        !c.is("pn1_beslut") &&
        c.flag("g1_rutin") === "tung"
          ? [
              {
                text: "Formuläret vill ha en trolig orsak. Han vet inte orsaken, det är därför han undrar. Han stänger det och tänker att han tar det på måndag. På måndag har han glömt det. Han minns det igen när kunden ringer.",
              },
            ]
          : []),
        ...(c.visited("G1.senare") &&
        !c.is("pn1_annan") &&
        !c.is("pn1_beslut") &&
        c.flag("g1_rutin") === "princip"
          ? [
              {
                text: "Lappen sitter kvar på skärmen till måndag. Då hittar kunden dubbletten själv. Nils säger ingenting. Han vet att han såg den.",
              },
            ]
          : []),
        ...(c.is("pn1_annan") ? [{ kind: "notis" as const, text: "En kväll som inte hände." }] : []),
        ...(c.is("pn1_annan") && c.flag("g1_rutin") === "enkel"
          ? [
              {
                text: "Nils låter bli att skriva. Listan finns, men han är inte säker, och det är ju bara en rad. På måndagen hittar kunden dubbletten. Han vet att han såg den. Rutinen gjorde det lätt att säga till, men inte självklart.",
              },
            ]
          : []),
        ...(c.is("pn1_annan") && !(c.flag("g1_rutin") === "enkel")
          ? [
              {
                text: "Nils skriver ett mejl till Erik i stället, fast det inte finns någon rutin för det. Erik svarar dagen efter: ”Bra. Det är en dubblett.” Det gick, men det hängde på att Nils vågade gå runt rutinen.",
              },
            ]
          : []),
        ...(c.flag("pn1_beslut") === "skrev" && c.flag("g1_rutin") === "enkel"
          ? [
              {
                text: "Han skriver: ”Kanske dubbletter i novemberexporten. Osäker. /Nils.” På fredagen tar Lin upp det och säger hans namn. Nils tittar ner i bordet. Han ler.",
              },
            ]
          : []),
        ...(c.flag("pn1_beslut") === "skrev" && !(c.flag("g1_rutin") === "enkel")
          ? [
              {
                text: "Han skriver ett mejl till hela gruppen och raderar det. Sedan skriver han det till Erik i stället. Erik svarar dagen efter: ”Bra. Det är en dubblett.” Nils sparar mejlet.",
              },
            ]
          : []),
        ...(c.flag("pn1_beslut") === "vantade"
          ? [
              {
                text: "Lappen hamnar under tangentbordet. På måndagen hittar kunden dubbletten själv. Nils säger ingenting. Han vet att han såg den.",
              },
            ]
          : []),
        {
          kind: "efterord" as const,
          text: "Om Nils sa till berodde mindre på honom än på hur lätt det var att säga till klockan kvart över åtta.",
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

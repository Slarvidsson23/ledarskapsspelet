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
          id: "skriv",
          label: "Skriv en rad, fast du inte är säker",
          resolve: () => ({ effects: [{ t: "set", k: "pn1_beslut", v: "skrev" }], next: "PN1.slut" }),
        },
        {
          id: "vanta",
          label: "Skriv en lapp till dig själv och ta det i morgon",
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
          kind: "tanke" as const,
          text: "Det här var Nils kväll. Om han sa till berodde mindre på honom än på hur lätt det var att säga till klockan kvart över åtta.",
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

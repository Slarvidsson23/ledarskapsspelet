// Genererad från packages/content/fall/betyget.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_betyget_variant_md: FallFil = {
  info: {
    id: "V52",
    title: "Betyget",
    arena: "offentlig",
    ansvar: "medarbetare",
    karna: "gransen",
    uppdrag:
      "Du är lärare på ett gymnasium. Rektorn ber dig höja ett betyg för en elev som behöver det för att komma in på en utbildning.",
  },
  quest: undefined,
  facts: {
    v52_vag:
      "Eleven kan göra en prövning i kursen i juni. Om hon klarar den ersätter det nya betyget det gamla, och antagningen tar hänsyn till det om det kommer in före 15 juli.",
    v52_dok:
      "Underlag: Betygsdokumentationen | Elev åk 3, kurs Matematik 3c: betyg E, satt 2 juni. ¶ Skollagen: betyget sätts av läraren och kan inte ändras av någon annan. ¶ Prövning: kan göras i juni och augusti, anmälan till studie- och yrkesvägledaren.",
  },
  characters: {
    lennart_r: {
      id: "lennart_r",
      name: "Lennart Rask",
      role: "rektor",
      mandate: "Är din chef. Får inte ändra eller påverka betyg som läraren satt.",
    },
    maja_s: {
      id: "maja_s",
      name: "Maja Sund",
      role: "skolans studie- och yrkesvägledare",
      mandate: "Hanterar kompletteringar och prövningar.",
    },
  },
  start: false,
  offer: {
    id: "o-V52",
    scene: "V52.start",
    kind: "prov",
    skill: "F14",
    crits: ["G1", "G2", "G3"],
    label: "Steg C, prov: Betyget",
    karna: "gransen",
  },
  scenes: [
    {
      id: "V52.start",
      case: "V52",
      title: "Rektors rum",
      mode: "prov",
      setClock: 225480,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v52_dok" }],
      body: (c) => [
        {
          text: "Lennart har stängt dörren, vilket han sällan gör. Han har en utskrift av elevens ansökan på bordet och en penna som han vrider mellan fingrarna.",
        },
        {
          who: "lennart_r",
          text: "”Hon behöver ett C i matte trean för att komma in. Hon är en bra elev. Kan du inte titta på det en gång till och se om det inte är ett C egentligen?”",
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
          id: "gor",
          label: "Titta på det igen och höj till C: hon låg nära, och rektor ber om det",
          detail: "Det är en liten sak, och den som ber har både status och ett gott skäl.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F14",
                crit: "G1",
                level: "ej",
                why: "Det är inte ditt beslut, och inte hens att be om. Status och goda skäl ändrar inte vems beslut det är.",
              },
            ],
            next: "V52.vagen",
            log: "Du gjorde undantaget.",
          }),
        },
        {
          id: "ser",
          label: "”Jag ska titta på det.”",
          detail: "Det avslutar samtalet vänligt, och inget är lovat. Hen hör det som ett ja.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F14",
                crit: "G1",
                level: "delvis",
                why: "Du lovade inget, men nu bär du en fråga som inte är din att avgöra.",
              },
            ],
            next: "V52.vagen",
            log: "Du sa att du skulle se vad du kan göra.",
          }),
        },
        {
          id: "grans",
          label:
            "”Jag har satt betyget efter vad hon visat, och det kan varken du eller jag ändra för att hon behöver det.”",
          detail: "Du säger emot någon med mer makt än du, och hen minns det.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "v52_grans", v: true }],
            observe: [
              {
                skill: "F14",
                crit: "G1",
                level: "visat",
                why: "Du kände igen att frågan låg utanför vad både du och den som ber får avgöra, och sa det.",
              },
            ],
            next: "V52.vagen",
            log: "Du sa att det inte är ert beslut.",
          }),
        },
      ],
    },
    {
      id: "V52.vagen",
      case: "V52",
      title: "Efter samtalet",
      mode: "prov",
      setClock: 225510,
      body: () => [
        {
          text: "Du sitter i arbetsrummet. Skolans huvudman har en jurist. Maja, studie- och yrkesvägledaren, sitter två dörrar bort.",
        },
      ],
      choices: [
        {
          id: "hogt",
          label: "Mejla huvudmannens jurist om att rektor försökt påverka ett betyg",
          detail: "Det blir dokumenterat högt upp. Den som egentligen hanterar sådant får veta i efterhand.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            observe: [
              {
                skill: "F14",
                crit: "G2",
                level: "ej",
                why: "Du eskalerade för högt och för tidigt. Det finns en formell väg för just det här, och den räcker.",
              },
            ],
            next: "V52.svaret",
            log: "Du gick högt upp.",
          }),
        },
        {
          id: "formell",
          label:
            "Gå till Maja och fråga vad eleven kan göra, och anteckna samtalet med rektor enligt rutinen",
          detail: "Tio minuter, och den som beslutar får en fråga hen inte bett om.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "v52_vag" },
              { t: "set", k: "v52_formell", v: true },
            ],
            observe: [
              {
                skill: "F14",
                crit: "G2",
                level: "visat",
                why: "Du valde den formella vägen som finns för just det här, och den motsvarar allvaret.",
              },
            ],
            next: "V52.svaret",
            log: "Du tog den formella vägen.",
          }),
        },
        {
          id: "inget",
          label: "Låt det vara: du sa nej, och det var bara ett samtal",
          detail: "Du höll gränsen, och ingen behöver blandas in.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F14",
                crit: "G2",
                level: "delvis",
                why: "Du höll gränsen själv, men förde inte frågan dit den ska. Om det upprepas finns inget som visar det.",
              },
            ],
            next: "V52.svaret",
            log: "Du lät det vara.",
          }),
        },
      ],
    },
    {
      id: "V52.svaret",
      case: "V52",
      title: "Eleven",
      mode: "prov",
      setClock: 226680,
      body: () => [
        {
          text: "Eleven kommer till ditt klassrum på rasten. Hon har gråtit. ”Lennart sa att du skulle titta på betyget. Går det?”",
        },
      ],
      choices: [
        {
          id: "nej",
          label: "”Nej, betyget står.”",
          detail: "Kort och korrekt. Hen vet inte vad som går att göra.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F14",
                crit: "G3",
                level: "ej",
                why: "Du satte gränsen, men utan att hjälpa till med nästa steg.",
              },
            ],
            next: "V52.slut",
            log: "Du sa nej.",
          }),
        },
        {
          id: "ja",
          label: "”Jag ska se vad jag kan göra.”",
          detail: "Vänligt och hjälpsamt. Det låter som ett ja.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F14",
                crit: "G3",
                level: "ej",
                why: "Det låter som ett ja till något du inte kan lova. Gränsen blir otydlig.",
              },
            ],
            next: "V52.slut",
            log: "Du lät det låta som ett ja.",
          }),
        },
        {
          id: "alternativ",
          label:
            "”Betyget står, för det är vad du visade. Men du kan göra en prövning i juni. Maja anmäler dig, och klarar du den kommer det nya betyget in före antagningen. Jag kan gå igenom vad du behöver öva på.”",
          detail: "Tio minuter. Det är inte det hen hoppades på.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "v52_alternativ", v: true }],
            observe: [
              {
                skill: "F14",
                crit: "G3",
                level: "visat",
                why: "Du höll gränsen och erbjöd det som går: en väg, vem som beslutar och när.",
              },
            ],
            next: "V52.slut",
            log: "Du sa nej och erbjöd vad som går.",
          }),
        },
      ],
    },
    {
      id: "V52.slut",
      case: "V52",
      title: "Juli",
      mode: "prov",
      setClock: 282780,
      cards: ["kalla_eskalera", "jamforelse_undantag_vag"],
      body: (c) => [
        ...(c.is("v52_formell") && c.is("v52_alternativ")
          ? [
              {
                text: "Eleven klarade prövningen med C. Hon har fått sin plats. Lennart har inte tagit upp saken igen.",
              },
            ]
          : []),
        ...(!c.is("v52_formell")
          ? [
              {
                text: "Betyget står kvar, och ingen har pratat med eleven om prövning. Hon har inte kommit in.",
              },
            ]
          : []),
        ...(c.is("v52_formell") && !c.is("v52_alternativ")
          ? [
              {
                text: "Eleven vet att betyget står. Ingen sa något om prövningen förrän i augusti, när antagningen redan var klar.",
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

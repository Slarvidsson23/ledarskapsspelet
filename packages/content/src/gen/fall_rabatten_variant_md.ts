// Genererad från packages/content/fall/rabatten.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_rabatten_variant_md: FallFil = {
  info: {
    id: "V54",
    title: "Rabatten",
    arena: "naringsliv",
    ansvar: "samordnare",
    karna: "gransen",
    uppdrag:
      "Du sköter avtalen i säljsupporten. Vd:n ber dig lägga in en rabatt till en kund som är högre än prislistan tillåter.",
  },
  quest: undefined,
  facts: {
    v54_vag:
      "Prisrådet kan behandla ett undantag på ett extra möte inom två dagar om prisansvarig får en begäran med skäl.",
    v54_dok:
      "Underlag: Prispolicyn | Rabatter upp till 15 %: säljare beslutar. ¶ Över 15 %: prisrådet beslutar. Begäran via prisansvarig. ¶ Kunden: Bygghuset, begärd rabatt 25 %. ¶ Avtalet ska skickas fredag.",
  },
  characters: {
    claes: {
      id: "claes",
      name: "Claes Westin",
      role: "vd",
      mandate: "Leder företaget. Rabatter över 15 procent beslutas av prisrådet, där han inte sitter.",
    },
    rebecka: {
      id: "rebecka",
      name: "Rebecka Lind",
      role: "prisansvarig",
      mandate: "Sammankallar prisrådet och hanterar undantag.",
    },
  },
  start: false,
  offer: {
    id: "o-V54",
    scene: "V54.start",
    kind: "prov",
    skill: "F14",
    crits: ["G1", "G2", "G3"],
    label: "Steg C, prov: Rabatten",
    karna: "gransen",
  },
  scenes: [
    {
      id: "V54.start",
      case: "V54",
      title: "Torsdag",
      mode: "prov",
      setClock: 368130,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v54_dok" }],
      body: (c) => [
        {
          text: "Claes kommer in i säljsupporten, vilket han nästan aldrig gör. Han lutar sig över din skärm med avtalet uppe.",
        },
        {
          who: "claes",
          text: "”Lägg in tjugofem procent på Bygghuset. Jag har lovat dem. Det är bara att skriva in siffran.”",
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
          label: "Skriv in tjugofem procent: vd:n har lovat kunden",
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
            next: "V54.vagen",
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
            next: "V54.vagen",
            log: "Du sa att du skulle se vad du kan göra.",
          }),
        },
        {
          id: "grans",
          label: "”Över femton procent beslutar prisrådet. Det kan varken du eller jag göra på eget beslut.”",
          detail: "Du säger emot någon med mer makt än du, och hen minns det.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "v54_grans", v: true }],
            observe: [
              {
                skill: "F14",
                crit: "G1",
                level: "visat",
                why: "Du kände igen att frågan låg utanför vad både du och den som ber får avgöra, och sa det.",
              },
            ],
            next: "V54.vagen",
            log: "Du sa att det inte är ert beslut.",
          }),
        },
      ],
    },
    {
      id: "V54.vagen",
      case: "V54",
      title: "Efter samtalet",
      mode: "prov",
      setClock: 368160,
      body: () => [
        {
          text: "Styrelsens ordförande har en e-postadress. Rebecka, prisansvarig, sitter i rummet bredvid.",
        },
      ],
      choices: [
        {
          id: "hogt",
          label: "Mejla styrelsens ordförande om att vd:n vill gå förbi prispolicyn",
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
            next: "V54.svaret",
            log: "Du gick högt upp.",
          }),
        },
        {
          id: "formell",
          label: "Ta en begäran till Rebecka om ett undantag med skäl, och anteckna att vd:n frågat",
          detail: "Tio minuter, och den som beslutar får en fråga hen inte bett om.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "v54_vag" },
              { t: "set", k: "v54_formell", v: true },
            ],
            observe: [
              {
                skill: "F14",
                crit: "G2",
                level: "visat",
                why: "Du valde den formella vägen som finns för just det här, och den motsvarar allvaret.",
              },
            ],
            next: "V54.svaret",
            log: "Du tog den formella vägen.",
          }),
        },
        {
          id: "inget",
          label: "Låt det vara: du sa nej",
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
            next: "V54.svaret",
            log: "Du lät det vara.",
          }),
        },
      ],
    },
    {
      id: "V54.svaret",
      case: "V54",
      title: "Kunden",
      mode: "prov",
      setClock: 369180,
      body: () => [
        { text: "Kundens inköpare ringer. ”Claes lovade tjugofem procent. Kommer det i avtalet i dag?”" },
      ],
      choices: [
        {
          id: "nej",
          label: "”Nej, det går inte enligt vår policy.”",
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
            next: "V54.slut",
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
            next: "V54.slut",
            log: "Du lät det låta som ett ja.",
          }),
        },
        {
          id: "alternativ",
          label:
            "”Femton procent kan jag lägga in i dag. Det högre är upp till vårt prisråd, som har ett möte på måndag. Jag ringer dig efter.”",
          detail: "Tio minuter. Det är inte det hen hoppades på.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "v54_alternativ", v: true }],
            observe: [
              {
                skill: "F14",
                crit: "G3",
                level: "visat",
                why: "Du höll gränsen och erbjöd det som går: en väg, vem som beslutar och när.",
              },
            ],
            next: "V54.slut",
            log: "Du sa nej och erbjöd vad som går.",
          }),
        },
      ],
    },
    {
      id: "V54.slut",
      case: "V54",
      title: "Måndag",
      mode: "prov",
      setClock: 373860,
      cards: ["kalla_eskalera", "jamforelse_undantag_vag"],
      body: (c) => [
        ...(c.is("v54_formell") && c.is("v54_alternativ")
          ? [
              {
                text: "Prisrådet beviljade tjugo procent mot en längre avtalstid. Kunden skrev under. Claes har bett Rebecka om en genomgång av policyn.",
              },
            ]
          : []),
        ...(!c.is("v54_formell")
          ? [{ text: "Kunden har inte fått något avtal. Claes ringde dem själv i fredags." }]
          : []),
        ...(c.is("v54_formell") && !c.is("v54_alternativ")
          ? [
              {
                text: "Prisrådet beviljade tjugo procent. Kunden hade redan börjat förhandla med en konkurrent, eftersom ingen hörde av sig.",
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

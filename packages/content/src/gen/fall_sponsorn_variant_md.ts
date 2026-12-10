// Genererad från packages/content/fall/sponsorn.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_sponsorn_variant_md: FallFil = {
  info: {
    id: "V53",
    title: "Sponsorns son",
    arena: "idrott",
    ansvar: "fortroendevald",
    karna: "gransen",
    uppdrag:
      "Du tränar ett juniorlag i hockey. Klubbens ordförande vill att du tar ut en spelare till regionlägret, vars pappa är klubbens största sponsor.",
  },
  quest: undefined,
  facts: {
    v53_vag:
      "Regionlägret har en öppen provträning i augusti där alla kan visa upp sig. Tove kan anmäla spelare till den.",
    v53_dok:
      "Underlag: Uttagningen till regionlägret | Två platser. Uttagna av tränarna efter kriterier: närvaro, utveckling, skridskoåkning. ¶ Klubbens policy: uttagningar görs av tränarna utan påverkan från styrelse eller sponsorer. ¶ Öppen provträning: augusti, anmälan via sportansvarig.",
  },
  characters: {
    hakan: {
      id: "hakan",
      name: "Håkan Berglund",
      role: "ordförande",
      mandate: "Leder styrelsen. Tar inte ut spelare.",
    },
    tove_e: {
      id: "tove_e",
      name: "Tove Ek",
      role: "sportansvarig",
      mandate: "Ansvarar för uttagningsreglerna och hanterar frågor om dem.",
    },
  },
  start: false,
  offer: {
    id: "o-V53",
    scene: "V53.start",
    kind: "prov",
    skill: "F14",
    crits: ["G1", "G2", "G3"],
    label: "Steg C, prov: Sponsorns son",
    karna: "gransen",
  },
  scenes: [
    {
      id: "V53.start",
      case: "V53",
      title: "Efter träningen",
      mode: "prov",
      setClock: 146670,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v53_dok" }],
      body: (c) => [
        {
          text: "Isen spolas, och det luktar diesel från ismaskinen. Håkan står vid sargen i rock, med en kaffe från kiosken. Han är vänlig, som alltid.",
        },
        {
          who: "hakan",
          text: "”Du vet att Vincents pappa har stöttat klubben i tio år. Vincent skulle må så bra av lägret. Det är väl bara att sätta upp honom?”",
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
          label: "Sätt upp Vincent: han ligger inte långt efter, och ordföranden ber",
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
            next: "V53.vagen",
            log: "Du gjorde undantaget.",
          }),
        },
        {
          id: "ser",
          label: "”Jag ska fundera på det.”",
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
            next: "V53.vagen",
            log: "Du sa att du skulle se vad du kan göra.",
          }),
        },
        {
          id: "grans",
          label:
            "”Uttagningen görs efter kriterierna av oss tränare. Det kan varken du eller jag ändra för vem pappan är.”",
          detail: "Du säger emot någon med mer makt än du, och hen minns det.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "v53_grans", v: true }],
            observe: [
              {
                skill: "F14",
                crit: "G1",
                level: "visat",
                why: "Du kände igen att frågan låg utanför vad både du och den som ber får avgöra, och sa det.",
              },
            ],
            next: "V53.vagen",
            log: "Du sa att det inte är ert beslut.",
          }),
        },
      ],
    },
    {
      id: "V53.vagen",
      case: "V53",
      title: "Efter samtalet",
      mode: "prov",
      setClock: 147420,
      body: () => [
        {
          text: "Förbundets etikkommitté har en e-postadress. Tove, sportansvarig, har ansvar för uttagningsreglerna.",
        },
      ],
      choices: [
        {
          id: "hogt",
          label: "Mejla förbundets etikkommitté om att ordföranden försökt påverka en uttagning",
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
            next: "V53.svaret",
            log: "Du gick högt upp.",
          }),
        },
        {
          id: "formell",
          label: "Berätta för Tove om samtalet, som policyn säger, och fråga vad Vincent kan göra",
          detail: "Tio minuter, och den som beslutar får en fråga hen inte bett om.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "v53_vag" },
              { t: "set", k: "v53_formell", v: true },
            ],
            observe: [
              {
                skill: "F14",
                crit: "G2",
                level: "visat",
                why: "Du valde den formella vägen som finns för just det här, och den motsvarar allvaret.",
              },
            ],
            next: "V53.svaret",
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
            next: "V53.svaret",
            log: "Du lät det vara.",
          }),
        },
      ],
    },
    {
      id: "V53.svaret",
      case: "V53",
      title: "Vincent",
      mode: "prov",
      setClock: 153720,
      body: () => [
        {
          text: "Vincent väntar efter träningen med hjälmen i handen. ”Pappa sa att jag kanske skulle få åka på lägret. Gör jag det?”",
        },
      ],
      choices: [
        {
          id: "nej",
          label: "”Nej, du är inte uttagen.”",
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
            next: "V53.slut",
            log: "Du sa nej.",
          }),
        },
        {
          id: "ja",
          label: "”Vi får se. Jag ska kolla.”",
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
            next: "V53.slut",
            log: "Du lät det låta som ett ja.",
          }),
        },
        {
          id: "alternativ",
          label:
            "”Du är inte uttagen den här gången. Men det finns en öppen provträning i augusti, och Tove kan anmäla dig. Vill du ska vi jobba med skridskoåkningen till dess.”",
          detail: "Tio minuter. Det är inte det hen hoppades på.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "v53_alternativ", v: true }],
            observe: [
              {
                skill: "F14",
                crit: "G3",
                level: "visat",
                why: "Du höll gränsen och erbjöd det som går: en väg, vem som beslutar och när.",
              },
            ],
            next: "V53.slut",
            log: "Du sa nej och erbjöd vad som går.",
          }),
        },
      ],
    },
    {
      id: "V53.slut",
      case: "V53",
      title: "Augusti",
      mode: "prov",
      setClock: 330600,
      cards: ["kalla_eskalera", "jamforelse_undantag_vag"],
      body: (c) => [
        ...(c.is("v53_formell") && c.is("v53_alternativ")
          ? [
              {
                text: "Vincent åkte på provträningen och kom tvåa i skridskotestet. Han är uttagen till nästa läger. Hans pappa skickade en tårta till klubben.",
              },
            ]
          : []),
        ...(!c.is("v53_formell")
          ? [{ text: "Vincent slutade i maj. Hans pappa sponsrar en annan klubb nu." }]
          : []),
        ...(c.is("v53_formell") && !c.is("v53_alternativ")
          ? [
              {
                text: "Vincent vet att han inte är uttagen. Ingen nämnde provträningen; han hörde om den i september.",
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

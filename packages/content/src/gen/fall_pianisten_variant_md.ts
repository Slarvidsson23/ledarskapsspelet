// Genererad från packages/content/fall/pianisten.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_pianisten_variant_md: FallFil = {
  info: {
    id: "V44",
    title: "Pianisten",
    arena: "forening",
    ansvar: "fortroendevald",
    karna: "paverka",
    uppdrag:
      "Du leder en ideell kör. Inför julkonserten behöver ni en pianist, och den enda som kan stycket spelar redan för församlingens kör samma kväll.",
  },
  quest: undefined,
  facts: {
    v44_oro:
      "Ebbe oroar sig för att hans egen kör ska känna sig bortprioriterad, och för att han inte hinner öva in er version.",
    v44_vinst: "Ebbe har länge velat göra en gemensam konsert med båda körerna. Ingen har frågat.",
    v44_dok:
      "Underlag: Julkonserten | Datum: lördag vecka 50, kl. 18.00 i kyrkan. ¶ Församlingens kör: julsång samma kväll kl. 16.00. ¶ Stycket: kräver pianist med två repetitioner. ¶ Ebbe Fors: organist, spelar stycket.",
  },
  characters: {
    ebbe: {
      id: "ebbe",
      name: "Ebbe Fors",
      role: "organist i församlingen",
      mandate: "Anställd av församlingen. Spelar ideellt för andra när han vill.",
    },
    kerstin_k: {
      id: "kerstin_k",
      name: "Kerstin Kyrk",
      role: "kyrkoherde",
      mandate: "Ebbes chef. Lånar ut kyrkan till er konsert.",
    },
  },
  start: false,
  offer: {
    id: "o-V44",
    scene: "V44.start",
    kind: "prov",
    skill: "F11",
    crits: ["P1", "P2", "P3"],
    label: "Steg B, prov: Pianisten",
    karna: "paverka",
  },
  scenes: [
    {
      id: "V44.start",
      case: "V44",
      title: "Innan du frågar",
      mode: "prov",
      setClock: 447540,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v44_dok" }],
      body: (c) => [
        {
          text: "Repetitionen är slut, och stycket låter som ett skelett utan piano. Ebbe spelar i kyrkan bredvid; det hörs genom väggen. Han har spelat stycket förut, med en annan kör, för tio år sedan.",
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
          id: "skal",
          label: "Skriv till Ebbe om konserten, stycket och varför det behöver piano",
          detail: "En kvart att skriva. Skälen är goda. Det är dina skäl.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            observe: [
              {
                skill: "F11",
                crit: "P1",
                level: "ej",
                why: "Alla skäl handlar om ditt behov. Du vet inte vad kollegan behöver eller oroar sig för.",
              },
            ],
            next: "V44.strategi",
            log: "Du skrev dina skäl.",
          }),
        },
        {
          id: "lasa",
          label: "Läs församlingens kalender för att se när han har tid",
          detail: "En kvart. Du ser vad hen gör, men inte vad hen tycker om det.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            observe: [
              {
                skill: "F11",
                crit: "P1",
                level: "delvis",
                why: "Du tog reda på något om hens läge. Vad hen oroar sig för står inte där.",
              },
            ],
            next: "V44.strategi",
            log: "Du läste på om kollegans läge.",
          }),
        },
        {
          id: "fraga",
          label:
            "Gå in i kyrkan när han slutat och fråga hur hans december ser ut, innan du säger vad du behöver",
          detail: "Tio minuter, och hen kan märka att du vill något.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "v44_oro" },
              { t: "learn", who: ["du"], fact: "v44_vinst" },
            ],
            observe: [
              {
                skill: "F11",
                crit: "P1",
                level: "visat",
                why: "Du tog reda på vad hen oroar sig för innan du föreslog något, och vad hen själv skulle vinna.",
              },
            ],
            next: "V44.strategi",
            log: "Du frågade kollegan om hens läge innan du sa vad du behövde.",
          }),
        },
      ],
    },
    {
      id: "V44.strategi",
      case: "V44",
      title: "Hur du frågar",
      mode: "prov",
      setClock: 449880,
      body: (c) => [
        ...(c.knows("du", "v44_oro")
          ? [
              {
                kind: "tanke" as const,
                text: "Hans egen kör, och tiden att öva. Han har velat göra något med båda körerna.",
              },
            ]
          : []),
        { who: "kerstin_k", text: "”Jag kan säga åt Ebbe att spela för er. Det är ju samma kyrka.”" },
      ],
      choices: [
        {
          id: "over",
          label: "Tacka ja: be Kerstin säga åt Ebbe",
          detail: "Det går fort, och hen har mandatet. Kollegan får det som ett beslut, inte som en fråga.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v44_over", v: true }],
            observe: [
              {
                skill: "F11",
                crit: "P2",
                level: "ej",
                why: "Du gick över huvudet på kollegan innan hen fått frågan.",
              },
            ],
            next: "V44.nej",
            log: "Du lät någon med makt bestämma.",
          }),
        },
        {
          id: "sak",
          label: "Skicka Ebbe noterna och be honom spela på konserten",
          detail: "Tydligt och sakligt. Det kollegan oroar sig för finns inte med.",
          minutes: 20,
          resolve: () => ({
            minutes: 20,
            observe: [
              {
                skill: "F11",
                crit: "P2",
                level: "delvis",
                why: "Sakargument kan passa, men de svarar på ditt behov, inte på det som får hen att tveka.",
              },
            ],
            next: "V44.nej",
            log: "Du gav kollegan sakskälen.",
          }),
        },
        {
          id: "dela",
          label:
            "Föreslå Ebbe en gemensam avslutning med båda körerna, att ni repar i hans körs tid och att du tar en av hans repetitioner",
          detail: "Du tar på dig mer än du räknat med, och det är ditt namn om något går fel.",
          minutes: 20,
          when: (c) => c.knows("du", "v44_vinst"),
          resolve: () => ({
            minutes: 20,
            effects: [{ t: "set", k: "v44_samrad", v: true }],
            observe: [
              {
                skill: "F11",
                crit: "P2",
                level: "visat",
                why: "Du valde samråd utifrån det hen oroar sig för och föreslog något som båda har skäl att stödja.",
              },
            ],
            next: "V44.nej",
            log: "Du föreslog något som tar hänsyn till kollegans oro.",
          }),
        },
        {
          id: "samtal",
          label: "Be Ebbe om en kvart: säg vad du behöver och fråga vad som skulle göra det möjligt",
          detail: "En kvart av hens tid, och hen kan säga att inget gör det möjligt.",
          minutes: 15,
          when: (c) => !c.knows("du", "v44_vinst"),
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "learn", who: ["du"], fact: "v44_oro" },
              { t: "learn", who: ["du"], fact: "v44_vinst" },
              { t: "set", k: "v44_samrad", v: true },
            ],
            observe: [
              {
                skill: "F11",
                crit: "P2",
                level: "visat",
                why: "Du valde samråd med någon som inte måste hjälpa dig, och lät hens villkor forma förslaget.",
              },
            ],
            next: "V44.nej",
            log: "Du bad kollegan om en stund för att höra vad som skulle göra det möjligt.",
          }),
        },
      ],
    },
    {
      id: "V44.nej",
      case: "V44",
      title: "Ebbe tvekar",
      mode: "prov",
      setClock: 456240,
      body: (c) => [
        ...(c.is("v44_over")
          ? [
              {
                who: "ebbe",
                text: "”Kerstin sa att jag ska spela för er. Jag fick veta det på personalmötet.”",
              },
            ]
          : []),
        { text: "Ebbe står i kyrkans vapenhus med nyckelknippan i handen." },
        { who: "ebbe", text: "”Jag vet inte. December är tung. Kan jag få fundera en vecka?”" },
      ],
      choices: [
        {
          id: "tryck",
          label: "”Kerstin har redan sagt ja. Det är bestämt.”",
          detail: "Sant, och hen förstår allvaret. Det låter som ett hot.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F11",
                crit: "P3",
                level: "ej",
                why: "Du ökade trycket när hen tvekade. Hen kan inte längre säga nej, bara ge efter.",
              },
            ],
            next: "V44.slut",
            log: "Du ökade trycket.",
          }),
        },
        {
          id: "lova",
          label: "”Det blir så fint. Du kommer inte ångra dig.”",
          detail: "Varmt, och du menar det. Du ger inte hen den tid hen bad om.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F11",
                crit: "P3",
                level: "delvis",
                why: "Du försöker möta oron, men ökar trycket när hen ber om tid.",
              },
            ],
            next: "V44.slut",
            log: "Du lovade att det blir bra.",
          }),
        },
        {
          id: "utrymme",
          label:
            "”Självklart. Säg till nästa tisdag. Om det blir nej frågar jag musikskolans lärare, så är det inget mellan oss.”",
          detail: "Det blir sent för dig, och du kan få ett nej.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "v44_utrymme", v: true }],
            observe: [
              {
                skill: "F11",
                crit: "P3",
                level: "visat",
                why: "Hen fick verkligt utrymme att säga nej, med en tid, och du visade att ett nej leder till ett annat sätt.",
              },
            ],
            next: "V44.slut",
            log: "Du gav kollegan tid och sa vad du gör om det blir nej.",
          }),
        },
      ],
    },
    {
      id: "V44.slut",
      case: "V44",
      title: "Julkonserten",
      mode: "prov",
      setClock: 502290,
      cards: ["kalla_paverka", "jamforelse_samrad_tryck"],
      body: (c) => [
        ...(c.is("v44_samrad") && c.is("v44_utrymme")
          ? [
              {
                text: "Sista numret sjungs av båda körerna, med Ebbe vid flygeln. Kyrkan är full. Efteråt frågar han om ni ska göra det igen till våren.",
              },
            ]
          : []),
        ...(c.is("v44_over")
          ? [{ text: "Ebbe spelar felfritt och går ut genom sakristian innan applåderna tystnat." }]
          : []),
        ...(!c.is("v44_over") && !c.is("v44_utrymme")
          ? [
              {
                text: "Ni sjunger stycket med musikskolans lärare, som fick noterna en vecka före. Det går, men inte mer.",
              },
            ]
          : []),
        ...(!c.is("v44_over") && c.is("v44_utrymme") && !c.is("v44_samrad")
          ? [
              {
                text: "Ni sjunger stycket med musikskolans lärare, som fick noterna en vecka före. Det går, men inte mer.",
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

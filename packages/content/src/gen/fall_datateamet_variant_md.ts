// Genererad från packages/content/fall/datateamet.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_datateamet_variant_md: FallFil = {
  info: {
    id: "V45",
    title: "Översättningen",
    arena: "naringsliv",
    ansvar: "medarbetare",
    karna: "paverka",
    uppdrag:
      "Du är produktansvarig. För att spelet ska kunna släppas i Finland behöver du en vecka av en kollega i ett annat team som talar finska.",
  },
  quest: undefined,
  facts: {
    v45_oro:
      "Aino oroar sig för att hennes egen release blir sen, och för att hon förra gången hon översatte fick svara på frågor om texterna i ett år.",
    v45_vinst:
      "Ainos team behöver en finsk version av sin egen app till hösten. En gemensam ordlista skulle spara henne veckor.",
    v45_dok:
      "Underlag: Releaseplanen | Finland: release vecka 20, kräver finsk text. ¶ Översättningsbyrå: 6 veckor, för sent. ¶ Aino Virtanen: modersmål finska, release i sitt team vecka 19.",
  },
  characters: {
    aino: {
      id: "aino",
      name: "Aino Virtanen",
      role: "testare i ett annat team",
      mandate: "Talar finska som modersmål. Har en egen release om tre veckor.",
    },
    gunnar_v: {
      id: "gunnar_v",
      name: "Gunnar Vik",
      role: "vd",
      mandate: "Har sista ordet om alla prioriteringar.",
    },
  },
  start: false,
  offer: {
    id: "o-V45",
    scene: "V45.start",
    kind: "prov",
    skill: "F11",
    crits: ["P1", "P2", "P3"],
    label: "Steg B, prov: Översättningen",
    karna: "paverka",
  },
  scenes: [
    {
      id: "V45.start",
      case: "V45",
      title: "Innan du frågar",
      mode: "prov",
      setClock: 141720,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v45_dok" }],
      body: (c) => [
        {
          text: "Översättningsbyrån svarade i morse: sex veckor. Releasen är om fem. Aino sitter i andra änden av kontoret med hörlurar och två skärmar. Ni har pratat en gång, på en kickoff.",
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
          label: "Skriv till Aino om releasen, Finland och vad som står på spel",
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
            next: "V45.strategi",
            log: "Du skrev dina skäl.",
          }),
        },
        {
          id: "lasa",
          label: "Läs hennes teams releaseplan för att se var hon har luft",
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
            next: "V45.strategi",
            log: "Du läste på om kollegans läge.",
          }),
        },
        {
          id: "fraga",
          label:
            "Fråga Aino vid lunchen hur hennes release går och vad som skulle göra den lättare, innan du säger vad du behöver",
          detail: "Tio minuter, och hen kan märka att du vill något.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "v45_oro" },
              { t: "learn", who: ["du"], fact: "v45_vinst" },
            ],
            observe: [
              {
                skill: "F11",
                crit: "P1",
                level: "visat",
                why: "Du tog reda på vad hen oroar sig för innan du föreslog något, och vad hen själv skulle vinna.",
              },
            ],
            next: "V45.strategi",
            log: "Du frågade kollegan om hens läge innan du sa vad du behövde.",
          }),
        },
      ],
    },
    {
      id: "V45.strategi",
      case: "V45",
      title: "Hur du frågar",
      mode: "prov",
      setClock: 144540,
      body: (c) => [
        ...(c.knows("du", "v45_oro")
          ? [
              {
                kind: "tanke" as const,
                text: "Hon är rädd för sin release och för att fastna med texterna. Hennes team behöver en finsk version till hösten.",
              },
            ]
          : []),
        {
          who: "gunnar_v",
          text: "”Säg till, så flyttar jag Aino till er i en vecka. Finland är viktigare.”",
        },
      ],
      choices: [
        {
          id: "over",
          label: "Tacka ja: be Gunnar flytta Aino",
          detail: "Det går fort, och hen har mandatet. Kollegan får det som ett beslut, inte som en fråga.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v45_over", v: true }],
            observe: [
              {
                skill: "F11",
                crit: "P2",
                level: "ej",
                why: "Du gick över huvudet på kollegan innan hen fått frågan.",
              },
            ],
            next: "V45.nej",
            log: "Du lät någon med makt bestämma.",
          }),
        },
        {
          id: "sak",
          label: "Visa Aino releaseplanen och be om en vecka",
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
            next: "V45.nej",
            log: "Du gav kollegan sakskälen.",
          }),
        },
        {
          id: "dela",
          label:
            "Föreslå Aino att ni gör en gemensam ordlista som hennes team kan använda till hösten, att du tar frågorna om texterna efteråt och att ni gör det efter hennes release",
          detail: "Du tar på dig mer än du räknat med, och det är ditt namn om något går fel.",
          minutes: 20,
          when: (c) => c.knows("du", "v45_vinst"),
          resolve: () => ({
            minutes: 20,
            effects: [{ t: "set", k: "v45_samrad", v: true }],
            observe: [
              {
                skill: "F11",
                crit: "P2",
                level: "visat",
                why: "Du valde samråd utifrån det hen oroar sig för och föreslog något som båda har skäl att stödja.",
              },
            ],
            next: "V45.nej",
            log: "Du föreslog något som tar hänsyn till kollegans oro.",
          }),
        },
        {
          id: "samtal",
          label: "Be Aino om en kvart: säg vad du behöver och fråga vad som skulle göra det möjligt",
          detail: "En kvart av hens tid, och hen kan säga att inget gör det möjligt.",
          minutes: 15,
          when: (c) => !c.knows("du", "v45_vinst"),
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "learn", who: ["du"], fact: "v45_oro" },
              { t: "learn", who: ["du"], fact: "v45_vinst" },
              { t: "set", k: "v45_samrad", v: true },
            ],
            observe: [
              {
                skill: "F11",
                crit: "P2",
                level: "visat",
                why: "Du valde samråd med någon som inte måste hjälpa dig, och lät hens villkor forma förslaget.",
              },
            ],
            next: "V45.nej",
            log: "Du bad kollegan om en stund för att höra vad som skulle göra det möjligt.",
          }),
        },
      ],
    },
    {
      id: "V45.nej",
      case: "V45",
      title: "Aino tvekar",
      mode: "prov",
      setClock: 147780,
      body: (c) => [
        ...(c.is("v45_over")
          ? [
              {
                who: "aino",
                text: "”Gunnar sa att jag ska jobba hos er nästa vecka. Mitt team fick veta det i morse.”",
              },
            ]
          : []),
        { text: "Aino kommer fram till ditt skrivbord med en kaffe." },
        { who: "aino", text: "”Jag vet inte. Kan jag få fundera över helgen?”" },
      ],
      choices: [
        {
          id: "tryck",
          label: "”Gunnar har sagt att Finland är prioriterat.”",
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
            next: "V45.slut",
            log: "Du ökade trycket.",
          }),
        },
        {
          id: "lova",
          label: "”Det blir bra, jag lovar. Det är bara en vecka.”",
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
            next: "V45.slut",
            log: "Du lovade att det blir bra.",
          }),
        },
        {
          id: "utrymme",
          label:
            "”Självklart. Säg till på måndag. Om det blir nej frågar jag byrån om en snabbare del, så är det inget mellan oss.”",
          detail: "Det blir sent för dig, och du kan få ett nej.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "v45_utrymme", v: true }],
            observe: [
              {
                skill: "F11",
                crit: "P3",
                level: "visat",
                why: "Hen fick verkligt utrymme att säga nej, med en tid, och du visade att ett nej leder till ett annat sätt.",
              },
            ],
            next: "V45.slut",
            log: "Du gav kollegan tid och sa vad du gör om det blir nej.",
          }),
        },
      ],
    },
    {
      id: "V45.slut",
      case: "V45",
      title: "Vecka 20",
      mode: "prov",
      setClock: 192060,
      cards: ["kalla_paverka", "jamforelse_samrad_tryck"],
      body: (c) => [
        ...(c.is("v45_samrad") && c.is("v45_utrymme")
          ? [
              {
                text: "Spelet släpps i Finland på måndagen. Ordlistan ligger i en gemensam mapp, och Ainos team har redan börjat använda den.",
              },
            ]
          : []),
        ...(c.is("v45_over")
          ? [
              {
                text: "Spelet släpps i Finland. Ainos team släppte sin version en vecka sent. Hon svarar inte i chatten längre.",
              },
            ]
          : []),
        ...(!c.is("v45_over") && !c.is("v45_utrymme")
          ? [
              {
                text: "Finland skjuts till juni. Översättningsbyrån har skickat en faktura för en förskottsbetalning.",
              },
            ]
          : []),
        ...(!c.is("v45_over") && c.is("v45_utrymme") && !c.is("v45_samrad")
          ? [
              {
                text: "Finland skjuts till juni. Översättningsbyrån har skickat en faktura för en förskottsbetalning.",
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

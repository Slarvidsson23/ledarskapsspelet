// Genererad från packages/content/fall/fysen.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_fysen_variant_md: FallFil = {
  info: {
    id: "V43",
    title: "Fystränaren",
    arena: "idrott",
    ansvar: "fortroendevald",
    karna: "paverka",
    uppdrag:
      "Du tränar damlaget i en fotbollsklubb. Laget har haft fem knäskador på ett år, och du behöver herrlagets fystränare två kvällar i månaden.",
  },
  quest: undefined,
  facts: {
    v43_oro:
      "Patrick oroar sig för att herrlagets spelare ska tycka att han sviker dem mitt i säsongen, och för att han inte kan något om skadeprevention för kvinnor.",
    v43_vinst:
      "Patrick vill gå en kurs i skadeprevention som klubben inte betalar. Han skulle kunna använda damlaget som praktik i kursen.",
    v43_dok:
      "Underlag: Skaderapporten, damlaget | Fem korsbandsskador senaste året. ¶ Herrlaget: en. ¶ Fysträning: herrlaget två pass i veckan med Patrick, damlaget inga. ¶ Patricks tjänst: 40 procent, herrlaget.",
  },
  characters: {
    patrick: {
      id: "patrick",
      name: "Patrick Ödman",
      role: "fystränare för herrlaget",
      mandate: "Avlönad på deltid av klubben för herrlaget. Lägger upp sina egna pass.",
    },
    maud: {
      id: "maud",
      name: "Maud Lind",
      role: "sportchef",
      mandate: "Ansvarar för alla lag och för Patricks tjänst.",
    },
  },
  start: false,
  offer: {
    id: "o-V43",
    scene: "V43.start",
    kind: "prov",
    skill: "F11",
    crits: ["P1", "P2", "P3"],
    label: "Steg B, prov: Fystränaren",
    karna: "paverka",
  },
  scenes: [
    {
      id: "V43.start",
      case: "V43",
      title: "Innan du frågar",
      mode: "prov",
      setClock: 73200,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v43_dok" }],
      body: (c) => [
        {
          text: "Den femte skadan hände i lördags, i en duell som inte ens var hård. Hon hördes över hela planen. Patrick står i gymmet bredvid omklädningsrummen med herrlagets schema på en tavla och en kaffe i handen.",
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
          label: "Skriv till Patrick om skadorna, siffrorna och vad det betyder för damlaget",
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
            next: "V43.strategi",
            log: "Du skrev dina skäl.",
          }),
        },
        {
          id: "lasa",
          label: "Läs herrlagets träningsschema för att se var han har tid",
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
            next: "V43.strategi",
            log: "Du läste på om kollegans läge.",
          }),
        },
        {
          id: "fraga",
          label:
            "Fråga Patrick hur säsongen går för honom och vad som skulle göra den lättare, innan du säger vad du behöver",
          detail: "Tio minuter, och hen kan märka att du vill något.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "v43_oro" },
              { t: "learn", who: ["du"], fact: "v43_vinst" },
            ],
            observe: [
              {
                skill: "F11",
                crit: "P1",
                level: "visat",
                why: "Du tog reda på vad hen oroar sig för innan du föreslog något, och vad hen själv skulle vinna.",
              },
            ],
            next: "V43.strategi",
            log: "Du frågade kollegan om hens läge innan du sa vad du behövde.",
          }),
        },
      ],
    },
    {
      id: "V43.strategi",
      case: "V43",
      title: "Hur du frågar",
      mode: "prov",
      setClock: 76020,
      body: (c) => [
        ...(c.knows("du", "v43_oro")
          ? [
              {
                kind: "tanke" as const,
                text: "Han är rädd att svika herrlaget och att inte kunna det här. Han vill gå en kurs ingen betalar.",
              },
            ]
          : []),
        { who: "maud", text: "”Säg till så lägger jag in damlaget i hans tjänst. Det tar mig fem minuter.”" },
      ],
      choices: [
        {
          id: "over",
          label: "Tacka ja: be Maud lägga in damlaget i Patricks tjänst",
          detail: "Det går fort, och hen har mandatet. Kollegan får det som ett beslut, inte som en fråga.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v43_over", v: true }],
            observe: [
              {
                skill: "F11",
                crit: "P2",
                level: "ej",
                why: "Du gick över huvudet på kollegan innan hen fått frågan.",
              },
            ],
            next: "V43.nej",
            log: "Du lät någon med makt bestämma.",
          }),
        },
        {
          id: "sak",
          label: "Ge Patrick skaderapporten och be om två kvällar i månaden",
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
            next: "V43.nej",
            log: "Du gav kollegan sakskälen.",
          }),
        },
        {
          id: "dela",
          label:
            "Föreslå Patrick att damlaget blir hans praktik i kursen, att klubben betalar den och att du håller i passen när han inte kan",
          detail: "Du tar på dig mer än du räknat med, och det är ditt namn om något går fel.",
          minutes: 20,
          when: (c) => c.knows("du", "v43_vinst"),
          resolve: () => ({
            minutes: 20,
            effects: [{ t: "set", k: "v43_samrad", v: true }],
            observe: [
              {
                skill: "F11",
                crit: "P2",
                level: "visat",
                why: "Du valde samråd utifrån det hen oroar sig för och föreslog något som båda har skäl att stödja.",
              },
            ],
            next: "V43.nej",
            log: "Du föreslog något som tar hänsyn till kollegans oro.",
          }),
        },
        {
          id: "samtal",
          label: "Be Patrick om en kvart: säg vad du behöver och fråga vad som skulle göra det möjligt",
          detail: "En kvart av hens tid, och hen kan säga att inget gör det möjligt.",
          minutes: 15,
          when: (c) => !c.knows("du", "v43_vinst"),
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "learn", who: ["du"], fact: "v43_oro" },
              { t: "learn", who: ["du"], fact: "v43_vinst" },
              { t: "set", k: "v43_samrad", v: true },
            ],
            observe: [
              {
                skill: "F11",
                crit: "P2",
                level: "visat",
                why: "Du valde samråd med någon som inte måste hjälpa dig, och lät hens villkor forma förslaget.",
              },
            ],
            next: "V43.nej",
            log: "Du bad kollegan om en stund för att höra vad som skulle göra det möjligt.",
          }),
        },
      ],
    },
    {
      id: "V43.nej",
      case: "V43",
      title: "Patrick tvekar",
      mode: "prov",
      setClock: 78420,
      body: (c) => [
        ...(c.is("v43_over")
          ? [{ who: "patrick", text: "”Jag såg att jag har två pass till. Ingen frågade mig.”" }]
          : []),
        { text: "Patrick kommer fram efter herrlagets träning med västen fortfarande på." },
        {
          who: "patrick",
          text: "”Jag vet inte. Herrlaget har seriestart om tre veckor. Kan jag få fundera till nästa vecka?”",
        },
      ],
      choices: [
        {
          id: "tryck",
          label: "”Maud har sagt att det är prioriterat. Det är redan klart.”",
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
            next: "V43.slut",
            log: "Du ökade trycket.",
          }),
        },
        {
          id: "lova",
          label: "”Det blir jättebra, jag lovar. Kom igen.”",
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
            next: "V43.slut",
            log: "Du lovade att det blir bra.",
          }),
        },
        {
          id: "utrymme",
          label:
            "”Självklart. Säg till på onsdag. Om det blir nej frågar jag förbundets distriktstränare, så är det inget mellan oss.”",
          detail: "Det blir sent för dig, och du kan få ett nej.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "v43_utrymme", v: true }],
            observe: [
              {
                skill: "F11",
                crit: "P3",
                level: "visat",
                why: "Hen fick verkligt utrymme att säga nej, med en tid, och du visade att ett nej leder till ett annat sätt.",
              },
            ],
            next: "V43.slut",
            log: "Du gav kollegan tid och sa vad du gör om det blir nej.",
          }),
        },
      ],
    },
    {
      id: "V43.slut",
      case: "V43",
      title: "Två månader senare",
      mode: "prov",
      setClock: 163920,
      cards: ["kalla_paverka", "jamforelse_samrad_tryck"],
      body: (c) => [
        ...(c.is("v43_samrad") && c.is("v43_utrymme")
          ? [
              {
                text: "Patrick håller i damlagets pass varannan tisdag och har ett kursintyg på väggen i gymmet. Ingen ny knäskada sedan februari.",
              },
            ]
          : []),
        ...(c.is("v43_over")
          ? [
              {
                text: "Patrick håller passen, korta och exakta. Han går direkt efter. Herrlagets spelare frågar vart han tar vägen på tisdagar.",
              },
            ]
          : []),
        ...(!c.is("v43_over") && !c.is("v43_utrymme")
          ? [{ text: "Damlaget kör uppvärmning efter en video. En sjätte spelare har ont i knät." }]
          : []),
        ...(!c.is("v43_over") && c.is("v43_utrymme") && !c.is("v43_samrad")
          ? [{ text: "Damlaget kör uppvärmning efter en video. En sjätte spelare har ont i knät." }]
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

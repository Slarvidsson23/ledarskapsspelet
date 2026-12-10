// Genererad från packages/content/fall/gympasalen-fredag.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_gympasalen_fredag: FallFil = {
  info: {
    id: "B8",
    title: "Fredagarna i idrottshallen",
    arena: "offentlig",
    ansvar: "medarbetare",
    karna: "paverka",
    uppdrag:
      "Du är lärare på en högstadieskola. Ditt temaarbete behöver idrottshallen fyra fredagar, och de fredagarna är idrottslärarens.",
  },
  quest: undefined,
  facts: {
    b8_oro:
      "Kenneth oroar sig för golvet: förra årets musikal repade det, och det var han som fick ta det med fastighetsavdelningen. Fredagarna är också den enda tid då nian har idrott.",
    b8_vinst: "Kenneth har velat ha ett dansmoment med nian men saknar någon som kan musiken. Det kan du.",
    dok_tema:
      "Underlag: Temaarbetet | Åk 8, ”Staden förr och nu”, fyra veckor. Avslutas med en utställning och korta scener. ¶ Behöver: en stor yta fredagar 13–15, veckorna 10–13. ¶ Lokalschema: idrottshallen fredagar 13–15, Kenneth med 9B.",
  },
  characters: {
    kenneth: {
      id: "kenneth",
      name: "Kenneth Bjur",
      role: "idrottslärare",
      mandate: "Har idrottshallen fredagar efter lunch. Lägger upp sin egen undervisning.",
    },
    anneli: {
      id: "anneli",
      name: "Anneli Strand",
      role: "rektor",
      mandate: "Beslutar om lokaler och schema. Har sagt att temaarbetet är viktigt.",
    },
  },
  start: false,
  offer: {
    id: "o-B8",
    scene: "B8.start",
    kind: "prov",
    skill: "F11",
    crits: ["P1", "P2", "P3"],
    label: "Steg B, prov: Fredagarna i idrottshallen",
    karna: "paverka",
  },
  scenes: [
    {
      id: "B8.start",
      case: "B8",
      title: "Innan du frågar",
      mode: "prov",
      setClock: 51130,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_tema" }],
      body: (c) => [
        {
          text: "Lärarrummet har två sorters stolar: de som är sköna och de som alltid är lediga. Kenneth sitter i en av de sköna, med en matlåda och en visselpipa som han inte har tagit av sig.",
        },
        {
          text: "Du har planerat temaarbetet i tre veckor. Allt finns: grupperna, utställningen, scenerna. Det som saknas är en yta. Idrottshallen är den enda som är stor nog, och fredagarna är Kenneths.",
        },
        {
          text: "Anneli har sagt att temaarbetet är viktigt. Hon sa det på konferensen, inför alla, och såg på dig när hon sa det.",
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
          id: "mejl",
          label: "Skicka ett mejl till Kenneth om temaarbetet: syftet, läroplanen och vad eleverna lär sig",
          detail: "En kvart att skriva. Skälen är goda och går att läsa i lugn och ro. Det är dina skäl.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            observe: [
              {
                skill: "F11",
                crit: "P1",
                level: "ej",
                why: "Alla skäl handlar om ditt behov. Du vet inte vad Kenneth behöver eller oroar sig för, och han har ingen skyldighet att ge dig sina fredagar.",
              },
            ],
            next: "B8.strategi",
            log: "Du mejlade Kenneth om temaarbetet.",
          }),
        },
        {
          id: "schemat",
          label: "Gå igenom hans schema och se vilka klasser han har på fredagarna",
          detail: "En kvart. Du ser att det är nian, men inte vad det betyder för honom.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            observe: [
              {
                skill: "F11",
                crit: "P1",
                level: "delvis",
                why: "Du tog reda på något om hans läge. Men vad han oroar sig för står inte i schemat.",
              },
            ],
            next: "B8.strategi",
            log: "Du gick igenom Kenneths schema.",
          }),
        },
        {
          id: "lunch",
          label:
            "Sätt dig bredvid Kenneth och fråga hur fredagarna med nian brukar vara, innan du säger vad du behöver",
          detail:
            "Tio minuter av hans lunch, och han kan märka att du vill något. Han kan också börja prata om något helt annat.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "b8_oro" },
              { t: "learn", who: ["du"], fact: "b8_vinst" },
            ],
            observe: [
              {
                skill: "F11",
                crit: "P1",
                level: "visat",
                why: "Du tog reda på vad han oroar sig för innan du föreslog något: golvet efter musikalen, och att fredagen är nians enda idrott. Och vad han själv saknar.",
              },
            ],
            next: "B8.strategi",
            log: "Du frågade Kenneth om fredagarna innan du sa vad du behövde.",
          }),
        },
      ],
    },
    {
      id: "B8.strategi",
      case: "B8",
      title: "Hur du frågar",
      mode: "prov",
      setClock: 52770,
      body: (c) => [
        ...(c.knows("du", "b8_oro")
          ? [{ kind: "tanke" as const, text: "Golvet. Nian. Och dansen han inte har kunnat göra." }]
          : []),
        { text: "Anneli går förbi i korridoren och stannar." },
        {
          who: "anneli",
          text: "”Hur går det med lokalen? Säg till om jag ska lägga om schemat, så löser vi det.”",
        },
      ],
      choices: [
        {
          id: "anneli",
          label: "Tacka ja: be Anneli lägga om schemat de fyra fredagarna",
          detail: "Det går fort, och hon har mandatet. Kenneth får det i ett schema, inte från dig.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "over", v: true }],
            observe: [
              {
                skill: "F11",
                crit: "P2",
                level: "ej",
                why: "Du gick över huvudet på Kenneth innan han fått frågan. Det ger dig hallen, men han fick inte säga något.",
              },
            ],
            next: "B8.nej",
            log: "Du bad Anneli lägga om schemat.",
          }),
        },
        {
          id: "skal",
          label: "Ge Kenneth en sida med skälen och tiderna, och be honom om de fyra fredagarna",
          detail:
            "Tydligt och sakligt, och han får allt han behöver för att säga ja. Det han oroar sig för finns inte med.",
          minutes: 20,
          resolve: () => ({
            minutes: 20,
            observe: [
              {
                skill: "F11",
                crit: "P2",
                level: "delvis",
                why: "Sakargument kan passa, men de svarar på ditt behov. Det som gör att han kan tveka finns inte med i förslaget.",
              },
            ],
            next: "B8.nej",
            log: "Du gav Kenneth skälen och bad om fredagarna.",
          }),
        },
        {
          id: "dela",
          label:
            "Föreslå Kenneth att nian gör ett dansmoment i scenerna med dig, att ni lägger skyddsmattor och att du ansvarar för golvet",
          detail:
            "Du tar på dig nian, mattorna och golvet. Det blir mer arbete än du räknat med, och det är ditt namn om något går sönder.",
          minutes: 20,
          when: (c) => c.knows("du", "b8_vinst"),
          resolve: () => ({
            minutes: 20,
            effects: [{ t: "set", k: "samrad", v: true }],
            observe: [
              {
                skill: "F11",
                crit: "P2",
                level: "visat",
                why: "Du valde samråd utifrån det han oroar sig för, och föreslog något som båda har skäl att stödja: nian får idrott och dans, golvet är skyddat och någon annan ansvarar för det.",
              },
            ],
            next: "B8.nej",
            log: "Du föreslog att nian dansar med dig och att du ansvarar för golvet.",
          }),
        },
        {
          id: "samtal",
          label:
            "Be Kenneth om en kvart: säg vad du behöver och fråga vad som skulle göra det möjligt för honom",
          detail:
            "En kvart av hans tid, och han kan säga att inget gör det möjligt. Du kommer utan ett färdigt förslag.",
          minutes: 15,
          when: (c) => !c.knows("du", "b8_vinst"),
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "learn", who: ["du"], fact: "b8_oro" },
              { t: "learn", who: ["du"], fact: "b8_vinst" },
              { t: "set", k: "samrad", v: true },
            ],
            observe: [
              {
                skill: "F11",
                crit: "P2",
                level: "visat",
                why: "Du valde samråd med någon som inte har skyldighet att hjälpa dig, och lät hans villkor forma förslaget. Då kom golvet och nian fram, och att han saknar någon som kan musiken.",
              },
            ],
            next: "B8.nej",
            log: "Du bad Kenneth om en kvart för att höra vad som skulle göra det möjligt.",
          }),
        },
      ],
    },
    {
      id: "B8.nej",
      case: "B8",
      title: "Kenneth tvekar",
      mode: "prov",
      setClock: 54240,
      body: (c) => [
        { text: "Kenneth hittar dig vid kopiatorn. Han håller visselpipan i handen." },
        ...(c.is("over") ? [{ who: "kenneth", text: "”Jag har sett det nya schemat.”" }] : []),
        {
          who: "kenneth",
          text: "”Jag vet inte. Golvet förra året, alltså.” Han snurrar pipan ett varv runt fingret. ”Kan jag få tänka på det över helgen?”",
        },
        { text: "Planeringen för vecka 10 måste skickas till föräldrarna på fredag." },
      ],
      choices: [
        {
          id: "anneli_pa",
          label: "”Anneli har sagt att det är viktigt. Hon kan lägga om schemat om det behövs.”",
          detail: "Det är sant, och han förstår allvaret. Det låter som ett hot, och det är det.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F11",
                crit: "P3",
                level: "ej",
                why: "Du ökade trycket när han tvekade, med rektorn som påtryckning. Han kan inte längre säga nej, bara ge efter.",
              },
            ],
            next: "B8.slut",
            log: "Du påminde om att Anneli kan lägga om schemat.",
          }),
        },
        {
          id: "lova",
          label: "”Jag lovar att inget händer med golvet. Kom igen, det blir bra.”",
          detail: "Varmt, och du menar det. Du lovar något du inte kan lova, och du ger honom inte helgen.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F11",
                crit: "P3",
                level: "delvis",
                why: "Du försöker möta oron, men du ökar trycket när han ber om tid. Utrymmet att säga nej blir mindre.",
              },
            ],
            next: "B8.slut",
            log: "Du lovade att inget händer med golvet.",
          }),
        },
        {
          id: "helgen",
          label:
            "”Självklart. Säg till på måndag. Om det blir nej frågar jag om matsalen, så är det inget problem mellan oss.”",
          detail:
            "Planeringen till föräldrarna blir tre dagar sen, och matsalen är sämre. Du kan få ett nej.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "utrymme", v: true }],
            observe: [
              {
                skill: "F11",
                crit: "P3",
                level: "visat",
                why: "Han fick verkligt utrymme att säga nej, med en tid, och du visade att ett nej leder till ett annat sätt, inte till ett problem för honom.",
              },
            ],
            next: "B8.slut",
            log: "Du gav Kenneth helgen och sa att du frågar om matsalen om det blir nej.",
          }),
        },
      ],
    },
    {
      id: "B8.slut",
      case: "B8",
      title: "Vecka 13",
      mode: "prov",
      setClock: 127560,
      cards: ["kalla_paverka", "jamforelse_samrad_tryck"],
      body: (c) => [
        ...(c.is("samrad") && c.is("utrymme")
          ? [
              {
                text: "Idrottshallen har gråa mattor över hela golvet. Nian dansar i en scen om stadens första fabrik, och Kenneth står vid ljudanläggningen med visselpipan i munnen och glömmer att blåsa i den.",
              },
            ]
          : []),
        ...(c.is("samrad") && !c.is("utrymme")
          ? [
              {
                text: "Temaarbetet hålls i hallen. Kenneth kommer inte till utställningen. Han hälsar kortare i lärarrummet än förut.",
              },
            ]
          : []),
        ...(c.is("over")
          ? [
              {
                text: "Temaarbetet hålls i hallen enligt det nya schemat. Nian har idrott på skolgården i snålblåsten. Kenneth kommer inte till utställningen.",
              },
            ]
          : []),
        ...(!c.is("samrad") && !c.is("over")
          ? [
              {
                text: "Scenerna spelas i matsalen, mellan borden, med disken i bakgrunden. Det går, men inte mer.",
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

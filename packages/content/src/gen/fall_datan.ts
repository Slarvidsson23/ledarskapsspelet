// Genererad från packages/content/fall/datan.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_datan: FallFil = {
  info: {
    id: "B7",
    title: "Två dagar av Sixtens tid",
    arena: "naringsliv",
    ansvar: "medarbetare",
    uppdrag:
      "Du är analytiker på ett energibolag. För att din prognos ska bli klar behöver du två dagar av en dataingenjör i ett annat team, och han har ingen skyldighet att ge dem.",
  },
  quest: undefined,
  facts: {
    b7_oro:
      "Sixten oroar sig för att hans leverans om tre veckor ska bli sen, och för att han förra gången han hjälpte ett annat team fick förvalta lösningen i ett år efteråt.",
    b7_vinst:
      "Den tabell du behöver skulle också ersätta ett manuellt steg i Sixtens egen leverans, som han annars måste göra varje vecka.",
    dok_prognos:
      "Underlag: Din plan | Prognosen ska till ledningen fredag vecka 12. ¶ Behövs: en tabell med timdata från mätarna, som bara plattformsteamet kan bygga. Uppskattning: två dagar. ¶ Plattformsteamets tavla: Sixten, ”Mätardata v2”, leverans vecka 13.",
  },
  characters: {
    sixten: {
      id: "sixten",
      name: "Sixten Wiik",
      role: "dataingenjör i plattformsteamet",
      mandate:
        "Bestämmer själv över sin tid inom teamets prioriteringar. Har en egen leverans om tre veckor.",
    },
    lotta: {
      id: "lotta",
      name: "Lotta Fors",
      role: "chef för plattformsteamet",
      mandate: "Sixtens chef. Prioriterar teamets arbete.",
    },
  },
  start: false,
  offer: {
    id: "o-B7",
    scene: "B7.start",
    kind: "ovning",
    skill: "F11",
    crits: ["P1", "P2", "P3"],
    label: "Steg B, övning: Två dagar av Sixtens tid",
  },
  scenes: [
    {
      id: "B7.start",
      case: "B7",
      title: "Innan du frågar",
      mode: "ovning",
      setClock: 91320,
      freshCase: true,
      cards: ["kalla_paverka"],
      hint: "Vad behöver Sixten, och vad oroar han sig för? Vet du det?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_prognos" }],
      body: () => [
        {
          text: "Prognosen är din första som ska till ledningen. Du har gjort allt du kan göra själv. Det som saknas är en tabell som bara plattformsteamet kan bygga, och i plattformsteamet är det Sixten som kan mätardatan.",
        },
        {
          text: "Du har pratat med honom två gånger, båda gångerna vid kaffemaskinen och båda gångerna om cyklar. Han har en leverans om tre veckor. Det står på tavlan utanför deras rum, med hans namn och en röd prick.",
        },
      ],
      choices: [
        {
          id: "argument",
          label:
            "Skriv till Sixten med alla skäl till att prognosen är viktig: ledningen, fredagen, vad som står på spel",
          detail:
            "En kvart att skriva. Skälen är goda, och han förstår att det är bråttom. Det är dina skäl.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            observe: [
              {
                skill: "F11",
                crit: "P1",
                level: "ej",
                why: "Alla skäl handlar om ditt behov. Du vet inte vad Sixten behöver eller oroar sig för, och han har ingen skyldighet att ge dig något.",
              },
            ],
            next: "B7.strategi",
            log: "Du skrev till Sixten om varför prognosen är viktig.",
          }),
        },
        {
          id: "tavlan",
          label: "Läs plattformsteamets tavla och ärenden, så att du vet vad han håller på med",
          detail: "En halvtimme. Du får veta vad han arbetar med, men inte vad han tycker om det.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            observe: [
              {
                skill: "F11",
                crit: "P1",
                level: "delvis",
                why: "Du tog reda på något om hans läge, vilket är mer än de flesta gör. Men vad han oroar sig för står inte på tavlan.",
              },
            ],
            next: "B7.strategi",
            log: "Du läste plattformsteamets tavla.",
          }),
        },
        {
          id: "fraga",
          label:
            "Fråga Sixten vid kaffet hur hans leverans går, och vad som skulle göra den svårare eller lättare, innan du säger vad du behöver",
          detail:
            "Tio minuter, och det kan kännas som att du smyger in en begäran. Han kan märka att du vill något.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "b7_oro" },
              { t: "learn", who: ["du"], fact: "b7_vinst" },
            ],
            observe: [
              {
                skill: "F11",
                crit: "P1",
                level: "visat",
                why: "Du tog reda på vad han behöver och oroar sig för innan du föreslog något: leveransen, och att bli fast med något i ett år. Och att tabellen kan spara honom ett steg.",
              },
            ],
            next: "B7.strategi",
            log: "Du frågade Sixten om hans leverans innan du sa vad du behövde.",
          }),
        },
      ],
    },
    {
      id: "B7.strategi",
      case: "B7",
      title: "Hur du frågar",
      mode: "ovning",
      setClock: 92730,
      hint: "Vilket sätt passar Sixten och den här frågan? Vad händer om du går över honom?",
      body: (c) => [
        ...(c.knows("du", "b7_oro")
          ? [
              {
                kind: "tanke" as const,
                text: "Han oroar sig för leveransen och för att bli fast med något. Tabellen skulle ta bort ett manuellt steg ur hans egen leverans.",
              },
            ]
          : []),
        {
          text: "Det är din chef som har sagt att prognosen är viktig. Hon har också sagt att hon kan prata med Lotta, Sixtens chef, om det behövs. Det skulle gå fort.",
        },
      ],
      choices: [
        {
          id: "lotta",
          label: "Be din chef prata med Lotta, så att Sixten får det som en prioritering",
          detail:
            "Det går fort, och Lotta kan ge honom tid. Sixten får höra det från sin chef innan han hört det från dig.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F11",
                crit: "P2",
                level: "ej",
                why: "Du gick över huvudet på Sixten innan han fått frågan. Det kan ge dig tiden, men han har inte fått säga något, och han kommer att minnas det.",
              },
            ],
            next: "B7.nej",
            log: "Du bad din chef prata med Lotta.",
          }),
        },
        {
          id: "sak",
          label: "Visa Sixten siffrorna: hur mycket bättre prognosen blir med tabellen, och be om två dagar",
          detail:
            "En halvtimme att förbereda. Det är starka argument, och han är en person som gillar siffror.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            observe: [
              {
                skill: "F11",
                crit: "P2",
                level: "delvis",
                why: "Sakargument passar honom, men de svarar bara på ditt behov. Det han oroar sig för, leveransen och förvaltningen, finns inte med.",
              },
            ],
            next: "B7.nej",
            log: "Du visade Sixten siffrorna och bad om två dagar.",
          }),
        },
        {
          id: "tillsammans",
          label:
            "Föreslå Sixten att ni bygger tabellen så att den också ersätter hans manuella steg, att du skriver dokumentationen och att den förvaltas hos dig",
          detail:
            "Du tar på dig förvaltningen, och det kan bli ditt år av underhåll i stället för hans. Det tar längre tid att förbereda.",
          minutes: 30,
          when: (c) => c.knows("du", "b7_vinst"),
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "set", k: "samrad", v: true }],
            observe: [
              {
                skill: "F11",
                crit: "P2",
                level: "visat",
                why: "Du valde samråd utifrån vad han oroar sig för, och föreslog något som båda har skäl att stödja: hans steg försvinner, och förvaltningen blir inte hans.",
              },
            ],
            next: "B7.nej",
            log: "Du föreslog en tabell som också hjälper Sixten, med förvaltningen hos dig.",
          }),
        },
        {
          id: "samtal",
          label:
            "Be Sixten om en kvart: säg vad du behöver och fråga vad som skulle göra det möjligt för honom, innan du ber om tiden",
          detail:
            "En kvart av hans tid, och han kan säga att inget gör det möjligt. Du kommer utan ett färdigt förslag.",
          minutes: 15,
          when: (c) => !c.knows("du", "b7_vinst"),
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "learn", who: ["du"], fact: "b7_oro" },
              { t: "learn", who: ["du"], fact: "b7_vinst" },
              { t: "set", k: "samrad", v: true },
            ],
            observe: [
              {
                skill: "F11",
                crit: "P2",
                level: "visat",
                why: "Du valde samråd med någon som inte har skyldighet att hjälpa dig, och lät hans villkor forma förslaget. Då kom det fram vad han oroar sig för, och att tabellen kan hjälpa honom också.",
              },
            ],
            next: "B7.nej",
            log: "Du bad Sixten om en kvart för att höra vad som skulle göra det möjligt.",
          }),
        },
      ],
    },
    {
      id: "B7.nej",
      case: "B7",
      title: "Sixten tvekar",
      mode: "ovning",
      setClock: 93000,
      hint: "Har Sixten verkligt utrymme att säga nej?",
      body: () => [
        { text: "Sixten skriver tillbaka efter lunch." },
        {
          kind: "notis" as const,
          text: "”Jag förstår att det är viktigt. Men jag vet inte om jag hinner före min leverans. Kan jag fundera?”",
        },
        { text: "Det är fyra dagar kvar innan du måste börja på det sista av prognosen." },
      ],
      choices: [
        {
          id: "tryck",
          label: "Svara att ledningen väntar och att du verkligen behöver svar i dag",
          detail:
            "Du får ett svar fortare, och det är sant att det är bråttom. Han frågade om han fick fundera.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F11",
                crit: "P3",
                level: "ej",
                why: "Du ökade trycket när han tvekade. Det gör det svårare för honom att säga nej, och lättare för honom att säga ja och mena nej.",
              },
            ],
            next: "B7.slut",
            log: "Du sa att du behöver svar i dag.",
          }),
        },
        {
          id: "nar",
          label:
            "Svara: ”Absolut. Kan du säga till senast torsdag? Om det inte går, hjälper det mig att veta vem mer som kan mätardatan.”",
          detail:
            "Du ger bort två av dina fyra dagar, och du kan få ett nej. Om det blir nej måste du börja om med någon annan.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "utrymme", v: true }],
            observe: [
              {
                skill: "F11",
                crit: "P3",
                level: "visat",
                why: "Han fick ett verkligt utrymme att säga nej, med en tid, och du visade att ett nej leder till ett annat sätt, inte till ett problem för honom.",
              },
            ],
            next: "B7.slut",
            log: "Du gav Sixten till torsdag och frågade vem mer som kan.",
          }),
        },
        {
          id: "lotta_nu",
          label: "Svara ”Självklart” och be samtidigt din chef ta det med Lotta, ifall han säger nej",
          detail:
            "Du är vänlig mot honom och har en reserv. Han får veta att du gick till hans chef när Lotta tar upp det.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F11",
                crit: "P3",
                level: "ej",
                why: "Utrymmet att säga nej är bara på ytan. Om han tvekar ska hans chef bestämma åt honom.",
              },
            ],
            next: "B7.slut",
            log: "Du gav Sixten tid och bad samtidigt din chef ta det med Lotta.",
          }),
        },
      ],
    },
    {
      id: "B7.slut",
      case: "B7",
      title: "Fredag vecka 12",
      mode: "ovning",
      setClock: 117420,
      cards: ["kalla_paverka"],
      body: (c) => [
        ...(c.is("samrad") && c.is("utrymme")
          ? [
              {
                text: "Tabellen blev klar på onsdagen. I Sixtens leverans står det nu en rad mindre i den manuella checklistan. Han har skrivit ”tack för dokumentationen” i ärendet, vilket är det längsta han skrivit till någon.",
              },
            ]
          : []),
        ...(c.is("samrad") && !c.is("utrymme")
          ? [
              {
                text: "Tabellen blev klar. Sixten svarar kortare än förut i ärendet, och han har slutat komma till kaffet klockan tio.",
              },
            ]
          : []),
        ...(!c.is("samrad")
          ? [
              {
                text: "Prognosen går till ledningen med en fotnot: ”Timdata saknas, uppskattat från dygnsdata.”",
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

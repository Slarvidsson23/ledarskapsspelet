// Genererad från packages/content/fall/koden.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_koden_variant_md: FallFil = {
  info: {
    id: "V39",
    title: "Koden som gick sönder",
    arena: "naringsliv",
    ansvar: "medarbetare",
    karna: "aterkopplingen",
    uppdrag:
      "Du är utvecklare. En kollega har tre gånger lagt in ändringar utan granskning, och i går gick inloggningen sönder för kunderna i en timme.",
  },
  quest: undefined,
  facts: {
    v39_orsak:
      "Edvin har bett om granskning i kanalen varje gång, men ingen har svarat på flera timmar. Han trodde att det var okej att gå vidare efter en dag.",
    v39_dok:
      "Underlag: Ändringsloggen | Tre ändringar utan granskning senaste månaden, alla av Edvin. ¶ Senaste: onsdag 16.40, inloggningen. Fel för kunderna 17.00–18.05. ¶ Teamets regel: alla ändringar granskas av någon annan. ¶ Kanalen #granskning: tre frågor från Edvin utan svar.",
  },
  characters: {
    edvin: {
      id: "edvin",
      name: "Edvin Ros",
      role: "utvecklare",
      mandate: "Har arbetat i teamet i ett år. Har rätt att lägga in ändringar direkt.",
    },
  },
  start: false,
  offer: {
    id: "o-V39",
    scene: "V39.start",
    kind: "prov",
    skill: "F9",
    crits: ["E1", "E2", "E3", "E4"],
    label: "Steg B, prov: Koden som gick sönder",
    karna: "aterkopplingen",
  },
  scenes: [
    {
      id: "V39.start",
      case: "V39",
      title: "Torsdag morgon",
      mode: "prov",
      setClock: 196350,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v39_dok" }],
      body: (c) => [
        {
          text: "Incidentrapporten ligger överst i kanalen. Kunderna kunde inte logga in i en timme. Det står vems ändring det var. Standupen börjar om en halvtimme, och teamledaren brukar gå igenom incidenter där.",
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
          id: "oppet",
          label: "Ta upp det på standupen, så att alla ser varför granskning behövs",
          detail: "Det är så det brukar gå till, och alla vet ändå.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v39_forum", v: "oppet" }],
            observe: [
              {
                skill: "F9",
                crit: "E4",
                level: "ej",
                why: "Det gäller en kollega, och hen har inte fått säga något än. Inför andra blir det en sak om hens ansikte.",
              },
            ],
            next: "V39.orden",
            log: "Du tog upp det inför andra.",
          }),
        },
        {
          id: "via",
          label: "Skriv till teamledaren och be henne ta det med Edvin",
          detail: "Det är någon annans ansvar, och du slipper. Kollegan får det i andra hand.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v39_forum", v: "via" }],
            observe: [
              {
                skill: "F9",
                crit: "E4",
                level: "delvis",
                why: "Den du går till kan behöva veta, men det gäller er, och du har inte pratat med kollegan själv.",
              },
            ],
            next: "V39.orden",
            log: "Du bad någon annan ta det.",
          }),
        },
        {
          id: "enskilt",
          label: "Skriv till Edvin och fråga om ni kan ta en kvart efter standupen, ni två",
          detail: "Det dröjer, och ingen annan får veta något i dag.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "set", k: "v39_forum", v: "enskilt" }],
            observe: [
              {
                skill: "F9",
                crit: "E4",
                level: "visat",
                why: "Det gäller er, och kollegan har inte fått säga något. Ett samtal utan publik gör att hen kan svara ärligt. Andra kan få veta sedan, om det behövs.",
              },
            ],
            next: "V39.orden",
            log: "Du tog det enskilt.",
          }),
        },
      ],
    },
    {
      id: "V39.orden",
      case: "V39",
      title: "Vad du säger",
      mode: "prov",
      setClock: 196400,
      body: (c) => [
        ...(c.flag("v39_forum") === "oppet"
          ? [
              {
                text: "Det blev tyst på standupen. Edvin sa ”jag vet”. Efteråt står han vid kaffemaskinen, och du hamnar bredvid honom.",
              },
            ]
          : []),
        ...(c.flag("v39_forum") === "via"
          ? [
              {
                text: "Teamledaren svarade med en tumme upp. Vid kaffemaskinen hamnar du ändå bredvid Edvin.",
              },
            ]
          : []),
        ...(c.flag("v39_forum") === "enskilt"
          ? [{ text: "Ni sitter i ett litet mötesrum med en whiteboard full av någon annans pilar." }]
          : []),
        { who: "edvin", text: "”Det är inloggningen, va?”" },
      ],
      choices: [
        {
          id: "person",
          label: "”Edvin, du är en duktig utvecklare, men du är för snabb med granskningen.”",
          detail: "Vänligt inslaget och kort. Men det handlar om vem hen är.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F9",
                crit: "E1",
                level: "ej",
                why: "Det är ett omdöme om personen, inte en beskrivning av vad hen gjorde. Det ger något att försvara.",
              },
              {
                skill: "F9",
                crit: "E2",
                level: "ej",
                why: "Du sa inte vad det leder till, så hen vet inte varför det spelar roll.",
              },
            ],
            next: "V39.svaret",
            log: "Du sa något om hur kollegan är.",
          }),
        },
        {
          id: "vag",
          label: "”Det har blivit lite mycket direktändringar. Det påverkar oss alla.”",
          detail: "Mjukt. Hen vet inte vad du syftar på.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F9",
                crit: "E1",
                level: "delvis",
                why: "Du sa inget om personen, men beskrev inte heller vad som hände.",
              },
              {
                skill: "F9",
                crit: "E2",
                level: "delvis",
                why: "Följden är så vag att den inte säger för vem eller hur.",
              },
            ],
            next: "V39.svaret",
            log: "Du sa det vagt.",
          }),
        },
        {
          id: "konkret",
          label:
            "”Tre ändringar den senaste månaden gick in utan granskning. I går kunde kunderna inte logga in i en timme, och supporten fick fyrtio samtal.”",
          detail: "Exakt, och det kan låta som att du har fört bok.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F9",
                crit: "E1",
                level: "visat",
                why: "Du beskrev vad som hände, utan att säga något om vem hen är.",
              },
              { skill: "F9", crit: "E2", level: "visat", why: "Du sa vad det leder till och för vem." },
            ],
            next: "V39.svaret",
            log: "Du beskrev vad som hänt och vad det ledde till.",
          }),
        },
      ],
    },
    {
      id: "V39.svaret",
      case: "V39",
      title: "Kanalen",
      mode: "prov",
      setClock: 196405,
      body: () => [
        { text: "Edvin vänder telefonen mot dig." },
        { who: "edvin", text: "”Jag frågar i kanalen varje gång. Ingen svarar.”" },
      ],
      choices: [
        {
          id: "dom",
          label: "”Då lägger vi in en fast tid för granskning varje eftermiddag, så att du slipper vänta.”",
          detail: "Tydligt, och det löser problemet om det går. Hen har inte fått säga om det går.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F9",
                crit: "E3",
                level: "ej",
                why: "Du gav en dom eller lösning utan att fråga efter hens bild av vad som går.",
              },
            ],
            next: "V39.slut",
            log: "Du sa vad hen ska göra.",
          }),
        },
        {
          id: "slapp",
          label: "”Okej, då är det inte ditt fel. Vi släpper det.”",
          detail: "Det lättar för er båda. Det som ledde till det finns kvar.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F9",
                crit: "E3",
                level: "ej",
                why: "Du lyssnade, men sa inte vad som behöver bli annorlunda.",
              },
            ],
            next: "V39.slut",
            log: "Du släppte saken.",
          }),
        },
        {
          id: "fraga",
          label:
            "”Jag behöver att inget går in utan granskning. Vad skulle göra det möjligt, när ingen svarar?”",
          detail: "Fem minuter till, och svaret kan kosta dig tid.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "learn", who: ["du"], fact: "v39_orsak" },
              { t: "set", k: "v39_plan", v: true },
            ],
            observe: [
              {
                skill: "F9",
                crit: "E3",
                level: "visat",
                why: "Du sa vad som behöver ändras och frågade efter hens bild av vad som går. Hen kunde föreslå något själv.",
              },
            ],
            next: "V39.slut",
            log: "Du sa vad du behöver och frågade vad som skulle hjälpa.",
          }),
        },
      ],
    },
    {
      id: "V39.slut",
      case: "V39",
      title: "En månad senare",
      mode: "prov",
      setClock: 236700,
      cards: ["kalla_aterkoppling", "jamforelse_oppet_enskilt"],
      body: (c) => [
        ...(c.is("v39_plan")
          ? [
              {
                text: "Teamet har en granskare i tur varje dag, och kanalen har en regel om svar inom två timmar. Edvin föreslog det på retron. Inga ändringar har gått in utan granskning sedan dess.",
              },
            ]
          : []),
        ...(!c.is("v39_plan")
          ? [
              {
                text: "Edvin väntar nu på granskning, ibland i två dagar. Kanalen har lika många obesvarade frågor som förut.",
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

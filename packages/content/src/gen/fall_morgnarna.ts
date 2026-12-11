// Genererad från packages/content/fall/morgnarna.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_morgnarna: FallFil = {
  info: {
    id: "B3",
    title: "Morgnarna",
    arena: "offentlig",
    ansvar: "medarbetare",
    uppdrag:
      "Du är förskollärare. En kollega har kommit sent till morgonöppningen tre gånger, och du har öppnat ensam.",
  },
  quest: undefined,
  facts: {
    b3_bussen:
      "Bussen som Jonatan tar har sedan tidtabellsbytet i november gått sex minuter senare. Han hinner inte till sju, och nästa tidigare buss går tjugo minuter före.",
    dok_morgnar:
      "Underlag: Dina anteckningar, vecka 48 | Måndag: J. kom 07.11. ¶ Onsdag: J. kom 07.09. Ensam med sju barn. Kunde inte prata med Alvas pappa, som ville berätta om natten. ¶ Fredag: J. kom 07.12. ¶ Schemat: öppning 07.00, två personer.",
  },
  characters: {
    jonatan: {
      id: "jonatan",
      name: "Jonatan Krook",
      role: "barnskötare",
      mandate: "Anställd sedan i augusti. Öppnar förskolan med dig tre morgnar i veckan.",
    },
    ingrid: {
      id: "ingrid",
      name: "Ingrid Holm",
      role: "förskolechef",
      mandate: "Beslutar om scheman och bemanning.",
    },
  },
  start: false,
  offer: {
    id: "o-B3",
    scene: "B3.start",
    kind: "ovning",
    skill: "F9",
    crits: ["E1", "E2", "E3", "E4"],
    label: "Steg B, övning: Morgnarna",
  },
  scenes: [
    {
      id: "B3.start",
      case: "B3",
      title: "Fredag morgon",
      mode: "ovning",
      setClock: 479952,
      freshCase: true,
      cards: ["kalla_aterkoppling"],
      hint: "Var säger du det, och vem behöver höra det?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_morgnar" }],
      body: () => [
        {
          text: "Hallen är full av små stövlar och en overall som någon har hängt upp och ner. Du har tagit emot sex barn själv. Ett av dem gråter vid fönstret och vinkar åt en bil som redan har kört.",
        },
        { text: "Dörren går upp. Jonatan kommer in med kinderna röda av kylan och mössan i handen." },
        { who: "jonatan", text: "”Hej! Förlåt, förlåt.”" },
        {
          text: "Han säger det som man säger det till någon man inte vill se i ögonen. Sedan går han direkt fram till barnet vid fönstret och sätter sig på huk.",
        },
        {
          text: "Klockan nio är det morgonmöte med hela arbetslaget och Ingrid. Punkten ”Övrigt” brukar ta två minuter.",
        },
      ],
      choices: [
        {
          id: "motet",
          label: "Ta upp det på morgonmötet under Övrigt, så att det blir sagt och Ingrid hör det",
          detail:
            "Det blir sagt, och Ingrid, som har hand om schemat, får veta. Jonatan får höra det inför fem kollegor.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "forum", v: "mote" }],
            observe: [
              {
                skill: "F9",
                crit: "E4",
                level: "ej",
                why: "Det här gäller en kollega och er två. Att ta det inför arbetslaget först gör det till en sak om Jonatan inför andra, innan han fått säga något själv.",
              },
            ],
            next: "B3.orden",
            log: "Du tog upp morgnarna på morgonmötet.",
          }),
        },
        {
          id: "chatt",
          label: "Skriv till honom i arbetslagets chatt efter jobbet, så att han kan läsa det i lugn och ro",
          detail:
            "Han får tid att tänka innan han svarar. Alla i chatten läser det också, och tonen syns inte i en text.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "forum", v: "chatt" }],
            observe: [
              {
                skill: "F9",
                crit: "E4",
                level: "delvis",
                why: "Han får tid, men forumet är fel: arbetslagets chatt läses av alla. Ett skäl att skriva hade varit bättre med ett eget meddelande.",
              },
            ],
            next: "B3.orden",
            log: "Du skrev till Jonatan i arbetslagets chatt.",
          }),
        },
        {
          id: "enskilt",
          label: "Fråga Jonatan om ni kan ta fem minuter efter lunch, ni två",
          detail:
            "Det dröjer till efter lunch, och ingen annan får veta något i dag. Om det är ett schemaproblem får Ingrid inte höra det än.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "forum", v: "enskilt" }],
            observe: [
              {
                skill: "F9",
                crit: "E4",
                level: "visat",
                why: "Det gäller er två, och han har inte fått säga något än. Ett enskilt samtal först gör att han kan svara utan publik. Om det blir en schemafråga kan den tas vidare sedan.",
              },
            ],
            next: "B3.orden",
            log: "Du bad Jonatan om fem minuter efter lunch.",
          }),
        },
      ],
    },
    {
      id: "B3.orden",
      case: "B3",
      title: "Vad du säger",
      mode: "ovning",
      setClock: 480280,
      hint: "Beskriver du vad han gjorde, eller vad han är? Säger du vad det ledde till?",
      body: (c) => [
        ...(c.flag("forum") === "mote"
          ? [
              {
                text: "Morgonmötet blev tyst. Ingrid sa att hon tar det med Jonatan. Efter lunch sitter han ensam i personalrummet med en kopp han inte dricker ur, och du sätter dig mittemot.",
              },
            ]
          : []),
        ...(c.flag("forum") === "chatt"
          ? [
              {
                text: "Två har satt en tumme upp på ditt meddelande. Jonatan har inte svarat. Efter lunch kommer han in i personalrummet och sätter sig mittemot dig.",
              },
            ]
          : []),
        ...(c.flag("forum") === "enskilt"
          ? [
              {
                text: "Ni sitter i personalrummet. Någon har lämnat en halv sockerkaka på bänken under plastfolie. Jonatan sitter med händerna runt koppen.",
              },
            ]
          : []),
        { who: "jonatan", text: "”Det gäller morgnarna, va?”" },
      ],
      choices: [
        {
          id: "alltid",
          label:
            "”Jag måste säga det rakt: du är för ofta sen på morgnarna, och jag kan inte riktigt räkna med dig då.”",
          detail:
            "Det är ärligt och kort, och det är vad du har känt hela veckan. Det handlar om vem han är.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F9",
                crit: "E1",
                level: "ej",
                why: "”För ofta” och ”kan inte räkna med dig” är omdömen om honom, inte beskrivningar av vad han gjort. Det ger honom något att försvara i stället för något att ändra.",
              },
              {
                skill: "F9",
                crit: "E2",
                level: "ej",
                why: "Du sa inte vad förseningarna ledde till, så han kan inte veta varför det spelar så stor roll för dig.",
              },
            ],
            next: "B3.svaret",
            log: "Du sa att han ofta är sen och att du inte kan räkna med honom.",
          }),
        },
        {
          id: "funkar_inte",
          label: "”Det funkar inte riktigt med morgnarna just nu. Det påverkar hela gruppen.”",
          detail:
            "Mjukt, och han förstår vad du menar. Han vet inte exakt vad du syftar på eller vad som hände.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F9",
                crit: "E1",
                level: "delvis",
                why: "Du sa inget om honom som person, vilket är bra. Men ”funkar inte riktigt” beskriver inte vad han gjorde.",
              },
              {
                skill: "F9",
                crit: "E2",
                level: "delvis",
                why: "”Hela gruppen” säger att det spelar roll, men inte vad som hände eller för vem.",
              },
            ],
            next: "B3.svaret",
            log: "Du sa att det inte funkar med morgnarna.",
          }),
        },
        {
          id: "konkret",
          label:
            "”Tre morgnar den här veckan kom du runt tio över sju. Då var jag ensam med de första barnen, och i onsdags kunde jag inte prata med Alvas pappa när han behövde.”",
          detail: "Det är exakt, och det kan kännas som att du har fört bok över honom. Det har du.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F9",
                crit: "E1",
                level: "visat",
                why: "Du beskrev vad han gjorde, med tider, utan att säga något om vem han är.",
              },
              {
                skill: "F9",
                crit: "E2",
                level: "visat",
                why: "Du sa vad det ledde till och för vem: att du var ensam, och att en förälder inte blev lyssnad på.",
              },
            ],
            next: "B3.svaret",
            log: "Du beskrev tiderna och vad de ledde till.",
          }),
        },
      ],
    },
    {
      id: "B3.svaret",
      case: "B3",
      title: "Bussen",
      mode: "ovning",
      setClock: 480285,
      hint: "Har du sagt vad som behöver ändras, och frågat efter hans bild?",
      body: () => [
        { text: "Jonatan ser ner i koppen." },
        {
          who: "jonatan",
          text: "”Det är bussen. Den går senare sedan de ändrade tidtabellen. Jag har tänkt säga något.”",
        },
        {
          text: "Han låter trött, inte undvikande. Han ser ut som någon som har stått vid en hållplats i mörkret och räknat minuter.",
        },
      ],
      choices: [
        {
          id: "tidigare",
          label: "”Då får du ta en tidigare buss. Vi måste vara två klockan sju.”",
          detail:
            "Tydligt om vad som gäller, och det löser problemet i morgon. Han har inte fått säga om det går.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F9",
                crit: "E3",
                level: "delvis",
                why: "Du sa vad som behöver ändras, men gav en lösning utan att fråga efter hans bild. Om den tidigare bussen går tjugo minuter före vet du inte.",
              },
            ],
            next: "B3.slut",
            log: "Du sa åt Jonatan att ta en tidigare buss.",
          }),
        },
        {
          id: "slapp",
          label: "”Okej, då förstår jag. Då släpper vi det.”",
          detail:
            "Det lättar för er båda, och det är skönt att det inte var slarv. Det står fortfarande en person i hallen klockan sju.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F9",
                crit: "E3",
                level: "ej",
                why: "Du lyssnade, men sa inte vad som behöver bli annorlunda. Förseningarna och det de leder till finns kvar.",
              },
            ],
            next: "B3.slut",
            log: "Du släppte saken när du hörde om bussen.",
          }),
        },
        {
          id: "tillsammans",
          label:
            "”Jag behöver att vi är två från sju. Vad skulle göra det möjligt för dig? Om det är schemat kan vi ta det med Ingrid tillsammans.”",
          detail:
            "Fem minuter till, och det kan sluta med en schemafråga som tar tid. Du lovar att gå med honom till Ingrid.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "learn", who: ["du"], fact: "b3_bussen" },
              { t: "set", k: "schema", v: true },
            ],
            observe: [
              {
                skill: "F9",
                crit: "E3",
                level: "visat",
                why: "Du sa vad som behöver ändras och frågade efter hans bild av vad som går. Det kom fram att den tidigare bussen går tjugo minuter före, och att det är en fråga för schemat.",
              },
            ],
            next: "B3.slut",
            log: "Du sa vad du behöver och frågade vad som skulle göra det möjligt.",
          }),
        },
      ],
    },
    {
      id: "B3.slut",
      case: "B3",
      title: "Måndag",
      mode: "ovning",
      setClock: 484260,
      cards: ["kalla_aterkoppling"],
      body: (c) => [
        ...(c.is("schema")
          ? [
              {
                text: "Ingrid har flyttat Jonatans öppning till 07.10, och Sara från grannavdelningen börjar sju i stället. Jonatan kommer 07.08. Han har med sig en påse kanelbullar och lägger den på bänken utan att säga något.",
              },
            ]
          : []),
        ...(!c.is("schema")
          ? [
              {
                text: "Jonatan står i hallen när du kommer, han har tagit bussen som går tjugo minuter tidigare. Han har mörka ringar under ögonen. På onsdagen kommer han tio över igen. Ingen har pratat med Ingrid.",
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

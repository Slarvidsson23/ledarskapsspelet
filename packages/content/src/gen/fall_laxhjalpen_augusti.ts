// Genererad från packages/content/fall/laxhjalpen-augusti.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_laxhjalpen_augusti: FallFil = {
  info: {
    id: "D3",
    title: "Läxhjälpen i augusti",
    arena: "forening",
    ansvar: "samordnare",
    uppdrag:
      "Du samordnar en förenings läxhjälp för elever i årskurs sex. När de börjar högstadiet slutar hälften att få någon hjälp alls.",
  },
  quest: undefined,
  facts: {
    d3_glapp:
      "Läxhjälpen slutar i juni. Skolans studiestöd börjar i oktober, efter att lärarna anmält vilka som behöver det. Av dem som slutade få hjälp förra året tappades alla bort under de veckorna.",
    d3_kasper:
      "Kasper vet vilka av förra årets elever som kom till fritidsgården i stället för studiestödet, och varför: de visste inte att det fanns, och de kände ingen där.",
    dok_laxhjalp:
      "Underlag: Läxhjälpens statistik | Läsåret 2025/26: 24 elever i åk 6 fick läxhjälp. ¶ Hösten i åk 7: 11 fick studiestöd, 13 ingen hjälp. ¶ Läxhjälpen: avslutning i juni, uppehåll till september. ¶ Högstadieskolan: studiecoach Josefin Malm sedan juli.",
  },
  characters: {
    josefin: {
      id: "josefin",
      name: "Josefin Malm",
      role: "studiecoach på högstadieskolan",
      mandate: "Anställd sedan en månad. Ansvarar formellt för skolans studiestöd.",
    },
    kasper: {
      id: "kasper",
      name: "Kasper Öhman",
      role: "fritidsledare på högstadieskolan",
      mandate:
        "Har arbetat på skolan i åtta år och känner nästan alla elever. Har ingen formell roll i studiestödet.",
    },
  },
  start: false,
  offer: {
    id: "o-D3",
    scene: "D3.start",
    kind: "prov",
    skill: "F15",
    crits: ["X1", "X2", "X3"],
    label: "Steg D, prov: Läxhjälpen i augusti",
  },
  scenes: [
    {
      id: "D3.start",
      case: "D3",
      title: "Juni",
      mode: "prov",
      setClock: 234330,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_laxhjalp" }],
      body: (c) => [
        {
          text: "Biblioteket stänger om en halvtimme. På borden ligger mattehäften och en halväten kaka som någon förälder har bakat till avslutningen. Det har varit tårta, diplom och en elev som grät för att det var slut.",
        },
        {
          text: "Det här är sista gången du ser sexorna här. Till hösten börjar de på högstadiet tvärs över torget.",
        },
        { text: "En av volontärerna staplar stolarna." },
        { text: "”Ett av våra bästa år. Vi borde söka pengar för fler volontärer.”" },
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
          id: "serien",
          label: "Lägg sommaren på att söka pengar för fler volontärer till nästa års sexor",
          detail:
            "Ett mål som alla förstår, och föreningen behöver det. Det som händer efter juni är skolans ansvar.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F15",
                crit: "X1",
                level: "ej",
                why: "Du optimerar den egna verksamheten. Statistiken säger att hälften tappas i skarven efter er, och det är där ert arbete hänger ihop med skolans.",
              },
            ],
            next: "D3.kontakt",
            log: "Du lade sommaren på att söka pengar.",
          }),
        },
        {
          id: "fraga_spelare",
          label: "Fråga eleverna vad de har hört om högstadiet",
          detail:
            "En kvart innan biblioteket stänger. De får säga vad de är oroliga för. Det du får höra är vad tolvåringar tror.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            observe: [
              {
                skill: "F15",
                crit: "X1",
                level: "delvis",
                why: "Du tittar på övergången, vilket är rätt håll. Men du ser bara er sida av den, och det som händer mellan juni och oktober syns inte i vad eleverna tror.",
              },
            ],
            next: "D3.kontakt",
            log: "Du frågade eleverna vad de hört om högstadiet.",
          }),
        },
        {
          id: "glappet",
          label: "Lägg er termin och skolans studiestöd bredvid varandra: när tappas de som tappas?",
          detail: "En kväll med statistik och två scheman. Det tar tid från ansökan om pengar.",
          minutes: 120,
          resolve: () => ({
            minutes: 120,
            effects: [
              { t: "learn", who: ["du"], fact: "d3_glapp" },
              { t: "set", k: "glapp", v: true },
            ],
            observe: [
              {
                skill: "F15",
                crit: "X1",
                level: "visat",
                why: "Du såg hur er termin hänger ihop med skolans: veckorna mellan juni och oktober, och det är där de tappas.",
              },
            ],
            next: "D3.kontakt",
            log: "Du jämförde terminerna och såg glappet.",
          }),
        },
      ],
    },
    {
      id: "D3.kontakt",
      case: "D3",
      title: "Vem på skolan",
      mode: "prov",
      setClock: 327780,
      avgor:
        "Studiecoachen Josefin är ny och känner inga elever. Kasper vet vilka som tappades förra året och varför, så kontakten ska byggas till honom först, fast han inte är den formella vägen.",
      body: (c) => [
        ...(c.is("glapp")
          ? [{ kind: "tanke" as const, text: "Juni till oktober. Tretton av tjugofyra." }]
          : []),
        {
          text: "Du behöver någon på högstadieskolan. Josefin är studiecoach och har formellt hand om studiestödet; hon började i juli och har ännu inte träffat en enda elev. Kasper är fritidsledare och har arbetat på skolan i åtta år. Han känner nästan alla.",
        },
        {
          text: "Föreningens ordförande har sagt att ni kan ta upp samarbetet med skolan på styrelsemötet i oktober.",
        },
      ],
      choices: [
        {
          id: "samordnaren",
          label: "Kontakta skolans studiecoach",
          detail: "Hon har formellt hand om studiestödet. Hon är ny och vet inte vilka eleverna är.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            observe: [
              {
                skill: "F15",
                crit: "X3",
                level: "delvis",
                why: "Josefin har uppgiften, och hon behöver veta. Men kunskapen om vilka som tappas och varför finns inte hos henne än; den finns hos Kasper.",
              },
            ],
            next: "D3.overlamning",
            log: "Du kontaktade studiecoachen Josefin.",
          }),
        },
        {
          id: "tranaren",
          label: "Gå direkt till Kasper, som eleverna känner",
          detail:
            "Han är lätt att prata med, och eleverna litar på honom. Han har ingen formell roll i studiestödet.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [
              { t: "learn", who: ["du"], fact: "d3_kasper" },
              { t: "set", k: "kontakt", v: true },
            ],
            observe: [
              {
                skill: "F15",
                crit: "X3",
                level: "visat",
                why: "Kasper är den som vet vilka som tappades förra året och varför. Kontakten byggdes till den som har kunskapen, och han kan ta dig till Josefin.",
              },
            ],
            next: "D3.overlamning",
            log: "Du gick direkt till Kasper.",
          }),
        },
        {
          id: "styrelsen",
          label: "Ta upp det på styrelsemötet i oktober",
          detail:
            "Det är en fråga för hela föreningen, och styrelsen kan besluta. Oktober är när studiestödet redan har börjat.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F15",
                crit: "X3",
                level: "ej",
                why: "Du stannar i den egna kretsen, och mötet kommer när skarven redan har passerat. Ingen på skolan har fått frågan.",
              },
            ],
            next: "D3.overlamning",
            log: "Du tog upp det på styrelsemötet.",
          }),
        },
      ],
    },
    {
      id: "D3.overlamning",
      case: "D3",
      title: "Augusti",
      mode: "prov",
      setClock: 333240,
      rateAll: true,
      body: (c) => [
        ...(c.is("kontakt")
          ? [
              {
                text: "Kasper sa att de som försvann förra året kom till fritidsgården i stället. De visste inte att studiestödet fanns, och de kände ingen där. Han erbjöd sig att följa med dig till Josefin.",
              },
            ]
          : []),
        { text: "Skolan börjar om en vecka. Sexorna är sjuor nu." },
      ],
      choices: [
        {
          id: "lista",
          label: "Mejla skolan en lista med elevernas namn och en rad om var och en",
          detail: "En timme att skriva, och allt du vet finns med. Mejlet går till skolans expedition.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            observe: [
              {
                skill: "F15",
                crit: "X2",
                level: "ej",
                why: "Listan lämnar över utan att du vet om den togs emot, eller av vem. En expedition i skolstartsveckan har mycket post.",
              },
            ],
            next: "D3.slut",
            log: "Du mejlade en lista till skolan.",
          }),
        },
        {
          id: "dokument",
          label:
            "Lägg in eleverna i ett delat dokument med anteckningar, och boka en genomgång med skolans studiestöd skolans första vecka, där de kvitterar varje namn",
          detail:
            "Allt finns på ett ställe, och ingen extra eftermiddag behövs i augusti. Eleverna träffar inte den som tar emot dem än, men skolan vet vilka som kommer.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            effects: [
              { t: "set", k: "kvittens", v: true },
              { t: "set", k: "d3_dokument", v: true },
            ],
            observe: [
              {
                skill: "F15",
                crit: "X2",
                level: "visat",
                why: "Överlämningen har vad, vem och när, och den som tar emot kvitterar varje namn. Det är ett annat sätt än en eftermiddag med eleverna: enklare att få till, men eleverna möter inte sina nya kontakter.",
              },
            ],
            next: "D3.slut",
            log: "Du lade in eleverna och bokade en genomgång med skolan.",
          }),
        },
        {
          id: "traning",
          label:
            "Bjud in skolans studiestöd till en eftermiddag på biblioteket skolans första vecka, där varje elev får träffa den som tar emot henne. Den som tar emot bekräftar efteråt.",
          detail: "En extra eftermiddag i augusti när volontärerna har semester. Skolan måste skicka någon.",
          minutes: 90,
          resolve: () => ({
            minutes: 90,
            effects: [{ t: "set", k: "kvittens", v: true }],
            observe: [
              {
                skill: "F15",
                crit: "X2",
                level: "visat",
                why: "Överlämningen har vad, vem och när, och den som tar emot kvitterar. Ingen elev passerar september utan att någon på skolan har träffat henne.",
              },
            ],
            next: "D3.slut",
            log: "Du ordnade en eftermiddag där eleverna träffade studiestödet.",
          }),
        },
      ],
    },
    {
      id: "D3.slut",
      case: "D3",
      title: "November",
      mode: "prov",
      setClock: 455940,
      cards: ["kalla_samordna"],
      body: (c) => [
        ...(c.is("kvittens") && c.is("kontakt") && !c.is("d3_dokument")
          ? [
              {
                text: "Tjugo av tjugofyra får studiestöd i november. Kasper och Josefin går runt på fritidsgården en eftermiddag i veckan. Josefin säger att hon har lärt sig alla namn.",
              },
            ]
          : []),
        ...(c.is("kvittens") && c.is("kontakt") && c.is("d3_dokument")
          ? [
              {
                text: "Arton av tjugofyra får studiestöd i november. Kasper gick igenom listan med Josefin skolans första vecka, och hon tog själv kontakt med dem som inte dykt upp.",
              },
            ]
          : []),
        ...(c.is("kvittens") && !c.is("kontakt") && c.is("d3_dokument")
          ? [
              {
                text: "Genomgången skolans första vecka blev av, och Josefin kvitterade varje namn. Men hon kände ingen av eleverna, och Kasper, som känner dem, var inte med. I november får fjorton av tjugofyra studiestöd.",
              },
            ]
          : []),
        ...(c.is("kvittens") && !c.is("kontakt") && !c.is("d3_dokument")
          ? [
              {
                text: "Eftermiddagen på biblioteket blev av, och Josefin kom. Hon kände inte igen någon. I november får sexton av tjugofyra studiestöd.",
              },
            ]
          : []),
        ...(!c.is("kvittens")
          ? [
              {
                text: "I november får elva av tjugofyra studiestöd. Kasper säger att några av de andra brukar sitta på fritidsgården.",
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

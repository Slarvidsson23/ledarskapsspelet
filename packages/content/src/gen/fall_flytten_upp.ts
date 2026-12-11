// Genererad från packages/content/fall/flytten-upp.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_flytten_upp: FallFil = {
  info: {
    id: "D2",
    title: "Flytten upp",
    arena: "idrott",
    ansvar: "fortroendevald",
    karna: "skarven",
    uppdrag:
      "Du leder tränarna för föreningens 15-åringar. Varje år flyttar de upp till juniorlaget, och varje år slutar hälften inom några månader.",
  },
  quest: undefined,
  facts: {
    d2_glapp:
      "Er säsong slutar i oktober. Juniorlagets träningar börjar i januari. Elva av de tjugo som slutade förra året slutade under de tre månaderna emellan, utan att någon i juniorlaget hade träffat dem.",
    d2_dennis:
      "Dennis vet vilka som brukar sluta och varför. Han har bett om att få träffa spelarna före jul i flera år, men ingen har gett honom namnen i tid.",
    dok_overgang:
      "Underlag: Föreningens statistik, övergången 15–16 år | 2025: 20 flyttade upp, 11 slutade före mars. ¶ 2024: 18 flyttade upp, 9 slutade före mars. ¶ Er grupp: seriesegrare två år i rad. ¶ Juniorlaget: samordnare Dennis Ahlberg sedan tio år.",
  },
  characters: {
    dennis: {
      id: "dennis",
      name: "Dennis Ahlberg",
      role: "samordnare för juniorlaget",
      mandate: "Har haft hand om juniorerna i tio år. Tar emot nya spelare och sätter ihop trupperna.",
    },
    ruben: {
      id: "ruben",
      name: "Ruben Lind",
      role: "assisterande tränare i juniorlaget",
      mandate: "Spelade själv i föreningen. Leder några träningar i veckan.",
    },
  },
  start: false,
  offer: {
    id: "o-D2",
    scene: "D2.start",
    kind: "prov",
    skill: "F15",
    crits: ["X1", "X2", "X3"],
    label: "Steg D, prov: Flytten upp",
    karna: "skarven",
  },
  scenes: [
    {
      id: "D2.start",
      case: "D2",
      title: "Augusti",
      mode: "prov",
      setClock: 325170,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_overgang" }],
      body: (c) => [
        {
          text: "Konstgräset luktar varmt gummi efter en dag i sol. Femtonåringarna har just kört sista övningen och ligger utspridda på planen, några med benen uppåt mot staketet.",
        },
        {
          text: "Det här är deras sista höst i din grupp. Ni har vunnit serien två år i rad, och föräldrarna pratar om att vinna den en tredje gång.",
        },
        { text: "En av de andra tränarna står bredvid dig med konerna i en nätpåse." },
        { text: "”Tredje raka. Det skulle vara något.”" },
        { text: "Längre bort på samma plan tränar juniorlaget. Du känner nästan ingen av deras ledare." },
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
          label: "Lägg hösten på att vinna serien en tredje gång: det är vad gruppen och föräldrarna vill",
          detail:
            "Ett mål som alla förstår, och ni har laget för det. Det som händer efter oktober är någon annans ansvar.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F15",
                crit: "X1",
                level: "ej",
                why: "Du optimerar den egna gruppens höst. Statistiken säger att hälften slutar i skarven efter er säsong, och det är där er grupps arbete hänger ihop med juniorlagets.",
              },
            ],
            next: "D2.kontakt",
            log: "Du lade hösten på att vinna serien.",
          }),
        },
        {
          id: "fraga_spelare",
          label: "Fråga dina spelare vad de har hört om juniorlaget",
          detail:
            "En kvart efter träningen. De får säga vad de är oroliga för. Det du får höra är vad femtonåringar tror.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            observe: [
              {
                skill: "F15",
                crit: "X1",
                level: "delvis",
                why: "Du tittar på övergången, vilket är rätt håll. Men du ser bara er sida av den, och det som händer mellan säsongerna syns inte i vad spelarna tror.",
              },
            ],
            next: "D2.kontakt",
            log: "Du frågade spelarna vad de hört om juniorlaget.",
          }),
        },
        {
          id: "glappet",
          label: "Lägg er säsong och juniorlagets bredvid varandra: när slutar de som slutar?",
          detail: "En kväll med statistik och två scheman. Det tar tid från planeringen av höstens serie.",
          minutes: 120,
          resolve: () => ({
            minutes: 120,
            effects: [
              { t: "learn", who: ["du"], fact: "d2_glapp" },
              { t: "set", k: "glapp", v: true },
            ],
            observe: [
              {
                skill: "F15",
                crit: "X1",
                level: "visat",
                why: "Du såg hur er säsong hänger ihop med juniorlagets: tre månader utan någon av er, och det är där de slutar.",
              },
            ],
            next: "D2.kontakt",
            log: "Du jämförde säsongerna och såg glappet.",
          }),
        },
      ],
    },
    {
      id: "D2.kontakt",
      case: "D2",
      title: "Vem i juniorlaget",
      mode: "prov",
      setClock: 338100,
      avgor:
        "Dennis, juniorlagets samordnare, tar emot spelarna och vet vilka som brukar sluta och varför. Den som har uppgiften har också kunskapen, så kontakten ska byggas till honom.",
      body: (c) => [
        ...(c.is("glapp") ? [{ kind: "tanke" as const, text: "Oktober till januari. Elva av tjugo." }] : []),
        {
          text: "Du behöver någon i juniorlaget. Dennis är samordnare och har haft hand om juniorerna i tio år; han är den som tar emot nya spelare. Ruben är assisterande tränare, och spelarna känner honom, för han spelade själv här för några år sedan.",
        },
        { text: "Ordföranden har sagt att ni kan ta upp övergången på styrelsemötet i november." },
      ],
      choices: [
        {
          id: "samordnaren",
          label: "Kontakta juniorlagets samordnare",
          detail:
            "Han har formellt hand om övergången. Han kan ha hört samma klagomål i tio år och vara trött på dem.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [
              { t: "learn", who: ["du"], fact: "d2_dennis" },
              { t: "set", k: "kontakt", v: true },
            ],
            observe: [
              {
                skill: "F15",
                crit: "X3",
                level: "visat",
                why: "Dennis är den som tar emot spelarna och vet vilka som brukar sluta och varför. Kontakten byggdes till den som har både uppgiften och kunskapen.",
              },
            ],
            next: "D2.overlamning",
            log: "Du kontaktade samordnaren Dennis.",
          }),
        },
        {
          id: "tranaren",
          label: "Gå direkt till Ruben, som spelarna känner",
          detail: "Han är lätt att prata med, och spelarna litar på honom. Han tar inte emot nya spelare.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            observe: [
              {
                skill: "F15",
                crit: "X3",
                level: "delvis",
                why: "Ruben är en bra väg in till spelarna, men den som vet vilka som slutar och varför är Dennis, och det är han som tar emot dem.",
              },
            ],
            next: "D2.overlamning",
            log: "Du gick direkt till Ruben.",
          }),
        },
        {
          id: "styrelsen",
          label: "Ta upp det på styrelsemötet i november",
          detail:
            "Det är en fråga för hela föreningen, och styrelsen kan besluta. November är efter er säsong.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F15",
                crit: "X3",
                level: "ej",
                why: "Du stannar i den formella kretsen, och mötet kommer när er säsong redan är slut. Ingen i juniorlaget har fått frågan.",
              },
            ],
            next: "D2.overlamning",
            log: "Du tog upp det på styrelsemötet.",
          }),
        },
      ],
    },
    {
      id: "D2.overlamning",
      case: "D2",
      title: "Oktober",
      mode: "prov",
      setClock: 421200,
      rateAll: true,
      body: (c) => [
        ...(c.is("kontakt")
          ? [
              {
                text: "Dennis sa att han har bett om namnen före jul i flera år. Han lät inte bitter, bara trött.",
              },
            ]
          : []),
        {
          text: "Sista matchen är spelad. Ni vann inte serien, ni kom tvåa. Femtonåringarna sitter på läktaren med medaljer som någon förälder har beställt ändå.",
        },
        { text: "Det är nu de flyttar upp." },
      ],
      choices: [
        {
          id: "lista",
          label: "Mejla juniorlaget en lista med spelarnas namn, positioner och en rad om var och en",
          detail:
            "En timme att skriva, och allt du vet om dem finns med. Mejlet går till juniorlagets gemensamma adress.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            observe: [
              {
                skill: "F15",
                crit: "X2",
                level: "ej",
                why: "Listan lämnar över utan att du vet om den togs emot, eller av vem. Det är så namnen har kommit fram för sent i flera år.",
              },
            ],
            next: "D2.slut",
            log: "Du mejlade en lista till juniorlaget.",
          }),
        },
        {
          id: "dokument",
          label:
            "Lägg in spelarna i föreningens system med anteckningar, och boka en genomgång med juniorlagets ledare första veckan i november, där de kvitterar varje namn",
          detail:
            "Allt finns på ett ställe och kostar inga extra träningar. Spelarna träffar inte sina nya ledare än, men ledarna vet vilka som kommer.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            effects: [
              { t: "set", k: "kvittens", v: true },
              { t: "set", k: "d2_system", v: true },
            ],
            observe: [
              {
                skill: "F15",
                crit: "X2",
                level: "visat",
                why: "Överlämningen har vad, vem och när, och den som tar emot kvitterar varje namn. Det är ett annat sätt än en gemensam träning: billigare, men spelarna möter inte sina nya ledare.",
              },
            ],
            next: "D2.slut",
            log: "Du lade in spelarna och bokade en genomgång i november.",
          }),
        },
        {
          id: "traning",
          label:
            "Bjud in juniorlagets ledare till en gemensam träning i november, där varje spelare får träffa den som tar emot henne. Den som tar emot bekräftar i chatten efter.",
          detail:
            "En extra träning i en tid när alla trodde att säsongen var slut. Föräldrar måste skjutsa, och juniorlagets ledare måste komma.",
          minutes: 90,
          resolve: () => ({
            minutes: 90,
            effects: [{ t: "set", k: "kvittens", v: true }],
            observe: [
              {
                skill: "F15",
                crit: "X2",
                level: "visat",
                why: "Överlämningen har vad, vem och när, och den som tar emot kvitterar. Ingen spelare passerar november utan att någon i juniorlaget har träffat henne.",
              },
            ],
            next: "D2.slut",
            log: "Du ordnade en gemensam träning med juniorlagets ledare.",
          }),
        },
      ],
    },
    {
      id: "D2.slut",
      case: "D2",
      title: "Mars",
      mode: "prov",
      setClock: 108600,
      cards: ["kalla_samordna", "jamforelse_formell_informell"],
      body: (c) => [
        ...(c.is("kvittens") && c.is("kontakt") && !c.is("d2_system")
          ? [
              {
                text: "Sjutton av tjugo är kvar i juniorlaget i mars. Dennis har satt upp en lapp i klubbstugan: ”Novemberträningen: samma tid nästa år.”",
              },
            ]
          : []),
        ...(c.is("kvittens") && c.is("kontakt") && c.is("d2_system")
          ? [
              {
                text: "Sexton av tjugo är kvar i juniorlaget i mars. Dennis gick igenom listan med dig i november och ringde själv de fyra som tvekade.",
              },
            ]
          : []),
        ...(c.is("kvittens") && !c.is("kontakt") && c.is("d2_system")
          ? [
              {
                text: "Genomgången i november blev av, men med Ruben. Dennis hade inte sett listan. I mars är tretton av tjugo kvar.",
              },
            ]
          : []),
        ...(c.is("kvittens") && !c.is("kontakt") && !c.is("d2_system")
          ? [
              {
                text: "Den gemensamma träningen blev av, och Ruben kom. Dennis visste inte om den. I mars är fjorton av tjugo kvar.",
              },
            ]
          : []),
        ...(!c.is("kvittens")
          ? [{ text: "I mars är tio av tjugo kvar. Dennis säger att han fick namnen i januari." }]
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

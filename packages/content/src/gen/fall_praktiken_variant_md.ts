// Genererad från packages/content/fall/praktiken.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_praktiken_variant_md: FallFil = {
  info: {
    id: "V56",
    title: "Praktikanterna",
    arena: "naringsliv",
    ansvar: "samordnare",
    karna: "skarven",
    uppdrag:
      "Du handleder praktikanter från fordonsprogrammet på en bilverkstad. Verkstaden vill anställa dem efter praktiken, men nästan alla tackar nej.",
  },
  quest: undefined,
  facts: {
    v56_glapp:
      "Praktiken slutar i maj. Verkstaden erbjuder jobb i augusti. Under sommaren får eleverna andra erbjudanden, och ingen från verkstaden hör av sig.",
    v56_kunskap:
      "Tomas vet vilka elever som tackar nej och varför: de får jobb hos de verkstäder som hör av sig i juni, och de visste inte att ni ville anställa dem.",
    v56_dok:
      "Underlag: Praktikanter och anställningar | 2024: 6 praktikanter, 1 anställd. ¶ 2025: 5 praktikanter, 0 anställda. ¶ Praktik: februari–maj. Erbjudande om anställning: augusti. ¶ Gymnasiets praktiksamordnare: Tomas Yng.",
  },
  characters: {
    tomas_y: {
      id: "tomas_y",
      name: "Tomas Yng",
      role: "praktiksamordnare på gymnasiet",
      mandate: "Har placerat elever på verkstäder i tolv år. Följer upp eleverna efter praktiken.",
    },
    alva_g: {
      id: "alva_g",
      name: "Alva Gren",
      role: "elev i årskurs 3",
      mandate: "Var praktikant hos er i fjol. Pratar mycket med de yngre eleverna.",
    },
  },
  start: false,
  offer: {
    id: "o-V56",
    scene: "V56.start",
    kind: "prov",
    skill: "F15",
    crits: ["X1", "X2", "X3"],
    label: "Steg D, prov: Praktikanterna",
    karna: "skarven",
  },
  scenes: [
    {
      id: "V56.start",
      case: "V56",
      title: "Våren",
      mode: "prov",
      setClock: 171810,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v56_dok" }],
      body: (c) => [
        {
          text: "Fem praktikanter står i verkstaden med lånade overaller. Verkstadschefen vill att du lägger tiden på att lära dem lyften och diagnosverktygen, så att de är produktiva snabbt. Det är det han mäter.",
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
          id: "egen",
          label: "Lägg tiden på att göra praktikanterna produktiva i verkstaden",
          detail: "Ett mål som alla förstår. Det som händer efter er är någon annans ansvar.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F15",
                crit: "X1",
                level: "ej",
                why: "Du optimerar den egna gruppens del. Underlaget säger att många tappas i skarven efter er.",
              },
            ],
            next: "V56.kontakt",
            log: "Du lade kraften på den egna gruppen.",
          }),
        },
        {
          id: "fraga_egna",
          label: "Fråga praktikanterna vad de tänker göra efter studenten",
          detail: "En kvart. De får säga vad de är oroliga för. Det du får höra är vad de tror.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            observe: [
              {
                skill: "F15",
                crit: "X1",
                level: "delvis",
                why: "Du tittar på övergången, men ser bara er sida av den.",
              },
            ],
            next: "V56.kontakt",
            log: "Du frågade dina egna.",
          }),
        },
        {
          id: "glappet",
          label: "Lägg praktiktiden och era erbjudanden bredvid varandra: när tappar ni dem?",
          detail: "En kväll med siffror och två scheman.",
          minutes: 120,
          resolve: () => ({
            minutes: 120,
            effects: [{ t: "learn", who: ["du"], fact: "v56_glapp" }],
            observe: [
              {
                skill: "F15",
                crit: "X1",
                level: "visat",
                why: "Du såg hur er del hänger ihop med den andra gruppens, och var i skarven de tappas.",
              },
            ],
            next: "V56.kontakt",
            log: "Du jämförde grupperna och såg glappet.",
          }),
        },
      ],
    },
    {
      id: "V56.kontakt",
      case: "V56",
      title: "Vem på skolan",
      mode: "prov",
      setClock: 175140,
      body: () => [
        {
          text: "Du behöver någon på skolan. Tomas är praktiksamordnare och har placerat elever i tolv år. Alva var praktikant hos er i fjol och pratar med de yngre. Branschföreningen har ett möte med skolorna i september.",
        },
      ],
      choices: [
        {
          id: "samordnaren",
          label: "Kontakta skolans praktiksamordnare",
          detail: "Hen har formellt hand om övergången, och kan ha hört samma klagomål länge.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [
              { t: "learn", who: ["du"], fact: "v56_kunskap" },
              { t: "set", k: "v56_kontakt", v: true },
            ],
            observe: [
              {
                skill: "F15",
                crit: "X3",
                level: "visat",
                why: "Den formella samordnaren är den som tar emot och vet vilka som tappas och varför. Kontakten byggdes dit kunskapen finns.",
              },
            ],
            next: "V56.overlamning",
            log: "Du kontaktade samordnaren.",
          }),
        },
        {
          id: "informell",
          label: "Gå direkt till Alva, som eleverna lyssnar på",
          detail: "Lätt att prata med, och många litar på hen. Hen tar inte emot nya.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            observe: [
              {
                skill: "F15",
                crit: "X3",
                level: "delvis",
                why: "Hen är en bra väg in, men den som vet vilka som tappas och varför är samordnaren.",
              },
            ],
            next: "V56.overlamning",
            log: "Du gick till någon du kände.",
          }),
        },
        {
          id: "styrelsen",
          label: "Ta upp det på branschföreningens möte i september",
          detail: "Formellt, och det kan bli ett beslut. Det kommer när skarven redan har passerat.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F15",
                crit: "X3",
                level: "ej",
                why: "Du stannar i den egna kretsen. Ingen i den andra gruppen har fått frågan.",
              },
            ],
            next: "V56.overlamning",
            log: "Du tog det i den egna kretsen.",
          }),
        },
      ],
    },
    {
      id: "V56.overlamning",
      case: "V56",
      title: "Maj",
      mode: "prov",
      setClock: 202200,
      body: (c) => [
        ...(c.is("v56_kontakt")
          ? [
              {
                text: "Tomas sa att eleverna tackar nej för att andra hör av sig i juni. De visste inte att ni ville ha dem.",
              },
            ]
          : []),
        { text: "Praktiken slutar om två veckor." },
      ],
      choices: [
        {
          id: "lista",
          label: "Mejla skolan en lista över vilka praktikanter ni vill anställa",
          detail: "En timme att skriva, och allt du vet finns med.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            observe: [
              {
                skill: "F15",
                crit: "X2",
                level: "ej",
                why: "Listan lämnar över utan att du vet om den togs emot, eller av vem.",
              },
            ],
            next: "V56.slut",
            log: "Du skickade en lista.",
          }),
        },
        {
          id: "delad",
          label: "Lägg upp en annons på verkstadens hemsida",
          detail: "Allt finns på ett ställe. Någon måste läsa det.",
          minutes: 45,
          resolve: () => ({
            minutes: 45,
            observe: [
              {
                skill: "F15",
                crit: "X2",
                level: "delvis",
                why: "Informationen finns, men överlämningen saknar en tid och någon som kvitterar den.",
              },
            ],
            next: "V56.slut",
            log: "Du lade det i ett delat dokument.",
          }),
        },
        {
          id: "mote",
          label:
            "Bjud in praktikanterna och Tomas till ett möte före studenten där varje praktikant får ett skriftligt erbjudande, och Tomas bekräftar att han följer upp i juni",
          detail: "En extra träff när alla trodde att det var klart.",
          minutes: 90,
          resolve: () => ({
            minutes: 90,
            effects: [{ t: "set", k: "v56_kvittens", v: true }],
            observe: [
              {
                skill: "F15",
                crit: "X2",
                level: "visat",
                why: "Överlämningen har vad, vem och när, och den som tar emot kvitterar.",
              },
            ],
            next: "V56.slut",
            log: "Du ordnade en överlämning med kvittens.",
          }),
        },
      ],
    },
    {
      id: "V56.slut",
      case: "V56",
      title: "Augusti",
      mode: "prov",
      setClock: 323010,
      cards: ["kalla_samordna", "jamforelse_formell_informell"],
      body: (c) => [
        ...(c.is("v56_kvittens") && c.is("v56_kontakt")
          ? [
              {
                text: "Tre av fem praktikanter börjar i augusti. Tomas har skrivit in er i skolans praktikkalender, med en rad om erbjudandet.",
              },
            ]
          : []),
        ...(c.is("v56_kvittens") && !c.is("v56_kontakt")
          ? [{ text: "Mötet blev av, och Alva kom. Tomas fick veta i juli. Två av fem börjar i augusti." }]
          : []),
        ...(!c.is("v56_kvittens")
          ? [
              {
                text: "Ingen av praktikanterna börjar i augusti. En av dem jobbar på verkstaden på andra sidan gatan.",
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

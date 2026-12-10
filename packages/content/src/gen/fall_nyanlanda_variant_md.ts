// Genererad från packages/content/fall/nyanlanda.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_nyanlanda_variant_md: FallFil = {
  info: {
    id: "V57",
    title: "Från språkkursen",
    arena: "forening",
    ansvar: "samordnare",
    karna: "skarven",
    uppdrag:
      "Du samordnar en förenings språkcafé för nyanlända. När deltagarna går vidare till kommunens vuxenutbildning slutar hälften inom en termin.",
  },
  quest: undefined,
  facts: {
    v57_glapp:
      "Språkcaféet slutar i maj. Vuxenutbildningen börjar i september med ett introduktionsmöte som skickas per brev. Av dem som slutade förra året hade ingen varit på introduktionsmötet.",
    v57_kunskap:
      "Birgitta vet vilka som slutar och varför: de förstod inte brevet om introduktionsmötet och missade schemat. Hon har bett om namn i förväg i flera år.",
    v57_dok:
      "Underlag: Deltagarna, förra året | 30 gick vidare till vuxenutbildningen. 15 hade slutat i december. ¶ Språkcaféet: tisdagar, januari–maj. ¶ Vuxenutbildningen: introduktionsmöte i augusti, inbjudan per brev.",
  },
  characters: {
    birgitta_v: {
      id: "birgitta_v",
      name: "Birgitta Wahl",
      role: "studievägledare på vuxenutbildningen",
      mandate: "Har tagit emot nya elever i elva år. Lägger deras studieplaner.",
    },
    hamid_r: {
      id: "hamid_r",
      name: "Hamid Rahimi",
      role: "tidigare deltagare, nu elev på vuxenutbildningen",
      mandate: "Kom till språkcaféet för två år sedan. Känner många av de nya.",
    },
  },
  start: false,
  offer: {
    id: "o-V57",
    scene: "V57.start",
    kind: "prov",
    skill: "F15",
    crits: ["X1", "X2", "X3"],
    label: "Steg D, prov: Från språkkursen",
    karna: "skarven",
  },
  scenes: [
    {
      id: "V57.start",
      case: "V57",
      title: "Maj",
      mode: "prov",
      setClock: 194040,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v57_dok" }],
      body: (c) => [
        {
          text: "Det är sista tisdagen före sommaren. Föreningslokalen är full av kakor som deltagarna har bakat. Styrelsen vill att ni söker pengar för en höstkurs i samtalssvenska. Det är det föreningen syns med.",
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
          label: "Lägg sommaren på att söka pengar för höstkursen",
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
            next: "V57.kontakt",
            log: "Du lade kraften på den egna gruppen.",
          }),
        },
        {
          id: "fraga_egna",
          label: "Fråga deltagarna vad de har hört om vuxenutbildningen",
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
            next: "V57.kontakt",
            log: "Du frågade dina egna.",
          }),
        },
        {
          id: "glappet",
          label: "Lägg ert program och vuxenutbildningens start bredvid varandra: när tappar ni dem?",
          detail: "En kväll med siffror och två scheman.",
          minutes: 120,
          resolve: () => ({
            minutes: 120,
            effects: [{ t: "learn", who: ["du"], fact: "v57_glapp" }],
            observe: [
              {
                skill: "F15",
                crit: "X1",
                level: "visat",
                why: "Du såg hur er del hänger ihop med den andra gruppens, och var i skarven de tappas.",
              },
            ],
            next: "V57.kontakt",
            log: "Du jämförde grupperna och såg glappet.",
          }),
        },
      ],
    },
    {
      id: "V57.kontakt",
      case: "V57",
      title: "Vem på vuxenutbildningen",
      mode: "prov",
      setClock: 196680,
      body: () => [
        {
          text: "Du behöver någon på vuxenutbildningen. Birgitta är studievägledare och har tagit emot nya i elva år. Hamid var deltagare hos er och går där nu. Föreningens styrelse har ett möte med kommunen i oktober.",
        },
      ],
      choices: [
        {
          id: "samordnaren",
          label: "Kontakta studievägledaren",
          detail: "Hen har formellt hand om övergången, och kan ha hört samma klagomål länge.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [
              { t: "learn", who: ["du"], fact: "v57_kunskap" },
              { t: "set", k: "v57_kontakt", v: true },
            ],
            observe: [
              {
                skill: "F15",
                crit: "X3",
                level: "visat",
                why: "Den formella samordnaren är den som tar emot och vet vilka som tappas och varför. Kontakten byggdes dit kunskapen finns.",
              },
            ],
            next: "V57.overlamning",
            log: "Du kontaktade samordnaren.",
          }),
        },
        {
          id: "informell",
          label: "Gå direkt till Hamid, som deltagarna känner",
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
            next: "V57.overlamning",
            log: "Du gick till någon du kände.",
          }),
        },
        {
          id: "styrelsen",
          label: "Ta upp det på styrelsens möte med kommunen i oktober",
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
            next: "V57.overlamning",
            log: "Du tog det i den egna kretsen.",
          }),
        },
      ],
    },
    {
      id: "V57.overlamning",
      case: "V57",
      title: "Juni",
      mode: "prov",
      setClock: 224280,
      body: (c) => [
        ...(c.is("v57_kontakt")
          ? [
              {
                text: "Birgitta sa att de som slutar inte förstod brevet om introduktionsmötet. Hon har bett om namnen i förväg i flera år.",
              },
            ]
          : []),
        { text: "Det är avslutning. Tjugotvå deltagare ska börja på vuxenutbildningen i höst." },
      ],
      choices: [
        {
          id: "lista",
          label: "Mejla vuxenutbildningen en lista med deltagarnas namn",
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
            next: "V57.slut",
            log: "Du skickade en lista.",
          }),
        },
        {
          id: "delad",
          label: "Lägg informationen om introduktionsmötet på föreningens hemsida",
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
            next: "V57.slut",
            log: "Du lade det i ett delat dokument.",
          }),
        },
        {
          id: "mote",
          label:
            "Bjud in Birgitta till sista tisdagen, där varje deltagare får träffa henne och boka en tid för introduktionen. Hon bekräftar listan efteråt",
          detail: "En extra träff när alla trodde att det var klart.",
          minutes: 90,
          resolve: () => ({
            minutes: 90,
            effects: [{ t: "set", k: "v57_kvittens", v: true }],
            observe: [
              {
                skill: "F15",
                crit: "X2",
                level: "visat",
                why: "Överlämningen har vad, vem och när, och den som tar emot kvitterar.",
              },
            ],
            next: "V57.slut",
            log: "Du ordnade en överlämning med kvittens.",
          }),
        },
      ],
    },
    {
      id: "V57.slut",
      case: "V57",
      title: "December",
      mode: "prov",
      setClock: 496440,
      cards: ["kalla_samordna", "jamforelse_formell_informell"],
      body: (c) => [
        ...(c.is("v57_kvittens") && c.is("v57_kontakt")
          ? [
              {
                text: "Nitton av tjugotvå går kvar på vuxenutbildningen i december. Birgitta kommer till språkcaféet en tisdag i maj varje år nu.",
              },
            ]
          : []),
        ...(c.is("v57_kvittens") && !c.is("v57_kontakt")
          ? [
              {
                text: "Mötet blev av, och Hamid kom. Birgitta fick listan i augusti. Fjorton av tjugotvå går kvar i december.",
              },
            ]
          : []),
        ...(!c.is("v57_kvittens")
          ? [{ text: "Elva av tjugotvå går kvar i december. Höstkursen i samtalssvenska fick pengar." }]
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

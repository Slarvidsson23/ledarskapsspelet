// Genererad från packages/content/fall/lektionsupplagget.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_lektionsupplagget_variant_md: FallFil = {
  info: {
    id: "V4",
    title: "Lektionsupplägget",
    arena: "offentlig",
    ansvar: "informell",
    karna: "aterge-erkannande",
    uppdrag: "Du presenterade Leilas lektionsupplägg på studiedagen utan att nämna henne. Nu vill hon prata.",
  },
  quest: undefined,
  facts: {
    v4_handelse:
      "På studiedagen presenterade du källkritikupplägget som ”vårt i ämneslaget”. Leila nämndes inte. Rektorn bad dig visa det för fler skolor.",
    v4_vill: "Leila vill själv presentera upplägget på nästa studiedag.",
    v4_dok:
      "Underlag: Veckobrevet från rektorn, fredag | Tack för en givande studiedag! Ämneslaget i svenska visade ett lektionsupplägg om källkritik som vi ska sprida till fler skolor i kommunen. Kontaktperson: du. ¶ Nästa studiedag: om sex veckor. Punkter till programmet senast torsdag om en vecka.",
  },
  characters: {
    leila: {
      id: "leila",
      name: "Leila Haddad",
      role: "lärare i svenska, andra året på skolan",
      mandate: "Gjorde lektionsupplägget om källkritik. Har inte presenterat något för hela kollegiet förut.",
    },
  },
  start: false,
  offer: {
    id: "o-V4",
    scene: "V4.start",
    kind: "prov",
    skill: "F2",
    crits: ["R1", "R2", "R3"],
    label: "Nytt prov: Lektionsupplägget",
    karna: "aterge-erkannande",
  },
  scenes: [
    {
      id: "V4.start",
      case: "V4",
      title: "Dagen efter studiedagen",
      mode: "prov",
      setClock: 6690,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v4_dok" }],
      body: (c) => [
        {
          text: "Du är förstelärare på en högstadieskola. I går presenterade du ett lektionsupplägg om källkritik för hela kollegiet. Upplägget var Leilas, men du sa ”vårt i ämneslaget”. Rektorn vill nu att du visar det för fler skolor.",
        },
        {
          text: "Det är fredag eftermiddag, och korridoren utanför arbetsrummet är tom. Någon har redan satt upp gårdagens presentation på anslagstavlan, med ditt namn längst ner. Leila står i dörröppningen med jackan på armen.",
        },
        { who: "leila", text: "”Har du en kvart? Jag vill prata om studiedagen.”" },
        { text: "Hon sätter sig inte. Hon håller jackan framför sig med båda händerna, som en sköld." },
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
          id: "namnge",
          label:
            "”I går presenterade jag ditt upplägg som ämneslagets och nämnde inte dig. Det var fel av mig.”",
          detail:
            "Kort och obekvämt, och hon har inte sagt vad hon vill prata om. Det kanske inte ens är det.",
          resolve: () => ({
            effects: [
              { t: "learn", who: ["du"], fact: "v4_handelse" },
              {
                t: "trust",
                who: "leila",
                d: 1,
                why: "Hon fick höra exakt vad du gjorde, utan bortförklaring.",
                refs: ["60"],
              },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "visat",
                why: "Du sa vad du gjorde, var och inför vilka, utan att förklara bort det.",
              },
            ],
            next: "V4.lyssna",
            log: "Du sa till Leila vad du gjorde.",
          }),
        },
        {
          id: "miss",
          label: "”Det blev visst lite otydligt i går.”",
          detail:
            "Mjukare. Det erkänner att något hände, och ni kan gå vidare utan att det blir ett stort samtal.",
          resolve: () => ({
            effects: [{ t: "learn", who: ["du"], fact: "v4_handelse" }],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "delvis",
                why: "Du tar upp det, men säger inte vad du gjorde. Leila får själv fylla i.",
              },
            ],
            next: "V4.lyssna",
            log: "Du sa att det blev fel.",
          }),
        },
        {
          id: "vet",
          label: "”Alla i ämneslaget vet ju att det är ditt.”",
          detail: "Stämmer troligen, och det ger henne erkännande direkt.",
          resolve: () => ({
            effects: [
              { t: "learn", who: ["du"], fact: "v4_handelse" },
              {
                t: "trust",
                who: "leila",
                d: -1,
                why: "Det hon upplevde fick inget erkännande.",
                refs: ["60"],
              },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "ej",
                why: "Det kan vara sant för några, men inte för dem som var där. Förklaringen tog platsen för ansvaret.",
              },
            ],
            next: "V4.lyssna",
            log: "Du sa att alla ändå vet att det var hennes arbete.",
          }),
        },
        {
          id: "berom",
          label: "Börja med att säga hur bra hennes arbete är, och att fler borde få se det",
          detail: "Sant, och hon har inte fått höra det. Det är lättare för er båda att börja där.",
          resolve: () => ({
            effects: [{ t: "learn", who: ["du"], fact: "v4_handelse" }],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "ej",
                why: "Berömmet är sant, men det tar platsen för det du själv gjorde. Leila får tacka för komplimangen i stället för att höra att du såg vad som hände.",
              },
            ],
            next: "V4.lyssna",
            log: "Du började med att berömma hennes arbete.",
          }),
        },
      ],
    },
    {
      id: "V4.lyssna",
      case: "V4",
      title: "Vad det betydde",
      mode: "prov",
      body: () => [
        {
          text: "Leila tittar på dig en stund innan hon säger något. Utanför fönstret går de sista eleverna mot busshållplatsen.",
        },
      ],
      choices: [
        {
          id: "fraga",
          label: "Fråga vad det betydde för henne, och vänta på svaret",
          detail:
            "Kan ta tid, och du vet inte vad som kommer. Hon kan säga saker om dig som är svåra att höra.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "learn", who: ["du"], fact: "v4_vill" }],
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "visat",
                why: "Du frågade efter följden och lät henne svara. Det var då hon sa vad hon egentligen vill.",
              },
            ],
            next: "V4.forslag",
            log: "Du frågade Leila vad det betydde för henne.",
          }),
        },
        {
          id: "tack",
          label: "Tacka henne för arbetet",
          detail: "Hon har gjort ett mycket bra jobb, och det har ingen sagt till henne. Du menar det.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "ej",
                why: "Tacket är förtjänt, men det ersätter samtalet om vad som hände. Leila får inte berätta vad det betydde för henne.",
              },
            ],
            next: "V4.forslag",
            log: "Du tackade Leila för arbetet.",
          }),
        },
        {
          id: "gissa",
          label: "Säg att du förstår om det kändes orättvist, och fråga om det stämmer",
          detail: "Visar att du har tänkt på det, och hon slipper säga något som är pinsamt att säga högt.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "delvis",
                why: "Du gav henne en väg in, men med dina ord. Den som får en färdig tolkning håller ofta med i stället för att berätta, och Leila sa inget om vad hon egentligen vill.",
              },
            ],
            next: "V4.forslag",
            log: "Du sa att du förstod om det kändes orättvist.",
          }),
        },
      ],
    },
    {
      id: "V4.forslag",
      case: "V4",
      title: "Hur det blir nu",
      mode: "prov",
      body: (c) => [
        ...(c.knows("du", "v4_vill")
          ? [
              {
                who: "leila",
                text: "”Jag vill inte ha ett tack i veckobrevet. Men jag skulle vilja visa upplägget själv nästa gång.”",
              },
            ]
          : []),
        ...(!c.knows("du", "v4_vill") ? [{ text: "Leila väntar på vad du föreslår." }] : []),
        { text: "Två förslag är rimliga." },
      ],
      choices: [
        {
          id: "ratta",
          label:
            "Föreslå att du skriver till rektorn och kollegiet att upplägget är Leilas, före fredagens veckobrev",
          detail:
            "Snabbt, och det står kvar i skrift. Det kan också se ut som en offentlig rättelse av dig själv.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v4_forslag", v: "ratta" }],
            next: "V4.senare",
            log: "Du föreslog att rätta vem som gjorde arbetet.",
          }),
        },
        {
          id: "presentera",
          label:
            "Föreslå att Leila presenterar upplägget på nästa studiedag, och att du säger det till rektorn",
          detail:
            "Synligt för alla, men det dröjer, och hon måste stå framför alla. Det vet du inte om hon vill.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v4_forslag", v: "presentera" }],
            next: "V4.senare",
            log: "Du föreslog att Leila presenterar upplägget på nästa studiedag.",
          }),
        },
      ],
    },
    {
      id: "V4.senare",
      case: "V4",
      title: "En vecka senare",
      mode: "prov",
      setClock: 15380,
      body: (c) => [
        ...(c.flag("v4_forslag") === "ratta"
          ? [
              {
                kind: "notis" as const,
                text: "Rektorn, 16.00: ”Påminnelse: texter till veckobrevet senast i kväll.”",
              },
            ]
          : []),
        ...(c.flag("v4_forslag") === "presentera"
          ? [
              {
                kind: "notis" as const,
                text: "Rektorn, 16.00: ”Programmet för nästa studiedag spikas i kväll. Sista chansen för punkter.”",
              },
            ]
          : []),
        {
          text: "Du har tjugo uppsatser kvar att rätta till i morgon. Bunten ligger på skrivbordet, och den översta har en kaffefläck.",
        },
      ],
      choices: [
        {
          id: "hall_ratta",
          label: "Skriv de tre meningarna till veckobrevet nu",
          detail: "En kvart nu, när annat också väntar.",
          minutes: 15,
          when: (c) => c.flag("v4_forslag") === "ratta" && c.knows("du", "v4_vill"),
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "set", k: "v4_holl", v: true }],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "delvis",
                why: "Du höll det du lovade, en dag när det var lätt att låta bli. Men Leila hade sagt att hon helst ville presentera själv, och det förslaget valde du bort.",
              },
            ],
            next: "V4.slut",
            log: "Du höll det du lovade.",
          }),
        },
        {
          id: "hall_ratta_ovetande",
          label: "Skriv de tre meningarna till veckobrevet nu",
          detail: "En kvart nu, när annat också väntar.",
          minutes: 15,
          when: (c) => c.flag("v4_forslag") === "ratta" && !c.knows("du", "v4_vill"),
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "set", k: "v4_holl", v: true },
              { t: "trust", who: "leila", d: 1, why: "Det du lovade blev av." },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "visat",
                why: "Du höll en konkret överenskommelse före tidsgränsen, en dag när det var lätt att låta bli.",
              },
            ],
            next: "V4.slut",
            log: "Du höll det du lovade.",
          }),
        },
        {
          id: "hall_presentera",
          label: "Skriv till rektorn nu att Leila håller i punkten om källkritik",
          detail: "Fem minuter, och sedan är det hennes punkt inför alla. Hon har inte påmint dig.",
          minutes: 5,
          when: (c) => c.flag("v4_forslag") === "presentera",
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "set", k: "v4_holl", v: true },
              {
                t: "trust",
                who: "leila",
                d: 1,
                why: "Det du lovade blev av, och det var det hon själv bett om.",
              },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "visat",
                why: "Du höll en konkret överenskommelse före tidsgränsen. Den gav Leila det hon själv sagt att hon ville.",
              },
            ],
            next: "V4.slut",
            log: "Du höll det du lovade.",
          }),
        },
        {
          id: "senare",
          label: "Föreslå att ni tar det ordentligt längre fram, när ni båda har tid för det",
          detail:
            "Stämningen är god igen, och hon har inte tagit upp det. Att riva upp det kan göra det större.",
          resolve: () => ({
            effects: [
              { t: "trust", who: "leila", d: -1, why: "Det andra löftet om samma sak hölls inte heller." },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "ej",
                why: "Tidsgränsen var nu. Att skjuta upp gör överenskommelsen till ett löfte som inte hölls.",
              },
            ],
            next: "V4.slut",
            log: "Du föreslog att ni tar det längre fram.",
          }),
        },
      ],
    },
    {
      id: "V4.slut",
      case: "V4",
      title: "Efteråt",
      mode: "prov",
      cards: ["jamforelse_ratta_presentera"],
      body: (c) => [
        ...(c.is("v4_holl") && c.flag("v4_forslag") === "presentera"
          ? [
              {
                text: "Leila visar upplägget på studiedagen. Hon är nervös i början och sedan inte alls. Efteråt frågar två skolor om de kan låna henne en eftermiddag.",
              },
            ]
          : []),
        ...(c.is("v4_holl") && c.flag("v4_forslag") === "ratta"
          ? [
              {
                text: "Veckobrevet säger att upplägget är Leilas. Rektorn ber ändå dig visa det för de andra skolorna, och Leila nickar när du berättar det.",
              },
            ]
          : []),
        ...(!c.is("v4_holl")
          ? [
              {
                text: "Rektorn bokar in dig på två andra skolor. Leila får veta det av en kollega i lunchkön och säger ingenting.",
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

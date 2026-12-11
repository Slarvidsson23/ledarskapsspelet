// Genererad från packages/content/fall/yrkandet.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_yrkandet_variant_md: FallFil = {
  info: {
    id: "V5",
    title: "Yrkandet",
    arena: "naringsliv",
    ansvar: "fortroendevald",
    karna: "aterge-erkannande",
    uppdrag:
      "Du är facklig ordförande på arbetsplatsen. Yrkandet om schemaläggning var Birgittas, men du nämnde inte henne.",
  },
  quest: undefined,
  facts: {
    v5_handelse:
      "I förhandlingen i går lade du fram Birgittas underlag om schemaläggning som klubbstyrelsens. Arbetsgivaren gick med på en försöksperiod. Birgitta nämndes inte.",
    v5_vill: "Birgitta vill själv presentera uppföljningen av försöksperioden.",
    v5_dok:
      "Underlag: Protokoll från förhandlingen | Klubben yrkar på schemaläggning fyra veckor i förväg och fasta lediga helger varannan vecka. ¶ Underlag: klubbstyrelsens sammanställning av 112 medlemmars scheman. ¶ Arbetsgivaren medger en försöksperiod om sex månader, med uppföljning. ¶ Uppföljningsmöte: fredag om två veckor. Deltagare anmäls till HR.",
  },
  characters: {
    birgitta: {
      id: "birgitta",
      name: "Birgitta Ek",
      role: "medlem och lagerarbetare, nyvald ersättare i klubbstyrelsen",
      mandate: "Tog fram underlaget om schemaläggning. Har aldrig fört fram något i en förhandling.",
    },
  },
  start: false,
  offer: {
    id: "o-V5",
    scene: "V5.start",
    kind: "prov",
    skill: "F2",
    crits: ["R1", "R2", "R3"],
    label: "Nytt prov: Yrkandet",
    karna: "aterge-erkannande",
  },
  scenes: [
    {
      id: "V5.start",
      case: "V5",
      title: "Dagen efter förhandlingen",
      mode: "prov",
      setClock: 3610,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v5_dok" }],
      body: (c) => [
        {
          text: "Du är ordförande i den fackliga klubben på ett distributionslager. I går fick ni igenom en försöksperiod med ny schemaläggning. Underlaget var Birgittas, men du sa ”klubbstyrelsen har tagit fram”. Flera medlemmar har tackat dig i fikarummet.",
        },
        {
          text: "Det är lunch, och ni går längs staketet bakom lagret, där lastbilarna står och väntar på sina fönster. Birgitta har varselvästen på sig fast hon har rast.",
        },
        { who: "birgitta", text: "”Kan vi ta en promenad på lunchen? Jag vill prata om i går.”" },
        { text: "Hon går lite för fort, som om hon ville vara framme någonstans." },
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
            "”I går lade jag fram ditt underlag som styrelsens och nämnde inte dig. Det var fel av mig.”",
          detail:
            "Kort och obekvämt, och hon har inte sagt vad hon vill prata om. Det kanske inte ens är det.",
          resolve: () => ({
            effects: [
              { t: "learn", who: ["du"], fact: "v5_handelse" },
              {
                t: "trust",
                who: "birgitta",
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
            next: "V5.lyssna",
            log: "Du sa till Birgitta vad du gjorde.",
          }),
        },
        {
          id: "miss",
          label: "”Det blev lite fel i går, va?”",
          detail:
            "Mjukare. Det erkänner att något hände, och ni kan gå vidare utan att det blir ett stort samtal.",
          resolve: () => ({
            effects: [{ t: "learn", who: ["du"], fact: "v5_handelse" }],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "delvis",
                why: "Du tar upp det, men säger inte vad du gjorde. Birgitta får själv fylla i.",
              },
            ],
            next: "V5.lyssna",
            log: "Du sa att det blev fel.",
          }),
        },
        {
          id: "vet",
          label: "”Styrelsen vet ju att det är ditt underlag.”",
          detail: "Stämmer troligen, och det ger henne erkännande direkt.",
          resolve: () => ({
            effects: [
              { t: "learn", who: ["du"], fact: "v5_handelse" },
              {
                t: "trust",
                who: "birgitta",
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
            next: "V5.lyssna",
            log: "Du sa att alla ändå vet att det var hennes arbete.",
          }),
        },
        {
          id: "berom",
          label: "Börja med att säga hur bra hennes arbete är, och att fler borde få se det",
          detail: "Sant, och hon har inte fått höra det. Det är lättare för er båda att börja där.",
          resolve: () => ({
            effects: [{ t: "learn", who: ["du"], fact: "v5_handelse" }],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "ej",
                why: "Berömmet är sant, men det tar platsen för det du själv gjorde. Birgitta får tacka för komplimangen i stället för att höra att du såg vad som hände.",
              },
            ],
            next: "V5.lyssna",
            log: "Du började med att berömma hennes arbete.",
          }),
        },
      ],
    },
    {
      id: "V5.lyssna",
      case: "V5",
      title: "Vad det betydde",
      mode: "prov",
      body: () => [
        {
          text: "Birgitta stannar vid grinden och tittar på dig en stund innan hon säger något. En truck backar med pipande signal bakom er.",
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
            effects: [{ t: "learn", who: ["du"], fact: "v5_vill" }],
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "visat",
                why: "Du frågade efter följden och lät henne svara. Det var då hon sa vad hon egentligen vill.",
              },
            ],
            next: "V5.forslag",
            log: "Du frågade Birgitta vad det betydde för henne.",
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
                why: "Tacket är förtjänt, men det ersätter samtalet om vad som hände. Birgitta får inte berätta vad det betydde för henne.",
              },
            ],
            next: "V5.forslag",
            log: "Du tackade Birgitta för arbetet.",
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
                why: "Du gav henne en väg in, men med dina ord. Den som får en färdig tolkning håller ofta med i stället för att berätta, och Birgitta sa inget om vad hon egentligen vill.",
              },
            ],
            next: "V5.forslag",
            log: "Du sa att du förstod om det kändes orättvist.",
          }),
        },
      ],
    },
    {
      id: "V5.forslag",
      case: "V5",
      title: "Hur det blir nu",
      mode: "prov",
      body: (c) => [
        ...(c.knows("du", "v5_vill")
          ? [
              {
                who: "birgitta",
                text: "”Jag behöver inget tack på anslagstavlan. Men jag vill sitta med och föra fram det själv när försöket följs upp.”",
              },
            ]
          : []),
        ...(!c.knows("du", "v5_vill") ? [{ text: "Birgitta väntar på vad du föreslår." }] : []),
        { text: "Två förslag är rimliga." },
      ],
      choices: [
        {
          id: "ratta",
          label: "Föreslå att du skriver i medlemsbrevet att underlaget är Birgittas, före nästa utskick",
          detail:
            "Snabbt, och det står kvar i skrift. Det kan också se ut som en offentlig rättelse av dig själv.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v5_forslag", v: "ratta" }],
            next: "V5.senare",
            log: "Du föreslog att rätta vem som gjorde arbetet.",
          }),
        },
        {
          id: "presentera",
          label:
            "Föreslå att Birgitta för fram uppföljningen av försöket själv, och att du anmäler henne till förhandlingen",
          detail:
            "Synligt för alla, men det dröjer, och hon måste stå framför alla. Det vet du inte om hon vill.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v5_forslag", v: "presentera" }],
            next: "V5.senare",
            log: "Du föreslog att Birgitta presenterar uppföljningen av försöksperioden.",
          }),
        },
      ],
    },
    {
      id: "V5.senare",
      case: "V5",
      title: "Två veckor senare",
      mode: "prov",
      setClock: 23985,
      body: (c) => [
        ...(c.flag("v5_forslag") === "ratta"
          ? [
              {
                kind: "notis" as const,
                text: "Klubbens sekreterare, 15.30: ”Medlemsbrevet går till tryck i kväll.”",
              },
            ]
          : []),
        ...(c.flag("v5_forslag") === "presentera"
          ? [
              {
                kind: "notis" as const,
                text: "Arbetsgivarens HR, 15.30: ”Ange senast i dag vilka som deltar i uppföljningen på fredag.”",
              },
            ]
          : []),
        {
          text: "Du har ett rehabiliteringsmöte för en medlem klockan fyra, och du har inte läst läkarintyget än.",
        },
      ],
      choices: [
        {
          id: "hall_ratta",
          label: "Skriv de tre meningarna till medlemsbrevet nu",
          detail: "En kvart nu, när annat också väntar.",
          minutes: 15,
          when: (c) => c.flag("v5_forslag") === "ratta" && c.knows("du", "v5_vill"),
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "set", k: "v5_holl", v: true }],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "delvis",
                why: "Du höll det du lovade, en dag när det var lätt att låta bli. Men Birgitta hade sagt att hon helst ville presentera själv, och det förslaget valde du bort.",
              },
            ],
            next: "V5.slut",
            log: "Du höll det du lovade.",
          }),
        },
        {
          id: "hall_ratta_ovetande",
          label: "Skriv de tre meningarna till medlemsbrevet nu",
          detail: "En kvart nu, när annat också väntar.",
          minutes: 15,
          when: (c) => c.flag("v5_forslag") === "ratta" && !c.knows("du", "v5_vill"),
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "set", k: "v5_holl", v: true },
              { t: "trust", who: "birgitta", d: 1, why: "Det du lovade blev av." },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "visat",
                why: "Du höll en konkret överenskommelse före tidsgränsen, en dag när det var lätt att låta bli.",
              },
            ],
            next: "V5.slut",
            log: "Du höll det du lovade.",
          }),
        },
        {
          id: "hall_presentera",
          label: "Anmäl Birgitta till uppföljningen nu, med henne som föredragande",
          detail: "Fem minuter, och sedan är det hennes punkt inför alla. Hon har inte påmint dig.",
          minutes: 5,
          when: (c) => c.flag("v5_forslag") === "presentera",
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "set", k: "v5_holl", v: true },
              {
                t: "trust",
                who: "birgitta",
                d: 1,
                why: "Det du lovade blev av, och det var det hon själv bett om.",
              },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "visat",
                why: "Du höll en konkret överenskommelse före tidsgränsen. Den gav Birgitta det hon själv sagt att hon ville.",
              },
            ],
            next: "V5.slut",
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
              { t: "trust", who: "birgitta", d: -1, why: "Det andra löftet om samma sak hölls inte heller." },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "ej",
                why: "Tidsgränsen var nu. Att skjuta upp gör överenskommelsen till ett löfte som inte hölls.",
              },
            ],
            next: "V5.slut",
            log: "Du föreslog att ni tar det längre fram.",
          }),
        },
      ],
    },
    {
      id: "V5.slut",
      case: "V5",
      title: "Efteråt",
      mode: "prov",
      cards: ["jamforelse_ratta_presentera"],
      body: (c) => [
        ...(c.is("v5_holl") && c.flag("v5_forslag") === "presentera"
          ? [
              {
                text: "Birgitta för fram uppföljningen, med siffrorna hon räknat fram själv. Arbetsgivaren förlänger försöket ett halvår.",
              },
            ]
          : []),
        ...(c.is("v5_holl") && c.flag("v5_forslag") === "ratta"
          ? [
              {
                text: "Medlemsbrevet säger att underlaget är Birgittas. Du för fram uppföljningen själv, och hon sitter med.",
              },
            ]
          : []),
        ...(!c.is("v5_holl")
          ? [{ text: "Du för fram uppföljningen själv. Birgitta avgår som ersättare vid årsskiftet." }]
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

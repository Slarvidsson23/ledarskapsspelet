// Genererad från packages/content/fall/budgeten.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_budgeten: FallFil = {
  info: {
    id: "X2",
    title: "Budgeten på årsmötet",
    arena: "forening",
    ansvar: "fortroendevald",
    karna: "aterge-erkannande",
    uppdrag: "Du är ordförande. Budgeten var Ines arbete, men du presenterade den utan att nämna henne.",
  },
  quest: undefined,
  facts: {
    x2_arsmotet:
      "På årsmötet presenterade du budgetförslaget som styrelsens. Ines nämndes inte. Flera medlemmar tackade dig.",
    x2_vill_presentera: "Ines vill själv presentera budgetuppföljningen på medlemsmötet i juni.",
    x2_dok:
      "Underlag: Protokoll från årsmötet, § 9 Budget | Ordföranden presenterade styrelsens budgetförslag för nästa år. ¶ Årsmötet fastställde budgeten utan ändringar. ¶ Budgeten följs upp på medlemsmötet i juni.",
  },
  characters: {
    ines: {
      id: "ines",
      name: "Ines Karlsson",
      role: "kassör i bostadsrättsföreningen",
      mandate:
        "Gjorde budgetförslaget. Har inget emot att synas, men har aldrig fått presentera något på ett årsmöte.",
    },
  },
  start: false,
  offer: {
    id: "o-X2",
    scene: "X2.start",
    kind: "prov",
    skill: "F2",
    crits: ["R1", "R2", "R3"],
    label: "Nytt prov: Budgeten på årsmötet",
    karna: "aterge-erkannande",
  },
  scenes: [
    {
      id: "X2.start",
      case: "X2",
      title: "Dagen efter årsmötet",
      mode: "prov",
      setClock: 5400,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "x2_dok" }],
      body: (c) => [
        {
          text: "Du är ordförande i bostadsrättsföreningen. I går presenterade du budgeten på årsmötet i kvarterslokalen, med kaffe i pumptermosar och en projektor som först inte ville hitta datorn. Budgeten var Ines arbete: varje rad, varje avskrivning, den nya planen för stambytet som gör att avgiften bara höjs med två procent i stället för sju.",
        },
        {
          text: "Du sa ”styrelsen har tagit fram”. Det var inte planerat. Det bara blev så. Flera medlemmar tackade dig efteråt, och en äldre man i trapphus B skakade din hand länge och sa att det var första gången han förstod en budget.",
        },
        {
          text: "Nu står Ines i din dörr. Hon har kommit direkt från jobbet och har fortfarande passerkortet i ett band runt halsen.",
        },
        { who: "ines", text: "”Har du en kvart? Jag vill prata om i går.”" },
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
            "”I går presenterade jag din budget som styrelsens och nämnde inte dig. Det var fel av mig.”",
          detail:
            "Kort och obekvämt, och hon har inte sagt vad hon vill prata om. Det kanske inte ens är det.",
          resolve: () => ({
            effects: [
              { t: "learn", who: ["du"], fact: "x2_arsmotet" },
              {
                t: "trust",
                who: "ines",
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
            next: "X2.lyssna",
            log: "Du sa till Ines att du presenterade hennes budget utan att nämna henne.",
          }),
        },
        {
          id: "miss",
          label: "”Det blev visst lite fel i går.”",
          detail:
            "Mjukare. Det erkänner att något hände, och ni kan gå vidare utan att det blir ett stort samtal i en trappuppgång.",
          resolve: () => ({
            effects: [{ t: "learn", who: ["du"], fact: "x2_arsmotet" }],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "delvis",
                why: "Du tar upp det, men ”det blev fel” säger inte vad du gjorde. Ines får själv fylla i.",
              },
            ],
            next: "X2.lyssna",
            log: "Du sa att det blev lite fel i går.",
          }),
        },
        {
          id: "vet",
          label:
            "”Det var aldrig min mening att ta åt mig äran. Alla i styrelsen vet att budgeten är ditt arbete.”",
          detail:
            "Stämmer troligen, alla i styrelsen vet det. Det lugnar stämningen och ger henne erkännande direkt.",
          resolve: () => ({
            effects: [
              { t: "learn", who: ["du"], fact: "x2_arsmotet" },
              {
                t: "trust",
                who: "ines",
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
                why: "Det kan vara sant i styrelsen, men inte för de medlemmar som tackade dig. Förklaringen tog platsen för ansvaret.",
              },
            ],
            next: "X2.lyssna",
            log: "Du sa att alla vet att budgeten är hennes jobb.",
          }),
        },
      ],
    },
    {
      id: "X2.lyssna",
      case: "X2",
      title: "Vad det betydde",
      mode: "prov",
      body: () => [
        {
          text: "Ni har satt er vid köksbordet. Ines har sitt kollegieblock med sig, det rutiga med föreningens logga som hon använder till allt, men hon öppnar det inte. Hon tittar på dig en stund innan hon säger något.",
        },
      ],
      choices: [
        {
          id: "fraga",
          label: "Fråga vad det betydde för henne, och vänta på svaret",
          detail: "Kan ta tid, och du vet inte vad som kommer. Hon kan säga att hon tänker lämna styrelsen.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "learn", who: ["du"], fact: "x2_vill_presentera" }],
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "visat",
                why: "Du frågade efter följden och lät henne svara. Det var då hon sa vad hon egentligen vill.",
              },
            ],
            next: "X2.forslag",
            log: "Du frågade Ines vad det betydde för henne.",
          }),
        },
        {
          id: "tack",
          label: "Tacka henne för budgeten",
          detail:
            "Hon har gjort ett lysande jobb, och det har hon inte fått höra. Det säger du gärna, och du menar det.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "ej",
                why: "Tacket är förtjänt, men det ersätter samtalet om vad som hände. Ines får inte berätta vad det betydde för henne.",
              },
            ],
            next: "X2.forslag",
            log: "Du tackade Ines för budgeten.",
          }),
        },
        {
          id: "gissa",
          label: "Säg att du förstår om det kändes orättvist, och fråga om det stämmer",
          detail:
            "Visar att du har tänkt på det, och hon slipper förklara något som är pinsamt att säga högt.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "delvis",
                why: "Du gav henne en väg in, men med dina ord. Den som får en färdig tolkning håller ofta med i stället för att berätta, och Ines sa inget om vad hon egentligen vill.",
              },
            ],
            next: "X2.forslag",
            log: "Du sa att du förstod om det kändes orättvist.",
          }),
        },
      ],
    },
    {
      id: "X2.forslag",
      case: "X2",
      title: "Hur det blir nu",
      mode: "prov",
      body: (c) => [
        ...(c.knows("du", "x2_vill_presentera")
          ? [
              {
                who: "ines",
                text: "”Jag bryr mig inte så mycket om tack. Men jag skulle vilja presentera budgetuppföljningen själv i juni.”",
              },
            ]
          : []),
        ...(!c.knows("du", "x2_vill_presentera") ? [{ text: "Ines väntar på vad du föreslår." }] : []),
        { text: "Två förslag är rimliga." },
      ],
      choices: [
        {
          id: "ratta",
          label: "Föreslå att du skriver i nyhetsbrevet att budgeten var Ines arbete, före nästa stopptid",
          detail:
            "Snabbt, och det står kvar i skrift för alla medlemmar. Det kan också se ut som en tillrättavisning av dig själv i ett brev till hundra hushåll.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "x2_forslag", v: "ratta" }],
            next: "X2.veckor",
            log: "Du föreslog att rätta i nyhetsbrevet.",
          }),
        },
        {
          id: "presentera",
          label:
            "Föreslå att Ines presenterar budgetuppföljningen på medlemsmötet i juni, och att du sätter upp det på dagordningen",
          detail:
            "Synligt för alla som kommer, men först i juni, och hon måste stå framför medlemmarna. Det vet du inte om hon vill.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "x2_forslag", v: "presentera" }],
            next: "X2.veckor",
            log: "Du föreslog att Ines presenterar uppföljningen i juni.",
          }),
        },
      ],
    },
    {
      id: "X2.veckor",
      case: "X2",
      title: "Två veckor senare",
      mode: "prov",
      setClock: 25540,
      body: (c) => [
        ...(c.flag("x2_forslag") === "ratta"
          ? [
              {
                kind: "notis" as const,
                text: "Nyhetsbrevet, 17.30: ”Påminnelse: texter senast i kväll klockan 20.”",
              },
            ]
          : []),
        ...(c.flag("x2_forslag") === "presentera"
          ? [
              {
                kind: "notis" as const,
                text: "Styrelsen, 17.30: ”Dagordningen för junimötet går ut i kväll. Sista chansen för punkter.”",
              },
            ]
          : []),
        {
          text: "Du har ont i huvudet och en tvättid klockan 19. I trapphuset luktar det någons middag, något med lök. På hallgolvet ligger en hög med reklam som du inte har orkat bära ner till återvinningen.",
        },
      ],
      choices: [
        {
          id: "hall_ratta",
          label: "Skriv de tre meningarna till nyhetsbrevet nu",
          detail: "En kvart nu, när huvudet värker och tvätten väntar.",
          minutes: 15,
          when: (c) => c.flag("x2_forslag") === "ratta" && c.knows("du", "x2_vill_presentera"),
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "set", k: "x2_holl", v: true }],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "delvis",
                why: "Du höll det du lovade, en kväll när det var lätt att låta bli. Men Ines hade sagt att hon helst ville presentera själv, och det förslaget valde du bort.",
              },
            ],
            next: "X2.slut",
            log: "Du skrev rättelsen till nyhetsbrevet.",
          }),
        },
        {
          id: "hall_ratta_ovetande",
          label: "Skriv de tre meningarna till nyhetsbrevet nu",
          detail: "En kvart nu, när huvudet värker och tvätten väntar.",
          minutes: 15,
          when: (c) => c.flag("x2_forslag") === "ratta" && !c.knows("du", "x2_vill_presentera"),
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "trust", who: "ines", d: 1, why: "Det du lovade blev av." },
              { t: "set", k: "x2_holl", v: true },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "visat",
                why: "Du höll en konkret överenskommelse före stopptiden, en kväll när det var lätt att låta bli.",
              },
            ],
            next: "X2.slut",
            log: "Du skrev rättelsen till nyhetsbrevet.",
          }),
        },
        {
          id: "hall_presentera",
          label: "Sätt upp Ines som föredragande på dagordningen nu",
          detail: "Fem minuter, och sedan är det hennes punkt inför alla. Hon har inte påmint dig om det.",
          minutes: 5,
          when: (c) => c.flag("x2_forslag") === "presentera",
          resolve: () => ({
            minutes: 5,
            effects: [
              {
                t: "trust",
                who: "ines",
                d: 1,
                why: "Det du lovade blev av, och det var det hon själv bett om.",
              },
              { t: "set", k: "x2_holl", v: true },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "visat",
                why: "Du höll en konkret överenskommelse före stopptiden. Den gav Ines det hon själv sagt att hon ville.",
              },
            ],
            next: "X2.slut",
            log: "Du satte upp Ines på dagordningen.",
          }),
        },
        {
          id: "senare",
          label: "Föreslå att ni tar det ordentligt på nästa styrelsemöte, när ni har tid för det",
          detail:
            "Stämningen i föreningen är god igen, och Ines har inte tagit upp det på två veckor. Att riva upp det kan göra det större.",
          resolve: () => ({
            effects: [
              { t: "trust", who: "ines", d: -1, why: "Det andra löftet om samma sak hölls inte heller." },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "ej",
                why: "Stopptiden var i kväll. Att skjuta upp gör överenskommelsen till ett löfte som inte hölls.",
              },
            ],
            next: "X2.slut",
            log: "Du föreslog att ni tar det på nästa styrelsemöte.",
          }),
        },
      ],
    },
    {
      id: "X2.slut",
      case: "X2",
      title: "Efteråt",
      mode: "prov",
      cards: ["jamforelse_ratta_presentera"],
      body: (c) => [
        ...(c.is("x2_holl") && c.flag("x2_forslag") === "presentera"
          ? [
              {
                text: "Ines presenterar uppföljningen i juni. Efteråt frågar två medlemmar om hon vill sitta kvar som kassör ett år till.",
              },
            ]
          : []),
        ...(c.is("x2_holl") && c.flag("x2_forslag") === "ratta"
          ? [
              {
                text: "Rättelsen kommer i nyhetsbrevet. Ines skickar en tumme. I juni presenterar du uppföljningen själv.",
              },
            ]
          : []),
        ...(!c.is("x2_holl")
          ? [
              {
                text: "I juni presenterar du uppföljningen själv. Ines sitter längst bak och säger ingenting.",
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

// Genererad från packages/content/fall/traningsplanen.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_traningsplanen_variant_md: FallFil = {
  info: {
    id: "V6",
    title: "Träningsplanen",
    arena: "idrott",
    ansvar: "samordnare",
    karna: "aterge-erkannande",
    uppdrag: "Du är huvudtränare. Säsongsplanen var Fridas, men du presenterade den utan att nämna henne.",
  },
  quest: undefined,
  facts: {
    v6_handelse:
      "På föräldramötet presenterade du säsongsplanen som ”tränarnas”. Frida nämndes inte. Flera föräldrar tackade dig.",
    v6_vill: "Frida vill själv presentera planen för vårsäsongen.",
    v6_dok:
      "Underlag: Säsongsplan, höst | Utarbetad av tränarna. ¶ September: grundträning, försvarsspel. ¶ Oktober: två cuper. ¶ November–december: seriespel och tekniktest. ¶ (Dokumentets egenskaper: skapat av Frida Lind.) ¶ Föräldramöte inför vårsäsongen: om tio dagar.",
  },
  characters: {
    frida: {
      id: "frida",
      name: "Frida Lind",
      role: "assisterande tränare, 22 år",
      mandate: "Gjorde säsongsplanen. Vill bli huvudtränare för ett eget lag.",
    },
  },
  start: false,
  offer: {
    id: "o-V6",
    scene: "V6.start",
    kind: "prov",
    skill: "F2",
    crits: ["R1", "R2", "R3"],
    label: "Nytt prov: Träningsplanen",
    karna: "aterge-erkannande",
  },
  scenes: [
    {
      id: "V6.start",
      case: "V6",
      title: "Kvällen efter föräldramötet",
      mode: "prov",
      setClock: 2670,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v6_dok" }],
      body: (c) => [
        {
          text: "Du är huvudtränare för ett handbollslag med fjortonåriga flickor. I går presenterade du säsongsplanen för föräldrarna. Den var Fridas, men du sa ”vi tränare”. Flera föräldrar tackade dig efteråt.",
        },
        {
          text: "Träningen är slut, och hallen töms. Frida samlar ihop västarna i en IKEA-kasse utan att titta upp. Det luktar klister och gummigolv.",
        },
        { who: "frida", text: "”Har du tid att prata efter träningen? Om föräldramötet.”" },
        { text: "Hon ställer ner kassen och sätter sig på bänken, med armbågarna på knäna." },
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
          label: "”I går presenterade jag din plan som tränarnas och nämnde inte dig. Det var fel av mig.”",
          detail:
            "Kort och obekvämt, och hon har inte sagt vad hon vill prata om. Det kanske inte ens är det.",
          resolve: () => ({
            effects: [
              { t: "learn", who: ["du"], fact: "v6_handelse" },
              {
                t: "trust",
                who: "frida",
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
            next: "V6.lyssna",
            log: "Du sa till Frida vad du gjorde.",
          }),
        },
        {
          id: "miss",
          label: "”Det blev lite rörigt i går.”",
          detail:
            "Mjukare. Det erkänner att något hände, och ni kan gå vidare utan att det blir ett stort samtal.",
          resolve: () => ({
            effects: [{ t: "learn", who: ["du"], fact: "v6_handelse" }],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "delvis",
                why: "Du tar upp det, men säger inte vad du gjorde. Frida får själv fylla i.",
              },
            ],
            next: "V6.lyssna",
            log: "Du sa att det blev fel.",
          }),
        },
        {
          id: "vet",
          label: "”Föräldrarna vet ju att du är med och planerar.”",
          detail: "Stämmer troligen, och det ger henne erkännande direkt.",
          resolve: () => ({
            effects: [
              { t: "learn", who: ["du"], fact: "v6_handelse" },
              {
                t: "trust",
                who: "frida",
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
            next: "V6.lyssna",
            log: "Du sa att alla ändå vet att det var hennes arbete.",
          }),
        },
        {
          id: "berom",
          label: "Börja med att säga hur bra hennes arbete är, och att fler borde få se det",
          detail: "Sant, och hon har inte fått höra det. Det är lättare för er båda att börja där.",
          resolve: () => ({
            effects: [{ t: "learn", who: ["du"], fact: "v6_handelse" }],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "ej",
                why: "Berömmet är sant, men det tar platsen för det du själv gjorde. Frida får tacka för komplimangen i stället för att höra att du såg vad som hände.",
              },
            ],
            next: "V6.lyssna",
            log: "Du började med att berömma hennes arbete.",
          }),
        },
      ],
    },
    {
      id: "V6.lyssna",
      case: "V6",
      title: "Vad det betydde",
      mode: "prov",
      body: () => [
        {
          text: "Frida tittar på dig en stund innan hon säger något. Någon släcker ljuset i bortre halvan av hallen.",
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
            effects: [{ t: "learn", who: ["du"], fact: "v6_vill" }],
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "visat",
                why: "Du frågade efter följden och lät henne svara. Det var då hon sa vad hon egentligen vill.",
              },
            ],
            next: "V6.forslag",
            log: "Du frågade Frida vad det betydde för henne.",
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
                why: "Tacket är förtjänt, men det ersätter samtalet om vad som hände. Frida får inte berätta vad det betydde för henne.",
              },
            ],
            next: "V6.forslag",
            log: "Du tackade Frida för arbetet.",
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
                why: "Du gav henne en väg in, men med dina ord. Den som får en färdig tolkning håller ofta med i stället för att berätta, och Frida sa inget om vad hon egentligen vill.",
              },
            ],
            next: "V6.forslag",
            log: "Du sa att du förstod om det kändes orättvist.",
          }),
        },
      ],
    },
    {
      id: "V6.forslag",
      case: "V6",
      title: "Hur det blir nu",
      mode: "prov",
      body: (c) => [
        ...(c.knows("du", "v6_vill")
          ? [
              {
                who: "frida",
                text: "”Jag behöver inget tack i lagchatten. Men jag vill presentera vårsäsongen själv.”",
              },
            ]
          : []),
        ...(!c.knows("du", "v6_vill") ? [{ text: "Frida väntar på vad du föreslår." }] : []),
        { text: "Två förslag är rimliga." },
      ],
      choices: [
        {
          id: "ratta",
          label:
            "Föreslå att du skriver i lagchatten att säsongsplanen är Fridas, före söndagens veckoutskick",
          detail:
            "Snabbt, och det står kvar i skrift. Det kan också se ut som en offentlig rättelse av dig själv.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v6_forslag", v: "ratta" }],
            next: "V6.senare",
            log: "Du föreslog att rätta vem som gjorde arbetet.",
          }),
        },
        {
          id: "presentera",
          label:
            "Föreslå att Frida presenterar vårsäsongen på nästa föräldramöte, och att du sätter upp det på kallelsen",
          detail:
            "Synligt för alla, men det dröjer, och hon måste stå framför alla. Det vet du inte om hon vill.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v6_forslag", v: "presentera" }],
            next: "V6.senare",
            log: "Du föreslog att Frida presenterar planen för vårsäsongen.",
          }),
        },
      ],
    },
    {
      id: "V6.senare",
      case: "V6",
      title: "Tio dagar senare",
      mode: "prov",
      setClock: 19870,
      body: (c) => [
        ...(c.flag("v6_forslag") === "ratta"
          ? [{ kind: "notis" as const, text: "Lagchatten: ”Veckoutskicket går ut i kväll kl 21.”" }]
          : []),
        ...(c.flag("v6_forslag") === "presentera"
          ? [{ kind: "notis" as const, text: "Kansliet: ”Kallelsen till föräldramötet skickas i kväll.”" }]
          : []),
        {
          text: "Du har kört två matcher i dag och har inte ätit. Telefonen visar tre olästa meddelanden från lagchatten.",
        },
      ],
      choices: [
        {
          id: "hall_ratta",
          label: "Skriv de tre meningarna i veckoutskicket nu",
          detail: "En kvart nu, när annat också väntar.",
          minutes: 15,
          when: (c) => c.flag("v6_forslag") === "ratta" && c.knows("du", "v6_vill"),
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "set", k: "v6_holl", v: true }],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "delvis",
                why: "Du höll det du lovade, en dag när det var lätt att låta bli. Men Frida hade sagt att hon helst ville presentera själv, och det förslaget valde du bort.",
              },
            ],
            next: "V6.slut",
            log: "Du höll det du lovade.",
          }),
        },
        {
          id: "hall_ratta_ovetande",
          label: "Skriv de tre meningarna i veckoutskicket nu",
          detail: "En kvart nu, när annat också väntar.",
          minutes: 15,
          when: (c) => c.flag("v6_forslag") === "ratta" && !c.knows("du", "v6_vill"),
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "set", k: "v6_holl", v: true },
              { t: "trust", who: "frida", d: 1, why: "Det du lovade blev av." },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "visat",
                why: "Du höll en konkret överenskommelse före tidsgränsen, en dag när det var lätt att låta bli.",
              },
            ],
            next: "V6.slut",
            log: "Du höll det du lovade.",
          }),
        },
        {
          id: "hall_presentera",
          label: "Skriv in Frida som presentatör i kallelsen nu",
          detail: "Fem minuter, och sedan är det hennes punkt inför alla. Hon har inte påmint dig.",
          minutes: 5,
          when: (c) => c.flag("v6_forslag") === "presentera",
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "set", k: "v6_holl", v: true },
              {
                t: "trust",
                who: "frida",
                d: 1,
                why: "Det du lovade blev av, och det var det hon själv bett om.",
              },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "visat",
                why: "Du höll en konkret överenskommelse före tidsgränsen. Den gav Frida det hon själv sagt att hon ville.",
              },
            ],
            next: "V6.slut",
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
              { t: "trust", who: "frida", d: -1, why: "Det andra löftet om samma sak hölls inte heller." },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "ej",
                why: "Tidsgränsen var nu. Att skjuta upp gör överenskommelsen till ett löfte som inte hölls.",
              },
            ],
            next: "V6.slut",
            log: "Du föreslog att ni tar det längre fram.",
          }),
        },
      ],
    },
    {
      id: "V6.slut",
      case: "V6",
      title: "Efteråt",
      mode: "prov",
      cards: ["jamforelse_ratta_presentera"],
      body: (c) => [
        ...(c.is("v6_holl") && c.flag("v6_forslag") === "presentera"
          ? [
              {
                text: "Frida presenterar vårsäsongen. Hon har gjort egna bilder och en lista med mål för varje spelare. Efteråt frågar ungdomsansvarig om hon vill ta ett eget lag i höst.",
              },
            ]
          : []),
        ...(c.is("v6_holl") && c.flag("v6_forslag") === "ratta"
          ? [
              {
                text: "Veckoutskicket säger att planen är Fridas. Du presenterar vårsäsongen själv, och nämner henne två gånger.",
              },
            ]
          : []),
        ...(!c.is("v6_holl")
          ? [{ text: "Du presenterar vårsäsongen själv. Frida är tyst på mötet och går före de andra." }]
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

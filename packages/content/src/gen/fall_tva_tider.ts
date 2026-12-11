// Genererad från packages/content/fall/tva-tider.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_tva_tider: FallFil = {
  info: {
    id: "I3",
    title: "Två tider",
    arena: "idrott",
    ansvar: "samordnare",
    uppdrag:
      "Du är lagledare. Henrik vill ta bort två tider på styrelsemötet torsdag 19.00. Du är inbjuden att säga något.",
  },
  quest: undefined,
  facts: {
    i3_henrik: "Henrik säger att bara tre av nio lag hade två tider till höstcupen.",
    i3_app:
      "I appen hade tre av nio lag två tider till höstcupen. I de tre lagen kom nästan alla barn. I de sex andra saknades i snitt fyra barn per lag. Alla sex har fått nya tränare sedan augusti.",
    i3_tranare:
      "De nya tränarna har inte hört talas om två tider. Ingen har sagt något, och ingen har klagat.",
    i3_orsak:
      "Jonna, som var ansvarig, flyttade till Umeå i augusti. På introduktionen för nya tränare nämndes det inte. I appen måste man själv klicka i ”två pass”; förvalt är ett.",
    i3_dok:
      "Underlag: Styrelseprotokoll, 14 maj, paragraf 6 | Inför tester och cuper erbjuds två tider, en på förmiddagen och en på eftermiddagen. Föräldrar väljer pass i appen. ¶ Ansvarig: Jonna Ek. ¶ Uppföljning: inte bestämd.",
  },
  characters: {
    rasmus: {
      id: "rasmus",
      name: "Rasmus Ekdahl",
      role: "ny tränare för P11, sedan augusti",
      mandate: "Gör scheman för sitt lag i appen. Har aldrig hört talas om två tider.",
    },
  },
  start: false,
  offer: {
    id: "o-I3",
    scene: "I3.start",
    kind: "kapitel",
    skill: "",
    crits: [],
    label: "Nytt kapitel: Två tider",
    why: "Nivågrupperna och Testdagen i vår, ett halvår senare. Efter testdagen beslutade styrelsen att tester och cuper alltid ska ha två tider att välja mellan. Nu vill Henrik ta bort det, eftersom nästan ingen använder det. Diplomen kräver att förmågan visas i mer än en arena.",
    efter: "I2",
  },
  scenes: [
    {
      id: "I3.start",
      case: "I3",
      title: "Måndag efter träningen",
      mode: "ovning",
      setClock: 404380,
      freshCase: true,
      cards: ["kalla_rutiner"],
      hint: "Hur vet ni att ingen använder det, och varför?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "i3_dok" }],
      body: (c) => [
        {
          text: "Det har regnat hela träningen. Konerna ligger i en blöt hög vid målet, och någon har glömt en vante på staketet, liten och rosa.",
        },
        {
          who: "henrik",
          text: "”Två tider. Bara tre av nio lag hade det till höstcupen. Ingen använder det. Jag tänker ta bort det på torsdag, det är ett steg för mycket i appen.”",
        },
        ...(c.flag("pj1_beslut") === "vuxen"
          ? [
              {
                kind: "tanke" as const,
                text: "Jonna skrev i ledarchatten i augusti, dagen innan hon flyttade: ”Glöm inte två tider! Det är viktigt.” Med ett utropstecken, inte tre.",
              },
            ]
          : []),
        ...(!(c.flag("pj1_beslut") === "vuxen")
          ? [
              {
                kind: "tanke" as const,
                text: "Jonna flyttade till Umeå i augusti. Hon står fortfarande som ansvarig i protokollet.",
              },
            ]
          : []),
        ...(c.flag("i2_vag") === "ratt"
          ? [{ kind: "tanke" as const, text: "I våras kom sju barn på förmiddagen. Fler än någon trodde." }]
          : []),
        ...(c.flag("i2_vag") === "chatt"
          ? [
              {
                kind: "tanke" as const,
                text: "Samar har inte kommit på träningarna sedan i våras. Noor kommer, med en kompis mamma.",
              },
            ]
          : []),
        ...(c.is("i2_namn")
          ? [{ kind: "tanke" as const, text: "Noor har slutat stanna kvar efter träningarna." }]
          : []),
      ],
      choices: [
        {
          id: "se",
          label: "Titta i appen på höstcupen och fråga två av de nya tränarna hur de gjorde sina scheman",
          detail: "En kväll i appen och två samtal. Henrik tycker att siffran redan säger allt.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            effects: [
              { t: "learn", who: ["du"], fact: "i3_henrik" },
              { t: "learn", who: ["du"], fact: "i3_app" },
              { t: "learn", who: ["du"], fact: "i3_tranare" },
              { t: "set", k: "i3_sett", v: true },
            ],
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "visat",
                why: "Du tog reda på det med både uppgifter och dem som gör schemana. Henriks siffra säger hur många som använder det; appen och tränarna säger vem som inte gör det, och vad det kostade.",
              },
            ],
            next: "I3.orsak",
            log: "Du tittade i appen och frågade två av de nya tränarna.",
          }),
        },
        {
          id: "siffran",
          label: "Be Henrik visa siffran, så att ni vet att den stämmer",
          detail:
            "Fem minuter. Han har den i telefonen, men han kan uppfatta det som att du inte tror honom.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "learn", who: ["du"], fact: "i3_henrik" }],
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "delvis",
                why: "Siffran stämmer, och det var rätt att se den. Men den säger hur många som använde det, inte vilka som inte gjorde det eller vad det kostade.",
              },
            ],
            next: "I3.orsak",
            log: "Du bad Henrik visa siffran.",
          }),
        },
        {
          id: "klagat",
          label:
            "Svara att ingen förälder har hört av sig, så tiderna verkar fungera för de lag som vill ha dem",
          detail: "Sant. Ingen förälder har sagt något till dig, och det mesta i klubben fungerar.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "learn", who: ["du"], fact: "i3_henrik" }],
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "ej",
                why: "Att ingen klagar är vad man ser både när det fungerar och när ingen vet om det. Henriks siffra säger att sex lag inte använt det.",
              },
            ],
            next: "I3.orsak",
            log: "Du sa att du inte hört några klagomål.",
          }),
        },
      ],
    },
    {
      id: "I3.orsak",
      case: "I3",
      title: "Tisdag",
      mode: "ovning",
      setClock: 405750,
      hint: "Vad har ändrats sedan i maj?",
      pausable: true,
      body: (c) => [
        ...(c.knows("du", "i3_app")
          ? [
              {
                kind: "tanke" as const,
                text: "Alla sex lagen utan två tider har fått nya tränare sedan augusti.",
              },
            ]
          : []),
        ...(c.knows("du", "i3_tranare")
          ? [{ kind: "tanke" as const, text: "Ingen av de nya hade hört talas om det." }]
          : []),
        ...(!c.knows("du", "i3_app")
          ? [{ kind: "tanke" as const, text: "Tre av nio. Du vet inte vilka sex som inte hade det." }]
          : []),
        {
          kind: "notis" as const,
          text: "Henrik, 18.12: ”Torsdag 19.00 i klubbstugan. Du får fem minuter om två tider.”",
        },
      ],
      choices: [
        {
          id: "rasmus",
          label:
            "Ring Rasmus, ny tränare för P11, och fråga hur han gjorde sitt cupschema och vad han fick veta när han började",
          detail:
            "En kvart, och Rasmus har två barn och svarar sällan efter sex. Han är ny och kanske inte vill verka okunnig.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "learn", who: ["du"], fact: "i3_orsak" },
              { t: "set", k: "i3_orsak_kand", v: true },
              {
                t: "trust",
                who: "rasmus",
                d: 1,
                why: "Någon frågade hur han gjort, i stället för att säga vad han gjort fel.",
              },
            ],
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "visat",
                why: "Du frågade någon som var ny innan något skärptes. Det var så du fick veta vad som ändrats: Jonna har flyttat, introduktionen nämnde det inte, och appen har ett pass förvalt.",
              },
            ],
            next: "I3.motet",
            log: "Du ringde Rasmus och frågade hur han gjort sitt schema.",
          }),
        },
        {
          id: "krav",
          label: "Skriv i ledarchatten att alla lag ska ha två tider från och med nu",
          detail: "Två minuter. Alla tränare ser det samtidigt, och det står svart på vitt.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [
              {
                t: "trust",
                who: "rasmus",
                d: -1,
                why: "Han fick ett krav om något han aldrig hört talas om, inför alla.",
              },
            ],
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "ej",
                why: "Du skärpte kravet innan du visste varför det inte används. De som aldrig hört talas om två tider får ett krav utan förklaring.",
              },
            ],
            next: "I3.motet",
            log: "Du skrev i ledarchatten att alla lag ska ha två tider.",
          }),
        },
        {
          id: "paminn",
          label: "Be Henrik lägga in en påminnelse i appen varje gång någon gör ett schema för en cup",
          detail: "En påminnelse kostar ingen något, den når alla och den glöms inte bort.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "delvis",
                why: "Påminnelsen kan hjälpa, men du vet inte varför det glidit. Om orsaken finns kvar hjälper en påminnelse bara dem som redan förstår vad den gäller.",
              },
            ],
            next: "I3.motet",
            log: "Du bad Henrik lägga in en påminnelse i appen.",
          }),
        },
      ],
    },
    {
      id: "I3.motet",
      case: "I3",
      title: "Styrelsemötet",
      mode: "ovning",
      setClock: 408680,
      hint: "Vem ska äga det här, och var finns den personen?",
      pausable: true,
      body: (c) => [
        {
          text: "Klubbstugan luktar kaffe och blöta skor. Styrelsen sitter runt två hopskjutna bord med en termos i mitten. Paragraf 4 på dagordningen heter ”Två tider – ta bort?”.",
        },
        ...(c.is("i3_orsak_kand")
          ? [
              {
                kind: "tanke" as const,
                text: "Rasmus sa: ”Jag visste inte ens att man kunde. Jag klickade bara på ’skapa’.”",
              },
            ]
          : []),
        ...(c.flag("pj1_beslut") === "vuxen"
          ? [
              {
                kind: "notis" as const,
                text: "Jonna, 19.14: ”Jag hörde att ni tar upp två tider ikväll. Jag kan fortsätta hålla i det härifrån om ni vill!”",
              },
            ]
          : []),
        { who: "henrik", text: "”Fem minuter. Vad tycker du?”" },
      ],
      choices: [
        {
          id: "justera",
          label:
            "Föreslå att två pass blir förvalt i appen, att det tas upp på introduktionen för nya tränare, och att Rasmus och en av de tränare som använt det äger det. Styrelsen tittar på hur det gick efter vårens testdag i april.",
          detail: "Fem minuter, och Henrik får inte det han föreslog. Rasmus har inte sagt ja än.",
          minutes: 5,
          when: (c) => c.is("i3_orsak_kand"),
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "set", k: "i3_plan", v: "justera" },
              { t: "trust", who: "henrik", d: -1, why: "Hans förslag föll, inför styrelsen." },
            ],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "visat",
                why: "Ni justerade det som gled, appen och introduktionen, med dem som gör schemana. Ägarskapet ligger hos tränare som finns i klubben, och det finns ett datum för nästa uppföljning.",
              },
            ],
            next: "I3.april",
            log: "Du föreslog två pass som förval, introduktion för nya tränare, Rasmus och en till som ägare och en uppföljning i april.",
          }),
        },
        {
          id: "justera_ovet",
          label:
            "Föreslå att det tas upp på introduktionen för nya tränare, att två tränare äger det, och att styrelsen tittar på det i april",
          detail: "Fem minuter, och Henrik får inte det han föreslog. Ingen av tränarna har sagt ja.",
          minutes: 5,
          when: (c) => !c.is("i3_orsak_kand"),
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "set", k: "i3_plan", v: "ovet" },
              { t: "trust", who: "henrik", d: -1, why: "Hans förslag föll, inför styrelsen." },
            ],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "delvis",
                why: "Det finns ägare i klubben och ett datum. Men ni vet inte varför det gled, och då vet ni inte om introduktionen räcker eller om något annat behöver ändras.",
              },
            ],
            next: "I3.april",
            log: "Du föreslog introduktion för nya tränare, två ägare och en uppföljning i april.",
          }),
        },
        {
          id: "jonna",
          label: "Föreslå att Jonna fortsätter äga det och att styrelsen påminner tränarna inför varje cup",
          detail: "Jonna kan det bäst, och hon vill. Hon bor i Umeå nu och är bara hemma på loven.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "i3_plan", v: "jonna" }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "delvis",
                why: "Det finns en ägare som bryr sig, men hon finns inte där schemana görs. Det var när hon flyttade som det slutade användas.",
              },
            ],
            next: "I3.april",
            log: "Du föreslog att Jonna fortsätter äga det.",
          }),
        },
        {
          id: "ta_bort",
          label: "Säg att du håller med Henrik: ta bort två tider, det används ändå inte",
          detail: "Styrelsen blir klar med punkten. Ett steg mindre i appen för alla tränare.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "set", k: "i3_plan", v: "borttaget" },
              { t: "trust", who: "henrik", d: 1, why: "Han fick stöd för sitt förslag." },
            ],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "ej",
                why: "Två tider slutade användas av skäl som går att åtgärda. I de lag som hade det kom nästan alla barn. Att ta bort det tar bort det som fungerade.",
              },
            ],
            next: "I3.april",
            log: "Du höll med Henrik om att ta bort två tider.",
          }),
        },
      ],
    },
    {
      id: "I3.april",
      case: "I3",
      title: "Vårens testdag",
      mode: "ovning",
      setClock: 148920,
      perspective: "rasmus",
      body: (c) => [
        {
          text: "Rasmus står vid sprintbanan med ett tidtagarur och en lista. Det är samma hall som förra året, och samma ljud av gympaskor mot golvet.",
        },
        ...(c.flag("i3_plan") === "justera"
          ? [
              {
                text: "Förmiddagspasset är fullt. Rasmus visade en ny tränare i P9 hur man gör i appen i mars; det tog tre minuter, för två pass var redan förvalt. Han har satt upp en lapp i klubbstugan: ”Två tider: fråga Rasmus eller Hedvig.” På uppföljningen efter testdagen säger Henrik att det kom elva fler barn än i höstas.",
              },
            ]
          : []),
        ...(c.flag("i3_plan") === "ovet"
          ? [
              {
                text: "Två tider togs upp på introduktionen i januari. Fyra av nio lag har två pass. Rasmus vet om det nu, men han glömde klicka i det för P11. Tre barn kom inte.",
              },
            ]
          : []),
        ...(c.flag("i3_plan") === "jonna"
          ? [
              {
                text: "Jonna skrev i ledarchatten inför testdagen. Tre tränare svarade med en tumme. Två av lagen har två pass, och Rasmus vet inte om han borde.",
              },
            ]
          : []),
        ...(c.flag("i3_plan") === "borttaget"
          ? [
              {
                text: "Testdagen är klockan två för alla. Rasmus har fyra barn mindre än på listan. En pappa skriver i appen att hans dotter har arabiskaskola på lördagar och ”förr gick det att välja”.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "vidare",
          label: "Tillbaka till dig själv",
          resolve: () => ({ next: "I3.slut" }),
        },
      ],
    },
    {
      id: "I3.slut",
      case: "I3",
      title: "Efteråt",
      mode: "ovning",
      cards: ["jamforelse_skarpa_justera"],
      body: () => [
        {
          kind: "tanke" as const,
          text: "Två tider var inte för många steg. Det var ett steg som bara Jonna visste om, och sedan flyttade hon.",
        },
        {
          kind: "tanke" as const,
          text: "Kapitlet Två tider är slut. Bedömningen gäller vad du visste när du valde, inte hur det gick.",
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

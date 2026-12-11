// Genererad från packages/content/fall/julen.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_julen: FallFil = {
  info: {
    id: "H2",
    title: "Julen",
    arena: "familj",
    ansvar: "privat",
    uppdrag:
      "Det är den tjugonde december. Du skulle boka hemtjänst för julafton, och det har du inte gjort.",
  },
  quest: undefined,
  facts: {
    h2_missen:
      "I november lovade du att boka hemtjänst för julaftons kväll, så att Anna kan vara hos sin svärmor. Du har inte bokat.",
    h2_anna_ringt: "Anna ringde hemtjänsten i morse. Julafton är fullbokad.",
    h2_pappa_vill:
      "Pappa vill inte ha hemtjänst på julafton. Han vill att någon av barnen äter med honom, och det behöver inte vara Anna.",
    h2_dok:
      "Underlag: Syskonchatten, 14 november | Anna: ”Vem bokar hemtjänst för julaftons kväll? Jag ska till svärmor i år.” ¶ Du: ”Jag tar det.” ¶ Viktor: ”Bra. Jag kommer upp på annandagen.”",
  },
  characters: {},
  start: false,
  offer: {
    id: "o-H2",
    scene: "H2.start",
    kind: "kapitel",
    skill: "",
    crits: [],
    label: "Nytt kapitel: Julen",
    why: "Pappas kök, sex veckor senare. Det du lovade inför julen blev inte av, och pappa märker mer än han säger. Övning och reflektion, inget intyg.",
    efter: "H1",
  },
  scenes: [
    {
      id: "H2.start",
      case: "H2",
      title: "Den tjugonde december",
      mode: "ovning",
      setClock: 509420,
      freshCase: true,
      hint: "Vad gjorde du, och vad gjorde du inte?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "h2_dok" }],
      body: (c) => [
        {
          text: "Du står i kön på Systembolaget med en flaska glögg och en julklapp till kollegan du dragit i lotten, när telefonen vibrerar i fickan. Kön är lång och luktar blöta ullrockar. Någon har tagit med sig en hund som inte vill stå still.",
        },
        {
          kind: "notis" as const,
          text: "Anna, 17.52: ”Ringde hemtjänsten. Julafton är full. Du skulle boka i november.”",
        },
        { text: "Du läser det två gånger. Kön flyttar sig en meter." },
        {
          text: "Kalendern på kylskåpet hemma hos pappa har en ring runt den tjugofjärde. Du ser den framför dig: hans handstil, en penna som börjar ta slut, och under ringen ett litet frågetecken som han har suddat ut men som fortfarande syns.",
        },
        {
          text: "Fjortonde november, i soffan efter Rapport. Anna frågade i chatten vem som bokar hemtjänst för julaftons kväll, eftersom hon skulle till sin svärmor. Du skrev ”Jag tar det” innan Viktor hann svara. Du tänkte ringa kommunen veckan efter. Sedan kom bokslutet.",
        },
        ...(c.flag("pb1_beslut") === "vardighet"
          ? [
              {
                kind: "tanke" as const,
                text: "Pappa har en egen lista sedan mötet, med versaler. Den sitter bredvid kalendern.",
              },
            ]
          : []),
        ...(c.flag("pb1_beslut") === "punkt"
          ? [
              {
                kind: "tanke" as const,
                text: "Pappa säger ”det är ingen fara” varje gång någon frågar om julen.",
              },
            ]
          : []),
        ...(c.knows("du", "h1_anna_trott")
          ? [
              {
                kind: "tanke" as const,
                text: "Anna sover bättre sedan mötet. Hon har sagt det två gånger, och båda gångerna lagt till ”än så länge”.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "namnge",
          label:
            "Ring Anna: ”Jag lovade att boka hemtjänsten i november, och det gjorde jag inte. Det var mitt ansvar.”",
          detail:
            "Tio minuter, mitt i kön. Anna är redan arg, och det du säger kan hon påminna dig om nästa gång.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "h2_missen" },
              { t: "learn", who: ["du"], fact: "h2_anna_ringt" },
              {
                t: "trust",
                who: "anna",
                d: 1,
                why: "Hon fick höra vad du inte gjorde, utan bortförklaring.",
              },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "visat",
                why: "Du sa vad du lovade och att du inte gjorde det, utan att förklara bort det.",
              },
            ],
            next: "H2.lyssna",
            log: "Du ringde Anna och sa att du inte bokat.",
          }),
        },
        {
          id: "miss",
          label: "Skriv i syskonchatten: ”Det blev visst fel med julen. Vi löser det.”",
          detail:
            "Två minuter. Alla syskon ser det samtidigt, och det är fokus på lösningen i stället för på vem som gjorde vad. Ingen behöver bli uthängd.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "learn", who: ["du"], fact: "h2_missen" }],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "delvis",
                why: "Du tar upp det, men inte att det var ditt löfte. Anna och Viktor får själva fylla i vem som missade.",
              },
            ],
            next: "H2.lyssna",
            log: "Du skrev att det blivit fel med julen.",
          }),
        },
        {
          id: "jobbet",
          label: "Ring Anna: ”Det har varit bokslut i tre veckor. Jag hann inte.”",
          detail:
            "Sant. Bokslutet har tagit alla kvällar i tre veckor, och Anna vet hur ditt jobb är i december. Det är bättre att hon förstår varför.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "h2_missen" },
              { t: "learn", who: ["du"], fact: "h2_anna_ringt" },
              { t: "trust", who: "anna", d: -1, why: "Hon fick ett skäl, men inte ett erkännande." },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "ej",
                why: "Skälet kan vara sant, men det tar platsen för ansvaret. Anna får försvara sin julafton mot ditt bokslut.",
              },
            ],
            next: "H2.lyssna",
            log: "Du förklarade att det varit bokslut.",
          }),
        },
      ],
    },
    {
      id: "H2.lyssna",
      case: "H2",
      title: "Vem det gäller",
      mode: "ovning",
      setClock: 509440,
      reflect: "Vem påverkades av att du inte bokade, och vem frågade du?",
      body: (c) => [
        {
          text: "Du har kommit ut på parkeringen. Det snöar blött, och flaskan i påsen slår mot knät när du går.",
        },
        ...(c.knows("du", "h2_anna_ringt")
          ? [
              {
                who: "anna",
                text: "”Jag har redan sagt till svärmor att vi kommer.” En paus. ”Jag orkar inte bråka om det här.”",
              },
            ]
          : []),
        ...(c.knows("du", "h2_anna_ringt")
          ? [
              {
                text: "Hon står i ett kök. En kastrull skramlar. Någon i bakgrunden frågar om något, och hon säger ”sen” utan att täcka luren.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "fraga_pappa",
          label: "Ring pappa och fråga vad han själv vill med julafton, och vänta på svaret",
          detail:
            "Tjugo minuter, och han säger kanske bara att det inte spelar någon roll. Anna väntar på att få veta vad du tänker göra.",
          minutes: 20,
          resolve: () => ({
            minutes: 20,
            effects: [
              { t: "learn", who: ["du"], fact: "h2_pappa_vill" },
              { t: "trust", who: "bengt", d: 1, why: "Någon frågade honom, innan det bestämdes." },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "visat",
                why: "Misstaget gällde pappas julafton. Du frågade den det gäller vad han vill, och väntade. Det var då han sa att han inte vill ha hemtjänst alls.",
              },
            ],
            next: "H2.forslag",
            log: "Du frågade pappa vad han vill med julafton.",
          }),
        },
        {
          id: "fraga_anna",
          label: "Fråga Anna vad det har ställt till med för henne",
          detail: "Tio minuter. Hon har burit det här i en månad, och det är henne du har svikit närmast.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [
              {
                t: "trust",
                who: "anna",
                d: 1,
                why: "Någon frågade hur hon har det, inte bara hur pappa har det.",
              },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "delvis",
                why: "Anna fick berätta vad missen kostade henne, och det behövde hon. Men julaftonen är pappas, och honom frågade ingen.",
              },
            ],
            next: "H2.forslag",
            log: "Du frågade Anna vad det ställt till med.",
          }),
        },
        {
          id: "losa",
          label: "Säg att du ringer runt till privata hemtjänstföretag i kväll",
          detail:
            "Handling direkt, och Anna slipper tänka på det mer. Det kostar en kväll med telefonen och en del pengar.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "ej",
                why: "Du gick direkt till lösningen. Varken Anna eller pappa fick säga vad det betydde, och lösningen bygger på att pappa vill ha hemtjänst.",
              },
            ],
            next: "H2.forslag",
            log: "Du sa att du ringer runt i kväll.",
          }),
        },
      ],
    },
    {
      id: "H2.forslag",
      case: "H2",
      title: "Julafton",
      mode: "ovning",
      setClock: 509490,
      body: (c) => [
        ...(c.knows("du", "h2_pappa_vill")
          ? [
              {
                text: "Pappa tänker länge innan han svarar. Du hör radion i bakgrunden, ett julprogram med körsång, och hur han sänker volymen.",
              },
            ]
          : []),
        ...(c.knows("du", "h2_pappa_vill")
          ? [
              {
                who: "bengt",
                text: "”Jag vill inte ha någon främmande här på julafton. Jag vill äta med en av er. Det behöver inte vara Anna, hon har gjort nog.”",
              },
            ]
          : []),
        ...(!c.knows("du", "h2_pappa_vill") && c.flag("pb1_beslut") === "punkt"
          ? [{ text: "Pappa har inte sagt något. Han säger att det är ingen fara." }]
          : []),
        ...(!c.knows("du", "h2_pappa_vill") && !(c.flag("pb1_beslut") === "punkt")
          ? [{ text: "Pappa har inte sagt något om julafton." }]
          : []),
      ],
      choices: [
        {
          id: "du_ater",
          label: "Säg att du äter julmiddag hos pappa, och att du kommer klockan fyra",
          detail:
            "Din egen julafton flyttar, och någon i din familj kommer att bli besviken. Pappa vet vem som kommer och när.",
          minutes: 5,
          when: (c) => c.knows("du", "h2_pappa_vill"),
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "set", k: "h2_forslag", v: "du_ater" },
              { t: "trust", who: "bengt", d: 1, why: "Han fick det han själv sa att han ville." },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "visat",
                why: "Uppföljningen bygger på det pappa sa att han vill, och den går att hålla: en tid, en person.",
              },
            ],
            next: "H2.julafton",
            log: "Du sa att du äter julmiddag hos pappa klockan fyra.",
          }),
        },
        {
          id: "du_ater_ovet",
          label: "Säg att du äter julmiddag hos pappa, och att du kommer klockan fyra",
          detail:
            "Din egen julafton flyttar, och någon i din familj kommer att bli besviken. Pappa vet vem som kommer och när.",
          minutes: 5,
          when: (c) => !c.knows("du", "h2_pappa_vill"),
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "h2_forslag", v: "du_ater" }],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "delvis",
                why: "Det går att hålla, och det kan bli rätt. Men du vet inte vad pappa vill, och du bestämde hans julafton åt honom.",
              },
            ],
            next: "H2.julafton",
            log: "Du sa att du äter julmiddag hos pappa klockan fyra.",
          }),
        },
        {
          id: "privat",
          label: "Boka ett privat hemtjänstföretag för julaftons kväll",
          detail:
            "Löser kvällen med folk som kan det här, och ingen syskons jul behöver ändras. Det kostar en hel del, och du betalar.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "set", k: "h2_forslag", v: "privat" }],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "delvis",
                why: "Det är en uppföljning som går att genomföra. Men den ersätter ditt löfte med en främling, utan att någon frågat pappa om det.",
              },
            ],
            next: "H2.julafton",
            log: "Du bokade ett privat hemtjänstföretag.",
          }),
        },
        {
          id: "viktor",
          label: "Föreslå att Viktor kommer upp från Göteborg och tar julafton",
          detail:
            "Han är också pappas barn, och det var han som hittade pappa på hallgolvet i juli. Det är långt från Göteborg, och han vet ingenting än.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "h2_forslag", v: "viktor" }],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "ej",
                why: "Det var ditt löfte. Att lägga det på någon som inte varit med i samtalet gör det till ett nytt löfte som ingen gett.",
              },
            ],
            next: "H2.julafton",
            log: "Du föreslog att Viktor tar julafton.",
          }),
        },
      ],
    },
    {
      id: "H2.julafton",
      case: "H2",
      title: "Julafton",
      mode: "ovning",
      setClock: 517920,
      body: (c) => [
        ...(c.flag("h2_forslag") === "du_ater" && c.knows("du", "h2_pappa_vill")
          ? [
              {
                text: "Pappa har dukat för två, med de finaste glasen. På hans lista står det: ”SILL. SKINKA. FRÅGA OM BARNBARNEN.” Han frågar om barnbarnen.",
              },
            ]
          : []),
        ...(c.flag("h2_forslag") === "du_ater" && !c.knows("du", "h2_pappa_vill")
          ? [
              {
                text: "Pappa öppnar dörren. ”Du behövde inte komma”, säger han. Sedan står han kvar i hallen och håller i din jacka länge innan han hänger upp den.",
              },
            ]
          : []),
        ...(c.flag("h2_forslag") === "privat"
          ? [
              {
                text: "En kvinna från hemtjänstföretaget värmer skinkan klockan fem. Pappa tackar artigt. När hon gått ringer han Anna hos svärmor och frågar hur det är där.",
              },
            ]
          : []),
        ...(c.flag("h2_forslag") === "viktor"
          ? [
              {
                text: "Viktor kommer inte. Tåget är inställt. Pappa äter skinka från paketet framför julprogrammen och säger att det är ingen fara.",
              },
            ]
          : []),
        ...(c.flag("h2_forslag") === "viktor" && c.is("h1_viktor_ringer")
          ? [
              {
                text: "Klockan nio ringer Viktor ändå, från perrongen i Göteborg. Pappa pratar med honom i fyrtio minuter.",
              },
            ]
          : []),
        {
          kind: "efterord" as const,
          text: "Det här var en övning i familjen. Den räknas inte mot något intyg, men det du visade syns i profilen.",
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

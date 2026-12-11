// Genererad från packages/content/fall/hyresvarden.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_hyresvarden: FallFil = {
  info: {
    id: "D6",
    title: "Mötet med hyresvärden",
    arena: "forening",
    ansvar: "fortroendevald",
    uppdrag:
      "Du är ordförande i en hyresgästförening. I morgon träffar styrelsen hyresvärden om fukten i hus C, och det som sägs där blir ett avtal.",
  },
  quest: undefined,
  facts: {
    d6_kurt:
      "Kurt vet vilka lägenheter som är värst, när fukten kom och vad hyresvärden lovade 2019 och inte gjorde.",
    dok_d6_mote:
      "Underlag: Inför mötet | Möte med förvaltaren i morgon, onsdag 10.00. ¶ Stadgarna § 7: Föreningen företräds av styrelsen. ¶ Kurt Lindh: fuktmätningar i sex lägenheter, september–september. ¶ Förvaltarens förslag: åtgärd ”under nästa år”.",
  },
  characters: {
    kurt: {
      id: "kurt",
      name: "Kurt Lindh",
      role: "hyresgäst i hus C sedan trettio år, inte med i styrelsen",
      mandate:
        "Har mätt fukten i sex lägenheter i ett år och har en pärm med bilder. Kan inte förhandla för föreningen.",
    },
    staffan: {
      id: "staffan",
      name: "Staffan Rehn",
      role: "förvaltare hos hyresvärden",
      mandate: "Kan komma överens med föreningens styrelse om åtgärder och tidplan.",
    },
  },
  start: false,
  offer: {
    id: "o-D6",
    scene: "D6.start",
    kind: "prov",
    skill: "F16",
    crits: ["Y1", "Y2", "Y3"],
    label: "Steg D, prov: Mötet med hyresvärden",
  },
  scenes: [
    {
      id: "D6.start",
      case: "D6",
      title: "Kvällen före",
      mode: "prov",
      setClock: 456180,
      freshCase: true,
      avgor:
        "Mötet är i morgon och bara styrelsen har mandat att komma överens med hyresvärden. Då avgör mandatet vem som leder, och den som kan mest om fukten bidrar med fakta.",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_d6_mote" }],
      body: (c) => [
        {
          text: "Föreningslokalen ligger i källaren i hus A. Det är torrt här. I hus C, säger Kurt, luktar det som en båt.",
        },
        {
          text: "Kurt har kommit med pärmen. Den är tjock, med flikar i olika färger, och han bläddrar i den utan att titta, som man gör med något man har läst hundra gånger.",
        },
        {
          who: "kurt",
          text: "”Jag kan det här bättre än någon. Låt mig sköta mötet i morgon. Jag har väntat i fem år.”",
        },
        { text: "Han lägger handen på pärmen." },
        {
          text: "Det är femton timmar till mötet. Förvaltaren har sagt att det han kommer överens om med föreningen i morgon blir avtalet.",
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
          id: "hela",
          label: "Låt Kurt leda det hela",
          detail:
            "Han kan fukten bättre än någon i styrelsen, och han har väntat i fem år. Han sitter inte i styrelsen.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "leder", v: "kurt" }],
            observe: [
              {
                skill: "F16",
                crit: "Y1",
                level: "delvis",
                why: "Kurt har kunskapen, men inte mandatet: bara styrelsen kan komma överens med hyresvärden. Det som avgör i morgon är både vad som är sant och vem som får säga ja.",
              },
            ],
            next: "D6.mandat",
            log: "Du lät Kurt leda mötet.",
          }),
        },
        {
          id: "del",
          label: "Led själv, och låt Kurt ta den del där han kan mest",
          detail:
            "Han får lägga fram fukten, och du håller i förhandlingen. Han kan uppleva det som att han blir en bilaga.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "learn", who: ["du"], fact: "d6_kurt" },
              { t: "set", k: "leder", v: "du" },
            ],
            observe: [
              {
                skill: "F16",
                crit: "Y1",
                level: "visat",
                why: "Du såg vem som är bäst placerad för vad: Kurt för fakta om fukten, styrelsen för att komma överens. I morgon, med ett avtal på bordet, är det mandatet som avgör vem som leder.",
              },
            ],
            next: "D6.mandat",
            log: "Du ledde själv och lät Kurt lägga fram fukten.",
          }),
        },
        {
          id: "stod",
          label: "Led själv, och be Kurt finnas med som stöd",
          detail: "Det är tryggt, och det är så ni brukar göra. Kurt får sitta med pärmen i knät.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "leder", v: "du" }],
            observe: [
              {
                skill: "F16",
                crit: "Y1",
                level: "ej",
                why: "Du behöll allt av vana. Kurt har kunskapen som ingen annan har, och den behövs i rummet.",
              },
            ],
            next: "D6.mandat",
            log: "Du ledde själv med Kurt som stöd.",
          }),
        },
      ],
    },
    {
      id: "D6.mandat",
      case: "D6",
      title: "Vad han får",
      mode: "prov",
      setClock: 456240,
      body: (c) => [
        ...(c.flag("leder") === "kurt"
          ? [{ text: "Kurt har tagit fram en ny flik, märkt ”Krav”. Han frågar vad han får gå med på." }]
          : []),
        ...(c.flag("leder") === "du"
          ? [{ text: "Kurt har tagit fram fliken med mätningarna. Han frågar hur länge han får prata." }]
          : []),
        { text: "Ni har en timme kvar i lokalen. Mötet i morgon är bokat till en timme." },
      ],
      choices: [
        {
          id: "godkann",
          label:
            "Säg att han får lägga fram det, men att han ska stämma av med dig innan han säger något om krav",
          detail:
            "Det är du som har mandatet, och det skyddar föreningen. Han får titta på dig mitt i meningen.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F16",
                crit: "Y2",
                level: "ej",
                why: "Du lämnade över arbetet men behöll varje beslut, också över det som var hans. Han vet inte vad han får säga utan att fråga.",
              },
            ],
            next: "D6.motet",
            log: "Du sa att Kurt ska stämma av med dig innan han säger något om krav.",
          }),
        },
        {
          id: "fraga",
          label: "Säg att han kan säga det han tycker är viktigt",
          detail: "Fritt och förtroendefullt. Han vet inte var hans del slutar och förhandlingen börjar.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F16",
                crit: "Y2",
                level: "delvis",
                why: "Du lämnade över, men inte tydligt vad. Utan att veta vad som är hans och vad som är styrelsens kan han säga ja till något som inte är hans.",
              },
            ],
            next: "D6.motet",
            log: "Du sa att Kurt kan säga det han tycker är viktigt.",
          }),
        },
        {
          id: "mandat",
          label:
            "Ge Kurt de första tjugo minuterna och full frihet över hur han lägger fram fukten och vad han visar. Säg att styrelsen sedan förhandlar, och att du tar ordet om det blir en fråga om avtal.",
          detail:
            "Tjugo minuter av en timme, och han kan säga saker du inte hade sagt. Han får veta att han inte får förhandla.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "mandat", v: true }],
            observe: [
              {
                skill: "F16",
                crit: "Y2",
                level: "visat",
                why: "Du lämnade över på riktigt det som var hans att leda: tid, frihet och besked om var gränsen går.",
              },
            ],
            next: "D6.motet",
            log: "Du gav Kurt tjugo minuter och frihet över hur han lägger fram fukten.",
          }),
        },
      ],
    },
    {
      id: "D6.motet",
      case: "D6",
      title: "Mötet",
      mode: "prov",
      setClock: 457095,
      rateAll: true,
      body: () => [
        {
          text: "Förvaltaren Staffan har en kollega med sig och en kaffe från automaten. Kurt har öppnat pärmen på den första fliken.",
        },
        { text: "Efter fem minuter avbryter Staffan." },
        {
          who: "staffan",
          text: "”Det här är ju mätningar från en privatperson. Vi har egna. Kan vi inte gå direkt till förslaget?”",
        },
        { text: "Kurt tystnar. Han tittar på dig." },
      ],
      choices: [
        {
          id: "ta_over",
          label: "Ta över: ”Låt oss gå till förslaget.”",
          detail: "Staffan blir nöjd, och mötet går fortare. Kurt stänger pärmen.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F16",
                crit: "Y3",
                level: "ej",
                why: "Du tog tillbaka det du lämnat över vid första motstånd, mitt framför den som avbröt.",
              },
            ],
            next: "D6.slut",
            log: "Du tog över och gick till förslaget.",
          }),
        },
        {
          id: "tyst",
          label: "Säg ingenting: det är Kurts del, och han får klara den",
          detail: "Det är hans tjugo minuter. Han tittar på dig, och du tittar på pärmen.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F16",
                crit: "Y3",
                level: "delvis",
                why: "Du tog inte tillbaka det, men du var inte där när han behövde det. Stöd att leda är också att stå bakom den som leder.",
              },
            ],
            next: "D6.slut",
            log: "Du sa ingenting.",
          }),
        },
        {
          id: "backa",
          label:
            "”Styrelsen har bett Kurt lägga fram det här. Vi vill att ni hör det innan vi pratar förslag. Kurt, fortsätt.”",
          detail:
            "Staffan ser irriterad ut, och mötet blir längre. Du har tagit ställning för en mätning som hyresvärden ifrågasätter.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "uppfoljt", v: true }],
            observe: [
              {
                skill: "F16",
                crit: "Y3",
                level: "visat",
                why: "Du stod bakom det du lämnat över, med styrelsens mandat, och lämnade tillbaka ordet. Kurt ledde sin del, med ditt stöd.",
              },
            ],
            next: "D6.slut",
            log: "Du stod bakom Kurt och lämnade tillbaka ordet till honom.",
          }),
        },
      ],
    },
    {
      id: "D6.slut",
      case: "D6",
      title: "Mars",
      mode: "prov",
      setClock: 103380,
      cards: ["kalla_fordela"],
      body: (c) => [
        ...(c.is("uppfoljt") && c.flag("leder") === "du"
          ? [
              {
                text: "Avtalet säger att dräneringen runt hus C görs före juni. Det står en rad i protokollet: ”Föreningens mätningar bifogas.” Kurt har satt in en kopia i pärmen, under en ny flik.",
              },
            ]
          : []),
        ...(c.flag("leder") === "kurt"
          ? [
              {
                text: "Kurt sa ja till Staffans förslag, ”under nästa år”, för att få något. Styrelsen fick förklara att det inte gällde. Mötet fick göras om i januari.",
              },
            ]
          : []),
        ...(!c.is("uppfoljt") && c.flag("leder") === "du"
          ? [{ text: "Avtalet säger ”under nästa år”. Kurt kommer inte på årsmötet." }]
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

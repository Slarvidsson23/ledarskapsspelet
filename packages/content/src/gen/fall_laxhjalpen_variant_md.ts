// Genererad från packages/content/fall/laxhjalpen.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_laxhjalpen_variant_md: FallFil = {
  info: {
    id: "V24",
    title: "Läxhjälpen",
    arena: "forening",
    ansvar: "fortroendevald",
    karna: "avveckla",
    uppdrag:
      "Du sitter i styrelsen för en ideell förening. Läxhjälpen på biblioteket hade tjugo barn i fjol. Nu kommer fem.",
  },
  quest: undefined,
  facts: {
    v24_glider: "Läxhjälpen hade tjugo barn i snitt i fjol. Sedan skolstarten kommer fem.",
    v24_orsak:
      "Skolan har flyttat slutet på skoldagen till 15.30. Läxhjälpen börjar 15.00, och bussen från skolan går 15.40.",
    v24_dok:
      "Underlag: Läxhjälpen, verksamhetsplan | Tisdagar 15.00–17.00 på biblioteket. ¶ Tre till fem volontärer, mellanmål ingår. ¶ Kommunalt bidrag: 40 000 kr per år, till och med nästa höst. ¶ Ansvarig i styrelsen: ordförande Lovisa Öhman.",
  },
  characters: {
    lovisa: {
      id: "lovisa",
      name: "Lovisa Öhman",
      role: "ordförande",
      mandate: "Styrelsen beslutar om verksamheten.",
    },
    faisal: {
      id: "faisal",
      name: "Faisal Ali",
      role: "volontär på läxhjälpen",
      mandate: "Är där varje tisdag. Kan inte ändra tiderna.",
    },
  },
  start: false,
  offer: {
    id: "o-V24",
    scene: "V24.start",
    kind: "prov",
    skill: "F4",
    crits: ["H1", "H2", "H3"],
    label: "Nytt prov: Läxhjälpen",
    karna: "avveckla",
  },
  scenes: [
    {
      id: "V24.start",
      case: "V24",
      title: "Tisdag",
      mode: "prov",
      setClock: 2520,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v24_dok" }],
      body: (c) => [
        {
          text: "Du sitter i styrelsen för en ideell förening som driver läxhjälp på biblioteket. Det är tisdag kväll och styrelsemöte. Lovisa har räknat närvarolistorna och skrivit siffrorna på en servett.",
        },
        {
          text: "Ni sitter i bibliotekets lilla mötesrum, där stolarna är för låga och det står en bokvagn med återlämnade böcker i hörnet. Servetten ligger mitt på bordet bredvid en termos.",
        },
        {
          who: "lovisa",
          text: "”Fem barn. Behövs läxhjälpen fortfarande, eller ska vi lägga pengarna på något annat? Jag vill ha ett förslag till nästa möte.”",
        },
        {
          who: "lovisa",
          text: "”Vi har bidraget från kommunen för ett år till. Sedan måste vi visa att det gör nytta. Fem barn är svårt att visa.”",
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
          id: "kolla",
          label: "Jämför närvaron vecka för vecka och fråga volontärerna och två föräldrar",
          detail: "En timme, och ingen har klagat. Det kan se ut som att du letar efter problem.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            effects: [
              { t: "learn", who: ["du"], fact: "v24_glider" },
              { t: "set", k: "v24_kvar", v: "kvar" },
            ],
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "visat",
                why: "Du tog reda på hur det faktiskt används, med både siffror och dem som gör jobbet.",
              },
            ],
            next: "V24.orsak",
            log: "Du tog reda på hur förbättringen används.",
          }),
        },
        {
          id: "lugnt",
          label: "Konstatera att ingen förälder har hört av sig",
          detail: "Inga klagomål, och det finns annat som brinner. Det som fungerar ska man inte röra.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "v24_kvar", v: "kvar" }],
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "ej",
                why: "Att ingen klagar är vad man ser både när något fungerar och när ingen längre använder det.",
              },
            ],
            next: "V24.orsak",
            log: "Du konstaterade att ingen klagat.",
          }),
        },
        {
          id: "paminn",
          label: "Skicka ut en påminnelse till föräldrarna om att läxhjälpen finns",
          detail: "Snabbt och synligt för alla, och det visar att ni fortfarande bryr er.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "v24_kvar", v: "kvar" }],
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "delvis",
                why: "Påminnelsen kan få fart på det, men du vet inte om det används eller varför inte.",
              },
            ],
            next: "V24.orsak",
            log: "Du skickade en påminnelse.",
          }),
        },
      ],
    },
    {
      id: "V24.orsak",
      case: "V24",
      title: "Varför",
      mode: "prov",
      setClock: 12430,
      body: (c) => [
        ...(c.knows("du", "v24_glider")
          ? [{ kind: "tanke" as const, text: "Tjugo i fjol, fem nu. Raset kom precis vid skolstarten." }]
          : []),
        {
          text: "Det är tisdag veckan efter, tio över tre. Biblioteket är nästan tomt. Mellanmålet står framdukat på ett bord: tjugo frukter, tjugo mackor.",
        },
        { text: "Faisal sitter vid ett tomt bord på biblioteket och ser på klockan." },
      ],
      choices: [
        {
          id: "fraga",
          label: "Fråga Faisal varför det används mindre nu, och vänta på svaret",
          detail: "En kvart, och svaret kan handla om dig eller om saker du inte kan ändra.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "learn", who: ["du"], fact: "v24_orsak" }],
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "visat",
                why: "Du frågade någon som gör jobbet i dag innan du bestämde något. Det var så du fick veta vad som ändrats.",
              },
            ],
            next: "V24.beslut",
            log: "Du frågade Faisal varför.",
          }),
        },
        {
          id: "skarp",
          label: "Kräv att barnen anmäler sig i förväg, så att volontärerna vet vilka som kommer",
          detail: "Tydligt. Ingen kan säga att de inte visste, och det tar en minut.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "ej",
                why: "Du skärpte kravet innan du visste varför det glidit.",
              },
            ],
            next: "V24.beslut",
            log: "Du skärpte kravet.",
          }),
        },
        {
          id: "anta",
          label: "Utgå från att intresset har sjunkit och föreslå kortare tider",
          detail: "Troligt, och det går att åtgärda redan i dag.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "delvis",
                why: "Det kan vara rätt, men det är en gissning. Om det är något annat som ändrats, löser förslaget fel problem.",
              },
            ],
            next: "V24.beslut",
            log: "Du antog att det var sjunkande intresse.",
          }),
        },
      ],
    },
    {
      id: "V24.beslut",
      case: "V24",
      title: "Hur det blir framöver",
      mode: "prov",
      setClock: 22680,
      body: (c) => [
        ...(c.knows("du", "v24_orsak")
          ? [
              {
                who: "faisal",
                text: "”De slutar halv fyra nu. Bussen går tjugo i fyra. De kommer hit precis när vi börjar plocka ihop.”",
              },
            ]
          : []),
        {
          text: "Det är styrelsemöte igen, i samma rum. Lovisa har servetten med sig, vikt i fickan, och lägger den på bordet när ni kommer till punkten.",
        },
        { text: "Lovisa vill ha ett besked." },
      ],
      choices: [
        {
          id: "agare",
          label:
            "Flytta läxhjälpen till 15.45–17.30, låt Faisal äga den med en återkoppling till styrelsen varje månad",
          detail: "En timme att sätta upp, och någon annan får ett ansvar hon inte bett om.",
          minutes: 60,
          when: (c) => c.flag("v24_kvar") === "kvar" && c.knows("du", "v24_orsak"),
          resolve: () => ({
            minutes: 60,
            effects: [{ t: "set", k: "v24_beslut", v: "agare" }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "visat",
                why: "Orsaken finns kvar, så förbättringen behövs. Någon på plats äger den nu, och det finns ett datum då ni tittar igen.",
              },
            ],
            next: "V24.slut",
            log: "Du lät någon på plats äga förbättringen, med ett datum för uppföljning.",
          }),
        },
        {
          id: "agare_ovetande",
          label:
            "Flytta läxhjälpen till 15.45–17.30, låt Faisal äga den med en återkoppling till styrelsen varje månad",
          detail: "En timme att sätta upp, och någon annan får ett ansvar hon inte bett om.",
          minutes: 60,
          when: (c) => c.flag("v24_kvar") === "kvar" && !c.knows("du", "v24_orsak"),
          resolve: () => ({
            minutes: 60,
            effects: [{ t: "set", k: "v24_beslut", v: "agare" }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "delvis",
                why: "Ägare och datum är rätt grepp, men du vet inte varför det glidit. Om orsaken är en annan än du tror, glider det igen.",
              },
            ],
            next: "V24.slut",
            log: "Du lät någon på plats äga förbättringen, med ett datum för uppföljning.",
          }),
        },
        {
          id: "agare_borta",
          label:
            "Flytta läxhjälpen till 15.45–17.30, låt Faisal äga den med en återkoppling till styrelsen varje månad",
          detail: "En timme att sätta upp, och någon annan får ett ansvar hon inte bett om.",
          minutes: 60,
          when: (c) => c.flag("v24_kvar") === "borta",
          resolve: () => ({
            minutes: 60,
            effects: [{ t: "set", k: "v24_beslut", v: "agare" }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "delvis",
                why: "Ägarskapet är tydligt, men orsaken till förbättringen finns inte längre. Nu lägger någon tid varje vecka på något som inte behövs.",
              },
            ],
            next: "V24.slut",
            log: "Du lät någon på plats äga förbättringen, med ett datum för uppföljning.",
          }),
        },
        {
          id: "avveckla",
          label: "Lägg ner läxhjälpen formellt, berätta det för föräldrarna och se över behovet igen i vår",
          detail: "Ärligt om läget, men någon har lagt år på det här, och det kan kännas som att ni ger upp.",
          minutes: 30,
          when: (c) => c.flag("v24_kvar") === "borta" && c.knows("du", "v24_orsak"),
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "set", k: "v24_beslut", v: "avveckla" }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "visat",
                why: "Orsaken finns inte längre. Att avveckla på riktigt, säga det till alla och bestämma när ni kollar att problemet inte kommit tillbaka är också ägarskap.",
              },
            ],
            next: "V24.slut",
            log: "Du avvecklade förbättringen och bestämde när ni kollar att problemet inte kommit tillbaka.",
          }),
        },
        {
          id: "avveckla_ovetande",
          label: "Lägg ner läxhjälpen formellt, berätta det för föräldrarna och se över behovet igen i vår",
          detail: "Ärligt om läget, men någon har lagt år på det här, och det kan kännas som att ni ger upp.",
          minutes: 30,
          when: (c) => c.flag("v24_kvar") === "borta" && !c.knows("du", "v24_orsak"),
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "set", k: "v24_beslut", v: "avveckla" }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "delvis",
                why: "Det blev rätt, men du visste inte att orsaken försvunnit. Hade den funnits kvar hade du tagit bort något som behövdes.",
              },
            ],
            next: "V24.slut",
            log: "Du avvecklade förbättringen och bestämde när ni kollar att problemet inte kommit tillbaka.",
          }),
        },
        {
          id: "avveckla_kvar",
          label: "Lägg ner läxhjälpen formellt, berätta det för föräldrarna och se över behovet igen i vår",
          detail: "Ärligt om läget, men någon har lagt år på det här, och det kan kännas som att ni ger upp.",
          minutes: 30,
          when: (c) => c.flag("v24_kvar") === "kvar",
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "set", k: "v24_beslut", v: "avveckla" }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "ej",
                why: "Det slutade användas av skäl som går att åtgärda, och orsaken finns kvar. Att avveckla tar bort det som fungerade.",
              },
            ],
            next: "V24.slut",
            log: "Du avvecklade förbättringen och bestämde när ni kollar att problemet inte kommit tillbaka.",
          }),
        },
        {
          id: "sjalv",
          label: "Ta själv ansvar för läxhjälpen och gå dit varje tisdag",
          detail: "Du vet att det blir gjort, och ingen annan behöver belastas. Det blir ditt, varje vecka.",
          minutes: 20,
          resolve: () => ({
            minutes: 20,
            effects: [{ t: "set", k: "v24_beslut", v: "sjalv" }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "delvis",
                why: "Det finns någon som håller i det, men det är du, och du finns inte där det görs.",
              },
            ],
            next: "V24.slut",
            log: "Du tog ansvaret själv.",
          }),
        },
      ],
    },
    {
      id: "V24.slut",
      case: "V24",
      title: "I vår",
      mode: "prov",
      cards: ["kalla_halla", "jamforelse_skarpa_justera"],
      body: (c) => [
        ...(c.flag("v24_beslut") === "agare"
          ? [
              {
                text: "Läxhjälpen har arton barn igen i vår. Faisal har ordnat så att två volontärer möter barnen vid busshållplatsen, och de går tillsammans till biblioteket.",
              },
            ]
          : []),
        ...(c.flag("v24_beslut") === "avveckla"
          ? [
              {
                text: "Läxhjälpen är nedlagd, och bidraget går till en sommarläsning. I mars frågar skolans kurator om föreningen kan starta något för barnen som går hem till tomma lägenheter.",
              },
            ]
          : []),
        ...(c.flag("v24_beslut") === "sjalv"
          ? [
              {
                text: "Du går dit varje tisdag. Tiderna är desamma, och barnen kommer fortfarande när ni plockar ihop. Mellanmålet tar ni hem.",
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

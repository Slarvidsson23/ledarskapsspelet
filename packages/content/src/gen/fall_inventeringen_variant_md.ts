// Genererad från packages/content/fall/inventeringen.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_inventeringen_variant_md: FallFil = {
  info: {
    id: "V23",
    title: "Inventeringslistan",
    arena: "naringsliv",
    ansvar: "samordnare",
    karna: "avveckla",
    uppdrag:
      "Du är lagledare. För ett år sedan infördes en daglig lista där varje avplock från reservlagret skrivs upp för hand. Nu fylls den nästan aldrig i.",
  },
  quest: undefined,
  facts: {
    v23_glider: "Listan fylldes i varje dag förra hösten. Sedan maj har den fyllts i två dagar av tio.",
    v23_orsak:
      "Sedan maj registrerar de nya handskannrarna varje avplock automatiskt, också från reservlagret. Saldot har stämt vid varje inventering sedan dess.",
    v23_dok:
      "Underlag: Beslut från lagermötet förra hösten | Varje avplock från reservlagret skrivs för hand på dagslistan, med artikelnummer, antal och signatur. ¶ Syfte: att saldot ska stämma vid inventering. ¶ Listan samlas i pärmen hos lagerchefen. ¶ Ansvarig: Henrietta Lööf, lagerchef.",
  },
  characters: {
    henrietta: {
      id: "henrietta",
      name: "Henrietta Lööf",
      role: "lagerchef",
      mandate: "Beslutar om rutinerna på lagret.",
    },
    oscar: {
      id: "oscar",
      name: "Oscar Bäck",
      role: "lagerarbetare",
      mandate: "Plockar från reservlagret varje dag. Kan inte ändra rutinen.",
    },
  },
  start: false,
  offer: {
    id: "o-V23",
    scene: "V23.start",
    kind: "prov",
    skill: "F4",
    crits: ["H1", "H2", "H3"],
    label: "Nytt prov: Inventeringslistan",
    karna: "avveckla",
  },
  scenes: [
    {
      id: "V23.start",
      case: "V23",
      title: "Tisdag",
      mode: "prov",
      setClock: 1890,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v23_dok" }],
      body: (c) => [
        {
          text: "Du är lagledare på ett grossistlager. Det är tisdag morgon, halv åtta, och de första truckarna har just börjat köra ut från godsmottagningen. Henrietta har pärmen med listorna uppslagen på skrivbordet. De senaste sidorna är nästan tomma.",
        },
        {
          text: "Hennes kontor ligger en halvtrappa upp med fönster ut mot lagret. På hyllan står tio år av inventeringspärmar i olika färger. Hon har satt en gul lapp på den senaste: ”Reservlistan?”",
        },
        {
          who: "henrietta",
          text: "”Ingen fyller i reservlistan längre. Ska vi ta tag i det, eller lägga ner den? Jag vill ha ett besked till fredag.”",
        },
        {
          who: "henrietta",
          text: "”Det var jag som drev igenom den efter differensen förra hösten. Jag vill inte att den bara dör av sig själv.”",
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
          label: "Jämför listan med saldot och inventeringarna, och fråga plockarna hur de gör",
          detail: "En timme, och ingen har klagat. Det kan se ut som att du letar efter problem.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            effects: [
              { t: "learn", who: ["du"], fact: "v23_glider" },
              { t: "set", k: "v23_kvar", v: "borta" },
            ],
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "visat",
                why: "Du tog reda på hur det faktiskt används, med både siffror och dem som gör jobbet.",
              },
            ],
            next: "V23.orsak",
            log: "Du tog reda på hur förbättringen används.",
          }),
        },
        {
          id: "lugnt",
          label: "Konstatera att ingen har klagat på saldot",
          detail: "Inga klagomål, och det finns annat som brinner. Det som fungerar ska man inte röra.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "v23_kvar", v: "borta" }],
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "ej",
                why: "Att ingen klagar är vad man ser både när något fungerar och när ingen längre använder det.",
              },
            ],
            next: "V23.orsak",
            log: "Du konstaterade att ingen klagat.",
          }),
        },
        {
          id: "paminn",
          label: "Sätt upp en påminnelse vid reservlagret om att listan gäller",
          detail: "Snabbt och synligt för alla, och det visar att ni fortfarande bryr er.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "v23_kvar", v: "borta" }],
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "delvis",
                why: "Påminnelsen kan få fart på det, men du vet inte om det används eller varför inte.",
              },
            ],
            next: "V23.orsak",
            log: "Du skickade en påminnelse.",
          }),
        },
      ],
    },
    {
      id: "V23.orsak",
      case: "V23",
      title: "Varför",
      mode: "prov",
      setClock: 2040,
      body: (c) => [
        ...(c.knows("du", "v23_glider")
          ? [
              {
                kind: "tanke" as const,
                text: "Två dagar av tio sedan maj. Samtidigt har saldot stämt vid varje inventering.",
              },
            ]
          : []),
        {
          text: "Klockan är tio, och förmiddagens plock är i full gång. Det piper från skannrar överallt, och reservlagret luktar kartong och nytt plastemballage.",
        },
        { text: "Oscar kommer ut från reservlagret med skannern i handen." },
      ],
      choices: [
        {
          id: "fraga",
          label: "Fråga Oscar varför det används mindre nu, och vänta på svaret",
          detail: "En kvart, och svaret kan handla om dig eller om saker du inte kan ändra.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "learn", who: ["du"], fact: "v23_orsak" }],
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "visat",
                why: "Du frågade någon som gör jobbet i dag innan du bestämde något. Det var så du fick veta vad som ändrats.",
              },
            ],
            next: "V23.beslut",
            log: "Du frågade Oscar varför.",
          }),
        },
        {
          id: "skarp",
          label: "Inför att den som inte fyller i listan får en anmärkning",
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
            next: "V23.beslut",
            log: "Du skärpte kravet.",
          }),
        },
        {
          id: "anta",
          label: "Utgå från att folk har slarvat och be alla skärpa sig",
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
            next: "V23.beslut",
            log: "Du antog att det var slarv.",
          }),
        },
      ],
    },
    {
      id: "V23.beslut",
      case: "V23",
      title: "Hur det blir framöver",
      mode: "prov",
      setClock: 6540,
      body: (c) => [
        ...(c.knows("du", "v23_orsak")
          ? [
              {
                who: "oscar",
                text: "”Varför ska jag skriva för hand? Skannern registrerar allt. Saldot stämmer ju.”",
              },
            ]
          : []),
        {
          text: "Det är fredag efter lunch. Henrietta har pärmen framför sig igen, stängd den här gången, och en kopp kaffe hon inte har rört.",
        },
        { text: "Henrietta vill ha ett besked." },
      ],
      choices: [
        {
          id: "agare",
          label: "Låt Oscar äga listan, med en genomgång med Henrietta första fredagen varje månad",
          detail: "En timme att sätta upp, och någon annan får ett ansvar hon inte bett om.",
          minutes: 60,
          when: (c) => c.flag("v23_kvar") === "kvar" && c.knows("du", "v23_orsak"),
          resolve: () => ({
            minutes: 60,
            effects: [{ t: "set", k: "v23_beslut", v: "agare" }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "visat",
                why: "Orsaken finns kvar, så förbättringen behövs. Någon på plats äger den nu, och det finns ett datum då ni tittar igen.",
              },
            ],
            next: "V23.slut",
            log: "Du lät någon på plats äga förbättringen, med ett datum för uppföljning.",
          }),
        },
        {
          id: "agare_ovetande",
          label: "Låt Oscar äga listan, med en genomgång med Henrietta första fredagen varje månad",
          detail: "En timme att sätta upp, och någon annan får ett ansvar hon inte bett om.",
          minutes: 60,
          when: (c) => c.flag("v23_kvar") === "kvar" && !c.knows("du", "v23_orsak"),
          resolve: () => ({
            minutes: 60,
            effects: [{ t: "set", k: "v23_beslut", v: "agare" }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "delvis",
                why: "Ägare och datum är rätt grepp, men du vet inte varför det glidit. Om orsaken är en annan än du tror, glider det igen.",
              },
            ],
            next: "V23.slut",
            log: "Du lät någon på plats äga förbättringen, med ett datum för uppföljning.",
          }),
        },
        {
          id: "agare_borta",
          label: "Låt Oscar äga listan, med en genomgång med Henrietta första fredagen varje månad",
          detail: "En timme att sätta upp, och någon annan får ett ansvar hon inte bett om.",
          minutes: 60,
          when: (c) => c.flag("v23_kvar") === "borta",
          resolve: () => ({
            minutes: 60,
            effects: [{ t: "set", k: "v23_beslut", v: "agare" }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "delvis",
                why: "Ägarskapet är tydligt, men orsaken till förbättringen finns inte längre. Nu lägger någon tid varje vecka på något som inte behövs.",
              },
            ],
            next: "V23.slut",
            log: "Du lät någon på plats äga förbättringen, med ett datum för uppföljning.",
          }),
        },
        {
          id: "avveckla",
          label: "Avveckla listan formellt, berätta det för alla och jämför saldot vid nästa inventering",
          detail: "Ärligt om läget, men någon har lagt år på det här, och det kan kännas som att ni ger upp.",
          minutes: 30,
          when: (c) => c.flag("v23_kvar") === "borta" && c.knows("du", "v23_orsak"),
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "set", k: "v23_beslut", v: "avveckla" }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "visat",
                why: "Orsaken finns inte längre. Att avveckla på riktigt, säga det till alla och bestämma när ni kollar att problemet inte kommit tillbaka är också ägarskap.",
              },
            ],
            next: "V23.slut",
            log: "Du avvecklade förbättringen och bestämde när ni kollar att problemet inte kommit tillbaka.",
          }),
        },
        {
          id: "avveckla_ovetande",
          label: "Avveckla listan formellt, berätta det för alla och jämför saldot vid nästa inventering",
          detail: "Ärligt om läget, men någon har lagt år på det här, och det kan kännas som att ni ger upp.",
          minutes: 30,
          when: (c) => c.flag("v23_kvar") === "borta" && !c.knows("du", "v23_orsak"),
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "set", k: "v23_beslut", v: "avveckla" }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "delvis",
                why: "Det blev rätt, men du visste inte att orsaken försvunnit. Hade den funnits kvar hade du tagit bort något som behövdes.",
              },
            ],
            next: "V23.slut",
            log: "Du avvecklade förbättringen och bestämde när ni kollar att problemet inte kommit tillbaka.",
          }),
        },
        {
          id: "avveckla_kvar",
          label: "Avveckla listan formellt, berätta det för alla och jämför saldot vid nästa inventering",
          detail: "Ärligt om läget, men någon har lagt år på det här, och det kan kännas som att ni ger upp.",
          minutes: 30,
          when: (c) => c.flag("v23_kvar") === "kvar",
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "set", k: "v23_beslut", v: "avveckla" }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "ej",
                why: "Det slutade användas av skäl som går att åtgärda, och orsaken finns kvar. Att avveckla tar bort det som fungerade.",
              },
            ],
            next: "V23.slut",
            log: "Du avvecklade förbättringen och bestämde när ni kollar att problemet inte kommit tillbaka.",
          }),
        },
        {
          id: "sjalv",
          label: "Ta själv ansvar för att listan fylls i, och kontrollera den varje fredag",
          detail: "Du vet att det blir gjort, och ingen annan behöver belastas. Det blir ditt, varje vecka.",
          minutes: 20,
          resolve: () => ({
            minutes: 20,
            effects: [{ t: "set", k: "v23_beslut", v: "sjalv" }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "delvis",
                why: "Det finns någon som håller i det, men det är du, och du finns inte där det görs.",
              },
            ],
            next: "V23.slut",
            log: "Du tog ansvaret själv.",
          }),
        },
      ],
    },
    {
      id: "V23.slut",
      case: "V23",
      title: "Tre månader senare",
      mode: "prov",
      cards: ["kalla_halla", "jamforelse_skarpa_justera"],
      body: (c) => [
        ...(c.flag("v23_beslut") === "agare"
          ? [
              {
                text: "Oscar fyller i listan varje dag, och den visar samma sak som skannern. Det tar en kvart om dagen som ingen använder, och i december frågar Oscar varför de håller på.",
              },
            ]
          : []),
        ...(c.flag("v23_beslut") === "avveckla"
          ? [
              {
                text: "Listan är borta, och det har ni sagt till alla. Saldot stämmer vid inventeringen i december. Plockarna har en kvart mer om dagen, och Henrietta lägger den sista pärmen i arkivet.",
              },
            ]
          : []),
        ...(c.flag("v23_beslut") === "sjalv"
          ? [
              {
                text: "Du kontrollerar listan varje fredag. Den är fortfarande nästan tom, och saldot stämmer ändå. Det tar en halvtimme av din fredag som du inte får tillbaka.",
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

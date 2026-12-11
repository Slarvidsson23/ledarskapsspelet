// Genererad från packages/content/fall/kallaren.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_kallaren: FallFil = {
  info: {
    id: "B6",
    title: "Källaren",
    arena: "forening",
    ansvar: "fortroendevald",
    karna: "overenskommelsen",
    uppdrag:
      "Du sitter i styrelsen för en bostadsrättsförening. Det läcker vatten i källaren, alla i styrelsen vet om det, och mötet håller på att ta slut.",
  },
  quest: undefined,
  facts: {
    b6_olika:
      "Rut tänker ringa rörfirman som hennes svåger har. Lennart tänker att förvaltaren ska skicka den firma föreningen har avtal med, så att försäkringen gäller.",
    dok_styrelse:
      "Underlag: Dagordning, styrelsemöte | 4. Vattnet i källaren: fuktfläck vid förråd 12 har vuxit sedan september. Två medlemmar har mejlat. ¶ Avtal: föreningen har ramavtal med en rörfirma via förvaltaren. Skador som anmäls via förvaltaren omfattas av fastighetsförsäkringen. ¶ Mötet slutar 20.30. Klockan är 20.24.",
  },
  characters: {
    lennart: {
      id: "lennart",
      name: "Lennart Kvist",
      role: "ordförande",
      mandate: "Har varit ordförande i nio år. Skriver under avtal för föreningen.",
    },
    rut: {
      id: "rut",
      name: "Rut Engström",
      role: "ledamot, ansvarar för fastigheten",
      mandate: "Har nyckel till alla utrymmen och kontakten med förvaltaren. Arbetar skift.",
    },
  },
  start: false,
  offer: {
    id: "o-B6",
    scene: "B6.start",
    kind: "prov",
    skill: "F10",
    crits: ["V1", "V2", "V3"],
    label: "Steg B, prov: Källaren",
    karna: "overenskommelsen",
  },
  scenes: [
    {
      id: "B6.start",
      case: "B6",
      title: "Punkt fyra",
      mode: "prov",
      setClock: 405864,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_styrelse" }],
      body: (c) => [
        {
          text: "Styrelsen sitter i föreningslokalen, där det luktar kaffe från en bryggare som har stått på sedan sju. På anslagstavlan sitter fortfarande inbjudan till sommarens gårdsfest.",
        },
        {
          text: "Punkt fyra har kommit sist igen. Fuktfläcken vid förråd 12 var stor som en tallrik i september. Nu är den stor som en dörr. Alla har varit nere och tittat. Alla har sagt att någon måste göra något.",
        },
        { text: "Lennart knäpper ihop sin pärm." },
        { who: "lennart", text: "”Ja, det här måste vi ta tag i. Vi hjälps åt.”" },
        {
          text: "Rut har nycklarna i fickan. Hon ska jobba natt i morgon och har redan tittat på klockan två gånger.",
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
          id: "hjalps",
          label: "”Ja, vi hjälps åt. Den som har tid tar det.”",
          detail:
            "Ingen behöver ta på sig något i kväll, och ingen blir utpekad. Det är vad som sades i september också.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F10",
                crit: "V1",
                level: "ej",
                why: "”Vi hjälps åt” och ”den som har tid” gör att ingen äger det. Fem personer vet om fläcken, och var och en kan tro att någon annan tar den.",
              },
            ],
            next: "B6.uppfoljning",
            log: "Du sa att ni hjälps åt och att den som har tid tar det.",
          }),
        },
        {
          id: "lennart",
          label:
            "”Lennart, kan du äga det här till nästa vecka, med Rut som tar kontakten med förvaltaren? Rut, går det för dig, eller gör natten det omöjligt?”",
          detail:
            "Ordföranden har mandatet att skriva under, och Rut har nycklarna och kontakten. Två namn i stället för ett, och Lennart har redan tagit de senaste tre sakerna själv.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "agare", v: "lennart_rut" }],
            observe: [
              {
                skill: "F10",
                crit: "V1",
                level: "visat",
                why: "Det finns en namngiven ägare med mandat, och den som har nycklarna och kontakten fick en uttalad roll, med en tid och en möjlighet att säga nej. Ett annat sätt än att låta Rut äga allt: tydligare mandat, men två som måste hålla ihop.",
              },
            ],
            next: "B6.uppfoljning",
            log: "Du bad Lennart äga det, med Rut som kontakt med förvaltaren.",
          }),
        },
        {
          id: "rut",
          label:
            "”Rut, du har kontakten med förvaltaren och nycklarna. Kan du äga det här till nästa vecka? Säg om natten gör det omöjligt.”",
          detail: "En minut. Rut har mest att göra av er alla, och hon kan säga nej inför styrelsen.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "agare", v: "rut" }],
            observe: [
              {
                skill: "F10",
                crit: "V1",
                level: "visat",
                why: "En namngiven person med nycklarna och kontakten fick frågan, med en tid och en möjlighet att säga nej. Nästa steg har en ägare.",
              },
            ],
            next: "B6.uppfoljning",
            log: "Du bad Rut äga det till nästa vecka.",
          }),
        },
      ],
    },
    {
      id: "B6.uppfoljning",
      case: "B6",
      title: "Hur ni vet",
      mode: "prov",
      setClock: 405867,
      body: (c) => [
        ...(c.flag("agare") === "rut"
          ? [{ text: "Rut drar ett djupt andetag och säger att hon kan ringa på torsdag, efter natten." }]
          : []),
        ...(c.flag("agare") === "lennart"
          ? [{ text: "Lennart säger att han ska se vad han kan göra." }]
          : []),
        ...(c.flag("agare") === "lennart_rut"
          ? [
              {
                text: "Lennart nickar. Rut säger att hon kan ringa förvaltaren på torsdag, efter natten, och att hon skickar Lennart det han svarar.",
              },
            ]
          : []),
        ...(!c.is("agare") ? [{ text: "Ingen säger något. Lennart har redan tagit på sig jackan." }] : []),
        { text: "Tre minuter kvar. Nästa styrelsemöte är om fem veckor." },
      ],
      choices: [
        {
          id: "nasta_mote",
          label: "”Vi tar det på nästa styrelsemöte.”",
          detail: "Det står på dagordningen, och ingen behöver göra något extra. Det är om fem veckor.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F10",
                crit: "V2",
                level: "delvis",
                why: "Det finns en tid, men fem veckor är lång tid för en fläck som växer. Ingen vet förrän då om något har hänt.",
              },
            ],
            next: "B6.samma",
            log: "Du sa att ni tar det på nästa styrelsemöte.",
          }),
        },
        {
          id: "hor_av",
          label: "”Hör av er i chatten om ni vet något.”",
          detail:
            "Inget att boka in, och chatten finns ju. Det är där mejlen från medlemmarna har legat sedan september.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F10",
                crit: "V2",
                level: "ej",
                why: "Uppföljningen lämnas öppen. Ingen vet när ni ser om det blivit gjort, eller vem som frågar.",
              },
            ],
            next: "B6.samma",
            log: "Du sa att ni hör av er i chatten.",
          }),
        },
        {
          id: "fredag",
          label:
            "”Skriv i chatten på fredag vad förvaltaren sa, så ser vi alla att det är igång. Jag frågar om inget kommit.”",
          detail:
            "Du lovar att fråga, och om Rut inte skrivit blir det du som påminner henne, en natt efter hennes nattpass.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "uppfoljning", v: true }],
            observe: [
              {
                skill: "F10",
                crit: "V2",
                level: "visat",
                why: "Uppföljningen har en tid, en plats och någon som frågar om den uteblir. Alla vet när ni ser om det blev gjort.",
              },
            ],
            next: "B6.samma",
            log: "Du bad om besked i chatten på fredag och sa att du frågar annars.",
          }),
        },
      ],
    },
    {
      id: "B6.samma",
      case: "B6",
      title: "Rörmokaren",
      mode: "prov",
      setClock: 405869,
      body: () => [
        { text: "Lennart står i dörren med jackan på." },
        { who: "lennart", text: "”Bra. Då ringer vi rörmokaren.”" },
        { text: "Rut nickar och stoppar händerna i fickorna." },
        { who: "rut", text: "”Jag har en som är snabb.”" },
        { text: "Lennart hör inte, eller så hör han men tänker på något annat. Han håller upp dörren." },
      ],
      choices: [
        {
          id: "bra",
          label: "”Perfekt. Tack för i kväll.”",
          detail: "Mötet slutar i tid, och det låter som att det är löst. Du hörde vad Rut sa.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F10",
                crit: "V3",
                level: "ej",
                why: "Ni utgår från att ni menar samma sak, trots ett tecken på motsatsen. ”Rörmokaren” och ”en som är snabb” kan vara två olika firmor.",
              },
            ],
            next: "B6.slut",
            log: "Du tackade för kvällen.",
          }),
        },
        {
          id: "alla_med",
          label: "”Är alla med på det?”",
          detail: "En sekund, och alla får chansen. Alla säger ja.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F10",
                crit: "V3",
                level: "delvis",
                why: "Du frågade, men på ett sätt där svaret alltid blir ja. Frågan visar inte vilken rörmokare var och en tänker på.",
              },
            ],
            next: "B6.slut",
            log: "Du frågade om alla var med.",
          }),
        },
        {
          id: "vilken",
          label:
            "”Vänta, så att vi menar samma: ringer Rut förvaltaren, så att avtalsfirman kommer och försäkringen gäller? Eller menar du en annan, Rut?”",
          detail:
            "Lennart får stå kvar i dörren, och Rut kan uppleva att du ifrågasätter hennes svåger inför styrelsen.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "learn", who: ["du"], fact: "b6_olika" },
              { t: "set", k: "samma_bild", v: true },
            ],
            observe: [
              {
                skill: "F10",
                crit: "V3",
                level: "visat",
                why: "Du sa med egna ord vad som har bestämts och frågade om det stämmer. Då kom det fram att Rut tänkt ringa en annan firma, utanför avtalet och försäkringen.",
              },
            ],
            next: "B6.slut",
            log: "Du stämde av vilken rörmokare ni menade.",
          }),
        },
      ],
    },
    {
      id: "B6.slut",
      case: "B6",
      title: "Tre veckor senare",
      mode: "prov",
      setClock: 436020,
      cards: ["kalla_overenskommelse", "jamforelse_ja_samma"],
      body: (c) => [
        ...(c.is("samma_bild")
          ? [
              {
                text: "Avtalsfirman har bytt en skarv i taket över förråd 12. Fläcken har torkat till en ljus kant. Försäkringen tog kostnaden, utom självrisken.",
              },
            ]
          : []),
        ...(!c.is("samma_bild") && c.flag("agare") === "rut"
          ? [
              {
                text: "Ruts svåger har bytt skarven. Det gick fort. När förvaltaren får fakturan svarar han att försäkringen inte gäller för arbete utanför avtalet.",
              },
            ]
          : []),
        ...(!c.is("samma_bild") && c.flag("agare") === "lennart"
          ? [
              {
                text: "Lennart har mejlat förvaltaren och Rut har ringt sin svåger, samma dag. Två firmor står i källaren samtidigt och tittar på varandra.",
              },
            ]
          : []),
        ...(!c.is("samma_bild") && c.flag("agare") === "lennart_rut"
          ? [
              {
                text: "Rut har ringt förvaltaren och Lennart har bett sin bekanta rörmokare titta, samma dag. Förvaltaren hör av sig till Lennart och frågar vem som egentligen beställer.",
              },
            ]
          : []),
        ...(!c.is("samma_bild") && !c.is("agare")
          ? [
              {
                text: "Fläcken når nu förråd 13. I chatten har två ledamöter skrivit att de trodde att någon annan hade ringt.",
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

// Genererad från packages/content/fall/malvakten.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_malvakten: FallFil = {
  info: {
    id: "A9",
    title: "Målvakten som slutade kasta sig",
    arena: "idrott",
    ansvar: "fortroendevald",
    uppdrag:
      "Du är assisterande tränare för ett fotbollslag med 14-åringar. Lagets målvakt har slutat kasta sig på träningarna, och huvudtränaren tror att han tappat lusten.",
  },
  quest: undefined,
  facts: {
    a9_underlaget:
      "I träningsdagboken kastar sig Melvin som vanligt på gräsplanen, men inte på konstgräset. På anmälningsblanketten har en förälder skrivit: ”Ont i knäna ibland, växtvärk.”",
    dok_traning:
      "Underlag: Lagets träningsdagbok och anmälningar | Tisdag (konstgräs): Melvin kastar sig inte, släpper in 9 av 10 skott vid stolparna. ¶ Torsdag (gräs): ”Bra pass, M i mål.” ¶ Tisdag (konstgräs): som förra tisdagen. ¶ Anmälningsblanketten, hösten: se förälderns kommentar.",
  },
  characters: {
    melvin: {
      id: "melvin",
      name: "Melvin Sjöberg",
      role: "målvakt, 14 år",
      mandate: "Har stått i mål sedan han var nio. Har vuxit tio centimeter sedan i somras.",
    },
    ruth: {
      id: "ruth",
      name: "Ruth Ekström",
      role: "huvudtränare",
      mandate: "Tar ut laget och lägger upp träningarna.",
    },
  },
  start: true,
  offer: {
    id: "o-A9",
    scene: "A9.start",
    kind: "ovning",
    skill: "F5",
    crits: ["O1", "O2", "O3"],
    label: "Steg A, övning: Målvakten som slutade kasta sig",
  },
  scenes: [
    {
      id: "A9.start",
      case: "A9",
      title: "Efter träningen",
      mode: "ovning",
      setClock: 375570,
      freshCase: true,
      cards: ["kalla_attribution"],
      hint: "Vad har du faktiskt sett, och vad har du lagt till?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_traning" }],
      body: () => [
        {
          text: "Strålkastarna surrar över konstgräset, och någon har glömt en kon vid straffpunkten. Spelarna går mot omklädningsrummet i klungor. Melvin går sist, med handskarna i ena handen.",
        },
        { text: "Ruth samlar ihop västarna." },
        {
          who: "ruth",
          text: "”Han kastar sig inte längre. Inte en enda gång i kväll. Jag tror han har tappat lusten. Vad tycker du? Ska vi pröva Elias i mål på lördag?”",
        },
        {
          text: "Du såg samma sak. Melvin stod upp, sträckte ut armarna och lät bollarna gå förbi vid stolparna.",
        },
      ],
      choices: [
        {
          id: "lusten",
          label: "”Det har jag också tänkt. Lusten verkar ha gått ur honom lite.”",
          detail: "Det är ärligt och det är vad det såg ut som. Ruth får stöd för ett beslut om lördagen.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "bild", v: "motiv" }],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "ej",
                why: "Du gav Ruth ett motiv: att han inte vill. Det du faktiskt såg var att han inte kastade sig. Viljan lade du till, och den kan kosta honom platsen.",
              },
            ],
            next: "A9.forklaringar",
            log: "Du sa att Melvin inte verkar vilja längre.",
          }),
        },
        {
          id: "trott",
          label: "”Han är nog bara trött, det är mycket skola nu.”",
          detail: "Vänligt, och det skyddar Melvin. Det är fortfarande en gissning om varför.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "bild", v: "vanlig" }],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "delvis",
                why: "Du skyddar honom, men lägger själv till en förklaring. Också en vänlig gissning styr vad Ruth gör på lördag.",
              },
            ],
            next: "A9.forklaringar",
            log: "Du sa att Melvin nog är trött.",
          }),
        },
        {
          id: "beskriv",
          label: "”Han kastade sig inte i kväll, och inte förra tisdagen heller. Varför vet vi inte.”",
          detail:
            "Exakt, och Ruth ville ha ett ja eller nej om lördagen. Hon tittar på dig som om du inte svarat.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "bild", v: "oppen" }],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "visat",
                why: "Du beskrev vad ni sett, och när, och sa att orsaken är okänd. Det lämnar plats för fler förklaringar innan ni bestämmer något om lördagen.",
              },
            ],
            next: "A9.forklaringar",
            log: "Du beskrev vad ni sett, utan att gissa varför.",
          }),
        },
      ],
    },
    {
      id: "A9.forklaringar",
      case: "A9",
      title: "Onsdag",
      mode: "ovning",
      setClock: 376920,
      hint: "Går någon förklaring att kontrollera?",
      body: (c) => [
        ...(c.flag("bild") === "motiv" ? [{ text: "Ruth sa att hon pratar med Elias på torsdag." }] : []),
        ...(c.flag("bild") === "vanlig" ? [{ text: "Ruth sa att ni får se på torsdag." }] : []),
        ...(c.flag("bild") === "oppen"
          ? [{ text: "Ruth sa att hon inte har tid att vänta för länge. Lördag är seriefinal." }]
          : []),
        {
          text: "Du har lagets träningsdagbok och anmälningarna i telefonen. Torsdagens träning är på gräsplanen.",
        },
      ],
      choices: [
        {
          id: "prata",
          label:
            "Skicka ett peppande meddelande till Melvin: du tror på honom, och på lördag får han visa vad han kan",
          detail: "Två minuter, och det är vänligt. Det bygger på att det handlar om vilja.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F5",
                crit: "O2",
                level: "ej",
                why: "Meddelandet bygger på en förklaring, att han inte anstränger sig. Du prövade inte om det stämmer innan du agerade.",
              },
            ],
            next: "A9.nytt",
            log: "Du skrev ett peppande meddelande till Melvin.",
          }),
        },
        {
          id: "forald",
          label: "Fråga en annan förälder vad de har hört om Melvin",
          detail: "Fem minuter. Föräldrarna pratar med varandra. Det blir ett samtal om Melvin utan Melvin.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F5",
                crit: "O2",
                level: "delvis",
                why: "Du sökte en annan bild, men frågade efter en tolkning, inte efter något som går att kontrollera.",
              },
            ],
            next: "A9.nytt",
            log: "Du frågade en förälder om Melvin.",
          }),
        },
        {
          id: "kolla",
          label:
            "Skriv upp tre möjliga förklaringar och kontrollera den som går: när kastar han sig, och står det något på anmälan?",
          detail:
            "En kvart med dagboken och blanketterna. Det känns som för mycket för en fråga om lördagens målvakt.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "learn", who: ["du"], fact: "a9_underlaget" }],
            observe: [
              {
                skill: "F5",
                crit: "O2",
                level: "visat",
                why: "Du prövade fler förklaringar och kontrollerade den som gick: han kastar sig på gräs men inte på konstgräs, och en förälder har skrivit om ont i knäna.",
              },
            ],
            next: "A9.nytt",
            log: "Du gick igenom dagboken och anmälan.",
          }),
        },
      ],
    },
    {
      id: "A9.nytt",
      case: "A9",
      title: "Torsdag",
      mode: "ovning",
      setClock: 378460,
      hint: "Vad säger det nya om bilden du hade?",
      body: (c) => [
        ...(c.knows("du", "a9_underlaget")
          ? [{ kind: "tanke" as const, text: "Gräs: kastar sig. Konstgräs: inte. ”Ont i knäna ibland.”" }]
          : []),
        {
          text: "På gräsplanen kastar sig Melvin som förr. Efter träningen hör du honom säga till lagets fysioterapeut, en förälder som är sjukgymnast, att knäna gör ont när han landar på konstgräset. Han säger att han inte sagt något för att han är rädd att förlora platsen.",
        },
        { text: "Ruth har hört det också. Hon står med västarna i famnen." },
        { who: "ruth", text: "”Han skulle ha sagt till. Man berättar sånt för tränaren.”" },
      ],
      choices: [
        {
          id: "sagt",
          label: "Håll med Ruth om att han borde ha sagt till, och föreslå att ni pratar med honom om det",
          detail: "Det stämmer, och det är lättare än att gå emot huvudtränaren.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F5",
                crit: "O3",
                level: "ej",
                why: "Det nya säger att det gör ont, och att han var rädd för just det som höll på att hända. Du höll fast vid den del av den första bilden som nu är det minsta i saken.",
              },
            ],
            next: "A9.slut",
            log: "Du höll med Ruth om att han borde ha sagt till.",
          }),
        },
        {
          id: "skona",
          label: "Föreslå att ni låter Melvin stå i mål på lördag och inte pratar mer om det",
          detail: "Det skonar honom. Lördagens final är på konstgräs.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F5",
                crit: "O3",
                level: "delvis",
                why: "Du ändrade bilden av Melvin, men lade ner frågan i stället för att se vad den nya uppgiften betyder: att han har ont på just det underlag där finalen spelas.",
              },
            ],
            next: "A9.slut",
            log: "Du föreslog att Melvin står i mål och att ni inte pratar mer om det.",
          }),
        },
        {
          id: "uppdatera",
          label:
            "Säg vad som är nytt: det är knäna, inte viljan. Föreslå att fysioterapeuten tittar på honom före lördag, att ni pratar med hans föräldrar, och att han får veta att platsen inte hänger på det",
          detail:
            "Har du sagt något annat i tisdags får du ta tillbaka det inför Ruth. Lördagens målvaktsfråga är inte löst.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "uppdaterat", v: true }],
            observe: [
              {
                skill: "F5",
                crit: "O3",
                level: "visat",
                why: "Du ändrade din bedömning när ny information kom, sa det till den som bar din första bild, och såg vad det betyder för Melvin.",
              },
            ],
            next: "A9.slut",
            log: "Du sa vad som var nytt och föreslog vad ni gör.",
          }),
        },
      ],
    },
    {
      id: "A9.slut",
      case: "A9",
      title: "Lördag",
      mode: "ovning",
      setClock: 380940,
      cards: ["kalla_attribution"],
      body: (c) => [
        ...(c.is("uppdaterat")
          ? [
              {
                text: "Elias står i mål i finalen. Melvin står bredvid Ruth vid sidlinjen med ett tejpat knä och ropar till försvaret i nittio minuter. Efter matchen säger han att han ska till en fysioterapeut på måndag, och att han vill tillbaka i mål.",
              },
            ]
          : []),
        ...(!c.is("uppdaterat")
          ? [
              {
                text: "Melvin står i mål i finalen. Han kastar sig en gång, i andra halvlek, och går sedan haltande av planen.",
              },
            ]
          : []),
        {
          kind: "tanke" as const,
          text: "Övningen är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.",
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

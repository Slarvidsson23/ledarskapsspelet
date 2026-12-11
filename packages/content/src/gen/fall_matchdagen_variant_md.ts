// Genererad från packages/content/fall/matchdagen.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_matchdagen_variant_md: FallFil = {
  info: {
    id: "V9",
    title: "Matchdagen",
    arena: "idrott",
    ansvar: "samordnare",
    karna: "rutin",
    uppdrag:
      "Du samordnar föreningens matchdagar. Kanslichefen Sanna vill ha ett förslag på en rutin till tränarmötet.",
  },
  quest: undefined,
  facts: {
    v9_monster:
      "Tre gånger den senaste månaden saknades sjukvårdsväskan vid en match. Alla tre gångerna var en söndagsmorgon, när föräldrar är matchvärdar.",
    v9_franvaro: "Matchvärdarna är aldrig med på tränarmötena.",
    v9_dok:
      "Underlag: Händelserapport, söndag | 09.40 Match P10, hall 2: spelare träffad i ögat av boll. ¶ Sjukvårdsväskan fanns inte i förrådet. Kylpåse hämtades från kiosken efter tio minuter. ¶ Matchvärd: förälder (Peter Nyström). ¶ Tränarmöte torsdag om tio dagar. Kanslichef: Sanna Holmberg.",
  },
  characters: {
    sanna: {
      id: "sanna",
      name: "Sanna Holmberg",
      role: "kanslichef",
      mandate: "Beslutar om rutiner för hallen och materialet. Tränarmötet är om tio dagar.",
    },
    peter: {
      id: "peter",
      name: "Peter Nyström",
      role: "förälder och matchvärd på söndagar",
      mandate: "Är matchvärd två söndagar i månaden. Har aldrig varit på ett tränarmöte.",
    },
  },
  start: false,
  offer: {
    id: "o-V9",
    scene: "V9.start",
    kind: "prov",
    skill: "F3",
    crits: ["U1", "U2", "U3"],
    label: "Nytt prov: Matchdagen",
    karna: "rutin",
  },
  scenes: [
    {
      id: "V9.start",
      case: "V9",
      title: "Måndag eftermiddag",
      mode: "prov",
      setClock: 1000,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v9_dok" }],
      body: (c) => [
        {
          text: "Du samordnar matchdagarna i en innebandyförening. Det är måndag eftermiddag, och du sitter på kansliet med en kopp kaffe när Sanna kommer in med sjukvårdsväskans checklista i handen.",
        },
        {
          text: "Kansliet ligger bakom läktaren, och genom väggen hör du en grupp tioåringar träna skott. Det luktar plast från de nya klubborna som står inplastade i hörnet.",
        },
        {
          who: "sanna",
          text: "”Sjukvårdsväskan saknades igen i går. Kan du ta fram en rutin till tränarmötet?”",
        },
        {
          who: "sanna",
          text: "”En pojke i P10 fick en boll i ögat, och det fanns inga kylpåsar. Hans mamma var inte glad. Det var hon med rätta inte.”",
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
          id: "monster",
          label: "Gå igenom matchrapporterna för den senaste månaden",
          detail: "Kostar en eftermiddag. Den tiden tas från något annat, och ingen har bett dig om det.",
          minutes: 120,
          resolve: () => ({
            minutes: 120,
            effects: [{ t: "learn", who: ["du"], fact: "v9_monster" }],
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "visat",
                why: "Du undersökte om det hänt förut och hittade mönstret. Det är mönstret, inte det senaste fallet, som rutinen ska ändra.",
              },
            ],
            next: "V9.forslag",
            log: "Du undersökte om det hänt förut.",
          }),
        },
        {
          id: "senaste",
          label: "Fråga gårdagens matchvärd vad som hände",
          detail: "Tio minuter. Den som var där vet bäst, och det är bättre att fråga medan hon minns.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "delvis",
                why: "Du får veta vad som hände senast, men inte om det har hänt förut eller när.",
              },
            ],
            next: "V9.forslag",
            log: "Du frågade om det senaste tillfället.",
          }),
        },
        {
          id: "lapp",
          label: "Sätt upp en lapp på förrådsdörren: ”Glöm inte sjukvårdsväskan!”",
          detail: "Fem minuter, och alla ser redan i dag att det tas på allvar.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "ej",
                why: "Påminnelsen svarar på det senaste fallet. Den säger inget om varför det händer, och därför inte om den hjälper.",
              },
            ],
            next: "V9.forslag",
            log: "Du satte upp en påminnelse.",
          }),
        },
      ],
    },
    {
      id: "V9.forslag",
      case: "V9",
      title: "Förslaget",
      mode: "prov",
      setClock: 5400,
      avgor:
        "Nästa match är på söndag, före tränarmötet, och det är barn som får bollar i ögat. Då behövs en tillfällig lösning till söndag, och rutinen tas fram med matchvärdarna efteråt.",
      body: (c) => [
        ...(c.knows("du", "v9_monster")
          ? [
              {
                kind: "tanke" as const,
                text: "Det händer alltid söndag morgon, när föräldrar är matchvärdar. Ingen matchvärd är någonsin med på tränarmötena.",
              },
            ]
          : []),
        {
          text: "Det är torsdag kväll, och du sitter kvar i kansliet efter träningarna. Hallen är tom och lamporna släcks en efter en. På skrivbordet ligger dina anteckningar och en lapp från Sanna: ”Till tränarmötet?”",
        },
        {
          text: "Nästa match är på söndag, och tränarmötet är om tio dagar. Det kommer att vara föräldrar som är matchvärdar igen.",
        },
        { text: "Sanna vill ha förslaget till tränarmötet." },
      ],
      choices: [
        {
          id: "med",
          label:
            "Ta fram förslaget med Peter och en annan matchvärd på söndagens match, och visa Sanna innan tränarmötet. Förslaget: en rad för sjukvårdsväskan i matchvärdens nyckelkvittens, och en uppföljning efter fyra söndagar.",
          detail: "Kostar en söndagsmorgon för dig. Förslaget blir klart senare än det annars hade blivit.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [
              { t: "learn", who: ["du"], fact: "v9_franvaro" },
              { t: "set", k: "v9_bra", v: true },
            ],
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "visat",
                why: "De som ska använda rutinen formade den, på en tid när de kunde vara med, och Sanna såg den innan beslutet.",
              },
              {
                skill: "F3",
                crit: "U3",
                level: "delvis",
                why: "Rutinen är rätt byggd, men den gäller först efter tränarmötet. Till dess kan det hända igen, och ingen har gjort något åt det.",
              },
            ],
            next: "V9.slut",
            log: "Du tog fram förslaget med matchvärdarna och visade Sanna.",
          }),
        },
        {
          id: "tillfallig",
          label:
            "Ställ själv sjukvårdsväskan i matchvärdens nyckelskåp på lördag, tills vidare, och ta fram rutinen med matchvärdarna efteråt",
          detail:
            "Kostar dig en tur till hallen på lördag, varje vecka tills rutinen finns. Den riktiga rutinen blir klar senare, och någon måste komma ihåg att ta bort det tillfälliga.",
          minutes: 20,
          resolve: () => ({
            minutes: 20,
            effects: [
              { t: "set", k: "v9_bra", v: true },
              { t: "set", k: "v9_tillfallig", v: true },
            ],
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "visat",
                why: "De som ska använda rutinen formar den, och Sanna, som har mandatet, beslutar om det tillfälliga.",
              },
              {
                skill: "F3",
                crit: "U3",
                level: "visat",
                why: "Risken finns redan innan tränarmötet. En liten tillfällig åtgärd nu, och en rutin med dem som berörs sedan, står i proportion till det som kan hända.",
              },
            ],
            next: "V9.slut",
            log: "Du ordnade en tillfällig lösning och tog fram rutinen med matchvärdarna efteråt.",
          }),
        },
        {
          id: "forum",
          label: "Lägg fram ett förslag på tränarmötet och låt alla tycka till där",
          detail: "Inget extra arbete, och alla får chansen att påverka i samma rum.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "delvis",
                why: "Alla som är där kan tycka till, men matchvärdarna är aldrig med på tränarmötet. De som ska använda rutinen är inte med.",
              },
              {
                skill: "F3",
                crit: "U3",
                level: "delvis",
                why: "Förslaget kan bli bra, men det finns ingen bestämd uppföljning.",
              },
            ],
            next: "V9.slut",
            log: "Du lade fram förslaget på tränarmötet.",
          }),
        },
        {
          id: "tung",
          label: "Skriv en matchvärdspärm på tjugo sidor och be Sanna besluta den",
          detail: "Kostar två kvällar av din tid. Den täcker allt som kan gå fel och klarar en granskning.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "ej",
                why: "Sanna kan besluta, men ingen av matchvärdarna har varit med, och det är de som ska följa rutinen.",
              },
              {
                skill: "F3",
                crit: "U3",
                level: "ej",
                why: "Rutinen är för tung för det enda tillfälle där problemet uppstår, och det finns ingen uppföljning.",
              },
            ],
            next: "V9.slut",
            log: "Du skrev en utförlig rutin och bad Sanna besluta den.",
          }),
        },
      ],
    },
    {
      id: "V9.slut",
      case: "V9",
      title: "Fyra söndagar senare",
      mode: "prov",
      cards: ["kalla_rutiner", "jamforelse_snabbt_forankrat"],
      body: (c) => [
        ...(c.is("v9_tillfallig")
          ? [
              {
                text: "Sjukvårdsväskan har stått i nyckelskåpet varje söndag. På tränarmötet lägger Peter fram matchvärdarnas förslag, och du slutar åka till hallen på lördagarna.",
              },
            ]
          : []),
        ...(c.is("v9_bra") && !c.is("v9_tillfallig")
          ? [
              {
                text: "Sjukvårdsväskan har funnits på plats alla fyra söndagarna. Peter har satt en egen lapp på förrådsdörren med en bild av väskan, och de andra matchvärdarna har börjat skicka en tumme upp i chatten när den är på plats.",
              },
            ]
          : []),
        ...(!c.is("v9_bra")
          ? [
              {
                text: "Sjukvårdsväskan saknades igen förra söndagen. Den här gången var det ingen som behövde den, men Sanna har slutat fråga.",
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

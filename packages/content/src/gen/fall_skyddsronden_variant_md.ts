// Genererad från packages/content/fall/skyddsronden.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_skyddsronden_variant_md: FallFil = {
  info: {
    id: "V7",
    title: "Skyddsronden",
    arena: "naringsliv",
    ansvar: "fortroendevald",
    karna: "rutin",
    uppdrag:
      "Du är skyddsombud på lagret. Platschefen Kim vill ha ett förslag på en rutin till nästa skyddsrond.",
  },
  quest: undefined,
  facts: {
    v7_monster:
      "Tre tillbud med backande truckar den senaste månaden, alla vid skiftbytet klockan sex på morgonen när gången är full av folk.",
    v7_franvaro: "Morgonskiftet är aldrig med på skyddsronderna, som hålls klockan tio.",
    v7_dok:
      "Underlag: Tillbudsrapport, tisdag | 06.04 Gång C: truck backar ut från hyllgång, gående plockare tvingas kliva åt sidan. Ingen skadad. ¶ Rapporterad av: Dragan Ilić, morgonskiftet. ¶ Skyddsrond om två veckor, torsdag 10.00. Platschef: Kim Larsson.",
  },
  characters: {
    kim: {
      id: "kim",
      name: "Kim Larsson",
      role: "platschef",
      mandate: "Beslutar om rutiner på lagret. Skyddsronden är om två veckor.",
    },
    dragan: {
      id: "dragan",
      name: "Dragan Ilić",
      role: "truckförare på morgonskiftet",
      mandate: "Har kört truck i tolv år. Arbetar 05.30–14.00 och har aldrig varit med på en skyddsrond.",
    },
  },
  start: false,
  offer: {
    id: "o-V7",
    scene: "V7.start",
    kind: "prov",
    skill: "F3",
    crits: ["U1", "U2", "U3"],
    label: "Nytt prov: Skyddsronden",
    karna: "rutin",
  },
  scenes: [
    {
      id: "V7.start",
      case: "V7",
      title: "Tisdag förmiddag",
      mode: "prov",
      setClock: 2060,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v7_dok" }],
      body: (c) => [
        {
          text: "Du är skyddsombud på ett centrallager. Det är tisdag förmiddag, och du har just gått förbi lastzonen när Kim vinkar in dig på sitt kontor.",
        },
        {
          text: "Kontoret har ett stort fönster ut mot lagret, och du ser truckarna röra sig mellan hyllorna som i ett akvarium. På Kims skrivbord ligger morgonens tillbudsrapport, fortfarande varm från skrivaren.",
        },
        {
          who: "kim",
          text: "”Det var ett tillbud med en truck igen i morse. Kan du ta fram en rutin till skyddsronden?”",
        },
        {
          who: "kim",
          text: "”Ingen kom till skada. Men jag har en känsla av att vi har tur, och det är inte en rutin.”",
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
          label: "Gå igenom tillbudsrapporterna för den senaste månaden",
          detail: "Kostar en förmiddag. Den tiden tas från något annat, och ingen har bett dig om det.",
          minutes: 120,
          resolve: () => ({
            minutes: 120,
            effects: [{ t: "learn", who: ["du"], fact: "v7_monster" }],
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "visat",
                why: "Du undersökte om det hänt förut och hittade mönstret. Det är mönstret, inte det senaste fallet, som rutinen ska ändra.",
              },
            ],
            next: "V7.forslag",
            log: "Du undersökte om det hänt förut.",
          }),
        },
        {
          id: "senaste",
          label: "Fråga föraren som var inblandad i morse vad som hände",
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
            next: "V7.forslag",
            log: "Du frågade om det senaste tillfället.",
          }),
        },
        {
          id: "lapp",
          label: "Sätt upp en skylt i gången: ”Se upp för truckar!”",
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
            next: "V7.forslag",
            log: "Du satte upp en påminnelse.",
          }),
        },
      ],
    },
    {
      id: "V7.forslag",
      case: "V7",
      title: "Förslaget",
      mode: "prov",
      setClock: 15240,
      avgor:
        "Det kan hända varje morgon klockan sex, och skyddsronden är om två veckor. Då behövs en tillfällig åtgärd redan i morgon, och rutinen tas fram med morgonskiftet efteråt.",
      body: (c) => [
        ...(c.knows("du", "v7_monster")
          ? [
              {
                kind: "tanke" as const,
                text: "Det händer alltid vid skiftbytet klockan sex. Ingen från morgonskiftet är någonsin med på skyddsronderna.",
              },
            ]
          : []),
        {
          text: "Det är torsdag eftermiddag, en vecka senare. Du sitter i personalrummet med en kopp kaffe och ett utkast i telefonen. Genom fönstret ser du eftermiddagsskiftet byta pall i gång C.",
        },
        {
          text: "Varje morgon klockan sex backar truckarna i samma gång, och skyddsronden är om två veckor. Det har varit nära tre gånger på en månad.",
        },
        { text: "Kim vill ha förslaget till skyddsronden." },
      ],
      choices: [
        {
          id: "med",
          label:
            "Ta fram förslaget med Dragan och en till från morgonskiftet, klockan sex när de är på plats, och visa Kim innan ronden. Förslaget: inga truckar i gången mellan 05.55 och 06.10, och en uppföljning om en månad.",
          detail:
            "Kostar en tidig morgon för dig, och Kim behöver godkänna att truckarna står still en kvart. Förslaget blir klart senare än det annars hade blivit.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [
              { t: "learn", who: ["du"], fact: "v7_franvaro" },
              { t: "set", k: "v7_bra", v: true },
            ],
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "visat",
                why: "De som ska använda rutinen formade den, på en tid när de kunde vara med, och Kim såg den innan beslutet.",
              },
              {
                skill: "F3",
                crit: "U3",
                level: "delvis",
                why: "Rutinen är rätt byggd, men den gäller först efter skyddsronden. Till dess kan det hända igen, och ingen har gjort något åt det.",
              },
            ],
            next: "V7.slut",
            log: "Du tog fram förslaget med morgonskiftet och visade Kim.",
          }),
        },
        {
          id: "tillfallig",
          label:
            "Be Kim att redan i morgon stänga gången för truckar mellan 05.55 och 06.10 tills vidare, och ta fram rutinen med morgonskiftet till ronden",
          detail:
            "Kostar Kim ett beslut i dag, och truckförarna får vänta en kvart varje morgon. Den riktiga rutinen blir klar senare, och någon måste komma ihåg att ta bort det tillfälliga.",
          minutes: 20,
          resolve: () => ({
            minutes: 20,
            effects: [
              { t: "set", k: "v7_bra", v: true },
              { t: "set", k: "v7_tillfallig", v: true },
            ],
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "visat",
                why: "De som ska använda rutinen formar den, och Kim, som har mandatet, beslutar om det tillfälliga.",
              },
              {
                skill: "F3",
                crit: "U3",
                level: "visat",
                why: "Risken finns redan innan skyddsronden. En liten tillfällig åtgärd nu, och en rutin med dem som berörs sedan, står i proportion till det som kan hända.",
              },
            ],
            next: "V7.slut",
            log: "Du ordnade en tillfällig lösning och tog fram rutinen med morgonskiftet efteråt.",
          }),
        },
        {
          id: "forum",
          label: "Lägg fram ett förslag på skyddsronden och låt alla tycka till där",
          detail: "Inget extra arbete, och alla får chansen att påverka i samma rum.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "delvis",
                why: "Alla som är där kan tycka till, men morgonskiftet är aldrig med på skyddsronden. De som ska använda rutinen är inte med.",
              },
              {
                skill: "F3",
                crit: "U3",
                level: "delvis",
                why: "Förslaget kan bli bra, men det finns ingen bestämd uppföljning.",
              },
            ],
            next: "V7.slut",
            log: "Du lade fram förslaget på skyddsronden.",
          }),
        },
        {
          id: "tung",
          label: "Skriv en rutin på fyra sidor för all truckkörning och be Kim besluta den",
          detail: "Kostar en dag av din tid. Den täcker allt som kan gå fel och klarar en granskning.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "ej",
                why: "Kim kan besluta, men ingen av morgonskiftet har varit med, och det är de som ska följa rutinen.",
              },
              {
                skill: "F3",
                crit: "U3",
                level: "ej",
                why: "Rutinen är för tung för det enda tillfälle där problemet uppstår, och det finns ingen uppföljning.",
              },
            ],
            next: "V7.slut",
            log: "Du skrev en utförlig rutin och bad Kim besluta den.",
          }),
        },
      ],
    },
    {
      id: "V7.slut",
      case: "V7",
      title: "En månad senare",
      mode: "prov",
      cards: ["kalla_rutiner", "jamforelse_snabbt_forankrat"],
      body: (c) => [
        ...(c.is("v7_tillfallig")
          ? [
              {
                text: "Gången är stängd mellan 05.55 och 06.10 från fredagen. Inga tillbud på två veckor. På skyddsronden lägger Dragan fram rutinen som morgonskiftet tagit fram, och den tillfälliga skylten byts mot en fast.",
              },
            ]
          : []),
        ...(c.is("v7_bra") && !c.is("v7_tillfallig")
          ? [
              {
                text: "Tillbudsrapporten för månaden visar inga backande truckar vid skiftbytet. Dragan har börjat stanna kvar efter sitt pass varannan tisdag och gå igenom gångarna med eftermiddagsskiftet.",
              },
            ]
          : []),
        ...(!c.is("v7_bra")
          ? [
              {
                text: "Tillbudsrapporten för månaden ser ungefär ut som förra. Kim läser den och lägger den i pärmen utan att säga något.",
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

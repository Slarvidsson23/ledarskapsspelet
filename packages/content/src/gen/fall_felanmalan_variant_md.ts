// Genererad från packages/content/fall/felanmalan.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_felanmalan_variant_md: FallFil = {
  info: {
    id: "V8",
    title: "Felanmälningarna",
    arena: "forening",
    ansvar: "fortroendevald",
    karna: "rutin",
    uppdrag:
      "Du är ledamot i styrelsen. Ordföranden Gun vill ha ett förslag på hur felanmälningar ska tas om hand.",
  },
  quest: undefined,
  facts: {
    v8_monster:
      "Fyra felanmälningar det senaste året blev liggande i mer än en månad. Alla fyra kom in under fastighetsskötarens semester.",
    v8_franvaro: "De som felanmäler är nästan aldrig med på styrelsemötena.",
    v8_dok:
      "Underlag: Felanmälan, hus B | 12 juli: Porten går inte i lås, den slår upp i blåsten. (Tove Berglund, B 4) ¶ 3 augusti: Påminnelse. Porten fortfarande trasig. (Tove Berglund) ¶ 19 augusti: Åtgärdad av fastighetsskötaren. ¶ Styrelsemöte om tre veckor. Ordförande: Gun Wallin.",
  },
  characters: {
    gun: {
      id: "gun",
      name: "Gun Wallin",
      role: "ordförande i bostadsrättsföreningen",
      mandate: "Leder styrelsen, som beslutar om föreningens rutiner. Nästa styrelsemöte är om tre veckor.",
    },
    tove: {
      id: "tove",
      name: "Tove Berglund",
      role: "medlem, felanmälde en trasig port i juli",
      mandate: "Felanmäler ofta. Har aldrig varit på ett styrelsemöte eller en stämma.",
    },
  },
  start: false,
  offer: {
    id: "o-V8",
    scene: "V8.start",
    kind: "prov",
    skill: "F3",
    crits: ["U1", "U2", "U3"],
    label: "Nytt prov: Felanmälningarna",
    karna: "rutin",
  },
  scenes: [
    {
      id: "V8.start",
      case: "V8",
      title: "Måndag kväll",
      mode: "prov",
      setClock: 1170,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v8_dok" }],
      body: (c) => [
        {
          text: "Du sitter i styrelsen för en bostadsrättsförening med tre hus och sextio lägenheter. Det är måndag kväll, och du har just kommit hem när Gun knackar på. Hon bor två trappor upp och knackar hellre än ringer.",
        },
        {
          text: "Hon står kvar i trapphuset med en plastficka under armen. Bakom henne surrar ventilationen, och någon har satt upp en lapp på anslagstavlan om en borttappad nyckelknippa.",
        },
        {
          who: "gun",
          text: "”Porten i hus B stod trasig i fem veckor i somras. Kan du ta fram ett förslag till styrelsemötet?”",
        },
        {
          who: "gun",
          text: "”Jag fick tre arga mejl om den. Jag vill inte behöva svara samma sak nästa sommar. Du är bra på sådant här.”",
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
          label: "Gå igenom årets felanmälningar och när de åtgärdades",
          detail: "Kostar en kväll. Den tiden tas från något annat, och ingen har bett dig om det.",
          minutes: 120,
          resolve: () => ({
            minutes: 120,
            effects: [{ t: "learn", who: ["du"], fact: "v8_monster" }],
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "visat",
                why: "Du undersökte om det hänt förut och hittade mönstret. Det är mönstret, inte det senaste fallet, som rutinen ska ändra.",
              },
            ],
            next: "V8.forslag",
            log: "Du undersökte om det hänt förut.",
          }),
        },
        {
          id: "senaste",
          label: "Fråga fastighetsskötaren vad som hände med porten",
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
            next: "V8.forslag",
            log: "Du frågade om det senaste tillfället.",
          }),
        },
        {
          id: "lapp",
          label: "Skriv i nyhetsbrevet: ”Glöm inte att felanmäla!”",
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
            next: "V8.forslag",
            log: "Du satte upp en påminnelse.",
          }),
        },
      ],
    },
    {
      id: "V8.forslag",
      case: "V8",
      title: "Förslaget",
      mode: "prov",
      setClock: 24180,
      avgor:
        "Det händer bara under semestern i juli, och styrelsemötet är om tre veckor. Ingenting kan hända innan rutinen beslutas, så den förankrade rutinen räcker.",
      body: (c) => [
        ...(c.knows("du", "v8_monster")
          ? [
              {
                kind: "tanke" as const,
                text: "Det händer alltid under fastighetsskötarens semester. De som felanmäler är aldrig med på styrelsemötena.",
              },
            ]
          : []),
        {
          text: "Det är onsdag kväll. Du har ett kollegieblock med anteckningar framför dig och en kopp te som kallnat. Gun har skrivit i styrelsens chatt att hon vill ha något att titta på före mötet.",
        },
        {
          text: "Fastighetsskötarens semester är i juli. Fram till dess finns det ingen felanmälan som riskerar att bli liggande.",
        },
        { text: "Gun vill ha förslaget till styrelsemötet." },
      ],
      choices: [
        {
          id: "med",
          label:
            "Fråga Tove och två andra som felanmält vad de behöver, i trappuppgången en kväll, och visa Gun förslaget innan mötet. Förslaget: en styrelseledamot har felanmälningarna under semesterveckorna, och styrelsen går igenom listan i september.",
          detail:
            "Kostar två kvällar, och någon i styrelsen måste ta semesterveckorna. Förslaget blir klart senare än det annars hade blivit.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [
              { t: "learn", who: ["du"], fact: "v8_franvaro" },
              { t: "set", k: "v8_bra", v: true },
            ],
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "visat",
                why: "De som ska använda rutinen formade den, på en tid när de kunde vara med, och Gun såg den innan beslutet.",
              },
              {
                skill: "F3",
                crit: "U3",
                level: "visat",
                why: "Ändringen ligger i något som redan görs, vid den tid då problemet uppstår, och den följs upp vid en bestämd tid. Inget kan hända innan den beslutas.",
              },
            ],
            next: "V8.slut",
            log: "Du tog fram förslaget med de som felanmäler och visade Gun.",
          }),
        },
        {
          id: "tillfallig",
          label:
            "Be Gun att styrelsen redan nu utser någon som har felanmälningarna tills vidare, och ta fram rutinen med dem som felanmäler efteråt",
          detail:
            "Kostar Gun ett mejl till styrelsen. Den riktiga rutinen blir klar senare, och någon måste komma ihåg att ta bort det tillfälliga.",
          minutes: 20,
          resolve: () => ({
            minutes: 20,
            effects: [
              { t: "set", k: "v8_bra", v: true },
              { t: "set", k: "v8_tillfallig", v: true },
            ],
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "visat",
                why: "De som ska använda rutinen formar den, och Gun, som har mandatet, beslutar om det tillfälliga.",
              },
              {
                skill: "F3",
                crit: "U3",
                level: "delvis",
                why: "Inget kan hända igen innan styrelsemötet. Det tillfälliga är arbete som inte behövs, och det skjuter upp rutinen.",
              },
            ],
            next: "V8.slut",
            log: "Du ordnade en tillfällig lösning och tog fram rutinen med de som felanmäler efteråt.",
          }),
        },
        {
          id: "forum",
          label: "Lägg fram ett förslag på styrelsemötet och låt alla tycka till där",
          detail: "Inget extra arbete, och alla får chansen att påverka i samma rum.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "delvis",
                why: "Alla som är där kan tycka till, men de som felanmäler är aldrig med på styrelsemötet. De som ska använda rutinen är inte med.",
              },
              {
                skill: "F3",
                crit: "U3",
                level: "delvis",
                why: "Förslaget kan bli bra, men det finns ingen bestämd uppföljning.",
              },
            ],
            next: "V8.slut",
            log: "Du lade fram förslaget på styrelsemötet.",
          }),
        },
        {
          id: "tung",
          label: "Skriv en felanmälningspolicy på tre sidor och be Gun ta upp den för beslut",
          detail: "Kostar en helg av din tid. Den täcker allt som kan gå fel och klarar en granskning.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "ej",
                why: "Gun kan besluta, men ingen av de som felanmäler har varit med, och det är de som ska följa rutinen.",
              },
              {
                skill: "F3",
                crit: "U3",
                level: "ej",
                why: "Rutinen är för tung för det enda tillfälle där problemet uppstår, och det finns ingen uppföljning.",
              },
            ],
            next: "V8.slut",
            log: "Du skrev en utförlig rutin och bad Gun besluta den.",
          }),
        },
      ],
    },
    {
      id: "V8.slut",
      case: "V8",
      title: "Nästa sommar",
      mode: "prov",
      cards: ["kalla_rutiner", "jamforelse_snabbt_forankrat"],
      body: (c) => [
        ...(c.is("v8_tillfallig")
          ? [
              {
                text: "Någon i styrelsen har felanmälningarna sedan januari, fast inga kommer in. I maj undrar Gun varför det tillfälliga fortfarande finns, och rutinen blir klar först i juni.",
              },
            ]
          : []),
        ...(c.is("v8_bra") && !c.is("v8_tillfallig")
          ? [
              {
                text: "Nästa sommar åtgärdas alla felanmälningar inom en vecka, också under semesterveckorna. Tove skriver ett tack i föreningens Facebookgrupp, och Gun visar det på styrelsemötet.",
              },
            ]
          : []),
        ...(!c.is("v8_bra")
          ? [
              {
                text: "Nästa sommar blir två felanmälningar liggande i en månad igen. Gun får nya arga mejl, och ett av dem är från Tove.",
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

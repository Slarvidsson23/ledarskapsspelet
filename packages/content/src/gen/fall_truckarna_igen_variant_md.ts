// Genererad från packages/content/fall/truckarna-igen.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_truckarna_igen_variant_md: FallFil = {
  info: {
    id: "V10",
    title: "Truckarna igen",
    arena: "naringsliv",
    ansvar: "fortroendevald",
    karna: "halla",
    uppdrag: "Du är skyddsombud. Den truckfria kvarten vid skiftbytet infördes för ett halvår sedan.",
  },
  quest: undefined,
  facts: {
    v10_glider:
      "Två tillbud med backande truckar vid skiftbytet den senaste månaden, efter fem månader utan.",
    v10_orsak:
      "Morgonskiftet har tre nya förare som ingen har berättat om kvarten för, och skylten vid gången ramlade ned i september.",
    v10_dok:
      "Underlag: Beslut från skyddsronden i april | Truckfri kvart vid skiftbytet, 05.55–06.10, i gång A–D. ¶ Skylt vid gång C. ¶ Nya förare informeras av skiftledaren första dagen. ¶ Följs upp på skyddsronden i oktober. Skyddsombud: du.",
  },
  characters: {
    jonna_t: {
      id: "jonna_t",
      name: "Jonna Toivonen",
      role: "truckförare, ny på morgonskiftet",
      mandate: "Har kört truck i två månader här. Har aldrig hört talas om den truckfria kvarten.",
    },
  },
  start: false,
  offer: {
    id: "o-V10",
    scene: "V10.start",
    kind: "prov",
    skill: "F4",
    crits: ["H1", "H2", "H3"],
    label: "Nytt prov: Truckarna igen",
    karna: "halla",
  },
  scenes: [
    {
      id: "V10.start",
      case: "V10",
      title: "Ett halvår senare",
      mode: "prov",
      setClock: 264100,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v10_dok" }],
      body: (c) => [
        {
          text: "Platschefen Kim nämner i förbigående att det har varit lugnt med truckarna. Ingen har klagat.",
        },
        {
          text: "Ni står vid kaffeautomaten i personalrummet. Genom glasväggen ser du förmiddagsskiftet köra pall efter pall in i gång C.",
        },
        {
          text: "Kim trycker på knappen för en andra kopp. ”Den där kvarten vid skiftbytet blev bra, va? Jag har inte hört ett ljud om truckarna sedan i våras.”",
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
          label:
            "Gå igenom tillbudsrapporterna för de senaste månaderna, och fråga två truckförare på morgonskiftet om kvarten",
          detail:
            "En timme, och ingen har bett dig om det. Det kan se ut som att du inte litar på det ni byggde.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            effects: [{ t: "learn", who: ["du"], fact: "v10_glider" }],
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "visat",
                why: "Du tog reda på det med både uppgifter och dem som använder rutinen. Att ingen klagat säger inget om att den används.",
              },
            ],
            next: "V10.orsak",
            log: "Du tog reda på om rutinen används.",
          }),
        },
        {
          id: "anta",
          label: "Konstatera med Kim att det verkar fungera, eftersom ingen har klagat",
          detail: "Ingen tid. Det har fungerat hittills, och ni byggde det tillsammans.",
          resolve: () => ({
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "ej",
                why: "Att ingen klagar är vad man ser både när en rutin fungerar och när ingen längre använder den.",
              },
            ],
            next: "V10.orsak",
            log: "Du antog att rutinen fungerar.",
          }),
        },
        {
          id: "paminn",
          label: "Sätt upp en ny skylt om den truckfria kvarten",
          detail: "Fem minuter, och alla ser att det fortfarande gäller.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "delvis",
                why: "Påminnelsen kan hjälpa, men du vet inte om rutinen används eller varför den inte gör det.",
              },
            ],
            next: "V10.orsak",
            log: "Du skickade en påminnelse.",
          }),
        },
      ],
    },
    {
      id: "V10.orsak",
      case: "V10",
      title: "Varför den glider",
      mode: "prov",
      setClock: 265325,
      body: (c) => [
        {
          text: "Det är onsdag morgon, fem över sex. Skiftbytet är i full gång, och gången luktar diesel och kartong. Du står vid gång C med en kopp kaffe och tittar.",
        },
        ...(c.knows("du", "v10_glider")
          ? [{ kind: "tanke" as const, text: "Två tillbud på en månad, efter fem månader utan." }]
          : []),
      ],
      choices: [
        {
          id: "fraga",
          label: "Fråga Jonna, som är ny, vad hon vet om kvarten",
          detail: "En kvart, och svaret kan vara att det inte fungerar alls. Då har du ett problem till.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "learn", who: ["du"], fact: "v10_orsak" }],
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "visat",
                why: "Du frågade någon som använder rutinen i dag innan du skärpte något. Det var så du fick veta vad som ändrats.",
              },
            ],
            next: "V10.agarskap",
            log: "Du frågade vad som ändrats.",
          }),
        },
        {
          id: "skarp",
          label: "Skriv till alla förare att kvarten är obligatorisk och att brott rapporteras",
          detail: "Tio minuter. Tydligt, och ingen kan missförstå vad som gäller.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "ej",
                why: "Du skärpte kravet innan du visste varför rutinen inte följs. De som aldrig hört talas om den får ett krav utan förklaring.",
              },
            ],
            next: "V10.agarskap",
            log: "Du skärpte kraven.",
          }),
        },
        {
          id: "kontroll",
          label: "Be arbetsledaren stå i gången varje morgon och kontrollera",
          detail: "Kostar arbetsledaren en kvart varje morgon. Det blir gjort, av någon som har mandatet.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "delvis",
                why: "Kontrollen kan få fart på rutinen, men du vet inte varför den glider. Om orsaken finns kvar glider den igen.",
              },
            ],
            next: "V10.agarskap",
            log: "Du lade till en kontroll.",
          }),
        },
      ],
    },
    {
      id: "V10.agarskap",
      case: "V10",
      title: "Vem som håller i den",
      mode: "prov",
      setClock: 268440,
      body: (c) => [
        {
          text: "Det är fredag förmiddag, och Kim har en kvart innan nästa möte. Ni sitter på hans kontor med utsikt över lagret. Han vill veta hur ni gör med kvarten framöver.",
        },
        ...(c.knows("du", "v10_orsak")
          ? [
              {
                who: "jonna_t",
                text: "”Ingen sa något om det när jag började. Jag kan visa de nya när de kommer.”",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "lamna",
          label:
            "Justera kvarten med morgonskiftet, gör den till en punkt i introduktionen för nya förare och låt Jonna äga den, med en genomgång med Kim varje månad",
          detail: "Två timmar nu, och den du lämnar över till har inte bett om det.",
          minutes: 120,
          resolve: () => ({
            minutes: 120,
            effects: [{ t: "set", k: "v10_bra", v: true }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "visat",
                why: "Rutinen justerades med dem som använder den, någon på plats äger den, och det finns ett datum för nästa uppföljning.",
              },
            ],
            next: "V10.slut",
            log: "Du lämnade rutinen till någon på plats, med en bestämd uppföljning.",
          }),
        },
        {
          id: "sjalv",
          label: "Lova Kim att du själv står i gången varje morgon",
          detail:
            "Kostar dig en kvart varje morgon, och du arbetar dagtid. Du vet att det blir gjort, och ingen annan behöver belastas.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "delvis",
                why: "Det finns en uppföljning, men rutinen vilar på en person som inte finns där den används.",
              },
            ],
            next: "V10.slut",
            log: "Du lovade att själv följa upp.",
          }),
        },
        {
          id: "stang",
          label: "Föreslå att kvarten tas bort, eftersom ingen följer den",
          detail: "Ingenting nu, och ni har gjort det ni skulle. Allt behöver inte följas upp för alltid.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "ej",
                why: "Rutinen slutade användas av skäl som går att åtgärda. Att ta bort den tar bort det som fungerade.",
              },
            ],
            next: "V10.slut",
            log: "Du föreslog att rutinen tas bort.",
          }),
        },
      ],
    },
    {
      id: "V10.slut",
      case: "V10",
      title: "Tre månader senare",
      mode: "prov",
      cards: ["kalla_halla", "jamforelse_skarpa_justera"],
      body: (c) => [
        ...(c.is("v10_bra")
          ? [
              {
                text: "Inga tillbud med truckar vid skiftbytet på tre månader. Jonna visar de nya förarna kvarten första dagen, och skylten sitter fastskruvad nu.",
              },
            ]
          : []),
        ...(!c.is("v10_bra")
          ? [
              {
                text: "Tillbuden vid skiftbytet fortsätter, ungefär ett i månaden. Kim har slutat nämna truckarna.",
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

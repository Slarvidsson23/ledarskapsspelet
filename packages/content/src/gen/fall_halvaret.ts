// Genererad från packages/content/fall/halvaret.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_halvaret: FallFil = {
  info: {
    id: "L1",
    title: "Ett halvår senare",
    arena: "naringsliv",
    ansvar: "samordnare",
    uppdrag: "Rutinen för avvikelser infördes för ett halvår sedan. Lin undrar om den fortfarande fungerar.",
  },
  quest: undefined,
  facts: {
    l1_glider:
      "Den delade listan har fått två rader de senaste tre månaderna, mot tolv de första tre. Två avvikelser kom fram först hos kunden.",
    l1_orsak:
      "Nils har slutat. Ingen har berättat om listan för de nya på kvällsskiftet, och Lin har slutat gå igenom den varje fredag.",
    l1_dok:
      "Underlag: Rutinen för avvikelser, från i januari | Alla skriver avvikelser i den delade listan, också när man är osäker. ¶ Lin går igenom listan varje fredag och svarar på varje rad. ¶ Nya i gruppen får rutinen av sin handledare första veckan. ¶ Rutinen följs upp efter sex månader.",
  },
  characters: {
    vera: {
      id: "vera",
      name: "Vera Lind",
      role: "analytiker, ny sedan två månader",
      mandate: "Arbetar kvällar. Har aldrig hört talas om den delade listan.",
    },
  },
  start: false,
  offer: {
    id: "o-L1",
    scene: "L1.start",
    kind: "ovning",
    skill: "F4",
    crits: ["H1", "H2", "H3"],
    label: "Riktad övning: Ett halvår senare",
  },
  scenes: [
    {
      id: "L1.start",
      case: "L1",
      title: "Ett halvår senare",
      mode: "ovning",
      setClock: 272715,
      freshCase: true,
      cards: ["kalla_halla"],
      hint: "Hur vet du att den fungerar?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "l1_dok" }],
      body: (c) => [
        {
          text: "Våren har kommit utan att någon riktigt märkte det. Någon har ställt en kruka med påskliljor på fönsterbänken vid kopiatorn, och de har redan börjat vissna i kanterna. Det är ett halvår sedan oktoberfelet, och de flesta pratar inte om det längre.",
        },
        { text: "Lin stannar vid ditt skrivbord på väg ut till lunch, med jackan över armen." },
        {
          who: "lin",
          text: "”Den där listan för avvikelser. Används den fortfarande?” Hon säger det lätt, som en fråga bland andra. ”Jag har inte hört något klagomål.”",
        },
        {
          text: "Hon väntar inte på svaret; hon har redan vänt sig mot hissen. Det är en sådan fråga man kan svara på med en tumme upp.",
        },
        ...(c.flag("ps1_beslut") === "rosten"
          ? [
              {
                kind: "tanke" as const,
                text: "Samira skriver nästan aldrig i listan längre. Hon tar upp saker direkt på mötena. Det syns inte i listan, och det är inte ett problem.",
              },
            ]
          : []),
        ...(c.flag("pn1_beslut") === "skrev"
          ? [
              {
                kind: "tanke" as const,
                text: "Nils sista rad i listan var en överlämning: ”Den här kolumnen är viktigast. Osäker räcker. /Nils.”",
              },
            ]
          : []),
        ...(c.flag("pn1_beslut") === "vantade"
          ? [
              {
                kind: "tanke" as const,
                text: "Nils slutade i augusti utan att säga varför. Under hans tangentbord låg tre lappar.",
              },
            ]
          : []),
        ...(c.flag("pe1_beslut") === "dela"
          ? [
              {
                kind: "tanke" as const,
                text: "Nils lärde sig källtabellerna av Erik i höstas. När Nils slutade tog han en del av det med sig.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "kolla",
          label:
            "Titta på hur många rader listan fått per månad, och fråga två på kvällsskiftet om de använder den",
          detail:
            "En timme, och Lin bad bara om ett kort svar. Det kan se ut som att du letar efter problem.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            effects: [{ t: "learn", who: ["du"], fact: "l1_glider" }],
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "visat",
                why: "Du tog reda på det med både en siffra och dem som ska använda listan. Att ingen klagat säger inget om att den används.",
              },
            ],
            next: "L1.orsak",
            log: "Du räknade raderna i listan och frågade kvällsskiftet.",
          }),
        },
        {
          id: "anta",
          label: "Svara Lin att den nog fungerar, eftersom ingen har klagat",
          detail: "Ingen tid. Ingen har klagat på ett halvår, och listan byggdes ordentligt i höstas.",
          resolve: () => ({
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "ej",
                why: "Att ingen klagar är vad man ser både när en rutin fungerar och när ingen längre använder den.",
              },
            ],
            next: "L1.orsak",
            log: "Du svarade att den nog fungerar.",
          }),
        },
        {
          id: "paminn",
          label: "Skicka en påminnelse till alla om att använda listan",
          detail: "Fem minuter, och alla ser att listan fortfarande gäller.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "delvis",
                why: "Påminnelsen kan hjälpa, men du vet inte om listan används eller varför den inte gör det.",
              },
            ],
            next: "L1.orsak",
            log: "Du skickade en påminnelse om listan.",
          }),
        },
      ],
    },
    {
      id: "L1.orsak",
      case: "L1",
      title: "Varför den glider",
      mode: "ovning",
      setClock: 276240,
      cards: ["jamforelse_skarpa_justera"],
      hint: "Vad har ändrats sedan rutinen infördes?",
      pausable: true,
      body: (c) => [
        ...(c.knows("du", "l1_glider")
          ? [
              {
                kind: "tanke" as const,
                text: "Två rader på tre månader. Två avvikelser hittades av kunden i stället.",
              },
            ]
          : []),
        {
          text: "Du är kvar en kväll. Landskapet är nästan tomt, och fläktarna har gått ner på nattläge med ett lågt brummande. Vera, som är ny, sitter två bord bort med introduktionsdokumentet utskrivet och fullt av gula markeringar. Hon har skrivit frågor i marginalen med blyerts och suddat ut några av dem.",
        },
      ],
      choices: [
        {
          id: "fraga",
          label: "Fråga Vera hur hon gör när något ser konstigt ut, och vad hon vet om listan",
          detail: "En kvart, och Vera blir förvånad. Hon kan uppfatta det som att du kontrollerar henne.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "learn", who: ["du"], fact: "l1_orsak" }],
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "visat",
                why: "Du frågade någon som var ny. Det var så du fick veta vad som ändrats: Nils har slutat, de nya har inte fått höra om listan, och fredagsgenomgången har somnat.",
              },
            ],
            next: "L1.agarskap",
            log: "Du frågade Vera hur hon gör och vad hon vet om listan.",
          }),
        },
        {
          id: "skarp",
          label: "Skriv till alla att listan är obligatorisk och att den följs upp",
          detail: "Tio minuter. Tydligt, och ingen kan säga att de inte visste.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "ej",
                why: "Du skärpte kravet innan du visste varför listan inte används. De som aldrig hört talas om den får ett krav utan förklaring.",
              },
            ],
            next: "L1.agarskap",
            log: "Du skrev att listan är obligatorisk.",
          }),
        },
        {
          id: "kontroll",
          label: "Lägg till en kontroll där Lin skriver under listan varje vecka",
          detail:
            "Lin tjugo minuter i veckan. Det blir gjort, av den som har mandatet, och det syns att det tas på allvar.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "delvis",
                why: "Kontrollen kan få fart på listan, men du vet inte varför den slutade användas. Om orsaken finns kvar glider den igen.",
              },
            ],
            next: "L1.agarskap",
            log: "Du föreslog att Lin skriver under listan varje vecka.",
          }),
        },
      ],
    },
    {
      id: "L1.agarskap",
      case: "L1",
      title: "Vem som håller i den",
      mode: "ovning",
      setClock: 278520,
      hint: "Vem finns där listan används, och när tittar ni nästa gång?",
      pausable: true,
      body: (c) => [
        {
          text: "Fredag. Lin har en kvart för listan på mötet, mellan budgetuppföljningen och en punkt om parkeringen som alltid tar längre tid än planerat. Hon har ett glas vatten och listan utskriven framför sig, två sidor varav den andra är nästan tom.",
        },
        ...(c.knows("du", "l1_orsak")
          ? [
              {
                who: "vera",
                text: "”Om någon hade visat mig listan första veckan hade jag använt den. Jag kan visa den för nästa person som börjar.”",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "lamna",
          label:
            "Justera listan med kvällsskiftet, gör den till en punkt i introduktionen för nya, och låt Vera äga den med en genomgång med Lin första fredagen varje månad",
          detail:
            "Två timmar nu, och Lin måste lita på att Vera håller i den. Vera har inte bett om ett ansvar till.",
          minutes: 120,
          resolve: () => ({
            minutes: 120,
            effects: [
              {
                t: "trust",
                who: "lin",
                d: 1,
                why: "Hon fick en plan med en ägare och ett datum, inte bara en påminnelse.",
                refs: ["75"],
              },
              { t: "set", k: "l1_agarskap_vera", v: true },
            ],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "visat",
                why: "Rutinen justerades med dem som använder den, någon på plats äger den, och det finns ett datum för nästa uppföljning.",
              },
            ],
            next: "L1.slut",
            log: "Du lät Vera äga listan, med introduktion för nya och en genomgång med Lin varje månad.",
          }),
        },
        {
          id: "sjalv",
          label: "Lova Lin att du själv går igenom listan varje fredag från och med nu",
          detail: "En halvtimme varje vecka, och du vet att det blir gjort. Ingen annan behöver belastas.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "delvis",
                why: "Det finns en uppföljning, men rutinen vilar återigen på en person som inte finns där den används. Det var så den gled förra gången.",
              },
            ],
            next: "L1.slut",
            log: "Du lovade att själv gå igenom listan varje fredag.",
          }),
        },
        {
          id: "stang",
          label: "Föreslå att listan läggs ned, eftersom ingen använder den",
          detail:
            "Ingenting nu, och en lista som ingen använder är bara ett dåligt samvete. Ärligt om läget.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "ej",
                why: "Listan slutade användas av skäl som går att åtgärda. Att lägga ned den tar bort den enda vägen kvällsskiftet hade.",
              },
            ],
            next: "L1.slut",
            log: "Du föreslog att listan läggs ned.",
          }),
        },
      ],
    },
    {
      id: "L1.slut",
      case: "L1",
      title: "Efteråt",
      mode: "ovning",
      body: () => [
        {
          kind: "efterord" as const,
          text: "En förbättring som fungerade första halvåret kan glida utan att någon gör något fel. Det som håller den är någon på plats som äger den och ett datum då ni tittar igen.",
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

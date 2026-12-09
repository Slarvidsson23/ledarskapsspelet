// Genererad från packages/content/fall/utskicken.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_utskicken: FallFil = {
  info: {
    id: "M2",
    title: "Utskicken",
    arena: "naringsliv",
    ansvar: "samordnare",
    uppdrag:
      "Du är teamledare i kundtjänsten. Ulrika vill ha ett förslag till rutin för kundutskicken senast onsdag 15.00. Nästa utskick, fakturapåminnelsen, går torsdag 16.00.",
  },
  quest: undefined,
  facts: {
    m2_tid:
      "Ulrika vill ha ett förslag senast onsdag 15.00. Fakturapåminnelsen till 3 400 kunder går torsdag 16.00.",
    m2_monster:
      "Tre utskick av tjugotvå det senaste året fick rättas: fel förfallodag i mars, fel kundgrupp i september och fel pris i januari. Alla tre var godkända.",
    m2_vem:
      "Alla tre felen sågs först av någon i kundtjänsten som läste förhandsvisningen. Två gånger var det Dalia, en gång Britt på kvällsskiftet, och den gången hann ingen säga något.",
    m2_godk:
      "Ulrika läser utskicken för ton och innehåll. Hon jämför inte siffrorna med prislistan eller fakturasystemet.",
    m2_joel: "Joel skriver in priser och datum för hand från ett kalkylark. Ingen lägger dem bredvid källan.",
    m2_dalia_minns: "Dalia tror att det hänt förut, men hon minns inte när eller hur många gånger.",
    m2_mejl:
      "Underlag: Mejl från Ulrika, måndag 08.12 | ”Efter januari vill jag att två chefer godkänner varje kundutskick, jag och Mattias på marknad. Kan du skriva ihop en rutin till onsdag 15.00? Fakturapåminnelsen går på torsdag och jag vill att den går enligt den nya rutinen.” ¶ Bifogat: Fakturapåminnelse februari, utkast. Mottagare: 3 400.",
    m2_logg:
      "Underlag: Ärendeloggen, rättade utskick det senaste året | 14 mars: fakturapåminnelse med förfallodag 31 mars i stället för 28 mars. Rättelse samma dag. Sett av Dalia, kundtjänst. ¶ 9 september: erbjudande till fel kundgrupp, 600 mottagare. Rättelse nästa dag. Sett av Britt, kvällsskiftet, efter utskicket. ¶ 22 januari: nytt elpris 1,89 i stället för 1,98. Sett av kundtjänst. ¶ Godkänt av Ulrika Ström alla tre gångerna.",
  },
  characters: {
    joel: {
      id: "joel",
      name: "Joel Rask",
      role: "bygger kundutskicken på marknadsavdelningen",
      mandate: "Bygger utskicken och bestämmer hur förhandsvisningen ser ut. Kan inte godkänna dem.",
    },
  },
  start: false,
  offer: {
    id: "o-M2",
    scene: "M2.start",
    kind: "kapitel",
    skill: "",
    crits: [],
    label: "Nytt kapitel: Utskicken",
    why: "Två saker på en gång, fem veckor senare. Ulrika vill ha en ny rutin för kundutskicken till onsdag, och nästa utskick går på torsdag. Frågan är om det var första gången.",
    efter: "M1",
  },
  scenes: [
    {
      id: "M2.start",
      case: "M2",
      title: "Måndag, fem veckor senare",
      mode: "ovning",
      setClock: 50930,
      freshCase: true,
      cards: ["kalla_rutiner"],
      hint: "Var januari första gången?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "m2_mejl" }],
      body: (c) => [
        {
          text: "Kaffemaskinen i kundtjänsten har fått en lapp: ”Avkalkas, använd fikarummet.” Ingen har tagit ner den, fast den avkalkades i fredags.",
        },
        { text: "Ulrikas mejl ligger överst i inkorgen." },
        ...(c.is("m1_sent")
          ? [
              {
                kind: "tanke" as const,
                text: "Efter januari fick Ulrika förklara de fyrtio samtalen för vd:n. Hon har inte nämnt det sedan dess, men hon har kört alla utskick själv.",
              },
            ]
          : []),
        ...(c.is("m1_paus")
          ? [
              {
                kind: "tanke" as const,
                text: "I januari hann utskicket pausas. Ingen kund märkte något. Ulrika har ändå inte släppt det.",
              },
            ]
          : []),
        ...(c.is("m1_namn")
          ? [
              {
                text: "Dalia sitter med headsetet på redan, fast hennes pass börjar nio. Hon tittar inte upp när du går förbi.",
              },
            ]
          : []),
        ...(!c.is("m1_namn") && c.is("m1_fragat")
          ? [
              {
                text: "Dalia vinkar med en penna när du går förbi. På hennes skärm ligger förhandsvisningen av fakturapåminnelsen, redan uppe.",
              },
            ]
          : []),
        ...(c.is("m1_besked")
          ? [
              {
                kind: "notis" as const,
                text: "Oskar, 08.47: ”God morgon! Jag har kvällsläsningen av utskicken den här veckan, om det spelar någon roll.”",
              },
            ]
          : []),
        ...(!c.is("m1_besked")
          ? [
              {
                text: "Oskar har satt sig längst bort i rummet, nära fönstret. Han har kvällsläsningen av utskicken den här veckan, enligt schemat på whiteboarden.",
              },
            ]
          : []),
        { kind: "tanke" as const, text: "Onsdag 15.00. Du har två teammöten och en kö som redan är gul." },
      ],
      choices: [
        {
          id: "logg",
          label:
            "Gå igenom ärendeloggen för det senaste året: vilka utskick fick rättas, och vem såg felet först?",
          detail:
            "En och en halv timme i dag, och kön får klara sig utan dig. Ulrika bad om en rutin, inte en utredning.",
          minutes: 90,
          resolve: () => ({
            minutes: 90,
            effects: [
              { t: "learn", who: ["du"], fact: "m2_tid" },
              { t: "learn", who: ["du"], fact: "m2_monster" },
              { t: "learn", who: ["du"], fact: "m2_vem" },
              { t: "learn", who: ["du"], fact: "m2_godk" },
              { t: "set", k: "m2_kollat", v: "logg" },
            ],
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "visat",
                why: "Du tog reda på om det hänt förut innan du skrev något. Tre rättade utskick på ett år, alla godkända och alla först sedda i kundtjänsten, är ett mönster. Ulrikas förslag gäller januari; mönstret gäller alla tre.",
              },
            ],
            next: "M2.logg",
            log: "Du gick igenom ärendeloggen för det senaste året.",
          }),
        },
        {
          id: "dalia",
          label: "Fråga Dalia om hon har sett fel i utskicken förut",
          detail: "Kostar tio minuter. Dalia läser allt som går ut, men hon har ett pass att börja.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "m2_tid" },
              { t: "learn", who: ["du"], fact: "m2_dalia_minns" },
              { t: "set", k: "m2_kollat", v: "dalia" },
            ],
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "delvis",
                why: "Dalia vet mer än någon om utskicken, och det var rätt att fråga henne. Men hennes minne är inte loggen. Du vet att det kan ha hänt förut, inte hur ofta eller vem som såg det.",
              },
            ],
            next: "M2.dalia",
            log: "Du frågade Dalia om hon sett fel i utskicken förut.",
          }),
        },
        {
          id: "regel",
          label: "Skriv rutinen som Ulrika vill: två chefer godkänner varje utskick",
          detail: "En kvart. Ulrika får det hon bad om, i god tid, och två par ögon är bättre än ett.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "learn", who: ["du"], fact: "m2_tid" },
              { t: "set", k: "m2_kollat", v: false },
            ],
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "ej",
                why: "Du skrev rutinen för januari utan att ta reda på om det hänt förut. Om felen har en gemensam orsak syns den inte i ett fall, och då vet du inte om två godkännanden hade stoppat något av dem.",
              },
            ],
            next: "M2.forankra",
            log: "Du skrev en rutin med två godkännanden.",
          }),
        },
      ],
    },
    {
      id: "M2.logg",
      case: "M2",
      title: "Ärendeloggen",
      mode: "ovning",
      setClock: 51020,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "m2_logg" }],
      body: () => [
        {
          text: "Loggen är en lång lista i ett grått system som ingen har gjort om sedan 2019. Tre rader har ordet ”rättelse”.",
        },
        {
          kind: "tanke" as const,
          text: "Alla tre var godkända. Ingen av gångerna var det den som godkände som såg felet.",
        },
        {
          kind: "tanke" as const,
          text: "Priset i januari kom från ett kalkylark. Förfallodagen i mars också. Någon skriver in dem för hand.",
        },
      ],
      choices: [
        {
          id: "vidare",
          label: "Skriv ner vad du hittat och gå tillbaka till kön",
          resolve: () => ({ effects: [{ t: "learn", who: ["du"], fact: "m2_joel" }], next: "M2.forankra" }),
        },
      ],
    },
    {
      id: "M2.dalia",
      case: "M2",
      title: "Dalia",
      mode: "ovning",
      setClock: 50945,
      body: (c) => [
        ...(c.is("m1_namn")
          ? [
              {
                who: "dalia",
                text: "”Jag läser dem. Mer än så vet jag inte.” Hon rättar till headsetet. ”Fråga loggen.”",
              },
            ]
          : []),
        ...(!c.is("m1_namn")
          ? [
              {
                who: "dalia",
                text: "”Ja. Någon gång i våras var det ett datum, tror jag. Och något i höstas.” Hon rynkar pannan. ”Jag minns inte vad. Det står väl i loggen.”",
              },
            ]
          : []),
        { kind: "tanke" as const, text: "Hennes pass börjar om fem minuter." },
      ],
      choices: [
        {
          id: "vidare",
          label: "Tacka henne och gå tillbaka till skrivbordet",
          resolve: () => ({ next: "M2.forankra" }),
        },
      ],
    },
    {
      id: "M2.forankra",
      case: "M2",
      title: "Tisdag",
      mode: "ovning",
      setClock: 52620,
      hint: "Vilka ska använda rutinen, och vem beslutar?",
      pausable: true,
      body: (c) => [
        { text: "Två i teamet är sjuka. Väggskärmen har varit röd sedan elva." },
        ...(c.knows("du", "m2_vem")
          ? [
              {
                kind: "tanke" as const,
                text: "Felen sågs alla tre gångerna av någon i kundtjänsten som läste förhandsvisningen. Ulrika godkände, men hon jämför inte siffrorna.",
              },
            ]
          : []),
        ...(c.knows("du", "m2_joel")
          ? [
              {
                kind: "tanke" as const,
                text: "Joel på marknad skriver in priserna för hand. Han har kanske aldrig hört talas om januari.",
              },
            ]
          : []),
        ...(!c.knows("du", "m2_vem")
          ? [
              {
                kind: "tanke" as const,
                text: "Ulrika vill ha två godkännanden. Du vet inte om det hade hjälpt.",
              },
            ]
          : []),
        {
          kind: "notis" as const,
          text: "Ulrika, 12.58: ”Hur går det med rutinen? Mattias säger ja till att godkänna.”",
        },
      ],
      choices: [
        {
          id: "tillsammans",
          label:
            "Ta en halvtimme med Dalia, Oskar och Joel om hur förhandsvisningen läses, och boka tio minuter med Ulrika i morgon före 15.00",
          detail:
            "Kostar en halvtimme för tre personer när kön är röd. Joel tycker att det är kundtjänstens sak.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [
              { t: "learn", who: ["du"], fact: "m2_joel" },
              { t: "set", k: "m2_med", v: "alla" },
              {
                t: "trust",
                who: "joel",
                d: -1,
                why: "Han fick lägga en halvtimme på något han inte tycker är hans fel.",
              },
              {
                t: "trust",
                who: "dalia",
                d: 1,
                why: "Hon fick vara med och forma något hon gjort i tre år utan att någon frågat.",
              },
            ],
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "visat",
                why: "De som ska använda rutinen, de som läser förhandsvisningen och den som bygger den, formade den tillsammans. Ulrika, som beslutar, får se förslaget före 15.00. Det kostade en halvtimme av en röd kö och lite av Joels tålamod.",
              },
            ],
            next: "M2.form",
            log: "Du tog fram förslaget med Dalia, Oskar och Joel och bokade tid med Ulrika.",
          }),
        },
        {
          id: "teamet",
          label:
            "Bestäm med Dalia och Oskar hur kundtjänsten läser utskicken från och med torsdag, och berätta för Ulrika efteråt",
          detail:
            "En kvart. Det är ert arbete och ni kan börja direkt, men Ulrika bad om att få se förslaget först.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "set", k: "m2_med", v: "teamet" },
              {
                t: "trust",
                who: "dalia",
                d: 1,
                why: "Hon fick vara med och forma något hon gjort i tre år utan att någon frågat.",
              },
            ],
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "delvis",
                why: "De som läser utskicken var med, och det är där felen setts. Men Ulrika har bett om något annat och beslutar om utskicken, och Joel, som skriver in siffrorna, vet inte om det. En rutin som beslutaren hör talas om efteråt kan hon ändra tillbaka.",
              },
            ],
            next: "M2.form",
            log: "Du bestämde med Dalia och Oskar hur ni läser utskicken.",
          }),
        },
        {
          id: "ulrika",
          label: "Skicka ditt utkast till Ulrika och be henne besluta i dag",
          detail: "Fem minuter. Ulrika har frågat och beslutar, och kön är röd.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "set", k: "m2_med", v: "ulrika" },
              { t: "trust", who: "ulrika", d: 1, why: "Hon fick svar fort, på det hon frågat." },
            ],
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "ej",
                why: "Ulrika kan besluta, men ingen av dem som läser förhandsvisningen eller bygger utskicken har varit med. Det går att besluta en rutin på fem minuter; att den används av den som sitter med kvällsläsningen går inte att besluta.",
              },
            ],
            next: "M2.form",
            log: "Du bad Ulrika besluta om ditt utkast.",
          }),
        },
      ],
    },
    {
      id: "M2.form",
      case: "M2",
      title: "Onsdag 14.40",
      mode: "ovning",
      setClock: 54160,
      hint: "Vad behöver den som läser förhandsvisningen klockan sju en kväll?",
      pausable: true,
      body: (c) => [
        ...(c.flag("m2_med") === "alla"
          ? [
              {
                who: "joel",
                text: "”Jag kan lägga priset och datumen från kalkylarket bredvid texten i förhandsvisningen. Det är en rad. Men då måste någon faktiskt titta på raden.”",
              },
            ]
          : []),
        ...(c.flag("m2_med") === "alla"
          ? [
              {
                who: "oskar",
                text: "”Jag har kvällsläsningen den här veckan. Jag vet inte vad jag ska jämföra med. Jag läser om det låter bra.”",
              },
            ]
          : []),
        ...(c.flag("m2_med") === "teamet"
          ? [
              {
                who: "dalia",
                text: "”Vi kan läsa noggrannare. Men vi har ingenting att jämföra siffrorna med.”",
              },
            ]
          : []),
        ...(c.flag("m2_kollat") === "nej"
          ? [
              {
                text: "Ulrika har skrivit ut ditt utkast. Hon har strukit under ”två chefer” och skrivit ”bra” i marginalen.",
              },
            ]
          : []),
        ...(c.is("m1_sent")
          ? [{ who: "ulrika", text: "”Jag vill inte förklara fyrtio samtal en gång till. Vad har du?”" }]
          : []),
        ...(!c.is("m1_sent") ? [{ who: "ulrika", text: "”Tio minuter. Vad har du?”" }] : []),
      ],
      choices: [
        {
          id: "enkel",
          label:
            "Joel lägger siffrorna från källan bredvid texten i förhandsvisningen. Den som har kvällsläsningen jämför och skriver sitt namn. Ni går igenom de tre nästa utskicken tillsammans i mars.",
          detail:
            "Kostar Joel en rad per utskick och kvällsläsaren fem minuter. Ulrika får inte de två godkännandena hon bad om.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "set", k: "m2_rutin", v: "enkel" },
              {
                t: "trust",
                who: "ulrika",
                d: -1,
                why: "Hon fick inte det hon bad om, och hon ska förklara varför för Mattias.",
              },
            ],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "visat",
                why: "Steget ligger där felen faktiskt har setts, hos den som läser förhandsvisningen, och kräver bara att två rader jämförs. Det har en ansvarig per utskick och en bestämd uppföljning i mars.",
              },
            ],
            next: "M2.senare",
            log: "Du föreslog att källans siffror visas i förhandsvisningen, att kvällsläsaren jämför och skriver sitt namn, och att ni följer upp i mars.",
          }),
        },
        {
          id: "dubbel",
          label: "Två chefer godkänner varje utskick, Ulrika och Mattias, med namn och tid i loggen",
          detail:
            "Kostar ingen i kundtjänsten något. Ulrika får det hon bad om, och det syns vem som godkänt.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "set", k: "m2_rutin", v: "dubbel" },
              { t: "trust", who: "ulrika", d: 1, why: "Hon fick den rutin hon bad om." },
            ],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "ej",
                why: "Två godkännanden lägger steget hos dem som läser för ton och innehåll. Inget i rutinen gör att någon jämför siffrorna med källan, och det var siffrorna som var fel.",
              },
            ],
            next: "M2.senare",
            log: "Du föreslog att två chefer godkänner varje utskick.",
          }),
        },
        {
          id: "lista",
          label: "En checklista med femton punkter som kvällsläsaren fyller i före varje utskick",
          detail: "Kostar kvällsläsaren en kvart per utskick. Allt finns med, från ton till mottagare.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "m2_rutin", v: "lista" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "ej",
                why: "Femton punkter tar en kvart, och den som har en kö att gå tillbaka till kryssar dem i ordning. Det som behövs, att två siffror jämförs med källan, blir en punkt av femton.",
              },
            ],
            next: "M2.senare",
            log: "Du föreslog en checklista med femton punkter.",
          }),
        },
        {
          id: "sjalvgaende",
          label:
            "Joel lägger siffrorna från källan bredvid texten i förhandsvisningen, och kundtjänsten jämför. Det är så enkelt att det sätter sig.",
          detail: "Kostar Joel en rad per utskick. Inget möte i mars, ingen lista över vems tur det är.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "m2_rutin", v: "sjalv" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "delvis",
                why: "Steget är enkelt och ligger där felen har setts. Men ingen bestämd person jämför vid varje utskick, och ingen tittar på om det används. Det som är allas uppgift blir lätt ingens den kvällen det behövs.",
              },
            ],
            next: "M2.senare",
            log: "Du föreslog att källans siffror visas i förhandsvisningen och att kundtjänsten jämför.",
          }),
        },
      ],
    },
    {
      id: "M2.senare",
      case: "M2",
      title: "Torsdag, två veckor senare",
      mode: "ovning",
      setClock: 76030,
      perspective: "oskar",
      body: (c) => [
        {
          text: "Oskar sitter kvar när de andra har gått. Det luktar avkalkningsmedel från fikarummet. Förhandsvisningen av mars fakturapåminnelse ligger uppe: 3 400 mottagare, går i morgon klockan åtta.",
        },
        ...(c.flag("m2_rutin") === "enkel"
          ? [
              {
                text: "Under texten finns en grå rad som inte fanns förut: ”Från fakturasystemet: förfallodag 31 mars.” I texten står det 30 mars. Han jämför en gång till, skriver ”Stämmer inte, se datum. /Oskar” och skickar till Joel. Joel svarar 19.40: ”Tack. Rättat.” Oskar skriver sitt namn under.",
              },
            ]
          : []),
        ...(c.flag("m2_rutin") === "dubbel"
          ? [
              {
                text: "Två gröna bockar: Ulrika 15.02, Mattias 16.40. Oskar läser texten. Den låter bra. Han ser inte att förfallodagen är fel, för han vet inte vad den ska vara. På fredagen ringer sextio kunder.",
              },
            ]
          : []),
        ...(c.flag("m2_rutin") === "lista"
          ? [
              {
                text: "Checklistan har femton rutor. Oskar kryssar ton, stavning, logotyp, länk, mottagargrupp. Vid punkt elva, ”siffror kontrollerade”, kryssar han för att de andra rutorna var ifyllda. På fredagen ringer sextio kunder.",
              },
            ]
          : []),
        ...(c.flag("m2_rutin") === "sjalv"
          ? [
              {
                text: "Det finns en grå rad med förfallodagen under texten. Oskar vet inte om han ska titta på den eller om någon annan redan har gjort det. Dalia brukar. Dalia är ledig i dag. Han stänger förhandsvisningen. På fredagen ringer sextio kunder.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "vidare",
          label: "Tillbaka till dig själv",
          resolve: () => ({ next: "M2.slut" }),
        },
      ],
    },
    {
      id: "M2.slut",
      case: "M2",
      title: "Efteråt",
      mode: "ovning",
      cards: ["jamforelse_snabbt_forankrat"],
      body: (c) => [
        ...(c.flag("m2_rutin") === "enkel" && c.flag("m2_med") === "alla"
          ? [
              {
                text: "I mars sitter ni fyra och går igenom de tre utskicken. Joel har gjort raden fetstilt. Ulrika säger att hon vill ha den i alla utskick, inte bara i fakturorna.",
              },
            ]
          : []),
        ...(c.flag("m2_rutin") === "dubbel"
          ? [
              {
                text: "Ulrika skickar ett mejl till hela kundtjänsten om att rutinen ska skärpas. Det står inget i mejlet om vad som ska jämföras med vad.",
              },
            ]
          : []),
        ...(c.is("m1_namn") && c.flag("m2_med") === "alla"
          ? [
              {
                text: "Dalia stannar vid ditt skrivbord efter mötet. Hon säger ingenting om januari. Hon säger: ”Det var bra att vi fick vara med den här gången.”",
              },
            ]
          : []),
        {
          kind: "tanke" as const,
          text: "Ulrika bad om en rutin för januari. Felet i januari var det tredje på ett år, och ingen av gångerna var det den som godkände som såg det.",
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

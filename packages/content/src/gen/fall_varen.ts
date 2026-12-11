// Genererad från packages/content/fall/varen.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_varen: FallFil = {
  info: {
    id: "H3",
    title: "Våren",
    arena: "familj",
    ansvar: "privat",
    uppdrag:
      "Det är april. Anna har hört från hemtjänsten att pappa skickar hem dem på kvällarna. Ni ses hos pappa på söndag.",
  },
  quest: undefined,
  facts: {
    h3_anna_hort:
      "Hemtjänsten har sagt till Anna att pappa ofta skickar hem dem på kvällen. Anna vet inte hur ofta.",
    h3_parm:
      "I hemtjänstens pärm står det ”brukaren avböjer” vid elva av tjugoen kvällar i mars. Spisvaktens lampa är släckt; den har varit urkopplad sedan påsk.",
    h3_pappa_sager: "Pappa säger att han klarar sig och att hemtjänsten kommer i onödan.",
    h3_orsak:
      "Hemtjänsten kommer klockan sex. Pappa äter klockan fem, som han gjort i femtio år. I mars kom sju olika personer. Spisvakten piper och stänger av plattan när han steker strömming, så han drog ur sladden.",
    h3_dok:
      "Underlag: Beslut från kommunen, november | Spisvakt i köket. ¶ Hemtjänst måndag till fredag klockan 18.00, tillsyn och stöd vid kvällsmåltid. ¶ Uppföljning: när den enskilde eller anhöriga begär det. ¶ Handläggare: Lena Öberg.",
  },
  characters: {},
  start: false,
  offer: {
    id: "o-H3",
    scene: "H3.start",
    kind: "kapitel",
    skill: "",
    crits: [],
    label: "Nytt kapitel: Våren",
    why: "Pappas kök, ett halvår efter mötet. Spisvakten och hemtjänsten på kvällen var pappas egen plan, och nu ringer Anna och säger att han skickar hem dem. Övning och reflektion, inget intyg.",
    efter: "H2",
  },
  scenes: [
    {
      id: "H3.start",
      case: "H3",
      title: "Lördag förmiddag",
      mode: "ovning",
      setClock: 159015,
      freshCase: true,
      cards: ["kalla_rutiner"],
      hint: "Vet ni hur det faktiskt går, eller bara att någon sagt något?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "h3_dok" }],
      body: (c) => [
        {
          kind: "notis" as const,
          text: "Anna, 10.02: ”Hemtjänsten säger att pappa skickar hem dem. Igen. Jag orkar inte börja om med det här.”",
        },
        ...(c.knows("du", "h1_anna_trott")
          ? [{ kind: "tanke" as const, text: "Anna har sovit bättre sedan i november." }]
          : []),
        ...(c.knows("du", "h1_koren")
          ? [
              {
                kind: "tanke" as const,
                text: "Anna började i kören igen i januari. Torsdagarna är hennes igen.",
              },
            ]
          : []),
        ...(c.flag("pb1_beslut") === "vardighet"
          ? [
              {
                kind: "tanke" as const,
                text: "Spisvakten och kvällsbesöken var pappas eget förslag på mötet. Han sa det nästan ordagrant.",
              },
            ]
          : []),
        ...(c.flag("pb1_beslut") === "punkt"
          ? [
              {
                kind: "tanke" as const,
                text: "Pappa sa ja till allt på mötet. Han har inte sagt något om det sedan.",
              },
            ]
          : []),
        ...(c.flag("h2_forslag") === "du_ater"
          ? [
              {
                kind: "tanke" as const,
                text: "Du åt julmiddag hos honom. Han frågade om barnbarnen två gånger, och om hemtjänsten inte alls.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "se",
          label:
            "Kom en timme före Anna på söndag, fråga pappa hur det fungerar och titta i hemtjänstens pärm med honom",
          detail: "Din söndagsförmiddag. Pappa kan uppfatta det som att du kontrollerar honom.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            effects: [
              { t: "learn", who: ["du"], fact: "h3_anna_hort" },
              { t: "learn", who: ["du"], fact: "h3_parm" },
              { t: "learn", who: ["du"], fact: "h3_pappa_sager" },
              { t: "set", k: "h3_sett", v: true },
              {
                t: "trust",
                who: "bengt",
                d: 1,
                why: "Du kom och frågade honom, i stället för att höra det från någon annan.",
              },
            ],
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "visat",
                why: "Du tog reda på det med både uppgifter och den det gäller. Det Anna hört är en signal, inte ett mått; pärmen och pappa säger hur det faktiskt används.",
              },
            ],
            next: "H3.kok",
            log: "Du kom före Anna och tittade i pärmen med pappa.",
          }),
        },
        {
          id: "anna",
          label: "Ring Anna och fråga vad hemtjänsten har sagt",
          detail:
            "Tio minuter. Anna vet mest, men hon är redan trött, och det blir ännu ett samtal om pappa för henne.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "h3_anna_hort" },
              {
                t: "trust",
                who: "anna",
                d: 1,
                why: "Hon fick berätta det hon burit på, och någon tog det på allvar.",
              },
            ],
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "delvis",
                why: "Anna är en viktig källa, men hon har hört det i andra hand. Du vet inte hur ofta det händer, om spisvakten används eller vad pappa själv säger.",
              },
            ],
            next: "H3.sondag",
            log: "Du ringde Anna och frågade vad hemtjänsten sagt.",
          }),
        },
        {
          id: "lena",
          label:
            "Skriv till Lena på kommunen och be om tätare besök och en spisvakt som inte går att stänga av",
          detail: "Fem minuter, och kommunen kan göra något redan i veckan. Det känns tryggare direkt.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "learn", who: ["du"], fact: "h3_anna_hort" },
              { t: "set", k: "h3_lena", v: true },
            ],
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "ej",
                why: "Du vet inte hur ofta pappa skickar hem dem eller om spisvakten används. Att begära mer av samma sak bygger på att det är mängden som är fel.",
              },
            ],
            next: "H3.sondag",
            log: "Du bad Lena om tätare besök och en spisvakt som inte går att stänga av.",
          }),
        },
      ],
    },
    {
      id: "H3.sondag",
      case: "H3",
      title: "Söndag, hos pappa",
      mode: "ovning",
      setClock: 160620,
      pausable: true,
      body: (c) => [
        {
          text: "Anna har tagit med kanelbullar från Konsum. Pappa har ställt fram de finaste kopparna, de med guldkant, och en extra sockerskål fast ingen tar socker.",
        },
        ...(c.is("h3_lena")
          ? [
              {
                kind: "notis" as const,
                text: "Lena Öberg, söndag 08.14 (autosvar): ”Jag är tillbaka måndag. Ärenden om förändrad insats tas upp på uppföljningsmöte.”",
              },
            ]
          : []),
        { kind: "tanke" as const, text: "Hemtjänstens pärm ligger på hallbyrån, under telefonkatalogen." },
      ],
      choices: [
        {
          id: "parm",
          label: "Be pappa att ni tittar i pärmen tillsammans",
          detail:
            "Tio minuter av kaffet, och pappa kan uppfatta det som att ni kontrollerar honom. Anna ser trött ut.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "h3_parm" },
              { t: "learn", who: ["du"], fact: "h3_pappa_sager" },
            ],
            next: "H3.kok",
            log: "Du bad pappa att ni tittade i pärmen tillsammans.",
          }),
        },
      ],
    },
    {
      id: "H3.kok",
      case: "H3",
      title: "Köksbordet",
      mode: "ovning",
      setClock: 160640,
      hint: "Varför slutade det fungera? Fråga innan något skärps.",
      reflect: "Vad hade ändrats sedan i november, och vem visste det?",
      body: (c) => [
        ...(c.is("h3_sett")
          ? [{ text: "Du kom klockan tolv. Pappa och du har pärmen uppslagen mellan er när Anna ringer på." }]
          : []),
        {
          text: "Pärmen har en rad per kväll, med datum, tid och signatur. Elva av raderna i mars är likadana:",
        },
        { kind: "notis" as const, text: "18.05. Brukaren avböjer insats. /HT" },
        {
          text: "Spisvaktens lilla lampa ovanför plattorna är släckt. Sladden ligger hoprullad bakom brödrosten.",
        },
        ...(c.flag("pb1_beslut") === "vardighet"
          ? [
              {
                who: "bengt",
                text: "”Jag vet vad det står där. Jag har inte bett dem gå. Jag har bara sagt att jag redan har ätit.”",
              },
            ]
          : []),
        ...(!(c.flag("pb1_beslut") === "vardighet")
          ? [{ who: "bengt", text: "”Det är ingen fara. De kommer i onödan.”" }]
          : []),
        ...(!c.is("h3_sett") ? [{ text: "Anna tittar ut genom fönstret." }] : []),
      ],
      choices: [
        {
          id: "varfor",
          label:
            "Fråga honom vad som har hänt sedan i november, med hemtjänsten och med spisvakten, och låt honom berätta",
          detail: "Det kan ta en stund, och kaffet kallnar. Han kan säga att det inte är något.",
          minutes: 20,
          resolve: () => ({
            minutes: 20,
            effects: [
              { t: "learn", who: ["du", "anna"], fact: "h3_orsak" },
              { t: "set", k: "h3_orsak_kand", v: true },
              {
                t: "trust",
                who: "bengt",
                d: 1,
                why: "Någon frågade varför, i stället för att säga vad han borde.",
              },
            ],
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "visat",
                why: "Du frågade den som använder det, innan något skärptes. Det var så du fick veta att besöken kommer efter att han redan ätit, att det är en ny person nästan varje kväll och att spisvakten stänger av när han steker.",
              },
            ],
            next: "H3.forslag",
            log: "Du frågade pappa vad som hänt sedan i november.",
          }),
        },
        {
          id: "skarp",
          label: "Säg att han måste släppa in dem, annars får ni prata om boende igen",
          detail: "Tydligt. Pappa vet vad som står på spel. Anna slipper vara den som säger det.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              {
                t: "trust",
                who: "bengt",
                d: -1,
                why: "Han fick ett hot i stället för en fråga, i sitt eget kök.",
              },
            ],
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "ej",
                why: "Du skärpte kravet innan du visste varför det inte används. Pappa får ett ultimatum om något som kan ha en enkel förklaring.",
              },
            ],
            next: "H3.forslag",
            log: "Du sa till pappa att han måste släppa in dem.",
          }),
        },
        {
          id: "koppla",
          label: "Koppla in spisvakten igen och sätt en lapp på den: ”RÖR EJ”",
          detail: "Fem minuter, och spisvakten fungerar igen innan ni åker hem. Säkerheten först.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "delvis",
                why: "Spisvakten fungerar igen i kväll. Men du vet inte varför den drogs ur, och om orsaken finns kvar drar han ur den igen.",
              },
            ],
            next: "H3.forslag",
            log: "Du kopplade in spisvakten och satte en lapp på den.",
          }),
        },
      ],
    },
    {
      id: "H3.forslag",
      case: "H3",
      title: "Vad ni gör nu",
      mode: "ovning",
      setClock: 160680,
      hint: "Vem ska äga det här, och vem bor här?",
      body: (c) => [
        ...(c.is("h3_orsak_kand")
          ? [
              {
                who: "bengt",
                text: "”Klockan fem har jag ätit med er mamma i femtio år. Sedan kommer det en ny flicka klockan sex och frågar om jag har ätit.” Han skrattar till. ”Och den där piper när jag steker strömming.”",
              },
            ]
          : []),
        ...(c.is("h3_orsak_kand") ? [{ who: "anna", text: "”Varför har du inte sagt det?”" }] : []),
        ...(c.is("h3_orsak_kand") ? [{ who: "bengt", text: "”Ingen frågade.”" }] : []),
        ...(c.is("h3_orsak_kand") && c.is("h1_viktor_ringer")
          ? [{ text: "Pappa nickar mot telefonen på hallbyrån." }]
          : []),
        ...(c.is("h3_orsak_kand") && c.is("h1_viktor_ringer")
          ? [{ who: "bengt", text: "”Viktor visste om strömmingen. Han ringer ju klockan nio.”" }]
          : []),
        ...(c.is("h3_orsak_kand") && c.is("h1_viktor_ringer")
          ? [{ text: "Anna ställer ner koppen. Den slår i fatet." }]
          : []),
        ...(!c.is("h3_orsak_kand")
          ? [{ text: "Pappa sitter med händerna runt koppen. Anna tittar på dig." }]
          : []),
      ],
      choices: [
        {
          id: "tillsammans",
          label:
            "Ring hemtjänsten med pappa på måndag och be om besök 16.30 och färre personer. Be leverantören ställa om spisvakten för stekpannan. Pappa skriver själv i pärmen när något inte fungerar, och ni tittar i den tillsammans första söndagen i juni.",
          detail:
            "Två samtal på måndag. Pappa bestämmer, och det är inte säkert att kommunen kan flytta tiden.",
          minutes: 20,
          when: (c) => c.is("h3_orsak_kand"),
          resolve: () => ({
            minutes: 20,
            effects: [
              { t: "set", k: "h3_plan", v: "pappa" },
              { t: "trust", who: "bengt", d: 1, why: "Planen byggde på det han själv sa, och han äger den." },
            ],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "visat",
                why: "Ni justerade det som infördes med den som använder det, pappa äger det i sitt eget hem, och det finns ett datum för nästa gång ni tittar på det.",
              },
            ],
            next: "H3.juni",
            log: "Du föreslog att ni ändrar tiden och spisvakten med pappa, att han skriver i pärmen och att ni följer upp i juni.",
          }),
        },
        {
          id: "tillsammans_ovet",
          label:
            "Ring hemtjänsten med pappa på måndag och fråga vad som kan göras annorlunda. Pappa skriver själv i pärmen när något inte fungerar, och ni tittar i den tillsammans första söndagen i juni.",
          detail: "Två samtal på måndag. Pappa bestämmer, men ingen vet än vad som ska ändras.",
          minutes: 20,
          when: (c) => !c.is("h3_orsak_kand"),
          resolve: () => ({
            minutes: 20,
            effects: [
              { t: "set", k: "h3_plan", v: "pappa_ovet" },
              { t: "trust", who: "bengt", d: 1, why: "Han fick vara med och bestämma." },
            ],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "delvis",
                why: "Pappa äger det, och det finns ett datum. Men ni vet inte varför det gled, och då vet ni inte vad som ska justeras.",
              },
            ],
            next: "H3.juni",
            log: "Du föreslog att ni ringer hemtjänsten med pappa och följer upp i juni.",
          }),
        },
        {
          id: "du_ringer",
          label: "Säg att du ringer hemtjänsten varje måndag och kollar att besöken blivit av",
          detail: "Det tar fem minuter i veckan, och du vet hur det går. Du bor två timmar bort.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "h3_plan", v: "du" }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "delvis",
                why: "Det finns en uppföljning, men den vilar på någon som inte finns där. Pappa blir den som det kontrolleras om, inte den som äger det.",
              },
            ],
            next: "H3.juni",
            log: "Du sa att du ringer hemtjänsten varje måndag.",
          }),
        },
        {
          id: "anna",
          label: "Be Anna hålla koll, eftersom hon bor närmast",
          detail:
            "Anna är tio minuter bort och vet redan mest. Hon har nyss börjat sova igen, och torsdagarna har hon kören.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "set", k: "h3_plan", v: "anna" },
              { t: "trust", who: "anna", d: -1, why: "Det hon hoppats slippa landade hos henne igen." },
            ],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "ej",
                why: "Ägarskapet hamnade hos den som redan bar det i november, inte hos den som bor där. Ingen justerade det som slutat fungera, och ingen bestämde när ni tittar på det igen.",
              },
            ],
            next: "H3.juni",
            log: "Du bad Anna hålla koll.",
          }),
        },
        {
          id: "sluta",
          label: "Säg upp kvällsbesöken, eftersom han ändå inte vill ha dem",
          detail: "Pappa får som han säger, och ingen behöver tjata på honom om sitt eget hem.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "h3_plan", v: "sagt_upp" }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "ej",
                why: "Besöken slutade användas av skäl som går att åtgärda: tiden, personerna, spisen. Att säga upp dem tar bort det som var pappas egen plan.",
              },
            ],
            next: "H3.juni",
            log: "Du föreslog att ni säger upp kvällsbesöken.",
          }),
        },
      ],
    },
    {
      id: "H3.juni",
      case: "H3",
      title: "Första söndagen i juni",
      mode: "ovning",
      setClock: 231180,
      perspective: "bengt",
      body: (c) => [
        {
          text: "Syrenen utanför köksfönstret har slagit ut. Bengt har ställt fram kopparna med guldkant redan klockan tolv.",
        },
        ...(c.flag("h3_plan") === "pappa"
          ? [
              {
                text: "Pärmen ligger på köksbordet, inte på hallbyrån. Hemtjänsten kommer halv fem nu, oftast samma två. En av dem, Malva, steker strömmingen åt honom på fredagarna. Spisvaktens lampa lyser. I pärmen har han själv skrivit på tre ställen, med versaler. Ett av dem: ”NY TJEJ IGEN. BRA ÄNDÅ.”",
              },
            ]
          : []),
        ...(c.flag("h3_plan") === "pappa_ovet"
          ? [
              {
                text: "Pärmen ligger på köksbordet. Hemtjänsten kommer fortfarande klockan sex. Bengt har skrivit ”HAR REDAN ÄTIT” på fyra rader. Han vet inte om någon läser det.",
              },
            ]
          : []),
        ...(c.flag("h3_plan") === "du"
          ? [
              {
                text: "Barnet ringer hemtjänsten varje måndag. Bengt vet det, för hemtjänsten nämner det. Han har slutat säga till dem att han har ätit. Han säger att det är ingen fara.",
              },
            ]
          : []),
        ...(c.flag("h3_plan") === "anna"
          ? [
              {
                text: "Anna har varit här tre kvällar i veckan sedan april. Hon har inte varit på kören sedan påsk. Hon somnar i soffan efter Rapport. Bengt lägger en filt över henne.",
              },
            ]
          : []),
        ...(c.flag("h3_plan") === "sagt_upp"
          ? [
              {
                text: "Ingen kommer på kvällarna längre. I maj glömde han plattan på igen. Det luktade bränt när Anna kom, och den här gången sa hon ingenting alls.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "vidare",
          label: "Tillbaka till dig själv",
          resolve: () => ({ next: "H3.slut" }),
        },
      ],
    },
    {
      id: "H3.slut",
      case: "H3",
      title: "Efteråt",
      mode: "ovning",
      cards: ["jamforelse_skarpa_justera"],
      body: (c) => [
        ...(!(c.flag("h3_plan") === "anna") && c.flag("pb1_beslut") === "vardighet"
          ? [
              {
                kind: "tanke" as const,
                text: "Det som infördes i november var pappas eget förslag. Det var behoven som ändrades sedan: klockan fem, de nya ansiktena, strömmingen. Han kunde berätta om alla tre.",
              },
            ]
          : []),
        ...(!(c.flag("h3_plan") === "anna") &&
        !(c.flag("pb1_beslut") === "vardighet") &&
        c.flag("h1_mote") === "pappa_forst"
          ? [
              {
                kind: "tanke" as const,
                text: "Det som infördes i november var nästan exakt det pappa skrev på kuvertet. Det var behoven som ändrades sedan, och han kunde berätta om dem.",
              },
            ]
          : []),
        ...(!(c.flag("h3_plan") === "anna") &&
        !(c.flag("pb1_beslut") === "vardighet") &&
        !(c.flag("h1_mote") === "pappa_forst")
          ? [
              {
                kind: "tanke" as const,
                text: "Pappa sa ja på mötet i november. Ni tog hans ja som ett ja till hur allt skulle göras: tiden, spisvakten, vem som kommer.",
              },
            ]
          : []),
        {
          kind: "efterord" as const,
          text: "Det här var en övning i familjen. Den räknas inte mot något intyg, men det du visade syns i profilen. Den som bor där är den som kan äga det som införs i hans hem.",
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

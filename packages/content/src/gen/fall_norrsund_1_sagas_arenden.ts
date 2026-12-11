// Genererad från packages/content/fall/norrsund-1-sagas-arenden.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_norrsund_1_sagas_arenden: FallFil = {
  info: {
    id: "N1",
    title: "Sagas ärenden",
    arena: "offentlig",
    ansvar: "samordnare",
    uppdrag:
      "Du är biståndshandläggare på Biståndsenheten i Norrsunds kommun och samordnar ärendefördelningen. Du är inte chef. En kollega har synpunkter på den nyanställda.",
    spar: "norrsund",
  },
  quest: undefined,
  facts: {
    n1_ingalill: "Inga-Lill säger att Saga är för långsam och att hon inte är gjord för telefonen.",
    n1_fordelning:
      "Under sommaren fördelade Inga-Lill alla nya ärenden med demensutredning till Saga, eftersom hon ”behövde lära sig”. De tar tre gånger så lång tid som andra ärenden.",
    n1_saga:
      "Saga säger att hon inte vågat säga att hon har alla demensutredningarna, eftersom hon trodde att det var så det skulle vara för nya.",
    dok_lista:
      "Underlag: Öppna ärenden per handläggare, måndag vecka 36 | Inga-Lill: 14 öppna, äldsta 9 dagar ¶ Kemal: 16 öppna, äldsta 11 dagar ¶ Saga: 11 öppna, äldsta 34 dagar ¶ Du: 13 öppna, äldsta 8 dagar ¶ Handläggningstid enligt riktlinjen: 30 dagar.",
  },
  characters: {
    therese: {
      id: "therese",
      name: "Therese Wahlberg",
      role: "enhetschef på Biståndsenheten",
      mandate:
        "Chef sedan i våras. Beslutar om ärendefördelning, arbetstid och vem som gör vad, och om insatser över handläggarnas delegation. Föredrar enhetens ärenden för nämnden.",
    },
    ingalill: {
      id: "ingalill",
      name: "Inga-Lill Holm",
      role: "biståndshandläggare",
      mandate:
        "Tjugotvå år på enheten. Kan regelverket utantill och är den alla frågar. Har ingen chefsroll, men fördelade ärendena under sommaren.",
    },
    kemal: {
      id: "kemal",
      name: "Kemal Aydin",
      role: "biståndshandläggare",
      mandate:
        "Anställd i två år. Snabb, rak och bra på siffror. Gör enhetens scheman, fast ingen har bett honom.",
    },
    saga: {
      id: "saga",
      name: "Saga Lind",
      role: "biståndshandläggare",
      mandate: "Anställd sedan juni, direkt från socionomutbildningen. Säger sällan något på mötena.",
    },
  },
  start: false,
  offer: {
    id: "o-N1",
    scene: "N1.start",
    kind: "ovning",
    skill: "F5",
    crits: ["O1", "O2", "O3"],
    label: "Spåret i Norrsund, steg A: Sagas ärenden",
  },
  scenes: [
    {
      id: "N1.start",
      case: "N1",
      title: "Måndag morgon",
      mode: "ovning",
      setClock: 353300,
      freshCase: true,
      cards: ["kalla_attribution", "jamforelse_person_lage"],
      hint: "Vad har du faktiskt sett, och vad är Inga-Lills förklaring av det?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_lista" }],
      body: () => [
        {
          text: "Biståndsenheten ligger på tredje våningen i kommunhuset i Norrsund, längst in i korridoren efter ekonomi. Det luktar kaffe och nyrengjord matta. Fönstren vetter mot busstorget.",
        },
        {
          text: "Inga-Lill står vid din dörr med en kopp i handen. Hon har varit här i tjugotvå år och vet var varje paragraf står. Hon säger det lågt, som när man säger något för någons eget bästa.",
        },
        {
          who: "ingalill",
          text: "”Har du sett Sagas lista? Trettiofyra dagar på det äldsta. Hon är för långsam, och hon är inte gjord för telefonen. Jag säger det bara, innan Therese ser det.”",
        },
        { text: "Bakom henne, i rummet mittemot, sitter Saga med hörlurar och stängd dörr." },
      ],
      choices: [
        {
          id: "haller_med",
          label: "”Ja, jag har märkt det. Hon har nog lite svårt att komma igång.”",
          detail:
            "Inga-Lill vet vad hon talar om, och det är skönt att vara överens en måndag. Saga är inte här och kan inte säga något.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [
              { t: "set", k: "n1_bild", v: "langsam" },
              { t: "learn", who: ["du"], fact: "n1_ingalill" },
            ],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "ej",
                why: "Det du har sett är en siffra på en lista: trettiofyra dagar. ”Långsam” och ”inte gjord för telefonen” är Inga-Lills förklaring, och nu har du gjort den till er gemensamma.",
              },
            ],
            next: "N1.innan",
            log: "Du höll med Inga-Lill om att Saga har svårt att komma igång.",
          }),
        },
        {
          id: "overbelastad",
          label: "”Hon är nog bara överbelastad. Det är mycket att lära sig första hösten.”",
          detail:
            "Det är vänligt, och du försvarar någon som inte är här. Det är också en förklaring som ingen har kontrollerat.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [
              { t: "set", k: "n1_bild", v: "overbelastad" },
              { t: "learn", who: ["du"], fact: "n1_ingalill" },
            ],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "delvis",
                why: "Du värjer dig mot Inga-Lills omdöme, men lägger själv till ett motiv. En vänlig gissning är också en gissning, och den styr hur ni pratar om Saga.",
              },
            ],
            next: "N1.innan",
            log: "Du sa att Saga nog är överbelastad.",
          }),
        },
        {
          id: "sett",
          label:
            "”Det jag ser är att hennes äldsta ärende är trettiofyra dagar. Vad det beror på vet jag inte än.”",
          detail:
            "Det låter torrt, och Inga-Lill kan ta det som att du inte litar på henne. Ni har ingen förklaring när hon går.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "set", k: "n1_bild", v: "oppen" },
              { t: "learn", who: ["du"], fact: "n1_ingalill" },
            ],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "visat",
                why: "Du skilde det du har sett, en siffra, från förklaringen, och höll förklaringen öppen. Inga-Lill fick säga sitt utan att det blev er gemensamma bild.",
              },
            ],
            next: "N1.innan",
            log: "Du skilde siffran från förklaringen.",
          }),
        },
      ],
    },
    {
      id: "N1.innan",
      case: "N1",
      title: "Innan du gör något",
      mode: "ovning",
      setClock: 353340,
      hint: "Vilka förklaringar finns det? Vad skulle skilja dem åt?",
      body: (c) => [
        ...(c.flag("n1_bild") === "langsam"
          ? [{ text: "Inga-Lill nickar och går. Hon ser nöjd ut, på det sätt man ser ut när man fått rätt." }]
          : []),
        ...(c.flag("n1_bild") === "overbelastad"
          ? [{ text: "Inga-Lill höjer ett ögonbryn. ”Det är vi allihop”, säger hon och går." }]
          : []),
        ...(c.flag("n1_bild") === "oppen"
          ? [
              {
                text: "Inga-Lill ser på dig en stund. ”Du får väl ta reda på det då”, säger hon, inte ovänligt.",
              },
            ]
          : []),
        {
          text: "Therese har bett dig ta fram en bild av ärendeläget till veckomötet på torsdag. Sagas siffra kommer att synas där, oavsett vad du gör.",
        },
        {
          kind: "tanke" as const,
          text: "Trettiofyra dagar kan betyda flera saker. Hon kan vara långsam. Hon kan ha fått tyngre ärenden. Något kan ha fastnat hos någon annan.",
        },
      ],
      choices: [
        {
          id: "therese",
          label: "Säg till Therese att Saga behöver stöd med tempot, innan torsdagens möte",
          detail:
            "Det är omtänksamt att förvarna, och chefen ska veta. Det bygger på att det handlar om tempo.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F5",
                crit: "O2",
                level: "ej",
                why: "Du gick till chefen med en förklaring som ingen prövat. Om det inte handlar om tempo har du gett Therese en bild av Saga som är svår att ta tillbaka.",
              },
            ],
            next: "N1.saga",
            log: "Du sa till Therese att Saga behöver stöd med tempot.",
          }),
        },
        {
          id: "kemal",
          label: "Fråga Kemal, som sitter bredvid Saga, vad han tror",
          detail: "Fem minuter, och han ser henne varje dag. Han säger vad han tycker.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F5",
                crit: "O2",
                level: "delvis",
                why: "Du sökte en annan bild, vilket är bra. Men du frågade efter en tolkning, inte efter något som går att kontrollera. Nu finns det två gissningar i stället för en.",
              },
            ],
            next: "N1.saga",
            log: "Du frågade Kemal vad han tror om Saga.",
          }),
        },
        {
          id: "arendetyper",
          label: "Ta fram vilka slags ärenden var och en har, och vem som fördelade dem i somras",
          detail:
            "En halvtimme i verksamhetssystemet en måndag när du har egna ärenden. Det kan visa sig att det inte finns något att se.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [
              { t: "set", k: "n1_kollat", v: true },
              { t: "learn", who: ["du"], fact: "n1_fordelning" },
            ],
            observe: [
              {
                skill: "F5",
                crit: "O2",
                level: "visat",
                why: "Du sökte något som skiljer förklaringarna åt: om ärendena är olika tunga. Det går att kontrollera, och det svarar på frågan oavsett vilken förklaring som stämmer.",
              },
            ],
            next: "N1.saga",
            log: "Du tog fram vilka ärenden var och en har och vem som fördelade dem.",
          }),
        },
      ],
    },
    {
      id: "N1.saga",
      case: "N1",
      title: "Samtidigt hos Saga",
      mode: "ovning",
      setClock: 353490,
      perspective: "saga",
      body: (c) => [
        {
          text: "Saga har hörlurarna på för att slippa höra korridoren, inte för att lyssna på något. På skärmen har hon fyra utredningar öppna. Alla fyra handlar om minnet. Alla fyra kräver läkarintyg, anhörigsamtal och hembesök, och två av de anhöriga är arga.",
        },
        { text: "Hon har räknat på det. Om hon tar en i taget blir den sista klar i november." },
        {
          text: "Ingen har sagt att de andra har andra slags ärenden. Hon antog att det var så det var för den som är ny. Man klagar inte första hösten. Man gör sitt bästa och hoppas att ingen ser listan.",
        },
        ...(c.flag("n1_bild") === "langsam"
          ? [
              {
                text: "I korridoren hör hon Inga-Lills röst och sitt eget namn. Hon skruvar upp ljudet, fast det inte spelas något.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "vidare",
          label: "Vidare",
          resolve: () => ({ next: "N1.torsdag" }),
        },
      ],
    },
    {
      id: "N1.torsdag",
      case: "N1",
      title: "Torsdag före mötet",
      mode: "ovning",
      setClock: 357645,
      hint: "Vad säger det nya om hur Saga fått sina ärenden, och inte bara om Saga?",
      body: (c) => [
        ...(c.is("n1_kollat")
          ? [
              {
                kind: "tanke" as const,
                text: "Elva av Sagas ärenden är demensutredningar. Inga-Lill och Kemal har inga. Det var Inga-Lill som fördelade dem i somras.",
              },
            ]
          : []),
        ...(!c.is("n1_kollat")
          ? [{ text: "På väg till mötet stannar Saga dig i korridoren. Hon tittar ner i golvet." }]
          : []),
        ...(!c.is("n1_kollat")
          ? [
              {
                who: "saga",
                text: "”Jag vet att min lista ser dålig ut. Alla mina är demensutredningar. Inga-Lill sa att jag behövde lära mig dem. Jag trodde att det var så det skulle vara.”",
              },
            ]
          : []),
        ...(c.is("n1_kollat")
          ? [
              {
                text: "Saga kommer förbi din dörr med en pärm. Du frågar hur hon har det, och hon säger det till sist, tyst: att hon inte vågat säga att hon har alla demensutredningarna.",
              },
            ]
          : []),
        { text: "Mötet börjar om en kvart. Therese har ärendeläget uppe på skärmen." },
      ],
      choices: [
        {
          id: "sla_ihop",
          label: "Säg på mötet att Saga har haft det tufft men är på väg, och gå vidare",
          detail:
            "Det skyddar Saga och undviker en diskussion om Inga-Lills fördelning inför alla. Ingen behöver ta ställning till något.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "learn", who: ["du"], fact: "n1_saga" }],
            observe: [
              {
                skill: "F5",
                crit: "O3",
                level: "delvis",
                why: "Du ändrade bilden av Saga, men lade ner frågan. Det nya säger något om hur ärendena fördelas, och det ligger kvar oförändrat till nästa nyanställd.",
              },
            ],
            next: "N1.slut",
            log: "Du sa att Saga haft det tufft men är på väg.",
          }),
        },
        {
          id: "tempo",
          label: "Håll fast vid att Saga behöver stöd med tempot, men nämn att hon har tunga ärenden",
          detail: "Det är sant att hon behöver stöd, och du slipper backa från det du sagt i veckan.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "learn", who: ["du"], fact: "n1_saga" }],
            observe: [
              {
                skill: "F5",
                crit: "O3",
                level: "ej",
                why: "Det nya ändrar vad som hänt: listan speglar fördelningen, inte tempot. Du höll fast vid den del av den första bilden som nu är det minsta i saken.",
              },
            ],
            next: "N1.slut",
            log: "Du höll fast vid att Saga behöver stöd med tempot.",
          }),
        },
        {
          id: "fordelningen",
          label:
            "Säg att listan speglar hur ärendena fördelades i somras, och föreslå att ni ser över fördelningen av de tunga utredningarna",
          detail: "Inga-Lill sitter i rummet, och det var hon som fördelade. Det kan bli en tyst minut.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "set", k: "n1_saga_hord", v: true },
              { t: "add", k: "saga_utrymme", d: 1 },
              { t: "learn", who: ["du"], fact: "n1_saga" },
              {
                t: "trust",
                who: "saga",
                d: 1,
                why: "Någon såg vad listan faktiskt visade och sa det högt.",
                refs: ["7", "41"],
              },
            ],
            observe: [
              {
                skill: "F5",
                crit: "O3",
                level: "visat",
                why: "Du lät det nya ändra bilden, inte bara av Saga utan av vad som hänt: ärendena var olika tunga och fördelade på ett visst sätt. Du tog det dit det kan ändras.",
              },
            ],
            next: "N1.slut",
            log: "Du sa att listan speglar fördelningen och föreslog att ni ser över den.",
          }),
        },
      ],
    },
    {
      id: "N1.slut",
      case: "N1",
      title: "Veckan efter",
      mode: "ovning",
      setClock: 368170,
      body: (c) => [
        ...(c.is("n1_saga_hord")
          ? [
              {
                text: "Therese har ändrat fördelningen: demensutredningarna går nu runt. Inga-Lill tog två själv, utan att säga något. På fredagen står Saga i din dörr med en fråga om ett läkarintyg. Det är första gången hon frågar något.",
              },
            ]
          : []),
        ...(!c.is("n1_saga_hord")
          ? [
              {
                text: "Saga har fortfarande alla demensutredningarna. Listan ser lite bättre ut, eftersom hon jobbat kvällar. Hon säger hej i korridoren, och sedan ingenting.",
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

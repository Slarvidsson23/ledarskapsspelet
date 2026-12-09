// Genererad från packages/content/fall/aterringningen.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_aterringningen_variant_md: FallFil = {
  info: {
    id: "V15",
    title: "Återringningen",
    arena: "naringsliv",
    ansvar: "medarbetare",
    karna: "brutet-lofte",
    uppdrag:
      "Du är kundansvarig i kundtjänsten. Du lovade Fatima på ett bageri att ringa tillbaka om fakturafelet före fredag och ringde inte.",
  },
  quest: undefined,
  facts: {
    v15_lofte:
      "I tisdags lovade du Fatima att ringa tillbaka senast fredag om varför hennes faktura var dubbelt så hög. Fredagen gick. Du ringde inte.",
    v15_behov:
      "Fatima behövde veta före löneutbetalningen om hon skulle betala hela fakturan. Hon vill kunna nå någon som ser hennes ärende, inte vänta på ett samtal.",
    v15_dok:
      "Underlag: Ärende 48 211, Fatima Rahimi, bageri | Tisdag: kund ringer, fakturan dubbelt så hög som vanligt. Utlovat: återkoppling senast fredag. ¶ Torsdag: orsak hittad, mätaravläsning registrerad två gånger. Faktura rättad, mellanskillnad 6 480 kr. ¶ Fredag: inbetalning av hela den ursprungliga fakturan. ¶ Återbetalning: inte beställd. ¶ Kontaktväg: telefon.",
  },
  characters: {
    fatima: {
      id: "fatima",
      name: "Fatima Rahimi",
      role: "ägare av ett bageri, kund sedan sju år",
      mandate: "Betalar fakturorna. Kan säga upp avtalet med en månads varsel.",
    },
  },
  start: false,
  offer: {
    id: "o-V15",
    scene: "V15.start",
    kind: "prov",
    skill: "F2",
    crits: ["R1", "R2", "R3"],
    label: "Nytt prov: Återringningen",
    karna: "brutet-lofte",
  },
  scenes: [
    {
      id: "V15.start",
      case: "V15",
      title: "Måndag",
      mode: "prov",
      setClock: 500,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v15_dok" }],
      body: (c) => [
        {
          text: "Du är kundansvarig i kundtjänsten på ett energibolag. Fakturafelet är rättat sedan i torsdags: en mätaravläsning hade registrerats två gånger. Du lovade att ringa Fatima före fredag, och det gjorde du inte. Hon ringer nu.",
        },
        {
          text: "Det är måndag morgon och kontorslandskapet fylls sakta. Skärmen ovanför gången visar redan sju i kö. Du har headsetet på och Fatimas ärende uppe, med din egen anteckning från tisdagen överst: ”Ring tillbaka senast fre.”",
        },
        {
          who: "fatima",
          text: "”Jag har väntat på att ni skulle ringa. Jag betalade hela fakturan i fredags, för säkerhets skull.”",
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
          id: "namnge",
          label: "”Jag lovade att ringa dig senast fredag, och jag ringde inte. Det var fel av mig.”",
          detail:
            "Obekvämt, och det blir du som sätter ord på det innan hon har sagt något. Det kan låta som en bekännelse hon inte bett om.",
          resolve: () => ({
            effects: [
              { t: "learn", who: ["du"], fact: "v15_lofte" },
              {
                t: "trust",
                who: "fatima",
                d: 1,
                why: "Hon fick höra vad du lovade och att du inte höll det, utan bortförklaring.",
                refs: ["60"],
              },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "visat",
                why: "Du sa vad du lovade, när, och att du inte höll det, utan att förklara bort det.",
              },
            ],
            next: "V15.lyssna",
            log: "Du sa till Fatima vad du lovade och att du inte höll det.",
          }),
        },
        {
          id: "miss",
          label: "”Ja, det blev lite fel i förra veckan.”",
          detail: "Ett erkännande utan att älta, så att ni kan gå vidare till det som behöver lösas.",
          resolve: () => ({
            effects: [{ t: "learn", who: ["du"], fact: "v15_lofte" }],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "delvis",
                why: "Du tar upp det, men säger inte vad du lovade eller att du inte höll det. Fatima får själv fylla i.",
              },
            ],
            next: "V15.lyssna",
            log: "Du sa att det blev rörigt.",
          }),
        },
        {
          id: "forklara",
          label: "”Vi hade ett utskick som strulade i torsdags. Hela kundtjänsten var upptagen.”",
          detail: "Skälen är sanna, och utan dem kan det se ut som att du inte brydde dig.",
          resolve: () => ({
            effects: [
              { t: "learn", who: ["du"], fact: "v15_lofte" },
              {
                t: "trust",
                who: "fatima",
                d: -1,
                why: "Hon fick höra varför, men inte att du såg vad det kostade henne.",
                refs: ["60"],
              },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "ej",
                why: "Skälet kan vara sant, men det används för att slippa ansvaret. Fatima får försvara sig mot omständigheterna i stället för att bli lyssnad på.",
              },
            ],
            next: "V15.lyssna",
            log: "Du förklarade varför du inte hann.",
          }),
        },
        {
          id: "gottgor",
          label: "Börja med att erbjuda något som gör det bättre nu",
          detail: "Konkret, och hon får något i handen direkt i stället för ord.",
          resolve: () => ({
            effects: [{ t: "learn", who: ["du"], fact: "v15_lofte" }],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "ej",
                why: "Erbjudandet kan vara generöst, men det kommer före det du lovade och inte höll. Fatima får ta ställning till ett förslag innan någon har sagt vad som hände.",
              },
            ],
            next: "V15.lyssna",
            log: "Du började med att erbjuda något som kunde göra det bättre.",
          }),
        },
      ],
    },
    {
      id: "V15.lyssna",
      case: "V15",
      title: "Vad väntan kostade",
      mode: "prov",
      body: () => [
        {
          text: "Det är tyst i luren. I bakgrunden hörs en ugnslucka och någon som frågar efter kanelbullarna. Fatima väntar på vad du ska säga.",
        },
      ],
      choices: [
        {
          id: "fraga",
          label: "Fråga vad väntan ledde till för henne, och vänta på svaret",
          detail: "Hon kan bli arg, och du har inget svar att ge på det hon säger. Det tar den tid det tar.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "learn", who: ["du"], fact: "v15_behov" }],
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "visat",
                why: "Du frågade efter följden och lät henne svara. Det var då hon sa vad hon egentligen behövde.",
              },
            ],
            next: "V15.forslag",
            log: "Du frågade Fatima vad väntan ledde till.",
          }),
        },
        {
          id: "lova",
          label: "Säg att det inte ska hända igen",
          detail: "Tydligt och kort, och hon vet var hon har dig.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "ej",
                why: "Löftet kommer innan du vet vad det förra kostade. Fatima får inte berätta vad väntan ledde till.",
              },
            ],
            next: "V15.forslag",
            log: "Du sa att det inte ska hända igen.",
          }),
        },
        {
          id: "gissa",
          label: "Säg att du förstår att väntan ställde till det, och fråga om det stämmer",
          detail: "Visar att du har tänkt på det, och hon slipper förklara något som är obehagligt att säga.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "delvis",
                why: "Du öppnade för henne, men med en färdig tolkning. Fatima höll med om att det var besvärligt, men sa inte vad hon behövde.",
              },
            ],
            next: "V15.forslag",
            log: "Du sa att du förstod att väntan ställde till det.",
          }),
        },
      ],
    },
    {
      id: "V15.forslag",
      case: "V15",
      title: "Hur det blir nu",
      mode: "prov",
      body: (c) => [
        ...(c.knows("du", "v15_behov")
          ? [
              {
                who: "fatima",
                text: "”Jag vill inte att du ska ringa mig. Jag vill kunna skriva till någon som ser mitt ärende, när jag har tid. Jag står vid ugnen klockan fem.”",
              },
            ]
          : []),
        ...(!c.knows("du", "v15_behov") ? [{ text: "Fatima väntar på vad du föreslår." }] : []),
        { text: "Två förslag är rimliga." },
      ],
      choices: [
        {
          id: "fast_tid",
          label:
            "Föreslå att du ringer Fatima varje fredag tills pengarna är tillbaka, även om inget har hänt",
          detail:
            "Förutsägbart, även dagar när inget är klart. Det är ett nytt löfte, och det första höll du inte.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v15_forslag", v: "fast_tid" }],
            next: "V15.senare",
            log: "Du föreslog ett besked på fast tid, även när svaret inte är klart.",
          }),
        },
        {
          id: "direkt",
          label:
            "Föreslå att Fatima får ärendets nummer och kan skriva direkt i ärendet, och att du lägger till henne i dag",
          detail: "Hon slipper gå via dig. Du släpper kontrollen över vad hon får veta och när.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v15_forslag", v: "direkt" }],
            next: "V15.senare",
            log: "Du föreslog en direkt väg till den som vet.",
          }),
        },
      ],
    },
    {
      id: "V15.senare",
      case: "V15",
      title: "Fredag",
      mode: "prov",
      setClock: 6640,
      body: (c) => [
        ...(c.flag("v15_forslag") === "fast_tid"
          ? [{ kind: "notis" as const, text: "Kalendern, 14.30: ”Ring Fatima Rahimi.”" }]
          : []),
        ...(c.flag("v15_forslag") === "direkt"
          ? [
              {
                kind: "notis" as const,
                text: "Ärendesystemet, 14.30: ”Fatima Rahimi har inte fått åtkomst till ärendet. Inbjudan är inte skickad.”",
              },
            ]
          : []),
        {
          text: "Kön har tjugo väntande, och din chef vill ha veckorapporten klockan tre. Den lyser rött i hörnet av skärmen.",
        },
      ],
      choices: [
        {
          id: "hall_fast_ovetande",
          label: "Ring Fatima nu: ”Återbetalningen är beställd. Den kommer på tisdag.”",
          detail: "Några minuter mitt i allt annat, och svaret är fortfarande inte klart.",
          minutes: 3,
          when: (c) => c.flag("v15_forslag") === "fast_tid" && !c.knows("du", "v15_behov"),
          resolve: () => ({
            minutes: 3,
            effects: [
              { t: "set", k: "v15_holl", v: true },
              { t: "trust", who: "fatima", d: 1, why: "Beskedet kom på utsatt tid." },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "visat",
                why: "Du höll en konkret överenskommelse på utsatt tid, en dag när svaret inte var klart och det var lätt att vänta.",
              },
            ],
            next: "V15.slut",
            log: "Du skickade beskedet på utsatt tid.",
          }),
        },
        {
          id: "hall_fast",
          label: "Ring Fatima nu: ”Återbetalningen är beställd. Den kommer på tisdag.”",
          detail: "Några minuter mitt i allt annat, och svaret är fortfarande inte klart.",
          minutes: 3,
          when: (c) => c.flag("v15_forslag") === "fast_tid" && c.knows("du", "v15_behov"),
          resolve: () => ({
            minutes: 3,
            effects: [{ t: "set", k: "v15_holl", v: true }],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "delvis",
                why: "Du höll det du lovade på utsatt tid. Men Fatima hade sagt vad hon behövde, och det var inte ett besked från dig.",
              },
            ],
            next: "V15.slut",
            log: "Du skickade beskedet på utsatt tid.",
          }),
        },
        {
          id: "hall_direkt",
          label: "Skicka inbjudan till ärendet nu, och skriv en rad om att återbetalningen kommer på tisdag",
          detail: "Några minuter, mitt i allt annat.",
          minutes: 5,
          when: (c) => c.flag("v15_forslag") === "direkt",
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "set", k: "v15_holl", v: true },
              {
                t: "trust",
                who: "fatima",
                d: 1,
                why: "Det du lovade blev av, och det var det hon själv bett om.",
              },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "visat",
                why: "Du höll en konkret överenskommelse i tid. Den gav Fatima det hon själv sagt att hon behövde.",
              },
            ],
            next: "V15.slut",
            log: "Du ordnade den direkta vägen.",
          }),
        },
        {
          id: "senare",
          label: "Vänta tills du har ett riktigt svar att ge",
          detail: "Ett halvt besked kan skapa mer oro än inget. Då har du något riktigt att säga.",
          resolve: () => ({
            effects: [{ t: "trust", who: "fatima", d: -1, why: "Det andra löftet hölls inte heller." }],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "ej",
                why: "Det var just väntan på ett riktigt svar som bröt det första löftet. Att vänta igen gör överenskommelsen till ett löfte som inte hölls.",
              },
            ],
            next: "V15.slut",
            log: "Du väntade tills du hade ett riktigt svar.",
          }),
        },
      ],
    },
    {
      id: "V15.slut",
      case: "V15",
      title: "Efteråt",
      mode: "prov",
      cards: ["jamforelse_vanta_eskalera"],
      body: (c) => [
        ...(c.is("v15_holl") && c.flag("v15_forslag") === "direkt"
          ? [
              {
                text: "Fatima skriver i ärendet söndag kväll, efter att bageriet stängt, och får svar på måndag morgon. Återbetalningen kommer på tisdagen. Hon förlänger avtalet.",
              },
            ]
          : []),
        ...(c.is("v15_holl") && c.flag("v15_forslag") === "fast_tid"
          ? [
              {
                text: "Fatima får samtalet på fredag, mitt i eftermiddagsbaket. Hon säger ”tack, bra”, och ber dig ringa efter fem nästa gång.",
              },
            ]
          : []),
        ...(!c.is("v15_holl")
          ? [{ text: "Fatima ringer på tisdagen och frågar efter din chef. I mars säger hon upp avtalet." }]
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

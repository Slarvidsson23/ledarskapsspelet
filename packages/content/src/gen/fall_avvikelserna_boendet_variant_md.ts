// Genererad från packages/content/fall/avvikelserna-boendet.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_avvikelserna_boendet_variant_md: FallFil = {
  info: {
    id: "V20",
    title: "Avvikelserna på boendet",
    arena: "offentlig",
    ansvar: "samordnare",
    karna: "fler-rapporter",
    uppdrag:
      "Du är samordnande sjuksköterska. Avvikelserna om fall har ökat, och enhetschefen vill införa nattliga kontroller var femtonde minut.",
  },
  quest: undefined,
  facts: {
    v20_okning: "Avvikelserna om fall har ökat från tre till åtta i månaden sedan sommaren.",
    v20_matt: "Antalet fall som lett till läkarbesök eller sjukhus är detsamma, två på ett halvår.",
    v20_varfor:
      "I somras fick nattpersonalen en surfplatta att rapportera på direkt i rummet. Förut skrevs bara fallen ner som syntes på morgonen.",
    v20_dok:
      "Underlag: Avvikelser, fall, per månad | April 3, maj 2, juni 3. ¶ Juli 6, augusti 7, september 7, oktober 8. ¶ 11 av 36 avvikelser gäller samma tre boende. ¶ Arbetsplatsträff torsdag 14.00: Rutin för tillsyn nattetid. Ansvarig: Yvonne Holm, enhetschef.",
  },
  characters: {
    yvonne: {
      id: "yvonne",
      name: "Yvonne Holm",
      role: "enhetschef",
      mandate: "Beslutar om rutinerna på boendet.",
    },
    ida: {
      id: "ida",
      name: "Ida Bergqvist",
      role: "undersköterska på natten",
      mandate: "Rapporterar de flesta fallen. Har inget att säga till om i rutinerna.",
    },
  },
  start: false,
  offer: {
    id: "o-V20",
    scene: "V20.start",
    kind: "prov",
    skill: "F3",
    crits: ["U1", "U2", "U3"],
    label: "Nytt prov: Avvikelserna på boendet",
    karna: "fler-rapporter",
  },
  scenes: [
    {
      id: "V20.start",
      case: "V20",
      title: "Tisdag",
      mode: "prov",
      setClock: 2040,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v20_dok" }],
      body: (c) => [
        {
          text: "Du är samordnande sjuksköterska på ett äldreboende. Det är tisdag förmiddag, morgonrapporten är klar, och Yvonne har tagit med sig kaffe till ditt rum, vilket hon bara gör när hon vill något.",
        },
        {
          text: "Genom dörren hör du radion från dagrummet och någon som skrattar. Yvonne ställer muggen på ditt skrivbord, på en hög med läkemedelslistor, och sätter sig utan att ta av sig kavajen.",
        },
        {
          who: "yvonne",
          text: "”Åtta fall i oktober. Vi måste göra något. Jag vill ha tillsyn var femtonde minut på natten för alla med fallrisk. Kan du skriva rutinen till arbetsplatsträffen?”",
        },
        {
          who: "yvonne",
          text: "”Sonen till fru Lind ringde i går. Han frågade om vi har koll på nätterna. Jag vill kunna säga ja.”",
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
          id: "matt",
          label: "Jämför avvikelserna med fall som lett till läkarbesök eller sjukhus under samma period",
          detail:
            "En förmiddag som du egentligen inte har, och det kan se ut som att du ifrågasätter dem som rapporterar.",
          minutes: 180,
          resolve: () => ({
            minutes: 180,
            effects: [
              { t: "learn", who: ["du"], fact: "v20_okning" },
              { t: "learn", who: ["du"], fact: "v20_matt" },
            ],
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "visat",
                why: "Du jämförde rapporterna med något som inte beror på hur många som rapporterar. Det är så man skiljer fler händelser från fler rapporter.",
              },
            ],
            next: "V20.fraga",
            log: "Du jämförde rapporterna med fallen som krävt läkare.",
          }),
        },
        {
          id: "rapporter",
          label: "Gå igenom alla avvikelser om fall sedan i våras",
          detail: "En timme. Du får en bild av vad som skrivs, men inte av vad som händer.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            effects: [{ t: "learn", who: ["du"], fact: "v20_okning" }],
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "delvis",
                why: "Du ser att rapporterna ökat och när. Men rapporterna säger inte om det händer mer eller om fler säger till.",
              },
            ],
            next: "V20.fraga",
            log: "Du gick igenom rapporterna.",
          }),
        },
        {
          id: "direkt",
          label: "Börja skriva rutinen för tillsyn var femtonde minut",
          detail: "Tio minuter, och fler rapporter brukar betyda mer problem. Ett besked i dag lugnar.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "ej",
                why: "Du utgick från att fler rapporter betyder fler händelser. Det kan vara tvärtom.",
              },
            ],
            next: "V20.fraga",
            log: "Du började på ett förslag om skärpning direkt.",
          }),
        },
      ],
    },
    {
      id: "V20.fraga",
      case: "V20",
      title: "De som rapporterar",
      mode: "prov",
      setClock: 2760,
      body: (c) => [
        ...(c.knows("du", "v20_matt")
          ? [
              {
                kind: "tanke" as const,
                text: "Fler avvikelser, men inte fler fall som krävt läkare. Antingen faller fler lindrigt, eller så skrivs mer ner.",
              },
            ]
          : []),
        {
          text: "Ida sitter vid medicinvagnen i korridoren med surfplattan i knät. Hon har tänt bara den lilla lampan, och skärmen lyser upp ansiktet underifrån.",
        },
      ],
      choices: [
        {
          id: "fraga",
          label: "Fråga Ida och två till som rapporterar varför de skriver oftare nu",
          detail: "En halvtimme och tre samtal. De kan tro att det är något fel med att de skriver.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "learn", who: ["du"], fact: "v20_varfor" }],
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "visat",
                why: "Du frågade dem som använder rutinen innan något ändras. Det var de som visste vad som ändrats.",
              },
            ],
            next: "V20.forslag",
            log: "Du frågade dem som rapporterar.",
          }),
        },
        {
          id: "skicka",
          label: "Skicka ut en enkät till alla om rapporteringen",
          detail: "Alla får säga något på samma villkor, anonymt. Svaren kommer om en vecka.",
          minutes: 20,
          resolve: () => ({
            minutes: 20,
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "delvis",
                why: "Alla får svara, men en enkät om rapportering får ofta svar från dem som redan rapporterar, och ingen kan följa upp ett svar.",
              },
            ],
            next: "V20.forslag",
            log: "Du skickade ut en enkät.",
          }),
        },
        {
          id: "chef",
          label: "Låt Yvonne bestämma, hon har mandatet",
          detail: "Hon har mandatet och vill ha det klart, och det är hennes ansvar i slutändan.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "ej",
                why: "Yvonne kan besluta, men ingen av dem som ska följa rutinen har fått säga något.",
              },
            ],
            next: "V20.forslag",
            log: "Du lät Yvonne bestämma.",
          }),
        },
      ],
    },
    {
      id: "V20.forslag",
      case: "V20",
      title: "Förslaget",
      mode: "prov",
      setClock: 5160,
      body: (c) => [
        ...(c.knows("du", "v20_varfor")
          ? [
              {
                who: "ida",
                text: "”Förut skrev vi bara det man såg på morgonen. Nu skriver jag direkt i rummet, också när någon bara satt sig på golvet.”",
              },
            ]
          : []),
        { text: "Yvonne vill ha förslaget till arbetsplatsträffen." },
      ],
      choices: [
        {
          id: "behall",
          label:
            "Föreslå att rapporteringen behålls, att nattpersonalen får en sammanfattning varje månad och att ni jämför med läkarbesöken igen i februari",
          detail:
            "Mer arbete varje månad, för dig och för dem som rapporterar, och ingen ser något resultat än.",
          minutes: 30,
          when: (c) => c.knows("du", "v20_matt"),
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "set", k: "v20_beslut", v: "behall" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "visat",
                why: "Rapporterna ökade men fallen som krävt läkare gjorde det inte. Att behålla rutinen och svara dem som rapporterar gör att den fortsätter användas.",
              },
            ],
            next: "V20.slut",
            log: "Du föreslog att behålla rutinen och svara på varje rapport inom en vecka.",
          }),
        },
        {
          id: "behall_ovetande",
          label:
            "Föreslå att rapporteringen behålls, att nattpersonalen får en sammanfattning varje månad och att ni jämför med läkarbesöken igen i februari",
          detail:
            "Mer arbete varje månad, för dig och för dem som rapporterar, och ingen ser något resultat än.",
          minutes: 30,
          when: (c) => !c.knows("du", "v20_matt"),
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "set", k: "v20_beslut", v: "behall" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "delvis",
                why: "Förslaget blev rimligt, men du visste inte om det faktiskt händer mer. Hade det gjort det, hade du behållit något som inte räcker.",
              },
            ],
            next: "V20.slut",
            log: "Du föreslog att behålla rutinen och svara på varje rapport inom en vecka.",
          }),
        },
        {
          id: "skarp",
          label:
            "Föreslå tillsyn var femtonde minut för alla med fallrisk, och att varje avvikelse ska skrivas om av sjuksköterskan",
          detail: "Visar att ni tar det på allvar, och den som ser siffrorna blir lugn.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "set", k: "v20_beslut", v: "skarp" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "ej",
                why: "En extra kontroll och ett krav på förklaring gör rapporten dyrare att skriva. Det som ökat är viljan att säga till, och den är det första som försvinner.",
              },
            ],
            next: "V20.slut",
            log: "Du föreslog en skärpt rutin med extra kontroll.",
          }),
        },
        {
          id: "minska",
          label: "Föreslå att bara fall som kräver läkare ska rapporteras",
          detail: "Färre rapporter och mindre jobb för alla. Det har varit mycket i höst.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "v20_beslut", v: "minska" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "ej",
                why: "Färre rapporter betyder inte färre händelser. Att bara rapportera de allvarliga tar bort det som gör att man ser mönster i tid.",
              },
            ],
            next: "V20.slut",
            log: "Du föreslog att bara rapportera allvarliga händelser.",
          }),
        },
      ],
    },
    {
      id: "V20.slut",
      case: "V20",
      title: "Februari",
      mode: "prov",
      cards: ["kalla_rutiner", "jamforelse_snabbt_forankrat"],
      body: (c) => [
        ...(c.flag("v20_beslut") === "behall"
          ? [
              {
                text: "Avvikelserna ligger kvar på åtta i månaden, och läkarbesöken är fortfarande två på ett halvår. I januari ser Ida att två av de boende faller vid samma tid varje natt, strax efter tre, och föreslår själv att de får en kvällsrutin med toalettbesök.",
              },
            ]
          : []),
        ...(c.flag("v20_beslut") === "skarp"
          ? [
              {
                text: "Nattpersonalen hinner inte med tillsynen. Avvikelserna går ned till tre, eftersom ingen har tid att skriva. De boende sover sämre när dörren öppnas fyra gånger i timmen, och två av dem blir oroliga på dagarna.",
              },
            ]
          : []),
        ...(c.flag("v20_beslut") === "minska"
          ? [
              {
                text: "Avvikelserna går ned till en i månaden, och Yvonne kan svara sonen att det har blivit bättre. Att samma person faller vid samma tid varje natt syns inte längre.",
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

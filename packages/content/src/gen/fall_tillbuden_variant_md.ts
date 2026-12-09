// Genererad från packages/content/fall/tillbuden.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_tillbuden_variant_md: FallFil = {
  info: {
    id: "V19",
    title: "Tillbuden",
    arena: "naringsliv",
    ansvar: "samordnare",
    karna: "fler-rapporter",
    uppdrag:
      "Du är arbetsledare på bygget. Tillbudsrapporterna har fördubblats sedan i våras, och platschefen vill skärpa rutinen.",
  },
  quest: undefined,
  facts: {
    v19_okning: "Tillbudsrapporterna har ökat från fyra till nio i månaden sedan april.",
    v19_matt:
      "Antalet olyckor med sjukfrånvaro är detsamma, en på ett halvår, och försäkringsärendena har inte ökat.",
    v19_varfor:
      "I april började rapporterna tas upp på fredagsmötet, och den som skrivit fick ett tack. Nu skriver också de som förut lät bli.",
    v19_dok:
      "Underlag: Tillbudsrapporter per månad | Januari 4, februari 3, mars 4. ¶ April 6, maj 8, juni 9, augusti 8, september 9. ¶ Vanligast: halkrisk på ställning (12), fallande material (9), elkablar över gångväg (7). ¶ Veckomötet onsdag 15.00. Platschef: Monika Falk.",
  },
  characters: {
    monika: {
      id: "monika",
      name: "Monika Falk",
      role: "platschef",
      mandate: "Beslutar om rutinerna på arbetsplatsen.",
    },
    ahmed: {
      id: "ahmed",
      name: "Ahmed Yusuf",
      role: "snickare och skyddsombud",
      mandate: "Skriver många av rapporterna. Har inget mandat över rutinerna.",
    },
  },
  start: false,
  offer: {
    id: "o-V19",
    scene: "V19.start",
    kind: "prov",
    skill: "F3",
    crits: ["U1", "U2", "U3"],
    label: "Nytt prov: Tillbuden",
    karna: "fler-rapporter",
  },
  scenes: [
    {
      id: "V19.start",
      case: "V19",
      title: "Måndag morgon",
      mode: "prov",
      setClock: 435,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v19_dok" }],
      body: (c) => [
        {
          text: "Du är arbetsledare på ett bostadsbygge. Klockan är kvart över sju på måndagsmorgonen, och kaffet i bodan har just börjat bli drickbart. Monika har lagt en utskrift på bordet, med en röd ring runt en siffra.",
        },
        {
          text: "Det luktar våta overaller och kaffe. Genom fönstret ser du kranen svänga in den första pallen med gips. Monika står kvar med jackan på och handen på utskriften, som om den kunde blåsa iväg.",
        },
        {
          who: "monika",
          text: "”Nio tillbud i september. Det är dubbelt mot i våras. Jag vill ha en skärpt rutin, med kontroll av varje moment innan man börjar. Kan du ta fram ett förslag till veckomötet?”",
        },
        {
          who: "monika",
          text: "”Beställaren frågade om siffran på förra byggmötet. Jag vill inte behöva svara att vi inte vet varför.”",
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
          label: "Jämför tillbuden med olyckor med sjukfrånvaro och försäkringsärenden för samma period",
          detail:
            "En förmiddag som du egentligen inte har, och det kan se ut som att du ifrågasätter dem som rapporterar.",
          minutes: 180,
          resolve: () => ({
            minutes: 180,
            effects: [
              { t: "learn", who: ["du"], fact: "v19_okning" },
              { t: "learn", who: ["du"], fact: "v19_matt" },
            ],
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "visat",
                why: "Du jämförde rapporterna med något som inte beror på hur många som rapporterar. Det är så man skiljer fler händelser från fler rapporter.",
              },
            ],
            next: "V19.fraga",
            log: "Du jämförde rapporterna med olyckorna och försäkringsärendena.",
          }),
        },
        {
          id: "rapporter",
          label: "Gå igenom alla tillbudsrapporter sedan i våras",
          detail: "En timme. Du får en bild av vad som skrivs, men inte av vad som händer.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            effects: [{ t: "learn", who: ["du"], fact: "v19_okning" }],
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "delvis",
                why: "Du ser att rapporterna ökat och när. Men rapporterna säger inte om det händer mer eller om fler säger till.",
              },
            ],
            next: "V19.fraga",
            log: "Du gick igenom rapporterna.",
          }),
        },
        {
          id: "direkt",
          label: "Börja skriva på en checklista för kontroll före varje moment",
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
            next: "V19.fraga",
            log: "Du började på ett förslag om skärpning direkt.",
          }),
        },
      ],
    },
    {
      id: "V19.fraga",
      case: "V19",
      title: "De som rapporterar",
      mode: "prov",
      setClock: 780,
      body: (c) => [
        ...(c.knows("du", "v19_matt")
          ? [
              {
                kind: "tanke" as const,
                text: "Fler rapporter, men inte fler olyckor. Antingen händer mer utan att det märks, eller så säger fler till.",
              },
            ]
          : []),
        {
          text: "Ahmed kommer förbi bodan efter lunch med en rapport i handen och sågspån på axlarna. Han stannar i dörren och väntar på att du ska titta upp.",
        },
      ],
      choices: [
        {
          id: "fraga",
          label: "Fråga Ahmed och två till som rapporterar varför de skriver oftare nu",
          detail: "En halvtimme och tre samtal. De kan tro att det är något fel med att de skriver.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "learn", who: ["du"], fact: "v19_varfor" }],
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "visat",
                why: "Du frågade dem som använder rutinen innan något ändras. Det var de som visste vad som ändrats.",
              },
            ],
            next: "V19.forslag",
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
            next: "V19.forslag",
            log: "Du skickade ut en enkät.",
          }),
        },
        {
          id: "chef",
          label: "Låt Monika bestämma, hon har mandatet",
          detail: "Hon har mandatet och vill ha det klart, och det är hennes ansvar i slutändan.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "ej",
                why: "Monika kan besluta, men ingen av dem som ska följa rutinen har fått säga något.",
              },
            ],
            next: "V19.forslag",
            log: "Du lät Monika bestämma.",
          }),
        },
      ],
    },
    {
      id: "V19.forslag",
      case: "V19",
      title: "Förslaget",
      mode: "prov",
      setClock: 3780,
      body: (c) => [
        ...(c.knows("du", "v19_varfor")
          ? [
              {
                who: "ahmed",
                text: "”Förut var det ingen som läste dem. Nu tar vi upp dem på fredagarna, och man får ett tack. Så nu skriver vi.”",
              },
            ]
          : []),
        { text: "Monika vill ha förslaget till veckomötet." },
      ],
      choices: [
        {
          id: "behall",
          label:
            "Föreslå att rutinen behålls, att varje tillbud får ett svar inom en vecka och att ni jämför med olyckorna igen om tre månader",
          detail:
            "Mer arbete varje månad, för dig och för dem som rapporterar, och ingen ser något resultat än.",
          minutes: 30,
          when: (c) => c.knows("du", "v19_matt"),
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "set", k: "v19_beslut", v: "behall" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "visat",
                why: "Rapporterna ökade men olyckorna och försäkringsärendena gjorde det inte. Att behålla rutinen och svara dem som rapporterar gör att den fortsätter användas.",
              },
            ],
            next: "V19.slut",
            log: "Du föreslog att behålla rutinen och svara på varje rapport inom en vecka.",
          }),
        },
        {
          id: "behall_ovetande",
          label:
            "Föreslå att rutinen behålls, att varje tillbud får ett svar inom en vecka och att ni jämför med olyckorna igen om tre månader",
          detail:
            "Mer arbete varje månad, för dig och för dem som rapporterar, och ingen ser något resultat än.",
          minutes: 30,
          when: (c) => !c.knows("du", "v19_matt"),
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "set", k: "v19_beslut", v: "behall" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "delvis",
                why: "Förslaget blev rimligt, men du visste inte om det faktiskt händer mer. Hade det gjort det, hade du behållit något som inte räcker.",
              },
            ],
            next: "V19.slut",
            log: "Du föreslog att behålla rutinen och svara på varje rapport inom en vecka.",
          }),
        },
        {
          id: "skarp",
          label:
            "Föreslå en skärpt rutin med kontroll före varje moment och krav på förklaring vid varje tillbud",
          detail: "Visar att ni tar det på allvar, och den som ser siffrorna blir lugn.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "set", k: "v19_beslut", v: "skarp" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "ej",
                why: "En extra kontroll och ett krav på förklaring gör rapporten dyrare att skriva. Det som ökat är viljan att säga till, och den är det första som försvinner.",
              },
            ],
            next: "V19.slut",
            log: "Du föreslog en skärpt rutin med extra kontroll.",
          }),
        },
        {
          id: "minska",
          label: "Föreslå att bara tillbud som kunde ha lett till sjukfrånvaro ska rapporteras",
          detail: "Färre rapporter och mindre jobb för alla. Det har varit mycket i höst.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "v19_beslut", v: "minska" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "ej",
                why: "Färre rapporter betyder inte färre händelser. Att bara rapportera de allvarliga tar bort det som gör att man ser mönster i tid.",
              },
            ],
            next: "V19.slut",
            log: "Du föreslog att bara rapportera allvarliga händelser.",
          }),
        },
      ],
    },
    {
      id: "V19.slut",
      case: "V19",
      title: "Tre månader senare",
      mode: "prov",
      cards: ["kalla_rutiner", "jamforelse_snabbt_forankrat"],
      body: (c) => [
        ...(c.flag("v19_beslut") === "behall"
          ? [
              {
                text: "Rapporterna ligger kvar på nio i månaden, och olyckorna är fortfarande en på ett halvår. Monika börjar visa siffrorna för andra byggen, och i november ber en annan platschef att få veta hur ni fick folk att skriva.",
              },
            ]
          : []),
        ...(c.flag("v19_beslut") === "skarp"
          ? [
              {
                text: "Kontrollerna tar tjugo minuter före varje moment, och rapporterna går ned till tre i månaden. I november halkar en kollega på en ställning som två andra hade sett var isig, men ingen hade skrivit.",
              },
            ]
          : []),
        ...(c.flag("v19_beslut") === "minska"
          ? [
              {
                text: "Rapporterna går ned till två i månaden, och veckomötet blir kortare. Ingen vet längre om ställningarna är isiga på morgnarna.",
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

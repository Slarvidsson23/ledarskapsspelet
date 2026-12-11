// Genererad från packages/content/fall/norrsund-2-gunvors-onskan.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_norrsund_2_gunvors_onskan: FallFil = {
  info: {
    id: "N2",
    title: "Gunvors önskan",
    arena: "offentlig",
    ansvar: "samordnare",
    uppdrag:
      "Du har tagit över Gunvors ärende. Hon är nittioett år och bor kvar hemma. Dottern vill att hon flyttar, Gunvor vill ha hjälp på kvällarna.",
    spar: "norrsund",
  },
  quest: undefined,
  facts: {
    n2_delegation:
      "Enligt delegationsordningen beslutar handläggaren om hemtjänst upp till 40 timmar i månaden och om särskilt boende. Över 40 timmar beslutar enhetschefen.",
    n2_kvall: "Gunvor har i dag 22 timmar i månaden. Kvällsbesök varje dag skulle bli ungefär 34 timmar.",
    n2_platser:
      "Vilket boende och när bestäms av boendesamordningen utifrån kön. Björkgården har en kö på fyra månader.",
    n2_hemtjanst:
      "Hemtjänsten i centrum har inte kvällspersonal för fler besök förrän vecka 41, enligt Linnea.",
    dok_akt:
      "Underlag: Gunvor Ek, 91 år, Storgatan 14 | Beviljat: hemtjänst 22 tim/mån (morgon, dusch, inköp) ¶ Förra utredningen: juni, handläggare Saga Lind ¶ Anteckning juni: ”Gunvor uttrycker tydligt att hon vill bo kvar.” ¶ Ny ansökan: ingen ännu. Dottern har ringt två gånger.",
  },
  characters: {
    gunvor: {
      id: "gunvor",
      name: "Gunvor Ek",
      role: "brukare",
      mandate:
        "Nittioett år, änka, bor i sin trea på Storgatan sedan 1968. Det är hon som ansöker och hennes vilja som ska utredas.",
    },
    marianne: {
      id: "marianne",
      name: "Marianne Ek",
      role: "Gunvors dotter",
      mandate:
        "Bor i Umeå och kommer hem varannan helg. Har ingen fullmakt och kan inte ansöka för sin mammas räkning.",
    },
    linnea: {
      id: "linnea",
      name: "Linnea Strand",
      role: "enhetschef för hemtjänsten i centrum",
      mandate:
        "Planerar hemtjänstens personal och besök. Verkställer biståndsbeslut, men beslutar inte om dem. Hennes personal får ge läkemedel bara med delegering från en sjuksköterska.",
    },
  },
  start: false,
  offer: {
    id: "o-N2",
    scene: "N2.start",
    kind: "prov",
    skill: "F7",
    crits: ["B1", "B2", "B3"],
    label: "Spåret i Norrsund, steg A: Gunvors önskan",
    efter: "N1",
  },
  scenes: [
    {
      id: "N2.start",
      case: "N2",
      title: "Hembesöket",
      mode: "prov",
      setClock: 375000,
      freshCase: true,
      cards: ["kalla_mandat", "jamforelse_eget_annans"],
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_akt" }],
      body: (c) => [
        ...(c.is("n1_saga_hord")
          ? [
              {
                text: "Ärendet kom till dig när demensutredningarna fördelades om. Saga lade en lapp i akten: ”Hon tycker om att man sitter ner. Fråga om radion.”",
              },
            ]
          : []),
        ...(!c.is("n1_saga_hord")
          ? [
              {
                text: "Ärendet kom till dig från Saga, som hade för många. Akten är prydlig. Det står inget i den om vem Gunvor är.",
              },
            ]
          : []),
        {
          text: "Lägenheten luktar kaffe och Wettexduk. Radion står på P1 med låg volym. Gunvor sitter i fåtöljen vid fönstret med en filt över knäna och ser på dig med klara ögon.",
        },
        {
          text: "Marianne har tagit ledigt och kört från Umeå. Hon står kvar i dörröppningen till köket, som om hon inte bestämt sig för om hon ska sitta.",
        },
        {
          who: "marianne",
          text: "”Jag ska vara ärlig. Mamma ramlade i badrummet i förra veckan och låg i en timme. Jag vill att hon får en plats på Björkgården före jul. Kan du lova det?”",
        },
        { who: "gunvor", text: "”Jag har inte bett om någon plats.”" },
      ],
      choices: [
        {
          id: "lova",
          label: "”Jag ska göra allt jag kan för att det blir Björkgården före jul.”",
          detail: "Marianne har kört i fyra timmar och är rädd. Det lugnar henne, och det är ditt område.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "n2_lofte", v: true }],
            observe: [
              {
                skill: "F7",
                crit: "B1",
                level: "ej",
                why: "Rätten till särskilt boende avgör du efter en ansökan från Gunvor, inte från dottern. Vilket boende och när avgör boendesamordningen. Du lovade något ingen av er två bestämmer över, åt någon som inte ansökt.",
              },
            ],
            next: "N2.kvallen",
            log: "Du lovade Marianne att göra allt för att Gunvor får Björkgården före jul.",
          }),
        },
        {
          id: "therese",
          label: "”Det är min chef som bestämmer om sådant. Jag tar det med henne.”",
          detail: "Du slipper lova något, och Therese har mer erfarenhet än du av svåra familjesamtal.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F7",
                crit: "B1",
                level: "delvis",
                why: "Du lovade inget, men du lade beslutet hos fel person. Rätten till särskilt boende ligger på din delegation. Nu tror Marianne att det avgörs någon annanstans, och Gunvors egen vilja kom inte fram.",
              },
            ],
            next: "N2.kvallen",
            log: "Du sa att din chef bestämmer om särskilt boende.",
          }),
        },
        {
          id: "ordning",
          label:
            "”Det är Gunvor som ansöker, och det är jag som utreder och beslutar om rätten. Vilket boende och när avgör boendesamordningen. Gunvor, vad vill du själv?”",
          detail:
            "Marianne får inget löfte, och hon har kört långt för att få ett. Hon kan uppfatta det som att du ställer dig på mammans sida.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [
              { t: "set", k: "n2_gunvor", v: true },
              { t: "learn", who: ["du"], fact: "n2_delegation" },
              { t: "trust", who: "gunvor", d: 1, why: "Hon blev tillfrågad i sitt eget kök.", refs: ["41"] },
            ],
            observe: [
              {
                skill: "F7",
                crit: "B1",
                level: "visat",
                why: "Du sa vem som bestämmer vad: Gunvor ansöker, du beslutar om rätten, boendesamordningen om platsen. Och du vände dig till den vars vilja det gäller.",
              },
            ],
            next: "N2.kvallen",
            log: "Du förklarade vem som beslutar vad och frågade Gunvor vad hon vill.",
          }),
        },
      ],
    },
    {
      id: "N2.kvallen",
      case: "N2",
      title: "Kvällarna",
      mode: "prov",
      setClock: 375025,
      body: (c) => [
        ...(c.is("n2_gunvor")
          ? [
              {
                text: "Gunvor svarar utan att tveka. Hon vill bo kvar. Hon vill ha någon som kommer på kvällen, när det blir mörkt och badrummet känns långt bort.",
              },
            ]
          : []),
        ...(!c.is("n2_gunvor")
          ? [
              {
                text: "Det blir tyst. Sedan säger Gunvor, till fönstret mer än till er: ”Det är kvällarna. Det är då det är långt till badrummet.”",
              },
            ]
          : []),
        {
          text: "Marianne sätter sig till sist. Hon har en lista i mobilen med frågor hon skrivit på vägen.",
        },
        {
          kind: "tanke" as const,
          text: "Gunvor har tjugotvå timmar i månaden. Kvällsbesök varje dag blir runt trettiofyra. Det ligger under fyrtio.",
        },
      ],
      choices: [
        {
          id: "utreda",
          label: "”Jag gör en ny utredning, och sedan fattar jag beslut. Det brukar ta några veckor.”",
          detail:
            "Det är så det brukar gå till, och en utredning ger ett säkrare beslut. Gunvor har fallit en gång redan.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F7",
                crit: "B2",
                level: "ej",
                why: "Kvällsbesöken ryms i din delegation, och underlaget har du framför dig: fallet, hennes vilja, förra utredningen. Du lät veckorna gå fast du kunde besluta nu, i en fråga där väntan är risken.",
              },
            ],
            next: "N2.hemtjansten",
            log: "Du sa att du gör en ny utredning först.",
          }),
        },
        {
          id: "allt",
          label: "”Ni ska få kvällsbesök och tillsyn på natten. Jag ordnar det.”",
          detail: "Det täcker både Gunvors och Mariannes oro, och det låter som någon som tar ansvar.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F7",
                crit: "B2",
                level: "delvis",
                why: "Kvällsbesöken ryms i din delegation. Med tillsyn på natten går det över fyrtio timmar, och då är det Therese som beslutar. Du lovade mer än du kan besluta om själv.",
              },
            ],
            next: "N2.hemtjansten",
            log: "Du lovade kvällsbesök och nattillsyn.",
          }),
        },
        {
          id: "kvallsbesok",
          label:
            "”Kvällsbesöken kan jag besluta om i dag, det ligger inom det jag får bestämma. Om ni vill ha mer än så får Therese ta ställning, och det tar längre tid.”",
          detail:
            "Det ger inte Marianne det hon kom för, och det låter byråkratiskt att tala om vad du får bestämma.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [
              { t: "set", k: "n2_beslut", v: true },
              { t: "learn", who: ["du"], fact: "n2_kvall" },
            ],
            observe: [
              {
                skill: "F7",
                crit: "B2",
                level: "visat",
                why: "Du använde det utrymme du har, i dag, och sa var gränsen går och vem som tar vid efter den.",
              },
            ],
            next: "N2.hemtjansten",
            log: "Du beslutade om kvällsbesök och förklarade var gränsen för din delegation går.",
          }),
        },
      ],
    },
    {
      id: "N2.radion",
      case: "N2",
      title: "Samma kväll hos Gunvor",
      mode: "prov",
      setClock: 375700,
      perspective: "gunvor",
      body: (c) => [
        {
          text: "Marianne har kört hem. Hon ringde från Hörnefors och sa att hon älskar henne, vilket hon inte brukar säga.",
        },
        {
          text: "Gunvor sitter kvar i fåtöljen. Radion spelar något med fioler. Hon tänker på handläggaren, som satt i den andra fåtöljen, den som var Holgers.",
        },
        ...(c.is("n2_gunvor")
          ? [{ text: "Någon frågade henne. Inte Marianne, inte doktorn. Hon kommer att minnas det." }]
          : []),
        ...(c.is("n2_lofte")
          ? [
              {
                text: "Björkgården. Hon har varit där och hälsat på Elsy. Det luktade potatismjöl och det var ingen som frågade Elsy något heller.",
              },
            ]
          : []),
        ...(!c.is("n2_gunvor")
          ? [
              {
                text: "De pratade om henne som om hon var en fråga som skulle lösas. Det var ingen som var ovänlig. Det var bara ingen som frågade.",
              },
            ]
          : []),
        { text: "Det är kväll nu, och badrummet ligger där det ligger." },
      ],
      choices: [
        {
          id: "vidare",
          label: "Vidare",
          resolve: () => ({ next: "N2.slut" }),
        },
      ],
    },
    {
      id: "N2.hemtjansten",
      case: "N2",
      title: "Hemtjänsten",
      mode: "prov",
      setClock: 375070,
      body: (c) => [
        {
          text: "Du sitter i bilen utanför porten. Beslutet kan du skriva på eftermiddagen. Någon annan ska göra besöken.",
        },
        ...(c.is("n2_beslut")
          ? [{ text: "Gunvor frågade när de börjar. Du sa att du ska ta reda på det." }]
          : []),
        {
          kind: "tanke" as const,
          text: "Hemtjänsten i centrum är Linnea Strands. Du har pratat med henne två gånger, båda gångerna om något som gått fel.",
        },
      ],
      choices: [
        {
          id: "skicka",
          label: "Skicka beslutet till hemtjänsten i systemet, som vanligt. De planerar in det.",
          detail:
            "Det är så det fungerar, och Linnea har mycket. Ett beslut i systemet är också en beställning.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F7",
                crit: "B3",
                level: "ej",
                why: "Beslutet är ditt, men det får verkan först när hemtjänsten har personal på kvällen. Du räknade inte med det, och Gunvor har ingen aning om när det börjar.",
              },
            ],
            next: "N2.radion",
            log: "Du skickade beslutet till hemtjänsten i systemet.",
          }),
        },
        {
          id: "start",
          label: "Skicka beslutet och säg till Gunvor att besöken börjar på måndag",
          detail: "Hon får ett datum att hålla sig i. Hemtjänsten brukar lösa det inom en vecka.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F7",
                crit: "B3",
                level: "delvis",
                why: "Du ser att någon annan ska utföra beslutet, men du lovade för dem. Datumet är ditt antagande om hemtjänstens kvällar, inte något du vet.",
              },
            ],
            next: "N2.radion",
            log: "Du lovade Gunvor att besöken börjar på måndag.",
          }),
        },
        {
          id: "linnea",
          label:
            "Ring Linnea innan du skickar beslutet: fråga när de kan börja på kvällarna, och säg sedan det datumet till Gunvor",
          detail:
            "Ett samtal till som du inte måste ringa, till någon som du bara pratat med när något gått fel. Svaret kan bli ett datum som gör Marianne arg.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "set", k: "n2_linnea", v: true },
              { t: "learn", who: ["du"], fact: "n2_hemtjanst" },
              {
                t: "trust",
                who: "linnea",
                d: 1,
                why: "Någon från biståndet ringde innan, inte efter.",
                refs: ["34"],
              },
            ],
            observe: [
              {
                skill: "F7",
                crit: "B3",
                level: "visat",
                why: "Ditt beslut beror på hemtjänstens kvällspersonal. Du tog reda på vad det betyder innan du lovade något, och gav Gunvor ett datum som håller.",
              },
            ],
            next: "N2.radion",
            log: "Du ringde Linnea och frågade när kvällsbesöken kan börja.",
          }),
        },
      ],
    },
    {
      id: "N2.slut",
      case: "N2",
      title: "Tre veckor senare",
      mode: "prov",
      setClock: 405750,
      body: (c) => [
        ...(c.is("n2_linnea")
          ? [
              {
                text: "Kvällsbesöken började vecka 41, som Linnea sagt. Hon ringde dig dagen innan för att säga att de var klara. Det har hon aldrig gjort förut.",
              },
            ]
          : []),
        ...(!c.is("n2_linnea")
          ? [
              {
                text: "Kvällsbesöken började inte när Gunvor trodde. Hemtjänsten hade ingen kvällspersonal förrän vecka 41. Marianne ringde Therese.",
              },
            ]
          : []),
        ...(c.is("n2_lofte")
          ? [
              {
                text: "Boendesamordningen har ingen plats på Björkgården före mars. Marianne minns vad du sa i köket, ord för ord.",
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

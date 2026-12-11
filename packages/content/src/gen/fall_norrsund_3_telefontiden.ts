// Genererad från packages/content/fall/norrsund-3-telefontiden.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_norrsund_3_telefontiden: FallFil = {
  info: {
    id: "N3",
    title: "Telefontiden",
    arena: "offentlig",
    ansvar: "samordnare",
    uppdrag:
      "Therese har bett dig leda arbetsplatsträffens punkt om telefontiden. Ni ska komma överens om hur den fördelas. Du beslutar inte, men du håller i samtalet.",
    spar: "norrsund",
  },
  quest: undefined,
  facts: {
    n3_kemal: "Kemal har gjort telefonschemat i två år på sin fritid och tar själv de pass som blir över.",
    n3_bilder:
      "”Rotera” betyder för Inga-Lill att man turas om per vecka, för Kemal att man turas om per dag och för Saga att den som har hembesök slipper.",
    dok_tider:
      "Underlag: Telefontid, vecka 39–40 | Samtal 8.00–9.30: i snitt 31 per dag ¶ Obesvarade: 22 procent ¶ Pass tagna, senaste åtta veckorna: Kemal 19, Inga-Lill 8, Du 8, Saga 5 ¶ Klagomål till nämnden om att ingen svarar: 3 i september.",
  },
  characters: {},
  start: false,
  offer: {
    id: "o-N3",
    scene: "N3.start",
    kind: "ovning",
    skill: "F10",
    crits: ["V1", "V2", "V3"],
    label: "Spåret i Norrsund, steg B: Telefontiden",
    efter: "N2",
  },
  scenes: [
    {
      id: "N3.start",
      case: "N3",
      title: "Arbetsplatsträffen",
      mode: "ovning",
      setClock: 406860,
      freshCase: true,
      cards: ["kalla_overenskommelse", "jamforelse_ja_samma"],
      hint: "Säger alla samma sak när de säger ”rotera”?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_tider" }],
      body: (c) => [
        {
          text: "Sammanträdesrummet heter Älven och har en whiteboard som ingen har pennor till. Therese sitter längst bort och har sagt att hon bara lyssnar.",
        },
        { text: "Kemal har skrivit ut sina siffror. Han lägger dem på bordet lite för hårt." },
        {
          who: "kemal",
          text: "”Jag har tagit nitton pass på åtta veckor. Jag gör schemat, och sedan tar jag det som blir över. Vi måste rotera.”",
        },
        { who: "ingalill", text: "”Ja, vi roterar. Det har vi alltid gjort.”" },
        ...(c.is("n1_saga_hord")
          ? [{ who: "saga", text: "”Rotera är bra. Men jag har hembesök på måndagarna.”" }]
          : []),
        ...(!c.is("n1_saga_hord") ? [{ text: "Saga nickar och tittar ner i sitt block." }] : []),
        { text: "Alla verkar överens. Det är tjugo minuter kvar av punkten." },
      ],
      choices: [
        {
          id: "klart",
          label: "”Bra, då roterar vi. Då går vi vidare.”",
          detail:
            "Alla har sagt ja, och det har varit en lång diskussion i flera månader. Ni hinner ta nästa punkt.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F10",
                crit: "V3",
                level: "ej",
                why: "Alla sa ”rotera”, men det är inte säkert att någon menade samma sak. Kemal har just sagt att han tar det som blir över, och det kommer han fortsätta göra.",
              },
            ],
            next: "N3.agaren",
            log: "Du konstaterade att ni roterar och gick vidare.",
          }),
        },
        {
          id: "skriv",
          label: "”Kemal, kan du skriva ett förslag på rotation till nästa vecka, så tar vi det då?”",
          detail: "Han har siffrorna och vet hur det ser ut. Han gör det redan, och han är bra på det.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F10",
                crit: "V3",
                level: "delvis",
                why: "Du ser att det behövs något konkret, men lägger det på Kemal igen, och nu vet ingen förrän nästa vecka om de menar samma sak.",
              },
            ],
            next: "N3.agaren",
            log: "Du bad Kemal skriva ett förslag på rotation.",
          }),
        },
        {
          id: "sag",
          label:
            "”Innan vi går vidare: hur ser rotationen ut för var och en? Inga-Lill, hur tänker du dig den?”",
          detail: "Det kan öppna det som just verkade löst, och Inga-Lill kan tycka att det är onödigt.",
          minutes: 8,
          resolve: () => ({
            minutes: 8,
            effects: [
              { t: "set", k: "n3_bilden", v: true },
              { t: "learn", who: ["du"], fact: "n3_bilder" },
            ],
            observe: [
              {
                skill: "F10",
                crit: "V3",
                level: "visat",
                why: "Du kontrollerade att ”rotera” betydde samma sak för alla. Det gjorde det inte: tre personer hade tre olika scheman i huvudet.",
              },
            ],
            next: "N3.agaren",
            log: "Du bad var och en beskriva hur rotationen ser ut.",
          }),
        },
      ],
    },
    {
      id: "N3.agaren",
      case: "N3",
      title: "Vem gör vad",
      mode: "ovning",
      setClock: 406872,
      hint: "Vem ser till att det blir av, om det inte är Kemal igen?",
      body: (c) => [
        ...(c.is("n3_bilden")
          ? [
              {
                text: "På whiteboarden, skrivet med en penna som du lånade av Therese, står nu tre sätt att rotera. Ni enas om det enklaste: varje person har en fast veckodag, och den som har hembesök byter i förväg.",
              },
            ]
          : []),
        ...(!c.is("n3_bilden")
          ? [{ text: "Inga-Lill har börjat prata om hur det var förr. Kemal har slutat lyssna." }]
          : []),
        { text: "Det behövs ett schema och någon som ser till att bytena blir av." },
      ],
      choices: [
        {
          id: "alla",
          label: "”Det är allas ansvar. Vi hjälps åt.”",
          detail: "Det låter rättvist, och ingen behöver ta på sig något.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "n3_agare", v: "ingen" }],
            observe: [
              {
                skill: "F10",
                crit: "V1",
                level: "ej",
                why: "När det är allas ansvar ligger det hos den som bryr sig mest. Det har varit Kemal i två år.",
              },
            ],
            next: "N3.kemal",
            log: "Du sa att det är allas ansvar.",
          }),
        },
        {
          id: "kemal",
          label: "”Kemal, du har ju koll på det. Fortsätter du hålla i schemat?”",
          detail: "Han är den som kan det. Det blir rätt från början.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [
              { t: "set", k: "n3_agare", v: "kemal" },
              { t: "trust", who: "kemal", d: -1, why: "Det han klagade på blev hans igen.", refs: ["18"] },
            ],
            observe: [
              {
                skill: "F10",
                crit: "V1",
                level: "delvis",
                why: "Det finns en ägare, och det är tydligt. Men du gav uppgiften till den som just sagt att han bär för mycket, utan att fråga honom.",
              },
            ],
            next: "N3.kemal",
            log: "Du bad Kemal fortsätta hålla i schemat.",
          }),
        },
        {
          id: "turas",
          label:
            "”Vem tar schemat i höst? Jag föreslår att det går runt varje kvartal, och att jag tar det först.”",
          detail: "Du tar på dig något i en redan full höst. Det kan se ut som att du vill bestämma.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [
              { t: "set", k: "n3_agare", v: "du" },
              { t: "trust", who: "kemal", d: 1, why: "Någon tog över det han burit ensam.", refs: ["18"] },
            ],
            observe: [
              {
                skill: "F10",
                crit: "V1",
                level: "visat",
                why: "Uppgiften har en namngiven ägare, och den flyttas på ett sätt som alla vet om. Kemal slipper bära den igen bara för att han kan.",
              },
            ],
            next: "N3.kemal",
            log: "Du föreslog att schemat går runt och tog det första kvartalet.",
          }),
        },
      ],
    },
    {
      id: "N3.kemal",
      case: "N3",
      title: "Samtidigt hos Kemal",
      mode: "ovning",
      setClock: 407200,
      perspective: "kemal",
      body: (c) => [
        {
          text: "Kemal sitter vid köksbordet med datorn. Hans dotter gör läxor på andra sidan och frågar varför han jobbar.",
        },
        {
          text: "Han har gjort schemat i två år. Ingen har bett honom. Han började för att det var kaos, och sedan blev det hans. Varje gång någon blir sjuk är det han som får ett sms klockan sju.",
        },
        ...(c.flag("n3_agare") === "du"
          ? [{ text: "I dag tog någon det. Han vet inte riktigt vad han ska göra med kvällen." }]
          : []),
        ...(c.flag("n3_agare") === "kemal"
          ? [{ text: "I dag blev det hans igen, inför alla. Han sa ja, för vad skulle han annars säga." }]
          : []),
        ...(c.flag("n3_agare") === "ingen"
          ? [{ text: "I dag blev det allas. Han vet vad det betyder. Han öppnar Excel." }]
          : []),
      ],
      choices: [
        {
          id: "vidare",
          label: "Vidare",
          resolve: () => ({ next: "N3.uppfoljning" }),
        },
      ],
    },
    {
      id: "N3.uppfoljning",
      case: "N3",
      title: "Innan punkten är slut",
      mode: "ovning",
      setClock: 406878,
      hint: "Hur vet ni om det fungerar?",
      body: () => [{ text: "Therese tittar på klockan. Det är två minuter kvar av punkten." }],
      choices: [
        {
          id: "fungerar",
          label: "”Bra. Säg till om det inte fungerar.”",
          detail: "Det ger alla en väg att ta upp det, och det tar inga minuter.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F10",
                crit: "V2",
                level: "ej",
                why: "Det som inte fungerar märks i obesvarade samtal, inte i att någon säger till. Kemal har inte sagt till på två år.",
              },
            ],
            next: "N3.slut",
            log: "Du sa att de får säga till om det inte fungerar.",
          }),
        },
        {
          id: "senare",
          label: "”Vi kan stämma av det på någon träff längre fram.”",
          detail: "Det finns en uppföljning, och ni slipper bestämma när just nu.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F10",
                crit: "V2",
                level: "delvis",
                why: "Det finns en tanke om uppföljning, men ingen tid och inget som ska följas upp. Den blir lätt bortglömd.",
              },
            ],
            next: "N3.slut",
            log: "Du sa att ni stämmer av det längre fram.",
          }),
        },
        {
          id: "datum",
          label: "”Vi tittar på andelen obesvarade på träffen 12 november. Om den inte gått ner gör vi om.”",
          detail: "Det binder er vid något ni kanske inte når, och Therese hör det.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "n3_foljs", v: true }],
            observe: [
              {
                skill: "F10",
                crit: "V2",
                level: "visat",
                why: "Uppföljningen har en tid och ett mått som alla kan se. Ingen behöver vara den som klagar.",
              },
            ],
            next: "N3.slut",
            log: "Du föreslog att ni följer upp obesvarade samtal den 12 november.",
          }),
        },
      ],
    },
    {
      id: "N3.slut",
      case: "N3",
      title: "Den 12 november",
      mode: "ovning",
      setClock: 457265,
      body: (c) => [
        ...(c.is("n3_foljs")
          ? [
              {
                text: "Andelen obesvarade har gått ner till nio procent. Inga-Lill har bytt pass med Saga två gånger utan att någon bad henne.",
              },
            ]
          : []),
        ...(!c.is("n3_foljs")
          ? [{ text: "Ingen har tittat på siffrorna. Kemal har tagit sju pass av fjorton." }]
          : []),
        ...(c.flag("n3_agare") === "du"
          ? [
              {
                text: "Du har gjort schemat i fem veckor. Det tar längre tid än du trodde. Kemal har hjälpt dig två gånger, fast han inte behövde.",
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

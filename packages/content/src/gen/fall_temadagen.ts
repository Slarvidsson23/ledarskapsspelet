// Genererad från packages/content/fall/temadagen.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_temadagen: FallFil = {
  info: {
    id: "D5",
    title: "Temadagen",
    arena: "offentlig",
    ansvar: "samordnare",
    karna: "fordela",
    uppdrag:
      "Du är arbetslagsledare på en högstadieskola. Om åtta veckor har årskurs åtta en temadag på stadsmuseet, och du brukar hålla i den.",
  },
  quest: undefined,
  facts: {
    d5_alice:
      "Alice har gjort tre temadagar på museet under praktiken och vet vilka utställningar som fungerar för fjortonåringar. Hon har frågat om hon får hålla i något större.",
    d5_installt: "Museets pedagog har blivit sjuk, och museet föreslår att flytta temadagen två veckor.",
    dok_d5_tema:
      "Underlag: Temadagen, åk 8 | Datum: torsdag vecka 15, om åtta veckor. ¶ Stadsmuseet: pedagogisk avdelning, kontakt via skolans avtal. ¶ Budget: 8 000 kr för bussar och material. ¶ Ansvarig de senaste fem åren: du. ¶ Alice Brandt: praktik på stadsmuseet 2024.",
  },
  characters: {
    alice: {
      id: "alice",
      name: "Alice Brandt",
      role: "lärare i historia, andra året",
      mandate: "Gjorde sin praktik på stadsmuseets pedagogiska avdelning och känner pedagogerna där.",
    },
  },
  start: false,
  offer: {
    id: "o-D5",
    scene: "D5.start",
    kind: "prov",
    skill: "F16",
    crits: ["Y1", "Y2", "Y3"],
    label: "Steg D, prov: Temadagen",
    karna: "fordela",
  },
  scenes: [
    {
      id: "D5.start",
      case: "D5",
      title: "Februari",
      mode: "prov",
      setClock: 61410,
      freshCase: true,
      avgor:
        "Det finns åtta veckor och lite att förlora, och Alice känner museet och pedagogerna. Då kan någon annan få leda och lära sig.",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_d5_tema" }],
      body: (c) => [
        {
          text: "Arbetslagsmötet har tio minuter kvar. Det luktar whiteboardpennor och apelsinskal, och någon har öppnat ett fönster mot skolgården där det fortfarande ligger snö i skuggan.",
        },
        {
          text: "Temadagen står sist på listan. Du har hållit i den i fem år. Du vet vilken buss som är sen och vilken guide som pratar för länge.",
        },
        {
          text: "Alice sitter vid fönstret. Hon har inte sagt mycket på mötet, men när någon nämner stadsmuseet tittar hon upp.",
        },
        { who: "alice", text: "”Jag gjorde min praktik där. Jag känner pedagogerna.”" },
        { text: "Hon säger det försiktigt, som om hon inte vill tränga sig på." },
        { text: "Det är åtta veckor kvar. Det har aldrig gått fel." },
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
          id: "hela",
          label: "Låt Alice leda det hela",
          detail:
            "Hon har aldrig hållit i en hel temadag här, och det har du. Hon kan göra misstag du redan har gjort.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "learn", who: ["du"], fact: "d5_alice" },
              { t: "set", k: "leder", v: "alice" },
            ],
            observe: [
              {
                skill: "F16",
                crit: "Y1",
                level: "visat",
                why: "Alice är bäst placerad: hon känner museet och pedagogerna, och det finns åtta veckor och lite att förlora. Det är ett läge där någon annan kan få leda och lära sig.",
              },
            ],
            next: "D5.mandat",
            log: "Du lät Alice leda temadagen.",
          }),
        },
        {
          id: "del",
          label: "Led själv, och låt Alice ta den del där hon kan mest",
          detail:
            "Hon får museikontakten och du resten. Det är tryggt för båda, och hon får visa vad hon kan.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "leder", v: "du" }],
            observe: [
              {
                skill: "F16",
                crit: "Y1",
                level: "delvis",
                why: "Du ser vad Alice kan, men behåller det hela. Här finns tid och lite att förlora, och hon är bättre placerad än du för det mesta av det.",
              },
            ],
            next: "D5.mandat",
            log: "Du ledde själv och lät Alice ta museikontakten.",
          }),
        },
        {
          id: "stod",
          label: "Led själv, och be Alice finnas med som stöd",
          detail:
            "Det är så det har gått i fem år, och det har aldrig gått fel. Alice får se hur det går till.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "leder", v: "du" }],
            observe: [
              {
                skill: "F16",
                crit: "Y1",
                level: "ej",
                why: "Du behöll ledningen av vana. Alice har kunskapen och kontakten, och det finns tid för henne att leda.",
              },
            ],
            next: "D5.mandat",
            log: "Du ledde själv med Alice som stöd.",
          }),
        },
      ],
    },
    {
      id: "D5.mandat",
      case: "D5",
      title: "Vad hon får",
      mode: "prov",
      setClock: 64080,
      body: (c) => [
        ...(c.flag("leder") === "alice"
          ? [
              {
                text: "Alice har redan mejlat museet. Hon kommer till ditt rum med en lista och frågar om budgeten.",
              },
            ]
          : []),
        ...(c.flag("leder") === "du"
          ? [{ text: "Alice har redan mejlat museet om sin del. Hon kommer till ditt rum med en lista." }]
          : []),
        { text: "Budgeten för temadagen är åttatusen kronor. Det är du som har haft hand om den i fem år." },
      ],
      choices: [
        {
          id: "godkann",
          label: "Låt Alice planera, och godkänn upplägget och varje beställning innan den görs",
          detail: "Det är skolans pengar, och du vet var fallgroparna finns. Hon får vänta på dig.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F16",
                crit: "Y2",
                level: "ej",
                why: "Du lämnade över arbetet men behöll besluten. Alice planerar, men bestämmer ingenting.",
              },
            ],
            next: "D5.problemet",
            log: "Du lät Alice planera och godkände varje beslut.",
          }),
        },
        {
          id: "fraga",
          label: "Säg att hon kan fråga dig om hon behöver något",
          detail:
            "Förtroendefullt och fritt. Hon vet inte vad hon får bestämma själv, eller hur mycket pengar som finns.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F16",
                crit: "Y2",
                level: "delvis",
                why: "Du lämnade över, men inte tydligt besluten. Utan att veta budgeten och mandatet får hon fråga om allt ändå.",
              },
            ],
            next: "D5.problemet",
            log: "Du sa att Alice kan fråga om hon behöver något.",
          }),
        },
        {
          id: "mandat",
          label:
            "Ge Alice mandat över det hon leder och budgeten för det, och boka en kvart varannan vecka där hon säger vad hon behöver av dig",
          detail:
            "Du ger bort något du har haft i fem år. Om bussarna blir fel är det ändå du som får frågan av rektorn.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "mandat", v: true }],
            observe: [
              {
                skill: "F16",
                crit: "Y2",
                level: "visat",
                why: "Du lämnade över på riktigt: uppgiften, besluten och pengarna för det hon leder, och stöd på en bestämd tid.",
              },
            ],
            next: "D5.problemet",
            log: "Du gav Alice mandat, budget och en tid för stöd.",
          }),
        },
      ],
    },
    {
      id: "D5.problemet",
      case: "D5",
      title: "Två veckor före",
      mode: "prov",
      setClock: 121440,
      rateAll: true,
      body: () => [
        { text: "Alice står i dörren till ditt rum innan du har tagit av dig jackan." },
        {
          who: "alice",
          text: "”Museets pedagog är sjuk. De vill flytta oss två veckor. Bussarna är bokade.”",
        },
        { text: "Hon håller telefonen som om den var varm." },
        {
          text: "Du har flyttat en temadag förut. Du vet vilket nummer man ringer till bussbolaget, och att de tar en avgift om man inte säger att det är skolan.",
        },
      ],
      choices: [
        {
          id: "ta_over",
          label: "Säg att du tar det: du vet hur man gör",
          detail: "Det löser sig på en timme, och Alice slipper. Hon står kvar i dörren med telefonen.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            observe: [
              {
                skill: "F16",
                crit: "Y3",
                level: "ej",
                why: "Du tog tillbaka uppgiften vid första problemet. Det var hennes att lösa, och hon kom för att få stöd.",
              },
            ],
            next: "D5.slut",
            log: "Du tog över flytten av temadagen.",
          }),
        },
        {
          id: "hennes",
          label: "Säg att det är hennes temadag och att hon får lösa det",
          detail: "Det är sant, och du litar på henne. Hon vet inte att bussbolaget tar en avgift.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F16",
                crit: "Y3",
                level: "delvis",
                why: "Du tog inte tillbaka uppgiften, men du var inte tillgänglig när hon kom. Det du vet om bussbolaget behöll du för dig själv.",
              },
            ],
            next: "D5.slut",
            log: "Du sa att Alice får lösa det.",
          }),
        },
        {
          id: "stod",
          label:
            "Fråga vad hon tänker göra, säg vad du vet om bussbolaget, och att du finns om hon vill ringa härifrån",
          detail: "En kvart innan första lektionen. Hon kan välja något annat än du hade valt.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "learn", who: ["du"], fact: "d5_installt" },
              { t: "set", k: "uppfoljt", v: true },
            ],
            observe: [
              {
                skill: "F16",
                crit: "Y3",
                level: "visat",
                why: "Du var tillgänglig och delade det du vet, utan att ta över. Hon fick lösa sitt problem, med det hon behövde för att göra det.",
              },
            ],
            next: "D5.slut",
            log: "Du frågade vad Alice tänkte göra och delade det du visste.",
          }),
        },
      ],
    },
    {
      id: "D5.slut",
      case: "D5",
      title: "Temadagen",
      mode: "prov",
      setClock: 166500,
      cards: ["kalla_fordela", "jamforelse_leda_lata"],
      body: (c) => [
        ...(c.is("mandat") && c.is("uppfoljt")
          ? [
              {
                text: "Temadagen blev två veckor senare. Alice bytte en av utställningarna mot en om stadens skolor för hundra år sedan, som eleverna inte kunde sluta prata om. Bussarna kostade ingenting extra. Hon frågar om hon får göra nian nästa år.",
              },
            ]
          : []),
        ...(c.is("uppfoljt") && !c.is("mandat")
          ? [
              {
                text: "Temadagen blev av, två veckor senare. Alice frågade om lov för varje ändring, och den sista bekräftelsen kom dagen före.",
              },
            ]
          : []),
        ...(!c.is("uppfoljt")
          ? [{ text: "Temadagen blev av, två veckor senare. Alice säger ingenting om nästa år." }]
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

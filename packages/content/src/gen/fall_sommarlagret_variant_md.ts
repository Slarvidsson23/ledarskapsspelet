// Genererad från packages/content/fall/sommarlagret.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_sommarlagret_variant_md: FallFil = {
  info: {
    id: "V58",
    title: "Sommarlägret",
    arena: "idrott",
    ansvar: "fortroendevald",
    karna: "fordela",
    uppdrag:
      "Du är ungdomsansvarig i en seglarklubb. Om tio veckor har klubben sitt sommarläger för barn, och du brukar hålla i det.",
  },
  quest: undefined,
  facts: {
    v58_kan:
      "Noomi har varit instruktör på förbundets läger två somrar och vet vilka övningar som fungerar för nybörjare. Hon har frågat om hon får ansvara för något större.",
    v58_problem: "Klubbens följebåt har gått sönder. En annan klubb kan låna ut sin, om någon hämtar den.",
    v58_dok:
      "Underlag: Sommarlägret | 24 barn, 8–12 år, vecka 27. ¶ Budget: 12 000 kr för mat och material. ¶ Ansvarig de senaste sex åren: du. ¶ Noomi Ström: instruktör på förbundets läger 2025, 2026.",
  },
  characters: {
    noomi: {
      id: "noomi",
      name: "Noomi Ström",
      role: "seglingsinstruktör, 22 år",
      mandate: "Har seglat i klubben sedan hon var sju. Har tränarkort från förbundet.",
    },
  },
  start: false,
  offer: {
    id: "o-V58",
    scene: "V58.start",
    kind: "prov",
    skill: "F16",
    crits: ["Y1", "Y2", "Y3"],
    label: "Steg D, prov: Sommarlägret",
    karna: "fordela",
  },
  scenes: [
    {
      id: "V58.start",
      case: "V58",
      title: "April",
      mode: "prov",
      setClock: 153780,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v58_dok" }],
      body: (c) => [
        {
          text: "Ungdomssektionen har möte i klubbhuset med havet grått utanför fönstret. Lägret står sist på listan. Du vet vilken brygga som är hal och vilken förälder som ringer varje kväll.",
        },
        {
          who: "noomi",
          text: "”Jag var instruktör på förbundets läger. Jag vet vad som funkar med nybörjare.”",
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
          id: "hela",
          label: "Låt Noomi leda det hela",
          detail: "Hen har aldrig lett det här, och du har. Hen kan göra misstag du redan har gjort.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "learn", who: ["du"], fact: "v58_kan" },
              { t: "set", k: "v58_leder", v: "hen" },
            ],
            observe: [
              {
                skill: "F16",
                crit: "Y1",
                level: "visat",
                why: "Hen är bäst placerad: hen har kunskapen och kontakterna, och det finns tid och lite att förlora. Ett läge där någon annan kan leda och lära sig.",
              },
            ],
            next: "V58.mandat",
            log: "Du lät kollegan leda det hela.",
          }),
        },
        {
          id: "del",
          label: "Led själv, och låt Noomi ta seglingsövningarna",
          detail: "Hen får den del hen kan bäst, och du resten. Det är tryggt för båda.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "v58_leder", v: "du" }],
            observe: [
              {
                skill: "F16",
                crit: "Y1",
                level: "delvis",
                why: "Du ser vad hen kan, men behåller det hela. Här finns tid och lite att förlora, och hen är bättre placerad för det mesta.",
              },
            ],
            next: "V58.mandat",
            log: "Du ledde själv och lät kollegan ta en del.",
          }),
        },
        {
          id: "stod",
          label: "Led själv, och be Noomi vara med som instruktör",
          detail: "Det är så det har gått, och det har aldrig gått fel.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v58_leder", v: "du" }],
            observe: [
              {
                skill: "F16",
                crit: "Y1",
                level: "ej",
                why: "Du behöll ledningen av vana. Hen har kunskapen, och det finns tid för hen att leda.",
              },
            ],
            next: "V58.mandat",
            log: "Du ledde själv med kollegan som stöd.",
          }),
        },
      ],
    },
    {
      id: "V58.mandat",
      case: "V58",
      title: "Vad hon får",
      mode: "prov",
      setClock: 156720,
      body: () => [{ text: "Noomi har redan gjort ett schema. Hon frågar om budgeten." }],
      choices: [
        {
          id: "godkann",
          label: "Låt Noomi planera, och godkänn schemat och varje inköp",
          detail: "Det är dina pengar och du vet var fallgroparna finns. Hen får vänta på dig.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              { skill: "F16", crit: "Y2", level: "ej", why: "Du lämnade över arbetet men behöll besluten." },
            ],
            next: "V58.problemet",
            log: "Du godkände varje beslut själv.",
          }),
        },
        {
          id: "fraga",
          label: "Säg att hon kan fråga dig om hon behöver något",
          detail: "Förtroendefullt. Hen vet inte vad hen får bestämma eller hur mycket som finns.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F16",
                crit: "Y2",
                level: "delvis",
                why: "Du lämnade över, men inte tydligt besluten. Hen får fråga om allt ändå.",
              },
            ],
            next: "V58.problemet",
            log: "Du sa att kollegan kan fråga.",
          }),
        },
        {
          id: "mandat",
          label:
            "Ge Noomi mandat över det hon leder och budgeten, och boka en kvart varannan vecka där hon säger vad hon behöver",
          detail: "Du ger bort något du har haft länge. Om det går fel är det ändå du som får frågan.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "v58_mandat", v: true }],
            observe: [
              {
                skill: "F16",
                crit: "Y2",
                level: "visat",
                why: "Du lämnade över på riktigt: uppgiften, besluten och resurserna, och stöd på en bestämd tid.",
              },
            ],
            next: "V58.problemet",
            log: "Du gav mandat, resurser och en tid för stöd.",
          }),
        },
      ],
    },
    {
      id: "V58.problemet",
      case: "V58",
      title: "Två veckor före",
      mode: "prov",
      setClock: 243000,
      body: () => [
        { text: "Noomi ringer från bryggan." },
        { who: "noomi", text: "”Följebåten har gått sönder. Utan den får vi inte ha barnen på vattnet.”" },
      ],
      choices: [
        {
          id: "ta_over",
          label: "”Jag tar det. Jag vet vem man ringer.”",
          detail: "Det löser sig fort, och hen slipper. Hen står kvar.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            observe: [
              {
                skill: "F16",
                crit: "Y3",
                level: "ej",
                why: "Du tog tillbaka uppgiften vid första problemet. Hen kom för att få stöd.",
              },
            ],
            next: "V58.slut",
            log: "Du tog över.",
          }),
        },
        {
          id: "hennes",
          label: "”Det är ditt läger. Du får lösa det.”",
          detail: "Sant, och du litar på hen. Det du vet behöll du för dig själv.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F16",
                crit: "Y3",
                level: "delvis",
                why: "Du tog inte tillbaka uppgiften, men var inte tillgänglig när hen kom.",
              },
            ],
            next: "V58.slut",
            log: "Du sa att kollegan får lösa det.",
          }),
        },
        {
          id: "stod_upp",
          label:
            "Fråga vad hon tänker göra, säg att klubben på andra sidan viken brukar låna ut, och att du finns om hon vill ringa härifrån",
          detail: "En kvart, och hen kan välja något annat än du hade valt.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "learn", who: ["du"], fact: "v58_problem" },
              { t: "set", k: "v58_uppfoljt", v: true },
            ],
            observe: [
              {
                skill: "F16",
                crit: "Y3",
                level: "visat",
                why: "Du var tillgänglig och delade det du vet, utan att ta över.",
              },
            ],
            next: "V58.slut",
            log: "Du frågade vad kollegan tänkte göra och delade det du visste.",
          }),
        },
      ],
    },
    {
      id: "V58.slut",
      case: "V58",
      title: "Lägret",
      mode: "prov",
      setClock: 268740,
      cards: ["kalla_fordela", "jamforelse_leda_lata"],
      body: (c) => [
        ...(c.is("v58_mandat") && c.is("v58_uppfoljt")
          ? [
              {
                text: "Lägret slutar med en regatta i lätt vind. Noomi hämtade följebåten själv och har en lista över vad som ska göras bättre nästa år. Hon frågar om hon får leda det då också.",
              },
            ]
          : []),
        ...(c.is("v58_uppfoljt") && !c.is("v58_mandat")
          ? [{ text: "Lägret blev av. Noomi frågade om lov för varje inköp, och följebåten kom dagen före." }]
          : []),
        ...(!c.is("v58_uppfoljt") ? [{ text: "Lägret blev av. Noomi säger ingenting om nästa år." }] : []),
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

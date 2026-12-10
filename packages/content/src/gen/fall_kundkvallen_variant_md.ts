// Genererad från packages/content/fall/kundkvallen.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_kundkvallen_variant_md: FallFil = {
  info: {
    id: "V59",
    title: "Kundkvällen",
    arena: "naringsliv",
    ansvar: "chef",
    karna: "fordela",
    uppdrag:
      "Du är butikschef i en cykelbutik. Om åtta veckor har ni en kundkväll om elcyklar, och du brukar hålla i den.",
  },
  quest: undefined,
  facts: {
    v59_kan:
      "Sami vet mer om elcyklarnas motorer och batterier än någon i butiken, och han har kontakter hos tre tillverkare. Han har frågat om han får hålla i något framför kunderna.",
    v59_problem:
      "Tillverkaren som skulle låna ut provcyklar har ställt in. En annan tillverkare kan skicka cyklar om någon ringer dem i veckan.",
    v59_dok:
      "Underlag: Kundkvällen | Torsdag vecka 20, 30 anmälda. ¶ Budget: 5 000 kr för fika och material. ¶ Ansvarig de senaste tre åren: du. ¶ Sami Laine: mekaniker, specialist på elcyklar.",
  },
  characters: {
    sami: {
      id: "sami",
      name: "Sami Laine",
      role: "mekaniker",
      mandate: "Har arbetat i butiken i två år. Har byggt om elcyklar som hobby i tio år.",
    },
  },
  start: false,
  offer: {
    id: "o-V59",
    scene: "V59.start",
    kind: "prov",
    skill: "F16",
    crits: ["Y1", "Y2", "Y3"],
    label: "Steg D, prov: Kundkvällen",
    karna: "fordela",
  },
  scenes: [
    {
      id: "V59.start",
      case: "V59",
      title: "Mars",
      mode: "prov",
      setClock: 111390,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v59_dok" }],
      body: (c) => [
        {
          text: "Butiken öppnar om en halvtimme. Du står vid kassan med kaffe och anmälningslistan. Sami skruvar på en elcykel i verkstaden; det luktar olja och nytt gummi.",
        },
        { who: "sami", text: "”Jag kan elcyklarna bättre än säljarna. Jag har kontakter hos tillverkarna.”" },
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
          label: "Låt Sami leda det hela",
          detail: "Hen har aldrig lett det här, och du har. Hen kan göra misstag du redan har gjort.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "learn", who: ["du"], fact: "v59_kan" },
              { t: "set", k: "v59_leder", v: "hen" },
            ],
            observe: [
              {
                skill: "F16",
                crit: "Y1",
                level: "visat",
                why: "Hen är bäst placerad: hen har kunskapen och kontakterna, och det finns tid och lite att förlora. Ett läge där någon annan kan leda och lära sig.",
              },
            ],
            next: "V59.mandat",
            log: "Du lät kollegan leda det hela.",
          }),
        },
        {
          id: "del",
          label: "Led själv, och låt Sami prata om tekniken",
          detail: "Hen får den del hen kan bäst, och du resten. Det är tryggt för båda.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "v59_leder", v: "du" }],
            observe: [
              {
                skill: "F16",
                crit: "Y1",
                level: "delvis",
                why: "Du ser vad hen kan, men behåller det hela. Här finns tid och lite att förlora, och hen är bättre placerad för det mesta.",
              },
            ],
            next: "V59.mandat",
            log: "Du ledde själv och lät kollegan ta en del.",
          }),
        },
        {
          id: "stod",
          label: "Led själv, och be Sami finnas med vid cyklarna",
          detail: "Det är så det har gått, och det har aldrig gått fel.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v59_leder", v: "du" }],
            observe: [
              {
                skill: "F16",
                crit: "Y1",
                level: "ej",
                why: "Du behöll ledningen av vana. Hen har kunskapen, och det finns tid för hen att leda.",
              },
            ],
            next: "V59.mandat",
            log: "Du ledde själv med kollegan som stöd.",
          }),
        },
      ],
    },
    {
      id: "V59.mandat",
      case: "V59",
      title: "Vad han får",
      mode: "prov",
      setClock: 114780,
      body: () => [{ text: "Sami har redan mejlat tre tillverkare. Han frågar om budgeten." }],
      choices: [
        {
          id: "godkann",
          label: "Låt Sami planera, och godkänn upplägget och varje utgift",
          detail: "Det är dina pengar och du vet var fallgroparna finns. Hen får vänta på dig.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              { skill: "F16", crit: "Y2", level: "ej", why: "Du lämnade över arbetet men behöll besluten." },
            ],
            next: "V59.problemet",
            log: "Du godkände varje beslut själv.",
          }),
        },
        {
          id: "fraga",
          label: "Säg att han kan fråga dig om han behöver något",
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
            next: "V59.problemet",
            log: "Du sa att kollegan kan fråga.",
          }),
        },
        {
          id: "mandat",
          label:
            "Ge Sami mandat över kvällen och budgeten, och boka en kvart varannan vecka där han säger vad han behöver",
          detail: "Du ger bort något du har haft länge. Om det går fel är det ändå du som får frågan.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "v59_mandat", v: true }],
            observe: [
              {
                skill: "F16",
                crit: "Y2",
                level: "visat",
                why: "Du lämnade över på riktigt: uppgiften, besluten och resurserna, och stöd på en bestämd tid.",
              },
            ],
            next: "V59.problemet",
            log: "Du gav mandat, resurser och en tid för stöd.",
          }),
        },
      ],
    },
    {
      id: "V59.problemet",
      case: "V59",
      title: "Två veckor före",
      mode: "prov",
      setClock: 171900,
      body: () => [
        { text: "Sami står vid kassan när du kommer." },
        { who: "sami", text: "”Tillverkaren har ställt in provcyklarna. Vi har inga att visa.”" },
      ],
      choices: [
        {
          id: "ta_over",
          label: "”Jag tar det. Jag ringer vår säljare.”",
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
            next: "V59.slut",
            log: "Du tog över.",
          }),
        },
        {
          id: "hennes",
          label: "”Det är din kväll. Du får lösa det.”",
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
            next: "V59.slut",
            log: "Du sa att kollegan får lösa det.",
          }),
        },
        {
          id: "stod_upp",
          label:
            "Fråga vad han tänker göra, säg vilken tillverkare som brukar ställa upp, och att du finns om han vill ringa härifrån",
          detail: "En kvart, och hen kan välja något annat än du hade valt.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "learn", who: ["du"], fact: "v59_problem" },
              { t: "set", k: "v59_uppfoljt", v: true },
            ],
            observe: [
              {
                skill: "F16",
                crit: "Y3",
                level: "visat",
                why: "Du var tillgänglig och delade det du vet, utan att ta över.",
              },
            ],
            next: "V59.slut",
            log: "Du frågade vad kollegan tänkte göra och delade det du visste.",
          }),
        },
      ],
    },
    {
      id: "V59.slut",
      case: "V59",
      title: "Kundkvällen",
      mode: "prov",
      setClock: 197100,
      cards: ["kalla_fordela", "jamforelse_leda_lata"],
      body: (c) => [
        ...(c.is("v59_mandat") && c.is("v59_uppfoljt")
          ? [
              {
                text: "Fyrtio kunder kom, tio fler än anmälda. Sami visade hur ett batteri byts, och tre cyklar såldes samma kväll. Han frågar om han får göra en kväll om cykelservice i höst.",
              },
            ]
          : []),
        ...(c.is("v59_uppfoljt") && !c.is("v59_mandat")
          ? [
              {
                text: "Kvällen blev av. Sami frågade om lov för varje utgift, och provcyklarna kom samma dag.",
              },
            ]
          : []),
        ...(!c.is("v59_uppfoljt")
          ? [{ text: "Kvällen blev av. Sami stod vid cyklarna och sa inte mycket." }]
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

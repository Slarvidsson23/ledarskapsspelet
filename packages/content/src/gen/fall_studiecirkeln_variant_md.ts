// Genererad från packages/content/fall/studiecirkeln.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_studiecirkeln_variant_md: FallFil = {
  info: {
    id: "V60",
    title: "Studiecirkeln",
    arena: "forening",
    ansvar: "fortroendevald",
    karna: "fordela",
    uppdrag:
      "Du är ordförande i en hembygdsförening. I höst ska föreningen starta en studiecirkel om byns historia, och du brukar leda föreningens cirklar.",
  },
  quest: undefined,
  facts: {
    v60_kan:
      "Elof har kartor och fotografier som ingen annan har, och han vet vilka gårdar som har ägare som vill berätta. Han har frågat om han får leda något.",
    v60_problem:
      "Bygdegården har dubbelbokat lokalen den första kvällen. Skolans bibliotek är ledigt, om någon pratar med rektorn.",
    v60_dok:
      "Underlag: Studiecirkeln | Start: tisdag vecka 37, åtta träffar. ¶ Bidrag från studieförbundet: 4 000 kr. ¶ Ledare för föreningens cirklar de senaste fem åren: du. ¶ Elof Granqvist: lantmätare, kartor över byn 1850–1950.",
  },
  characters: {
    elof: {
      id: "elof",
      name: "Elof Granqvist",
      role: "medlem, pensionerad lantmätare",
      mandate: "Har kartlagt byns gamla gårdar i tjugo år. Inte med i styrelsen.",
    },
  },
  start: false,
  offer: {
    id: "o-V60",
    scene: "V60.start",
    kind: "prov",
    skill: "F16",
    crits: ["Y1", "Y2", "Y3"],
    label: "Steg D, prov: Studiecirkeln",
    karna: "fordela",
  },
  scenes: [
    {
      id: "V60.start",
      case: "V60",
      title: "Juni",
      mode: "prov",
      setClock: 235860,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v60_dok" }],
      body: (c) => [
        {
          text: "Styrelsen sitter i hembygdsgården med fönstren öppna mot syrenerna. Cirkeln står sist på listan. Elof har kommit som åhörare, med en kartrulle under armen.",
        },
        {
          who: "elof",
          text: "”Jag har kartorna och vet vilka som vill berätta. Jag skulle gärna leda den.”",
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
          label: "Låt Elof leda det hela",
          detail: "Hen har aldrig lett det här, och du har. Hen kan göra misstag du redan har gjort.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "learn", who: ["du"], fact: "v60_kan" },
              { t: "set", k: "v60_leder", v: "hen" },
            ],
            observe: [
              {
                skill: "F16",
                crit: "Y1",
                level: "visat",
                why: "Hen är bäst placerad: hen har kunskapen och kontakterna, och det finns tid och lite att förlora. Ett läge där någon annan kan leda och lära sig.",
              },
            ],
            next: "V60.mandat",
            log: "Du lät kollegan leda det hela.",
          }),
        },
        {
          id: "del",
          label: "Led själv, och låt Elof visa kartorna",
          detail: "Hen får den del hen kan bäst, och du resten. Det är tryggt för båda.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "v60_leder", v: "du" }],
            observe: [
              {
                skill: "F16",
                crit: "Y1",
                level: "delvis",
                why: "Du ser vad hen kan, men behåller det hela. Här finns tid och lite att förlora, och hen är bättre placerad för det mesta.",
              },
            ],
            next: "V60.mandat",
            log: "Du ledde själv och lät kollegan ta en del.",
          }),
        },
        {
          id: "stod",
          label: "Led själv, och be Elof vara med som deltagare",
          detail: "Det är så det har gått, och det har aldrig gått fel.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v60_leder", v: "du" }],
            observe: [
              {
                skill: "F16",
                crit: "Y1",
                level: "ej",
                why: "Du behöll ledningen av vana. Hen har kunskapen, och det finns tid för hen att leda.",
              },
            ],
            next: "V60.mandat",
            log: "Du ledde själv med kollegan som stöd.",
          }),
        },
      ],
    },
    {
      id: "V60.mandat",
      case: "V60",
      title: "Vad han får",
      mode: "prov",
      setClock: 243000,
      body: () => [{ text: "Elof har redan ringt tre gårdar. Han frågar om bidraget." }],
      choices: [
        {
          id: "godkann",
          label: "Låt Elof planera, och godkänn upplägget och varje utgift",
          detail: "Det är dina pengar och du vet var fallgroparna finns. Hen får vänta på dig.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              { skill: "F16", crit: "Y2", level: "ej", why: "Du lämnade över arbetet men behöll besluten." },
            ],
            next: "V60.problemet",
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
            next: "V60.problemet",
            log: "Du sa att kollegan kan fråga.",
          }),
        },
        {
          id: "mandat",
          label:
            "Ge Elof mandat över cirkeln och bidraget, och boka en kvart varannan vecka där han säger vad han behöver",
          detail: "Du ger bort något du har haft länge. Om det går fel är det ändå du som får frågan.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "v60_mandat", v: true }],
            observe: [
              {
                skill: "F16",
                crit: "Y2",
                level: "visat",
                why: "Du lämnade över på riktigt: uppgiften, besluten och resurserna, och stöd på en bestämd tid.",
              },
            ],
            next: "V60.problemet",
            log: "Du gav mandat, resurser och en tid för stöd.",
          }),
        },
      ],
    },
    {
      id: "V60.problemet",
      case: "V60",
      title: "Veckan före",
      mode: "prov",
      setClock: 354840,
      body: () => [
        { text: "Elof ringer på förmiddagen." },
        { who: "elof", text: "”Bygdegården har dubbelbokat första kvällen. Vi har ingenstans att vara.”" },
      ],
      choices: [
        {
          id: "ta_over",
          label: "”Jag tar det. Jag känner dem på bygdegården.”",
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
            next: "V60.slut",
            log: "Du tog över.",
          }),
        },
        {
          id: "hennes",
          label: "”Det är din cirkel. Du får lösa det.”",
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
            next: "V60.slut",
            log: "Du sa att kollegan får lösa det.",
          }),
        },
        {
          id: "stod_upp",
          label:
            "Fråga vad han tänker göra, säg att skolans bibliotek brukar vara ledigt, och att du finns om han vill att du ringer rektorn med honom",
          detail: "En kvart, och hen kan välja något annat än du hade valt.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "learn", who: ["du"], fact: "v60_problem" },
              { t: "set", k: "v60_uppfoljt", v: true },
            ],
            observe: [
              {
                skill: "F16",
                crit: "Y3",
                level: "visat",
                why: "Du var tillgänglig och delade det du vet, utan att ta över.",
              },
            ],
            next: "V60.slut",
            log: "Du frågade vad kollegan tänkte göra och delade det du visste.",
          }),
        },
      ],
    },
    {
      id: "V60.slut",
      case: "V60",
      title: "November",
      mode: "prov",
      setClock: 446220,
      cards: ["kalla_fordela", "jamforelse_leda_lata"],
      body: (c) => [
        ...(c.is("v60_mandat") && c.is("v60_uppfoljt")
          ? [
              {
                text: "Cirkeln har tjugo deltagare och har besökt sex gårdar. Elof har gjort en karta som ska tryckas till julmarknaden. Han frågar om han får fortsätta i vår.",
              },
            ]
          : []),
        ...(c.is("v60_uppfoljt") && !c.is("v60_mandat")
          ? [
              {
                text: "Cirkeln blev av. Elof frågade om lov för varje utgift, och första kvällen flyttades en vecka.",
              },
            ]
          : []),
        ...(!c.is("v60_uppfoljt") ? [{ text: "Cirkeln blev av. Elof kom till fyra av åtta träffar." }] : []),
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

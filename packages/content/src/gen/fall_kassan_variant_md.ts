// Genererad från packages/content/fall/kassan.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_kassan_variant_md: FallFil = {
  info: {
    id: "V29",
    title: "Kassan som inte stämde",
    arena: "forening",
    ansvar: "fortroendevald",
    karna: "fraga-ratt",
    uppdrag:
      "Du är kassör i en förening. Kioskkassan från helgens turnering är 1 800 kronor kort, och styrelsen vill veta varför.",
  },
  quest: undefined,
  facts: {
    v29_unik:
      "Swishnumret på skylten var fel sedan i fredags, och Wilma tog emot 1 800 kronor i kontanter från ett lag som inte kunde swisha. Kontanterna ligger i ett kuvert i kioskens låda, inte i kassan.",
    v29_dok:
      "Underlag: Kioskens kassarapport | Lördag: 6 200 kr, stämmer. ¶ Söndag: förväntat 5 400 kr, i kassan 3 600 kr. ¶ Söndag stängdes kiosken av Wilma Strand. ¶ Skylt med swishnummer: ny sedan fredag.",
  },
  characters: {
    wilma: {
      id: "wilma",
      name: "Wilma Strand",
      role: "volontär i kiosken, 17 år",
      mandate: "Stod i kiosken på söndagen för första gången. Räknade kassan vid stängning.",
    },
    lars: {
      id: "lars",
      name: "Lars Eng",
      role: "kioskansvarig",
      mandate: "Har haft hand om kiosken i tolv år. Var inte där på söndagen.",
    },
  },
  start: false,
  offer: {
    id: "o-V29",
    scene: "V29.start",
    kind: "prov",
    skill: "F6",
    crits: ["J1", "J2", "J3"],
    label: "Steg A, prov: Kassan som inte stämde",
    karna: "fraga-ratt",
  },
  scenes: [
    {
      id: "V29.start",
      case: "V29",
      title: "Måndag kväll",
      mode: "prov",
      setClock: 172500,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v29_dok" }],
      body: (c) => [
        {
          text: "Styrelsen sitter i klubbstugan. Lars har kassarapporten framför sig och har redan sagt att det aldrig hänt på tolv år. Wilma är inte här; hon har läxor och är sjutton.",
        },
        { who: "lars", text: "”Det måste vara någon av de nya. Jag kan fråga runt bland de vuxna.”" },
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
          id: "narmast",
          label: "Be Lars fråga runt, han känner alla och har haft kiosken i tolv år",
          detail:
            "Fem minuter. Hen vet mest om helheten och är lätt att nå. Hen har samma uppgifter som alla andra.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "v29_vag", v: "narmast" }],
            observe: [
              {
                skill: "F6",
                crit: "J2",
                level: "ej",
                why: "Du frågade den som var närmast och säkrast. Det som inte står i underlaget finns troligen hos den som varit på plats.",
              },
            ],
            next: "V29.fragan",
            log: "Du frågade den som var närmast.",
          }),
        },
        {
          id: "alla",
          label: "Skriv i volontärernas chatt och fråga om någon vet något om söndagen",
          detail: "Fem minuter, och alla får chansen. Svaren brukar bli ”ser bra ut”.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "v29_vag", v: "alla" }],
            observe: [
              {
                skill: "F6",
                crit: "J2",
                level: "delvis",
                why: "Alla får frågan, men ingen får den särskilt. Den som är ny eller tyst svarar sällan på en fråga till alla när de andra verkar överens.",
              },
            ],
            next: "V29.fragan",
            log: "Du frågade alla.",
          }),
        },
        {
          id: "unik",
          label: "Ring Wilma, som stängde kiosken på söndagen",
          detail:
            "En kvart, och du får gå dit själv. Den som brukar svara undrar varför du inte frågade hen.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "set", k: "v29_ratt", v: true }],
            observe: [
              {
                skill: "F6",
                crit: "J2",
                level: "visat",
                why: "Du gick till den som har en uppgift ingen annan har, även om hen är ny eller tyst och inte lättast att nå.",
              },
            ],
            next: "V29.fragan",
            log: "Du gick till den som har den unika uppgiften.",
          }),
        },
      ],
    },
    {
      id: "V29.fragan",
      case: "V29",
      title: "Samtalet",
      mode: "prov",
      setClock: 173790,
      body: (c) => [
        ...(c.is("v29_ratt")
          ? [
              {
                text: "Wilma svarar efter tre signaler. Hon låter som om hon väntat på samtalet och hoppats att det inte skulle komma.",
              },
            ]
          : []),
        ...(c.flag("v29_vag") === "narmast"
          ? [
              {
                text: "Lars ringer tillbaka på tisdagen. De vuxna han frågat vet ingenting, och han tror fortfarande att det är någon av de nya. Du ringer Wilma själv. Hon låter som om hon väntat på samtalet och hoppats att det inte skulle komma.",
              },
            ]
          : []),
        ...(c.flag("v29_vag") === "alla"
          ? [
              {
                text: "Ingen svarar i chatten. Dagen efter ringer du ändå Wilma. Hon låter som om hon väntat på samtalet och hoppats att det inte skulle komma.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "bekrafta",
          label: "”Det gick väl bra i kiosken i söndags?”",
          detail: "Kort och vänligt. Hen behöver bara säga ja.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F6",
                crit: "J1",
                level: "ej",
                why: "Frågan har ett svar inbyggt. Den som är ny bekräftar hellre än säger emot.",
              },
            ],
            next: "V29.svaret",
            log: "Du ställde en fråga som bekräftade det du trodde.",
          }),
        },
        {
          id: "bred",
          label: "”Vet du något om kassan?”",
          detail: "Öppet, och hen kan säga vad hen vill. Det är också lätt att säga nej till.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F6",
                crit: "J1",
                level: "delvis",
                why: "Frågan är öppen men så bred att det lättaste svaret är nej. Den ger ingen tråd att börja i.",
              },
            ],
            next: "V29.svaret",
            log: "Du ställde en bred fråga.",
          }),
        },
        {
          id: "oppen",
          label: "”Du stängde kiosken i söndags. Hur betalade folk under dagen?”",
          detail: "Tio minuter, och du vet inte vad du får höra.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F6",
                crit: "J1",
                level: "visat",
                why: "Frågan pekar på det bara hen vet och ber om iakttagelser, inte om ett omdöme. Den gör det lättare att säga något som ingen annan har sagt.",
              },
            ],
            next: "V29.svaret",
            log: "Du frågade efter det hen sett.",
          }),
        },
      ],
    },
    {
      id: "V29.svaret",
      case: "V29",
      title: "Kuvertet",
      mode: "prov",
      setClock: 173795,
      body: () => [
        { text: "Det blir tyst en stund i telefonen." },
        { who: "wilma", text: "”Några betalade kontant. Jag lade det åt sidan.”" },
      ],
      choices: [
        {
          id: "ga_vidare",
          label: "”Okej, tack. Då vet jag.”",
          detail: "Du har fått svar, och hen kan återgå till sitt. Det låter som det hen sa.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F6",
                crit: "J3",
                level: "ej",
                why: "Svaret kan förstås på två sätt, och du gick vidare på den tolkning som passade. Den som är ny rättar dig troligen inte.",
              },
            ],
            next: "V29.slut",
            log: "Du gick vidare på svaret.",
          }),
        },
        {
          id: "skriftligt",
          label: "”Kan du mejla mig vad som hände, när du har tid?”",
          detail: "Det blir skriftligt, och hen får tänka efter. Det oklara ligger kvar.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F6",
                crit: "J3",
                level: "delvis",
                why: "Du ber om mer, men stämmer inte av det du själv inte förstod.",
              },
            ],
            next: "V29.slut",
            log: "Du bad om det skriftligt.",
          }),
        },
        {
          id: "aterge",
          label: "”Du lade kontanterna åt sidan. Var, och hur mycket ungefär?”",
          detail: "Två minuter till, och det kan låta som att du inte lyssnade.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "learn", who: ["du"], fact: "v29_unik" },
              { t: "set", k: "v29_bra", v: true },
            ],
            observe: [
              {
                skill: "F6",
                crit: "J3",
                level: "visat",
                why: "Du återgav svaret och frågade om det som var oklart. Då kom det fram vad hen faktiskt menade.",
              },
            ],
            next: "V29.slut",
            log: "Du stämde av vad hen menade.",
          }),
        },
      ],
    },
    {
      id: "V29.slut",
      case: "V29",
      title: "Nästa turnering",
      mode: "prov",
      setClock: 221340,
      cards: ["kalla_fraga", "jamforelse_fraga_vem"],
      body: (c) => [
        ...(c.is("v29_bra")
          ? [
              {
                text: "Kuvertet med 1 800 kronor låg i kioskens låda. Skylten har rätt swishnummer nu, och Lars har skrivit en lapp om vad man gör med kontanter. Wilma står i kiosken igen.",
              },
            ]
          : []),
        ...(!c.is("v29_bra")
          ? [
              {
                text: "Kassan stämmer den här gången. Wilma har inte anmält sig igen. Ingen har tittat i kioskens låda.",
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

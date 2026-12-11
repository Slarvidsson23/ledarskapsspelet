// Genererad från packages/content/fall/receptet.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_receptet_variant_md: FallFil = {
  info: {
    id: "V28",
    title: "Allergin i matsalen",
    arena: "offentlig",
    ansvar: "samordnare",
    karna: "fraga-ratt",
    uppdrag:
      "Du samordnar köket på en skola. En elev med nötallergi fick utslag efter lunchen i går, och du ska ta reda på vad som hände.",
  },
  quest: undefined,
  facts: {
    v28_unik:
      "Nadim fyllde på salladsbordet med en ny dressing från en annan leverantör när den vanliga tog slut. Den innehöll cashewnötter. Han trodde att det bara var specialkosten som var nötfri.",
    v28_dok:
      "Underlag: Gårdagens meny och avvikelsen | Lunch: kycklinggryta, ris, salladsbord. ¶ Specialkost: nötfri, levererad 11.15, kontrollerad av Gerd. ¶ Avvikelse 13.20: elev i åk 4 med utslag efter lunch, hämtad av förälder. ¶ Salladsbordet: påfyllt 11.50.",
  },
  characters: {
    nadim: {
      id: "nadim",
      name: "Nadim Saleh",
      role: "köksbiträde, vikarie",
      mandate: "Har arbetat i köket i två veckor. Stod vid salladsbordet i går.",
    },
    gerd: {
      id: "gerd",
      name: "Gerd Wall",
      role: "kock",
      mandate: "Har lagat maten på skolan i femton år. Ansvarar för specialkosten.",
    },
  },
  start: false,
  offer: {
    id: "o-V28",
    scene: "V28.start",
    kind: "prov",
    skill: "F6",
    crits: ["J1", "J2", "J3"],
    label: "Steg A, prov: Allergin i matsalen",
    karna: "fraga-ratt",
  },
  scenes: [
    {
      id: "V28.start",
      case: "V28",
      title: "Morgonen efter",
      mode: "prov",
      setClock: 94050,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v28_dok" }],
      body: (c) => [
        {
          text: "Köket luktar diskmedel och nybakat bröd. Gerd står vid spisen som hon gjort i femton år och rör i en kastrull. Specialkosten var kontrollerad, det har hon redan sagt två gånger. Nadim, vikarien, torkar av salladsbordet i matsalen. Han har inte sagt något.",
        },
        {
          who: "gerd",
          text: "”Specialkosten var ren, det kollade jag själv. Det måste ha varit något hemifrån.”",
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
          id: "narmast",
          label: "Fråga Gerd, som ansvarar för specialkosten och har varit här i femton år",
          detail:
            "Fem minuter. Hen vet mest om helheten och är lätt att nå. Hen har samma uppgifter som alla andra.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "v28_vag", v: "narmast" }],
            observe: [
              {
                skill: "F6",
                crit: "J2",
                level: "ej",
                why: "Du frågade den som var närmast och säkrast. Det som inte står i underlaget finns troligen hos den som varit på plats.",
              },
            ],
            next: "V28.fragan",
            log: "Du frågade den som var närmast.",
          }),
        },
        {
          id: "alla",
          label: "Fråga hela köket på morgonmötet om någon vet något",
          detail: "Fem minuter, och alla får chansen. Svaren brukar bli ”ser bra ut”.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "v28_vag", v: "alla" }],
            observe: [
              {
                skill: "F6",
                crit: "J2",
                level: "delvis",
                why: "Alla får frågan, men ingen får den särskilt. Den som är ny eller tyst svarar sällan på en fråga till alla när de andra verkar överens.",
              },
            ],
            next: "V28.fragan",
            log: "Du frågade alla.",
          }),
        },
        {
          id: "unik",
          label: "Gå ut till Nadim, som stod vid salladsbordet i går",
          detail:
            "En kvart, och du får gå dit själv. Den som brukar svara undrar varför du inte frågade hen.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "set", k: "v28_ratt", v: true }],
            observe: [
              {
                skill: "F6",
                crit: "J2",
                level: "visat",
                why: "Du gick till den som har en uppgift ingen annan har, även om hen är ny eller tyst och inte lättast att nå.",
              },
            ],
            next: "V28.fragan",
            log: "Du gick till den som har den unika uppgiften.",
          }),
        },
      ],
    },
    {
      id: "V28.fragan",
      case: "V28",
      title: "Salladsbordet",
      mode: "prov",
      setClock: 94070,
      body: (c) => [
        ...(c.is("v28_ratt")
          ? [{ text: "Nadim slutar torka när du kommer. Han håller trasan i båda händerna." }]
          : []),
        ...(c.flag("v28_vag") === "narmast"
          ? [
              {
                text: "Gerd säger att specialkosten har gjorts på samma sätt i femton år och att felet inte kan ligga i köket. Senare på förmiddagen hamnar du ändå bredvid Nadim vid salladsbordet. Han håller trasan i båda händerna.",
              },
            ]
          : []),
        ...(c.flag("v28_vag") === "alla"
          ? [
              {
                text: "Ingen på morgonmötet säger något. Senare på förmiddagen hamnar du ändå bredvid Nadim vid salladsbordet. Han håller trasan i båda händerna.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "bekrafta",
          label: "”Allt var väl som vanligt vid salladsbordet i går?”",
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
            next: "V28.svaret",
            log: "Du ställde en fråga som bekräftade det du trodde.",
          }),
        },
        {
          id: "bred",
          label: "”Vet du något om eleven med utslagen?”",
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
            next: "V28.svaret",
            log: "Du ställde en bred fråga.",
          }),
        },
        {
          id: "oppen",
          label: "”Du stod vid salladsbordet i går. Vad hände där mellan halv tolv och ett?”",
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
            next: "V28.svaret",
            log: "Du frågade efter det hen sett.",
          }),
        },
      ],
    },
    {
      id: "V28.svaret",
      case: "V28",
      title: "Dressingen",
      mode: "prov",
      setClock: 94080,
      body: () => [
        { text: "Nadim tittar på salladsbordet en stund." },
        { who: "nadim", text: "”Dressingen tog slut. Jag tog en ny.”" },
      ],
      choices: [
        {
          id: "ga_vidare",
          label: "”Okej, tack.”",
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
            next: "V28.slut",
            log: "Du gick vidare på svaret.",
          }),
        },
        {
          id: "skriftligt",
          label: "”Kan du skriva ner vad du gjorde i går, så tittar jag på det?”",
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
            next: "V28.slut",
            log: "Du bad om det skriftligt.",
          }),
        },
        {
          id: "aterge",
          label: "”Du tog en ny dressing. Vilken, och var stod den?”",
          detail: "Två minuter till, och det kan låta som att du inte lyssnade.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "learn", who: ["du"], fact: "v28_unik" },
              { t: "set", k: "v28_bra", v: true },
            ],
            observe: [
              {
                skill: "F6",
                crit: "J3",
                level: "visat",
                why: "Du återgav svaret och frågade om det som var oklart. Då kom det fram vad hen faktiskt menade.",
              },
            ],
            next: "V28.slut",
            log: "Du stämde av vad hen menade.",
          }),
        },
      ],
    },
    {
      id: "V28.slut",
      case: "V28",
      title: "Veckan efter",
      mode: "prov",
      setClock: 104400,
      cards: ["kalla_fraga", "jamforelse_fraga_vem"],
      body: (c) => [
        ...(c.is("v28_bra")
          ? [
              {
                text: "Dressingflaskorna har nya etiketter med allergener, och Gerd har lagt till salladsbordet i sin kontroll. Nadim visar nästa vikarie var flaskorna står.",
              },
            ]
          : []),
        ...(!c.is("v28_bra")
          ? [{ text: "Specialkosten kontrolleras två gånger nu. Salladsbordet fylls på som förut." }]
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

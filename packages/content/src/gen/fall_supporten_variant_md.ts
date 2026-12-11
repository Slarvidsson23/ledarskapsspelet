// Genererad från packages/content/fall/supporten.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_supporten_variant_md: FallFil = {
  info: {
    id: "V30",
    title: "Ärendena som studsade",
    arena: "naringsliv",
    ansvar: "samordnare",
    karna: "fraga-ratt",
    uppdrag:
      "Du samordnar kundsupporten på ett företag som säljer bokföringsprogram. Kunderna klagar på att deras ärenden stängs utan svar.",
  },
  quest: undefined,
  facts: {
    v30_unik:
      "Jonas har sett att ärenden som kommer in efter klockan fem stängs automatiskt efter 24 timmar om ingen svarat, eftersom systemet räknar kvällen som en arbetsdag. Han trodde att det var meningen.",
    v30_dok:
      "Underlag: Kundnöjdhet och ärendelogg, mars | Klagomål: ”Mitt ärende stängdes utan svar” — 23 st. ¶ Av dessa kom 21 in efter kl. 17. ¶ Regel i systemet: ”Stäng ärende efter en arbetsdag utan kundsvar.” ¶ Kvällsskift: Jonas Sjögren.",
  },
  characters: {
    jonas_s: {
      id: "jonas_s",
      name: "Jonas Sjögren",
      role: "supporttekniker på kvällsskiftet",
      mandate: "Anställd sedan tre veckor. Tar ärenden efter klockan fem.",
    },
    pernilla: {
      id: "pernilla",
      name: "Pernilla Hjort",
      role: "teamledare",
      mandate: "Har lett teamet i sex år. Satte upp ärendesystemets regler.",
    },
  },
  start: false,
  offer: {
    id: "o-V30",
    scene: "V30.start",
    kind: "prov",
    skill: "F6",
    crits: ["J1", "J2", "J3"],
    label: "Steg A, prov: Ärendena som studsade",
    karna: "fraga-ratt",
  },
  scenes: [
    {
      id: "V30.start",
      case: "V30",
      title: "Måndagens möte",
      mode: "prov",
      setClock: 121500,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v30_dok" }],
      body: (c) => [
        {
          text: "Teamet sitter i det lilla mötesrummet med whiteboarden som ingen suddar. Pernilla har siffrorna uppe på skärmen. Jonas sitter vid dörren med en energidryck; han har kommit in tidigt för mötet efter ett kvällsskift.",
        },
        {
          who: "pernilla",
          text: "”Det är kunderna som inte svarar på våra frågor. Systemet stänger dem, det är så det ska vara.”",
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
          label: "Fråga Pernilla, som satte upp reglerna och kan systemet bäst",
          detail:
            "Fem minuter. Hen vet mest om helheten och är lätt att nå. Hen har samma uppgifter som alla andra.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "v30_vag", v: "narmast" }],
            observe: [
              {
                skill: "F6",
                crit: "J2",
                level: "ej",
                why: "Du frågade den som var närmast och säkrast. Det som inte står i underlaget finns troligen hos den som varit på plats.",
              },
            ],
            next: "V30.fragan",
            log: "Du frågade den som var närmast.",
          }),
        },
        {
          id: "alla",
          label: "Fråga hela teamet på mötet om någon har sett något",
          detail: "Fem minuter, och alla får chansen. Svaren brukar bli ”ser bra ut”.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "v30_vag", v: "alla" }],
            observe: [
              {
                skill: "F6",
                crit: "J2",
                level: "delvis",
                why: "Alla får frågan, men ingen får den särskilt. Den som är ny eller tyst svarar sällan på en fråga till alla när de andra verkar överens.",
              },
            ],
            next: "V30.fragan",
            log: "Du frågade alla.",
          }),
        },
        {
          id: "unik",
          label: "Fråga Jonas efter mötet, han tar ärendena efter klockan fem",
          detail:
            "En kvart, och du får gå dit själv. Den som brukar svara undrar varför du inte frågade hen.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "set", k: "v30_ratt", v: true }],
            observe: [
              {
                skill: "F6",
                crit: "J2",
                level: "visat",
                why: "Du gick till den som har en uppgift ingen annan har, även om hen är ny eller tyst och inte lättast att nå.",
              },
            ],
            next: "V30.fragan",
            log: "Du gick till den som har den unika uppgiften.",
          }),
        },
      ],
    },
    {
      id: "V30.fragan",
      case: "V30",
      title: "Efter mötet",
      mode: "prov",
      setClock: 121540,
      body: (c) => [
        ...(c.is("v30_ratt")
          ? [
              {
                text: "Jonas har satt sig vid sitt skrivbord och lagt huvudet i händerna. Han tittar upp när du drar fram en stol.",
              },
            ]
          : []),
        ...(c.flag("v30_vag") === "narmast"
          ? [
              {
                text: "Pernilla säger att reglerna är rätt uppsatta och att hon inte har sett något konstigt. På väg ut går du ändå förbi Jonas skrivbord. Han tittar upp när du stannar.",
              },
            ]
          : []),
        ...(c.flag("v30_vag") === "alla"
          ? [
              {
                text: "Ingen hade något att säga på mötet. På väg ut går du ändå förbi Jonas skrivbord. Han tittar upp när du stannar.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "bekrafta",
          label: "”Kvällarna är väl lugna, så de där ärendena hinner ni svara på?”",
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
            next: "V30.svaret",
            log: "Du ställde en fråga som bekräftade det du trodde.",
          }),
        },
        {
          id: "bred",
          label: "”Har du märkt något konstigt med ärendena?”",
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
            next: "V30.svaret",
            log: "Du ställde en bred fråga.",
          }),
        },
        {
          id: "oppen",
          label: "”Nästan alla klagomål gäller ärenden som kom in efter fem. Vad händer med dem på kvällen?”",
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
            next: "V30.svaret",
            log: "Du frågade efter det hen sett.",
          }),
        },
      ],
    },
    {
      id: "V30.svaret",
      case: "V30",
      title: "Systemet",
      mode: "prov",
      setClock: 121545,
      body: () => [
        { text: "Jonas tar en klunk av energidrycken." },
        { who: "jonas_s", text: "”De stängs. Det trodde jag var meningen.”" },
      ],
      choices: [
        {
          id: "ga_vidare",
          label: "”Okej. Då är det som Pernilla sa.”",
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
            next: "V30.slut",
            log: "Du gick vidare på svaret.",
          }),
        },
        {
          id: "skriftligt",
          label: "”Kan du skriva ner det i ett ärende, så tittar vi på det?”",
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
            next: "V30.slut",
            log: "Du bad om det skriftligt.",
          }),
        },
        {
          id: "aterge",
          label: "”De stängs. Av vem, och när?”",
          detail: "Två minuter till, och det kan låta som att du inte lyssnade.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "learn", who: ["du"], fact: "v30_unik" },
              { t: "set", k: "v30_bra", v: true },
            ],
            observe: [
              {
                skill: "F6",
                crit: "J3",
                level: "visat",
                why: "Du återgav svaret och frågade om det som var oklart. Då kom det fram vad hen faktiskt menade.",
              },
            ],
            next: "V30.slut",
            log: "Du stämde av vad hen menade.",
          }),
        },
      ],
    },
    {
      id: "V30.slut",
      case: "V30",
      title: "En månad senare",
      mode: "prov",
      setClock: 161820,
      cards: ["kalla_fraga", "jamforelse_fraga_vem"],
      body: (c) => [
        ...(c.is("v30_bra")
          ? [
              {
                text: "Regeln räknar nu kvällen som en del av nästa arbetsdag. Klagomålen om stängda ärenden är två i april. Jonas har skrivit en lathund för kvällsskiftet.",
              },
            ]
          : []),
        ...(!c.is("v30_bra")
          ? [
              {
                text: "Pernilla har skickat ett mejl till kunderna om att svara snabbare. Klagomålen fortsätter, och nästan alla kommer in efter fem.",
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

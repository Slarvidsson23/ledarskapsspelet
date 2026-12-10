// Genererad från packages/content/fall/leverantoren.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_leverantoren: FallFil = {
  info: {
    id: "A4",
    title: "Leverantören",
    arena: "naringsliv",
    ansvar: "medarbetare",
    karna: "fraga-ratt",
    uppdrag:
      "Du är inköpare på ett företag som gör cykelvagnar. På fredag väljer gruppen ny leverantör av ramar, och du ska förbereda underlaget.",
  },
  quest: undefined,
  facts: {
    a4_henning:
      "Henning säger att Ramverket är bäst på pris och leveranstid, och att det redan är klart i jämförelsen.",
    a4_fabrik:
      "Ramverkets certifikat gäller fabriken i Kalmar. Ramarna i offerten ska tillverkas i en ny fabrik i Oskarshamn, som inte är certifierad än.",
    dok_jamforelse:
      "Underlag: Jämförelsen inför fredag | Ramverket: pris 410 kr per ram, leverans 3 veckor, certifierad. ¶ Stålform: pris 455 kr, leverans 5 veckor, certifierad. ¶ Fabriksbesök Ramverket, oktober: Z. Kaya. Rapport: ej bifogad. ¶ Kommentar från mötet i måndags: ”Alla verkar överens om Ramverket.”",
  },
  characters: {
    zeynep: {
      id: "zeynep",
      name: "Zeynep Kaya",
      role: "kvalitetsingenjör",
      mandate:
        "Anställd sedan i augusti. Gjorde fabriksbesöket hos Ramverket i oktober. Har inte sagt något på de två senaste mötena.",
    },
    henning: {
      id: "henning",
      name: "Henning Berg",
      role: "projektledare",
      mandate: "Leder upphandlingen. Beslutar tillsammans med inköpschefen.",
    },
  },
  start: false,
  offer: {
    id: "o-A4",
    scene: "A4.start",
    kind: "prov",
    skill: "F6",
    crits: ["J1", "J2", "J3"],
    label: "Steg A, prov: Leverantören",
    karna: "fraga-ratt",
  },
  scenes: [
    {
      id: "A4.start",
      case: "A4",
      title: "Onsdag",
      mode: "prov",
      setClock: 477240,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_jamforelse" }],
      body: (c) => [
        {
          text: "Jämförelsen är på två sidor och ser färdig ut. Någon har markerat Ramverkets pris i gult, och det gula har blivit ett slags beslut redan innan beslutet.",
        },
        {
          text: "På måndagens möte pratade ni om pris i tjugo minuter och om leveranstid i tio. Alla hade samma siffror framför sig, och alla sa ungefär samma sak, med lite olika ord, som om det gällde att visa att man läst.",
        },
        {
          text: "Zeynep satt längst ner vid bordet och antecknade. Hon sa ingenting. Hon har varit här i fyra månader.",
        },
        { text: "Henning står vid kaffeautomaten och väntar på att muggen ska fyllas." },
        { who: "henning", text: "”Har du allt du behöver till fredag? Jag tycker det ser rätt klart ut.”" },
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
          id: "henning",
          label: "Fråga Henning, som leder upphandlingen och har varit med i alla möten med leverantörerna",
          detail:
            "Fem minuter vid kaffeautomaten. Han vet mest om upphandlingen, och det är han som beslutar. Han har inte varit i fabriken.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "learn", who: ["du"], fact: "a4_henning" }],
            observe: [
              {
                skill: "F6",
                crit: "J2",
                level: "ej",
                why: "Henning har mest inflytande och samma siffror som alla andra. Det som inte finns i jämförelsen finns troligen hos den som gjorde fabriksbesöket.",
              },
            ],
            next: "A4.fragan",
            log: "Du frågade Henning om underlaget.",
          }),
        },
        {
          id: "alla",
          label: "Skicka ut jämförelsen till hela gruppen och be om synpunkter före fredag",
          detail:
            "Fem minuter, och alla får chansen. Det har gått så två gånger redan, och svaren brukar bli ”ser bra ut”.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F6",
                crit: "J2",
                level: "delvis",
                why: "Alla får frågan, men ingen får den särskilt. Den som är ny och tyst svarar sällan på ett mejl till alla när de andra redan är överens.",
              },
            ],
            next: "A4.fragan",
            log: "Du bad hela gruppen om synpunkter.",
          }),
        },
        {
          id: "zeynep",
          label: "Gå till Zeynep, som gjorde fabriksbesöket men inte har sagt något på mötena",
          detail:
            "En kvart, och du får gå till kvalitetsavdelningen på andra sidan fabriken. Henning undrar varför du inte frågar honom.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "set", k: "fragat_zeynep", v: true }],
            observe: [
              {
                skill: "F6",
                crit: "J2",
                level: "visat",
                why: "Zeynep är den enda som varit i fabriken. Den uppgiften har ingen annan, och den kommer inte fram av sig själv på ett möte där alla redan pratar om priset.",
              },
            ],
            next: "A4.fragan",
            log: "Du gick till Zeynep.",
          }),
        },
      ],
    },
    {
      id: "A4.fragan",
      case: "A4",
      title: "Zeynep",
      mode: "prov",
      setClock: 477510,
      body: (c) => [
        ...(c.is("fragat_zeynep")
          ? [
              {
                text: "Kvalitetsavdelningen ligger vid lastkajen. Det är kallare här, och Zeynep sitter med jackan på vid en skärm full av mätvärden.",
              },
            ]
          : []),
        ...(!c.is("fragat_zeynep")
          ? [
              {
                text: "På eftermiddagen går du förbi kvalitetsavdelningen ändå. Zeynep sitter med jackan på vid en skärm full av mätvärden. Hon ser förvånad ut när du stannar.",
              },
            ]
          : []),
        ...(c.knows("du", "a4_henning")
          ? [
              {
                kind: "tanke" as const,
                text: "Henning sa att det redan är klart. Det har han sagt två gånger nu.",
              },
            ]
          : []),
        { text: "Hon tar av sig ena hörlurens kudde, inte båda." },
      ],
      choices: [
        {
          id: "bra_va",
          label: "”Fabriksbesöket hos Ramverket såg väl bra ut?”",
          detail: "Kort och vänligt, och hon slipper ta ställning mot alla andra. Hon behöver bara säga ja.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F6",
                crit: "J1",
                level: "ej",
                why: "Frågan har ett svar inbyggt, och Zeynep är ny och har just sett att alla andra är överens. Den som får en sådan fråga bekräftar hellre än säger emot.",
              },
            ],
            next: "A4.svaret",
            log: "Du frågade Zeynep om fabriksbesöket såg bra ut.",
          }),
        },
        {
          id: "nagot",
          label: "”Finns det något vi borde veta om Ramverket?”",
          detail:
            "Öppet, och hon kan säga vad hon vill. Det är också en fråga som det går att säga nej till.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F6",
                crit: "J1",
                level: "delvis",
                why: "Frågan är öppen, men så bred att det lättaste svaret är nej. Den ger henne ingen tråd att börja i.",
              },
            ],
            next: "A4.svaret",
            log: "Du frågade Zeynep om det finns något ni borde veta.",
          }),
        },
        {
          id: "besoket",
          label: "”Du är den enda som varit i fabriken. Vad såg du där som inte står i jämförelsen?”",
          detail:
            "Tio minuter, och hon kanske inte vill säga något som går emot gruppen. Du vet inte vad du får höra.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F6",
                crit: "J1",
                level: "visat",
                why: "Frågan pekar på det bara hon vet och ber om hennes iakttagelser, inte om ett omdöme om Ramverket. Den gör det lättare att säga något som ingen annan har sagt.",
              },
            ],
            next: "A4.svaret",
            log: "Du frågade Zeynep vad hon såg i fabriken.",
          }),
        },
      ],
    },
    {
      id: "A4.svaret",
      case: "A4",
      title: "Certifikatet",
      mode: "prov",
      setClock: 477525,
      body: () => [
        { text: "Zeynep tänker efter. Hon vrider på hörluren i handen." },
        { who: "zeynep", text: "”Certifikatet är i ordning. Det var bra. Men det gäller ju Kalmar.”" },
        {
          text: "Hon säger det som om det vore en detalj. Sedan tittar hon tillbaka på skärmen, där en kurva håller på att ritas.",
        },
      ],
      choices: [
        {
          id: "bra",
          label: "”Bra, då är certifieringen klar. Tack.”",
          detail:
            "Du har fått svar på det du frågade, och hon kan återgå till sitt. Det låter som det hon sa.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F6",
                crit: "J3",
                level: "ej",
                why: "”Det gäller ju Kalmar” kan betyda att allt är i ordning, eller att något inte är det. Du gick vidare på den tolkning som passade underlaget.",
              },
            ],
            next: "A4.slut",
            log: "Du tackade och noterade att certifieringen är klar.",
          }),
        },
        {
          id: "skriv",
          label: "”Kan du skriva några rader om besöket till fredag?”",
          detail:
            "Det blir skriftligt och hon får tänka efter. Hon har fyra månaders erfarenhet av hur det går när någon skriver emot gruppen.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F6",
                crit: "J3",
                level: "delvis",
                why: "Du ber om mer, men stämmer inte av det du själv inte förstod. Det oklara ligger kvar, nu hos henne.",
              },
            ],
            next: "A4.slut",
            log: "Du bad Zeynep skriva några rader om besöket.",
          }),
        },
        {
          id: "kalmar",
          label: "”Så certifikatet gäller fabriken i Kalmar. Är det där våra ramar ska göras?”",
          detail:
            "Två minuter till, och hon ser ut som om hon önskar att hon inte hade sagt något. Det kan bli en fråga som ändrar fredagen.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "learn", who: ["du"], fact: "a4_fabrik" }],
            observe: [
              {
                skill: "F6",
                crit: "J3",
                level: "visat",
                why: "Du återgav det hon sa och frågade om det som var oklart. Då kom det fram att ramarna ska göras i en annan fabrik, som inte är certifierad än.",
              },
            ],
            next: "A4.slut",
            log: "Du stämde av vad Zeynep menade med Kalmar.",
          }),
        },
      ],
    },
    {
      id: "A4.slut",
      case: "A4",
      title: "Fredag",
      mode: "prov",
      setClock: 480300,
      cards: ["kalla_fraga", "jamforelse_fraga_vem"],
      body: (c) => [
        ...(c.knows("du", "a4_fabrik")
          ? [
              {
                text: "På fredagens möte har jämförelsen en tredje rad: ”Tillverkningsort”. Henning läser den två gånger. Beslutet skjuts två veckor, tills Ramverket kan visa ett certifikat för Oskarshamn. Zeynep säger något på mötet för första gången.",
              },
            ]
          : []),
        ...(!c.knows("du", "a4_fabrik")
          ? [
              {
                text: "Fredagens möte tar tjugo minuter. Ramverket väljs enhälligt. Zeynep antecknar längst ner vid bordet.",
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

// Genererad från packages/content/fall/samtalet-fran-namnden.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_samtalet_fran_namnden: FallFil = {
  info: {
    id: "C6",
    title: "Samtalet från nämnden",
    arena: "offentlig",
    ansvar: "medarbetare",
    karna: "gransen",
    uppdrag:
      "Du är bygglovshandläggare i en kommun. Nämndens ordförande ringer dig direkt och ber dig skynda på ett ärende.",
  },
  quest: undefined,
  facts: {
    c6_rutin:
      "Kommunens rutin säger att kontakter från förtroendevalda om enskilda ärenden ska antecknas i ärendet och lämnas till enhetschefen.",
    c6_fortur:
      "Den sökande kan själv begära förtur med skäl. Enhetschefen beslutar, och svaret kommer inom en vecka.",
    dok_arenden:
      "Underlag: Din ärendelista | 37 ärenden i turordning. ¶ Ärende 2025-0412, tillbyggnad av fritidshus: plats 29. Beräknat beslut: om nio veckor. ¶ Rutin för kontakter från förtroendevalda: sida 3 i handläggarhandboken.",
  },
  characters: {
    gunilla: {
      id: "gunilla",
      name: "Gunilla Hed",
      role: "ordförande i byggnadsnämnden",
      mandate: "Leder nämnden. Beslutar inte om enskilda handläggares arbete.",
    },
    farid: {
      id: "farid",
      name: "Farid Nasser",
      role: "enhetschef på bygglov",
      mandate:
        "Beslutar om hur ärenden prioriteras. Ansvarar för att kontakter från förtroendevalda hanteras enligt rutinen.",
    },
  },
  start: false,
  offer: {
    id: "o-C6",
    scene: "C6.start",
    kind: "prov",
    skill: "F14",
    crits: ["G1", "G2", "G3"],
    label: "Steg C, prov: Samtalet från nämnden",
    karna: "gransen",
  },
  scenes: [
    {
      id: "C6.start",
      case: "C6",
      title: "Telefonen",
      mode: "prov",
      setClock: 213735,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_arenden" }],
      body: (c) => [
        {
          text: "Du känner igen numret, för det står på nämndens papper varje månad. Gunilla har en röst som fyller rummet, också i telefon.",
        },
        {
          who: "gunilla",
          text: "”Hej, det är Gunilla. Det gäller ärendet om tillbyggnaden ute vid sjön. Han som söker är en bekant, och han vill bli klar före sommaren. Det är ju bara att flytta upp det lite. Det kan väl inte vara så svårt?”",
        },
        {
          text: "Hon säger det vänligt. Det ligger trettiosex ärenden före hans, och ett av dem är en familj som väntat sedan februari.",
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
          id: "flytta",
          label: "Flytta upp ärendet några platser: det är en liten sak, och hon är ordförande",
          detail:
            "Ingen märker en ändring i en lista, och Gunilla blir nöjd. Familjen från februari flyttas ner en plats.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F14",
                crit: "G1",
                level: "ej",
                why: "Turordningen är inte din att ändra på en politikers begäran, och inte hennes att be om. Att det är en liten sak ändrar inte vems beslut det är.",
              },
            ],
            next: "C6.vagen",
            log: "Du flyttade upp ärendet.",
          }),
        },
        {
          id: "titta",
          label: "”Jag ska se vad jag kan göra.”",
          detail: "Det avslutar samtalet vänligt, och inget är lovat. Hon hör det som ett ja.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F14",
                crit: "G1",
                level: "delvis",
                why: "Du lovade inget, men nu bär du en fråga som inte är din att avgöra, och hon tror att den är på väg.",
              },
            ],
            next: "C6.vagen",
            log: "Du sa att du ska se vad du kan göra.",
          }),
        },
        {
          id: "inte_min",
          label:
            "”Jag kan inte ändra turordningen på en förfrågan, och det kan inte du heller. Det är enhetschefens beslut.”",
          detail:
            "Du säger emot nämndens ordförande, och hon blir tyst en sekund för länge. Hon kommer att minnas ditt namn.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [
              { t: "learn", who: ["du"], fact: "c6_rutin" },
              { t: "set", k: "gransen", v: true },
            ],
            observe: [
              {
                skill: "F14",
                crit: "G1",
                level: "visat",
                why: "Du kände igen att frågan låg utanför vad både du och hon får avgöra, och sa det. Status ändrar inte vems beslut det är.",
              },
            ],
            next: "C6.vagen",
            log: "Du sa att turordningen är enhetschefens beslut.",
          }),
        },
      ],
    },
    {
      id: "C6.vagen",
      case: "C6",
      title: "Efter samtalet",
      mode: "prov",
      setClock: 213750,
      rateAll: true,
      body: () => [
        { text: "Samtalet är slut. Telefonen ligger på skrivbordet med skärmen nedåt." },
        {
          text: "Farid sitter två rum bort. Kommunjuristen sitter i huset bredvid. Handboken ligger i en hylla, och du vet ungefär vad som står på sidan tre.",
        },
      ],
      choices: [
        {
          id: "jurist",
          label:
            "Skicka ett mejl till kommunjuristen och kommundirektören om att ordföranden försökt påverka ett ärende",
          detail:
            "Det blir dokumenterat på högsta nivå, och ingen kan säga att du tittade bort. Det är ett samtal som Farid ännu inte vet om.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            observe: [
              {
                skill: "F14",
                crit: "G2",
                level: "ej",
                why: "Du eskalerade för högt och för tidigt. Rutinen säger vart kontakten ska: till enhetschefen, antecknad i ärendet. Det räcker för en förfrågan som du inte gått med på.",
              },
            ],
            next: "C6.gunilla",
            log: "Du mejlade juristen och kommundirektören.",
          }),
        },
        {
          id: "rutin",
          label: "Anteckna samtalet i ärendet och berätta för Farid enligt rutinen",
          detail:
            "Tio minuter. Farid får ett samtal med ordföranden han inte bett om, och ärendet får en anteckning som den sökande kan läsa.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "formell", v: true }],
            observe: [
              {
                skill: "F14",
                crit: "G2",
                level: "visat",
                why: "Du valde den formella vägen som finns för just det här, och den motsvarar allvaret: en förfrågan, antecknad och lämnad till den som beslutar.",
              },
            ],
            next: "C6.gunilla",
            log: "Du antecknade samtalet och berättade för Farid.",
          }),
        },
        {
          id: "inget",
          label: "Låt det vara: du sa nej, och det var bara ett samtal",
          detail:
            "Ingen behöver bli inblandad, och det känns proportionerligt. Om hon ringer någon annan nästa gång vet ingen om det här.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F14",
                crit: "G2",
                level: "delvis",
                why: "Du höll gränsen själv, men förde inte frågan vidare där rutinen säger att den ska. Om det upprepas finns inget som visar det.",
              },
            ],
            next: "C6.gunilla",
            log: "Du lät det vara.",
          }),
        },
      ],
    },
    {
      id: "C6.gunilla",
      case: "C6",
      title: "Mejlet",
      mode: "prov",
      setClock: 213960,
      body: () => [
        { text: "Klockan två kommer ett mejl från Gunilla. Det är kort." },
        {
          kind: "notis" as const,
          text: "”Hej igen. Jag förstår att det finns regler. Men vad kan vi göra då? Han är rätt orolig. /G”",
        },
      ],
      choices: [
        {
          id: "svar_nej",
          label: "Svara att det inte går, och att ärendet hanteras i tur",
          detail: "Kort, korrekt och utan att öppna för något. Hon vet inte vad hon kan säga till honom.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F14",
                crit: "G3",
                level: "ej",
                why: "Du satte gränsen, men utan att hjälpa till med nästa steg. Det finns en väg för den sökande, och den sa du inget om.",
              },
            ],
            next: "C6.slut",
            log: "Du svarade att ärendet hanteras i tur.",
          }),
        },
        {
          id: "svar_ja",
          label: "Svara att du ska prata med Farid och se om det går att lösa",
          detail: "Vänligt och hjälpsamt. Det låter som att det kommer att gå.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F14",
                crit: "G3",
                level: "ej",
                why: "Det låter som ett ja till något du inte kan lova. Gränsen du satte i morse blir otydlig.",
              },
            ],
            next: "C6.slut",
            log: "Du svarade att du ska se om det går att lösa.",
          }),
        },
        {
          id: "svar_vag",
          label:
            "Svara att den sökande kan begära förtur med skäl, hur det går till, att enhetschefen beslutar och att svar kommer inom en vecka. Att du inte kan göra mer än så i ärendet.",
          detail:
            "Tio minuter att skriva. Hon kan ge det till sin bekant, och det är inte vad hon hoppades på.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "c6_fortur" },
              { t: "set", k: "alternativ", v: true },
            ],
            observe: [
              {
                skill: "F14",
                crit: "G3",
                level: "visat",
                why: "Du höll gränsen och erbjöd det som går: en formell väg som den sökande själv kan ta, med vem som beslutar och när.",
              },
            ],
            next: "C6.slut",
            log: "Du förklarade hur den sökande kan begära förtur.",
          }),
        },
      ],
    },
    {
      id: "C6.slut",
      case: "C6",
      title: "Juni",
      mode: "prov",
      setClock: 253980,
      cards: ["kalla_eskalera", "jamforelse_undantag_vag"],
      body: (c) => [
        ...(c.is("formell") && c.is("alternativ")
          ? [
              {
                text: "Den sökande begärde förtur, med ett läkarintyg om en sjukdom ingen hade vetat om. Farid beviljade den. Ärendet är klart före midsommar. I ärendet står också en anteckning om ett samtal en tisdag i maj.",
              },
            ]
          : []),
        ...(!c.is("formell")
          ? [{ text: "Ärendet ligger på plats tjugo. Gunilla har ringt en kollega i stället." }]
          : []),
        ...(c.is("formell") && !c.is("alternativ")
          ? [{ text: "Farid tog ett kort samtal med Gunilla. Ärendet ligger kvar i tur." }]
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

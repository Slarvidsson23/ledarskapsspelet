// Genererad från packages/content/fall/leveransen-uteblev.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_leveransen_uteblev_variant_md: FallFil = {
  info: {
    id: "V26",
    title: "Leveransen som uteblev",
    arena: "naringsliv",
    ansvar: "samordnare",
    karna: "se-vad",
    uppdrag:
      "Du samordnar ett kundprojekt på en konsultbyrå. En kollega missade en leverans till kunden, och projektägaren vill veta varför.",
  },
  quest: undefined,
  facts: {
    v26_orsak:
      "Kunden flyttade leveransen till onsdag i ett mejl till Magnus, som aldrig vidarebefordrades. Elvira planerade efter fredag, som det stod i planen.",
    v26_dok:
      "Underlag: Projektplanen och kundens mejl | Leverans av rapport: fredag vecka 12, enligt planen. ¶ Kunden, tisdag kl 08.10: ”Var är rapporten? Vi skulle ha den i går.” ¶ Elvira, status i måndags: ”Rapporten i fas.”",
  },
  characters: {
    elvira: {
      id: "elvira",
      name: "Elvira Sand",
      role: "analytiker",
      mandate: "Har arbetat på byrån i två år. Ansvarade för rapporten till kunden.",
    },
    magnus: {
      id: "magnus",
      name: "Magnus Teg",
      role: "projektägare och delägare",
      mandate: "Bemannar projekten och har kundrelationen.",
    },
  },
  start: false,
  offer: {
    id: "o-V26",
    scene: "V26.start",
    kind: "prov",
    skill: "F5",
    crits: ["O1", "O2", "O3"],
    label: "Steg A, prov: Leveransen som uteblev",
    karna: "se-vad",
  },
  scenes: [
    {
      id: "V26.start",
      case: "V26",
      title: "Torsdag morgon",
      mode: "prov",
      setClock: 115720,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v26_dok" }],
      body: (c) => [
        {
          text: "Kundens mejl är kort och har tre personer på kopia. Magnus har vidarebefordrat det till dig med ett enda ord: ”?”. Elvira sitter tre bord bort med hörlurar på. Hennes status i måndags var ”i fas”.",
        },
        {
          who: "magnus",
          text: "”Elvira missade leveransen. Jag behöver veta vad som hände innan jag ringer kunden klockan tio.”",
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
          id: "motiv",
          label:
            "”Elvira har haft svårt att hålla tider på sistone. Hon verkar inte riktigt engagerad i det här projektet.”",
          detail:
            "Två minuter. Det är ärligt och stämmer med hur det har känts. Den som läser det tar det som ditt omdöme.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v26_bild", v: "motiv" }],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "ej",
                why: "Det du såg var vad som hände och inte hände. Motivet lade du till, och den som ska besluta bär det vidare.",
              },
            ],
            next: "V26.kolla",
            log: "Du gav en förklaring med ett motiv.",
          }),
        },
        {
          id: "vanlig",
          label: "”Elvira har nog för mycket på sig. Det är inte hennes fel.”",
          detail:
            "Två minuter. Det skyddar mot ett förhastat beslut. Det är en gissning om varför, och den är vänlig.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v26_bild", v: "vanlig" }],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "delvis",
                why: "Du varnar för att döma, men lägger själv till en förklaring som ingen vet något om. Också en vänlig gissning styr hur andra läser det som hänt.",
              },
            ],
            next: "V26.kolla",
            log: "Du gav en vänlig förklaring.",
          }),
        },
        {
          id: "iakttagelse",
          label:
            "”Kunden väntade rapporten i går. Elvira rapporterade i fas i måndags, mot fredag. Varför datumen skiljer sig vet jag inte än.”",
          detail: "Två minuter. Det låter kallt, och den som frågade ville ha ett besked, inte en lista.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v26_bild", v: "oppen" }],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "visat",
                why: "Du beskrev det som faktiskt hänt och sa vad ni inte vet. Det lämnar plats för fler förklaringar, för både dig och den som beslutar.",
              },
            ],
            next: "V26.kolla",
            log: "Du beskrev vad som hänt och vad ni inte vet.",
          }),
        },
      ],
    },
    {
      id: "V26.kolla",
      case: "V26",
      title: "Innan samtalet",
      mode: "prov",
      setClock: 115755,
      body: () => [
        {
          text: "Magnus har bokat kundsamtalet klockan tio. Han har sagt att han kan låta någon annan ta över rapporten om det behövs. Elvira har gått på ett annat möte och svarar inte i chatten.",
        },
      ],
      choices: [
        {
          id: "forsta",
          label: "Föreslå att någon annan tar över rapporten, så att kunden får den",
          detail: "Ingen tid, och det löser det praktiska. Någon annan kan ta över.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F5",
                crit: "O2",
                level: "ej",
                why: "Du godtog den första förklaringen utan att pröva någon annan. Det fanns saker att kontrollera.",
              },
            ],
            next: "V26.nytt",
            log: "Du gick med på den första förklaringen.",
          }),
        },
        {
          id: "varfor",
          label: "Skriv till Elvira och fråga varför hon missade leveransen",
          detail: "Fem minuter, om hen svarar. Frågan har redan bestämt vad som hände.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F5",
                crit: "O2",
                level: "delvis",
                why: "Du söker en annan förklaring, men frågan lägger skulden innan hen hunnit säga något. Den som får en sådan fråga försvarar sig hellre än berättar.",
              },
            ],
            next: "V26.nytt",
            log: "Du frågade varför hen svek.",
          }),
        },
        {
          id: "kolla",
          label: "Gå igenom planen, kundens mejl och vad som skickats till vem sedan i förra veckan",
          detail:
            "Tjugo minuter som du hade tänkt lägga på annat. Det kan se ut som att du letar ursäkter åt hen.",
          minutes: 20,
          resolve: () => ({
            minutes: 20,
            effects: [{ t: "learn", who: ["du"], fact: "v26_orsak" }],
            observe: [
              {
                skill: "F5",
                crit: "O2",
                level: "visat",
                why: "Du prövade fler förklaringar än den som låg närmast och kontrollerade det som gick att kontrollera. Det du hittade hade inte kommit fram i någon tolkning av hens humör.",
              },
            ],
            next: "V26.nytt",
            log: "Du kontrollerade det som gick att kontrollera.",
          }),
        },
      ],
    },
    {
      id: "V26.nytt",
      case: "V26",
      title: "Efter lunch",
      mode: "prov",
      setClock: 115980,
      body: (c) => [
        ...(c.knows("du", "v26_orsak")
          ? [
              {
                kind: "tanke" as const,
                text: "Kunden flyttade leveransen till onsdag i ett mejl till Magnus. Det kom aldrig vidare.",
              },
            ]
          : []),
        {
          text: "Elvira kommer fram till dig efter lunch med datorn i famnen. ”Jag såg kundens mejl nu. Jag har hela tiden haft fredag. Den är klar i morgon, som planen sa. Ingen sa något om onsdag.”",
        },
        { who: "magnus", text: "”Hon borde ha stämt av datumet med kunden. Det ingår i jobbet.”" },
      ],
      choices: [
        {
          id: "halla",
          label: "Håll med Magnus om att hon borde ha stämt av, och föreslå att ni tar det med henne",
          detail: "Det stämmer delvis, och det är lättare att inte gå emot den som beslutar.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F5",
                crit: "O3",
                level: "ej",
                why: "Den nya uppgiften ändrar vad som hände. Du höll fast vid den del av den första bilden som nu är det minsta i saken.",
              },
            ],
            next: "V26.slut",
            log: "Du höll fast vid den första bilden.",
          }),
        },
        {
          id: "slapp",
          label: "Föreslå att ni släpper det: det var ett missförstånd",
          detail: "Det skonar alla. Det som gjorde att det hände finns kvar.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F5",
                crit: "O3",
                level: "delvis",
                why: "Du ändrade bilden av personen, men lade ner frågan i stället för att se vad den nya uppgiften säger om hur ni arbetar.",
              },
            ],
            next: "V26.slut",
            log: "Du föreslog att ni släpper saken.",
          }),
        },
        {
          id: "ny_bild",
          label:
            "Säg vad som är nytt: datumet ändrades i ett mejl som inte kom vidare. Föreslå att Elvira behåller rapporten och att kundens ändringar alltid går till hela projektet",
          detail:
            "Fem minuter. Har du sagt något annat tidigare får du ta tillbaka det, inför den som beslutar.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "v26_bra", v: true }],
            observe: [
              {
                skill: "F5",
                crit: "O3",
                level: "visat",
                why: "Du ändrade din bedömning när en ny uppgift kom, och sa det där beslutet fattas. Den första bilden fick inte avgöra vad den nya uppgiften betydde.",
              },
            ],
            next: "V26.slut",
            log: "Du sa vad som var nytt och vad det betyder.",
          }),
        },
      ],
    },
    {
      id: "V26.slut",
      case: "V26",
      title: "Två veckor senare",
      mode: "prov",
      setClock: 137760,
      cards: ["kalla_attribution", "jamforelse_person_lage"],
      body: (c) => [
        ...(c.is("v26_bra")
          ? [
              {
                text: "Rapporten blev klar på fredagen. Kunden har lagt till projektets gemensamma adress i sina mejl. Elvira har fått nästa uppdrag hos samma kund.",
              },
            ]
          : []),
        ...(!c.is("v26_bra")
          ? [
              {
                text: "En annan analytiker gjorde klart rapporten. Elvira arbetar i ett annat projekt nu, och hon frågar inte längre om datum.",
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

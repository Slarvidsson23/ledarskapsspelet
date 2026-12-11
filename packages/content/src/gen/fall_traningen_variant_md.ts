// Genererad från packages/content/fall/traningen.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_traningen_variant_md: FallFil = {
  info: {
    id: "V25",
    title: "Träningen som ställdes in",
    arena: "idrott",
    ansvar: "samordnare",
    karna: "se-vad",
    uppdrag:
      "Du samordnar ledarna i en innebandyförening. En ledare kom inte till lördagens träning, och ordföranden vill ha ett besked.",
  },
  quest: undefined,
  facts: {
    v25_orsak:
      "Hallens bokningssystem flyttade lördagens tid från 9 till 8 utan att meddela ledarna. Hugo kom 8.55 till en låst hall och tomma omklädningsrum.",
    v25_dok:
      "Underlag: Ledarnas chatt, lördag | 08.05 Förälder: Står utanför hallen med två barn. Ingen här? ¶ 08.20 Förälder: Vi åker hem. ¶ 09.02 Hugo: (bild på låst dörr) ¶ Hallens bokningssystem: ändringar skickas till föreningens e-post.",
  },
  characters: {
    hugo: {
      id: "hugo",
      name: "Hugo Berg",
      role: "ledare för 11-åringarna",
      mandate: "Har lett gruppen i tre säsonger. Har nyckel till hallen.",
    },
    mirja: {
      id: "mirja",
      name: "Mirja Holm",
      role: "ordförande",
      mandate: "Leder styrelsen, som tillsätter ledarna.",
    },
  },
  start: false,
  offer: {
    id: "o-V25",
    scene: "V25.start",
    kind: "prov",
    skill: "F5",
    crits: ["O1", "O2", "O3"],
    label: "Steg A, prov: Träningen som ställdes in",
    karna: "se-vad",
  },
  scenes: [
    {
      id: "V25.start",
      case: "V25",
      title: "Söndag morgon",
      mode: "prov",
      setClock: 402330,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v25_dok" }],
      body: (c) => [
        {
          text: "Chatten har fyrtio olästa meddelanden när du vaknar. Föräldrarna är arga, och de har rätt att vara det: tolv barn stod utanför en låst hall i en halvtimme. Mitt i flödet ligger en bild från Hugo av en låst dörr, utan text, skickad en timme efter att alla gått.",
        },
        {
          who: "mirja",
          text: "”Hugo dök inte upp. Föräldrarna är rasande. Kan du skriva några rader till styrelsen om vad som hände?”",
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
          label: "”Hugo kom inte till träningen. Han har verkat less på uppdraget i höst, ärligt talat.”",
          detail:
            "Två minuter. Det är ärligt och stämmer med hur det har känts. Den som läser det tar det som ditt omdöme.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v25_bild", v: "motiv" }],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "ej",
                why: "Det du såg var vad som hände och inte hände. Motivet lade du till, och den som ska besluta bär det vidare.",
              },
            ],
            next: "V25.kolla",
            log: "Du gav en förklaring med ett motiv.",
          }),
        },
        {
          id: "vanlig",
          label: "”Hugo har säkert haft något hemma. Vi ska inte döma honom.”",
          detail:
            "Två minuter. Det skyddar mot ett förhastat beslut. Det är en gissning om varför, och den är vänlig.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v25_bild", v: "vanlig" }],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "delvis",
                why: "Du varnar för att döma, men lägger själv till en förklaring som ingen vet något om. Också en vänlig gissning styr hur andra läser det som hänt.",
              },
            ],
            next: "V25.kolla",
            log: "Du gav en vänlig förklaring.",
          }),
        },
        {
          id: "iakttagelse",
          label:
            "”Föräldrarna var där 8.05. Hugo skickade en bild av låst dörr 9.02. Varför tiderna inte stämmer vet vi inte än.”",
          detail: "Två minuter. Det låter kallt, och den som frågade ville ha ett besked, inte en lista.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v25_bild", v: "oppen" }],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "visat",
                why: "Du beskrev det som faktiskt hänt och sa vad ni inte vet. Det lämnar plats för fler förklaringar, för både dig och den som beslutar.",
              },
            ],
            next: "V25.kolla",
            log: "Du beskrev vad som hänt och vad ni inte vet.",
          }),
        },
      ],
    },
    {
      id: "V25.kolla",
      case: "V25",
      title: "Innan styrelsen ses",
      mode: "prov",
      setClock: 394200,
      body: () => [
        {
          text: "Styrelsen ses klockan sju. Mirja har skrivit i chatten att hon tänker föreslå att en annan förälder tar 11-åringarna. Hugo har inte svarat på dina sms. Föreningens e-post har inte lästs sedan i torsdags.",
        },
      ],
      choices: [
        {
          id: "forsta",
          label: "Stöd Mirjas förslag, så att 11-åringarna får en ledare de kan lita på",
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
            next: "V25.nytt",
            log: "Du gick med på den första förklaringen.",
          }),
        },
        {
          id: "varfor",
          label: "Ring Hugo och fråga varför han svek barnen i lördags",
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
            next: "V25.nytt",
            log: "Du frågade varför hen svek.",
          }),
        },
        {
          id: "kolla",
          label:
            "Gå igenom vad som kan ha hindrat honom: hallens bokningar, föreningens e-post, bilden han skickade",
          detail:
            "Tjugo minuter som du hade tänkt lägga på annat. Det kan se ut som att du letar ursäkter åt hen.",
          minutes: 20,
          resolve: () => ({
            minutes: 20,
            effects: [{ t: "learn", who: ["du"], fact: "v25_orsak" }],
            observe: [
              {
                skill: "F5",
                crit: "O2",
                level: "visat",
                why: "Du prövade fler förklaringar än den som låg närmast och kontrollerade det som gick att kontrollera. Det du hittade hade inte kommit fram i någon tolkning av hens humör.",
              },
            ],
            next: "V25.nytt",
            log: "Du kontrollerade det som gick att kontrollera.",
          }),
        },
      ],
    },
    {
      id: "V25.nytt",
      case: "V25",
      title: "Styrelsemötet",
      mode: "prov",
      setClock: 394280,
      body: (c) => [
        ...(c.knows("du", "v25_orsak")
          ? [
              {
                kind: "tanke" as const,
                text: "Bokningssystemet flyttade tiden till 8. Meddelandet gick till föreningens e-post, som ingen läst.",
              },
            ]
          : []),
        {
          text: "Mitt i mötet kommer ett sms från Hugo: ”Jag var där 8.55 som vanligt. Hallen var låst och tom. Jag trodde ni hade ställt in utan att säga något, och jag blev arg. Förlåt att jag inte svarat.”",
        },
        { who: "mirja", text: "”Han kunde ha ringt någon. Det är ändå det som gäller. Man ringer.”" },
      ],
      choices: [
        {
          id: "halla",
          label: "Håll med Mirja om att han borde ha hört av sig, och föreslå att ni pratar med honom",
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
            next: "V25.slut",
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
            next: "V25.slut",
            log: "Du föreslog att ni släpper saken.",
          }),
        },
        {
          id: "ny_bild",
          label:
            "Säg vad som är nytt: han kom, och tiden var flyttad. Föreslå att Hugo behåller gruppen och att någon läser föreningens e-post varje vecka",
          detail:
            "Fem minuter. Har du sagt något annat tidigare får du ta tillbaka det, inför den som beslutar.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "v25_bra", v: true }],
            observe: [
              {
                skill: "F5",
                crit: "O3",
                level: "visat",
                why: "Du ändrade din bedömning när en ny uppgift kom, och sa det där beslutet fattas. Den första bilden fick inte avgöra vad den nya uppgiften betydde.",
              },
            ],
            next: "V25.slut",
            log: "Du sa vad som var nytt och vad det betyder.",
          }),
        },
      ],
    },
    {
      id: "V25.slut",
      case: "V25",
      title: "Lördagen efter",
      mode: "prov",
      setClock: 410930,
      cards: ["kalla_attribution", "jamforelse_person_lage"],
      body: (c) => [
        ...(c.is("v25_bra")
          ? [
              {
                text: "Hallen är öppen 8.50. Hugo har satt upp en lapp på dörren med den nya tiden och sitt telefonnummer. Två föräldrar som var arga i förra veckan står och pratar med honom.",
              },
            ]
          : []),
        ...(!c.is("v25_bra")
          ? [
              {
                text: "En förälder som aldrig lett en träning står med visselpipan. Hugo har lämnat tillbaka nyckeln i föreningens brevlåda.",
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

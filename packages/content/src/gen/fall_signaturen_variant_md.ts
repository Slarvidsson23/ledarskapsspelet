// Genererad från packages/content/fall/signaturen.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_signaturen_variant_md: FallFil = {
  info: {
    id: "V27",
    title: "Signaturen som saknades",
    arena: "offentlig",
    ansvar: "samordnare",
    karna: "se-vad",
    uppdrag:
      "Du samordnar en grupp i hemtjänsten. En kollega har inte signerat en medicinering, och enhetschefen vill veta varför.",
  },
  quest: undefined,
  facts: {
    v27_orsak:
      "Surfplattan med signeringslistan låste sig på morgonrundan efter en uppdatering. Tre kollegor fick samma fel. Thea skrev signeringen på papper och lade det i brukarens pärm.",
    v27_dok:
      "Underlag: Signeringslistan, tisdag | Brukare: Göta, 91 år. Morgonmedicin 08.00: ej signerad. ¶ Thea Lund var på morgonrundan. ¶ Avvikelse skapad automatiskt 12.00. ¶ IT-supporten, tisdag 07.40: ”Uppdatering av signeringsappen pågår.”",
  },
  characters: {
    thea: {
      id: "thea",
      name: "Thea Lund",
      role: "undersköterska",
      mandate: "Har arbetat i gruppen i fem år. Har delegering att ge läkemedel.",
    },
    sten: {
      id: "sten",
      name: "Sten Ahl",
      role: "enhetschef",
      mandate: "Beslutar om delegeringar och om avvikelser ska utredas.",
    },
  },
  start: false,
  offer: {
    id: "o-V27",
    scene: "V27.start",
    kind: "prov",
    skill: "F5",
    crits: ["O1", "O2", "O3"],
    label: "Steg A, prov: Signaturen som saknades",
    karna: "se-vad",
  },
  scenes: [
    {
      id: "V27.start",
      case: "V27",
      title: "Tisdag eftermiddag",
      mode: "prov",
      setClock: 82870,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v27_dok" }],
      body: (c) => [
        {
          text: "Avvikelsen ligger överst i systemet med en röd markering. Sten har skrivit i gruppens chatt att han vill prata om signeringarna på torsdag. Thea har inte kommenterat. Hon gick hem klockan ett.",
        },
        { who: "sten", text: "”Thea har inte signerat Götas morgonmedicin. Det är allvarligt. Vad vet du?”" },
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
          label: "”Thea har blivit slarvig med dokumentationen. Hon verkar tycka att det är onödigt.”",
          detail:
            "Två minuter. Det är ärligt och stämmer med hur det har känts. Den som läser det tar det som ditt omdöme.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v27_bild", v: "motiv" }],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "ej",
                why: "Det du såg var vad som hände och inte hände. Motivet lade du till, och den som ska besluta bär det vidare.",
              },
            ],
            next: "V27.kolla",
            log: "Du gav en förklaring med ett motiv.",
          }),
        },
        {
          id: "vanlig",
          label: "”Thea hade säkert en stressig morgon. Hon brukar vara noggrann.”",
          detail:
            "Två minuter. Det skyddar mot ett förhastat beslut. Det är en gissning om varför, och den är vänlig.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v27_bild", v: "vanlig" }],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "delvis",
                why: "Du varnar för att döma, men lägger själv till en förklaring som ingen vet något om. Också en vänlig gissning styr hur andra läser det som hänt.",
              },
            ],
            next: "V27.kolla",
            log: "Du gav en vänlig förklaring.",
          }),
        },
        {
          id: "iakttagelse",
          label: "”Signeringen saknas för 08.00. Thea var på rundan. Om medicinen gavs vet jag inte än.”",
          detail: "Två minuter. Det låter kallt, och den som frågade ville ha ett besked, inte en lista.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "v27_bild", v: "oppen" }],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "visat",
                why: "Du beskrev det som faktiskt hänt och sa vad ni inte vet. Det lämnar plats för fler förklaringar, för både dig och den som beslutar.",
              },
            ],
            next: "V27.kolla",
            log: "Du beskrev vad som hänt och vad ni inte vet.",
          }),
        },
      ],
    },
    {
      id: "V27.kolla",
      case: "V27",
      title: "Före torsdag",
      mode: "prov",
      setClock: 84120,
      body: () => [
        {
          text: "Sten har föreslagit att Theas delegering ses över tills saken är utredd. Thea jobbar kväll i dag. Götas pärm står i hennes lägenhet, och du har ett besök där klockan elva.",
        },
      ],
      choices: [
        {
          id: "forsta",
          label: "Håll med Sten om att delegeringen ses över, för säkerhets skull",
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
            next: "V27.nytt",
            log: "Du gick med på den första förklaringen.",
          }),
        },
        {
          id: "varfor",
          label: "Ring Thea och fråga varför hon inte signerade",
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
            next: "V27.nytt",
            log: "Du frågade varför hen svek.",
          }),
        },
        {
          id: "kolla",
          label:
            "Kontrollera det som går: Götas pärm, IT-supportens meddelanden och om andra fick samma problem",
          detail:
            "Tjugo minuter som du hade tänkt lägga på annat. Det kan se ut som att du letar ursäkter åt hen.",
          minutes: 20,
          resolve: () => ({
            minutes: 20,
            effects: [{ t: "learn", who: ["du"], fact: "v27_orsak" }],
            observe: [
              {
                skill: "F5",
                crit: "O2",
                level: "visat",
                why: "Du prövade fler förklaringar än den som låg närmast och kontrollerade det som gick att kontrollera. Det du hittade hade inte kommit fram i någon tolkning av hens humör.",
              },
            ],
            next: "V27.nytt",
            log: "Du kontrollerade det som gick att kontrollera.",
          }),
        },
      ],
    },
    {
      id: "V27.nytt",
      case: "V27",
      title: "Torsdagens möte",
      mode: "prov",
      setClock: 85510,
      body: (c) => [
        ...(c.knows("du", "v27_orsak")
          ? [
              {
                kind: "tanke" as const,
                text: "Appen låste sig efter en uppdatering. Thea skrev på papper och lade det i pärmen. Tre andra fick samma fel.",
              },
            ]
          : []),
        {
          text: "Thea kommer in på mötet med en kopia av papperet. ”Appen gick inte att öppna. Jag skrev på papper, som vi lärde oss förra året. Ingen har sagt att man ska ringa någon.”",
        },
        { who: "sten", text: "”Hon skulle ha ringt sjuksköterskan. Det står i rutinen.”" },
      ],
      choices: [
        {
          id: "halla",
          label: "Håll med Sten om att hon skulle ha ringt, och föreslå att ni tar det med henne",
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
            next: "V27.slut",
            log: "Du höll fast vid den första bilden.",
          }),
        },
        {
          id: "slapp",
          label: "Föreslå att ni släpper det: medicinen gavs",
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
            next: "V27.slut",
            log: "Du föreslog att ni släpper saken.",
          }),
        },
        {
          id: "ny_bild",
          label:
            "Säg vad som är nytt: medicinen gavs och dokumenterades på papper, och appen låg nere för fler. Föreslå att Thea behåller delegeringen och att rutinen säger vad man gör när appen inte fungerar",
          detail:
            "Fem minuter. Har du sagt något annat tidigare får du ta tillbaka det, inför den som beslutar.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "v27_bra", v: true }],
            observe: [
              {
                skill: "F5",
                crit: "O3",
                level: "visat",
                why: "Du ändrade din bedömning när en ny uppgift kom, och sa det där beslutet fattas. Den första bilden fick inte avgöra vad den nya uppgiften betydde.",
              },
            ],
            next: "V27.slut",
            log: "Du sa vad som var nytt och vad det betyder.",
          }),
        },
      ],
    },
    {
      id: "V27.slut",
      case: "V27",
      title: "En månad senare",
      mode: "prov",
      setClock: 125820,
      cards: ["kalla_attribution", "jamforelse_person_lage"],
      body: (c) => [
        ...(c.is("v27_bra")
          ? [
              {
                text: "Rutinen har en ny rad: ”Om appen inte fungerar: signera på papper och ring sjuksköterskan.” Appen låste sig igen förra veckan. Ingen avvikelse.",
              },
            ]
          : []),
        ...(!c.is("v27_bra")
          ? [
              {
                text: "Thea har sin delegering kvar efter utredningen, men hon har bytt grupp. Appen låste sig igen förra veckan, och två signeringar saknas.",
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

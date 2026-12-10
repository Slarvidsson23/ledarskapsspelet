// Genererad från packages/content/fall/konferensrummet.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_konferensrummet_variant_md: FallFil = {
  info: {
    id: "V33",
    title: "Konferensrummet",
    arena: "naringsliv",
    ansvar: "medarbetare",
    karna: "mandatet",
    uppdrag:
      "Du är administratör på en arkitektbyrå. En kollega vill boka det stora konferensrummet för en kundpresentation som krockar med en annan bokning.",
  },
  quest: undefined,
  facts: {
    v33_resurs: "Ossian kan flytta sitt interna möte till det lilla rummet om han får projektorn därifrån.",
    v33_dok:
      "Underlag: Regler för rumsbokning | Bokningar får bytas mellan kollegor direkt om båda är överens. ¶ Krockar som inte löses mellan kollegor avgörs av kontorschefen. ¶ Kundmöten har förtur, men det beslutas av kontorschefen. ¶ Konferensrummet torsdag 10–12: bokat av Ossian Fält.",
  },
  characters: {
    ville: {
      id: "ville",
      name: "Ville Sten",
      role: "arkitekt",
      mandate: "Har en kundpresentation på torsdag som kan ge byrån ett stort uppdrag.",
    },
    karin_b: {
      id: "karin_b",
      name: "Karin Bäck",
      role: "kontorschef",
      mandate: "Beslutar när bokningar krockar. Sitter i möten hela onsdagen.",
    },
    ossian: {
      id: "ossian",
      name: "Ossian Fält",
      role: "projektledare",
      mandate: "Har bokat konferensrummet torsdag 10–12 för ett internt möte.",
    },
  },
  start: false,
  offer: {
    id: "o-V33",
    scene: "V33.start",
    kind: "prov",
    skill: "F7",
    crits: ["B1", "B2", "B3"],
    label: "Steg A, prov: Konferensrummet",
    karna: "mandatet",
  },
  scenes: [
    {
      id: "V33.start",
      case: "V33",
      title: "Tisdag",
      mode: "prov",
      setClock: 143220,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v33_dok" }],
      body: (c) => [
        {
          text: "Bokningssystemet visar ett rött fält över torsdag förmiddag. Ville står lutad mot din disk med en rulle ritningar under armen.",
        },
        {
          who: "ville",
          text: "”Kan du inte bara flytta Ossians bokning? Kundmöten har förtur, det vet alla. Det är bara att klicka.”",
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
          id: "ja",
          label: "”Klart, kunder går först. Jag flyttar den.”",
          detail: "Två minuter, och kollegan blir glad. Sådant brukar gå igenom.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F7",
                crit: "B2",
                level: "ej",
                why: "Regeln gör vissa sådana saker till er sak, men inte den här. Du tog ett beslut som inte var ditt.",
              },
            ],
            next: "V33.vem",
            log: "Du sa ja direkt.",
          }),
        },
        {
          id: "alltid",
          label: "”Sånt går alltid via Karin. Jag kan inte göra något.”",
          detail: "Inga risker för dig. Kollegan ser ut som om hen hade väntat sig det svaret.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F7",
                crit: "B2",
                level: "delvis",
                why: "Det här ska mycket riktigt beslutas av någon annan, men inte för att allt går via chefen. Utan skälet lär sig ingen av er var gränsen går.",
              },
            ],
            next: "V33.vem",
            log: "Du sa att sådant alltid går via chefen.",
          }),
        },
        {
          id: "skilj",
          label:
            "”Om Ossian går med på det kan ni byta direkt. Annars är det Karin som avgör. Jag kan fråga honom med dig.”",
          detail: "Två minuter. Kollegan får inget ja i dag.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F7",
                crit: "B2",
                level: "visat",
                why: "Du skilde det du själv kan göra från det som kräver någon annans beslut, och sa varför: regeln avgör.",
              },
            ],
            next: "V33.vem",
            log: "Du skilde ditt eget utrymme från det som kräver beslut.",
          }),
        },
      ],
    },
    {
      id: "V33.vem",
      case: "V33",
      title: "Vem beslutar",
      mode: "prov",
      setClock: 144540,
      body: () => [
        {
          text: "Ossian vill inte flytta: han har bokat i tre veckor. Ville kommer tillbaka. ”Karin sitter i möten hela dagen. Vd:n är ju här. Han säger alltid ja till kunder.”",
        },
      ],
      choices: [
        {
          id: "hogst",
          label: "Gå till vd:n: han är här och gillar kunder",
          detail:
            "Tio minuter, och det är troligt att svaret blir ja. Den som egentligen beslutar får veta i efterhand.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F7",
                crit: "B1",
                level: "ej",
                why: "Den du går till har mest inflytande eller är lättast att nå, men det är någon annan som beslutar enligt regeln.",
              },
            ],
            next: "V33.beroende",
            log: "Du gick till den som är högst upp.",
          }),
        },
        {
          id: "omvag",
          label: "Skicka en fråga till byråns gemensamma kontorsadress",
          detail:
            "Fem minuter, skriftligt och formellt. Svaret dröjer, och den som får frågan beslutar inte.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F7",
                crit: "B1",
                level: "delvis",
                why: "Den du skriver till vet vad som gäller, men beslutar inte. Det blir en omväg som troligen tar längre tid än fristen.",
              },
            ],
            next: "V33.beroende",
            log: "Du tog omvägen via den som kan reglerna.",
          }),
        },
        {
          id: "beslutar",
          label: "Skriv till Karin vad krocken gäller, och be om fem minuter mellan hennes möten",
          detail: "Fem minuter. Den som beslutar kan bli störd, och kollegan måste vänta.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "v33_beslut", v: true }],
            observe: [
              {
                skill: "F7",
                crit: "B1",
                level: "visat",
                why: "Du gick till den som beslutar enligt regeln och hittade en väg att nå hen i tid.",
              },
            ],
            next: "V33.beroende",
            log: "Du gick till den som beslutar.",
          }),
        },
      ],
    },
    {
      id: "V33.beroende",
      case: "V33",
      title: "Rummet",
      mode: "prov",
      setClock: 144850,
      body: () => [
        {
          text: "Karin svarar mellan två möten: ”Kunden får rummet om Ossians möte har någonstans att ta vägen.” Det lilla rummet saknar projektor. Ossian sitter vid sitt skrivbord med hörlurar.",
        },
      ],
      choices: [
        {
          id: "chefen_loser",
          label: "Svara Karin att det får hon lösa med Ossian",
          detail: "Inget mer för dig. Det är hens ansvar. Hen vet inte vem som har det som behövs.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F7",
                crit: "B3",
                level: "delvis",
                why: "Den som beslutar har ansvaret, men inte uppgiften om vem som har resursen. Ansvaret och kunskapen ligger hos olika personer.",
              },
            ],
            next: "V33.slut",
            log: "Du lämnade det åt den som beslutar.",
          }),
        },
        {
          id: "lova",
          label: "Säg till Ville att rummet är hans",
          detail: "Två minuter, och kollegan blir glad. Ingen har sagt att det är löst.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F7",
                crit: "B3",
                level: "ej",
                why: "Det hänger på att någon annan bidrar. Du lovade utan att se vem som behöver vad av vem.",
              },
            ],
            next: "V33.slut",
            log: "Du lovade att det löser sig.",
          }),
        },
        {
          id: "resurs",
          label:
            "Fråga Ossian vad han skulle behöva för att flytta till det lilla rummet, och ta svaret till Karin",
          detail: "Fem minuter. Ossian Fält får en fråga hen inte räknat med och kan säga nej.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "learn", who: ["du"], fact: "v33_resurs" },
              { t: "set", k: "v33_bra", v: true },
            ],
            observe: [
              {
                skill: "F7",
                crit: "B3",
                level: "visat",
                why: "Du såg vem som behöver vad av vem, och gav den som har resursen en roll. Den som beslutar fick ett förslag i stället för ett problem.",
              },
            ],
            next: "V33.slut",
            log: "Du frågade den som har resursen och tog svaret till den som beslutar.",
          }),
        },
      ],
    },
    {
      id: "V33.slut",
      case: "V33",
      title: "Torsdag",
      mode: "prov",
      setClock: 146170,
      cards: ["kalla_mandat", "jamforelse_eget_annans"],
      body: (c) => [
        ...(c.is("v33_bra")
          ? [
              {
                text: "Kunden går ut ur konferensrummet med Ville och skakar hand i hissen. I det lilla rummet sitter Ossians grupp med projektorn och en extra termos kaffe som någon har ställt dit.",
              },
            ]
          : []),
        ...(!c.is("v33_bra")
          ? [
              {
                text: "Klockan tio står två grupper utanför konferensrummet. Karin kommer ut från sitt möte och får bestämma i korridoren, inför kunden.",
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

// Genererad från packages/content/fall/lokalen-lordag.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_lokalen_lordag_variant_md: FallFil = {
  info: {
    id: "V32",
    title: "Lokalen på lördag",
    arena: "forening",
    ansvar: "fortroendevald",
    karna: "mandatet",
    uppdrag:
      "Du sitter i styrelsen för en kör. En medlem vill låna körens repetitionslokal till sin dotters födelsedagsfest.",
  },
  quest: undefined,
  facts: {
    v32_resurs:
      "Henny kan låsa upp och larma av på lördag klockan tolv, om någon från styrelsen är på plats när hon går.",
    v32_dok:
      "Underlag: Körens regler för lokalen | Medlemmar får använda lokalen för körens verksamhet utan att fråga. ¶ Annan användning, också för medlemmar, beslutas av ordföranden. ¶ Ytterdörren och larmet sköts av kyrkans vaktmästare. ¶ Lördag vecka 37: lokalen ledig.",
  },
  characters: {
    barbro: {
      id: "barbro",
      name: "Barbro Kling",
      role: "körmedlem",
      mandate: "Har sjungit i kören i tjugo år. Inte med i styrelsen.",
    },
    gosta: {
      id: "gosta",
      name: "Gösta Ring",
      role: "ordförande",
      mandate:
        "Beslutar om uthyrning av lokalen till andra än medlemmar och om nycklar. Är bortrest till onsdag.",
    },
    henny: {
      id: "henny",
      name: "Henny Lax",
      role: "vaktmästare i kyrkan där lokalen ligger",
      mandate: "Har nyckeln till ytterdörren och larmkoden. Arbetar lördagar.",
    },
  },
  start: false,
  offer: {
    id: "o-V32",
    scene: "V32.start",
    kind: "prov",
    skill: "F7",
    crits: ["B1", "B2", "B3"],
    label: "Steg A, prov: Lokalen på lördag",
    karna: "mandatet",
  },
  scenes: [
    {
      id: "V32.start",
      case: "V32",
      title: "Efter repetitionen",
      mode: "prov",
      setClock: 355515,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v32_dok" }],
      body: (c) => [
        {
          text: "Repetitionen är slut, och stolarna står i halvcirkel kvar. Någon spelar fortfarande ackord på pianot. Barbro väntar på dig vid notskåpet med kappan på.",
        },
        {
          who: "barbro",
          text: "”Min dotter fyller fyrtio på lördag. Kan vi vara här? Jag är ju medlem. Det är bara mellan oss i kören.”",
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
          label: "”Klart. Det är din kör också.”",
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
            next: "V32.vem",
            log: "Du sa ja direkt.",
          }),
        },
        {
          id: "alltid",
          label: "”Sånt går alltid via Gösta. Jag kan inte säga något.”",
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
            next: "V32.vem",
            log: "Du sa att sådant alltid går via chefen.",
          }),
        },
        {
          id: "skilj",
          label:
            "”Gärna för min del. Men en fest är inte körens verksamhet, och då beslutar Gösta. Jag kan säga att jag tycker det går.”",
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
            next: "V32.vem",
            log: "Du skilde ditt eget utrymme från det som kräver beslut.",
          }),
        },
      ],
    },
    {
      id: "V32.vem",
      case: "V32",
      title: "Vem beslutar",
      mode: "prov",
      setClock: 356280,
      body: () => [
        {
          text: "Barbro ringer på morgonen. ”Gösta är bortrest. Men kyrkoherden har ju nycklar till allt. Hon kan säkert säga ja.” Kyrkoherdens nummer står på anslagstavlan.",
        },
      ],
      choices: [
        {
          id: "hogst",
          label: "Ring kyrkoherden: hon har nycklar till allt",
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
            next: "V32.beroende",
            log: "Du gick till den som är högst upp.",
          }),
        },
        {
          id: "omvag",
          label: "Skicka en fråga till körens gemensamma e-post, som kassören läser",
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
            next: "V32.beroende",
            log: "Du tog omvägen via den som kan reglerna.",
          }),
        },
        {
          id: "beslutar",
          label: "Skicka ett sms till Gösta om vad det gäller, och be om svar före torsdag kväll",
          detail: "Fem minuter. Den som beslutar kan bli störd, och kollegan måste vänta.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "v32_beslut", v: true }],
            observe: [
              {
                skill: "F7",
                crit: "B1",
                level: "visat",
                why: "Du gick till den som beslutar enligt regeln och hittade en väg att nå hen i tid.",
              },
            ],
            next: "V32.beroende",
            log: "Du gick till den som beslutar.",
          }),
        },
      ],
    },
    {
      id: "V32.beroende",
      case: "V32",
      title: "Dörren",
      mode: "prov",
      setClock: 358260,
      body: () => [
        {
          text: "Gösta svarar: ”Ok, om någon kan låsa upp och ser till att larmet slås på efteråt.” Ingen i styrelsen har larmkoden. Henny, vaktmästaren, städar trappan när du går förbi.",
        },
      ],
      choices: [
        {
          id: "chefen_loser",
          label: "Svara Gösta att du litar på att han ordnar det när han är hemma",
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
            next: "V32.slut",
            log: "Du lämnade det åt den som beslutar.",
          }),
        },
        {
          id: "lova",
          label: "Säg till Barbro att det löser sig och att hon kan bjuda in",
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
            next: "V32.slut",
            log: "Du lovade att det löser sig.",
          }),
        },
        {
          id: "resurs",
          label: "Fråga Henny om hon kan låsa upp på lördag, och ta hennes svar till Gösta",
          detail: "Fem minuter. Henny Lax får en fråga hen inte räknat med och kan säga nej.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "learn", who: ["du"], fact: "v32_resurs" },
              { t: "set", k: "v32_bra", v: true },
            ],
            observe: [
              {
                skill: "F7",
                crit: "B3",
                level: "visat",
                why: "Du såg vem som behöver vad av vem, och gav den som har resursen en roll. Den som beslutar fick ett förslag i stället för ett problem.",
              },
            ],
            next: "V32.slut",
            log: "Du frågade den som har resursen och tog svaret till den som beslutar.",
          }),
        },
      ],
    },
    {
      id: "V32.slut",
      case: "V32",
      title: "Lördag kväll",
      mode: "prov",
      setClock: 371490,
      cards: ["kalla_mandat", "jamforelse_eget_annans"],
      body: (c) => [
        ...(c.is("v32_bra")
          ? [
              {
                text: "Henny låste upp klockan tolv och slog på larmet klockan elva. Barbro har lämnat en tårtbit i körens kylskåp med en lapp: ”Till styrelsen.”",
              },
            ]
          : []),
        ...(!c.is("v32_bra")
          ? [
              {
                text: "Klockan tolv stod Barbro och fyra kassar mat utanför en låst dörr. Festen hölls i hennes dotters lägenhet.",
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

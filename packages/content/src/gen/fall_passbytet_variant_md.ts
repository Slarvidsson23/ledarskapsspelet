// Genererad från packages/content/fall/passbytet.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_passbytet_variant_md: FallFil = {
  info: {
    id: "V31",
    title: "Passbytet",
    arena: "offentlig",
    ansvar: "medarbetare",
    karna: "mandatet",
    uppdrag:
      "Du är undersköterska på ett äldreboende. En kollega vill byta ett nattpass med dig, och schemat låses på fredag.",
  },
  quest: undefined,
  facts: {
    v31_resurs: "Amra kan ta natten mot fredag om hon får en ledig dag i juli.",
    v31_dok:
      "Underlag: Regler för passbyten | Byten mellan medarbetare med samma delegering får göras direkt och meddelas enhetschefen. ¶ Övriga byten beslutas av enhetschefen. ¶ Varje natt ska minst en med läkemedelsdelegering arbeta. ¶ Natten mot fredag vecka 24: du, med delegering.",
  },
  characters: {
    rasmus_u: {
      id: "rasmus_u",
      name: "Rasmus Ung",
      role: "vårdbiträde",
      mandate: "Har inte delegering att ge läkemedel. Vill vara ledig natten mot sin sons skolavslutning.",
    },
    hjordis: {
      id: "hjordis",
      name: "Hjördis Pärsson",
      role: "enhetschef",
      mandate: "Beslutar om schemat och om byten. Är på utbildning till torsdag.",
    },
    amra: {
      id: "amra",
      name: "Amra Kovač",
      role: "undersköterska",
      mandate: "Har delegering. Har sagt att hon gärna tar extra nätter.",
    },
  },
  start: false,
  offer: {
    id: "o-V31",
    scene: "V31.start",
    kind: "prov",
    skill: "F7",
    crits: ["B1", "B2", "B3"],
    label: "Steg A, prov: Passbytet",
    karna: "mandatet",
  },
  scenes: [
    {
      id: "V31.start",
      case: "V31",
      title: "Måndag",
      mode: "prov",
      setClock: 222570,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v31_dok" }],
      body: (c) => [
        {
          text: "Det är kaffepaus i personalrummet. Schemat för juni sitter på kylskåpet, och någon har ringat in midsommar med röd penna. Rasmus står med sin mugg och läser det en gång till.",
        },
        {
          who: "rasmus_u",
          text: "”Natten mot fredag vecka 24, kan vi byta? Min son slutar sexan. Du tar min tisdag i stället. Det är ju bara mellan oss.”",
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
          label: "”Klart. Vi skriver om det på schemat.”",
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
            next: "V31.vem",
            log: "Du sa ja direkt.",
          }),
        },
        {
          id: "alltid",
          label: "”Sånt går alltid via Hjördis. Jag kan inte säga något.”",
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
            next: "V31.vem",
            log: "Du sa att sådant alltid går via chefen.",
          }),
        },
        {
          id: "skilj",
          label:
            "”Gärna. Men du har inte delegering, och då är det Hjördis som beslutar. Jag kan säga att jag är med på det.”",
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
            next: "V31.vem",
            log: "Du skilde ditt eget utrymme från det som kräver beslut.",
          }),
        },
      ],
    },
    {
      id: "V31.vem",
      case: "V31",
      title: "Vem beslutar",
      mode: "prov",
      setClock: 222660,
      body: () => [
        {
          text: "Rasmus kommer tillbaka efter rundan. ”Hjördis är på utbildning till torsdag. Verksamhetschefen sitter här i dag. Hon säger alltid ja.” Verksamhetschefens dörr står öppen i korridoren.",
        },
      ],
      choices: [
        {
          id: "hogst",
          label: "Gå till verksamhetschefen: hon är här och säger alltid ja",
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
            next: "V31.beroende",
            log: "Du gick till den som är högst upp.",
          }),
        },
        {
          id: "omvag",
          label: "Mejla HR, som har hand om schemareglerna, och be dem godkänna bytet",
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
            next: "V31.beroende",
            log: "Du tog omvägen via den som kan reglerna.",
          }),
        },
        {
          id: "beslutar",
          label: "Skicka ett sms till Hjördis om bytet, och boka fem minuter med henne torsdag morgon",
          detail: "Fem minuter. Den som beslutar kan bli störd, och kollegan måste vänta.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "v31_beslut", v: true }],
            observe: [
              {
                skill: "F7",
                crit: "B1",
                level: "visat",
                why: "Du gick till den som beslutar enligt regeln och hittade en väg att nå hen i tid.",
              },
            ],
            next: "V31.beroende",
            log: "Du gick till den som beslutar.",
          }),
        },
      ],
    },
    {
      id: "V31.beroende",
      case: "V31",
      title: "Natten",
      mode: "prov",
      setClock: 226530,
      body: () => [
        {
          text: "Hjördis är tillbaka. Hon säger att bytet är okej om natten har någon med delegering. Med bytet har den natten ingen. Amra går förbi med en vagn och nickar åt dig.",
        },
      ],
      choices: [
        {
          id: "chefen_loser",
          label: "Säg till Hjördis att du litar på att hon löser natten: det är hennes ansvar",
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
            next: "V31.slut",
            log: "Du lämnade det åt den som beslutar.",
          }),
        },
        {
          id: "lova",
          label: "Säg till Rasmus att det säkert löser sig, och skriv in bytet",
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
            next: "V31.slut",
            log: "Du lovade att det löser sig.",
          }),
        },
        {
          id: "resurs",
          label: "Fråga Amra om hon kan ta natten mot fredag, och ta hennes svar till Hjördis",
          detail: "Fem minuter. Amra Kovač får en fråga hen inte räknat med och kan säga nej.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "learn", who: ["du"], fact: "v31_resurs" },
              { t: "set", k: "v31_bra", v: true },
            ],
            observe: [
              {
                skill: "F7",
                crit: "B3",
                level: "visat",
                why: "Du såg vem som behöver vad av vem, och gav den som har resursen en roll. Den som beslutar fick ett förslag i stället för ett problem.",
              },
            ],
            next: "V31.slut",
            log: "Du frågade den som har resursen och tog svaret till den som beslutar.",
          }),
        },
      ],
    },
    {
      id: "V31.slut",
      case: "V31",
      title: "Skolavslutningen",
      mode: "prov",
      setClock: 238140,
      cards: ["kalla_mandat", "jamforelse_eget_annans"],
      body: (c) => [
        ...(c.is("v31_bra")
          ? [
              {
                text: "Rasmus skickar en bild från skolgården: en pojke med blommor och en mössa som är för stor. Amra arbetade natten och tog sin lediga dag i juli.",
              },
            ]
          : []),
        ...(!c.is("v31_bra")
          ? [
              {
                text: "Natten mot fredag arbetade ingen med delegering. En kvällsdos fick ges av en inringd sjuksköterska. Rasmus kom till skolavslutningen, men Hjördis vill prata om bytet.",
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

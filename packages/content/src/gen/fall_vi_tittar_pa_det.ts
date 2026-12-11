// Genererad från packages/content/fall/vi-tittar-pa-det.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_vi_tittar_pa_det: FallFil = {
  info: {
    id: "B5",
    title: "Vi tittar på det",
    arena: "naringsliv",
    ansvar: "samordnare",
    uppdrag:
      "Du leder veckomötet i kundtjänsten på ett försäkringsbolag. Alla vet att kön av obesvarade klagomål växer, och mötet håller på att ta slut.",
  },
  quest: undefined,
  facts: {
    b5_olika:
      "Nadja tänker sig att hon svarar på alla 63 klagomål. Hampus tänker sig att ni bara tar de som är äldre än trettio dagar, där det finns en lagstadgad svarstid.",
    dok_mote:
      "Underlag: Dagordningen, veckomötet | 1. Siffror för veckan. ¶ 2. Klagomålskön: 63 obesvarade, varav 14 äldre än 30 dagar. Svarstiden enligt riktlinjen: 30 dagar. ¶ 3. Övrigt. ¶ Mötet slutar 10.00. Klockan är 09.54.",
  },
  characters: {
    nadja: {
      id: "nadja",
      name: "Nadja Lind",
      role: "handläggare",
      mandate: "Har behörighet till klagomålssystemet och kan sortera kön.",
    },
    hampus: {
      id: "hampus",
      name: "Hampus Öst",
      role: "handläggare",
      mandate: "Arbetar mest med telefon. Har varit på avdelningen i elva år.",
    },
  },
  start: false,
  offer: {
    id: "o-B5",
    scene: "B5.start",
    kind: "ovning",
    skill: "F10",
    crits: ["V1", "V2", "V3"],
    label: "Steg B, övning: Vi tittar på det",
  },
  scenes: [
    {
      id: "B5.start",
      case: "B5",
      title: "Punkt två",
      mode: "ovning",
      setClock: 84114,
      freshCase: true,
      hint: "Vem gör det, om ingen namnges?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_mote" }],
      body: () => [
        {
          text: "Det är sex minuter kvar av mötet, och punkt två har tagit fyrtio. Alla har sagt att kön är ett problem. Alla har sagt att de inte har tid. Någon har sagt att det var bättre förr, när det fanns en som bara tog klagomålen.",
        },
        {
          text: "Nadja sitter med laptopen öppen och klagomålssystemet på skärmen. Det är hon som har behörighet att sortera kön. Hampus har redan rest sig halvvägs och tittar på telefonen, där sju samtal väntar.",
        },
        { who: "hampus", text: "”Så vi tittar på det, alltså?”" },
        { text: "Folk börjar samla ihop sina koppar." },
      ],
      choices: [
        {
          id: "tittar",
          label: "”Ja. Vi tittar på det allihop, så tar vi det nästa vecka.”",
          detail:
            "Alla får gå i tid, och ingen känner sig utpekad. Det är så punkten har avslutats de senaste tre veckorna.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F10",
                crit: "V1",
                level: "ej",
                why: "När alla tittar på det tittar ingen. Fem personer vet om kön, och var och en kan tro att någon annan tar den.",
              },
            ],
            next: "B5.uppfoljning",
            log: "Du avslutade med att ni tittar på det allihop.",
          }),
        },
        {
          id: "sjalv",
          label: "”Jag tar det, om Nadja ger mig behörigheten i dag. Nadja, går det?”",
          detail:
            "Tydligt, och ingen annan behöver ta på sig mer. Du har tre andra uppdrag den här veckan, men behörigheten löser du nu i stället för sedan.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "agare", v: "du_nadja" }],
            observe: [
              {
                skill: "F10",
                crit: "V1",
                level: "visat",
                why: "Det finns en ägare, och du ordnade det ägarskapet hänger på: behörigheten, med en fråga till den som kan ge den och en möjlighet för henne att säga nej. Ett annat sätt än att låta Nadja äga det: mer på ditt bord, men frågan stannar hos någon som vill ta den.",
              },
            ],
            next: "B5.uppfoljning",
            log: "Du tog det och bad Nadja om behörigheten.",
          }),
        },
        {
          id: "nadja",
          label:
            "”Nadja, du har behörigheten. Kan du äga det här till nästa möte? Säg om det inte går, så hittar vi någon annan.”",
          detail:
            "En minut. Nadja kan uppleva det som att hon får det för att hon satt med laptopen öppen. Hon kan säga nej inför alla.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "agare", v: "nadja" }],
            observe: [
              {
                skill: "F10",
                crit: "V1",
                level: "visat",
                why: "En namngiven person med behörigheten fick frågan, med en tid, och med en möjlighet att säga nej. Nästa steg har en ägare.",
              },
            ],
            next: "B5.uppfoljning",
            log: "Du bad Nadja äga det till nästa möte.",
          }),
        },
      ],
    },
    {
      id: "B5.uppfoljning",
      case: "B5",
      title: "Hur ni vet",
      mode: "ovning",
      setClock: 84117,
      hint: "När vet ni om det har blivit gjort?",
      body: (c) => [
        ...(c.flag("agare") === "nadja" ? [{ text: "Nadja nickar långsamt." }] : []),
        { who: "nadja", text: "”Okej. Jag kan börja i morgon.”" },
        ...(c.flag("agare") === "du"
          ? [{ text: "Nadja säger att hon kan ge dig behörighet, någon gång." }]
          : []),
        ...(c.flag("agare") === "du_nadja"
          ? [{ text: "Nadja nickar. Du har behörigheten före lunch." }]
          : []),
        ...(!c.is("agare") ? [{ text: "Ingen säger något. Hampus är redan i dörren." }] : []),
        { text: "Tre minuter kvar." },
      ],
      choices: [
        {
          id: "hor_av",
          label: "”Hör av er om det dyker upp något.”",
          detail: "Inget mer att boka in, och alla kan gå. Det har ingen tid och ingen plats.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F10",
                crit: "V2",
                level: "ej",
                why: "Uppföljningen lämnas öppen. Ingen vet när ni ser om det blivit gjort, eller vem som frågar.",
              },
            ],
            next: "B5.samma",
            log: "Du sa att de kan höra av sig.",
          }),
        },
        {
          id: "nar_jag",
          label: "”Jag följer upp när jag hinner.”",
          detail: "Du tar ansvar för uppföljningen. ”När jag hinner” har inte hänt de senaste tre veckorna.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F10",
                crit: "V2",
                level: "delvis",
                why: "Det finns någon som följer upp, men ingen tid. Utan ett datum är det en avsikt, inte en överenskommelse.",
              },
            ],
            next: "B5.samma",
            log: "Du sa att du följer upp när du hinner.",
          }),
        },
        {
          id: "punkt",
          label:
            "”Vi har det som första punkt nästa onsdag, fem minuter. Hur många som är kvar, och vad som behövs.”",
          detail:
            "Det tar fem minuter av nästa möte, och det blir synligt för alla om inget hänt. Det kan kännas som kontroll.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "uppfoljning", v: true }],
            observe: [
              {
                skill: "F10",
                crit: "V2",
                level: "visat",
                why: "Uppföljningen har en tid, en plats och en fråga. Alla vet när ni ser om det blev gjort.",
              },
            ],
            next: "B5.samma",
            log: "Du satte klagomålen som första punkt nästa möte.",
          }),
        },
      ],
    },
    {
      id: "B5.samma",
      case: "B5",
      title: "Vad det betyder",
      mode: "ovning",
      setClock: 84119,
      hint: "Har alla uppfattat samma sak? Vad är det som har bestämts?",
      body: () => [
        { text: "Hampus vänder sig om i dörren." },
        { who: "hampus", text: "”Bra. Så de gamla tar vi först.”" },
        {
          text: "Nadja tittar upp från skärmen. Hon säger ingenting, men hennes hand stannar på tangentbordet.",
        },
        { who: "nadja", text: "”Ja.”" },
        { text: "Det låter som samma sak. Det kan också vara två." },
      ],
      choices: [
        {
          id: "bra",
          label: "”Bra, då är vi överens. Tack alla.”",
          detail: "Mötet slutar i tid, och alla sa ja. Du har sett Nadjas hand stanna.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F10",
                crit: "V3",
                level: "ej",
                why: "Ni utgår från att ni förstått samma sak, trots ett tecken på motsatsen. Hampus sa ”de gamla”, Nadja sa ja, och ingen av er vet vad den andra menar.",
              },
            ],
            next: "B5.slut",
            log: "Du avslutade mötet med att ni är överens.",
          }),
        },
        {
          id: "forstatt",
          label: "”Har alla förstått?”",
          detail:
            "En sekund, och alla får chansen att säga något. Alla säger ja, som man gör när ett möte ska ta slut.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F10",
                crit: "V3",
                level: "delvis",
                why: "Du frågade, men på ett sätt där svaret alltid blir ja. Frågan visar inte om ni menar samma sak.",
              },
            ],
            next: "B5.slut",
            log: "Du frågade om alla förstått.",
          }),
        },
        {
          id: "sammanfatta",
          label:
            "”Så att vi menar samma sak: Nadja svarar först på de fjorton som är äldre än trettio dagar, och tar resten om det finns tid. Stämmer det?”",
          detail:
            "Mötet drar över med en minut, och Hampus står kvar i dörren med sju samtal i kö. Nadja kan säga att hon tänkt sig något annat.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "learn", who: ["du"], fact: "b5_olika" },
              { t: "set", k: "samma_bild", v: true },
            ],
            observe: [
              {
                skill: "F10",
                crit: "V3",
                level: "visat",
                why: "Du sa vad som har bestämts med egna ord och frågade om det stämmer. Då kom det fram att Nadja tänkt svara på alla 63, och Hampus på de fjorton.",
              },
            ],
            next: "B5.slut",
            log: "Du sammanfattade vad som bestämts och frågade om det stämde.",
          }),
        },
      ],
    },
    {
      id: "B5.slut",
      case: "B5",
      title: "Nästa onsdag",
      mode: "ovning",
      setClock: 94140,
      cards: ["kalla_overenskommelse"],
      body: (c) => [
        ...(c.is("samma_bild") && c.is("uppfoljning")
          ? [
              {
                text: "Första punkten tar fyra minuter. De fjorton gamla är besvarade. Nadja har sorterat resten efter ärendetyp och föreslår att Hampus tar alla om resor, eftersom han kan dem.",
              },
            ]
          : []),
        ...(c.is("samma_bild") && !c.is("uppfoljning")
          ? [
              {
                text: "Ingen tar upp kön. Efter mötet hittar du ett mejl från Nadja: de fjorton gamla är besvarade, och hon undrar vad som händer nu.",
              },
            ]
          : []),
        ...(!c.is("samma_bild")
          ? [
              {
                text: "Nadja har svarat på tjugo klagomål, de nyaste först, eftersom de var lättast. De gamla ligger kvar, och nu är de nitton. Hampus säger att han trodde att det var de gamla ni pratade om.",
              },
            ]
          : []),
        {
          kind: "tanke" as const,
          text: "Övningen är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.",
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

// Genererad från packages/content/fall/norrsund-8-hemkomsten.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_norrsund_8_hemkomsten: FallFil = {
  info: {
    id: "N8",
    title: "Hemkomsten",
    arena: "offentlig",
    ansvar: "samordnare",
    uppdrag:
      "Gunvor ligger på lasarettet efter ett fall och skrivs ut på fredag. Hon vill hem. Hemtjänsten, hemsjukvården och du ska få det att hålla. Ingen av er bestämmer över de andra.",
    spar: "norrsund",
  },
  quest: undefined,
  facts: {
    n8_lakemedel:
      "Gunvor har fått ett nytt blodförtunnande läkemedel som ska ges på kvällen. Hemtjänsten får inte ge det utan delegering från hemsjukvården.",
    n8_tove:
      "Ellinor och Linnea har aldrig pratat med varandra. Hemsjukvården och hemtjänsten kommunicerar via utskrivningssystemet, där meddelanden läses med ett par dagars fördröjning.",
    n8_sip:
      "En samordnad individuell plan, SIP, kan kallas av kommunen eller regionen när någon behöver insatser från båda.",
    dok_utskrivning:
      "Underlag: Utskrivningsmeddelande, lasarettet | Gunvor Ek, 91 år. Fallskada höft, opererad. ¶ Planerad utskrivning: fredag kl. 11. ¶ Ny medicinering: blodförtunnande, kvällsdos. ¶ Kommunens insatser: hemtjänst enligt tidigare beslut (kvällsbesök finns). ¶ Hemsjukvård: distriktssköterska Ellinor Viklund.",
  },
  characters: {
    ellinor: {
      id: "ellinor",
      name: "Ellinor Viklund",
      role: "distriktssköterska i hemsjukvården, regionen",
      mandate:
        "Ansvarar för Gunvors läkemedel efter hemkomsten och kan delegera till hemtjänstens personal. Har aldrig träffat Linnea.",
    },
  },
  start: false,
  offer: {
    id: "o-N8",
    scene: "N8.start",
    kind: "prov",
    skill: "F15",
    crits: ["X1", "X2", "X3"],
    label: "Spåret i Norrsund, steg D: Hemkomsten",
    efter: "N7",
  },
  scenes: [
    {
      id: "N8.start",
      case: "N8",
      title: "Tisdag",
      mode: "prov",
      setClock: 82635,
      freshCase: true,
      cards: ["kalla_samordna", "jamforelse_formell_informell"],
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_utskrivning" }],
      body: (c) => [
        {
          text: "Utskrivningsmeddelandet kom i går kväll. Gunvor föll i hallen för tolv dagar sedan och opererades för höften. Hon ska hem på fredag.",
        },
        ...(c.is("n2_gunvor")
          ? [
              {
                text: "Hon ringde dig själv från lasarettet, på sjukhusets telefon. ”Jag vill hem. Det var du som frågade mig, så nu säger jag det till dig.”",
              },
            ]
          : []),
        ...(c.is("n2_lofte")
          ? [{ text: "Marianne har mejlat. ”Du lovade Björkgården. Nu har det hänt igen.”" }]
          : []),
        ...(!c.is("n2_gunvor") && !c.is("n2_lofte")
          ? [{ text: "Marianne har ringt två gånger och lämnat meddelanden. Gunvor har inte ringt." }]
          : []),
        {
          text: "Gunvor har kvällsbesök sedan i höstas. Nu har hon ett nytt läkemedel som ska ges på kvällen.",
        },
        {
          kind: "tanke" as const,
          text: "Kvällsbesöken är hemtjänstens. Läkemedlet är hemsjukvårdens. Beslutet är mitt.",
        },
      ],
      choices: [
        {
          id: "beslut",
          label: "Fatta ett nytt beslut med mer tid på kvällen, så att hemtjänsten hinner med läkemedlet",
          detail:
            "Det är det du kan göra, och du kan göra det i dag. Det ser ut som att du tar ansvar för helheten.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            observe: [
              {
                skill: "F15",
                crit: "X1",
                level: "ej",
                why: "Mer tid hjälper inte om hemtjänsten inte får ge läkemedlet. Det beror på en delegering från hemsjukvården, och den har ingen ordnat. Du gjorde din del bättre och lät problemet ligga kvar mellan de andra två.",
              },
            ],
            next: "N8.kontakt",
            log: "Du fattade ett nytt beslut med mer tid på kvällen.",
          }),
        },
        {
          id: "system",
          label: "Skriv i utskrivningssystemet att kvällsbesök finns och att hemtjänsten kan ta läkemedlet",
          detail:
            "Det är så det ska gå till, och då står det dokumenterat. Lasarettet och hemsjukvården läser där.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F15",
                crit: "X1",
                level: "delvis",
                why: "Du ser att läkemedlet hänger ihop med kvällsbesöken, men du utgår från att hemtjänsten får ge det. Det beror på en delegering som ingen har frågat om.",
              },
            ],
            next: "N8.kontakt",
            log: "Du skrev i systemet att hemtjänsten kan ta läkemedlet.",
          }),
        },
        {
          id: "kedjan",
          label:
            "Ta reda på vem som ska ge läkemedlet på kvällen, och vad som krävs för att hemtjänsten ska få göra det",
          detail:
            "Det tar en förmiddag med samtal till två organisationer som inte är dina. Det är inte din uppgift att ordna delegering.",
          minutes: 40,
          resolve: () => ({
            minutes: 40,
            effects: [
              { t: "set", k: "n8_kedjan", v: true },
              { t: "learn", who: ["du"], fact: "n8_lakemedel" },
            ],
            observe: [
              {
                skill: "F15",
                crit: "X1",
                level: "visat",
                why: "Du såg kedjan: ditt beslut, hemtjänstens besök och hemsjukvårdens delegering hänger ihop, och den svagaste länken avgör om Gunvor får sitt läkemedel.",
              },
            ],
            next: "N8.kontakt",
            log: "Du tog reda på vem som ska ge läkemedlet och vad som krävs.",
          }),
        },
      ],
    },
    {
      id: "N8.kontakt",
      case: "N8",
      title: "Mellan två organisationer",
      mode: "prov",
      setClock: 82770,
      body: (c) => [
        ...(c.trust("linnea") > 0
          ? [
              {
                text: "Linnea svarar på första signalen. ”Är det Gunvor? Jag såg utskrivningen.” Hon vet att hennes personal inte får ge läkemedlet. Hon har skrivit till hemsjukvården i systemet, i går.",
              },
            ]
          : []),
        ...(c.trust("linnea") <= 0
          ? [
              {
                text: "Linnea svarar inte. Du lämnar ett meddelande. Hon ringer tillbaka efter lunch och låter misstänksam: ”Vad har gått fel nu?” Hon vet att hennes personal inte får ge läkemedlet.",
              },
            ]
          : []),
        {
          text: "Ingen i hemsjukvården har svarat. Ellinor Viklund heter distriktssköterskan. Linnea har aldrig pratat med henne.",
        },
      ],
      choices: [
        {
          id: "vanta",
          label: "Vänta på att hemsjukvården svarar i systemet. Det är deras sak att delegera.",
          detail: "Det är den formella vägen, och den är dokumenterad. Du har gjort det du kan.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F15",
                crit: "X3",
                level: "ej",
                why: "Systemet läses med dagars fördröjning, och utskrivningen är på fredag. Kontakten som behövs finns inte, och du väntade på att den skulle uppstå av sig själv.",
              },
            ],
            next: "N8.overlamning",
            log: "Du väntade på att hemsjukvården svarar i systemet.",
          }),
        },
        {
          id: "vidarebefordra",
          label: "Ring hälsocentralen och be dem hälsa till Ellinor att hon ska höra av sig till Linnea",
          detail: "Det går fort, och då är det deras sak.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F15",
                crit: "X3",
                level: "delvis",
                why: "Du försökte skapa kontakten, men via en växel och ett meddelande som kan stanna där. De två som behöver tala har fortfarande inte gjort det.",
              },
            ],
            next: "N8.overlamning",
            log: "Du bad hälsocentralen hälsa till Ellinor.",
          }),
        },
        {
          id: "trepart",
          label: "Ring Ellinor direkt, och fråga om du kan koppla in Linnea i samma samtal",
          detail:
            "Det är inte ditt ansvar att samordna regionen och hemtjänsten, och de kan tycka att du lägger dig i. Det tar en halvtimme att få tag på Ellinor.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [
              { t: "set", k: "n8_trepart", v: true },
              { t: "learn", who: ["du"], fact: "n8_tove" },
              {
                t: "trust",
                who: "linnea",
                d: 1,
                why: "Hon fick prata direkt med den hon behövde.",
                refs: ["34"],
              },
            ],
            observe: [
              {
                skill: "F15",
                crit: "X3",
                level: "visat",
                why: "Du byggde kontakten mellan de två som har kunskapen, Ellinor om läkemedlet och Linnea om personalen, i stället för att föra budskap mellan dem.",
              },
            ],
            next: "N8.overlamning",
            log: "Du ringde Ellinor och kopplade in Linnea i samma samtal.",
          }),
        },
      ],
    },
    {
      id: "N8.overlamning",
      case: "N8",
      title: "Före fredag",
      mode: "prov",
      setClock: 84420,
      body: (c) => [
        ...(c.is("n8_trepart")
          ? [
              {
                text: "Ellinor och Linnea pratade i tolv minuter. Ellinor kan delegera till två av hemtjänstens kvällspersonal på torsdag. Linnea sa ”äntligen” när samtalet var slut, men inte till dig.",
              },
            ]
          : []),
        ...(!c.is("n8_trepart")
          ? [{ text: "Det är onsdag. Ingen vet säkert vem som ger läkemedlet på fredag kväll." }]
          : []),
        { text: "Gunvor ska hem om två dagar. Någon ska veta vad som gäller när hon kommer." },
      ],
      choices: [
        {
          id: "mejl",
          label: "Skicka ett mejl till alla inblandade med det som gäller",
          detail: "Alla får samma information samtidigt, och det finns kvar.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F15",
                crit: "X2",
                level: "delvis",
                why: "Det finns en överlämning, men ingen har kvitterat att de tagit emot den eller vet vad just de ska göra. Ett mejl till alla blir lätt ett mejl till ingen.",
              },
            ],
            next: "N8.slut",
            log: "Du mejlade alla inblandade.",
          }),
        },
        {
          id: "litar",
          label: "Lita på att det ordnar sig, nu när alla vet om det",
          detail: "Alla är proffs. Det finns ingen anledning att detaljstyra andras verksamheter.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F15",
                crit: "X2",
                level: "ej",
                why: "Att alla vet om något är inte en överlämning. Ingen har sagt vem som gör vad på fredag kväll, och ingen har bekräftat något.",
              },
            ],
            next: "N8.slut",
            log: "Du litade på att det ordnade sig.",
          }),
        },
        {
          id: "sip",
          label:
            "Kalla till en kort SIP på torsdag med Gunvor, Ellinor och Linnea: vem gör vad på fredag kväll, och be var och en bekräfta sin del",
          detail:
            "Det är ett möte till, för två organisationer som inte är dina, för en enda brukare. Marianne kan vilja vara med och ta över samtalet.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [
              { t: "set", k: "n8_sip", v: true },
              { t: "learn", who: ["du"], fact: "n8_sip" },
              { t: "trust", who: "gunvor", d: 1, why: "Hon satt med när det bestämdes.", refs: ["41"] },
            ],
            observe: [
              {
                skill: "F15",
                crit: "X2",
                level: "visat",
                why: "Överlämningen har vad, vem och när, och var och en bekräftade sin del. Gunvor var med när det bestämdes om hennes kvällar.",
              },
            ],
            next: "N8.slut",
            log: "Du kallade till en SIP där var och en bekräftade sin del.",
          }),
        },
      ],
    },
    {
      id: "N8.slut",
      case: "N8",
      title: "Fredag",
      mode: "prov",
      setClock: 87390,
      body: (c) => [
        ...(c.num("saga_utrymme") >= 4
          ? [
              {
                text: "På väg ut stannar Saga vid din dörr. Hon har fått ett nytt ärende, en man som nekat hemtjänst och som hon tror inte förstått sitt beslut. Hon har redan bokat ett hembesök. Hon vill bara att du ska veta.",
              },
            ]
          : []),
        ...(c.num("saga_beroende") >= 2
          ? [
              {
                text: "I inkorgen ligger ett mejl från Saga. Hon har fått ett ärende om en man som nekat hemtjänst. Sista raden: ”Vad tycker du att jag ska göra?”",
              },
            ]
          : []),
        ...(c.is("n8_sip") && c.is("n8_kedjan")
          ? [
              {
                text: "Klockan sju ringer hemtjänstens kvällspersonal på hos Gunvor. Hon har delegering sedan i går. Läkemedlet ges och signeras. Radion står på P1.",
              },
            ]
          : []),
        ...(c.is("n8_sip") && !c.is("n8_kedjan")
          ? [
              {
                text: "På mötet i torsdags kom det fram att hemtjänsten inte får ge läkemedlet utan delegering. Ellinor lovade att försöka hinna. Klockan sju står kvällspersonalen i Gunvors hall med en dosett de inte får öppna. De ringer Ellinor. Hennes pass slutade klockan fem. Jourhavande sjuksköterska kommer halv tio.",
              },
            ]
          : []),
        ...(!c.is("n8_sip")
          ? [
              {
                text: "Klockan sju ringer hemtjänsten på. Personalen vet inte om de får ge läkemedlet. De ringer jourhavande sjuksköterska, som kommer klockan tio.",
              },
            ]
          : []),
        ...(c.is("n2_lofte")
          ? [
              {
                kind: "notis" as const,
                text: "Måndag. Marianne skriver att hon fortfarande vill ha Björkgården, och att hon inte litar på vad du säger.",
              },
            ]
          : []),
        ...(c.is("n2_gunvor") ? [{ kind: "notis" as const, text: "Måndag." }] : []),
        ...(c.is("n2_gunvor")
          ? [{ text: "Gunvor ringer. Hon säger att hon är hemma, och att det är bra." }]
          : []),
        ...(c.is("n2_gunvor")
          ? [{ who: "gunvor", text: "”Du frågade mig i köket. Det var ingen annan som gjorde det.”" }]
          : []),
        ...(!c.is("n2_gunvor")
          ? [
              {
                kind: "notis" as const,
                text: "Måndag. I systemet står det att Gunvor är hemma. Telefonen ringer inte.",
              },
            ]
          : []),
        {
          kind: "efterord" as const,
          text: "Spåret i Norrsund är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.",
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

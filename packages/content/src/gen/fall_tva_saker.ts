// Genererad från packages/content/fall/tva-saker.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_tva_saker: FallFil = {
  info: {
    id: "M1",
    title: "Två saker på en gång",
    arena: "naringsliv",
    ansvar: "samordnare",
    uppdrag:
      "Du är teamledare i kundtjänsten på ett energibolag. Klockan 13.00 pågår tre saker samtidigt. Du väljer i vilken ordning, och varje val kostar tid.",
  },
  quest: undefined,
  facts: {
    m1_sms:
      "Prisutskicket till två tusen kunder går 13.20. Ulrika Ström godkände det i går, och bara hon kan stoppa det.",
    m1_osaker: "Dalia såg felet i förhandsvisningen. Ingen har jämfört med den nya prislistan.",
    m1_dalia_vill:
      "Dalia vill inte bli nämnd förrän det är kontrollerat. Hon fick en anmärkning för ett felaktigt ärende förra veckan.",
    m1_lofte:
      "Du lovade Oskar återkoppling på hans första kvalitetsgranskning i dag 13.00. Du flyttade den redan en gång, i fredags.",
    m1_dok:
      "Underlag: Utskicket 13.20, förhandsvisning | ”Från den 1 januari är ditt nya elpris 1,89 kr per kWh.” ¶ Mottagare: 2 014. ¶ Godkänt av Ulrika Ström, onsdag 16.42.",
  },
  characters: {
    dalia: {
      id: "dalia",
      name: "Dalia Nasser",
      role: "kundtjänstmedarbetare",
      mandate: "Har inget mandat över utskicken. Har arbetat här i tre år och läser allt som går ut.",
    },
    ulrika: {
      id: "ulrika",
      name: "Ulrika Ström",
      role: "kundservicechef",
      mandate: "Godkänner utskicken och kan stoppa dem.",
    },
    oskar: {
      id: "oskar",
      name: "Oskar Berg",
      role: "ny kundtjänstmedarbetare",
      mandate: "Ny sedan sex veckor. Väntar på sin första återkoppling.",
    },
  },
  start: false,
  offer: {
    id: "o-M1",
    scene: "M1.start",
    kind: "kapitel",
    skill: "",
    crits: [],
    label: "Nytt kapitel: Två saker på en gång",
    why: "Tre saker pågår samtidigt i en kundtjänst, och bara en av dem går inte att göra senare. Du väljer ordningen, och den som får vänta behöver veta varför.",
  },
  scenes: [
    {
      id: "M1.start",
      case: "M1",
      title: "Tio i ett",
      mode: "ovning",
      setClock: 5095,
      freshCase: true,
      hint: "Vad av det här går inte att göra senare?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "m1_dok" }],
      body: () => [
        {
          text: "Väggskärmen ovanför kundtjänsten lyser gul: fjorton kunder väntar. Någon har ställt en burk med kanelbullar bredvid skrivaren, och ingen hinner ta.",
        },
        {
          text: "Du har ätit lunch vid skrivbordet, en matlåda som var godare i går. Runt omkring dig pratar sex personer samtidigt i sina headset, med den lugna, lite för vänliga rösten man har när kunden är arg.",
        },
        {
          text: "Dalia kommer fram med headsetet runt halsen. Hon ställer sig snett bakom dig, så att hon inte syns från kön.",
        },
        {
          who: "dalia",
          text: "”Prisutskicket som går 13.20. Det står 1,89 kronor per kilowattimme. Jag tror att det nya priset är 1,98.”",
        },
        {
          kind: "notis" as const,
          text: "Oskar, 12.56: ”Vi ses 13.00 för genomgången av mina samtal? Jag har förberett mig!!”",
        },
        { kind: "tanke" as const, text: "Du lovade Oskar 13.00. Du flyttade det redan en gång." },
      ],
      choices: [
        {
          id: "fraga",
          label: "Fråga Dalia hur säker hon är, och hur hon vill att det förs fram",
          detail:
            "Två minuter, och Dalia står utanför kön medan fjorton kunder väntar. Klockan är tio i ett, och Oskar är redan på väg till mötesrummet.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "learn", who: ["du"], fact: "m1_sms" },
              { t: "learn", who: ["du"], fact: "m1_osaker" },
              { t: "learn", who: ["du"], fact: "m1_dalia_vill" },
              { t: "learn", who: ["du"], fact: "m1_lofte" },
              { t: "set", k: "m1_fragat", v: true },
              { t: "trust", who: "dalia", d: 1, why: "Du frågade innan du gjorde något med det hon sa." },
            ],
            next: "M1.dalia",
            log: "Du frågade Dalia hur säker hon var och hur hon ville bli nämnd.",
          }),
        },
        {
          id: "direkt",
          label: "Tacka Dalia och ta det därifrån",
          detail:
            "Dalia kan gå tillbaka till kön direkt, och det är du som får ta det vidare. Hon behöver inte stå och förklara sig.",
          resolve: () => ({
            effects: [
              { t: "learn", who: ["du"], fact: "m1_sms" },
              { t: "learn", who: ["du"], fact: "m1_lofte" },
            ],
            next: "M1.nav",
            log: "Du tackade Dalia och tog det därifrån.",
          }),
        },
      ],
    },
    {
      id: "M1.dalia",
      case: "M1",
      title: "Dalia",
      mode: "ovning",
      setClock: 5097,
      body: () => [
        {
          who: "dalia",
          text: "”Jag såg det i förhandsvisningen. Jag har inte jämfört med prislistan.” Hon snurrar på sladden till headsetet. ”Och säg inte att det var jag förrän vi vet. Jag fick en anmärkning förra veckan.”",
        },
      ],
      choices: [
        {
          id: "vidare",
          label: "Tillbaka till skrivbordet",
          resolve: () => ({ next: "M1.nav" }),
        },
      ],
    },
    {
      id: "M1.nav",
      case: "M1",
      title: "Tre saker samtidigt",
      mode: "ovning",
      setClock: 5100,
      reflect: "Vilken av sakerna kunde vänta, och vad behövde den som väntade för att kunna göra det?",
      body: (c) => [
        {
          text: "Väggskärmen ovanför kundtjänsten räknar kön i stora siffror. Någon har satt upp en lapp under den med texten ”Andas”, och någon annan har ritat en smiley.",
        },
        ...(c.is("m1_ko") ? [{ kind: "notis" as const, text: "Kön: sex väntande." }] : []),
        ...(!c.is("m1_ko") ? [{ kind: "notis" as const, text: "Kön: fjorton väntande." }] : []),
        ...(c.is("m1_chef") && c.is("m1_sent") && !c.is("m1_oskar")
          ? [{ kind: "tanke" as const, text: "Ulrika skulle titta efter lunch. Klockan är 13.10." }]
          : []),
        ...(!c.is("m1_chef") && !c.is("m1_ko") && !c.is("m1_oskar")
          ? [
              {
                kind: "tanke" as const,
                text: "Utskicket går om tjugo minuter. Oskar sitter redan i mötesrummet.",
              },
            ]
          : []),
        ...(c.is("m1_ko") && !c.is("m1_chef")
          ? [
              {
                kind: "tanke" as const,
                text: "Klockan är 13.15. Kön är nere på sex. Utskicket går om fem minuter.",
              },
            ]
          : []),
        ...(c.is("m1_oskar") && !c.is("m1_chef")
          ? [{ kind: "tanke" as const, text: "Klockan är 13.30. Utskicket gick för tio minuter sedan." }]
          : []),
        ...(c.is("m1_chef") && !c.is("m1_sent")
          ? [{ text: "Ulrika har pausat utskicket. Hon jämför med prislistan själv." }]
          : []),
        ...(c.is("m1_besked") && !c.is("m1_oskar")
          ? [
              {
                kind: "notis" as const,
                text: "Oskar, 13.02: ”Inga problem, jag lyssnar på ett samtal till under tiden.”",
              },
            ]
          : []),
        ...(c.is("m1_oskar") ? [{ text: "Oskar har gått tillbaka till sin plats." }] : []),
      ],
      choices: [
        {
          id: "chef",
          label: "Gå till Ulrika nu. Utskicket går 13.20.",
          detail:
            "Utskicket går 13.20, och Ulrika är den enda som kan stoppa det. Oskar sitter i mötesrummet och vet inte var du är.",
          minutes: 5,
          when: (c) => !c.is("m1_chef") && !c.is("m1_oskar"),
          resolve: () => ({ minutes: 5, next: "M1.ulrika" }),
        },
        {
          id: "besked",
          label: "Skicka Oskar ett kort besked först: ”Ett utskick måste stoppas. Jag kommer 13.30.”",
          detail:
            "En minut. Oskar får vänta en halvtimme till, för andra gången den här veckan, och utskicket kommer en minut närmare.",
          minutes: 1,
          when: (c) => !c.is("m1_besked") && !c.is("m1_oskar"),
          resolve: () => ({
            minutes: 1,
            effects: [
              { t: "set", k: "m1_besked", v: true },
              {
                t: "trust",
                who: "oskar",
                d: 1,
                why: "Han fick veta varför och när, i stället för att sitta och vänta.",
              },
            ],
            next: "M1.nav",
            log: "Du skickade Oskar ett besked med en ny tid.",
          }),
        },
        {
          id: "oskar_forst",
          label: "Sätt dig med Oskar som du lovat. Utskicket får vänta.",
          detail:
            "En halvtimme. Du håller löftet till Oskar, som har förberett sig och som du redan svikit en gång. Dalia var inte säker.",
          minutes: 30,
          when: (c) => !c.is("m1_oskar") && !c.is("m1_chef"),
          resolve: () => ({
            minutes: 30,
            effects: [
              { t: "set", k: "m1_oskar", v: true },
              { t: "set", k: "m1_sent", v: true },
              { t: "trust", who: "oskar", d: 1, why: "Du kom när du hade lovat." },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K2",
                level: "ej",
                why: "Du visste att utskicket går 13.20 och att bara Ulrika kan stoppa det. Halvtimmen med Oskar var halvtimmen Ulrika behövde. Oskar kunde ha väntat om han fått ett besked; utskicket kunde inte vänta.",
              },
            ],
            next: "M1.oskar",
            log: "Du satte dig med Oskar först.",
          }),
        },
        {
          id: "ko",
          label: "Gå in i kön en kvart. Fjorton kunder väntar.",
          detail:
            "En kvart. Fjorton kunder väntar, och alla i rummet ser att du hjälper till där det märks mest.",
          minutes: 15,
          when: (c) => !c.is("m1_ko") && !c.is("m1_chef"),
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "set", k: "m1_ko", v: true }],
            next: "M1.nav",
            log: "Du gick in i kön först.",
          }),
        },
        {
          id: "chef_sent",
          label: "Gå till Ulrika, fast utskicket redan har gått",
          detail:
            "Utskicket har gått till två tusen kunder. Det kan fortfarande gå att rätta, men då måste någon erkänna att det var fel.",
          minutes: 5,
          when: (c) => !c.is("m1_chef") && c.is("m1_oskar"),
          resolve: () => ({ minutes: 5, next: "M1.sent" }),
        },
        {
          id: "oskar",
          label: "Sätt dig med Oskar",
          detail: "Du lovade honom genomgången i dag, och han har förberett sig.",
          minutes: 30,
          when: (c) => !c.is("m1_oskar") && c.is("m1_chef"),
          resolve: () => ({ minutes: 30, effects: [{ t: "set", k: "m1_oskar", v: true }], next: "M1.oskar" }),
        },
        {
          id: "ko_efter",
          label: "Gå in i kön en kvart",
          detail: "Kön står still, och dina medarbetare har inte haft paus sedan elva.",
          minutes: 15,
          when: (c) => !c.is("m1_ko") && c.is("m1_chef"),
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "set", k: "m1_ko", v: true }],
            next: "M1.nav",
            log: "Du hjälpte till i kön.",
          }),
        },
        {
          id: "klar",
          label: "Det som återstår kan vänta till i morgon",
          detail: "Du har gjort det som brann, och resten är inte akut. Det har varit en lång dag redan.",
          when: (c) => c.is("m1_chef") && c.is("m1_oskar"),
          resolve: () => ({ next: "M1.slut" }),
        },
      ],
    },
    {
      id: "M1.ulrika",
      case: "M1",
      title: "Ulrikas rum",
      mode: "ovning",
      setClock: 5105,
      hint: "Vad vet ni, och vad vet ni inte än?",
      body: (c) => [
        {
          text: "Ulrika äter en sallad framför skärmen med gaffeln i vänster hand och musen i höger. Hennes dörr står på glänt, och på den sitter en lapp: ”Knacka om det brinner”. Utskicket ligger uppe i ett fönster med en grön knapp som det står ”Schemalagd” på.",
        },
        ...(c.is("m1_ko") ? [{ kind: "tanke" as const, text: "Det är fem minuter kvar." }] : []),
        { who: "ulrika", text: "”Ja?”" },
      ],
      choices: [
        {
          id: "saklig",
          label:
            "”Utskicket kan ha fel pris: 1,89 i stället för 1,98. Vi har inte jämfört med prislistan. Kan du pausa det tills vi har gjort det?”",
          detail:
            "Säger både det ni vet och det ni inte vet. Det tar längre tid att säga, och Ulrika har en gaffel i handen.",
          when: (c) => c.is("m1_fragat") && !c.is("m1_ko"),
          resolve: () => ({
            effects: [
              { t: "set", k: "m1_chef", v: true },
              { t: "set", k: "m1_paus", v: true },
              {
                t: "trust",
                who: "ulrika",
                d: 1,
                why: "Hon fick veta vad som var känt och vad som inte var det, och ett förslag.",
              },
              {
                t: "trust",
                who: "dalia",
                d: 1,
                why: "Hennes namn kom inte upp innan det var kontrollerat, som hon bad om.",
              },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Du gick till den som kunde stoppa utskicket med tid kvar, sa vad som var känt och vad som återstod att kontrollera, och föreslog en paus i stället för ett stopp.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "visat",
                why: "Dalia bad att inte bli nämnd förrän det var kontrollerat. Ulrika behövde sakfrågan, inte namnet, för att kunna pausa.",
              },
            ],
            next: "M1.nav",
            log: "Du bad Ulrika pausa utskicket tills priset var kontrollerat, utan att nämna Dalia.",
          }),
        },
        {
          id: "saklig_ofragad",
          label:
            "”Utskicket kan ha fel pris: 1,89 i stället för 1,98. Vi har inte jämfört med prislistan. Kan du pausa det tills vi har gjort det?”",
          detail:
            "Säger både det ni vet och det ni inte vet. Det tar längre tid att säga, och Ulrika har en gaffel i handen.",
          when: (c) => !c.is("m1_fragat") && !c.is("m1_ko"),
          resolve: () => ({
            effects: [
              { t: "set", k: "m1_chef", v: true },
              { t: "set", k: "m1_paus", v: true },
              {
                t: "trust",
                who: "ulrika",
                d: 1,
                why: "Hon fick veta vad som var känt och vad som inte var det, och ett förslag.",
              },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Du gick till den som kunde stoppa utskicket med tid kvar, sa vad som var känt och vad som återstod att kontrollera, och föreslog en paus i stället för ett stopp.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Ulrika fick sakfrågan utan namn, och det räckte. Men du visste inte hur Dalia ville bli nämnd. Det var en tur att valet blev rätt.",
              },
            ],
            next: "M1.nav",
            log: "Du bad Ulrika pausa utskicket tills priset var kontrollerat.",
          }),
        },
        {
          id: "saklig_ko",
          label:
            "”Utskicket kan ha fel pris: 1,89 i stället för 1,98. Vi har inte jämfört med prislistan. Kan du pausa det tills vi har gjort det?”",
          detail:
            "Säger både det ni vet och det ni inte vet. Det tar längre tid att säga, och Ulrika har en gaffel i handen.",
          when: (c) => c.is("m1_fragat") && c.is("m1_ko"),
          resolve: () => ({
            effects: [
              { t: "set", k: "m1_chef", v: true },
              { t: "set", k: "m1_paus", v: true },
              {
                t: "trust",
                who: "dalia",
                d: 1,
                why: "Hennes namn kom inte upp innan det var kontrollerat, som hon bad om.",
              },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K2",
                level: "delvis",
                why: "Du sa vad som var känt och vad som återstod, och föreslog en paus. Men kön fick kvarten först. Kön syns och hörs, men den klarade en kvart till; utskicket gjorde det inte, och Ulrika fick fem minuter i stället för tjugo.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "visat",
                why: "Dalia bad att inte bli nämnd förrän det var kontrollerat. Ulrika behövde sakfrågan, inte namnet, för att kunna pausa.",
              },
            ],
            next: "M1.nav",
            log: "Du bad Ulrika pausa utskicket, med fem minuter kvar.",
          }),
        },
        {
          id: "saklig_ko_ofragad",
          label:
            "”Utskicket kan ha fel pris: 1,89 i stället för 1,98. Vi har inte jämfört med prislistan. Kan du pausa det tills vi har gjort det?”",
          detail:
            "Säger både det ni vet och det ni inte vet. Det tar längre tid att säga, och Ulrika har en gaffel i handen.",
          when: (c) => !c.is("m1_fragat") && c.is("m1_ko"),
          resolve: () => ({
            effects: [
              { t: "set", k: "m1_chef", v: true },
              { t: "set", k: "m1_paus", v: true },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K2",
                level: "delvis",
                why: "Du sa vad som var känt och vad som återstod, och föreslog en paus. Men kön fick kvarten först. Kön syns och hörs, men den klarade en kvart till; utskicket gjorde det inte, och Ulrika fick fem minuter i stället för tjugo.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Ulrika fick sakfrågan utan namn, och det räckte. Men du visste inte hur Dalia ville bli nämnd. Det var en tur att valet blev rätt.",
              },
            ],
            next: "M1.nav",
            log: "Du bad Ulrika pausa utskicket, med fem minuter kvar.",
          }),
        },
        {
          id: "namn",
          label: "”Dalia säger att priset är fel. Du måste stoppa utskicket.”",
          detail:
            "Kort och tydligt, och Ulrika vet vem hon kan fråga om detaljerna. Dalia får äran för det hon såg.",
          resolve: () => ({
            effects: [
              { t: "set", k: "m1_chef", v: true },
              { t: "set", k: "m1_paus", v: true },
              { t: "set", k: "m1_namn", v: true },
              { t: "trust", who: "dalia", d: -1, why: "Hennes namn kom upp innan det var kontrollerat." },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K2",
                level: "delvis",
                why: "Du kom i tid, men sa det som säkert. Ulrika kan inte skilja det kontrollerade från det misstänkta, och ”stoppa” är mer än vad som behövs.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "ej",
                why: "Ulrika behövde inte namnet för att agera. Nu står Dalia som avsändare för något ingen har kontrollerat.",
              },
            ],
            next: "M1.nav",
            log: "Du sa till Ulrika att Dalia sa att priset var fel.",
          }),
        },
        {
          id: "tona",
          label:
            "”Det kanske är något med priset i utskicket, men det är säkert inget. Vill du titta efter lunch?”",
          detail:
            "Ulrika slipper avbryta lunchen för något som kanske är inget, och du har inte skrämt upp någon i onödan.",
          resolve: () => ({
            effects: [
              { t: "set", k: "m1_chef", v: true },
              { t: "set", k: "m1_sent", v: true },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K2",
                level: "ej",
                why: "Du tonade ner något du inte visste var litet. ”Efter lunch” är efter 13.20, och Ulrika fick inget skäl att titta nu.",
              },
            ],
            next: "M1.nav",
            log: "Du sa till Ulrika att det säkert var inget.",
          }),
        },
      ],
    },
    {
      id: "M1.sent",
      case: "M1",
      title: "Ulrikas rum, för sent",
      mode: "ovning",
      setClock: 5135,
      body: () => [
        {
          text: "Salladen är uppäten, och kartongen ligger i papperskorgen. Fönstret på Ulrikas skärm är grått nu. Det står ”Skickat 13.20. 2 014 mottagare.”",
        },
        { who: "ulrika", text: "”Ja?”" },
      ],
      choices: [
        {
          id: "saklig_sent",
          label:
            "”Utskicket kan ha haft fel pris. Vi har inte kontrollerat det än. Kan vi jämföra med prislistan nu, och förbereda en rättelse om det behövs?”",
          detail:
            "Ärligt om läget, och ett förslag på nästa steg. Ulrika får veta att du visste om det före 13.20.",
          resolve: () => ({
            effects: [
              { t: "set", k: "m1_chef", v: true },
              {
                t: "trust",
                who: "ulrika",
                d: 1,
                why: "Hon fick veta vad som var känt, och ett förslag för det som gick att göra nu.",
              },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K3",
                level: "visat",
                why: "Ulrika fick sakfrågan och ett förslag, utan att Dalias namn kom upp innan det var kontrollerat.",
              },
            ],
            next: "M1.nav",
            log: "Du berättade för Ulrika om priset efter att utskicket gått.",
          }),
        },
        {
          id: "namn_sent",
          label: "”Dalia säger att priset var fel. Det har redan gått ut.”",
          detail:
            "Kort, och Ulrika vet vem hon kan fråga. Det var Dalias upptäckt, och det är bra att den syns.",
          resolve: () => ({
            effects: [
              { t: "set", k: "m1_chef", v: true },
              { t: "set", k: "m1_namn", v: true },
              { t: "trust", who: "dalia", d: -1, why: "Hennes namn kom upp innan det var kontrollerat." },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K3",
                level: "ej",
                why: "Ulrika behövde inte namnet för att agera. Nu står Dalia som avsändare för något ingen har kontrollerat.",
              },
            ],
            next: "M1.nav",
            log: "Du sa till Ulrika att Dalia sa att priset var fel.",
          }),
        },
        {
          id: "forsiktigt_sent",
          label: "”Har du prislistan nära? Jag vill dubbelkolla ett pris i utskicket med dig.”",
          detail:
            "Försiktigt, och ingen pekas ut innan ni vet. Om priset är rätt har ni inte gjort någon stor sak av det.",
          resolve: () => ({
            effects: [{ t: "set", k: "m1_chef", v: true }],
            observe: [
              {
                skill: "F1",
                crit: "K3",
                level: "visat",
                why: "Dalias namn kom inte upp innan det var kontrollerat.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "delvis",
                why: "Ulrika får inte veta att utskicket kan ha fel pris, eller att det redan gått till 2 014 mottagare. Hon kan inte avgöra om en rättelse behövs.",
              },
            ],
            next: "M1.nav",
            log: "Du bad Ulrika dubbelkolla ett pris i utskicket med dig.",
          }),
        },
      ],
    },
    {
      id: "M1.oskar",
      case: "M1",
      title: "Genomgången",
      mode: "ovning",
      setClock: 5130,
      body: (c) => [
        ...(c.is("m1_besked")
          ? [
              {
                text: "Oskar har sitt block uppslaget. ”Jag hann lyssna på ett samtal till. Det med kvinnan som ville säga upp sig. Jag tror jag förstår vad jag gjorde fel där nu.”",
              },
            ]
          : []),
        ...(!c.is("m1_besked") && c.is("m1_chef")
          ? [
              {
                text: "Oskar sitter i mötesrummet med blocket. Han har väntat i en halvtimme utan att veta varför. Han säger ”det är lugnt” två gånger.",
              },
            ]
          : []),
        ...(!c.is("m1_chef")
          ? [
              {
                text: "Oskar har ritat en tabell över sina samtal, med färger. Han har tagit med två kanelbullar, en till dig.",
              },
            ]
          : []),
        { text: "Ni går igenom fem samtal. Han skriver ner allt du säger." },
      ],
      choices: [
        {
          id: "vidare",
          label: "Tillbaka till skrivbordet",
          resolve: () => ({ next: "M1.nav" }),
        },
      ],
    },
    {
      id: "M1.slut",
      case: "M1",
      title: "Klockan fyra",
      mode: "ovning",
      setClock: 5280,
      cards: ["jamforelse_vanta_eskalera"],
      body: (c) => [
        ...(c.is("m1_paus")
          ? [
              {
                text: "Ulrika jämförde med prislistan. Priset i utskicket var fel. Det rättade utskicket gick 13.45, och ingen kund ringde om det.",
              },
            ]
          : []),
        ...(c.is("m1_sent")
          ? [
              {
                text: "Priset i utskicket var fel. Rättelsen gick 15.10. Fram till dess ringde fyrtio kunder, och kön låg på tjugo hela eftermiddagen.",
              },
            ]
          : []),
        ...(c.is("m1_namn")
          ? [
              {
                text: "Dalia säger hej när hon går hem, men hon stannar inte vid ditt skrivbord som hon brukar.",
              },
            ]
          : []),
        ...(!c.is("m1_namn") && c.is("m1_fragat")
          ? [
              {
                text: "Dalia stannar vid ditt skrivbord på väg hem. ”Tack för att du inte sa att det var jag. Det var ju rätt, visste du det?”",
              },
            ]
          : []),
        ...(c.is("m1_besked")
          ? [
              {
                text: "Oskar har skrivit en sammanfattning av genomgången och skickat den till dig. Överst står: ”Tack för att du sa till.”",
              },
            ]
          : []),
        ...(!c.is("m1_besked") && c.is("m1_chef")
          ? [{ text: "Oskar har skickat ett meddelande: ”Tack för genomgången.” Ingenting mer." }]
          : []),
        {
          kind: "tanke" as const,
          text: "Tre saker pågick samtidigt, och bara en av dem gick inte att göra senare. Den som fick vänta behövde veta varför och till när.",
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

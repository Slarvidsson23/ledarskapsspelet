// Genererad från packages/content/fall/rutinen.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_rutinen: FallFil = {
  info: {
    id: "G1",
    title: "Rutinen för avvikelser",
    arena: "naringsliv",
    ansvar: "samordnare",
    uppdrag:
      "Lin vill att du tar fram ett förslag till fredag på hur avvikelser ska lyftas, så att det inte hänger på tur nästa gång.",
  },
  quest: undefined,
  facts: {
    g1_monster:
      "Tre gånger det senaste halvåret kom en avvikelse fram först efter att något skickats. Varje gång hade någon sett den tidigare men väntat.",
    g1_samira: "Samira säger att hon hade sagt något tidigare om hon vetat att det var okej att vara osäker.",
    g1_kvall: "Kvällsskiftet är aldrig med på måndagsmötet.",
    dok_kalender:
      "Underlag: Din kalender, vecka 3 | Måndag 09.10 Lin: ett förslag till rutin för avvikelser, till fredag. ¶ Måndag 09.30 Måndagsmötet. ¶ Tisdag och torsdag: leveransplanen och två kundmöten. ¶ Onsdag 13.00 En halvtimme utan möten. ¶ Fredag 10.00 Lin har tio minuter för förslaget.",
  },
  characters: {
    nils: {
      id: "nils",
      name: "Nils Ek",
      role: "analytiker på kvällsskiftet",
      mandate: "Ny sedan en månad. Arbetar mest när de andra har gått hem.",
    },
  },
  start: false,
  offer: {
    id: "o-G1",
    scene: "G1.start",
    kind: "ovning",
    skill: "F3",
    crits: ["U1", "U2", "U3"],
    label: "Riktad övning: Rutinen för avvikelser",
  },
  scenes: [
    {
      id: "G1.start",
      case: "G1",
      title: "Måndag, två veckor senare",
      mode: "ovning",
      setClock: 20710,
      freshCase: true,
      cards: ["kalla_rutiner"],
      hint: "Hände det här bara en gång?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_kalender" }],
      body: (c) => [
        {
          text: "Hallbergsrapporten är rättad sedan länge. Kunden förnyade avtalet i alla fall, med ett tillägg om att siffrorna ska kontrolleras av två personer. Det tillägget står nu i Lins mejlsignatur, som en påminnelse till alla som får hennes mejl.",
        },
        {
          text: "Lin fångar dig vid kaffemaskinen innan måndagsmötet. Hon har en kopp i ena handen och telefonen i den andra, och hon tittar på telefonen medan hon pratar.",
        },
        {
          who: "lin",
          text: "”Det där med oktoberfelet. Jag vill inte att det hänger på tur nästa gång.” Hon låter telefonen sjunka. ”Kan du ta fram ett förslag till fredag? Något som faktiskt används.”",
        },
        ...(c.flag("pl1_beslut") === "kontroll"
          ? [{ who: "lin", text: "”Och jag vill se förslaget innan det gäller. Allt går via mig just nu.”" }]
          : []),
        ...(c.flag("pl1_beslut") === "slappa"
          ? [
              {
                who: "lin",
                text: "”Ni som gör jobbet vet bäst hur det ska se ut. Jag vill bara veta när det är bestämt.”",
              },
            ]
          : []),
        {
          text: "Hon väntar inte på svaret. På väg mot mötesrummet säger hon över axeln att det inte behöver vara stort.",
        },
        {
          kind: "tanke" as const,
          text: "Kalendern är redan full. Du ser den framför dig medan hon pratar, ruta för ruta. ”Inte stort” brukar betyda att det ska vara klart fort.",
        },
      ],
      choices: [
        {
          id: "monster",
          label: "Gå igenom det senaste halvårets leveranser och se hur avvikelser kom fram",
          detail:
            "En förmiddag som du egentligen inte har. Du får veta mer än vad som hände i oktober, men leveransplanen blir sen och Lin undrar vad du håller på med.",
          minutes: 180,
          resolve: () => ({
            minutes: 180,
            effects: [{ t: "learn", who: ["du"], fact: "g1_monster" }],
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "visat",
                why: "Du tog reda på om det hänt förut. Tre gånger på ett halvår gör det till ett mönster, inte en olycka, och det är mönstret förslaget ska ändra.",
              },
            ],
            next: "G1.forankra",
            log: "Du gick igenom halvårets leveranser.",
          }),
        },
        {
          id: "samira",
          label: "Fråga Samira hur det borde ha gått till",
          detail:
            "En halvtimme. Hon var där och vet hur det kändes inifrån. Det är också ett sätt att visa att oktober inte var hennes fel.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "learn", who: ["du"], fact: "g1_samira" }],
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "delvis",
                why: "Samiras svar är viktigt, men det gäller ett fall. Du vet inte om det hänt förut eller hur ofta.",
              },
            ],
            next: "G1.forankra",
            log: "Du frågade Samira hur det borde ha gått till.",
          }),
        },
        {
          id: "regel",
          label: "Skriv en tydlig regel direkt: alla avvikelser mejlas till Lin samma dag",
          detail:
            "Tio minuter. Lin får det hon bad om redan i dag, och ingen kan säga att de inte visste var de skulle vända sig.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "ej",
                why: "Regeln löser det senaste fallet. Den säger inget om varför folk väntade, och därför inte om den kommer att följas.",
              },
            ],
            next: "G1.forankra",
            log: "Du skrev en regel om att mejla avvikelser till Lin.",
          }),
        },
      ],
    },
    {
      id: "G1.forankra",
      case: "G1",
      title: "Onsdag",
      mode: "ovning",
      setClock: 23820,
      hint: "Vilka ska använda det här, och vem beslutar?",
      pausable: true,
      body: (c) => [
        {
          text: "Onsdagens halvtimme utan möten. Du har bokat ett av de små rummen för att få vara ifred, men någon har lämnat en whiteboardpenna utan lock på bordet, och rummet luktar sprit.",
        },
        ...(c.knows("du", "g1_monster")
          ? [
              {
                kind: "tanke" as const,
                text: "Alla tre gångerna fanns det någon som hade sett felet. Ingen av dem var med på måndagsmötet när det var dags. Två av gångerna var det någon på kvällsskiftet.",
              },
            ]
          : []),
        { text: "Du har ett utkast i huvudet, och halva på en lapp. Fredag är om två dagar." },
        ...(c.flag("ps1_beslut") === "rosten"
          ? [
              {
                who: "samira",
                text: "”Jag har skrivit ner vad som hade hjälpt mig i oktober. Tre punkter. Om det är till någon nytta.”",
              },
            ]
          : []),
        ...(c.flag("ps1_beslut") === "rosten"
          ? [{ text: "Hon lägger papperet på bordet och drar tillbaka handen, som om det var varmt." }]
          : []),
        ...(c.flag("ps1_beslut") === "tystnaden"
          ? [
              {
                text: "Samira säger att hon inte har något att tillägga. Hon säger det lite för fort, och hon tittar på skärmen medan hon säger det.",
              },
            ]
          : []),
        ...(c.flag("pe1_beslut") === "dela"
          ? [
              {
                who: "erik",
                text: "”Jag har redan en kontroll i koden som varnar om en månad kommer in två gånger. Den kan vara en del av det här.”",
              },
            ]
          : []),
        ...(c.flag("pe1_beslut") === "grind"
          ? [
              {
                text: "Erik sitter med armarna i kors. Han har inte sagt något om källdatan sedan i oktober. När du nämner rutinen säger han att han har en leverans i morgon.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "tillsammans",
          label:
            "Bjud in Samira, Erik och Nils från kvällsskiftet till en halvtimme, och visa Lin förslaget innan fredag",
          detail:
            "Två timmars samlad arbetstid mitt i veckan. Erik tycker att det är onödigt, Nils måste komma in tidigare, och det blir svårare att hålla förslaget kort.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [
              { t: "learn", who: ["du"], fact: "g1_kvall" },
              { t: "trust", who: "erik", d: -1, why: "Han tycker att mötet tar tid från leveransen." },
              { t: "trust", who: "samira", d: 1, why: "Hon fick vara med och forma det som gällde henne." },
              { t: "set", k: "g1_tillsammans", v: true },
            ],
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "visat",
                why: "De som ska använda rutinen var med och formade den, också kvällsskiftet. Lin, som beslutar, såg den i tid. Det kostade tid och lite av Eriks tålamod.",
              },
            ],
            next: "G1.form",
            log: "Du tog fram förslaget med Samira, Erik och Nils och visade Lin.",
          }),
        },
        {
          id: "remiss",
          label: "Skriv förslaget själv och skicka det till alla för synpunkter",
          detail:
            "En timme av din tid och ingen annans. Alla får läsa och tycka till när det passar dem, också kvällsskiftet.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "delvis",
                why: "Alla får tycka till, men ingen får forma förslaget. Synpunkter på ett färdigt dokument blir ofta tystnad.",
              },
            ],
            next: "G1.form",
            log: "Du skickade förslaget på remiss.",
          }),
        },
        {
          id: "lin",
          label: "Skicka ditt utkast till Lin och be henne besluta direkt",
          detail:
            "Tio minuter. Hon bad om det, hon beslutar, och gruppen slipper ett möte till en vecka när alla har fullt.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "ej",
                why: "Lin kan besluta, men de som ska använda rutinen har inte varit med. Ett beslut går att fatta på tio minuter; att det följs går inte att besluta.",
              },
            ],
            next: "G1.form",
            log: "Du bad Lin besluta direkt.",
          }),
        },
      ],
    },
    {
      id: "G1.form",
      case: "G1",
      title: "Fredag",
      mode: "ovning",
      setClock: 26520,
      hint: "Vad behöver den som är osäker, klockan åtta en kväll?",
      pausable: true,
      body: (c) => [
        ...(c.is("g1_tillsammans")
          ? [
              {
                text: "Mötet i onsdags drog över med tio minuter. Erik gick först. Nils stannade kvar och hjälpte dig ställa tillbaka stolarna, och sa en sak till i dörren.",
              },
            ]
          : []),
        ...(c.is("g1_tillsammans")
          ? [
              {
                who: "nils",
                text: "”Jag är aldrig med på måndagsmötet. Om det bara finns där når det inte mig.”",
              },
            ]
          : []),
        {
          text: "Lin har tio minuter för förslaget. Hon sitter med benen i kors och ett block i knät. Överst på blocket står ”rutin?”, med frågetecken, och under det något som är överstruket.",
        },
        { who: "lin", text: "”Kort. Vad är det du föreslår?”" },
      ],
      choices: [
        {
          id: "formular",
          label: "Ett avvikelseformulär i kvalitetssystemet, med fält för vad, när, var och trolig orsak",
          detail:
            "Tolv fält, och allt hamnar på ett ställe där det går att följa upp och räkna på. Revisorerna kommer att gilla det. Det tar några minuter att fylla i.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g1_rutin", v: "tung" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "ej",
                why: "Ett formulär med tolv fält är byggt för det som redan är säkert. Den som är osäker, som Samira var, skriver inte i det.",
              },
            ],
            next: "G1.senare",
            log: "Du föreslog ett avvikelseformulär.",
          }),
        },
        {
          id: "punkt",
          label:
            "En fast fråga först på måndagsmötet och en delad lista för det man är osäker på, som Lin går igenom varje fredag",
          detail:
            "Fem minuter i veckan för Lin, varje vecka. Listan kan bli full av saker som inte är något, och någon måste hålla i frågan på mötet.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g1_rutin", v: "enkel" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "visat",
                why: "Rutinen är kort, når också den som inte är på mötet och har en bestämd uppföljning varje fredag. Den passar hur gruppen redan arbetar.",
              },
            ],
            next: "G1.senare",
            log: "Du föreslog en fast fråga på måndagsmötet och en delad lista som Lin går igenom varje fredag.",
          }),
        },
        {
          id: "princip",
          label: "En mening i gruppens riktlinjer om att alla ska säga ifrån när något inte stämmer",
          detail:
            "Ingen extra administration. Det sätter en norm som gäller i alla lägen, och det går att hänvisa till när någon har tigit.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g1_rutin", v: "princip" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "ej",
                why: "Ingen kan vara emot meningen, men den säger inte hur, när eller till vem. Den ändrar inget i vardagen.",
              },
            ],
            next: "G1.senare",
            log: "Du föreslog en mening om att säga ifrån i riktlinjerna.",
          }),
        },
      ],
    },
    {
      id: "G1.senare",
      case: "G1",
      title: "Onsdag kväll, tre veckor senare",
      mode: "ovning",
      setClock: 54495,
      perspective: "nils",
      body: (c) => [
        {
          text: "Nils sitter ensam kvar på kontoret. Lysrören över de tomma platserna har släckts av rörelsevakten, så det är bara hans skrivbord som är ljust, som en ö. Städaren har redan varit förbi och ställt papperskorgarna upp och ner.",
        },
        {
          text: "Siffrorna för november ser konstiga ut. Samma kund finns två gånger, med olika kundnummer, och den ena raden har en adress han inte känner igen. Det kan vara en ny filial. Det kan vara ett fel. Han vet inte vilket, och det finns ingen att fråga.",
        },
        ...(c.flag("g1_rutin") === "enkel"
          ? [
              {
                kind: "tanke" as const,
                text: "Han öppnar den delade listan och skriver: ”Kanske dubbletter i novemberexporten. Osäker. /Nils.” Det tar en minut. Han ser att någon annan skrivit något liknande i förra veckan, och att Lin har svarat: ”Bra. Kollat, var inget.” På fredagen tar Lin upp hans rad, och felet rättas innan rapporten går ut.",
              },
            ]
          : []),
        ...(c.flag("g1_rutin") === "tung"
          ? [
              {
                kind: "tanke" as const,
                text: "Han öppnar formuläret. Fält tre frågar efter ”trolig orsak”, och det är obligatoriskt. Han vet inte orsaken; det är därför han undrar. Han stänger det och tänker att han tar det på måndag. På måndag har han glömt det.",
              },
            ]
          : []),
        ...(c.flag("g1_rutin") === "princip"
          ? [
              {
                kind: "tanke" as const,
                text: "Han vet att man ska säga ifrån. Det står i riktlinjerna, han läste dem när han började. Han vet inte till vem, klockan kvart över åtta en onsdag, om något han inte är säker på. Han skriver en lapp till sig själv och sätter den på skärmen.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "vidare",
          label: "Tillbaka till dig själv",
          resolve: () => ({ next: "G1.slut" }),
        },
      ],
    },
    {
      id: "G1.slut",
      case: "G1",
      title: "Efteråt",
      mode: "ovning",
      cards: ["jamforelse_snabbt_forankrat"],
      body: () => [
        {
          kind: "efterord" as const,
          text: "Den här gången ändrade du inte vad en person gjorde, utan vägen som alla kan använda. Det var nästa skift som visade om den fungerade, en kväll när du inte var där.",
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

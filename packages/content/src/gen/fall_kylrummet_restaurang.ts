// Genererad från packages/content/fall/kylrummet-restaurang.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_kylrummet_restaurang: FallFil = {
  info: {
    id: "G5",
    title: "Kylrummet på restaurangen",
    arena: "naringsliv",
    ansvar: "samordnare",
    uppdrag: "Du är köksmästare. Kylrummet var för varmt i natt, och ägaren Daniel vill ha en ny rutin.",
  },
  quest: undefined,
  facts: {
    g5_logg:
      "Kylrummet har inte haft fel temperatur på åtta år. I natt var det strömavbrott i hela kvarteret i fyra timmar.",
    g5_berord: "Hanna stängde som vanligt och kylrummet höll rätt temperatur när hon gick.",
    g5_dok:
      "Underlag: Egenkontrollprogrammet, kyla | Kylrummet: högst +4 °C. ¶ Temperaturen läses av vid öppning och vid stängning och skrivs i pärmen vid kylrummet. ¶ Vid för hög temperatur: kassera känsliga varor och meddela köksmästaren. ¶ Programmet ses över en gång om året, eller när något har hänt.",
  },
  characters: {
    daniel: {
      id: "daniel",
      name: "Daniel Ek",
      role: "ägare av restaurangen",
      mandate: "Beslutar om rutiner i köket.",
    },
    hanna_k: {
      id: "hanna_k",
      name: "Hanna Kovač",
      role: "kock, stängde köket i går",
      mandate: "Stänger köket tre kvällar i veckan.",
    },
  },
  start: false,
  offer: {
    id: "o-G5",
    scene: "G5.start",
    kind: "prov",
    skill: "F3",
    crits: ["U1", "U2", "U3"],
    label: "Nytt prov: Kylrummet på restaurangen",
  },
  scenes: [
    {
      id: "G5.start",
      case: "G5",
      title: "Kylrummet",
      mode: "prov",
      setClock: 1890,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "g5_dok" }],
      body: (c) => [
        {
          text: "Det första du känner när du öppnar bakdörren är lukten. Inte stark, men fel: sötaktig, som mjölk som stått framme. Kylrummets dörr står på glänt, och på golvet utanför står fyra svarta sopsäckar och en back med fiskfiléer som någon har ställt åt sidan, som om de kanske kunde räddas.",
        },
        {
          text: "Termometern på dörren visar tolv grader. Varor för åtta tusen kronor fick slängas, och lunchen i dag är bokad för ett konferenssällskap på trettio personer.",
        },
        { text: "Daniel står i köket i kostym, på väg till banken. Han har inte tagit av sig rocken." },
        {
          who: "daniel",
          text: "”Åtta tusen.” Han säger siffran som om den smakade illa. ”Det här får inte hända igen. Jag vill att du tar fram en ny rutin. Redan i dag, om det går.”",
        },
        { who: "daniel", text: "”Och jag vill veta vem som stängde.”" },
        {
          text: "Han tittar på klockan och går innan du har svarat. Genom fönstret ser du honom stanna vid bilen och ringa någon.",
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
          id: "bara_fraga",
          label: "Ring Hanna och fråga vad som hände när hon stängde",
          detail:
            "En kvart. Hon vet hur det såg ut i går kväll, och det är bättre att hon hör det från dig än från Daniel.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "learn", who: ["du"], fact: "g5_berord" }],
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "delvis",
                why: "Du vet vad som hände den här gången, men inte om det har hänt förut.",
              },
            ],
            next: "G5.val",
            log: "Du frågade Hanna vad som hände.",
          }),
        },
        {
          id: "regel_nu",
          label: "Skriv en ny regel för alla redan i dag, så att Daniel har den när han kommer tillbaka",
          detail:
            "En halvtimme. Daniel får det han bad om, och personalen ser redan i kväll att det tas på allvar.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "ej",
                why: "Du skrev en regel innan du visste om det hänt förut. Det är det som avgör hur stor ändringen behöver vara.",
              },
            ],
            next: "G5.val",
            log: "Du skrev en ny regel direkt.",
          }),
        },
        {
          id: "engang",
          label:
            "Lugna Daniel: kylrummet har fungerat i flera år, och du läser av temperaturen själv i kväll och i morgon",
          detail:
            "Ingen tid nu, och du lugnar en ägare som är upprörd en morgon när du behöver köket för lunchen. Två extra avläsningar visar om det är stabilt.",
          resolve: () => ({
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "ej",
                why: "Det kan vara en engångsgrej, men du vet inte. Två nya avläsningar säger hur det är nu, inte varför det hände. Loggen finns och tar en timme att gå igenom.",
              },
            ],
            next: "G5.val",
            log: "Du lugnade Daniel och lovade att läsa av temperaturen själv.",
          }),
        },
        {
          id: "kolla",
          label: "Gå igenom temperaturloggen och avvikelserna för det senaste året, och ring Hanna",
          detail:
            "En timme, mitt i förberedelserna för trettio personers lunch. Daniel får inget besked förrän i eftermiddag.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            effects: [
              { t: "learn", who: ["du"], fact: "g5_logg" },
              { t: "learn", who: ["du"], fact: "g5_berord" },
            ],
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "visat",
                why: "Du tog reda på om det hänt förut innan du föreslog något. Det är det som avgör om det behövs en tillfällig åtgärd eller en ny rutin.",
              },
            ],
            next: "G5.val",
            log: "Du gick igenom loggen och frågade Hanna.",
          }),
        },
      ],
    },
    {
      id: "G5.val",
      case: "G5",
      title: "Vad som ska gälla",
      mode: "prov",
      avgor:
        "Det har inte hänt på åtta år och orsaken låg utanför köket. Då räcker en tillfällig åtgärd med slutdatum, och en ny rutin för något som hänt en gång följs sällan.",
      body: (c) => [
        ...(c.knows("du", "g5_berord")
          ? [
              {
                text: "Hanna svarar på andra signalen. Hon låter som om hon har sovit dåligt, eller inte alls.",
              },
            ]
          : []),
        ...(c.knows("du", "g5_berord")
          ? [
              {
                who: "hanna_k",
                text: "”Det var tre grader när jag gick. Jag kollade. Jag skrev det i pärmen.” En paus. ”Har Daniel sagt något?”",
              },
            ]
          : []),
        ...(c.knows("du", "g5_logg")
          ? [
              {
                kind: "tanke" as const,
                text: "Pärmen vid kylrummet går åtta år tillbaka, i olika handstilar. Kylrummet har aldrig haft fel temperatur tidigare. I natt var det strömavbrott i hela kvarteret i fyra timmar; det står i ett sms från elbolaget som du inte hade läst.",
              },
            ]
          : []),
        {
          text: "Daniel kommer tillbaka strax efter tolv. Han står kvar i dörren till kylrummet med temperaturpärmen under armen och vill ha ett förslag.",
        },
      ],
      choices: [
        {
          id: "tung",
          label: "Skriv en utförlig rutin för hela kylkedjan och be Daniel besluta den",
          detail:
            "En dag av din tid. Den täcker allt från leverans till servering och klarar en inspektion från kommunen. Daniel ser att du tar det på allvar.",
          minutes: 10,
          when: (c) => c.knows("du", "g5_logg"),
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g5_val", v: "tung" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "ej",
                why: "En utförlig rutin direkt, för en engångshändelse, är tung att följa och har ingen uppföljning.",
              },
            ],
            next: "G5.med",
            log: "Du föreslog: skriv en utförlig rutin för hela kylkedjan och be Daniel besluta den.",
          }),
        },
        {
          id: "tung_ovetande",
          label: "Skriv en utförlig rutin för hela kylkedjan och be Daniel besluta den",
          detail:
            "En dag av din tid. Den täcker allt från leverans till servering och klarar en inspektion från kommunen. Daniel ser att du tar det på allvar.",
          minutes: 10,
          when: (c) => !c.knows("du", "g5_logg"),
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g5_val", v: "tung" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "ej",
                why: "En utförlig rutin utan att veta om det hänt förut är tung och saknar uppföljning.",
              },
            ],
            next: "G5.med",
            log: "Du föreslog: skriv en utförlig rutin för hela kylkedjan och be Daniel besluta den.",
          }),
        },
        {
          id: "tillfallig",
          label:
            "Från i dag ett temperaturlarm som skickar sms och en kontroll vid stängning, som tas bort om en månad om inget mer händer",
          detail:
            "Ett lånat larm och fem minuter per dag. Det kan se litet ut för en ägare som just slängt åtta tusen kronor.",
          minutes: 10,
          when: (c) => c.knows("du", "g5_logg"),
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g5_val", v: "tillfallig" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "visat",
                why: "Det har inte hänt på åtta år och orsaken låg utanför. En enkel tillfällig åtgärd med ett slutdatum räcker, och den följs upp.",
              },
            ],
            next: "G5.med",
            log: "Du föreslog: en tillfällig åtgärd från i dag: ett temperaturlarm som skickar sms och en kontroll vid stängning, som tas bort om en månad om inget mer händer.",
          }),
        },
        {
          id: "tillfallig_ovetande",
          label:
            "Från i dag ett temperaturlarm som skickar sms och en kontroll vid stängning, som tas bort om en månad om inget mer händer",
          detail:
            "Ett lånat larm och fem minuter per dag. Det kan se litet ut för en ägare som just slängt åtta tusen kronor.",
          minutes: 10,
          when: (c) => !c.knows("du", "g5_logg"),
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g5_val", v: "tillfallig" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "delvis",
                why: "Förslaget kan passa, men du visste inte om det hänt förut. Det är det som avgör om en tillfällig åtgärd räcker.",
              },
            ],
            next: "G5.med",
            log: "Du föreslog: en tillfällig åtgärd från i dag: ett temperaturlarm som skickar sms och en kontroll vid stängning, som tas bort om en månad om inget mer händer.",
          }),
        },
        {
          id: "rutin",
          label:
            "Ta fram en ny rutin för stängningen tillsammans med dem som stänger, under tre veckor, och följ upp efter en månad",
          detail:
            "Tre veckor och två möten med personal som redan jobbar sent. Det blir grundligt, och alla är med.",
          minutes: 10,
          when: (c) => c.knows("du", "g5_logg"),
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g5_val", v: "rutin" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "delvis",
                why: "Tre veckors arbete och en ny rutin för något som hänt en gång. Rutiner för sådant som sällan händer följs sällan.",
              },
            ],
            next: "G5.med",
            log: "Du föreslog: ta fram en ny rutin för momentet tillsammans med dem som gör det, under tre veckor, och följ upp efter en månad.",
          }),
        },
        {
          id: "rutin_ovetande",
          label:
            "Ta fram en ny rutin för stängningen tillsammans med dem som stänger, under tre veckor, och följ upp efter en månad",
          detail:
            "Tre veckor och två möten med personal som redan jobbar sent. Det blir grundligt, och alla är med.",
          minutes: 10,
          when: (c) => !c.knows("du", "g5_logg"),
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g5_val", v: "rutin" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "delvis",
                why: "Förslaget kan passa, men du visste inte om det hänt förut. Det är det som avgör om en tillfällig åtgärd räcker.",
              },
            ],
            next: "G5.med",
            log: "Du föreslog: ta fram en ny rutin för momentet tillsammans med dem som gör det, under tre veckor, och följ upp efter en månad.",
          }),
        },
      ],
    },
    {
      id: "G5.med",
      case: "G5",
      title: "Vem som är med",
      mode: "prov",
      body: () => [
        {
          text: "Daniel nickar långsamt. Han har ställt ifrån sig pärmen på diskbänken, bredvid en hög med nydiskade kastruller. Innan något gäller ska det bestämmas vilka som ska vara med.",
        },
      ],
      choices: [
        {
          id: "chefen",
          label: "Låt Daniel besluta direkt",
          detail:
            "Han äger restaurangen och vill ha det gjort i dag. Ingen behöver hålla ett möte en tisdag med full bokning.",
          resolve: () => ({
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "delvis",
                why: "Daniel kan besluta, men de som ska följa det har inte varit med.",
              },
            ],
            next: "G5.slut",
            log: "Du lät Daniel besluta direkt.",
          }),
        },
        {
          id: "sjalv",
          label: "Sätt igång själv redan i kväll",
          detail:
            "Snabbast. Du är köksmästare, du vet vad som behövs, och Daniel har sagt att han vill att det händer något.",
          resolve: () => ({
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "ej",
                why: "Du har inget mandat att besluta, och de som berörs har inte varit med.",
              },
            ],
            next: "G5.slut",
            log: "Du satte igång själv.",
          }),
        },
        {
          id: "stam_av",
          label: "Stäm av förslaget med Hanna och de andra som stänger, och låt Daniel besluta i morgon",
          detail:
            "En halvtimme till, och Daniel får vänta en dag. Hanna är fortfarande skakad och vet inte om hon får skulden.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "visat",
                why: "De som ska följa det fick säga sitt, och Daniel, som beslutar, fick förslaget med deras synpunkter.",
              },
            ],
            next: "G5.slut",
            log: "Du stämde av med Hanna och de andra och lät Daniel besluta.",
          }),
        },
      ],
    },
    {
      id: "G5.slut",
      case: "G5",
      title: "En månad senare",
      mode: "prov",
      cards: ["jamforelse_snabbt_forankrat", "kalla_rutiner"],
      body: (c) => [
        ...(c.flag("g5_val") === "tillfallig"
          ? [
              {
                text: "Det lånade larmet har inte gått en enda gång. Efter en månad tas det bort, och ingen har behövt lära sig något nytt. Hanna stänger tre kvällar i veckan, som förut.",
              },
            ]
          : []),
        ...(!(c.flag("g5_val") === "tillfallig")
          ? [
              {
                text: "Det har inte hänt något mer, men den nya rutinen tar tid varje kväll och följs allt mindre. Pärmen vid kylrummet har några tomma rader.",
              },
            ]
          : []),
        ...(c.flag("g5_val") === "tillfallig"
          ? [
              {
                text: "På personalmötet säger Daniel att det var hans kylrum och hans larm som saknades, inte någons stängning. Hanna tittar upp från sin telefon för första gången under mötet.",
              },
            ]
          : []),
        ...(!(c.flag("g5_val") === "tillfallig")
          ? [
              {
                text: "Daniel frågar fortfarande ibland, i förbifarten, vem det var som stängde den kvällen.",
              },
            ]
          : []),
        {
          kind: "efterord" as const,
          text: "Samma förslag kan vara rätt i ett läge och för litet eller för stort i ett annat. Det som avgjorde här var om det hade hänt förut.",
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

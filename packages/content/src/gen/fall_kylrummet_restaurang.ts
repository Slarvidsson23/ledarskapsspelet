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
        { text: "Kylrummet höll tolv grader i morse. Varor för åtta tusen kronor fick slängas." },
        { who: "daniel", text: "”Det här får inte hända igen. Kan du ta fram en ny rutin redan i dag?”" },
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
          id: "regel_nu",
          label: "Skriv en ny regel för alla redan i dag",
          detail: "Kostar en halvtimme.",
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
          id: "kolla",
          label:
            "Titta i temperaturloggen och avvikelserna för det senaste året, och fråga Hanna vad som hände",
          detail: "Kostar en timme. Daniel vill gärna ha något beslutat i dag.",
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
        {
          id: "bara_fraga",
          label: "Fråga Hanna vad som hände",
          detail: "Kostar en kvart.",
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
          id: "engang",
          label: "Säg att det nog var en engångsgrej",
          detail: "Kostar ingenting.",
          resolve: () => ({
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "ej",
                why: "Det kan vara sant, men du vet inte. Loggen finns och tar en timme att gå igenom.",
              },
            ],
            next: "G5.val",
            log: "Du sa att det nog var en engångsgrej.",
          }),
        },
      ],
    },
    {
      id: "G5.val",
      case: "G5",
      title: "Vad som ska gälla",
      mode: "prov",
      body: (c) => [
        ...(c.knows("du", "g5_berord")
          ? [{ who: "hanna_k", text: "”Det var tre grader när jag gick. Jag kollade.”" }]
          : []),
        ...(c.knows("du", "g5_logg")
          ? [
              {
                kind: "tanke" as const,
                text: "Kylrummet har inte haft fel temperatur på åtta år. I natt var det strömavbrott i hela kvarteret i fyra timmar.",
              },
            ]
          : []),
        {
          text: "Daniel står kvar i dörren till kylrummet med temperaturpärmen under armen. Han vill ha ett förslag.",
        },
      ],
      choices: [
        {
          id: "tillfallig",
          label:
            "En tillfällig åtgärd från i dag: ett temperaturlarm som skickar sms och en kontroll vid stängning, som tas bort om en månad om inget mer händer",
          detail: "Kostar ett lånat larm och fem minuter per dag.",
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
            "En tillfällig åtgärd från i dag: ett temperaturlarm som skickar sms och en kontroll vid stängning, som tas bort om en månad om inget mer händer",
          detail: "Kostar ett lånat larm och fem minuter per dag.",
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
            "Ta fram en ny rutin för momentet tillsammans med dem som gör det, under tre veckor, och följ upp efter en månad",
          detail: "Kostar tre veckor och två möten.",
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
            "Ta fram en ny rutin för momentet tillsammans med dem som gör det, under tre veckor, och följ upp efter en månad",
          detail: "Kostar tre veckor och två möten.",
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
        {
          id: "tung",
          label: "Skriv en utförlig rutin för hela kylkedjan och be Daniel besluta den",
          detail: "Kostar en dag av din tid.",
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
          detail: "Kostar en dag av din tid.",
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
      ],
    },
    {
      id: "G5.med",
      case: "G5",
      title: "Vem som är med",
      mode: "prov",
      body: () => [{ text: "Innan det gäller ska det bestämmas vilka som ska vara med." }],
      choices: [
        {
          id: "stam_av",
          label: "Stäm av förslaget med Hanna och de andra som berörs, och låt Daniel besluta",
          detail: "Kostar en halvtimme till.",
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
        {
          id: "chefen",
          label: "Låt Daniel besluta direkt",
          detail: "Kostar ingenting.",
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
          label: "Sätt igång själv. Det är bråttom.",
          detail: "Snabbast. Det är bråttom, och du vet vad som behövs.",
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
                text: "Det lånade larmet har inte gått en enda gång. Efter en månad tas det bort, och ingen har behövt lära sig något nytt.",
              },
            ]
          : []),
        ...(!(c.flag("g5_val") === "tillfallig")
          ? [
              {
                text: "Det har inte hänt något mer, men den nya rutinen tar tid varje kväll och följs allt mindre.",
              },
            ]
          : []),
        {
          kind: "tanke" as const,
          text: "Provet är slut. Samma förslag kan vara rätt i ett läge och för litet eller för stort i ett annat. Det som avgjorde här var om det hade hänt förut.",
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

// Genererad från packages/content/fall/kylrummet-skolkoket.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_kylrummet_skolkoket: FallFil = {
  info: {
    id: "G6",
    title: "Kylrummet i skolköket",
    arena: "offentlig",
    ansvar: "samordnare",
    uppdrag:
      "Du är kock i skolköket. Kylrummet var för varmt i morse, och kostchefen Malin vill ha en ny rutin.",
  },
  quest: undefined,
  facts: {
    g6_logg:
      "Kylrummet har haft för hög temperatur fyra gånger i år. Alla gånger efter fredagsstädningen, när dörren ställs upp för att mattorna ska torka.",
    g6_berord:
      "Yusuf ställde upp dörren under fredagsstädningen, som han har lärt sig av den han tog över efter.",
    g6_dok:
      "Underlag: Egenkontrollprogrammet, kyla | Kylrummet: högst +4 °C. ¶ Temperaturen läses av vid öppning och vid stängning och skrivs i loggboken i dörrfickan. ¶ Vid för hög temperatur: kassera känsliga varor och meddela kostchefen. ¶ Programmet ses över en gång om året, eller när något har hänt.",
  },
  characters: {
    malin: {
      id: "malin",
      name: "Malin Sjöberg",
      role: "kostchef i kommunen",
      mandate: "Beslutar om rutiner i skolköken.",
    },
    yusuf: {
      id: "yusuf",
      name: "Yusuf Ali",
      role: "köksbiträde, städade kylrummet i fredags",
      mandate: "Städar kylrummet varje fredag efter lunch.",
    },
  },
  start: false,
  offer: {
    id: "o-G6",
    scene: "G6.start",
    kind: "prov",
    skill: "F3",
    crits: ["U1", "U2", "U3"],
    label: "Nytt prov: Kylrummet i skolköket",
  },
  scenes: [
    {
      id: "G6.start",
      case: "G6",
      title: "Kylrummet",
      mode: "prov",
      setClock: 405,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "g6_dok" }],
      body: (c) => [
        { text: "Kylrummet höll elva grader i morse. Varor för sex tusen kronor fick slängas." },
        { who: "malin", text: "”Det här får inte hända igen. Kan du ta fram en ny rutin redan i dag?”" },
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
            next: "G6.val",
            log: "Du skrev en ny regel direkt.",
          }),
        },
        {
          id: "kolla",
          label:
            "Titta i temperaturloggen och avvikelserna för det senaste året, och fråga Yusuf vad som hände",
          detail: "Kostar en timme. Malin vill gärna ha något beslutat i dag.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            effects: [
              { t: "learn", who: ["du"], fact: "g6_logg" },
              { t: "learn", who: ["du"], fact: "g6_berord" },
            ],
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "visat",
                why: "Du tog reda på om det hänt förut innan du föreslog något. Det är det som avgör om det behövs en tillfällig åtgärd eller en ny rutin.",
              },
            ],
            next: "G6.val",
            log: "Du gick igenom loggen och frågade Yusuf.",
          }),
        },
        {
          id: "bara_fraga",
          label: "Fråga Yusuf vad som hände",
          detail: "Kostar en kvart.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "learn", who: ["du"], fact: "g6_berord" }],
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "delvis",
                why: "Du vet vad som hände den här gången, men inte om det har hänt förut.",
              },
            ],
            next: "G6.val",
            log: "Du frågade Yusuf vad som hände.",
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
            next: "G6.val",
            log: "Du sa att det nog var en engångsgrej.",
          }),
        },
      ],
    },
    {
      id: "G6.val",
      case: "G6",
      title: "Vad som ska gälla",
      mode: "prov",
      body: (c) => [
        ...(c.knows("du", "g6_berord")
          ? [
              {
                who: "yusuf",
                text: "”Vi ställer alltid upp dörren när mattorna torkar. Det har man alltid gjort.”",
              },
            ]
          : []),
        ...(c.knows("du", "g6_logg")
          ? [
              {
                kind: "tanke" as const,
                text: "Kylrummet har haft för hög temperatur fyra gånger i år. Alla gånger efter fredagsstädningen, när dörren ställs upp för att mattorna ska torka.",
              },
            ]
          : []),
        { text: "Malin vill ha ett förslag." },
      ],
      choices: [
        {
          id: "tillfallig",
          label:
            "En tillfällig åtgärd från i dag: ett temperaturlarm som skickar sms och en kontroll vid stängning, som tas bort om en månad om inget mer händer",
          detail: "Kostar ett lånat larm och fem minuter per dag.",
          minutes: 10,
          when: (c) => c.knows("du", "g6_logg"),
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g6_val", v: "tillfallig" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "delvis",
                why: "Den tillfälliga åtgärden hjälper nu, men det har hänt fyra gånger, alltid vid samma moment. Den tas bort innan orsaken är åtgärdad.",
              },
            ],
            next: "G6.med",
            log: "Du föreslog: en tillfällig åtgärd från i dag: ett temperaturlarm som skickar sms och en kontroll vid stängning, som tas bort om en månad om inget mer händer.",
          }),
        },
        {
          id: "tillfallig_ovetande",
          label:
            "En tillfällig åtgärd från i dag: ett temperaturlarm som skickar sms och en kontroll vid stängning, som tas bort om en månad om inget mer händer",
          detail: "Kostar ett lånat larm och fem minuter per dag.",
          minutes: 10,
          when: (c) => !c.knows("du", "g6_logg"),
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g6_val", v: "tillfallig" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "delvis",
                why: "Förslaget kan passa, men du visste inte om det hänt förut. Det är det som avgör om en tillfällig åtgärd räcker.",
              },
            ],
            next: "G6.med",
            log: "Du föreslog: en tillfällig åtgärd från i dag: ett temperaturlarm som skickar sms och en kontroll vid stängning, som tas bort om en månad om inget mer händer.",
          }),
        },
        {
          id: "rutin",
          label:
            "Ta fram en ny rutin för momentet tillsammans med dem som gör det, under tre veckor, och följ upp efter en månad",
          detail: "Kostar tre veckor och två möten.",
          minutes: 10,
          when: (c) => c.knows("du", "g6_logg"),
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g6_val", v: "rutin" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "visat",
                why: "Det har hänt fyra gånger vid samma moment. En rutin som tas fram med dem som gör momentet, och följs upp, ändrar det som återkommer.",
              },
            ],
            next: "G6.med",
            log: "Du föreslog: ta fram en ny rutin för momentet tillsammans med dem som gör det, under tre veckor, och följ upp efter en månad.",
          }),
        },
        {
          id: "rutin_ovetande",
          label:
            "Ta fram en ny rutin för momentet tillsammans med dem som gör det, under tre veckor, och följ upp efter en månad",
          detail: "Kostar tre veckor och två möten.",
          minutes: 10,
          when: (c) => !c.knows("du", "g6_logg"),
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g6_val", v: "rutin" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "delvis",
                why: "Förslaget kan passa, men du visste inte om det hänt förut. Det är det som avgör om en tillfällig åtgärd räcker.",
              },
            ],
            next: "G6.med",
            log: "Du föreslog: ta fram en ny rutin för momentet tillsammans med dem som gör det, under tre veckor, och följ upp efter en månad.",
          }),
        },
        {
          id: "tung",
          label: "Skriv en utförlig rutin för hela kylkedjan och be Malin besluta den",
          detail: "Kostar en dag av din tid.",
          minutes: 10,
          when: (c) => c.knows("du", "g6_logg"),
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g6_val", v: "tung" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "ej",
                why: "En utförlig rutin skriven över huvudet på dem som gör momentet följs sällan, och den har ingen uppföljning.",
              },
            ],
            next: "G6.med",
            log: "Du föreslog: skriv en utförlig rutin för hela kylkedjan och be Malin besluta den.",
          }),
        },
        {
          id: "tung_ovetande",
          label: "Skriv en utförlig rutin för hela kylkedjan och be Malin besluta den",
          detail: "Kostar en dag av din tid.",
          minutes: 10,
          when: (c) => !c.knows("du", "g6_logg"),
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "g6_val", v: "tung" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "ej",
                why: "En utförlig rutin utan att veta om det hänt förut är tung och saknar uppföljning.",
              },
            ],
            next: "G6.med",
            log: "Du föreslog: skriv en utförlig rutin för hela kylkedjan och be Malin besluta den.",
          }),
        },
      ],
    },
    {
      id: "G6.med",
      case: "G6",
      title: "Vem som är med",
      mode: "prov",
      body: () => [{ text: "Innan det gäller ska det bestämmas vilka som ska vara med." }],
      choices: [
        {
          id: "stam_av",
          label: "Stäm av förslaget med Yusuf och de andra som berörs, och låt Malin besluta",
          detail: "Kostar en halvtimme till.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "visat",
                why: "De som ska följa det fick säga sitt, och Malin, som beslutar, fick förslaget med deras synpunkter.",
              },
            ],
            next: "G6.slut",
            log: "Du stämde av med Yusuf och de andra och lät Malin besluta.",
          }),
        },
        {
          id: "chefen",
          label: "Låt Malin besluta direkt",
          detail: "Kostar ingenting.",
          resolve: () => ({
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "delvis",
                why: "Malin kan besluta, men de som ska följa det har inte varit med.",
              },
            ],
            next: "G6.slut",
            log: "Du lät Malin besluta direkt.",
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
            next: "G6.slut",
            log: "Du satte igång själv.",
          }),
        },
      ],
    },
    {
      id: "G6.slut",
      case: "G6",
      title: "En månad senare",
      mode: "prov",
      cards: ["jamforelse_snabbt_forankrat", "kalla_rutiner"],
      body: (c) => [
        ...(c.flag("g6_val") === "rutin"
          ? [
              {
                text: "Rutinen för fredagsstädningen följs, och kylrummet har inte haft fel temperatur en enda måndag.",
              },
            ]
          : []),
        ...(!(c.flag("g6_val") === "rutin")
          ? [{ text: "Kylrummet har varit för varmt en måndag till under månaden." }]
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

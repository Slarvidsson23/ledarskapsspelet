// Genererad från packages/content/fall/natten.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_natten: FallFil = {
  info: {
    id: "G2",
    title: "Nattens läkemedel",
    arena: "offentlig",
    ansvar: "informell",
    karna: "rutin",
    uppdrag:
      "Du är sjuksköterska och ombud för patientsäkerhet. Enhetschefen Britt vill ha ett förslag på en rutin till nästa arbetsplatsträff.",
  },
  quest: undefined,
  facts: {
    g2_monster:
      "Fyra gånger den senaste månaden gavs en nattlig dos mer än en timme för sent. Alla fyra gånger var det natten mellan skiftbyten.",
    g2_natt: "Nattpersonalen är aldrig med på arbetsplatsträffarna.",
    g2_dok:
      "Underlag: Avvikelserapport från i natt | Dos ordinerad kl 22.00 gavs kl 23.30. Patienten opåverkad. ¶ Orsak enligt rapporten: ”Hög arbetsbelastning.” ¶ Rapporterad av: nattsjuksköterskan. ¶ Arbetsplatsträff: torsdag 13.00–14.30 i konferensrummet.",
  },
  characters: {
    britt: {
      id: "britt",
      name: "Britt Olsson",
      role: "enhetschef",
      mandate: "Beslutar om rutiner på avdelningen. Har arbetsplatsträff om tolv dagar.",
    },
    omar: {
      id: "omar",
      name: "Omar Nasser",
      role: "nattsjuksköterska",
      mandate: "Arbetar natt tre veckor av fyra. Har aldrig varit på en arbetsplatsträff.",
    },
  },
  start: false,
  offer: {
    id: "o-G2",
    scene: "G2.start",
    kind: "prov",
    skill: "F3",
    crits: ["U1", "U2", "U3"],
    label: "Nytt prov: Nattens läkemedel",
    karna: "rutin",
  },
  scenes: [
    {
      id: "G2.start",
      case: "G2",
      title: "Måndag morgon",
      mode: "prov",
      setClock: 490,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "g2_dok" }],
      body: (c) => [
        {
          text: "Morgonrapporten är över. Nattpersonalen har gått hem, och i expeditionen hänger deras koftor kvar på stolsryggarna som om de bara gått ut en stund. Någon har ställt en burk pepparkakor bredvid datorn med en lapp: ”Tack för i natt”.",
        },
        {
          text: "Britt kommer in med avvikelserapporten utskriven, vilket hon bara gör när hon vill att någon ska läsa den på riktigt. Hon lägger den framför dig och knackar två gånger med pekfingret på raden om klockslaget.",
        },
        {
          who: "britt",
          text: "”I natt gavs en dos en och en halv timme för sent. Igen.” Hon drar fram en stol men sätter sig inte. ”Patienten mår bra, det är inte det. Men jag vill ha något att visa på arbetsplatsträffen. Kan du ta fram ett förslag på en rutin?”",
        },
        { who: "britt", text: "”Du är ju ombud. Och du är bra på sånt här.”" },
        {
          text: "Hon säger det vänligt, och hon är redan på väg ut när hon säger det. I korridoren ringer en patientklocka.",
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
          id: "paminnelse",
          label: "Sätt upp en tydlig påminnelse i läkemedelsrummet om nattdoserna redan i dag",
          detail:
            "Fem minuter. Den syns för alla som går in, också nattpersonalen i kväll, och Britt ser att något har hänt direkt.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "ej",
                why: "Lappen svarar på det senaste fallet. Den säger inget om varför doserna blir sena, och därför inte om den hjälper.",
              },
            ],
            next: "G2.forslag",
            log: "Du satte upp en lapp i läkemedelsrummet.",
          }),
        },
        {
          id: "monster",
          label: "Gå igenom avvikelserna och journalerna för den senaste månaden",
          detail:
            "En eftermiddag, och den måste tas från något annat; du har två patienter som ska skrivas ut. Du får se mer än nattens händelse.",
          minutes: 240,
          resolve: () => ({
            minutes: 240,
            effects: [{ t: "learn", who: ["du"], fact: "g2_monster" }],
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "visat",
                why: "Du undersökte om det hänt förut och hittade mönstret: det händer natten mellan skiftbyten. Det är det rutinen ska ändra.",
              },
            ],
            next: "G2.forslag",
            log: "Du gick igenom månadens avvikelser.",
          }),
        },
        {
          id: "senaste",
          label: "Ring nattsjuksköterskan som jobbade i natt och fråga vad som hände",
          detail:
            "Tio minuter. Hon vet precis hur det var, och det är bättre att fråga medan hon minns. Hon har just somnat.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "delvis",
                why: "Du får veta vad som hände i natt, men inte om det har hänt förut eller när.",
              },
            ],
            next: "G2.forslag",
            log: "Du frågade om nattens dos.",
          }),
        },
      ],
    },
    {
      id: "G2.forslag",
      case: "G2",
      title: "Förslaget",
      mode: "prov",
      setClock: 15240,
      body: (c) => [
        {
          text: "Torsdag eftermiddag, i personalrummet. Mikrovågsugnen piper för någon som har glömt sin lunch i den. Du har en halvtimme och ett block.",
        },
        ...(c.knows("du", "g2_monster")
          ? [
              {
                kind: "tanke" as const,
                text: "Det är alltid natten mellan två skift. Ingen från natten är någonsin med på arbetsplatsträffarna; de har sovit i fem timmar när träffen börjar.",
              },
            ]
          : []),
        ...(c.knows("du", "g2_monster")
          ? [
              {
                text: "Omar sitter vid fönstret med en kopp te. Han har kommit in för att hämta sitt schema. Han jobbar natt tre veckor av fyra och har aldrig varit på en arbetsplatsträff.",
              },
            ]
          : []),
        {
          text: "Arbetsplatsträffen är på fredag nästa vecka. Britt har gett dig tio minuter på dagordningen.",
        },
      ],
      choices: [
        {
          id: "apt",
          label: "Lägg fram förslaget på arbetsplatsträffen och låt alla tycka till där",
          detail:
            "Inget extra arbete, och alla får chansen att påverka i samma rum. Britt beslutar på plats, så det blir av.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "delvis",
                why: "Alla på träffen kan tycka till, men nattpersonalen är aldrig där. De som ska använda rutinen är inte med.",
              },
              {
                skill: "F3",
                crit: "U3",
                level: "delvis",
                why: "Förslaget kan bli bra, men det finns ingen bestämd uppföljning.",
              },
            ],
            next: "G2.slut",
            log: "Du lade fram förslaget på arbetsplatsträffen.",
          }),
        },
        {
          id: "checklista",
          label: "Skriv en grundlig checklista för nattens läkemedel och be Britt besluta den",
          detail:
            "En timme av din tid. Den täcker allt som kan gå fel, och den går att granska vid en inspektion. Den blir lång.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "ej",
                why: "Britt kan besluta, men ingen från natten har varit med. Det är de som ska bocka av femton punkter klockan tre på natten.",
              },
              {
                skill: "F3",
                crit: "U3",
                level: "ej",
                why: "Femton punkter är för mycket för det som händer i ett enda moment, och det finns ingen uppföljning.",
              },
            ],
            next: "G2.slut",
            log: "Du skrev en checklista och bad Britt besluta den.",
          }),
        },
        {
          id: "natt_med",
          label:
            "Gör förslaget med Omar och en till från natten: en rad om nattdoserna i överlämningen 21.30, som Britt följer upp om en månad",
          detail:
            "Två nattpass med extra tid, och Britt måste godkänna övertid hon inte har budget för. Förslaget blir klart först dagen före träffen.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "learn", who: ["du"], fact: "g2_natt" }],
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "visat",
                why: "De som ska använda rutinen formade den, på en tid när de kunde vara med, och Britt såg den innan hon ska besluta.",
              },
              {
                skill: "F3",
                crit: "U3",
                level: "visat",
                why: "En rad i en överlämning som redan finns, vid den tid då felet uppstår, och en bestämd uppföljning om en månad.",
              },
            ],
            next: "G2.slut",
            log: "Du gjorde förslaget med nattpersonalen och visade Britt.",
          }),
        },
      ],
    },
    {
      id: "G2.slut",
      case: "G2",
      title: "En månad senare",
      mode: "prov",
      cards: ["kalla_rutiner", "jamforelse_snabbt_forankrat"],
      body: (c) => [
        ...(c.knows("du", "g2_natt")
          ? [
              {
                text: "Avvikelserapporten för månaden visar en sen nattdos i stället för fyra. I expeditionen sitter en lapp i Omars handstil vid datorn: ”21.30 – nattdoser? ✓”. Någon har ritat en liten sol bredvid.",
              },
            ]
          : []),
        ...(!c.knows("du", "g2_natt")
          ? [
              {
                text: "Avvikelserapporten för månaden ser ut ungefär som förra. Britt läser den utan att säga något och lägger den överst i högen.",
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

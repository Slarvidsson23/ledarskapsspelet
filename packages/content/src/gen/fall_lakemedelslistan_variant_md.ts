// Genererad från packages/content/fall/lakemedelslistan.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_lakemedelslistan_variant_md: FallFil = {
  info: {
    id: "V1",
    title: "Läkemedelslistan",
    arena: "offentlig",
    ansvar: "informell",
    karna: "skyddad-kalla",
    uppdrag: "Sara såg felet. Ulla kan stoppa att listan tas i bruk, i morgon klockan 07.",
  },
  quest: undefined,
  facts: {
    v1_felet: "Den nya listan visar dubbel dos för patienter som har sin medicin uppdelad på två tillfällen.",
    v1_grans: "Listan tas i bruk i morgon klockan 07.",
    v1_okant: "Ni vet inte hur många patienter som berörs.",
    v1_vill: "Sara vill att det framförs som något kvällslaget sett, inte hon själv.",
    v1_dok:
      "Underlag: Ny läkemedelslista, utdrag för rum 4 | Säng 2: Metoprolol 50 mg, kl. 08 och 20. Dygnsdos enligt listan: 200 mg. ¶ På pappersbladet: 50 mg morgon och 50 mg kväll, dygnsdos 100 mg. ¶ Säng 3: Furosemid 40 mg, kl. 08. Dygnsdos enligt listan: 40 mg. ¶ Listan tas i bruk onsdag kl. 07.00. Godkänns av avdelningschef Ulla Strand.",
  },
  characters: {
    sara: {
      id: "sara",
      name: "Sara Holm",
      role: "undersköterska, ny sedan två månader",
      mandate:
        "Såg felet i den nya listan. Hans har varit hennes handledare. Kan inte ändra något i systemet.",
    },
    hans: {
      id: "hans",
      name: "Hans Berg",
      role: "sjuksköterska",
      mandate:
        "Byggde den nya läkemedelslistan. På kurs till i morgon eftermiddag och svarar inte under passen.",
    },
    ulla: {
      id: "ulla",
      name: "Ulla Strand",
      role: "avdelningschef",
      mandate: "Godkänner att listan tas i bruk i morgon klockan 07. Kan skjuta upp det.",
    },
  },
  start: false,
  offer: {
    id: "o-V1",
    scene: "V1.start",
    kind: "prov",
    skill: "F1",
    crits: ["K1", "K2", "K3"],
    label: "Nytt prov: Läkemedelslistan",
    karna: "skyddad-kalla",
  },
  scenes: [
    {
      id: "V1.start",
      case: "V1",
      title: "Kvällspasset",
      mode: "prov",
      setClock: 2600,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v1_dok" }],
      body: (c) => [
        {
          text: "Du är sjuksköterska på en medicinavdelning och har kvällspasset. Klockan är tjugo över sju, och korridoren har den där tystnaden som kommer efter middagen, när de flesta besökare har gått och nattpersonalen ännu inte kommit.",
        },
        {
          text: "Expeditionen luktar handsprit och kallnat kaffe. På skärmen bredvid dig ligger den nya läkemedelslistan, den som ska ersätta pappersbladen i morgon bitti. Någon har satt en lapp på skärmkanten: ”Nya listan 07.00!” med tre utropstecken.",
        },
        {
          who: "sara",
          text: "”Har du en minut? Titta här. Alla som har sin medicin delad på morgon och kväll får hela dosen två gånger i den nya listan. Jag jämförde med pappersbladen för rum fyra.”",
        },
        {
          text: "Sara håller utskriften med båda händerna, som om den kunde blåsa bort. Hon har strukit under tre rader med blyerts, så lätt att det nästan inte syns.",
        },
        {
          who: "sara",
          text: "”Jag kan ha missförstått hur den räknar. Hans har gått igenom den med oss, och han är så noggrann.”",
        },
        {
          kind: "tanke" as const,
          text: "Ulla godkänner att listan tas i bruk i morgon klockan sju. Hans byggde den, och han är på kurs.",
        },
        ...(c.is("v1_fragad")
          ? [
              {
                who: "sara",
                text: "”Säg att kvällslaget har sett det. Inte att det är jag. Hans är min handledare.”",
              },
            ]
          : []),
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
          id: "fraga",
          label: "Fråga Sara hur hon vill att det förs fram",
          detail: "Två minuter av tiden ni har, och hon har redan sagt det viktigaste.",
          minutes: 2,
          when: (c) => !c.is("v1_fragad"),
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "set", k: "v1_fragad", v: true },
              { t: "learn", who: ["du"], fact: "v1_vill" },
            ],
            next: "V1.start",
            log: "Du frågade Sara hur hon vill att det förs fram.",
          }),
        },
        {
          id: "grupp",
          label:
            "Ring Ulla i kväll: ”Den nya listan visar dubbel dos för patienter med delad dosering. Vi vet inte hur många det gäller. Kan vi vänta med att ta den i bruk tills det är kollat? Kvällslaget har sett det.”",
          detail: "Den som beslutar får sakfrågan, och ingen pekas ut. Det är vagt om var det kommer ifrån.",
          minutes: 10,
          when: (c) => c.is("v1_fragad"),
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "v1_felet" },
              { t: "learn", who: ["du"], fact: "v1_okant" },
              { t: "set", k: "v1_vag", v: "grupp" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Ulla kan skjuta upp att listan tas i bruk. Du gick till henne, inte bara till den som byggde det som blivit fel.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Du sa vad ni vet, vad ni inte vet och vad du ber om, före i morgon klockan 07.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "visat",
                why: "Du förde fram det så som Sara bett om. Ulla får det hon behöver, och Sara står inte ensam.",
              },
            ],
            next: "V1.slut",
            log: "Du gick till Ulla, sa vad ni inte vet och bad henne vänta. Du sa att det kommit fram i kvällslaget.",
          }),
        },
        {
          id: "grupp_ofragad",
          label:
            "Ring Ulla i kväll: ”Den nya listan visar dubbel dos för patienter med delad dosering. Vi vet inte hur många det gäller. Kan vi vänta med att ta den i bruk tills det är kollat? Kvällslaget har sett det.”",
          detail: "Den som beslutar får sakfrågan, och ingen pekas ut. Det är vagt om var det kommer ifrån.",
          minutes: 10,
          when: (c) => !c.is("v1_fragad"),
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "v1_felet" },
              { t: "learn", who: ["du"], fact: "v1_okant" },
              { t: "set", k: "v1_vag", v: "grupp" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Ulla kan skjuta upp att listan tas i bruk. Du gick till henne.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Du sa vad ni vet, vad ni inte vet och vad du ber om, före i morgon klockan 07.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Att säga att det kommit fram i kvällslaget skyddar Sara, men du frågade inte hur hon ville ha det. Valet var ditt, inte hennes.",
              },
            ],
            next: "V1.slut",
            log: "Du gick till Ulla, sa vad ni inte vet och bad henne vänta. Du sa att det kommit fram i kvällslaget.",
          }),
        },
        {
          id: "namn",
          label:
            "Ring Ulla i kväll: ”Sara har hittat ett fel i Hans nya lista. Patienter med delad dos får dubbelt. Kan vi vänta?”",
          detail: "Ger henne äran, och den som beslutar vet vem som kan visa felet.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "v1_felet" },
              { t: "set", k: "v1_vag", v: "namn" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Ulla kan skjuta upp att listan tas i bruk. Du gick till rätt person.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "delvis",
                why: "Det kom fram i tid, men du sa inte vad ni inte vet.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "ej",
                why: "Sara står nu som den som hittat fel hos Hans. Det behövde Ulla inte veta för att kunna agera.",
              },
            ],
            next: "V1.slut",
            log: "Du sa till Ulla att Sara hittat felet.",
          }),
        },
        {
          id: "vagt",
          label: "Skriv till Ulla: ”Något verkar konstigt i den nya listan. Kan du titta?”",
          detail:
            "Kort, och ingen hamnar i skottlinjen. Om det finns något hittar den som beslutar det själv.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [{ t: "set", k: "v1_vag", v: "vagt" }],
            observe: [
              { skill: "F1", crit: "K1", level: "visat", why: "Ulla är rätt mottagare." },
              {
                skill: "F1",
                crit: "K2",
                level: "ej",
                why: "Utan vad som är fel och när det måste vara rättat kan Ulla inte se att det brådskar före i morgon klockan 07.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Ingen pekas ut, men det Sara såg kommer inte heller fram.",
              },
            ],
            next: "V1.slut",
            log: "Du sa till Ulla att något verkar fel.",
          }),
        },
        {
          id: "agare",
          label: "Sms:a Hans på kursen och be honom rätta listan",
          detail: "Den som skrev det kan rätta det bäst, och det är honom det angår först.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [{ t: "set", k: "v1_vag", v: "agare" }],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "delvis",
                why: "Hans kan rätta felet men inte stoppa att listan tas i bruk, och han är svår att nå.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "delvis",
                why: "Det är i tid om Hans svarar. Annars vet ingen som kan agera att det finns ett fel.",
              },
              { skill: "F1", crit: "K3", level: "visat", why: "Sara nämns inte." },
            ],
            next: "V1.slut",
            log: "Du skrev till Hans.",
          }),
        },
        {
          id: "vanta",
          label: "Ta upp det på avdelningsmötet på torsdag",
          detail: "Fler är på plats då, ni hinner titta mer, och ingen behöver gå bakom någon.",
          resolve: () => ({
            effects: [{ t: "set", k: "v1_vag", v: "vanta" }],
            observe: [
              { skill: "F1", crit: "K1", level: "delvis", why: "Där kan felet ses, men inte stoppas." },
              {
                skill: "F1",
                crit: "K2",
                level: "ej",
                why: "Tidsgränsen är i morgon klockan 07. Då har det redan hänt.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Sara pekas inte ut, men det hon såg ligger stilla.",
              },
            ],
            next: "V1.slut",
            log: "Du väntade.",
          }),
        },
      ],
    },
    {
      id: "V1.slut",
      case: "V1",
      title: "Morgonen efter",
      mode: "prov",
      setClock: 3315,
      cards: ["jamforelse_vanta_eskalera"],
      body: (c) => [
        ...(c.flag("v1_vag") === "grupp"
          ? [
              {
                text: "Ulla svarar efter tio minuter och skjuter upp listan ett dygn. På morgonen går du och Sara igenom den tillsammans med farmaceuten. Fyra patienter hade fått dubbel dos. Sara säger inget, men hon stannar kvar en stund efter rapporten.",
              },
            ]
          : []),
        ...(c.flag("v1_vag") === "namn"
          ? [
              {
                text: "Ulla skjuter upp listan. På torsdagen kommer Hans tillbaka från kursen och går direkt till Sara. Du hör inte vad de säger, men efteråt äter hon lunch i personalrummet på andra våningen i stället för med er.",
              },
            ]
          : []),
        ...(c.flag("v1_vag") === "vagt"
          ? [
              {
                text: "Listan tas i bruk klockan sju. Vid åttarundan stannar en kollega vid säng två i rum fyra och räknar tabletterna två gånger. Det blir en avvikelserapport, och ett samtal med Ulla som ingen vill ha.",
              },
            ]
          : []),
        ...(c.flag("v1_vag") === "agare"
          ? [
              {
                text: "Hans svarar klockan sex på morgonen, från hotellet. Han rättar listan innan den går i bruk, men ingen har sagt något till Ulla, och hon får höra det av en slump vid kaffet.",
              },
            ]
          : []),
        ...(c.flag("v1_vag") === "vanta"
          ? [
              {
                text: "Listan tas i bruk klockan sju. Vid åttarundan stannar en kollega vid säng två i rum fyra och räknar tabletterna två gånger. Det blir en avvikelserapport, och ett samtal med Ulla som ingen vill ha.",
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

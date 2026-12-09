// Genererad från packages/content/fall/betygslistan.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_betygslistan: FallFil = {
  info: {
    id: "X1",
    title: "Betygslistan",
    arena: "offentlig",
    ansvar: "informell",
    karna: "skyddad-kalla",
    uppdrag: "Nora såg felet. Rektor Maria fastställer betygen fredag klockan 12.",
  },
  quest: undefined,
  facts: {
    x1_felet: "Betygsunderlaget i matte ger F till elever som hade rätt att göra om ett prov de missat.",
    x1_fredag: "Rektor fastställer betygen fredag klockan 12.",
    x1_okant: "Ni vet inte hur många elever som berörs.",
    x1_nora_vill: "Nora vill att det framförs som något arbetslaget sett, inte hon.",
    x1_dok:
      "Underlag: Tidsplan för betygen, vårterminen | Lärarna lämnar betygsunderlag senast tisdag. ¶ Rektor fastställer betygen fredag kl 12. Efter det ändras betyg bara genom ett rättelsebeslut. ¶ Elever med giltig frånvaro vid prov har rätt att göra om provet innan betyget sätts. ¶ Underlaget i matematik: Gunnar Sund, ämnesansvarig.",
  },
  characters: {
    nora: {
      id: "nora",
      name: "Nora Ali",
      role: "lärare, nyexaminerad",
      mandate: "Såg felet i betygsunderlaget. Gunnar är hennes handledare. Kan inte ändra något i betygen.",
    },
    gunnar: {
      id: "gunnar",
      name: "Gunnar Sund",
      role: "arbetslagsledare",
      mandate: "Byggde betygsunderlaget. På studieresa till torsdag kväll och svarar sällan i telefon.",
    },
    maria: {
      id: "maria",
      name: "Maria Engström",
      role: "rektor",
      mandate: "Fastställer betygen i systemet fredag klockan 12. Kan skjuta upp det.",
    },
  },
  start: false,
  offer: {
    id: "o-X1",
    scene: "X1.start",
    kind: "prov",
    skill: "F1",
    crits: ["K1", "K2", "K3"],
    label: "Nytt prov: Betygslistan",
    karna: "skyddad-kalla",
  },
  scenes: [
    {
      id: "X1.start",
      case: "X1",
      title: "Onsdag eftermiddag",
      mode: "prov",
      setClock: 3820,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "x1_dok" }],
      body: (c) => [
        {
          text: "Du är förstelärare på en högstadieskola. Arbetsrummet luktar whiteboardpennor och kaffe, och på bordet står en kartong med oinlämnade gympapåsar som ingen vet vems de är. Om tjugo minuter har du rastvakt.",
        },
        {
          text: "Nora kommer in med datorn uppfälld på underarmen och stänger dörren efter sig. Hon är på sitt första år, och hon stänger aldrig dörren.",
        },
        {
          who: "nora",
          text: "”Titta här. Alla som var sjuka på provet och skulle göra om det har fått F i underlaget. Formeln räknar en tom ruta som noll.”",
        },
        {
          kind: "tanke" as const,
          text: "Maria fastställer betygen på fredag klockan tolv. Gunnar byggde underlaget, och han är på studieresa till torsdag kväll.",
        },
        ...(c.is("x1_fragad")
          ? [
              {
                who: "nora",
                text: "”Säg att det är något arbetslaget sett, inte att det kommer från mig. Gunnar är min handledare.”",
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
          label: "Fråga Nora hur hon vill att det förs fram",
          detail: "Två minuter, och du har rastvakt om tjugo. Hon har redan sagt det viktigaste.",
          minutes: 2,
          when: (c) => !c.is("x1_fragad"),
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "set", k: "x1_fragad", v: true },
              { t: "learn", who: ["du"], fact: "x1_nora_vill" },
            ],
            next: "X1.start",
            log: "Du frågade Nora hur hon vill att det förs fram.",
          }),
        },
        {
          id: "arbetslaget",
          label:
            "Mejla Maria i dag: ”Matteunderlaget ger F till elever som hade rätt att göra om provet. Vi vet inte än hur många det gäller. Kan fastställandet vänta tills vi kollat? Det har kommit fram i arbetslaget.”",
          detail:
            "Maria får sakfrågan, och ingen pekas ut. Det är vagt om var det kommer ifrån, och Maria kan fråga vem.",
          minutes: 10,
          when: (c) => c.is("x1_fragad"),
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "x1_felet" },
              { t: "learn", who: ["du"], fact: "x1_okant" },
              { t: "set", k: "x1_vag", v: "arbetslaget" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Maria fastställer betygen och kan skjuta upp det. Du gick till henne, inte bara till den som byggde underlaget.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Du skrev i dag, två dagar före fastställandet, vad ni vet, vad ni inte vet och vad du ber om.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "visat",
                why: "Du förde fram det så som Nora bett om. Maria får allt hon behöver, och Nora står inte ensam mot sin handledare.",
              },
            ],
            next: "X1.slut",
            log: "Du mejlade Maria om felet, sa vad ni inte vet och bad henne vänta. Du skrev att det kommit fram i arbetslaget.",
          }),
        },
        {
          id: "arbetslaget_ofragad",
          label:
            "Mejla Maria i dag: ”Matteunderlaget ger F till elever som hade rätt att göra om provet. Vi vet inte än hur många det gäller. Kan fastställandet vänta tills vi kollat? Det har kommit fram i arbetslaget.”",
          detail:
            "Maria får sakfrågan, och ingen pekas ut. Det är vagt om var det kommer ifrån, och Maria kan fråga vem.",
          minutes: 10,
          when: (c) => !c.is("x1_fragad"),
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "x1_felet" },
              { t: "learn", who: ["du"], fact: "x1_okant" },
              { t: "set", k: "x1_vag", v: "arbetslaget" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Maria fastställer betygen och kan skjuta upp det. Du gick till henne.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Du skrev i dag, före fastställandet, vad ni vet, vad ni inte vet och vad du ber om.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "”Arbetslaget” skyddar Nora, men du frågade inte hur hon ville ha det. Valet var ditt, inte hennes.",
              },
            ],
            next: "X1.slut",
            log: "Du mejlade Maria om felet, sa vad ni inte vet och bad henne vänta. Du skrev att det kommit fram i arbetslaget.",
          }),
        },
        {
          id: "nora",
          label:
            "Mejla Maria i dag: ”Nora har hittat ett fel i Gunnars betygsunderlag. Elever som skulle göra om provet har fått F. Kan fastställandet vänta?”",
          detail: "Ger Nora äran, och Maria vet vem som kan visa felet. Gunnars namn står också i mejlet.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "x1_felet" },
              { t: "set", k: "x1_vag", v: "nora" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Maria kan skjuta upp fastställandet. Du gick till rätt person.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "delvis",
                why: "Det kom fram i tid, men du skrev inte att ni inte vet hur många som berörs.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "ej",
                why: "Nora står nu som den som hittat fel hos sin handledare, i ett mejl till rektorn. Det behövde Maria inte veta för att kunna agera.",
              },
            ],
            next: "X1.slut",
            log: "Du mejlade Maria att Nora hittat ett fel i Gunnars underlag.",
          }),
        },
        {
          id: "vagt",
          label: "Mejla Maria: ”Något verkar fel i matteunderlaget. Kan du titta på det?”",
          detail:
            "Kort, och ingen hamnar i skottlinjen. Maria är noggrann och kommer att hitta det själv om det finns där.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [{ t: "set", k: "x1_vag", v: "vagt" }],
            observe: [
              { skill: "F1", crit: "K1", level: "visat", why: "Maria är rätt mottagare." },
              {
                skill: "F1",
                crit: "K2",
                level: "ej",
                why: "Utan vad som är fel och när det behöver vara rättat kan Maria inte se att det brådskar före fredag.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Ingen pekas ut, men det Nora såg kommer inte heller fram.",
              },
            ],
            next: "X1.slut",
            log: "Du skrev till Maria att något verkar fel i underlaget.",
          }),
        },
        {
          id: "gunnar",
          label: "Sms:a Gunnar på resan och be honom rätta formeln",
          detail:
            "Han skrev formeln och kan rätta den på en minut. Det är hans underlag, och det är honom det angår först.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [{ t: "set", k: "x1_vag", v: "gunnar" }],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "delvis",
                why: "Gunnar kan rätta formeln, men han kan inte stoppa fastställandet, och han är svår att nå.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "delvis",
                why: "Det är i tid om han svarar. Om han inte gör det vet ingen som kan agera att det finns ett fel.",
              },
              { skill: "F1", crit: "K3", level: "visat", why: "Nora nämns inte." },
            ],
            next: "X1.slut",
            log: "Du sms:ade Gunnar om formeln.",
          }),
        },
        {
          id: "mandag",
          label: "Ta upp det på arbetslagsmötet på måndag",
          detail:
            "Hela arbetslaget är där, Gunnar också, och ni hinner titta igenom fler klasser. Ingen behöver gå bakom någon.",
          resolve: () => ({
            effects: [{ t: "set", k: "x1_vag", v: "mandag" }],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "delvis",
                why: "Arbetslaget kan se felet, men inte ändra betygen.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "ej",
                why: "Betygen fastställs på fredag. På måndag är de redan satta.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Nora pekas inte ut, men hennes iakttagelse ligger stilla i fem dagar.",
              },
            ],
            next: "X1.slut",
            log: "Du väntade till arbetslagsmötet på måndag.",
          }),
        },
      ],
    },
    {
      id: "X1.slut",
      case: "X1",
      title: "Fredag",
      mode: "prov",
      setClock: 6450,
      cards: ["jamforelse_vanta_eskalera"],
      body: (c) => [
        ...(c.flag("x1_vag") === "arbetslaget"
          ? [
              {
                text: "Maria skjuter upp fastställandet till måndag. Fjorton elever får sina betyg rättade innan de ser dem.",
              },
            ]
          : []),
        ...(c.flag("x1_vag") === "nora"
          ? [
              {
                text: "Maria skjuter upp fastställandet. På måndagen frågar Gunnar Nora varför hon inte kom till honom först.",
              },
            ]
          : []),
        ...(c.flag("x1_vag") === "vagt"
          ? [
              {
                text: "Maria svarar på fredag förmiddag att hon inte hittar något fel. Betygen fastställs klockan tolv.",
              },
            ]
          : []),
        ...(c.flag("x1_vag") === "gunnar"
          ? [
              {
                text: "Gunnar svarar på torsdag kväll. Han rättar formeln, men Maria vet inget och har redan börjat föra in betygen.",
              },
            ]
          : []),
        ...(c.flag("x1_vag") === "mandag"
          ? [{ text: "Betygen fastställs klockan tolv. På måndag ska fjorton betyg ändras i efterhand." }]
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

// Genererad från packages/content/fall/ordern.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_ordern: FallFil = {
  info: {
    id: "C3",
    title: "Ordern till fredag",
    arena: "naringsliv",
    ansvar: "samordnare",
    uppdrag:
      "Du är skiftledare på en fabrik som gör förpackningar. Största kunden vill ha en order till fredag, och linje två behöver ett planerat underhåll samma vecka.",
  },
  quest: undefined,
  facts: {
    c3_lager:
      "Om ordern ska bli klar utan linje två måste nattskiftet köra extra två nätter. Fyra av dem har barn och fick schemat för tre veckor sedan.",
    c3_risk:
      "Vendela säger att lagret i linje två kan gå sönder när som helst. Går det sönder under körning blir linjen stående i en vecka, och då blir också nästa veckas order sen.",
    dok_vecka:
      "Underlag: Veckoplanen, vecka 14 | Kundorder 4471: 180 000 förpackningar, leverans fredag 14.00. Kräver båda linjerna på dagskift, eller linje ett dygnet runt. ¶ Linje två: planerat underhåll onsdag–torsdag. Uppskjutet två gånger. ¶ Rickard, mejl måndag 07.40: ”Kunden har fått fredag. Lös det.”",
  },
  characters: {
    rickard: {
      id: "rickard",
      name: "Rickard Holm",
      role: "produktionschef",
      mandate: "Ditt närmaste chef. Har lovat kunden fredag.",
    },
    vendela: {
      id: "vendela",
      name: "Vendela Lund",
      role: "underhållstekniker",
      mandate: "Ansvarar för linje två. Har skjutit upp underhållet två gånger.",
    },
  },
  start: false,
  offer: {
    id: "o-C3",
    scene: "C3.start",
    kind: "ovning",
    skill: "F13",
    crits: ["M1", "M2", "M3"],
    label: "Steg C, övning: Ordern till fredag",
  },
  scenes: [
    {
      id: "C3.start",
      case: "C3",
      title: "Måndag morgon",
      mode: "ovning",
      setClock: 131510,
      freshCase: true,
      cards: ["kalla_malkonflikt"],
      hint: "Går båda att få fullt ut? Vad händer om ni låtsas det?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_vecka" }],
      body: () => [
        {
          text: "Det dånar från linje ett genom väggen till kontoret, ett jämnt ljud som man slutar höra efter en timme. Linje två står still. Den har stått still sedan fredag, och Vendela har lagt ett gult band runt den.",
        },
        {
          text: "Rickards mejl är fyra ord långt. Han skriver alltid korta mejl när han redan har lovat något.",
        },
        { text: "Vendela kommer in med en kopp kaffe och sätter sig på kanten av skrivbordet." },
        {
          who: "vendela",
          text: "”Du har sett planen. Om vi kör tvåan i veckan i stället för att laga den, och lagret går, står den i en vecka.” Hon blåser på kaffet. ”Jag säger det bara.”",
        },
      ],
      choices: [
        {
          id: "bada",
          label:
            "Säg till Rickard att ni fixar både ordern och underhållet: ni kör hårdare på linje ett och lagar tvåan på kvällarna",
          detail:
            "Det är vad Rickard vill höra, och det är tekniskt inte omöjligt. Vendela har inte sagt att kvällar räcker.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F13",
                crit: "M1",
                level: "ej",
                why: "Du låtsas att båda målen går att nå fullt ut. Planen säger att ordern kräver båda linjerna eller linje ett dygnet runt, och underhållet tar två dagar.",
              },
            ],
            next: "C3.vem",
            log: "Du sa att ni fixar både ordern och underhållet.",
          }),
        },
        {
          id: "ordern",
          label:
            "Skriv till Rickard att ordern går först och underhållet väntar en vecka till, och säg rakt ut vad det kostar: tvåan går en vecka till med den risk Vendela beskrev",
          detail:
            "Kunden är största kunden, och Rickard har lovat. Det är tredje gången underhållet flyttas, och nu står det svart på vitt.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "namngivet", v: true }],
            observe: [
              {
                skill: "F13",
                crit: "M1",
                level: "visat",
                why: "Du valde, och du sa vad som står mot vad: leveransen mot risken som Vendela beskrev. Rickard tar ställning till samma bild som du, i stället för att få veta det efteråt.",
              },
            ],
            next: "C3.vem",
            log: "Du skrev att ordern går först, och vad det kostar.",
          }),
        },
        {
          id: "namnge",
          label:
            "Skriv till Rickard: ”Leveransen fredag och underhållet på tvåan går inte båda fullt ut den här veckan. Här är vad som står mot vad.”",
          detail:
            "Rickard har redan lovat kunden, och han tycker inte om att få problem i stället för lösningar.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "c3_risk" },
              { t: "set", k: "namngivet", v: true },
            ],
            observe: [
              {
                skill: "F13",
                crit: "M1",
                level: "visat",
                why: "Du namngav de två målen som står mot varandra, och risken som Vendela beskrev. Ingen behöver låtsas att båda går.",
              },
            ],
            next: "C3.vem",
            log: "Du skrev till Rickard vad som står mot vad.",
          }),
        },
      ],
    },
    {
      id: "C3.vem",
      case: "C3",
      title: "Vem som betalar",
      mode: "ovning",
      setClock: 131670,
      hint: "Vem är inte i rummet men tar kostnaden?",
      body: (c) => [
        ...(c.is("namngivet")
          ? [{ text: "Rickard svarar efter en timme: ”Okej. Vad är alternativen?”" }]
          : []),
        ...(!c.is("namngivet") ? [{ text: "Rickard svarar med en tumme upp." }] : []),
        {
          text: "Du räknar på det. Utan linje två går ordern bara att klara om linje ett går dygnet runt två nätter. Det är nattskiftet som kör då, och de fick sitt schema för tre veckor sedan.",
        },
      ],
      choices: [
        {
          id: "egen",
          label: "Räkna bara på ditt eget skift: vad dagskiftet klarar",
          detail: "Det är ditt skift och det du har ansvar för. Nattskiftet har en egen skiftledare.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            observe: [
              {
                skill: "F13",
                crit: "M2",
                level: "ej",
                why: "Du såg bara din egen grupps del. Kostnaden för ett val hamnar på nattskiftet och på nästa veckas kunder, och de är inte med i räkningen.",
              },
            ],
            next: "C3.avvagning",
            log: "Du räknade på ditt eget skift.",
          }),
        },
        {
          id: "natten",
          label:
            "Fråga nattens skiftledare vad två extra nätter betyder för dem, och fråga Vendela vad som händer nästa vecka om lagret går",
          detail:
            "En timme av telefonsamtal och en fråga som nattskiftet kommer att minnas. Du får veta saker du inte kan låta bli att väga in.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            effects: [
              { t: "learn", who: ["du"], fact: "c3_lager" },
              { t: "learn", who: ["du"], fact: "c3_risk" },
              { t: "set", k: "kostnad", v: true },
            ],
            observe: [
              {
                skill: "F13",
                crit: "M2",
                level: "visat",
                why: "Du tog reda på vem som bär kostnaden för varje val: nattskiftet om ordern körs utan tvåan, nästa veckas kunder om lagret går. Båda finns utanför rummet.",
              },
            ],
            next: "C3.avvagning",
            log: "Du frågade nattskiftet och Vendela vad valen kostar.",
          }),
        },
        {
          id: "kunden",
          label: "Räkna på vad en sen leverans kostar i vite till kunden",
          detail:
            "En halvtimme med avtalet. Det ger en siffra Rickard förstår. Det är en kostnad bland flera.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            observe: [
              {
                skill: "F13",
                crit: "M2",
                level: "delvis",
                why: "Du räknade på en kostnad utanför rummet, kunden, men inte på dem som bär de andra valen: nattskiftet och nästa veckas leveranser.",
              },
            ],
            next: "C3.avvagning",
            log: "Du räknade på vitet.",
          }),
        },
      ],
    },
    {
      id: "C3.avvagning",
      case: "C3",
      title: "Avvägningen",
      mode: "ovning",
      setClock: 131880,
      hint: "Vad prioriterar du bort, och säger du det?",
      body: (c) => [
        ...(c.is("kostnad")
          ? [
              {
                kind: "tanke" as const,
                text: "Två nätter för nattskiftet, fyra av dem med barn. Eller en risk att linje två står en hel vecka.",
              },
            ]
          : []),
        {
          text: "Rickard har bokat tio minuter med dig klockan två. Han har ett papper med kundens logga överst.",
        },
        { who: "rickard", text: "”Så. Vad gör vi?”" },
      ],
      choices: [
        {
          id: "rickard",
          label: "”Det får du avgöra. Du har lovat kunden.”",
          detail: "Det är hans löfte och hans beslut, och det är sant. Han får inte veta vad du tycker.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F13",
                crit: "M3",
                level: "ej",
                why: "Du sköt valet till Rickard utan att säga vad du väger eller rekommenderar. Han beslutar, men han behöver din avvägning för att göra det.",
              },
            ],
            next: "C3.slut",
            log: "Du sa att Rickard får avgöra.",
          }),
        },
        {
          id: "allt",
          label: "”Vi kör ordern, gör underhållet på helgen och ber nattskiftet ställa upp. Det löser sig.”",
          detail:
            "Alla får något, och ingen blir besviken i dag. Helgen kostar övertid, och nattskiftet har inte tillfrågats.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F13",
                crit: "M3",
                level: "delvis",
                why: "Du föreslår något, men lovar i praktiken allt till alla. Det du prioriterar bort, nattskiftets helg och schema, säger du inte.",
              },
            ],
            next: "C3.slut",
            log: "Du föreslog ordern, helgunderhåll och att nattskiftet ställer upp.",
          }),
        },
        {
          id: "val",
          label:
            "”Jag föreslår underhållet onsdag–torsdag och att vi ber kunden om måndag för en tredjedel. Det kostar oss kundens förtroende den här veckan. Jag tar samtalet med dig.”",
          detail:
            "Rickard får ringa sin största kund och ta tillbaka ett löfte. Du kan få fel om att lagret skulle gå.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "avvagt", v: true }],
            observe: [
              {
                skill: "F13",
                crit: "M3",
                level: "visat",
                why: "Du valde med skäl och sa vad som prioriteras bort: en del av leveransen och kundens förtroende den här veckan, mot risken för en hel veckas stopp och mot nattskiftets nätter.",
              },
            ],
            next: "C3.slut",
            log: "Du föreslog underhåll och delleverans, och sa vad det kostar.",
          }),
        },
      ],
    },
    {
      id: "C3.slut",
      case: "C3",
      title: "Fredag",
      mode: "ovning",
      setClock: 137640,
      cards: ["kalla_malkonflikt"],
      body: (c) => [
        ...(c.is("avvagt")
          ? [
              {
                text: "Två tredjedelar av ordern går klockan två. Vendela har bytt lagret på linje två: när hon höll upp det gamla i ljuset syntes sprickan. Kunden skickade ett kort mejl. Rickard vidarebefordrade det till dig utan kommentar.",
              },
            ]
          : []),
        ...(!c.is("avvagt")
          ? [
              {
                text: "Ordern går klockan två. Linje två går för fullt med det gula bandet hopvikt i en låda. På måndagen rapporterar nattskiftet två sjukskrivningar.",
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

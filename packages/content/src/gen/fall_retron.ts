// Genererad från packages/content/fall/retron.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_retron: FallFil = {
  info: {
    id: "B2",
    title: "Retron",
    arena: "naringsliv",
    ansvar: "medarbetare",
    karna: "initiativet",
    uppdrag:
      "Du är utvecklare i ett team som bygger en bokningstjänst. På retron är alla överens om att något måste göras, men ingen säger vad.",
  },
  quest: undefined,
  facts: {
    b2_kostnad:
      "Tre test faller slumpvis och står för nio av tio omkörningar. Varje omkörning tar tolv minuter, och teamet kör om i snitt fyra gånger om dagen.",
    dok_retro:
      "Underlag: Retrotavlan, sprint 31 | Dåligt: ”Bygget går rött utan anledning” (fyra lappar). ”Testerna är gamla.” ”Vi borde byta testramverk.” ¶ Bra: ”Demon gick bra.” ¶ Bilaga: Byggloggen, senaste två veckorna. 41 omkörningar. Test som föll oftast: betalning_timeout (19), kalender_sommartid (11), epost_mall (7).",
  },
  characters: {
    mona: {
      id: "mona",
      name: "Mona Eld",
      role: "teamledare",
      mandate:
        "Prioriterar teamets arbete tillsammans med produktägaren. Beslutar om vad som tas in i sprinten.",
    },
    kalle: {
      id: "kalle",
      name: "Kalle Ruud",
      role: "utvecklare",
      mandate: "Har varit i teamet längst. Skrev de flesta av de gamla testerna.",
    },
  },
  start: false,
  offer: {
    id: "o-B2",
    scene: "B2.start",
    kind: "prov",
    skill: "F8",
    crits: ["T1", "T2", "T3"],
    label: "Steg B, prov: Retron",
    karna: "initiativet",
  },
  scenes: [
    {
      id: "B2.start",
      case: "B2",
      title: "Retron",
      mode: "prov",
      setClock: 307560,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_retro" }],
      body: (c) => [
        {
          text: "Retrotavlan är full av gula lappar, och fyra av dem säger samma sak med olika ord. Bygget går rött utan anledning. Man kör om, och det går grönt, och ingen vet varför.",
        },
        {
          text: "Mona står vid tavlan med en tuschpenna utan lock. Hon har en timme till nästa möte och har sagt det två gånger.",
        },
        { who: "mona", text: "”Okej. Det här med testerna. Vad gör vi?”" },
        {
          text: "Kalle lutar sig bakåt i stolen. Han skrev de flesta av testerna för tre år sedan, när teamet var två personer.",
        },
        { who: "kalle", text: "”Vi borde byta ramverk. Det har vi sagt länge.”" },
        {
          text: "Du har velat byta testramverk sedan du började. Du har till och med prövat det nya hemma en helg och vet att det är bättre.",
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
          id: "ramverk",
          label: "Håll med Kalle och föreslå att ni byter testramverk",
          detail:
            "Du kan det nya ramverket och kan visa hur det fungerar. Det löser problemet på sikt, och det är det alla verkar vilja.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "forslag", v: "ramverk" }],
            observe: [
              {
                skill: "F8",
                crit: "T3",
                level: "ej",
                why: "Ett nytt ramverk är det du och Kalle tycker är viktigt, men byggloggen visar att tre test står för nästan alla omkörningar. Behovet just nu är att få bort dem.",
              },
            ],
            next: "B2.omfang",
            log: "Du föreslog att ni byter testramverk.",
          }),
        },
        {
          id: "skriv_om",
          label: "Föreslå att ni skriver om alla gamla test, så att de håller samma kvalitet som de nya",
          detail:
            "Det tar sig an orsaken, de gamla testerna. Kalle kan uppfatta det som en kritik av det han byggt.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "forslag", v: "alla" }],
            observe: [
              {
                skill: "F8",
                crit: "T3",
                level: "delvis",
                why: "Det är närmare behovet än ett nytt ramverk, men loggen säger att det är tre test, inte alla. Förslaget svarar mot en känsla av att testerna är gamla, inte mot det som kostar.",
              },
            ],
            next: "B2.omfang",
            log: "Du föreslog att ni skriver om alla gamla test.",
          }),
        },
        {
          id: "tre",
          label:
            "Peka på byggloggen: tre test står för nästan alla omkörningar. Föreslå att ni börjar med dem.",
          detail:
            "Du har läst loggen, och det betyder att du inte föreslår det du helst vill. Det är också tre test som Kalle skrev.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "set", k: "forslag", v: "tre" },
              { t: "learn", who: ["du"], fact: "b2_kostnad" },
            ],
            observe: [
              {
                skill: "F8",
                crit: "T3",
                level: "visat",
                why: "Byggloggen visar var tiden går: tre test, fyra omkörningar om dagen. Initiativet svarar mot det, och inte mot det du hellre hade gjort.",
              },
            ],
            next: "B2.omfang",
            log: "Du pekade på de tre testen i byggloggen.",
          }),
        },
      ],
    },
    {
      id: "B2.omfang",
      case: "B2",
      title: "Vad föreslår du",
      mode: "prov",
      setClock: 307570,
      body: (c) => [
        ...(c.flag("forslag") === "tre"
          ? [
              {
                text: "Mona drar ett streck under lappen om röda byggen. Kalle säger att kalendertestet har varit sådär sedan sommartiden.",
              },
            ]
          : []),
        ...(c.flag("forslag") === "ramverk"
          ? [{ text: "Mona skriver ”ramverk?” på en ny lapp. Kalle nickar." }]
          : []),
        ...(c.flag("forslag") === "alla"
          ? [{ text: "Mona skriver ”skriva om test” på en ny lapp. Kalle säger ingenting." }]
          : []),
        { text: "Mona tittar på klockan." },
        { who: "mona", text: "”Bra. Hur gör vi konkret?”" },
      ],
      choices: [
        {
          id: "borde",
          label: "”Vi borde lägga mer tid på testkvalitet framöver.”",
          detail: "Inget löfte som kan brytas, och alla håller med. Mona har hört det förut.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F8",
                crit: "T1",
                level: "ej",
                why: "”Vi borde” har ingen omfattning, ingen tid och ingen som gör det. Det är samma lapp som förra retron.",
              },
            ],
            next: "B2.forma",
            log: "Du sa att ni borde lägga mer tid på testkvalitet.",
          }),
        },
        {
          id: "sprint",
          label: "”Vi lägger hela nästa sprint på det.”",
          detail:
            "Det visar att ni tar det på allvar och ger utrymme att göra det ordentligt. Det är två veckor av funktioner som produktägaren väntar på.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F8",
                crit: "T1",
                level: "delvis",
                why: "Förslaget har en tid, men det är för stort för att pröva och svårt att säga ja till. En hel sprint är ett beslut om prioritering som inte är ert.",
              },
            ],
            next: "B2.forma",
            log: "Du föreslog att ni lägger hela nästa sprint på det.",
          }),
        },
        {
          id: "tva_dagar",
          label:
            "”Jag och Kalle tar två dagar nästa vecka på det som kostar mest. Vi räknar omkörningarna igen om två veckor.”",
          detail:
            "Två dagar av dina och Kalles, och han har inte sagt ja. Om omkörningarna inte går ner är det synligt för alla.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F8",
                crit: "T1",
                level: "visat",
                why: "Ett nästa steg med omfattning, tid och personer, och ett mått som visar om det hjälpte. Det går att pröva utan att någon behöver tro på det i förväg.",
              },
            ],
            next: "B2.forma",
            log: "Du föreslog två dagar med Kalle och en ny räkning om två veckor.",
          }),
        },
      ],
    },
    {
      id: "B2.forma",
      case: "B2",
      title: "Efter retron",
      mode: "prov",
      setClock: 307630,
      body: () => [
        {
          text: "Retron tog slut innan någon bestämde något. Mona gick direkt till nästa möte. Lapparna sitter kvar på tavlan.",
        },
        {
          text: "Du har en halvtimme innan du ska granska Kalles kod. Ärendet kan läggas in i sprinten av vem som helst som har behörighet, och det har du.",
        },
      ],
      choices: [
        {
          id: "lagg_in",
          label: "Lägg in ärendet i pågående sprint och börja i morgon",
          detail:
            "Fem minuter, och det blir av. Mona ser det i tavlan i morgon bitti, samtidigt som produktägaren.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F8",
                crit: "T2",
                level: "ej",
                why: "Du hade behörigheten, men det är Mona som prioriterar sprinten. Hon och Kalle fick ingen chans att säga ja, nej eller ändra.",
              },
            ],
            next: "B2.slut",
            log: "Du lade in ärendet i sprinten.",
          }),
        },
        {
          id: "chatten",
          label: "Skriv i teamets kanal: ”Vad vill ni göra med testerna?”",
          detail: "Två minuter, och alla får vara med. Det är frågan Mona ställde på retron.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F8",
                crit: "T2",
                level: "delvis",
                why: "Alla kan svara, men ingen vet vad de svarar på. Frågan föreslår inget som går att ta ställning till.",
              },
            ],
            next: "B2.slut",
            log: "Du frågade i kanalen vad teamet vill göra.",
          }),
        },
        {
          id: "mona",
          label:
            "Skriv förslaget till Mona, med siffrorna, och fråga Kalle om han är med. Be om svar före planeringen på måndag.",
          detail: "Tio minuter. Mona kan säga nej, och Kalle kan tycka att du pekar ut hans test.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "forankrat", v: true }],
            observe: [
              {
                skill: "F8",
                crit: "T2",
                level: "visat",
                why: "Den som prioriterar fick ett tydligt förslag hon kan säga ja, nej eller ändra till, med en tid. Den som berörs mest fick frågan först.",
              },
            ],
            next: "B2.slut",
            log: "Du skickade förslaget till Mona och frågade Kalle.",
          }),
        },
      ],
    },
    {
      id: "B2.slut",
      case: "B2",
      title: "Två veckor senare",
      mode: "prov",
      setClock: 327720,
      cards: ["kalla_initiativ", "jamforelse_roligt_behov"],
      body: (c) => [
        ...(c.is("forankrat") && c.flag("forslag") === "tre"
          ? [
              {
                text: "Byggloggen visar sex omkörningar på två veckor. Kalle har satt upp en ny lapp på retrotavlan: ”Kalendertestet: fixat. Det var sommartiden.” Under har någon ritat en sol.",
              },
            ]
          : []),
        ...(!c.is("forankrat")
          ? [{ text: "Det är samma lappar på tavlan, och en ny: ”Bygget går rött utan anledning (igen).”" }]
          : []),
        ...(c.is("forankrat") && !(c.flag("forslag") === "tre")
          ? [{ text: "Arbetet har börjat. Byggloggen visar ungefär lika många omkörningar som förut." }]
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

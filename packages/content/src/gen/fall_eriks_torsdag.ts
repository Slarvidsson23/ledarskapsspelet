// Genererad från packages/content/fall/eriks-torsdag.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_eriks_torsdag: FallFil = {
  info: {
    id: "PE1",
    title: "Eriks torsdag",
    arena: "naringsliv",
    ansvar: "informell",
    uppdrag:
      "Samma torsdag, ur Eriks ögon. Felet fanns i hans migrering, och han bär på något ingen vet. Inga betyg.",
  },
  quest: undefined,
  facts: {
    pe1_import: "Erik rättar en import för hand den första varje månad. Ingen annan vet att den behövs.",
  },
  characters: {},
  start: false,
  offer: {
    id: "o-PE1",
    scene: "PE1.start",
    kind: "perspektiv",
    skill: "",
    crits: [],
    label: "Perspektiv: Eriks torsdag",
    efter: "S1",
  },
  scenes: [
    {
      id: "PE1.start",
      case: "PE1",
      title: "Frågan mot källtabellerna",
      mode: "ovning",
      setClock: 5210,
      freshCase: true,
      perspective: "erik",
      body: () => [
        {
          text: "Erik skriver frågan utan att titta på tangentbordet. Han har skrivit den hundra gånger. Han vet svaret innan det kommer, och han hoppas att han har fel.",
        },
        {
          text: "Oktober kom in i den andra körningen. Hela månaden ligger där två gånger, prydligt, som om ingenting hade hänt.",
        },
        { kind: "tanke" as const, text: "Min migrering. Tolv år, och det var min." },
        { text: "Han lutar sig bakåt. Det gör han alltid när han ska säga något svårt." },
        {
          kind: "tanke" as const,
          text: "Och den där importen jag rättar varje månad. Om de börjar gräva i det här hittar de den också.",
        },
      ],
      choices: [
        {
          id: "saga",
          label: "Säg det själv, högt, innan någon annan hinner: ”Det är min migrering.”",
          resolve: () => ({ next: "PE1.efter" }),
        },
      ],
    },
    {
      id: "PE1.efter",
      case: "PE1",
      title: "Det som hände sedan",
      mode: "ovning",
      setClock: 5310,
      perspective: "erik",
      body: (c) => [
        ...(c.is("erik_skuld")
          ? [
              {
                text: "”Hur kunde det här missas, Erik?” Frågan var rimlig. Den kom inför Samira. Erik svarade med tre tekniska meningar och stängde sedan sina flikar en efter en.",
              },
            ]
          : []),
        ...(c.is("erik_overens")
          ? [
              {
                text: "Samordnaren frågade hur han ville göra för att det inte skulle hända igen. Erik blev så förvånad att han svarade ärligt.",
              },
            ]
          : []),
        ...(c.is("samira_namngiven")
          ? [
              {
                text: "Han hade sagt Samiras namn på avstämningen, sakligt, som en punkt på dagordningen. Han menade inget illa. Han såg hennes ansikte och förstod att han hade gjort något han inte kunde ta tillbaka.",
              },
            ]
          : []),
        ...(!c.is("erik_skuld") && !c.is("erik_overens")
          ? [{ text: "Ingen sa något mer om migreringen. Det var nästan värre." }]
          : []),
        {
          kind: "tanke" as const,
          text: "Jag är den enda som kan källtabellerna. Det är det enda som är säkert.",
        },
      ],
      choices: [
        {
          id: "vidare",
          label: "Stanna kvar när de andra går",
          resolve: () => ({ next: "PE1.kvall" }),
        },
      ],
    },
    {
      id: "PE1.kvall",
      case: "PE1",
      title: "Ensam på kontoret",
      mode: "ovning",
      setClock: 5440,
      reflect: "Vad hade behövts för att Erik skulle våga dela med sig?",
      perspective: "erik",
      body: () => [
        {
          text: "Kontorslandskapet är tomt. Städaren har gått. Erik har importen uppe, den han rättar för hand varje månad.",
        },
      ],
      choices: [
        {
          id: "beratta",
          label:
            "Skriv till samordnaren: ”Det finns en sak till du borde veta om källdatan. Kan vi ta en kaffe i morgon?”",
          when: (c) => c.is("erik_overens"),
          resolve: () => ({ effects: [{ t: "set", k: "pe1_beslut", v: "dela" }], next: "PE1.slut" }),
        },
        {
          id: "kod",
          label:
            "Skriv en kontroll i koden som varnar om en månad kommer in två gånger, och berätta om den på måndag",
          resolve: () => ({ effects: [{ t: "set", k: "pe1_beslut", v: "dela" }], next: "PE1.slut" }),
        },
        {
          id: "tyst",
          label: "Rätta det som behövs för hand, som vanligt, och säg ingenting",
          resolve: () => ({ effects: [{ t: "set", k: "pe1_beslut", v: "grind" }], next: "PE1.slut" }),
        },
      ],
    },
    {
      id: "PE1.slut",
      case: "PE1",
      title: "Det som kom efter",
      mode: "ovning",
      perspective: "erik",
      body: (c) => [
        ...(c.flag("pe1_beslut") === "dela"
          ? [
              {
                text: "En månad senare sitter Erik med Nils från kvällsskiftet och visar källtabellerna. Det är första gången på tolv år som någon annan kör frågan. Han säger att det är för att han vill gå hem i tid. Det är inte hela sanningen.",
              },
            ]
          : []),
        ...(c.flag("pe1_beslut") === "dela"
          ? [
              {
                text: "På tredje raden i importen står en kommentar som Erik skrev för sju år sedan: ”TILLFÄLLIGT. Tas bort när Väst rättat sin export.” Nils läser den högt. Erik säger ingenting. Sedan säger han: ”Skriv det i listan. Att den finns.”",
              },
            ]
          : []),
        ...(c.flag("pe1_beslut") === "grind"
          ? [
              {
                text: "Den första nästa månad rättar Erik importen för hand igen. Han är förkyld och kommer in ändå, för ingen annan kan.",
              },
            ]
          : []),
        ...(c.flag("pe1_beslut") === "grind"
          ? [{ text: "I april har han semester. Den första april är det ingen som rättar Väst." }]
          : []),
        {
          kind: "efterord" as const,
          text: "Hur Erik blev bemött när han hade fel avgjorde om han vågade visa vad mer han bar på.",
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

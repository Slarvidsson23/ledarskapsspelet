// Genererad från packages/content/fall/sommarschemat.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_sommarschemat_variant_md: FallFil = {
  info: {
    id: "V50",
    title: "Sommarschemat",
    arena: "offentlig",
    ansvar: "samordnare",
    karna: "malkonflikten",
    uppdrag:
      "Du lägger sommarschemat på en vårdavdelning. Alla har rätt till fyra veckors semester, och avdelningen måste vara bemannad. Det går inte ihop.",
  },
  quest: undefined,
  facts: {
    v50_utanfor:
      "Dragan säger att de två nyexaminerade sjuksköterskorna, som börjar i juni, inte har sökt semester alls eftersom de inte vågat. Med nuvarande förslag går de ensamma på natt i juli.",
    v50_dok:
      "Underlag: Sommarschemat, förslag | Semesteransökningar: 22 vill ha fyra veckor i juli. ¶ Minimibemanning: 6 sjuksköterskor per dag, 3 per natt. ¶ Med alla ansökningar beviljade: 4 per dag i vecka 28–30. ¶ Två nyanställda från juni: inga ansökningar.",
  },
  characters: {
    dragan_i: {
      id: "dragan_i",
      name: "Dragan Ilić",
      role: "sjuksköterska och skyddsombud",
      mandate: "Har arbetat på avdelningen i tolv år.",
    },
    helena: {
      id: "helena",
      name: "Helena Forsberg",
      role: "avdelningschef",
      mandate: "Beslutar om semesterschemat.",
    },
  },
  start: false,
  offer: {
    id: "o-V50",
    scene: "V50.start",
    kind: "prov",
    skill: "F13",
    crits: ["M1", "M2", "M3"],
    label: "Steg C, prov: Sommarschemat",
    karna: "malkonflikten",
  },
  scenes: [
    {
      id: "V50.start",
      case: "V50",
      title: "Schemat",
      mode: "prov",
      setClock: 111660,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v50_dok" }],
      body: (c) => [
        {
          text: "Schemat är en färgglad tabell där juli är nästan helt grön. Grönt betyder ledigt. Dragan sitter bredvid dig med en kopp te som har kallnat.",
        },
        { who: "dragan_i", text: "”Det går inte ihop. Vad gör vi?”" },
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
          id: "bada",
          label: "”Vi beviljar alla fyra veckor och hyr in bemanning för det som fattas.”",
          detail: "Ingen blir besviken i dag, och det låter rättvist.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F13",
                crit: "M1",
                level: "ej",
                why: "Det ser ut som att båda målen nås, men inget av dem gör det fullt ut, och det säger lösningen inget om.",
              },
            ],
            next: "V50.vem",
            log: "Du föreslog något som ser ut att ge alla allt.",
          }),
        },
        {
          id: "regel",
          label: "”Vi följer turordningen: längst anställda väljer först.”",
          detail: "Det går att försvara inför alla. Det väljer bort någon utan att säga det.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F13",
                crit: "M1",
                level: "delvis",
                why: "Du väljer en tydlig princip, men namnger inte vad som står mot vad.",
              },
            ],
            next: "V50.vem",
            log: "Du föll tillbaka på regeln.",
          }),
        },
        {
          id: "namnge",
          label:
            "”Alla kan inte få fyra veckor i juli och avdelningen vara säker. Vi måste välja vad som väger tyngst, och säga det.”",
          detail: "Det blir tyst. Det är något ingen vill säga högt.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F13",
                crit: "M1",
                level: "visat",
                why: "Du namngav de mål som står mot varandra. Ingen behöver låtsas att båda går.",
              },
            ],
            next: "V50.vem",
            log: "Du sa vad som står mot vad.",
          }),
        },
      ],
    },
    {
      id: "V50.vem",
      case: "V50",
      title: "Vem som inte syns",
      mode: "prov",
      setClock: 111680,
      body: () => [
        {
          text: "Dragan tittar på nätterna. ”Det är nätterna som ser konstiga ut. Och några namn saknas helt.”",
        },
      ],
      choices: [
        {
          id: "har",
          label: "Räkna på ansökningarna: vem vill ha vilka veckor, och hur länge har de jobbat",
          detail: "Det är de som är här och det är dem ni ska ge till.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F13",
                crit: "M2",
                level: "delvis",
                why: "Du räknar på dem som påverkas här och nu. Den som bär en del av kostnaden finns utanför rummet.",
              },
            ],
            next: "V50.avvagning",
            log: "Du räknade på dem som är här.",
          }),
        },
        {
          id: "utanfor",
          label: "Fråga Dragan vilka som saknas, och varför",
          detail: "Fem minuter av den tid ni har kvar. Svaret kan göra valet svårare.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "learn", who: ["du"], fact: "v50_utanfor" }],
            observe: [
              {
                skill: "F13",
                crit: "M2",
                level: "visat",
                why: "Du tog reda på vem som bär kostnaden utanför rummet.",
              },
            ],
            next: "V50.avvagning",
            log: "Du frågade efter dem som inte är här.",
          }),
        },
        {
          id: "egna",
          label: "Tänk på dig själv och dem som lägger schemat: vad orkar ni med när folk blir arga?",
          detail: "Det är er kväll, och den blir svår. Ni är också värda att skydda.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F13",
                crit: "M2",
                level: "ej",
                why: "Du ser bara den egna gruppens del. Kostnaden bärs av andra.",
              },
            ],
            next: "V50.avvagning",
            log: "Du tänkte på din egen grupp.",
          }),
        },
      ],
    },
    {
      id: "V50.avvagning",
      case: "V50",
      title: "Avdelningschefen",
      mode: "prov",
      setClock: 111720,
      body: (c) => [
        ...(c.knows("du", "v50_utanfor")
          ? [
              {
                kind: "tanke" as const,
                text: "De två nya har inte sökt semester. De går ensamma på natt i juli.",
              },
            ]
          : []),
        { who: "helena", text: "”Lägg ett förslag som du kan stå för. Jag litar på dig.”" },
      ],
      choices: [
        {
          id: "skjut",
          label: "”Det här måste du bestämma, Helena.”",
          detail: "Det är hens ansvar. Hen har just sagt att hen litar på dig.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F13",
                crit: "M3",
                level: "ej",
                why: "Du sköt valet vidare utan att säga vad du väger eller föreslår.",
              },
            ],
            next: "V50.slut",
            log: "Du sköt beslutet vidare.",
          }),
        },
        {
          id: "lova",
          label: "Bevilja turordningen och lova de övriga semester i augusti",
          detail: "Det ger besked. Det lovar något senare som inte finns.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F13",
                crit: "M3",
                level: "delvis",
                why: "Du väljer och ger besked, men lovar något som inte finns. Det du prioriterar bort säger du inte till dem som bär det.",
              },
            ],
            next: "V50.slut",
            log: "Du gav besked och lovade mer senare.",
          }),
        },
        {
          id: "avvag_utanfor",
          label:
            "Lägg tre veckor i juli för alla och en vecka i augusti, med ingen nyanställd ensam på natt. Säg till alla varför, och fråga de två nya vad de vill ha",
          detail:
            "Någon kommer att bli besviken, och du avviker från det vanliga utan att den som beslutar sett hur.",
          minutes: 5,
          when: (c) => c.knows("du", "v50_utanfor"),
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "v50_avvagt", v: true }],
            observe: [
              {
                skill: "F13",
                crit: "M3",
                level: "visat",
                why: "Du valde med skäl och sa vad som prioriteras bort och för vem, också för dem som inte är i rummet.",
              },
            ],
            next: "V50.slut",
            log: "Du gjorde en avvägning och sa vad som väljs bort.",
          }),
        },
        {
          id: "avvag",
          label:
            "Lägg tre veckor i juli för alla och en vecka i augusti. Säg till alla varför innan schemat läggs ut",
          detail: "Någon kommer att bli besviken, och du får säga det till dem.",
          minutes: 5,
          when: (c) => !c.knows("du", "v50_utanfor"),
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "v50_avvagt", v: true }],
            observe: [
              {
                skill: "F13",
                crit: "M3",
                level: "visat",
                why: "Du valde med skäl och sa vad som prioriteras bort, till dem som bär det, innan det blev av.",
              },
            ],
            next: "V50.slut",
            log: "Du gjorde en avvägning och sa vad som väljs bort.",
          }),
        },
      ],
    },
    {
      id: "V50.slut",
      case: "V50",
      title: "Juli",
      mode: "prov",
      setClock: 283560,
      cards: ["kalla_malkonflikt", "jamforelse_alla_avvagning"],
      body: (c) => [
        ...(c.is("v50_avvagt") && c.knows("du", "v50_utanfor")
          ? [
              {
                text: "Natten har tre sjuksköterskor. En av de nya går med Dragan. Hon har fått två veckor i augusti och säger att hon inte visste att man fick fråga.",
              },
            ]
          : []),
        ...(c.is("v50_avvagt") && !c.knows("du", "v50_utanfor")
          ? [
              {
                text: "Alla fick tre veckor. En av de nya går ensam med en undersköterska på natten och ringer bakjouren tre gånger.",
              },
            ]
          : []),
        ...(!c.is("v50_avvagt")
          ? [
              {
                text: "Juli är grön i schemat. Hyrbemanningen fick inte fram fler än två. Nätterna går med två sjuksköterskor.",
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

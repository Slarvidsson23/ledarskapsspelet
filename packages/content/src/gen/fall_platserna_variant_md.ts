// Genererad från packages/content/fall/platserna.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_platserna_variant_md: FallFil = {
  info: {
    id: "V49",
    title: "Platserna i simskolan",
    arena: "idrott",
    ansvar: "samordnare",
    karna: "malkonflikten",
    uppdrag:
      "Du samordnar en simklubbs simskola. Badhuset har dragit in en av två bassängtider, och det finns hälften så många platser som anmälda barn.",
  },
  quest: undefined,
  facts: {
    v49_utanfor:
      "Lejla säger att elva av de anmälda barnen kommer från skolan i Ängen, som inte har simundervisning i år eftersom bussen dragits in. För dem är simskolan det enda sättet att lära sig simma före sjuan.",
    v49_dok:
      "Underlag: Anmälningar till vårens simskola | Platser: 40 (förut 80). ¶ Anmälda: 84. ¶ Regel: ”Först till kvarn, syskon i mån av plats.” ¶ Skolan i Ängen: simundervisning inställd vt 2027.",
  },
  characters: {
    lejla: {
      id: "lejla",
      name: "Lejla Hasić",
      role: "simlärare",
      mandate: "Har undervisat i simskolan i sex år. Känner de flesta familjer.",
    },
    kent_o: {
      id: "kent_o",
      name: "Kent Olsson",
      role: "klubbens ordförande",
      mandate: "Beslutar om simskolans regler.",
    },
  },
  start: false,
  offer: {
    id: "o-V49",
    scene: "V49.start",
    kind: "prov",
    skill: "F13",
    crits: ["M1", "M2", "M3"],
    label: "Steg C, prov: Platserna i simskolan",
    karna: "malkonflikten",
  },
  scenes: [
    {
      id: "V49.start",
      case: "V49",
      title: "Anmälningslistan",
      mode: "prov",
      setClock: 12540,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v49_dok" }],
      body: (c) => [
        {
          text: "Anmälningslistan ligger utskriven på bordet i klubbrummet, åttiofyra namn med gul överstrykning för de fyrtio första. Lejla har läst den två gånger.",
        },
        { who: "lejla", text: "”Det räcker inte. Vad gör vi?”" },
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
          label: "”Vi kortar lektionerna till en halvtimme och tar in alla.”",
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
            next: "V49.vem",
            log: "Du föreslog något som ser ut att ge alla allt.",
          }),
        },
        {
          id: "regel",
          label: "”Vi följer regeln: först till kvarn, tills det är fullt.”",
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
            next: "V49.vem",
            log: "Du föll tillbaka på regeln.",
          }),
        },
        {
          id: "namnge",
          label:
            "”Vi kan inte ge alla en riktig simskola i vår. Antingen får hälften lära sig, eller får ingen tillräckligt. Vi måste välja vilket, och säga det.”",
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
            next: "V49.vem",
            log: "Du sa vad som står mot vad.",
          }),
        },
      ],
    },
    {
      id: "V49.vem",
      case: "V49",
      title: "Vem som inte syns",
      mode: "prov",
      setClock: 12555,
      body: () => [
        {
          text: "Lejla tittar på namnen igen. ”Det är många jag inte känner igen. Och några som brukar komma står inte med.”",
        },
      ],
      choices: [
        {
          id: "har",
          label: "Räkna på listan: ålder, syskon, när de anmälde sig",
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
            next: "V49.avvagning",
            log: "Du räknade på dem som är här.",
          }),
        },
        {
          id: "utanfor",
          label: "Fråga Lejla vilka hon inte känner igen, och varför de anmält sig i år",
          detail: "Fem minuter av den tid ni har kvar. Svaret kan göra valet svårare.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "learn", who: ["du"], fact: "v49_utanfor" }],
            observe: [
              {
                skill: "F13",
                crit: "M2",
                level: "visat",
                why: "Du tog reda på vem som bär kostnaden utanför rummet.",
              },
            ],
            next: "V49.avvagning",
            log: "Du frågade efter dem som inte är här.",
          }),
        },
        {
          id: "egna",
          label: "Tänk på simlärarna: vad orkar ni med när föräldrarna blir arga?",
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
            next: "V49.avvagning",
            log: "Du tänkte på din egen grupp.",
          }),
        },
      ],
    },
    {
      id: "V49.avvagning",
      case: "V49",
      title: "Ordföranden",
      mode: "prov",
      setClock: 12580,
      body: (c) => [
        ...(c.knows("du", "v49_utanfor")
          ? [{ kind: "tanke" as const, text: "Elva barn från Ängen, utan simundervisning i skolan i år." }]
          : []),
        { who: "kent_o", text: "”Gör det ni tycker är bäst. Jag litar på er.”" },
      ],
      choices: [
        {
          id: "skjut",
          label: "”Kent, du är ordförande. Du måste bestämma.”",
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
            next: "V49.slut",
            log: "Du sköt beslutet vidare.",
          }),
        },
        {
          id: "lova",
          label: "Ta de fyrtio första och lova resten plats i höst",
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
            next: "V49.slut",
            log: "Du gav besked och lovade mer senare.",
          }),
        },
        {
          id: "avvag_utanfor",
          label:
            "Ge barnen från Ängen och de äldsta som inte kan simma plats först. Skriv till de övriga varför, och tipsa om kommunens sommarsimskola",
          detail:
            "Någon kommer att bli besviken, och du avviker från det vanliga utan att den som beslutar sett hur.",
          minutes: 5,
          when: (c) => c.knows("du", "v49_utanfor"),
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "v49_avvagt", v: true }],
            observe: [
              {
                skill: "F13",
                crit: "M3",
                level: "visat",
                why: "Du valde med skäl och sa vad som prioriteras bort och för vem, också för dem som inte är i rummet.",
              },
            ],
            next: "V49.slut",
            log: "Du gjorde en avvägning och sa vad som väljs bort.",
          }),
        },
        {
          id: "avvag",
          label:
            "Ge de äldsta som inte kan simma plats först. Skriv till de övriga varför, och tipsa om kommunens sommarsimskola",
          detail: "Någon kommer att bli besviken, och du får säga det till dem.",
          minutes: 5,
          when: (c) => !c.knows("du", "v49_utanfor"),
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "v49_avvagt", v: true }],
            observe: [
              {
                skill: "F13",
                crit: "M3",
                level: "visat",
                why: "Du valde med skäl och sa vad som prioriteras bort, till dem som bär det, innan det blev av.",
              },
            ],
            next: "V49.slut",
            log: "Du gjorde en avvägning och sa vad som väljs bort.",
          }),
        },
      ],
    },
    {
      id: "V49.slut",
      case: "V49",
      title: "Juni",
      mode: "prov",
      setClock: 224220,
      cards: ["kalla_malkonflikt", "jamforelse_alla_avvagning"],
      body: (c) => [
        ...(c.is("v49_avvagt") && c.knows("du", "v49_utanfor")
          ? [
              {
                text: "Nio av barnen från Ängen tog simborgarmärket i juni. Några föräldrar var arga i januari. En av dem är ledare i sommarsimskolan nu.",
              },
            ]
          : []),
        ...(c.is("v49_avvagt") && !c.knows("du", "v49_utanfor")
          ? [
              {
                text: "De äldsta tog simborgarmärket. Barnen från Ängen hamnade sist på listan, och ingen visste varför de anmält sig.",
              },
            ]
          : []),
        ...(!c.is("v49_avvagt")
          ? [
              {
                text: "Simskolan fylldes på tolv minuter. Barnen från Ängen anmälde sig sist; ingen av dem kom in.",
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

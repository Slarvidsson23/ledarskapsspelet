// Genererad från packages/content/fall/medlemsbladet.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_medlemsbladet_variant_md: FallFil = {
  info: {
    id: "V35",
    title: "Medlemmarna som försvann",
    arena: "forening",
    ansvar: "fortroendevald",
    karna: "initiativet",
    uppdrag:
      "Du sitter i styrelsen för en friluftsförening. Medlemmarna blir färre, och alla tycker att något måste göras.",
  },
  quest: undefined,
  facts: {
    v35_behov:
      "Sju av tio som slutade de senaste två åren var med på en enda tur och kom aldrig tillbaka. Ingen hörde av sig till dem efter turen.",
    v35_dok:
      "Underlag: Medlemsregistret | 2024: 212 medlemmar. 2026: 164. ¶ Av dem som slutade: 34 var med på en tur, 9 på fler. ¶ Uppföljning efter första turen: ingen rutin. ¶ Hemsidan: senast uppdaterad 2023.",
  },
  characters: {
    annika: {
      id: "annika",
      name: "Annika Rönn",
      role: "ordförande",
      mandate: "Leder styrelsen, som beslutar om föreningens aktiviteter.",
    },
  },
  start: false,
  offer: {
    id: "o-V35",
    scene: "V35.start",
    kind: "prov",
    skill: "F8",
    crits: ["T1", "T2", "T3"],
    label: "Steg B, prov: Medlemmarna som försvann",
    karna: "initiativet",
  },
  scenes: [
    {
      id: "V35.start",
      case: "V35",
      title: "Styrelsemötet",
      mode: "prov",
      setClock: 42900,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v35_dok" }],
      body: (c) => [
        {
          text: "Styrelsen sitter i föreningslokalen med kartor på väggarna och en termos som är tom sedan halv åtta. Alla har sagt att föreningen syns för lite. Du har länge velat göra en ny hemsida; du har skisser i en mapp.",
        },
        { who: "annika", text: "”Vi är överens om att något måste göras. Vad?”" },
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
          id: "roligt",
          label: "Föreslå att ni gör en ny hemsida",
          detail:
            "Du kan det och har tänkt på det länge. Det svarar på något som är sant, och det är roligt.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F8",
                crit: "T3",
                level: "ej",
                why: "Det är ett initiativ du själv tycker är viktigt. Underlaget visar att det som kostar är något annat, och mindre.",
              },
            ],
            next: "V35.omfang",
            log: "Du föreslog det du helst ville göra.",
          }),
        },
        {
          id: "kansla",
          label: "Föreslå en reklamkampanj i lokaltidningen",
          detail: "Det tar sig an något som alla har känt. Om det är det som kostar vet ingen.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F8",
                crit: "T3",
                level: "delvis",
                why: "Det är närmare behovet, men det svarar mot en känsla, inte mot det underlaget visar.",
              },
            ],
            next: "V35.omfang",
            log: "Du föreslog något som svarar på en känsla.",
          }),
        },
        {
          id: "underlag",
          label:
            "Peka på registret: de flesta som slutar har varit med på en enda tur. Föreslå att ni hör av er till nya efter första turen",
          detail: "Du har läst underlaget, och det betyder att du inte föreslår det du helst vill.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "learn", who: ["du"], fact: "v35_behov" },
              { t: "set", k: "v35_ratt", v: true },
            ],
            observe: [
              {
                skill: "F8",
                crit: "T3",
                level: "visat",
                why: "Underlaget visar var det kostar, och initiativet svarar mot det, inte mot det som vore roligast.",
              },
            ],
            next: "V35.omfang",
            log: "Du pekade på det underlaget visar.",
          }),
        },
      ],
    },
    {
      id: "V35.omfang",
      case: "V35",
      title: "Hur konkret",
      mode: "prov",
      setClock: 42975,
      body: () => [{ text: "Annika skriver på blädderblocket. ”Bra. Hur gör vi konkret?”" }],
      choices: [
        {
          id: "borde",
          label: "”Vi borde ta bättre hand om de nya.”",
          detail: "Inget löfte som kan brytas, och alla håller med. Det har sagts förut.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F8",
                crit: "T1",
                level: "ej",
                why: "”Vi borde” har ingen omfattning, ingen tid och ingen som gör det.",
              },
            ],
            next: "V35.forma",
            log: "Du sa att ni borde göra något.",
          }),
        },
        {
          id: "stort",
          label: "”Vi startar ett mentorsprogram för alla nya medlemmar.”",
          detail: "Det visar att du menar allvar. Det är för stort för att någon ska kunna säga ja i dag.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F8",
                crit: "T1",
                level: "delvis",
                why: "Förslaget har en riktning, men det är för stort för att pröva och tar över beslut som inte är era.",
              },
            ],
            next: "V35.forma",
            log: "Du föreslog något stort.",
          }),
        },
        {
          id: "prova",
          label:
            "”Under våren ringer turledaren varje ny deltagare veckan efter turen. Jag ringer efter de två första turerna. Vi räknar hur många som kommer tillbaka i juni.”",
          detail: "Du lovar själv något du kan misslyckas med inför alla.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F8",
                crit: "T1",
                level: "visat",
                why: "Ett nästa steg med omfattning, tid och någon som gör det, och en punkt då ni vet om det hjälpte.",
              },
            ],
            next: "V35.forma",
            log: "Du föreslog ett avgränsat försök.",
          }),
        },
      ],
    },
    {
      id: "V35.forma",
      case: "V35",
      title: "Efter mötet",
      mode: "prov",
      setClock: 44280,
      body: () => [
        {
          text: "Mötet slutade utan beslut, som vanligt när klockan blir nio. Du har tillgång till föreningens medlemsutskick och kan skicka till alla turledare.",
        },
      ],
      choices: [
        {
          id: "kor",
          label: "Skicka ut till turledarna att de ska ringa nya deltagare från och med nu",
          detail: "Det blir av, och ingen behöver ta ställning till något.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F8",
                crit: "T2",
                level: "ej",
                why: "Du genomförde innan den som beslutar och gruppen kunnat säga ja, nej eller ändra.",
              },
            ],
            next: "V35.slut",
            log: "Du satte igång själv.",
          }),
        },
        {
          id: "fraga_alla",
          label: "Skriv i styrelsens chatt: ”Hur vill ni göra med de nya?”",
          detail: "Alla får säga sitt, och ingen kan säga att du tog över.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F8",
                crit: "T2",
                level: "delvis",
                why: "Frågan är öppen för alla men föreslår ingenting. Ingen vet vad de säger ja eller nej till.",
              },
            ],
            next: "V35.slut",
            log: "Du frågade alla vad de ville.",
          }),
        },
        {
          id: "forankra",
          label:
            "Skicka förslaget till Annika och fråga två turledare om de är med. Be om svar före nästa tur",
          detail: "Tio minuter, och svaret kan bli nej eller en ändring som gör förslaget mindre ditt.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "v35_forankrat", v: true }],
            observe: [
              {
                skill: "F8",
                crit: "T2",
                level: "visat",
                why: "Den som beslutar fick ett tydligt förslag hen kan säga ja, nej eller ändra till, och gruppen visste vad som föreslogs och till när.",
              },
            ],
            next: "V35.slut",
            log: "Du skickade förslaget till den som beslutar och sedan till gruppen.",
          }),
        },
      ],
    },
    {
      id: "V35.slut",
      case: "V35",
      title: "Juni",
      mode: "prov",
      setClock: 234420,
      cards: ["kalla_initiativ", "jamforelse_roligt_behov"],
      body: (c) => [
        ...(c.is("v35_forankrat") && c.is("v35_ratt")
          ? [
              {
                text: "Av tjugotvå nya i våras har femton varit med på fler turer. En av turledarna har börjat skicka bilder från turen till alla nya dagen efter.",
              },
            ]
          : []),
        ...(!c.is("v35_forankrat")
          ? [{ text: "Medlemsregistret har krympt med elva till. Den nya hemsidan är på gång." }]
          : []),
        ...(c.is("v35_forankrat") && !c.is("v35_ratt")
          ? [
              {
                text: "Ni har prövat det ni bestämde. Registret har krympt ungefär lika mycket som förra året.",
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

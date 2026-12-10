// Genererad från packages/content/fall/disken.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_disken_variant_md: FallFil = {
  info: {
    id: "V34",
    title: "Disken efter lunchen",
    arena: "naringsliv",
    ansvar: "medarbetare",
    karna: "initiativet",
    uppdrag:
      "Du är kock på en lunchrestaurang. Alla klagar på att disken blir sen varje dag, men ingen gör något.",
  },
  quest: undefined,
  facts: {
    v34_behov:
      "Tre fjärdedelar av väntetiden i disken kommer av att alla bleck kommer på en gång efter 13.15. Diskmaskinen står stilla mellan 11 och 13.",
    v34_dok:
      "Underlag: Diskmaskinens logg, två veckor | 11.00–13.00: 4 körningar i snitt. ¶ 13.15–14.30: 31 körningar i snitt. ¶ Personal i disk: en person från 13.00. ¶ Klagomål från kvällspersonalen: ”Inga rena bleck kl 15.”",
  },
  characters: {
    ingvar: {
      id: "ingvar",
      name: "Ingvar Sjö",
      role: "ägare och köksmästare",
      mandate: "Beslutar om personal, inköp och hur köket arbetar.",
    },
  },
  start: false,
  offer: {
    id: "o-V34",
    scene: "V34.start",
    kind: "prov",
    skill: "F8",
    crits: ["T1", "T2", "T3"],
    label: "Steg B, prov: Disken efter lunchen",
    karna: "initiativet",
  },
  scenes: [
    {
      id: "V34.start",
      case: "V34",
      title: "Personalmötet",
      mode: "prov",
      setClock: 81525,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v34_dok" }],
      body: (c) => [
        {
          text: "Personalmötet hålls stående vid passet, med förklädena på. Alla har sagt samma sak om disken med olika ord. Någon har sagt att det var bättre när de hade den gamla maskinen. Du har länge velat byta till en ny diskmaskin med kortare program; du har till och med en offert i telefonen.",
        },
        { who: "ingvar", text: "”Okej. Disken. Vad gör vi?”" },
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
          label: "Föreslå att ni köper en ny diskmaskin med kortare program",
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
            next: "V34.omfang",
            log: "Du föreslog det du helst ville göra.",
          }),
        },
        {
          id: "kansla",
          label: "Föreslå att ni anställer en extra person i disken",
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
            next: "V34.omfang",
            log: "Du föreslog något som svarar på en känsla.",
          }),
        },
        {
          id: "underlag",
          label:
            "Peka på loggen: maskinen står still före ett och dränks efter. Föreslå att ni diskar löpande under lunchen",
          detail: "Du har läst underlaget, och det betyder att du inte föreslår det du helst vill.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "learn", who: ["du"], fact: "v34_behov" },
              { t: "set", k: "v34_ratt", v: true },
            ],
            observe: [
              {
                skill: "F8",
                crit: "T3",
                level: "visat",
                why: "Underlaget visar var det kostar, och initiativet svarar mot det, inte mot det som vore roligast.",
              },
            ],
            next: "V34.omfang",
            log: "Du pekade på det underlaget visar.",
          }),
        },
      ],
    },
    {
      id: "V34.omfang",
      case: "V34",
      title: "Hur konkret",
      mode: "prov",
      setClock: 81530,
      body: () => [
        { text: "Ingvar tittar på klockan. Kvällspersonalen kommer om en timme. ”Bra. Hur gör vi konkret?”" },
      ],
      choices: [
        {
          id: "borde",
          label: "”Vi borde tänka mer på disken framöver.”",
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
            next: "V34.forma",
            log: "Du sa att ni borde göra något.",
          }),
        },
        {
          id: "stort",
          label: "”Vi gör om hela arbetsfördelningen i köket.”",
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
            next: "V34.forma",
            log: "Du föreslog något stort.",
          }),
        },
        {
          id: "prova",
          label:
            "”I två veckor tar den som har salladsbordet bleck till disken var tjugonde minut från elva. Jag börjar i morgon. Vi tittar på loggen igen om två veckor.”",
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
            next: "V34.forma",
            log: "Du föreslog ett avgränsat försök.",
          }),
        },
      ],
    },
    {
      id: "V34.forma",
      case: "V34",
      title: "Efter mötet",
      mode: "prov",
      setClock: 81550,
      body: () => [
        {
          text: "Mötet tog slut när kvällspersonalen kom. Ingen bestämde något. Arbetsschemat för veckan hänger på kylrumsdörren, och du har en penna i fickan.",
        },
      ],
      choices: [
        {
          id: "kor",
          label: "Skriv in det nya på schemat och börja i morgon",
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
            next: "V34.slut",
            log: "Du satte igång själv.",
          }),
        },
        {
          id: "fraga_alla",
          label: "Skriv i personalchatten: ”Vad vill ni göra med disken?”",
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
            next: "V34.slut",
            log: "Du frågade alla vad de ville.",
          }),
        },
        {
          id: "forankra",
          label:
            "Skriv förslaget till Ingvar med loggen, och fråga salladspersonen om hen är med. Be om svar före tisdag",
          detail: "Tio minuter, och svaret kan bli nej eller en ändring som gör förslaget mindre ditt.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "v34_forankrat", v: true }],
            observe: [
              {
                skill: "F8",
                crit: "T2",
                level: "visat",
                why: "Den som beslutar fick ett tydligt förslag hen kan säga ja, nej eller ändra till, och gruppen visste vad som föreslogs och till när.",
              },
            ],
            next: "V34.slut",
            log: "Du skickade förslaget till den som beslutar och sedan till gruppen.",
          }),
        },
      ],
    },
    {
      id: "V34.slut",
      case: "V34",
      title: "Två veckor senare",
      mode: "prov",
      setClock: 101700,
      cards: ["kalla_initiativ", "jamforelse_roligt_behov"],
      body: (c) => [
        ...(c.is("v34_forankrat") && c.is("v34_ratt")
          ? [
              {
                text: "Loggen visar sjutton körningar före ett och sexton efter. Kvällspersonalen har rena bleck klockan tre. Någon har skrivit ”var 20:e min” på en lapp vid salladsbordet.",
              },
            ]
          : []),
        ...(!c.is("v34_forankrat")
          ? [{ text: "Disken är lika sen som förut. Kvällspersonalen har börjat diska sina egna bleck." }]
          : []),
        ...(c.is("v34_forankrat") && !c.is("v34_ratt")
          ? [
              {
                text: "Ni har prövat det ni bestämde. Disken är ungefär lika sen, och loggen ser ut som förut.",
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

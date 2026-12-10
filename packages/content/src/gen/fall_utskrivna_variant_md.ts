// Genererad från packages/content/fall/utskrivna.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_utskrivna_variant_md: FallFil = {
  info: {
    id: "V55",
    title: "Hem från sjukhuset",
    arena: "offentlig",
    ansvar: "samordnare",
    karna: "skarven",
    uppdrag:
      "Du samordnar utskrivningar från en geriatrisk avdelning. Var femte patient kommer tillbaka inom en månad, och de flesta har fallit hemma.",
  },
  quest: undefined,
  facts: {
    v55_glapp:
      "Avdelningens fallriskbedömning görs dagen före utskrivning. Hemtjänstens första besök sker tre dagar efter. Sju av tio fall hände de första tre dagarna.",
    v55_kunskap:
      "Ann-Britt vet vilka patienter som faller och varför: trösklar, mattor, mediciner som ändrats. Hon har bett om fallriskbedömningen i flera år men får den med posten.",
    v55_dok:
      "Underlag: Återinskrivningar, senaste året | 212 utskrivna, 43 tillbaka inom 30 dagar. ¶ Orsak: fall i hemmet 31. ¶ Fallriskbedömning: dagen före utskrivning, i journalen. ¶ Hemtjänstens första besök: i snitt dag 3.",
  },
  characters: {
    ann_britt: {
      id: "ann_britt",
      name: "Ann-Britt Holm",
      role: "samordnare i kommunens hemtjänst",
      mandate: "Har tagit emot utskrivna patienter i femton år. Planerar första veckan hemma.",
    },
    ludvig: {
      id: "ludvig",
      name: "Ludvig Ek",
      role: "arbetsterapeut i kommunen",
      mandate: "Gör hembesök när han får en remiss. Känner många på avdelningen.",
    },
  },
  start: false,
  offer: {
    id: "o-V55",
    scene: "V55.start",
    kind: "prov",
    skill: "F15",
    crits: ["X1", "X2", "X3"],
    label: "Steg D, prov: Hem från sjukhuset",
    karna: "skarven",
  },
  scenes: [
    {
      id: "V55.start",
      case: "V55",
      title: "Avdelningsmötet",
      mode: "prov",
      setClock: 395340,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v55_dok" }],
      body: (c) => [
        {
          text: "Avdelningsmötet har siffrorna på skärmen. Verksamhetschefen vill att avdelningen förkortar vårdtiderna med en dag. Det är det som mäts. De som kommer tillbaka räknas på en annan rad.",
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
          id: "egen",
          label: "Lägg kraften på att korta vårdtiderna, som verksamheten mäts på",
          detail: "Ett mål som alla förstår. Det som händer efter er är någon annans ansvar.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F15",
                crit: "X1",
                level: "ej",
                why: "Du optimerar den egna gruppens del. Underlaget säger att många tappas i skarven efter er.",
              },
            ],
            next: "V55.kontakt",
            log: "Du lade kraften på den egna gruppen.",
          }),
        },
        {
          id: "fraga_egna",
          label: "Fråga avdelningens sjuksköterskor vad de tror händer efter hemgång",
          detail: "En kvart. De får säga vad de är oroliga för. Det du får höra är vad de tror.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            observe: [
              {
                skill: "F15",
                crit: "X1",
                level: "delvis",
                why: "Du tittar på övergången, men ser bara er sida av den.",
              },
            ],
            next: "V55.kontakt",
            log: "Du frågade dina egna.",
          }),
        },
        {
          id: "glappet",
          label:
            "Lägg avdelningens utskrivningar och hemtjänstens första besök bredvid varandra: när faller de?",
          detail: "En kväll med siffror och två scheman.",
          minutes: 120,
          resolve: () => ({
            minutes: 120,
            effects: [{ t: "learn", who: ["du"], fact: "v55_glapp" }],
            observe: [
              {
                skill: "F15",
                crit: "X1",
                level: "visat",
                why: "Du såg hur er del hänger ihop med den andra gruppens, och var i skarven de tappas.",
              },
            ],
            next: "V55.kontakt",
            log: "Du jämförde grupperna och såg glappet.",
          }),
        },
      ],
    },
    {
      id: "V55.kontakt",
      case: "V55",
      title: "Vem i kommunen",
      mode: "prov",
      setClock: 398040,
      body: () => [
        {
          text: "Du behöver någon i kommunen. Ann-Britt planerar första veckan hemma och har gjort det i femton år. Ludvig är arbetsterapeut och känner många på avdelningen. Avdelningens ledningsgrupp har ett möte med kommunen i november.",
        },
      ],
      choices: [
        {
          id: "samordnaren",
          label: "Kontakta hemtjänstens samordnare",
          detail: "Hen har formellt hand om övergången, och kan ha hört samma klagomål länge.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [
              { t: "learn", who: ["du"], fact: "v55_kunskap" },
              { t: "set", k: "v55_kontakt", v: true },
            ],
            observe: [
              {
                skill: "F15",
                crit: "X3",
                level: "visat",
                why: "Den formella samordnaren är den som tar emot och vet vilka som tappas och varför. Kontakten byggdes dit kunskapen finns.",
              },
            ],
            next: "V55.overlamning",
            log: "Du kontaktade samordnaren.",
          }),
        },
        {
          id: "informell",
          label: "Gå direkt till Ludvig, som du känner",
          detail: "Lätt att prata med, och många litar på hen. Hen tar inte emot nya.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            observe: [
              {
                skill: "F15",
                crit: "X3",
                level: "delvis",
                why: "Hen är en bra väg in, men den som vet vilka som tappas och varför är samordnaren.",
              },
            ],
            next: "V55.overlamning",
            log: "Du gick till någon du kände.",
          }),
        },
        {
          id: "styrelsen",
          label: "Ta upp det på ledningsgruppens möte med kommunen i november",
          detail: "Formellt, och det kan bli ett beslut. Det kommer när skarven redan har passerat.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F15",
                crit: "X3",
                level: "ej",
                why: "Du stannar i den egna kretsen. Ingen i den andra gruppen har fått frågan.",
              },
            ],
            next: "V55.overlamning",
            log: "Du tog det i den egna kretsen.",
          }),
        },
      ],
    },
    {
      id: "V55.overlamning",
      case: "V55",
      title: "Överlämningen",
      mode: "prov",
      setClock: 405240,
      body: (c) => [
        ...(c.is("v55_kontakt")
          ? [
              {
                text: "Ann-Britt sa att hon har bett om fallriskbedömningen i flera år. Hon får den med posten, en vecka efter att patienten kommit hem.",
              },
            ]
          : []),
        { text: "Nästa vecka skrivs sex patienter ut." },
      ],
      choices: [
        {
          id: "lista",
          label: "Skicka fallriskbedömningarna till hemtjänstens gemensamma adress vid utskrivning",
          detail: "En timme att skriva, och allt du vet finns med.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            observe: [
              {
                skill: "F15",
                crit: "X2",
                level: "ej",
                why: "Listan lämnar över utan att du vet om den togs emot, eller av vem.",
              },
            ],
            next: "V55.slut",
            log: "Du skickade en lista.",
          }),
        },
        {
          id: "delad",
          label: "Lägg bedömningarna i det gemensamma journalsystemet, så att kommunen kan läsa dem",
          detail: "Allt finns på ett ställe. Någon måste läsa det.",
          minutes: 45,
          resolve: () => ({
            minutes: 45,
            observe: [
              {
                skill: "F15",
                crit: "X2",
                level: "delvis",
                why: "Informationen finns, men överlämningen saknar en tid och någon som kvitterar den.",
              },
            ],
            next: "V55.slut",
            log: "Du lade det i ett delat dokument.",
          }),
        },
        {
          id: "mote",
          label:
            "Ring hemtjänstens samordnare dagen före varje utskrivning och gå igenom fallrisken. Hen bekräftar att första besöket blir dag ett",
          detail: "En extra träff när alla trodde att det var klart.",
          minutes: 90,
          resolve: () => ({
            minutes: 90,
            effects: [{ t: "set", k: "v55_kvittens", v: true }],
            observe: [
              {
                skill: "F15",
                crit: "X2",
                level: "visat",
                why: "Överlämningen har vad, vem och när, och den som tar emot kvitterar.",
              },
            ],
            next: "V55.slut",
            log: "Du ordnade en överlämning med kvittens.",
          }),
        },
      ],
    },
    {
      id: "V55.slut",
      case: "V55",
      title: "Tre månader senare",
      mode: "prov",
      setClock: 526380,
      cards: ["kalla_samordna", "jamforelse_formell_informell"],
      body: (c) => [
        ...(c.is("v55_kvittens") && c.is("v55_kontakt")
          ? [
              {
                text: "Tre av femtio utskrivna kom tillbaka efter fall. Ann-Britt har lagt till fallrisken i sitt första besök. Avdelningen och hemtjänsten har ett samtal varje morgon klockan nio.",
              },
            ]
          : []),
        ...(c.is("v55_kvittens") && !c.is("v55_kontakt")
          ? [
              {
                text: "Samtalen dagen före blev av, men med Ludvig, som inte planerar besöken. Återinskrivningarna minskade lite.",
              },
            ]
          : []),
        ...(!c.is("v55_kvittens")
          ? [{ text: "Vårdtiderna är en dag kortare. Återinskrivningarna efter fall är fler än förut." }]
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

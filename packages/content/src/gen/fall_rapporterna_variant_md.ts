// Genererad från packages/content/fall/rapporterna.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_rapporterna_variant_md: FallFil = {
  info: {
    id: "V41",
    title: "Månadsrapporten",
    arena: "naringsliv",
    ansvar: "samordnare",
    karna: "overenskommelsen",
    uppdrag:
      "Du är controller på ett fastighetsbolag. Månadsrapporten har varit sen tre månader i rad, alla vet varför, och mötet håller på att ta slut.",
  },
  quest: undefined,
  facts: {
    v41_olika:
      "Lotten menar att Frans gör avstämningen två dagar tidigare. Frans menar att han automatiserar den, vilket tar en månad att bygga.",
    v41_dok:
      "Underlag: Månadsrapporten | Januari: 4 dagar sen. Februari: 6 dagar. Mars: 5 dagar. ¶ Flaskhals: avstämning av hyresreskontran, 2 dagar manuellt. ¶ Mötet slutar 11.00. Klockan är 10.54.",
  },
  characters: {
    frans: {
      id: "frans",
      name: "Frans Holm",
      role: "redovisningsekonom",
      mandate: "Har behörighet till hyressystemet och gör avstämningen.",
    },
    lotten: {
      id: "lotten",
      name: "Lotten Bjur",
      role: "ekonomichef",
      mandate: "Beslutar om ekonomiavdelningens rutiner.",
    },
  },
  start: false,
  offer: {
    id: "o-V41",
    scene: "V41.start",
    kind: "prov",
    skill: "F10",
    crits: ["V1", "V2", "V3"],
    label: "Steg B, prov: Månadsrapporten",
    karna: "overenskommelsen",
  },
  scenes: [
    {
      id: "V41.start",
      case: "V41",
      title: "Punkt tre",
      mode: "prov",
      setClock: 143214,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v41_dok" }],
      body: (c) => [
        {
          text: "Avdelningsmötet har tagit fyrtio minuter. Alla har sagt att avstämningen är flaskhalsen. Frans sitter med datorn öppen och hyressystemet uppe.",
        },
        { who: "lotten", text: "”Det här måste lösas. Vi hjälps åt.”" },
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
          id: "alla",
          label: "”Ja, vi hjälps åt allihop.”",
          detail: "Ingen blir utpekad, och alla kan gå. Det har sagts förut.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F10",
                crit: "V1",
                level: "ej",
                why: "När alla tar det tar ingen det. Var och en kan tro att någon annan gör det.",
              },
            ],
            next: "V41.uppfoljning",
            log: "Du avslutade med att ni tar det tillsammans.",
          }),
        },
        {
          id: "fel_agare",
          label: "”Jag tar det.” Du har inte behörighet till hyressystemet.",
          detail: "En tydlig person. Hen saknar det som behövs för att göra det.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "v41_agare", v: "fel" }],
            observe: [
              {
                skill: "F10",
                crit: "V1",
                level: "delvis",
                why: "Det finns nu en ägare, men inte den som kan göra det. Nästa steg hänger på någon annan, och det har ingen sagt.",
              },
            ],
            next: "V41.uppfoljning",
            log: "Du gav det till någon som saknar det som behövs.",
          }),
        },
        {
          id: "ratt_agare",
          label:
            "”Frans, du har behörigheten och gör avstämningen. Kan du äga det här till nästa vecka? Säg om det inte går.”",
          detail: "En minut. Hen har mycket att göra och kan säga nej inför alla.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "v41_agare", v: "ratt" }],
            observe: [
              {
                skill: "F10",
                crit: "V1",
                level: "visat",
                why: "En namngiven person som kan göra det fick frågan, med en tid och möjlighet att säga nej.",
              },
            ],
            next: "V41.uppfoljning",
            log: "Du bad den som kan göra det att äga det.",
          }),
        },
      ],
    },
    {
      id: "V41.uppfoljning",
      case: "V41",
      title: "Hur ni vet",
      mode: "prov",
      setClock: 143217,
      body: () => [{ text: "Tre minuter kvar. Nästa avdelningsmöte är om en månad." }],
      choices: [
        {
          id: "sen",
          label: "”Vi tar det på nästa avdelningsmöte.”",
          detail: "Det står på dagordningen, och ingen behöver göra något extra. Det är långt dit.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F10",
                crit: "V2",
                level: "delvis",
                why: "Det finns en tid, men den är så långt bort att ingen vet förrän då om något har hänt.",
              },
            ],
            next: "V41.samma",
            log: "Du satte uppföljningen långt fram.",
          }),
        },
        {
          id: "oppen",
          label: "”Hör av er om något dyker upp.”",
          detail: "Inget att boka in. Det har ingen tid och ingen som frågar.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F10",
                crit: "V2",
                level: "ej",
                why: "Uppföljningen lämnas öppen. Ingen vet när ni ser om det blivit gjort.",
              },
            ],
            next: "V41.samma",
            log: "Du lämnade uppföljningen öppen.",
          }),
        },
        {
          id: "bestamd",
          label:
            "”Skicka en rad på fredag om hur du tänker göra, så ser vi att det är igång. Jag frågar om inget kommit.”",
          detail: "Du lovar att fråga, och om det inte kommit får du påminna någon som har mycket att göra.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "v41_uppfoljning", v: true }],
            observe: [
              {
                skill: "F10",
                crit: "V2",
                level: "visat",
                why: "Uppföljningen har en tid, en plats och någon som frågar om den uteblir.",
              },
            ],
            next: "V41.samma",
            log: "Du bestämde en tid och sa att du frågar annars.",
          }),
        },
      ],
    },
    {
      id: "V41.samma",
      case: "V41",
      title: "Avstämningen",
      mode: "prov",
      setClock: 143219,
      body: () => [
        { text: "Lotten har rest sig." },
        { who: "lotten", text: "”Bra. Då blir avstämningen snabbare.”" },
        { who: "frans", text: "”Jag tittar på hur den kan bli snabbare.”" },
      ],
      choices: [
        {
          id: "tack",
          label: "”Perfekt. Tack.”",
          detail: "Mötet slutar i tid, och det låter löst.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F10",
                crit: "V3",
                level: "ej",
                why: "Ni utgår från att ni menar samma sak, trots ett tecken på motsatsen.",
              },
            ],
            next: "V41.slut",
            log: "Du tackade och avslutade.",
          }),
        },
        {
          id: "alla_med",
          label: "”Är alla med på det?”",
          detail: "En sekund, och alla får chansen. Alla säger ja.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F10",
                crit: "V3",
                level: "delvis",
                why: "Du frågade, men på ett sätt där svaret alltid blir ja.",
              },
            ],
            next: "V41.slut",
            log: "Du frågade om alla var med.",
          }),
        },
        {
          id: "stam_av",
          label:
            "”Så att vi menar samma: gör Frans avstämningen tidigare nästa månad, eller bygger han en automatik som tar längre tid?”",
          detail: "Mötet drar över, och någon kan uppleva att du ifrågasätter.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "learn", who: ["du"], fact: "v41_olika" },
              { t: "set", k: "v41_samma", v: true },
            ],
            observe: [
              {
                skill: "F10",
                crit: "V3",
                level: "visat",
                why: "Du sa med egna ord vad som bestämts och frågade om det stämmer. Då kom det fram att ni menade olika saker.",
              },
            ],
            next: "V41.slut",
            log: "Du stämde av vad ni menade.",
          }),
        },
      ],
    },
    {
      id: "V41.slut",
      case: "V41",
      title: "En månad senare",
      mode: "prov",
      setClock: 183540,
      cards: ["kalla_overenskommelse", "jamforelse_ja_samma"],
      body: (c) => [
        ...(c.is("v41_samma")
          ? [
              {
                text: "Frans gjorde avstämningen två dagar tidigare i april och bygger automatiken till juni. Aprilrapporten kom i tid.",
              },
            ]
          : []),
        ...(!c.is("v41_samma")
          ? [
              {
                text: "Frans har byggt hälften av en automatik. Aprilrapporten kom sex dagar sent, och Lotten frågar vad som hände.",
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

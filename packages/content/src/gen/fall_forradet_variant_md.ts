// Genererad från packages/content/fall/forradet.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_forradet_variant_md: FallFil = {
  info: {
    id: "V40",
    title: "Materialförrådet",
    arena: "idrott",
    ansvar: "fortroendevald",
    karna: "overenskommelsen",
    uppdrag:
      "Du sitter i styrelsen för en friidrottsklubb. Materialförrådet är så rörigt att häckar och tidtagarur försvinner, och mötet håller på att ta slut.",
  },
  quest: undefined,
  facts: {
    v40_olika:
      "Roger menar att ni köper nya hyllor och sorterar. Sixtine menar att ni inventerar först och tar bort det som är trasigt, innan något köps.",
    v40_dok:
      "Underlag: Inventarielistan, senast 2023 | 24 häckar, 6 tidtagarur, 4 startblock. ¶ Saknas enligt tränarna: 7 häckar, 3 tidtagarur. ¶ Förrådsnycklar: 9 st, varav 4 hos okända. ¶ Mötet slutar 20.30. Klockan är 20.24.",
  },
  characters: {
    sixtine: {
      id: "sixtine",
      name: "Sixtine Berg",
      role: "tränare för 13-åringarna",
      mandate: "Använder förrådet mest av alla. Har nyckel.",
    },
    roger: { id: "roger", name: "Roger Lind", role: "ordförande", mandate: "Beslutar om inköp." },
  },
  start: false,
  offer: {
    id: "o-V40",
    scene: "V40.start",
    kind: "prov",
    skill: "F10",
    crits: ["V1", "V2", "V3"],
    label: "Steg B, prov: Materialförrådet",
    karna: "overenskommelsen",
  },
  scenes: [
    {
      id: "V40.start",
      case: "V40",
      title: "Punkt sex",
      mode: "prov",
      setClock: 377064,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v40_dok" }],
      body: (c) => [
        {
          text: "Klubbstugan luktar kaffe och liniment. Punkten om förrådet kom sist igen. Alla har varit där och letat efter något de inte hittade.",
        },
        { who: "roger", text: "”Ja, det här måste vi ta tag i. Vi hjälps åt.”" },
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
            next: "V40.uppfoljning",
            log: "Du avslutade med att ni tar det tillsammans.",
          }),
        },
        {
          id: "fel_agare",
          label: "”Roger, du är ordförande. Kan du ta det?”",
          detail: "En tydlig person. Hen saknar det som behövs för att göra det.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "v40_agare", v: "fel" }],
            observe: [
              {
                skill: "F10",
                crit: "V1",
                level: "delvis",
                why: "Det finns nu en ägare, men inte den som kan göra det. Nästa steg hänger på någon annan, och det har ingen sagt.",
              },
            ],
            next: "V40.uppfoljning",
            log: "Du gav det till någon som saknar det som behövs.",
          }),
        },
        {
          id: "ratt_agare",
          label:
            "”Sixtine, du använder förrådet mest och har nyckel. Kan du äga det här till nästa vecka? Säg om det inte går.”",
          detail: "En minut. Hen har mycket att göra och kan säga nej inför alla.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "v40_agare", v: "ratt" }],
            observe: [
              {
                skill: "F10",
                crit: "V1",
                level: "visat",
                why: "En namngiven person som kan göra det fick frågan, med en tid och möjlighet att säga nej.",
              },
            ],
            next: "V40.uppfoljning",
            log: "Du bad den som kan göra det att äga det.",
          }),
        },
      ],
    },
    {
      id: "V40.uppfoljning",
      case: "V40",
      title: "Hur ni vet",
      mode: "prov",
      setClock: 377067,
      body: () => [{ text: "Tre minuter kvar. Nästa styrelsemöte är om sex veckor." }],
      choices: [
        {
          id: "sen",
          label: "”Vi tar det på nästa styrelsemöte.”",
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
            next: "V40.samma",
            log: "Du satte uppföljningen långt fram.",
          }),
        },
        {
          id: "oppen",
          label: "”Hör av er i chatten om ni vet något.”",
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
            next: "V40.samma",
            log: "Du lämnade uppföljningen öppen.",
          }),
        },
        {
          id: "bestamd",
          label:
            "”Skriv i chatten på söndag vad du hittat, så ser vi att det är igång. Jag frågar om inget kommit.”",
          detail: "Du lovar att fråga, och om det inte kommit får du påminna någon som har mycket att göra.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "v40_uppfoljning", v: true }],
            observe: [
              {
                skill: "F10",
                crit: "V2",
                level: "visat",
                why: "Uppföljningen har en tid, en plats och någon som frågar om den uteblir.",
              },
            ],
            next: "V40.samma",
            log: "Du bestämde en tid och sa att du frågar annars.",
          }),
        },
      ],
    },
    {
      id: "V40.samma",
      case: "V40",
      title: "Hyllorna",
      mode: "prov",
      setClock: 377069,
      body: () => [
        { text: "Roger står redan med jackan på i dörren." },
        { who: "roger", text: "”Bra. Då ordnar vi förrådet.”" },
        { who: "sixtine", text: "”Jag börjar med att gå igenom allt.”" },
      ],
      choices: [
        {
          id: "tack",
          label: "”Perfekt. Tack för i kväll.”",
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
            next: "V40.slut",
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
            next: "V40.slut",
            log: "Du frågade om alla var med.",
          }),
        },
        {
          id: "stam_av",
          label:
            "”Vänta, så att vi menar samma: är det nya hyllor, eller att gå igenom och slänga det trasiga först?”",
          detail: "Mötet drar över, och någon kan uppleva att du ifrågasätter.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "learn", who: ["du"], fact: "v40_olika" },
              { t: "set", k: "v40_samma", v: true },
            ],
            observe: [
              {
                skill: "F10",
                crit: "V3",
                level: "visat",
                why: "Du sa med egna ord vad som bestämts och frågade om det stämmer. Då kom det fram att ni menade olika saker.",
              },
            ],
            next: "V40.slut",
            log: "Du stämde av vad ni menade.",
          }),
        },
      ],
    },
    {
      id: "V40.slut",
      case: "V40",
      title: "Sex veckor senare",
      mode: "prov",
      setClock: 437460,
      cards: ["kalla_overenskommelse", "jamforelse_ja_samma"],
      body: (c) => [
        ...(c.is("v40_samma")
          ? [
              {
                text: "Inventarielistan är ny. Sju häckar var trasiga och kastades; tre tidtagarur låg i en låda under bänken. Hyllorna köptes efter, i rätt antal.",
              },
            ]
          : []),
        ...(!c.is("v40_samma")
          ? [
              {
                text: "Roger köpte tre nya hyllor. Sixtine hade redan slängt hälften av det som skulle stå på dem. Hyllorna står tomma.",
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

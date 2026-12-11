// Genererad från packages/content/fall/replikerna.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_replikerna: FallFil = {
  info: {
    id: "B4",
    title: "Replikerna",
    arena: "forening",
    ansvar: "fortroendevald",
    karna: "aterkopplingen",
    uppdrag:
      "Du sitter i styrelsen för en amatörteaterförening och spelar själv en roll. Tre veckor före premiären kan en av skådespelarna fortfarande inte sina repliker.",
  },
  quest: undefined,
  facts: {
    b4_natt:
      "Felix har börjat arbeta natt på ett lager sedan oktober. Han läser replikerna på bussen hem klockan sex på morgonen och somnar.",
    dok_rep:
      "Underlag: Repetitionsschemat | Premiär: lördag vecka 47. ¶ Andra akten, scen 4: Felix och du. Tre repetitioner i rad har scenen stannat, sammanlagt elva gånger, när Felix tappat repliken. ¶ Britta i protokollet från förra veckan: ”Alla ska kunna andra akten utantill till nästa genomdrag.”",
  },
  characters: {
    felix: {
      id: "felix",
      name: "Felix Wahl",
      role: "skådespelare",
      mandate: "Spelar huvudrollens bror. Har varit med i föreningen i åtta år.",
    },
    britta: {
      id: "britta",
      name: "Britta Sand",
      role: "regissör",
      mandate: "Regisserar uppsättningen och bestämmer om rollerna.",
    },
  },
  start: false,
  offer: {
    id: "o-B4",
    scene: "B4.start",
    kind: "prov",
    skill: "F9",
    crits: ["E1", "E2", "E3", "E4"],
    label: "Steg B, prov: Replikerna",
    karna: "aterkopplingen",
  },
  scenes: [
    {
      id: "B4.start",
      case: "B4",
      title: "Tisdag, repetitionen",
      mode: "prov",
      setClock: 436095,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_rep" }],
      body: (c) => [
        {
          text: "Scenen stannar igen. Felix står med handen höjd mot dig, mitt i en gest som skulle ha varit ett slag i bordet, och tittar ut i den mörka salongen.",
        },
        { who: "felix", text: "”Förlåt. Vad kommer sen?”" },
        {
          text: "Suffliören läser repliken. Det är fjärde gången i kväll. Någon i kulissen suckar, inte högt, men tillräckligt.",
        },
        {
          text: "Britta sitter på tredje raden med manuset i knät. Hon brukar säga sådant rakt ut, inför alla, och folk brukar le åt det efteråt. I kväll säger hon ingenting, och det är värre. Hon tittar på dig. Du sitter i styrelsen, och det var du som föreslog Felix till rollen.",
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
          id: "pausen",
          label:
            "Säg det i pausen, inför ensemblen, på samma sätt som Britta brukar: rakt och utan krusiduller",
          detail:
            "Det är så det brukar gå till här, och alla vet ändå. Ingen kan säga att styrelsen tittade bort.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "forum", v: "ensemblen" }],
            observe: [
              {
                skill: "F9",
                crit: "E4",
                level: "ej",
                why: "Det är så det brukar gå till, men det gäller Felix och scenen ni spelar ihop. Inför tolv personer blir det en sak om hans ansikte, innan han fått säga något.",
              },
            ],
            next: "B4.orden",
            log: "Du sa det inför ensemblen i pausen.",
          }),
        },
        {
          id: "britta",
          label: "Säg till Britta att hon som regissör måste ta det med Felix",
          detail:
            "Det är hennes uppsättning och hennes beslut om rollerna. Felix hör det från henne, inte från dig.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "forum", v: "britta" }],
            observe: [
              {
                skill: "F9",
                crit: "E4",
                level: "delvis",
                why: "Britta beslutar om rollerna, och hon kan behöva veta. Men det är er scen som stannar, och du har inte pratat med Felix själv. Han får det i andra hand.",
              },
            ],
            next: "B4.orden",
            log: "Du bad Britta ta det med Felix.",
          }),
        },
        {
          id: "efter",
          label: "Fråga Felix om ni kan gå en bit tillsammans efter repetitionen",
          detail:
            "Det blir sent, och du vill hem. Britta får inget svar i kväll om vad styrelsen tänker göra.",
          minutes: 20,
          resolve: () => ({
            minutes: 20,
            effects: [{ t: "set", k: "forum", v: "enskilt" }],
            observe: [
              {
                skill: "F9",
                crit: "E4",
                level: "visat",
                why: "Det gäller er scen och er två. Ett samtal utan publik gör att han kan svara ärligt. Britta kan få veta sedan, om det behövs.",
              },
            ],
            next: "B4.orden",
            log: "Du gick en bit med Felix efter repetitionen.",
          }),
        },
      ],
    },
    {
      id: "B4.orden",
      case: "B4",
      title: "Vad du säger",
      mode: "prov",
      setClock: 436210,
      body: (c) => [
        ...(c.flag("forum") === "ensemblen"
          ? [
              {
                text: "Det blev tyst efter att du sagt det. Felix sa ”ja, jag vet” och gick ut och rökte. Nu står ni vid cykelstället. Han har väntat på dig.",
              },
            ]
          : []),
        ...(c.flag("forum") === "britta"
          ? [
              {
                text: "Britta sa att hon tar det i nästa vecka. På väg ut hamnar du ändå bredvid Felix vid cykelstället.",
              },
            ]
          : []),
        ...(c.flag("forum") === "enskilt"
          ? [{ text: "Ni går längs ån. Det har slutat regna, och gatlyktorna speglar sig i vattnet." }]
          : []),
        { who: "felix", text: "”Du tänker säga något om replikerna.”" },
      ],
      choices: [
        {
          id: "slarvar",
          label: "”Felix, du är inte riktigt med i replikerna just nu. Jag vet att du kan bättre.”",
          detail:
            "Det är menat vänligt, och han vet att du tycker om honom. Det säger något om honom, inte om vad som hänt.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F9",
                crit: "E1",
                level: "ej",
                why: "”Inte riktigt med” och ”kan bättre” är omdömen om honom. Han får något att försvara, inte något att ändra.",
              },
              {
                skill: "F9",
                crit: "E2",
                level: "ej",
                why: "Du sa inte vad det leder till, så han vet inte varför det spelar roll för dig och för scenen.",
              },
            ],
            next: "B4.svaret",
            log: "Du sa att han inte är med i replikerna och kan bättre.",
          }),
        },
        {
          id: "inte_bra",
          label: "”Andra akten går inte så bra. Det blir lite stressigt för alla.”",
          detail: "Mjukt, och han förstår ungefär vad du menar. Han vet inte vad du syftar på.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F9",
                crit: "E1",
                level: "delvis",
                why: "Du sa inget om honom som person. Men ”går inte så bra” beskriver inte vad som hände.",
              },
              {
                skill: "F9",
                crit: "E2",
                level: "delvis",
                why: "”Stressigt för alla” är en följd, men så vag att den inte säger för vem eller hur.",
              },
            ],
            next: "B4.svaret",
            log: "Du sa att andra akten inte går så bra.",
          }),
        },
        {
          id: "konkret",
          label:
            "”Scen fyra har stannat elva gånger på tre repetitioner, när repliken inte kommit. Jag tappar min rytm, och Britta har inte kunnat jobba med något annat i scenen.”",
          detail: "Exakt, och han kan höra att du har räknat. Det är svårt att säga emot.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F9",
                crit: "E1",
                level: "visat",
                why: "Du beskrev vad som hände, med siffror, utan att säga något om vem han är.",
              },
              {
                skill: "F9",
                crit: "E2",
                level: "visat",
                why: "Du sa vad det leder till och för vem: för dig i scenen och för Brittas arbete.",
              },
            ],
            next: "B4.svaret",
            log: "Du beskrev hur ofta scenen stannat och vad det leder till.",
          }),
        },
      ],
    },
    {
      id: "B4.svaret",
      case: "B4",
      title: "Lagret",
      mode: "prov",
      setClock: 436220,
      body: () => [
        { text: "Felix sparkar lätt på cykelns framhjul." },
        {
          who: "felix",
          text: "”Jag jobbar natt nu. På ett lager. Sedan oktober.” Han drar upp axlarna. ”Jag läser på bussen hem. Sedan somnar jag.”",
        },
        { text: "Han säger det som om det vore en ursäkt han inte tror på själv." },
      ],
      choices: [
        {
          id: "ga_ur",
          label:
            "”Om tiden inte räcker kan vi ta in en ersättare för dig de här veckorna, så slipper du pressen.”",
          detail:
            "Omtänksamt, och det skyddar uppsättningen. Det är en lösning innan ni pratat om något annat.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F9",
                crit: "E3",
                level: "ej",
                why: "Du gav en lösning utan att fråga vad han tror går, och utan att säga vad som behöver bli annorlunda för att han ska kunna vara kvar.",
              },
            ],
            next: "B4.slut",
            log: "Du föreslog en ersättare för honom de här veckorna.",
          }),
        },
        {
          id: "fattar",
          label: "”Det fattar jag. Ta det i den takt du kan.”",
          detail:
            "Han blir lättad, och det är snällt. Premiären är om tre veckor, och scenen stannar fortfarande.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F9",
                crit: "E3",
                level: "ej",
                why: "Du lyssnade, men sa inte vad som behöver ändras. Det som leder till att scenen stannar finns kvar.",
              },
            ],
            next: "B4.slut",
            log: "Du sa att han kan ta det i sin takt.",
          }),
        },
        {
          id: "fraga",
          label:
            "”Jag behöver kunna lita på scen fyra till genomdraget om två veckor. Vad skulle hjälpa dig att komma dit?”",
          detail:
            "Fem minuter till i kylan. Han kan svara något som kostar dig tid, som att ni kör replikerna ihop.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "learn", who: ["du"], fact: "b4_natt" },
              { t: "set", k: "plan", v: true },
            ],
            observe: [
              {
                skill: "F9",
                crit: "E3",
                level: "visat",
                why: "Du sa vad som behöver ändras, med en tid, och frågade efter hans bild av vad som går. Han kunde föreslå något själv.",
              },
            ],
            next: "B4.slut",
            log: "Du sa vad du behöver och frågade vad som skulle hjälpa honom.",
          }),
        },
      ],
    },
    {
      id: "B4.slut",
      case: "B4",
      title: "Genomdraget",
      mode: "prov",
      setClock: 456300,
      cards: ["kalla_aterkoppling", "jamforelse_oppet_enskilt"],
      body: (c) => [
        ...(c.is("plan")
          ? [
              {
                text: "Ni har kört scen fyra i telefon på söndagar, han på väg till jobbet och du vid köksbordet. På genomdraget stannar scenen en gång. Felix slår handen i bordet precis där han ska.",
              },
            ]
          : []),
        ...(!c.is("plan")
          ? [
              {
                text: "På genomdraget stannar scen fyra tre gånger. Britta skriver något i manuset och viker ner hörnet.",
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

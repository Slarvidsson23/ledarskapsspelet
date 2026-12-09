// Genererad från packages/content/fall/skadorna.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_skadorna_variant_md: FallFil = {
  info: {
    id: "V21",
    title: "Skadorna i klubben",
    arena: "idrott",
    ansvar: "fortroendevald",
    karna: "fler-rapporter",
    uppdrag:
      "Du leder handbollssektionen. Skaderapporterna har ökat, och ordföranden vill förbjuda hoppövningar för de yngre.",
  },
  quest: undefined,
  facts: {
    v21_okning: "Skaderapporterna har ökat från två till sju per termin sedan i höstas.",
    v21_matt: "Antalet skador där barnet missat mer än en träning är detsamma, tre per termin.",
    v21_varfor:
      "I höstas fick tränarna en app där en skada rapporteras på en halv minut. Förut var det ett pappersformulär på kansliet.",
    v21_dok:
      "Underlag: Skaderapporter, ungdomssektionen | Våren: 2 rapporter. ¶ Hösten: 7 rapporter (fotled 3, knä 2, handled 1, huvud 1). ¶ Styrelsemötet söndag 11.00, punkt 4: Träningsregler för barn under 14. ¶ Sammanställt av kansliet.",
  },
  characters: {
    ann: {
      id: "ann",
      name: "Ann Sjöberg",
      role: "ordförande i klubben",
      mandate: "Styrelsen beslutar om träningsregler.",
    },
    niklas: {
      id: "niklas",
      name: "Niklas Persson",
      role: "tränare för tolvåringarna",
      mandate: "Skriver många av rapporterna. Sitter inte i styrelsen.",
    },
  },
  start: false,
  offer: {
    id: "o-V21",
    scene: "V21.start",
    kind: "prov",
    skill: "F3",
    crits: ["U1", "U2", "U3"],
    label: "Nytt prov: Skadorna i klubben",
    karna: "fler-rapporter",
  },
  scenes: [
    {
      id: "V21.start",
      case: "V21",
      title: "Onsdag kväll",
      mode: "prov",
      setClock: 4050,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v21_dok" }],
      body: (c) => [
        {
          text: "Du leder handbollssektionen. Klockan är halv åtta på onsdagskvällen, de yngsta har just gått hem, och du står i hallen och plockar ihop bollar i nätsäckar när Ann ringer.",
        },
        {
          text: "Hallen ekar när du ställer ner säcken. Det luktar svett och golvvax, och någon har glömt en blå tröja på läktaren. Ann pratar fort, som hon gör när hon redan har bestämt sig.",
        },
        {
          who: "ann",
          text: "”Sju skador den här terminen. Föräldrarna frågar. Jag vill förbjuda hoppövningar för alla under fjorton. Kan du ta fram ett förslag till styrelsemötet?”",
        },
        {
          who: "ann",
          text: "”Jag vill inte att det står i tidningen att vi lät barnen skada sig. Du kan det där med träning. Säg att du hjälper mig.”",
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
          id: "matt",
          label: "Jämför skaderapporterna med hur många barn som missat mer än en träning",
          detail:
            "En förmiddag som du egentligen inte har, och det kan se ut som att du ifrågasätter dem som rapporterar.",
          minutes: 180,
          resolve: () => ({
            minutes: 180,
            effects: [
              { t: "learn", who: ["du"], fact: "v21_okning" },
              { t: "learn", who: ["du"], fact: "v21_matt" },
            ],
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "visat",
                why: "Du jämförde rapporterna med något som inte beror på hur många som rapporterar. Det är så man skiljer fler händelser från fler rapporter.",
              },
            ],
            next: "V21.fraga",
            log: "Du jämförde rapporterna med frånvaron efter skador.",
          }),
        },
        {
          id: "rapporter",
          label: "Gå igenom alla skaderapporter sedan i fjol",
          detail: "En timme. Du får en bild av vad som skrivs, men inte av vad som händer.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            effects: [{ t: "learn", who: ["du"], fact: "v21_okning" }],
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "delvis",
                why: "Du ser att rapporterna ökat och när. Men rapporterna säger inte om det händer mer eller om fler säger till.",
              },
            ],
            next: "V21.fraga",
            log: "Du gick igenom rapporterna.",
          }),
        },
        {
          id: "direkt",
          label: "Börja skriva ett förslag om förbud mot hoppövningar",
          detail: "Tio minuter, och fler rapporter brukar betyda mer problem. Ett besked i dag lugnar.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F3",
                crit: "U1",
                level: "ej",
                why: "Du utgick från att fler rapporter betyder fler händelser. Det kan vara tvärtom.",
              },
            ],
            next: "V21.fraga",
            log: "Du började på ett förslag om skärpning direkt.",
          }),
        },
      ],
    },
    {
      id: "V21.fraga",
      case: "V21",
      title: "De som rapporterar",
      mode: "prov",
      setClock: 5400,
      body: (c) => [
        ...(c.knows("du", "v21_matt")
          ? [
              {
                kind: "tanke" as const,
                text: "Fler rapporter, men inte fler barn som missat träning. Antingen skadar sig fler lindrigt, eller så rapporteras mer.",
              },
            ]
          : []),
        {
          text: "Niklas står vid sidlinjen på torsdagens träning med telefonen i handen och ett plåster runt ena tummen. Han nickar när du kommer, utan att släppa blicken från planen.",
        },
      ],
      choices: [
        {
          id: "fraga",
          label: "Fråga Niklas och två till som rapporterar varför de skriver oftare nu",
          detail: "En halvtimme och tre samtal. De kan tro att det är något fel med att de skriver.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "learn", who: ["du"], fact: "v21_varfor" }],
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "visat",
                why: "Du frågade dem som använder rutinen innan något ändras. Det var de som visste vad som ändrats.",
              },
            ],
            next: "V21.forslag",
            log: "Du frågade dem som rapporterar.",
          }),
        },
        {
          id: "skicka",
          label: "Skicka ut en enkät till alla om rapporteringen",
          detail: "Alla får säga något på samma villkor, anonymt. Svaren kommer om en vecka.",
          minutes: 20,
          resolve: () => ({
            minutes: 20,
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "delvis",
                why: "Alla får svara, men en enkät om rapportering får ofta svar från dem som redan rapporterar, och ingen kan följa upp ett svar.",
              },
            ],
            next: "V21.forslag",
            log: "Du skickade ut en enkät.",
          }),
        },
        {
          id: "chef",
          label: "Låt Ann bestämma, hon har mandatet",
          detail: "Hon har mandatet och vill ha det klart, och det är hennes ansvar i slutändan.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F3",
                crit: "U2",
                level: "ej",
                why: "Ann kan besluta, men ingen av dem som ska följa rutinen har fått säga något.",
              },
            ],
            next: "V21.forslag",
            log: "Du lät Ann bestämma.",
          }),
        },
      ],
    },
    {
      id: "V21.forslag",
      case: "V21",
      title: "Förslaget",
      mode: "prov",
      setClock: 9300,
      body: (c) => [
        ...(c.knows("du", "v21_varfor")
          ? [
              {
                who: "niklas",
                text: "”Förut var det ett papper på kansliet, så man brydde sig bara om det var något allvarligt. Nu tar det en halv minut i appen.”",
              },
            ]
          : []),
        { text: "Ann vill ha förslaget till styrelsemötet." },
      ],
      choices: [
        {
          id: "behall",
          label:
            "Föreslå att appen behålls, att tränarna får en sammanställning varje termin och att ni jämför med frånvaron igen till våren",
          detail:
            "Mer arbete varje månad, för dig och för dem som rapporterar, och ingen ser något resultat än.",
          minutes: 30,
          when: (c) => c.knows("du", "v21_matt"),
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "set", k: "v21_beslut", v: "behall" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "visat",
                why: "Rapporterna ökade men frånvaron efter skador gjorde det inte. Att behålla rutinen och svara dem som rapporterar gör att den fortsätter användas.",
              },
            ],
            next: "V21.slut",
            log: "Du föreslog att behålla rutinen och svara på varje rapport inom en vecka.",
          }),
        },
        {
          id: "behall_ovetande",
          label:
            "Föreslå att appen behålls, att tränarna får en sammanställning varje termin och att ni jämför med frånvaron igen till våren",
          detail:
            "Mer arbete varje månad, för dig och för dem som rapporterar, och ingen ser något resultat än.",
          minutes: 30,
          when: (c) => !c.knows("du", "v21_matt"),
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "set", k: "v21_beslut", v: "behall" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "delvis",
                why: "Förslaget blev rimligt, men du visste inte om det faktiskt händer mer. Hade det gjort det, hade du behållit något som inte räcker.",
              },
            ],
            next: "V21.slut",
            log: "Du föreslog att behålla rutinen och svara på varje rapport inom en vecka.",
          }),
        },
        {
          id: "skarp",
          label:
            "Föreslå förbud mot hoppövningar under fjorton år och att varje skada ska godkännas av en styrelseledamot",
          detail: "Visar att ni tar det på allvar, och den som ser siffrorna blir lugn.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "set", k: "v21_beslut", v: "skarp" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "ej",
                why: "En extra kontroll och ett krav på förklaring gör rapporten dyrare att skriva. Det som ökat är viljan att säga till, och den är det första som försvinner.",
              },
            ],
            next: "V21.slut",
            log: "Du föreslog en skärpt rutin med extra kontroll.",
          }),
        },
        {
          id: "minska",
          label: "Föreslå att bara skador där barnet missar träning ska rapporteras",
          detail: "Färre rapporter och mindre jobb för alla. Det har varit mycket i höst.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "v21_beslut", v: "minska" }],
            observe: [
              {
                skill: "F3",
                crit: "U3",
                level: "ej",
                why: "Färre rapporter betyder inte färre händelser. Att bara rapportera de allvarliga tar bort det som gör att man ser mönster i tid.",
              },
            ],
            next: "V21.slut",
            log: "Du föreslog att bara rapportera allvarliga händelser.",
          }),
        },
      ],
    },
    {
      id: "V21.slut",
      case: "V21",
      title: "Våren",
      mode: "prov",
      cards: ["kalla_rutiner", "jamforelse_snabbt_forankrat"],
      body: (c) => [
        ...(c.flag("v21_beslut") === "behall"
          ? [
              {
                text: "Rapporterna ligger kvar på sju per termin, och frånvaron är densamma. I mars visar Niklas dig något han sett i appen: de flesta skadorna sker de sista tio minuterna. Han kortar passen själv, utan att någon bett honom.",
              },
            ]
          : []),
        ...(c.flag("v21_beslut") === "skarp"
          ? [
              {
                text: "Förbudet gäller från januari. Tränarna slutar rapportera små skador, eftersom varje rapport blir en fråga om varför de hoppade. Två föräldrar flyttar sina barn till en klubb där de får hoppa.",
              },
            ]
          : []),
        ...(c.flag("v21_beslut") === "minska"
          ? [
              {
                text: "Rapporterna går ned till två per termin, och Ann är nöjd. Att skadorna kommer i slutet av passen syns inte längre i någon statistik.",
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

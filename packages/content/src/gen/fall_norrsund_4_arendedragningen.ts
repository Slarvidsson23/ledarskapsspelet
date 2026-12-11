// Genererad från packages/content/fall/norrsund-4-arendedragningen.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_norrsund_4_arendedragningen: FallFil = {
  info: {
    id: "N4",
    title: "Ärendedragningen",
    arena: "offentlig",
    ansvar: "samordnare",
    uppdrag:
      "Du leder ärendedragningen på torsdagar. Kemal avbröt Saga två gånger i dag. Du är hans kollega, inte hans chef.",
    spar: "norrsund",
  },
  quest: undefined,
  facts: {
    n4_saga:
      "Efter mötet sa Saga att hon inte kommer att ta upp ärenden på dragningen mer. ”Det är ingen idé.”",
    n4_kemal: "Kemal hade fyra telefonpass den veckan och en överklagan som skulle in före fyra.",
    dok_anteckning:
      "Underlag: Ärendedragning, torsdag vecka 43 | 9.05 Saga: ärende Torvald, nekad hemtjänst. Kemal: ”Det där är inte en fråga för dragningen, han har fått avslag.” ¶ 9.12 Saga: ”Men om han inte förstått...” Kemal: ”Vi har fyra ärenden kvar.” ¶ 9.13 Saga drog tillbaka ärendet.",
  },
  characters: {},
  start: false,
  offer: {
    id: "o-N4",
    scene: "N4.start",
    kind: "prov",
    skill: "F9",
    crits: ["E1", "E2", "E3", "E4"],
    label: "Spåret i Norrsund, steg B: Ärendedragningen",
    efter: "N3",
  },
  scenes: [
    {
      id: "N4.start",
      case: "N4",
      title: "Efter dragningen",
      mode: "prov",
      setClock: 428270,
      freshCase: true,
      cards: ["kalla_aterkoppling", "jamforelse_oppet_enskilt"],
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_anteckning" }],
      body: (c) => [
        {
          text: "Dragningen tog slut fem minuter för tidigt. Det har aldrig hänt förut. Folk plockar ihop sina papper.",
        },
        {
          text: "Saga gick först. Hon sa inget. Kemal sitter kvar och skriver något, snabbt, med ett kort andetag mellan meningarna.",
        },
        ...(c.flag("n3_agare") === "kemal"
          ? [{ text: "Han har telefonen i morgon igen. Du såg det på schemat han gjorde." }]
          : []),
        ...(c.flag("n3_agare") === "du"
          ? [
              {
                text: "Han tackade dig för schemat i morse, i förbifarten. Det var första gången du hörde honom tacka för något.",
              },
            ]
          : []),
        { text: "Inga-Lill och Therese står kvar vid fönstret och pratar." },
      ],
      choices: [
        {
          id: "nu",
          label: "Säg det till Kemal direkt, medan alla är kvar: ”Kemal, det där var inte okej mot Saga.”",
          detail:
            "Det är nu det är färskt, och de andra såg vad som hände. Det visar att det inte går obemärkt förbi.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F9",
                crit: "E4",
                level: "ej",
                why: "Det du har att säga är till Kemal, men du sa det inför Inga-Lill och chefen. Det han hör är att han blev tillrättavisad inför andra, inte vad som hände.",
              },
            ],
            next: "N4.vad",
            log: "Du sa till Kemal inför de andra att det inte var okej.",
          }),
        },
        {
          id: "mejl",
          label: "Skriv ett mejl till Kemal i eftermiddag, så har han det svart på vitt",
          detail:
            "Du hinner formulera dig, och han kan läsa det när han har tid. Han har en överklagan som ska in före fyra.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            observe: [
              {
                skill: "F9",
                crit: "E4",
                level: "delvis",
                why: "Du undvek att säga det inför andra, men ett mejl om hur någon betedde sig blir lätt hårdare än det är tänkt, och han kan inte fråga dig något.",
              },
            ],
            next: "N4.vad",
            log: "Du skrev ett mejl till Kemal.",
          }),
        },
        {
          id: "enskilt",
          label: "Fråga Kemal om ni kan ta tio minuter, ni två, efter lunch",
          detail:
            "Han är stressad och kan undra vad det gäller hela förmiddagen. Saga vet inte att du gör något.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "n4_enskilt", v: true }],
            observe: [
              {
                skill: "F9",
                crit: "E4",
                level: "visat",
                why: "Det gäller Kemal och ingen annan, och du valde en tid och plats där han kan svara utan publik.",
              },
            ],
            next: "N4.vad",
            log: "Du bad Kemal om tio minuter efter lunch.",
          }),
        },
      ],
    },
    {
      id: "N4.vad",
      case: "N4",
      title: "Vad du säger",
      mode: "prov",
      setClock: 428465,
      body: (c) => [
        ...(c.is("n4_enskilt")
          ? [
              {
                text: "Ni sitter i det lilla rummet vid kopiatorn. Kemal har kaffe med sig och ser ut att vänta sig något.",
              },
            ]
          : []),
        ...(!c.is("n4_enskilt")
          ? [{ text: "Kemal kommer förbi din dörr senare. ”Var det något mer?”" }]
          : []),
      ],
      choices: [
        {
          id: "van",
          label: "”Du kan vara rätt hård mot folk ibland, det har jag märkt.”",
          detail: "Det är ärligt, och du har märkt det fler gånger än i dag.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F9",
                crit: "E1",
                level: "ej",
                why: "”Hård mot folk” är en bild av hur han är. Han kan inte göra något åt det, bara försvara sig. Det han gjorde i dag kan han ändra.",
              },
            ],
            next: "N4.foljden",
            log: "Du sa att han kan vara hård mot folk.",
          }),
        },
        {
          id: "avbrot",
          label: "”Du avbröt Saga på dragningen.”",
          detail: "Det är sant och kort. Han vet vad du menar.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F9",
                crit: "E1",
                level: "delvis",
                why: "Det är en handling, men den är så kort att den kan bli en anklagelse. Han kan säga att han bara höll tiden.",
              },
            ],
            next: "N4.foljden",
            log: "Du sa att han avbröt Saga.",
          }),
        },
        {
          id: "exakt",
          label:
            "”När Saga tog upp Torvald sa du två gånger att det inte var en fråga för dragningen, och hon drog tillbaka ärendet.”",
          detail: "Det kan låta som att du har skrivit ner det. Det har du.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F9",
                crit: "E1",
                level: "visat",
                why: "Du beskrev vad han sa och när, så nära det hände att han kan känna igen det. Inget om vem han är.",
              },
            ],
            next: "N4.foljden",
            log: "Du beskrev vad Kemal sa och när.",
          }),
        },
      ],
    },
    {
      id: "N4.foljden",
      case: "N4",
      title: "Vad det ledde till",
      mode: "prov",
      setClock: 428468,
      body: () => [{ text: "Kemal ser på dig. Han säger inget än." }],
      choices: [
        {
          id: "alla",
          label: "”Det blir dålig stämning för alla.”",
          detail: "Det är sant, och du slipper tala om Saga när hon inte är där.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F9",
                crit: "E2",
                level: "ej",
                why: "”Dålig stämning” är för allmänt för att han ska se vad det gjorde. Det som hände var konkret och hade ett namn.",
              },
            ],
            next: "N4.dialog",
            log: "Du sa att det blir dålig stämning.",
          }),
        },
        {
          id: "sixten",
          label: "”Torvald kanske inte har förstått sitt beslut. Nu tittar ingen på det.”",
          detail:
            "Det håller sig till ärendet och inte till Saga. Det kan låta som att du tar Sagas parti i sakfrågan.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F9",
                crit: "E2",
                level: "delvis",
                why: "Du såg en följd för ärendet, men inte den för Saga, som är den som kommer att tiga nästa gång.",
              },
            ],
            next: "N4.dialog",
            log: "Du sa att ingen tittar på Torvalds beslut nu.",
          }),
        },
        {
          id: "saga",
          label:
            "”Efteråt sa Saga att hon inte tänker ta upp ärenden på dragningen mer. Hon har just börjat göra det.”",
          detail:
            "Han kan ta det hårt. Saga har inte bett dig säga något, och du vet inte om hon vill att han får veta.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "learn", who: ["du"], fact: "n4_saga" }],
            observe: [
              {
                skill: "F9",
                crit: "E2",
                level: "visat",
                why: "Du sa vad det ledde till: den som är ny och tyst slutade prata. Det är följden som gör att det spelar roll.",
              },
            ],
            next: "N4.dialog",
            log: "Du berättade att Saga inte tänker ta upp ärenden mer.",
          }),
        },
      ],
    },
    {
      id: "N4.dialog",
      case: "N4",
      title: "Och sedan",
      mode: "prov",
      setClock: 428471,
      body: (c) => [
        ...(c.knows("du", "n4_saga") ? [{ text: "Kemal lutar sig bakåt. Han ser plötsligt trött ut." }] : []),
        {
          who: "kemal",
          text: "”Jag hade fyra telefonpass den här veckan och en överklagan som ska in före fyra. Jag ville bara att det skulle gå fort.”",
        },
      ],
      choices: [
        {
          id: "forsta",
          label: "”Det förstår jag, men det ursäktar inte det.”",
          detail: "Du står kvar vid det du sagt, och han ska inte få komma undan.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F9",
                crit: "E3",
                level: "ej",
                why: "Han berättade varför, och du stängde det. Det som skulle kunna ändra något, att dragningen ser annorlunda ut när han är pressad, får ni aldrig prata om.",
              },
            ],
            next: "N4.slut",
            log: "Du sa att det inte ursäktar det.",
          }),
        },
        {
          id: "forsok",
          label: "”Kan du tänka på det till nästa gång?”",
          detail: "Det är vänligt och kort, och han har en överklagan att skriva.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F9",
                crit: "E3",
                level: "delvis",
                why: "Du bad om en ändring men lät honom ensam lista ut vilken. Hans skäl, tidspressen, tog ni aldrig med.",
              },
            ],
            next: "N4.slut",
            log: "Du bad honom tänka på det till nästa gång.",
          }),
        },
        {
          id: "tillsammans",
          label:
            "”Vad skulle göra det lättare att låta henne prata klart, när du har så mycket? Jag kan sätta en tid per ärende, så slipper du hålla klockan.”",
          detail:
            "Du tar på dig att ändra hur du leder dragningen, och det kan se ut som att du ursäktar honom.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [
              { t: "set", k: "n4_kemal", v: true },
              {
                t: "trust",
                who: "kemal",
                d: 1,
                why: "Han fick förklara sig och blev inte avfärdad.",
                refs: ["60"],
              },
            ],
            observe: [
              {
                skill: "F9",
                crit: "E3",
                level: "visat",
                why: "Du lyssnade på hans skäl, bad om en ändring och erbjöd något från ditt håll. Det blev ett samtal om hur nästa dragning ska se ut.",
              },
            ],
            next: "N4.slut",
            log: "Du frågade vad som skulle göra det lättare och erbjöd en tid per ärende.",
          }),
        },
      ],
    },
    {
      id: "N4.slut",
      case: "N4",
      title: "Nästa torsdag",
      mode: "prov",
      setClock: 438320,
      body: (c) => [
        ...(c.is("n4_kemal")
          ? [
              {
                text: "Det står en tid vid varje ärende på dagordningen, och dragningen tar tjugo minuter längre än förut. Kemal skriver sin överklagan på kvällen i stället, vid köksbordet bredvid dotterns läxor. När Saga tar upp Torvald igen säger Kemal: ”Fortsätt.” Han säger det kort, men han säger det.",
              },
            ]
          : []),
        ...(!c.is("n4_kemal")
          ? [
              {
                text: "Saga har inga ärenden med sig. Kemal håller tiden. Dragningen tar slut fem minuter för tidigt igen.",
              },
            ]
          : []),
        {
          kind: "efterord" as const,
          text: "Bedömningen bygger på vad du visste när du valde, inte på hur det gick.",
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

// Genererad från packages/content/fall/erik-kaffe.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_erik_kaffe: FallFil = {
  info: {
    id: "SQ2",
    title: "Kaffe med Erik",
    arena: "naringsliv",
    ansvar: "samordnare",
    uppdrag: "Frivilligt. Bygg förtroende med Erik innan nästa leverans.",
  },
  quest: {
    id: "SQ2",
    kind: "buffra",
    who: "erik",
    label: "Kaffe med Erik innan nästa leverans",
    why: "Relationen med Erik är stabil. Det är ett bra läge att bygga förtroende inför nästa gång något går snett.",
    scene: "SQ2.start",
    final: "SQ2.slut",
    when: (c) => c.trust("erik") >= 0,
  },
  facts: {
    sq2_overens:
      "Du och Erik har kommit överens om att den som hittar ett fel får ta upp det själv, efter en genomgång med honom.",
    sq2_migrering: "Erik har varit ensam om källtabellerna sedan migreringen och vill gärna lära upp någon.",
    sq2_dok:
      "Underlag: Leveransplanen | Nästa leverans till Hallbergs: om fyra veckor. ¶ Källtabeller och exporter: Erik. Ersättare: ingen utsedd. ¶ Från avstämningen: avvikelser tas upp tidigare, före godkännandet.",
  },
  characters: {},
  start: false,
  offer: undefined,
  scenes: [
    {
      id: "SQ2.start",
      case: "SQ2",
      title: "Fredag eftermiddag",
      mode: "ovning",
      setClock: 6700,
      freshCase: true,
      cards: ["kalla_trygghet"],
      reflect: "Vad hoppas du att det här samtalet gör nästa gång något går snett?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "sq2_dok" }],
      body: (c) => [
        { text: "Leveransen är ute. Erik står vid kaffemaskinen och väntar på att den ska bli klar." },
        {
          kind: "tanke" as const,
          text: "Nästa leverans är om fyra veckor. Erik är fortfarande den enda som kan källtabellerna.",
        },
        ...(c.flag("pe1_beslut") === "dela"
          ? [{ who: "erik", text: "”Bra att du kom. Det finns en sak med importen jag har tänkt säga.”" }]
          : []),
        ...(c.flag("pe1_beslut") === "grind"
          ? [
              {
                text: "Erik nickar kort och tittar på kaffemaskinen, som om den gick fortare om man såg på den.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "overens",
          label:
            "Säg vad du uppskattade i hans arbete med migreringen, och fråga hur ni ska göra nästa gång någon hittar ett fel i hans underlag",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "trust", who: "erik", d: 1 },
              { t: "learn", who: ["du", "erik"], fact: "sq2_overens" },
              { t: "learn", who: ["du"], fact: "sq2_migrering" },
              { t: "set", k: "sq2_overens", v: true },
            ],
            next: "SQ2.slut",
            log: "Du gav Erik erkännande och frågade hur ni ska göra nästa gång.",
          }),
        },
        {
          id: "gransen",
          label: "Säg rakt ut att du inte vill att han tar upp andras fynd på möten innan de själva hunnit",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "set", k: "sq2_gransen", v: true },
              { t: "log", text: "Erik säger ”okej” och tar sitt kaffe." },
            ],
            next: "SQ2.slut",
            log: "Du bad Erik att låta andra ta upp sina egna fynd.",
          }),
        },
        {
          id: "prat",
          label: "Ta en kopp själv och prata om annat en stund",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "trust", who: "erik", d: 1 },
              { t: "set", k: "sq2_prat", v: true },
            ],
            next: "SQ2.slut",
            log: "Du tog en kaffe med Erik och pratade om annat.",
          }),
        },
      ],
    },
    {
      id: "SQ2.slut",
      case: "SQ2",
      title: "Efteråt",
      mode: "ovning",
      body: (c) => [
        ...(c.is("sq2_overens")
          ? [
              {
                who: "erik",
                text: "”Det är faktiskt skönt att någon frågar. Jag har varit ensam om de där tabellerna sedan i somras. Om någon vill lära sig dem tar jag gärna en eftermiddag.”",
              },
            ]
          : []),
        ...(c.is("sq2_overens")
          ? [
              {
                kind: "tanke" as const,
                text: "Nu finns det en överenskommelse att gå tillbaka till, och en väg att bli mindre beroende av en enda person.",
              },
            ]
          : []),
        ...(c.is("sq2_gransen")
          ? [
              {
                kind: "tanke" as const,
                text: "Erik vet var gränsen går. Om han tycker att den är rimlig vet du inte.",
              },
            ]
          : []),
        ...(c.is("sq2_prat")
          ? [
              {
                text: "Ni pratar om hans dotters handbollsmatch i tjugo minuter. När du går tillbaka till skrivbordet har ni inte sagt ett ord om arbetet.",
              },
            ]
          : []),
        ...(c.is("sq2_prat")
          ? [
              {
                kind: "tanke" as const,
                text: "Det finns ingen överenskommelse, men det finns en relation att ta den ifrån.",
              },
            ]
          : []),
        {
          kind: "tanke" as const,
          text: "Sidouppdraget är klart. Det fanns inget rätt svar här, bara olika buffertar inför nästa gång.",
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

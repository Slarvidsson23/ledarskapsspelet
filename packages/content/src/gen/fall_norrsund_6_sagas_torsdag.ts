// Genererad från packages/content/fall/norrsund-6-sagas-torsdag.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_norrsund_6_sagas_torsdag: FallFil = {
  info: {
    id: "N6",
    title: "Sagas torsdag",
    arena: "offentlig",
    ansvar: "privat",
    uppdrag:
      "Samma vecka som i Riktlinjen, ur Sagas ögon. Det du valde i spåret avgör vad hon upplever och vad hon vågar. Inga betyg.",
    spar: "norrsund",
  },
  quest: undefined,
  facts: {},
  characters: {},
  start: false,
  offer: {
    id: "o-N6",
    scene: "N6.start",
    kind: "perspektiv",
    skill: "",
    crits: [],
    label: "Perspektiv: Sagas torsdag",
    efter: "N5",
  },
  scenes: [
    {
      id: "N6.start",
      case: "N6",
      title: "Torsdag morgon",
      mode: "ovning",
      setClock: 458390,
      freshCase: true,
      perspective: "saga",
      body: (c) => [
        {
          text: "Saga cyklar till jobbet fast det regnar. Hon vill ha tjugo minuter där ingen kan fråga henne något.",
        },
        ...(c.is("n1_saga_hord")
          ? [
              {
                text: "Hon tänker på i september, när någon sa högt att listan visade fördelningen och inte henne. Det var första gången hon kände att hon kunde ha rätt om något här.",
              },
            ]
          : []),
        ...(!c.is("n1_saga_hord")
          ? [
              {
                text: "Hon tänker på i september, när alla tittade på hennes lista. Ingen sa något. Hon jobbade kvällar i fem veckor.",
              },
            ]
          : []),
        ...(c.is("n4_kemal")
          ? [
              {
                text: "I går stannade Kemal vid hennes dörr och sa: ”Bra att du hittade det.” Sedan gick han. Hon har tänkt på det sedan dess.",
              },
            ]
          : []),
        ...(c.flag("n5_saga") === "tillsammans"
          ? [
              {
                text: "Hon sa två meningar till Therese i går. Hon skrev ner dem i kväll, för att komma ihåg att hon sagt dem.",
              },
            ]
          : []),
        ...(c.flag("n5_saga") === "du_tar"
          ? [
              {
                text: "Det var skönt att slippa. Det var det. Ändå vet hon inte riktigt vad som sades om hennes genomgång, eller om den ens nämndes.",
              },
            ]
          : []),
        ...(c.flag("n5_saga") === "hon_ensam"
          ? [
              {
                text: "Hon satt vid bordet och kunde inte säga något, och sedan svarade någon annan åt henne. Hon har bestämt sig för att det var hennes fel.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "vidare",
          label: "Vidare",
          resolve: () => ({ next: "N6.inga" }),
        },
      ],
    },
    {
      id: "N6.inga",
      case: "N6",
      title: "Inga-Lill",
      mode: "ovning",
      setClock: 458490,
      perspective: "saga",
      body: (c) => [
        {
          text: "Inga-Lill står vid kaffeautomaten. Hon har fått veta. Det syns på hur hon håller koppen, med båda händerna.",
        },
        { who: "ingalill", text: "”Jag hörde att det är någon som har gått igenom mina beslut.”" },
        ...(c.is("n5_i_tid")
          ? [
              {
                text: "Hon säger det inte argt. Hon säger det som någon som följt riktlinjen i tre månader för att hon trodde att man skulle det.",
              },
            ]
          : []),
        ...(!c.is("n5_i_tid")
          ? [
              {
                text: "Ingen har sagt något officiellt, och ändå vet hela korridoren. Det är det värsta sättet.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "forklara",
          label: "Säga det som det är: ”Det var jag. Det handlar om riktlinjen, inte om dig.”",
          detail: "Hon har aldrig sagt emot Inga-Lill.",
          when: (c) => c.num("saga_utrymme") >= 1,
          resolve: () => ({
            effects: [{ t: "set", k: "saga_talat", v: true }],
            next: "N6.eftermiddag",
            log: "Saga sa till Inga-Lill att det var hon, och att det handlar om riktlinjen.",
          }),
        },
        {
          id: "tyst",
          label: "Säga att hon inte vet något om det och gå tillbaka till rummet",
          detail: "Det är det hon brukar göra.",
          resolve: () => ({ next: "N6.eftermiddag", log: "Saga sa att hon inte visste något." }),
        },
        {
          id: "hanvisa",
          label: "Säga att Inga-Lill kan fråga den som tog det till Therese",
          detail: "Det är ju sant. Det var inte hon som gick till Therese.",
          when: (c) => c.flag("n5_saga") === "du_tar",
          resolve: () => ({
            effects: [{ t: "set", k: "saga_hanvisade", v: true }],
            next: "N6.eftermiddag",
            log: "Saga hänvisade Inga-Lill till den som tog det till Therese.",
          }),
        },
      ],
    },
    {
      id: "N6.eftermiddag",
      case: "N6",
      title: "Klockan ett",
      mode: "ovning",
      setClock: 458740,
      perspective: "saga",
      body: (c) => [
        {
          text: "Nämnden sammanträder i rummet på andra våningen. Saga är inte där. Hon sitter vid sin dator och uppdaterar nämndens sida, fast inget kommer att stå där förrän i morgon.",
        },
        ...(c.is("saga_talat")
          ? [
              {
                text: "Inga-Lill sa ingenting först. Sedan sa hon: ”Jag hade gjort likadant när jag var ny. Fast jag hade inte vågat.” Hon tog två av de nio besluten tillbaka själv, för omprövning, före lunch.",
              },
            ]
          : []),
        ...(c.is("saga_hanvisade")
          ? [
              {
                text: "Inga-Lill gick till den Saga pekade ut. Saga hörde deras röster genom väggen. Det var lugnt. Hon kände sig ändå som någon som gömt sig.",
              },
            ]
          : []),
        ...(!c.is("saga_talat") && !c.is("saga_hanvisade")
          ? [
              {
                text: "Inga-Lill har inte sagt något mer. Det hänger kvar i korridoren som en dörr som inte stängts.",
              },
            ]
          : []),
        ...(c.is("n5_i_tid") && c.is("n5_therese")
          ? [
              {
                text: "Klockan halv tre kommer ett mejl från Therese till hela enheten. Nämnden har gett förvaltningen i uppdrag att gå igenom alla beslut efter riktlinjen till februari. Det står inget namn i mejlet. Det står ”en handläggares genomgång”.",
              },
            ]
          : []),
        ...(!c.is("n5_i_tid")
          ? [
              {
                text: "Klockan halv tre har ingenting hänt. Riktlinjen gäller som förut. Saga lägger utskriften i en låda.",
              },
            ]
          : []),
        ...(c.num("saga_utrymme") >= 2
          ? [{ text: "Hon tar fram ett nytt dokument och skriver överst: Hur vi kan granska resten." }]
          : []),
        ...(c.num("saga_beroende") >= 1
          ? [
              {
                text: "Hon skriver ett mejl till dig och frågar vad hon ska göra nu. Hon raderar det och skriver det igen.",
              },
            ]
          : []),
        {
          kind: "tanke" as const,
          text: "Det här var Sagas torsdag. Vad hon vågade berodde på vad hon fått stå på innan.",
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

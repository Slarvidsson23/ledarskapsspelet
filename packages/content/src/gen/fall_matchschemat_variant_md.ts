// Genererad från packages/content/fall/matchschemat.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_matchschemat_variant_md: FallFil = {
  info: {
    id: "V17",
    title: "Matchschemat",
    arena: "idrott",
    ansvar: "informell",
    karna: "egen-rost",
    uppdrag: "Malte såg risken. Sofia kan pausa publiceringen, i kväll klockan 20.",
  },
  quest: undefined,
  facts: {
    v17_risken:
      "Tolvåringarna ska spela tre matcher i rad utan paus, mitt på dagen, när det är trettio grader varmt.",
    v17_grans: "Matchschemat publiceras för alla lag i kväll klockan 20.",
    v17_okant: "Ni vet inte om det går att flytta en match utan att ett annat lag får samma problem.",
    v17_vill: "Malte vill själv visa vad hon sett, med sitt namn, och vill att du är med.",
    v17_dok:
      "Underlag: Cupens matchschema, P12, lördag | 12.00 Plan 3: Ert lag – Björkvik ¶ 13.00 Plan 3: Ert lag – Norrsund ¶ 14.00 Plan 3: Ert lag – Ekbacken ¶ Prognos lördag: 30 grader, sol. ¶ Schemat publiceras för alla lag torsdag 20.00. Tävlingsledare: Sofia Ek.",
  },
  characters: {
    malte: {
      id: "malte",
      name: "Malte Haddad",
      role: "ungdomsledare, sjutton år",
      mandate: "Hjälper till med tolvåringarna. Sitter inte i tävlingskommittén.",
    },
    bertil: {
      id: "bertil",
      name: "Bertil Strand",
      role: "ansvarig på kansliet",
      mandate: "Byggde cupens matchschema. Svarar inte i telefon på kvällarna.",
    },
    sofia: {
      id: "sofia",
      name: "Sofia Ek",
      role: "tävlingsledare för cupen",
      mandate: "Kan ändra schemat innan det publiceras.",
    },
  },
  start: false,
  offer: {
    id: "o-V17",
    scene: "V17.start",
    kind: "prov",
    skill: "F1",
    crits: ["K1", "K2", "K3"],
    label: "Nytt prov: Matchschemat",
    karna: "egen-rost",
  },
  scenes: [
    {
      id: "V17.start",
      case: "V17",
      title: "Torsdag efter träningen",
      mode: "prov",
      setClock: 5440,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v17_dok" }],
      body: (c) => [
        {
          text: "Du är lagledare för tolvåringarna i en fotbollsklubb. Träningen är slut, och de sista barnen har cyklat hem. Malte har schemat uppe i telefonen och har ringat in tre rader med fingret.",
        },
        {
          text: "Kvällssolen ligger fortfarande på konstgräset, och det luktar varmt gummi från planen. Konerna står kvar i en hög vid målet. Någon har lämnat en vattenflaska på bänken, halvfull.",
        },
        {
          who: "malte",
          text: "”Kolla. Tre matcher i rad, klockan tolv, ett och två. Det ska vara trettio grader. Ingen har tänkt på det.”",
        },
        {
          text: "Han håller fram telefonen och drar den sedan tillbaka lite, som om han inte riktigt vill släppa den.",
        },
        {
          who: "malte",
          text: "”Bertil har gjort schemat i typ tio år. Jag är sjutton. Men det står ju där.”",
        },
        {
          kind: "tanke" as const,
          text: "Schemat publiceras klockan åtta i kväll. Bertil byggde det. Sofia är tävlingsledare.",
        },
        ...(c.is("v17_fragad")
          ? [
              {
                who: "malte",
                text: "”Jag vill visa Sofia själv. Jag vill inte bara vara han som bär konerna. Kan du följa med?”",
              },
            ]
          : []),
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
          id: "fraga",
          label: "Fråga Malte hur hon vill att det förs fram",
          detail: "Två minuter av tiden ni har, och hon har redan sagt det hon kom för att säga.",
          minutes: 2,
          when: (c) => !c.is("v17_fragad"),
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "set", k: "v17_fragad", v: true },
              { t: "learn", who: ["du"], fact: "v17_vill" },
            ],
            next: "V17.start",
            log: "Du frågade Malte hur hon vill att det förs fram.",
          }),
        },
        {
          id: "tillsammans",
          label:
            "Ring Sofia med Malte i högtalaren: Malte visar de tre matcherna, du säger att ni inte vet vad en flytt gör för andra lag och ber henne vänta med att publicera",
          detail:
            "En kvart, och hon står där när det sägs. Hon kan bli den som syns, vare sig hon vill eller inte.",
          minutes: 15,
          when: (c) => c.is("v17_fragad"),
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "learn", who: ["du"], fact: "v17_risken" },
              { t: "learn", who: ["du"], fact: "v17_okant" },
              { t: "set", k: "v17_vag", v: "tillsammans" },
              {
                t: "trust",
                who: "malte",
                d: 1,
                why: "Hon fick lägga fram det hon sett, med dig bredvid, som hon bett om.",
              },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Sofia kan pausa publiceringen. Ni gick till henne, inte till den som planerade.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Det kom fram före i kväll klockan 20, med vad ni vet, vad ni inte vet och vad ni ber om.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "visat",
                why: "Malte ville själv visa vad hon sett. Du gav henne platsen och stod bredvid, i stället för att tala åt henne.",
              },
            ],
            next: "V17.slut",
            log: "Du och Malte gick till Sofia tillsammans.",
          }),
        },
        {
          id: "tillsammans_ofragad",
          label:
            "Ring Sofia med Malte i högtalaren: Malte visar de tre matcherna, du säger att ni inte vet vad en flytt gör för andra lag och ber henne vänta med att publicera",
          detail:
            "En kvart, och hon står där när det sägs. Hon kan bli den som syns, vare sig hon vill eller inte.",
          minutes: 15,
          when: (c) => !c.is("v17_fragad"),
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "learn", who: ["du"], fact: "v17_risken" },
              { t: "learn", who: ["du"], fact: "v17_okant" },
              { t: "set", k: "v17_vag", v: "tillsammans" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Sofia kan pausa publiceringen. Ni gick till henne.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Det kom fram före i kväll klockan 20, med vad ni vet, vad ni inte vet och vad ni ber om.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Det blev som Malte ville, men du frågade inte. Den som inte vill synas hade fått stå där ändå.",
              },
            ],
            next: "V17.slut",
            log: "Du och Malte gick till Sofia tillsammans.",
          }),
        },
        {
          id: "utan",
          label:
            "Ring Sofia själv: ”Ledargruppen för tolvåringarna har sett att de får tre matcher i rad i värmen. Vi vet inte vad en flytt gör för andra lag. Kan du vänta med att publicera?”",
          detail: "Snabbare. Du tar samtalet själv, och hon slipper stå i det.",
          minutes: 10,
          when: (c) => c.is("v17_fragad"),
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "v17_risken" },
              { t: "learn", who: ["du"], fact: "v17_okant" },
              { t: "set", k: "v17_vag", v: "utan" },
              { t: "trust", who: "malte", d: -1, why: "Hon bad om att få visa det själv och blev osynlig." },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Sofia kan pausa publiceringen. Du gick till henne.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Det kom fram före i kväll klockan 20, med vad ni vet och inte vet.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "ej",
                why: "Malte sa att hon ville lägga fram det själv. Att skydda den som inte vill skyddas tar ifrån henne det hon bad om.",
              },
            ],
            next: "V17.slut",
            log: "Du gick ensam till Sofia och sa att det kommit fram i ledargruppen för tolvåringarna.",
          }),
        },
        {
          id: "utan_ofragad",
          label:
            "Ring Sofia själv: ”Ledargruppen för tolvåringarna har sett att de får tre matcher i rad i värmen. Vi vet inte vad en flytt gör för andra lag. Kan du vänta med att publicera?”",
          detail: "Snabbare. Du tar samtalet själv, och hon slipper stå i det.",
          minutes: 10,
          when: (c) => !c.is("v17_fragad"),
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "v17_risken" },
              { t: "learn", who: ["du"], fact: "v17_okant" },
              { t: "set", k: "v17_vag", v: "utan" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Sofia kan pausa publiceringen. Du gick till henne.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Det kom fram före i kväll klockan 20, med vad ni vet och inte vet.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Att inte nämna Malte är försiktigt, men du frågade inte hur hon ville ha det. Valet var ditt, inte hennes.",
              },
            ],
            next: "V17.slut",
            log: "Du gick ensam till Sofia och sa att det kommit fram i ledargruppen för tolvåringarna.",
          }),
        },
        {
          id: "skarpt",
          label: "Ring Sofia: ”Schemat är farligt för barnen. Det måste göras om.”",
          detail: "Kort och tydligt. Ingen kan missförstå, och det sparar tid för alla.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "learn", who: ["du"], fact: "v17_risken" },
              { t: "set", k: "v17_vag", v: "skarpt" },
            ],
            observe: [
              { skill: "F1", crit: "K1", level: "visat", why: "Sofia är den som kan pausa." },
              {
                skill: "F1",
                crit: "K2",
                level: "delvis",
                why: "Det kom fram i tid, men som en säker sak. Sofia kan inte skilja det ni sett från det ni inte vet, och ett stopp är mer än en paus.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Malte syns inte i det du sa, varken som den som såg det eller som någon som fick välja.",
              },
            ],
            next: "V17.slut",
            log: "Du sa till Sofia att publiceringen måste stoppas.",
          }),
        },
        {
          id: "agare",
          label: "Mejla Bertil och be honom ändra",
          detail:
            "Den som ändrade det kan ändra tillbaka, och det är henne det angår först. Ett meddelande tar en minut.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [{ t: "set", k: "v17_vag", v: "agare" }],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "delvis",
                why: "Bertil planerade det men kan inte pausa publiceringen, och han är svår att nå.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "delvis",
                why: "Det är i tid om Bertil svarar. Annars vet ingen som kan agera.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Malte nämns inte, och hon får inte heller lägga fram det själv.",
              },
            ],
            next: "V17.slut",
            log: "Du skrev till Bertil.",
          }),
        },
        {
          id: "vanta",
          label: "Ta upp det på ledarmötet på söndag",
          detail: "Alla är på plats då, du hinner förbereda dig, och ingen behöver gå bakom någon.",
          resolve: () => ({
            effects: [{ t: "set", k: "v17_vag", v: "vanta" }],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "delvis",
                why: "Där kan risken diskuteras, men inte pausas i tid.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "ej",
                why: "Tidsgränsen är i kväll klockan 20. Då gäller det redan.",
              },
              { skill: "F1", crit: "K3", level: "delvis", why: "Malte får vänta med det hon sett." },
            ],
            next: "V17.slut",
            log: "Du väntade.",
          }),
        },
      ],
    },
    {
      id: "V17.slut",
      case: "V17",
      title: "Fredag",
      mode: "prov",
      setClock: 6300,
      cards: ["jamforelse_vanta_eskalera"],
      body: (c) => [
        ...(c.flag("v17_vag") === "tillsammans"
          ? [
              {
                text: "Sofia flyttar en match och lägger in en vattenpaus. Hon tittar på Malte när hon säger att det var bra sett. Sedan frågar hon om han vill vara matchvärd på cupen.",
              },
            ]
          : []),
        ...(c.flag("v17_vag") === "utan"
          ? [
              {
                text: "Sofia flyttar en match. Malte ser det nya schemat i föräldragruppen samma kväll. Han vet inte att det var hans fynd som flyttade den, och ingen säger något.",
              },
            ]
          : []),
        ...(c.flag("v17_vag") === "skarpt"
          ? [
              {
                text: "Sofia skjuter upp publiceringen och kallar till krismöte. Tre föräldrar hör att schemat är farligt och skriver i föräldragruppen. Bertil får läsa det där innan någon har pratat med honom.",
              },
            ]
          : []),
        ...(c.flag("v17_vag") === "agare"
          ? [
              {
                text: "Schemat publiceras klockan åtta. När det ska ändras på söndagen har två lag redan bokat resor efter det, och Sofia får ringa runt hela kvällen.",
              },
            ]
          : []),
        ...(c.flag("v17_vag") === "vanta"
          ? [
              {
                text: "Schemat publiceras klockan åtta. När det ska ändras på söndagen har två lag redan bokat resor efter det, och Sofia får ringa runt hela kvällen.",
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

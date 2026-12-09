// Genererad från packages/content/fall/testdagen.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_testdagen: FallFil = {
  info: {
    id: "I2",
    title: "Testdagen i vår",
    arena: "idrott",
    ansvar: "samordnare",
    uppdrag:
      "Du är lagledare. Testdagen är på lördag klockan 14. Schemat skickas till föräldrarna på torsdag kväll.",
  },
  quest: undefined,
  facts: {
    i2_tiden:
      "Testdagen är lördag klockan 14. Under ramadan äter och dricker Noor inte från gryningen, och klockan 14 är hon som tröttast.",
    i2_mandat_jonna: "Henrik gav Jonna ansvaret för vårens testdag i höstas. Hon bestämmer tiderna.",
    i2_mandat_henrik: "Henrik bestämmer tiderna för testdagen. Jonna planerar stationerna.",
    i2_vill: "Samar vill inte att det blir känt i laget att tiden flyttats för Noors skull.",
    i2_andra:
      "Ni vet inte om fler barn fastar, eller om en förmiddagstid passar dem som spelar match på söndagen.",
    i2_dok:
      "Underlag: Schema för testdagen, utkast | Lördag 14.00: samling i hallen. ¶ 14.15–15.30: stationer med sprint, passningar och skott. ¶ 15.45: avslutning. ¶ Schemat skickas till föräldrarna torsdag kväll.",
  },
  characters: {
    samar: {
      id: "samar",
      name: "Samar Haidari",
      role: "Noors mamma",
      mandate: "Kan inte ändra testdagen. Vet varför tiden inte passar Noor.",
    },
  },
  start: false,
  offer: {
    id: "o-I2",
    scene: "I2.start",
    kind: "kapitel",
    skill: "",
    crits: [],
    label: "Nytt kapitel: Testdagen i vår",
    why: "Nivågrupperna, ett halvår senare. Vårens testdag ligger på en tid som inte passar alla barn, och den som planerat den är inte den som beslutar, eller kanske är det det nu. Diplomen kräver att förmågan visas i mer än en arena.",
    efter: "I1",
  },
  scenes: [
    {
      id: "I2.start",
      case: "I2",
      title: "Efter träningen",
      mode: "ovning",
      setClock: 143710,
      freshCase: true,
      hint: "Vem bestämmer tiderna nu?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "i2_dok" }],
      body: (c) => [
        {
          text: "Kvällssolen ligger lågt över konstgräset, och det har blivit kallt så fort den försvann bakom klubbstugan. Någon har redan tänt strålkastarna, fast de inte behövs än. Barnen springer till omklädningsrummet med väskorna i ett enda virrvarr.",
        },
        {
          text: "Samar står vid staketet med Noors vattenflaska i handen, fast Noor inte har druckit något på hela träningen. Hon vänder och vrider på den, som om hon letade efter något på etiketten.",
        },
        {
          who: "samar",
          text: "”Testdagen på lördag. Klockan två. Noor fastar. Hon kommer springa sämst av alla, och sedan står det på en lista igen.”",
        },
        ...(c.flag("pj1_beslut") === "vuxen"
          ? [
              {
                text: "Jonna samlar ihop västarna. På hennes clipboard står det ”TESTDAGEN, mitt ansvar” med en understrykning. Hon skriver i ledarchatten med ett utropstecken nu, inte tre.",
              },
            ]
          : []),
        ...(c.flag("pj1_beslut") === "tacksam"
          ? [
              {
                text: "Jonna samlar ihop västarna. Henrik har skickat ut testdagens schema. Jonna har inte sagt något om det.",
              },
            ]
          : []),
        ...(!c.visited("PJ1.start")
          ? [
              {
                text: "Jonna samlar ihop västarna. Du vet inte riktigt hur hon och Henrik har delat upp testdagen.",
              },
            ]
          : []),
        {
          text: "Noor kommer ut sist, med jackan öppen och mössan i handen. Hon går förbi sin mamma utan att titta upp och sätter sig i bilen.",
        },
        { kind: "tanke" as const, text: "Schemat går ut till föräldrarna på torsdag kväll." },
      ],
      choices: [
        {
          id: "fraga",
          label: "Fråga Samar hur hon vill att det här förs fram, och vem som vet",
          detail:
            "Tre minuter, och Noor sitter i bilen och väntar. Samar har redan sagt det hon kom för att säga.",
          minutes: 3,
          when: (c) => !c.is("i2_fragad"),
          resolve: () => ({
            minutes: 3,
            effects: [
              { t: "set", k: "i2_fragad", v: true },
              { t: "learn", who: ["du"], fact: "i2_tiden" },
              { t: "learn", who: ["du"], fact: "i2_vill" },
            ],
            next: "I2.start",
            log: "Du frågade Samar hur hon vill att det förs fram.",
          }),
        },
        {
          id: "kolla_mandat",
          label: "Fråga Jonna vem som bestämmer tiderna för testdagen",
          detail:
            "Jonna står tio meter bort med västarna. Hon vet hur det fungerar, men hon är också ny i rollen och kanske inte vill bli osäker inför dig.",
          minutes: 3,
          when: (c) => !c.is("i2_kollat"),
          resolve: () => ({
            minutes: 3,
            effects: [{ t: "set", k: "i2_kollat", v: true }],
            next: "I2.mandat",
            log: "Du frågade Jonna vem som bestämmer tiderna.",
          }),
        },
        {
          id: "vidare",
          label: "Säg till Samar att du tar det vidare",
          detail:
            "Samar slipper bära det, och hon åker hem med ett besked. Det är ditt lag, och du får ta reda på resten.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "learn", who: ["du"], fact: "i2_tiden" }],
            next: "I2.val",
            log: "Du sa till Samar att du tar det vidare.",
          }),
        },
      ],
    },
    {
      id: "I2.mandat",
      case: "I2",
      title: "Vem som bestämmer",
      mode: "ovning",
      setClock: 143720,
      body: (c) => [
        ...(c.flag("pj1_beslut") === "vuxen"
          ? [{ who: "jonna", text: "”Det är jag. Henrik gav mig testdagen i höstas.”" }]
          : []),
        ...(c.flag("pj1_beslut") === "vuxen"
          ? [{ text: "Hon säger det fort, och sedan en gång till, långsammare." }]
          : []),
        ...(!(c.flag("pj1_beslut") === "vuxen")
          ? [{ who: "jonna", text: "”Henrik bestämmer tiderna. Jag gör stationerna.”" }]
          : []),
        ...(!(c.flag("pj1_beslut") === "vuxen")
          ? [{ text: "Hon tittar ner på clipboarden, där testdagens stationer är ritade med linjal." }]
          : []),
      ],
      choices: [
        {
          id: "vidare",
          label: "Gå vidare",
          resolve: () => ({ next: "I2.val" }),
        },
      ],
    },
    {
      id: "I2.val",
      case: "I2",
      title: "Före torsdag",
      mode: "ovning",
      setClock: 145200,
      reflect: "Vem kunde ändra tiden, och vad behövde den personen veta?",
      body: (c) => [
        ...(c.is("i2_fragad")
          ? [
              {
                who: "samar",
                text: "”Säg inte att det är för Noors skull. Hon vill inte vara den som ändrade testdagen.”",
              },
            ]
          : []),
        ...(c.is("i2_kollat") && c.flag("pj1_beslut") === "vuxen"
          ? [{ kind: "tanke" as const, text: "Jonna bestämmer tiderna." }]
          : []),
        ...(c.is("i2_kollat") && !(c.flag("pj1_beslut") === "vuxen")
          ? [{ kind: "tanke" as const, text: "Henrik bestämmer tiderna. Jonna planerar stationerna." }]
          : []),
        { text: "Det är onsdag kväll. Du sitter i soffan med telefonen och en halväten macka på armstödet." },
        { kind: "tanke" as const, text: "Schemat går ut i morgon kväll." },
      ],
      choices: [
        {
          id: "ratt",
          label:
            "Skriv till den som bestämmer tiderna: ”Några barn kan ha svårt att testa klockan 14 under ramadan. Vi vet inte hur många. Kan testdagen delas, med ett pass på förmiddagen?”",
          detail: "Till den som bestämmer, vem det nu är. Om du har fel person går en kväll förlorad.",
          minutes: 10,
          when: (c) => c.is("i2_kollat"),
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "i2_andra" },
              { t: "set", k: "i2_vag", v: "ratt" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Du tog reda på vem som bestämmer tiderna och gick till den personen.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Det kom fram före utskicket, med vad ni vet och inte vet, och ett förslag som går att genomföra.",
              },
            ],
            next: "I2.vem",
            log: "Du skrev till den som bestämmer tiderna, före utskicket.",
          }),
        },
        {
          id: "jonna",
          label:
            "Skriv till Jonna: ”Några barn kan ha svårt att testa klockan 14 under ramadan. Vi vet inte hur många. Kan testdagen delas, med ett pass på förmiddagen?”",
          detail:
            "Jonna är den du känner, och hon gör stationerna. Det är lättare att fråga henne än att gå över huvudet på någon.",
          minutes: 10,
          when: (c) => !c.is("i2_kollat") && c.flag("pj1_beslut") === "vuxen",
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "i2_andra" },
              { t: "set", k: "i2_vag", v: "jonna" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Jonna hade skrivit att testdagen är hennes ansvar, och du gick till henne.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Det kom fram före utskicket, med vad ni vet och inte vet, och ett förslag som går att genomföra.",
              },
            ],
            next: "I2.vem",
            log: "Du skrev till Jonna, före utskicket.",
          }),
        },
        {
          id: "jonna_x",
          label:
            "Skriv till Jonna: ”Några barn kan ha svårt att testa klockan 14 under ramadan. Vi vet inte hur många. Kan testdagen delas, med ett pass på förmiddagen?”",
          detail:
            "Jonna är den du känner, och hon gör stationerna. Det är lättare att fråga henne än att gå över huvudet på någon.",
          minutes: 10,
          when: (c) => !c.is("i2_kollat") && !(c.flag("pj1_beslut") === "vuxen"),
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "i2_andra" },
              { t: "set", k: "i2_vag", v: "jonna" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "delvis",
                why: "Jonna planerar stationerna, men du visste inte om hon bestämmer tiderna. Henrik gör det.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Det kom fram före utskicket, med vad ni vet och inte vet, och ett förslag som går att genomföra.",
              },
            ],
            next: "I2.vem",
            log: "Du skrev till Jonna, före utskicket.",
          }),
        },
        {
          id: "henrik",
          label:
            "Skriv till Henrik: ”Några barn kan ha svårt att testa klockan 14 under ramadan. Vi vet inte hur många. Kan testdagen delas, med ett pass på förmiddagen?”",
          detail: "Henrik har huvudansvaret och är van att bestämma. Om han säger ja så blir det så.",
          minutes: 10,
          when: (c) => !c.is("i2_kollat") && c.flag("pj1_beslut") === "tacksam",
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "i2_andra" },
              { t: "set", k: "i2_vag", v: "henrik" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Henrik hade skickat ut schemat och bestämmer tiderna. Du gick till honom.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Det kom fram före utskicket, med vad ni vet och inte vet, och ett förslag som går att genomföra.",
              },
            ],
            next: "I2.vem",
            log: "Du skrev till Henrik, före utskicket.",
          }),
        },
        {
          id: "henrik_v",
          label:
            "Skriv till Henrik: ”Några barn kan ha svårt att testa klockan 14 under ramadan. Vi vet inte hur många. Kan testdagen delas, med ett pass på förmiddagen?”",
          detail: "Henrik har huvudansvaret och är van att bestämma. Om han säger ja så blir det så.",
          minutes: 10,
          when: (c) => !c.is("i2_kollat") && c.flag("pj1_beslut") === "vuxen",
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "i2_andra" },
              { t: "set", k: "i2_vag", v: "henrik" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "delvis",
                why: "Henrik gav testdagen till Jonna i höstas. Hon hade skrivit det på sin clipboard, men du gick förbi henne.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Det kom fram före utskicket, med vad ni vet och inte vet, och ett förslag som går att genomföra.",
              },
            ],
            next: "I2.vem",
            log: "Du skrev till Henrik, före utskicket.",
          }),
        },
        {
          id: "henrik_x",
          label:
            "Skriv till Henrik: ”Några barn kan ha svårt att testa klockan 14 under ramadan. Vi vet inte hur många. Kan testdagen delas, med ett pass på förmiddagen?”",
          detail: "Henrik har huvudansvaret och är van att bestämma. Om han säger ja så blir det så.",
          minutes: 10,
          when: (c) =>
            !c.is("i2_kollat") &&
            !(c.flag("pj1_beslut") === "vuxen") &&
            !(c.flag("pj1_beslut") === "tacksam"),
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "i2_andra" },
              { t: "set", k: "i2_vag", v: "henrik" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "delvis",
                why: "Det blev rätt person, men du visste inte vem som bestämmer tiderna. Det hade gått att fråga Jonna på en minut.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Det kom fram före utskicket, med vad ni vet och inte vet, och ett förslag som går att genomföra.",
              },
            ],
            next: "I2.vem",
            log: "Du skrev till Henrik, före utskicket.",
          }),
        },
        {
          id: "noor",
          label: "Skriv i ledarchatten att Noor fastar och att testdagen behöver flyttas",
          detail:
            "Alla ledare ser det på en gång, och ingen kan säga att de inte fick veta. Det blir tydligt vem det gäller.",
          minutes: 3,
          when: (c) => c.is("i2_fragad"),
          resolve: () => ({
            minutes: 3,
            effects: [{ t: "set", k: "i2_vag", v: "chatt" }],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "delvis",
                why: "I ledarchatten finns den som bestämmer, men också alla andra, och ingen äger frågan.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "delvis",
                why: "Det kom fram i tid, men som ett krav om ett barn, inte som det ni vet och inte vet.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "ej",
                why: "Samar bad att det inte skulle bli känt att tiden flyttas för Noors skull. Nu vet hela ledargruppen det.",
              },
            ],
            next: "I2.noor",
            log: "Du skrev i ledarchatten att Noor fastar.",
          }),
        },
        {
          id: "noor_of",
          label: "Skriv i ledarchatten att Noor fastar och att testdagen behöver flyttas",
          detail:
            "Alla ledare ser det på en gång, och ingen kan säga att de inte fick veta. Det blir tydligt vem det gäller.",
          minutes: 3,
          when: (c) => !c.is("i2_fragad"),
          resolve: () => ({
            minutes: 3,
            effects: [{ t: "set", k: "i2_vag", v: "chatt" }],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "delvis",
                why: "I ledarchatten finns den som bestämmer, men också alla andra, och ingen äger frågan.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "delvis",
                why: "Det kom fram i tid, men som ett krav om ett barn, inte som det ni vet och inte vet.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Ingen behövde veta att det gällde Noor för att kunna flytta tiden, och du frågade inte Samar hur hon ville ha det.",
              },
            ],
            next: "I2.noor",
            log: "Du skrev i ledarchatten att Noor fastar.",
          }),
        },
        {
          id: "lordag",
          label: "Ta det med Jonna på plats på lördag",
          detail:
            "Ansikte mot ansikte är lättare, och ni har tid före passen. Schemat har då redan gått ut på torsdag kväll.",
          resolve: () => ({
            effects: [{ t: "set", k: "i2_vag", v: "lordag" }],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "delvis",
                why: "Jonna kan ändra stationerna på plats, men inte tiden efter att schemat gått ut.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "ej",
                why: "Schemat går ut på torsdag. På lördag är det för sent att flytta tiden.",
              },
            ],
            next: "I2.slut",
            log: "Du väntade till lördag.",
          }),
        },
      ],
    },
    {
      id: "I2.noor",
      case: "I2",
      title: "I ledarchatten",
      mode: "ovning",
      body: () => [
        {
          kind: "notis" as const,
          text: "Ledarchatten, 20.04: Henrik har reagerat med en tumme. Två andra tränare frågar vem Noor är.",
        },
      ],
      choices: [
        {
          id: "vidare",
          label: "Gå vidare",
          resolve: () => ({ next: "I2.slut" }),
        },
      ],
    },
    {
      id: "I2.vem",
      case: "I2",
      title: "Vem gäller det?",
      mode: "ovning",
      setClock: 145230,
      body: (c) => [
        ...(c.flag("i2_vag") === "ratt" && c.flag("pj1_beslut") === "vuxen"
          ? [
              {
                who: "jonna",
                text: "”Bra! Vilka barn gäller det? Så jag vet hur många vi blir på förmiddagen.”",
              },
            ]
          : []),
        ...(c.flag("i2_vag") === "jonna"
          ? [
              {
                who: "jonna",
                text: "”Bra! Vilka barn gäller det? Så jag vet hur många vi blir på förmiddagen.”",
              },
            ]
          : []),
        ...(c.flag("i2_vag") === "ratt" && !(c.flag("pj1_beslut") === "vuxen")
          ? [{ who: "henrik", text: "”Okej. Vilka barn gäller det? Jag vill veta hur många vi blir.”" }]
          : []),
        ...(c.flag("i2_vag") === "henrik"
          ? [{ who: "henrik", text: "”Okej. Vilka barn gäller det? Jag vill veta hur många vi blir.”" }]
          : []),
      ],
      choices: [
        {
          id: "utan_namn",
          label: "Svara att du inte vet än, och föreslå att föräldrarna själva får välja pass i utskicket",
          detail:
            "Ingen pekas ut, men den som frågar får inget svar. Utskicket blir krångligare, och några föräldrar kommer att undra varför.",
          minutes: 3,
          when: (c) => c.is("i2_fragad"),
          resolve: () => ({
            minutes: 3,
            observe: [
              {
                skill: "F1",
                crit: "K3",
                level: "visat",
                why: "Samar bad att det inte skulle bli känt att det var för Noors skull. Ett val i utskicket ger alla samma möjlighet, utan att någon pekas ut.",
              },
            ],
            next: "I2.slut",
            log: "Du föreslog att föräldrarna själva väljer pass.",
          }),
        },
        {
          id: "utan_namn_of",
          label: "Svara att du inte vet än, och föreslå att föräldrarna själva får välja pass i utskicket",
          detail:
            "Ingen pekas ut, men den som frågar får inget svar. Utskicket blir krångligare, och några föräldrar kommer att undra varför.",
          minutes: 3,
          when: (c) => !c.is("i2_fragad"),
          resolve: () => ({
            minutes: 3,
            observe: [
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Att låta alla välja skyddar Noor, men du frågade inte Samar hur hon ville ha det. Valet blev rätt av försiktighet, inte av att du visste.",
              },
            ],
            next: "I2.slut",
            log: "Du föreslog att föräldrarna själva väljer pass.",
          }),
        },
        {
          id: "namn",
          label: "Svara att det gäller Noor, och kanske fler",
          detail:
            "Rakt svar på frågan, så att de kan planera. Det är en vanlig sak, ramadan, och inget att hemlighålla.",
          minutes: 1,
          when: (c) => c.is("i2_fragad"),
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "i2_namn", v: true }],
            observe: [
              {
                skill: "F1",
                crit: "K3",
                level: "ej",
                why: "Samar bad uttryckligen att det inte skulle bli känt att det var för Noors skull. Namnet behövdes inte för att flytta tiden.",
              },
            ],
            next: "I2.slut",
            log: "Du sa att det gäller Noor.",
          }),
        },
        {
          id: "namn_of",
          label: "Svara att det gäller Noor, och kanske fler",
          detail:
            "Rakt svar på frågan, så att de kan planera. Det är en vanlig sak, ramadan, och inget att hemlighålla.",
          minutes: 1,
          when: (c) => !c.is("i2_fragad"),
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "i2_namn", v: true }],
            observe: [
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Namnet behövdes inte för att flytta tiden, och du visste inte hur Samar ville ha det.",
              },
            ],
            next: "I2.slut",
            log: "Du sa att det gäller Noor.",
          }),
        },
        {
          id: "fraga_samar",
          label: "Svara att du hör av dig i kväll, och fråga Samar först om du får nämna Noor",
          detail: "Svaret dröjer till i kväll, och schemat går ut i morgon. Samar får bestämma.",
          minutes: 10,
          when: (c) => !c.is("i2_fragad"),
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "learn", who: ["du"], fact: "i2_vill" }],
            observe: [
              {
                skill: "F1",
                crit: "K3",
                level: "visat",
                why: "Du frågade den det gäller innan namnet gick vidare. Samar fick välja.",
              },
            ],
            next: "I2.slut",
            log: "Du frågade Samar först om du fick nämna Noor.",
          }),
        },
        {
          id: "samar_sjalv",
          label: "Svara att du hör av dig i kväll, och fråga Samar om hon själv vill säga något",
          detail:
            "Svaret dröjer till i kväll. Samar får välja om hon vill säga något, och hon kan välja att inte göra det.",
          minutes: 10,
          when: (c) => c.is("i2_fragad"),
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F1",
                crit: "K3",
                level: "visat",
                why: "Samar hade sagt vad hon inte ville. Du lät henne välja om och hur hon själv säger något, i stället för att svara åt henne.",
              },
            ],
            next: "I2.slut",
            log: "Du frågade Samar om hon själv ville säga något.",
          }),
        },
      ],
    },
    {
      id: "I2.slut",
      case: "I2",
      title: "Lördag",
      mode: "ovning",
      setClock: 149160,
      cards: ["jamforelse_vanta_eskalera"],
      body: (c) => [
        ...(c.flag("i2_vag") === "ratt" && c.flag("pj1_beslut") === "vuxen"
          ? [
              {
                text: "Jonna lägger ett pass klockan tio. Sju barn kommer på förmiddagen, fler än någon trodde. Hon skriver till dig efteråt: ”Bra att du kom till mig.”",
              },
            ]
          : []),
        ...(c.flag("i2_vag") === "ratt" && !(c.flag("pj1_beslut") === "vuxen")
          ? [
              {
                text: "Henrik lägger ett pass klockan tio. Sju barn kommer på förmiddagen. Han ber Jonna leda det.",
              },
            ]
          : []),
        ...(c.flag("i2_vag") === "jonna" && c.flag("pj1_beslut") === "vuxen"
          ? [{ text: "Jonna lägger ett pass klockan tio. Sju barn kommer på förmiddagen." }]
          : []),
        ...(c.flag("i2_vag") === "jonna" && !(c.flag("pj1_beslut") === "vuxen")
          ? [
              {
                text: "Jonna frågar Henrik på torsdag eftermiddag. Han hinner inte svara innan schemat går ut. Noor testar klockan två.",
              },
            ]
          : []),
        ...(c.flag("i2_vag") === "henrik" && c.flag("pj1_beslut") === "vuxen"
          ? [
              {
                text: "Henrik svarar att Jonna har testdagen och vidarebefordrar. Jonna läser det klockan elva på torsdag kväll, efter att schemat gått ut.",
              },
            ]
          : []),
        ...(c.flag("i2_vag") === "henrik" && !(c.flag("pj1_beslut") === "vuxen")
          ? [{ text: "Henrik lägger ett pass klockan tio. Sju barn kommer på förmiddagen." }]
          : []),
        ...(c.flag("i2_vag") === "chatt"
          ? [
              {
                text: "Tiden flyttas. Två föräldrar skriver i föräldragruppen att testdagen flyttats ”för en enda spelare”. Noor vill inte gå på träningen på måndag.",
              },
            ]
          : []),
        ...(c.is("i2_namn")
          ? [
              {
                text: "Noor hör på träningen att testdagen flyttats för hennes skull. Hon frågar sin mamma vem som sa det.",
              },
            ]
          : []),
        ...(c.flag("i2_vag") === "lordag"
          ? [{ text: "Noor testar klockan två. Hon springer sist, och hon vet det." }]
          : []),
        {
          kind: "tanke" as const,
          text: "Kapitlet Testdagen i vår är slut. Bedömningen gäller vad du visste när du valde, inte hur det gick.",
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

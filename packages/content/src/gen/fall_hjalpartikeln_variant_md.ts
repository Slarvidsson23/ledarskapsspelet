// Genererad från packages/content/fall/hjalpartikeln.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_hjalpartikeln_variant_md: FallFil = {
  info: {
    id: "V2",
    title: "Hjälpartikeln",
    arena: "naringsliv",
    ansvar: "informell",
    karna: "skyddad-kalla",
    uppdrag: "Amira såg felet. Hanna kan stoppa utskicket, i morgon klockan 09.",
  },
  quest: undefined,
  facts: {
    v2_felet:
      "Hjälpartikeln i nyhetsbrevet säger åt kunderna att återställa en inställning som raderar deras sparade rapporter.",
    v2_grans: "Nyhetsbrevet går till 40 000 kunder i morgon klockan 09.",
    v2_okant: "Ni vet inte om det gäller alla kunder eller bara de med äldre konton.",
    v2_vill: "Amira vill att det framförs som något supportteamet sett, inte hon själv.",
    v2_dok:
      "Underlag: Nyhetsbrevet, fredag 09.00 | Rubrik: Snabbare rapporter med en inställning. ¶ Steg 3: Gå till Inställningar och välj Återställ visning. ¶ (Amiras anteckning: efter steg 3 är listan Sparade rapporter tom på testkontot.) ¶ Mottagare: 40 000 kunder. Ansvarig för utskicket: Hanna Wikström, kommunikation.",
  },
  characters: {
    amira: {
      id: "amira",
      name: "Amira Said",
      role: "supportagent, ny sedan en månad",
      mandate: "Såg felet i artikeln. Lisa anställde henne. Kan inte ändra i nyhetsbrevet.",
    },
    lisa: {
      id: "lisa",
      name: "Lisa Nyman",
      role: "teamledare för support",
      mandate: "Skrev hjälpartikeln. På semester till på måndag.",
    },
    hanna: {
      id: "hanna",
      name: "Hanna Wikström",
      role: "kommunikationsansvarig",
      mandate: "Skickar nyhetsbrevet till 40 000 kunder i morgon klockan 09. Kan stoppa eller ändra det.",
    },
  },
  start: false,
  offer: {
    id: "o-V2",
    scene: "V2.start",
    kind: "prov",
    skill: "F1",
    crits: ["K1", "K2", "K3"],
    label: "Nytt prov: Hjälpartikeln",
    karna: "skyddad-kalla",
  },
  scenes: [
    {
      id: "V2.start",
      case: "V2",
      title: "Torsdag eftermiddag",
      mode: "prov",
      setClock: 5290,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v2_dok" }],
      body: (c) => [
        {
          text: "Du är senior supportagent på ett företag som säljer ekonomiprogram. Det är torsdag eftermiddag, kön har just lagt sig, och halva teamet har gått för att hämta barn.",
        },
        {
          text: "Kontoret har stora fönster mot en parkering där det börjat skymma. Någon har lämnat en halväten kanelbulle på skrivbordet bredvid. I kalendern ligger morgondagens nyhetsbrev som en grön ruta: 09.00, 40 000 mottagare.",
        },
        {
          who: "amira",
          text: "”Kan du titta på en sak? Om man gör som artikeln i morgondagens nyhetsbrev säger försvinner alla sparade rapporter. Jag testade på mitt eget testkonto.”",
        },
        {
          text: "Amira vänder skärmen mot dig. Hon har öppnat testkontot i ett fönster och artikeln i ett annat, och mellan dem en tom rapportlista.",
        },
        {
          who: "amira",
          text: "”Det kanske bara gäller testkonton. Lisa har skrivit hälften av våra hjälpartiklar, och de brukar vara rätt.”",
        },
        {
          kind: "tanke" as const,
          text: "Hanna skickar nyhetsbrevet i morgon klockan nio. Lisa skrev artikeln, och hon är på semester.",
        },
        ...(c.is("v2_fragad")
          ? [
              {
                who: "amira",
                text: "”Säg att supportteamet har sett det. Lisa anställde mig, jag vill inte att det ser ut som att jag sågar henne.”",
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
          label: "Fråga Amira hur hon vill att det förs fram",
          detail: "Två minuter av tiden ni har, och hon har redan sagt det viktigaste.",
          minutes: 2,
          when: (c) => !c.is("v2_fragad"),
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "set", k: "v2_fragad", v: true },
              { t: "learn", who: ["du"], fact: "v2_vill" },
            ],
            next: "V2.start",
            log: "Du frågade Amira hur hon vill att det förs fram.",
          }),
        },
        {
          id: "grupp",
          label:
            "Skriv till Hanna i dag: ”Artikeln i morgondagens nyhetsbrev får kunder att radera sina rapporter. Vi vet inte än om det gäller alla konton. Kan den plockas ut tills vi kollat? Supportteamet har sett det.”",
          detail: "Den som beslutar får sakfrågan, och ingen pekas ut. Det är vagt om var det kommer ifrån.",
          minutes: 10,
          when: (c) => c.is("v2_fragad"),
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "v2_felet" },
              { t: "learn", who: ["du"], fact: "v2_okant" },
              { t: "set", k: "v2_vag", v: "grupp" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Hanna kan skjuta upp utskicket. Du gick till henne, inte bara till den som byggde det som blivit fel.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Du sa vad ni vet, vad ni inte vet och vad du ber om, före i morgon klockan 09.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "visat",
                why: "Du förde fram det så som Amira bett om. Hanna får det hon behöver, och Amira står inte ensam.",
              },
            ],
            next: "V2.slut",
            log: "Du gick till Hanna, sa vad ni inte vet och bad henne vänta. Du sa att det kommit fram i supportteamet.",
          }),
        },
        {
          id: "grupp_ofragad",
          label:
            "Skriv till Hanna i dag: ”Artikeln i morgondagens nyhetsbrev får kunder att radera sina rapporter. Vi vet inte än om det gäller alla konton. Kan den plockas ut tills vi kollat? Supportteamet har sett det.”",
          detail: "Den som beslutar får sakfrågan, och ingen pekas ut. Det är vagt om var det kommer ifrån.",
          minutes: 10,
          when: (c) => !c.is("v2_fragad"),
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "v2_felet" },
              { t: "learn", who: ["du"], fact: "v2_okant" },
              { t: "set", k: "v2_vag", v: "grupp" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Hanna kan skjuta upp utskicket. Du gick till henne.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Du sa vad ni vet, vad ni inte vet och vad du ber om, före i morgon klockan 09.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Att säga att det kommit fram i supportteamet skyddar Amira, men du frågade inte hur hon ville ha det. Valet var ditt, inte hennes.",
              },
            ],
            next: "V2.slut",
            log: "Du gick till Hanna, sa vad ni inte vet och bad henne vänta. Du sa att det kommit fram i supportteamet.",
          }),
        },
        {
          id: "namn",
          label:
            "Skriv till Hanna i dag: ”Amira har hittat ett fel i Lisas artikel. Kunder kan radera sina rapporter. Kan ni vänta?”",
          detail: "Ger henne äran, och den som beslutar vet vem som kan visa felet.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "v2_felet" },
              { t: "set", k: "v2_vag", v: "namn" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Hanna kan skjuta upp utskicket. Du gick till rätt person.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "delvis",
                why: "Det kom fram i tid, men du sa inte vad ni inte vet.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "ej",
                why: "Amira står nu som den som hittat fel hos Lisa. Det behövde Hanna inte veta för att kunna agera.",
              },
            ],
            next: "V2.slut",
            log: "Du sa till Hanna att Amira hittat felet.",
          }),
        },
        {
          id: "vagt",
          label: "Skriv till Hanna: ”Något i artikeln verkar fel. Kan du kolla?”",
          detail:
            "Kort, och ingen hamnar i skottlinjen. Om det finns något hittar den som beslutar det själv.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [{ t: "set", k: "v2_vag", v: "vagt" }],
            observe: [
              { skill: "F1", crit: "K1", level: "visat", why: "Hanna är rätt mottagare." },
              {
                skill: "F1",
                crit: "K2",
                level: "ej",
                why: "Utan vad som är fel och när det måste vara rättat kan Hanna inte se att det brådskar före i morgon klockan 09.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Ingen pekas ut, men det Amira såg kommer inte heller fram.",
              },
            ],
            next: "V2.slut",
            log: "Du sa till Hanna att något verkar fel.",
          }),
        },
        {
          id: "agare",
          label: "Skriv till Lisa på semestern och be henne rätta artikeln",
          detail: "Den som skrev det kan rätta det bäst, och det är honom det angår först.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [{ t: "set", k: "v2_vag", v: "agare" }],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "delvis",
                why: "Lisa kan rätta felet men inte stoppa utskicket, och hon är svår att nå.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "delvis",
                why: "Det är i tid om Lisa svarar. Annars vet ingen som kan agera att det finns ett fel.",
              },
              { skill: "F1", crit: "K3", level: "visat", why: "Amira nämns inte." },
            ],
            next: "V2.slut",
            log: "Du skrev till Lisa.",
          }),
        },
        {
          id: "vanta",
          label: "Ta upp det på teammötet på måndag",
          detail: "Fler är på plats då, ni hinner titta mer, och ingen behöver gå bakom någon.",
          resolve: () => ({
            effects: [{ t: "set", k: "v2_vag", v: "vanta" }],
            observe: [
              { skill: "F1", crit: "K1", level: "delvis", why: "Där kan felet ses, men inte stoppas." },
              {
                skill: "F1",
                crit: "K2",
                level: "ej",
                why: "Tidsgränsen är i morgon klockan 09. Då har det redan hänt.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Amira pekas inte ut, men det hon såg ligger stilla.",
              },
            ],
            next: "V2.slut",
            log: "Du väntade.",
          }),
        },
      ],
    },
    {
      id: "V2.slut",
      case: "V2",
      title: "Fredag förmiddag",
      mode: "prov",
      setClock: 6390,
      cards: ["jamforelse_vanta_eskalera"],
      body: (c) => [
        ...(c.flag("v2_vag") === "grupp"
          ? [
              {
                text: "Hanna svarar inom en kvart och plockar ut artikeln. På fredag sitter supportteamet en timme och skriver om den. Amira testar varje steg på tre olika konton, och hennes namn står längst ner som granskare.",
              },
            ]
          : []),
        ...(c.flag("v2_vag") === "namn"
          ? [
              {
                text: "Hanna plockar ut artikeln. På måndag är Lisa tillbaka och ber att få prata med Amira i det lilla mötesrummet. Amira kommer ut efter tjugo minuter och säger att det var bra, och går sedan och tar en lång lunch.",
              },
            ]
          : []),
        ...(c.flag("v2_vag") === "vagt"
          ? [
              {
                text: "Nyhetsbrevet går ut klockan nio. Före lunch har supporten fått trehundra samtal om försvunna rapporter, och kön står still hela eftermiddagen.",
              },
            ]
          : []),
        ...(c.flag("v2_vag") === "agare"
          ? [
              {
                text: "Lisa svarar på lördag förmiddag, från en strand någonstans. Hon rättar artikeln på mobilen. Nyhetsbrevet gick ut i går.",
              },
            ]
          : []),
        ...(c.flag("v2_vag") === "vanta"
          ? [
              {
                text: "Nyhetsbrevet går ut klockan nio. Före lunch har supporten fått trehundra samtal om försvunna rapporter, och kön står still hela eftermiddagen.",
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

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
      body: (c) => [
        { text: "Du är senior supportagent. Amira vänder sin skärm mot dig." },
        {
          who: "amira",
          text: "”Om man gör som artikeln säger försvinner alla sparade rapporter. Jag testade på mitt eget testkonto.”",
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
          detail: "Två minuter av tiden ni har.",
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
          detail: "Skyddar henne. Hon får inget erkännande nu.",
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
          detail: "Skyddar henne. Hon får inget erkännande nu.",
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
          detail: "Ger henne äran. Hennes namn står i meddelandet.",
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
          detail: "Kort, och ingen hamnar i skottlinjen.",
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
          detail: "Den som skrev det kan rätta det bäst.",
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
          detail: "Fler är på plats då, och ni hinner titta mer.",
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
          ? [{ text: "Hanna plockar ut artikeln. Supportteamet skriver om den till nästa vecka." }]
          : []),
        ...(c.flag("v2_vag") === "namn"
          ? [{ text: "Hanna plockar ut artikeln. På måndag ber Lisa att få prata med Amira." }]
          : []),
        ...(c.flag("v2_vag") === "vagt"
          ? [
              {
                text: "Nyhetsbrevet går ut klockan nio. Före lunch har supporten fått 300 samtal om försvunna rapporter.",
              },
            ]
          : []),
        ...(c.flag("v2_vag") === "agare"
          ? [{ text: "Lisa svarar på lördag. Nyhetsbrevet gick ut i går." }]
          : []),
        ...(c.flag("v2_vag") === "vanta"
          ? [
              {
                text: "Nyhetsbrevet går ut klockan nio. Före lunch har supporten fått 300 samtal om försvunna rapporter.",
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

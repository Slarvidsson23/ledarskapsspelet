// Genererad från packages/content/fall/remissvaret.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_remissvaret_variant_md: FallFil = {
  info: {
    id: "V18",
    title: "Remissvaret",
    arena: "offentlig",
    ansvar: "medarbetare",
    karna: "egen-rost",
    uppdrag: "Hedda såg risken. Kerstin kan pausa ärendet, i morgon klockan 13.",
  },
  quest: undefined,
  facts: {
    v18_risken: "I remissvaret står att 340 hushåll berörs. I tabellen som det bygger på står 34.",
    v18_grans: "Nämnden fattar beslut om remissvaret i morgon klockan 13.",
    v18_okant: "Ni vet inte om felet är i texten eller i tabellen.",
    v18_vill: "Hedda vill själv visa vad hon sett, med sitt namn, och vill att du är med.",
    v18_dok:
      "Underlag: Remissvar om bostadstillägg, utkast till nämnden | Sidan 2: ”Förändringen berör uppskattningsvis 340 hushåll i kommunen.” ¶ Bilaga 1, tabell 3: Berörda hushåll, totalt 34. ¶ Nämnden beslutar torsdag kl. 13, punkt 7. Handläggare: Jakob Wall. Förvaltningschef: Kerstin Ahl.",
  },
  characters: {
    hedda: {
      id: "hedda",
      name: "Hedda Nordin",
      role: "nyanställd utredare",
      mandate: "Läste underlaget för att lära sig. Har inte skrivit något av det.",
    },
    jakob: {
      id: "jakob",
      name: "Jakob Wall",
      role: "utredare",
      mandate: "Skrev remissvaret. På kurs i två dagar.",
    },
    kerstin: {
      id: "kerstin",
      name: "Kerstin Ahl",
      role: "förvaltningschef",
      mandate: "Kan dra tillbaka ärendet från nämndens dagordning.",
    },
  },
  start: false,
  offer: {
    id: "o-V18",
    scene: "V18.start",
    kind: "prov",
    skill: "F1",
    crits: ["K1", "K2", "K3"],
    label: "Nytt prov: Remissvaret",
    karna: "egen-rost",
  },
  scenes: [
    {
      id: "V18.start",
      case: "V18",
      title: "Onsdag eftermiddag",
      mode: "prov",
      setClock: 3810,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v18_dok" }],
      body: (c) => [
        {
          text: "Du är utredare på förvaltningen. Klockan är halv fyra, och korridoren har börjat tömmas. Hedda har remissvaret utskrivet och har strukit under en siffra med blyerts, lätt, som om hon inte vågat trycka.",
        },
        {
          text: "Ditt rum har utsikt mot parkeringen och en fikus som ingen vattnar. På skärmen ligger nämndens dagordning för i morgon: punkt sju, remissvaret om bostadstillägg. Jakobs namn står som handläggare.",
        },
        { who: "hedda", text: "”Här står 340 hushåll. I bilagan står 34. Jag har räknat tre gånger.”" },
        {
          text: "Hon lägger papperen bredvid varandra på ditt skrivbord, så att siffrorna hamnar på samma höjd.",
        },
        {
          who: "hedda",
          text: "”Jakob har gjort sådana här i femton år. Jag förstår inte hur det kan bli så. Om det inte är jag som läser fel.”",
        },
        {
          kind: "tanke" as const,
          text: "Nämnden beslutar i morgon klockan ett. Jakob skrev svaret och är på kurs. Kerstin kan dra tillbaka ärendet.",
        },
        ...(c.is("v18_fragad")
          ? [
              {
                who: "hedda",
                text: "”Jag vill visa Kerstin själv. Jag har bara varit här i två månader, och jag vill att hon vet att jag läser noga. Men jag vill inte gå ensam.”",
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
          label: "Fråga Hedda hur hon vill att det förs fram",
          detail: "Två minuter av tiden ni har, och hon har redan sagt det hon kom för att säga.",
          minutes: 2,
          when: (c) => !c.is("v18_fragad"),
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "set", k: "v18_fragad", v: true },
              { t: "learn", who: ["du"], fact: "v18_vill" },
            ],
            next: "V18.start",
            log: "Du frågade Hedda hur hon vill att det förs fram.",
          }),
        },
        {
          id: "tillsammans",
          label:
            "Gå till Kerstin med Hedda: Hedda visar siffrorna, du säger att ni inte vet var felet sitter och ber Kerstin pausa ärendet tills det är kontrollerat",
          detail:
            "En kvart, och hon står där när det sägs. Hon kan bli den som syns, vare sig hon vill eller inte.",
          minutes: 15,
          when: (c) => c.is("v18_fragad"),
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "learn", who: ["du"], fact: "v18_risken" },
              { t: "learn", who: ["du"], fact: "v18_okant" },
              { t: "set", k: "v18_vag", v: "tillsammans" },
              {
                t: "trust",
                who: "hedda",
                d: 1,
                why: "Hon fick lägga fram det hon sett, med dig bredvid, som hon bett om.",
              },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Kerstin kan pausa ärendet. Ni gick till henne, inte till den som planerade.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Det kom fram före i morgon klockan 13, med vad ni vet, vad ni inte vet och vad ni ber om.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "visat",
                why: "Hedda ville själv visa vad hon sett. Du gav henne platsen och stod bredvid, i stället för att tala åt henne.",
              },
            ],
            next: "V18.slut",
            log: "Du och Hedda gick till Kerstin tillsammans.",
          }),
        },
        {
          id: "tillsammans_ofragad",
          label:
            "Gå till Kerstin med Hedda: Hedda visar siffrorna, du säger att ni inte vet var felet sitter och ber Kerstin pausa ärendet tills det är kontrollerat",
          detail:
            "En kvart, och hon står där när det sägs. Hon kan bli den som syns, vare sig hon vill eller inte.",
          minutes: 15,
          when: (c) => !c.is("v18_fragad"),
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "learn", who: ["du"], fact: "v18_risken" },
              { t: "learn", who: ["du"], fact: "v18_okant" },
              { t: "set", k: "v18_vag", v: "tillsammans" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Kerstin kan pausa ärendet. Ni gick till henne.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Det kom fram före i morgon klockan 13, med vad ni vet, vad ni inte vet och vad ni ber om.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Det blev som Hedda ville, men du frågade inte. Den som inte vill synas hade fått stå där ändå.",
              },
            ],
            next: "V18.slut",
            log: "Du och Hedda gick till Kerstin tillsammans.",
          }),
        },
        {
          id: "utan",
          label:
            "Mejla Kerstin själv: ”Utredningsgruppen har sett att remissvaret säger 340 hushåll men bilagan 34. Vi vet inte var felet sitter. Kan ärendet vänta tills vi kontrollerat?”",
          detail: "Snabbare. Du tar samtalet själv, och hon slipper stå i det.",
          minutes: 10,
          when: (c) => c.is("v18_fragad"),
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "v18_risken" },
              { t: "learn", who: ["du"], fact: "v18_okant" },
              { t: "set", k: "v18_vag", v: "utan" },
              { t: "trust", who: "hedda", d: -1, why: "Hon bad om att få visa det själv och blev osynlig." },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Kerstin kan pausa ärendet. Du gick till henne.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Det kom fram före i morgon klockan 13, med vad ni vet och inte vet.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "ej",
                why: "Hedda sa att hon ville lägga fram det själv. Att skydda den som inte vill skyddas tar ifrån henne det hon bad om.",
              },
            ],
            next: "V18.slut",
            log: "Du gick ensam till Kerstin och sa att det kommit fram i utredningsgruppen.",
          }),
        },
        {
          id: "utan_ofragad",
          label:
            "Mejla Kerstin själv: ”Utredningsgruppen har sett att remissvaret säger 340 hushåll men bilagan 34. Vi vet inte var felet sitter. Kan ärendet vänta tills vi kontrollerat?”",
          detail: "Snabbare. Du tar samtalet själv, och hon slipper stå i det.",
          minutes: 10,
          when: (c) => !c.is("v18_fragad"),
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "v18_risken" },
              { t: "learn", who: ["du"], fact: "v18_okant" },
              { t: "set", k: "v18_vag", v: "utan" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Kerstin kan pausa ärendet. Du gick till henne.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Det kom fram före i morgon klockan 13, med vad ni vet och inte vet.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Att inte nämna Hedda är försiktigt, men du frågade inte hur hon ville ha det. Valet var ditt, inte hennes.",
              },
            ],
            next: "V18.slut",
            log: "Du gick ensam till Kerstin och sa att det kommit fram i utredningsgruppen.",
          }),
        },
        {
          id: "skarpt",
          label: "Mejla Kerstin: ”Remissvaret är fel och måste dras tillbaka.”",
          detail: "Kort och tydligt. Ingen kan missförstå, och det sparar tid för alla.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "learn", who: ["du"], fact: "v18_risken" },
              { t: "set", k: "v18_vag", v: "skarpt" },
            ],
            observe: [
              { skill: "F1", crit: "K1", level: "visat", why: "Kerstin är den som kan pausa." },
              {
                skill: "F1",
                crit: "K2",
                level: "delvis",
                why: "Det kom fram i tid, men som en säker sak. Kerstin kan inte skilja det ni sett från det ni inte vet, och ett stopp är mer än en paus.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Hedda syns inte i det du sa, varken som den som såg det eller som någon som fick välja.",
              },
            ],
            next: "V18.slut",
            log: "Du sa till Kerstin att ärendet måste stoppas.",
          }),
        },
        {
          id: "agare",
          label: "Mejla Jakob på kursen och be honom rätta",
          detail:
            "Den som ändrade det kan ändra tillbaka, och det är henne det angår först. Ett meddelande tar en minut.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [{ t: "set", k: "v18_vag", v: "agare" }],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "delvis",
                why: "Jakob planerade det men kan inte pausa ärendet, och han är svår att nå.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "delvis",
                why: "Det är i tid om Jakob svarar. Annars vet ingen som kan agera.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Hedda nämns inte, och hon får inte heller lägga fram det själv.",
              },
            ],
            next: "V18.slut",
            log: "Du skrev till Jakob.",
          }),
        },
        {
          id: "vanta",
          label: "Ta upp det på gruppmötet på fredag",
          detail: "Alla är på plats då, du hinner förbereda dig, och ingen behöver gå bakom någon.",
          resolve: () => ({
            effects: [{ t: "set", k: "v18_vag", v: "vanta" }],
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
                why: "Tidsgränsen är i morgon klockan 13. Då gäller det redan.",
              },
              { skill: "F1", crit: "K3", level: "delvis", why: "Hedda får vänta med det hon sett." },
            ],
            next: "V18.slut",
            log: "Du väntade.",
          }),
        },
      ],
    },
    {
      id: "V18.slut",
      case: "V18",
      title: "Torsdag förmiddag",
      mode: "prov",
      setClock: 4980,
      cards: ["jamforelse_vanta_eskalera"],
      body: (c) => [
        ...(c.flag("v18_vag") === "tillsammans"
          ? [
              {
                text: "Kerstin pausar ärendet. Felet satt i texten. Hon tackar Hedda med hela namnet, inför dig, och ber henne granska nästa remissvar innan det går ut.",
              },
            ]
          : []),
        ...(c.flag("v18_vag") === "utan"
          ? [
              {
                text: "Kerstin pausar ärendet. Felet satt i texten. Hedda läser i protokollet att utredningsgruppen upptäckt det, och säger ingenting om det.",
              },
            ]
          : []),
        ...(c.flag("v18_vag") === "skarpt"
          ? [
              {
                text: "Kerstin drar tillbaka ärendet helt och ber om en ny utredning. Felet var en enda siffra i texten. Jakob får veta det i ett mejl när han kommer tillbaka från kursen.",
              },
            ]
          : []),
        ...(c.flag("v18_vag") === "agare"
          ? [
              {
                text: "Nämnden beslutar med 340 hushåll. Rättelsen måste tas upp på nästa sammanträde, om en månad, och en lokaltidning hinner skriva om siffran.",
              },
            ]
          : []),
        ...(c.flag("v18_vag") === "vanta"
          ? [
              {
                text: "Nämnden beslutar med 340 hushåll. Rättelsen måste tas upp på nästa sammanträde, om en månad, och en lokaltidning hinner skriva om siffran.",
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

// Genererad från packages/content/fall/leveransfonstret.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_leveransfonstret_variant_md: FallFil = {
  info: {
    id: "V16",
    title: "Lastkajen",
    arena: "naringsliv",
    ansvar: "samordnare",
    karna: "egen-rost",
    uppdrag: "Elsa såg risken. Agnes kan pausa det nya schemat, i morgon klockan 06.00.",
  },
  quest: undefined,
  facts: {
    v16_risken: "I det nya schemat ska två lastbilar backa in på kaj fyra samtidigt klockan 06.00.",
    v16_grans: "Det nya schemat gäller från 06.00 i morgon.",
    v16_okant: "Ni vet inte om den ena bilen kan tas emot på kaj tre i stället.",
    v16_vill: "Elsa vill själv visa vad hon sett, med sitt namn, och vill att du är med.",
    v16_dok:
      "Underlag: Nytt lastschema, torsdag | 06.00 Kaj 4: Bil 1 (trailer, 13,6 m), backar in. ¶ 06.00 Kaj 4: Bil 2 (lastbil, 12 m), backar in. ¶ 06.30 Kaj 3: ledig. ¶ Gäller från torsdag 06.00. Planerare: Mats Öberg. Jour i kväll: Agnes Sandberg, driftchef.",
  },
  characters: {
    elsa: {
      id: "elsa",
      name: "Elsa Lindgren",
      role: "truckförare, tolv år på lagret",
      mandate: "Kör kaj fyra varje morgon. Har inget att säga till om i schemat.",
    },
    mats: {
      id: "mats",
      name: "Mats Öberg",
      role: "planerare",
      mandate: "Gjorde det nya lastschemat. Ledig till på måndag.",
    },
    agnes: {
      id: "agnes",
      name: "Agnes Sandberg",
      role: "driftchef med jour i kväll",
      mandate: "Kan pausa det nya schemat och köra det gamla en dag till.",
    },
  },
  start: false,
  offer: {
    id: "o-V16",
    scene: "V16.start",
    kind: "prov",
    skill: "F1",
    crits: ["K1", "K2", "K3"],
    label: "Nytt prov: Lastkajen",
    karna: "egen-rost",
  },
  scenes: [
    {
      id: "V16.start",
      case: "V16",
      title: "Onsdag kväll",
      mode: "prov",
      setClock: 4160,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v16_dok" }],
      body: (c) => [
        {
          text: "Du leder kvällsskiftet på lagret. Klockan är tjugo över nio, och de sista truckarna har parkerats vid laddstationen. Elsa står i dörren till kontoret med det utskrivna schemat i handen, vikt i fyra.",
        },
        {
          text: "Lysrören surrar, och från kajen hör du en port som någon glömt stänga slå i vinden. På väggen sitter det gamla schemat kvar med tejp i hörnen. Det nya ska gälla från sex i morgon.",
        },
        {
          who: "elsa",
          text: "”Kaj fyra. Två bilar klockan sex. Det går inte, de backar in i varandra. Jag har kört där i tolv år.”",
        },
        {
          text: "Hon vecklar upp papperet och slätar ut det mot skrivbordet med handflatan, två gånger, fast det redan ligger platt.",
        },
        {
          who: "elsa",
          text: "”Mats har säkert räknat på det. Men han har aldrig stått där klockan sex när trailern från Norrköping kommer in.”",
        },
        {
          kind: "tanke" as const,
          text: "Schemat gäller från sex i morgon. Mats gjorde det och är ledig. Agnes har jour i kväll.",
        },
        ...(c.is("v16_fragad")
          ? [
              {
                who: "elsa",
                text: "”Jag vill visa Agnes själv. Det är jag som kör där. Men följ med, hon lyssnar mer på dig.”",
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
          label: "Fråga Elsa hur hon vill att det förs fram",
          detail: "Två minuter av tiden ni har, och hon har redan sagt det hon kom för att säga.",
          minutes: 2,
          when: (c) => !c.is("v16_fragad"),
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "set", k: "v16_fragad", v: true },
              { t: "learn", who: ["du"], fact: "v16_vill" },
            ],
            next: "V16.start",
            log: "Du frågade Elsa hur hon vill att det förs fram.",
          }),
        },
        {
          id: "tillsammans",
          label:
            "Ring Agnes med Elsa bredvid: Elsa visar vad hon sett, du säger vad ni inte vet om kaj tre och ber Agnes pausa schemat en dag",
          detail:
            "En kvart, och hon står där när det sägs. Hon kan bli den som syns, vare sig hon vill eller inte.",
          minutes: 15,
          when: (c) => c.is("v16_fragad"),
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "learn", who: ["du"], fact: "v16_risken" },
              { t: "learn", who: ["du"], fact: "v16_okant" },
              { t: "set", k: "v16_vag", v: "tillsammans" },
              {
                t: "trust",
                who: "elsa",
                d: 1,
                why: "Hon fick lägga fram det hon sett, med dig bredvid, som hon bett om.",
              },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Agnes kan pausa det nya schemat. Ni gick till henne, inte till den som planerade.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Det kom fram före i morgon klockan 06.00, med vad ni vet, vad ni inte vet och vad ni ber om.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "visat",
                why: "Elsa ville själv visa vad hon sett. Du gav henne platsen och stod bredvid, i stället för att tala åt henne.",
              },
            ],
            next: "V16.slut",
            log: "Du och Elsa gick till Agnes tillsammans.",
          }),
        },
        {
          id: "tillsammans_ofragad",
          label:
            "Ring Agnes med Elsa bredvid: Elsa visar vad hon sett, du säger vad ni inte vet om kaj tre och ber Agnes pausa schemat en dag",
          detail:
            "En kvart, och hon står där när det sägs. Hon kan bli den som syns, vare sig hon vill eller inte.",
          minutes: 15,
          when: (c) => !c.is("v16_fragad"),
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "learn", who: ["du"], fact: "v16_risken" },
              { t: "learn", who: ["du"], fact: "v16_okant" },
              { t: "set", k: "v16_vag", v: "tillsammans" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Agnes kan pausa det nya schemat. Ni gick till henne.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Det kom fram före i morgon klockan 06.00, med vad ni vet, vad ni inte vet och vad ni ber om.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Det blev som Elsa ville, men du frågade inte. Den som inte vill synas hade fått stå där ändå.",
              },
            ],
            next: "V16.slut",
            log: "Du och Elsa gick till Agnes tillsammans.",
          }),
        },
        {
          id: "utan",
          label:
            "Ring Agnes själv: ”Kvällslaget har sett att två bilar ska till kaj fyra samtidigt. Vi vet inte om kaj tre kan ta den ena. Kan schemat pausas en dag?”",
          detail: "Snabbare. Du tar samtalet själv, och hon slipper stå i det.",
          minutes: 10,
          when: (c) => c.is("v16_fragad"),
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "v16_risken" },
              { t: "learn", who: ["du"], fact: "v16_okant" },
              { t: "set", k: "v16_vag", v: "utan" },
              { t: "trust", who: "elsa", d: -1, why: "Hon bad om att få visa det själv och blev osynlig." },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Agnes kan pausa det nya schemat. Du gick till henne.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Det kom fram före i morgon klockan 06.00, med vad ni vet och inte vet.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "ej",
                why: "Elsa sa att hon ville lägga fram det själv. Att skydda den som inte vill skyddas tar ifrån henne det hon bad om.",
              },
            ],
            next: "V16.slut",
            log: "Du gick ensam till Agnes och sa att det kommit fram i kvällslaget.",
          }),
        },
        {
          id: "utan_ofragad",
          label:
            "Ring Agnes själv: ”Kvällslaget har sett att två bilar ska till kaj fyra samtidigt. Vi vet inte om kaj tre kan ta den ena. Kan schemat pausas en dag?”",
          detail: "Snabbare. Du tar samtalet själv, och hon slipper stå i det.",
          minutes: 10,
          when: (c) => !c.is("v16_fragad"),
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "v16_risken" },
              { t: "learn", who: ["du"], fact: "v16_okant" },
              { t: "set", k: "v16_vag", v: "utan" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Agnes kan pausa det nya schemat. Du gick till henne.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Det kom fram före i morgon klockan 06.00, med vad ni vet och inte vet.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Att inte nämna Elsa är försiktigt, men du frågade inte hur hon ville ha det. Valet var ditt, inte hennes.",
              },
            ],
            next: "V16.slut",
            log: "Du gick ensam till Agnes och sa att det kommit fram i kvällslaget.",
          }),
        },
        {
          id: "skarpt",
          label: "Ring Agnes: ”Det nya schemat är fel. Ni måste stoppa det.”",
          detail: "Kort och tydligt. Ingen kan missförstå, och det sparar tid för alla.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "learn", who: ["du"], fact: "v16_risken" },
              { t: "set", k: "v16_vag", v: "skarpt" },
            ],
            observe: [
              { skill: "F1", crit: "K1", level: "visat", why: "Agnes är den som kan pausa." },
              {
                skill: "F1",
                crit: "K2",
                level: "delvis",
                why: "Det kom fram i tid, men som en säker sak. Agnes kan inte skilja det ni sett från det ni inte vet, och ett stopp är mer än en paus.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Elsa syns inte i det du sa, varken som den som såg det eller som någon som fick välja.",
              },
            ],
            next: "V16.slut",
            log: "Du sa till Agnes att det nya schemat måste stoppas.",
          }),
        },
        {
          id: "agare",
          label: "Skicka ett sms till Mats och be honom ändra schemat",
          detail:
            "Den som ändrade det kan ändra tillbaka, och det är henne det angår först. Ett meddelande tar en minut.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [{ t: "set", k: "v16_vag", v: "agare" }],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "delvis",
                why: "Mats planerade det men kan inte pausa det nya schemat, och han är svår att nå.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "delvis",
                why: "Det är i tid om Mats svarar. Annars vet ingen som kan agera.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "delvis",
                why: "Elsa nämns inte, och hon får inte heller lägga fram det själv.",
              },
            ],
            next: "V16.slut",
            log: "Du skrev till Mats.",
          }),
        },
        {
          id: "vanta",
          label: "Ta upp det på morgonmötet klockan sju",
          detail: "Alla är på plats då, du hinner förbereda dig, och ingen behöver gå bakom någon.",
          resolve: () => ({
            effects: [{ t: "set", k: "v16_vag", v: "vanta" }],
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
                why: "Tidsgränsen är i morgon klockan 06.00. Då gäller det redan.",
              },
              { skill: "F1", crit: "K3", level: "delvis", why: "Elsa får vänta med det hon sett." },
            ],
            next: "V16.slut",
            log: "Du väntade.",
          }),
        },
      ],
    },
    {
      id: "V16.slut",
      case: "V16",
      title: "Torsdag morgon",
      mode: "prov",
      setClock: 4770,
      cards: ["jamforelse_vanta_eskalera"],
      body: (c) => [
        ...(c.flag("v16_vag") === "tillsammans"
          ? [
              {
                text: "Agnes pausar schemat och kör det gamla en dag till. Elsa förklarar själv, med papperet på bordet, och Agnes skriver upp hennes namn. På fredagen bjuder Mats in Elsa när kajerna planeras om.",
              },
            ]
          : []),
        ...(c.flag("v16_vag") === "utan"
          ? [
              {
                text: "Agnes pausar schemat. På torsdagen säger en kollega till Elsa att kvällslaget hade sett något. Hon nickar och går ut till trucken utan att säga något.",
              },
            ]
          : []),
        ...(c.flag("v16_vag") === "skarpt"
          ? [
              {
                text: "Agnes pausar schemat men ringer Mats mitt i hans ledighet för att fråga vad som är fel. Han vet inte vad hon menar. Ingen kan svara på frågan förrän Elsa kommer in klockan fem.",
              },
            ]
          : []),
        ...(c.flag("v16_vag") === "agare"
          ? [
              {
                text: "Klockan 06.05 står två lastbilar på kaj fyra. En backspegel går sönder, och en chaufför står länge och pratar i telefon. Ingen skadas.",
              },
            ]
          : []),
        ...(c.flag("v16_vag") === "vanta"
          ? [
              {
                text: "Klockan 06.05 står två lastbilar på kaj fyra. En backspegel går sönder, och en chaufför står länge och pratar i telefon. Ingen skadas.",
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

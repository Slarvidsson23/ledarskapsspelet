// Genererad från packages/content/fall/dubbelkollen.variant.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_dubbelkollen_variant_md: FallFil = {
  info: {
    id: "V22",
    title: "Dubbelkollen",
    arena: "offentlig",
    ansvar: "samordnare",
    karna: "avveckla",
    uppdrag:
      "Du är samordnande sjuksköterska. För ett år sedan infördes dubbelkontroll av högriskläkemedel. Nu signeras den allt mer sällan.",
  },
  quest: undefined,
  facts: {
    v22_glider:
      "Dubbelkontrollen signerades vid nio av tio doser i våras och vid fyra av tio i oktober, nästan bara på kvällarna.",
    v22_orsak:
      "Sedan i augusti är kvällen bemannad med en sjuksköterska i stället för två. Det finns ofta ingen att dubbelkontrollera med.",
    v22_dok:
      "Underlag: Rutin för högriskläkemedel, sedan förra hösten | Insulin, heparin och morfin i injektionsform kontrolleras av två legitimerade sjuksköterskor före given dos. ¶ Båda signerar på listan. ¶ Gäller dygnet runt. ¶ Följs upp årligen. Ansvarig: Tuva Ringström, avdelningschef.",
  },
  characters: {
    tuva: {
      id: "tuva",
      name: "Tuva Ringström",
      role: "avdelningschef",
      mandate: "Beslutar om avdelningens rutiner.",
    },
    hamid: {
      id: "hamid",
      name: "Hamid Karimi",
      role: "sjuksköterska på kvällen",
      mandate: "Ger de flesta kvällsdoserna. Kan inte ändra rutinen.",
    },
  },
  start: false,
  offer: {
    id: "o-V22",
    scene: "V22.start",
    kind: "prov",
    skill: "F4",
    crits: ["H1", "H2", "H3"],
    label: "Nytt prov: Dubbelkollen",
    karna: "avveckla",
  },
  scenes: [
    {
      id: "V22.start",
      case: "V22",
      title: "Måndag",
      mode: "prov",
      setClock: 540,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "v22_dok" }],
      body: (c) => [
        {
          text: "Du samordnar på en medicinavdelning. Det är måndag morgon, ronden är just slut, och Tuva har signeringslistan utskriven på bordet i sitt rum. Hon har markerat kvällarna med gult.",
        },
        {
          text: "Tuvas rum ligger längst bort i korridoren, och dörren står alltid på glänt. Utanför hör du läkemedelsvagnen rulla förbi. Den gula överstrykningspennan ligger kvar på papperet, utan lock.",
        },
        {
          who: "tuva",
          text: "”Dubbelkollen glider. Ska vi fortsätta med den, eller har den spelat ut sin roll? Jag vill ha ett besked till fredag.”",
        },
        {
          who: "tuva",
          text: "”Vi införde den efter heparinhändelsen. Jag vet att den kostar tid. Men jag vill inte ta bort den bara för att folk har slutat göra den.”",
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
          id: "kolla",
          label: "Jämför signeringarna månad för månad och fråga dag- och kvällspersonal hur de gör",
          detail: "En timme, och ingen har klagat. Det kan se ut som att du letar efter problem.",
          minutes: 60,
          resolve: () => ({
            minutes: 60,
            effects: [
              { t: "learn", who: ["du"], fact: "v22_glider" },
              { t: "set", k: "v22_kvar", v: "kvar" },
            ],
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "visat",
                why: "Du tog reda på hur det faktiskt används, med både siffror och dem som gör jobbet.",
              },
            ],
            next: "V22.orsak",
            log: "Du tog reda på hur förbättringen används.",
          }),
        },
        {
          id: "lugnt",
          label: "Konstatera att det inte har skett några läkemedelsfel sedan i våras",
          detail: "Inga klagomål, och det finns annat som brinner. Det som fungerar ska man inte röra.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "v22_kvar", v: "kvar" }],
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "ej",
                why: "Att ingen klagar är vad man ser både när något fungerar och när ingen längre använder det.",
              },
            ],
            next: "V22.orsak",
            log: "Du konstaterade att ingen klagat.",
          }),
        },
        {
          id: "paminn",
          label: "Sätt upp en påminnelse vid läkemedelsrummet om att dubbelkontrollen gäller",
          detail: "Snabbt och synligt för alla, och det visar att ni fortfarande bryr er.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "v22_kvar", v: "kvar" }],
            observe: [
              {
                skill: "F4",
                crit: "H1",
                level: "delvis",
                why: "Påminnelsen kan få fart på det, men du vet inte om det används eller varför inte.",
              },
            ],
            next: "V22.orsak",
            log: "Du skickade en påminnelse.",
          }),
        },
      ],
    },
    {
      id: "V22.orsak",
      case: "V22",
      title: "Varför",
      mode: "prov",
      setClock: 1230,
      body: (c) => [
        ...(c.knows("du", "v22_glider")
          ? [{ kind: "tanke" as const, text: "Nio av tio i våras, fyra av tio nu. Nästan bara kvällarna." }]
          : []),
        {
          text: "Det är måndag kväll, halv nio. Korridoren är halvmörk, och från ett rum hörs en tv på låg volym. Kvällens doser ska ut inom en halvtimme.",
        },
        { text: "Hamid står vid läkemedelsvagnen, ensam på korridoren." },
      ],
      choices: [
        {
          id: "fraga",
          label: "Fråga Hamid varför det används mindre nu, och vänta på svaret",
          detail: "En kvart, och svaret kan handla om dig eller om saker du inte kan ändra.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "learn", who: ["du"], fact: "v22_orsak" }],
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "visat",
                why: "Du frågade någon som gör jobbet i dag innan du bestämde något. Det var så du fick veta vad som ändrats.",
              },
            ],
            next: "V22.beslut",
            log: "Du frågade Hamid varför.",
          }),
        },
        {
          id: "skarp",
          label: "Inför att varje osignerad dos ska rapporteras som avvikelse",
          detail: "Tydligt. Ingen kan säga att de inte visste, och det tar en minut.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "ej",
                why: "Du skärpte kravet innan du visste varför det glidit.",
              },
            ],
            next: "V22.beslut",
            log: "Du skärpte kravet.",
          }),
        },
        {
          id: "anta",
          label: "Utgå från att det är stress och be alla prioritera dubbelkollen",
          detail: "Troligt, och det går att åtgärda redan i dag.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F4",
                crit: "H2",
                level: "delvis",
                why: "Det kan vara rätt, men det är en gissning. Om det är något annat som ändrats, löser förslaget fel problem.",
              },
            ],
            next: "V22.beslut",
            log: "Du antog att det var stress.",
          }),
        },
      ],
    },
    {
      id: "V22.beslut",
      case: "V22",
      title: "Hur det blir framöver",
      mode: "prov",
      setClock: 6600,
      body: (c) => [
        ...(c.knows("du", "v22_orsak")
          ? [
              {
                who: "hamid",
                text: "”Vi är en sjuksköterska på kvällen sedan i augusti. Vem ska jag dubbelkolla med? Undersköterskorna får inte.”",
              },
            ]
          : []),
        {
          text: "Det är fredag eftermiddag. Tuva har en halvtimme mellan två möten och har lagt signeringslistan och schemat för kvällarna bredvid varandra på bordet.",
        },
        { text: "Tuva vill ha ett besked." },
      ],
      choices: [
        {
          id: "agare",
          label:
            "Låt Hamid äga dubbelkollen på kvällen, med en undersköterska utbildad för kontrollen och en genomgång med Tuva första fredagen varje månad",
          detail: "En timme att sätta upp, och någon annan får ett ansvar hon inte bett om.",
          minutes: 60,
          when: (c) => c.flag("v22_kvar") === "kvar" && c.knows("du", "v22_orsak"),
          resolve: () => ({
            minutes: 60,
            effects: [{ t: "set", k: "v22_beslut", v: "agare" }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "visat",
                why: "Orsaken finns kvar, så förbättringen behövs. Någon på plats äger den nu, och det finns ett datum då ni tittar igen.",
              },
            ],
            next: "V22.slut",
            log: "Du lät någon på plats äga förbättringen, med ett datum för uppföljning.",
          }),
        },
        {
          id: "agare_ovetande",
          label:
            "Låt Hamid äga dubbelkollen på kvällen, med en undersköterska utbildad för kontrollen och en genomgång med Tuva första fredagen varje månad",
          detail: "En timme att sätta upp, och någon annan får ett ansvar hon inte bett om.",
          minutes: 60,
          when: (c) => c.flag("v22_kvar") === "kvar" && !c.knows("du", "v22_orsak"),
          resolve: () => ({
            minutes: 60,
            effects: [{ t: "set", k: "v22_beslut", v: "agare" }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "delvis",
                why: "Ägare och datum är rätt grepp, men du vet inte varför det glidit. Om orsaken är en annan än du tror, glider det igen.",
              },
            ],
            next: "V22.slut",
            log: "Du lät någon på plats äga förbättringen, med ett datum för uppföljning.",
          }),
        },
        {
          id: "agare_borta",
          label:
            "Låt Hamid äga dubbelkollen på kvällen, med en undersköterska utbildad för kontrollen och en genomgång med Tuva första fredagen varje månad",
          detail: "En timme att sätta upp, och någon annan får ett ansvar hon inte bett om.",
          minutes: 60,
          when: (c) => c.flag("v22_kvar") === "borta",
          resolve: () => ({
            minutes: 60,
            effects: [{ t: "set", k: "v22_beslut", v: "agare" }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "delvis",
                why: "Ägarskapet är tydligt, men orsaken till förbättringen finns inte längre. Nu lägger någon tid varje vecka på något som inte behövs.",
              },
            ],
            next: "V22.slut",
            log: "Du lät någon på plats äga förbättringen, med ett datum för uppföljning.",
          }),
        },
        {
          id: "avveckla",
          label:
            "Avveckla dubbelkollen formellt, berätta det för alla och kolla läkemedelsfelen igen om tre månader",
          detail: "Ärligt om läget, men någon har lagt år på det här, och det kan kännas som att ni ger upp.",
          minutes: 30,
          when: (c) => c.flag("v22_kvar") === "borta" && c.knows("du", "v22_orsak"),
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "set", k: "v22_beslut", v: "avveckla" }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "visat",
                why: "Orsaken finns inte längre. Att avveckla på riktigt, säga det till alla och bestämma när ni kollar att problemet inte kommit tillbaka är också ägarskap.",
              },
            ],
            next: "V22.slut",
            log: "Du avvecklade förbättringen och bestämde när ni kollar att problemet inte kommit tillbaka.",
          }),
        },
        {
          id: "avveckla_ovetande",
          label:
            "Avveckla dubbelkollen formellt, berätta det för alla och kolla läkemedelsfelen igen om tre månader",
          detail: "Ärligt om läget, men någon har lagt år på det här, och det kan kännas som att ni ger upp.",
          minutes: 30,
          when: (c) => c.flag("v22_kvar") === "borta" && !c.knows("du", "v22_orsak"),
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "set", k: "v22_beslut", v: "avveckla" }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "delvis",
                why: "Det blev rätt, men du visste inte att orsaken försvunnit. Hade den funnits kvar hade du tagit bort något som behövdes.",
              },
            ],
            next: "V22.slut",
            log: "Du avvecklade förbättringen och bestämde när ni kollar att problemet inte kommit tillbaka.",
          }),
        },
        {
          id: "avveckla_kvar",
          label:
            "Avveckla dubbelkollen formellt, berätta det för alla och kolla läkemedelsfelen igen om tre månader",
          detail: "Ärligt om läget, men någon har lagt år på det här, och det kan kännas som att ni ger upp.",
          minutes: 30,
          when: (c) => c.flag("v22_kvar") === "kvar",
          resolve: () => ({
            minutes: 30,
            effects: [{ t: "set", k: "v22_beslut", v: "avveckla" }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "ej",
                why: "Det slutade användas av skäl som går att åtgärda, och orsaken finns kvar. Att avveckla tar bort det som fungerade.",
              },
            ],
            next: "V22.slut",
            log: "Du avvecklade förbättringen och bestämde när ni kollar att problemet inte kommit tillbaka.",
          }),
        },
        {
          id: "sjalv",
          label: "Ta själv ansvar för att dubbelkollen följs, och kontrollera listan varje morgon",
          detail: "Du vet att det blir gjort, och ingen annan behöver belastas. Det blir ditt, varje vecka.",
          minutes: 20,
          resolve: () => ({
            minutes: 20,
            effects: [{ t: "set", k: "v22_beslut", v: "sjalv" }],
            observe: [
              {
                skill: "F4",
                crit: "H3",
                level: "delvis",
                why: "Det finns någon som håller i det, men det är du, och du finns inte där det görs.",
              },
            ],
            next: "V22.slut",
            log: "Du tog ansvaret själv.",
          }),
        },
      ],
    },
    {
      id: "V22.slut",
      case: "V22",
      title: "Tre månader senare",
      mode: "prov",
      cards: ["kalla_halla", "jamforelse_skarpa_justera"],
      body: (c) => [
        ...(c.flag("v22_beslut") === "agare"
          ? [
              {
                text: "Dubbelkollen signeras vid åtta av tio doser, också på kvällen. I januari upptäcker Hamid och en kollega en tiofaldig felräkning före given dos, och han berättar om det på arbetsplatsträffen.",
              },
            ]
          : []),
        ...(c.flag("v22_beslut") === "avveckla"
          ? [
              {
                text: "Dubbelkollen är borta. I januari ges en tiofaldig dos på kvällen. Patienten klarar sig, efter ett dygn på intensiven.",
              },
            ]
          : []),
        ...(c.flag("v22_beslut") === "sjalv"
          ? [
              {
                text: "Du ser varje morgon vilka doser som inte kontrollerats. På kvällen är det fortfarande ingen att kontrollera med, och listan i ditt fack blir tjockare.",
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

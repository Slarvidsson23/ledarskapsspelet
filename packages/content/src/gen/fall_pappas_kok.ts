// Genererad från packages/content/fall/pappas-kok.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_pappas_kok: FallFil = {
  info: {
    id: "H1",
    title: "Pappas kök",
    arena: "familj",
    ansvar: "privat",
    typ: "delat",
    anpassad: true,
    uppdrag:
      "Det är pappas liv. Ni syskon, pappa och kommunen har var sin del. Mötet om hjälp är torsdag klockan 10.",
  },
  quest: undefined,
  facts: {
    h1_spisen: "Pappa har glömt spisen på två gånger den senaste månaden.",
    h1_kommentar: "Förra veckan skrev du i syskonchatten att Anna ”alltid överdriver”.",
    h1_pappa_vill:
      "Pappa sa till dig i förtroende att han inte vill flytta, men att han är rädd att bränna ner huset.",
    h1_boende: "Viktor har bokat en visning på ett äldreboende på onsdag, utan att fråga pappa.",
    h1_motet:
      "Biståndshandläggaren träffar pappa och er syskon på torsdag klockan 10. Där bestäms vilken hjälp pappa får hemma.",
    h1_anna_trott: "Anna har varit hos pappa varje dag i tre veckor och sover dåligt.",
    h1_koren:
      "Anna har sjungit i kyrkokören på torsdagskvällarna i tjugo år. Hon har inte varit där sedan september.",
    h1_viktor_juli:
      "I juli hittade Viktor pappa på hallgolvet. Han hade legat där en timme och bad Viktor att inte säga något.",
    h1_dok:
      "Underlag: Brev från kommunen | Biståndshandläggare Lena Öberg kommer på hembesök torsdag kl 10.00 för att tala med Bengt om hans behov av stöd i hemmet. ¶ Anhöriga är välkomna om Bengt vill det. ¶ Exempel på stöd: hemtjänst, trygghetslarm, spisvakt, matleveranser.",
  },
  characters: {
    anna: {
      id: "anna",
      name: "Anna Lindgren",
      role: "din storasyster, 54 år",
      mandate:
        "Bor tio minuter från pappa och har gjort det mesta de senaste veckorna. Inget mer mandat än du.",
    },
    viktor: {
      id: "viktor",
      name: "Viktor Lindgren",
      role: "din lillebror, 46 år",
      mandate: "Bor i Göteborg. Har bokat en visning på ett äldreboende. Kan avboka den.",
    },
    bengt: {
      id: "bengt",
      name: "Bengt Lindgren",
      role: "er pappa, 81 år",
      mandate: "Bestämmer över sitt eget liv. Änkling sedan fyra år.",
    },
    lena: {
      id: "lena",
      name: "Lena Öberg",
      role: "biståndshandläggare i kommunen",
      mandate: "Beslutar vilken hjälp pappa kan få hemma, efter mötet på torsdag.",
    },
  },
  start: false,
  offer: {
    id: "o-H1",
    scene: "H1.start",
    kind: "kapitel",
    skill: "",
    crits: [],
    label: "Nytt kapitel: Pappas kök",
    why: "Familjearenan. Ett problem som ingen äger ensam: din pappa, dina syskon och kommunen. Övning och reflektion, inget intyg.",
  },
  scenes: [
    {
      id: "H1.start",
      case: "H1",
      title: "Måndag kväll hos pappa",
      mode: "ovning",
      setClock: 444690,
      freshCase: true,
      hint: "Vems liv är det som ska bestämmas om?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "h1_dok" }],
      body: (c) => [
        {
          text: "Det luktar bränt redan i hallen. Pappas skor står prydligt på hyllan. Hans keps hänger på den krok den hängt på i fyrtio år. Mammas jacka hänger kvar bredvid den. Ingen har tagit bort den.",
        },
        {
          text: "I diskhon står kastrullen i blöt. Botten är svart. Fönstret står på glänt fast det är november.",
        },
        {
          text: "Pappa sitter vid köksbordet med korsordet. Han har pennan bakom örat och glasögonen uppskjutna i pannan, och han tittar inte upp när du kommer in. Det gör han annars alltid.",
        },
        ...(c.svarighet() === "stod"
          ? [
              {
                kind: "tanke" as const,
                text: "På kylskåpet sitter två lappar med pappas handstil, ”SPISEN!”, den ena understruken två gånger. Han vet om det själv.",
              },
            ]
          : []),
        {
          who: "bengt",
          text: "”Det var bara gröten.” Han fyller i en ruta. ”Det är ingen fara. Man glömmer saker. Du glömmer också saker.”",
        },
        { who: "bengt", text: "”Vill du ha kaffe? Bryggaren fungerar i alla fall.”" },
        {
          kind: "tanke" as const,
          text: "Anna skrev i chatten förra veckan att det hänt två gånger. Du svarade att hon alltid överdriver. Det meddelandet ligger kvar, längst ner, med en tumme upp från Viktor.",
        },
      ],
      choices: [
        {
          id: "fraga",
          label: "Sätt dig vid köksbordet och fråga hur han har det, innan du säger något om spisen",
          detail:
            "Det tar kvällen, och spisen står där bredvid er hela tiden. Han kan prata om allt annat och låta det svåra ligga.",
          minutes: 20,
          resolve: () => ({
            minutes: 20,
            effects: [
              { t: "learn", who: ["du"], fact: "h1_spisen" },
              { t: "learn", who: ["du"], fact: "h1_kommentar" },
              { t: "learn", who: ["du", "bengt"], fact: "h1_pappa_vill" },
              {
                t: "trust",
                who: "bengt",
                d: 1,
                why: "Han fick berätta själv innan någon bedömde honom. Upplevt självbestämmande hänger ihop med välmående.",
                refs: ["71"],
              },
            ],
            next: "H1.chatten",
            log: "Du frågade pappa hur han har det innan du tog upp spisen.",
          }),
        },
        {
          id: "direkt",
          label: "Säg rakt ut att du är orolig och att det här inte kan fortsätta",
          detail:
            "Ärligt och tydligt. Han har rätt att få veta vad du tänker, och det kan vara skönt för honom att någon säger det. Han kan också sluta lyssna.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [
              { t: "learn", who: ["du"], fact: "h1_spisen" },
              { t: "learn", who: ["du"], fact: "h1_kommentar" },
              {
                t: "trust",
                who: "bengt",
                d: -1,
                why: "Han hörde ett beslut om sitt eget liv innan han fått säga något.",
                refs: ["71"],
              },
              { t: "log", text: "Pappa säger ”jaha” och börjar diska kastrullen." },
            ],
            next: "H1.chatten",
            log: "Du sa till pappa att det inte går längre.",
          }),
        },
      ],
    },
    {
      id: "H1.chatten",
      case: "H1",
      title: "Tisdag morgon",
      mode: "ovning",
      setClock: 445390,
      cards: ["kalla_trygghet"],
      hint: "Vem kan bestämma om pappas boende, och vad händer i morgon om ingen gör något?",
      body: (c) => [
        {
          kind: "notis" as const,
          text: "Viktor, 06.52: ”Har bokat visning på Solgården i morgon onsdag kl 14. Det är bäst för alla.”",
        },
        ...(c.svarighet() === "utmaning"
          ? [
              {
                kind: "notis" as const,
                text: "Viktor, 07.05: ”De hade en tid tidigare. Visningen flyttad till i morgon kl 09.”",
              },
            ]
          : []),
        { kind: "notis" as const, text: "Anna, 07.01: ”Jag orkar inte bråka om det här också.”" },
        {
          kind: "notis" as const,
          text: "Kommunen, i går: ”Välkomna till mötet om hjälp i hemmet, torsdag kl 10.00, med Lena Öberg.”",
        },
        {
          text: "Du läser dem i sängen innan du har tänt lampan. Anna har inte skrivit något mer. Hennes status står på ”aktiv”.",
        },
        ...(c.knows("du", "h1_pappa_vill")
          ? [
              {
                kind: "tanke" as const,
                text: "Pappa sa i går att han inte vill flytta. Han sa det till dig, inte till dem.",
              },
            ]
          : []),
        ...(!c.knows("du", "h1_pappa_vill")
          ? [{ kind: "tanke" as const, text: "Du vet inte vad pappa själv vill. Du frågade aldrig." }]
          : []),
      ],
      choices: [
        {
          id: "fraga_pappa",
          label:
            "Ring pappa i kväll och fråga om du får berätta vad han sa, eller om han vill säga det själv. Skriv sedan till syskonen att visningen bör vänta till efter torsdagens möte.",
          detail:
            "Ett samtal till i kväll, och Viktor väntar hela dagen på ett svar. Han kan uppfatta det som att du går bakom hans rygg.",
          minutes: 15,
          when: (c) => c.knows("du", "h1_pappa_vill"),
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "learn", who: ["du"], fact: "h1_boende" },
              { t: "learn", who: ["du"], fact: "h1_motet" },
              { t: "set", k: "h1_vag", v: "fragat" },
              {
                t: "trust",
                who: "bengt",
                d: 1,
                why: "Han fick bestämma hur det han sagt i förtroende skulle användas.",
                refs: ["71"],
              },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Det är pappas liv, och mötet på torsdag är där hjälpen bestäms. Du gick till honom först och pekade på mötet, inte på en visning han inte bett om.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Du agerade i dag, före visningen, och skrev vad ni vet och vad som återstår att reda ut på mötet.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "visat",
                why: "Pappa sa det i förtroende. Du frågade honom hur han ville att det skulle användas innan du förde det vidare.",
              },
            ],
            next: "H1.anna",
            log: "Du frågade pappa om du fick berätta, och skrev till syskonen att visningen bör vänta till mötet.",
          }),
        },
        {
          id: "beratta",
          label: "Skriv i chatten: ”Pappa vill inte flytta, han sa det till mig. Avboka visningen.”",
          detail:
            "Två minuter, och visningen avbokas innan pappa behöver sitta i en bil utanför ett äldreboende. Han sa det till dig, men det gäller ju alla.",
          minutes: 2,
          when: (c) => c.knows("du", "h1_pappa_vill"),
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "learn", who: ["du"], fact: "h1_boende" },
              { t: "learn", who: ["du"], fact: "h1_motet" },
              { t: "set", k: "h1_vag", v: "berattat" },
              {
                t: "trust",
                who: "bengt",
                d: -1,
                why: "Det han sa i förtroende fördes vidare utan att han fick frågan.",
                refs: ["71"],
              },
              {
                t: "trust",
                who: "viktor",
                d: -1,
                why: "Han fick ett besked i stället för en fråga, inför Anna.",
              },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "delvis",
                why: "Viktor kan avboka visningen, men beslutet om pappas boende är pappas. Du talade för honom i stället för att ge honom en roll.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "delvis",
                why: "Det kom fram i tid, men som en säkerhet. Ni vet inte än vilken hjälp hemma som kan räcka.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "ej",
                why: "Pappa sa det till dig i förtroende. Nu vet alla det, och han vet inte att de vet.",
              },
            ],
            next: "H1.anna",
            log: "Du skrev i chatten att pappa inte vill flytta.",
          }),
        },
        {
          id: "vanta_visning",
          label: "Skriv: ”Kan visningen vänta? Vi borde fråga pappa först, och vi ses ju på torsdag.”",
          detail:
            "Två minuter. Ingen behöver bestämma något i dag, och du för inte vidare något pappa sagt. Viktor kan läsa det som att du bara vill skjuta upp.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [
              { t: "learn", who: ["du"], fact: "h1_boende" },
              { t: "learn", who: ["du"], fact: "h1_motet" },
              { t: "set", k: "h1_vag", v: "vanta" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Du pekade på pappa och på torsdagens möte, där det faktiskt kan bestämmas.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "delvis",
                why: "Det kom före visningen, men du sa inget om vad ni vet och inte vet. Viktor kan tolka det som att du bara vill skjuta upp.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "visat",
                why: "Du förde inte vidare något pappa sagt. Frågan till honom finns kvar att ställa.",
              },
            ],
            next: "H1.anna",
            log: "Du bad att visningen skulle vänta tills ni frågat pappa.",
          }),
        },
        {
          id: "ring_forst",
          label: "Ring pappa innan du säger något till syskonen, och fråga vad han själv vill",
          detail:
            "En kvart, och syskonen får vänta på svar. Pappa kan bli orolig av att få frågan per telefon klockan sju på morgonen.",
          minutes: 15,
          when: (c) => !c.knows("du", "h1_pappa_vill"),
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "learn", who: ["du", "bengt"], fact: "h1_pappa_vill" },
              { t: "learn", who: ["du"], fact: "h1_boende" },
              { t: "learn", who: ["du"], fact: "h1_motet" },
              { t: "set", k: "h1_vag", v: "fragat" },
              { t: "trust", who: "bengt", d: 1, why: "Någon frågade honom först.", refs: ["71"] },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "visat",
                why: "Du gick till den vars liv det gäller innan du förde något vidare.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "visat",
                why: "Du tog reda på det som saknades i dag, före visningen och före mötet.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "visat",
                why: "Pappa fick själv välja vad syskonen skulle få veta.",
              },
            ],
            next: "H1.anna",
            log: "Du ringde pappa och frågade vad han själv vill.",
          }),
        },
        {
          id: "torsdag",
          label: "Låt chatten vara och ta det på torsdag, när alla ses",
          detail:
            "Ni ses ändå om två dagar, och i en chatt blir allt hårdare än det är. Anna har sagt att hon inte orkar bråka.",
          resolve: () => ({
            effects: [
              { t: "learn", who: ["du"], fact: "h1_boende" },
              { t: "learn", who: ["du"], fact: "h1_motet" },
              { t: "set", k: "h1_vag", v: "torsdag" },
            ],
            observe: [
              {
                skill: "F1",
                crit: "K1",
                level: "delvis",
                why: "Mötet är rätt ställe, men visningen sker innan dess.",
              },
              {
                skill: "F1",
                crit: "K2",
                level: "ej",
                why: "Visningen är i morgon. Pappa kommer att höra om den från Viktor innan någon har frågat honom.",
              },
              {
                skill: "F1",
                crit: "K3",
                level: "ej",
                why: "Pappa involveras inte alls före visningen. Han får veta att andra har planerat hans boende.",
              },
            ],
            next: "H1.anna",
            log: "Du lät det vara till torsdag.",
          }),
        },
      ],
    },
    {
      id: "H1.anna",
      case: "H1",
      title: "Lunch, i telefon med Anna",
      mode: "ovning",
      setClock: 445690,
      cards: ["kalla_reparation"],
      hint: "Vad skrev du förra veckan? Börja där.",
      body: (c) => [
        {
          text: "Du ringer från bilen på parkeringen utanför jobbet, med motorn avstängd och en smörgås i knät som du inte har öppnat.",
        },
        { who: "anna", text: "”Ja?”" },
        {
          text: "Bara det. Inget hej. I bakgrunden hörs radion och något som fräser i en stekpanna; hon äter lunch hemma, vilket hon aldrig brukade göra.",
        },
        ...(c.svarighet() === "stod"
          ? [
              {
                kind: "tanke" as const,
                text: "Hon svarar efter sjätte signalen. I bakgrunden går en diskmaskin. Det är första gången du ringer henne på flera veckor.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "namnge",
          label:
            "”Förra veckan skrev jag att du alltid överdriver. Det var orättvist, och du hade rätt om spisen.”",
          detail:
            "Det du skrev står kvar i chatten. Att säga det högt gör det större, och hon kan använda det mot dig nästa gång ni bråkar.",
          resolve: () => ({
            effects: [
              {
                t: "trust",
                who: "anna",
                d: 1,
                why: "Hon fick höra exakt vad du tog tillbaka. Erkännanden av det egna felet reparerar förtroende bättre än förnekande.",
                refs: ["60"],
              },
              { t: "set", k: "h1_namngav", v: true },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "visat",
                why: "Du sa vad du skrev och att det var fel, utan att lägga till varför. Anna behövde inte själv ta upp det.",
              },
            ],
            next: "H1.anna2",
            log: "Du sa till Anna att det du skrev var orättvist.",
          }),
        },
        {
          id: "menade",
          label: "”Jag menade inget illa med det där i chatten.”",
          detail: "Sant. Du var trött och arg, inte elak, och det är bra att hon vet det.",
          resolve: () => ({
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "delvis",
                why: "Du tar upp det, men handlar om vad du menade, inte om vad du skrev och hur det landade.",
              },
            ],
            next: "H1.anna2",
            log: "Du sa att du inte menade något illa.",
          }),
        },
        {
          id: "stress",
          label: "”Det blev fel i chatten. Vi har alla varit så stressade av det här med pappa.”",
          detail:
            "Sant för er alla. Det lättar trycket och ger er båda en väg ut ur det som hände i chatten.",
          resolve: () => ({
            effects: [
              {
                t: "trust",
                who: "anna",
                d: -1,
                why: "Hon fick en förklaring som gäller alla, men inget erkännande av det du skrev till henne.",
                refs: ["60"],
              },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "ej",
                why: "Stressen var verklig, men förklaringen tog platsen för ansvaret. Anna fick inte höra att du såg vad du gjort.",
              },
            ],
            next: "H1.anna2",
            log: "Du sa att det blev fel och att ni alla varit stressade.",
          }),
        },
      ],
    },
    {
      id: "H1.anna2",
      case: "H1",
      title: "Hur Anna har det",
      mode: "ovning",
      body: (c) => [
        ...(c.is("h1_namngav")
          ? [{ text: "Det blir tyst en stund. Stekpannan slutar fräsa; hon har stängt av plattan." }]
          : []),
        ...(!c.is("h1_namngav")
          ? [{ text: "Anna säger ”okej”, på det sätt som betyder att samtalet är slut." }]
          : []),
      ],
      choices: [
        {
          id: "fraga",
          label: "Fråga hur hon själv har det, och låt henne prata klart",
          detail:
            "Femton minuter av lunchen, kanske mer. Det kan bli ett samtal om allt som varit fel i flera år, och du har ett möte halv ett.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [
              { t: "learn", who: ["du"], fact: "h1_anna_trott" },
              { t: "learn", who: ["du"], fact: "h1_koren" },
              { t: "trust", who: "anna", d: 1, why: "Någon frågade hur hon mår, inte bara hur pappa mår." },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "visat",
                why: "Du frågade efter följden för henne och väntade. Det var då hon berättade att hon inte sovit ordentligt på tre veckor.",
              },
            ],
            next: "H1.anna3",
            log: "Du frågade Anna hur hon har det.",
          }),
        },
        {
          id: "planen",
          label: "Gå direkt till vad ni ska säga på torsdag",
          detail:
            "Torsdag är snart och ingen har förberett något. En plan är det mest konkreta du kan ge henne.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "delvis",
                why: "Planen behövs, men Anna fick inte berätta vad de senaste veckorna kostat henne.",
              },
            ],
            next: "H1.anna3",
            log: "Du gick direkt till planen för torsdag.",
          }),
        },
        {
          id: "avlasta",
          label: "Erbjud dig att ta kvällarna hos pappa resten av veckan",
          detail: "Konkret hjälp, precis det hon behöver. Det tar dina kvällar resten av veckan.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "delvis",
                why: "Avlastningen är konkret och kan vara precis rätt. Men du bestämde vad hon behöver innan hon fick berätta hur hon har det.",
              },
            ],
            next: "H1.anna3",
            log: "Du erbjöd dig att ta kvällarna hos pappa.",
          }),
        },
      ],
    },
    {
      id: "H1.anna3",
      case: "H1",
      title: "Vad du gör nu",
      mode: "ovning",
      cards: ["kalla_konkreta_planer"],
      body: (c) => [
        ...(c.knows("du", "h1_anna_trott")
          ? [
              {
                who: "anna",
                text: "”Jag kan inte vara där varje kväll längre. Jag har inte varit på kören sedan september. Torsdagarna var mina.”",
              },
            ]
          : []),
        ...(!c.knows("du", "h1_anna_trott")
          ? [{ who: "anna", text: "”Vi får se vad de säger på torsdag.”" }]
          : []),
      ],
      choices: [
        {
          id: "tva_kvallar",
          label: "Säg att du tar onsdag och fredag kväll hos pappa den här veckan",
          detail: "Två kvällar den här veckan, och du vet redan nu att fredagen blir svår.",
          minutes: 1,
          resolve: () => ({
            minutes: 1,
            effects: [{ t: "set", k: "h1_lofte", v: true }],
            next: "H1.bengt",
            log: "Du lovade Anna att ta onsdag och fredag kväll hos pappa.",
          }),
        },
        {
          id: "motet_vet",
          label: "Säg att ni får fördela kvällarna på mötet på torsdag",
          detail: "Rättvist. Alla syskon får säga sitt, och Viktor kan inte smita.",
          when: (c) => c.knows("du", "h1_anna_trott"),
          resolve: () => ({
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "ej",
                why: "Du visste att Anna inte orkar fler kvällar. Att vänta till torsdag lämnar onsdagen åt henne igen.",
              },
            ],
            next: "H1.bengt",
            log: "Du sa att ni fördelar kvällarna på torsdag.",
          }),
        },
        {
          id: "motet",
          label: "Säg att ni får fördela kvällarna på mötet på torsdag",
          detail: "Rättvist. Alla syskon får säga sitt, och Viktor kan inte smita.",
          when: (c) => !c.knows("du", "h1_anna_trott"),
          resolve: () => ({
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "delvis",
                why: "Torsdag går att hålla, och du visste inte hur slut Anna var. Men du frågade inte heller.",
              },
            ],
            next: "H1.bengt",
            log: "Du sa att ni fördelar kvällarna på torsdag.",
          }),
        },
        {
          id: "i_kvall_vet",
          label: "Säg att du kollar din vecka och skriver till henne i kväll vilka kvällar du kan",
          detail: "Ärligt om att du inte vet än. Anna får vänta några timmar till.",
          minutes: 1,
          when: (c) => c.knows("du", "h1_anna_trott"),
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "delvis",
                why: "Ett besked i kväll är en tid som går att hålla. Men Anna sa att hon inte orkar fler kvällar, och hon vet fortfarande inte om onsdagen blir hennes.",
              },
            ],
            next: "H1.bengt",
            log: "Du sa att du skriver i kväll vilka kvällar du kan.",
          }),
        },
        {
          id: "i_kvall",
          label: "Säg att du kollar din vecka och skriver till henne i kväll vilka kvällar du kan",
          detail: "Ärligt om att du inte vet än. Anna får vänta några timmar till.",
          minutes: 1,
          when: (c) => !c.knows("du", "h1_anna_trott"),
          resolve: () => ({
            minutes: 1,
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "delvis",
                why: "Ett besked i kväll är en tid som går att hålla. Men det är ett löfte om ett besked, inte om en kväll, och du frågade inte vad Anna behöver.",
              },
            ],
            next: "H1.bengt",
            log: "Du sa att du skriver i kväll vilka kvällar du kan.",
          }),
        },
      ],
    },
    {
      id: "H1.bengt",
      case: "H1",
      title: "Onsdag eftermiddag, hemma hos pappa",
      mode: "ovning",
      setClock: 447240,
      pausable: true,
      perspective: "bengt",
      body: (c) => [
        {
          text: "Bengt sitter i köket med tidningen. Han har läst samma sida tre gånger. Klockan på väggen visar två; den har gått fem minuter fel sedan sommartiden, och han har inte brytt sig om att ställa den.",
        },
        {
          text: "På spisen står ingenting. Han har ätit en smörgås till lunch, stående, för att slippa sätta på plattan.",
        },
        ...(c.flag("h1_vag") === "fragat"
          ? [
              {
                text: "Viktor avbokade visningen. Bengt ska själv säga på torsdag vad han vill. Han har skrivit tre punkter på baksidan av ett kuvert.",
              },
            ]
          : []),
        ...(c.flag("h1_vag") === "vanta"
          ? [
              {
                text: "Viktor ringde i morse och sa att visningen var flyttad. Han förklarade inte varför. Bengt undrar vad barnen har pratat om.",
              },
            ]
          : []),
        ...(c.flag("h1_vag") === "berattat"
          ? [
              {
                text: "Viktor ringde i morse. ”Varför har du inte sagt något till mig?” Bengt visste inte att det han sagt i köket hade gått vidare.",
              },
            ]
          : []),
        ...(c.flag("h1_vag") === "torsdag"
          ? [
              {
                text: "Viktor hämtade honom halv två. Nu sitter Bengt i bilen utanför Solgården och säger ingenting.",
              },
            ]
          : []),
        ...(c.visited("H1.anna3") && c.is("h1_lofte")
          ? [
              {
                kind: "tanke" as const,
                text: "I kväll kommer yngsta barnet. Det har inte hänt en onsdag på länge.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "vidare",
          label: "Tillbaka till dig själv",
          resolve: () => ({ next: "H1.motet" }),
        },
      ],
    },
    {
      id: "H1.motet",
      case: "H1",
      title: "Mötet på torsdag",
      mode: "ovning",
      setClock: 448440,
      cards: ["malkonflikt_sjalvbestammande"],
      reflect: "Ingen av er ägde det här problemet ensam. Vad var ditt att göra, och vad var inte ditt?",
      pausable: true,
      body: () => [
        {
          text: "Lena Öberg har en mapp och en kopp te som pappa har kokat. Han har tagit fram mammas finkoppar, de med guldkant, och det har han inte gjort på flera år. Pappa, Anna och du sitter runt köksbordet. Viktor är med i telefonen, som ligger mitt på bordet bredvid sockerskålen.",
        },
        { text: "Pappa har ett kuvert framför sig. Han har inte vänt på det." },
        { who: "lena", text: "”Jag vill börja med att höra vad Bengt själv tänker.”" },
        {
          who: "viktor",
          text: "”Innan ni börjar. Jag vill säga en sak, och sedan ska jag vara tyst. I juli, när jag var uppe, låg pappa på hallgolvet när jag kom. Han hade legat där en timme. Han bad mig att inte säga något.”",
        },
        { text: "Pappa tittar på kuvertet. Anna tittar på telefonen på bordet, som om Viktor satt i den." },
        {
          kind: "tanke" as const,
          text: "Ingen äger det här ensam. Inte pappa, inte ni syskon, inte kommunen. Var och en har en del.",
        },
      ],
      choices: [
        {
          id: "pappa_forst",
          label:
            "Säg ingenting förrän pappa har pratat klart. Säg sedan vad du oroar dig för, som din oro och inte som ett beslut.",
          detail:
            "Långsamt. Ni har en timme, Viktor är i telefonen och det kan sluta utan beslut. Pappa kan säga saker som gör det svårare.",
          minutes: 45,
          resolve: () => ({
            minutes: 45,
            effects: [
              { t: "set", k: "h1_mote", v: "pappa_forst" },
              { t: "set", k: "h1_viktor_ringer", v: true },
              { t: "learn", who: ["du", "anna", "bengt"], fact: "h1_viktor_juli" },
              { t: "trust", who: "bengt", d: 1, why: "Han fick tala först om sitt eget liv.", refs: ["71"] },
            ],
            next: "H1.fredag",
            log: "Du lät pappa tala först och sa sedan vad du oroar dig för.",
          }),
        },
        {
          id: "plan",
          label:
            "Lägg fram planen ni syskon har kommit fram till: spisvakt, hemtjänst på kvällen och en provperiod",
          detail:
            "Ni har en plan som tar hänsyn till både säkerheten och att han får bo kvar. Lena får något konkret att ta ställning till, och mötet blir kort.",
          minutes: 45,
          resolve: () => ({
            minutes: 45,
            effects: [
              { t: "set", k: "h1_mote", v: "plan" },
              { t: "learn", who: ["du", "anna", "bengt"], fact: "h1_viktor_juli" },
            ],
            next: "H1.fredag",
            log: "Du lade fram syskonens plan.",
          }),
        },
        {
          id: "handlaggaren",
          label: "Låt handläggaren leda helt, det är hennes jobb",
          detail:
            "Hon kan det här och har gjort det hundra gånger. Det är svårt att vara både barn och part, och ingen kan säga att ni syskon tog över.",
          minutes: 45,
          resolve: () => ({
            minutes: 45,
            effects: [
              { t: "set", k: "h1_mote", v: "lena" },
              { t: "learn", who: ["du", "anna", "bengt"], fact: "h1_viktor_juli" },
            ],
            next: "H1.fredag",
            log: "Du lät handläggaren leda mötet.",
          }),
        },
      ],
    },
    {
      id: "H1.fredag",
      case: "H1",
      title: "Fredag kväll",
      mode: "ovning",
      setClock: 450510,
      body: (c) => [
        ...(c.flag("h1_mote") === "pappa_forst"
          ? [
              {
                text: "Mötet slutade med spisvakt och hemtjänst på kvällarna, i tre månader till att börja med. Det var nästan exakt det pappa hade skrivit på kuvertet. Viktor sa att han ringer pappa varje kväll klockan nio. Efteråt skrev Anna i chatten: ”Klockan nio. Vi får se.”",
              },
            ]
          : []),
        ...(c.flag("h1_mote") === "plan"
          ? [
              {
                text: "Mötet slutade med spisvakt och hemtjänst på kvällarna. Pappa sa ja till allt. Efteråt sa han till Anna att han kände sig som en punkt på dagordningen.",
              },
            ]
          : []),
        ...(c.flag("h1_mote") === "lena"
          ? [
              {
                text: "Lena ställde frågorna. Mötet slutade med spisvakt och en ny tid om två veckor. Ni syskon sa nästan ingenting.",
              },
            ]
          : []),
        {
          text: "Du har ätit middag stående vid diskbänken tre kvällar i rad, och i kväll är det knäckebröd med ost. Soffan ser ut som det enda i världen som inte vill något av dig.",
        },
        ...(c.is("h1_lofte")
          ? [{ kind: "tanke" as const, text: "Du lovade Anna att ta i kväll hos pappa." }]
          : []),
      ],
      choices: [
        {
          id: "aka",
          label: "Åk till pappa som du lovade",
          detail:
            "Två timmar, plus bilen. Det har varit en lång vecka och du är inte säker på att du är bra sällskap.",
          minutes: 120,
          when: (c) => c.is("h1_lofte"),
          resolve: () => ({
            minutes: 120,
            effects: [
              {
                t: "trust",
                who: "anna",
                d: 1,
                why: "Andra gången du lovade något den här veckan höll du det.",
                refs: ["60"],
              },
              { t: "set", k: "h1_holl", v: true },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "visat",
                why: "Du höll en konkret överenskommelse en fredag när du var trött. Det var just den kvällen Anna behövde slippa.",
              },
            ],
            next: "H1.slut",
            log: "Du åkte till pappa på fredagskvällen.",
          }),
        },
        {
          id: "skriv",
          label: "Skriv till Anna att du inte hinner i kväll",
          detail: "Ärligt om att du inte orkar. Hellre ett ärligt nej än att komma dit och vara sur.",
          when: (c) => c.is("h1_lofte"),
          resolve: () => ({
            effects: [{ t: "trust", who: "anna", d: -1, why: "Hon hade räknat med kvällen." }],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "ej",
                why: "Överenskommelsen gällde den här kvällen. Att avboka samma dag gör den till ett löfte som inte hölls.",
              },
            ],
            next: "H1.slut",
            log: "Du skrev till Anna att du inte hinner.",
          }),
        },
        {
          id: "vila",
          label: "Stanna hemma och lägg dig tidigt",
          detail:
            "Ingen räknar med dig i kväll, och du behöver vila. Ingen frågar heller hur pappa hade det efter mötet.",
          when: (c) => !c.is("h1_lofte"),
          resolve: () => ({
            effects: [{ t: "set", k: "h1_fredag", v: "vila" }],
            next: "H1.slut",
            log: "Du stannade hemma.",
          }),
        },
        {
          id: "ring",
          label: "Ring pappa en kvart från soffan och fråga hur han tyckte att mötet gick",
          detail:
            "Han svarar sällan efter åtta, och han kan vilja prata länge. Du orkar kanske inte höra om spisvakten en gång till.",
          when: (c) => !c.is("h1_lofte"),
          resolve: () => ({
            effects: [{ t: "set", k: "h1_fredag", v: "ringde" }],
            next: "H1.slut",
            log: "Du ringde pappa och frågade om mötet.",
          }),
        },
        {
          id: "fraga_anna",
          label: "Skriv till Anna och fråga hur hon har det efter veckan",
          detail:
            "Hon har tagit de flesta kvällarna. Om hon svarar att det är tungt vet du inte vad du har att erbjuda.",
          when: (c) => !c.is("h1_lofte"),
          resolve: () => ({
            effects: [{ t: "set", k: "h1_fredag", v: "anna" }],
            next: "H1.slut",
            log: "Du skrev till Anna och frågade hur hon har det.",
          }),
        },
      ],
    },
    {
      id: "H1.slut",
      case: "H1",
      title: "Efteråt",
      mode: "ovning",
      body: (c) => [
        ...(c.flag("h1_fredag") === "ringde"
          ? [
              {
                text: "Pappa svarade på tredje signalen. Han pratade mest om mötet, och lite om mamma. Ni lade på efter tjugo minuter, och han sa ”det var roligt att du ringde” två gånger.",
              },
            ]
          : []),
        ...(c.flag("h1_fredag") === "anna"
          ? [
              {
                text: "Anna svarade efter en timme: ”Det är okej. Eller nej. Kan du ta tisdag?” Du har inte svarat än.",
              },
            ]
          : []),
        {
          kind: "efterord" as const,
          text: "Det här var ett delat problem. Ingen ägde det ensam, och ingen lösning tog bort konflikten mellan pappas självbestämmande och hans säkerhet.",
        },
        {
          kind: "efterord" as const,
          text: "Familjen är en övningsarena. Det du visade här syns i profilen men räknas inte mot något intyg.",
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

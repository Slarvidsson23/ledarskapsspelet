// Genererad från packages/content/fall/kvallsrundan.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_kvallsrundan: FallFil = {
  info: {
    id: "A3",
    title: "Kvällsrundan",
    arena: "offentlig",
    ansvar: "samordnare",
    uppdrag:
      "Du samordnar hemtjänsten i ett område. En brukare har klagat på att kvällsbesöken blivit sena, och du ska ta reda på varför.",
  },
  quest: undefined,
  facts: {
    a3_sune: "Sune säger att det är trafiken vid bron. Det har alltid varit så på kvällarna.",
    a3_nyckel:
      "Nyckeln till Arnes port förvaras sedan inbrottet i augusti på kontoret, inte i nyckelskåpet vid huset. Kvällsrundan måste köra förbi kontoret varje kväll, tjugo minuter extra.",
    dok_klagomal:
      "Underlag: Klagomål via telefon, tisdag | Brukare: Arne, 88 år, kvällsbesök 19.00 för medicin och kvällsmål. ¶ ”Besöken har blivit sena hela månaden. Ingen lyssnar.” ¶ Besökstider enligt planeringen, senaste tre veckorna: 19.25, 19.40, 19.20, 19.35. ¶ Kvällsrundan körs sedan tre veckor av Liv.",
  },
  characters: {
    liv: {
      id: "liv",
      name: "Liv Aho",
      role: "undersköterska i hemtjänsten",
      mandate: "Anställd sedan sex veckor. Har kört kvällsrundan de senaste tre veckorna.",
    },
    sune: {
      id: "sune",
      name: "Sune Wall",
      role: "undersköterska i hemtjänsten",
      mandate: "Har arbetat i området i tolv år och känner alla brukare. Kör dagrundan.",
    },
  },
  start: false,
  offer: {
    id: "o-A3",
    scene: "A3.start",
    kind: "ovning",
    skill: "F6",
    crits: ["J1", "J2", "J3"],
    label: "Steg A, övning: Kvällsrundan",
  },
  scenes: [
    {
      id: "A3.start",
      case: "A3",
      title: "Tisdag eftermiddag",
      mode: "ovning",
      setClock: 455890,
      freshCase: true,
      cards: ["kalla_fraga"],
      hint: "Vem har varit där när det hänt?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_klagomal" }],
      body: () => [
        {
          text: "Klagomålet har kommit via växeln, och den som tog det har skrivit ner det ordagrant. ”Ingen lyssnar.” Det är understruket, men det är inte säkert vem som strukit under.",
        },
        {
          text: "Det är skiftbyte om en timme. I personalrummet sitter Sune med dagrundans lista och äter en clementin, metodiskt, klyfta för klyfta. Han har kört i området i tolv år och vet vilken port som kärvar och vilken brukare som vill ha kaffet svart.",
        },
        {
          text: "Ute på parkeringen, i en av bilarna, sitter Liv med telefonen. Hon kom tidigt. Hon brukar komma tidigt och sitta i bilen tills det är dags.",
        },
      ],
      choices: [
        {
          id: "sune",
          label: "Fråga Sune, som sitter här och känner Arne sedan många år",
          detail:
            "Fem minuter, och du slipper gå ut i blåsten. Han vet mer om området än någon annan. Han har inte kört kvällsrundan på ett år.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "learn", who: ["du"], fact: "a3_sune" }],
            observe: [
              {
                skill: "F6",
                crit: "J2",
                level: "ej",
                why: "Sune känner Arne, men han har inte varit där på kvällarna. Den som har det är Liv. Du frågade den som var närmast och säkrast, inte den som har uppgiften.",
              },
            ],
            next: "A3.liv",
            log: "Du frågade Sune varför kvällsbesöken blivit sena.",
          }),
        },
        {
          id: "planering",
          label: "Gå igenom planeringssystemets restider för kvällsrundan",
          detail:
            "En halvtimme vid datorn. Siffrorna är exakta och säger något om var tiden går. Om varför säger de ingenting.",
          minutes: 30,
          resolve: () => ({
            minutes: 30,
            observe: [
              {
                skill: "F6",
                crit: "J2",
                level: "delvis",
                why: "Systemet visar att tiden försvinner, men inte vad som händer i den. Uppgiften finns hos den som kört rundan.",
              },
            ],
            next: "A3.liv",
            log: "Du gick igenom planeringens restider.",
          }),
        },
        {
          id: "liv",
          label: "Gå ut till Liv i bilen, som har kört kvällsrundan de senaste tre veckorna",
          detail:
            "Tio minuter av hennes sista lugna stund före passet. Hon är ny och kan uppleva det som att du kommer för att kontrollera henne.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "set", k: "fragat_liv", v: true }],
            observe: [
              {
                skill: "F6",
                crit: "J2",
                level: "visat",
                why: "Liv är den som har varit där varje kväll i tre veckor. Den unika uppgiften finns troligen hos henne, även om hon är ny och tyst och inte är den som är lättast att nå.",
              },
            ],
            next: "A3.liv",
            log: "Du gick ut till Liv i bilen.",
          }),
        },
      ],
    },
    {
      id: "A3.liv",
      case: "A3",
      title: "Liv",
      mode: "ovning",
      setClock: 455920,
      hint: "Öppnar frågan för något du inte vet, eller bekräftar den något du redan tror?",
      body: (c) => [
        ...(c.is("fragat_liv")
          ? [
              {
                text: "Hon vevar ner rutan när hon ser dig. Värmen i bilen står på fullt, och det luktar handsprit.",
              },
            ]
          : []),
        ...(!c.is("fragat_liv")
          ? [
              {
                text: "Liv kommer in genom personalingången med jackan öppen. Du hinner fånga henne vid tavlan med nycklarna innan hon går ut igen.",
              },
            ]
          : []),
        ...(c.knows("du", "a3_sune")
          ? [
              {
                kind: "tanke" as const,
                text: "Sune sa bron, utan att tveka. Han har kört den sträckan i tolv år.",
              },
            ]
          : []),
        {
          text: "Liv ser på dig och sedan på papperet i din hand. Hon vet vad det är innan du sagt något. Det märks på hur hon håller i telefonen.",
        },
      ],
      choices: [
        {
          id: "trafiken",
          label: "”Det är väl trafiken vid bron som ställer till det på kvällarna?”",
          detail:
            "Det ger henne en väg ut, och det är vänligt mot någon som är ny. Hon behöver bara säga ja.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F6",
                crit: "J1",
                level: "ej",
                why: "Frågan har redan svaret i sig, och Liv är ny. Den som är ny säger hellre ja till chefens förklaring än berättar något du inte frågat om.",
              },
            ],
            next: "A3.svaret",
            log: "Du frågade Liv om det var trafiken vid bron.",
          }),
        },
        {
          id: "varfor",
          label: "”Varför har du blivit sen till Arne?”",
          detail: "Rakt och ärligt, och hon får förklara själv. Ordet ”du” lägger förseningen hos henne.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            observe: [
              {
                skill: "F6",
                crit: "J1",
                level: "delvis",
                why: "Frågan är öppen, men den lägger förseningen hos Liv, och hon får försvara sig innan hon kan berätta.",
              },
            ],
            next: "A3.svaret",
            log: "Du frågade Liv varför hon blivit sen till Arne.",
          }),
        },
        {
          id: "oppen",
          label:
            "”Arne säger att besöken har blivit sena. Hur ser kvällarna ut för dig, från början till Arne?”",
          detail:
            "Det tar tid att lyssna på svaret, och hon ska ut om en kvart. Du vet inte vad du får höra.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F6",
                crit: "J1",
                level: "visat",
                why: "Frågan beskriver vad du vet och ber om hennes bild, inte om en bekräftelse eller ett försvar. Den gör plats för det du inte visste att du behövde veta.",
              },
            ],
            next: "A3.svaret",
            log: "Du bad Liv beskriva hur kvällarna ser ut för henne.",
          }),
        },
      ],
    },
    {
      id: "A3.svaret",
      case: "A3",
      title: "Svaret",
      mode: "ovning",
      setClock: 455935,
      hint: "Kan svaret betyda två saker?",
      body: () => [
        { text: "Liv tittar ut genom vindrutan en stund innan hon svarar." },
        { who: "liv", text: "”Det är nyckeln. Den tar tid.”" },
        {
          text: "Hon säger det som om det vore självklart, som om alla visste. Sedan tittar hon på klockan på instrumentbrädan.",
        },
        {
          kind: "tanke" as const,
          text: "Nyckeln. Nyckelskåpet vid Arnes port kärvar ibland, det har du hört. Eller så menar hon något annat.",
        },
      ],
      choices: [
        {
          id: "okej",
          label: "”Okej, då vet jag. Jag tar det med fastighetsägaren.”",
          detail:
            "Inga fler minuter av hennes paus, och du har något konkret att göra. Om nyckelskåpet var det hon menade.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F6",
                crit: "J3",
                level: "ej",
                why: "”Nyckeln” kan betyda flera saker, och du valde en tolkning utan att stämma av den. Liv är ny och rättar dig troligen inte.",
              },
            ],
            next: "A3.slut",
            log: "Du sa att du tar nyckeln med fastighetsägaren.",
          }),
        },
        {
          id: "mejla",
          label: "”Kan du skriva ner det i ett mejl när du har tid, så tar jag det därifrån?”",
          detail:
            "Hon slipper prata nu, och du får det skriftligt. Hon har ett kvällspass framför sig och är ny.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F6",
                crit: "J3",
                level: "delvis",
                why: "Du försöker få det tydligare, men lämnar åt Liv att veta vad som är oklart. Det du behöver stämma av är det du själv inte förstår.",
              },
            ],
            next: "A3.slut",
            log: "Du bad Liv skriva ner det i ett mejl.",
          }),
        },
        {
          id: "aterge",
          label:
            "”Så om jag förstår dig rätt: det är nyckeln som tar tid. Menar du skåpet vid porten, eller något annat?”",
          detail: "Två minuter till. Det kan låta som att du inte lyssnade första gången.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "learn", who: ["du"], fact: "a3_nyckel" }],
            observe: [
              {
                skill: "F6",
                crit: "J3",
                level: "visat",
                why: "Du återgav svaret och frågade om det du inte förstod. ”Nyckeln” visade sig vara något annat än du trodde: en omväg förbi kontoret varje kväll.",
              },
            ],
            next: "A3.slut",
            log: "Du stämde av vad Liv menade med nyckeln.",
          }),
        },
      ],
    },
    {
      id: "A3.slut",
      case: "A3",
      title: "Veckan efter",
      mode: "ovning",
      setClock: 466265,
      cards: ["kalla_fraga"],
      body: (c) => [
        ...(c.knows("du", "a3_nyckel")
          ? [
              {
                text: "Arnes portnyckel ligger i ett nytt låst skåp i trapphuset, som du beställde på torsdagen. Liv ringer på 19.05. Arne har dukat fram en kopp till, som han inte gjort på en månad.",
              },
            ]
          : []),
        ...(!c.knows("du", "a3_nyckel")
          ? [
              {
                text: "Fastighetsägaren har smort nyckelskåpet vid porten. Liv ringer på 19.30. Arne öppnar och säger inget, och det är värre än om han hade sagt något.",
              },
            ]
          : []),
        {
          kind: "tanke" as const,
          text: "Övningen är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.",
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

// Genererad från packages/content/fall/nyckeln.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_nyckeln: FallFil = {
  info: {
    id: "A2",
    title: "Lördagen som inte blev av",
    arena: "forening",
    ansvar: "samordnare",
    karna: "se-vad",
    uppdrag:
      "Du samordnar volontärerna i föreningens secondhandbutik. Butiken var stängd i lördags, och ordföranden Ronja vill ha ett besked till styrelsen.",
  },
  quest: undefined,
  facts: {
    a2_las:
      "Hyresvärden bytte låscylinder i butiken i fredags. Mejlet om det gick till föreningens gemensamma adress, och den nya nyckeln ligger i ordförandens postfack.",
    dok_chatt:
      "Underlag: Styrelsens chatt, söndag | Ronja 08.12: Butiken var stängd i går. Tre personer ringde mig. Någon som vet något? ¶ Nyckelskåpet: Gustavs nyckel saknas sedan lördag 07.40. ¶ Ronja 08.30: Två sms till Gustav, inget svar. ¶ Ronja 08.31: Styrelsemöte torsdag. Jag tänker att vi tar bort honom från lördagarna.",
  },
  characters: {
    gustav: {
      id: "gustav",
      name: "Gustav Hed",
      role: "volontär, öppnar butiken på lördagar",
      mandate: "Har öppnat varje lördag i fyra år. Har en egen nyckel.",
    },
    ronja: {
      id: "ronja",
      name: "Ronja Ask",
      role: "ordförande i föreningen",
      mandate: "Leder styrelsen, som beslutar om schemat för volontärerna.",
    },
  },
  start: false,
  offer: {
    id: "o-A2",
    scene: "A2.start",
    kind: "prov",
    skill: "F5",
    crits: ["O1", "O2", "O3"],
    label: "Steg A, prov: Lördagen som inte blev av",
    karna: "se-vad",
  },
  scenes: [
    {
      id: "A2.start",
      case: "A2",
      title: "Söndag morgon",
      mode: "prov",
      setClock: 442625,
      freshCase: true,
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_chatt" }],
      body: (c) => [
        {
          text: "Du läser chatten i köket med kaffet på bänken och radion på för lågt för att höra vad de säger. Ronjas meddelanden kommer i klungor, som hon skriver när hon är arg: korta, utan hälsning, ett i taget.",
        },
        {
          text: "Fyra år. Gustav har öppnat varje lördag i fyra år, också julafton när ingen kom. Han brukar ha med sig kanelbullar i en plastpåse från affären och lägga dem på disken utan att säga något.",
        },
        { text: "Ronja skriver igen, direkt till dig nu." },
        {
          who: "ronja",
          text: "”Du har kontakten med volontärerna. Kan du skriva några rader till styrelsen om vad som hände, så vi har något att gå på på torsdag?”",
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
          id: "trott",
          label:
            "”Gustav öppnade inte och har inte svarat. Han har verkat trött på det ett tag, ärligt talat.”",
          detail:
            "Två minuter. Det är ärligt, och det stämmer med hur han varit i höstas. Styrelsen läser det som ditt omdöme.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "bild", v: "trott" }],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "ej",
                why: "Att han inte öppnat och inte svarat är iakttagelser. ”Trött på det” är ett motiv, och i en text till styrelsen inför ett beslut om honom väger det tungt.",
              },
            ],
            next: "A2.torsdag",
            log: "Du skrev till styrelsen att Gustav verkat trött på det.",
          }),
        },
        {
          id: "privat",
          label: "”Gustav har säkert haft något privat. Vi ska inte döma innan vi vet.”",
          detail:
            "Två minuter. Det skyddar honom mot ett förhastat beslut. Ronja kommer att läsa det som att du tar hans parti.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "bild", v: "privat" }],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "delvis",
                why: "Du varnar för att döma, vilket är bra, men du lägger själv till en förklaring som ingen vet något om. Också en välvillig gissning styr hur styrelsen läser det som hänt.",
              },
            ],
            next: "A2.torsdag",
            log: "Du skrev till styrelsen att Gustav säkert haft något privat.",
          }),
        },
        {
          id: "logg",
          label:
            "”Nyckeln togs ur skåpet 07.40. Butiken öppnades inte. Gustav har inte svarat på två sms. Mer vet vi inte.”",
          detail:
            "Två minuter. Det låter kallt i en chatt där alla känner honom, och Ronja vill ha ett besked, inte en loggbok.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "bild", v: "oppen" }],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "visat",
                why: "Du skrev det som faktiskt hänt, och sa vad ni inte vet. Uppgiften om nyckeln visar dessutom att han var på väg, något en tolkning hade dolt.",
              },
            ],
            next: "A2.torsdag",
            log: "Du skrev till styrelsen vad som hänt och vad ni inte vet.",
          }),
        },
      ],
    },
    {
      id: "A2.torsdag",
      case: "A2",
      title: "Före styrelsemötet",
      mode: "prov",
      setClock: 438800,
      body: (c) => [
        ...(c.flag("bild") === "trott"
          ? [{ text: "Ronja har svarat med en tumme upp. Kassören har skrivit: ”Synd, men det händer.”" }]
          : []),
        ...(c.flag("bild") === "privat"
          ? [
              {
                text: "Ronja har inte svarat. Kassören har skrivit: ”Absolut, men butiken måste ju vara öppen.”",
              },
            ]
          : []),
        ...(c.flag("bild") === "oppen"
          ? [{ text: "Ronja har svarat: ”Ok.” Kassören har frågat om någon vet vem som har reservnyckeln." }]
          : []),
        {
          text: "Styrelsemötet börjar sex, i butikens lagerrum, bland säckarna med vinterkläder som ska sorteras. Du har en timme. Gustav har fortfarande inte hört av sig.",
        },
        {
          text: "Någon har lagt föreningens post i en hög på disken. Överst ligger ett kuvert från hyresvärden, öppnat.",
        },
      ],
      choices: [
        {
          id: "bekrafta",
          label:
            "Säg till Ronja att du ställer dig bakom att ta bort honom från lördagarna, så att butiken kan hållas öppen",
          detail:
            "Ingen tid alls. Butiken behöver vara öppen, och en annan volontär har sagt att hon kan ta lördagarna.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F5",
                crit: "O2",
                level: "ej",
                why: "Du godtog den första förklaringen, att han inte bryr sig, utan att pröva någon annan. Det fanns uppgifter i butiken som hade kunnat säga något annat.",
              },
            ],
            next: "A2.motet",
            log: "Du ställde dig bakom att ta bort Gustav från lördagarna.",
          }),
        },
        {
          id: "varfor",
          label: "Ring Gustav och fråga varför han svek i lördags",
          detail:
            "Fem minuter, om han svarar. Han får säga sin sak. Ordet ”svek” har bestämt svaret innan han hunnit säga något.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F5",
                crit: "O2",
                level: "delvis",
                why: "Du försöker få fram en annan förklaring, men frågan har redan bestämt vad som hände. Den som får frågan ”varför svek du” försvarar sig hellre än berättar.",
              },
            ],
            next: "A2.motet",
            log: "Du ringde Gustav och frågade varför han svek.",
          }),
        },
        {
          id: "posten",
          label:
            "Gå igenom vad som kan ha hindrat honom, och kontrollera det som går: posten, nyckelskåpet, mejlen till föreningen",
          detail:
            "Tjugo minuter av timmen före mötet, och du hinner inte sortera vinterkläderna som du lovat. Ronja ser dig läsa föreningens post och undrar vad du letar efter.",
          minutes: 20,
          resolve: () => ({
            minutes: 20,
            effects: [{ t: "learn", who: ["du"], fact: "a2_las" }],
            observe: [
              {
                skill: "F5",
                crit: "O2",
                level: "visat",
                why: "Du prövade fler förklaringar än den som låg närmast, och kontrollerade dem som gick att kontrollera. Ett nytt lås hade inte kommit fram i någon tolkning av hans humör.",
              },
            ],
            next: "A2.motet",
            log: "Du gick igenom posten och såg att låset bytts.",
          }),
        },
      ],
    },
    {
      id: "A2.motet",
      case: "A2",
      title: "Styrelsemötet",
      mode: "prov",
      setClock: 438850,
      body: (c) => [
        ...(c.knows("du", "a2_las")
          ? [
              {
                kind: "tanke" as const,
                text: "Hyresvärden bytte lås i fredags. Mejlet gick till föreningens adress. Den nya nyckeln ligger i Ronjas postfack.",
              },
            ]
          : []),
        {
          text: "Mitt i punkten om lördagarna surrar din telefon. Det är Gustav, äntligen, ett långt sms: ”Nyckeln gick inte i. Jag stod där i en halvtimme. Sedan orkade jag inte mer. Förlåt att jag inte svarat.”",
        },
        { text: "Du läser upp det. Det blir tyst i lagerrummet. Ronja tittar på sina papper." },
        { who: "ronja", text: "”Han kunde ha ringt någon. Det är det jag menar. Man ringer.”" },
        { text: "Kassören vrider på en kaffemugg. Ingen säger emot." },
      ],
      choices: [
        {
          id: "star_fast",
          label: "Håll med Ronja om att han borde ha hört av sig, och föreslå att ni pratar med honom om det",
          detail:
            "Det är sant att han inte hörde av sig, och det är lättare att inte gå emot ordföranden på ett möte.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F5",
                crit: "O3",
                level: "ej",
                why: "Den nya uppgiften ändrar vad som hände: han kom, och låset var bytt. Du höll fast vid frågan om att han inte hörde av sig, som nu är det minsta i saken.",
              },
            ],
            next: "A2.slut",
            log: "Du höll med Ronja om att han borde ha hört av sig.",
          }),
        },
        {
          id: "sla_ihop",
          label: "Föreslå att ni släpper det: det var ett missförstånd, och ingen behöver ta upp det mer",
          detail:
            "Det skonar både Gustav och Ronja. Nästa gång en hyresvärd skickar ett mejl hamnar det i samma inkorg.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F5",
                crit: "O3",
                level: "delvis",
                why: "Du ändrade bilden av Gustav, men lade ner frågan i stället för att se vad den nya uppgiften säger om hur ni arbetar.",
              },
            ],
            next: "A2.slut",
            log: "Du föreslog att ni släpper saken.",
          }),
        },
        {
          id: "ny_bild",
          label:
            "Säg vad som är nytt: han var där, och låset var bytt. Föreslå att Gustav får behålla lördagarna, och att den som läser föreningens mejl säger till dem som öppnar.",
          detail:
            "Fem minuter. Om du skrev något annat i söndags får du ta tillbaka det inför styrelsen, och Ronja får höra att mejlet gick till en adress hon har hand om.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "set", k: "behaller", v: true }],
            observe: [
              {
                skill: "F5",
                crit: "O3",
                level: "visat",
                why: "Du ändrade din bedömning när en ny uppgift kom, och sa det högt där beslutet fattas. Du lät inte den första bilden avgöra vad den nya uppgiften fick betyda.",
              },
            ],
            next: "A2.slut",
            log: "Du berättade vad som var nytt och föreslog att Gustav behåller lördagarna.",
          }),
        },
      ],
    },
    {
      id: "A2.slut",
      case: "A2",
      title: "Lördag",
      mode: "prov",
      setClock: 451320,
      cards: ["kalla_attribution", "jamforelse_person_lage"],
      body: (c) => [
        ...(c.is("behaller")
          ? [
              {
                text: "Butiken är öppen klockan tio. På disken ligger en plastpåse från affären med kanelbullar, och en lapp i Gustavs handstil: ”Nya nyckeln funkar.”",
              },
            ]
          : []),
        ...(!c.is("behaller")
          ? [
              {
                text: "Butiken är öppen klockan tio, med en ny volontär bakom disken. Hon vet inte var prislapparna ligger. Det ligger inga kanelbullar på disken.",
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

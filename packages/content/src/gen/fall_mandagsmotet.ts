// Genererad från packages/content/fall/mandagsmotet.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_mandagsmotet: FallFil = {
  info: {
    id: "A1",
    title: "Måndagsmötet",
    arena: "offentlig",
    ansvar: "samordnare",
    uppdrag:
      "Du samordnar arbetet på stadsbiblioteket. Chefen Berit undrar vad som händer med Majken, som missat två planeringsmöten.",
  },
  quest: undefined,
  facts: {
    a1_schema:
      "Sedan Majken tog över kvällsöppet i september börjar hon klockan tolv på måndagar. Planeringsmötet flyttades samtidigt från tio till halv nio.",
    a1_fragat:
      "Majken bad i september två gånger att få mötestiden flyttad. Båda gångerna i förbifarten, och ingen skrev ner det.",
    dok_anteckningar:
      "Underlag: Dina anteckningar från planeringsmötet | Närvarande: alla utom Majken (andra gången i rad). ¶ Beslut: sommarens läsprogram planeras av barnverksamheten. ¶ Svar från Majken på anteckningarna, i går 21.14: ”Ok.”",
  },
  characters: {
    majken: {
      id: "majken",
      name: "Majken Sund",
      role: "bibliotekarie, ansvarar för barnverksamheten",
      mandate: "Har arbetat på biblioteket i nitton år. Planerar sagostunderna och kvällsöppet på torsdagar.",
    },
    berit: {
      id: "berit",
      name: "Berit Lind",
      role: "bibliotekschef",
      mandate: "Beslutar om scheman och om mötestider.",
    },
    adam: { id: "adam", name: "Adam Roos", role: "bibliotekarie", mandate: "Delar kontor med Majken." },
  },
  start: false,
  offer: {
    id: "o-A1",
    scene: "A1.start",
    kind: "ovning",
    skill: "F5",
    crits: ["O1", "O2", "O3"],
    label: "Steg A, övning: Måndagsmötet",
  },
  scenes: [
    {
      id: "A1.start",
      case: "A1",
      title: "Måndag, efter mötet",
      mode: "ovning",
      setClock: 393700,
      freshCase: true,
      cards: ["kalla_attribution"],
      hint: "Vad har du faktiskt sett och hört, och vad har du lagt till?",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "dok_anteckningar" }],
      body: () => [
        {
          text: "Planeringsmötet tar slut tio minuter för tidigt, vilket det aldrig gör. Någon har ställt in en låda med återlämnade böcker vid dörren, och det luktar fortfarande nybryggt från termosen som ingen hann tömma.",
        },
        {
          text: "Majkens stol står tom igen. Den står alltid lite utdragen, som om hon bara gått och hämtat något.",
        },
        {
          text: "Berit fångar dig i korridoren mellan tidskrifterna och magasinet. Hon har läsglasögonen uppskjutna i håret och en mapp under armen.",
        },
        {
          who: "berit",
          text: "”Två gånger nu. Och sedan ’Ok’ på anteckningarna, klockan nio på kvällen.” Hon sänker rösten fast ingen är i närheten. ”Vad är det med Majken? Du ser henne mer än jag.”",
        },
        {
          kind: "tanke" as const,
          text: "Det är inte en fråga om fakta. Det är en fråga om vad du tror. Och Berit vill ha något hon kan göra något med.",
        },
      ],
      choices: [
        {
          id: "tappat",
          label: "”Jag tror ärligt talat att hon har tappat intresset för planeringen.”",
          detail:
            "Det är vad du känner, och Berit får ett rakt svar. Ett ord i korridoren kan bli det Berit minns om Majken.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "bild", v: "tappat" }],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "ej",
                why: "Du gav Berit ett motiv: tappat intresse. Det du faktiskt visste var två missade möten och ett kort svar. Motivet lade du till, och nu bär Berit det vidare.",
              },
            ],
            next: "A1.forklaringar",
            log: "Du sa till Berit att Majken verkar ha tappat intresset.",
          }),
        },
        {
          id: "overbelastad",
          label: "”Hon är nog överbelastad. Hon har ju haft hand om kvällsöppet hela hösten.”",
          detail:
            "En vänlig läsning som skyddar Majken, och den är rimlig. Den är fortfarande en gissning om varför.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "bild", v: "overbelastad" }],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "delvis",
                why: "Det är generöst, men det är fortfarande ett motiv du lagt till. En vänlig tolkning är också en tolkning, och Berit kan börja planera efter den.",
              },
            ],
            next: "A1.forklaringar",
            log: "Du sa till Berit att Majken nog är överbelastad.",
          }),
        },
        {
          id: "beskriv",
          label: "”Hon har missat två möten och svarade ’Ok’ på anteckningarna. Varför vet jag inte än.”",
          detail:
            "Det är det du vet. Berit får inget att göra med det, och hon ser lite besviken ut, som om du hade undanhållit något.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "set", k: "bild", v: "oppen" }],
            observe: [
              {
                skill: "F5",
                crit: "O1",
                level: "visat",
                why: "Du beskrev det du sett, två missade möten och ett kort svar, och sa uttryckligen att orsaken är okänd. Det lämnar plats för fler förklaringar, för både dig och Berit.",
              },
            ],
            next: "A1.forklaringar",
            log: "Du beskrev för Berit vad som hänt, utan att gissa varför.",
          }),
        },
      ],
    },
    {
      id: "A1.forklaringar",
      case: "A1",
      title: "Innan du gör något",
      mode: "ovning",
      setClock: 393735,
      hint: "Vilka andra förklaringar finns, och går någon av dem att kontrollera?",
      body: (c) => [
        ...(c.flag("bild") === "tappat"
          ? [
              {
                text: "Berit nickade långsamt när du sa det, som om du bekräftat något. Hon sa att hon tar upp det på medarbetarsamtalet i november.",
              },
            ]
          : []),
        ...(c.flag("bild") === "overbelastad"
          ? [
              {
                text: "Berit sa att hon får titta på bemanningen till våren. Hon lät lättad, och det var svårt att veta om det var för Majkens skull.",
              },
            ]
          : []),
        ...(c.flag("bild") === "oppen"
          ? [
              {
                text: "Berit sa ”hm” och gick vidare. Hon vände sig om efter några steg och sa att hon gärna vill veta mer innan fredag.",
              },
            ]
          : []),
        {
          text: "Tillbaka vid skrivbordet har du en halvtimme innan disken öppnar. Mötesanteckningarna ligger kvar i inkorgen. ”Ok.” Två bokstäver kan betyda nästan vad som helst.",
        },
      ],
      choices: [
        {
          id: "paminn",
          label: "Skicka en vänlig påminnelse till alla om att planeringsmötet är viktigt",
          detail: "Fem minuter. Ingen pekas ut, och det tydliggör vad som gäller. Alla vet vem den är till.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F5",
                crit: "O2",
                level: "ej",
                why: "Påminnelsen bygger på en förklaring: att Majken inte förstått att mötet är viktigt. Du prövade inte om det stämmer innan du agerade.",
              },
            ],
            next: "A1.onsdag",
            log: "Du skickade en påminnelse om mötet till alla.",
          }),
        },
        {
          id: "adam",
          label: "Fråga Adam, som delar kontor med Majken, vad han tror",
          detail: "Tio minuter. Han känner henne bättre än du. Det blir ett samtal om Majken utan Majken.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            observe: [
              {
                skill: "F5",
                crit: "O2",
                level: "delvis",
                why: "Du sökte en annan syn, vilket är bra. Men du frågade efter Adams tolkning, inte efter något som går att kontrollera, och nu finns det två gissningar i huset i stället för en.",
              },
            ],
            next: "A1.onsdag",
            log: "Du frågade Adam vad han tror om Majken.",
          }),
        },
        {
          id: "kolla",
          label: "Skriv upp tre möjliga förklaringar och kontrollera den som går att kontrollera: schemat",
          detail:
            "En kvart du egentligen behöver till sommarens budget. Det känns lite byråkratiskt att utreda en kollega.",
          minutes: 15,
          resolve: () => ({
            minutes: 15,
            effects: [{ t: "learn", who: ["du"], fact: "a1_schema" }],
            observe: [
              {
                skill: "F5",
                crit: "O2",
                level: "visat",
                why: "Du prövade fler förklaringar innan du drog en slutsats: ointresse, belastning och att något i schemat krockar. Den sista gick att kontrollera, och den höll.",
              },
            ],
            next: "A1.onsdag",
            log: "Du kontrollerade schemat och såg att mötet flyttats.",
          }),
        },
      ],
    },
    {
      id: "A1.onsdag",
      case: "A1",
      title: "Onsdag",
      mode: "ovning",
      setClock: 396530,
      hint: "Vad säger de nya uppgifterna om din bild från i måndags?",
      body: (c) => [
        ...(c.knows("du", "a1_schema")
          ? [
              {
                kind: "tanke" as const,
                text: "Mötet flyttades till halv nio i september, samma vecka som Majken började sluta klockan nio på torsdagskvällarna och börja klockan tolv på måndagar.",
              },
            ]
          : []),
        {
          text: "Onsdag morgon har Majken skickat ett mejl till hela gruppen, klockan sex. Det är ett förslag till sommarens läsprogram: datum, budget och tre skolor som redan sagt ja. Längst ner står det: ”Jag kan inte komma på måndagarna så länge mötet är halv nio. Jag har sagt det förut.”",
        },
        {
          text: "Adam tittar upp från sin skärm när du går förbi. Han säger att hon frågade om mötestiden redan i september, två gånger, men att det var i förbifarten och att ingen skrev ner det.",
        },
        { text: "Berit står i dörren till sitt rum med telefonen mot örat och gör en gest åt dig: sen." },
      ],
      choices: [
        {
          id: "halla",
          label:
            "Håll fast vid bilden: ett bra mejl ändrar inte att hon missat två möten utan att säga något",
          detail:
            "Inget att ta tillbaka hos Berit. Att missa möten är fortfarande ett problem, oavsett skäl.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F5",
                crit: "O3",
                level: "ej",
                why: "De nya uppgifterna säger att Majken både sagt något och arbetar med det mötet skulle besluta. Du behöll den första bilden ändå.",
              },
            ],
            next: "A1.slut",
            log: "Du höll fast vid din första bild av Majken.",
          }),
        },
        {
          id: "slapp",
          label: "Ta mejlet som ett tecken på att allt är bra och släpp frågan om mötena",
          detail: "Skönt för alla. Mötestiden krockar fortfarande, och nästa måndag är stolen tom igen.",
          minutes: 0,
          resolve: () => ({
            minutes: 0,
            observe: [
              {
                skill: "F5",
                crit: "O3",
                level: "delvis",
                why: "Du ändrade bild, men bytte bara en förklaring mot en annan. Det som faktiskt kommit fram, att mötestiden krockar med hennes schema, gör du inget med.",
              },
            ],
            next: "A1.slut",
            log: "Du släppte frågan om mötena.",
          }),
        },
        {
          id: "uppdatera",
          label:
            "Säg till Berit vad som är nytt: mötestiden krockar med Majkens schema, och hon har sagt det förut. Föreslå att ni ser över tiden.",
          detail:
            "Fem minuter. Har du sagt något annat i måndags får du ta tillbaka det, och Berit får en fråga om sin egen mötestid.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            effects: [{ t: "learn", who: ["berit"], fact: "a1_fragat" }],
            observe: [
              {
                skill: "F5",
                crit: "O3",
                level: "visat",
                why: "Du ändrade din bedömning när nya uppgifter kom, och sa det till den som bar din första bild. Att säga ”jag hade fel” är en del av att se vad som händer.",
              },
            ],
            next: "A1.slut",
            log: "Du berättade för Berit vad som var nytt och föreslog att ni ser över mötestiden.",
          }),
        },
      ],
    },
    {
      id: "A1.slut",
      case: "A1",
      title: "Måndag igen",
      mode: "ovning",
      setClock: 403830,
      cards: ["kalla_attribution"],
      body: (c) => [
        ...(c.knows("berit", "a1_fragat")
          ? [
              {
                text: "Planeringsmötet är flyttat till halv elva. Majken kommer in med en kopp te och en pärm, sätter sig på den utdragna stolen och säger ingenting om det. När läsprogrammet kommer upp är det hon som pratar i tjugo minuter.",
              },
            ]
          : []),
        ...(!c.knows("berit", "a1_fragat")
          ? [
              {
                text: "Planeringsmötet är halv nio som vanligt. Majkens stol står tom. Läsprogrammet tas upp ändå, och Adam läser högt ur hennes mejl.",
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

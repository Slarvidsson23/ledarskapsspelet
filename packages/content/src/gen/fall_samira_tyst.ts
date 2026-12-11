// Genererad från packages/content/fall/samira-tyst.fall.md med `pnpm fall`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const fall_samira_tyst: FallFil = {
  info: {
    id: "SQ1",
    title: "Samira har blivit tyst",
    arena: "naringsliv",
    ansvar: "samordnare",
    uppdrag: "Frivilligt. Samira har blivit tyst sedan torsdagen.",
  },
  quest: {
    id: "SQ1",
    kind: "reparera",
    who: "samira",
    label: "Samira har blivit tyst",
    why: "Samira säger mindre än förut. Relationen tog skada på torsdagen och har inte lagats.",
    scene: "SQ1.start",
    final: "SQ1.slut",
    when: (c) => c.trust("samira") < 0,
  },
  facts: {
    sq1_tyst: "Samira har inte sagt något på de två senaste mötena.",
    sq1_foljd: "Samira har slutat ta upp avvikelser innan hon är helt säker, för att slippa stå ensam igen.",
    sq1_overens: "Du och Samira har kommit överens om hur nästa avvikelse ska tas upp.",
    sq1_dok:
      "Underlag: Minnesanteckningar, måndagsmötet | Veckans leveranser: tre, alla i tid. ¶ Avvikelser sedan förra mötet: inga anmälda. ¶ Nästa leverans till Hallbergs: om fyra veckor.",
  },
  characters: {},
  start: false,
  offer: undefined,
  scenes: [
    {
      id: "SQ1.start",
      case: "SQ1",
      title: "Måndagsmötet",
      mode: "ovning",
      setClock: 10660,
      freshCase: true,
      cards: ["kalla_reparation"],
      hint: "Vad gjorde du själv i torsdags? Börja där, inte i hur Samira verkar må.",
      onEnter: () => [{ t: "learn" as const, who: ["du"], fact: "sq1_dok" }],
      body: (c) => [
        {
          text: "Måndagsmötet är slut. Erik gick igenom veckans leveranser i tjugo minuter, med samma bilder som förra veckan och ett nytt diagram som ingen frågade om. Någon skämtade om julfesten och alla skrattade, lite för länge.",
        },
        {
          text: "Samira satt längst bort, vid fönstret, med anteckningsblocket uppslaget på en tom sida. Hon höll pennan som hon brukar, men skrev ingenting. När Erik frågade om någon hade något mer tittade hon ut genom fönstret.",
        },
        {
          kind: "tanke" as const,
          text: "Förra månaden var det hon som hittade felen i kundregistret. I dag frågade ingen henne, och hon sa inget själv.",
        },
        ...(c.flag("ps1_beslut") === "tystnaden"
          ? [
              {
                text: "Nu fäller hon ihop datorn. Innan locket går igen stänger hon ett dokument som du inte hinner se.",
              },
            ]
          : []),
        ...(!(c.flag("ps1_beslut") === "tystnaden") ? [{ text: "Nu fäller hon ihop datorn." }] : []),
        { text: "Hon är först ut genom dörren, vilket hon aldrig brukar vara." },
      ],
      choices: [
        {
          id: "prata",
          label: "Be om tio minuter på tu man hand",
          detail:
            "Tio minuter i en vecka som redan är full. En inbjudan till ett litet rum kan låta som att hon har gjort något fel.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [{ t: "learn", who: ["du"], fact: "sq1_tyst" }],
            next: "SQ1.samtal",
            log: "Du bad Samira om tio minuter.",
          }),
        },
        {
          id: "chatt",
          label: "Skriv i chatten: ”Allt bra? Du var tyst i dag.”",
          detail: "Två minuter och lågmält. Hon kan svara när hon vill, och ingen ser att du frågar.",
          minutes: 2,
          resolve: () => ({
            minutes: 2,
            effects: [{ t: "learn", who: ["du"], fact: "sq1_tyst" }],
            next: "SQ1.chatt",
            log: "Du skrev till Samira i chatten.",
          }),
        },
        {
          id: "vanta",
          label: "Låt det vara den här veckan och se om det går över",
          detail:
            "Folk har tysta veckor, och hon har inte sagt att något är fel. Att göra en sak av det kan göra det större.",
          resolve: () => ({ next: "SQ1.slut", log: "Du lät det vara." }),
        },
      ],
    },
    {
      id: "SQ1.chatt",
      case: "SQ1",
      title: "Japp, allt bra",
      mode: "ovning",
      body: () => [
        { text: "Svaret kommer efter en kvart, när du redan har slutat titta efter det." },
        { who: "samira", text: "”Japp, allt bra.”" },
        {
          text: "Du lägger ifrån dig telefonen. Efter en stund tar du upp den igen och läser svaret en gång till.",
        },
      ],
      choices: [
        {
          id: "prata",
          label: "Gå bort till henne och be om tio minuter ändå",
          detail: "Hon har sagt att allt är bra. Om du går dit ändå säger du att du inte tror henne.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            next: "SQ1.samtal",
            log: "Du bad Samira om tio minuter efter chattsvaret.",
          }),
        },
        {
          id: "lat",
          label: "Ta svaret för vad det är",
          detail:
            "Hon har svarat, och hon är vuxen. Det finns en gräns för hur mycket man ska gräva i andras humör.",
          resolve: () => ({ next: "SQ1.slut", log: "Du tog svaret för vad det var." }),
        },
      ],
    },
    {
      id: "SQ1.samtal",
      case: "SQ1",
      title: "Ett litet rum",
      mode: "ovning",
      cards: ["myt_7_38_55"],
      body: () => [
        {
          text: "Ni sätter er i det lilla mötesrummet, det utan fönster där luften alltid står still. Någon har glömt en halv kopp kaffe på bordet. Samira skjuter den åt sidan och lägger händerna platt på bordet, som inför ett besked.",
        },
        { who: "samira", text: "”Vad gäller det?”" },
      ],
      choices: [
        {
          id: "namnge",
          label:
            "”I torsdags lät jag Erik ta upp ditt fynd inför alla innan du hunnit kontrollera det. Det borde jag ha stoppat.”",
          detail:
            "Obekvämt, och det kan låta som att du skyller på Erik och dig själv samtidigt. Hon har inte sagt att det var torsdagen.",
          resolve: () => ({
            effects: [
              { t: "set", k: "sq1_namngav", v: true },
              { t: "trust", who: "samira", d: 1 },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "visat",
                why: "Du sa vad du själv gjorde, när och inför vilka, utan att förklara bort det. Samira behövde inte gissa vad du menade.",
              },
            ],
            next: "SQ1.lyssna",
            log: "Du sa vad du gjorde i torsdags.",
          }),
        },
        {
          id: "ledsen",
          label: "”Jag är ledsen om torsdagen blev jobbig för dig.”",
          detail:
            "Varmt, och hon slipper gå igenom torsdagen igen i detalj. Det öppnar utan att kräva något av henne.",
          resolve: () => ({
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "delvis",
                why: "Ursäkten handlar om hur hon tog det, inte om vad du gjorde. Det lämnar åt Samira att peka ut din del.",
              },
            ],
            next: "SQ1.lyssna",
            log: "Du sa att du var ledsen om det blev jobbigt.",
          }),
        },
        {
          id: "erik",
          label: "”Erik borde inte ha tagit upp det där inför alla.”",
          detail:
            "Sant. Det var Erik som sa det inför alla, och det kan vara skönt för henne att höra att någon ser det.",
          resolve: () => ({
            effects: [{ t: "trust", who: "samira", d: -1 }],
            observe: [
              {
                skill: "F2",
                crit: "R1",
                level: "ej",
                why: "Det kan stämma att Erik gjorde fel, men du var den som kunde ha stoppat det. Nu ligger ansvaret hos någon som inte är i rummet.",
              },
            ],
            next: "SQ1.lyssna",
            log: "Du sa att Erik borde ha låtit bli.",
          }),
        },
      ],
    },
    {
      id: "SQ1.lyssna",
      case: "SQ1",
      title: "Vad det ledde till",
      mode: "ovning",
      body: (c) => [
        ...(c.is("sq1_namngav") ? [{ text: "Samira tittar upp. Det dröjer innan hon säger något." }] : []),
        ...(!c.is("sq1_namngav") ? [{ text: "Samira nickar långsamt men säger inget." }] : []),
      ],
      choices: [
        {
          id: "fraga",
          label: "Fråga vad torsdagen har betytt för henne sedan dess, och vänta på svaret",
          detail:
            "Tio minuter, kanske mer, och du kan få höra något du inte vill. Tystnaden kan också bli lång och pinsam.",
          minutes: 10,
          resolve: () => ({
            minutes: 10,
            effects: [
              { t: "learn", who: ["du"], fact: "sq1_foljd" },
              { t: "set", k: "sq1_lyssnade", v: true },
              { t: "trust", who: "samira", d: 1 },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "visat",
                why: "Du frågade efter följden och lät tystnaden vara. Det var först då Samira berättade att hon slutat ta upp avvikelser.",
              },
            ],
            next: "SQ1.forslag",
            log: "Du frågade vad torsdagen har betytt och väntade.",
          }),
        },
        {
          id: "forklara",
          label: "Förklara hur pressad du var i torsdags, så att hon förstår",
          detail:
            "Hon får veta att det inte var personligt, och att det fanns en klocka som tickade. Det kan lätta på något hon burit.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "ej",
                why: "Förklaringen tog samtalet tillbaka till dig. Samira fick ingen möjlighet att berätta vad som hände sedan.",
              },
            ],
            next: "SQ1.forslag",
            log: "Du förklarade hur pressad du var i torsdags.",
          }),
        },
        {
          id: "gissa",
          label: "Säg att du förstår om hon känt sig utpekad, och fråga om det stämmer",
          detail: "Visar att du har förstått, och hon slipper hitta orden själv.",
          minutes: 5,
          resolve: () => ({
            minutes: 5,
            observe: [
              {
                skill: "F2",
                crit: "R2",
                level: "delvis",
                why: "Du öppnade för henne, men med en färdig tolkning. Samira höll med om att det var obehagligt, men berättade inte vad hon gjort sedan dess.",
              },
            ],
            next: "SQ1.forslag",
            log: "Du sa att du förstod om hon känt sig utpekad.",
          }),
        },
      ],
    },
    {
      id: "SQ1.forslag",
      case: "SQ1",
      title: "Hur det blir nästa gång",
      mode: "ovning",
      cards: ["malkonflikt_skydda_synas"],
      reflect: "Vilket förslag valde du, och vad offrade du med det?",
      body: (c) => [
        ...(c.is("sq1_lyssnade")
          ? [
              {
                who: "samira",
                text: "”Jag har slutat ta upp saker innan jag är helt säker. Det känns inte värt det.”",
              },
            ]
          : []),
        ...(c.is("sq1_lyssnade") && !c.is("sq1_nej")
          ? [{ kind: "tanke" as const, text: "Hon säger det till bordet, inte till dig." }]
          : []),
        ...(c.is("sq1_nej")
          ? [
              {
                who: "samira",
                text: "”Nej.” Hon säger det vänligt. ”Det var det som hände i torsdags. Någon annan tog det. Jag vill inte att det går via dig, då blir det ditt igen.”",
              },
            ]
          : []),
        ...(c.is("sq1_nej")
          ? [
              {
                kind: "tanke" as const,
                text: "Förslaget var menat som skydd. För henne var det samma sak som förra gången.",
              },
            ]
          : []),
        ...(!c.is("sq1_lyssnade") ? [{ text: "Samira ser på klockan." }] : []),
        {
          text: "Du behöver föreslå något som gör nästa gång annorlunda. Två förslag är rimliga, och de ger olika saker.",
        },
      ],
      choices: [
        {
          id: "sjalv",
          label:
            "Föreslå att hon tar upp nästa avvikelse själv på måndagsmötet, och att ni går igenom den en kvart innan",
          detail:
            "Hon får synas med det hon ser, men hon står själv inför gruppen igen. Det kräver en kvart av dig varje gång.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [
              { t: "set", k: "sq1_forslag", v: "sjalv" },
              { t: "learn", who: ["du", "samira"], fact: "sq1_overens" },
            ],
            next: "SQ1.veckan",
            log: "Du föreslog att Samira tar upp nästa avvikelse själv, med en genomgång en kvart innan.",
          }),
        },
        {
          id: "via_dig_nej",
          label:
            "Föreslå att hon skickar avvikelser till dig först, så tar du upp dem och säger att de är hennes",
          detail: "Tryggt för henne, och du kan sålla innan något kommer upp. Allt går genom dig.",
          minutes: 3,
          when: (c) => c.is("sq1_lyssnade") && !c.is("sq1_nej"),
          resolve: () => ({
            minutes: 3,
            effects: [{ t: "set", k: "sq1_nej", v: true }],
            next: "SQ1.forslag",
            log: "Du föreslog att Samira skickar avvikelser till dig först. Hon sa nej.",
          }),
        },
        {
          id: "via_dig",
          label:
            "Föreslå att hon skickar avvikelser till dig först, så tar du upp dem och säger att de är hennes",
          detail: "Tryggt för henne, och du kan sålla innan något kommer upp. Allt går genom dig.",
          minutes: 3,
          hidden: (c) => c.is("sq1_lyssnade"),
          resolve: () => ({
            minutes: 3,
            effects: [
              { t: "set", k: "sq1_forslag", v: "via_dig" },
              { t: "learn", who: ["du", "samira"], fact: "sq1_overens" },
            ],
            next: "SQ1.veckan",
            log: "Du föreslog att Samira skickar avvikelser till dig, och att du tar upp dem i hennes namn.",
          }),
        },
        {
          id: "inget",
          label: "”Säg till om det är något, så löser vi det.”",
          detail:
            "Öppet och utan krav på henne. Hon får själv välja hur och när, och hon slipper en ny rutin för sin skull.",
          resolve: () => ({
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "ej",
                why: "Erbjudandet låter generöst men lägger allt på Samira. Det finns inget att hålla.",
              },
            ],
            next: "SQ1.slut",
            log: "Du sa att Samira kan säga till.",
          }),
        },
      ],
    },
    {
      id: "SQ1.veckan",
      case: "SQ1",
      title: "Torsdag samma vecka",
      mode: "ovning",
      setClock: 15370,
      body: (c) => [
        {
          kind: "notis" as const,
          text: "Samira, 16.08: ”Jag har hittat något i novemberunderlaget. Tre kunder har fått fel moms. Kan vi ta det på måndag?”",
        },
        ...(c.flag("sq1_forslag") === "sjalv"
          ? [
              {
                kind: "tanke" as const,
                text: "Det är det ni kom överens om: en genomgång en kvart innan, sedan tar hon upp det själv.",
              },
            ]
          : []),
        ...(c.flag("sq1_forslag") === "via_dig"
          ? [
              {
                kind: "tanke" as const,
                text: "Det är det ni kom överens om: hon skickar det till dig, och du tar upp det.",
              },
            ]
          : []),
        {
          text: "Du har två timmars arbete kvar innan helgen, och offerten till Hallbergs måste ut i kväll. Den ligger uppe på skärmen med tre gula markeringar där siffrorna inte går ihop. Landskapet börjar tömmas; någon säger trevlig helg på väg ut, fast det är torsdag.",
        },
      ],
      choices: [
        {
          id: "hall",
          label: "Svara att det blir som ni sa, och boka kvarten på måndag nu",
          detail:
            "Tre minuter nu, mitt i offerten, och du binder upp en kvart på måndag morgon innan du vet hur veckan ser ut.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            effects: [
              { t: "set", k: "sq1_holl", v: true },
              { t: "trust", who: "samira", d: 1 },
            ],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "visat",
                why: "Du höll överenskommelsen den första gången den kostade något, en torsdag när du hade annat att göra. Det är där en överenskommelse blir verklig.",
              },
            ],
            next: "SQ1.slut",
            log: "Du bokade kvarten på måndag direkt.",
          }),
        },
        {
          id: "senare",
          label: "Svara ”Bra! Vi tar det när det lugnat sig.”",
          detail:
            "Offerten brinner, och tre kunder med fel moms brinner inte. Hon vet hur det är i slutet av en vecka.",
          resolve: () => ({
            effects: [{ t: "trust", who: "samira", d: -1 }],
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "ej",
                why: "Överenskommelsen gällde precis det här tillfället. Att skjuta upp utan tid gör den till ett löfte som inte hölls.",
              },
            ],
            next: "SQ1.slut",
            log: "Du skrev att ni tar det när det lugnat sig.",
          }),
        },
        {
          id: "kvall",
          label: "Svara att du läser underlaget i kväll efter offerten och återkommer i morgon",
          detail: "Du hinner läsa ordentligt och har något att säga i morgon. Kvällen är redan full.",
          minutes: 3,
          resolve: () => ({
            minutes: 3,
            observe: [
              {
                skill: "F2",
                crit: "R3",
                level: "delvis",
                why: "Du svarade samma dag och tog hennes fynd på allvar. Men överenskommelsen var en kvart före måndagsmötet, och den bokade du inte. Samira vet inte om det gäller längre.",
              },
            ],
            next: "SQ1.slut",
            log: "Du skrev att du läser underlaget i kväll.",
          }),
        },
      ],
    },
    {
      id: "SQ1.slut",
      case: "SQ1",
      title: "Efteråt",
      mode: "ovning",
      body: (c) => [
        ...(c.is("sq1_holl") ? [{ kind: "notis" as const, text: "Måndag, 09.12." }] : []),
        ...(c.is("sq1_holl") && c.flag("sq1_forslag") === "sjalv"
          ? [
              {
                text: "I mötesrummet ligger Eriks dator uppslagen framför platsen närmast skärmen. Samira ställer sin kopp bredvid den.",
              },
            ]
          : []),
        ...(c.is("sq1_holl") && c.flag("sq1_forslag") === "sjalv"
          ? [
              {
                who: "samira",
                text: "”Jag vill ta den här själv. Men om Lin frågar efter slutsatsen får du gärna säga vad vi inte hunnit kontrollera.”",
              },
            ]
          : []),
        ...(c.is("sq1_holl") && c.flag("sq1_forslag") === "sjalv"
          ? [{ text: "När Lin kommer in vinklar Erik skärmen mot sig. Samira håller kvar handen på locket." }]
          : []),
        ...(c.is("sq1_holl") && c.flag("sq1_forslag") === "sjalv"
          ? [{ who: "samira", text: "”Jag kan visa från min.”" }]
          : []),
        ...(c.is("sq1_holl") && c.flag("sq1_forslag") === "sjalv"
          ? [
              {
                text: "Hon pratar i två minuter och svarar på Eriks frågor. Det hon inte hunnit kontrollera säger hon själv. Efteråt stannar hon i din dörr.",
              },
            ]
          : []),
        ...(c.is("sq1_holl") && c.flag("sq1_forslag") === "sjalv"
          ? [{ who: "samira", text: "”Kvarten innan. Den hjälpte.”" }]
          : []),
        ...(c.is("sq1_holl") && c.flag("sq1_forslag") === "sjalv"
          ? [{ text: "Sedan är hon borta innan du hinner svara." }]
          : []),
        ...(c.is("sq1_holl") && c.flag("sq1_forslag") === "via_dig"
          ? [
              {
                text: "Samira skickade underlaget till dig i fredags, som ni kommit överens om. När Lin kommer in sätter hon sig, öppnar sin kalender och tittar på dig.",
              },
            ]
          : []),
        ...(c.is("sq1_holl") && c.flag("sq1_forslag") === "via_dig"
          ? [{ who: "lin", text: "”Momsen. Vad är det vi har hittat? Jag har ett möte halv tio.”" }]
          : []),
        ...(c.is("sq1_holl") && c.flag("sq1_forslag") === "via_dig"
          ? [
              {
                text: "Samira sitter två stolar bort med blocket uppslaget. Idén är hennes. Frågan kom till dig.",
              },
            ]
          : []),
        ...(c.visited("SQ1.veckan") && !c.is("sq1_holl")
          ? [{ text: "Momsfelet blir liggande. Två veckor senare hittar kunden det själv." }]
          : []),
        ...(!c.visited("SQ1.veckan")
          ? [{ text: "Veckan går. Samira fortsätter att vara tyst på mötena." }]
          : []),
        ...(!c.is("sq1_holl")
          ? [
              {
                kind: "efterord" as const,
                text: "Bedömningen bygger på vad du valde och vad du visste, inte på hur det slutade.",
              },
            ]
          : []),
        ...(c.is("sq1_holl") && !(c.flag("sq1_forslag") === "via_dig")
          ? [
              {
                kind: "efterord" as const,
                text: "Bedömningen bygger på vad du valde och vad du visste, inte på hur det slutade.",
              },
            ]
          : []),
      ],
      choices: [
        {
          id: "lamna",
          label: "”Det är Samira som har hittat det. Samira?”",
          detail:
            "Fyndet är hennes, och hon kan svara bäst. Hon har inte förberett sig på att prata i dag, och Lin vill ha svaret nu.",
          when: (c) => c.is("sq1_holl") && c.flag("sq1_forslag") === "via_dig",
          resolve: () => ({
            effects: [{ t: "set", k: "sq1_mandag", v: "lamna" }],
            next: "SQ1.efter",
            log: "Du lämnade över ordet till Samira.",
          }),
        },
        {
          id: "paus",
          label: "”Ge oss fem minuter efter ditt möte, så går vi igenom det ordentligt.”",
          detail:
            "Samira hinner förbereda sig. Lin går in i sitt möte utan svar, och det ser ut som att ni inte var redo.",
          when: (c) => c.is("sq1_holl") && c.flag("sq1_forslag") === "via_dig",
          resolve: () => ({
            effects: [{ t: "set", k: "sq1_mandag", v: "paus" }],
            next: "SQ1.efter",
            log: "Du bad Lin om tid efter hennes möte.",
          }),
        },
        {
          id: "svara",
          label: "Svara själv utifrån underlaget, och säg att det var Samira som hittade det",
          detail:
            "Lin får sitt svar på en minut. Du har läst underlaget en gång, och det är Samiras fynd i din mun.",
          when: (c) => c.is("sq1_holl") && c.flag("sq1_forslag") === "via_dig",
          resolve: () => ({
            effects: [{ t: "set", k: "sq1_mandag", v: "svara" }],
            next: "SQ1.efter",
            log: "Du svarade själv och sa att Samira hittade det.",
          }),
        },
        {
          id: "tillbaka",
          label: "Tillbaka till knutpunkten",
          hidden: (c) => c.is("sq1_holl") && c.flag("sq1_forslag") === "via_dig",
          resolve: () => ({ next: "knut" }),
        },
      ],
    },
    {
      id: "SQ1.efter",
      case: "SQ1",
      title: "Måndag förmiddag",
      mode: "ovning",
      body: (c) => [
        ...(c.flag("sq1_mandag") === "lamna"
          ? [
              {
                text: "Samira tittar på dig en sekund. Sedan vänder hon blocket mot Lin och börjar med det hon är säker på. Det hon inte hunnit kontrollera hoppar hon över, och Lin frågar inte efter det. Det blir två minuter som hon inte valt, men de blir hennes.",
              },
            ]
          : []),
        ...(c.flag("sq1_mandag") === "paus"
          ? [
              {
                text: "Lin går halv tio utan svar. Efter lunch tar Samira det med Lin själv, med underlaget utskrivet. Lin säger tack, kort, och att hon hade velat veta i morse.",
              },
            ]
          : []),
        ...(c.flag("sq1_mandag") === "svara"
          ? [
              {
                text: "Lin får sitt svar på en minut och tackar dig. Samira skriver något i blocket och stryker över det.",
              },
            ]
          : []),
        {
          kind: "efterord" as const,
          text: "Bedömningen bygger på vad du valde och vad du visste, inte på hur det slutade.",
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

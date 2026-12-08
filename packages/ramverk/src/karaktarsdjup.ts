// Karaktärernas inre liv. Bibeln (bibel.ts) säger vem de är; det här säger vad som driver dem, vad de ljuger
// för sig själva om och hur de kan förändras beroende på spelarens val. Författare utgår härifrån när de
// skriver repliker, tankar och perspektivscener.
//
// Bygger på klassisk dramaturgi: karaktären vill något (yttre mål), behöver något annat (inre behov), och en
// lögn står i vägen för behovet. Ett sår förklarar lögnen. Bågen är vägen från lögn till sanning, eller bort
// från den. Det är hantverk, inte forskning, och används inte i bedömningen.

export interface Bage {
  namn: string;
  /** Vad i spelet som för karaktären in på bågen: val, flaggor eller förtroende. */
  utloses: string;
  /** Vart bågen leder. */
  riktning: string;
  /** Var bågen syns i spelet nu, eller var den kan skrivas. */
  scener: string;
}

export interface Djup {
  id: string;
  /** Det karaktären säger att hen vill. Yttre mål. */
  vill: string;
  /** Det karaktären egentligen behöver, ofta utan att veta det. */
  behover: string;
  /** Det karaktären intalar sig, som står i vägen för behovet. */
  logn: string;
  /** Det som har hänt och som förklarar lögnen. */
  sar: string;
  /** Vad som står i vägen för det hen vill. */
  hinder: string;
  /** Sätt att tala och röra sig: ord, pauser, gester. */
  maner: string[];
  stress: string;
  konkurrens: string;
  utsatthet: string;
  berom: string;
  bekraftelse: string;
  uteblivenBekraftelse: string;
  /** Hur hen ser på kollegor och nära. */
  andra: string;
  /** Hur hen ser på chefer och makt. */
  chefer: string;
  /** Drag som kan växa fram ur motgång. */
  vaxerUrMotgang: string;
  /** Drag som kan växa fram ur medgång. */
  vaxerUrMedgang: string;
  /** Vad läsaren ska känna för hen. */
  kansla: string;
  bagar: Bage[];
}

export const djup: Djup[] = [
  {
    id: "samira",
    vill: "Att få göra sitt jobb noggrant och slippa vara den som stör.",
    behover: "Att uppleva att det går att ha fel inför andra utan att bli av med sin plats.",
    logn: "”Om jag bara är säker nog kan ingen ta det ifrån mig.”",
    sar: "På förra jobbet sa hon ifrån om ett fel i ett bokslut. Hon hade rätt. Under ett halvår slutade folk bjuda in henne till lunch, och till slut sa hon upp sig. Hon har aldrig berättat det för någon på Kvarnbacka.",
    hinder:
      "Hon behöver tid att bli säker, men felen hon hittar har alltid en tidsgräns. Och tystnad är det som skyddade henne sist.",
    maner: [
      "Säger ”troligen inget” när hon menar ”något”.",
      "Har en penna i handen som hon aldrig skriver med.",
      "Självironi som sköld: ”Om jag har fel vill jag vara fel i lugn och ro.”",
      "Rullar fram stolen i stället för att resa sig. Vill inte ta plats i rummet.",
    ],
    stress: "Blir tystare och mer exakt. Räknar om samma sak tre gånger. Svarar ”japp” i chatten.",
    konkurrens: "Drar sig undan. Låter andra ta ordet hellre än att tävla om det, och ångrar det efteråt.",
    utsatthet: "Fryser. Hör förra jobbets tystnad i varje paus. Kan inte tänka förrän hon är ensam.",
    berom: "Blir generad och förminskar: ”Det var bara att räkna.” Men hon minns exakt vem som sa det.",
    bekraftelse: "När någon säger vad hon gjorde, konkret, börjar hon våga lite mer. Inte på en gång.",
    uteblivenBekraftelse:
      "Tar det som bevis för lögnen. Nästa avvikelse behåller hon för sig själv en dag längre.",
    andra:
      "Litar på dem som kontrollerar innan de pratar. Tycker om Erik mer än hon visar, eftersom han kan.",
    chefer:
      "Respekterar Lin men är rädd för hennes tempo. Har lärt sig att chefer vill ha besked, inte tvivel.",
    vaxerUrMotgang: "En envis rättskänsla: när hon väl säger ifrån igen, gör hon det tydligare än förut.",
    vaxerUrMedgang:
      "Generositet: hon blir den som lär nya att se avvikelser och att det är okej att vara osäker.",
    kansla: "Vi ska vilja skydda henne och samtidigt vilja att hon slutar gömma sig.",
    bagar: [
      {
        namn: "Rösten",
        utloses:
          "Spelaren frågar hur hon vill ha det och skyddar henne tills fyndet är kontrollerat (fragat_samira, samira_erkand).",
        riktning: "Hon börjar ta upp avvikelser själv, först med en kvart förberedelse, sedan utan.",
        scener: "Måndagsmötet i kapitel 1, Rutinen för avvikelser, perspektivet Samiras torsdag.",
      },
      {
        namn: "Tystnaden",
        utloses:
          "Hon blir namngiven innan hon hunnit kontrollera (samira_namngiven, kalla_samira_lin) och ingen reparerar.",
        riktning: "Hon slutar säga något på möten. Fel hittas senare, av kunden.",
        scener: "Sidouppdraget Samira har blivit tyst, perspektivet Samiras torsdag.",
      },
      {
        namn: "Läraren",
        utloses: "Rösten har gått igenom, och en ny kollega gör samma misstag som hon själv var rädd för.",
        riktning: "Hon blir den som säger ”det är okej att vara osäker” till någon annan, och menar det.",
        scener: "Ska skrivas: säsong 3, med Vera eller Amina.",
      },
    ],
  },
  {
    id: "lin",
    vill: "En leverans som håller, och att Hallbergs inte går.",
    behover: "Att kunna lita på gruppen så att hon inte behöver hålla i allt själv.",
    logn: "”Om jag släpper taget faller det.”",
    sar: "Hennes förra grupp tappade en stor kund medan hon var föräldraledig. Ingen sa till henne i tid. Sedan dess vill hon veta allt, direkt.",
    hinder:
      "Vd:n har sagt att leveransarbetet kan läggas ut om marginalerna inte blir bättre. Hon har inte tid att lita på någon.",
    maner: [
      "”Ge mig tre meningar.”",
      "Pratar i telefon med rapporten uppe på skärmen. Ser genom glasväggen hela tiden.",
      "Frågar alltid ”Vem kontrollerar?” innan hon frågar vad som är fel.",
      "Skriver en rad till efter att hon redan svarat. Det är där det viktiga står.",
    ],
    stress:
      "Blir snabbare och kortare. Fattar beslut i stället för att vänta, även när det vore klokare att vänta.",
    konkurrens: "Vill vinna, men mot andra företag. Internt ser hon konkurrens som slöseri.",
    utsatthet:
      "Blir formell. Hör hon att hon gjort fel inför kunden, blir hon artig på ett sätt som är svårt att komma nära.",
    berom: "Avfärdar det: ”Det är er förtjänst.” Det är både sant och ett sätt att slippa ta emot.",
    bekraftelse:
      "Det hon behöver höra är inte beröm utan att någon har tänkt ett steg längre än hon. Då slappnar hon av.",
    uteblivenBekraftelse: "Märker hon inte. Hon är van. Men hon slutar fråga om saker hon inte får svar på.",
    andra: "Värdesätter dem som säger till i tid, även med osäkra besked. Har svårt för dem som tonar ner.",
    chefer:
      "Lojal mot vd:n, men bär hans hot ensam. Tror att det är hennes jobb att skydda gruppen från det.",
    vaxerUrMotgang: "Ödmjukhet: efter ett misstag inför kunden kan hon säga ”jag borde ha frågat”.",
    vaxerUrMedgang: "Tillit: när gruppen fångar något utan henne kan hon för första gången gå hem i tid.",
    kansla: "Vi ska förstå varför hon är otålig, och önska att någon lyfte bördan från henne.",
    bagar: [
      {
        namn: "Släppa taget",
        utloses:
          "Spelaren ger tidiga, tydliga besked med förslag (lin_pausat, besked_givet) och föreslår en rutin.",
        riktning:
          "Hon lämnar mandat till gruppen. I ett senare fall finns hon inte med, och det går bra ändå.",
        scener:
          "Rutinen för avvikelser, Ett halvår senare (där hon har gått vidare), perspektivet Lins torsdag.",
      },
      {
        namn: "Kontrollen",
        utloses: "Rapporten går till kunden med felet (rapport_skickad) eller beskeden är vaga.",
        riktning: "Hon kräver att få se allt innan det skickas. Gruppen slutar ta egna beslut.",
        scener: "Perspektivet Lins torsdag, kvällen i kapitel 1.",
      },
    ],
  },
  {
    id: "erik",
    vill: "Att få vara den som kan källdatan. Att hans arbete håller.",
    behover: "Att bli sedd för det han kan även när han har gjort fel, så att han vågar dela med sig.",
    logn: "”Så länge ingen annan kan det här behöver de mig.”",
    sar: "Han har sett två automatiseringar ersätta kollegor. Den ena var hans bästa vän på jobbet. Han rättar en import för hand varje månad och har inte berättat det.",
    hinder: "Automatiseringen kommer. Varje gång han delar med sig blir han lite mindre oumbärlig.",
    maner: [
      "Lutar sig bakåt när han ska säga något svårt.",
      "”Det är min migrering.” Säger hellre det själv än låter någon annan säga det.",
      "Saklig och lite tjurig. Svarar på frågan som ställdes, inte den som menades.",
      "Pratar gärna om sin dotters handbollsmatcher när ingen frågar om jobbet.",
    ],
    stress: "Blir defensiv och teknisk. Går in i detaljer för att slippa samtalet om ansvar.",
    konkurrens: "Tål den dåligt. Ser nya med kunskap om källdatan som ett hot innan han ser dem som hjälp.",
    utsatthet: "Tar på sig skulden snabbt och högt, så att ingen annan hinner lägga den på honom.",
    berom: "Blir generös. Erkännande för migreringen gör honom villig att lära upp någon.",
    bekraftelse: "Att bli tillfrågad hur han vill göra öppnar honom mer än ett tack.",
    uteblivenBekraftelse: "Drar sig tillbaka till tabellerna och svarar kortare. Delar mindre.",
    andra:
      "Har ett gott öga för Samira, eftersom hon räknar som han. Tycker att leveransgruppen har bråttom.",
    chefer: "Litar på Lin men inte på vd:n. Tror att ledningen ser honom som en kostnad.",
    vaxerUrMotgang: "Ansvar: efter ett fel i sin egen migrering kan han bli den som bygger kontrollen.",
    vaxerUrMedgang: "Delande: när han får vara med och forma en rutin erbjuder han sig att lära upp någon.",
    kansla: "Vi ska känna hans rädsla under tjurigheten, och glädjas när han släpper någon in.",
    bagar: [
      {
        namn: "Grindvakten",
        utloses: "Han får skulden inför andra (erik_skuld) eller får inget erkännande.",
        riktning: "Han håller hårdare i källtabellerna. Ingen annan lär sig dem.",
        scener: "Avstämningen i kapitel 1, perspektivet Eriks torsdag.",
      },
      {
        namn: "Den som delar",
        utloses: "Spelaren ger honom erkännande och frågar hur han vill göra (erik_overens, Kaffe med Erik).",
        riktning: "Han erbjuder sig att lära upp någon i källtabellerna. Hans ensamma rutin blir gruppens.",
        scener: "Kaffe med Erik, Rutinen för avvikelser, perspektivet Eriks torsdag.",
      },
    ],
  },
  {
    id: "karim",
    vill: "Att hans analyser ska bli använda, inte bara uppskattade.",
    behover: "Att få stå för sitt arbete själv, inför dem som beslutar.",
    logn: "”Bra arbete syns av sig självt.”",
    sar: "Hans pappa var ingenjör och fick aldrig sina examina godkända i Sverige. Karim har lärt sig att det inte räcker att kunna.",
    hinder: "Han presenterar sällan själv, och andra tar ordet åt honom utan att mena illa.",
    maner: ["Ber om tio minuter, aldrig fem.", "Har förberett vad han ska säga, och säger det lugnt."],
    stress: "Förbereder mer. Skriver ner allt.",
    konkurrens: "Låtsas att han inte bryr sig. Han bryr sig mycket.",
    utsatthet: "Blir väldigt artig.",
    berom: "Tar emot det, men frågar vad det leder till.",
    bekraftelse: "Att få presentera själv betyder mer än ett tack i ett mejl.",
    uteblivenBekraftelse: "Söker sig vidare. Han har redan en kontakt på ett annat företag.",
    andra: "Lojal mot dem som ger honom plats.",
    chefer: "Iakttar vilka chefer som minns vem som gjorde vad.",
    vaxerUrMotgang: "Tydlighet: han lär sig att säga vad han vill i stället för att vänta på att bli sedd.",
    vaxerUrMedgang: "Självförtroende att leda en analys inför ledningen.",
    kansla: "Vi ska känna hur det är att vara duktig och osynlig samtidigt.",
    bagar: [
      {
        namn: "Synlig",
        utloses: "Spelaren lyssnar och låter honom presentera (Analysen som blev din).",
        riktning: "Han stannar och tar en större roll.",
        scener: "Analysen som blev din, repetitionen om Analysen.",
      },
    ],
  },
  {
    id: "jonna",
    vill: "Att barnen ska ha det bra, och att Henrik ska fortsätta tycka att hon är bra.",
    behover: "Att få stå för det hon ser, också när det går emot den som lärde henne allt.",
    logn: "”Om jag säger emot honom är jag otacksam.”",
    sar: "Henrik var hennes tränare från sju års ålder. När hennes föräldrar skildes var han den vuxne som alltid fanns där.",
    hinder: "Hon är nitton och den yngsta ledaren. Alla minns henne som spelare.",
    maner: ["Skriver i chatten med tre utropstecken.", "Säger ”jag vet inte, men …” och vet."],
    stress: "Pratar fort och skrattar på fel ställen.",
    konkurrens: "Ingen. Hon vill att alla ska vara överens.",
    utsatthet: "Raderar det hon har skrivit och skickar ingenting.",
    berom: "Blir glad som ett barn och skäms över det.",
    bekraftelse: "Att Henrik ber henne om hjälp, som en vuxen.",
    uteblivenBekraftelse: "Tror att hon har gjort fel.",
    andra: "Ser varje barn. Märker att Alva sitter på bollen innan någon annan gör det.",
    chefer: "Henrik är inte hennes chef, och det är just därför det är svårt.",
    vaxerUrMotgang: "Mod att säga ifrån till en förälder hon tycker om.",
    vaxerUrMedgang: "Ledarskap: hon kan bli den som tar över laget.",
    kansla: "Vi ska känna hur svårt det är att växa upp inför den som såg en som barn.",
    bagar: [
      {
        namn: "Vuxen bland vuxna",
        utloses:
          "Spelaren frågar hur hon vill att det förs fram och skyddar henne (i1_namn = tillsammans eller inget).",
        riktning: "Henrik ber henne om hjälp med resultaten. Hon blir ledare på riktigt.",
        scener: "Nivågrupperna, scenen ur Jonnas perspektiv, och perspektivet Jonnas tisdag.",
      },
    ],
  },
  {
    id: "anna",
    vill: "Att pappa ska vara trygg.",
    behover: "Att någon tar över en del, och att det inte är ett misslyckande att be om det.",
    logn: "”Ingen annan gör det, så jag måste.”",
    sar: "Hon var den som skötte mammas sista år. Syskonen kom på helgerna.",
    hinder: "Hon har varit den som klarar sig så länge att ingen frågar.",
    maner: [
      "Svarar ”ja?” i telefon, alltid trött.",
      "Säger ”jag orkar inte bråka” när hon menar ”hjälp mig”.",
    ],
    stress: "Gör mer. Sover mindre.",
    konkurrens: "Med Viktor, om vem som bryr sig mest. Ingen av dem säger det.",
    utsatthet: "Blir arg på fel person.",
    berom: "Litar inte på det.",
    bekraftelse: "Att någon gör något, inte säger något.",
    uteblivenBekraftelse: "Har slutat vänta på den.",
    andra: "Tycker att du är snäll men frånvarande, och att Viktor köper sig fri.",
    chefer: "Inga chefer här. Pappa är den hon lyder och skyddar på samma gång.",
    vaxerUrMotgang: "Gränser: hon kan säga nej till en kväll.",
    vaxerUrMedgang: "Värme: när hon får vila kan hon vara syster igen, inte bara samordnare.",
    kansla: "Vi ska känna hennes trötthet i varje kort svar.",
    bagar: [
      {
        namn: "Avlastad",
        utloses: "Spelaren reparerar, lyssnar och håller sitt löfte om kvällarna (h1_holl).",
        riktning: "Hon tar en helg ledigt för första gången på ett år.",
        scener: "Pappas kök.",
      },
    ],
  },
  {
    id: "nils",
    vill: "Att göra rätt från första dagen och inte vara till besvär för någon.",
    behover: "En väg att säga till som inte kräver att någon annan är på plats.",
    logn: "”Om jag inte är säker är det bäst att vänta till i morgon.”",
    sar: "Han kom från ett callcenter där varje fråga till chefen räknades som ett misslyckande i statistiken.",
    hinder: "Han arbetar kvällar, när ingen med mandat finns kvar.",
    maner: ["Skriver ”/Nils” efter varje rad, som en ursäkt.", "Säger ”jag kanske bara har missförstått”."],
    stress: "Skriver lappar till sig själv och glömmer dem.",
    konkurrens: "Undviker den. Vill vara den som aldrig gör fel snarare än den som är bäst.",
    utsatthet: "Blir väldigt artig och tackar för mycket.",
    berom: "Blir förvånad och frågar om han har förstått rätt.",
    bekraftelse: "Att någon svarar på det han skrev, samma vecka.",
    uteblivenBekraftelse: "Slutar skriva.",
    andra: "Beundrar Erik och vågar inte fråga honom något.",
    chefer: "Ser chefer som någon man ska besvära så lite som möjligt.",
    vaxerUrMotgang:
      "När en lapp till sig själv leder till ett fel hos kunden lär han sig att skriva i listan i stället.",
    vaxerUrMedgang:
      "När hans första rad leder till en rättelse börjar han se sig själv som en del av gruppen.",
    kansla: "Vi ska känna hur ensamt det är att vara ny och ensam kvar på kontoret.",
    bagar: [
      {
        namn: "Rösten på kvällsskiftet",
        utloses: "Rutinen är enkel och når kvällsskiftet (g1_rutin = enkel).",
        riktning: "Han skriver sin första rad, och felet rättas innan rapporten går ut.",
        scener: "Rutinen för avvikelser, perspektivet Nils kväll. Syns igen i Ett halvår senare.",
      },
    ],
  },
  {
    id: "vera",
    vill: "Att klara jobbet utan att behöva fråga om allt.",
    behover: "Att någon visar henne hur det faktiskt går till, inte bara vad som står i dokumenten.",
    logn: "”Alla andra vet redan. Det är jag som har missat något.”",
    sar: "Hon gick ut som bäst i sin kurs och har aldrig behövt be om hjälp. Det är första gången hon inte vet.",
    hinder: "Ingen har berättat om listan, och hon vet inte att den finns.",
    maner: ["Googlar innan hon frågar.", "Säger ”självklart” även när hon inte förstår."],
    stress: "Arbetar längre. Stannar till åtta för att hinna läsa på.",
    konkurrens: "Jämför sig med alla som har varit där längre, och förlorar alltid.",
    utsatthet: "Ler och säger att det är okej.",
    berom: "Tar emot det, men tror att det är artighet.",
    bekraftelse: "Att få ett ansvar, inte en klapp på axeln.",
    uteblivenBekraftelse: "Tolkar det som att hon inte räcker till.",
    andra: "Har ännu inga kollegor hon litar på.",
    chefer: "Vill imponera på Lin, och senare på Johan som tar över. Tror att varje fråga drar ned betyget.",
    vaxerUrMotgang:
      "Hon upptäcker att introduktionen saknas, inte hennes förmåga, och blir den som skriver den.",
    vaxerUrMedgang: "Ägarskap: hon blir den som visar listan för nästa person som börjar.",
    kansla: "Vi ska känna igen oss i hennes ”självklart”.",
    bagar: [
      {
        namn: "Ägaren",
        utloses: "Spelaren frågar henne och lämnar ägarskapet till henne (Ett halvår senare).",
        riktning: "Hon visar listan för nästa nya och bygger den introduktion hon själv aldrig fick.",
        scener: "Ett halvår senare, perspektivet Veras första månad.",
      },
    ],
  },
  {
    id: "bengt",
    vill: "Att bo kvar i huset han och Gunilla byggde.",
    behover:
      "Att få bestämma själv, och att någon tar hans rädsla på allvar utan att ta beslutet ifrån honom.",
    logn: "”Jag klarar mig. Det är barnen som oroar sig i onödan.”",
    sar: "Hans egen pappa flyttades till ett hem utan att någon frågade honom. Bengt hälsade på varje söndag och såg honom bli tystare.",
    hinder: "Han glömmer spisen, och han vet det.",
    maner: ["Säger ”det är ingen fara” om allt.", "Skriver lappar till sig själv med versaler."],
    stress: "Blir tystare och diskar saker som redan är rena.",
    konkurrens: "Ingen. Men han märker vilket barn som frågar och vilket som bestämmer.",
    utsatthet: "Blir stolt och kort.",
    berom: "Viftar bort det.",
    bekraftelse: "Att någon frågar vad han vill, och väntar på svaret.",
    uteblivenBekraftelse: "Säger ja till allt och slutar säga vad han tycker.",
    andra: "Älskar barnen och är rädd att bli en börda för dem. Mest för Anna.",
    chefer: "Har varit chef i trettio år på ett pappersbruk. Vet hur det känns att bestämma över andra.",
    vaxerUrMotgang: "När något går fel kan han säga högt att han är rädd, för första gången.",
    vaxerUrMedgang: "När han får tala först tar han själv initiativ till hjälpen.",
    kansla: "Vi ska känna hans värdighet och hans rädsla på samma gång.",
    bagar: [
      {
        namn: "Värdigheten",
        utloses:
          "Spelaren frågar honom först och låter honom tala först på mötet (h1_vag = fragat, h1_mote = pappa_forst).",
        riktning: "Han väljer själv spisvakt och hemtjänst, och berättar om sin pappa.",
        scener: "Pappas kök, perspektivet Bengts vecka.",
      },
      {
        namn: "Punkten på dagordningen",
        utloses: "Andra bestämmer åt honom (h1_vag = berattat eller torsdag, h1_mote = plan).",
        riktning: "Han säger ja till allt och slutar säga vad han tycker.",
        scener: "Pappas kök, perspektivet Bengts vecka.",
      },
    ],
  },
];

/** Hantverksregler för prosan i scenerna. Gäller allt spelaren läser. */
export const prosaregler = [
  "Visa känslan i kroppen och i saker, inte i adjektiv: en penna som aldrig används, en stol som bara lånas, ett meddelande som raderas.",
  "Varje karaktär har sina manér (se djup). Återkom till dem, så att läsaren känner igen personen, och låt dem förändras när personen förändras.",
  "Undertext före klartext. Det viktiga står ofta i det som inte sägs, eller i raden som skrivs efter svaret.",
  "En scen ska innehålla en vilja och ett hinder. Om ingen vill något i scenen är den en rapport.",
  "Ingen är skurk. Den som gör fel har ett skäl som läsaren kan förstå, ofta en rädsla.",
  "Följder ska kännas: en tystnad, en lunch ensam, en kväll när någon går hem i tid. Inga straff och inga belöningar uppifrån.",
  "Perspektivscener är där karaktärernas lögner och sår syns. I spelarens egna scener visas de bara utifrån.",
  "Korta meningar i spänning, längre när någon tänker. Svenska som den talas på en arbetsplats, inte som i en rapport.",
  "Repliker inom ” ”. Inga verkliga personer. Inga klichéer om ledarskap i karaktärernas mun.",
];

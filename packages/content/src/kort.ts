// Kunskapslagret: källor, citat, myter, pedagogiska grepp och målkonflikter bakom valen.
// Hänvisningarna gäller forskningsregistret i packages/ramverk. Citat är kontrollerade mot primärkällan.
import type { Card } from "@ledarskapsspelet/engine";

export const cards: Record<string, Card> = {
  kalla_reparation: {
    id: "kalla_reparation",
    kind: "kalla",
    title: "Att reparera förtroende",
    text: [
      "Experiment om förtroendebrott visar att det spelar roll hur den som gjort fel svarar. Särskilt viktigt är om brottet gällde förmåga eller avsikt, och om personen tar på sig sin del eller förnekar den.",
      "Forskningen gäller mest förhandlingar och arbetsgivare. Att föra över den till vardagen mellan kollegor är ett antagande, och spelet bedömer därför handlingen, inte om relationen blir bra igen.",
    ],
    refs: ["60"],
    lasMer: [
      "Kim, P. H., Ferrin, D. L., Cooper, C. D. och Dirks, K. T. (2004). Removing the shadow of suspicion. Journal of Applied Psychology, 89(1), 104–118.",
    ],
  },
  kalla_trygghet: {
    id: "kalla_trygghet",
    kind: "kalla",
    title: "Psykologisk trygghet",
    text: [
      "I team där man tror att det går att säga ifrån utan att straffas lär man sig mer och delar mer information. Det är ett av de mest undersökta sambanden i forskningen om arbetsgrupper.",
      "Många har dessutom outtalade regler för när det är farligt att säga ifrån, till exempel att aldrig ifrågasätta någon inför hans eller hennes chef. En överenskommelse i förväg gör sådana regler synliga.",
    ],
    refs: ["22", "24"],
    lasMer: [
      "Frazier, M. L. m.fl. (2017). Psychological safety: A meta-analytic review and extension. Personnel Psychology, 70(1), 113–165.",
      "Detert, J. R. och Edmondson, A. C. (2011). Implicit voice theories. Academy of Management Journal, 54(3), 461–488.",
    ],
  },
  myt_7_38_55: {
    id: "myt_7_38_55",
    kind: "myt",
    title: "Myten om 7–38–55",
    text: [
      "Påståendet: bara 7 procent av det vi kommunicerar ligger i orden, 38 procent i tonfallet och 55 procent i kroppsspråket.",
      "Siffrorna kommer från två små experiment på 1960-talet, där deltagare skulle tolka känslor när ett enda ord och tonfallet sa emot varandra. Om vanliga samtal säger de ingenting.",
      "Mehrabian skriver själv att siffrorna inte gäller om den som talar inte uttrycker känslor eller attityder.",
      "Det som stämmer: när ord och tonfall säger olika litar vi ofta på tonfallet. I ett samtal om något som gått snett räknas därför både vad du säger och hur. Men orden avgör om den andra vet vad du tar ansvar för.",
    ],
    refs: ["T28"],
    citat: {
      text: "… these equations are not applicable.",
      upphov: "Albert Mehrabian",
      kalla: "Mehrabian, A. Silent Messages, beskrivning av boken på kaaj.com/psych/smorder.html",
      status: "verifierat",
    },
  },
  myt_kultur_frukost: {
    id: "myt_kultur_frukost",
    kind: "myt",
    title: "Åt Drucker strategin till frukost?",
    text: [
      "Påståendet: Peter Drucker sa att kulturen äter strategin till frukost.",
      "Ingen har hittat uttrycket i Druckers böcker, artiklar eller intervjuer. Det tidigaste belägget är från en branschtidning år 2000, och uttrycket spreds senare som ett slagord i företag.",
      "Poängen kan ändå vara riktig: en plan som går emot hur folk faktiskt arbetar har svårt att lyckas. Men den får inte stöd av att ett känt namn sägs ligga bakom.",
    ],
    refs: [],
    citat: {
      text: "Culture eats strategy for breakfast.",
      upphov: "Tillskrivs ofta Peter Drucker",
      kalla: "Quote Investigator, ”Culture Eats Strategy for Breakfast”, 2017",
      status: "felattribuerat",
    },
  },
  metod_prova_fore: {
    id: "metod_prova_fore",
    kind: "metod",
    title: "Varför fallet kommer före teorin",
    text: [
      "Spelet låter dig välja innan du får förklaringen. Det är medvetet. I en metaanalys av 53 studier gav problemlösning före undervisning i genomsnitt en måttligt bättre begreppsförståelse än teorin först, särskilt när upplägget var noga utformat.",
      "Stödet har gränser. Studierna gäller mest skolämnen, och för yngre elever och för allmänna färdigheter pekade resultaten åt andra hållet. Att det fungerar för ledarskap är en rimlig tillämpning, inte ett belagt resultat.",
      "Därför är ett misslyckande i en övning inte ett misslyckande i spelet. Det är en del av hur du lär dig.",
    ],
    refs: ["T06"],
  },
  metod_medaljer: {
    id: "metod_medaljer",
    kind: "metod",
    title: "Varför medaljerna inte gäller hur det gick",
    text: [
      "Medaljerna belönar sådant du gjort: läst en källa, prövat en annan väg, tagit ett sidouppdrag. Aldrig att berättelsen slutade lyckligt eller att ett val bedömdes som bra.",
      "Belöningar som man väntar sig och som hänger på prestation kan tränga undan lusten att göra saken för dess egen skull. Spelifiering hjälper lärandet när den stöder det, inte när den blir målet.",
    ],
    refs: ["T27", "T05"],
  },
  malkonflikt_skydda_synas: {
    id: "malkonflikt_skydda_synas",
    kind: "malkonflikt",
    title: "Skydda eller synas",
    text: [
      "Den som tagit skada av att stå ensam kan behöva skydd. Men den som alltid skyddas syns inte, och får inte heller visa att hon kan.",
      "Att ta upp fynd i någons namn ger trygghet nu och kostar synlighet sedan. Att låta personen ta upp dem själv ger synlighet, men kräver att du verkligen backar upp henne när det gäller.",
      "Det finns inget svar som tar bort konflikten. Det som går att bedöma är om du ser vad varje väg kostar, och om du håller det du lovar.",
    ],
    refs: ["22", "60"],
  },
  kalla_konkreta_planer: {
    id: "kalla_konkreta_planer",
    kind: "kalla",
    title: "Konkreta planer hålls oftare",
    text: [
      "Den som bestämmer när och var något ska göras gör det oftare än den som bara har bestämt sig för att göra det. Effekten är väl belagd i många metaanalyserade studier.",
      "Ett löfte med ett klockslag, som ”senast i kväll klockan 20”, är därför lättare att hålla än ”så fort jag kan”. Det är också lättare för den andra att veta om det hölls.",
    ],
    refs: ["75"],
    lasMer: [
      "Gollwitzer, P. M. och Sheeran, P. (2006). Implementation intentions and goal achievement: A meta-analysis of effects and processes. Advances in Experimental Social Psychology, 38, 69–119.",
    ],
  },
  malkonflikt_lojal: {
    id: "malkonflikt_lojal",
    kind: "malkonflikt",
    title: "Lojal mot beslutet eller ärlig om tvivlen",
    text: [
      "När du ska genomföra ett beslut som någon annan har fattat drar två rimliga mål åt olika håll. Den som ska följa beslutet behöver en tydlig bild av vad som gäller. Samtidigt litar folk mindre på den som döljer att den har frågor.",
      "Forskningen om rättvisa i organisationer visar att människor lättare accepterar ett beslut de inte gillar när de fått en förklaring, kunnat säga sin mening och blivit bemötta med respekt. Det talar för att ta dina frågor dit där de kan påverka, och att förklara beslutet så som det är.",
      "Men det finns en gräns. Ett beslut som skadar någon ska inte genomföras tyst. Var gränsen går kan bara du avgöra i stunden.",
    ],
    refs: ["30"],
    lasMer: [
      "Colquitt, J. A. m.fl. (2013). Justice at the millennium, a decade later: A meta-analytic test of social exchange and affect-based perspectives. Journal of Applied Psychology, 98(2), 199–236.",
    ],
  },
  malkonflikt_sjalvbestammande: {
    id: "malkonflikt_sjalvbestammande",
    kind: "malkonflikt",
    title: "Självbestämmande eller säkerhet",
    text: [
      "När en förälder blir äldre drar två goda mål åt olika håll: att han ska bestämma över sitt eget liv, och att han ska vara säker. Ju mer ni skyddar, desto mindre bestämmer han.",
      "Forskningen om självbestämmande visar att människor mår bättre och följer beslut bättre när de upplever att de själva har haft inflytande. Det talar för att låta den det gäller tala först, också när ni andra redan tror er veta svaret.",
      "Ingen äger det här problemet ensam. Varje person runt bordet har en del: den som bestämmer över sitt liv, de som oroar sig och de som kan ge hjälp. Det som går att göra väl är att se till att alla delar kommer fram.",
    ],
    refs: ["71"],
  },
  jamforelse_ratta_presentera: {
    id: "jamforelse_ratta_presentera",
    kind: "jamforelse",
    title: "Rätta i efterhand eller låta personen synas nästa gång",
    text: [
      "Att rätta vem som gjorde arbetet återställer historien: de som var där får veta vems det var. Det passar när personen vill ha erkännandet för det som redan hänt, eller när det är oklart vad hon vill.",
      "Att låta personen presentera nästa gång ger henne något hon själv gör. Det passar när hon har sagt att hon vill synas med sitt arbete, inte bli tackad för det.",
      "Villkoret som avgör är vad personen själv sa. Därför bedöms samma rättelse som visat när du inte visste, och som delvis visat när hon hade sagt att hon ville presentera.",
    ],
    refs: ["60"],
  },
  jamforelse_vanta_eskalera: {
    id: "jamforelse_vanta_eskalera",
    kind: "jamforelse",
    title: "Vänta, föra vidare eller omförhandla",
    text: [
      "Att vänta passar när det finns tid kvar före beslutet och den som såg felet vill kontrollera först. Att föra vidare passar när tiden inte räcker för en kontroll, eller när ett fel är svårt att ta tillbaka. Att omförhandla en tid passar när du inte kan hålla det du lovat men kan säga när du kan.",
      "Villkoren som avgör är hur lång tid som är kvar, om det som beslutas går att ändra efteråt och vad den som såg felet vill. Samma val kan vara klokt i ett läge och fel i ett annat.",
      "Forskningen om att säga ifrån visar att många väntar av rädsla snarare än av omdöme. Att kunna säga vilket villkor som gör att du väntar skiljer de två åt.",
    ],
    refs: ["22", "24"],
  },
  kalla_rutiner: {
    id: "kalla_rutiner",
    kind: "kalla",
    title: "Ändringar som faktiskt används",
    text: [
      "Forskningen om hur nya arbetssätt sprids visar att de tas upp lättare när de är enkla, går att pröva i liten skala och passar ihop med hur folk redan arbetar. Det stödet är brett men av varierande kvalitet.",
      "Att säga ifrån blir vanligare när det finns en känd, trygg väg att göra det, och när någon med mandat visar att det tas emot. En fast punkt på ett möte gör mer än en uppmaning i en riktlinje.",
      "Att bara rätta det senaste felet är enkelkretslärande. Att ändra det som gjorde att felet kom fram för sent är dubbelkretslärande. Det senare är begreppsligt, inte väl uppmätt, men det hjälper att se skillnaden.",
    ],
    refs: ["90", "22", "82"],
  },
  jamforelse_snabbt_forankrat: {
    id: "jamforelse_snabbt_forankrat",
    kind: "jamforelse",
    title: "Snabbt beslut eller förankrad ändring",
    text: [
      "Ett snabbt beslut från den som har mandat passar när det är bråttom, när risken är akut eller när ändringen är liten och lätt att ta tillbaka. Det kostar lite tid nu.",
      "En ändring som formas med dem som ska använda den passar när problemet återkommer och när det är de som ska följa rutinen i ett läge där ingen chef är på plats. Det kostar mer tid nu, men rutinen används oftare.",
      "Villkoren som avgör är hur akut det är och vem som ska bära rutinen i vardagen. En akut risk kan kräva båda: ett tillfälligt beslut i dag och en förankrad rutin sedan.",
    ],
    refs: ["90", "82"],
  },
  kalla_halla: {
    id: "kalla_halla",
    kind: "kalla",
    title: "När en förbättring glider",
    text: [
      "Konkreta planer för när och var något ska göras hålls oftare än allmänna föresatser. En uppföljning med ett datum är en sådan plan.",
      "Arbetssätt som passar hur folk redan arbetar, och som de har kunnat justera, tas upp lättare. Det talar för att justera en rutin som glider, inte bara upprepa den.",
      "Att förbättringar glider tillbaka när de vilar på en enda person, eller när nya medarbetare inte introduceras, är vanligt i förändringsarbete. Det är ett antagande i manuset: registret har ännu ingen post som mäter det.",
    ],
    refs: ["75", "90"],
  },
  jamforelse_skarpa_justera: {
    id: "jamforelse_skarpa_justera",
    kind: "jamforelse",
    title: "Skärpa kraven eller justera rutinen",
    text: [
      "Att skärpa kraven passar när alla känner till rutinen, har förutsättningar att följa den och ändå väljer bort den. Det kostar lite tid, men kan kosta förtroende om förutsättningarna saknas.",
      "Att justera rutinen passar när något har ändrats sedan den infördes: nya personer, andra tider, en person som slutat. Det kostar mer tid nu.",
      "Villkoret som avgör är varför den glider. Därför går det inte att välja innan man har frågat.",
    ],
    refs: ["82", "90"],
  },
  kalla_attribution: {
    id: "kalla_attribution",
    kind: "kalla",
    title: "Att förklara andras handlingar",
    text: [
      "När vi ser någon göra något förklarar vi det gärna med vem personen är eller vad den vill, och underskattar omständigheterna. Det kallas det fundamentala attributionsfelet, och det är ett av de mest undersökta tankefelen.",
      "Ett sätt att motverka det är att fråga sig hur samma handling hade sett ut om omständigheterna var andra, och att kontrollera den förklaring som går att kontrollera. I två experiment minskade ett enda träningsspel med återkoppling felet, med effekter kvar efter några månader.",
      "Också en vänlig förklaring, ”hon är nog överbelastad”, är ett antagande om varför. Den skyddar, men den kan styra lika mycket som en ovänlig.",
    ],
    refs: ["37", "T26", "34"],
    lasMer: [
      "Morewedge, C. K. m.fl. (2015). Debiasing decisions: Improved decision making with a single training intervention. Policy Insights from the Behavioral and Brain Sciences, 2(1), 129–140.",
    ],
  },
  kalla_fraga: {
    id: "kalla_fraga",
    kind: "kalla",
    title: "Den uppgift bara en person har",
    text: [
      "När en grupp ska fatta ett beslut pratar den helst om det alla redan vet. Det en enda person vet kommer sällan fram av sig själv, och allra minst när de andra verkar överens. Det är ett av de bäst belagda fynden om gruppbeslut.",
      "Den unika uppgiften finns ofta hos den som varit på plats, och den personen är inte alltid den som är närmast, säkrast eller högst i rang.",
      "I ett samtal byggs förståelse genom att man stämmer av: återger vad man hört och frågar om det som kan betyda två saker. Ett ord som ”nyckeln” kan betyda något helt annat för den som sa det.",
    ],
    refs: ["31", "41", "45"],
    lasMer: [
      "Lu, L., Yuan, Y. C. och McLeod, P. L. (2012). Twenty-five years of hidden profiles in group decision making: A meta-analysis. Personality and Social Psychology Review, 16(1), 54–75.",
    ],
  },
  kalla_mandat: {
    id: "kalla_mandat",
    kind: "kalla",
    title: "Beslut, kunskap och resurser",
    text: [
      "Rätten att besluta, kunskapen om hur något fungerar och resurserna som behövs ligger ofta hos olika personer. Den som har mest inflytande är inte alltid den som beslutar, och den som beslutar har inte alltid kunskapen.",
      "Otydliga roller hänger i metaanalyser ihop med sämre arbete och mer stress. Att veta vad som ligger i ens egen roll gör det lättare både att agera och att låta bli.",
      "Maktbaserna och beroendeteorin är begreppsramar, inga effektpåståenden. De ger ett språk för att se vem som behöver vad av vem.",
    ],
    refs: ["64", "11", "12"],
  },
  kalla_initiativ: {
    id: "kalla_initiativ",
    kind: "kalla",
    title: "Ett initiativ som går att ta ställning till",
    text: [
      "Personligt initiativ hänger i stora metaanalyser ihop med prestation, utöver personlighet. Ett initiativ gör nytta när det leder till handling, och det gör det oftare när det är avgränsat: vad, hur länge, vem och när man ser om det hjälpte.",
      "Forskningen om hur frågor förs uppåt visar att det spelar roll hur en fråga paketeras och till vem den går. Den som beslutar behöver kunna säga ja, nej eller ändra.",
      "Det initiativ som är roligast är inte alltid det som behövs. Underlaget, inte känslan, visar oftast var gruppen förlorar.",
    ],
    refs: ["T20", "T21", "20"],
  },
  kalla_aterkoppling: {
    id: "kalla_aterkoppling",
    kind: "kalla",
    title: "Återkoppling som hjälper",
    text: [
      "En stor metaanalys visade att återkoppling i genomsnitt förbättrar prestationen, men att den i drygt en tredjedel av fallen gör den sämre. Den hjälper mer när den riktas mot uppgiften än mot personen.",
      "Att beskriva vad någon gjorde och vad det ledde till ger något att ändra. Ett omdöme om personen ger något att försvara.",
      "Den som rättas inför andra försvarar ofta sitt ansikte i stället för att lyssna. Ett enskilt samtal först gör det lättare att svara ärligt.",
    ],
    refs: ["T01", "29", "37"],
  },
  kalla_overenskommelse: {
    id: "kalla_overenskommelse",
    kind: "kalla",
    title: "När alla vet, gör ingen något",
    text: [
      "När många känner till ett problem tar var och en mindre ansvar för det. Det är ett av de bäst belagda fynden i socialpsykologin, även om det mest är studerat i nödsituationer.",
      "En överenskommelse som håller har en namngiven ägare, en tid då man ser om den blev gjord och en gemensam bild av vad som bestämts.",
      "Ett ”ja” i slutet av ett möte kan betyda olika saker för olika personer. Att säga tillbaka vad man tror har bestämts gör skillnaden synlig medan den går att rätta.",
    ],
    refs: ["28", "41", "42"],
  },
  kalla_paverka: {
    id: "kalla_paverka",
    kind: "kalla",
    title: "Att påverka någon som inte måste",
    text: [
      "Metaanalyser av påverkanstaktiker visar att sakliga argument och samråd hänger ihop med bättre utfall än påtryckning och att gå över huvudet.",
      "När människor känner att deras frihet att välja hotas gör de ofta motstånd, också mot förslag de annars hade gått med på. Det kallas reaktans.",
      "Ett förslag som tar hänsyn till det den andra oroar sig för har oftare en chans. Att lämna verkligt utrymme att säga nej gör ett ja mer värt.",
    ],
    refs: ["17", "18", "19"],
  },
  kalla_gruppbeslut: {
    id: "kalla_gruppbeslut",
    kind: "kalla",
    title: "Det som inte sägs på mötet",
    text: [
      "Grupper pratar helst om det alla redan vet. Det en enda person vet kommer sällan fram av sig själv, och minst av allt när någon med status redan tagit ställning.",
      "Tystnad i ett möte betyder sällan medhåll. Ofta tror var och en att de andra håller med, och ingen vill vara den som säger emot. Det kallas pluralistisk ignorans.",
      "En fråga riktad till den som vet, och särskilt till den med lägst status, gör mer än en öppen fråga till alla. Efteråt behöver alla veta vad som beslutats, och av vem.",
    ],
    refs: ["31", "27", "22"],
  },
  kalla_malkonflikt: {
    id: "kalla_malkonflikt",
    kind: "kalla",
    title: "När två goda mål krockar",
    text: [
      "Två rimliga mål går ofta inte att nå fullt ut samtidigt. Att låtsas att de gör det flyttar bara kostnaden till någon som inte är i rummet.",
      "Beslut fattas alltid med begränsad tid och information. Det går ändå att ta reda på vem som bär kostnaden för varje val, innan man väljer.",
      "Hur rättvist ett beslut upplevs beror inte bara på utfallet, utan också på om skälen och det som prioriteras bort sägs öppet till dem som berörs.",
    ],
    refs: ["53", "30", "33"],
  },
  kalla_eskalera: {
    id: "kalla_eskalera",
    kind: "kalla",
    title: "Var mandatet tar slut",
    text: [
      "Tydliga roller hänger i metaanalyser ihop med bättre arbete och mindre stress. Att veta var ens eget mandat tar slut gör det lättare att säga nej utan att det blir personligt.",
      "Att någon med högre status tar ansvaret ändrar inte vems beslut det är. Den formella vägen finns ofta just för de lägen där det är bråttom och någon har ett gott skäl.",
      "En gräns håller bättre när den kommer med ett alternativ: vem som kan avgöra, hur och när.",
    ],
    refs: ["64", "84", "20"],
  },
  kalla_samordna: {
    id: "kalla_samordna",
    kind: "kalla",
    title: "Skarven mellan grupper",
    text: [
      "Många fel uppstår inte i någon grupp utan mellan två. Varje grupp kan göra sitt bästa och ändå flytta problemet till nästa.",
      "Team som arbetar över sina gränser presterar bättre, och samordning vilar på relationer mellan dem som gör jobbet. Den som har kunskapen om skarven är inte alltid den som har den formella rollen.",
      "En överlämning håller när det är klart vad som lämnas, till vem, när, och när den som tar emot har kvitterat. I vården minskade strukturerade överlämningar fel och skador.",
    ],
    refs: ["T23", "T24", "48"],
  },
  kalla_fordela: {
    id: "kalla_fordela",
    kind: "kalla",
    title: "Att låta någon annan leda",
    text: [
      "Delat ledarskap, där den som har kunskapen eller mandatet leder sin del, hänger i metaanalyser ihop med teamets prestation.",
      "Vem som bör leda beror på läget: när det finns tid och lite att förlora kan någon annan få leda och lära sig; när ett avtal ska slutas i morgon avgör mandatet.",
      "Att lämna över på riktigt är att ge beslut, resurser och stöd, och att stå bakom den som leder när det blir svårt. Tilltro till den egna förmågan växer av att lyckas med något svårt, inte av att bli räddad.",
    ],
    refs: ["2", "72", "93"],
  },
  jamforelse_person_lage: {
    id: "jamforelse_person_lage",
    kind: "jamforelse",
    title: "Personen eller läget",
    text: [
      "Att förklara med personen, ”hon har tappat intresset”, går fort och känns sant. Det passar när samma sak har hänt många gånger i olika lägen och inget annat förklarar det.",
      "Att förklara med läget, ett lås, ett datum, en app, kräver att man kontrollerar. Det passar när något i omständigheterna kan ha ändrats.",
      "Villkoret som avgör är om det finns något som går att kontrollera. Finns det, är det där man börjar.",
    ],
    refs: ["37", "T26"],
  },
  jamforelse_fraga_vem: {
    id: "jamforelse_fraga_vem",
    kind: "jamforelse",
    title: "Den som vet mest eller den som var där",
    text: [
      "Att fråga den som har mest erfarenhet ger en helhetsbild. Det passar när frågan gäller hur saker brukar gå till.",
      "Att fråga den som var där ger det som inte står någonstans. Det passar när frågan gäller vad som hände en viss gång.",
      "Villkoret som avgör är vad frågan gäller. Den som var där är ofta ny eller tyst, och svarar sällan om ingen frågar just hen.",
    ],
    refs: ["31", "41"],
  },
  jamforelse_eget_annans: {
    id: "jamforelse_eget_annans",
    kind: "jamforelse",
    title: "Mitt beslut eller någon annans",
    text: [
      "Att agera direkt passar när regeln gör saken till ens egen, till exempel ett byte mellan två med samma behörighet.",
      "Att gå till den som beslutar passar när regeln säger att någon annan avgör, även om det är bråttom och någon med status erbjuder sig.",
      "Villkoret som avgör är vad regeln säger om just det här fallet. Samma fråga kan vara ens egen en dag och någon annans nästa.",
    ],
    refs: ["64", "11"],
  },
  jamforelse_roligt_behov: {
    id: "jamforelse_roligt_behov",
    kind: "jamforelse",
    title: "Det roliga initiativet eller det som behövs",
    text: [
      "Ett initiativ man brinner för har energi och blir ofta genomfört. Det passar när det också svarar mot det gruppen behöver.",
      "Ett initiativ som underlaget pekar på är ofta tråkigare och mindre. Det passar när det finns siffror som visar var det kostar.",
      "Villkoret som avgör är vad underlaget visar. Är det tyst, kan det roliga vara rätt; visar det något annat, väger det tyngre.",
    ],
    refs: ["T20", "20"],
  },
  jamforelse_oppet_enskilt: {
    id: "jamforelse_oppet_enskilt",
    kind: "jamforelse",
    title: "Inför alla eller mellan fyra ögon",
    text: [
      "Att ta upp något inför gruppen passar när det gäller hela gruppen, eller när personen redan fått säga sitt och det upprepas.",
      "Att ta det enskilt först passar när det gäller en person och hen inte har fått säga något. Det ger utrymme att svara ärligt.",
      "Villkoret som avgör är om personen har fått säga sitt, och vem det gäller.",
    ],
    refs: ["T01", "29"],
  },
  jamforelse_ja_samma: {
    id: "jamforelse_ja_samma",
    kind: "jamforelse",
    title: "Ett ja eller samma bild",
    text: [
      "Att avsluta på ett ja sparar tid. Det passar när beslutet är enkelt och inte kan förstås på två sätt.",
      "Att säga tillbaka vad som bestämts kostar en minut. Det passar när ett ord kan betyda olika saker för olika personer.",
      "Villkoret som avgör är om någon har sagt något som kan förstås på två sätt. Då är frågan ”är alla med?” inte nog.",
    ],
    refs: ["28", "41"],
  },
  jamforelse_samrad_tryck: {
    id: "jamforelse_samrad_tryck",
    kind: "jamforelse",
    title: "Samråd eller beslut ovanifrån",
    text: [
      "Att låta någon med makt bestämma går fort och ger ett ja. Det passar när det är akut och det inte finns tid att fråga.",
      "Att fråga kollegan först och forma förslaget efter hens villkor tar längre tid. Det passar när kollegan ska göra något frivilligt, och när det finns tid.",
      "Villkoret som avgör är tiden och om kollegan har fått frågan. Ett ja som inte fick vara ett nej håller sämre.",
    ],
    refs: ["17", "18"],
  },
  jamforelse_tystnad_medhall: {
    id: "jamforelse_tystnad_medhall",
    kind: "jamforelse",
    title: "Tystnad eller medhåll",
    text: [
      "Att gå vidare när ingen säger emot passar när alla har sagt sitt och det inte finns tecken på tvivel.",
      "Att fråga den tysta direkt passar när någon har en egen bit av underlaget och den med mest status redan har bestämt sig.",
      "Villkoret som avgör är vem som är tyst och vad hen vet. Tystnad från den med lägst status är sällan medhåll.",
    ],
    refs: ["27", "31"],
  },
  jamforelse_alla_avvagning: {
    id: "jamforelse_alla_avvagning",
    kind: "jamforelse",
    title: "Lite till alla eller en tydlig avvägning",
    text: [
      "Att dela lika passar när det som delas räcker till något för alla.",
      "Att prioritera och säga vad som väljs bort passar när en lika delning gör att det inte räcker för någon.",
      "Villkoret som avgör är om det räcker. Och vem som inte är i rummet: kostnaden hamnar ofta där.",
    ],
    refs: ["30", "53"],
  },
  jamforelse_undantag_vag: {
    id: "jamforelse_undantag_vag",
    kind: "jamforelse",
    title: "Undantaget eller vägen",
    text: [
      "Att göra ett litet undantag passar när det ligger inom ens eget mandat och inte påverkar andra.",
      "Att peka på den formella vägen passar när beslutet är någon annans, även när den som ber har status och ett gott skäl.",
      "Villkoret som avgör är vems beslut det är. En gräns håller bättre med ett alternativ.",
    ],
    refs: ["64", "25"],
  },
  jamforelse_formell_informell: {
    id: "jamforelse_formell_informell",
    kind: "jamforelse",
    title: "Den formella vägen eller den som vet",
    text: [
      "Att gå via den formella samordnaren passar när hen har kunskapen om skarven och uppgiften att ta emot.",
      "Att gå via någon informell passar när den formella rollen är ny eller saknar kunskapen, och den informella kan ta dig dit.",
      "Villkoret som avgör är var kunskapen finns, inte var rollen finns.",
    ],
    refs: ["48", "T23"],
  },
  jamforelse_leda_lata: {
    id: "jamforelse_leda_lata",
    kind: "jamforelse",
    title: "Leda själv eller låta någon annan",
    text: [
      "Att leda själv passar när det är bråttom, insatsen är hög och bara du har mandatet.",
      "Att låta någon annan leda passar när hen kan mer, det finns tid och lite att förlora. Då kan hen också lära sig.",
      "Villkoret som avgör är tiden, insatsen och mandatet. Kunskap räcker när det finns tid att göra misstag.",
    ],
    refs: ["2", "72"],
  },
};

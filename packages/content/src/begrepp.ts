// Begreppsbanken: de ord spelet använder, med förklaring, exempel ur fallen, varför det spelar roll, en fråga
// att tänka vidare på och kopplingar till forskningsregistret. Den korta förklaringen är densamma som i
// ordlistan (visas när man håller över ett ord). Poster i `poster` är id:n i forskningsregistret; kopplingen
// säger att begreppet hör hemma där, inte att posten bevisar något mer än vad dess klass tillåter.
import { ordlista } from "./ordlista.ts";

export type BegreppKategori =
  | "Leda utan mandat"
  | "Säga ifrån"
  | "Förtroende och relationer"
  | "Rutiner och förbättring"
  | "Beslut och osäkerhet"
  | "Lärande och bedömning"
  | "Spelets delar";

export interface Begrepp {
  id: string;
  term: string;
  kategori: BegreppKategori;
  /** En mening. Samma som ordlistan när ordet finns där. */
  kort: string;
  forklaring: string;
  exempel: string;
  varfor: string;
  /** En fråga att ta med sig, inte en kontrollfråga. */
  fraga: string;
  relaterat: string[];
  poster: string[];
}

export const BEGREPP_KATEGORIER: BegreppKategori[] = [
  "Leda utan mandat",
  "Säga ifrån",
  "Förtroende och relationer",
  "Rutiner och förbättring",
  "Beslut och osäkerhet",
  "Lärande och bedömning",
  "Spelets delar",
];

type Rad = Omit<Begrepp, "kort"> & { kort?: string };

const rader: Rad[] = [
  // ——— Leda utan mandat
  {
    id: "mandat",
    term: "Mandat",
    kategori: "Leda utan mandat",
    forklaring:
      "Mandat är rätten att fatta ett visst beslut. I vardagen ligger det sällan hos den som först ser problemet. Att leda utan mandat börjar därför med att ta reda på vem som kan ändra beslutet, och se till att den personen får veta det som behövs i tid. Kriteriet handlar också om att ge de andra en tydlig roll: vem kontrollerar, vem berättar, vem beslutar.",
    exempel:
      "I Leveransen på fredag äger Lin beslutet om utskicket. Samira har sett felet och Erik har källdatan, men ingen av dem kan stoppa rapporten. Att gå till Lin, med Samira och Erik i var sin roll, är att visa kriteriet.",
    varfor:
      "Den som vet går ofta till den som är närmast eller trevligast, inte till den som kan ändra något. Då dör frågan på vägen, eller kommer fram när det är för sent.",
    fraga: "Vem kan ändra beslutet i den fråga du bär på just nu, och vet den personen om den?",
    relaterat: ["paverkan-utan-mandat", "eskalera", "issue-selling", "tid-och-osakerhet"],
    poster: ["11", "12", "17", "20"],
  },
  {
    id: "paverkan-utan-mandat",
    term: "Påverkan utan mandat",
    kategori: "Leda utan mandat",
    kort: "Att få något gjort genom andra när man inte kan bestämma: med skäl, förtroende och rätt person i rätt tid.",
    forklaring:
      "Den som saknar formell makt har ändå källor till inflytande: kunskap, relationer, trovärdighet och förmågan att formulera ett problem så att andra vill lösa det. Forskning om påverkansstrategier visar att rationella skäl och samråd oftare ger engagemang än påtryckning. Påverkan utan mandat är inte manipulation; den är öppen med vad man vill och varför.",
    exempel:
      "När du skriver till Lin i första kapitlet väljer du vad du säger om läget, vem som har sett det och vad du ber om. Ett kort, sakligt besked med en tydlig begäran påverkar mer än en vag oro.",
    varfor:
      "De flesta som leder i vardagen gör det utan chefstitel. Den som bara väntar på mandat lämnar de viktigaste besluten åt slumpen.",
    fraga: "Vilken av dina källor till inflytande använder du minst: kunskap, relationer eller timing?",
    relaterat: ["mandat", "issue-selling", "forankring"],
    poster: ["17", "11", "13", "18"],
  },
  {
    id: "issue-selling",
    term: "Att lyfta en fråga",
    kategori: "Leda utan mandat",
    kort: "Att få beslutsfattare att uppmärksamma en fråga: vad man säger, till vem, när och tillsammans med vem.",
    forklaring:
      "Forskningen kallar det issue selling. Den som lyfter en fråga avgör hur den ramas in, om den tas upp ensam eller med andra, i ett möte eller enskilt, och hur nära ett beslut den ligger. Frågor som kopplas till något beslutsfattaren redan bryr sig om, och som kommer med ett förslag, får oftare gehör.",
    exempel:
      "Samira har sett att oktobersiffrorna är fel. Om du lyfter det som ”Samira tycker att det är fel” på ett öppet möte blir det hennes sak. Om du säger ”Vi har sett en avvikelse som kan ändra slutsatsen, Erik kan kontrollera på tjugo minuter” blir det gruppens fråga.",
    varfor:
      "Samma iakttagelse kan få helt olika följder beroende på hur den lyfts. Formen är inte kosmetik, den avgör om frågan överlever.",
    fraga: "När du senast lyfte något som inte togs emot, vad i formen hade du kunnat ändra?",
    relaterat: ["mandat", "exponering", "tid-och-osakerhet"],
    poster: ["20", "21", "17"],
  },
  {
    id: "eskalera",
    term: "Eskalera",
    kategori: "Leda utan mandat",
    kort: "Att föra en fråga uppåt eller vidare när den inte kan lösas där den är, utan att det blir ett angrepp.",
    forklaring:
      "Att eskalera är att flytta en fråga till den som har mandat, när den inte går att lösa på din nivå. Det är ett ansvarsfullt steg, inte ett svek, om det görs öppet: de berörda vet om det, och det som förs vidare är sakfrågan, inte en person.",
    exempel:
      "I flera fall kommer du till en punkt där det inte räcker att prata med kollegan. Att säga ”Jag tar upp det här med Lin i dag, vill du vara med?” är något annat än att gå bakom någons rygg.",
    varfor:
      "Den som aldrig eskalerar bär risker ensam. Den som eskalerar för tidigt eller i smyg skadar förtroendet.",
    fraga: "Vad skulle de berörda behöva höra från dig innan du för deras fråga vidare?",
    relaterat: ["mandat", "forankring", "fortroende"],
    poster: ["21", "51", "30"],
  },
  {
    id: "informellt-ledarskap",
    term: "Informellt ledarskap",
    kategori: "Leda utan mandat",
    kort: "Ledarskap som utövas av den som inte har chefsroll: genom initiativ, samordning och förtroende.",
    forklaring:
      "Ledarskap kan ses som funktioner som någon i gruppen behöver fylla, inte som en titel. Forskning om delat ledarskap visar att team där flera tar ledarfunktioner ofta presterar bättre. Informellt ledarskap syns i små handlingar: att samla det som är känt, föreslå nästa steg och följa upp.",
    exempel:
      "Du är samordnare, inte chef. Ändå är det du som kan se till att Samiras iakttagelse, Eriks kunskap och Lins beslut möts innan klockan tre.",
    varfor:
      "De flesta som tränar i spelet har ingen chefstitel. Att se sitt ledarskap som funktioner gör det möjligt att öva på det.",
    fraga: "Vilken ledarfunktion fyller du redan i din grupp, utan att någon bett dig?",
    relaterat: ["paverkan-utan-mandat", "mandat"],
    poster: ["1", "2", "3", "T20"],
  },

  // ——— Säga ifrån
  {
    id: "psykologisk-trygghet",
    term: "Psykologisk trygghet",
    kategori: "Säga ifrån",
    kort: "En delad tro i gruppen att man kan fråga, säga emot och erkänna misstag utan att straffas för det.",
    forklaring:
      "Begreppet kommer från Amy Edmondsons forskning om team. Det handlar inte om att vara snäll eller att slippa obekväma samtal, utan om att risken med att säga något upplevs som rimlig. Trygghet är en egenskap hos gruppen, och den byggs eller rivs i små ögonblick: hur första invändningen tas emot, vem som pekas ut, vad som händer efteråt.",
    exempel:
      "När Erik säger ”Samira tycker att siffrorna är fel” inför alla blir Samira exponerad. Hur du och Lin svarar i nästa minut avgör om hon säger något nästa gång.",
    varfor:
      "Team med hög trygghet lär sig mer av misstag och fångar fel tidigare. Tystnad kostar sällan något synligt i stunden, men mycket över tid.",
    fraga: "Hur togs den senaste invändningen emot i din grupp, och vad lärde det alla?",
    relaterat: ["tystnad", "exponering", "ansvarsspridning"],
    poster: ["22", "23", "24", "21"],
  },
  {
    id: "tystnad",
    term: "Tystnad",
    kategori: "Säga ifrån",
    kort: "Att låta bli att säga något man vet eller tycker, fast det hade spelat roll.",
    forklaring:
      "Medarbetare håller ofta inne med iakttagelser av rädsla för följderna, för att de tror att det inte är någon idé, eller för att alla andra också tiger. Tystnad är sällan ett personlighetsdrag. Den följer av hur tidigare försök togs emot och av oskrivna regler om vem som får säga vad.",
    exempel:
      "I Samira har blivit tyst slutar en ny medarbetare att säga ifrån efter att ha blivit utpekad. Fallet handlar om att se tystnaden som en följd, inte som ett val hon gjort.",
    varfor:
      "Det man inte får höra kan man inte agera på. En ledare som vill veta måste göra det billigt att berätta.",
    fraga: "Vad har du själv låtit bli att säga den senaste månaden, och varför?",
    relaterat: ["psykologisk-trygghet", "pluralistisk-ignorans", "exponering"],
    poster: ["21", "26", "24", "25"],
  },
  {
    id: "exponering",
    term: "Exponering",
    kategori: "Säga ifrån",
    forklaring:
      "Kriteriet handlar om den som har sagt ifrån. När en fråga förs vidare kan den som väckte den hamna i rampljuset, med sitt namn kopplat till ett problem. Att visa kriteriet är att dela det som behövs, och med skäl välja om den personen nämns, är med eller får vara anonym. Ibland är det rätt att stå bredvid, ibland att ta det själv.",
    exempel:
      "Du kan skriva ”Samira har sett det” eller ”Vi i gruppen har sett det”. Det första ger henne äran men också risken. Det andra skyddar henne men kan ta ifrån henne erkännandet. Kriteriet bedömer att du valde med skäl, utifrån vad du visste.",
    varfor:
      "Den som blir utpekad efter att ha sagt ifrån slutar ofta att säga ifrån. Den som aldrig får erkännande gör det också.",
    fraga: "Vem i din grupp har sagt något obekvämt nyligen, och hur blev det för henne eller honom?",
    relaterat: ["psykologisk-trygghet", "tystnad", "issue-selling"],
    poster: ["21", "22", "29"],
  },
  {
    id: "tid-och-osakerhet",
    term: "Tid och osäkerhet",
    kategori: "Säga ifrån",
    forklaring:
      "Kriteriet har två delar. Den första är tidpunkten: att säga till medan det fortfarande finns handlingsutrymme, inte när beslutet redan är fattat. Den andra är ärligheten om vad man vet: att skilja på det som är bekräftat, det som är troligt och det som behöver kontrolleras.",
    exempel:
      "”Vi vet inte än. Kan du vänta till 15.30, så kontrollerar Erik och Samira mot källdatan?” är kort, i tid och säger vad som är okänt. ”Det är säkert inget” och ”Allt är fel” säger båda mer än du vet.",
    varfor:
      "Den som väntar tills hon är säker kommer ofta för sent. Den som överdriver för att bli hörd förlorar trovärdighet när det visar sig vara mindre.",
    fraga: "Hur säger du ”jag vet inte än” på ett sätt som ändå leder till handling?",
    relaterat: ["mandat", "gemensam-forstaelse", "meningsskapande"],
    poster: ["41", "34", "21"],
  },
  {
    id: "ansvarsspridning",
    term: "Ansvarsspridning",
    kategori: "Säga ifrån",
    kort: "Ju fler som ser ett problem, desto lättare tror var och en att någon annan tar det.",
    forklaring:
      "Klassiska experiment visar att människor ingriper mer sällan när fler är närvarande. Ansvaret känns delat, och var och en räknar med att någon annan redan gjort något. På en arbetsplats syns det när alla har sett felet i listan men ingen har sagt något till den som äger den.",
    exempel:
      "I Den tomma listan undrar en ny chef varför listan för avvikelser nästan är tom. Alla vet att den finns. Fallet prövar om du tar reda på varför och vem som håller i den, i stället för att påminna alla.",
    varfor:
      "Det är inte bristande vilja utan en förutsägbar effekt av att vara många. Den går att motverka med tydliga roller och en enkel fråga: vem gör vad nu?",
    fraga: "Vilket problem på din arbetsplats ser alla, men ingen äger?",
    relaterat: ["pluralistisk-ignorans", "agarskap", "delat-problem"],
    poster: ["28", "27"],
  },
  {
    id: "pluralistisk-ignorans",
    term: "Pluralistisk ignorans",
    kategori: "Säga ifrån",
    kort: "När alla tvivlar i tysthet men tror att de andra är övertygade, och därför tiger.",
    forklaring:
      "Var och en läser de andras tystnad som samtycke. Resultatet blir en norm som nästan ingen egentligen står bakom. Den bryts ofta av att en person säger det högt, varefter flera visar sig ha tänkt samma sak.",
    exempel:
      "När chefen frågar om någon har något och det blir tyst, betyder det inte att alla är nöjda. En fast fråga på måndagsmötet och en lista där man kan skriva även om man är osäker gör det lättare att bryta tystnaden.",
    varfor:
      "Den som ser mönstret kan ställa frågor som gör det lättare för andra att säga vad de faktiskt tycker.",
    fraga: "När tolkade du senast tystnad som samtycke?",
    relaterat: ["tystnad", "ansvarsspridning"],
    poster: ["27", "32"],
  },

  // ——— Förtroende och relationer
  {
    id: "fortroende",
    term: "Förtroende",
    kategori: "Förtroende och relationer",
    kort: "Viljan att göra sig beroende av någon annan, byggd på tilltro till förmåga, välvilja och hederlighet.",
    forklaring:
      "En ofta använd modell delar upp det andra bedömer hos dig i tre delar: förmåga (kan du det här?), välvilja (vill du mig väl?) och integritet (håller du det du säger?). Förtroende byggs långsamt genom upprepade erfarenheter och kan skadas snabbt. I spelet syns förtroendet i hur personerna svarar och vad de berättar.",
    exempel:
      "Om Erik efter avstämningen tvivlar på din välvilja, men inte på din förmåga, kan det märkas i att han svarar kortare och berättar mindre.",
    varfor: "Utan förtroende fungerar ingen påverkan utan mandat. Med det räcker ofta ett kort meddelande.",
    fraga:
      "Vilken av de tre delarna, förmåga, välvilja eller integritet, tror du att din grupp skulle tveka mest om?",
    relaterat: ["fortroendereparation", "halla", "vandning"],
    poster: ["51", "52", "6"],
  },
  {
    id: "fortroendereparation",
    term: "Förtroendereparation",
    kategori: "Förtroende och relationer",
    kort: "Att återuppbygga förtroende efter att ha brustit: erkänna, lyssna och visa förändring över tid.",
    forklaring:
      "Forskningen skiljer på brott som handlar om förmåga och brott som handlar om integritet. En ursäkt hjälper ofta när det gällde förmåga, men vid integritetsbrott väger handlingar efteråt tyngre än ord. Reparation är en process, inte ett samtal: den andra behöver se att det som lovas faktiskt händer.",
    exempel:
      "I Återringningen lovade du en kund att ringa tillbaka om ett fakturafel före fredag, och ringde inte. Spelet bedömer om du säger vad du gjorde (ansvar), låter den andra berätta vad det ledde till (lyssna) och föreslår något som går att hålla (hålla).",
    varfor: "Alla bryter löften ibland. Det som avgör relationen är vad som händer sedan.",
    fraga: "Vem är du skyldig ett samtal, och vad skulle det första du säger vara?",
    relaterat: ["ansvar", "lyssna", "halla", "fortroende"],
    poster: ["60", "51", "52"],
  },
  {
    id: "ansvar",
    term: "Ansvar",
    kategori: "Förtroende och relationer",
    forklaring:
      "Kriteriet handlar om att namnge den egna handlingen konkret: ”jag ringde inte i fredags”, inte ”det blev lite rörigt”. Förklaringar kan komma senare, men om de kommer först låter de som bortförklaringar. Det handlar inte om att ta på sig allt, bara det som var ditt.",
    exempel:
      "”Jag lovade att ringa i fredags och gjorde det inte” räcker som första mening. ”Det var en tung vecka för alla” gör att den andra måste ta hand om dig.",
    varfor:
      "Ett konkret erkännande gör det möjligt för den andra att släppa försvaret och prata om följderna.",
    fraga: "Hur låter din vanligaste bortförklaring, och vad skulle du säga i stället?",
    relaterat: ["lyssna", "halla", "fortroendereparation"],
    poster: ["60", "29"],
  },
  {
    id: "lyssna",
    term: "Lyssna",
    kategori: "Förtroende och relationer",
    forklaring:
      "Kriteriet handlar om att ge den andra utrymme att beskriva vad din handling ledde till, innan du föreslår en lösning. Det är svårare än det låter: när man skäms vill man gärna gå direkt till hur det ska bli bättre.",
    exempel:
      "Att fråga ”Vad blev det för dig när jag inte hörde av mig?” och sedan vänta, i stället för att genast lova något nytt.",
    varfor:
      "Den som får berätta känner sig sedd, och du får veta vad som faktiskt behöver lagas. Det är sällan det du trodde.",
    fraga: "När lät du senast någon tala klart innan du svarade med en lösning?",
    relaterat: ["ansvar", "halla", "fortroendereparation"],
    poster: ["60", "30"],
  },
  {
    id: "halla",
    term: "Hålla",
    kategori: "Förtroende och relationer",
    forklaring:
      "Kriteriet har två delar: att det man föreslår går att genomföra, och att man sedan håller det. Ett litet löfte med en tid väger tyngre än ett stort löfte utan. I spelet följs löftena över tid, och det märks om de hålls.",
    exempel:
      "”Jag ringer dig på torsdag klockan fyra” är ett löfte som går att hålla och kontrollera. ”Jag ska bli bättre på att höra av mig” är det inte.",
    varfor:
      "Förtroende byggs av hållna löften, inte av goda avsikter. Den som lovar mindre och håller allt blir trodd.",
    fraga: "Vilket löfte har du gett den här veckan som saknar en tid?",
    relaterat: ["lofte", "ansvar", "fortroende"],
    poster: ["60", "51", "75"],
  },
  {
    id: "lofte",
    term: "Löfte och åtagande",
    kategori: "Förtroende och relationer",
    kort: "Något du sagt att du ska göra, till någon, före en viss tid. Spelet håller räkningen.",
    forklaring:
      "När du lovar något i ett fall hamnar det bland dina åtaganden i marginalen, med vem det gäller och när det ska vara gjort. Löften som hålls bygger förtroende; löften som glöms kommer tillbaka, ofta i ett senare kapitel.",
    exempel:
      "Om du lovar Lin ett förslag till fredag står det i marginalen tills det är gjort. I ett senare fall kan någon påminna dig om ett löfte du gav långt tidigare.",
    varfor:
      "Det är lätt att glömma vad man lovat, men inte vad man blivit lovad. Spelet gör löftena synliga så att du kan öva på att hålla dem.",
    fraga: "Vem väntar på något från dig just nu?",
    relaterat: ["halla", "fortroende"],
    poster: ["51", "75"],
  },
  {
    id: "vandning",
    term: "Vändning",
    kategori: "Förtroende och relationer",
    forklaring:
      "En vändning är ett ögonblick då en relation ändrades tydligt: förtroendet steg eller sjönk mycket på en gång, eller bytte riktning. Vändningarna visas på personens sida och i Ex libris, så att du kan gå tillbaka till valet som ledde dit.",
    exempel:
      "Om Samira efter mötet går från ansträngd till stabil syns det som en vändning, kopplad till det du gjorde.",
    varfor:
      "Relationer ändras sällan jämnt. Att se vilka val som vände något hjälper dig att förstå vad som väger tungt för olika personer.",
    fraga: "Vilket ögonblick vände en relation du har på jobbet, åt något håll?",
    relaterat: ["fortroende", "fortroendereparation"],
    poster: ["52", "51"],
  },

  // ——— Rutiner och förbättring
  {
    id: "monster",
    term: "Mönster",
    kategori: "Rutiner och förbättring",
    kort: "Att ta reda på om något hänt förut innan man ändrar en rutin.",
    forklaring:
      "Kriteriet frågar om du undersökte om problemet var en engångshändelse eller ett mönster. En regel som skrivs efter senaste felet löser ofta just det felet, men inte orsaken till att folk väntade med att säga något.",
    exempel:
      "I Rutinen för avvikelser kan du gå igenom halvårets leveranser, fråga Samira eller skriva en regel direkt. Genomgången visar att det hänt tre gånger, och att någon sett felet varje gång.",
    varfor:
      "Utan mönstret blir förbättringar gissningar. Med det kan man se vad som faktiskt behöver ändras.",
    fraga: "Vilket problem har ni ”löst” flera gånger utan att det försvunnit?",
    relaterat: ["orsak", "dubbelkretslarande", "forankring"],
    poster: ["82", "89", "34"],
  },
  {
    id: "forankring",
    term: "Förankring",
    kategori: "Rutiner och förbättring",
    kort: "Att de som ska använda en rutin är med och formar den, och att den som beslutar ser den i tid.",
    forklaring:
      "Förankring är mer än information. En rutin som skickas ut på remiss får synpunkter, men sällan engagemang; en rutin som formas av dem som ska använda den passar hur arbetet faktiskt görs. Förankring kostar tid i början och sparar tid sedan.",
    exempel:
      "Att bjuda in Samira, Erik och Nils från kvällsskiftet kostar två timmar och lite av Eriks tålamod. Att skicka ett färdigt förslag till alla kostar en timme, men ingen formar det.",
    varfor: "Rutiner som ingen känner igen sig i följs inte, hur väl de än är skrivna.",
    fraga: "Vem saknas när ni bestämmer hur saker ska göras, och märks det sedan?",
    relaterat: ["hallbarhet", "agarskap", "monster"],
    poster: ["83", "90", "30"],
  },
  {
    id: "hallbarhet",
    term: "Hållbarhet",
    kategori: "Rutiner och förbättring",
    kort: "Att en rutin går att följa en vanlig dag, också för den som inte var med när den bestämdes.",
    forklaring:
      "En hållbar rutin är kort, passar hur gruppen redan arbetar och har en inbyggd uppföljning. Den når också dem som jobbar andra tider eller missar mötet. Tolv fält i ett formulär låter grundligt, men fylls sällan i.",
    exempel:
      "En fast fråga på måndagsmötet, en delad lista där man kan skriva även om man är osäker, och Lin som går igenom listan varje fredag.",
    varfor:
      "De flesta förbättringar dör inte för att de var fel, utan för att de var för krångliga att hålla i.",
    fraga: "Vilken rutin hos er skulle överleva en stressig vecka, och vilken skulle inte det?",
    relaterat: ["forankring", "uppfoljning", "agarskap"],
    poster: ["91", "83", "75"],
  },
  {
    id: "uppfoljning",
    term: "Uppföljning",
    kategori: "Rutiner och förbättring",
    kort: "Att titta igen efter en tid: används det som bestämdes, och gör det det som var tänkt?",
    forklaring:
      "Kriteriet frågar om ni bestämde när och hur ni skulle se efter, och om det blev av. Uppföljning är inte kontroll av personer utan av rutinen: fungerar den i praktiken?",
    exempel:
      "I Ett halvår senare undrar Lin om rutinen för avvikelser fortfarande fungerar. Har ingen sett något, eller har ingen skrivit? Utan en bestämd uppföljning går det inte att veta.",
    varfor: "Det som inte följs upp glider. Det är inte en fråga om disciplin utan om vad som syns.",
    fraga: "Vilket beslut från förra kvartalet har ingen tittat på sedan?",
    relaterat: ["orsak", "agarskap", "hallbarhet"],
    poster: ["98", "82"],
  },
  {
    id: "orsak",
    term: "Orsak",
    kategori: "Rutiner och förbättring",
    kort: "Att ta reda på varför något gled innan man gör om det, i stället för att bara skärpa regeln.",
    forklaring:
      "När en rutin slutat användas är det frestande att påminna alla om den. Kriteriet frågar om du tog reda på varför: var den för krånglig, fick den som skrev ingen återkoppling, eller hade ingen tid?",
    exempel:
      "Om ingen skriver i listan kan det bero på att det aldrig hände något när någon gjorde det. Då hjälper ingen påminnelse.",
    varfor:
      "Fel orsak ger fel åtgärd. Systemsyn, att se till förutsättningarna och inte bara till personerna, gör orsaken lättare att hitta.",
    fraga: "När ni senast påminde om en regel, visste ni varför den inte följdes?",
    relaterat: ["monster", "uppfoljning", "dubbelkretslarande"],
    poster: ["89", "82", "37"],
  },
  {
    id: "agarskap",
    term: "Ägarskap",
    kategori: "Rutiner och förbättring",
    kort: "Att någon på plats äger rutinen nu: vet att den är deras, har tid och vet vad de ska göra.",
    forklaring:
      "Förbättringar som drivs av en entusiast dör ofta när den personen byter jobb eller tröttnar. Kriteriet frågar om ägarskapet är överlämnat till någon som finns kvar, med tid och mandat att hålla i det.",
    exempel: "Om du är den enda som går igenom listan, vad händer när du har semester?",
    varfor: "Det som tillhör alla tillhör ingen. En namngiven ägare gör det möjligt att fråga.",
    fraga: "Vilken rutin hos er hänger på en enda person?",
    relaterat: ["ansvarsspridning", "uppfoljning", "hallbarhet"],
    poster: ["28", "64", "87"],
  },
  {
    id: "dubbelkretslarande",
    term: "Enkel- och dubbelkretslärande",
    kategori: "Rutiner och förbättring",
    kort: "Att rätta felet (enkel krets) eller att ifrågasätta det sätt att arbeta som gjorde felet möjligt (dubbel krets).",
    forklaring:
      "Chris Argyris och Donald Schön skilde på att justera handlingen inom givna ramar och att ändra själva ramarna. Den som bara rättar felet lär sig hur man rättar fel. Den som frågar varför felet kunde hända lär sig något om organisationen.",
    exempel:
      "Att rätta oktobersiffrorna är enkelkretslärande. Att fråga varför Samira inte kunde säga något förrän Erik pekade ut henne är dubbelkretslärande.",
    varfor: "Utan andra kretsen kommer samma fel tillbaka i ny form.",
    fraga: "Vilket antagande om hur ni arbetar har ingen ifrågasatt på länge?",
    relaterat: ["monster", "orsak"],
    poster: ["82", "81"],
  },

  // ——— Beslut och osäkerhet
  {
    id: "meningsskapande",
    term: "Meningsskapande",
    kategori: "Beslut och osäkerhet",
    kort: "Hur människor tillsammans skapar en bild av vad som händer, särskilt när läget är oklart.",
    forklaring:
      "Karl Weick beskrev hur grupper i oklara lägen agerar utifrån den berättelse som först verkar rimlig. Berättelsen styr vad man lägger märke till. Att leda i osäkerhet är att hjälpa gruppen hålla flera förklaringar öppna en stund till, och säga vad man inte vet.",
    exempel:
      "”Det är säkert inget” är en berättelse som gör att ingen tittar vidare. ”Vi vet inte än” håller frågan öppen.",
    varfor: "Den första förklaringen är sällan den enda. Den som påpekar det kan rädda ett beslut.",
    fraga: "Vilken berättelse om ett problem hos er tas för given?",
    relaterat: ["tid-och-osakerhet", "gemensam-forstaelse", "dold-profil"],
    poster: ["34", "39", "33"],
  },
  {
    id: "gemensam-forstaelse",
    term: "Gemensam förståelse",
    kategori: "Beslut och osäkerhet",
    kort: "Att avsändare och mottagare faktiskt menar samma sak, och vet att de gör det.",
    forklaring:
      "Kommunikationsforskningen kallar det grounding: att bygga upp en gemensam grund i samtalet. Det kräver ofta en bekräftelse, en fråga tillbaka eller ett exempel. Ett kort meddelande kan vara effektivt, men bara om mottagaren förstår vad som är känt och vad som efterfrågas.",
    exempel:
      "I Repetition: Exporten väljer du hur du beskriver läget för Nadia. ”Lite fel i exporten” ger henne inget att besluta om. ”Exporten tar med 212 norska kunder i den svenska listan. Tomas har bekräftat.” gör det.",
    varfor: "De flesta missförstånd på jobbet är inte konflikter utan obekräftade antaganden.",
    fraga: "Hur vet du att den du skrev till senast förstod vad du bad om?",
    relaterat: ["tid-och-osakerhet", "meningsskapande"],
    poster: ["41", "44", "43"],
  },
  {
    id: "dold-profil",
    term: "Dold profil",
    kategori: "Beslut och osäkerhet",
    kort: "När den information som behövs för rätt beslut finns i gruppen, men utspridd, och därför aldrig läggs samman.",
    forklaring:
      "Experiment visar att grupper tenderar att prata om det alla redan vet och missa det som bara en person vet. Det leder till sämre beslut än om all information delats. Det som hjälper är att uttryckligen fråga efter det som bara någon har sett.",
    exempel:
      "Samira vet att siffrorna är dubbla, Erik vet hur källdatan ser ut och Lin vet vad kunden behöver. Ingen av dem har hela bilden.",
    varfor: "Den som samordnar kan se till att de unika bitarna kommer fram innan beslutet fattas.",
    fraga: "Vem i din grupp vet något som de andra inte vet, och blir hon tillfrågad?",
    relaterat: ["meningsskapande", "delat-problem", "gemensam-forstaelse"],
    poster: ["31", "45"],
  },
  {
    id: "eskalerande-engagemang",
    term: "Eskalerande engagemang",
    kategori: "Beslut och osäkerhet",
    kort: "Att fortsätta satsa på ett beslut som går dåligt, för att man redan har satsat så mycket.",
    forklaring:
      "Människor och grupper har svårt att överge en kurs de har valt, särskilt när de själva tog beslutet och när andra ser på. Det som hjälper är att i förväg bestämma när man ska stanna upp och pröva beslutet igen.",
    exempel:
      "”Den är redan skickad, låt det vara” kan vara klokt, eller ett sätt att slippa erkänna att något gick fel. Skillnaden ligger i vad som står på spel för den som får rapporten.",
    varfor: "Att avbryta i tid är också ledarskap, och ofta det svåraste.",
    fraga: "Vilket projekt hos er skulle ingen starta i dag, men ingen vill avsluta?",
    relaterat: ["meningsskapande"],
    poster: ["38", "35", "36"],
  },

  // ——— Lärande och bedömning
  {
    id: "ovning",
    term: "Övning",
    kategori: "Lärande och bedömning",
    forklaring:
      "I övningar finns ledtrådar och möjlighet att göra om ett val. Det du gör bedöms, men om du tog stöd räknas det inte som självständigt visat. Övningarna är till för att prova, misslyckas och förstå varför, utan att det kostar något.",
    exempel:
      "Första kapitlet är en övning. Du kan be om en ledtråd eller göra om ett val och se vad som händer.",
    varfor:
      "Forskning om lärande visar att det är i övning med återkoppling som färdigheter byggs. Prov mäter; övning lär.",
    fraga: "Vad skulle du våga pröva om ingen räknade?",
    relaterat: ["prov", "med-stod", "aterkoppling"],
    poster: ["95", "98", "T06"],
  },
  {
    id: "prov",
    term: "Prov",
    kategori: "Lärande och bedömning",
    forklaring:
      "Ett prov är ett nytt fall utan ledtrådar och omval, som prövar samma kriterier som övningarna men i ett annat sammanhang. Det räknas som prov bara första gången, så att det mäter det du kan föra över och inte det du minns. När alla prov för en färdighet är spelade ges ett nytt bedömningstillfälle i ett av dem, så att intyget alltid går att nå.",
    exempel:
      "Efter att ha övat på Leveransen på fredag kan du få ett prov i en annan arena, till exempel en förening eller ett äldreboende.",
    varfor:
      "Att kunna något i ett nytt sammanhang är det som visar att man har lärt sig, inte bara att man minns rätt svar.",
    fraga: "Vilken färdighet har du bara visat på ett ställe hittills?",
    relaterat: ["ovning", "forsok", "arena"],
    poster: ["100", "97", "T03"],
  },
  {
    id: "forsok",
    term: "Försök",
    kategori: "Lärande och bedömning",
    forklaring:
      "Varje gång du spelar ett fall är ett försök. Det senaste försöket är det som räknas i bedömningen. Om du provar en annan väg utan att ersätta ditt försök räknas den inte alls; du ser den bara bredvid.",
    exempel: "I Återblick syns ersatta försök streckade, så att du kan jämföra vad du gjorde då och nu.",
    varfor: "Omspel ska vara ett sätt att lära, inte ett sätt att jaga poäng.",
    fraga: "Vilket fall skulle du spela om, och vad skulle du göra annorlunda?",
    relaterat: ["ovning", "prov"],
    poster: ["T06", "95"],
  },
  {
    id: "med-stod",
    term: "Med stöd",
    kategori: "Lärande och bedömning",
    forklaring:
      "Om du tog en ledtråd eller gjorde om ett val innan du svarade, är valet gjort med stöd. Det syns i bedömningen och räknas som delvis visat. Det är inget misslyckande, bara ett sätt att skilja på vad du kunde själv och vad du kunde med hjälp.",
    exempel: "I Kriteriekartan i Resan räknas visat med stöd som Delvis.",
    varfor: "Att veta vad man kan med stöd är också värdefullt. Det visar vad nästa steg är.",
    fraga: "Vilket stöd behöver du fortfarande, och när kan du släppa det?",
    relaterat: ["ovning", "underlag"],
    poster: ["93", "99"],
  },
  {
    id: "underlag",
    term: "Underlag",
    kategori: "Lärande och bedömning",
    forklaring:
      "Underlag är de val där du hade tillfälle att visa ett kriterium. Om en väg genom ett fall inte gav något sådant tillfälle står det att underlag saknas. Det säger ingenting om din förmåga, och spelet erbjuder då en likvärdig uppgift.",
    exempel: "Om du aldrig kom till samtalet med Lin kunde kriteriet Mandat inte visas i det försöket.",
    varfor: "En ärlig bedömning skiljer på ”visade inte” och ”fick inte tillfälle”.",
    fraga: "I vilka situationer får du aldrig tillfälle att visa det du kan?",
    relaterat: ["med-stod", "prov"],
    poster: ["100", "98"],
  },
  {
    id: "stod",
    term: "Stöd",
    kategori: "Lärande och bedömning",
    forklaring:
      "Spelet anpassar svårigheten i vissa fall. Med stöd blir signalerna tydligare och tiden längre, eftersom du ännu sällan visat kriterierna självständigt. Det är ett sätt att hålla uppgiften lagom svår.",
    exempel: "Ett fall med stöd kan ha en extra replik som visar vem som äger beslutet.",
    varfor:
      "Lärande går fortast när uppgiften är lite svårare än det man redan kan, men inte mycket svårare.",
    fraga: "Var behöver du tydligare signaler för att göra det du redan vet är rätt?",
    relaterat: ["utmaning", "ovning"],
    poster: ["91", "99"],
  },
  {
    id: "utmaning",
    term: "Utmaning",
    kategori: "Lärande och bedömning",
    forklaring:
      "Motsatsen till stöd: mer tvetydighet och mindre tid, eftersom du oftast har visat kriterierna självständigt. Utmaningen prövar om färdigheten håller när läget är rörigare.",
    exempel: "I ett fall med utmaning kan det vara oklart vem som har mandat, och klockan går fortare.",
    varfor: "Verkligheten är sällan så tydlig som en övning. Utmaningen tränar på det.",
    fraga: "Vilken färdighet släpper du först när det blir stressigt?",
    relaterat: ["stod", "prov"],
    poster: ["80", "T12"],
  },
  {
    id: "aterkoppling",
    term: "Återkoppling",
    kategori: "Lärande och bedömning",
    kort: "Information om hur det man gjorde förhåller sig till målet, och vad nästa steg är.",
    forklaring:
      "Återkoppling hjälper mest när den handlar om uppgiften och hur man gör den, inte om personen. En stor genomgång av forskningen visade att en betydande andel av återkopplingsinsatser till och med försämrade prestationen, ofta när den riktade uppmärksamheten mot jaget. Spelets återkoppling säger därför vad i valet som visade kriteriet, och vad du visste när du valde.",
    exempel: "Efter ett val står det till exempel att frågan nådde Lin, men genom någon utan mandat.",
    varfor: "Bra återkoppling gör nästa försök bättre. Dålig gör det bara obehagligare.",
    fraga: "Vilken återkoppling har hjälpt dig mest, och vad var det i den som hjälpte?",
    relaterat: ["ovning", "underlag"],
    poster: ["T01", "98", "T02"],
  },

  // ——— Spelets delar
  {
    id: "arena",
    term: "Arena",
    kategori: "Spelets delar",
    forklaring:
      "Varje fall utspelar sig i en arena: näringsliv, offentlig sektor, förening, idrott, familj, nära relationer eller självledarskap. Samma dilemma kan dyka upp i flera arenor, med andra roller och andra risker. Diplom kräver att färdigheten visats i flera arenor som kan ge intyg.",
    exempel:
      "Samma dilemma finns i flera varianter, till exempel Avvikelserna på boendet, som utspelar sig på ett äldreboende.",
    varfor: "Det man bara har gjort på ett ställe vet man inte om man kan föra över.",
    fraga: "I vilken arena utanför jobbet leder du utan att kalla det ledarskap?",
    relaterat: ["prov", "diplom"],
    poster: ["97", "T03"],
  },
  {
    id: "diplom",
    term: "Diplom",
    kategori: "Spelets delar",
    forklaring:
      "Ett diplom gäller en kategori på ett steg i kompetensramverket. Det kräver att färdigheterna i kategorin är godkända och visade i flera arenor som kan ge intyg. Diplom bygger på bedömningen av dina val, aldrig på hur berättelsen slutade.",
    exempel:
      "Diplomet Förtroendeingivande · Påverka utan mandat kräver att färdigheten är godkänd och visad i flera arenor som kan ge intyg.",
    varfor: "Ett diplom ska betyda något utanför spelet: att förmågan går att föra över.",
    fraga: "Vilket diplom ligger närmast, och vad saknas?",
    relaterat: ["arena", "medalj"],
    poster: ["100", "99"],
  },
  {
    id: "medalj",
    term: "Medalj",
    kategori: "Spelets delar",
    forklaring:
      "Medaljer visar något du gjort: läst forskningen bakom ett val, provat en annan väg, bytt arena. De bygger bara på vad du gjorde, aldrig på hur det gick eller hur valet bedömdes, och räknas inte mot diplom.",
    exempel:
      "Medaljen Läser bakom valen tar du när du läst tre fördjupningar om varför valen ser ut som de gör.",
    varfor:
      "Belöningar kan tränga undan lusten att lära om de knyts till prestation. Därför belönar medaljerna nyfikenhet och utforskande, inte rätt svar.",
    fraga: "Vilken medalj säger mest om hur du lär dig?",
    relaterat: ["diplom"],
    poster: ["T05", "T27"],
  },
  {
    id: "sidouppdrag",
    term: "Sidouppdrag",
    kategori: "Spelets delar",
    forklaring:
      "Ett frivilligt fall om en relation. Det handlar antingen om att reparera när förtroendet tagit skada, eller om att bygga i förväg innan något svårt ska hända. Sidouppdrag erbjuds när en relation har ändrats och påverkar inte vilka förslag du får.",
    exempel: "Efter avstämningen där Samira pekades ut kan sidouppdraget Samira har blivit tyst dyka upp.",
    varfor: "Relationer är inte en bisak i ledarskap. De avgör vad som är möjligt nästa gång.",
    fraga: "Vilken relation skulle du vilja bygga i förväg, innan du behöver den?",
    relaterat: ["fortroendereparation", "vandning"],
    poster: ["60", "6"],
  },
  {
    id: "perspektiv",
    term: "Perspektiv",
    kategori: "Spelets delar",
    forklaring:
      "En scen ur en annan persons ögon, efter ett fall. Den visar följderna av dina val som den personen upplevde dem, och bedöms inte. I Läs heter de andra röster.",
    exempel:
      "Samiras torsdag visar samma torsdag ur Samiras ögon. Det du gjorde i kapitlet avgör vad hon får uppleva.",
    varfor:
      "Det är lätt att se sina val inifrån. Att se dem från andra hållet förändrar ofta vad man tror var viktigt.",
    fraga: "Hur skulle ditt senaste svåra samtal beskrivas av den andra?",
    relaterat: ["vandning", "fortroende"],
    poster: ["T18", "T14"],
  },
  {
    id: "delat-problem",
    term: "Delat problem",
    kategori: "Spelets delar",
    forklaring:
      "Ett problem som ingen äger ensam. Det går inte att lösa åt de andra, bara att se till att allas delar kommer fram och att någon tar nästa steg. I delade problem bedöms processen mer än lösningen.",
    exempel:
      "Pappas kök är ett delat problem: syskonen, pappa och kommunen har var sin del, och ingen kan bestämma åt de andra.",
    varfor: "Många av de svåraste problemen i en organisation ligger mellan roller, inte i någons.",
    fraga: "Vilket problem ligger mellan två roller hos er?",
    relaterat: ["ansvarsspridning", "dold-profil", "agarskap"],
    poster: ["87", "28", "31"],
  },
];

export const begrepp: Begrepp[] = rader.map((r) => ({
  ...r,
  kort: r.kort ?? ordlista[r.term.toLowerCase()] ?? r.forklaring.split(". ")[0]! + ".",
}));

export const begreppMedId = (id: string) => begrepp.find((b) => b.id === id);

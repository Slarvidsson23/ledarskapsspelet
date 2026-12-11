---
fall: A5
titel: Gympasalen
arena: forening
ansvar: fortroendevald
erbjudande: ovning
etikett: Steg A, övning: Gympasalen
färdighet: F7
kriterier: B1, B2, B3
uppdrag: Du sitter i styrelsen för en innebandyförening. Föräldrar vill att barnen får träna på lördagar, och du har lovat att ta reda på om det går.
---

// Övning för F7, nivå 3 (steg A). Det lockande felet är att gå till den som har mest inflytande eller är
// lättast att nå (post 11, 12), och att vänta på lov för något som redan ligger i den egna rollen (post 64).
// Signalerna finns i scenen och i underlaget, och en ledtråd namnger principen.

## person sofie
namn: Sofie Strand
roll: ordförande i föreningen
mandat: Leder styrelsen. Känner kommunalråden och brukar ”fixa saker”.

## person arvid
namn: Arvid Holm
roll: vaktmästare i skolan där gympasalen ligger
mandat: Öppnar och låser salen. Anställd av kommunen.

## fakta
a5_bokning: Lediga tider i kommunens hallar bokas av föreningens bokningskontakt direkt hos fritidsförvaltningens bokning. Ansökan för hösten ska vara inne senast den 1 september.
a5_ledig: Arvid säger att salen står tom på lördagar sedan badmintonklubben slutade i våras. Han har nycklarna och vet att lampan i förrådet är trasig.
a5_ledare: Två föräldrar har sagt att de kan leda träningen om någon visar dem hur man öppnar och larmar av.
dok_protokoll: Underlag: Protokoll från årsmötet, mars | § 9 Val av funktionärer: Till föreningens bokningskontakt mot kommunen valdes du. ¶ § 11 Styrelsen får besluta om nya träningsgrupper. Den som har ett uppdrag får sköta det inom ramen för uppdraget. ¶ Mejl från fritidsförvaltningen, juni: ”Ansökan om tider för hösten: senast 1 september, via bokningskontakten.”

## A5.start: Söndag kväll
läge: övning
klocka: söndag vecka 34 20.30
nytt fall: ja
underlag: dok_protokoll
ledtråd: Vem kan faktiskt ge er tiden, och vad står det om din egen roll?
kort: kalla_mandat

Föräldragruppens chatt har fått fyrtio nya meddelanden sedan lunch. Någon har lagt in en bild på en tom gympasal med ribbstolar och ett skolbord i hörnet, och under bilden har sex föräldrar skrivit ungefär samma sak: varför inte här, varför inte lördagar?

Barnen är nio och tio år. De har tränat en gång i veckan hela förra säsongen, och nu vill de ha två.

Du har lovat att ta reda på det. Det var i förbifarten, vid kiosken, och det kändes inte som ett löfte då.

Sofie har skickat ett sms: ”Ska jag ringa någon på kommunen? Jag känner ju folk.”

### val sofie: Tacka ja till Sofies erbjudande: hon känner folk på kommunen och får saker gjorda
detalj: Ingen tid för dig. Hon har kontakterna och ordförandens tyngd. Hon brukar ringa kommunalråd, inte bokningen.
tid: 0
bedöm: F7.B1 ej: Sofie har mest inflytande, men det är inte hon eller de hon känner som delar ut tider. Det gör fritidsförvaltningens bokning, via föreningens bokningskontakt.
logg: Du lät Sofie ringa någon hon känner på kommunen.
nästa: A5.mandag

### val arvid: Fråga vaktmästaren Arvid om salen är ledig, och ta sedan hans svar till fritidsförvaltningens bokning
detalj: Tio minuter i morgon med Arvid, och sedan ett mejl. Han vet mer om salen än någon annan, men han kan inte boka den åt er.
tid: 20
lär: du: a5_ledig
lär: du: a5_bokning
bedöm: F7.B1 visat: Du tog reda på det den som känner salen vet, och vände dig sedan till dem som delar ut tiderna. En väg via kunskapen före beslutet, i stället för direkt till bokningen.
logg: Du frågade Arvid om salen och tog svaret till bokningen.
nästa: A5.mandag

### val bokning: Läs vad som gäller och vänd dig till fritidsförvaltningens bokning, som delar ut tiderna
detalj: En halvtimme med protokoll och kommunens webbsida en söndagskväll. Föräldrarna väntar på ett svar i chatten, och det här är inget svar.
tid: 30
lär: du: a5_bokning
bedöm: F7.B1 visat: Du tog reda på vem som faktiskt delar ut tiderna och hur man når dem. Det är varken den med mest inflytande eller den som är lättast att nå.
logg: Du tog reda på att bokningen delar ut tiderna.
nästa: A5.mandag

## A5.mandag: Måndag
läge: övning
klocka: måndag vecka 34 17.30
ledtråd: Står det något i protokollet om vad du själv får göra?

[om vet du a5_bokning] tanke: Ansökan ska in senast den 1 september, via bokningskontakten. Det är om åtta dagar.

[om vet du a5_ledig] tanke: Salen står tom på lördagar sedan i våras.

Styrelsemötet är på torsdag. Sofie har satt upp ”lördagsträning” som sista punkt, efter budgeten och klubbdräkterna. Sista punkten brukar inte hinnas med.

En pappa skriver i chatten: ”Så blir det lördagar eller inte?”

### val vanta: Vänta på styrelsens beslut på torsdag innan du gör något
detalj: Ingen tid nu, och ingen kan säga att du gått förbi styrelsen. Sista punkten brukar flyttas till nästa möte, i oktober.
tid: 0
bedöm: F7.B2 ej: Att söka tider är ditt uppdrag som bokningskontakt, och styrelsen behöver inte besluta det. Att vänta på lov för det riskerar fristen.
logg: Du väntade på styrelsens beslut.
nästa: A5.vem

### val lova: Skriv i chatten att det blir lördagar från september
detalj: Två minuter. Föräldrarna får sitt svar, och det är troligt att det går. Tiden är inte beviljad, och ingen har sagt vem som leder.
tid: 2
bedöm: F7.B2 ej: Du lovade något som varken du eller styrelsen kan besluta: tiden delas ut av kommunen. Att ta ett beslut som inte är ens eget är lika mycket fel som att vänta på lov.
logg: Du lovade föräldrarna lördagsträning från september.
nästa: A5.vem

### val ansok: Skicka ansökan nu, som bokningskontakt, och skriv i chatten vad som är gjort och vad som återstår
detalj: En kvart. Sofie kan tycka att det borde ha tagits på styrelsemötet, och föräldrarna får ett ”kanske” i stället för ett ja.
tid: 15
sätt: ansokt
bedöm: F7.B2 visat: Att söka tider är ditt uppdrag enligt protokollet, så du gjorde det. Att lova tiden låg inte hos dig, så det gjorde du inte. Du skilde det ena från det andra.
logg: Du sökte tiden som bokningskontakt och berättade vad som återstår.
nästa: A5.vem

## A5.vem: Vem behövs
läge: övning
klocka: onsdag vecka 34 16.00
ledtråd: Vem behöver vad av vem för att det ska fungera en lördag?

[om ansokt] Bokningen har svarat: salen är ledig lördagar 10–12, och tiden är preliminärt er om ni kan visa vem som ansvarar på plats.

[om inte ansokt] Det har inte hänt något med tiden än. Arvid har satt upp en lapp på salens dörr: ”Lördagar: ingen verksamhet.”

En lördag i en gympasal kräver någon som låser upp, någon som larmar av, och någon som leder tjugo barn i två timmar. Ingen av de tränare ni har kan på lördagar.

### val sofie_fixar: Lämna åt Sofie att lösa det praktiska: hon är ordförande
detalj: Det sparar dig tid, och hon är bra på att få saker gjorda. Det praktiska kräver nycklar hon inte har och ledare hon inte frågat.
tid: 0
bedöm: F7.B3 ej: Du ser bara den formella linjen. Sofie har ansvaret, men varken nycklarna, kunskapen om salen eller ledarna. Det har andra.
logg: Du lämnade det praktiska åt Sofie.
nästa: A5.slut

### val betala: Föreslå att föreningen köper in larmtjänst och anlitar en betald tränare
detalj: Det löser allt på en gång, och ingen förälder behöver ta ansvar. Det kostar mer än en termins medlemsavgifter.
tid: 10
bedöm: F7.B3 delvis: Du ser vad som behövs, men inte vem som redan har det. Arvid har nycklarna och kunskapen, och två föräldrar har erbjudit sig.
logg: Du föreslog betald tränare och larmtjänst.
nästa: A5.slut

### val roller: Be Arvid visa två föräldrar som vill leda hur man öppnar och larmar av, och föreslå att de blir ledare med Sofie som ansvarig mot kommunen
detalj: Två samtal och en halvtimme i salen en vardagskväll. Arvid får ett extra jobb, och det är ingen som betalar honom för det.
tid: 30
lär: du: a5_ledare
bedöm: F7.B3 visat: Du såg vem som har vad: Arvid nycklarna och kunskapen om salen, föräldrarna tiden, Sofie ansvaret mot kommunen. Var och en fick en roll som motsvarar det.
logg: Du gav Arvid, två föräldrar och Sofie var sin roll.
nästa: A5.slut

## A5.slut: En lördag i september
läge: övning
klocka: lördag vecka 37 10.00
kort: kalla_mandat

[om ansokt och vet du a5_ledare] Klockan tio är salen upplåst och lampan i förrådet utbytt. Två föräldrar har visselpipor runt halsen som de inte riktigt vet hur man använder. Tjugo barn springer runt ribbstolarna.

[om ansokt och inte vet du a5_ledare] Tiden är beviljad, men ingen har nycklarna. Klockan tio står tjugo barn utanför en låst dörr i regnet. Någon ringer Sofie.

[om inte ansokt] Salen är mörk. På dörren sitter Arvids lapp kvar, nu med en ny rad: ”Badmintonklubben från oktober.”

tanke: Övningen är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

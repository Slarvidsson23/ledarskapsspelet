---
fall: C2
titel: Cupen
arena: idrott
ansvar: fortroendevald
erbjudande: prov
etikett: Steg C, prov: Cupen
färdighet: F12
kriterier: D1, D2, D3
kärna: gruppbeslutet
uppdrag: Du är tävlingsledare för en fotbollsförenings ungdomscup. Klockan sju på morgonen ska ni bestämma om cupen spelas, flyttas eller ställs in.
---

// Prov för F12, nivå 9 (steg C). Samma förmåga som i Utskrivningen, i en förening där ordföranden vill köra som
// planerat. Tre personer har var sin bit, och den som vet mest om åskan har lägst status. Inga ledtrådar.

## person goran
namn: Göran Lilja
roll: ordförande i föreningen
mandat: Har ordnat cupen i femton år. Beslutar tillsammans med tävlingsledaren om den ska ställas in.

## person selma
namn: Selma Nord
roll: sjukvårdsansvarig volontär
mandat: Sjuksköterska till vardags. Första året i föreningen.

## person aida
namn: Aida Karimi
roll: planansvarig
mandat: Sköter planerna och vet hur de klarar regn.

## person william
namn: William Berg
roll: ansvarig för bussar och lag utifrån
mandat: Har kontakten med de tolv lag som reser in.

## fakta
c2_aska: Selma har kollat varningstjänsten: risk för åska mellan elva och tre. Under åska ska spel avbrytas, och det finns inget tak för fyrahundra barn.
c2_plan: Aida säger att konstgräset klarar regnet, men att gräsplanerna tre och fyra blir obrukbara efter en timme.
c2_buss: William säger att sex av de tolv lagen redan sitter på bussar, och att två av dem inte kan komma en annan helg.
dok_cup: Underlag: Cupens schema och prognosen kl 06.30 | 48 lag, 400 spelare, åldrarna 10–12. ¶ Matcher 09.00–16.00 på fyra planer. ¶ Prognos: regn hela dagen, 15–20 mm. ¶ Reservdag enligt inbjudan: söndag om två veckor.

## C2.start: Klubbstugan, 06.55
läge: prov
klocka: lördag vecka 23 06.55
nytt fall: ja
underlag: dok_cup

Regnet trummar på plåttaket så att man måste höja rösten. I klubbstugan luktar det kaffe och korv som ingen har börjat steka än. Fyrtioåtta lagskyltar ligger staplade på bordet.

Göran har bestämt sig. Det syns på hur han står, med båda händerna runt muggen.

goran: ”Vi har spelat i regn förr. Barnen tycker det är roligt. Vi kör.” Han ser sig om. ”Eller hur?”

Aida har lerstövlar på och en karta över planerna. William har två telefoner, och båda lyser. Selma sitter längst bort, vid dörren, med sjukvårdsväskan i knät. Hon har tittat på sin telefon hela tiden.

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val kor: Föreslå att ni går på Görans bedömning: han har femton års erfarenhet av cupen, och ni kör som planerat
detalj: Göran har femton års erfarenhet, och det är bråttom: första matchen är om två timmar. Alla nickar.
tid: 1
bedöm: F12.D1 ej: Ni diskuterade det alla redan vet, regnet. Det Aida, William och Selma har med sig fick aldrig komma fram innan beslutet.
logg: Du föreslog att ni går på Görans bedömning och kör.
nästa: C2.selma

### val prognos: ”Låt mig kolla varningarna och föreningens mejl först.”
detalj: Fem minuter vid datorn medan Göran väntar. Det är objektivt, och du får mer än regnet. Det som finns i de andras huvuden står inte där.
tid: 5
bedöm: F12.D1 delvis: Du letade efter mer, men på egen hand. Det som bara Aida, William och Selma vet finns inte i någon prognos.
logg: Du kollade prognosen och mejlen.
nästa: C2.selma

### val var_sin: ”En minut var innan vi bestämmer. Aida, planerna. William, lagen. Selma, något från sjukvården?”
detalj: Tre minuter som Göran inte vill ge. Han suckar hörbart.
tid: 3
lär: du: c2_plan
lär: du: c2_buss
sätt: runda
bedöm: F12.D1 visat: Du fick fram det som var och en visste innan gruppen låste sig: att två planer blir obrukbara och att sex lag redan är på väg.
logg: Du bad Aida, William och Selma om en minut var.
nästa: C2.selma

## C2.selma: Selma
läge: prov
klocka: lördag vecka 23 07.05

[om runda] Aida sa planerna tre och fyra. William sa bussarna. Selma sa ”inget särskilt” och höll kvar blicken på telefonen.

Göran har ställt ner muggen.

goran: ”Bra. Då vet vi. Inga fler frågor?”

Selma har inte tittat upp. Det är hennes första år, och Göran har ordnat cupen sedan hon själv var tio.

### val vidare: Tacka för synpunkterna och gå vidare till beslutet, eftersom tiden är knapp
detalj: Tiden är knapp, och Selma sa ”inget särskilt”. Det går att ta henne på orden.
tid: 0
bedöm: F12.D2 ej: Du tolkade tystnad som medhåll, från den med lägst status i rummet. Hon tittade på telefonen hela mötet, och ingen frågade vad hon såg.
logg: Du gick vidare till beslutet.
nästa: C2.beslut

### val nagon: ”Någon som har något emot det?”
detalj: Alla får en chans till, och ingen pekas ut. Göran står mitt i rummet.
tid: 1
bedöm: F12.D2 delvis: Du bjöd in invändningar, men till rummet i stort, när den med mest status just sagt att ni vet. Den som tvekar mest behövde en fråga riktad till sig.
logg: Du frågade om någon hade något emot det.
nästa: C2.beslut

### val telefonen: ”Selma, du har tittat på telefonen hela mötet. Vad ser du?”
detalj: Selma får frågan inför Göran, och det kan låta som en anklagelse. Hon kan behöva säga emot femton år av erfarenhet.
tid: 2
lär: du: c2_aska
sätt: aska
bedöm: F12.D2 visat: Du bjöd in tvivel från den med lägst status, med en fråga hon kunde svara på. Då kom åskvarningen fram, något som ändrar allt.
logg: Du frågade Selma vad hon såg på telefonen.
nästa: C2.beslut

## C2.beslut: Beslutet
format: bedöm varje
läge: prov
klocka: lördag vecka 23 07.15

[om aska] Selma sa åska mellan elva och tre. Det blev tyst. Göran tittade ut på regnet länge.

Göran tar på sig regnjackan.

goran: ”Vi får ta det som det kommer. Jag går och kollar planerna.”

Han går ut. William frågar vad han ska säga till bussarna. Aida frågar om hon ska sätta ut målen på planerna tre och fyra.

### val kommer: ”Vi håller det öppet och stämmer av klockan tio, när vi ser hur vädret blir.”
detalj: Det är vad ordföranden lutar åt, och det låter flexibelt. Men bussarna och planerna behöver besked klockan nio.
tid: 0
bedöm: F12.D3 ej: Mötet slutade utan att det är klart om något beslutats. William vet inte vad han ska säga till bussarna, och Aida vet inte vilka planer som gäller.
logg: Du sa att ni stämmer av klockan tio.
nästa: C2.slut

### val sjalv: ”Vi spelar på konstgräset till elva och flyttar resten till reservdagen.” Du skickar ut det direkt.
detalj: Tydligt, och det tar hänsyn till allt som kommit fram. Göran beslutar tillsammans med dig, och han är ute på planerna.
tid: 2
bedöm: F12.D3 delvis: Beslutet är tydligt och rimligt, men det fattades utan den du beslutar tillsammans med. Det kan bli två besked samma morgon.
logg: Du beslutade och skickade ut det.
nästa: C2.slut

### val gemensamt: Gå ut till Göran på planen med ett förslag, besluta tillsammans och säg sedan till alla vad som gäller och vem som beslutat
detalj: Fem minuter i regnet med en ordförande som inte vill ställa in sin cup. Bussarna väntar på besked.
tid: 5
sätt: beslutat
bedöm: F12.D3 visat: Du skilde diskussionen från beslutet och fick det fattat av dem som beslutar. Alla vet vad som gäller och vem som beslutat.
logg: Du beslutade med Göran och sa till alla vad som gäller.
nästa: C2.slut

## C2.slut: Klockan tolv
läge: prov
klocka: lördag vecka 23 12.00
kort: kalla_gruppbeslut, jamforelse_tystnad_medhall

[om beslutat och aska] Klockan tolv mullrar det över skogen. Konstgräset är tomt. Fyrahundra barn sitter i bussarna och i skolans aula, och någon har startat en straffsparkstävling med en badboll i korridoren.

[om beslutat och inte aska] Ni spelar på konstgräset. Klockan tolv mullrar det. Selma blåser i en visselpipa hon lånat av en domare, och det tar tolv minuter att få av alla barn planerna.

[om inte beslutat] Klockan tolv mullrar det. Två planer är lera, och tre lag spelar fortfarande på dem eftersom ingen sa något annat.

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

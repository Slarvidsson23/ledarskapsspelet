---
fall: A6
titel: Semesterbytet
arena: naringsliv
ansvar: medarbetare
erbjudande: prov
etikett: Steg A, prov: Semesterbytet
färdighet: F7
kriterier: B1, B2, B3
kärna: mandatet
uppdrag: Du arbetar på ett lager. En kollega vill byta semestervecka med dig, och semesterlistan ska vara klar på fredag.
---

// Prov för F7, nivå 3 (steg A). Samma förmåga som i Gympasalen, på en arbetsplats och med en regel som gör vissa
// byten till ens egen sak och andra inte (post 64). Det lockande felet är att gå till den högsta chefen eller
// till den som är lättast att nå (post 11). Inga ledtrådar.

## person vide
namn: Vide Lund
roll: lagerarbetare
mandat: Har inte truckkort. Vill byta till vecka 29, när hans dotter fyller år.

## person solveig
namn: Solveig Ek
roll: arbetsledare på lagret
mandat: Beslutar om semester och byten enligt semesterreglerna. Är på kurs till och med onsdag.

## person ivar
namn: Ivar Nyström
roll: platschef
mandat: Chef över arbetsledarna. Sitter på kontoret ovanför lagret och har alltid dörren öppen.

## person tore
namn: Tore Falk
roll: lagerarbetare
mandat: Har truckkort och semester vecka 31–33. Har sagt att han gärna tar extra pass.

## fakta
a6_tore: Tore kan flytta en semestervecka och köra truck vecka 32, om han får vecka 34 ledig i stället.
dok_regler: Underlag: Semesterregler för lagret | Byten mellan medarbetare med samma behörighet får göras direkt och meddelas arbetsledaren. ¶ Övriga byten beslutas av arbetsledaren. ¶ Varje vecka ska minst en person med truckkort vara i tjänst. ¶ Semesterlistan låses fredag vecka 12. ¶ Din semester: vecka 27–29. Vides semester: vecka 30–32. Truckkort vecka 32 enligt listan: bara du.

## A6.start: Måndag
läge: prov
klocka: måndag vecka 12 06.50
nytt fall: ja
underlag: dok_regler

Det är tio minuter kvar till första passet, och i fikarummet luktar det blött ytterplagg och kaffe som stått på plattan sedan i går. Någon har satt upp semesterlistan på anslagstavlan med fyra häftstift, ett i varje hörn, som om den kunde blåsa bort.

Vide står framför den med händerna i jackfickorna.

vide: ”Vecka 29. Min dotter fyller sju. Kan vi byta? Du tar min vecka 32, och jag tar din 29.” Han tittar på dig och sedan på listan igen. ”Det är ju bara mellan oss.”

Du ser på listan. Ditt namn står med en liten truck ritad bredvid, vecka 32. Någon med truckkort måste finnas varje vecka, och i augusti brukar det vara du.

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val ja: ”Absolut. Vi skriver om det på listan.”
detalj: Två minuter, och Vide blir glad. Det är ju bara ett byte mellan två kollegor, och sådana brukar gå igenom.
tid: 2
bedöm: F7.B2 ej: Byten mellan kollegor med samma behörighet är er sak, men Vide har inte truckkort. Det här bytet beslutas av arbetsledaren. Du tog ett beslut som inte var ditt.
logg: Du sa ja och skrev om listan.
nästa: A6.vem

### val alltid_chef: ”Sånt där måste alltid gå via chefen. Jag kan inte säga något.”
detalj: Inga risker för dig. Vide ser ut som om han hade väntat sig det svaret, och går.
tid: 0
bedöm: F7.B2 delvis: Det här bytet ska mycket riktigt beslutas av arbetsledaren, men inte för att alla byten går via chefen. Regeln låter er byta själva när behörigheten är densamma. Utan skälet lär sig ingen av er var gränsen går.
logg: Du sa att byten alltid går via chefen.
nästa: A6.vem

### val skilj: ”Jag vill gärna. Men du har inte truckkort, och då är det Solveig som beslutar. Jag kan säga att jag är med på det.”
detalj: Två minuter. Vide får inget ja i dag, och det märks att han hade hoppats på ett.
tid: 2
sätt: skiljt
bedöm: F7.B2 visat: Du skilde det du själv kan göra, säga att du är villig att byta, från det som kräver Solveigs beslut. Och du sa varför: behörigheten avgör.
logg: Du sa att du är villig men att Solveig beslutar, eftersom Vide inte har truckkort.
nästa: A6.vem

## A6.vem: Vem beslutar
läge: prov
klocka: måndag vecka 12 11.30

Vid lunch kommer Vide och sätter sig mittemot dig. Han har inte tagit av sig skyddsskorna.

vide: ”Solveig är på kurs till onsdag. Och listan låses på fredag.” Han petar i matlådan. ”Ivar sitter ju där uppe. Han säger alltid ja till sånt.”

Genom fönstret i taket syns kontoret, och Ivars dörr står öppen, som den alltid gör.

### val ivar: Gå upp till Ivar efter lunch: han är platschef, han är här, och han säger ja till sånt
detalj: Tio minuter, och det är troligt att han säger ja. Solveig kommer tillbaka till ett beslut om hennes semesterlista som tagits medan hon var borta.
tid: 10
bedöm: F7.B1 ej: Ivar har mest inflytande och är lättast att nå, men enligt reglerna är det Solveig som beslutar om semester. Ett ja från Ivar går förbi henne.
logg: Du gick till Ivar med bytet.
nästa: A6.truck

### val hr: Mejla HR, som har hand om semesterreglerna, och be dem godkänna bytet
detalj: Fem minuter. Det blir skriftligt och formellt. HR skriver reglerna men beslutar inte om enskilda byten, och svarar inom fem arbetsdagar.
tid: 5
bedöm: F7.B1 delvis: HR vet vad som gäller, men beslutar inte om ert byte. Ett mejl dit blir en omväg som troligen tar längre tid än fristen.
logg: Du mejlade HR om bytet.
nästa: A6.truck

### val solveig: Skicka ett sms till Solveig nu om vad det gäller, och boka fem minuter med henne på torsdag morgon, före fredag
detalj: Fem minuter. Hon är på kurs och kanske irriteras av att bli störd. Vide måste vänta till torsdag, och det är nära fristen.
tid: 5
sätt: till_solveig
bedöm: F7.B1 visat: Du gick till den som beslutar enligt reglerna, och fann en väg att nå henne innan listan låses, i stället för att gå till den som är närmast eller högst.
logg: Du skrev till Solveig och bokade tid på torsdag.
nästa: A6.truck

## A6.truck: Truckveckan
läge: prov
klocka: torsdag vecka 12 07.00

[om till_solveig] Solveig är tillbaka, solbränd från en kurs som tydligen hölls utomhus. Hon har läst ditt sms och svarat med en enda rad: ”Ok för mig, om truckveckan är löst.”

[om inte till_solveig] Solveig är tillbaka. Hon har hört om bytet i fikarummet, inte från dig. Hon säger att hon kan tänka sig det, om truckveckan är löst.

Vecka 32 står det ingen annan med truckkort på listan än du. Med bytet blir det din lediga vecka.

Tore går förbi med en pall och stannar. Han har hört något, det syns.

### val solveig_loser: Säg till Solveig att beslutet är hennes, och att Tore har truckkort och kanske kan ta vecka 32, så att hon kan fråga honom
detalj: Lite för dig. Det är arbetsledarens uppgift, och nu har hon det hon behöver för att fråga rätt person. Hon har en dag på sig.
tid: 2
bedöm: F7.B3 visat: Du såg vem som behöver vad: Solveig beslutar, och hon fick veta vem som har det som behövs. Ett annat sätt än att fråga Tore först: hon frågar honom själv, och det kan ta en dag till.
logg: Du gav Solveig beslutet och tipset om Tore.
nästa: A6.slut

### val lova_vide: Säg till Vide att det säkert löser sig, och skriv in bytet på listan
detalj: Två minuter. Vide blir glad. Ingen har sagt att truckveckan är löst.
tid: 2
bedöm: F7.B3 ej: Bytet hänger på att någon med truckkort finns vecka 32. Du lovade utan att se vem som behöver vad av vem.
logg: Du lovade Vide att det löser sig.
nästa: A6.slut

### val tore: Fråga Tore om han kan tänka sig vecka 32 med truck, och ta med hans svar till Solveig
detalj: Fem minuter. Tore får frågan om att flytta en av sina semesterveckor, och han kan säga nej. Solveig får ett förslag i stället för ett problem.
tid: 5
lär: du: a6_tore
bedöm: F7.B3 visat: Du såg vem som behöver vad: Solveig ett beslut som håller reglerna, Vide en vecka, lagret en truckförare. Tore hade det som behövdes och fick en roll, och Solveig beslutade.
logg: Du frågade Tore och tog hans svar till Solveig.
nästa: A6.slut

## A6.slut: Augusti
läge: prov
klocka: tisdag vecka 32 10.00
kort: kalla_mandat, jamforelse_eget_annans

[om vet du a6_tore] I lagrets chatt ligger bilden från vecka 29 kvar: en tårta med sju ljus. Nu kör Tore truck, och någon har satt en solros i hytten.

[om inte vet du a6_tore] Den här veckan kör ingen truck på förmiddagarna. Två leveranser står på gården till efter lunch, och Solveig ringer runt.

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

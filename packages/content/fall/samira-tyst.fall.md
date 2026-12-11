---
fall: SQ1
titel: Samira har blivit tyst
arena: naringsliv
ansvar: samordnare
sidouppdrag: reparera
gäller: samira
etikett: Samira har blivit tyst
varför: Samira säger mindre än förut. Relationen tog skada på torsdagen och har inte lagats.
villkor: förtroende samira < 0
slutscen: SQ1.slut
uppdrag: Frivilligt. Samira har blivit tyst sedan torsdagen.
---

// Ett frivilligt reparationsuppdrag. Erbjuds bara när förtroendet mellan spelaren och Samira är ansträngt.
// Bedömningen gäller färdigheten F2 (ansvar, lyssna, hålla). Medaljen ges när uppdraget är genomfört, oavsett
// hur samtalet går.

## fakta
sq1_tyst: Samira har inte sagt något på de två senaste mötena.
sq1_foljd: Samira har slutat ta upp avvikelser innan hon är helt säker, för att slippa stå ensam igen.
sq1_overens: Du och Samira har kommit överens om hur nästa avvikelse ska tas upp.
sq1_dok: Underlag: Minnesanteckningar, måndagsmötet | Veckans leveranser: tre, alla i tid. ¶ Avvikelser sedan förra mötet: inga anmälda. ¶ Nästa leverans till Hallbergs: om fyra veckor.

## SQ1.start: Måndagsmötet
läge: övning
klocka: måndag vecka 2 09.40
nytt fall: ja
underlag: sq1_dok
kort: kalla_reparation
ledtråd: Vad gjorde du själv i torsdags? Börja där, inte i hur Samira verkar må.

Måndagsmötet är slut. Erik gick igenom veckans leveranser i tjugo minuter, med samma bilder som förra veckan och ett nytt diagram som ingen frågade om. Någon skämtade om julfesten och alla skrattade, lite för länge.

Samira satt längst bort, vid fönstret, med anteckningsblocket uppslaget på en tom sida. Hon höll pennan som hon brukar, men skrev ingenting. När Erik frågade om någon hade något mer tittade hon ut genom fönstret.

tanke: Förra månaden var det hon som hittade felen i kundregistret. I dag frågade ingen henne, och hon sa inget själv.

[om ps1_beslut = tystnaden] Nu fäller hon ihop datorn. Innan locket går igen stänger hon ett dokument som du inte hinner se.

[om inte ps1_beslut = tystnaden] Nu fäller hon ihop datorn.

Hon är först ut genom dörren, vilket hon aldrig brukar vara.

### val prata: Be om tio minuter på tu man hand
detalj: Tio minuter i en vecka som redan är full. En inbjudan till ett litet rum kan låta som att hon har gjort något fel.
tid: 10
lär: du: sq1_tyst
logg: Du bad Samira om tio minuter.
nästa: SQ1.samtal

### val chatt: Skriv i chatten: ”Allt bra? Du var tyst i dag.”
detalj: Två minuter och lågmält. Hon kan svara när hon vill, och ingen ser att du frågar.
tid: 2
lär: du: sq1_tyst
logg: Du skrev till Samira i chatten.
nästa: SQ1.chatt

### val vanta: Låt det vara den här veckan och se om det går över
detalj: Folk har tysta veckor, och hon har inte sagt att något är fel. Att göra en sak av det kan göra det större.
logg: Du lät det vara.
nästa: SQ1.slut

## SQ1.chatt: Japp, allt bra
läge: övning

Svaret kommer efter en kvart, när du redan har slutat titta efter det.

samira: ”Japp, allt bra.”

Du lägger ifrån dig telefonen. Efter en stund tar du upp den igen och läser svaret en gång till.

### val prata: Gå bort till henne och be om tio minuter ändå
detalj: Hon har sagt att allt är bra. Om du går dit ändå säger du att du inte tror henne.
tid: 10
logg: Du bad Samira om tio minuter efter chattsvaret.
nästa: SQ1.samtal

### val lat: Ta svaret för vad det är
detalj: Hon har svarat, och hon är vuxen. Det finns en gräns för hur mycket man ska gräva i andras humör.
logg: Du tog svaret för vad det var.
nästa: SQ1.slut

## SQ1.samtal: Ett litet rum
läge: övning
kort: myt_7_38_55

Ni sätter er i det lilla mötesrummet, det utan fönster där luften alltid står still. Någon har glömt en halv kopp kaffe på bordet. Samira skjuter den åt sidan och lägger händerna platt på bordet, som inför ett besked.

samira: ”Vad gäller det?”

### val namnge: ”I torsdags lät jag Erik ta upp ditt fynd inför alla innan du hunnit kontrollera det. Det borde jag ha stoppat.”
detalj: Obekvämt, och det kan låta som att du skyller på Erik och dig själv samtidigt. Hon har inte sagt att det var torsdagen.
sätt: sq1_namngav
förtroende: samira +1
bedöm: F2.R1 visat: Du sa vad du själv gjorde, när och inför vilka, utan att förklara bort det. Samira behövde inte gissa vad du menade.
logg: Du sa vad du gjorde i torsdags.
nästa: SQ1.lyssna

### val ledsen: ”Jag är ledsen om torsdagen blev jobbig för dig.”
detalj: Varmt, och hon slipper gå igenom torsdagen igen i detalj. Det öppnar utan att kräva något av henne.
bedöm: F2.R1 delvis: Ursäkten handlar om hur hon tog det, inte om vad du gjorde. Det lämnar åt Samira att peka ut din del.
logg: Du sa att du var ledsen om det blev jobbigt.
nästa: SQ1.lyssna

### val erik: ”Erik borde inte ha tagit upp det där inför alla.”
detalj: Sant. Det var Erik som sa det inför alla, och det kan vara skönt för henne att höra att någon ser det.
förtroende: samira -1
bedöm: F2.R1 ej: Det kan stämma att Erik gjorde fel, men du var den som kunde ha stoppat det. Nu ligger ansvaret hos någon som inte är i rummet.
logg: Du sa att Erik borde ha låtit bli.
nästa: SQ1.lyssna

## SQ1.lyssna: Vad det ledde till
läge: övning

[om sq1_namngav] Samira tittar upp. Det dröjer innan hon säger något.

[om inte sq1_namngav] Samira nickar långsamt men säger inget.

### val fraga: Fråga vad torsdagen har betytt för henne sedan dess, och vänta på svaret
detalj: Tio minuter, kanske mer, och du kan få höra något du inte vill. Tystnaden kan också bli lång och pinsam.
tid: 10
lär: du: sq1_foljd
sätt: sq1_lyssnade
förtroende: samira +1
bedöm: F2.R2 visat: Du frågade efter följden och lät tystnaden vara. Det var först då Samira berättade att hon slutat ta upp avvikelser.
logg: Du frågade vad torsdagen har betytt och väntade.
nästa: SQ1.forslag

### val forklara: Förklara hur pressad du var i torsdags, så att hon förstår
detalj: Hon får veta att det inte var personligt, och att det fanns en klocka som tickade. Det kan lätta på något hon burit.
tid: 5
bedöm: F2.R2 ej: Förklaringen tog samtalet tillbaka till dig. Samira fick ingen möjlighet att berätta vad som hände sedan.
logg: Du förklarade hur pressad du var i torsdags.
nästa: SQ1.forslag

### val gissa: Säg att du förstår om hon känt sig utpekad, och fråga om det stämmer
detalj: Visar att du har förstått, och hon slipper hitta orden själv.
tid: 5
bedöm: F2.R2 delvis: Du öppnade för henne, men med en färdig tolkning. Samira höll med om att det var obehagligt, men berättade inte vad hon gjort sedan dess.
logg: Du sa att du förstod om hon känt sig utpekad.
nästa: SQ1.forslag

## SQ1.forslag: Hur det blir nästa gång
läge: övning
kort: malkonflikt_skydda_synas
reflektion: Vilket förslag valde du, och vad offrade du med det?

[om sq1_lyssnade] samira: ”Jag har slutat ta upp saker innan jag är helt säker. Det känns inte värt det.”

[om sq1_lyssnade och inte sq1_nej] tanke: Hon säger det till bordet, inte till dig.

[om sq1_nej] samira: ”Nej.” Hon säger det vänligt. ”Det var det som hände i torsdags. Någon annan tog det. Jag vill inte att det går via dig, då blir det ditt igen.”

[om sq1_nej] tanke: Förslaget var menat som skydd. För henne var det samma sak som förra gången.

[om inte sq1_lyssnade] Samira ser på klockan.

Du behöver föreslå något som gör nästa gång annorlunda. Två förslag är rimliga, och de ger olika saker.

### val sjalv: Föreslå att hon tar upp nästa avvikelse själv på måndagsmötet, och att ni går igenom den en kvart innan
detalj: Hon får synas med det hon ser, men hon står själv inför gruppen igen. Det kräver en kvart av dig varje gång.
tid: 3
sätt: sq1_forslag = sjalv
lär: du, samira: sq1_overens
logg: Du föreslog att Samira tar upp nästa avvikelse själv, med en genomgång en kvart innan.
nästa: SQ1.veckan

### val via_dig_nej: Föreslå att hon skickar avvikelser till dig först, så tar du upp dem och säger att de är hennes
om: sq1_lyssnade och inte sq1_nej
detalj: Tryggt för henne, och du kan sålla innan något kommer upp. Allt går genom dig.
tid: 3
sätt: sq1_nej
logg: Du föreslog att Samira skickar avvikelser till dig först. Hon sa nej.
nästa: SQ1.forslag

### val via_dig: Föreslå att hon skickar avvikelser till dig först, så tar du upp dem och säger att de är hennes
dölj: sq1_lyssnade
detalj: Tryggt för henne, och du kan sålla innan något kommer upp. Allt går genom dig.
tid: 3
sätt: sq1_forslag = via_dig
lär: du, samira: sq1_overens
logg: Du föreslog att Samira skickar avvikelser till dig, och att du tar upp dem i hennes namn.
nästa: SQ1.veckan

### val inget: ”Säg till om det är något, så löser vi det.”
detalj: Öppet och utan krav på henne. Hon får själv välja hur och när, och hon slipper en ny rutin för sin skull.
bedöm: F2.R3 ej: Erbjudandet låter generöst men lägger allt på Samira. Det finns inget att hålla.
logg: Du sa att Samira kan säga till.
nästa: SQ1.slut

## SQ1.veckan: Torsdag samma vecka
läge: övning
klocka: torsdag vecka 2 16.10

notis: Samira, 16.08: ”Jag har hittat något i novemberunderlaget. Tre kunder har fått fel moms. Kan vi ta det på måndag?”

[om sq1_forslag = sjalv] tanke: Det är det ni kom överens om: en genomgång en kvart innan, sedan tar hon upp det själv.

[om sq1_forslag = via_dig] tanke: Det är det ni kom överens om: hon skickar det till dig, och du tar upp det.

Du har två timmars arbete kvar innan helgen, och offerten till Hallbergs måste ut i kväll. Den ligger uppe på skärmen med tre gula markeringar där siffrorna inte går ihop. Landskapet börjar tömmas; någon säger trevlig helg på väg ut, fast det är torsdag.

### val hall: Svara att det blir som ni sa, och boka kvarten på måndag nu
detalj: Tre minuter nu, mitt i offerten, och du binder upp en kvart på måndag morgon innan du vet hur veckan ser ut.
tid: 3
sätt: sq1_holl
förtroende: samira +1
bedöm: F2.R3 visat: Du höll överenskommelsen den första gången den kostade något, en torsdag när du hade annat att göra. Det är där en överenskommelse blir verklig.
logg: Du bokade kvarten på måndag direkt.
nästa: SQ1.slut

### val senare: Svara ”Bra! Vi tar det när det lugnat sig.”
detalj: Offerten brinner, och tre kunder med fel moms brinner inte. Hon vet hur det är i slutet av en vecka.
förtroende: samira -1
bedöm: F2.R3 ej: Överenskommelsen gällde precis det här tillfället. Att skjuta upp utan tid gör den till ett löfte som inte hölls.
logg: Du skrev att ni tar det när det lugnat sig.
nästa: SQ1.slut

### val kvall: Svara att du läser underlaget i kväll efter offerten och återkommer i morgon
detalj: Du hinner läsa ordentligt och har något att säga i morgon. Kvällen är redan full.
tid: 3
bedöm: F2.R3 delvis: Du svarade samma dag och tog hennes fynd på allvar. Men överenskommelsen var en kvart före måndagsmötet, och den bokade du inte. Samira vet inte om det gäller längre.
logg: Du skrev att du läser underlaget i kväll.
nästa: SQ1.slut

## SQ1.slut: Efteråt
läge: övning

[om sq1_holl] notis: Måndag, 09.12.

[om sq1_holl och sq1_forslag = sjalv] I mötesrummet ligger Eriks dator uppslagen framför platsen närmast skärmen. Samira ställer sin kopp bredvid den.

[om sq1_holl och sq1_forslag = sjalv] samira: ”Jag vill ta den här själv. Men om Lin frågar efter slutsatsen får du gärna säga vad vi inte hunnit kontrollera.”

[om sq1_holl och sq1_forslag = sjalv] När Lin kommer in vinklar Erik skärmen mot sig. Samira håller kvar handen på locket.

[om sq1_holl och sq1_forslag = sjalv] samira: ”Jag kan visa från min.”

[om sq1_holl och sq1_forslag = sjalv] Hon pratar i två minuter och svarar på Eriks frågor. Det hon inte hunnit kontrollera säger hon själv. Efteråt stannar hon i din dörr.

[om sq1_holl och sq1_forslag = sjalv] samira: ”Kvarten innan. Den hjälpte.”

[om sq1_holl och sq1_forslag = sjalv] Sedan är hon borta innan du hinner svara.

[om sq1_holl och sq1_forslag = via_dig] Samira skickade underlaget till dig i fredags, som ni kommit överens om. När Lin kommer in sätter hon sig, öppnar sin kalender och tittar på dig.

[om sq1_holl och sq1_forslag = via_dig] lin: ”Momsen. Vad är det vi har hittat? Jag har ett möte halv tio.”

[om sq1_holl och sq1_forslag = via_dig] Samira sitter två stolar bort med blocket uppslaget. Idén är hennes. Frågan kom till dig.

[om besökt SQ1.veckan och inte sq1_holl] Momsfelet blir liggande. Två veckor senare hittar kunden det själv.

[om inte besökt SQ1.veckan] Veckan går. Samira fortsätter att vara tyst på mötena.

[om inte sq1_holl] efterord: Bedömningen bygger på vad du valde och vad du visste, inte på hur det slutade.

[om sq1_holl och inte sq1_forslag = via_dig] efterord: Bedömningen bygger på vad du valde och vad du visste, inte på hur det slutade.

### val lamna: ”Det är Samira som har hittat det. Samira?”
om: sq1_holl och sq1_forslag = via_dig
detalj: Fyndet är hennes, och hon kan svara bäst. Hon har inte förberett sig på att prata i dag, och Lin vill ha svaret nu.
sätt: sq1_mandag = lamna
logg: Du lämnade över ordet till Samira.
nästa: SQ1.efter

### val paus: ”Ge oss fem minuter efter ditt möte, så går vi igenom det ordentligt.”
om: sq1_holl och sq1_forslag = via_dig
detalj: Samira hinner förbereda sig. Lin går in i sitt möte utan svar, och det ser ut som att ni inte var redo.
sätt: sq1_mandag = paus
logg: Du bad Lin om tid efter hennes möte.
nästa: SQ1.efter

### val svara: Svara själv utifrån underlaget, och säg att det var Samira som hittade det
om: sq1_holl och sq1_forslag = via_dig
detalj: Lin får sitt svar på en minut. Du har läst underlaget en gång, och det är Samiras fynd i din mun.
sätt: sq1_mandag = svara
logg: Du svarade själv och sa att Samira hittade det.
nästa: SQ1.efter

### val tillbaka: Tillbaka till knutpunkten
dölj: sq1_holl och sq1_forslag = via_dig
nästa: knut

## SQ1.efter: Måndag förmiddag
läge: övning

[om sq1_mandag = lamna] Samira tittar på dig en sekund. Sedan vänder hon blocket mot Lin och börjar med det hon är säker på. Det hon inte hunnit kontrollera hoppar hon över, och Lin frågar inte efter det. Det blir två minuter som hon inte valt, men de blir hennes.

[om sq1_mandag = paus] Lin går halv tio utan svar. Efter lunch tar Samira det med Lin själv, med underlaget utskrivet. Lin säger tack, kort, och att hon hade velat veta i morse.

[om sq1_mandag = svara] Lin får sitt svar på en minut och tackar dig. Samira skriver något i blocket och stryker över det.

efterord: Bedömningen bygger på vad du valde och vad du visste, inte på hur det slutade.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

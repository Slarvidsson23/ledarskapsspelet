---
fall: A2
titel: Lördagen som inte blev av
arena: forening
ansvar: samordnare
erbjudande: prov
etikett: Steg A, prov: Lördagen som inte blev av
färdighet: F5
kriterier: O1, O2, O3
kärna: se-vad
uppdrag: Du samordnar volontärerna i föreningens secondhandbutik. Butiken var stängd i lördags, och ordföranden Ronja vill ha ett besked till styrelsen.
---

// Prov för F5, nivå 1 (steg A). Samma förmåga som i Måndagsmötet, i en förening och med en ordförande som redan
// bestämt sig. Det lockande felet är att läsa ett uteblivet besked som ointresse (post 37). Inga ledtrådar.

## person gustav
namn: Gustav Hed
roll: volontär, öppnar butiken på lördagar
mandat: Har öppnat varje lördag i fyra år. Har en egen nyckel.

## person ronja
namn: Ronja Ask
roll: ordförande i föreningen
mandat: Leder styrelsen, som beslutar om schemat för volontärerna.

## fakta
a2_las: Hyresvärden bytte låscylinder i butiken i fredags. Mejlet om det gick till föreningens gemensamma adress, och den nya nyckeln ligger i ordförandens postfack.
dok_chatt: Underlag: Styrelsens chatt, söndag | Ronja 08.12: Butiken var stängd i går. Tre personer ringde mig. Någon som vet något? ¶ Nyckelskåpet: Gustavs nyckel saknas sedan lördag 07.40. ¶ Ronja 08.30: Två sms till Gustav, inget svar. ¶ Ronja 08.31: Styrelsemöte torsdag. Jag tänker att vi tar bort honom från lördagarna.

## A2.start: Söndag morgon
läge: prov
klocka: söndag vecka 44 09.05
nytt fall: ja
underlag: dok_chatt

Du läser chatten i köket med kaffet på bänken och radion på för lågt för att höra vad de säger. Ronjas meddelanden kommer i klungor, som hon skriver när hon är arg: korta, utan hälsning, ett i taget.

Fyra år. Gustav har öppnat varje lördag i fyra år, också julafton när ingen kom. Han brukar ha med sig kanelbullar i en plastpåse från affären och lägga dem på disken utan att säga något.

Ronja skriver igen, direkt till dig nu.

ronja: ”Du har kontakten med volontärerna. Kan du skriva några rader till styrelsen om vad som hände, så vi har något att gå på på torsdag?”

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val trott: ”Gustav öppnade inte och har inte svarat. Han har verkat trött på det ett tag, ärligt talat.”
detalj: Två minuter. Det är ärligt, och det stämmer med hur han varit i höstas. Styrelsen läser det som ditt omdöme.
tid: 2
sätt: bild = trott
bedöm: F5.O1 ej: Att han inte öppnat och inte svarat är iakttagelser. ”Trött på det” är ett motiv, och i en text till styrelsen inför ett beslut om honom väger det tungt.
logg: Du skrev till styrelsen att Gustav verkat trött på det.
nästa: A2.torsdag

### val privat: ”Gustav har säkert haft något privat. Vi ska inte döma innan vi vet.”
detalj: Två minuter. Det skyddar honom mot ett förhastat beslut. Ronja kommer att läsa det som att du tar hans parti.
tid: 2
sätt: bild = privat
bedöm: F5.O1 delvis: Du varnar för att döma, vilket är bra, men du lägger själv till en förklaring som ingen vet något om. Också en välvillig gissning styr hur styrelsen läser det som hänt.
logg: Du skrev till styrelsen att Gustav säkert haft något privat.
nästa: A2.torsdag

### val logg: ”Nyckeln togs ur skåpet 07.40. Butiken öppnades inte. Gustav har inte svarat på två sms. Mer vet vi inte.”
detalj: Två minuter. Det låter kallt i en chatt där alla känner honom, och Ronja vill ha ett besked, inte en loggbok.
tid: 2
sätt: bild = oppen
bedöm: F5.O1 visat: Du skrev det som faktiskt hänt, och sa vad ni inte vet. Uppgiften om nyckeln visar dessutom att han var på väg, något en tolkning hade dolt.
logg: Du skrev till styrelsen vad som hänt och vad ni inte vet.
nästa: A2.torsdag

## A2.torsdag: Före styrelsemötet
läge: prov
klocka: torsdag vecka 44 17.20

[om bild = trott] Ronja har svarat med en tumme upp. Kassören har skrivit: ”Synd, men det händer.”

[om bild = privat] Ronja har inte svarat. Kassören har skrivit: ”Absolut, men butiken måste ju vara öppen.”

[om bild = oppen] Ronja har svarat: ”Ok.” Kassören har frågat om någon vet vem som har reservnyckeln.

Styrelsemötet börjar sex, i butikens lagerrum, bland säckarna med vinterkläder som ska sorteras. Du har en timme. Gustav har fortfarande inte hört av sig.

Någon har lagt föreningens post i en hög på disken. Överst ligger ett kuvert från hyresvärden, öppnat.

### val bekrafta: Säg till Ronja att du ställer dig bakom att ta bort honom från lördagarna, så att butiken kan hållas öppen
detalj: Ingen tid alls. Butiken behöver vara öppen, och en annan volontär har sagt att hon kan ta lördagarna.
tid: 0
bedöm: F5.O2 ej: Du godtog den första förklaringen, att han inte bryr sig, utan att pröva någon annan. Det fanns uppgifter i butiken som hade kunnat säga något annat.
logg: Du ställde dig bakom att ta bort Gustav från lördagarna.
nästa: A2.motet

### val varfor: Ring Gustav och fråga varför han svek i lördags
detalj: Fem minuter, om han svarar. Han får säga sin sak. Ordet ”svek” har bestämt svaret innan han hunnit säga något.
tid: 5
bedöm: F5.O2 delvis: Du försöker få fram en annan förklaring, men frågan har redan bestämt vad som hände. Den som får frågan ”varför svek du” försvarar sig hellre än berättar.
logg: Du ringde Gustav och frågade varför han svek.
nästa: A2.motet

### val posten: Gå igenom vad som kan ha hindrat honom, och kontrollera det som går: posten, nyckelskåpet, mejlen till föreningen
detalj: Tjugo minuter av timmen före mötet, och du hinner inte sortera vinterkläderna som du lovat. Ronja ser dig läsa föreningens post och undrar vad du letar efter.
tid: 20
lär: du: a2_las
bedöm: F5.O2 visat: Du prövade fler förklaringar än den som låg närmast, och kontrollerade dem som gick att kontrollera. Ett nytt lås hade inte kommit fram i någon tolkning av hans humör.
logg: Du gick igenom posten och såg att låset bytts.
nästa: A2.motet

## A2.motet: Styrelsemötet
läge: prov
klocka: torsdag vecka 44 18.10

[om vet du a2_las] tanke: Hyresvärden bytte lås i fredags. Mejlet gick till föreningens adress. Den nya nyckeln ligger i Ronjas postfack.

Mitt i punkten om lördagarna surrar din telefon. Det är Gustav, äntligen, ett långt sms: ”Nyckeln gick inte i. Jag stod där i en halvtimme. Sedan orkade jag inte mer. Förlåt att jag inte svarat.”

Du läser upp det. Det blir tyst i lagerrummet. Ronja tittar på sina papper.

ronja: ”Han kunde ha ringt någon. Det är det jag menar. Man ringer.”

Kassören vrider på en kaffemugg. Ingen säger emot.

### val star_fast: Håll med Ronja om att han borde ha hört av sig, och föreslå att ni pratar med honom om det
detalj: Det är sant att han inte hörde av sig, och det är lättare att inte gå emot ordföranden på ett möte.
tid: 0
bedöm: F5.O3 ej: Den nya uppgiften ändrar vad som hände: han kom, och låset var bytt. Du höll fast vid frågan om att han inte hörde av sig, som nu är det minsta i saken.
logg: Du höll med Ronja om att han borde ha hört av sig.
nästa: A2.slut

### val sla_ihop: Föreslå att ni släpper det: det var ett missförstånd, och ingen behöver ta upp det mer
detalj: Det skonar både Gustav och Ronja. Nästa gång en hyresvärd skickar ett mejl hamnar det i samma inkorg.
tid: 0
bedöm: F5.O3 delvis: Du ändrade bilden av Gustav, men lade ner frågan i stället för att se vad den nya uppgiften säger om hur ni arbetar.
logg: Du föreslog att ni släpper saken.
nästa: A2.slut

### val ny_bild: Säg vad som är nytt: han var där, och låset var bytt. Föreslå att Gustav får behålla lördagarna, och att den som läser föreningens mejl säger till dem som öppnar.
detalj: Fem minuter. Om du skrev något annat i söndags får du ta tillbaka det inför styrelsen, och Ronja får höra att mejlet gick till en adress hon har hand om.
tid: 5
sätt: behaller
bedöm: F5.O3 visat: Du ändrade din bedömning när en ny uppgift kom, och sa det högt där beslutet fattas. Du lät inte den första bilden avgöra vad den nya uppgiften fick betyda.
logg: Du berättade vad som var nytt och föreslog att Gustav behåller lördagarna.
nästa: A2.slut

## A2.slut: Lördag
läge: prov
klocka: lördag vecka 45 10.00
kort: kalla_attribution, jamforelse_person_lage

[om behaller] Butiken är öppen klockan tio. På disken ligger en plastpåse från affären med kanelbullar, och en lapp i Gustavs handstil: ”Nya nyckeln funkar.”

[om inte behaller] Butiken är öppen klockan tio, med en ny volontär bakom disken. Hon vet inte var prislapparna ligger. Det ligger inga kanelbullar på disken.

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

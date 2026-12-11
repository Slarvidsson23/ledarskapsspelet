---
fall: N1
titel: Sagas ärenden
arena: offentlig
spår: norrsund
ansvar: samordnare
erbjudande: ovning
etikett: Spåret i Norrsund, steg A: Sagas ärenden
färdighet: F5
kriterier: O1, O2, O3
uppdrag: Du är biståndshandläggare på Biståndsenheten i Norrsunds kommun och samordnar ärendefördelningen. Du är inte chef. En kollega har synpunkter på den nyanställda.
---

// Spåret i Norrsund, fall 1 av 8 (steg A, F5). Biståndsenheten utreder och beslutar om stöd till äldre.
// Personerna kommer tillbaka i hela spåret. Saga är ny och tyst. Hur spelaren ser på henne här, och om spelaren
// tar reda på hur det ligger till, märks i Fördelningen och i Riktlinjen. Det lockande felet är att ta över
// Inga-Lills förklaring (hon är långsam) eller byta den mot en vänligare gissning (hon är överbelastad), i
// stället för att skilja det man sett från det man tror (post 7, 41).

## person therese
namn: Therese Wahlberg
roll: enhetschef på Biståndsenheten
mandat: Chef sedan i våras. Beslutar om ärendefördelning, arbetstid och vem som gör vad, och om insatser över handläggarnas delegation. Föredrar enhetens ärenden för nämnden.

## person ingalill
namn: Inga-Lill Holm
roll: biståndshandläggare
mandat: Tjugotvå år på enheten. Kan regelverket utantill och är den alla frågar. Har ingen chefsroll, men fördelade ärendena under sommaren.

## person kemal
namn: Kemal Aydin
roll: biståndshandläggare
mandat: Anställd i två år. Snabb, rak och bra på siffror. Gör enhetens scheman, fast ingen har bett honom.

## person saga
namn: Saga Lind
roll: biståndshandläggare
mandat: Anställd sedan juni, direkt från socionomutbildningen. Säger sällan något på mötena.

## fakta
n1_ingalill: Inga-Lill säger att Saga är för långsam och att hon inte är gjord för telefonen.
n1_fordelning: Under sommaren fördelade Inga-Lill alla nya ärenden med demensutredning till Saga, eftersom hon ”behövde lära sig”. De tar tre gånger så lång tid som andra ärenden.
n1_saga: Saga säger att hon inte vågat säga att hon har alla demensutredningarna, eftersom hon trodde att det var så det skulle vara för nya.
dok_lista: Underlag: Öppna ärenden per handläggare, måndag vecka 36 | Inga-Lill: 14 öppna, äldsta 9 dagar ¶ Kemal: 16 öppna, äldsta 11 dagar ¶ Saga: 11 öppna, äldsta 34 dagar ¶ Du: 13 öppna, äldsta 8 dagar ¶ Handläggningstid enligt riktlinjen: 30 dagar.

## N1.start: Måndag morgon
läge: övning
klocka: måndag vecka 36 08.20
nytt fall: ja
underlag: dok_lista
ledtråd: Vad har du faktiskt sett, och vad är Inga-Lills förklaring av det?
kort: kalla_attribution, jamforelse_person_lage

Biståndsenheten ligger på tredje våningen i kommunhuset i Norrsund, längst in i korridoren efter ekonomi. Det luktar kaffe och nyrengjord matta. Fönstren vetter mot busstorget.

Inga-Lill står vid din dörr med en kopp i handen. Hon har varit här i tjugotvå år och vet var varje paragraf står. Hon säger det lågt, som när man säger något för någons eget bästa.

ingalill: ”Har du sett Sagas lista? Trettiofyra dagar på det äldsta. Hon är för långsam, och hon är inte gjord för telefonen. Jag säger det bara, innan Therese ser det.”

Bakom henne, i rummet mittemot, sitter Saga med hörlurar och stängd dörr.

### val haller_med: ”Ja, jag har märkt det. Hon har nog lite svårt att komma igång.”
detalj: Inga-Lill vet vad hon talar om, och det är skönt att vara överens en måndag. Saga är inte här och kan inte säga något.
tid: 1
sätt: n1_bild = langsam
lär: du: n1_ingalill
bedöm: F5.O1 ej: Det du har sett är en siffra på en lista: trettiofyra dagar. ”Långsam” och ”inte gjord för telefonen” är Inga-Lills förklaring, och nu har du gjort den till er gemensamma.
logg: Du höll med Inga-Lill om att Saga har svårt att komma igång.
nästa: N1.innan

### val overbelastad: ”Hon är nog bara överbelastad. Det är mycket att lära sig första hösten.”
detalj: Det är vänligt, och du försvarar någon som inte är här. Det är också en förklaring som ingen har kontrollerat.
tid: 1
sätt: n1_bild = overbelastad
lär: du: n1_ingalill
bedöm: F5.O1 delvis: Du värjer dig mot Inga-Lills omdöme, men lägger själv till ett motiv. En vänlig gissning är också en gissning, och den styr hur ni pratar om Saga.
logg: Du sa att Saga nog är överbelastad.
nästa: N1.innan

### val sett: ”Det jag ser är att hennes äldsta ärende är trettiofyra dagar. Vad det beror på vet jag inte än.”
detalj: Det låter torrt, och Inga-Lill kan ta det som att du inte litar på henne. Ni har ingen förklaring när hon går.
tid: 2
sätt: n1_bild = oppen
lär: du: n1_ingalill
bedöm: F5.O1 visat: Du skilde det du har sett, en siffra, från förklaringen, och höll förklaringen öppen. Inga-Lill fick säga sitt utan att det blev er gemensamma bild.
logg: Du skilde siffran från förklaringen.
nästa: N1.innan

## N1.innan: Innan du gör något
läge: övning
klocka: måndag vecka 36 09.00
ledtråd: Vilka förklaringar finns det? Vad skulle skilja dem åt?

[om n1_bild = langsam] Inga-Lill nickar och går. Hon ser nöjd ut, på det sätt man ser ut när man fått rätt.

[om n1_bild = overbelastad] Inga-Lill höjer ett ögonbryn. ”Det är vi allihop”, säger hon och går.

[om n1_bild = oppen] Inga-Lill ser på dig en stund. ”Du får väl ta reda på det då”, säger hon, inte ovänligt.

Therese har bett dig ta fram en bild av ärendeläget till veckomötet på torsdag. Sagas siffra kommer att synas där, oavsett vad du gör.

tanke: Trettiofyra dagar kan betyda flera saker. Hon kan vara långsam. Hon kan ha fått tyngre ärenden. Något kan ha fastnat hos någon annan.

### val therese: Säg till Therese att Saga behöver stöd med tempot, innan torsdagens möte
detalj: Det är omtänksamt att förvarna, och chefen ska veta. Det bygger på att det handlar om tempo.
tid: 5
bedöm: F5.O2 ej: Du gick till chefen med en förklaring som ingen prövat. Om det inte handlar om tempo har du gett Therese en bild av Saga som är svår att ta tillbaka.
logg: Du sa till Therese att Saga behöver stöd med tempot.
nästa: N1.saga

### val kemal: Fråga Kemal, som sitter bredvid Saga, vad han tror
detalj: Fem minuter, och han ser henne varje dag. Han säger vad han tycker.
tid: 5
bedöm: F5.O2 delvis: Du sökte en annan bild, vilket är bra. Men du frågade efter en tolkning, inte efter något som går att kontrollera. Nu finns det två gissningar i stället för en.
logg: Du frågade Kemal vad han tror om Saga.
nästa: N1.saga

### val arendetyper: Ta fram vilka slags ärenden var och en har, och vem som fördelade dem i somras
detalj: En halvtimme i verksamhetssystemet en måndag när du har egna ärenden. Det kan visa sig att det inte finns något att se.
tid: 30
sätt: n1_kollat
lär: du: n1_fordelning
bedöm: F5.O2 visat: Du sökte något som skiljer förklaringarna åt: om ärendena är olika tunga. Det går att kontrollera, och det svarar på frågan oavsett vilken förklaring som stämmer.
logg: Du tog fram vilka ärenden var och en har och vem som fördelade dem.
nästa: N1.saga

## N1.saga: Samtidigt hos Saga
perspektiv: saga
klocka: måndag vecka 36 11.30

Saga har hörlurarna på för att slippa höra korridoren, inte för att lyssna på något. På skärmen har hon fyra utredningar öppna. Alla fyra handlar om minnet. Alla fyra kräver läkarintyg, anhörigsamtal och hembesök, och två av de anhöriga är arga.

Hon har räknat på det. Om hon tar en i taget blir den sista klar i november.

Ingen har sagt att de andra har andra slags ärenden. Hon antog att det var så det var för den som är ny. Man klagar inte första hösten. Man gör sitt bästa och hoppas att ingen ser listan.

[om n1_bild = langsam] I korridoren hör hon Inga-Lills röst och sitt eget namn. Hon skruvar upp ljudet, fast det inte spelas något.

### val vidare: Vidare
nästa: N1.torsdag

## N1.torsdag: Torsdag före mötet
läge: övning
klocka: torsdag vecka 36 08.45
ledtråd: Vad säger det nya om hur Saga fått sina ärenden, och inte bara om Saga?

[om n1_kollat] tanke: Elva av Sagas ärenden är demensutredningar. Inga-Lill och Kemal har inga. Det var Inga-Lill som fördelade dem i somras.

[om inte n1_kollat] På väg till mötet stannar Saga dig i korridoren. Hon tittar ner i golvet.

[om inte n1_kollat] saga: ”Jag vet att min lista ser dålig ut. Alla mina är demensutredningar. Inga-Lill sa att jag behövde lära mig dem. Jag trodde att det var så det skulle vara.”

[om n1_kollat] Saga kommer förbi din dörr med en pärm. Du frågar hur hon har det, och hon säger det till sist, tyst: att hon inte vågat säga att hon har alla demensutredningarna.

Mötet börjar om en kvart. Therese har ärendeläget uppe på skärmen.

### val sla_ihop: Säg på mötet att Saga har haft det tufft men är på väg, och gå vidare
detalj: Det skyddar Saga och undviker en diskussion om Inga-Lills fördelning inför alla. Ingen behöver ta ställning till något.
tid: 1
lär: du: n1_saga
bedöm: F5.O3 delvis: Du ändrade bilden av Saga, men lade ner frågan. Det nya säger något om hur ärendena fördelas, och det ligger kvar oförändrat till nästa nyanställd.
logg: Du sa att Saga haft det tufft men är på väg.
nästa: N1.slut

### val tempo: Håll fast vid att Saga behöver stöd med tempot, men nämn att hon har tunga ärenden
detalj: Det är sant att hon behöver stöd, och du slipper backa från det du sagt i veckan.
tid: 2
lär: du: n1_saga
bedöm: F5.O3 ej: Det nya ändrar vad som hänt: listan speglar fördelningen, inte tempot. Du höll fast vid den del av den första bilden som nu är det minsta i saken.
logg: Du höll fast vid att Saga behöver stöd med tempot.
nästa: N1.slut

### val fordelningen: Säg att listan speglar hur ärendena fördelades i somras, och föreslå att ni ser över fördelningen av de tunga utredningarna
detalj: Inga-Lill sitter i rummet, och det var hon som fördelade. Det kan bli en tyst minut.
tid: 5
sätt: n1_saga_hord
öka: saga_utrymme 1
lär: du: n1_saga
förtroende: saga +1 | Någon såg vad listan faktiskt visade och sa det högt. | 7, 41
bedöm: F5.O3 visat: Du lät det nya ändra bilden, inte bara av Saga utan av vad som hänt: ärendena var olika tunga och fördelade på ett visst sätt. Du tog det dit det kan ändras.
logg: Du sa att listan speglar fördelningen och föreslog att ni ser över den.
nästa: N1.slut

## N1.slut: Veckan efter
läge: övning
klocka: torsdag vecka 37 16.10

[om n1_saga_hord] Therese har ändrat fördelningen: demensutredningarna går nu runt. Inga-Lill tog två själv, utan att säga något. På fredagen står Saga i din dörr med en fråga om ett läkarintyg. Det är första gången hon frågar något.

[om inte n1_saga_hord] Saga har fortfarande alla demensutredningarna. Listan ser lite bättre ut, eftersom hon jobbat kvällar. Hon säger hej i korridoren, och sedan ingenting.

tanke: Övningen är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

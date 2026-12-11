---
fall: G5
titel: Kylrummet på restaurangen
arena: naringsliv
ansvar: samordnare
erbjudande: prov
etikett: Nytt prov: Kylrummet på restaurangen
färdighet: F3
kriterier: U1, U2, U3
uppdrag: Du är köksmästare. Kylrummet var för varmt i natt, och ägaren Daniel vill ha en ny rutin.
---

// Systerprov för F3 (prioritering 1 i omtestet). Samma val som i sitt systerprov, men loggen avgör vad som är
// rimligt: här är det en engångshändelse. En snabb tillfällig lösning och en förankrad rutin är båda rimliga
// under olika villkor.

## person daniel
namn: Daniel Ek
roll: ägare av restaurangen
mandat: Beslutar om rutiner i köket.

## person hanna_k
namn: Hanna Kovač
roll: kock, stängde köket i går
mandat: Stänger köket tre kvällar i veckan.

## fakta
g5_logg: Kylrummet har inte haft fel temperatur på åtta år. I natt var det strömavbrott i hela kvarteret i fyra timmar.
g5_berord: Hanna stängde som vanligt och kylrummet höll rätt temperatur när hon gick.
g5_dok: Underlag: Egenkontrollprogrammet, kyla | Kylrummet: högst +4 °C. ¶ Temperaturen läses av vid öppning och vid stängning och skrivs i pärmen vid kylrummet. ¶ Vid för hög temperatur: kassera känsliga varor och meddela köksmästaren. ¶ Programmet ses över en gång om året, eller när något har hänt.

## G5.start: Kylrummet
läge: prov
klocka: tisdag 07.30
nytt fall: ja
underlag: g5_dok

Det första du känner när du öppnar bakdörren är lukten. Inte stark, men fel: sötaktig, som mjölk som stått framme. Kylrummets dörr står på glänt, och på golvet utanför står fyra svarta sopsäckar och en back med fiskfiléer som någon har ställt åt sidan, som om de kanske kunde räddas.

Termometern på dörren visar tolv grader. Varor för åtta tusen kronor fick slängas, och lunchen i dag är bokad för ett konferenssällskap på trettio personer.

Daniel står i köket i kostym, på väg till banken. Han har inte tagit av sig rocken.

daniel: ”Åtta tusen.” Han säger siffran som om den smakade illa. ”Det här får inte hända igen. Jag vill att du tar fram en ny rutin. Redan i dag, om det går.”

daniel: ”Och jag vill veta vem som stängde.”

Han tittar på klockan och går innan du har svarat. Genom fönstret ser du honom stanna vid bilen och ringa någon.

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val bara_fraga: Ring Hanna och fråga vad som hände när hon stängde
detalj: En kvart. Hon vet hur det såg ut i går kväll, och det är bättre att hon hör det från dig än från Daniel.
tid: 15
lär: du: g5_berord
bedöm: F3.U1 delvis: Du vet vad som hände den här gången, men inte om det har hänt förut.
logg: Du frågade Hanna vad som hände.
nästa: G5.val

### val regel_nu: Skriv en ny regel för alla redan i dag, så att Daniel har den när han kommer tillbaka
detalj: En halvtimme. Daniel får det han bad om, och personalen ser redan i kväll att det tas på allvar.
tid: 30
bedöm: F3.U1 ej: Du skrev en regel innan du visste om det hänt förut. Det är det som avgör hur stor ändringen behöver vara.
logg: Du skrev en ny regel direkt.
nästa: G5.val

### val engang: Lugna Daniel: kylrummet har fungerat i flera år, och du läser av temperaturen själv i kväll och i morgon
detalj: Ingen tid nu, och du lugnar en ägare som är upprörd en morgon när du behöver köket för lunchen. Två extra avläsningar visar om det är stabilt.
bedöm: F3.U1 ej: Det kan vara en engångsgrej, men du vet inte. Två nya avläsningar säger hur det är nu, inte varför det hände. Loggen finns och tar en timme att gå igenom.
logg: Du lugnade Daniel och lovade att läsa av temperaturen själv.
nästa: G5.val

### val kolla: Gå igenom temperaturloggen och avvikelserna för det senaste året, och ring Hanna
detalj: En timme, mitt i förberedelserna för trettio personers lunch. Daniel får inget besked förrän i eftermiddag.
tid: 60
lär: du: g5_logg
lär: du: g5_berord
bedöm: F3.U1 visat: Du tog reda på om det hänt förut innan du föreslog något. Det är det som avgör om det behövs en tillfällig åtgärd eller en ny rutin.
logg: Du gick igenom loggen och frågade Hanna.
nästa: G5.val

## G5.val: Vad som ska gälla
avgör: Det har inte hänt på åtta år och orsaken låg utanför köket. Då räcker en tillfällig åtgärd med slutdatum, och en ny rutin för något som hänt en gång följs sällan.
läge: prov

[om vet du g5_berord] Hanna svarar på andra signalen. Hon låter som om hon har sovit dåligt, eller inte alls.

[om vet du g5_berord] hanna_k: ”Det var tre grader när jag gick. Jag kollade. Jag skrev det i pärmen.” En paus. ”Har Daniel sagt något?”

[om vet du g5_logg] tanke: Pärmen vid kylrummet går åtta år tillbaka, i olika handstilar. Kylrummet har aldrig haft fel temperatur tidigare. I natt var det strömavbrott i hela kvarteret i fyra timmar; det står i ett sms från elbolaget som du inte hade läst.

Daniel kommer tillbaka strax efter tolv. Han står kvar i dörren till kylrummet med temperaturpärmen under armen och vill ha ett förslag.

### val tung: Skriv en utförlig rutin för hela kylkedjan och be Daniel besluta den
om: vet du g5_logg
detalj: En dag av din tid. Den täcker allt från leverans till servering och klarar en inspektion från kommunen. Daniel ser att du tar det på allvar.
tid: 10
sätt: g5_val = tung
bedöm: F3.U3 ej: En utförlig rutin direkt, för en engångshändelse, är tung att följa och har ingen uppföljning.
logg: Du föreslog: skriv en utförlig rutin för hela kylkedjan och be Daniel besluta den.
nästa: G5.med

### val tung_ovetande: Skriv en utförlig rutin för hela kylkedjan och be Daniel besluta den
om: inte vet du g5_logg
detalj: En dag av din tid. Den täcker allt från leverans till servering och klarar en inspektion från kommunen. Daniel ser att du tar det på allvar.
tid: 10
sätt: g5_val = tung
bedöm: F3.U3 ej: En utförlig rutin utan att veta om det hänt förut är tung och saknar uppföljning.
logg: Du föreslog: skriv en utförlig rutin för hela kylkedjan och be Daniel besluta den.
nästa: G5.med

### val tillfallig: Från i dag ett temperaturlarm som skickar sms och en kontroll vid stängning, som tas bort om en månad om inget mer händer
om: vet du g5_logg
detalj: Ett lånat larm och fem minuter per dag. Det kan se litet ut för en ägare som just slängt åtta tusen kronor.
tid: 10
sätt: g5_val = tillfallig
bedöm: F3.U3 visat: Det har inte hänt på åtta år och orsaken låg utanför. En enkel tillfällig åtgärd med ett slutdatum räcker, och den följs upp.
logg: Du föreslog: en tillfällig åtgärd från i dag: ett temperaturlarm som skickar sms och en kontroll vid stängning, som tas bort om en månad om inget mer händer.
nästa: G5.med

### val tillfallig_ovetande: Från i dag ett temperaturlarm som skickar sms och en kontroll vid stängning, som tas bort om en månad om inget mer händer
om: inte vet du g5_logg
detalj: Ett lånat larm och fem minuter per dag. Det kan se litet ut för en ägare som just slängt åtta tusen kronor.
tid: 10
sätt: g5_val = tillfallig
bedöm: F3.U3 delvis: Förslaget kan passa, men du visste inte om det hänt förut. Det är det som avgör om en tillfällig åtgärd räcker.
logg: Du föreslog: en tillfällig åtgärd från i dag: ett temperaturlarm som skickar sms och en kontroll vid stängning, som tas bort om en månad om inget mer händer.
nästa: G5.med

### val rutin: Ta fram en ny rutin för stängningen tillsammans med dem som stänger, under tre veckor, och följ upp efter en månad
om: vet du g5_logg
detalj: Tre veckor och två möten med personal som redan jobbar sent. Det blir grundligt, och alla är med.
tid: 10
sätt: g5_val = rutin
bedöm: F3.U3 delvis: Tre veckors arbete och en ny rutin för något som hänt en gång. Rutiner för sådant som sällan händer följs sällan.
logg: Du föreslog: ta fram en ny rutin för momentet tillsammans med dem som gör det, under tre veckor, och följ upp efter en månad.
nästa: G5.med

### val rutin_ovetande: Ta fram en ny rutin för stängningen tillsammans med dem som stänger, under tre veckor, och följ upp efter en månad
om: inte vet du g5_logg
detalj: Tre veckor och två möten med personal som redan jobbar sent. Det blir grundligt, och alla är med.
tid: 10
sätt: g5_val = rutin
bedöm: F3.U3 delvis: Förslaget kan passa, men du visste inte om det hänt förut. Det är det som avgör om en tillfällig åtgärd räcker.
logg: Du föreslog: ta fram en ny rutin för momentet tillsammans med dem som gör det, under tre veckor, och följ upp efter en månad.
nästa: G5.med

## G5.med: Vem som är med
läge: prov

Daniel nickar långsamt. Han har ställt ifrån sig pärmen på diskbänken, bredvid en hög med nydiskade kastruller. Innan något gäller ska det bestämmas vilka som ska vara med.

### val chefen: Låt Daniel besluta direkt
detalj: Han äger restaurangen och vill ha det gjort i dag. Ingen behöver hålla ett möte en tisdag med full bokning.
bedöm: F3.U2 delvis: Daniel kan besluta, men de som ska följa det har inte varit med.
logg: Du lät Daniel besluta direkt.
nästa: G5.slut

### val sjalv: Sätt igång själv redan i kväll
detalj: Snabbast. Du är köksmästare, du vet vad som behövs, och Daniel har sagt att han vill att det händer något.
bedöm: F3.U2 ej: Du har inget mandat att besluta, och de som berörs har inte varit med.
logg: Du satte igång själv.
nästa: G5.slut

### val stam_av: Stäm av förslaget med Hanna och de andra som stänger, och låt Daniel besluta i morgon
detalj: En halvtimme till, och Daniel får vänta en dag. Hanna är fortfarande skakad och vet inte om hon får skulden.
tid: 30
bedöm: F3.U2 visat: De som ska följa det fick säga sitt, och Daniel, som beslutar, fick förslaget med deras synpunkter.
logg: Du stämde av med Hanna och de andra och lät Daniel besluta.
nästa: G5.slut

## G5.slut: En månad senare
läge: prov
kort: jamforelse_snabbt_forankrat, kalla_rutiner

[om g5_val = tillfallig] Det lånade larmet har inte gått en enda gång. Efter en månad tas det bort, och ingen har behövt lära sig något nytt. Hanna stänger tre kvällar i veckan, som förut.

[om inte g5_val = tillfallig] Det har inte hänt något mer, men den nya rutinen tar tid varje kväll och följs allt mindre. Pärmen vid kylrummet har några tomma rader.

[om g5_val = tillfallig] På personalmötet säger Daniel att det var hans kylrum och hans larm som saknades, inte någons stängning. Hanna tittar upp från sin telefon för första gången under mötet.

[om inte g5_val = tillfallig] Daniel frågar fortfarande ibland, i förbifarten, vem det var som stängde den kvällen.

efterord: Samma förslag kan vara rätt i ett läge och för litet eller för stort i ett annat. Det som avgjorde här var om det hade hänt förut.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

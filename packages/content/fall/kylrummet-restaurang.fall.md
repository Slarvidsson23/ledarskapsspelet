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

Kylrummet höll tolv grader i morse. Varor för åtta tusen kronor fick slängas.

daniel: ”Det här får inte hända igen. Kan du ta fram en ny rutin redan i dag?”

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val regel_nu: Skriv en ny regel för alla redan i dag
detalj: Kostar en halvtimme.
tid: 30
bedöm: F3.U1 ej: Du skrev en regel innan du visste om det hänt förut. Det är det som avgör hur stor ändringen behöver vara.
logg: Du skrev en ny regel direkt.
nästa: G5.val

### val kolla: Titta i temperaturloggen och avvikelserna för det senaste året, och fråga Hanna vad som hände
detalj: Kostar en timme. Daniel vill gärna ha något beslutat i dag.
tid: 60
lär: du: g5_logg
lär: du: g5_berord
bedöm: F3.U1 visat: Du tog reda på om det hänt förut innan du föreslog något. Det är det som avgör om det behövs en tillfällig åtgärd eller en ny rutin.
logg: Du gick igenom loggen och frågade Hanna.
nästa: G5.val

### val bara_fraga: Fråga Hanna vad som hände
detalj: Kostar en kvart.
tid: 15
lär: du: g5_berord
bedöm: F3.U1 delvis: Du vet vad som hände den här gången, men inte om det har hänt förut.
logg: Du frågade Hanna vad som hände.
nästa: G5.val

### val engang: Säg att det nog var en engångsgrej
detalj: Kostar ingenting.
bedöm: F3.U1 ej: Det kan vara sant, men du vet inte. Loggen finns och tar en timme att gå igenom.
logg: Du sa att det nog var en engångsgrej.
nästa: G5.val

## G5.val: Vad som ska gälla
läge: prov

[om vet du g5_berord] hanna_k: ”Det var tre grader när jag gick. Jag kollade.”

[om vet du g5_logg] tanke: Kylrummet har inte haft fel temperatur på åtta år. I natt var det strömavbrott i hela kvarteret i fyra timmar.

Daniel står kvar i dörren till kylrummet med temperaturpärmen under armen. Han vill ha ett förslag.

### val tillfallig: En tillfällig åtgärd från i dag: ett temperaturlarm som skickar sms och en kontroll vid stängning, som tas bort om en månad om inget mer händer
om: vet du g5_logg
detalj: Kostar ett lånat larm och fem minuter per dag.
tid: 10
sätt: g5_val = tillfallig
bedöm: F3.U3 visat: Det har inte hänt på åtta år och orsaken låg utanför. En enkel tillfällig åtgärd med ett slutdatum räcker, och den följs upp.
logg: Du föreslog: en tillfällig åtgärd från i dag: ett temperaturlarm som skickar sms och en kontroll vid stängning, som tas bort om en månad om inget mer händer.
nästa: G5.med

### val tillfallig_ovetande: En tillfällig åtgärd från i dag: ett temperaturlarm som skickar sms och en kontroll vid stängning, som tas bort om en månad om inget mer händer
om: inte vet du g5_logg
detalj: Kostar ett lånat larm och fem minuter per dag.
tid: 10
sätt: g5_val = tillfallig
bedöm: F3.U3 delvis: Förslaget kan passa, men du visste inte om det hänt förut. Det är det som avgör om en tillfällig åtgärd räcker.
logg: Du föreslog: en tillfällig åtgärd från i dag: ett temperaturlarm som skickar sms och en kontroll vid stängning, som tas bort om en månad om inget mer händer.
nästa: G5.med

### val rutin: Ta fram en ny rutin för momentet tillsammans med dem som gör det, under tre veckor, och följ upp efter en månad
om: vet du g5_logg
detalj: Kostar tre veckor och två möten.
tid: 10
sätt: g5_val = rutin
bedöm: F3.U3 delvis: Tre veckors arbete och en ny rutin för något som hänt en gång. Rutiner för sådant som sällan händer följs sällan.
logg: Du föreslog: ta fram en ny rutin för momentet tillsammans med dem som gör det, under tre veckor, och följ upp efter en månad.
nästa: G5.med

### val rutin_ovetande: Ta fram en ny rutin för momentet tillsammans med dem som gör det, under tre veckor, och följ upp efter en månad
om: inte vet du g5_logg
detalj: Kostar tre veckor och två möten.
tid: 10
sätt: g5_val = rutin
bedöm: F3.U3 delvis: Förslaget kan passa, men du visste inte om det hänt förut. Det är det som avgör om en tillfällig åtgärd räcker.
logg: Du föreslog: ta fram en ny rutin för momentet tillsammans med dem som gör det, under tre veckor, och följ upp efter en månad.
nästa: G5.med

### val tung: Skriv en utförlig rutin för hela kylkedjan och be Daniel besluta den
om: vet du g5_logg
detalj: Kostar en dag av din tid.
tid: 10
sätt: g5_val = tung
bedöm: F3.U3 ej: En utförlig rutin direkt, för en engångshändelse, är tung att följa och har ingen uppföljning.
logg: Du föreslog: skriv en utförlig rutin för hela kylkedjan och be Daniel besluta den.
nästa: G5.med

### val tung_ovetande: Skriv en utförlig rutin för hela kylkedjan och be Daniel besluta den
om: inte vet du g5_logg
detalj: Kostar en dag av din tid.
tid: 10
sätt: g5_val = tung
bedöm: F3.U3 ej: En utförlig rutin utan att veta om det hänt förut är tung och saknar uppföljning.
logg: Du föreslog: skriv en utförlig rutin för hela kylkedjan och be Daniel besluta den.
nästa: G5.med

## G5.med: Vem som är med
läge: prov

Innan det gäller ska det bestämmas vilka som ska vara med.

### val stam_av: Stäm av förslaget med Hanna och de andra som berörs, och låt Daniel besluta
detalj: Kostar en halvtimme till.
tid: 30
bedöm: F3.U2 visat: De som ska följa det fick säga sitt, och Daniel, som beslutar, fick förslaget med deras synpunkter.
logg: Du stämde av med Hanna och de andra och lät Daniel besluta.
nästa: G5.slut

### val chefen: Låt Daniel besluta direkt
detalj: Kostar ingenting.
bedöm: F3.U2 delvis: Daniel kan besluta, men de som ska följa det har inte varit med.
logg: Du lät Daniel besluta direkt.
nästa: G5.slut

### val sjalv: Sätt igång själv. Det är bråttom.
detalj: Snabbast. Det är bråttom, och du vet vad som behövs.
bedöm: F3.U2 ej: Du har inget mandat att besluta, och de som berörs har inte varit med.
logg: Du satte igång själv.
nästa: G5.slut

## G5.slut: En månad senare
läge: prov
kort: jamforelse_snabbt_forankrat, kalla_rutiner

[om g5_val = tillfallig] Det lånade larmet har inte gått en enda gång. Efter en månad tas det bort, och ingen har behövt lära sig något nytt.

[om inte g5_val = tillfallig] Det har inte hänt något mer, men den nya rutinen tar tid varje kväll och följs allt mindre.

tanke: Provet är slut. Samma förslag kan vara rätt i ett läge och för litet eller för stort i ett annat. Det som avgjorde här var om det hade hänt förut.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

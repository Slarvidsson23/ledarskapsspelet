---
fall: G6
titel: Kylrummet i skolköket
arena: offentlig
ansvar: samordnare
erbjudande: prov
etikett: Nytt prov: Kylrummet i skolköket
färdighet: F3
kriterier: U1, U2, U3
uppdrag: Du är kock i skolköket. Kylrummet var för varmt i morse, och kostchefen Malin vill ha en ny rutin.
---

// Systerprov för F3 (prioritering 1 i omtestet). Samma val som i sitt systerprov, men loggen avgör vad som är
// rimligt: här har det hänt flera gånger förut. En snabb tillfällig lösning och en förankrad rutin är båda rimliga
// under olika villkor.

## person malin
namn: Malin Sjöberg
roll: kostchef i kommunen
mandat: Beslutar om rutiner i skolköken.

## person yusuf
namn: Yusuf Ali
roll: köksbiträde, städade kylrummet i fredags
mandat: Städar kylrummet varje fredag efter lunch.

## fakta
g6_logg: Kylrummet har haft för hög temperatur fyra gånger i år. Alla gånger efter fredagsstädningen, när dörren ställs upp för att mattorna ska torka.
g6_berord: Yusuf ställde upp dörren under fredagsstädningen, som han har lärt sig av den han tog över efter.
g6_dok: Underlag: Egenkontrollprogrammet, kyla | Kylrummet: högst +4 °C. ¶ Temperaturen läses av vid öppning och vid stängning och skrivs i loggboken i dörrfickan. ¶ Vid för hög temperatur: kassera känsliga varor och meddela kostchefen. ¶ Programmet ses över en gång om året, eller när något har hänt.

## G6.start: Kylrummet
läge: prov
klocka: måndag 06.45
nytt fall: ja
underlag: g6_dok

Kylrummet höll elva grader i morse. Varor för sex tusen kronor fick slängas.

malin: ”Det här får inte hända igen. Kan du ta fram en ny rutin redan i dag?”

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val regel_nu: Skriv en ny regel för alla redan i dag
detalj: Kostar en halvtimme.
tid: 30
bedöm: F3.U1 ej: Du skrev en regel innan du visste om det hänt förut. Det är det som avgör hur stor ändringen behöver vara.
logg: Du skrev en ny regel direkt.
nästa: G6.val

### val kolla: Titta i temperaturloggen och avvikelserna för det senaste året, och fråga Yusuf vad som hände
detalj: Kostar en timme. Malin vill gärna ha något beslutat i dag.
tid: 60
lär: du: g6_logg
lär: du: g6_berord
bedöm: F3.U1 visat: Du tog reda på om det hänt förut innan du föreslog något. Det är det som avgör om det behövs en tillfällig åtgärd eller en ny rutin.
logg: Du gick igenom loggen och frågade Yusuf.
nästa: G6.val

### val bara_fraga: Fråga Yusuf vad som hände
detalj: Kostar en kvart.
tid: 15
lär: du: g6_berord
bedöm: F3.U1 delvis: Du vet vad som hände den här gången, men inte om det har hänt förut.
logg: Du frågade Yusuf vad som hände.
nästa: G6.val

### val engang: Säg att det nog var en engångsgrej
detalj: Kostar ingenting.
bedöm: F3.U1 ej: Det kan vara sant, men du vet inte. Loggen finns och tar en timme att gå igenom.
logg: Du sa att det nog var en engångsgrej.
nästa: G6.val

## G6.val: Vad som ska gälla
läge: prov

[om vet du g6_berord] yusuf: ”Vi ställer alltid upp dörren när mattorna torkar. Det har man alltid gjort.”

[om vet du g6_logg] tanke: Kylrummet har haft för hög temperatur fyra gånger i år. Alla gånger efter fredagsstädningen, när dörren ställs upp för att mattorna ska torka.

Malin vill ha ett förslag.

### val tillfallig: En tillfällig åtgärd från i dag: ett temperaturlarm som skickar sms och en kontroll vid stängning, som tas bort om en månad om inget mer händer
om: vet du g6_logg
detalj: Kostar ett lånat larm och fem minuter per dag.
tid: 10
sätt: g6_val = tillfallig
bedöm: F3.U3 delvis: Den tillfälliga åtgärden hjälper nu, men det har hänt fyra gånger, alltid vid samma moment. Den tas bort innan orsaken är åtgärdad.
logg: Du föreslog: en tillfällig åtgärd från i dag: ett temperaturlarm som skickar sms och en kontroll vid stängning, som tas bort om en månad om inget mer händer.
nästa: G6.med

### val tillfallig_ovetande: En tillfällig åtgärd från i dag: ett temperaturlarm som skickar sms och en kontroll vid stängning, som tas bort om en månad om inget mer händer
om: inte vet du g6_logg
detalj: Kostar ett lånat larm och fem minuter per dag.
tid: 10
sätt: g6_val = tillfallig
bedöm: F3.U3 delvis: Förslaget kan passa, men du visste inte om det hänt förut. Det är det som avgör om en tillfällig åtgärd räcker.
logg: Du föreslog: en tillfällig åtgärd från i dag: ett temperaturlarm som skickar sms och en kontroll vid stängning, som tas bort om en månad om inget mer händer.
nästa: G6.med

### val rutin: Ta fram en ny rutin för momentet tillsammans med dem som gör det, under tre veckor, och följ upp efter en månad
om: vet du g6_logg
detalj: Kostar tre veckor och två möten.
tid: 10
sätt: g6_val = rutin
bedöm: F3.U3 visat: Det har hänt fyra gånger vid samma moment. En rutin som tas fram med dem som gör momentet, och följs upp, ändrar det som återkommer.
logg: Du föreslog: ta fram en ny rutin för momentet tillsammans med dem som gör det, under tre veckor, och följ upp efter en månad.
nästa: G6.med

### val rutin_ovetande: Ta fram en ny rutin för momentet tillsammans med dem som gör det, under tre veckor, och följ upp efter en månad
om: inte vet du g6_logg
detalj: Kostar tre veckor och två möten.
tid: 10
sätt: g6_val = rutin
bedöm: F3.U3 delvis: Förslaget kan passa, men du visste inte om det hänt förut. Det är det som avgör om en tillfällig åtgärd räcker.
logg: Du föreslog: ta fram en ny rutin för momentet tillsammans med dem som gör det, under tre veckor, och följ upp efter en månad.
nästa: G6.med

### val tung: Skriv en utförlig rutin för hela kylkedjan och be Malin besluta den
om: vet du g6_logg
detalj: Kostar en dag av din tid.
tid: 10
sätt: g6_val = tung
bedöm: F3.U3 ej: En utförlig rutin skriven över huvudet på dem som gör momentet följs sällan, och den har ingen uppföljning.
logg: Du föreslog: skriv en utförlig rutin för hela kylkedjan och be Malin besluta den.
nästa: G6.med

### val tung_ovetande: Skriv en utförlig rutin för hela kylkedjan och be Malin besluta den
om: inte vet du g6_logg
detalj: Kostar en dag av din tid.
tid: 10
sätt: g6_val = tung
bedöm: F3.U3 ej: En utförlig rutin utan att veta om det hänt förut är tung och saknar uppföljning.
logg: Du föreslog: skriv en utförlig rutin för hela kylkedjan och be Malin besluta den.
nästa: G6.med

## G6.med: Vem som är med
läge: prov

Innan det gäller ska det bestämmas vilka som ska vara med.

### val stam_av: Stäm av förslaget med Yusuf och de andra som berörs, och låt Malin besluta
detalj: Kostar en halvtimme till.
tid: 30
bedöm: F3.U2 visat: De som ska följa det fick säga sitt, och Malin, som beslutar, fick förslaget med deras synpunkter.
logg: Du stämde av med Yusuf och de andra och lät Malin besluta.
nästa: G6.slut

### val chefen: Låt Malin besluta direkt
detalj: Kostar ingenting.
bedöm: F3.U2 delvis: Malin kan besluta, men de som ska följa det har inte varit med.
logg: Du lät Malin besluta direkt.
nästa: G6.slut

### val sjalv: Sätt igång själv. Det är bråttom.
detalj: Snabbast. Det är bråttom, och du vet vad som behövs.
bedöm: F3.U2 ej: Du har inget mandat att besluta, och de som berörs har inte varit med.
logg: Du satte igång själv.
nästa: G6.slut

## G6.slut: En månad senare
läge: prov
kort: jamforelse_snabbt_forankrat, kalla_rutiner

[om g6_val = rutin] Rutinen för fredagsstädningen följs, och kylrummet har inte haft fel temperatur en enda måndag.

[om inte g6_val = rutin] Kylrummet har varit för varmt en måndag till under månaden.

tanke: Provet är slut. Samma förslag kan vara rätt i ett läge och för litet eller för stort i ett annat. Det som avgjorde här var om det hade hänt förut.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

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

Måndag morgon, kvart i sju. Skolköket är tyst på det sätt som bara stora kök är innan någon har slagit på fläktarna. Lysrören blinkar till innan de tänds. På bänken står fyrahundra portionsformar staplade, redo för dagens lunch: köttbullar, potatis, sås.

Termometern på kylrummets dörr visar elva grader. Mjölken, grädden och köttfärsen får slängas, varor för sex tusen kronor, och lunchen måste göras om på en timme med det som finns i frysen.

Malin ringer tio minuter efter att du skickat sms:et. Hon kör bil; du hör blinkersen.

malin: ”Sex tusen. Och fyrahundra barn som ska ha mat.” En kort tystnad. ”Det här får inte hända igen. Kan du ta fram en ny rutin redan i dag? Jag har förvaltningen på mig om det här kommer ut.”

Hon lägger på innan du hinner fråga något. Yusuf kommer in genom bakdörren, sätter på sig förklädet och stannar när han ser sopsäckarna.

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val regel_nu: Skriv en ny regel för alla redan i dag
detalj: En halvtimme. Malin får något redan före lunch, och alla som jobbar i köket i eftermiddag vet vad som gäller.
tid: 30
bedöm: F3.U1 ej: Du skrev en regel innan du visste om det hänt förut. Det är det som avgör hur stor ändringen behöver vara.
logg: Du skrev en ny regel direkt.
nästa: G6.val

### val kolla: Titta i temperaturloggen och avvikelserna för det senaste året, och fråga Yusuf vad som hände
detalj: En timme, samma morgon som lunchen ska göras om från grunden. Malin får vänta på besked.
tid: 60
lär: du: g6_logg
lär: du: g6_berord
bedöm: F3.U1 visat: Du tog reda på om det hänt förut innan du föreslog något. Det är det som avgör om det behövs en tillfällig åtgärd eller en ny rutin.
logg: Du gick igenom loggen och frågade Yusuf.
nästa: G6.val

### val bara_fraga: Fråga Yusuf vad som hände
detalj: En kvart. Han står ju här, och det är bättre att fråga medan han minns än att låta det bli ett förhör sen.
tid: 15
lär: du: g6_berord
bedöm: F3.U1 delvis: Du vet vad som hände den här gången, men inte om det har hänt förut.
logg: Du frågade Yusuf vad som hände.
nästa: G6.val

### val engang: Lugna kostchefen: köket har inte haft problemet förut, och du läser av temperaturen själv i dag och i morgon
detalj: Ingen tid nu, och det lugnar en kostchef som oroar sig för förvaltningen. Två extra avläsningar visar om det är stabilt.
bedöm: F3.U1 ej: Det kan vara en engångsgrej, men du vet inte. Två nya avläsningar säger hur det är nu, inte varför det hände. Loggen finns och tar en timme att gå igenom.
logg: Du lugnade kostchefen och lovade att läsa av temperaturen själv.
nästa: G6.val

## G6.val: Vad som ska gälla
avgör: Det har hänt fyra gånger, alltid vid samma moment. Då ändrar en tillfällig åtgärd ingenting i orsaken, och det som behövs är en rutin för momentet, tagen fram med dem som gör det.
läge: prov

[om vet du g6_berord] Yusuf vrider på förklädesbandet medan han pratar.

[om vet du g6_berord] yusuf: ”Vi ställer alltid upp dörren när mattorna torkar. Det har man alltid gjort.” Han ser på sopsäckarna. ”Det var Gun som visade mig. Hon gjorde så i tjugo år.”

[om vet du g6_logg] tanke: Kylrummet har haft för hög temperatur fyra gånger i år. Alla gånger efter fredagsstädningen, när dörren ställs upp för att mattorna ska torka.

Malin vill ha ett förslag.

### val tillfallig: En tillfällig åtgärd från i dag: ett temperaturlarm som skickar sms och en kontroll vid stängning, som tas bort om en månad om inget mer händer
om: vet du g6_logg
detalj: Ett lånat larm och fem minuter per dag. Det går att ha på plats i eftermiddag, och det kostar nästan ingenting.
tid: 10
sätt: g6_val = tillfallig
bedöm: F3.U3 delvis: Den tillfälliga åtgärden hjälper nu, men det har hänt fyra gånger, alltid vid samma moment. Den tas bort innan orsaken är åtgärdad.
logg: Du föreslog: en tillfällig åtgärd från i dag: ett temperaturlarm som skickar sms och en kontroll vid stängning, som tas bort om en månad om inget mer händer.
nästa: G6.med

### val tillfallig_ovetande: En tillfällig åtgärd från i dag: ett temperaturlarm som skickar sms och en kontroll vid stängning, som tas bort om en månad om inget mer händer
om: inte vet du g6_logg
detalj: Ett lånat larm och fem minuter per dag. Det går att ha på plats i eftermiddag, och det kostar nästan ingenting.
tid: 10
sätt: g6_val = tillfallig
bedöm: F3.U3 delvis: Förslaget kan passa, men du visste inte om det hänt förut. Det är det som avgör om en tillfällig åtgärd räcker.
logg: Du föreslog: en tillfällig åtgärd från i dag: ett temperaturlarm som skickar sms och en kontroll vid stängning, som tas bort om en månad om inget mer händer.
nästa: G6.med

### val rutin: Ta fram en ny rutin för momentet tillsammans med dem som gör det, under tre veckor, och följ upp efter en månad
om: vet du g6_logg
detalj: Tre veckor och två möten med personal som redan har fullt. Malin får vänta på en färdig rutin.
tid: 10
sätt: g6_val = rutin
bedöm: F3.U3 visat: Det har hänt fyra gånger vid samma moment. En rutin som tas fram med dem som gör momentet, och följs upp, ändrar det som återkommer.
logg: Du föreslog: ta fram en ny rutin för momentet tillsammans med dem som gör det, under tre veckor, och följ upp efter en månad.
nästa: G6.med

### val rutin_ovetande: Ta fram en ny rutin för momentet tillsammans med dem som gör det, under tre veckor, och följ upp efter en månad
om: inte vet du g6_logg
detalj: Tre veckor och två möten med personal som redan har fullt. Malin får vänta på en färdig rutin.
tid: 10
sätt: g6_val = rutin
bedöm: F3.U3 delvis: Förslaget kan passa, men du visste inte om det hänt förut. Det är det som avgör om en tillfällig åtgärd räcker.
logg: Du föreslog: ta fram en ny rutin för momentet tillsammans med dem som gör det, under tre veckor, och följ upp efter en månad.
nästa: G6.med

### val tung: Skriv en utförlig rutin för hela kylkedjan och be Malin besluta den
om: vet du g6_logg
detalj: En dag av din tid. Den täcker allt från leverans till servering, och Malin kan visa förvaltningen att köket har kontroll.
tid: 10
sätt: g6_val = tung
bedöm: F3.U3 ej: En utförlig rutin skriven över huvudet på dem som gör momentet följs sällan, och den har ingen uppföljning.
logg: Du föreslog: skriv en utförlig rutin för hela kylkedjan och be Malin besluta den.
nästa: G6.med

### val tung_ovetande: Skriv en utförlig rutin för hela kylkedjan och be Malin besluta den
om: inte vet du g6_logg
detalj: En dag av din tid. Den täcker allt från leverans till servering, och Malin kan visa förvaltningen att köket har kontroll.
tid: 10
sätt: g6_val = tung
bedöm: F3.U3 ej: En utförlig rutin utan att veta om det hänt förut är tung och saknar uppföljning.
logg: Du föreslog: skriv en utförlig rutin för hela kylkedjan och be Malin besluta den.
nästa: G6.med

## G6.med: Vem som är med
läge: prov

Lunchen gick, sent men den gick. Köttbullarna blev fiskpinnar, och ingen förälder har hört av sig. Malin har kommit förbi och står vid diskbänken med kappan på. Innan något gäller ska det bestämmas vilka som ska vara med.

### val stam_av: Stäm av förslaget med Yusuf och de andra som berörs, och låt Malin besluta
detalj: En halvtimme till, och Malin får vänta en dag. Yusuf vet inte om han får skulden.
tid: 30
bedöm: F3.U2 visat: De som ska följa det fick säga sitt, och Malin, som beslutar, fick förslaget med deras synpunkter.
logg: Du stämde av med Yusuf och de andra och lät Malin besluta.
nästa: G6.slut

### val chefen: Låt Malin besluta direkt
detalj: Hon är kostchef och vill ha det gjort. Ingen behöver hålla ett möte en dag när allt redan har gått snett.
bedöm: F3.U2 delvis: Malin kan besluta, men de som ska följa det har inte varit med.
logg: Du lät Malin besluta direkt.
nästa: G6.slut

### val sjalv: Sätt igång själv redan i dag
detalj: Snabbast. Det är ditt kök, du vet vad som behövs, och Malin har bett om att det händer något.
bedöm: F3.U2 ej: Du har inget mandat att besluta, och de som berörs har inte varit med.
logg: Du satte igång själv.
nästa: G6.slut

## G6.slut: En månad senare
läge: prov
kort: jamforelse_snabbt_forankrat, kalla_rutiner

[om g6_val = rutin] Rutinen för fredagsstädningen följs: mattorna torkar nu på en ställning utanför, och dörren är stängd. Kylrummet har inte haft fel temperatur en enda måndag. Yusuf har skrivit ”DÖRREN!” på en lapp i dörrfickan.

[om inte g6_val = rutin] Kylrummet har varit för varmt en måndag till under månaden.

[om g6_val = rutin] Förvaltningen frågar Malin varför skolköket behöver en ställning för mattor och tio minuter extra på fredagar. Hon tar med sig Yusufs lapp till mötet och lägger den på bordet.

[om inte g6_val = rutin] I mars frågar förvaltningen Malin varför samma fel har kommit tillbaka. Hon har ingenting att lägga på bordet.

efterord: Samma förslag kan vara rätt i ett läge och för litet eller för stort i ett annat. Det som avgjorde här var om det hade hänt förut.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

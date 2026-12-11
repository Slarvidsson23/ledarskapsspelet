---
fall: L1
titel: Ett halvår senare
arena: naringsliv
ansvar: samordnare
erbjudande: ovning
etikett: Riktad övning: Ett halvår senare
färdighet: F4
kriterier: H1, H2, H3
uppdrag: Rutinen för avvikelser infördes för ett halvår sedan. Lin undrar om den fortfarande fungerar.
---

// Övning för F4 (nivå 16). Fortsättning på Rutinen för avvikelser: rutinen har börjat glida. Valen har synliga
// kostnader. Ingen väg är gratis.

## person vera
namn: Vera Lind
roll: analytiker, ny sedan två månader
mandat: Arbetar kvällar. Har aldrig hört talas om den delade listan.

## fakta
l1_glider: Den delade listan har fått två rader de senaste tre månaderna, mot tolv de första tre. Två avvikelser kom fram först hos kunden.
l1_orsak: Nils har slutat. Ingen har berättat om listan för de nya på kvällsskiftet, och Lin har slutat gå igenom den varje fredag.
l1_dok: Underlag: Rutinen för avvikelser, från i januari | Alla skriver avvikelser i den delade listan, också när man är osäker. ¶ Lin går igenom listan varje fredag och svarar på varje rad. ¶ Nya i gruppen får rutinen av sin handledare första veckan. ¶ Rutinen följs upp efter sex månader.

## L1.start: Ett halvår senare
läge: övning
klocka: måndag vecka 28 09.15
nytt fall: ja
underlag: l1_dok
ledtråd: Hur vet du att den fungerar?
kort: kalla_halla

Våren har kommit utan att någon riktigt märkte det. Någon har ställt en kruka med påskliljor på fönsterbänken vid kopiatorn, och de har redan börjat vissna i kanterna. Det är ett halvår sedan oktoberfelet, och de flesta pratar inte om det längre.

Lin stannar vid ditt skrivbord på väg ut till lunch, med jackan över armen.

lin: ”Den där listan för avvikelser. Används den fortfarande?” Hon säger det lätt, som en fråga bland andra. ”Jag har inte hört något klagomål.”

Hon väntar inte på svaret; hon har redan vänt sig mot hissen. Det är en sådan fråga man kan svara på med en tumme upp.

[om ps1_beslut = rosten] tanke: Samira skriver nästan aldrig i listan längre. Hon tar upp saker direkt på mötena. Det syns inte i listan, och det är inte ett problem.

[om pn1_beslut = skrev] tanke: Nils sista rad i listan var en överlämning: ”Den här kolumnen är viktigast. Osäker räcker. /Nils.”

[om pn1_beslut = vantade] tanke: Nils slutade i augusti utan att säga varför. Under hans tangentbord låg tre lappar.

[om pe1_beslut = dela] tanke: Nils lärde sig källtabellerna av Erik i höstas. När Nils slutade tog han en del av det med sig.

### val kolla: Titta på hur många rader listan fått per månad, och fråga två på kvällsskiftet om de använder den
detalj: En timme, och Lin bad bara om ett kort svar. Det kan se ut som att du letar efter problem.
tid: 60
lär: du: l1_glider
bedöm: F4.H1 visat: Du tog reda på det med både en siffra och dem som ska använda listan. Att ingen klagat säger inget om att den används.
logg: Du räknade raderna i listan och frågade kvällsskiftet.
nästa: L1.orsak

### val anta: Svara Lin att den nog fungerar, eftersom ingen har klagat
detalj: Ingen tid. Ingen har klagat på ett halvår, och listan byggdes ordentligt i höstas.
bedöm: F4.H1 ej: Att ingen klagar är vad man ser både när en rutin fungerar och när ingen längre använder den.
logg: Du svarade att den nog fungerar.
nästa: L1.orsak

### val paminn: Skicka en påminnelse till alla om att använda listan
detalj: Fem minuter, och alla ser att listan fortfarande gäller.
tid: 5
bedöm: F4.H1 delvis: Påminnelsen kan hjälpa, men du vet inte om listan används eller varför den inte gör det.
logg: Du skickade en påminnelse om listan.
nästa: L1.orsak

## L1.orsak: Varför den glider
läge: övning
paus: ja
klocka: onsdag vecka 28 20.00
ledtråd: Vad har ändrats sedan rutinen infördes?
kort: jamforelse_skarpa_justera

[om vet du l1_glider] tanke: Två rader på tre månader. Två avvikelser hittades av kunden i stället.

Du är kvar en kväll. Landskapet är nästan tomt, och fläktarna har gått ner på nattläge med ett lågt brummande. Vera, som är ny, sitter två bord bort med introduktionsdokumentet utskrivet och fullt av gula markeringar. Hon har skrivit frågor i marginalen med blyerts och suddat ut några av dem.

### val fraga: Fråga Vera hur hon gör när något ser konstigt ut, och vad hon vet om listan
detalj: En kvart, och Vera blir förvånad. Hon kan uppfatta det som att du kontrollerar henne.
tid: 15
lär: du: l1_orsak
bedöm: F4.H2 visat: Du frågade någon som var ny. Det var så du fick veta vad som ändrats: Nils har slutat, de nya har inte fått höra om listan, och fredagsgenomgången har somnat.
logg: Du frågade Vera hur hon gör och vad hon vet om listan.
nästa: L1.agarskap

### val skarp: Skriv till alla att listan är obligatorisk och att den följs upp
detalj: Tio minuter. Tydligt, och ingen kan säga att de inte visste.
tid: 10
bedöm: F4.H2 ej: Du skärpte kravet innan du visste varför listan inte används. De som aldrig hört talas om den får ett krav utan förklaring.
logg: Du skrev att listan är obligatorisk.
nästa: L1.agarskap

### val kontroll: Lägg till en kontroll där Lin skriver under listan varje vecka
detalj: Lin tjugo minuter i veckan. Det blir gjort, av den som har mandatet, och det syns att det tas på allvar.
tid: 10
bedöm: F4.H2 delvis: Kontrollen kan få fart på listan, men du vet inte varför den slutade användas. Om orsaken finns kvar glider den igen.
logg: Du föreslog att Lin skriver under listan varje vecka.
nästa: L1.agarskap

## L1.agarskap: Vem som håller i den
läge: övning
paus: ja
klocka: fredag vecka 28 10.00
ledtråd: Vem finns där listan används, och när tittar ni nästa gång?

Fredag. Lin har en kvart för listan på mötet, mellan budgetuppföljningen och en punkt om parkeringen som alltid tar längre tid än planerat. Hon har ett glas vatten och listan utskriven framför sig, två sidor varav den andra är nästan tom.

[om vet du l1_orsak] vera: ”Om någon hade visat mig listan första veckan hade jag använt den. Jag kan visa den för nästa person som börjar.”

### val lamna: Justera listan med kvällsskiftet, gör den till en punkt i introduktionen för nya, och låt Vera äga den med en genomgång med Lin första fredagen varje månad
detalj: Två timmar nu, och Lin måste lita på att Vera håller i den. Vera har inte bett om ett ansvar till.
tid: 120
förtroende: lin +1 | Hon fick en plan med en ägare och ett datum, inte bara en påminnelse. | 75
sätt: l1_agarskap_vera
bedöm: F4.H3 visat: Rutinen justerades med dem som använder den, någon på plats äger den, och det finns ett datum för nästa uppföljning.
logg: Du lät Vera äga listan, med introduktion för nya och en genomgång med Lin varje månad.
nästa: L1.slut

### val sjalv: Lova Lin att du själv går igenom listan varje fredag från och med nu
detalj: En halvtimme varje vecka, och du vet att det blir gjort. Ingen annan behöver belastas.
tid: 10
bedöm: F4.H3 delvis: Det finns en uppföljning, men rutinen vilar återigen på en person som inte finns där den används. Det var så den gled förra gången.
logg: Du lovade att själv gå igenom listan varje fredag.
nästa: L1.slut

### val stang: Föreslå att listan läggs ned, eftersom ingen använder den
detalj: Ingenting nu, och en lista som ingen använder är bara ett dåligt samvete. Ärligt om läget.
tid: 5
bedöm: F4.H3 ej: Listan slutade användas av skäl som går att åtgärda. Att lägga ned den tar bort den enda vägen kvällsskiftet hade.
logg: Du föreslog att listan läggs ned.
nästa: L1.slut

## L1.slut: Efteråt
läge: övning

efterord: En förbättring som fungerade första halvåret kan glida utan att någon gör något fel. Det som håller den är någon på plats som äger den och ett datum då ni tittar igen.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

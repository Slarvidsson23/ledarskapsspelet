---
fall: N6
titel: Sagas torsdag
arena: offentlig
spår: norrsund
ansvar: privat
erbjudande: perspektiv
efter: N5
etikett: Perspektiv: Sagas torsdag
uppdrag: Samma vecka som i Riktlinjen, ur Sagas ögon. Det du valde i spåret avgör vad hon upplever och vad hon vågar. Inga betyg.
---

// Perspektiv. Sagas lögn: ”Den som är ny ska inte märkas.” Hennes sår: på praktiken blev hon kallad
// besvärlig när hon ställde en fråga. Spelarens val i Sagas ärenden, Ärendedragningen och Riktlinjen
// avgör vad hon har att stå på. Hennes eget val med Inga-Lill sätter saga_talat, som märks i Uppföljningen.

## N6.start: Torsdag morgon
läge: övning
klocka: torsdag vecka 46 07.50
nytt fall: ja
perspektiv: saga

Saga cyklar till jobbet fast det regnar. Hon vill ha tjugo minuter där ingen kan fråga henne något.

[om n1_saga_hord] Hon tänker på i september, när någon sa högt att listan visade fördelningen och inte henne. Det var första gången hon kände att hon kunde ha rätt om något här.

[om inte n1_saga_hord] Hon tänker på i september, när alla tittade på hennes lista. Ingen sa något. Hon jobbade kvällar i fem veckor.

[om n4_kemal] I går stannade Kemal vid hennes dörr och sa: ”Bra att du hittade det.” Sedan gick han. Hon har tänkt på det sedan dess.

[om n5_saga = tillsammans] Hon sa två meningar till Therese i går. Hon skrev ner dem i kväll, för att komma ihåg att hon sagt dem.

[om n5_saga = du_tar] Det var skönt att slippa. Det var det. Ändå vet hon inte riktigt vad som sades om hennes genomgång, eller om den ens nämndes.

[om n5_saga = hon_ensam] Hon satt vid bordet och kunde inte säga något, och sedan svarade någon annan åt henne. Hon har bestämt sig för att det var hennes fel.

### val vidare: Vidare
nästa: N6.inga

## N6.inga: Inga-Lill
läge: övning
klocka: torsdag vecka 46 09.30
perspektiv: saga

Inga-Lill står vid kaffeautomaten. Hon har fått veta. Det syns på hur hon håller koppen, med båda händerna.

ingalill: ”Jag hörde att det är någon som har gått igenom mina beslut.”

[om n5_i_tid] Hon säger det inte argt. Hon säger det som någon som följt riktlinjen i tre månader för att hon trodde att man skulle det.

[om inte n5_i_tid] Ingen har sagt något officiellt, och ändå vet hela korridoren. Det är det värsta sättet.

### val forklara: Säga det som det är: ”Det var jag. Det handlar om riktlinjen, inte om dig.”
om: saga_utrymme >= 1
detalj: Hon har aldrig sagt emot Inga-Lill.
sätt: saga_talat
logg: Saga sa till Inga-Lill att det var hon, och att det handlar om riktlinjen.
nästa: N6.eftermiddag

### val tyst: Säga att hon inte vet något om det och gå tillbaka till rummet
detalj: Det är det hon brukar göra.
logg: Saga sa att hon inte visste något.
nästa: N6.eftermiddag

### val hanvisa: Säga att Inga-Lill kan fråga den som tog det till Therese
om: n5_saga = du_tar
detalj: Det är ju sant. Det var inte hon som gick till Therese.
sätt: saga_hanvisade
logg: Saga hänvisade Inga-Lill till den som tog det till Therese.
nästa: N6.eftermiddag

## N6.eftermiddag: Klockan ett
läge: övning
klocka: torsdag vecka 46 13.40
perspektiv: saga

Nämnden sammanträder i rummet på andra våningen. Saga är inte där. Hon sitter vid sin dator och uppdaterar nämndens sida, fast inget kommer att stå där förrän i morgon.

[om saga_talat] Inga-Lill sa ingenting först. Sedan sa hon: ”Jag hade gjort likadant när jag var ny. Fast jag hade inte vågat.” Hon tog två av de nio besluten tillbaka själv, för omprövning, före lunch.

[om saga_hanvisade] Inga-Lill gick till den Saga pekade ut. Saga hörde deras röster genom väggen. Det var lugnt. Hon kände sig ändå som någon som gömt sig.

[om inte saga_talat och inte saga_hanvisade] Inga-Lill har inte sagt något mer. Det hänger kvar i korridoren som en dörr som inte stängts.

[om n5_i_tid och n5_therese] Klockan halv tre kommer ett mejl från Therese till hela enheten. Nämnden har gett förvaltningen i uppdrag att gå igenom alla beslut efter riktlinjen till februari. Det står inget namn i mejlet. Det står ”en handläggares genomgång”.

[om inte n5_i_tid] Klockan halv tre har ingenting hänt. Riktlinjen gäller som förut. Saga lägger utskriften i en låda.

[om saga_utrymme >= 2] Hon tar fram ett nytt dokument och skriver överst: Hur vi kan granska resten.

[om saga_beroende >= 1] Hon skriver ett mejl till dig och frågar vad hon ska göra nu. Hon raderar det och skriver det igen.

tanke: Det här var Sagas torsdag. Vad hon vågade berodde på vad hon fått stå på innan.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

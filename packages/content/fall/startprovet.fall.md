---
fall: D0
titel: Startprovet
arena: sjalv
start: ja
---

// Diagnostiskt startprov (fas 3d). Fyra korta lägen ur fyra kategorier. Ger inga betyg och inget
// bedömningsunderlag: det räknar bara rimliga val, och kalibrerar svårigheten i de första fallen.
// Varje läge har ett rimligt val och två vanliga men svagare.

## D0.start: Startprovet
läge: övning

Fyra korta lägen innan kapitlet börjar. Välj det du faktiskt skulle göra.

tanke: Det här ger inga betyg. Spelet använder svaren för att välja hur tydliga signalerna ska vara och hur mycket tid du får i de första fallen.

### val borja: Börja startprovet
nästa: D0.se

### val hoppa: Hoppa över startprovet och börja kapitlet
nästa: S1.start

## D0.se: Ett möte
läge: övning

På veckomötet säger en kollega som brukar prata mycket ingenting alls. Efteråt går hon snabbt.

### val fraga: Fråga henne senare, på tu man hand, hur hon har det
öka: diagnos 1
sätt: diag_omdome = 1
nästa: D0.invandning

### val chatten: Skriv i gruppchatten att alla verkar trötta i dag
öka: diagnos 0
sätt: diag_omdome = 0
nästa: D0.invandning

### val inget: Låt det vara, alla har dåliga dagar ibland
öka: diagnos 0
sätt: diag_omdome = 0
nästa: D0.invandning

## D0.invandning: Ett beslut i morgon
läge: övning

En kollega har sett att siffrorna i ett underlag inte stämmer. Er chef beslutar om underlaget i morgon klockan nio.

### val chefen: Säg till chefen i dag vad ni vet, vad ni inte vet och vad ni ber om
öka: diagnos 1
sätt: diag_paverkan = 1
nästa: D0.reparera

### val efter: Ta upp det på mötet efter beslutet, när ni vet mer
öka: diagnos 0
sätt: diag_paverkan = 0
nästa: D0.reparera

### val kollegan: Uppmuntra kollegan att ta det med chefen själv, det är hennes fynd
öka: diagnos 0
sätt: diag_paverkan = 0
nästa: D0.reparera

## D0.reparera: Ett glömt löfte
läge: övning

Du lovade en kollega att skicka ett underlag i går. Du glömde. Hon frågar om det i korridoren.

### val namnge: Säg att du lovade det i går och inte höll det, och fråga när hon behöver det
öka: diagnos 1
sätt: diag_relationer = 1
nästa: D0.samverkan

### val stress: Förklara vad som hände och hur mycket du har haft att göra
öka: diagnos 0
sätt: diag_relationer = 0
nästa: D0.samverkan

### val skicka: Säg att det kommer snart, utan att lägga tid på ursäkter
öka: diagnos 0
sätt: diag_relationer = 0
nästa: D0.samverkan

## D0.samverkan: Två team
läge: övning

Två team du samarbetar med vill ha samma resurs samma vecka. Ingen av er är chef över den andra.

### val samla: Föreslå ett kort möte där båda teamen säger vad som står på spel, och vem som kan avgöra om ni inte blir överens
öka: diagnos 1
sätt: diag_samverkan = 1
nästa: D0.slut

### val snabbast: Ge resursen till det team som frågade först, så att arbetet kommer igång
öka: diagnos 0
sätt: diag_samverkan = 0
nästa: D0.slut

### val dela: Dela resursen lika mellan teamen, så att ingen blir förfördelad
öka: diagnos 0
sätt: diag_samverkan = 0
nästa: D0.slut

## D0.slut: Ditt utgångsläge
läge: övning

[om diagnos >= 3] Du valde det rimligaste i de flesta lägena. Grunden kan du troligen redan, så kapitlet passar som start. Fall som anpassas efter dig blir mer tvetydiga och har mindre tid.

[om diagnos = 2] Du valde det rimligaste i ungefär hälften av lägena. Båda vägarna passar: grunden först, eller kapitlet direkt. Fall som anpassas efter dig får normal svårighet.

[om diagnos <= 1] Du valde det rimligaste i ett läge eller inget. Det är där de flesta börjar. Grunden passar som start: tre korta övningar i att se läget, fråga rätt person och hitta vem som beslutar. Fall som anpassas efter dig ger tydligare signaler och mer tid.

[om diag_omdome = 0] tanke: Att skilja det du ser från det du tror om andras skäl är där grunden börjar, i Måndagsmötet.

[om diag_paverkan = 0] tanke: Att föra en fråga vidare i tid är det kapitlet börjar med. Där finns det mest att hämta för dig.

[om diag_relationer = 0] tanke: Att reparera efter ett misstag kommer i fallen efter kapitlet.

tanke: Startprovet ger inga betyg och syns inte i profilen. Valet av start låser ingenting: kapitlet och grunden finns kvar vid knutpunkten, och svårigheten följer sedan det du faktiskt visar.

### val grunden_forst: Börja med grunden: steg A, Måndagsmötet
om: diagnos <= 1
nästa: A1.start

### val kapitlet: Börja kapitlet Leveransen på fredag
nästa: S1.start

### val grunden: Börja med grunden ändå: steg A, Måndagsmötet
om: diagnos >= 2
nästa: A1.start

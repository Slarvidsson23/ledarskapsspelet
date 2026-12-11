---
fall: B3
titel: Morgnarna
arena: offentlig
ansvar: medarbetare
erbjudande: ovning
etikett: Steg B, övning: Morgnarna
färdighet: F9
kriterier: E1, E2, E3, E4
uppdrag: Du är förskollärare. En kollega har kommit sent till morgonöppningen tre gånger, och du har öppnat ensam.
---

// Övning för F9, nivå 5 (steg B). Det lockande felet är att säga något om personen i stället för handlingen,
// och att ta det inför andra för att det ska kännas sagt (post T01, 29). Den goda återkopplingen beskriver,
// säger följden och frågar. Signalerna finns i scenen, och en ledtråd namnger principen.

## person jonatan
namn: Jonatan Krook
roll: barnskötare
mandat: Anställd sedan i augusti. Öppnar förskolan med dig tre morgnar i veckan.

## person ingrid
namn: Ingrid Holm
roll: förskolechef
mandat: Beslutar om scheman och bemanning.

## fakta
b3_bussen: Bussen som Jonatan tar har sedan tidtabellsbytet i november gått sex minuter senare. Han hinner inte till sju, och nästa tidigare buss går tjugo minuter före.
dok_morgnar: Underlag: Dina anteckningar, vecka 48 | Måndag: J. kom 07.11. ¶ Onsdag: J. kom 07.09. Ensam med sju barn. Kunde inte prata med Alvas pappa, som ville berätta om natten. ¶ Fredag: J. kom 07.12. ¶ Schemat: öppning 07.00, två personer.

## B3.start: Fredag morgon
läge: övning
klocka: fredag vecka 48 07.12
nytt fall: ja
underlag: dok_morgnar
ledtråd: Var säger du det, och vem behöver höra det?
kort: kalla_aterkoppling

Hallen är full av små stövlar och en overall som någon har hängt upp och ner. Du har tagit emot sex barn själv. Ett av dem gråter vid fönstret och vinkar åt en bil som redan har kört.

Dörren går upp. Jonatan kommer in med kinderna röda av kylan och mössan i handen.

jonatan: ”Hej! Förlåt, förlåt.”

Han säger det som man säger det till någon man inte vill se i ögonen. Sedan går han direkt fram till barnet vid fönstret och sätter sig på huk.

Klockan nio är det morgonmöte med hela arbetslaget och Ingrid. Punkten ”Övrigt” brukar ta två minuter.

### val motet: Ta upp det på morgonmötet under Övrigt, så att det blir sagt och Ingrid hör det
detalj: Det blir sagt, och Ingrid, som har hand om schemat, får veta. Jonatan får höra det inför fem kollegor.
tid: 5
sätt: forum = mote
bedöm: F9.E4 ej: Det här gäller en kollega och er två. Att ta det inför arbetslaget först gör det till en sak om Jonatan inför andra, innan han fått säga något själv.
logg: Du tog upp morgnarna på morgonmötet.
nästa: B3.orden

### val chatt: Skriv till honom i arbetslagets chatt efter jobbet, så att han kan läsa det i lugn och ro
detalj: Han får tid att tänka innan han svarar. Alla i chatten läser det också, och tonen syns inte i en text.
tid: 5
sätt: forum = chatt
bedöm: F9.E4 delvis: Han får tid, men forumet är fel: arbetslagets chatt läses av alla. Ett skäl att skriva hade varit bättre med ett eget meddelande.
logg: Du skrev till Jonatan i arbetslagets chatt.
nästa: B3.orden

### val enskilt: Fråga Jonatan om ni kan ta fem minuter efter lunch, ni två
detalj: Det dröjer till efter lunch, och ingen annan får veta något i dag. Om det är ett schemaproblem får Ingrid inte höra det än.
tid: 5
sätt: forum = enskilt
bedöm: F9.E4 visat: Det gäller er två, och han har inte fått säga något än. Ett enskilt samtal först gör att han kan svara utan publik. Om det blir en schemafråga kan den tas vidare sedan.
logg: Du bad Jonatan om fem minuter efter lunch.
nästa: B3.orden

## B3.orden: Vad du säger
läge: övning
klocka: fredag vecka 48 12.40
ledtråd: Beskriver du vad han gjorde, eller vad han är? Säger du vad det ledde till?

[om forum = mote] Morgonmötet blev tyst. Ingrid sa att hon tar det med Jonatan. Efter lunch sitter han ensam i personalrummet med en kopp han inte dricker ur, och du sätter dig mittemot.

[om forum = chatt] Två har satt en tumme upp på ditt meddelande. Jonatan har inte svarat. Efter lunch kommer han in i personalrummet och sätter sig mittemot dig.

[om forum = enskilt] Ni sitter i personalrummet. Någon har lämnat en halv sockerkaka på bänken under plastfolie. Jonatan sitter med händerna runt koppen.

jonatan: ”Det gäller morgnarna, va?”

### val alltid: ”Jag måste säga det rakt: du är för ofta sen på morgnarna, och jag kan inte riktigt räkna med dig då.”
detalj: Det är ärligt och kort, och det är vad du har känt hela veckan. Det handlar om vem han är.
tid: 2
bedöm: F9.E1 ej: ”För ofta” och ”kan inte räkna med dig” är omdömen om honom, inte beskrivningar av vad han gjort. Det ger honom något att försvara i stället för något att ändra.
bedöm: F9.E2 ej: Du sa inte vad förseningarna ledde till, så han kan inte veta varför det spelar så stor roll för dig.
logg: Du sa att han ofta är sen och att du inte kan räkna med honom.
nästa: B3.svaret

### val funkar_inte: ”Det funkar inte riktigt med morgnarna just nu. Det påverkar hela gruppen.”
detalj: Mjukt, och han förstår vad du menar. Han vet inte exakt vad du syftar på eller vad som hände.
tid: 2
bedöm: F9.E1 delvis: Du sa inget om honom som person, vilket är bra. Men ”funkar inte riktigt” beskriver inte vad han gjorde.
bedöm: F9.E2 delvis: ”Hela gruppen” säger att det spelar roll, men inte vad som hände eller för vem.
logg: Du sa att det inte funkar med morgnarna.
nästa: B3.svaret

### val konkret: ”Tre morgnar den här veckan kom du runt tio över sju. Då var jag ensam med de första barnen, och i onsdags kunde jag inte prata med Alvas pappa när han behövde.”
detalj: Det är exakt, och det kan kännas som att du har fört bok över honom. Det har du.
tid: 2
bedöm: F9.E1 visat: Du beskrev vad han gjorde, med tider, utan att säga något om vem han är.
bedöm: F9.E2 visat: Du sa vad det ledde till och för vem: att du var ensam, och att en förälder inte blev lyssnad på.
logg: Du beskrev tiderna och vad de ledde till.
nästa: B3.svaret

## B3.svaret: Bussen
läge: övning
klocka: fredag vecka 48 12.45
ledtråd: Har du sagt vad som behöver ändras, och frågat efter hans bild?

Jonatan ser ner i koppen.

jonatan: ”Det är bussen. Den går senare sedan de ändrade tidtabellen. Jag har tänkt säga något.”

Han låter trött, inte undvikande. Han ser ut som någon som har stått vid en hållplats i mörkret och räknat minuter.

### val tidigare: ”Då får du ta en tidigare buss. Vi måste vara två klockan sju.”
detalj: Tydligt om vad som gäller, och det löser problemet i morgon. Han har inte fått säga om det går.
tid: 1
bedöm: F9.E3 delvis: Du sa vad som behöver ändras, men gav en lösning utan att fråga efter hans bild. Om den tidigare bussen går tjugo minuter före vet du inte.
logg: Du sa åt Jonatan att ta en tidigare buss.
nästa: B3.slut

### val slapp: ”Okej, då förstår jag. Då släpper vi det.”
detalj: Det lättar för er båda, och det är skönt att det inte var slarv. Det står fortfarande en person i hallen klockan sju.
tid: 1
bedöm: F9.E3 ej: Du lyssnade, men sa inte vad som behöver bli annorlunda. Förseningarna och det de leder till finns kvar.
logg: Du släppte saken när du hörde om bussen.
nästa: B3.slut

### val tillsammans: ”Jag behöver att vi är två från sju. Vad skulle göra det möjligt för dig? Om det är schemat kan vi ta det med Ingrid tillsammans.”
detalj: Fem minuter till, och det kan sluta med en schemafråga som tar tid. Du lovar att gå med honom till Ingrid.
tid: 5
lär: du: b3_bussen
sätt: schema
bedöm: F9.E3 visat: Du sa vad som behöver ändras och frågade efter hans bild av vad som går. Det kom fram att den tidigare bussen går tjugo minuter före, och att det är en fråga för schemat.
logg: Du sa vad du behöver och frågade vad som skulle göra det möjligt.
nästa: B3.slut

## B3.slut: Måndag
läge: övning
klocka: måndag vecka 49 07.00
kort: kalla_aterkoppling

[om schema] Ingrid har flyttat Jonatans öppning till 07.10, och Sara från grannavdelningen börjar sju i stället. Jonatan kommer 07.08. Han har med sig en påse kanelbullar och lägger den på bänken utan att säga något.

[om inte schema] Jonatan står i hallen när du kommer, han har tagit bussen som går tjugo minuter tidigare. Han har mörka ringar under ögonen. På onsdagen kommer han tio över igen. Ingen har pratat med Ingrid.

tanke: Övningen är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

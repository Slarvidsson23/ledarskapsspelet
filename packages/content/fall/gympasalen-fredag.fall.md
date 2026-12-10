---
fall: B8
titel: Fredagarna i idrottshallen
arena: offentlig
ansvar: medarbetare
erbjudande: prov
etikett: Steg B, prov: Fredagarna i idrottshallen
färdighet: F11
kriterier: P1, P2, P3
kärna: paverka
uppdrag: Du är lärare på en högstadieskola. Ditt temaarbete behöver idrottshallen fyra fredagar, och de fredagarna är idrottslärarens.
---

// Prov för F11, nivå 7 (steg B). Samma förmåga som i Två dagar av Sixtens tid, i en skola där rektorn gärna
// bestämmer åt alla. Att gå till rektorn är det snabba. Inga ledtrådar.

## person kenneth
namn: Kenneth Bjur
roll: idrottslärare
mandat: Har idrottshallen fredagar efter lunch. Lägger upp sin egen undervisning.

## person anneli
namn: Anneli Strand
roll: rektor
mandat: Beslutar om lokaler och schema. Har sagt att temaarbetet är viktigt.

## fakta
b8_oro: Kenneth oroar sig för golvet: förra årets musikal repade det, och det var han som fick ta det med fastighetsavdelningen. Fredagarna är också den enda tid då nian har idrott.
b8_vinst: Kenneth har velat ha ett dansmoment med nian men saknar någon som kan musiken. Det kan du.
dok_tema: Underlag: Temaarbetet | Åk 8, ”Staden förr och nu”, fyra veckor. Avslutas med en utställning och korta scener. ¶ Behöver: en stor yta fredagar 13–15, veckorna 10–13. ¶ Lokalschema: idrottshallen fredagar 13–15, Kenneth med 9B.

## B8.start: Innan du frågar
läge: prov
klocka: måndag vecka 6 12.10
nytt fall: ja
underlag: dok_tema

Lärarrummet har två sorters stolar: de som är sköna och de som alltid är lediga. Kenneth sitter i en av de sköna, med en matlåda och en visselpipa som han inte har tagit av sig.

Du har planerat temaarbetet i tre veckor. Allt finns: grupperna, utställningen, scenerna. Det som saknas är en yta. Idrottshallen är den enda som är stor nog, och fredagarna är Kenneths.

Anneli har sagt att temaarbetet är viktigt. Hon sa det på konferensen, inför alla, och såg på dig när hon sa det.

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val mejl: Skicka ett mejl till Kenneth om temaarbetet: syftet, läroplanen och vad eleverna lär sig
detalj: En kvart att skriva. Skälen är goda och går att läsa i lugn och ro. Det är dina skäl.
tid: 15
bedöm: F11.P1 ej: Alla skäl handlar om ditt behov. Du vet inte vad Kenneth behöver eller oroar sig för, och han har ingen skyldighet att ge dig sina fredagar.
logg: Du mejlade Kenneth om temaarbetet.
nästa: B8.strategi

### val schemat: Gå igenom hans schema och se vilka klasser han har på fredagarna
detalj: En kvart. Du ser att det är nian, men inte vad det betyder för honom.
tid: 15
bedöm: F11.P1 delvis: Du tog reda på något om hans läge. Men vad han oroar sig för står inte i schemat.
logg: Du gick igenom Kenneths schema.
nästa: B8.strategi

### val lunch: Sätt dig bredvid Kenneth och fråga hur fredagarna med nian brukar vara, innan du säger vad du behöver
detalj: Tio minuter av hans lunch, och han kan märka att du vill något. Han kan också börja prata om något helt annat.
tid: 10
lär: du: b8_oro
lär: du: b8_vinst
bedöm: F11.P1 visat: Du tog reda på vad han oroar sig för innan du föreslog något: golvet efter musikalen, och att fredagen är nians enda idrott. Och vad han själv saknar.
logg: Du frågade Kenneth om fredagarna innan du sa vad du behövde.
nästa: B8.strategi

## B8.strategi: Hur du frågar
läge: prov
klocka: tisdag vecka 6 15.30

[om vet du b8_oro] tanke: Golvet. Nian. Och dansen han inte har kunnat göra.

Anneli går förbi i korridoren och stannar.

anneli: ”Hur går det med lokalen? Säg till om jag ska lägga om schemat, så löser vi det.”

### val anneli: Tacka ja: be Anneli lägga om schemat de fyra fredagarna
detalj: Det går fort, och hon har mandatet. Kenneth får det i ett schema, inte från dig.
tid: 2
sätt: over
bedöm: F11.P2 ej: Du gick över huvudet på Kenneth innan han fått frågan. Det ger dig hallen, men han fick inte säga något.
logg: Du bad Anneli lägga om schemat.
nästa: B8.nej

### val skal: Ge Kenneth en sida med skälen och tiderna, och be honom om de fyra fredagarna
detalj: Tydligt och sakligt, och han får allt han behöver för att säga ja. Det han oroar sig för finns inte med.
tid: 20
bedöm: F11.P2 delvis: Sakargument kan passa, men de svarar på ditt behov. Det som gör att han kan tveka finns inte med i förslaget.
logg: Du gav Kenneth skälen och bad om fredagarna.
nästa: B8.nej

### val dela: Föreslå Kenneth att nian gör ett dansmoment i scenerna med dig, att ni lägger skyddsmattor och att du ansvarar för golvet
detalj: Du tar på dig nian, mattorna och golvet. Det blir mer arbete än du räknat med, och det är ditt namn om något går sönder.
om: vet du b8_vinst
tid: 20
sätt: samrad
bedöm: F11.P2 visat: Du valde samråd utifrån det han oroar sig för, och föreslog något som båda har skäl att stödja: nian får idrott och dans, golvet är skyddat och någon annan ansvarar för det.
logg: Du föreslog att nian dansar med dig och att du ansvarar för golvet.
nästa: B8.nej

### val samtal: Be Kenneth om en kvart: säg vad du behöver och fråga vad som skulle göra det möjligt för honom
om: inte vet du b8_vinst
detalj: En kvart av hans tid, och han kan säga att inget gör det möjligt. Du kommer utan ett färdigt förslag.
tid: 15
lär: du: b8_oro
lär: du: b8_vinst
sätt: samrad
bedöm: F11.P2 visat: Du valde samråd med någon som inte har skyldighet att hjälpa dig, och lät hans villkor forma förslaget. Då kom golvet och nian fram, och att han saknar någon som kan musiken.
logg: Du bad Kenneth om en kvart för att höra vad som skulle göra det möjligt.
nästa: B8.nej

## B8.nej: Kenneth tvekar
läge: prov
klocka: onsdag vecka 6 16.00

Kenneth hittar dig vid kopiatorn. Han håller visselpipan i handen.

[om over] kenneth: ”Jag har sett det nya schemat.”

kenneth: ”Jag vet inte. Golvet förra året, alltså.” Han snurrar pipan ett varv runt fingret. ”Kan jag få tänka på det över helgen?”

Planeringen för vecka 10 måste skickas till föräldrarna på fredag.

### val anneli_pa: ”Anneli har sagt att det är viktigt. Hon kan lägga om schemat om det behövs.”
detalj: Det är sant, och han förstår allvaret. Det låter som ett hot, och det är det.
tid: 1
bedöm: F11.P3 ej: Du ökade trycket när han tvekade, med rektorn som påtryckning. Han kan inte längre säga nej, bara ge efter.
logg: Du påminde om att Anneli kan lägga om schemat.
nästa: B8.slut

### val lova: ”Jag lovar att inget händer med golvet. Kom igen, det blir bra.”
detalj: Varmt, och du menar det. Du lovar något du inte kan lova, och du ger honom inte helgen.
tid: 1
bedöm: F11.P3 delvis: Du försöker möta oron, men du ökar trycket när han ber om tid. Utrymmet att säga nej blir mindre.
logg: Du lovade att inget händer med golvet.
nästa: B8.slut

### val helgen: ”Självklart. Säg till på måndag. Om det blir nej frågar jag om matsalen, så är det inget problem mellan oss.”
detalj: Planeringen till föräldrarna blir tre dagar sen, och matsalen är sämre. Du kan få ett nej.
tid: 1
sätt: utrymme
bedöm: F11.P3 visat: Han fick verkligt utrymme att säga nej, med en tid, och du visade att ett nej leder till ett annat sätt, inte till ett problem för honom.
logg: Du gav Kenneth helgen och sa att du frågar om matsalen om det blir nej.
nästa: B8.slut

## B8.slut: Vecka 13
läge: prov
klocka: fredag vecka 13 14.00
kort: kalla_paverka, jamforelse_samrad_tryck

[om samrad och utrymme] Idrottshallen har gråa mattor över hela golvet. Nian dansar i en scen om stadens första fabrik, och Kenneth står vid ljudanläggningen med visselpipan i munnen och glömmer att blåsa i den.

[om samrad och inte utrymme] Temaarbetet hålls i hallen. Kenneth kommer inte till utställningen. Han hälsar kortare i lärarrummet än förut.

[om over] Temaarbetet hålls i hallen enligt det nya schemat. Nian har idrott på skolgården i snålblåsten. Kenneth kommer inte till utställningen.

[om inte samrad och inte over] Scenerna spelas i matsalen, mellan borden, med disken i bakgrunden. Det går, men inte mer.

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

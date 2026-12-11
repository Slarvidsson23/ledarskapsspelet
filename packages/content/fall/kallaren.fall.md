---
fall: B6
titel: Källaren
arena: forening
ansvar: fortroendevald
erbjudande: prov
etikett: Steg B, prov: Källaren
färdighet: F10
kriterier: V1, V2, V3
kärna: overenskommelsen
uppdrag: Du sitter i styrelsen för en bostadsrättsförening. Det läcker vatten i källaren, alla i styrelsen vet om det, och mötet håller på att ta slut.
---

// Prov för F10, nivå 6 (steg B). Samma förmåga som i Vi tittar på det, i en förening där ingen är anställd och
// alla har ett annat jobb. ”Ringa rörmokaren” kan betyda två saker. Inga ledtrådar.

## person lennart
namn: Lennart Kvist
roll: ordförande
mandat: Har varit ordförande i nio år. Skriver under avtal för föreningen.

## person rut
namn: Rut Engström
roll: ledamot, ansvarar för fastigheten
mandat: Har nyckel till alla utrymmen och kontakten med förvaltaren. Arbetar skift.

## fakta
b6_olika: Rut tänker ringa rörfirman som hennes svåger har. Lennart tänker att förvaltaren ska skicka den firma föreningen har avtal med, så att försäkringen gäller.
dok_styrelse: Underlag: Dagordning, styrelsemöte | 4. Vattnet i källaren: fuktfläck vid förråd 12 har vuxit sedan september. Två medlemmar har mejlat. ¶ Avtal: föreningen har ramavtal med en rörfirma via förvaltaren. Skador som anmäls via förvaltaren omfattas av fastighetsförsäkringen. ¶ Mötet slutar 20.30. Klockan är 20.24.

## B6.start: Punkt fyra
läge: prov
klocka: tisdag vecka 41 20.24
nytt fall: ja
underlag: dok_styrelse

Styrelsen sitter i föreningslokalen, där det luktar kaffe från en bryggare som har stått på sedan sju. På anslagstavlan sitter fortfarande inbjudan till sommarens gårdsfest.

Punkt fyra har kommit sist igen. Fuktfläcken vid förråd 12 var stor som en tallrik i september. Nu är den stor som en dörr. Alla har varit nere och tittat. Alla har sagt att någon måste göra något.

Lennart knäpper ihop sin pärm.

lennart: ”Ja, det här måste vi ta tag i. Vi hjälps åt.”

Rut har nycklarna i fickan. Hon ska jobba natt i morgon och har redan tittat på klockan två gånger.

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val hjalps: ”Ja, vi hjälps åt. Den som har tid tar det.”
detalj: Ingen behöver ta på sig något i kväll, och ingen blir utpekad. Det är vad som sades i september också.
tid: 1
bedöm: F10.V1 ej: ”Vi hjälps åt” och ”den som har tid” gör att ingen äger det. Fem personer vet om fläcken, och var och en kan tro att någon annan tar den.
logg: Du sa att ni hjälps åt och att den som har tid tar det.
nästa: B6.uppfoljning

### val lennart: ”Lennart, kan du äga det här till nästa vecka, med Rut som tar kontakten med förvaltaren? Rut, går det för dig, eller gör natten det omöjligt?”
detalj: Ordföranden har mandatet att skriva under, och Rut har nycklarna och kontakten. Två namn i stället för ett, och Lennart har redan tagit de senaste tre sakerna själv.
tid: 2
sätt: agare = lennart_rut
bedöm: F10.V1 visat: Det finns en namngiven ägare med mandat, och den som har nycklarna och kontakten fick en uttalad roll, med en tid och en möjlighet att säga nej. Ett annat sätt än att låta Rut äga allt: tydligare mandat, men två som måste hålla ihop.
logg: Du bad Lennart äga det, med Rut som kontakt med förvaltaren.
nästa: B6.uppfoljning

### val rut: ”Rut, du har kontakten med förvaltaren och nycklarna. Kan du äga det här till nästa vecka? Säg om natten gör det omöjligt.”
detalj: En minut. Rut har mest att göra av er alla, och hon kan säga nej inför styrelsen.
tid: 1
sätt: agare = rut
bedöm: F10.V1 visat: En namngiven person med nycklarna och kontakten fick frågan, med en tid och en möjlighet att säga nej. Nästa steg har en ägare.
logg: Du bad Rut äga det till nästa vecka.
nästa: B6.uppfoljning

## B6.uppfoljning: Hur ni vet
läge: prov
klocka: tisdag vecka 41 20.27

[om agare = rut] Rut drar ett djupt andetag och säger att hon kan ringa på torsdag, efter natten.

[om agare = lennart] Lennart säger att han ska se vad han kan göra.

[om agare = lennart_rut] Lennart nickar. Rut säger att hon kan ringa förvaltaren på torsdag, efter natten, och att hon skickar Lennart det han svarar.

[om inte agare] Ingen säger något. Lennart har redan tagit på sig jackan.

Tre minuter kvar. Nästa styrelsemöte är om fem veckor.

### val nasta_mote: ”Vi tar det på nästa styrelsemöte.”
detalj: Det står på dagordningen, och ingen behöver göra något extra. Det är om fem veckor.
tid: 1
bedöm: F10.V2 delvis: Det finns en tid, men fem veckor är lång tid för en fläck som växer. Ingen vet förrän då om något har hänt.
logg: Du sa att ni tar det på nästa styrelsemöte.
nästa: B6.samma

### val hor_av: ”Hör av er i chatten om ni vet något.”
detalj: Inget att boka in, och chatten finns ju. Det är där mejlen från medlemmarna har legat sedan september.
tid: 1
bedöm: F10.V2 ej: Uppföljningen lämnas öppen. Ingen vet när ni ser om det blivit gjort, eller vem som frågar.
logg: Du sa att ni hör av er i chatten.
nästa: B6.samma

### val fredag: ”Skriv i chatten på fredag vad förvaltaren sa, så ser vi alla att det är igång. Jag frågar om inget kommit.”
detalj: Du lovar att fråga, och om Rut inte skrivit blir det du som påminner henne, en natt efter hennes nattpass.
tid: 1
sätt: uppfoljning
bedöm: F10.V2 visat: Uppföljningen har en tid, en plats och någon som frågar om den uteblir. Alla vet när ni ser om det blev gjort.
logg: Du bad om besked i chatten på fredag och sa att du frågar annars.
nästa: B6.samma

## B6.samma: Rörmokaren
läge: prov
klocka: tisdag vecka 41 20.29

Lennart står i dörren med jackan på.

lennart: ”Bra. Då ringer vi rörmokaren.”

Rut nickar och stoppar händerna i fickorna.

rut: ”Jag har en som är snabb.”

Lennart hör inte, eller så hör han men tänker på något annat. Han håller upp dörren.

### val bra: ”Perfekt. Tack för i kväll.”
detalj: Mötet slutar i tid, och det låter som att det är löst. Du hörde vad Rut sa.
tid: 0
bedöm: F10.V3 ej: Ni utgår från att ni menar samma sak, trots ett tecken på motsatsen. ”Rörmokaren” och ”en som är snabb” kan vara två olika firmor.
logg: Du tackade för kvällen.
nästa: B6.slut

### val alla_med: ”Är alla med på det?”
detalj: En sekund, och alla får chansen. Alla säger ja.
tid: 0
bedöm: F10.V3 delvis: Du frågade, men på ett sätt där svaret alltid blir ja. Frågan visar inte vilken rörmokare var och en tänker på.
logg: Du frågade om alla var med.
nästa: B6.slut

### val vilken: ”Vänta, så att vi menar samma: ringer Rut förvaltaren, så att avtalsfirman kommer och försäkringen gäller? Eller menar du en annan, Rut?”
detalj: Lennart får stå kvar i dörren, och Rut kan uppleva att du ifrågasätter hennes svåger inför styrelsen.
tid: 2
lär: du: b6_olika
sätt: samma_bild
bedöm: F10.V3 visat: Du sa med egna ord vad som har bestämts och frågade om det stämmer. Då kom det fram att Rut tänkt ringa en annan firma, utanför avtalet och försäkringen.
logg: Du stämde av vilken rörmokare ni menade.
nästa: B6.slut

## B6.slut: Tre veckor senare
läge: prov
klocka: tisdag vecka 44 19.00
kort: kalla_overenskommelse, jamforelse_ja_samma

[om samma_bild] Avtalsfirman har bytt en skarv i taket över förråd 12. Fläcken har torkat till en ljus kant. Försäkringen tog kostnaden, utom självrisken.

[om inte samma_bild och agare = rut] Ruts svåger har bytt skarven. Det gick fort. När förvaltaren får fakturan svarar han att försäkringen inte gäller för arbete utanför avtalet.

[om inte samma_bild och agare = lennart] Lennart har mejlat förvaltaren och Rut har ringt sin svåger, samma dag. Två firmor står i källaren samtidigt och tittar på varandra.

[om inte samma_bild och agare = lennart_rut] Rut har ringt förvaltaren och Lennart har bett sin bekanta rörmokare titta, samma dag. Förvaltaren hör av sig till Lennart och frågar vem som egentligen beställer.

[om inte samma_bild och inte agare] Fläcken når nu förråd 13. I chatten har två ledamöter skrivit att de trodde att någon annan hade ringt.

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

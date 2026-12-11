---
fall: D3
titel: Läxhjälpen i augusti
arena: forening
ansvar: samordnare
erbjudande: prov
etikett: Steg D, prov: Läxhjälpen i augusti
färdighet: F15
kriterier: X1, X2, X3
uppdrag: Du samordnar en förenings läxhjälp för elever i årskurs sex. När de börjar högstadiet slutar hälften att få någon hjälp alls.
---

// Systerprov för F15. Samma val som i Flytten upp, men ett faktum avgör vem kontakten ska byggas till: här är
// skolans studiecoach ny sedan en månad och känner inga elever. Kunskapen finns hos fritidsledaren. Inga
// ledtrådar.

## person josefin
namn: Josefin Malm
roll: studiecoach på högstadieskolan
mandat: Anställd sedan en månad. Ansvarar formellt för skolans studiestöd.

## person kasper
namn: Kasper Öhman
roll: fritidsledare på högstadieskolan
mandat: Har arbetat på skolan i åtta år och känner nästan alla elever. Har ingen formell roll i studiestödet.

## fakta
d3_glapp: Läxhjälpen slutar i juni. Skolans studiestöd börjar i oktober, efter att lärarna anmält vilka som behöver det. Av dem som slutade få hjälp förra året tappades alla bort under de veckorna.
d3_kasper: Kasper vet vilka av förra årets elever som kom till fritidsgården i stället för studiestödet, och varför: de visste inte att det fanns, och de kände ingen där.
dok_laxhjalp: Underlag: Läxhjälpens statistik | Läsåret 2025/26: 24 elever i åk 6 fick läxhjälp. ¶ Hösten i åk 7: 11 fick studiestöd, 13 ingen hjälp. ¶ Läxhjälpen: avslutning i juni, uppehåll till september. ¶ Högstadieskolan: studiecoach Josefin Malm sedan juli.

## D3.start: Juni
läge: prov
klocka: tisdag vecka 24 17.30
nytt fall: ja
underlag: dok_laxhjalp

Biblioteket stänger om en halvtimme. På borden ligger mattehäften och en halväten kaka som någon förälder har bakat till avslutningen. Det har varit tårta, diplom och en elev som grät för att det var slut.

Det här är sista gången du ser sexorna här. Till hösten börjar de på högstadiet tvärs över torget.

En av volontärerna staplar stolarna.

”Ett av våra bästa år. Vi borde söka pengar för fler volontärer.”

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val serien: Lägg sommaren på att söka pengar för fler volontärer till nästa års sexor
detalj: Ett mål som alla förstår, och föreningen behöver det. Det som händer efter juni är skolans ansvar.
tid: 5
bedöm: F15.X1 ej: Du optimerar den egna verksamheten. Statistiken säger att hälften tappas i skarven efter er, och det är där ert arbete hänger ihop med skolans.
logg: Du lade sommaren på att söka pengar.
nästa: D3.kontakt

### val fraga_spelare: Fråga eleverna vad de har hört om högstadiet
detalj: En kvart innan biblioteket stänger. De får säga vad de är oroliga för. Det du får höra är vad tolvåringar tror.
tid: 15
bedöm: F15.X1 delvis: Du tittar på övergången, vilket är rätt håll. Men du ser bara er sida av den, och det som händer mellan juni och oktober syns inte i vad eleverna tror.
logg: Du frågade eleverna vad de hört om högstadiet.
nästa: D3.kontakt

### val glappet: Lägg er termin och skolans studiestöd bredvid varandra: när tappas de som tappas?
detalj: En kväll med statistik och två scheman. Det tar tid från ansökan om pengar.
tid: 120
lär: du: d3_glapp
sätt: glapp
bedöm: F15.X1 visat: Du såg hur er termin hänger ihop med skolans: veckorna mellan juni och oktober, och det är där de tappas.
logg: Du jämförde terminerna och såg glappet.
nästa: D3.kontakt

## D3.kontakt: Vem på skolan
avgör: Studiecoachen Josefin är ny och känner inga elever. Kasper vet vilka som tappades förra året och varför, så kontakten ska byggas till honom först, fast han inte är den formella vägen.
läge: prov
klocka: torsdag vecka 33 15.00

[om glapp] tanke: Juni till oktober. Tretton av tjugofyra.

Du behöver någon på högstadieskolan. Josefin är studiecoach och har formellt hand om studiestödet; hon började i juli och har ännu inte träffat en enda elev. Kasper är fritidsledare och har arbetat på skolan i åtta år. Han känner nästan alla.

Föreningens ordförande har sagt att ni kan ta upp samarbetet med skolan på styrelsemötet i oktober.

### val samordnaren: Kontakta skolans studiecoach
detalj: Hon har formellt hand om studiestödet. Hon är ny och vet inte vilka eleverna är.
tid: 30
bedöm: F15.X3 delvis: Josefin har uppgiften, och hon behöver veta. Men kunskapen om vilka som tappas och varför finns inte hos henne än; den finns hos Kasper.
logg: Du kontaktade studiecoachen Josefin.
nästa: D3.overlamning

### val tranaren: Gå direkt till Kasper, som eleverna känner
detalj: Han är lätt att prata med, och eleverna litar på honom. Han har ingen formell roll i studiestödet.
tid: 30
lär: du: d3_kasper
sätt: kontakt
bedöm: F15.X3 visat: Kasper är den som vet vilka som tappades förra året och varför. Kontakten byggdes till den som har kunskapen, och han kan ta dig till Josefin.
logg: Du gick direkt till Kasper.
nästa: D3.overlamning

### val styrelsen: Ta upp det på styrelsemötet i oktober
detalj: Det är en fråga för hela föreningen, och styrelsen kan besluta. Oktober är när studiestödet redan har börjat.
tid: 10
bedöm: F15.X3 ej: Du stannar i den egna kretsen, och mötet kommer när skarven redan har passerat. Ingen på skolan har fått frågan.
logg: Du tog upp det på styrelsemötet.
nästa: D3.overlamning

## D3.overlamning: Augusti
format: bedöm varje
läge: prov
klocka: måndag vecka 34 10.00

[om kontakt] Kasper sa att de som försvann förra året kom till fritidsgården i stället. De visste inte att studiestödet fanns, och de kände ingen där. Han erbjöd sig att följa med dig till Josefin.

Skolan börjar om en vecka. Sexorna är sjuor nu.

### val lista: Mejla skolan en lista med elevernas namn och en rad om var och en
detalj: En timme att skriva, och allt du vet finns med. Mejlet går till skolans expedition.
tid: 60
bedöm: F15.X2 ej: Listan lämnar över utan att du vet om den togs emot, eller av vem. En expedition i skolstartsveckan har mycket post.
logg: Du mejlade en lista till skolan.
nästa: D3.slut

### val dokument: Lägg in eleverna i ett delat dokument med anteckningar, och boka en genomgång med skolans studiestöd skolans första vecka, där de kvitterar varje namn
detalj: Allt finns på ett ställe, och ingen extra eftermiddag behövs i augusti. Eleverna träffar inte den som tar emot dem än, men skolan vet vilka som kommer.
tid: 60
sätt: kvittens
sätt: d3_dokument
bedöm: F15.X2 visat: Överlämningen har vad, vem och när, och den som tar emot kvitterar varje namn. Det är ett annat sätt än en eftermiddag med eleverna: enklare att få till, men eleverna möter inte sina nya kontakter.
logg: Du lade in eleverna och bokade en genomgång med skolan.
nästa: D3.slut

### val traning: Bjud in skolans studiestöd till en eftermiddag på biblioteket skolans första vecka, där varje elev får träffa den som tar emot henne. Den som tar emot bekräftar efteråt.
detalj: En extra eftermiddag i augusti när volontärerna har semester. Skolan måste skicka någon.
tid: 90
sätt: kvittens
bedöm: F15.X2 visat: Överlämningen har vad, vem och när, och den som tar emot kvitterar. Ingen elev passerar september utan att någon på skolan har träffat henne.
logg: Du ordnade en eftermiddag där eleverna träffade studiestödet.
nästa: D3.slut

## D3.slut: November
läge: prov
klocka: tisdag vecka 46 15.00
kort: kalla_samordna

[om kvittens och kontakt och inte d3_dokument] Tjugo av tjugofyra får studiestöd i november. Kasper och Josefin går runt på fritidsgården en eftermiddag i veckan. Josefin säger att hon har lärt sig alla namn.

[om kvittens och kontakt och d3_dokument] Arton av tjugofyra får studiestöd i november. Kasper gick igenom listan med Josefin skolans första vecka, och hon tog själv kontakt med dem som inte dykt upp.

[om kvittens och inte kontakt och d3_dokument] Genomgången skolans första vecka blev av, och Josefin kvitterade varje namn. Men hon kände ingen av eleverna, och Kasper, som känner dem, var inte med. I november får fjorton av tjugofyra studiestöd.

[om kvittens och inte kontakt och inte d3_dokument] Eftermiddagen på biblioteket blev av, och Josefin kom. Hon kände inte igen någon. I november får sexton av tjugofyra studiestöd.

[om inte kvittens] I november får elva av tjugofyra studiestöd. Kasper säger att några av de andra brukar sitta på fritidsgården.

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

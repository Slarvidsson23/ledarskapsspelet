---
fall: D2
titel: Flytten upp
arena: idrott
ansvar: fortroendevald
erbjudande: prov
etikett: Steg D, prov: Flytten upp
färdighet: F15
kriterier: X1, X2, X3
kärna: skarven
uppdrag: Du leder tränarna för föreningens 15-åringar. Varje år flyttar de upp till juniorlaget, och varje år slutar hälften inom några månader.
---

// Systerprov för F15. Samma val som i Läxhjälpen i augusti, men ett faktum avgör vem kontakten ska byggas
// till: här är juniorernas samordnare den som vet mest om övergången. I systerfallet är samordnaren ny, och
// kunskapen finns hos någon annan. Inga ledtrådar.

## person dennis
namn: Dennis Ahlberg
roll: samordnare för juniorlaget
mandat: Har haft hand om juniorerna i tio år. Tar emot nya spelare och sätter ihop trupperna.

## person ruben
namn: Ruben Lind
roll: assisterande tränare i juniorlaget
mandat: Spelade själv i föreningen. Leder några träningar i veckan.

## fakta
d2_glapp: Er säsong slutar i oktober. Juniorlagets träningar börjar i januari. Elva av de tjugo som slutade förra året slutade under de tre månaderna emellan, utan att någon i juniorlaget hade träffat dem.
d2_dennis: Dennis vet vilka som brukar sluta och varför. Han har bett om att få träffa spelarna före jul i flera år, men ingen har gett honom namnen i tid.
dok_overgang: Underlag: Föreningens statistik, övergången 15–16 år | 2025: 20 flyttade upp, 11 slutade före mars. ¶ 2024: 18 flyttade upp, 9 slutade före mars. ¶ Er grupp: seriesegrare två år i rad. ¶ Juniorlaget: samordnare Dennis Ahlberg sedan tio år.

## D2.start: Augusti
läge: prov
klocka: tisdag vecka 33 19.30
nytt fall: ja
underlag: dok_overgang

Konstgräset luktar varmt gummi efter en dag i sol. Femtonåringarna har just kört sista övningen och ligger utspridda på planen, några med benen uppåt mot staketet.

Det här är deras sista höst i din grupp. Ni har vunnit serien två år i rad, och föräldrarna pratar om att vinna den en tredje gång.

En av de andra tränarna står bredvid dig med konerna i en nätpåse.

”Tredje raka. Det skulle vara något.”

Längre bort på samma plan tränar juniorlaget. Du känner nästan ingen av deras ledare.

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val serien: Lägg hösten på att vinna serien en tredje gång: det är vad gruppen och föräldrarna vill
detalj: Ett mål som alla förstår, och ni har laget för det. Det som händer efter oktober är någon annans ansvar.
tid: 5
bedöm: F15.X1 ej: Du optimerar den egna gruppens höst. Statistiken säger att hälften slutar i skarven efter er säsong, och det är där er grupps arbete hänger ihop med juniorlagets.
logg: Du lade hösten på att vinna serien.
nästa: D2.kontakt

### val fraga_spelare: Fråga dina spelare vad de har hört om juniorlaget
detalj: En kvart efter träningen. De får säga vad de är oroliga för. Det du får höra är vad femtonåringar tror.
tid: 15
bedöm: F15.X1 delvis: Du tittar på övergången, vilket är rätt håll. Men du ser bara er sida av den, och det som händer mellan säsongerna syns inte i vad spelarna tror.
logg: Du frågade spelarna vad de hört om juniorlaget.
nästa: D2.kontakt

### val glappet: Lägg er säsong och juniorlagets bredvid varandra: när slutar de som slutar?
detalj: En kväll med statistik och två scheman. Det tar tid från planeringen av höstens serie.
tid: 120
lär: du: d2_glapp
sätt: glapp
bedöm: F15.X1 visat: Du såg hur er säsong hänger ihop med juniorlagets: tre månader utan någon av er, och det är där de slutar.
logg: Du jämförde säsongerna och såg glappet.
nästa: D2.kontakt

## D2.kontakt: Vem i juniorlaget
avgör: Dennis, juniorlagets samordnare, tar emot spelarna och vet vilka som brukar sluta och varför. Den som har uppgiften har också kunskapen, så kontakten ska byggas till honom.
läge: prov
klocka: torsdag vecka 34 19.00

[om glapp] tanke: Oktober till januari. Elva av tjugo.

Du behöver någon i juniorlaget. Dennis är samordnare och har haft hand om juniorerna i tio år; han är den som tar emot nya spelare. Ruben är assisterande tränare, och spelarna känner honom, för han spelade själv här för några år sedan.

Ordföranden har sagt att ni kan ta upp övergången på styrelsemötet i november.

### val samordnaren: Kontakta juniorlagets samordnare
detalj: Han har formellt hand om övergången. Han kan ha hört samma klagomål i tio år och vara trött på dem.
tid: 30
lär: du: d2_dennis
sätt: kontakt
bedöm: F15.X3 visat: Dennis är den som tar emot spelarna och vet vilka som brukar sluta och varför. Kontakten byggdes till den som har både uppgiften och kunskapen.
logg: Du kontaktade samordnaren Dennis.
nästa: D2.overlamning

### val tranaren: Gå direkt till Ruben, som spelarna känner
detalj: Han är lätt att prata med, och spelarna litar på honom. Han tar inte emot nya spelare.
tid: 30
bedöm: F15.X3 delvis: Ruben är en bra väg in till spelarna, men den som vet vilka som slutar och varför är Dennis, och det är han som tar emot dem.
logg: Du gick direkt till Ruben.
nästa: D2.overlamning

### val styrelsen: Ta upp det på styrelsemötet i november
detalj: Det är en fråga för hela föreningen, och styrelsen kan besluta. November är efter er säsong.
tid: 10
bedöm: F15.X3 ej: Du stannar i den formella kretsen, och mötet kommer när er säsong redan är slut. Ingen i juniorlaget har fått frågan.
logg: Du tog upp det på styrelsemötet.
nästa: D2.overlamning

## D2.overlamning: Oktober
format: bedöm varje
läge: prov
klocka: lördag vecka 42 12.00

[om kontakt] Dennis sa att han har bett om namnen före jul i flera år. Han lät inte bitter, bara trött.

Sista matchen är spelad. Ni vann inte serien, ni kom tvåa. Femtonåringarna sitter på läktaren med medaljer som någon förälder har beställt ändå.

Det är nu de flyttar upp.

### val lista: Mejla juniorlaget en lista med spelarnas namn, positioner och en rad om var och en
detalj: En timme att skriva, och allt du vet om dem finns med. Mejlet går till juniorlagets gemensamma adress.
tid: 60
bedöm: F15.X2 ej: Listan lämnar över utan att du vet om den togs emot, eller av vem. Det är så namnen har kommit fram för sent i flera år.
logg: Du mejlade en lista till juniorlaget.
nästa: D2.slut

### val dokument: Lägg in spelarna i föreningens system med anteckningar, och boka en genomgång med juniorlagets ledare första veckan i november, där de kvitterar varje namn
detalj: Allt finns på ett ställe och kostar inga extra träningar. Spelarna träffar inte sina nya ledare än, men ledarna vet vilka som kommer.
tid: 60
sätt: kvittens
sätt: d2_system
bedöm: F15.X2 visat: Överlämningen har vad, vem och när, och den som tar emot kvitterar varje namn. Det är ett annat sätt än en gemensam träning: billigare, men spelarna möter inte sina nya ledare.
logg: Du lade in spelarna och bokade en genomgång i november.
nästa: D2.slut

### val traning: Bjud in juniorlagets ledare till en gemensam träning i november, där varje spelare får träffa den som tar emot henne. Den som tar emot bekräftar i chatten efter.
detalj: En extra träning i en tid när alla trodde att säsongen var slut. Föräldrar måste skjutsa, och juniorlagets ledare måste komma.
tid: 90
sätt: kvittens
bedöm: F15.X2 visat: Överlämningen har vad, vem och när, och den som tar emot kvitterar. Ingen spelare passerar november utan att någon i juniorlaget har träffat henne.
logg: Du ordnade en gemensam träning med juniorlagets ledare.
nästa: D2.slut

## D2.slut: Mars
läge: prov
klocka: lördag vecka 11 10.00
kort: kalla_samordna, jamforelse_formell_informell

[om kvittens och kontakt och inte d2_system] Sjutton av tjugo är kvar i juniorlaget i mars. Dennis har satt upp en lapp i klubbstugan: ”Novemberträningen: samma tid nästa år.”

[om kvittens och kontakt och d2_system] Sexton av tjugo är kvar i juniorlaget i mars. Dennis gick igenom listan med dig i november och ringde själv de fyra som tvekade.

[om kvittens och inte kontakt och d2_system] Genomgången i november blev av, men med Ruben. Dennis hade inte sett listan. I mars är tretton av tjugo kvar.

[om kvittens och inte kontakt och inte d2_system] Den gemensamma träningen blev av, och Ruben kom. Dennis visste inte om den. I mars är fjorton av tjugo kvar.

[om inte kvittens] I mars är tio av tjugo kvar. Dennis säger att han fick namnen i januari.

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

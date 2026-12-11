---
fall: A9
titel: Målvakten som slutade kasta sig
arena: idrott
ansvar: fortroendevald
erbjudande: ovning
start: ja
etikett: Steg A, övning: Målvakten som slutade kasta sig
färdighet: F5
kriterier: O1, O2, O3
uppdrag: Du är assisterande tränare för ett fotbollslag med 14-åringar. Lagets målvakt har slutat kasta sig på träningarna, och huvudtränaren tror att han tappat lusten.
---

// Väg in för idrotten: övning för F5, nivå 1 (steg A). Det lockande felet är att läsa en förändrad prestation som
// brist på vilja (post 37, T26). Signalerna finns i underlaget, och en ledtråd namnger principen.

## person melvin
namn: Melvin Sjöberg
roll: målvakt, 14 år
mandat: Har stått i mål sedan han var nio. Har vuxit tio centimeter sedan i somras.

## person ruth
namn: Ruth Ekström
roll: huvudtränare
mandat: Tar ut laget och lägger upp träningarna.

## fakta
a9_underlaget: I träningsdagboken kastar sig Melvin som vanligt på gräsplanen, men inte på konstgräset. På anmälningsblanketten har en förälder skrivit: ”Ont i knäna ibland, växtvärk.”
dok_traning: Underlag: Lagets träningsdagbok och anmälningar | Tisdag (konstgräs): Melvin kastar sig inte, släpper in 9 av 10 skott vid stolparna. ¶ Torsdag (gräs): ”Bra pass, M i mål.” ¶ Tisdag (konstgräs): som förra tisdagen. ¶ Anmälningsblanketten, hösten: se förälderns kommentar.

## A9.start: Efter träningen
läge: övning
klocka: tisdag vecka 38 19.30
nytt fall: ja
underlag: dok_traning
ledtråd: Vad har du faktiskt sett, och vad har du lagt till?
kort: kalla_attribution

Strålkastarna surrar över konstgräset, och någon har glömt en kon vid straffpunkten. Spelarna går mot omklädningsrummet i klungor. Melvin går sist, med handskarna i ena handen.

Ruth samlar ihop västarna.

ruth: ”Han kastar sig inte längre. Inte en enda gång i kväll. Jag tror han har tappat lusten. Vad tycker du? Ska vi pröva Elias i mål på lördag?”

Du såg samma sak. Melvin stod upp, sträckte ut armarna och lät bollarna gå förbi vid stolparna.

### val lusten: ”Det har jag också tänkt. Lusten verkar ha gått ur honom lite.”
detalj: Det är ärligt och det är vad det såg ut som. Ruth får stöd för ett beslut om lördagen.
tid: 2
sätt: bild = motiv
bedöm: F5.O1 ej: Du gav Ruth ett motiv: att han inte vill. Det du faktiskt såg var att han inte kastade sig. Viljan lade du till, och den kan kosta honom platsen.
logg: Du sa att Melvin inte verkar vilja längre.
nästa: A9.forklaringar

### val trott: ”Han är nog bara trött, det är mycket skola nu.”
detalj: Vänligt, och det skyddar Melvin. Det är fortfarande en gissning om varför.
tid: 2
sätt: bild = vanlig
bedöm: F5.O1 delvis: Du skyddar honom, men lägger själv till en förklaring. Också en vänlig gissning styr vad Ruth gör på lördag.
logg: Du sa att Melvin nog är trött.
nästa: A9.forklaringar

### val beskriv: ”Han kastade sig inte i kväll, och inte förra tisdagen heller. Varför vet vi inte.”
detalj: Exakt, och Ruth ville ha ett ja eller nej om lördagen. Hon tittar på dig som om du inte svarat.
tid: 2
sätt: bild = oppen
bedöm: F5.O1 visat: Du beskrev vad ni sett, och när, och sa att orsaken är okänd. Det lämnar plats för fler förklaringar innan ni bestämmer något om lördagen.
logg: Du beskrev vad ni sett, utan att gissa varför.
nästa: A9.forklaringar

## A9.forklaringar: Onsdag
läge: övning
klocka: onsdag vecka 38 18.00
ledtråd: Går någon förklaring att kontrollera?

[om bild = motiv] Ruth sa att hon pratar med Elias på torsdag.

[om bild = vanlig] Ruth sa att ni får se på torsdag.

[om bild = oppen] Ruth sa att hon inte har tid att vänta för länge. Lördag är seriefinal.

Du har lagets träningsdagbok och anmälningarna i telefonen. Torsdagens träning är på gräsplanen.

### val prata: Skicka ett peppande meddelande till Melvin: du tror på honom, och på lördag får han visa vad han kan
detalj: Två minuter, och det är vänligt. Det bygger på att det handlar om vilja.
tid: 2
bedöm: F5.O2 ej: Meddelandet bygger på en förklaring, att han inte anstränger sig. Du prövade inte om det stämmer innan du agerade.
logg: Du skrev ett peppande meddelande till Melvin.
nästa: A9.nytt

### val forald: Fråga en annan förälder vad de har hört om Melvin
detalj: Fem minuter. Föräldrarna pratar med varandra. Det blir ett samtal om Melvin utan Melvin.
tid: 5
bedöm: F5.O2 delvis: Du sökte en annan bild, men frågade efter en tolkning, inte efter något som går att kontrollera.
logg: Du frågade en förälder om Melvin.
nästa: A9.nytt

### val kolla: Skriv upp tre möjliga förklaringar och kontrollera den som går: när kastar han sig, och står det något på anmälan?
detalj: En kvart med dagboken och blanketterna. Det känns som för mycket för en fråga om lördagens målvakt.
tid: 15
lär: du: a9_underlaget
bedöm: F5.O2 visat: Du prövade fler förklaringar och kontrollerade den som gick: han kastar sig på gräs men inte på konstgräs, och en förälder har skrivit om ont i knäna.
logg: Du gick igenom dagboken och anmälan.
nästa: A9.nytt

## A9.nytt: Torsdag
läge: övning
klocka: torsdag vecka 38 19.40
ledtråd: Vad säger det nya om bilden du hade?

[om vet du a9_underlaget] tanke: Gräs: kastar sig. Konstgräs: inte. ”Ont i knäna ibland.”

På gräsplanen kastar sig Melvin som förr. Efter träningen hör du honom säga till lagets fysioterapeut, en förälder som är sjukgymnast, att knäna gör ont när han landar på konstgräset. Han säger att han inte sagt något för att han är rädd att förlora platsen.

Ruth har hört det också. Hon står med västarna i famnen.

ruth: ”Han skulle ha sagt till. Man berättar sånt för tränaren.”

### val sagt: Håll med Ruth om att han borde ha sagt till, och föreslå att ni pratar med honom om det
detalj: Det stämmer, och det är lättare än att gå emot huvudtränaren.
tid: 0
bedöm: F5.O3 ej: Det nya säger att det gör ont, och att han var rädd för just det som höll på att hända. Du höll fast vid den del av den första bilden som nu är det minsta i saken.
logg: Du höll med Ruth om att han borde ha sagt till.
nästa: A9.slut

### val skona: Föreslå att ni låter Melvin stå i mål på lördag och inte pratar mer om det
detalj: Det skonar honom. Lördagens final är på konstgräs.
tid: 0
bedöm: F5.O3 delvis: Du ändrade bilden av Melvin, men lade ner frågan i stället för att se vad den nya uppgiften betyder: att han har ont på just det underlag där finalen spelas.
logg: Du föreslog att Melvin står i mål och att ni inte pratar mer om det.
nästa: A9.slut

### val uppdatera: Säg vad som är nytt: det är knäna, inte viljan. Föreslå att fysioterapeuten tittar på honom före lördag, att ni pratar med hans föräldrar, och att han får veta att platsen inte hänger på det
detalj: Har du sagt något annat i tisdags får du ta tillbaka det inför Ruth. Lördagens målvaktsfråga är inte löst.
tid: 5
sätt: uppdaterat
bedöm: F5.O3 visat: Du ändrade din bedömning när ny information kom, sa det till den som bar din första bild, och såg vad det betyder för Melvin.
logg: Du sa vad som var nytt och föreslog vad ni gör.
nästa: A9.slut

## A9.slut: Lördag
läge: övning
klocka: lördag vecka 38 13.00
kort: kalla_attribution

[om uppdaterat] Elias står i mål i finalen. Melvin står bredvid Ruth vid sidlinjen med ett tejpat knä och ropar till försvaret i nittio minuter. Efter matchen säger han att han ska till en fysioterapeut på måndag, och att han vill tillbaka i mål.

[om inte uppdaterat] Melvin står i mål i finalen. Han kastar sig en gång, i andra halvlek, och går sedan haltande av planen.

tanke: Övningen är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

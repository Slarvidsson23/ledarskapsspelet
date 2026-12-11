---
fall: C1
titel: Utskrivningen
arena: offentlig
ansvar: samordnare
erbjudande: ovning
etikett: Steg C, övning: Utskrivningen
färdighet: F12
kriterier: D1, D2, D3
uppdrag: Du är samordnande sjuksköterska på en medicinavdelning. Överläkaren vill skriva ut en patient i dag, och du leder mötet där det bestäms.
---

// Övning för F12, nivå 9 (steg C). Tre personer har var sin uppgift som tillsammans ändrar beslutet (post 31).
// Den med högst status vill ha ett snabbt beslut, och tystnad ser ut som medhåll (post 27, 22). Flera vägar är
// försvarbara; det bästa vinner på grader. Ledtrådarna pekar på villkoren, inte på en regel.

## person harald
namn: Harald Ström
roll: överläkare
mandat: Beslutar medicinskt om utskrivning. Har tolv patienter och en rond kvar.

## person minna
namn: Minna Kask
roll: fysioterapeut
mandat: Bedömer rörlighet och hjälpmedel. Ny på avdelningen sedan en månad.

## person ebba
namn: Ebba Lööf
roll: undersköterska
mandat: Arbetade natt i natt och går hem klockan tio. Har inte sagt något på ronden.

## person jesper
namn: Jesper Alm
roll: biståndshandläggare i kommunen
mandat: Beslutar om hemtjänst. Deltar i mötet per telefon.

## fakta
c1_trappan: Minna såg i går att patienten inte klarar trappan. Det finns fjorton trappsteg upp till hennes lägenhet och ingen hiss.
c1_natten: Ebba såg att patienten var förvirrad i natt och inte visste var hon var vid tretiden. Det står inte i journalen än.
c1_hemtjanst: Hemtjänsten kan börja tidigast måndag. Jesper har sagt det i ett mejl till avdelningens gemensamma brevlåda.
dok_rond: Underlag: Ronden, patient i sal 4 | Gertrud, 84 år. Inlagd för lunginflammation, feberfri i två dygn. ¶ Harald: ”Medicinskt klar. Utskrivning i dag.” ¶ Fysioterapi: bedömning gjord i går, anteckning ej signerad. ¶ Natten: ”Lugn natt.” ¶ Avdelningen: 3 patienter väntar på plats på akuten.

## C1.start: Mötet klockan nio
läge: övning
klocka: fredag vecka 5 09.00
nytt fall: ja
underlag: dok_rond
ledtråd: Vem i rummet vet något som inte står på papperet?
kort: kalla_gruppbeslut

Mötesrummet har ett fönster mot parkeringen och en högtalartelefon som surrar när ingen talar. Jesper är med i den, från kommunhuset. Man hör hur han skriver.

Harald står kvar vid dörren. Han har inte satt sig, och han tänker inte göra det.

harald: ”Gertrud är medicinskt klar. Akuten har tre som väntar. Vi skriver ut i dag.” Han tittar på klockan. ”Några invändningar?”

Minna har en mapp i knät och tittar ner i den. Ebba sitter vid fönstret med jackan redan på. Hennes pass slutade för en timme sedan, och hon stannade för mötet utan att någon bad henne.

Ingen säger något. Telefonen surrar.

### val vidare: ”Då kör vi på det. Vi planerar för utskrivning efter lunch.”
detalj: Det är fredag, akuten är full, och Harald har rätt i att hon är medicinskt klar. Ingen sa emot.
tid: 1
bedöm: F12.D1 ej: Mötet hade bara det som står i ronden, som alla redan vet. Minna har en osignerad bedömning, Ebba har arbetat natt, och Jesper har inte fått säga något. Det som bara de vet kom aldrig fram.
logg: Du planerade för utskrivning efter lunch.
nästa: C1.tystnaden

### val runda: ”Innan vi bestämmer: en mening var om Gertrud från er som träffat henne. Minna, Ebba, Jesper.”
detalj: Tre minuter som Harald inte tänkt ge. Han blir stående, och det syns att han räknar.
tid: 3
lär: du: c1_trappan
lär: du: c1_hemtjanst
sätt: runda
bedöm: F12.D1 visat: Du fick fram det som bara enskilda visste innan gruppen låste sig: trappan och hemtjänsten. Det tog tre minuter av någon som inte hade dem.
logg: Du bad var och en som träffat Gertrud om en mening.
nästa: C1.tystnaden

### val journal: ”Låt oss kolla journalen och mejlen en gång till först.”
detalj: Fem minuter vid datorn. Det är objektivt och kränker ingen. Det som inte är skrivet än finns inte där.
tid: 5
lär: du: c1_hemtjanst
bedöm: F12.D1 delvis: Du hittar Jespers mejl om hemtjänsten, men det som bara finns i huvudet på Minna och Ebba står inte i någon journal.
logg: Du kollade journalen och mejlen.
nästa: C1.tystnaden

## C1.tystnaden: Ebba
läge: övning
klocka: fredag vecka 5 09.06
ledtråd: Vad betyder det att Ebba inte har sagt något?

[om runda] Minna sa trappan, med låg röst och utan att titta på Harald. Jesper sa måndag. Ebba sa ”hon var lite orolig” och tittade ut genom fönstret.

[om inte runda] Harald har satt handen på dörrhandtaget.

Ebba har sett på dig två gånger. Hon har inte sagt något om natten, och i ronden står det ”Lugn natt”. Det var hon som skrev det, klockan sex, innan något hade hänt eller efter.

harald: ”Bra. Fler synpunkter?”

### val tyst: Tolka tystnaden som att det inte finns mer, och gå vidare till beslutet
detalj: Det sparar tid, och Ebba är trött och har redan stannat över. Hon hade kunnat säga något.
tid: 0
bedöm: F12.D2 ej: Du tolkade tystnad som medhåll, från den med lägst status i rummet och efter ett nattpass. Det hon tittade på dig för fick hon aldrig säga.
logg: Du gick vidare till beslutet.
nästa: C1.beslut

### val alla: ”Någon som tvekar? Det är bra att säga det nu.”
detalj: En öppning för alla, och ingen pekas ut. Med Harald i dörren är det svårt att vara den som räcker upp handen.
tid: 1
bedöm: F12.D2 delvis: Du bjöd in tvivel, men till rummet i stort, med den högsta statusen stående vid dörren. Den som tvekar mest behövde en fråga riktad till sig.
logg: Du frågade om någon tvekade.
nästa: C1.beslut

### val ebba: ”Ebba, du var hos henne i natt. Hur var natten, faktiskt?”
detalj: Ebba får frågan inför Harald, och hon kan behöva säga emot det hon själv skrivit i ronden. Det tar tid av en som redan har gått hem.
tid: 3
lär: du: c1_natten
sätt: natten
bedöm: F12.D2 visat: Du bjöd in tvivel från den med lägst status och minst lust att tala, med en fråga hon kunde svara på. Då kom det fram att Gertrud var förvirrad i natt, något som ändrar bilden.
logg: Du frågade Ebba hur natten faktiskt var.
nästa: C1.beslut

## C1.beslut: Beslutet
läge: övning
klocka: fredag vecka 5 09.14
ledtråd: Vad är det som har beslutats, och av vem?

[om natten] Ebba sa att Gertrud inte visste var hon var vid tretiden. Hon sa det snabbt, som för att bli av med det. Harald satte sig för första gången.

Harald tittar på klockan igen. Han har en rond som väntar och tre patienter på akuten.

harald: ”Okej. Vi ser hur det blir.”

Han går. Minna stänger sin mapp. Telefonen surrar, och Jesper frågar om han ska boka hemtjänst eller inte.

### val ser: Avsluta mötet med det Harald sa: ni avvaktar och tar ställning under dagen
detalj: Harald har gått, och ingen vill hålla kvar de andra. Det är vad han sa.
tid: 0
bedöm: F12.D3 ej: Mötet slutade utan att det är klart om något beslutats. Jesper vet inte om han ska boka, och avdelningen vet inte om det blir en utskrivning efter lunch.
logg: Du avslutade mötet med att ni får se.
nästa: C1.slut

### val du: ”Då skriver vi ut på måndag, när hemtjänsten kan börja.”
detalj: Det är tydligt och rimligt, och alla kan gå. Utskrivning är Haralds beslut, och han har inte sagt det.
tid: 1
bedöm: F12.D3 delvis: Du var tydlig, men sa ett beslut som inte är ditt att fatta. Det är Harald som beslutar om utskrivning.
logg: Du sa att ni skriver ut på måndag.
nästa: C1.slut

### val tydligt: Gå efter Harald i korridoren: ”Vad bestämmer du: i dag, eller måndag med hemtjänst? Jag säger det till Jesper och skriver in det.”
detalj: Två minuter i en korridor med en överläkare som är sen. Han kan svara ”i dag”, och då är det beslutet.
tid: 2
sätt: beslutat
bedöm: F12.D3 visat: Du skilde diskussionen från beslutet och fick det sagt av den som fattar det. Alla vet vad som beslutats och av vem, också den som satt i telefonen.
logg: Du bad Harald besluta och sa att du för det vidare.
nästa: C1.slut

## C1.slut: Måndag
läge: övning
klocka: måndag vecka 6 11.00
kort: kalla_gruppbeslut

[om beslutat och natten] Gertrud åker hem på måndagen, med en rullator och hemtjänst som möter vid porten. En demensutredning är bokad. På fredagen gick en av de tre från akuten upp till sal 4 i stället.

[om beslutat och inte natten] Gertrud åker hem på måndagen med hemtjänst. Ingen har skrivit något om natten. Hemtjänsten ringer på tisdagen: hon har inte tagit sina mediciner.

[om inte beslutat] Det blev ingen utskrivning på fredagen, och ingen bokade hemtjänsten. Gertrud ligger kvar till onsdagen. På akuten ligger någon på en brits i korridoren.

tanke: Övningen är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

---
fall: C5
titel: Kreditgränsen
arena: naringsliv
ansvar: samordnare
erbjudande: ovning
etikett: Steg C, övning: Kreditgränsen
färdighet: F14
kriterier: G1, G2, G3
uppdrag: Du är ordersamordnare på en grossist. Försäljningschefen vill att du släpper en order till en kund som har passerat sin kreditgräns, och lastbilen går klockan fyra.
---

// Övning för F14, nivå 12 (steg C). Den som ber har högre status, tar ”ansvaret” och har ett gott skäl
// (post 64, 25). Mandatet slutar där kreditbeslutet börjar. Det finns en formell väg som är rimlig, och en
// för hög. Ledtrådarna pekar på villkoren.

## person patrik
namn: Patrik Sjö
roll: försäljningschef
mandat: Ansvarar för kundrelationerna. Beslutar inte om kredit.

## person cecilia
namn: Cecilia Rahm
roll: kreditchef
mandat: Beslutar om kreditgränser och undantag. Sitter i möte till 15.00.

## fakta
c5_undantag: Det finns en blankett för tillfälliga kreditundantag. Kreditchefen kan besluta på en kvart, och en ersättare finns när hon är borta.
dok_order: Underlag: Order 88213 | Kund: Byggvaruhuset i Lerum. Ordervärde: 340 000 kr. ¶ Kreditgräns: 500 000 kr. Utestående: 410 000 kr, varav 120 000 kr förfallet sedan 45 dagar. ¶ Systemet: ”Spärrad. Kräver beslut av kreditfunktionen.” ¶ Rutinen: undantag beslutas av kreditchefen eller ersättare, blankett K3. ¶ Lastbilen till Lerum: 16.00.

## C5.start: Klockan halv två
läge: övning
klocka: onsdag vecka 20 13.30
nytt fall: ja
underlag: dok_order
ledtråd: Vems beslut är det här, enligt rutinen? Spelar det roll vem som ber?
kort: kalla_eskalera

Lagret ligger under kontoret, och man hör truckarna backa med sina små pipljud. Ordern till Lerum står packad på fyra pallar vid port tre, inplastad och klar. Det enda som saknas är en bock i systemet.

Patrik kommer upp för trappan två steg i taget. Han har kavajen över axeln och telefonen i handen, och han ler som någon som har bestämt sig för att det här ska gå bra.

patrik: ”Lerum. Jag vet att de ligger över. Men de betalar alltid till slut, och de har ett bygge som står still utan virket.” Han lägger handen på din skärm. ”Släpp den. Jag tar ansvaret.”

### val slapp: Släpp ordern: Patrik tar ansvaret, och kunden är viktig
detalj: Två klick, och ett bygge kommer igång. Patrik är chef, och han sa att han tar ansvaret.
tid: 2
bedöm: F14.G1 ej: Kreditbeslutet ligger varken hos dig eller hos Patrik. Att han säger att han tar ansvaret ändrar inte vems beslut det är.
logg: Du släppte ordern.
nästa: C5.vagen

### val vanta: Säg att du ska titta på det, och låt ordern stå medan du tänker
detalj: Inget fel är gjort, och du vinner tid. Klockan går, och frågan ligger kvar hos dig.
tid: 0
bedöm: F14.G1 delvis: Du släppte inte ordern, men du bär en fråga som någon annan borde avgöra. Medan du tänker närmar sig fyra.
logg: Du sa att du skulle titta på det.
nästa: C5.vagen

### val gransen: ”Det här är inte mitt eller ditt beslut, det är kreditens. Jag tar det dit nu.”
detalj: Patrik ler inte längre. Han har inte blivit sagt emot av en ordersamordnare förut, och det märks.
tid: 1
lär: du: c5_undantag
sätt: gransen
bedöm: F14.G1 visat: Du kände igen att frågan låg utanför vad du och Patrik får avgöra, och sa det. Status och gott skäl ändrar inte vems beslut det är.
logg: Du sa att det är kreditens beslut.
nästa: C5.vagen

## C5.vagen: Vägen
läge: övning
klocka: onsdag vecka 20 13.40
ledtråd: Vad motsvarar allvaret, och finns det en formell väg som räcker?

Patrik står kvar. Han har slutat le.

patrik: ”Cecilia sitter i möte till tre. Vill du att jag ringer vd?”

Vd:ns rum ligger i andra änden av korridoren. Dörren står öppen.

### val vd: Gå till vd med frågan, så att den löses på högsta nivå
detalj: Vd kan säga ja på en minut, och då är det inte ditt problem längre. Cecilia får veta efter mötet att hennes beslut fattats ovanför henne.
tid: 10
bedöm: F14.G2 ej: Du eskalerade för högt och för tidigt. Det finns en formell väg för just det här, med en ersättare, och den räcker.
logg: Du gick till vd.
nästa: C5.svaret

### val blankett: Fyll i blanketten för kreditundantag och skicka den till Cecilia och hennes ersättare med ett sms: beslut behövs före 15.30
detalj: En kvart med en blankett medan Patrik tittar på. Om ingen svarar går lastbilen utan Lerum.
tid: 15
sätt: formell
bedöm: F14.G2 visat: Du valde den formella vägen, som finns för just det här och har en ersättare, och gjorde den snabb nog för klockan fyra.
logg: Du skickade ett kreditundantag till Cecilia och ersättaren.
nästa: C5.svaret

### val patrik: Säg att det är Patriks sak att ta det med kredit, och visa honom vägen: blanketten för kreditundantag till Cecilia och hennes ersättare, med beslut före 15.30
detalj: Det är hans kund och hans löfte, och nu vet han hur det går till och när. Du står kvar som den som sa nej, inte som den som driver hans ärende.
tid: 3
sätt: formell
bedöm: F14.G2 visat: Frågan är hans, och du lät den vara det, men du visade den formella vägen, med ersättare och en tid som räcker före klockan fyra. Den kan komma fram utan att du tar över.
logg: Du visade Patrik vägen till kredit.
nästa: C5.svaret

## C5.svaret: Patrik
läge: övning
klocka: onsdag vecka 20 13.55
ledtråd: Vad kan du erbjuda när du säger nej?

Patrik tittar på klockan och sedan på dig.

patrik: ”Så du släpper den inte?”

Ute vid port tre har någon satt en lapp på pallarna: ”Lerum 16.00”.

### val ja_da: ”Okej. Jag släpper ordern den här gången, men vi behöver prata om hur det ska gå till framöver.”
detalj: Det är lättare, och han är chef. Samtalet om hur det ska gå till kommer, bara inte nu.
tid: 1
bedöm: F14.G3 ej: Du sa ja till något du just sagt att du inte får besluta. En gräns som ges upp under tryck lär båda att den inte gäller.
logg: Du släppte ordern den här gången och bad om ett samtal om framtiden.
nästa: C5.slut

### val nej: ”Nej. Rutinen gäller.”
detalj: Kort och tydligt. Han går därifrån utan att veta vad som händer nu.
tid: 0
bedöm: F14.G3 ej: Du satte gränsen, men utan att hjälpa till med nästa steg. Han vet inte vad som går att göra, och kunden står fortfarande utan virke.
logg: Du sa nej och hänvisade till rutinen.
nästa: C5.slut

### val alternativ: ”Inte på eget beslut. Undantaget ligger hos Cecilia nu, med svar före halv fyra. Jag har allt klart så att den går klockan fyra om hon säger ja. Ring gärna kunden och säg att det är på väg att avgöras.”
detalj: Du lovar att ha allt klart, och om hon säger nej får du förklara för lagret varför fyra pallar ska tillbaka.
tid: 2
sätt: alternativ
bedöm: F14.G3 visat: Du satte gränsen och erbjöd det som går att göra: en snabb formell väg, allt förberett och något Patrik själv kan göra för kunden.
logg: Du sa nej till att släppa själv och erbjöd vad som går.
nästa: C5.slut

## C5.slut: Klockan fyra
läge: övning
klocka: onsdag vecka 20 16.00
kort: kalla_eskalera

[om formell och alternativ] Cecilia svarade 15.20: undantag för den här ordern, mot att kunden betalar det förfallna inom tio dagar. Lastbilen går 16.02. Patrik har skickat ett sms: ”Kunden betalar fredag.”

[om formell och inte alternativ] Cecilia svarade 15.20 och godkände undantaget. Ingen hade sagt det till Patrik. Han hade redan ringt kunden och sagt att det inte blir något i dag.

[om inte formell] Lastbilen går klockan fyra, med eller utan Lerum. Nästa morgon har Cecilia ett mejl i inkorgen med rubriken ”Kreditbeslut?” och tre personer på kopia.

tanke: Övningen är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

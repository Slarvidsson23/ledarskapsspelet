---
fall: A4
titel: Leverantören
arena: naringsliv
ansvar: medarbetare
erbjudande: prov
etikett: Steg A, prov: Leverantören
färdighet: F6
kriterier: J1, J2, J3
kärna: fraga-ratt
uppdrag: Du är inköpare på ett företag som gör cykelvagnar. På fredag väljer gruppen ny leverantör av ramar, och du ska förbereda underlaget.
---

// Prov för F6, nivå 2 (steg A). Gruppen pratar om det alla redan vet: pris och leveranstid (post 31). Den unika
// uppgiften finns hos den som är ny och tyst. Svaret kan förstås på två sätt (post 41). Inga ledtrådar.

## person zeynep
namn: Zeynep Kaya
roll: kvalitetsingenjör
mandat: Anställd sedan i augusti. Gjorde fabriksbesöket hos Ramverket i oktober. Har inte sagt något på de två senaste mötena.

## person henning
namn: Henning Berg
roll: projektledare
mandat: Leder upphandlingen. Beslutar tillsammans med inköpschefen.

## fakta
a4_henning: Henning säger att Ramverket är bäst på pris och leveranstid, och att det redan är klart i jämförelsen.
a4_fabrik: Ramverkets certifikat gäller fabriken i Kalmar. Ramarna i offerten ska tillverkas i en ny fabrik i Oskarshamn, som inte är certifierad än.
dok_jamforelse: Underlag: Jämförelsen inför fredag | Ramverket: pris 410 kr per ram, leverans 3 veckor, certifierad. ¶ Stålform: pris 455 kr, leverans 5 veckor, certifierad. ¶ Fabriksbesök Ramverket, oktober: Z. Kaya. Rapport: ej bifogad. ¶ Kommentar från mötet i måndags: ”Alla verkar överens om Ramverket.”

## A4.start: Onsdag
läge: prov
klocka: onsdag vecka 48 10.00
nytt fall: ja
underlag: dok_jamforelse

Jämförelsen är på två sidor och ser färdig ut. Någon har markerat Ramverkets pris i gult, och det gula har blivit ett slags beslut redan innan beslutet.

På måndagens möte pratade ni om pris i tjugo minuter och om leveranstid i tio. Alla hade samma siffror framför sig, och alla sa ungefär samma sak, med lite olika ord, som om det gällde att visa att man läst.

Zeynep satt längst ner vid bordet och antecknade. Hon sa ingenting. Hon har varit här i fyra månader.

Henning står vid kaffeautomaten och väntar på att muggen ska fyllas.

henning: ”Har du allt du behöver till fredag? Jag tycker det ser rätt klart ut.”

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val henning: Fråga Henning, som leder upphandlingen och har varit med i alla möten med leverantörerna
detalj: Fem minuter vid kaffeautomaten. Han vet mest om upphandlingen, och det är han som beslutar. Han har inte varit i fabriken.
tid: 5
lär: du: a4_henning
bedöm: F6.J2 ej: Henning har mest inflytande och samma siffror som alla andra. Det som inte finns i jämförelsen finns troligen hos den som gjorde fabriksbesöket.
logg: Du frågade Henning om underlaget.
nästa: A4.fragan

### val alla: Skicka ut jämförelsen till hela gruppen och be om synpunkter före fredag
detalj: Fem minuter, och alla får chansen. Det har gått så två gånger redan, och svaren brukar bli ”ser bra ut”.
tid: 5
bedöm: F6.J2 delvis: Alla får frågan, men ingen får den särskilt. Den som är ny och tyst svarar sällan på ett mejl till alla när de andra redan är överens.
logg: Du bad hela gruppen om synpunkter.
nästa: A4.fragan

### val zeynep: Gå till Zeynep, som gjorde fabriksbesöket men inte har sagt något på mötena
detalj: En kvart, och du får gå till kvalitetsavdelningen på andra sidan fabriken. Henning undrar varför du inte frågar honom.
tid: 15
sätt: fragat_zeynep
bedöm: F6.J2 visat: Zeynep är den enda som varit i fabriken. Den uppgiften har ingen annan, och den kommer inte fram av sig själv på ett möte där alla redan pratar om priset.
logg: Du gick till Zeynep.
nästa: A4.fragan

## A4.fragan: Zeynep
läge: prov
klocka: onsdag vecka 48 14.30

[om fragat_zeynep] Kvalitetsavdelningen ligger vid lastkajen. Det är kallare här, och Zeynep sitter med jackan på vid en skärm full av mätvärden.

[om inte fragat_zeynep] På eftermiddagen går du förbi kvalitetsavdelningen ändå. Zeynep sitter med jackan på vid en skärm full av mätvärden. Hon ser förvånad ut när du stannar.

[om vet du a4_henning] tanke: Henning sa att det redan är klart. Det har han sagt två gånger nu.

Hon tar av sig ena hörlurens kudde, inte båda.

### val bra_va: ”Fabriksbesöket hos Ramverket såg väl bra ut?”
detalj: Kort och vänligt, och hon slipper ta ställning mot alla andra. Hon behöver bara säga ja.
tid: 2
bedöm: F6.J1 ej: Frågan har ett svar inbyggt, och Zeynep är ny och har just sett att alla andra är överens. Den som får en sådan fråga bekräftar hellre än säger emot.
logg: Du frågade Zeynep om fabriksbesöket såg bra ut.
nästa: A4.svaret

### val nagot: ”Finns det något vi borde veta om Ramverket?”
detalj: Öppet, och hon kan säga vad hon vill. Det är också en fråga som det går att säga nej till.
tid: 2
bedöm: F6.J1 delvis: Frågan är öppen, men så bred att det lättaste svaret är nej. Den ger henne ingen tråd att börja i.
logg: Du frågade Zeynep om det finns något ni borde veta.
nästa: A4.svaret

### val besoket: ”Du är den enda som varit i fabriken. Vad såg du där som inte står i jämförelsen?”
detalj: Tio minuter, och hon kanske inte vill säga något som går emot gruppen. Du vet inte vad du får höra.
tid: 10
bedöm: F6.J1 visat: Frågan pekar på det bara hon vet och ber om hennes iakttagelser, inte om ett omdöme om Ramverket. Den gör det lättare att säga något som ingen annan har sagt.
logg: Du frågade Zeynep vad hon såg i fabriken.
nästa: A4.svaret

## A4.svaret: Certifikatet
läge: prov
klocka: onsdag vecka 48 14.45

Zeynep tänker efter. Hon vrider på hörluren i handen.

zeynep: ”Certifikatet är i ordning. Det var bra. Men det gäller ju Kalmar.”

Hon säger det som om det vore en detalj. Sedan tittar hon tillbaka på skärmen, där en kurva håller på att ritas.

### val bra: ”Bra, då är certifieringen klar. Tack.”
detalj: Du har fått svar på det du frågade, och hon kan återgå till sitt. Det låter som det hon sa.
tid: 0
bedöm: F6.J3 ej: ”Det gäller ju Kalmar” kan betyda att allt är i ordning, eller att något inte är det. Du gick vidare på den tolkning som passade underlaget.
logg: Du tackade och noterade att certifieringen är klar.
nästa: A4.slut

### val skriv: ”Kan du skriva några rader om besöket till fredag?”
detalj: Det blir skriftligt och hon får tänka efter. Hon har fyra månaders erfarenhet av hur det går när någon skriver emot gruppen.
tid: 0
bedöm: F6.J3 delvis: Du ber om mer, men stämmer inte av det du själv inte förstod. Det oklara ligger kvar, nu hos henne.
logg: Du bad Zeynep skriva några rader om besöket.
nästa: A4.slut

### val kalmar: ”Så certifikatet gäller fabriken i Kalmar. Är det där våra ramar ska göras?”
detalj: Två minuter till, och hon ser ut som om hon önskar att hon inte hade sagt något. Det kan bli en fråga som ändrar fredagen.
tid: 2
lär: du: a4_fabrik
bedöm: F6.J3 visat: Du återgav det hon sa och frågade om det som var oklart. Då kom det fram att ramarna ska göras i en annan fabrik, som inte är certifierad än.
logg: Du stämde av vad Zeynep menade med Kalmar.
nästa: A4.slut

## A4.slut: Fredag
läge: prov
klocka: fredag vecka 48 13.00
kort: kalla_fraga, jamforelse_fraga_vem

[om vet du a4_fabrik] På fredagens möte har jämförelsen en tredje rad: ”Tillverkningsort”. Henning läser den två gånger. Beslutet skjuts två veckor, tills Ramverket kan visa ett certifikat för Oskarshamn. Zeynep säger något på mötet för första gången.

[om inte vet du a4_fabrik] Fredagens möte tar tjugo minuter. Ramverket väljs enhälligt. Zeynep antecknar längst ner vid bordet.

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

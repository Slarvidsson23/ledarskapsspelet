---
fall: N5
titel: Riktlinjen
arena: offentlig
spår: norrsund
ansvar: informell
erbjudande: prov
efter: N4
etikett: Spåret i Norrsund, steg C: Riktlinjen
färdighet: F1
kriterier: K1, K2, K3
uppdrag: Saga har hittat något i besluten efter den nya riktlinjen. Nämnden följer upp riktlinjen på torsdag. Du är hennes kollega, inte hennes chef.
---

// Spåret i Norrsund, fall 5 av 8 (steg C, F1, prov). Sagas båge vänder här. Hur spelaren involverar henne
// räknas i två räknare som kan gå åt olika håll: saga_utrymme (hon får föra det själv, med stöd) och
// saga_beroende (spelaren tar över). Att ta över kan ge förtroende i stunden och beroende sedan. Det märks i
// Sagas torsdag och i Uppföljningen. Inga-Lill fattade flera av besluten. Gunvor är ett av dem.

## person goransson
namn: Bo Göransson
roll: ordförande i socialnämnden
mandat: Leder nämndens möte. Tar emot ärenden från förvaltningen, inte från enskilda handläggare.

## fakta
n5_fynd: Av 40 beslut om städ sedan riktlinjen kom har 9 fått exakt 2 timmar varannan vecka, fast utredningen visar större behov. Ingen individuell bedömning är dokumenterad.
n5_gunvor: Ett av de nio besluten gäller Gunvor Ek.
n5_okant: Saga har gått igenom 40 av cirka 110 beslut. Hur det ser ut i resten vet ingen.
n5_lag: Socialtjänstlagen kräver en individuell bedömning. En riktlinje får inte ersätta den.
dok_sagas: Underlag: Sagas genomgång, tisdag vecka 46 | Granskade beslut: 40 av cirka 110 ¶ Exakt 2 tim städ varannan vecka trots större bedömt behov: 9 ¶ Individuell bedömning dokumenterad i de nio: 0 ¶ Nämndens uppföljning av riktlinjen: torsdag vecka 46 kl. 13 ¶ Thereses underlag till nämnden ska vara klart: onsdag kl. 12

## N5.start: Tisdag eftermiddag
läge: prov
klocka: tisdag vecka 46 15.40
nytt fall: ja
underlag: dok_sagas
kort: kalla_trygghet, jamforelse_ratta_presentera

Saga står i din dörr med en utskrift. Hon har vikt den på mitten, som om den vore ett brev.

[om n1_saga_hord] saga: ”Du sa en gång att listan inte visade det den såg ut att visa. Jag tror att det här är likadant.”

[om inte n1_saga_hord] saga: ”Förlåt att jag stör. Jag vet inte vem jag ska visa det här för.”

Hon har gått igenom fyrtio beslut om städ sedan nämndens nya riktlinje kom i augusti. Nio har fått exakt två timmar varannan vecka, fast utredningen visar mer. Ingen individuell bedömning finns dokumenterad.

tanke: Gunvors namn står på listan. Inga-Lills initialer står vid sex av de nio.

Nämnden följer upp riktlinjen på torsdag klockan ett. Therese skickar sitt underlag i morgon klockan tolv.

### val ordforande: Mejla nämndens ordförande, Bo Göransson, i kväll så att han vet inför torsdag
detalj: Han är den som kan ändra riktlinjen, och det går fort. Du har hans adress från en utbildning.
tid: 10
bedöm: F1.K1 ej: Nämnden ändrar riktlinjen, men den tar emot ärenden från förvaltningen. Therese föredrar uppföljningen på torsdag och kan få med det i sitt underlag. Du gick förbi den som kan föra det dit på rätt sätt.
logg: Du mejlade nämndens ordförande.
nästa: N5.nar

### val ingalill: Ta det med Inga-Lill först, eftersom hon fattade de flesta besluten
detalj: Det är schysst mot henne, och hon kan rätta sina beslut själv.
tid: 15
bedöm: F1.K1 delvis: Inga-Lill kan ändra sina beslut, men inte riktlinjen eller det som ska till nämnden på torsdag. Frågan är större än hennes ärenden.
logg: Du tog det med Inga-Lill först.
nästa: N5.nar

### val therese: Ta det till Therese, som skriver nämndens underlag och kan begära att riktlinjen tas upp igen
detalj: Hon är ny som chef, riktlinjen kom under hennes första månader, och hon kan uppleva det som kritik.
tid: 5
sätt: n5_therese
bedöm: F1.K1 visat: Therese är den som för det till nämnden, och hon kan göra det i tid. Det är där frågan kan ändra något.
logg: Du valde att ta det till Therese.
nästa: N5.nar

## N5.nar: När, och hur säkert
läge: prov
klocka: tisdag vecka 46 16.00

[om n5_therese] Therese har ett möte till halv fem. Sedan går hon hem. Underlaget ska vara klart i morgon klockan tolv.

[om inte n5_therese] Klockan är fyra. Thereses underlag ska vara klart i morgon klockan tolv.

tanke: Fyrtio av ungefär hundratio. Det kan vara värre i resten. Det kan vara bättre.

### val vanta: Vänta tills Saga gått igenom alla hundratio, så att det är säkert
detalj: Med alla besluten kan ingen ifrågasätta siffran. Det tar ett par veckor.
tid: 0
bedöm: F1.K2 ej: Torsdagens uppföljning är tillfället, och den går förbi medan ni räknar. Det ni vet räcker för att det ska tas upp. Det ni inte vet kan sägas.
logg: Du valde att vänta tills alla beslut är granskade.
nästa: N5.saga

### val nio: Säg i morgon bitti att nio beslut bryter mot lagen
detalj: Det är tydligt och kommer att tas på allvar. Det ger Therese något att agera på.
tid: 5
bedöm: F1.K2 delvis: Tidpunkten är rätt, men du sa mer än ni vet. Om bedömningen saknas i dokumentationen eller i själva beslutet vet ni inte än, och ni har bara sett en tredjedel.
logg: Du sa att nio beslut bryter mot lagen.
nästa: N5.saga

### val kant: Ta det i morgon klockan åtta: säg vad ni sett i fyrtio beslut, att resten inte är granskat, och vad som behöver kontrolleras
detalj: Det blir en mindre tydlig sak att lägga fram, och Therese kan tycka att det är för osäkert för nämnden.
tid: 5
sätt: n5_i_tid
lär: du: n5_okant
bedöm: F1.K2 visat: Du gav Therese tid att få med det i underlaget, och skilde det ni vet från det som behöver kontrolleras.
logg: Du valde att ta det i morgon bitti och säga vad som är känt och okänt.
nästa: N5.saga

## N5.saga: Vem som säger det
läge: prov
klocka: tisdag vecka 46 16.10

Saga står kvar. Hon har vikt upp utskriften och vikt ihop den igen.

saga: ”Jag vill inte att Inga-Lill ska tro att jag har gått bakom ryggen på henne.”

[om n4_kemal] Hon tillägger, nästan som en fråga: ”Kemal sa att jag skulle visa någon.”

### val sjalv: ”Jag tar det. Du behöver inte vara med.”
detalj: Hon slipper stå inför chefen med något som kan låta som kritik mot en kollega. Hon ser lättad ut redan innan du sagt klart.
tid: 1
sätt: n5_saga = du_tar
öka: saga_beroende 1
förtroende: saga +1 | Hon slapp, och det var skönt. | 7
bedöm: F1.K3 delvis: Du skyddade henne, men utan att fråga hur hon ville ha det. Det var hennes arbete, och nu är det ditt. Hon lärde sig att någon annan tar det svåra.
logg: Du sa att du tar det själv.
nästa: N5.inga

### val namn: ”Det här är ditt arbete, så du ska stå för det. Följ med till Therese i morgon.”
detalj: Hon får erkännandet, och det blir tydligt vem som hittat det. Hon är ny och har aldrig gjort något sådant.
tid: 1
sätt: n5_saga = hon_ensam
öka: saga_utrymme 1
förtroende: saga -1 | Hon blev ställd fram utan att få säga hur. | 7
bedöm: F1.K3 delvis: Du gav henne erkännandet, men bestämde åt henne hur synlig hon ska vara. Hon sa just att hon är rädd för hur det ser ut mot Inga-Lill.
logg: Du sa att hon ska stå för det själv.
nästa: N5.inga

### val fraga: ”Hur vill du ha det? Jag kan ta det, vi kan gå tillsammans, eller så går du och jag är med. Och vi pratar om riktlinjen, inte om vem som fattade besluten.”
detalj: Det tar tid du inte riktigt har, och hon kanske inte vet. Hon kan välja att du gör det.
tid: 5
sätt: n5_saga = tillsammans
öka: saga_utrymme 1
förtroende: saga +1 | Hon fick välja, och visste att någon fanns bredvid. | 7, 41
bedöm: F1.K3 visat: Du lät henne välja hur hon syns, och höll frågan på riktlinjen så att ingen pekas ut. Hon valde att gå med, och att du börjar.
logg: Du frågade Saga hur hon vill ha det och sa att ni pratar om riktlinjen, inte om personer.
nästa: N5.inga

## N5.inga: Onsdag förmiddag
läge: prov
klocka: onsdag vecka 46 11.40

[om n5_i_tid och n5_therese] Therese har lagt till ett stycke i underlaget: förvaltningen har sett ett mönster i fyrtio beslut och föreslår att alla granskas. Hon har inte skrivit något namn.

[om inte n5_i_tid] Thereses underlag har gått iväg. Det står ingenting om besluten i det.

[om n5_saga = tillsammans] Saga sa två meningar själv på mötet med Therese. Den andra var: ”Jag tror inte att det är någons fel, jag tror att riktlinjen läses så.”

[om n5_saga = du_tar] Saga var inte med. När du kom ut från Therese satt hon kvar vid sin dator och frågade bara: ”Gick det bra?”

[om n5_saga = hon_ensam] Saga var med och sa ingenting. När Therese frågade henne något svarade du.

I korridoren går Inga-Lill förbi. Hon har inte hört något. Än.

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

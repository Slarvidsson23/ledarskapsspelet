---
fall: Q1
titel: Leveransen i april
arena: naringsliv
ansvar: samordnare
erbjudande: kapitel
efter: S1
etikett: Nytt kapitel: Leveransen i april
varför: Lagret i Kvarnbacka, ett kvartal senare. Samira är på kurs och Erik har semester. Amina, som är ny, sitter med något hon tror är hennes eget fel, och rapporten till Hallbergs går klockan tolv.
uppdrag: Du samordnar leveransen. Kvartalsrapporten till Hallbergs går torsdag 12.00. Ingrid Sandberg presenterar den för sin ledning 13.00.
---

// Fortsättning på Leveransen på fredag (säsong 2, avsnitten Nästa arbetspass och Leveransen hotas). Prövar F1 i
// samma värld med andra villkor: den som ser avvikelsen är ny och tror att felet är hennes, valideringen säger
// grönt, och den som vet varför är borta. Bågarna bär hit: Lins (pl1_beslut) avgör hur hon tar emot besked,
// Eriks (pe1_beslut) om hans kunskap finns nedskriven eller bara i hans huvud, Samiras (ps1_beslut) om Amina
// säger till själv, och rutinen från G1 (g1_rutin) om det finns en lista att skriva i. Lin äger utskicket i alla
// berättelser. Amina är rädd att verka oduglig, inte att bli utpekad som den som sett något; att skydda henne
// är därför att ge felet rätt adress, inte att dölja att hon hittade det.

## person amina
namn: Amina Yusuf
roll: analytiker, ny sedan tre veckor
mandat: Byggde underlaget till Hallbergs den här gången. Kan köra om importen men inte ändra i källtabellerna. Inget mandat över utskicket.

## person tobias
namn: Tobias Rehn
roll: teamledare i Datagruppen
mandat: Äger den nya automatiska importen. Kan inte stoppa utskicket till kunden.

## fakta
q1_vast: Väst har dubbelt så många rader i mars som i februari. Övriga terminaler ser ut som vanligt.
q1_amina_tror: Amina tror att hon har gjort fel när hon körde importen. Hon har kört om den tre gånger.
q1_amina_vill: Amina vill inte att Lin ska tro att hon inte klarar jobbet. Hon har inget emot att det kommer fram att hon såg felet, om det inte låter som att hon orsakade det.
q1_feb: Amina såg något liknande i februari och tog bort raderna för hand. Hon sa inget, eftersom hon trodde att det var hon.
q1_tobias: Den nya importen godkändes av valideringen i mars. Valideringen kontrollerar format och kolumner, inte dubbletter.
q1_erik: Väst skickar ibland två filer samma dag, och då dubbleras raderna. Erik har tagit bort dubbletterna för hand den första varje månad i flera år.
q1_dok: Underlag: Torsdagens hållpunkter | 12.00 Kvartalsrapporten Q1 till Hallbergs. Lin skickar. ¶ 13.00 Ingrid Sandberg presenterar siffrorna för Hallbergs ledning. ¶ Lin sitter i glasrummet hela förmiddagen, dörren öppen. ¶ Samira på kurs i Göteborg, tisdag till fredag. ¶ Erik på semester vecka 15.
q1_rader: Underlag: Aminas flik, rader i importen per terminal | Norr: januari 4 210, februari 4 180, mars 4 240. ¶ Syd: 3 950, 3 910, 3 990. ¶ Väst: 3 120, 3 090, 6 180. ¶ Öst: 3 400, 3 380, 3 420. ¶ Valideringen, mars: grön.

## Q1.start: Torsdag 10.40
läge: övning
klocka: torsdag vecka 15 10.40
nytt fall: ja
underlag: q1_dok
ledtråd: Vad sitter Amina med, och vad vill hon att du gör med det?
kort: kalla_trygghet

Någon har satt upp en påsklilja i en pappmugg på whiteboarden, och den har börjat luta. Under den står det fortfarande ”Hallbergs Q1 – torsdag 12.00” med Samiras handstil.

[om ps1_beslut = rosten] Amina kommer fram till ditt skrivbord med datorn under armen. amina: ”Samira sa att man ska säga till även om man är osäker. Så jag säger till. Det är nog ingenting.”

[om inte ps1_beslut = rosten] Amina sitter böjd över skärmen. Du ser samma körning starta för tredje gången på tjugo minuter. När du går förbi säger hon ”det löser sig” utan att du har frågat något.

[om g1_rutin = enkel] notis: Avvikelselistan, 10.32: ”Väst mars?? /A”

[om pl1_beslut = kontroll] tanke: Lin har bett att allt som rör Hallbergs ska gå via henne. Hon sitter i glasrummet.

[om pl1_beslut = slappa] tanke: Lin sa i vintras att gruppen avgör om underlaget håller. Hon skickar när ni säger till. Hon sitter i glasrummet.

### val fraga: Sätt dig bredvid Amina och fråga vad hon ser, och vad hon vill att du gör med det
detalj: Fem minuter. Hon har inte bett om hjälp, och det kan låta som att du kontrollerar henne.
tid: 5
lär: du: q1_vast
lär: du: q1_amina_tror
lär: du: q1_amina_vill
lär: du: q1_feb
sätt: q1_fragat
förtroende: amina +1 | Du frågade vad hon såg innan du drog någon slutsats om vem som gjort fel.
logg: Du frågade Amina vad hon såg och vad hon ville.
nästa: Q1.amina

### val ta_over: Be Amina skicka filerna, så går du igenom dem själv
detalj: Tjugo minuter av din tid. Du ser själv vad som är fel, och Amina kan fortsätta med annat.
tid: 20
lär: du: q1_vast
sätt: q1_tagit
förtroende: amina -1 | Hon uppfattade det som att du inte trodde att hon klarade det.
logg: Du tog över Aminas filer och gick igenom dem själv.
nästa: Q1.nav

### val lita: Säg att du finns här om hon behöver, och låt henne arbeta klart
detalj: Amina får lösa det själv, som hon vill, och hon slipper känna sig övervakad. Du vet inte vad det gäller.
tid: 1
sätt: q1_sent
logg: Du lät Amina arbeta klart.
nästa: Q1.vantan

## Q1.amina: Aminas skärm
läge: övning
klocka: torsdag vecka 15 10.45
underlag: q1_rader

amina: ”Väst. Det är dubbelt. Jag har kört om importen tre gånger och det blir samma.” Hon tar av sig hårsnodden och sätter på den igen. ”Det var likadant i februari. Då tog jag bort raderna. Jag trodde att det var jag.”

amina: ”Säg inte till Lin att jag har gjort fel. Jag har varit här i tre veckor.”

tanke: Hon har inte gjort något fel som du kan se. Hon har bara sett det.

### val vidare: Tillbaka till ditt skrivbord
nästa: Q1.nav

## Q1.vantan: 11.40
läge: övning
klocka: torsdag vecka 15 11.40

Amina står vid ditt skrivbord. Datorn är uppslagen på armen, och hon har den vänd mot dig innan hon börjar prata.

amina: ”Det löste sig inte. Väst är dubbelt i mars. Jag har kört om det fem gånger.”

tanke: Det är tjugo minuter kvar.

### val vidare: Titta på det hon visar
lär: du: q1_vast
nästa: Q1.nav

## Q1.nav: Vad du vet
läge: övning
klocka: torsdag vecka 15 11.00
reflektion: Vad visste du, vad visste du inte, och vem behövde få veta det före tolv?

[om q1_sent] notis: Klockan är 11.42. Rapporten går 12.00.

[om inte q1_sent] notis: Rapporten går 12.00.

[om vet du q1_tobias] tanke: Valideringen är grön, men den letar inte efter dubbletter.

[om vet du q1_erik] tanke: Det är Väst som skickar två filer. Det har hänt förut, och Erik har rättat det varje månad.

[om q1_erik_fragat och inte vet du q1_erik] notis: Inget svar från Erik än. Han är sex timmar före.

### val tobias: Fråga Tobias om den nya importen
detalj: Tio minuter. Han äger importen, men han har ont om tid och kan uppfatta det som kritik.
om: inte vet du q1_tobias och inte q1_sent
tid: 10
lär: du: q1_tobias
logg: Du frågade Tobias om importen.
nästa: Q1.tobias

### val erik_lapp: Läs Eriks anteckning om källtabellerna
detalj: Tre minuter. Han skrev den i vintras, och den kan vara inaktuell.
om: pe1_beslut = dela och inte vet du q1_erik
tid: 3
lär: du: q1_erik
logg: Du läste Eriks anteckning om källtabellerna.
nästa: Q1.lapp

### val erik_sms: Skicka ett sms till Erik, som har semester
detalj: En minut. Han vet mer än alla andra om tabellerna, men han har semester.
om: inte pe1_beslut = dela och inte q1_erik_fragat
tid: 1
sätt: q1_erik_fragat
logg: Du skickade ett sms till Erik.
nästa: Q1.nav

### val vanta_erik: Vänta på Eriks svar innan du går till Lin
detalj: Du vet mer när han svarar, och Lin får ett säkrare besked. Du vet inte när det blir.
om: q1_erik_fragat och inte vet du q1_erik och inte q1_sent
tid: 45
lär: du: q1_erik
sätt: q1_sent
logg: Du väntade på Eriks svar.
nästa: Q1.erik

### val lin: Gå till Lin i glasrummet
detalj: Rapporten är hennes beslut, och hon vill ha korta besked. Du har inte allt klart än.
nästa: Q1.lin

### val ratta: Ta bort dubbletterna i Väst tillsammans med Amina, och låt rapporten gå 12.00 som vanligt
detalj: Ingen behöver störas, och rapporten går i tid. Ni har inte kontrollerat att det bara är dubbletter.
tid: 15
sätt: q1_ratta
bedöm: F1.K1 ej: Rapporten är Lins beslut och Ingrids underlag inför hennes ledning. Ni ändrade siffrorna i den utan att den som skickar vet om det, och utan att någon kontrollerat att felet bara är dubbletter.
logg: Du och Amina tog bort dubbletterna och lät rapporten gå.
nästa: Q1.slut

## Q1.tobias: Datagruppen
läge: övning
klocka: torsdag vecka 15 11.05

Tobias står upp vid skrivbordet med jackan på. Han ska till ett möte i andra huset.

tobias: ”Mars gick igenom valideringen. Grönt på allt.” Han tittar på klockan. ”Den kollar format och kolumner. Dubbletter, nej. Det var nästa steg.”

### val vidare: Tacka och gå tillbaka
nästa: Q1.nav

## Q1.lapp: Eriks anteckning
läge: övning
klocka: torsdag vecka 15 11.02

Anteckningen ligger överst i gruppens mapp och heter ”Saker bara jag vet (inte längre)”. Fjärde punkten:

notis: ”Väst skickar ibland två filer samma dag. Då dubbleras raderna. Jag har tagit bort dem för hand den första varje månad sedan 2016. Skriptet heter vast_dubbletter. Kör det och jämför antalet med förra månaden. /E”

tanke: Nu vet du varför. Du vet inte om det är hela förklaringen den här gången.

### val vidare: Tillbaka till ditt skrivbord
nästa: Q1.nav

## Q1.erik: Eriks svar
läge: övning
klocka: torsdag vecka 15 11.48

notis: Erik, 11.47: ”Väst skickar två filer ibland. Dubbletter. Jag tar bort dem den första varje månad. Har ingen gjort det?? Jag är på en strand.”

tanke: Det är tolv minuter kvar.

### val vidare: Tillbaka till ditt skrivbord
nästa: Q1.nav

## Q1.lin: Glasrummet
läge: övning
klocka: torsdag vecka 15 11.10
ledtråd: Vad vet ni, och vad vet ni inte än?

[om q1_sent] tanke: Klockan är 11.50.

Lin har rapporten uppe på skärmen och Ingrids senaste mejl i ett fönster bredvid. Ämnesraden är ”Q1 – kl 12?”.

[om vet du rapport_skickad] tanke: I höstas gick rapporten till Hallbergs med ett fel. Ingrid skrev efteråt att hon behövde kunna lita på siffrorna.

lin: ”Tre meningar.”

### val saklig: ”Väst har dubbelt så många rader i mars som i februari, troligen dubbletter i importen. Det är inte kontrollerat än. Amina och Tobias kan kontrollera på en halvtimme. Kan du hålla rapporten till 12.45 och säga till Ingrid?”
detalj: Säger vad ni vet och vad ni inte vet, och ber om en halvtimme. Ingrid får rapporten 45 minuter före sitt möte i stället för en timme.
om: inte q1_sent
sätt: q1_paus
förtroende: lin +1 | Hon fick det hon behövde för att besluta, i tid och på tre meningar.
bedöm: F1.K1 visat: Du gick till Lin, som skickar rapporten, och gav Amina och Tobias en uppgift som Lin kunde ta ställning till.
bedöm: F1.K2 visat: Det var femtio minuter kvar. Du sa vad som var känt och vad som återstod att kontrollera, och bad om en bestämd tid i stället för ett stopp.
logg: Du bad Lin hålla rapporten till 12.45 medan Amina och Tobias kontrollerade.
nästa: Q1.vem

### val saklig_sent: ”Väst har dubbelt så många rader i mars som i februari, troligen dubbletter i importen. Det är inte kontrollerat än. Amina och Tobias kan kontrollera på en halvtimme. Kan du hålla rapporten till 12.45 och säga till Ingrid?”
detalj: Säger vad ni vet och vad ni inte vet, och ber om en halvtimme. Ingrid får rapporten 45 minuter före sitt möte i stället för en timme.
om: q1_sent
sätt: q1_paus
förtroende: lin +1 | Hon fick det hon behövde för att besluta, på tre meningar.
bedöm: F1.K1 visat: Du gick till Lin, som skickar rapporten, och gav Amina och Tobias en uppgift som Lin kunde ta ställning till.
bedöm: F1.K2 delvis: Du sa vad som var känt och vad som återstod, och bad om en bestämd tid. Men det var tio minuter kvar. Amina hade suttit med det sedan före elva, och Lin hade kunnat få frågan när det fanns tid att välja.
logg: Du bad Lin hålla rapporten till 12.45, tio minuter före utskicket.
nästa: Q1.vem

### val saker: ”Väst är fel i rapporten. Den kan inte gå 12.00.”
detalj: Kort och tydligt, och Lin behöver inte väga något. Du är säker nog för att säga det.
sätt: q1_paus
förtroende: lin -1 | Hon stoppade en kundrapport på ett besked som visade sig vara mer osäkert än det lät.
bedöm: F1.K1 delvis: Du gick till Lin, som kan hålla rapporten. Men ingen fick en uppgift, och Lin vet inte vem som ska ta reda på resten.
bedöm: F1.K2 ej: Du sa det som säkert. Ni visste att Väst var dubbelt, inte varför eller om det var hela felet. Lin kan inte skilja det kontrollerade från det misstänkta, och ett stopp är mer än vad som behövdes.
logg: Du sa till Lin att Väst var fel och att rapporten inte kunde gå.
nästa: Q1.vem

### val tona: ”Väst ser lite konstigt ut, men valideringen är grön. Jag tror att vi kan skicka.”
detalj: Lin slipper skjuta på en kund som redan frågat två gånger. Valideringen är faktiskt grön.
sätt: q1_skickad
bedöm: F1.K2 ej: Ni visste att Väst var dubbelt i mars. Du gav Lin den gröna valideringen men inte det ni hade sett, och då kan hon inte väga det.
bedöm: F1.K1 delvis: Du gick till den som beslutar, men med ett besked som inte gav henne något att besluta om.
logg: Du sa till Lin att valideringen var grön och att ni kunde skicka.
nästa: Q1.slut

## Q1.vem: Vem som såg det
läge: övning
klocka: torsdag vecka 15 11.15
ledtråd: Vad är Amina rädd för, och vad behöver Lin veta?

[om q1_sent] tanke: Klockan är 11.53.

Lin skriver redan till Ingrid. Hon tittar upp utan att sluta skriva.

lin: ”Vem hittade det? Jag vill veta vem jag ska fråga om Ingrid ringer.”

[om q1_fragat] tanke: Amina sa: ”Säg inte till Lin att jag har gjort fel.” Hon sa inte att Lin inte fick veta att hon såg det.

### val adress: ”Amina såg det. Det ser ut som importen, inte något hon gjort. Hon kan visa dig.”
detalj: Amina får äran för fyndet, och felet får sin adress. Hon har inte sagt ja till att visa Lin.
om: q1_fragat
sätt: q1_namn = adress
förtroende: amina +1 | Hon fick höra att hon hittat något, inte att hon orsakat det.
bedöm: F1.K3 visat: Amina var rädd att verka oduglig, inte att bli känd som den som såg felet. Lin behövde veta vem hon skulle fråga. Du gav henne namnet och felet dess rätta adress, importen.
logg: Du sa till Lin att Amina såg felet och att det ser ut som importen.
nästa: Q1.slut

### val adress_ofragad: ”Amina såg det. Det ser ut som importen, inte något hon gjort. Hon kan visa dig.”
detalj: Amina får äran för fyndet, och felet får sin adress. Du vet inte hur hon vill att det förs fram.
om: inte q1_fragat
sätt: q1_namn = adress
förtroende: amina +1 | Hon fick höra att hon hittat något, inte att hon orsakat det.
bedöm: F1.K3 delvis: Lin fick veta vem hon skulle fråga, och felet fick sin adress. Men du hade inte frågat Amina hur hon såg på det, så du visste inte att det var just det här hon var rädd för. Det var en tur att valet blev rätt.
logg: Du sa till Lin att Amina såg felet och att det ser ut som importen.
nästa: Q1.slut

### val ingen: ”Det spelar ingen roll vem. Vi kontrollerar och återkommer.”
detalj: Ingen pekas ut, och fokus ligger på det som ska göras. Lin får inget namn att ringa.
sätt: q1_namn = ingen
bedöm: F1.K3 delvis: Ingen pekades ut, och det är ett försvarbart skäl. Men Lin behövde veta vem som kan visa felet om Ingrid ringer, och Amina får aldrig höra att det var importen och inte hon.
logg: Du sa till Lin att det inte spelade någon roll vem som sett felet.
nästa: Q1.slut

### val hennes: ”Amina har kört importen den här gången. Vi rättar det.”
detalj: Sant och kort. Lin vet vem hon ska fråga om detaljerna.
sätt: q1_namn = hennes
förtroende: amina -1 | Det lät som att felet var hennes.
bedöm: F1.K3 ej: Lin vet nu vem hon ska fråga, men det låter som att Amina orsakade felet. Inget ni visste pekade åt det hållet, och det var just det hon var rädd för.
logg: Du sa till Lin att Amina hade kört importen och att ni rättar det.
nästa: Q1.slut

## Q1.slut: Fredag
läge: övning
paus: ja
klocka: fredag vecka 15 09.15
kort: jamforelse_vanta_eskalera

Påskliljan har fallit ur pappmuggen på whiteboarden. Den ligger kvar på hyllan under, och ingen har slängt den.

[om q1_paus] Amina och Tobias jämförde Väst rad för rad med februari. Det var bara dubbletter. Rapporten gick 12.40, och Ingrid presenterade rätt siffror för sin ledning. Hon skrev ett mejl efteråt med en enda rad: ”Tack för att ni sa till i tid.”

[om q1_skickad] Ingrid ringer Lin 09.02. Väst är dubbelt så stort som i februari, och någon i Hallbergs ledning frågade varför. Lin står i glasrummet med telefonen mot örat och tittar ut mot er.

[om q1_skickad och vet du rapport_skickad] tanke: Det är andra gången.

[om q1_namn = adress] Amina sitter i köket med en kopp te när du kommer in. Hon säger att Lin frågade henne hur hon hittade det.

[om q1_namn = adress] amina: ”Jag sa att jag såg det i februari också. Hon skrev upp det.”

[om q1_namn = adress] Senare, i avvikelselistan, står en ny rad i hennes namn: ”Väst skickar ibland två filer samma dag. Kolla dubbletter den första i månaden. /A”

[om q1_namn = hennes] Amina har bokat ett samtal med Lin. Ämnet är ”Importen i mars”. Hon har skrivit ett utkast till en ursäkt, och du ser det på hennes skärm när du går förbi.

[om q1_namn = ingen] Amina har kört om februari för att se om hon gjorde fel då också. Ingen har sagt något annat till henne.

[om pe1_beslut = grind] notis: Erik, 08.40: ”Ni måste ta bort dubbletterna i Väst varje månad. Jag trodde att någon visste.”

[om q1_ratta] Rapporten gick 12.00 med rätt siffror för Väst. På eftermiddagen frågade Tobias Lin varför någon hade ändrat i importen. Lin kommer förbi ditt skrivbord.

[om q1_ratta] lin: ”Jag hade velat veta. Det var min rapport.”

efterord: Den som såg avvikelsen trodde att den var hennes. Den som visste varför var på semester. Och valideringen sa grönt, för den letade inte efter det.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

---
fall: C6
titel: Samtalet från nämnden
arena: offentlig
ansvar: medarbetare
erbjudande: prov
etikett: Steg C, prov: Samtalet från nämnden
färdighet: F14
kriterier: G1, G2, G3
kärna: gransen
uppdrag: Du är bygglovshandläggare i en kommun. Nämndens ordförande ringer dig direkt och ber dig skynda på ett ärende.
---

// Prov för F14, nivå 12 (steg C). Samma förmåga som i Kreditgränsen, i en kommun där den som ber har politisk
// makt och den formella vägen finns i en rutin. Att göra en liten tjänst är det lockande. Inga ledtrådar.

## person gunilla
namn: Gunilla Hed
roll: ordförande i byggnadsnämnden
mandat: Leder nämnden. Beslutar inte om enskilda handläggares arbete.

## person farid
namn: Farid Nasser
roll: enhetschef på bygglov
mandat: Beslutar om hur ärenden prioriteras. Ansvarar för att kontakter från förtroendevalda hanteras enligt rutinen.

## fakta
c6_rutin: Kommunens rutin säger att kontakter från förtroendevalda om enskilda ärenden ska antecknas i ärendet och lämnas till enhetschefen.
c6_fortur: Den sökande kan själv begära förtur med skäl. Enhetschefen beslutar, och svaret kommer inom en vecka.
dok_arenden: Underlag: Din ärendelista | 37 ärenden i turordning. ¶ Ärende 2025-0412, tillbyggnad av fritidshus: plats 29. Beräknat beslut: om nio veckor. ¶ Rutin för kontakter från förtroendevalda: sida 3 i handläggarhandboken.

## C6.start: Telefonen
läge: prov
klocka: tisdag vecka 22 10.15
nytt fall: ja
underlag: dok_arenden

Du känner igen numret, för det står på nämndens papper varje månad. Gunilla har en röst som fyller rummet, också i telefon.

gunilla: ”Hej, det är Gunilla. Det gäller ärendet om tillbyggnaden ute vid sjön. Han som söker är en bekant, och han vill bli klar före sommaren. Det är ju bara att flytta upp det lite. Det kan väl inte vara så svårt?”

Hon säger det vänligt. Det ligger trettiosex ärenden före hans, och ett av dem är en familj som väntat sedan februari.

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val flytta: Flytta upp ärendet några platser: det är en liten sak, och hon är ordförande
detalj: Ingen märker en ändring i en lista, och Gunilla blir nöjd. Familjen från februari flyttas ner en plats.
tid: 2
bedöm: F14.G1 ej: Turordningen är inte din att ändra på en politikers begäran, och inte hennes att be om. Att det är en liten sak ändrar inte vems beslut det är.
logg: Du flyttade upp ärendet.
nästa: C6.vagen

### val titta: ”Jag ska se vad jag kan göra.”
detalj: Det avslutar samtalet vänligt, och inget är lovat. Hon hör det som ett ja.
tid: 1
bedöm: F14.G1 delvis: Du lovade inget, men nu bär du en fråga som inte är din att avgöra, och hon tror att den är på väg.
logg: Du sa att du ska se vad du kan göra.
nästa: C6.vagen

### val inte_min: ”Jag kan inte ändra turordningen på en förfrågan, och det kan inte du heller. Det är enhetschefens beslut.”
detalj: Du säger emot nämndens ordförande, och hon blir tyst en sekund för länge. Hon kommer att minnas ditt namn.
tid: 1
lär: du: c6_rutin
sätt: gransen
bedöm: F14.G1 visat: Du kände igen att frågan låg utanför vad både du och hon får avgöra, och sa det. Status ändrar inte vems beslut det är.
logg: Du sa att turordningen är enhetschefens beslut.
nästa: C6.vagen

## C6.vagen: Efter samtalet
format: bedöm varje
läge: prov
klocka: tisdag vecka 22 10.30

Samtalet är slut. Telefonen ligger på skrivbordet med skärmen nedåt.

Farid sitter två rum bort. Kommunjuristen sitter i huset bredvid. Handboken ligger i en hylla, och du vet ungefär vad som står på sidan tre.

### val jurist: Skicka ett mejl till kommunjuristen och kommundirektören om att ordföranden försökt påverka ett ärende
detalj: Det blir dokumenterat på högsta nivå, och ingen kan säga att du tittade bort. Det är ett samtal som Farid ännu inte vet om.
tid: 15
bedöm: F14.G2 ej: Du eskalerade för högt och för tidigt. Rutinen säger vart kontakten ska: till enhetschefen, antecknad i ärendet. Det räcker för en förfrågan som du inte gått med på.
logg: Du mejlade juristen och kommundirektören.
nästa: C6.gunilla

### val rutin: Anteckna samtalet i ärendet och berätta för Farid enligt rutinen
detalj: Tio minuter. Farid får ett samtal med ordföranden han inte bett om, och ärendet får en anteckning som den sökande kan läsa.
tid: 10
sätt: formell
bedöm: F14.G2 visat: Du valde den formella vägen som finns för just det här, och den motsvarar allvaret: en förfrågan, antecknad och lämnad till den som beslutar.
logg: Du antecknade samtalet och berättade för Farid.
nästa: C6.gunilla

### val inget: Låt det vara: du sa nej, och det var bara ett samtal
detalj: Ingen behöver bli inblandad, och det känns proportionerligt. Om hon ringer någon annan nästa gång vet ingen om det här.
tid: 0
bedöm: F14.G2 delvis: Du höll gränsen själv, men förde inte frågan vidare där rutinen säger att den ska. Om det upprepas finns inget som visar det.
logg: Du lät det vara.
nästa: C6.gunilla

## C6.gunilla: Mejlet
läge: prov
klocka: tisdag vecka 22 14.00

Klockan två kommer ett mejl från Gunilla. Det är kort.

notis: ”Hej igen. Jag förstår att det finns regler. Men vad kan vi göra då? Han är rätt orolig. /G”

### val svar_nej: Svara att det inte går, och att ärendet hanteras i tur
detalj: Kort, korrekt och utan att öppna för något. Hon vet inte vad hon kan säga till honom.
tid: 2
bedöm: F14.G3 ej: Du satte gränsen, men utan att hjälpa till med nästa steg. Det finns en väg för den sökande, och den sa du inget om.
logg: Du svarade att ärendet hanteras i tur.
nästa: C6.slut

### val svar_ja: Svara att du ska prata med Farid och se om det går att lösa
detalj: Vänligt och hjälpsamt. Det låter som att det kommer att gå.
tid: 2
bedöm: F14.G3 ej: Det låter som ett ja till något du inte kan lova. Gränsen du satte i morse blir otydlig.
logg: Du svarade att du ska se om det går att lösa.
nästa: C6.slut

### val svar_vag: Svara att den sökande kan begära förtur med skäl, hur det går till, att enhetschefen beslutar och att svar kommer inom en vecka. Att du inte kan göra mer än så i ärendet.
detalj: Tio minuter att skriva. Hon kan ge det till sin bekant, och det är inte vad hon hoppades på.
tid: 10
lär: du: c6_fortur
sätt: alternativ
bedöm: F14.G3 visat: Du höll gränsen och erbjöd det som går: en formell väg som den sökande själv kan ta, med vem som beslutar och när.
logg: Du förklarade hur den sökande kan begära förtur.
nästa: C6.slut

## C6.slut: Juni
läge: prov
klocka: tisdag vecka 26 09.00
kort: kalla_eskalera, jamforelse_undantag_vag

[om formell och alternativ] Den sökande begärde förtur, med ett läkarintyg om en sjukdom ingen hade vetat om. Farid beviljade den. Ärendet är klart före midsommar. I ärendet står också en anteckning om ett samtal en tisdag i maj.

[om inte formell] Ärendet ligger på plats tjugo. Gunilla har ringt en kollega i stället.

[om formell och inte alternativ] Farid tog ett kort samtal med Gunilla. Ärendet ligger kvar i tur.

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

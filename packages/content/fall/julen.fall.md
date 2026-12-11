---
fall: H2
titel: Julen
arena: familj
ansvar: privat
erbjudande: kapitel
efter: H1
etikett: Nytt kapitel: Julen
varför: Pappas kök, sex veckor senare. Det du lovade inför julen blev inte av, och pappa märker mer än han säger. Övning och reflektion, inget intyg.
uppdrag: Det är den tjugonde december. Du skulle boka hemtjänst för julafton, och det har du inte gjort.
---

// Fortsättning på Pappas kök (fas 3e). Bengts båge (pb1_beslut) och Annas (h1_anna_trott, h1_lofte) bär hit.
// Prövar F2 (ansvar, lyssna, hålla) i familjen. Två personer påverkas av samma misstag: Anna, som får lösa det,
// och pappa, som det handlar om. Att lyssna på den det gäller är också att lyssna.

## fakta
h2_missen: I november lovade du att boka hemtjänst för julaftons kväll, så att Anna kan vara hos sin svärmor. Du har inte bokat.
h2_anna_ringt: Anna ringde hemtjänsten i morse. Julafton är fullbokad.
h2_pappa_vill: Pappa vill inte ha hemtjänst på julafton. Han vill att någon av barnen äter med honom, och det behöver inte vara Anna.
h2_dok: Underlag: Syskonchatten, 14 november | Anna: ”Vem bokar hemtjänst för julaftons kväll? Jag ska till svärmor i år.” ¶ Du: ”Jag tar det.” ¶ Viktor: ”Bra. Jag kommer upp på annandagen.”

## H2.start: Den tjugonde december
läge: övning
klocka: torsdag vecka 51 18.20
nytt fall: ja
underlag: h2_dok
ledtråd: Vad gjorde du, och vad gjorde du inte?

Du står i kön på Systembolaget med en flaska glögg och en julklapp till kollegan du dragit i lotten, när telefonen vibrerar i fickan. Kön är lång och luktar blöta ullrockar. Någon har tagit med sig en hund som inte vill stå still.

notis: Anna, 17.52: ”Ringde hemtjänsten. Julafton är full. Du skulle boka i november.”

Du läser det två gånger. Kön flyttar sig en meter.

Kalendern på kylskåpet hemma hos pappa har en ring runt den tjugofjärde. Du ser den framför dig: hans handstil, en penna som börjar ta slut, och under ringen ett litet frågetecken som han har suddat ut men som fortfarande syns.

Fjortonde november, i soffan efter Rapport. Anna frågade i chatten vem som bokar hemtjänst för julaftons kväll, eftersom hon skulle till sin svärmor. Du skrev ”Jag tar det” innan Viktor hann svara. Du tänkte ringa kommunen veckan efter. Sedan kom bokslutet.

[om pb1_beslut = vardighet] tanke: Pappa har en egen lista sedan mötet, med versaler. Den sitter bredvid kalendern.

[om pb1_beslut = punkt] tanke: Pappa säger ”det är ingen fara” varje gång någon frågar om julen.

[om vet du h1_anna_trott] tanke: Anna sover bättre sedan mötet. Hon har sagt det två gånger, och båda gångerna lagt till ”än så länge”.

### val namnge: Ring Anna: ”Jag lovade att boka hemtjänsten i november, och det gjorde jag inte. Det var mitt ansvar.”
detalj: Tio minuter, mitt i kön. Anna är redan arg, och det du säger kan hon påminna dig om nästa gång.
tid: 10
lär: du: h2_missen
lär: du: h2_anna_ringt
förtroende: anna +1 | Hon fick höra vad du inte gjorde, utan bortförklaring.
bedöm: F2.R1 visat: Du sa vad du lovade och att du inte gjorde det, utan att förklara bort det.
logg: Du ringde Anna och sa att du inte bokat.
nästa: H2.lyssna

### val miss: Skriv i syskonchatten: ”Det blev visst fel med julen. Vi löser det.”
detalj: Två minuter. Alla syskon ser det samtidigt, och det är fokus på lösningen i stället för på vem som gjorde vad. Ingen behöver bli uthängd.
tid: 2
lär: du: h2_missen
bedöm: F2.R1 delvis: Du tar upp det, men inte att det var ditt löfte. Anna och Viktor får själva fylla i vem som missade.
logg: Du skrev att det blivit fel med julen.
nästa: H2.lyssna

### val jobbet: Ring Anna: ”Det har varit bokslut i tre veckor. Jag hann inte.”
detalj: Sant. Bokslutet har tagit alla kvällar i tre veckor, och Anna vet hur ditt jobb är i december. Det är bättre att hon förstår varför.
tid: 10
lär: du: h2_missen
lär: du: h2_anna_ringt
förtroende: anna -1 | Hon fick ett skäl, men inte ett erkännande.
bedöm: F2.R1 ej: Skälet kan vara sant, men det tar platsen för ansvaret. Anna får försvara sin julafton mot ditt bokslut.
logg: Du förklarade att det varit bokslut.
nästa: H2.lyssna

## H2.lyssna: Vem det gäller
läge: övning
klocka: torsdag vecka 51 18.40
reflektion: Vem påverkades av att du inte bokade, och vem frågade du?

Du har kommit ut på parkeringen. Det snöar blött, och flaskan i påsen slår mot knät när du går.

[om vet du h2_anna_ringt] anna: ”Jag har redan sagt till svärmor att vi kommer.” En paus. ”Jag orkar inte bråka om det här.”

[om vet du h2_anna_ringt] Hon står i ett kök. En kastrull skramlar. Någon i bakgrunden frågar om något, och hon säger ”sen” utan att täcka luren.

### val fraga_pappa: Ring pappa och fråga vad han själv vill med julafton, och vänta på svaret
detalj: Tjugo minuter, och han säger kanske bara att det inte spelar någon roll. Anna väntar på att få veta vad du tänker göra.
tid: 20
lär: du: h2_pappa_vill
förtroende: bengt +1 | Någon frågade honom, innan det bestämdes.
bedöm: F2.R2 visat: Misstaget gällde pappas julafton. Du frågade den det gäller vad han vill, och väntade. Det var då han sa att han inte vill ha hemtjänst alls.
logg: Du frågade pappa vad han vill med julafton.
nästa: H2.forslag

### val fraga_anna: Fråga Anna vad det har ställt till med för henne
detalj: Tio minuter. Hon har burit det här i en månad, och det är henne du har svikit närmast.
tid: 10
förtroende: anna +1 | Någon frågade hur hon har det, inte bara hur pappa har det.
bedöm: F2.R2 delvis: Anna fick berätta vad missen kostade henne, och det behövde hon. Men julaftonen är pappas, och honom frågade ingen.
logg: Du frågade Anna vad det ställt till med.
nästa: H2.forslag

### val losa: Säg att du ringer runt till privata hemtjänstföretag i kväll
detalj: Handling direkt, och Anna slipper tänka på det mer. Det kostar en kväll med telefonen och en del pengar.
tid: 5
bedöm: F2.R2 ej: Du gick direkt till lösningen. Varken Anna eller pappa fick säga vad det betydde, och lösningen bygger på att pappa vill ha hemtjänst.
logg: Du sa att du ringer runt i kväll.
nästa: H2.forslag

## H2.forslag: Julafton
läge: övning
klocka: torsdag vecka 51 19.30

[om vet du h2_pappa_vill] Pappa tänker länge innan han svarar. Du hör radion i bakgrunden, ett julprogram med körsång, och hur han sänker volymen.

[om vet du h2_pappa_vill] bengt: ”Jag vill inte ha någon främmande här på julafton. Jag vill äta med en av er. Det behöver inte vara Anna, hon har gjort nog.”

[om inte vet du h2_pappa_vill och pb1_beslut = punkt] Pappa har inte sagt något. Han säger att det är ingen fara.

[om inte vet du h2_pappa_vill och inte pb1_beslut = punkt] Pappa har inte sagt något om julafton.

### val du_ater: Säg att du äter julmiddag hos pappa, och att du kommer klockan fyra
detalj: Din egen julafton flyttar, och någon i din familj kommer att bli besviken. Pappa vet vem som kommer och när.
om: vet du h2_pappa_vill
tid: 5
sätt: h2_forslag = du_ater
förtroende: bengt +1 | Han fick det han själv sa att han ville.
bedöm: F2.R3 visat: Uppföljningen bygger på det pappa sa att han vill, och den går att hålla: en tid, en person.
logg: Du sa att du äter julmiddag hos pappa klockan fyra.
nästa: H2.julafton

### val du_ater_ovet: Säg att du äter julmiddag hos pappa, och att du kommer klockan fyra
detalj: Din egen julafton flyttar, och någon i din familj kommer att bli besviken. Pappa vet vem som kommer och när.
om: inte vet du h2_pappa_vill
tid: 5
sätt: h2_forslag = du_ater
bedöm: F2.R3 delvis: Det går att hålla, och det kan bli rätt. Men du vet inte vad pappa vill, och du bestämde hans julafton åt honom.
logg: Du sa att du äter julmiddag hos pappa klockan fyra.
nästa: H2.julafton

### val privat: Boka ett privat hemtjänstföretag för julaftons kväll
detalj: Löser kvällen med folk som kan det här, och ingen syskons jul behöver ändras. Det kostar en hel del, och du betalar.
tid: 30
sätt: h2_forslag = privat
bedöm: F2.R3 delvis: Det är en uppföljning som går att genomföra. Men den ersätter ditt löfte med en främling, utan att någon frågat pappa om det.
logg: Du bokade ett privat hemtjänstföretag.
nästa: H2.julafton

### val viktor: Föreslå att Viktor kommer upp från Göteborg och tar julafton
detalj: Han är också pappas barn, och det var han som hittade pappa på hallgolvet i juli. Det är långt från Göteborg, och han vet ingenting än.
tid: 5
sätt: h2_forslag = viktor
bedöm: F2.R3 ej: Det var ditt löfte. Att lägga det på någon som inte varit med i samtalet gör det till ett nytt löfte som ingen gett.
logg: Du föreslog att Viktor tar julafton.
nästa: H2.julafton

## H2.julafton: Julafton
läge: övning
klocka: onsdag vecka 52 16.00

[om h2_forslag = du_ater och vet du h2_pappa_vill] Pappa har dukat för två, med de finaste glasen. På hans lista står det: ”SILL. SKINKA. FRÅGA OM BARNBARNEN.” Han frågar om barnbarnen.

[om h2_forslag = du_ater och inte vet du h2_pappa_vill] Pappa öppnar dörren. ”Du behövde inte komma”, säger han. Sedan står han kvar i hallen och håller i din jacka länge innan han hänger upp den.

[om h2_forslag = privat] En kvinna från hemtjänstföretaget värmer skinkan klockan fem. Pappa tackar artigt. När hon gått ringer han Anna hos svärmor och frågar hur det är där.

[om h2_forslag = viktor] Viktor kommer inte. Tåget är inställt. Pappa äter skinka från paketet framför julprogrammen och säger att det är ingen fara.

[om h2_forslag = viktor och h1_viktor_ringer] Klockan nio ringer Viktor ändå, från perrongen i Göteborg. Pappa pratar med honom i fyrtio minuter.


efterord: Det här var en övning i familjen. Den räknas inte mot något intyg, men det du visade syns i profilen.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

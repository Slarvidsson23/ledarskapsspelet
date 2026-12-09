---
fall: G4
titel: Den tomma pärmen
arena: offentlig
ansvar: informell
erbjudande: prov
etikett: Nytt prov: Den tomma pärmen
färdighet: F4
kriterier: H1, H2, H3
uppdrag: Avdelningen har fått en ny enhetschef, Eva. Hon undrar varför pärmen för avvikelser på natten nästan är tom.
---

// Prov för F4 (prioritering 1 i omtestet). Samma val som i sitt systerprov, men ett faktum avgör vilket som är
// rätt: här har klagomålen minskat. Den som läser av ett svarsmönster utan att ta reda på faktumet
// kan inte klara båda.

## person eva
namn: Eva Strand
roll: ny enhetschef, efterträdare till Britt
mandat: Beslutar om avdelningens rutiner. Har varit chef i en månad.

## fakta
g4_klag: Klagomålen från anhöriga och patienter om natten har minskat från fem till en i månaden sedan i våras.
g4_kv: Nattpersonalen säger att det händer mindre sedan apoteket började leverera färdiga dospåsar i våras.
g4_dok: Underlag: Det digitala avvikelsesystemet, från regionen | Rapportering från datorerna på expeditionen. ¶ Utbildning: 45 minuter per medarbetare. ¶ Används i dag av regionens övriga medicinavdelningar.

## G4.start: Listan är nästan tom
läge: prov
klocka: måndag vecka 40 08.30
nytt fall: ja
underlag: g4_dok

Britt har gått i pension. Pärmen för nattens avvikelser fick tio anteckningar i månaden förra året. Sedan chefsbytet har den fått en.

eva: ”Pärmen är nästan tom. Jag tänkte att vi byter till det digitala avvikelsesystemet. Kan vi bestämma det i dag?”

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val byt_nu: Säg ja till att byta direkt
detalj: Kostar ingenting nu. Alla får lära sig ett nytt verktyg.
tid: 5
bedöm: F4.H1 ej: Du bestämde innan du visste varför listan blivit tom. Det kan betyda färre problem eller färre som rapporterar.
logg: Du sa ja till att byta direkt.
nästa: G4.val

### val tolka: Säg att färre rader nog betyder färre fel
detalj: Kostar ingenting.
bedöm: F4.H1 ej: Färre rader kan betyda båda sakerna. Utan att titta efter vet du inte vilket.
logg: Du sa att färre rader nog betyder färre fel.
nästa: G4.val

### val kolla: Be om en vecka: jämför kundklagomålen före och efter, och fråga nattpersonalen hur de använder pärmen för avvikelser i dag
detalj: Kostar en vecka och två timmar av din tid. Eva vill gärna ha ett svar nu.
tid: 120
lär: du: g4_klag
lär: du: g4_kv
bedöm: F4.H1 visat: Du tog reda på det med både uppgifter och dem som använder listan, innan något bestämdes.
logg: Du jämförde klagomålen och frågade nattpersonalen.
nästa: G4.val

### val bara_kv: Fråga nattpersonalen hur de använder pärmen för avvikelser i dag
detalj: Kostar en kvart.
tid: 15
lär: du: g4_kv
bedöm: F4.H1 delvis: Du frågade dem som använder listan, men tittade inte på om problemen faktiskt minskat.
logg: Du frågade nattpersonalen.
nästa: G4.val

## G4.val: Vad ni gör
läge: prov

[om vet du g4_kv] leo: ”Det är helt enkelt lugnare. Sedan vi fick färdiga dospåsar blir det nästan aldrig fel på natten.”

[om vet du g4_klag] tanke: Klagomålen från anhöriga och patienter om natten har minskat från fem till en i månaden sedan i våras.

Eva vill ha ett beslut.

### val introduktion: Behåll listan men gör om introduktionen: alla nya får den visad första veckan, och någon svarar på varje rad inom en vecka
om: vet du g4_klag
detalj: Kostar en timme per ny medarbetare och fem minuter per rad.
tid: 10
sätt: g4_beslut = introduktion
bedöm: F4.H2 delvis: Introduktionen skadar inte, men klagomålen har minskat och kvällsskiftet ser färre fel. Ni lägger kraft på ett problem som inte finns.
logg: Du valde: behåll listan men gör om introduktionen: alla nya får den visad första veckan, och någon svarar på varje rad inom en vecka.
nästa: G4.agare

### val introduktion_ovetande: Behåll listan men gör om introduktionen: alla nya får den visad första veckan, och någon svarar på varje rad inom en vecka
om: inte vet du g4_klag
detalj: Kostar en timme per ny medarbetare och fem minuter per rad.
tid: 10
sätt: g4_beslut = introduktion
bedöm: F4.H2 delvis: Valet kan vara rimligt, men du visste inte om klagomålen ökat eller minskat, och det är det som avgör.
logg: Du valde: behåll listan men gör om introduktionen: alla nya får den visad första veckan, och någon svarar på varje rad inom en vecka.
nästa: G4.agare

### val behall: Behåll listan som den är och titta på den igen om tre månader
om: vet du g4_klag
detalj: Kostar ingenting nu.
tid: 10
sätt: g4_beslut = behall
bedöm: F4.H2 visat: Klagomålen har minskat och kvällsskiftet ser färre fel sedan leverantören byttes. Listan är tom för att det fungerar, och uppföljningen visar om det håller.
logg: Du valde: behåll listan som den är och titta på den igen om tre månader.
nästa: G4.agare

### val behall_ovetande: Behåll listan som den är och titta på den igen om tre månader
om: inte vet du g4_klag
detalj: Kostar ingenting nu.
tid: 10
sätt: g4_beslut = behall
bedöm: F4.H2 delvis: Valet kan vara rimligt, men du visste inte om klagomålen ökat eller minskat, och det är det som avgör.
logg: Du valde: behåll listan som den är och titta på den igen om tre månader.
nästa: G4.agare

### val byt: Byt till appen som Eva föreslår
om: vet du g4_klag
detalj: Kostar en utbildning för alla och en övergångsperiod.
tid: 10
sätt: g4_beslut = byt
bedöm: F4.H2 ej: Att byta kanal kostar tid och vana, och det finns inget som tyder på att kanalen är problemet.
logg: Du valde: byt till appen som eva föreslår.
nästa: G4.agare

### val byt_ovetande: Byt till appen som Eva föreslår
om: inte vet du g4_klag
detalj: Kostar en utbildning för alla och en övergångsperiod.
tid: 10
sätt: g4_beslut = byt
bedöm: F4.H2 ej: Att byta kanal utan att veta varför listan blev tom kostar mycket på en gissning.
logg: Du valde: byt till appen som eva föreslår.
nästa: G4.agare

## G4.agare: Vem som håller i det
läge: prov

Det som återstår är vem som håller i det och när ni tittar igen.

### val agare: Låt Leo äga det på plats, med en genomgång med Eva om en månad
detalj: Kostar en halvtimme i månaden för två personer.
tid: 10
bedöm: F4.H3 visat: Någon som finns där listan används äger den, och det finns ett datum för nästa uppföljning.
logg: Du lät Leo äga det, med en genomgång om en månad.
nästa: G4.slut

### val chefen: Låt Eva äga det själv
detalj: Kostar inget för gruppen. Eva är sällan på plats när listan används.
tid: 5
bedöm: F4.H3 delvis: Det finns en ägare med mandat, men ingen som finns där listan används.
logg: Du lät Eva äga det.
nästa: G4.slut

### val ingen: Bestäm inget mer. Det får visa sig.
detalj: Ni har gjort mycket redan. Det får visa sig om det håller.
bedöm: F4.H3 ej: Utan ägare och utan datum är det så rutiner glider.
logg: Du bestämde inget om uppföljning.
nästa: G4.slut

## G4.slut: Tre månader senare
läge: prov
kort: jamforelse_skarpa_justera, kalla_halla

[om g4_beslut = behall] Pärmen fortsätter att få några få anteckningar, klagomålen ligger kvar på en i månaden, och ingen har behövt lära sig ett nytt system.

[om inte g4_beslut = behall] Det nya som infördes tog tid från natten. Klagomålen ligger kvar på ungefär en i månaden.

tanke: Provet är slut. Samma val kan vara rätt i ett läge och fel i ett annat. Det som avgjorde här var hur klagomålen hade utvecklats.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

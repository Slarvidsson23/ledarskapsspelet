---
fall: G3
titel: Den tomma listan
arena: naringsliv
ansvar: samordnare
erbjudande: prov
etikett: Nytt prov: Den tomma listan
färdighet: F4
kriterier: H1, H2, H3
uppdrag: Lin har gått vidare. Den nya chefen Johan undrar varför listan för avvikelser nästan är tom.
---

// Prov för F4 (prioritering 1 i omtestet). Samma val som i sitt systerprov, men ett faktum avgör vilket som är
// rätt: här har klagomålen ökat. Den som läser av ett svarsmönster utan att ta reda på faktumet
// kan inte klara båda.

## person johan
namn: Johan Berg
roll: ny chef för analysgruppen, efterträdare till Lin
mandat: Beslutar om gruppens rutiner. Har varit chef i en månad.

## fakta
g3_klag: Kundklagomålen om fel i rapporterna har ökat från två till sju i månaden sedan chefsbytet.
g3_kv: Kvällsskiftet slutade skriva i listan när ingen längre svarade på det de skrev.
g3_dok: Underlag: Avvikelseappen, från koncernen | Licens: 49 kr per användare och månad. ¶ Införande: två veckor. ¶ Avvikelser registreras med kategori, allvarlighet och ansvarig. ¶ Används i dag av fyra av koncernens sju avdelningar.

## G3.start: Listan är nästan tom
läge: prov
klocka: måndag vecka 40 09.00
nytt fall: ja
underlag: g3_dok

Lin har bytt jobb. Den delade listan för avvikelser fick tolv rader i månaden förra året. Sedan chefsbytet har den fått en.

johan: ”Listan är nästan tom. Jag tänkte att vi byter till avvikelseappen som resten av företaget har. Kan vi bestämma det i dag?”

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val byt_nu: Säg ja till att byta direkt
detalj: Kostar ingenting nu. Alla får lära sig ett nytt verktyg.
tid: 5
bedöm: F4.H1 ej: Du bestämde innan du visste varför listan blivit tom. Det kan betyda färre problem eller färre som rapporterar.
logg: Du sa ja till att byta direkt.
nästa: G3.val

### val tolka: Säg att färre rader nog betyder färre fel
detalj: Kostar ingenting.
bedöm: F4.H1 ej: Färre rader kan betyda båda sakerna. Utan att titta efter vet du inte vilket.
logg: Du sa att färre rader nog betyder färre fel.
nästa: G3.val

### val kolla: Be om en vecka: jämför kundklagomålen före och efter, och fråga kvällsskiftet hur de använder den delade listan i dag
detalj: Kostar en vecka och två timmar av din tid. Johan vill gärna ha ett svar nu.
tid: 120
lär: du: g3_klag
lär: du: g3_kv
bedöm: F4.H1 visat: Du tog reda på det med både uppgifter och dem som använder listan, innan något bestämdes.
logg: Du jämförde klagomålen och frågade kvällsskiftet.
nästa: G3.val

### val bara_kv: Fråga kvällsskiftet hur de använder den delade listan i dag
detalj: Kostar en kvart.
tid: 15
lär: du: g3_kv
bedöm: F4.H1 delvis: Du frågade dem som använder listan, men tittade inte på om problemen faktiskt minskat.
logg: Du frågade kvällsskiftet.
nästa: G3.val

## G3.val: Vad ni gör
läge: prov

[om vet du g3_kv] vera: ”Vi slutade skriva. Ingen svarade efter att Lin slutade, så det kändes meningslöst.”

[om vet du g3_kv och l1_agarskap_vera] vera: ”Jag visar fortfarande listan för alla nya. Men de frågar varför de ska skriva när ingen läser.”

[om vet du g3_klag] tanke: Kundklagomålen om fel i rapporterna har ökat från två till sju i månaden sedan chefsbytet.

Johan har redan öppnat appens beställningssida i en flik. Han vill ha ett beslut.

### val introduktion: Behåll listan men gör om introduktionen: alla nya får den visad första veckan, och någon svarar på varje rad inom en vecka
om: vet du g3_klag
detalj: Kostar en timme per ny medarbetare och fem minuter per rad.
tid: 10
sätt: g3_beslut = introduktion
bedöm: F4.H2 visat: Klagomålen har ökat och kvällsskiftet slutade skriva när ingen svarade. Att svara på varje rad och visa nya listan tar bort orsaken.
logg: Du valde: behåll listan men gör om introduktionen: alla nya får den visad första veckan, och någon svarar på varje rad inom en vecka.
nästa: G3.agare

### val introduktion_ovetande: Behåll listan men gör om introduktionen: alla nya får den visad första veckan, och någon svarar på varje rad inom en vecka
om: inte vet du g3_klag
detalj: Kostar en timme per ny medarbetare och fem minuter per rad.
tid: 10
sätt: g3_beslut = introduktion
bedöm: F4.H2 delvis: Valet kan vara rimligt, men du visste inte om klagomålen ökat eller minskat, och det är det som avgör.
logg: Du valde: behåll listan men gör om introduktionen: alla nya får den visad första veckan, och någon svarar på varje rad inom en vecka.
nästa: G3.agare

### val behall: Behåll listan som den är och titta på den igen om tre månader
om: vet du g3_klag
detalj: Kostar ingenting nu.
tid: 10
sätt: g3_beslut = behall
bedöm: F4.H2 ej: Klagomålen har ökat. Färre rader betyder att problemen inte längre syns, inte att de har blivit färre.
logg: Du valde: behåll listan som den är och titta på den igen om tre månader.
nästa: G3.agare

### val behall_ovetande: Behåll listan som den är och titta på den igen om tre månader
om: inte vet du g3_klag
detalj: Kostar ingenting nu.
tid: 10
sätt: g3_beslut = behall
bedöm: F4.H2 delvis: Valet kan vara rimligt, men du visste inte om klagomålen ökat eller minskat, och det är det som avgör.
logg: Du valde: behåll listan som den är och titta på den igen om tre månader.
nästa: G3.agare

### val byt: Byt till appen som Johan föreslår
om: vet du g3_klag
detalj: Kostar en utbildning för alla och en övergångsperiod.
tid: 10
sätt: g3_beslut = byt
bedöm: F4.H2 delvis: En ny kanal kan hjälpa, men orsaken var att ingen svarade. Den följer med till appen.
logg: Du valde: byt till appen som johan föreslår.
nästa: G3.agare

### val byt_ovetande: Byt till appen som Johan föreslår
om: inte vet du g3_klag
detalj: Kostar en utbildning för alla och en övergångsperiod.
tid: 10
sätt: g3_beslut = byt
bedöm: F4.H2 ej: Att byta kanal utan att veta varför listan blev tom kostar mycket på en gissning.
logg: Du valde: byt till appen som johan föreslår.
nästa: G3.agare

## G3.agare: Vem som håller i det
läge: prov

Det som återstår är vem som håller i det och när ni tittar igen.

### val agare: Låt Vera äga det på plats, med en genomgång med Johan om en månad
detalj: Kostar en halvtimme i månaden för två personer.
tid: 10
bedöm: F4.H3 visat: Någon som finns där listan används äger den, och det finns ett datum för nästa uppföljning.
logg: Du lät Vera äga det, med en genomgång om en månad.
nästa: G3.slut

### val chefen: Låt Johan äga det själv
detalj: Kostar inget för gruppen. Johan är sällan på plats när listan används.
tid: 5
bedöm: F4.H3 delvis: Det finns en ägare med mandat, men ingen som finns där listan används.
logg: Du lät Johan äga det.
nästa: G3.slut

### val ingen: Bestäm inget mer. Det får visa sig.
detalj: Ni har gjort mycket redan. Det får visa sig om det håller.
bedöm: F4.H3 ej: Utan ägare och utan datum är det så rutiner glider.
logg: Du bestämde inget om uppföljning.
nästa: G3.slut

## G3.slut: Tre månader senare
läge: prov
kort: jamforelse_skarpa_justera, kalla_halla

[om g3_beslut = introduktion] Listan får nio rader i månaden igen, och klagomålen går ned till tre.

[om inte g3_beslut = introduktion] Klagomålen ligger kvar på sju i månaden. Listan, eller appen, får nästan inga rader.

tanke: Provet är slut. Samma val kan vara rätt i ett läge och fel i ett annat. Det som avgjorde här var hur klagomålen hade utvecklats.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

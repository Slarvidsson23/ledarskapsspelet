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

## G4.start: Pärmen är nästan tom
läge: prov
klocka: måndag vecka 40 08.30
nytt fall: ja
underlag: g4_dok

Britt har gått i pension. Hennes kaktus står kvar i fönstret i expeditionen, och ingen har vågat vattna den. Eva har varit enhetschef i en månad. Hon har redan bytt ut whiteboarden mot en skärm med beläggningen i realtid, och hon har börjat varje morgonmöte med en siffra.

Pärmen för nattens avvikelser står där den alltid har stått, på hyllan ovanför faxen som ingen använder. Den fick tio anteckningar i månaden förra året. Sedan chefsbytet har den fått en.

eva: ”Jag tittade i pärmen i helgen.” Hon håller upp den, lätt, som om den vägde ingenting. ”En anteckning sedan augusti. Antingen är natten fantastisk, eller så skriver ingen. Regionen har ett digitalt system som de andra medicinavdelningarna redan använder.”

eva: ”Kan vi bestämma det i dag? Jag ska träffa verksamhetschefen på onsdag, och det vore bra att kunna säga att vi är med.”

Hon låter entusiastisk. Det är första gången hon ber dig om något.

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val kolla: Be om en vecka: jämför klagomålen före och efter, och fråga nattpersonalen hur de använder pärmen i dag
detalj: En vecka och två timmar av din tid, varav en natt du får komma in sent. Eva får inget till onsdag.
tid: 120
lär: du: g4_klag
lär: du: g4_kv
bedöm: F4.H1 visat: Du tog reda på det med både uppgifter och dem som använder listan, innan något bestämdes.
logg: Du jämförde klagomålen och frågade nattpersonalen.
nästa: G4.val

### val byt_nu: Säg ja till det digitala systemet direkt
detalj: Fem minuter. Eva får stöd i sitt första beslut, och avdelningen hamnar i samma system som resten av regionen. Pärmen har sett sina bästa dagar.
tid: 5
bedöm: F4.H1 ej: Du bestämde innan du visste varför listan blivit tom. Det kan betyda färre problem eller färre som rapporterar.
logg: Du sa ja till att byta direkt.
nästa: G4.val

### val bara_kv: Ring nattsjuksköterskan i kväll och fråga hur de använder pärmen
detalj: En kvart. De som skriver i pärmen vet bäst, och Eva kan få ett svar i morgon.
tid: 15
lär: du: g4_kv
bedöm: F4.H1 delvis: Du frågade dem som använder listan, men tittade inte på om problemen faktiskt minskat.
logg: Du frågade nattpersonalen.
nästa: G4.val

### val tolka: Säg att det är ett gott tecken att pärmen är tom
detalj: Ingen tid. Avdelningen har jobbat hårt med läkemedelssäkerheten, och det är rimligt att det syns. Eva får något positivt att ta med sig.
bedöm: F4.H1 ej: Färre rader kan betyda båda sakerna. Utan att titta efter vet du inte vilket.
logg: Du sa att färre rader nog betyder färre fel.
nästa: G4.val

## G4.val: Vad ni gör
avgör: Klagomålen har minskat sedan apoteket började med dospåsar. Pärmen är tom för att det fungerar, så det räcker att följa upp den.
läge: prov

[om vet du g4_kv] Leo har nattpasset och svarar i telefon från läkemedelsrummet. Du hör hur han räknar tabletter medan han pratar.

[om vet du g4_kv] leo: ”Det är helt enkelt lugnare. Sedan vi fick färdiga dospåsar blir det nästan aldrig fel på natten.” Han tystnar en stund. ”Vi skriver när något händer. Det händer inte så ofta längre.”

[om vet du g4_klag] tanke: Klagomålen från anhöriga och patienter om natten har minskat från fem till en i månaden sedan i våras, när apoteket började leverera färdiga dospåsar.

Eva har bokat in en utbildning i det digitala systemet i kalendern med ett frågetecken. Hon vill ha ett beslut.

### val byt: Byt till det digitala systemet som Eva föreslår
om: vet du g4_klag
detalj: En utbildning på 45 minuter för alla, och en övergång mitt i semesterplaneringen. Avdelningen blir som de andra, och rapporterna går att följa på regionnivå.
tid: 10
sätt: g4_beslut = byt
bedöm: F4.H2 ej: Att byta kanal kostar tid och vana, och det finns inget som tyder på att kanalen är problemet.
logg: Du valde: byt till appen som eva föreslår.
nästa: G4.agare

### val byt_ovetande: Byt till det digitala systemet som Eva föreslår
om: inte vet du g4_klag
detalj: En utbildning på 45 minuter för alla, och en övergång mitt i semesterplaneringen. Avdelningen blir som de andra, och rapporterna går att följa på regionnivå.
tid: 10
sätt: g4_beslut = byt
bedöm: F4.H2 ej: Att byta kanal utan att veta varför listan blev tom kostar mycket på en gissning.
logg: Du valde: byt till appen som eva föreslår.
nästa: G4.agare

### val behall: Behåll pärmen som den är och titta på den igen om tre månader
om: vet du g4_klag
detalj: Ingen kostnad nu, men Eva får inget att visa verksamhetschefen. Det kan se ut som att avdelningen inte hänger med.
tid: 10
sätt: g4_beslut = behall
bedöm: F4.H2 visat: Klagomålen har minskat och nattpersonalen ser färre fel sedan apoteket började med dospåsar. Pärmen är tom för att det fungerar, och uppföljningen visar om det håller.
logg: Du valde: behåll listan som den är och titta på den igen om tre månader.
nästa: G4.agare

### val behall_ovetande: Behåll pärmen som den är och titta på den igen om tre månader
om: inte vet du g4_klag
detalj: Ingen kostnad nu, men Eva får inget att visa verksamhetschefen. Det kan se ut som att avdelningen inte hänger med.
tid: 10
sätt: g4_beslut = behall
bedöm: F4.H2 delvis: Valet kan vara rimligt, men du visste inte om klagomålen ökat eller minskat, och det är det som avgör.
logg: Du valde: behåll listan som den är och titta på den igen om tre månader.
nästa: G4.agare

### val introduktion: Behåll pärmen, men visa den för alla nya första veckan och se till att någon svarar på varje anteckning inom en vecka
om: vet du g4_klag
detalj: En timme per ny medarbetare och fem minuter per anteckning. Det visar att avvikelser tas på allvar, också när det är lugnt.
tid: 10
sätt: g4_beslut = introduktion
bedöm: F4.H2 delvis: Introduktionen skadar inte, men klagomålen har minskat och nattpersonalen ser färre fel. Ni lägger kraft på ett problem som inte finns.
logg: Du valde: behåll listan men gör om introduktionen: alla nya får den visad första veckan, och någon svarar på varje rad inom en vecka.
nästa: G4.agare

### val introduktion_ovetande: Behåll pärmen, men visa den för alla nya första veckan och se till att någon svarar på varje anteckning inom en vecka
om: inte vet du g4_klag
detalj: En timme per ny medarbetare och fem minuter per anteckning. Det visar att avvikelser tas på allvar, också när det är lugnt.
tid: 10
sätt: g4_beslut = introduktion
bedöm: F4.H2 delvis: Valet kan vara rimligt, men du visste inte om klagomålen ökat eller minskat, och det är det som avgör.
logg: Du valde: behåll listan men gör om introduktionen: alla nya får den visad första veckan, och någon svarar på varje rad inom en vecka.
nästa: G4.agare

## G4.agare: Vem som håller i det
läge: prov

Eva skriver något på sin telefon och tittar upp. Det som återstår är vem som håller i det och när ni tittar igen.

### val ingen: Låt alla på avdelningen ta ansvar tillsammans
detalj: Ingen ny roll mitt i semesterplaneringen. Pärmen är allas, och det ska den vara.
bedöm: F4.H3 ej: Utan ägare och utan datum är det så rutiner glider.
logg: Du bestämde inget om uppföljning.
nästa: G4.slut

### val agare: Låt Leo äga det på plats, med en genomgång med Eva om en månad
detalj: En halvtimme i månaden för två personer, och Leo måste komma in på dagtid för genomgången.
tid: 10
bedöm: F4.H3 visat: Någon som finns där listan används äger den, och det finns ett datum för nästa uppföljning.
logg: Du lät Leo äga det, med en genomgång om en månad.
nästa: G4.slut

### val chefen: Låt Eva äga det själv
detalj: Hon har mandatet och vill ha frågan. Hon är sällan på avdelningen när pärmen används.
tid: 5
bedöm: F4.H3 delvis: Det finns en ägare med mandat, men ingen som finns där listan används.
logg: Du lät Eva äga det.
nästa: G4.slut

## G4.slut: Tre månader senare
läge: prov
kort: jamforelse_skarpa_justera, kalla_halla

[om g4_beslut = behall] Pärmen fortsätter att få några få anteckningar, klagomålen ligger kvar på en i månaden, och ingen har behövt lära sig ett nytt system. Kaktusen i fönstret har fått en ny knopp.

[om inte g4_beslut = behall] Det nya som infördes tog tid från natten. Klagomålen ligger kvar på ungefär en i månaden.

tanke: Provet är slut. Samma val kan vara rätt i ett läge och fel i ett annat. Det som avgjorde här var hur klagomålen hade utvecklats.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

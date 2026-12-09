---
fall: G1
titel: Rutinen för avvikelser
arena: naringsliv
ansvar: samordnare
erbjudande: ovning
etikett: Riktad övning: Rutinen för avvikelser
färdighet: F3
kriterier: U1, U2, U3
uppdrag: Lin vill att du tar fram ett förslag till fredag på hur avvikelser ska lyftas, så att det inte hänger på tur nästa gång.
---

// Övning för F3 (fas 3e). Gren efter Leveransen på fredag: spelaren ändrar hur gruppen lyfter avvikelser, och
// nästa skift använder rutinen. Varje val har en synlig kostnad i tid, relation eller kvalitet.

## person nils
namn: Nils Ek
roll: analytiker på kvällsskiftet
mandat: Ny sedan en månad. Arbetar mest när de andra har gått hem.

## fakta
g1_monster: Tre gånger det senaste halvåret kom en avvikelse fram först efter att något skickats. Varje gång hade någon sett den tidigare men väntat.
g1_samira: Samira säger att hon hade sagt något tidigare om hon vetat att det var okej att vara osäker.
g1_kvall: Kvällsskiftet är aldrig med på måndagsmötet.
dok_kalender: Underlag: Din kalender, vecka 3 | Måndag 09.10 Lin: ett förslag till rutin för avvikelser, till fredag. ¶ Måndag 09.30 Måndagsmötet. ¶ Tisdag och torsdag: leveransplanen och två kundmöten. ¶ Onsdag 13.00 En halvtimme utan möten. ¶ Fredag 10.00 Lin har tio minuter för förslaget.

## G1.start: Måndag, två veckor senare
läge: övning
klocka: måndag vecka 3 09.10
nytt fall: ja
underlag: dok_kalender
ledtråd: Hände det här bara en gång?
kort: kalla_rutiner

lin: ”Det där med oktoberfelet. Jag vill inte att det hänger på tur nästa gång. Kan du ta fram ett förslag till fredag?”

[om pl1_beslut = kontroll] lin: ”Och jag vill se förslaget innan det gäller. Allt går via mig just nu.”

[om pl1_beslut = slappa] lin: ”Ni som gör jobbet vet bäst hur det ska se ut. Jag vill bara veta när det är bestämt.”

tanke: Kalendern är redan full. Du ser den framför dig medan hon pratar, ruta för ruta.

### val monster: Gå igenom det senaste halvårets leveranser och se hur avvikelser kom fram
detalj: Kostar en förmiddag.
tid: 180
lär: du: g1_monster
bedöm: F3.U1 visat: Du tog reda på om det hänt förut. Tre gånger på ett halvår gör det till ett mönster, inte en olycka, och det är mönstret förslaget ska ändra.
logg: Du gick igenom halvårets leveranser.
nästa: G1.forankra

### val samira: Fråga Samira hur det borde ha gått till
detalj: Kostar en halvtimme.
tid: 30
lär: du: g1_samira
bedöm: F3.U1 delvis: Samiras svar är viktigt, men det gäller ett fall. Du vet inte om det hänt förut eller hur ofta.
logg: Du frågade Samira hur det borde ha gått till.
nästa: G1.forankra

### val regel: Skriv en regel direkt: alla avvikelser mejlas till Lin samma dag
detalj: Kostar tio minuter.
tid: 10
bedöm: F3.U1 ej: Regeln löser det senaste fallet. Den säger inget om varför folk väntade, och därför inte om den kommer att följas.
logg: Du skrev en regel om att mejla avvikelser till Lin.
nästa: G1.forankra

## G1.forankra: Onsdag
läge: övning
paus: ja
klocka: onsdag vecka 3 13.00
ledtråd: Vilka ska använda det här, och vem beslutar?

[om vet du g1_monster] tanke: Alla tre gångerna fanns det någon som hade sett felet. Ingen av dem var med på måndagsmötet när det var dags.

Du har ett utkast i huvudet. Fredag är om två dagar.

[om ps1_beslut = rosten] samira: ”Jag har skrivit ner vad som hade hjälpt mig i oktober. Tre punkter. Om det är till någon nytta.”

[om ps1_beslut = tystnaden] Samira säger att hon inte har något att tillägga. Hon säger det lite för fort.

[om pe1_beslut = dela] erik: ”Jag har redan en kontroll i koden som varnar om en månad kommer in två gånger. Den kan vara en del av det här.”

[om pe1_beslut = grind] Erik sitter med armarna i kors. Han har inte sagt något om källdatan sedan i oktober.

### val tillsammans: Bjud in Samira, Erik och Nils från kvällsskiftet till en halvtimme, och visa Lin förslaget innan fredag
detalj: Kostar två timmars samlad arbetstid, och Erik tycker att det är onödigt.
tid: 30
lär: du: g1_kvall
förtroende: erik -1 | Han tycker att mötet tar tid från leveransen.
förtroende: samira +1 | Hon fick vara med och forma det som gällde henne.
sätt: g1_tillsammans
bedöm: F3.U2 visat: De som ska använda rutinen var med och formade den, också kvällsskiftet. Lin, som beslutar, såg den i tid. Det kostade tid och lite av Eriks tålamod.
logg: Du tog fram förslaget med Samira, Erik och Nils och visade Lin.
nästa: G1.form

### val remiss: Skriv förslaget själv och skicka det till alla för synpunkter
detalj: Kostar en timme av din tid. Ingen annans.
tid: 60
bedöm: F3.U2 delvis: Alla får tycka till, men ingen får forma förslaget. Synpunkter på ett färdigt dokument blir ofta tystnad.
logg: Du skickade förslaget på remiss.
nästa: G1.form

### val lin: Skicka ditt utkast till Lin och be henne besluta direkt
detalj: Kostar tio minuter. Snabbast.
tid: 10
bedöm: F3.U2 ej: Lin kan besluta, men de som ska använda rutinen har inte varit med. Ett beslut går att fatta på tio minuter; att det följs går inte att besluta.
logg: Du bad Lin besluta direkt.
nästa: G1.form

## G1.form: Fredag
läge: övning
paus: ja
klocka: fredag vecka 3 10.00
ledtråd: Vad behöver den som är osäker, klockan åtta en kväll?

[om g1_tillsammans] nils: ”Jag är aldrig med på måndagsmötet. Om det bara finns där når det inte mig.”

Lin har tio minuter för förslaget. Överst på hennes block står ”rutin?”, med frågetecken.

### val punkt: En fast fråga först på måndagsmötet, ”Har någon sett något som inte stämmer?”, och en delad lista där man kan skriva även om man är osäker. Lin går igenom listan varje fredag.
detalj: Kostar fem minuter i veckan för Lin.
tid: 10
sätt: g1_rutin = enkel
bedöm: F3.U3 visat: Rutinen är kort, når också den som inte är på mötet och har en bestämd uppföljning varje fredag. Den passar hur gruppen redan arbetar.
logg: Du föreslog en fast fråga på måndagsmötet och en delad lista som Lin går igenom varje fredag.
nästa: G1.senare

### val formular: Ett avvikelseformulär med tolv fält i kvalitetssystemet
detalj: Kostar inget nu. Kostar tid för den som ska fylla i.
tid: 10
sätt: g1_rutin = tung
bedöm: F3.U3 ej: Ett formulär med tolv fält är byggt för det som redan är säkert. Den som är osäker, som Samira var, skriver inte i det.
logg: Du föreslog ett avvikelseformulär.
nästa: G1.senare

### val princip: En mening i gruppens riktlinjer: ”Vi uppmuntrar alla att säga ifrån.”
detalj: Kostar ingenting.
tid: 10
sätt: g1_rutin = princip
bedöm: F3.U3 ej: Ingen kan vara emot meningen, men den säger inte hur, när eller till vem. Den ändrar inget i vardagen.
logg: Du föreslog en mening om att säga ifrån i riktlinjerna.
nästa: G1.senare

## G1.senare: Onsdag kväll, tre veckor senare
läge: övning
klocka: onsdag vecka 6 20.15
perspektiv: nils

Nils sitter ensam kvar på kontoret. Siffrorna för november ser konstiga ut: samma kund finns två gånger.

[om g1_rutin = enkel] tanke: Han öppnar den delade listan och skriver: ”Kanske dubbletter i novemberexporten. Osäker. /Nils.” Det tar en minut. På fredagen tar Lin upp det, och felet rättas innan rapporten går ut.

[om g1_rutin = tung] tanke: Han öppnar formuläret. Fält tre frågar efter ”bekräftad orsak”. Han stänger det och tänker att han tar det på måndag. På måndag har han glömt det.

[om g1_rutin = princip] tanke: Han vet att man ska säga ifrån. Han vet inte till vem, klockan kvart över åtta en onsdag. Han skriver en lapp till sig själv.

### val vidare: Tillbaka till dig själv
nästa: G1.slut

## G1.slut: Efteråt
läge: övning
kort: jamforelse_snabbt_forankrat

tanke: Den här gången ändrade du inte vad en person gjorde, utan vägen som alla kan använda. Det var nästa skift som visade om den fungerade.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

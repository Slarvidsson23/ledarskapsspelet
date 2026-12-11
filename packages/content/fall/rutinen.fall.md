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

Hallbergsrapporten är rättad sedan länge. Kunden förnyade avtalet i alla fall, med ett tillägg om att siffrorna ska kontrolleras av två personer. Det tillägget står nu i Lins mejlsignatur, som en påminnelse till alla som får hennes mejl.

Lin fångar dig vid kaffemaskinen innan måndagsmötet. Hon har en kopp i ena handen och telefonen i den andra, och hon tittar på telefonen medan hon pratar.

lin: ”Det där med oktoberfelet. Jag vill inte att det hänger på tur nästa gång.” Hon låter telefonen sjunka. ”Kan du ta fram ett förslag till fredag? Något som faktiskt används.”

[om pl1_beslut = kontroll] lin: ”Och jag vill se förslaget innan det gäller. Allt går via mig just nu.”

[om pl1_beslut = slappa] lin: ”Ni som gör jobbet vet bäst hur det ska se ut. Jag vill bara veta när det är bestämt.”

Hon väntar inte på svaret. På väg mot mötesrummet säger hon över axeln att det inte behöver vara stort.

tanke: Kalendern är redan full. Du ser den framför dig medan hon pratar, ruta för ruta. ”Inte stort” brukar betyda att det ska vara klart fort.

### val monster: Gå igenom det senaste halvårets leveranser och se hur avvikelser kom fram
detalj: En förmiddag som du egentligen inte har. Du får veta mer än vad som hände i oktober, men leveransplanen blir sen och Lin undrar vad du håller på med.
tid: 180
lär: du: g1_monster
bedöm: F3.U1 visat: Du tog reda på om det hänt förut. Tre gånger på ett halvår gör det till ett mönster, inte en olycka, och det är mönstret förslaget ska ändra.
logg: Du gick igenom halvårets leveranser.
nästa: G1.forankra

### val samira: Fråga Samira hur det borde ha gått till
detalj: En halvtimme. Hon var där och vet hur det kändes inifrån. Det är också ett sätt att visa att oktober inte var hennes fel.
tid: 30
lär: du: g1_samira
bedöm: F3.U1 delvis: Samiras svar är viktigt, men det gäller ett fall. Du vet inte om det hänt förut eller hur ofta.
logg: Du frågade Samira hur det borde ha gått till.
nästa: G1.forankra

### val regel: Skriv en tydlig regel direkt: alla avvikelser mejlas till Lin samma dag
detalj: Tio minuter. Lin får det hon bad om redan i dag, och ingen kan säga att de inte visste var de skulle vända sig.
tid: 10
bedöm: F3.U1 ej: Regeln löser det senaste fallet. Den säger inget om varför folk väntade, och därför inte om den kommer att följas.
logg: Du skrev en regel om att mejla avvikelser till Lin.
nästa: G1.forankra

## G1.forankra: Onsdag
läge: övning
paus: ja
klocka: onsdag vecka 3 13.00
ledtråd: Vilka ska använda det här, och vem beslutar?

Onsdagens halvtimme utan möten. Du har bokat ett av de små rummen för att få vara ifred, men någon har lämnat en whiteboardpenna utan lock på bordet, och rummet luktar sprit.

[om vet du g1_monster] tanke: Alla tre gångerna fanns det någon som hade sett felet. Ingen av dem var med på måndagsmötet när det var dags. Två av gångerna var det någon på kvällsskiftet.

Du har ett utkast i huvudet, och halva på en lapp. Fredag är om två dagar.

[om ps1_beslut = rosten] samira: ”Jag har skrivit ner vad som hade hjälpt mig i oktober. Tre punkter. Om det är till någon nytta.”

[om ps1_beslut = rosten] Hon lägger papperet på bordet och drar tillbaka handen, som om det var varmt.

[om ps1_beslut = tystnaden] Samira säger att hon inte har något att tillägga. Hon säger det lite för fort, och hon tittar på skärmen medan hon säger det.

[om pe1_beslut = dela] erik: ”Jag har redan en kontroll i koden som varnar om en månad kommer in två gånger. Den kan vara en del av det här.”

[om pe1_beslut = grind] Erik sitter med armarna i kors. Han har inte sagt något om källdatan sedan i oktober. När du nämner rutinen säger han att han har en leverans i morgon.

### val tillsammans: Bjud in Samira, Erik och Nils från kvällsskiftet till en halvtimme, och visa Lin förslaget innan fredag
detalj: Två timmars samlad arbetstid mitt i veckan. Erik tycker att det är onödigt, Nils måste komma in tidigare, och det blir svårare att hålla förslaget kort.
tid: 30
lär: du: g1_kvall
förtroende: erik -1 | Han tycker att mötet tar tid från leveransen.
förtroende: samira +1 | Hon fick vara med och forma det som gällde henne.
sätt: g1_tillsammans
bedöm: F3.U2 visat: De som ska använda rutinen var med och formade den, också kvällsskiftet. Lin, som beslutar, såg den i tid. Det kostade tid och lite av Eriks tålamod.
logg: Du tog fram förslaget med Samira, Erik och Nils och visade Lin.
nästa: G1.form

### val remiss: Skriv förslaget själv och skicka det till alla för synpunkter
detalj: En timme av din tid och ingen annans. Alla får läsa och tycka till när det passar dem, också kvällsskiftet.
tid: 60
bedöm: F3.U2 delvis: Alla får tycka till, men ingen får forma förslaget. Synpunkter på ett färdigt dokument blir ofta tystnad.
logg: Du skickade förslaget på remiss.
nästa: G1.form

### val lin: Skicka ditt utkast till Lin och be henne besluta direkt
detalj: Tio minuter. Hon bad om det, hon beslutar, och gruppen slipper ett möte till en vecka när alla har fullt.
tid: 10
bedöm: F3.U2 ej: Lin kan besluta, men de som ska använda rutinen har inte varit med. Ett beslut går att fatta på tio minuter; att det följs går inte att besluta.
logg: Du bad Lin besluta direkt.
nästa: G1.form

## G1.form: Fredag
läge: övning
paus: ja
klocka: fredag vecka 3 10.00
ledtråd: Vad behöver den som är osäker, klockan åtta en kväll?

[om g1_tillsammans] Mötet i onsdags drog över med tio minuter. Erik gick först. Nils stannade kvar och hjälpte dig ställa tillbaka stolarna, och sa en sak till i dörren.

[om g1_tillsammans] nils: ”Jag är aldrig med på måndagsmötet. Om det bara finns där når det inte mig.”

Lin har tio minuter för förslaget. Hon sitter med benen i kors och ett block i knät. Överst på blocket står ”rutin?”, med frågetecken, och under det något som är överstruket.

lin: ”Kort. Vad är det du föreslår?”

### val formular: Ett avvikelseformulär i kvalitetssystemet, med fält för vad, när, var och trolig orsak
detalj: Tolv fält, och allt hamnar på ett ställe där det går att följa upp och räkna på. Revisorerna kommer att gilla det. Det tar några minuter att fylla i.
tid: 10
sätt: g1_rutin = tung
bedöm: F3.U3 ej: Ett formulär med tolv fält är byggt för det som redan är säkert. Den som är osäker, som Samira var, skriver inte i det.
logg: Du föreslog ett avvikelseformulär.
nästa: G1.senare

### val punkt: En fast fråga först på måndagsmötet och en delad lista för det man är osäker på, som Lin går igenom varje fredag
detalj: Fem minuter i veckan för Lin, varje vecka. Listan kan bli full av saker som inte är något, och någon måste hålla i frågan på mötet.
tid: 10
sätt: g1_rutin = enkel
bedöm: F3.U3 visat: Rutinen är kort, når också den som inte är på mötet och har en bestämd uppföljning varje fredag. Den passar hur gruppen redan arbetar.
logg: Du föreslog en fast fråga på måndagsmötet och en delad lista som Lin går igenom varje fredag.
nästa: G1.senare

### val princip: En mening i gruppens riktlinjer om att alla ska säga ifrån när något inte stämmer
detalj: Ingen extra administration. Det sätter en norm som gäller i alla lägen, och det går att hänvisa till när någon har tigit.
tid: 10
sätt: g1_rutin = princip
bedöm: F3.U3 ej: Ingen kan vara emot meningen, men den säger inte hur, när eller till vem. Den ändrar inget i vardagen.
logg: Du föreslog en mening om att säga ifrån i riktlinjerna.
nästa: G1.senare

## G1.senare: Onsdag kväll, tre veckor senare
läge: övning
klocka: onsdag vecka 6 20.15
perspektiv: nils

Nils sitter ensam kvar på kontoret. Lysrören över de tomma platserna har släckts av rörelsevakten, så det är bara hans skrivbord som är ljust, som en ö. Städaren har redan varit förbi och ställt papperskorgarna upp och ner.

Siffrorna för november ser konstiga ut. Samma kund finns två gånger, med olika kundnummer, och den ena raden har en adress han inte känner igen. Det kan vara en ny filial. Det kan vara ett fel. Han vet inte vilket, och det finns ingen att fråga.

[om g1_rutin = enkel] tanke: Han öppnar den delade listan och skriver: ”Kanske dubbletter i novemberexporten. Osäker. /Nils.” Det tar en minut. Han ser att någon annan skrivit något liknande i förra veckan, och att Lin har svarat: ”Bra. Kollat, var inget.” På fredagen tar Lin upp hans rad, och felet rättas innan rapporten går ut.

[om g1_rutin = tung] tanke: Han öppnar formuläret. Fält tre frågar efter ”trolig orsak”, och det är obligatoriskt. Han vet inte orsaken; det är därför han undrar. Han stänger det och tänker att han tar det på måndag. På måndag har han glömt det.

[om g1_rutin = princip] tanke: Han vet att man ska säga ifrån. Det står i riktlinjerna, han läste dem när han började. Han vet inte till vem, klockan kvart över åtta en onsdag, om något han inte är säker på. Han skriver en lapp till sig själv och sätter den på skärmen.

### val vidare: Tillbaka till dig själv
nästa: G1.slut

## G1.slut: Efteråt
läge: övning
kort: jamforelse_snabbt_forankrat

efterord: Den här gången ändrade du inte vad en person gjorde, utan vägen som alla kan använda. Det var nästa skift som visade om den fungerade, en kväll när du inte var där.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

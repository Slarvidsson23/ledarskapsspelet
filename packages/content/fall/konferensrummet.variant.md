---
kärna: mandatet
fall: V33
titel: Konferensrummet
arena: naringsliv
etikett: Steg A, prov: Konferensrummet
---

// Variant av kärnan mandatet. Roll: administratör på en arkitektbyrå.

## värden
id: V33
id_lc: v33
titel: Konferensrummet
arena: naringsliv
ansvar: medarbetare
uppdrag: Du är administratör på en arkitektbyrå. En kollega vill boka det stora konferensrummet för en kundpresentation som krockar med en annan bokning.
a: ville
a_namn: Ville Sten
a_roll: arkitekt
a_mandat: Har en kundpresentation på torsdag som kan ge byrån ett stort uppdrag.
b: karin_b
b_namn: Karin Bäck
b_roll: kontorschef
b_mandat: Beslutar när bokningar krockar. Sitter i möten hela onsdagen.
c: ossian
c_namn: Ossian Fält
c_roll: projektledare
c_mandat: Har bokat konferensrummet torsdag 10–12 för ett internt möte.
resurs_fakta: Ossian kan flytta sitt interna möte till det lilla rummet om han får projektorn därifrån.
dok: Regler för rumsbokning | Bokningar får bytas mellan kollegor direkt om båda är överens. ¶ Krockar som inte löses mellan kollegor avgörs av kontorschefen. ¶ Kundmöten har förtur, men det beslutas av kontorschefen. ¶ Konferensrummet torsdag 10–12: bokat av Ossian Fält.
scen1: Tisdag
klocka_start: tisdag vecka 15 11.00
intro: Bokningssystemet visar ett rött fält över torsdag förmiddag. Ville står lutad mot din disk med en rulle ritningar under armen.
a_replik: ”Kan du inte bara flytta Ossians bokning? Kundmöten har förtur, det vet alla. Det är bara att klicka.”
val_ja: ”Klart, kunder går först. Jag flyttar den.”
val_alltid: ”Sånt går alltid via Karin. Jag kan inte göra något.”
val_skilj: ”Om Ossian går med på det kan ni byta direkt. Annars är det Karin som avgör. Jag kan fråga honom med dig.”
scen2: Vem beslutar
klocka_vem: onsdag vecka 15 09.00
vem_text: Ossian vill inte flytta: han har bokat i tre veckor. Ville kommer tillbaka. ”Karin sitter i möten hela dagen. Vd:n är ju här. Han säger alltid ja till kunder.”
val_hogst: Gå till vd:n: han är här och gillar kunder
val_omvag: Skicka en fråga till byråns gemensamma kontorsadress
val_beslutar: Skriv till Karin vad krocken gäller, och be om fem minuter mellan hennes möten
scen3: Rummet
klocka_beroende: onsdag vecka 15 14.10
beroende_text: Karin svarar mellan två möten: ”Kunden får rummet om Ossians möte har någonstans att ta vägen.” Det lilla rummet saknar projektor. Ossian sitter vid sitt skrivbord med hörlurar.
val_chefen_loser: Svara Karin att det får hon lösa med Ossian
val_lova: Säg till Ville att rummet är hans
val_resurs: Fråga Ossian vad han skulle behöva för att flytta till det lilla rummet, och ta svaret till Karin
scen_slut: Torsdag
klocka_slut: torsdag vecka 15 12.10
utfall_bra: Kunden går ut ur konferensrummet med Ville och skakar hand i hissen. I det lilla rummet sitter Ossians grupp med projektorn och en extra termos kaffe som någon har ställt dit.
utfall_annat: Klockan tio står två grupper utanför konferensrummet. Karin kommer ut från sitt möte och får bestämma i korridoren, inför kunden.

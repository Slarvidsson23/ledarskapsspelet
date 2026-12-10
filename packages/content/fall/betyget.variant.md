---
kärna: gransen
fall: V52
titel: Betyget
arena: offentlig
etikett: Steg C, prov: Betyget
---

// Variant av kärnan gransen. Roll: lärare på ett gymnasium.

## värden
id: V52
id_lc: v52
titel: Betyget
arena: offentlig
ansvar: medarbetare
uppdrag: Du är lärare på ett gymnasium. Rektorn ber dig höja ett betyg för en elev som behöver det för att komma in på en utbildning.
h: lennart_r
h_namn: Lennart Rask
h_roll: rektor
h_mandat: Är din chef. Får inte ändra eller påverka betyg som läraren satt.
d: maja_s
d_namn: Maja Sund
d_roll: skolans studie- och yrkesvägledare
d_mandat: Hanterar kompletteringar och prövningar.
vag_fakta: Eleven kan göra en prövning i kursen i juni. Om hon klarar den ersätter det nya betyget det gamla, och antagningen tar hänsyn till det om det kommer in före 15 juli.
dok: Betygsdokumentationen | Elev åk 3, kurs Matematik 3c: betyg E, satt 2 juni. ¶ Skollagen: betyget sätts av läraren och kan inte ändras av någon annan. ¶ Prövning: kan göras i juni och augusti, anmälan till studie- och yrkesvägledaren.
scen1: Rektors rum
klocka_start: onsdag vecka 23 14.00
intro: Lennart har stängt dörren, vilket han sällan gör. Han har en utskrift av elevens ansökan på bordet och en penna som han vrider mellan fingrarna.
h_replik: ”Hon behöver ett C i matte trean för att komma in. Hon är en bra elev. Kan du inte titta på det en gång till och se om det inte är ett C egentligen?”
val_gor: Titta på det igen och höj till C: hon låg nära, och rektor ber om det
val_ser: ”Jag ska titta på det.”
val_grans: ”Jag har satt betyget efter vad hon visat, och det kan varken du eller jag ändra för att hon behöver det.”
scen2: Efter samtalet
klocka_vagen: onsdag vecka 23 14.30
vagen_text: Du sitter i arbetsrummet. Skolans huvudman har en jurist. Maja, studie- och yrkesvägledaren, sitter två dörrar bort.
val_hogt: Mejla huvudmannens jurist om att rektor försökt påverka ett betyg
val_formell: Gå till Maja och fråga vad eleven kan göra, och anteckna samtalet med rektor enligt rutinen
val_inget: Låt det vara: du sa nej, och det var bara ett samtal
scen3: Eleven
klocka_svaret: torsdag vecka 23 10.00
svaret_text: Eleven kommer till ditt klassrum på rasten. Hon har gråtit. ”Lennart sa att du skulle titta på betyget. Går det?”
val_nej: ”Nej, betyget står.”
val_ja: ”Jag ska se vad jag kan göra.”
val_alternativ: ”Betyget står, för det är vad du visade. Men du kan göra en prövning i juni. Maja anmäler dig, och klarar du den kommer det nya betyget in före antagningen. Jag kan gå igenom vad du behöver öva på.”
scen_slut: Juli
klocka_slut: måndag vecka 29 09.00
utfall_bra: Eleven klarade prövningen med C. Hon har fått sin plats. Lennart har inte tagit upp saken igen.
utfall_annat: Betyget står kvar, och ingen har pratat med eleven om prövning. Hon har inte kommit in.
utfall_delvis: Eleven vet att betyget står. Ingen sa något om prövningen förrän i augusti, när antagningen redan var klar.

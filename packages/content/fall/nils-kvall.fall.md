---
fall: PN1
titel: Nils kväll
arena: naringsliv
ansvar: medarbetare
erbjudande: perspektiv
efter: G1
etikett: Perspektiv: Nils kväll
uppdrag: Samma onsdagskväll som i Rutinen för avvikelser, ur Nils ögon. Ny, ensam kvar och osäker. Inga betyg.
---

// Perspektiv. Nils lögn: ”Om jag inte är säker är det bäst att vänta till i morgon.” Hans sår: på callcentret
// räknades varje fråga till chefen som ett misslyckande. Rutinen spelaren byggde avgör vad han möter; hans eget
// val styr bågen Rösten på kvällsskiftet.

## PN1.start: Kvart över åtta
läge: övning
klocka: onsdag 20.15
nytt fall: ja
perspektiv: nils

Städaren har gått. Ventilationen slår av klockan åtta, och sedan hörs bara kylskåpet i pentryt.

Nils har novemberexporten uppe. Samma kund står två gånger, med olika kundnummer.

tanke: Det är säkert något jag har missförstått. Erik skulle se det på en sekund.

På callcentret fanns en tavla med hur många gånger var och en hade ringt till teamledaren. Nils hade minst. Han var stolt över det.

[om g1_tillsammans] tanke: I förra veckan frågade någon honom hur kvällsskiftet skulle få veta saker. Ingen hade frågat honom något förut.

[om inte g1_tillsammans] tanke: Han har hört att det ska finnas en ny rutin. Ingen har berättat hur den fungerar på kvällen.

### val vidare: Leta upp rutinen
nästa: PN1.rutinen

## PN1.rutinen: Rutinen
läge: övning
klocka: onsdag 20.25
perspektiv: nils
reflektion: Vad behövde Nils för att kunna säga till, klockan kvart över åtta?

[om g1_rutin = enkel] Den delade listan har tre kolumner: vad, var, hur säker. Längst ner står det: ”Osäker räcker.”

[om g1_rutin = tung] Formuläret har nio fält. Fält tre frågar efter ”bekräftad orsak”. Nils läser det två gånger.

[om g1_rutin = princip] På intranätet står det att alla ska säga ifrån när något ser fel ut. Det står inte till vem.

[om inte besökt G1.form] Nils hittar ingen rutin. Han hittar en lapp från i somras om att städa kylskåpet.

### val skriv: Skriv en rad, fast du inte är säker
sätt: pn1_beslut = skrev
nästa: PN1.slut

### val vanta: Skriv en lapp till dig själv och ta det i morgon
sätt: pn1_beslut = vantade
nästa: PN1.slut

## PN1.slut: Det som kom efter
läge: övning
perspektiv: nils

[om pn1_beslut = skrev och g1_rutin = enkel] Han skriver: ”Kanske dubbletter i novemberexporten. Osäker. /Nils.” På fredagen tar Lin upp det och säger hans namn. Nils tittar ner i bordet. Han ler.

[om pn1_beslut = skrev och inte g1_rutin = enkel] Han skriver ett mejl till hela gruppen och raderar det. Sedan skriver han det till Erik i stället. Erik svarar dagen efter: ”Bra. Det är en dubblett.” Nils sparar mejlet.

[om pn1_beslut = vantade] Lappen hamnar under tangentbordet. På måndagen hittar kunden dubbletten själv. Nils säger ingenting. Han vet att han såg den.

tanke: Det här var Nils kväll. Om han sa till berodde mindre på honom än på hur lätt det var att säga till klockan kvart över åtta.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

---
fall: {{id}}
titel: {{titel}}
arena: {{arena}}
ansvar: {{ansvar}}
erbjudande: prov
etikett: Nytt prov: {{titel}}
färdighet: F4
kriterier: H1, H2, H3
kärna: halla
uppdrag: {{uppdrag}}
---

// Kärna i variantbanken för F4: En rutin som fungerade har börjat glida. Ingen har klagat. Orsaken är att något
// ändrats sedan den infördes. Prövar uppföljning, orsak och ägarskap på samma villkor i varje variant.

## person {{a}}
namn: {{a_namn}}
roll: {{a_roll}}
mandat: {{a_mandat}}

## fakta
{{id_lc}}_glider: {{glider_fakta}}
{{id_lc}}_orsak: {{orsak_fakta}}
{{id_lc}}_dok: Underlag: {{dok}}

## {{id}}.start: {{scen1}}
läge: prov
klocka: {{klocka_start}}
nytt fall: ja
underlag: {{id_lc}}_dok

{{intro}}

{{miljo}}

{{rost}}

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val kolla: {{val_kolla}}
detalj: En timme, och ingen har bett dig om det. Det kan se ut som att du inte litar på det ni byggde.
tid: 60
lär: du: {{id_lc}}_glider
bedöm: F4.H1 visat: Du tog reda på det med både uppgifter och dem som använder rutinen. Att ingen klagat säger inget om att den används.
logg: Du tog reda på om rutinen används.
nästa: {{id}}.orsak

### val anta: {{val_anta}}
detalj: Ingen tid. Det har fungerat hittills, och ni byggde det tillsammans.
bedöm: F4.H1 ej: Att ingen klagar är vad man ser både när en rutin fungerar och när ingen längre använder den.
logg: Du antog att rutinen fungerar.
nästa: {{id}}.orsak

### val paminn: {{val_paminn}}
detalj: Fem minuter, och alla ser att det fortfarande gäller.
tid: 5
bedöm: F4.H1 delvis: Påminnelsen kan hjälpa, men du vet inte om rutinen används eller varför den inte gör det.
logg: Du skickade en påminnelse.
nästa: {{id}}.orsak

## {{id}}.orsak: Varför den glider
läge: prov
klocka: {{klocka_orsak}}

{{orsak_text}}

[om vet du {{id_lc}}_glider] tanke: {{tanke_glider}}

### val fraga: {{val_fraga}}
detalj: En kvart, och svaret kan vara att det inte fungerar alls. Då har du ett problem till.
tid: 15
lär: du: {{id_lc}}_orsak
bedöm: F4.H2 visat: Du frågade någon som använder rutinen i dag innan du skärpte något. Det var så du fick veta vad som ändrats.
logg: Du frågade vad som ändrats.
nästa: {{id}}.agarskap

### val skarp: {{val_skarp}}
detalj: Tio minuter. Tydligt, och ingen kan missförstå vad som gäller.
tid: 10
bedöm: F4.H2 ej: Du skärpte kravet innan du visste varför rutinen inte följs. De som aldrig hört talas om den får ett krav utan förklaring.
logg: Du skärpte kraven.
nästa: {{id}}.agarskap

### val kontroll: {{val_kontroll}}
detalj: {{kostnad_kontroll}} Det blir gjort, av någon som har mandatet.
tid: 10
bedöm: F4.H2 delvis: Kontrollen kan få fart på rutinen, men du vet inte varför den glider. Om orsaken finns kvar glider den igen.
logg: Du lade till en kontroll.
nästa: {{id}}.agarskap

## {{id}}.agarskap: Vem som håller i den
läge: prov
klocka: {{klocka_agarskap}}

{{agarskap_text}}

[om vet du {{id_lc}}_orsak] {{a}}: {{a_replik}}

### val lamna: {{val_lamna}}
detalj: Två timmar nu, och den du lämnar över till har inte bett om det.
tid: 120
sätt: {{id_lc}}_bra
bedöm: F4.H3 visat: Rutinen justerades med dem som använder den, någon på plats äger den, och det finns ett datum för nästa uppföljning.
logg: Du lämnade rutinen till någon på plats, med en bestämd uppföljning.
nästa: {{id}}.slut

### val sjalv: {{val_sjalv}}
detalj: {{kostnad_sjalv}} Du vet att det blir gjort, och ingen annan behöver belastas.
tid: 10
bedöm: F4.H3 delvis: Det finns en uppföljning, men rutinen vilar på en person som inte finns där den används.
logg: Du lovade att själv följa upp.
nästa: {{id}}.slut

### val stang: {{val_stang}}
detalj: Ingenting nu, och ni har gjort det ni skulle. Allt behöver inte följas upp för alltid.
tid: 5
bedöm: F4.H3 ej: Rutinen slutade användas av skäl som går att åtgärda. Att ta bort den tar bort det som fungerade.
logg: Du föreslog att rutinen tas bort.
nästa: {{id}}.slut

## {{id}}.slut: {{scen_slut}}
läge: prov
kort: kalla_halla, jamforelse_skarpa_justera

[om {{id_lc}}_bra] {{utfall_bra}}

[om inte {{id_lc}}_bra] {{utfall_annat}}

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

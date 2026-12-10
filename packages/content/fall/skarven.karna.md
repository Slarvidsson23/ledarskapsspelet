---
fall: {{id}}
titel: {{titel}}
arena: {{arena}}
ansvar: {{ansvar}}
erbjudande: prov
etikett: Steg D, prov: {{titel}}
färdighet: F15
kriterier: X1, X2, X3
kärna: skarven
uppdrag: {{uppdrag}}
---

// Kärna i variantbanken för F15 (steg D): människor tappas i skarven mellan två grupper. I varje variant har den
// andra gruppens formella samordnare kunskapen om skarven, som i Flytten upp (post 48, 50, T24).

## person {{s}}
namn: {{s_namn}}
roll: {{s_roll}}
mandat: {{s_mandat}}

## person {{k}}
namn: {{k_namn}}
roll: {{k_roll}}
mandat: {{k_mandat}}

## fakta
{{id_lc}}_glapp: {{glapp_fakta}}
{{id_lc}}_kunskap: {{kunskap_fakta}}
{{id_lc}}_dok: Underlag: {{dok}}

## {{id}}.start: {{scen1}}
läge: prov
klocka: {{klocka_start}}
nytt fall: ja
underlag: {{id_lc}}_dok

{{intro}}

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val egen: {{val_egen}}
detalj: Ett mål som alla förstår. Det som händer efter er är någon annans ansvar.
tid: 5
bedöm: F15.X1 ej: Du optimerar den egna gruppens del. Underlaget säger att många tappas i skarven efter er.
logg: Du lade kraften på den egna gruppen.
nästa: {{id}}.kontakt

### val fraga_egna: {{val_fraga_egna}}
detalj: En kvart. De får säga vad de är oroliga för. Det du får höra är vad de tror.
tid: 15
bedöm: F15.X1 delvis: Du tittar på övergången, men ser bara er sida av den.
logg: Du frågade dina egna.
nästa: {{id}}.kontakt

### val glappet: {{val_glappet}}
detalj: En kväll med siffror och två scheman.
tid: 120
lär: du: {{id_lc}}_glapp
bedöm: F15.X1 visat: Du såg hur er del hänger ihop med den andra gruppens, och var i skarven de tappas.
logg: Du jämförde grupperna och såg glappet.
nästa: {{id}}.kontakt

## {{id}}.kontakt: {{scen2}}
läge: prov
klocka: {{klocka_kontakt}}

{{kontakt_text}}

### val samordnaren: {{val_samordnaren}}
detalj: Hen har formellt hand om övergången, och kan ha hört samma klagomål länge.
tid: 30
lär: du: {{id_lc}}_kunskap
sätt: {{id_lc}}_kontakt
bedöm: F15.X3 visat: Den formella samordnaren är den som tar emot och vet vilka som tappas och varför. Kontakten byggdes dit kunskapen finns.
logg: Du kontaktade samordnaren.
nästa: {{id}}.overlamning

### val informell: {{val_informell}}
detalj: Lätt att prata med, och många litar på hen. Hen tar inte emot nya.
tid: 30
bedöm: F15.X3 delvis: Hen är en bra väg in, men den som vet vilka som tappas och varför är samordnaren.
logg: Du gick till någon du kände.
nästa: {{id}}.overlamning

### val styrelsen: {{val_styrelsen}}
detalj: Formellt, och det kan bli ett beslut. Det kommer när skarven redan har passerat.
tid: 10
bedöm: F15.X3 ej: Du stannar i den egna kretsen. Ingen i den andra gruppen har fått frågan.
logg: Du tog det i den egna kretsen.
nästa: {{id}}.overlamning

## {{id}}.overlamning: {{scen3}}
läge: prov
klocka: {{klocka_overlamning}}

[om {{id_lc}}_kontakt] {{kontakt_svar}}

{{overlamning_text}}

### val lista: {{val_lista}}
detalj: En timme att skriva, och allt du vet finns med.
tid: 60
bedöm: F15.X2 ej: Listan lämnar över utan att du vet om den togs emot, eller av vem.
logg: Du skickade en lista.
nästa: {{id}}.slut

### val delad: {{val_delad}}
detalj: Allt finns på ett ställe. Någon måste läsa det.
tid: 45
bedöm: F15.X2 delvis: Informationen finns, men överlämningen saknar en tid och någon som kvitterar den.
logg: Du lade det i ett delat dokument.
nästa: {{id}}.slut

### val mote: {{val_mote}}
detalj: En extra träff när alla trodde att det var klart.
tid: 90
sätt: {{id_lc}}_kvittens
bedöm: F15.X2 visat: Överlämningen har vad, vem och när, och den som tar emot kvitterar.
logg: Du ordnade en överlämning med kvittens.
nästa: {{id}}.slut

## {{id}}.slut: {{scen_slut}}
läge: prov
klocka: {{klocka_slut}}
kort: kalla_samordna, jamforelse_formell_informell

[om {{id_lc}}_kvittens och {{id_lc}}_kontakt] {{utfall_bra}}

[om {{id_lc}}_kvittens och inte {{id_lc}}_kontakt] {{utfall_delvis}}

[om inte {{id_lc}}_kvittens] {{utfall_annat}}

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

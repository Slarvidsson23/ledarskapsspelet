---
fall: {{id}}
titel: {{titel}}
arena: {{arena}}
ansvar: {{ansvar}}
erbjudande: prov
etikett: Steg B, prov: {{titel}}
färdighet: F11
kriterier: P1, P2, P3
kärna: paverka
uppdrag: {{uppdrag}}
---

// Kärna i variantbanken för F11 (steg B): du behöver något av en kollega som inte måste ge det. Någon med makt
// erbjuder sig att bestämma åt er. Det lockande är att gå över huvudet (post 17, 18).

## person {{a}}
namn: {{a_namn}}
roll: {{a_roll}}
mandat: {{a_mandat}}

## person {{c}}
namn: {{c_namn}}
roll: {{c_roll}}
mandat: {{c_mandat}}

## fakta
{{id_lc}}_oro: {{oro_fakta}}
{{id_lc}}_vinst: {{vinst_fakta}}
{{id_lc}}_dok: Underlag: {{dok}}

## {{id}}.start: {{scen1}}
läge: prov
klocka: {{klocka_start}}
nytt fall: ja
underlag: {{id_lc}}_dok

{{intro}}

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val skal: {{val_skal}}
detalj: En kvart att skriva. Skälen är goda. Det är dina skäl.
tid: 15
bedöm: F11.P1 ej: Alla skäl handlar om ditt behov. Du vet inte vad kollegan behöver eller oroar sig för.
logg: Du skrev dina skäl.
nästa: {{id}}.strategi

### val lasa: {{val_lasa}}
detalj: En kvart. Du ser vad hen gör, men inte vad hen tycker om det.
tid: 15
bedöm: F11.P1 delvis: Du tog reda på något om hens läge. Vad hen oroar sig för står inte där.
logg: Du läste på om kollegans läge.
nästa: {{id}}.strategi

### val fraga: {{val_fraga}}
detalj: Tio minuter, och hen kan märka att du vill något.
tid: 10
lär: du: {{id_lc}}_oro
lär: du: {{id_lc}}_vinst
bedöm: F11.P1 visat: Du tog reda på vad hen oroar sig för innan du föreslog något, och vad hen själv skulle vinna.
logg: Du frågade kollegan om hens läge innan du sa vad du behövde.
nästa: {{id}}.strategi

## {{id}}.strategi: {{scen2}}
läge: prov
klocka: {{klocka_strategi}}

[om vet du {{id_lc}}_oro] tanke: {{tanke_oro}}

{{c}}: {{c_replik}}

### val over: {{val_over}}
detalj: Det går fort, och hen har mandatet. Kollegan får det som ett beslut, inte som en fråga.
tid: 2
sätt: {{id_lc}}_over
bedöm: F11.P2 ej: Du gick över huvudet på kollegan innan hen fått frågan.
logg: Du lät någon med makt bestämma.
nästa: {{id}}.nej

### val sak: {{val_sak}}
detalj: Tydligt och sakligt. Det kollegan oroar sig för finns inte med.
tid: 20
bedöm: F11.P2 delvis: Sakargument kan passa, men de svarar på ditt behov, inte på det som får hen att tveka.
logg: Du gav kollegan sakskälen.
nästa: {{id}}.nej

### val dela: {{val_dela}}
om: vet du {{id_lc}}_vinst
detalj: Du tar på dig mer än du räknat med, och det är ditt namn om något går fel.
tid: 20
sätt: {{id_lc}}_samrad
bedöm: F11.P2 visat: Du valde samråd utifrån det hen oroar sig för och föreslog något som båda har skäl att stödja.
logg: Du föreslog något som tar hänsyn till kollegans oro.
nästa: {{id}}.nej

### val samtal: {{val_samtal}}
om: inte vet du {{id_lc}}_vinst
detalj: En kvart av hens tid, och hen kan säga att inget gör det möjligt.
tid: 15
lär: du: {{id_lc}}_oro
lär: du: {{id_lc}}_vinst
sätt: {{id_lc}}_samrad
bedöm: F11.P2 visat: Du valde samråd med någon som inte måste hjälpa dig, och lät hens villkor forma förslaget.
logg: Du bad kollegan om en stund för att höra vad som skulle göra det möjligt.
nästa: {{id}}.nej

## {{id}}.nej: {{scen3}}
läge: prov
klocka: {{klocka_nej}}

[om {{id_lc}}_over] {{a}}: {{a_over}}

{{nej_text}}

{{a}}: {{a_tvekar}}

### val tryck: {{val_tryck}}
detalj: Sant, och hen förstår allvaret. Det låter som ett hot.
tid: 1
bedöm: F11.P3 ej: Du ökade trycket när hen tvekade. Hen kan inte längre säga nej, bara ge efter.
logg: Du ökade trycket.
nästa: {{id}}.slut

### val lova: {{val_lova}}
detalj: Varmt, och du menar det. Du ger inte hen den tid hen bad om.
tid: 1
bedöm: F11.P3 delvis: Du försöker möta oron, men ökar trycket när hen ber om tid.
logg: Du lovade att det blir bra.
nästa: {{id}}.slut

### val utrymme: {{val_utrymme}}
detalj: Det blir sent för dig, och du kan få ett nej.
tid: 1
sätt: {{id_lc}}_utrymme
bedöm: F11.P3 visat: Hen fick verkligt utrymme att säga nej, med en tid, och du visade att ett nej leder till ett annat sätt.
logg: Du gav kollegan tid och sa vad du gör om det blir nej.
nästa: {{id}}.slut

## {{id}}.slut: {{scen_slut}}
läge: prov
klocka: {{klocka_slut}}
kort: kalla_paverka, jamforelse_samrad_tryck

[om {{id_lc}}_samrad och {{id_lc}}_utrymme] {{utfall_bra}}

[om {{id_lc}}_over] {{utfall_over}}

[om inte {{id_lc}}_over och inte {{id_lc}}_utrymme] {{utfall_annat}}

[om inte {{id_lc}}_over och {{id_lc}}_utrymme och inte {{id_lc}}_samrad] {{utfall_annat}}

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

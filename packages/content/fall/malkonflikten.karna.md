---
fall: {{id}}
titel: {{titel}}
arena: {{arena}}
ansvar: {{ansvar}}
erbjudande: prov
etikett: Steg C, prov: {{titel}}
färdighet: F13
kriterier: M1, M2, M3
kärna: malkonflikten
uppdrag: {{uppdrag}}
---

// Kärna i variantbanken för F13 (steg C): två goda mål går inte båda att nå fullt ut, och någon som inte är i
// rummet bär en del av kostnaden (post 53, 30, 33).

## person {{a}}
namn: {{a_namn}}
roll: {{a_roll}}
mandat: {{a_mandat}}

## person {{b}}
namn: {{b_namn}}
roll: {{b_roll}}
mandat: {{b_mandat}}

## fakta
{{id_lc}}_utanfor: {{utanfor_fakta}}
{{id_lc}}_dok: Underlag: {{dok}}

## {{id}}.start: {{scen1}}
läge: prov
klocka: {{klocka_start}}
nytt fall: ja
underlag: {{id_lc}}_dok

{{intro}}

{{a}}: {{a_replik}}

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val bada: {{val_bada}}
detalj: Ingen blir besviken i dag, och det låter rättvist.
tid: 5
bedöm: F13.M1 ej: Det ser ut som att båda målen nås, men inget av dem gör det fullt ut, och det säger lösningen inget om.
logg: Du föreslog något som ser ut att ge alla allt.
nästa: {{id}}.vem

### val regel: {{val_regel}}
detalj: Det går att försvara inför alla. Det väljer bort någon utan att säga det.
tid: 2
bedöm: F13.M1 delvis: Du väljer en tydlig princip, men namnger inte vad som står mot vad.
logg: Du föll tillbaka på regeln.
nästa: {{id}}.vem

### val namnge: {{val_namnge}}
detalj: Det blir tyst. Det är något ingen vill säga högt.
tid: 2
bedöm: F13.M1 visat: Du namngav de mål som står mot varandra. Ingen behöver låtsas att båda går.
logg: Du sa vad som står mot vad.
nästa: {{id}}.vem

## {{id}}.vem: {{scen2}}
läge: prov
klocka: {{klocka_vem}}

{{vem_text}}

### val har: {{val_har}}
detalj: Det är de som är här och det är dem ni ska ge till.
tid: 10
bedöm: F13.M2 delvis: Du räknar på dem som påverkas här och nu. Den som bär en del av kostnaden finns utanför rummet.
logg: Du räknade på dem som är här.
nästa: {{id}}.avvagning

### val utanfor: {{val_utanfor}}
detalj: Fem minuter av den tid ni har kvar. Svaret kan göra valet svårare.
tid: 5
lär: du: {{id_lc}}_utanfor
bedöm: F13.M2 visat: Du tog reda på vem som bär kostnaden utanför rummet.
logg: Du frågade efter dem som inte är här.
nästa: {{id}}.avvagning

### val egna: {{val_egna}}
detalj: Det är er kväll, och den blir svår. Ni är också värda att skydda.
tid: 2
bedöm: F13.M2 ej: Du ser bara den egna gruppens del. Kostnaden bärs av andra.
logg: Du tänkte på din egen grupp.
nästa: {{id}}.avvagning

## {{id}}.avvagning: {{scen3}}
läge: prov
klocka: {{klocka_avvagning}}

[om vet du {{id_lc}}_utanfor] tanke: {{tanke_utanfor}}

{{b}}: {{b_replik}}

### val skjut: {{val_skjut}}
detalj: Det är hens ansvar. Hen har just sagt att hen litar på dig.
tid: 2
bedöm: F13.M3 ej: Du sköt valet vidare utan att säga vad du väger eller föreslår.
logg: Du sköt beslutet vidare.
nästa: {{id}}.slut

### val lova: {{val_lova}}
detalj: Det ger besked. Det lovar något senare som inte finns.
tid: 2
bedöm: F13.M3 delvis: Du väljer och ger besked, men lovar något som inte finns. Det du prioriterar bort säger du inte till dem som bär det.
logg: Du gav besked och lovade mer senare.
nästa: {{id}}.slut

### val avvag_utanfor: {{val_avvag_utanfor}}
om: vet du {{id_lc}}_utanfor
detalj: Någon kommer att bli besviken, och du avviker från det vanliga utan att den som beslutar sett hur.
tid: 5
sätt: {{id_lc}}_avvagt
bedöm: F13.M3 visat: Du valde med skäl och sa vad som prioriteras bort och för vem, också för dem som inte är i rummet.
logg: Du gjorde en avvägning och sa vad som väljs bort.
nästa: {{id}}.slut

### val avvag: {{val_avvag}}
om: inte vet du {{id_lc}}_utanfor
detalj: Någon kommer att bli besviken, och du får säga det till dem.
tid: 5
sätt: {{id_lc}}_avvagt
bedöm: F13.M3 visat: Du valde med skäl och sa vad som prioriteras bort, till dem som bär det, innan det blev av.
logg: Du gjorde en avvägning och sa vad som väljs bort.
nästa: {{id}}.slut

## {{id}}.slut: {{scen_slut}}
läge: prov
klocka: {{klocka_slut}}
kort: kalla_malkonflikt, jamforelse_alla_avvagning

[om {{id_lc}}_avvagt och vet du {{id_lc}}_utanfor] {{utfall_bra}}

[om {{id_lc}}_avvagt och inte vet du {{id_lc}}_utanfor] {{utfall_delvis}}

[om inte {{id_lc}}_avvagt] {{utfall_annat}}

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

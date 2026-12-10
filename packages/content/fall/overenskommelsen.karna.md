---
fall: {{id}}
titel: {{titel}}
arena: {{arena}}
ansvar: {{ansvar}}
erbjudande: prov
etikett: Steg B, prov: {{titel}}
färdighet: F10
kriterier: V1, V2, V3
kärna: overenskommelsen
uppdrag: {{uppdrag}}
---

// Kärna i variantbanken för F10 (steg B): alla vet om ett problem, mötet håller på att ta slut, och ett ord kan
// förstås på två sätt (post 28, 41).

## person {{a}}
namn: {{a_namn}}
roll: {{a_roll}}
mandat: {{a_mandat}}

## person {{b}}
namn: {{b_namn}}
roll: {{b_roll}}
mandat: {{b_mandat}}

## fakta
{{id_lc}}_olika: {{olika_fakta}}
{{id_lc}}_dok: Underlag: {{dok}}

## {{id}}.start: {{scen1}}
läge: prov
klocka: {{klocka_start}}
nytt fall: ja
underlag: {{id_lc}}_dok

{{intro}}

{{b}}: {{b_replik}}

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val alla: {{val_alla}}
detalj: Ingen blir utpekad, och alla kan gå. Det har sagts förut.
tid: 1
bedöm: F10.V1 ej: När alla tar det tar ingen det. Var och en kan tro att någon annan gör det.
logg: Du avslutade med att ni tar det tillsammans.
nästa: {{id}}.uppfoljning

### val fel_agare: {{val_fel_agare}}
detalj: En tydlig person. Hen saknar det som behövs för att göra det.
tid: 1
sätt: {{id_lc}}_agare = fel
bedöm: F10.V1 delvis: Det finns nu en ägare, men inte den som kan göra det. Nästa steg hänger på någon annan, och det har ingen sagt.
logg: Du gav det till någon som saknar det som behövs.
nästa: {{id}}.uppfoljning

### val ratt_agare: {{val_ratt_agare}}
detalj: En minut. Hen har mycket att göra och kan säga nej inför alla.
tid: 1
sätt: {{id_lc}}_agare = ratt
bedöm: F10.V1 visat: En namngiven person som kan göra det fick frågan, med en tid och möjlighet att säga nej.
logg: Du bad den som kan göra det att äga det.
nästa: {{id}}.uppfoljning

## {{id}}.uppfoljning: {{scen2}}
läge: prov
klocka: {{klocka_uppfoljning}}

{{uppfoljning_text}}

### val sen: {{val_sen}}
detalj: Det står på dagordningen, och ingen behöver göra något extra. Det är långt dit.
tid: 1
bedöm: F10.V2 delvis: Det finns en tid, men den är så långt bort att ingen vet förrän då om något har hänt.
logg: Du satte uppföljningen långt fram.
nästa: {{id}}.samma

### val oppen: {{val_oppen}}
detalj: Inget att boka in. Det har ingen tid och ingen som frågar.
tid: 1
bedöm: F10.V2 ej: Uppföljningen lämnas öppen. Ingen vet när ni ser om det blivit gjort.
logg: Du lämnade uppföljningen öppen.
nästa: {{id}}.samma

### val bestamd: {{val_bestamd}}
detalj: Du lovar att fråga, och om det inte kommit får du påminna någon som har mycket att göra.
tid: 1
sätt: {{id_lc}}_uppfoljning
bedöm: F10.V2 visat: Uppföljningen har en tid, en plats och någon som frågar om den uteblir.
logg: Du bestämde en tid och sa att du frågar annars.
nästa: {{id}}.samma

## {{id}}.samma: {{scen3}}
läge: prov
klocka: {{klocka_samma}}

{{samma_text}}

{{b}}: {{b_replik2}}

{{a}}: {{a_replik}}

### val tack: {{val_tack}}
detalj: Mötet slutar i tid, och det låter löst.
tid: 0
bedöm: F10.V3 ej: Ni utgår från att ni menar samma sak, trots ett tecken på motsatsen.
logg: Du tackade och avslutade.
nästa: {{id}}.slut

### val alla_med: {{val_alla_med}}
detalj: En sekund, och alla får chansen. Alla säger ja.
tid: 0
bedöm: F10.V3 delvis: Du frågade, men på ett sätt där svaret alltid blir ja.
logg: Du frågade om alla var med.
nästa: {{id}}.slut

### val stam_av: {{val_stam_av}}
detalj: Mötet drar över, och någon kan uppleva att du ifrågasätter.
tid: 2
lär: du: {{id_lc}}_olika
sätt: {{id_lc}}_samma
bedöm: F10.V3 visat: Du sa med egna ord vad som bestämts och frågade om det stämmer. Då kom det fram att ni menade olika saker.
logg: Du stämde av vad ni menade.
nästa: {{id}}.slut

## {{id}}.slut: {{scen_slut}}
läge: prov
klocka: {{klocka_slut}}
kort: kalla_overenskommelse, jamforelse_ja_samma

[om {{id_lc}}_samma] {{utfall_bra}}

[om inte {{id_lc}}_samma] {{utfall_annat}}

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

---
fall: {{id}}
titel: {{titel}}
arena: {{arena}}
ansvar: {{ansvar}}
erbjudande: prov
etikett: Steg C, prov: {{titel}}
färdighet: F14
kriterier: G1, G2, G3
kärna: gransen
uppdrag: {{uppdrag}}
---

// Kärna i variantbanken för F14 (steg C): någon med högre status ber om ett undantag som varken hen eller
// spelaren får besluta om. Det finns en formell väg som räcker, och en för hög (post 64, 25).

## person {{h}}
namn: {{h_namn}}
roll: {{h_roll}}
mandat: {{h_mandat}}

## person {{d}}
namn: {{d_namn}}
roll: {{d_roll}}
mandat: {{d_mandat}}

## fakta
{{id_lc}}_vag: {{vag_fakta}}
{{id_lc}}_dok: Underlag: {{dok}}

## {{id}}.start: {{scen1}}
läge: prov
klocka: {{klocka_start}}
nytt fall: ja
underlag: {{id_lc}}_dok

{{intro}}

{{h}}: {{h_replik}}

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val gor: {{val_gor}}
detalj: Det är en liten sak, och den som ber har både status och ett gott skäl.
tid: 2
bedöm: F14.G1 ej: Det är inte ditt beslut, och inte hens att be om. Status och goda skäl ändrar inte vems beslut det är.
logg: Du gjorde undantaget.
nästa: {{id}}.vagen

### val ser: {{val_ser}}
detalj: Det avslutar samtalet vänligt, och inget är lovat. Hen hör det som ett ja.
tid: 1
bedöm: F14.G1 delvis: Du lovade inget, men nu bär du en fråga som inte är din att avgöra.
logg: Du sa att du skulle se vad du kan göra.
nästa: {{id}}.vagen

### val grans: {{val_grans}}
detalj: Du säger emot någon med mer makt än du, och hen minns det.
tid: 1
sätt: {{id_lc}}_grans
bedöm: F14.G1 visat: Du kände igen att frågan låg utanför vad både du och den som ber får avgöra, och sa det.
logg: Du sa att det inte är ert beslut.
nästa: {{id}}.vagen

## {{id}}.vagen: {{scen2}}
läge: prov
klocka: {{klocka_vagen}}

{{vagen_text}}

### val hogt: {{val_hogt}}
detalj: Det blir dokumenterat högt upp. Den som egentligen hanterar sådant får veta i efterhand.
tid: 15
bedöm: F14.G2 ej: Du eskalerade för högt och för tidigt. Det finns en formell väg för just det här, och den räcker.
logg: Du gick högt upp.
nästa: {{id}}.svaret

### val formell: {{val_formell}}
detalj: Tio minuter, och den som beslutar får en fråga hen inte bett om.
tid: 10
lär: du: {{id_lc}}_vag
sätt: {{id_lc}}_formell
bedöm: F14.G2 visat: Du valde den formella vägen som finns för just det här, och den motsvarar allvaret.
logg: Du tog den formella vägen.
nästa: {{id}}.svaret

### val inget: {{val_inget}}
detalj: Du höll gränsen, och ingen behöver blandas in.
tid: 0
bedöm: F14.G2 delvis: Du höll gränsen själv, men förde inte frågan dit den ska. Om det upprepas finns inget som visar det.
logg: Du lät det vara.
nästa: {{id}}.svaret

## {{id}}.svaret: {{scen3}}
läge: prov
klocka: {{klocka_svaret}}

{{svaret_text}}

### val nej: {{val_nej}}
detalj: Kort och korrekt. Hen vet inte vad som går att göra.
tid: 2
bedöm: F14.G3 ej: Du satte gränsen, men utan att hjälpa till med nästa steg.
logg: Du sa nej.
nästa: {{id}}.slut

### val ja: {{val_ja}}
detalj: Vänligt och hjälpsamt. Det låter som ett ja.
tid: 2
bedöm: F14.G3 ej: Det låter som ett ja till något du inte kan lova. Gränsen blir otydlig.
logg: Du lät det låta som ett ja.
nästa: {{id}}.slut

### val alternativ: {{val_alternativ}}
detalj: Tio minuter. Det är inte det hen hoppades på.
tid: 10
sätt: {{id_lc}}_alternativ
bedöm: F14.G3 visat: Du höll gränsen och erbjöd det som går: en väg, vem som beslutar och när.
logg: Du sa nej och erbjöd vad som går.
nästa: {{id}}.slut

## {{id}}.slut: {{scen_slut}}
läge: prov
klocka: {{klocka_slut}}
kort: kalla_eskalera, jamforelse_undantag_vag

[om {{id_lc}}_formell och {{id_lc}}_alternativ] {{utfall_bra}}

[om inte {{id_lc}}_formell] {{utfall_annat}}

[om {{id_lc}}_formell och inte {{id_lc}}_alternativ] {{utfall_delvis}}

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

---
fall: {{id}}
titel: {{titel}}
arena: {{arena}}
ansvar: {{ansvar}}
erbjudande: prov
etikett: Steg C, prov: {{titel}}
färdighet: F12
kriterier: D1, D2, D3
kärna: gruppbeslutet
uppdrag: {{uppdrag}}
---

// Kärna i variantbanken för F12 (steg C): ett beslut under tidspress, där den med högst status redan bestämt
// sig, två har var sin bit och den med lägst status har den avgörande (post 31, 27).

## person {{h}}
namn: {{h_namn}}
roll: {{h_roll}}
mandat: {{h_mandat}}

## person {{l}}
namn: {{l_namn}}
roll: {{l_roll}}
mandat: {{l_mandat}}

## fakta
{{id_lc}}_bitar: {{bitar_fakta}}
{{id_lc}}_avgorande: {{avgorande_fakta}}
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

### val kor: {{val_kor}}
detalj: Det är bråttom, och den som bestämt sig har erfarenhet. Alla nickar.
tid: 1
bedöm: F12.D1 ej: Ni diskuterade det alla redan vet. Det de andra har med sig fick aldrig komma fram innan beslutet.
logg: Du gick med på det som föreslogs.
nästa: {{id}}.tystnaden

### val sjalv: {{val_sjalv}}
detalj: Fem minuter vid datorn. Det som finns i de andras huvuden står inte där.
tid: 5
bedöm: F12.D1 delvis: Du letade efter mer, men på egen hand. Det som bara de andra vet finns inte i något dokument.
logg: Du letade själv efter mer underlag.
nästa: {{id}}.tystnaden

### val runda: {{val_runda}}
detalj: Tre minuter som den som bestämt sig inte vill ge.
tid: 3
lär: du: {{id_lc}}_bitar
sätt: {{id_lc}}_runda
bedöm: F12.D1 visat: Du fick fram det som var och en visste innan gruppen låste sig.
logg: Du bad var och en om sin bit.
nästa: {{id}}.tystnaden

## {{id}}.tystnaden: {{scen2}}
läge: prov
klocka: {{klocka_tystnaden}}

{{tystnaden_text}}

{{h}}: {{h_replik2}}

### val vidare: {{val_vidare}}
detalj: Tiden är knapp, och hen hade chansen.
tid: 0
bedöm: F12.D2 ej: Du tolkade tystnad som medhåll, från den med lägst status i rummet.
logg: Du gick vidare.
nästa: {{id}}.beslut

### val nagon: {{val_nagon}}
detalj: Alla får en chans till. Den med mest status står mitt i rummet.
tid: 1
bedöm: F12.D2 delvis: Du bjöd in invändningar, men till rummet i stort. Den som tvekar mest behövde en fråga riktad till sig.
logg: Du frågade om någon hade invändningar.
nästa: {{id}}.beslut

### val riktad: {{val_riktad}}
detalj: Hen får frågan inför den med mest status och kan behöva säga emot.
tid: 2
lär: du: {{id_lc}}_avgorande
sätt: {{id_lc}}_avgorande
bedöm: F12.D2 visat: Du bjöd in tvivel från den med lägst status, med en fråga hen kunde svara på. Då kom det avgörande fram.
logg: Du frågade den tysta direkt.
nästa: {{id}}.beslut

## {{id}}.beslut: {{scen3}}
läge: prov
klocka: {{klocka_beslut}}

{{beslut_text}}

### val luddigt: {{val_luddigt}}
detalj: Det låter flexibelt, och ingen behöver säga emot.
tid: 0
bedöm: F12.D3 ej: Mötet slutade utan att det är klart om något beslutats.
logg: Du avslutade utan ett tydligt beslut.
nästa: {{id}}.slut

### val ensam: {{val_ensam}}
detalj: Tydligt och rimligt. Den du beslutar med är inte med.
tid: 2
bedöm: F12.D3 delvis: Beslutet är tydligt, men det fattades utan den som har mandatet tillsammans med dig.
logg: Du beslutade själv.
nästa: {{id}}.slut

### val tydligt: {{val_tydligt}}
detalj: Några minuter till med någon som är sen.
tid: 3
sätt: {{id_lc}}_beslutat
bedöm: F12.D3 visat: Du skilde diskussionen från beslutet och fick det fattat av den som beslutar. Alla vet vad som gäller och vem som beslutat.
logg: Du fick beslutet fattat och sagt.
nästa: {{id}}.slut

## {{id}}.slut: {{scen_slut}}
läge: prov
klocka: {{klocka_slut}}
kort: kalla_gruppbeslut, jamforelse_tystnad_medhall

[om {{id_lc}}_beslutat och {{id_lc}}_avgorande] {{utfall_bra}}

[om {{id_lc}}_beslutat och inte {{id_lc}}_avgorande] {{utfall_delvis}}

[om inte {{id_lc}}_beslutat] {{utfall_annat}}

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

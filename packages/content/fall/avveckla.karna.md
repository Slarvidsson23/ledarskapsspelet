---
fall: {{id}}
titel: {{titel}}
arena: {{arena}}
ansvar: {{ansvar}}
erbjudande: prov
etikett: Nytt prov: {{titel}}
färdighet: F4
kriterier: H1, H2, H3
kärna: avveckla
uppdrag: {{uppdrag}}
---

// Kärna i variantbanken för F4: en förbättring används allt mindre. Ibland för att den glidit, ibland för att
// orsaken till den inte längre finns. Att återinföra med en ägare är rätt i det första fallet och slöseri i det
// andra; att avveckla är rätt i det andra och farligt i det första. Bara den som frågar varför vet vilket.
// Varianternas värde ”kvar” anger om orsaken finns kvar. Prövar uppföljning, orsak och ägarskap.

## person {{b}}
namn: {{b_namn}}
roll: {{b_roll}}
mandat: {{b_mandat}}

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

{{b}}: {{b_replik}}

{{b}}: {{b_replik2}}

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val kolla: {{val_kolla}}
detalj: En timme, och ingen har klagat. Det kan se ut som att du letar efter problem.
tid: 60
lär: du: {{id_lc}}_glider
sätt: {{id_lc}}_kvar = {{kvar}}
bedöm: F4.H1 visat: Du tog reda på hur det faktiskt används, med både siffror och dem som gör jobbet.
logg: Du tog reda på hur förbättringen används.
nästa: {{id}}.orsak

### val lugnt: {{val_lugnt}}
detalj: Inga klagomål, och det finns annat som brinner. Det som fungerar ska man inte röra.
tid: 5
sätt: {{id_lc}}_kvar = {{kvar}}
bedöm: F4.H1 ej: Att ingen klagar är vad man ser både när något fungerar och när ingen längre använder det.
logg: Du konstaterade att ingen klagat.
nästa: {{id}}.orsak

### val paminn: {{val_paminn}}
detalj: Snabbt och synligt för alla, och det visar att ni fortfarande bryr er.
tid: 10
sätt: {{id_lc}}_kvar = {{kvar}}
bedöm: F4.H1 delvis: Påminnelsen kan få fart på det, men du vet inte om det används eller varför inte.
logg: Du skickade en påminnelse.
nästa: {{id}}.orsak

## {{id}}.orsak: Varför
läge: prov
klocka: {{klocka_orsak}}

[om vet du {{id_lc}}_glider] tanke: {{tanke_glider}}

{{orsak_text}}

{{a_fornamn}} {{a_lage}}

### val fraga: Fråga {{a_fornamn}} varför det används mindre nu, och vänta på svaret
detalj: En kvart, och svaret kan handla om dig eller om saker du inte kan ändra.
tid: 15
lär: du: {{id_lc}}_orsak
bedöm: F4.H2 visat: Du frågade någon som gör jobbet i dag innan du bestämde något. Det var så du fick veta vad som ändrats.
logg: Du frågade {{a_fornamn}} varför.
nästa: {{id}}.beslut

### val skarp: {{val_skarp}}
detalj: Tydligt. Ingen kan säga att de inte visste, och det tar en minut.
tid: 10
bedöm: F4.H2 ej: Du skärpte kravet innan du visste varför det glidit.
logg: Du skärpte kravet.
nästa: {{id}}.beslut

### val anta: {{val_anta}}
detalj: Troligt, och det går att åtgärda redan i dag.
tid: 5
bedöm: F4.H2 delvis: Det kan vara rätt, men det är en gissning. Om det är något annat som ändrats, löser förslaget fel problem.
logg: Du antog att det var {{antagande}}.
nästa: {{id}}.beslut

## {{id}}.beslut: Hur det blir framöver
läge: prov
klocka: {{klocka_beslut}}

[om vet du {{id_lc}}_orsak] {{a}}: {{a_replik}}

{{beslut_text}}

{{b_fornamn}} vill ha ett besked.

### val agare: {{val_agare}}
detalj: En timme att sätta upp, och någon annan får ett ansvar hon inte bett om.
om: {{id_lc}}_kvar = kvar och vet du {{id_lc}}_orsak
tid: 60
sätt: {{id_lc}}_beslut = agare
bedöm: F4.H3 visat: Orsaken finns kvar, så förbättringen behövs. Någon på plats äger den nu, och det finns ett datum då ni tittar igen.
logg: Du lät någon på plats äga förbättringen, med ett datum för uppföljning.
nästa: {{id}}.slut

### val agare_ovetande: {{val_agare}}
detalj: En timme att sätta upp, och någon annan får ett ansvar hon inte bett om.
om: {{id_lc}}_kvar = kvar och inte vet du {{id_lc}}_orsak
tid: 60
sätt: {{id_lc}}_beslut = agare
bedöm: F4.H3 delvis: Ägare och datum är rätt grepp, men du vet inte varför det glidit. Om orsaken är en annan än du tror, glider det igen.
logg: Du lät någon på plats äga förbättringen, med ett datum för uppföljning.
nästa: {{id}}.slut

### val agare_borta: {{val_agare}}
detalj: En timme att sätta upp, och någon annan får ett ansvar hon inte bett om.
om: {{id_lc}}_kvar = borta
tid: 60
sätt: {{id_lc}}_beslut = agare
bedöm: F4.H3 delvis: Ägarskapet är tydligt, men orsaken till förbättringen finns inte längre. Nu lägger någon tid varje vecka på något som inte behövs.
logg: Du lät någon på plats äga förbättringen, med ett datum för uppföljning.
nästa: {{id}}.slut

### val avveckla: {{val_avveckla}}
detalj: Ärligt om läget, men någon har lagt år på det här, och det kan kännas som att ni ger upp.
om: {{id_lc}}_kvar = borta och vet du {{id_lc}}_orsak
tid: 30
sätt: {{id_lc}}_beslut = avveckla
bedöm: F4.H3 visat: Orsaken finns inte längre. Att avveckla på riktigt, säga det till alla och bestämma när ni kollar att problemet inte kommit tillbaka är också ägarskap.
logg: Du avvecklade förbättringen och bestämde när ni kollar att problemet inte kommit tillbaka.
nästa: {{id}}.slut

### val avveckla_ovetande: {{val_avveckla}}
detalj: Ärligt om läget, men någon har lagt år på det här, och det kan kännas som att ni ger upp.
om: {{id_lc}}_kvar = borta och inte vet du {{id_lc}}_orsak
tid: 30
sätt: {{id_lc}}_beslut = avveckla
bedöm: F4.H3 delvis: Det blev rätt, men du visste inte att orsaken försvunnit. Hade den funnits kvar hade du tagit bort något som behövdes.
logg: Du avvecklade förbättringen och bestämde när ni kollar att problemet inte kommit tillbaka.
nästa: {{id}}.slut

### val avveckla_kvar: {{val_avveckla}}
detalj: Ärligt om läget, men någon har lagt år på det här, och det kan kännas som att ni ger upp.
om: {{id_lc}}_kvar = kvar
tid: 30
sätt: {{id_lc}}_beslut = avveckla
bedöm: F4.H3 ej: Det slutade användas av skäl som går att åtgärda, och orsaken finns kvar. Att avveckla tar bort det som fungerade.
logg: Du avvecklade förbättringen och bestämde när ni kollar att problemet inte kommit tillbaka.
nästa: {{id}}.slut

### val sjalv: {{val_sjalv}}
detalj: Du vet att det blir gjort, och ingen annan behöver belastas. Det blir ditt, varje vecka.
tid: 20
sätt: {{id_lc}}_beslut = sjalv
bedöm: F4.H3 delvis: Det finns någon som håller i det, men det är du, och du finns inte där det görs.
logg: Du tog ansvaret själv.
nästa: {{id}}.slut

## {{id}}.slut: {{scen4}}
läge: prov
kort: kalla_halla, jamforelse_skarpa_justera

[om {{id_lc}}_beslut = agare] {{utfall_agare}}

[om {{id_lc}}_beslut = avveckla] {{utfall_avveckla}}

[om {{id_lc}}_beslut = sjalv] {{utfall_sjalv}}

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

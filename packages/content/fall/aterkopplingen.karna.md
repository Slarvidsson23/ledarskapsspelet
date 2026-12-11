---
fall: {{id}}
titel: {{titel}}
arena: {{arena}}
ansvar: {{ansvar}}
erbjudande: prov
etikett: Steg B, prov: {{titel}}
färdighet: F9
kriterier: E1, E2, E3, E4
kärna: aterkopplingen
uppdrag: {{uppdrag}}
---

// Kärna i variantbanken för F9 (steg B): en kollegas handling får följder för andra, och det finns ett öppet och
// ett enskilt sätt att ta upp det. Det lockande är att säga det inför andra, eller om personen (post T01, 29).

## person {{a}}
namn: {{a_namn}}
roll: {{a_roll}}
mandat: {{a_mandat}}

## fakta
{{id_lc}}_orsak: {{orsak_fakta}}
{{id_lc}}_dok: Underlag: {{dok}}

## {{id}}.start: {{scen1}}
läge: prov
klocka: {{klocka_start}}
nytt fall: ja
underlag: {{id_lc}}_dok

{{intro}}

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val oppet: {{val_oppet}}
detalj: Det är så det brukar gå till, och alla vet ändå.
tid: 2
sätt: {{id_lc}}_forum = oppet
bedöm: F9.E4 ej: Det gäller en kollega, och hen har inte fått säga något än. Inför andra blir det en sak om hens ansikte.
logg: Du tog upp det inför andra.
nästa: {{id}}.orden

### val via: {{val_via}}
detalj: Det är någon annans ansvar, och du slipper. Kollegan får det i andra hand.
tid: 2
sätt: {{id_lc}}_forum = via
bedöm: F9.E4 delvis: Den du går till kan behöva veta, men det gäller er, och du har inte pratat med kollegan själv.
logg: Du bad någon annan ta det.
nästa: {{id}}.orden

### val enskilt: {{val_enskilt}}
detalj: Det dröjer, och ingen annan får veta något i dag.
tid: 15
sätt: {{id_lc}}_forum = enskilt
bedöm: F9.E4 visat: Det gäller er, och kollegan har inte fått säga något. Ett samtal utan publik gör att hen kan svara ärligt. Andra kan få veta sedan, om det behövs.
logg: Du tog det enskilt.
nästa: {{id}}.orden

## {{id}}.orden: {{scen2}}
läge: prov
klocka: {{klocka_orden}}

[om {{id_lc}}_forum = oppet] {{orden_oppet}}

[om {{id_lc}}_forum = via] {{orden_via}}

[om {{id_lc}}_forum = enskilt] {{orden_enskilt}}

{{a}}: {{a_replik}}

### val person: {{val_person}}
detalj: Vänligt inslaget och kort. Men det handlar om vem hen är.
tid: 2
bedöm: F9.E1 ej: Det är ett omdöme om personen, inte en beskrivning av vad hen gjorde. Det ger något att försvara.
bedöm: F9.E2 ej: Du sa inte vad det leder till, så hen vet inte varför det spelar roll.
logg: Du sa något om hur kollegan är.
nästa: {{id}}.svaret

### val vag: {{val_vag}}
detalj: Mjukt. Hen vet inte vad du syftar på.
tid: 2
bedöm: F9.E1 delvis: Du sa inget om personen, men beskrev inte heller vad som hände.
bedöm: F9.E2 delvis: Följden är så vag att den inte säger för vem eller hur.
logg: Du sa det vagt.
nästa: {{id}}.svaret

### val konkret: {{val_konkret}}
detalj: Exakt, och det kan låta som att du har fört bok.
tid: 2
bedöm: F9.E1 visat: Du beskrev vad som hände, utan att säga något om vem hen är.
bedöm: F9.E2 visat: Du sa vad det leder till och för vem.
logg: Du beskrev vad som hänt och vad det ledde till.
nästa: {{id}}.svaret

## {{id}}.svaret: {{scen3}}
läge: prov
klocka: {{klocka_svaret}}

{{svaret_intro}}

{{a}}: {{a_svar}}

### val dom: {{val_dom}}
detalj: Tydligt, och det löser problemet om det går. Hen har inte fått säga om det går.
tid: 1
bedöm: F9.E3 ej: Du gav en dom eller lösning utan att fråga efter hens bild av vad som går.
logg: Du sa vad hen ska göra.
nästa: {{id}}.slut

### val slapp: {{val_slapp}}
detalj: Det lättar för er båda. Det som ledde till det finns kvar.
tid: 1
bedöm: F9.E3 ej: Du lyssnade, men sa inte vad som behöver bli annorlunda.
logg: Du släppte saken.
nästa: {{id}}.slut

### val fraga: {{val_fraga}}
detalj: Fem minuter till, och svaret kan kosta dig tid.
tid: 5
lär: du: {{id_lc}}_orsak
sätt: {{id_lc}}_plan
bedöm: F9.E3 visat: Du sa vad som behöver ändras och frågade efter hens bild av vad som går. Hen kunde föreslå något själv.
logg: Du sa vad du behöver och frågade vad som skulle hjälpa.
nästa: {{id}}.slut

## {{id}}.slut: {{scen_slut}}
läge: prov
klocka: {{klocka_slut}}
kort: kalla_aterkoppling, jamforelse_oppet_enskilt

[om {{id_lc}}_plan] {{utfall_bra}}

[om inte {{id_lc}}_plan] {{utfall_annat}}

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

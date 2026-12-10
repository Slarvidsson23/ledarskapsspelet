---
fall: {{id}}
titel: {{titel}}
arena: {{arena}}
ansvar: {{ansvar}}
erbjudande: prov
etikett: Steg A, prov: {{titel}}
färdighet: F5
kriterier: O1, O2, O3
kärna: se-vad
uppdrag: {{uppdrag}}
---

// Kärna i variantbanken för F5 (steg A): någon har inte gjort det hen brukar, och den som beslutar vill ha en
// förklaring. Det lockande är att läsa beteendet som ett motiv (post 37). Prövar iakttagelse, fler förklaringar
// och att uppdatera bilden på samma villkor i varje variant.

## person {{a}}
namn: {{a_namn}}
roll: {{a_roll}}
mandat: {{a_mandat}}

## person {{b}}
namn: {{b_namn}}
roll: {{b_roll}}
mandat: {{b_mandat}}

## fakta
{{id_lc}}_orsak: {{orsak_fakta}}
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

### val motiv: {{val_motiv}}
detalj: Två minuter. Det är ärligt och stämmer med hur det har känts. Den som läser det tar det som ditt omdöme.
tid: 2
sätt: {{id_lc}}_bild = motiv
bedöm: F5.O1 ej: Det du såg var vad som hände och inte hände. Motivet lade du till, och den som ska besluta bär det vidare.
logg: Du gav en förklaring med ett motiv.
nästa: {{id}}.kolla

### val vanlig: {{val_vanlig}}
detalj: Två minuter. Det skyddar mot ett förhastat beslut. Det är en gissning om varför, och den är vänlig.
tid: 2
sätt: {{id_lc}}_bild = vanlig
bedöm: F5.O1 delvis: Du varnar för att döma, men lägger själv till en förklaring som ingen vet något om. Också en vänlig gissning styr hur andra läser det som hänt.
logg: Du gav en vänlig förklaring.
nästa: {{id}}.kolla

### val iakttagelse: {{val_iakttagelse}}
detalj: Två minuter. Det låter kallt, och den som frågade ville ha ett besked, inte en lista.
tid: 2
sätt: {{id_lc}}_bild = oppen
bedöm: F5.O1 visat: Du beskrev det som faktiskt hänt och sa vad ni inte vet. Det lämnar plats för fler förklaringar, för både dig och den som beslutar.
logg: Du beskrev vad som hänt och vad ni inte vet.
nästa: {{id}}.kolla

## {{id}}.kolla: {{scen2}}
läge: prov
klocka: {{klocka_kolla}}

{{kolla_text}}

### val forsta: {{val_forsta}}
detalj: Ingen tid, och det löser det praktiska. Någon annan kan ta över.
tid: 0
bedöm: F5.O2 ej: Du godtog den första förklaringen utan att pröva någon annan. Det fanns saker att kontrollera.
logg: Du gick med på den första förklaringen.
nästa: {{id}}.nytt

### val varfor: {{val_varfor}}
detalj: Fem minuter, om hen svarar. Frågan har redan bestämt vad som hände.
tid: 5
bedöm: F5.O2 delvis: Du söker en annan förklaring, men frågan lägger skulden innan hen hunnit säga något. Den som får en sådan fråga försvarar sig hellre än berättar.
logg: Du frågade varför hen svek.
nästa: {{id}}.nytt

### val kolla: {{val_kolla}}
detalj: Tjugo minuter som du hade tänkt lägga på annat. Det kan se ut som att du letar ursäkter åt hen.
tid: 20
lär: du: {{id_lc}}_orsak
bedöm: F5.O2 visat: Du prövade fler förklaringar än den som låg närmast och kontrollerade det som gick att kontrollera. Det du hittade hade inte kommit fram i någon tolkning av hens humör.
logg: Du kontrollerade det som gick att kontrollera.
nästa: {{id}}.nytt

## {{id}}.nytt: {{scen3}}
läge: prov
klocka: {{klocka_nytt}}

[om vet du {{id_lc}}_orsak] tanke: {{tanke_orsak}}

{{nytt_text}}

{{b}}: {{b_replik2}}

### val halla: {{val_halla}}
detalj: Det stämmer delvis, och det är lättare att inte gå emot den som beslutar.
tid: 0
bedöm: F5.O3 ej: Den nya uppgiften ändrar vad som hände. Du höll fast vid den del av den första bilden som nu är det minsta i saken.
logg: Du höll fast vid den första bilden.
nästa: {{id}}.slut

### val slapp: {{val_slapp}}
detalj: Det skonar alla. Det som gjorde att det hände finns kvar.
tid: 0
bedöm: F5.O3 delvis: Du ändrade bilden av personen, men lade ner frågan i stället för att se vad den nya uppgiften säger om hur ni arbetar.
logg: Du föreslog att ni släpper saken.
nästa: {{id}}.slut

### val ny_bild: {{val_ny}}
detalj: Fem minuter. Har du sagt något annat tidigare får du ta tillbaka det, inför den som beslutar.
tid: 5
sätt: {{id_lc}}_bra
bedöm: F5.O3 visat: Du ändrade din bedömning när en ny uppgift kom, och sa det där beslutet fattas. Den första bilden fick inte avgöra vad den nya uppgiften betydde.
logg: Du sa vad som var nytt och vad det betyder.
nästa: {{id}}.slut

## {{id}}.slut: {{scen_slut}}
läge: prov
klocka: {{klocka_slut}}
kort: kalla_attribution, jamforelse_person_lage

[om {{id_lc}}_bra] {{utfall_bra}}

[om inte {{id_lc}}_bra] {{utfall_annat}}

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

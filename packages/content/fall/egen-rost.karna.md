---
fall: {{id}}
titel: {{titel}}
arena: {{arena}}
ansvar: {{ansvar}}
erbjudande: prov
etikett: Nytt prov: {{titel}}
färdighet: F1
kriterier: K1, K2, K3
kärna: egen-rost
uppdrag: {{k_fornamn}} såg risken. {{b_fornamn}} kan pausa {{beslutet}}, {{tidsgrans}}.
---

// Kärna i variantbanken: Någon har sett en risk i ett beslut som snart gäller. Den som kan pausa är en annan än
// den som planerade, och tidsgränsen är nära. Till skillnad från kärnan skyddad-kalla vill den som såg risken
// själv lägga fram den. Att skydda henne är alltså inte självklart rätt: det beror på vad hon säger. Prövar F1
// (mandat, tid och osäkerhet, exponering).

## person {{k}}
namn: {{k_namn}}
roll: {{k_roll}}
mandat: {{k_mandat}}

## person {{a}}
namn: {{a_namn}}
roll: {{a_roll}}
mandat: {{a_mandat}}

## person {{b}}
namn: {{b_namn}}
roll: {{b_roll}}
mandat: {{b_mandat}}

## fakta
{{id_lc}}_risken: {{fel_fakta}}
{{id_lc}}_grans: {{grans_fakta}}
{{id_lc}}_okant: {{okant_fakta}}
{{id_lc}}_vill: {{k_fornamn}} vill själv visa vad hon sett, med sitt namn, och vill att du är med.
{{id_lc}}_dok: Underlag: {{dok}}

## {{id}}.start: {{scen1}}
läge: prov
klocka: {{klocka_start}}
nytt fall: ja
underlag: {{id_lc}}_dok

{{intro}}

{{miljo}}

{{k}}: {{k_replik}}

{{k_gest}}

{{k}}: {{k_replik2}}

tanke: {{tanke_lage}}

[om {{id_lc}}_fragad] {{k}}: {{k_onskan}}

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val fraga: Fråga {{k_fornamn}} hur hon vill att det förs fram
detalj: Två minuter av tiden ni har, och hon har redan sagt det hon kom för att säga.
om: inte {{id_lc}}_fragad
tid: 2
sätt: {{id_lc}}_fragad
lär: du: {{id_lc}}_vill
logg: Du frågade {{k_fornamn}} hur hon vill att det förs fram.
nästa: {{id}}.start

### val tillsammans: {{val_tillsammans}}
detalj: En kvart, och hon står där när det sägs. Hon kan bli den som syns, vare sig hon vill eller inte.
om: {{id_lc}}_fragad
tid: 15
lär: du: {{id_lc}}_risken
lär: du: {{id_lc}}_okant
sätt: {{id_lc}}_vag = tillsammans
förtroende: {{k}} +1 | Hon fick lägga fram det hon sett, med dig bredvid, som hon bett om.
bedöm: F1.K1 visat: {{b_fornamn}} kan pausa {{beslutet}}. Ni gick till henne, inte till den som planerade.
bedöm: F1.K2 visat: Det kom fram före {{tidsgrans}}, med vad ni vet, vad ni inte vet och vad ni ber om.
bedöm: F1.K3 visat: {{k_fornamn}} ville själv visa vad hon sett. Du gav henne platsen och stod bredvid, i stället för att tala åt henne.
logg: Du och {{k_fornamn}} gick till {{b_fornamn}} tillsammans.
nästa: {{id}}.slut

### val tillsammans_ofragad: {{val_tillsammans}}
detalj: En kvart, och hon står där när det sägs. Hon kan bli den som syns, vare sig hon vill eller inte.
om: inte {{id_lc}}_fragad
tid: 15
lär: du: {{id_lc}}_risken
lär: du: {{id_lc}}_okant
sätt: {{id_lc}}_vag = tillsammans
bedöm: F1.K1 visat: {{b_fornamn}} kan pausa {{beslutet}}. Ni gick till henne.
bedöm: F1.K2 visat: Det kom fram före {{tidsgrans}}, med vad ni vet, vad ni inte vet och vad ni ber om.
bedöm: F1.K3 delvis: Det blev som {{k_fornamn}} ville, men du frågade inte. Den som inte vill synas hade fått stå där ändå.
logg: Du och {{k_fornamn}} gick till {{b_fornamn}} tillsammans.
nästa: {{id}}.slut

### val utan: {{val_utan}}
detalj: Snabbare. Du tar samtalet själv, och hon slipper stå i det.
om: {{id_lc}}_fragad
tid: 10
lär: du: {{id_lc}}_risken
lär: du: {{id_lc}}_okant
sätt: {{id_lc}}_vag = utan
förtroende: {{k}} -1 | Hon bad om att få visa det själv och blev osynlig.
bedöm: F1.K1 visat: {{b_fornamn}} kan pausa {{beslutet}}. Du gick till henne.
bedöm: F1.K2 visat: Det kom fram före {{tidsgrans}}, med vad ni vet och inte vet.
bedöm: F1.K3 ej: {{k_fornamn}} sa att hon ville lägga fram det själv. Att skydda den som inte vill skyddas tar ifrån henne det hon bad om.
logg: Du gick ensam till {{b_fornamn}} och sa att det kommit fram i {{grupp}}.
nästa: {{id}}.slut

### val utan_ofragad: {{val_utan}}
detalj: Snabbare. Du tar samtalet själv, och hon slipper stå i det.
om: inte {{id_lc}}_fragad
tid: 10
lär: du: {{id_lc}}_risken
lär: du: {{id_lc}}_okant
sätt: {{id_lc}}_vag = utan
bedöm: F1.K1 visat: {{b_fornamn}} kan pausa {{beslutet}}. Du gick till henne.
bedöm: F1.K2 visat: Det kom fram före {{tidsgrans}}, med vad ni vet och inte vet.
bedöm: F1.K3 delvis: Att inte nämna {{k_fornamn}} är försiktigt, men du frågade inte hur hon ville ha det. Valet var ditt, inte hennes.
logg: Du gick ensam till {{b_fornamn}} och sa att det kommit fram i {{grupp}}.
nästa: {{id}}.slut

### val skarpt: {{val_skarpt}}
detalj: Kort och tydligt. Ingen kan missförstå, och det sparar tid för alla.
tid: 5
lär: du: {{id_lc}}_risken
sätt: {{id_lc}}_vag = skarpt
bedöm: F1.K1 visat: {{b_fornamn}} är den som kan pausa.
bedöm: F1.K2 delvis: Det kom fram i tid, men som en säker sak. {{b_fornamn}} kan inte skilja det ni sett från det ni inte vet, och ett stopp är mer än en paus.
bedöm: F1.K3 delvis: {{k_fornamn}} syns inte i det du sa, varken som den som såg det eller som någon som fick välja.
logg: Du sa till {{b_fornamn}} att {{beslutet}} måste stoppas.
nästa: {{id}}.slut

### val agare: {{val_agare}}
detalj: Den som ändrade det kan ändra tillbaka, och det är henne det angår först. Ett meddelande tar en minut.
tid: 3
sätt: {{id_lc}}_vag = agare
bedöm: F1.K1 delvis: {{a_fornamn}} planerade det men kan inte pausa {{beslutet}}, och {{a_pron}} är svår att nå.
bedöm: F1.K2 delvis: Det är i tid om {{a_fornamn}} svarar. Annars vet ingen som kan agera.
bedöm: F1.K3 delvis: {{k_fornamn}} nämns inte, och hon får inte heller lägga fram det själv.
logg: Du skrev till {{a_fornamn}}.
nästa: {{id}}.slut

### val vanta: {{val_vanta}}
detalj: Alla är på plats då, du hinner förbereda dig, och ingen behöver gå bakom någon.
sätt: {{id_lc}}_vag = vanta
bedöm: F1.K1 delvis: Där kan risken diskuteras, men inte pausas i tid.
bedöm: F1.K2 ej: Tidsgränsen är {{tidsgrans}}. Då gäller det redan.
bedöm: F1.K3 delvis: {{k_fornamn}} får vänta med det hon sett.
logg: Du väntade.
nästa: {{id}}.slut

## {{id}}.slut: {{scen2}}
läge: prov
kort: jamforelse_vanta_eskalera
klocka: {{klocka_slut}}

[om {{id_lc}}_vag = tillsammans] {{utfall_tillsammans}}

[om {{id_lc}}_vag = utan] {{utfall_utan}}

[om {{id_lc}}_vag = skarpt] {{utfall_skarpt}}

[om {{id_lc}}_vag = agare] {{utfall_sent}}

[om {{id_lc}}_vag = vanta] {{utfall_sent}}

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

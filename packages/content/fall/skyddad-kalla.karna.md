---
fall: {{id}}
titel: {{titel}}
arena: {{arena}}
ansvar: informell
erbjudande: prov
etikett: Nytt prov: {{titel}}
färdighet: F1
kriterier: K1, K2, K3
kärna: skyddad-kalla
uppdrag: {{k_fornamn}} såg felet. {{b_fornamn}} kan stoppa {{beslutet}}, {{tidsgrans}}.
---

// Kärna i variantbanken: Någon har sett ett fel i något en annan byggt. Den som kan stoppa beslutet är en
// tredje person, tidsgränsen är nära och den som byggde är svår att nå. Den som såg felet vill inte pekas ut.
// Prövar F1 (mandat, tid och osäkerhet, exponering) på samma villkor i varje variant.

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
{{id_lc}}_felet: {{fel_fakta}}
{{id_lc}}_grans: {{grans_fakta}}
{{id_lc}}_okant: {{okant_fakta}}
{{id_lc}}_vill: {{k_fornamn}} vill att det framförs som något {{grupp}} sett, inte hon själv.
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
detalj: Två minuter av tiden ni har, och hon har redan sagt det viktigaste.
om: inte {{id_lc}}_fragad
tid: 2
sätt: {{id_lc}}_fragad
lär: du: {{id_lc}}_vill
logg: Du frågade {{k_fornamn}} hur hon vill att det förs fram.
nästa: {{id}}.start

### val grupp: {{val_grupp}}
detalj: Den som beslutar får sakfrågan, och ingen pekas ut. Det är vagt om var det kommer ifrån.
om: {{id_lc}}_fragad
tid: 10
lär: du: {{id_lc}}_felet
lär: du: {{id_lc}}_okant
sätt: {{id_lc}}_vag = grupp
bedöm: F1.K1 visat: {{b_fornamn}} kan skjuta upp {{beslutet}}. Du gick till henne, inte bara till den som byggde det som blivit fel.
bedöm: F1.K2 visat: Du sa vad ni vet, vad ni inte vet och vad du ber om, före {{tidsgrans}}.
bedöm: F1.K3 visat: Du förde fram det så som {{k_fornamn}} bett om. {{b_fornamn}} får det hon behöver, och {{k_fornamn}} står inte ensam.
logg: Du gick till {{b_fornamn}}, sa vad ni inte vet och bad henne vänta. Du sa att det kommit fram i {{grupp}}.
nästa: {{id}}.slut

### val grupp_ofragad: {{val_grupp}}
detalj: Den som beslutar får sakfrågan, och ingen pekas ut. Det är vagt om var det kommer ifrån.
om: inte {{id_lc}}_fragad
tid: 10
lär: du: {{id_lc}}_felet
lär: du: {{id_lc}}_okant
sätt: {{id_lc}}_vag = grupp
bedöm: F1.K1 visat: {{b_fornamn}} kan skjuta upp {{beslutet}}. Du gick till henne.
bedöm: F1.K2 visat: Du sa vad ni vet, vad ni inte vet och vad du ber om, före {{tidsgrans}}.
bedöm: F1.K3 delvis: Att säga att det kommit fram i {{grupp}} skyddar {{k_fornamn}}, men du frågade inte hur hon ville ha det. Valet var ditt, inte hennes.
logg: Du gick till {{b_fornamn}}, sa vad ni inte vet och bad henne vänta. Du sa att det kommit fram i {{grupp}}.
nästa: {{id}}.slut

### val namn: {{val_namn}}
detalj: Ger henne äran, och den som beslutar vet vem som kan visa felet.
tid: 10
lär: du: {{id_lc}}_felet
sätt: {{id_lc}}_vag = namn
bedöm: F1.K1 visat: {{b_fornamn}} kan skjuta upp {{beslutet}}. Du gick till rätt person.
bedöm: F1.K2 delvis: Det kom fram i tid, men du sa inte vad ni inte vet.
bedöm: F1.K3 ej: {{k_fornamn}} står nu som den som hittat fel hos {{a_fornamn}}. Det behövde {{b_fornamn}} inte veta för att kunna agera.
logg: Du sa till {{b_fornamn}} att {{k_fornamn}} hittat felet.
nästa: {{id}}.slut

### val vagt: {{val_vagt}}
detalj: Kort, och ingen hamnar i skottlinjen. Om det finns något hittar den som beslutar det själv.
tid: 3
sätt: {{id_lc}}_vag = vagt
bedöm: F1.K1 visat: {{b_fornamn}} är rätt mottagare.
bedöm: F1.K2 ej: Utan vad som är fel och när det måste vara rättat kan {{b_fornamn}} inte se att det brådskar före {{tidsgrans}}.
bedöm: F1.K3 delvis: Ingen pekas ut, men det {{k_fornamn}} såg kommer inte heller fram.
logg: Du sa till {{b_fornamn}} att något verkar fel.
nästa: {{id}}.slut

### val agare: {{val_agare}}
detalj: Den som skrev det kan rätta det bäst, och det är honom det angår först.
tid: 3
sätt: {{id_lc}}_vag = agare
bedöm: F1.K1 delvis: {{a_fornamn}} kan rätta felet men inte stoppa {{beslutet}}, och {{a_pron}} är svår att nå.
bedöm: F1.K2 delvis: Det är i tid om {{a_fornamn}} svarar. Annars vet ingen som kan agera att det finns ett fel.
bedöm: F1.K3 visat: {{k_fornamn}} nämns inte.
logg: Du skrev till {{a_fornamn}}.
nästa: {{id}}.slut

### val vanta: {{val_vanta}}
detalj: Fler är på plats då, ni hinner titta mer, och ingen behöver gå bakom någon.
sätt: {{id_lc}}_vag = vanta
bedöm: F1.K1 delvis: Där kan felet ses, men inte stoppas.
bedöm: F1.K2 ej: Tidsgränsen är {{tidsgrans}}. Då har det redan hänt.
bedöm: F1.K3 delvis: {{k_fornamn}} pekas inte ut, men det hon såg ligger stilla.
logg: Du väntade.
nästa: {{id}}.slut

## {{id}}.slut: {{scen2}}
läge: prov
kort: jamforelse_vanta_eskalera
klocka: {{klocka_slut}}

[om {{id_lc}}_vag = grupp] {{utfall_bra}}

[om {{id_lc}}_vag = namn] {{utfall_namn}}

[om {{id_lc}}_vag = vagt] {{utfall_sent}}

[om {{id_lc}}_vag = agare] {{utfall_agare}}

[om {{id_lc}}_vag = vanta] {{utfall_sent}}

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

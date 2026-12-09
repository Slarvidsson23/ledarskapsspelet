---
fall: {{id}}
titel: {{titel}}
arena: {{arena}}
ansvar: {{ansvar}}
erbjudande: prov
etikett: Nytt prov: {{titel}}
färdighet: F3
kriterier: U1, U2, U3
kärna: fler-rapporter
uppdrag: {{uppdrag}}
---

// Kärna i variantbanken för F3, efter organisationsteorins invändning: fler rapporter kan betyda att fler vågar
// rapportera, inte att det händer mer. Den som vill skärpa rutinen har inte fel om det verkligen händer mer.
// Ett oberoende mått avgör, och spelaren får bara veta det om hon tar reda på det. Prövar mönster, förankring
// och hållbarhet.

## person {{b}}
namn: {{b_namn}}
roll: {{b_roll}}
mandat: {{b_mandat}}

## person {{a}}
namn: {{a_namn}}
roll: {{a_roll}}
mandat: {{a_mandat}}

## fakta
{{id_lc}}_okning: {{okning_fakta}}
{{id_lc}}_matt: {{matt_fakta}}
{{id_lc}}_varfor: {{varfor_fakta}}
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

### val matt: {{val_matt}}
detalj: En förmiddag som du egentligen inte har, och det kan se ut som att du ifrågasätter dem som rapporterar.
tid: 180
lär: du: {{id_lc}}_okning
lär: du: {{id_lc}}_matt
bedöm: F3.U1 visat: Du jämförde rapporterna med något som inte beror på hur många som rapporterar. Det är så man skiljer fler händelser från fler rapporter.
logg: Du jämförde rapporterna med {{matt_kort}}.
nästa: {{id}}.fraga

### val rapporter: {{val_rapporter}}
detalj: En timme. Du får en bild av vad som skrivs, men inte av vad som händer.
tid: 60
lär: du: {{id_lc}}_okning
bedöm: F3.U1 delvis: Du ser att rapporterna ökat och när. Men rapporterna säger inte om det händer mer eller om fler säger till.
logg: Du gick igenom rapporterna.
nästa: {{id}}.fraga

### val direkt: {{val_direkt}}
detalj: Tio minuter, och fler rapporter brukar betyda mer problem. Ett besked i dag lugnar.
tid: 10
bedöm: F3.U1 ej: Du utgick från att fler rapporter betyder fler händelser. Det kan vara tvärtom.
logg: Du började på ett förslag om skärpning direkt.
nästa: {{id}}.fraga

## {{id}}.fraga: De som rapporterar
läge: prov
klocka: {{klocka_fraga}}

[om vet du {{id_lc}}_matt] tanke: {{tanke_matt}}

{{a_fornamn}} {{a_lage}}

### val fraga: Fråga {{a_fornamn}} och två till som rapporterar varför de skriver oftare nu
detalj: En halvtimme och tre samtal. De kan tro att det är något fel med att de skriver.
tid: 30
lär: du: {{id_lc}}_varfor
bedöm: F3.U2 visat: Du frågade dem som använder rutinen innan något ändras. Det var de som visste vad som ändrats.
logg: Du frågade dem som rapporterar.
nästa: {{id}}.forslag

### val skicka: Skicka ut en enkät till alla om rapporteringen
detalj: Alla får säga något på samma villkor, anonymt. Svaren kommer om en vecka.
tid: 20
bedöm: F3.U2 delvis: Alla får svara, men en enkät om rapportering får ofta svar från dem som redan rapporterar, och ingen kan följa upp ett svar.
logg: Du skickade ut en enkät.
nästa: {{id}}.forslag

### val chef: Låt {{b_fornamn}} bestämma, hon har mandatet
detalj: Hon har mandatet och vill ha det klart, och det är hennes ansvar i slutändan.
tid: 5
bedöm: F3.U2 ej: {{b_fornamn}} kan besluta, men ingen av dem som ska följa rutinen har fått säga något.
logg: Du lät {{b_fornamn}} bestämma.
nästa: {{id}}.forslag

## {{id}}.forslag: Förslaget
läge: prov
klocka: {{klocka_forslag}}

[om vet du {{id_lc}}_varfor] {{a}}: {{a_replik}}

{{b_fornamn}} vill ha förslaget till {{forum}}.

### val behall: {{val_behall}}
detalj: Mer arbete varje månad, för dig och för dem som rapporterar, och ingen ser något resultat än.
om: vet du {{id_lc}}_matt
tid: 30
sätt: {{id_lc}}_beslut = behall
bedöm: F3.U3 visat: Rapporterna ökade men {{matt_kort}} gjorde det inte. Att behålla rutinen och svara dem som rapporterar gör att den fortsätter användas.
logg: Du föreslog att behålla rutinen och svara på varje rapport inom en vecka.
nästa: {{id}}.slut

### val behall_ovetande: {{val_behall}}
detalj: Mer arbete varje månad, för dig och för dem som rapporterar, och ingen ser något resultat än.
om: inte vet du {{id_lc}}_matt
tid: 30
sätt: {{id_lc}}_beslut = behall
bedöm: F3.U3 delvis: Förslaget blev rimligt, men du visste inte om det faktiskt händer mer. Hade det gjort det, hade du behållit något som inte räcker.
logg: Du föreslog att behålla rutinen och svara på varje rapport inom en vecka.
nästa: {{id}}.slut

### val skarp: {{val_skarp}}
detalj: Visar att ni tar det på allvar, och den som ser siffrorna blir lugn.
tid: 30
sätt: {{id_lc}}_beslut = skarp
bedöm: F3.U3 ej: En extra kontroll och ett krav på förklaring gör rapporten dyrare att skriva. Det som ökat är viljan att säga till, och den är det första som försvinner.
logg: Du föreslog en skärpt rutin med extra kontroll.
nästa: {{id}}.slut

### val minska: {{val_minska}}
detalj: Färre rapporter och mindre jobb för alla. Det har varit mycket i höst.
tid: 10
sätt: {{id_lc}}_beslut = minska
bedöm: F3.U3 ej: Färre rapporter betyder inte färre händelser. Att bara rapportera de allvarliga tar bort det som gör att man ser mönster i tid.
logg: Du föreslog att bara rapportera allvarliga händelser.
nästa: {{id}}.slut

## {{id}}.slut: {{scen3}}
läge: prov
kort: kalla_rutiner, jamforelse_snabbt_forankrat

[om {{id_lc}}_beslut = behall] {{utfall_behall}}

[om {{id_lc}}_beslut = skarp] {{utfall_skarp}}

[om {{id_lc}}_beslut = minska] {{utfall_minska}}

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

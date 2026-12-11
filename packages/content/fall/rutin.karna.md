---
fall: {{id}}
titel: {{titel}}
arena: {{arena}}
ansvar: {{ansvar}}
erbjudande: prov
etikett: Nytt prov: {{titel}}
färdighet: F3
kriterier: U1, U2, U3
kärna: rutin
uppdrag: {{uppdrag}}
---

// Kärna i variantbanken för F3: Ett problem återkommer vid samma tillfälle. De som ska använda en ny rutin är
// aldrig med där rutiner brukar bestämmas. En person med mandat vill ha ett förslag. Prövar mönster,
// förankring och hållbarhet. Varianterna skiljer sig i en sak som avgör: om problemet kan hända igen innan
// forumet där rutinen beslutas. Gör det inte det är den förankrade rutinen proportionerlig; finns risken redan i
// morgon behövs en tillfällig åtgärd först (vridning, avgör och nivåerna för U3 kommer från varianten).

## person {{b}}
namn: {{b_namn}}
roll: {{b_roll}}
mandat: {{b_mandat}}

## person {{a}}
namn: {{a_namn}}
roll: {{a_roll}}
mandat: {{a_mandat}}

## fakta
{{id_lc}}_monster: {{monster_fakta}}
{{id_lc}}_franvaro: {{franvaro_fakta}}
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

### val monster: {{val_monster}}
detalj: {{kostnad_monster}} Den tiden tas från något annat, och ingen har bett dig om det.
tid: 120
lär: du: {{id_lc}}_monster
bedöm: F3.U1 visat: Du undersökte om det hänt förut och hittade mönstret. Det är mönstret, inte det senaste fallet, som rutinen ska ändra.
logg: Du undersökte om det hänt förut.
nästa: {{id}}.forslag

### val senaste: {{val_senaste}}
detalj: Tio minuter. Den som var där vet bäst, och det är bättre att fråga medan hon minns.
tid: 10
bedöm: F3.U1 delvis: Du får veta vad som hände senast, men inte om det har hänt förut eller när.
logg: Du frågade om det senaste tillfället.
nästa: {{id}}.forslag

### val lapp: {{val_lapp}}
detalj: Fem minuter, och alla ser redan i dag att det tas på allvar.
tid: 5
bedöm: F3.U1 ej: Påminnelsen svarar på det senaste fallet. Den säger inget om varför det händer, och därför inte om den hjälper.
logg: Du satte upp en påminnelse.
nästa: {{id}}.forslag

## {{id}}.forslag: Förslaget
läge: prov
avgör: {{avgor}}
klocka: {{klocka_forslag}}

[om vet du {{id_lc}}_monster] tanke: {{tanke_monster}}

{{forslag_text}}

{{vridning}}

{{b_fornamn}} vill ha förslaget till {{forum}}.

### val med: {{val_med}}
detalj: {{kostnad_med}} Förslaget blir klart senare än det annars hade blivit.
tid: 30
lär: du: {{id_lc}}_franvaro
sätt: {{id_lc}}_bra
bedöm: F3.U2 visat: De som ska använda rutinen formade den, på en tid när de kunde vara med, och {{b_fornamn}} såg den innan beslutet.
bedöm: F3.U3 {{niva_med_u3}}: {{varfor_med_u3}}
logg: Du tog fram förslaget med {{grupp}} och visade {{b_fornamn}}.
nästa: {{id}}.slut

### val tillfallig: {{val_tillfallig}}
detalj: {{kostnad_tillfallig}} Den riktiga rutinen blir klar senare, och någon måste komma ihåg att ta bort det tillfälliga.
tid: 20
sätt: {{id_lc}}_bra
sätt: {{id_lc}}_tillfallig
bedöm: F3.U2 visat: De som ska använda rutinen formar den, och {{b_fornamn}}, som har mandatet, beslutar om det tillfälliga.
bedöm: F3.U3 {{niva_tillfallig_u3}}: {{varfor_tillfallig_u3}}
logg: Du ordnade en tillfällig lösning och tog fram rutinen med {{grupp}} efteråt.
nästa: {{id}}.slut

### val forum: Lägg fram ett förslag på {{forum}} och låt alla tycka till där
detalj: Inget extra arbete, och alla får chansen att påverka i samma rum.
tid: 10
bedöm: F3.U2 delvis: Alla som är där kan tycka till, men {{grupp}} är aldrig med på {{forum}}. De som ska använda rutinen är inte med.
bedöm: F3.U3 delvis: Förslaget kan bli bra, men det finns ingen bestämd uppföljning.
logg: Du lade fram förslaget på {{forum}}.
nästa: {{id}}.slut

### val tung: {{val_tung}}
detalj: {{kostnad_tung}} Den täcker allt som kan gå fel och klarar en granskning.
tid: 60
bedöm: F3.U2 ej: {{b_fornamn}} kan besluta, men ingen av {{grupp}} har varit med, och det är de som ska följa rutinen.
bedöm: F3.U3 ej: Rutinen är för tung för det enda tillfälle där problemet uppstår, och det finns ingen uppföljning.
logg: Du skrev en utförlig rutin och bad {{b_fornamn}} besluta den.
nästa: {{id}}.slut

## {{id}}.slut: {{scen3}}
läge: prov
kort: kalla_rutiner, jamforelse_snabbt_forankrat

[om {{id_lc}}_tillfallig] {{utfall_tillfallig}}

[om {{id_lc}}_bra och inte {{id_lc}}_tillfallig] {{utfall_bra}}

[om inte {{id_lc}}_bra] {{utfall_annat}}

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

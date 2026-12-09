---
fall: {{id}}
titel: {{titel}}
arena: {{arena}}
ansvar: {{ansvar}}
erbjudande: prov
etikett: Nytt prov: {{titel}}
färdighet: F2
kriterier: R1, R2, R3
kärna: brutet-lofte
uppdrag: {{uppdrag}}
---

// Kärna i variantbanken: Du lovade ett besked till en viss tid och hörde inte av dig. Två försvarbara vägar att
// reparera: ett besked på fast tid, även när svaret är ”inte klart än”, eller en direkt väg till den som vet.
// Det personen berättar om vad hon behövde avgör vilken som hjälper mest. Prövar F2 (ansvar, lyssna, hålla) på
// samma villkor i varje variant.

## person {{p}}
namn: {{p_namn}}
roll: {{p_roll}}
mandat: {{p_mandat}}

## fakta
{{id_lc}}_lofte: {{lofte_fakta}}
{{id_lc}}_behov: {{behov_fakta}}
{{id_lc}}_dok: Underlag: {{dok}}

## {{id}}.start: {{scen1}}
läge: prov
klocka: {{klocka_start}}
nytt fall: ja
underlag: {{id_lc}}_dok

{{intro}}

{{miljo}}

{{p}}: {{p_oppning}}

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val namnge: {{val_namnge}}
detalj: Obekvämt, och det blir du som sätter ord på det innan hon har sagt något. Det kan låta som en bekännelse hon inte bett om.
lär: du: {{id_lc}}_lofte
förtroende: {{p}} +1 | Hon fick höra vad du lovade och att du inte höll det, utan bortförklaring. | 60
bedöm: F2.R1 visat: Du sa vad du lovade, när, och att du inte höll det, utan att förklara bort det.
logg: Du sa till {{p_fornamn}} vad du lovade och att du inte höll det.
nästa: {{id}}.lyssna

### val miss: {{val_miss}}
detalj: Ett erkännande utan att älta, så att ni kan gå vidare till det som behöver lösas.
lär: du: {{id_lc}}_lofte
bedöm: F2.R1 delvis: Du tar upp det, men säger inte vad du lovade eller att du inte höll det. {{p_fornamn}} får själv fylla i.
logg: Du sa att det blev rörigt.
nästa: {{id}}.lyssna

### val forklara: {{val_forklara}}
detalj: Skälen är sanna, och utan dem kan det se ut som att du inte brydde dig.
lär: du: {{id_lc}}_lofte
förtroende: {{p}} -1 | Hon fick höra varför, men inte att du såg vad det kostade henne. | 60
bedöm: F2.R1 ej: Skälet kan vara sant, men det används för att slippa ansvaret. {{p_fornamn}} får försvara sig mot omständigheterna i stället för att bli lyssnad på.
logg: Du förklarade varför du inte hann.
nästa: {{id}}.lyssna

### val gottgor: Börja med att erbjuda något som gör det bättre nu
detalj: Konkret, och hon får något i handen direkt i stället för ord.
lär: du: {{id_lc}}_lofte
bedöm: F2.R1 ej: Erbjudandet kan vara generöst, men det kommer före det du lovade och inte höll. {{p_fornamn}} får ta ställning till ett förslag innan någon har sagt vad som hände.
logg: Du började med att erbjuda något som kunde göra det bättre.
nästa: {{id}}.lyssna

## {{id}}.lyssna: Vad väntan kostade
läge: prov

{{tystnad}}

### val fraga: Fråga vad väntan ledde till för henne, och vänta på svaret
detalj: Hon kan bli arg, och du har inget svar att ge på det hon säger. Det tar den tid det tar.
tid: 5
lär: du: {{id_lc}}_behov
bedöm: F2.R2 visat: Du frågade efter följden och lät henne svara. Det var då hon sa vad hon egentligen behövde.
logg: Du frågade {{p_fornamn}} vad väntan ledde till.
nästa: {{id}}.forslag

### val lova: Säg att det inte ska hända igen
detalj: Tydligt och kort, och hon vet var hon har dig.
tid: 1
bedöm: F2.R2 ej: Löftet kommer innan du vet vad det förra kostade. {{p_fornamn}} får inte berätta vad väntan ledde till.
logg: Du sa att det inte ska hända igen.
nästa: {{id}}.forslag

### val gissa: Säg att du förstår att väntan ställde till det, och fråga om det stämmer
detalj: Visar att du har tänkt på det, och hon slipper förklara något som är obehagligt att säga.
tid: 3
bedöm: F2.R2 delvis: Du öppnade för henne, men med en färdig tolkning. {{p_fornamn}} höll med om att det var besvärligt, men sa inte vad hon behövde.
logg: Du sa att du förstod att väntan ställde till det.
nästa: {{id}}.forslag

## {{id}}.forslag: Hur det blir nu
läge: prov

[om vet du {{id_lc}}_behov] {{p}}: {{p_behov}}

[om inte vet du {{id_lc}}_behov] {{p_fornamn}} väntar på vad du föreslår.

Två förslag är rimliga.

### val fast_tid: {{val_fast_tid}}
detalj: Förutsägbart, även dagar när inget är klart. Det är ett nytt löfte, och det första höll du inte.
tid: 2
sätt: {{id_lc}}_forslag = fast_tid
logg: Du föreslog ett besked på fast tid, även när svaret inte är klart.
nästa: {{id}}.senare

### val direkt: {{val_direkt}}
detalj: Hon slipper gå via dig. Du släpper kontrollen över vad hon får veta och när.
tid: 2
sätt: {{id_lc}}_forslag = direkt
logg: Du föreslog en direkt väg till den som vet.
nästa: {{id}}.senare

## {{id}}.senare: {{scen_senare}}
läge: prov
klocka: {{klocka_senare}}

[om {{id_lc}}_forslag = fast_tid] notis: {{notis_fast_tid}}

[om {{id_lc}}_forslag = direkt] notis: {{notis_direkt}}

{{stress}}

### val hall_fast_ovetande: {{hall_fast_tid}}
detalj: Några minuter mitt i allt annat, och svaret är fortfarande inte klart.
om: {{id_lc}}_forslag = fast_tid och inte vet du {{id_lc}}_behov
tid: 3
sätt: {{id_lc}}_holl
förtroende: {{p}} +1 | Beskedet kom på utsatt tid.
bedöm: F2.R3 visat: Du höll en konkret överenskommelse på utsatt tid, en dag när svaret inte var klart och det var lätt att vänta.
logg: Du skickade beskedet på utsatt tid.
nästa: {{id}}.slut

### val hall_fast: {{hall_fast_tid}}
detalj: Några minuter mitt i allt annat, och svaret är fortfarande inte klart.
om: {{id_lc}}_forslag = fast_tid och vet du {{id_lc}}_behov
tid: 3
sätt: {{id_lc}}_holl
bedöm: F2.R3 delvis: Du höll det du lovade på utsatt tid. Men {{p_fornamn}} hade sagt vad hon behövde, och det var inte ett besked från dig.
logg: Du skickade beskedet på utsatt tid.
nästa: {{id}}.slut

### val hall_direkt: {{hall_direkt}}
detalj: Några minuter, mitt i allt annat.
om: {{id_lc}}_forslag = direkt
tid: 5
sätt: {{id_lc}}_holl
förtroende: {{p}} +1 | Det du lovade blev av, och det var det hon själv bett om.
bedöm: F2.R3 visat: Du höll en konkret överenskommelse i tid. Den gav {{p_fornamn}} det hon själv sagt att hon behövde.
logg: Du ordnade den direkta vägen.
nästa: {{id}}.slut

### val senare: Vänta tills du har ett riktigt svar att ge
detalj: Ett halvt besked kan skapa mer oro än inget. Då har du något riktigt att säga.
förtroende: {{p}} -1 | Det andra löftet hölls inte heller.
bedöm: F2.R3 ej: Det var just väntan på ett riktigt svar som bröt det första löftet. Att vänta igen gör överenskommelsen till ett löfte som inte hölls.
logg: Du väntade tills du hade ett riktigt svar.
nästa: {{id}}.slut

## {{id}}.slut: Efteråt
läge: prov
kort: jamforelse_vanta_eskalera

[om {{id_lc}}_holl och {{id_lc}}_forslag = direkt] {{utfall_direkt}}

[om {{id_lc}}_holl och {{id_lc}}_forslag = fast_tid] {{utfall_fast_tid}}

[om inte {{id_lc}}_holl] {{utfall_inget}}

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

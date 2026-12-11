---
fall: PB1
titel: Bengts vecka
arena: familj
ansvar: privat
erbjudande: perspektiv
efter: H1
etikett: Perspektiv: Bengts vecka
uppdrag: Samma vecka som i Pappas kök, ur pappas ögon. Det är hans liv som bestäms om. Inga betyg.
---

// Perspektiv. Bengts lögn: ”Jag klarar mig. Det är barnen som oroar sig i onödan.” Hans sår: hans egen pappa
// flyttades utan att någon frågade honom. Spelarens val i Pappas kök avgör vad Bengt upplever; hans eget val
// på mötet styr bågen (Värdigheten eller Punkten på dagordningen).

## PB1.start: Måndag kväll
läge: övning
klocka: måndag vecka 45 19.15
nytt fall: ja
perspektiv: bengt

Gröten har bränt fast. Bengt skrapar i kastrullen med en träslev och hör bilen svänga in på gården.

På kylskåpet sitter två lappar med hans egen handstil: ”SPISEN!” Han satte upp dem i förra veckan. Han har inte berättat det för någon.

tanke: Det är ingen fara. Det var bara gröten.

tanke: Pappa sa också att det var ingen fara. Sedan kom de en tisdag med en bil och en väska han inte hade packat själv.

### val vidare: Öppna dörren
nästa: PB1.mitt

## PB1.mitt: Veckan
läge: övning
klocka: onsdag vecka 45 14.00
perspektiv: bengt

[om vet du h1_pappa_vill] I måndags frågade det yngsta barnet hur han hade det, innan någon sa något om spisen. Bengt svarade ärligt, och blev förvånad över att han gjorde det.

[om inte vet du h1_pappa_vill] I måndags sa det yngsta barnet att det inte går längre. Bengt sa ”jaha” och diskade kastrullen en gång till, fast den redan var ren.

[om h1_vag = fragat] Sedan ringde barnet igen och frågade om det fick berätta för Anna och Viktor. Bengt sa ja. Han skrev tre punkter på baksidan av ett kuvert.

[om h1_vag = berattat] På onsdagen ringde Viktor: ”Varför har du inte sagt något till mig?” Bengt förstod att det han sagt i köket hade gått vidare.

[om h1_vag = torsdag] Klockan halv två hämtade Viktor honom för att titta på Solgården. Bengt satt i bilen och sa ingenting. Det luktade likadant där som det hade gjort hos pappa.

[om h1_vag = vanta] Viktor ringde och sa att visningen var flyttad. Han förklarade inte varför. Bengt undrade vad barnen hade pratat om.

### val vidare: Torsdag
nästa: PB1.motet

## PB1.motet: Mötet
läge: övning
klocka: torsdag vecka 45 10.00
perspektiv: bengt
reflektion: Vad behövde Bengt för att kunna säga vad han ville?

Handläggaren har en mapp och en kopp te. Hon frågar vad Bengt själv tänker.

Innan han hinner svara säger Viktor, ur telefonen mitt på bordet, det om hallgolvet i juli. Bengt bad honom att inte göra det. Han hör sin egen röst säga ”det var ingenting”, och den låter som hans pappas.

[om h1_mote = pappa_forst] Barnen säger ingenting. De väntar. Bengt tar fram kuvertet.

[om h1_mote = plan] Innan Bengt hinner svara börjar ett av barnen läsa upp en plan. Spisvakt. Hemtjänst på kvällen. En provperiod.

[om h1_mote = lena] Handläggaren ställer frågorna. Barnen sitter tysta, som om de var på besök.

### val rad: Säg att du är rädd att bränna ner huset, och att du vill bo kvar
sätt: pb1_beslut = vardighet
nästa: PB1.slut

### val ja: Säg ja till det som föreslås. Det är enklast så.
sätt: pb1_beslut = punkt
nästa: PB1.slut

## PB1.slut: Efteråt
läge: övning
perspektiv: bengt

[om pb1_beslut = vardighet] Det blev en spisvakt och hemtjänst på kvällarna. Det var hans förslag, nästan exakt. På kvällen ringer han Anna och berättar om sin pappa, som han aldrig har gjort förut.

[om pb1_beslut = punkt] Det blev en spisvakt och hemtjänst på kvällarna. Bengt säger att det är bra. När alla har åkt tar han ned lapparna från kylskåpet. Han sitter vid köksbordet med dem framför sig, mellan händerna.

efterord: Om Bengt fick tala först berodde på om någon frågade honom innan de bestämde. Vad hade han behövt för att säga det han skrev på kuvertet?

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

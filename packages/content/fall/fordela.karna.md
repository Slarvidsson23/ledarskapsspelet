---
fall: {{id}}
titel: {{titel}}
arena: {{arena}}
ansvar: {{ansvar}}
erbjudande: prov
etikett: Steg D, prov: {{titel}}
färdighet: F16
kriterier: Y1, Y2, Y3
kärna: fordela
uppdrag: {{uppdrag}}
---

// Kärna i variantbanken för F16 (steg D): en kollega kan mer om uppgiften än du, och det finns tid och lite att
// förlora, som i Temadagen. Det lockande är att behålla ledningen av vana (post 2, 72, 93).

## person {{a}}
namn: {{a_namn}}
roll: {{a_roll}}
mandat: {{a_mandat}}

## fakta
{{id_lc}}_kan: {{kan_fakta}}
{{id_lc}}_problem: {{problem_fakta}}
{{id_lc}}_dok: Underlag: {{dok}}

## {{id}}.start: {{scen1}}
läge: prov
klocka: {{klocka_start}}
nytt fall: ja
underlag: {{id_lc}}_dok

{{intro}}

{{a}}: {{a_replik}}

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val hela: {{val_hela}}
detalj: Hen har aldrig lett det här, och du har. Hen kan göra misstag du redan har gjort.
tid: 5
lär: du: {{id_lc}}_kan
sätt: {{id_lc}}_leder = hen
bedöm: F16.Y1 visat: Hen är bäst placerad: hen har kunskapen och kontakterna, och det finns tid och lite att förlora. Ett läge där någon annan kan leda och lära sig.
logg: Du lät kollegan leda det hela.
nästa: {{id}}.mandat

### val del: {{val_del}}
detalj: Hen får den del hen kan bäst, och du resten. Det är tryggt för båda.
tid: 5
sätt: {{id_lc}}_leder = du
bedöm: F16.Y1 delvis: Du ser vad hen kan, men behåller det hela. Här finns tid och lite att förlora, och hen är bättre placerad för det mesta.
logg: Du ledde själv och lät kollegan ta en del.
nästa: {{id}}.mandat

### val stod: {{val_stod}}
detalj: Det är så det har gått, och det har aldrig gått fel.
tid: 2
sätt: {{id_lc}}_leder = du
bedöm: F16.Y1 ej: Du behöll ledningen av vana. Hen har kunskapen, och det finns tid för hen att leda.
logg: Du ledde själv med kollegan som stöd.
nästa: {{id}}.mandat

## {{id}}.mandat: {{scen2}}
läge: prov
klocka: {{klocka_mandat}}

{{mandat_text}}

### val godkann: {{val_godkann}}
detalj: Det är dina pengar och du vet var fallgroparna finns. Hen får vänta på dig.
tid: 10
bedöm: F16.Y2 ej: Du lämnade över arbetet men behöll besluten.
logg: Du godkände varje beslut själv.
nästa: {{id}}.problemet

### val fraga: {{val_fraga}}
detalj: Förtroendefullt. Hen vet inte vad hen får bestämma eller hur mycket som finns.
tid: 2
bedöm: F16.Y2 delvis: Du lämnade över, men inte tydligt besluten. Hen får fråga om allt ändå.
logg: Du sa att kollegan kan fråga.
nästa: {{id}}.problemet

### val mandat: {{val_mandat}}
detalj: Du ger bort något du har haft länge. Om det går fel är det ändå du som får frågan.
tid: 10
sätt: {{id_lc}}_mandat
bedöm: F16.Y2 visat: Du lämnade över på riktigt: uppgiften, besluten och resurserna, och stöd på en bestämd tid.
logg: Du gav mandat, resurser och en tid för stöd.
nästa: {{id}}.problemet

## {{id}}.problemet: {{scen3}}
läge: prov
klocka: {{klocka_problemet}}

{{problemet_text}}

{{a}}: {{a_problem}}

### val ta_over: {{val_ta_over}}
detalj: Det löser sig fort, och hen slipper. Hen står kvar.
tid: 60
bedöm: F16.Y3 ej: Du tog tillbaka uppgiften vid första problemet. Hen kom för att få stöd.
logg: Du tog över.
nästa: {{id}}.slut

### val hennes: {{val_hennes}}
detalj: Sant, och du litar på hen. Det du vet behöll du för dig själv.
tid: 1
bedöm: F16.Y3 delvis: Du tog inte tillbaka uppgiften, men var inte tillgänglig när hen kom.
logg: Du sa att kollegan får lösa det.
nästa: {{id}}.slut

### val stod_upp: {{val_stod_upp}}
detalj: En kvart, och hen kan välja något annat än du hade valt.
tid: 15
lär: du: {{id_lc}}_problem
sätt: {{id_lc}}_uppfoljt
bedöm: F16.Y3 visat: Du var tillgänglig och delade det du vet, utan att ta över.
logg: Du frågade vad kollegan tänkte göra och delade det du visste.
nästa: {{id}}.slut

## {{id}}.slut: {{scen_slut}}
läge: prov
klocka: {{klocka_slut}}
kort: kalla_fordela, jamforelse_leda_lata

[om {{id_lc}}_mandat och {{id_lc}}_uppfoljt] {{utfall_bra}}

[om {{id_lc}}_uppfoljt och inte {{id_lc}}_mandat] {{utfall_delvis}}

[om inte {{id_lc}}_uppfoljt] {{utfall_annat}}

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

---
fall: {{id}}
titel: {{titel}}
arena: {{arena}}
ansvar: {{ansvar}}
erbjudande: prov
etikett: Steg A, prov: {{titel}}
färdighet: F6
kriterier: J1, J2, J3
kärna: fraga-ratt
uppdrag: {{uppdrag}}
---

// Kärna i variantbanken för F6 (steg A): ett beslut eller ett problem där den avgörande uppgiften finns hos den
// som är ny eller tyst (post 31), och där svaret kan förstås på två sätt (post 41).

## person {{a}}
namn: {{a_namn}}
roll: {{a_roll}}
mandat: {{a_mandat}}

## person {{b}}
namn: {{b_namn}}
roll: {{b_roll}}
mandat: {{b_mandat}}

## fakta
{{id_lc}}_unik: {{unik_fakta}}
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

### val narmast: {{val_narmast}}
detalj: Fem minuter. Hen vet mest om helheten och är lätt att nå. Hen har samma uppgifter som alla andra.
tid: 5
bedöm: F6.J2 ej: Du frågade den som var närmast och säkrast. Det som inte står i underlaget finns troligen hos den som varit på plats.
sätt: {{id_lc}}_vag = narmast
logg: Du frågade den som var närmast.
nästa: {{id}}.fragan

### val alla: {{val_alla}}
detalj: Fem minuter, och alla får chansen. Svaren brukar bli ”ser bra ut”.
tid: 5
bedöm: F6.J2 delvis: Alla får frågan, men ingen får den särskilt. Den som är ny eller tyst svarar sällan på en fråga till alla när de andra verkar överens.
sätt: {{id_lc}}_vag = alla
logg: Du frågade alla.
nästa: {{id}}.fragan

### val unik: {{val_unik}}
detalj: En kvart, och du får gå dit själv. Den som brukar svara undrar varför du inte frågade hen.
tid: 15
sätt: {{id_lc}}_ratt
bedöm: F6.J2 visat: Du gick till den som har en uppgift ingen annan har, även om hen är ny eller tyst och inte lättast att nå.
logg: Du gick till den som har den unika uppgiften.
nästa: {{id}}.fragan

## {{id}}.fragan: {{scen2}}
läge: prov
klocka: {{klocka_fragan}}

[om {{id_lc}}_ratt] {{fragan_text_ratt}}

[om {{id_lc}}_vag = narmast] {{fragan_text_narmast}}

[om {{id_lc}}_vag = alla] {{fragan_text_alla}}

### val bekrafta: {{val_bekrafta}}
detalj: Kort och vänligt. Hen behöver bara säga ja.
tid: 2
bedöm: F6.J1 ej: Frågan har ett svar inbyggt. Den som är ny bekräftar hellre än säger emot.
logg: Du ställde en fråga som bekräftade det du trodde.
nästa: {{id}}.svaret

### val bred: {{val_bred}}
detalj: Öppet, och hen kan säga vad hen vill. Det är också lätt att säga nej till.
tid: 2
bedöm: F6.J1 delvis: Frågan är öppen men så bred att det lättaste svaret är nej. Den ger ingen tråd att börja i.
logg: Du ställde en bred fråga.
nästa: {{id}}.svaret

### val oppen: {{val_oppen}}
detalj: Tio minuter, och du vet inte vad du får höra.
tid: 10
bedöm: F6.J1 visat: Frågan pekar på det bara hen vet och ber om iakttagelser, inte om ett omdöme. Den gör det lättare att säga något som ingen annan har sagt.
logg: Du frågade efter det hen sett.
nästa: {{id}}.svaret

## {{id}}.svaret: {{scen3}}
läge: prov
klocka: {{klocka_svaret}}

{{svaret_intro}}

{{a}}: {{a_svar}}

### val ga_vidare: {{val_ga_vidare}}
detalj: Du har fått svar, och hen kan återgå till sitt. Det låter som det hen sa.
tid: 0
bedöm: F6.J3 ej: Svaret kan förstås på två sätt, och du gick vidare på den tolkning som passade. Den som är ny rättar dig troligen inte.
logg: Du gick vidare på svaret.
nästa: {{id}}.slut

### val skriftligt: {{val_skriftligt}}
detalj: Det blir skriftligt, och hen får tänka efter. Det oklara ligger kvar.
tid: 0
bedöm: F6.J3 delvis: Du ber om mer, men stämmer inte av det du själv inte förstod.
logg: Du bad om det skriftligt.
nästa: {{id}}.slut

### val aterge: {{val_aterge}}
detalj: Två minuter till, och det kan låta som att du inte lyssnade.
tid: 2
lär: du: {{id_lc}}_unik
sätt: {{id_lc}}_bra
bedöm: F6.J3 visat: Du återgav svaret och frågade om det som var oklart. Då kom det fram vad hen faktiskt menade.
logg: Du stämde av vad hen menade.
nästa: {{id}}.slut

## {{id}}.slut: {{scen_slut}}
läge: prov
klocka: {{klocka_slut}}
kort: kalla_fraga, jamforelse_fraga_vem

[om {{id_lc}}_bra] {{utfall_bra}}

[om inte {{id_lc}}_bra] {{utfall_annat}}

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

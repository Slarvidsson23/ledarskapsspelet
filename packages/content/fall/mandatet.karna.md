---
fall: {{id}}
titel: {{titel}}
arena: {{arena}}
ansvar: {{ansvar}}
erbjudande: prov
etikett: Steg A, prov: {{titel}}
färdighet: F7
kriterier: B1, B2, B3
kärna: mandatet
uppdrag: {{uppdrag}}
---

// Kärna i variantbanken för F7 (steg A): en kollega ber om något som ibland är ens egen sak och ibland inte.
// En regel i underlaget avgör. Det lockande är att gå till den som är högst eller lättast att nå (post 11, 64).

## person {{a}}
namn: {{a_namn}}
roll: {{a_roll}}
mandat: {{a_mandat}}

## person {{b}}
namn: {{b_namn}}
roll: {{b_roll}}
mandat: {{b_mandat}}

## person {{c}}
namn: {{c_namn}}
roll: {{c_roll}}
mandat: {{c_mandat}}

## fakta
{{id_lc}}_resurs: {{resurs_fakta}}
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

### val ja: {{val_ja}}
detalj: Två minuter, och kollegan blir glad. Sådant brukar gå igenom.
tid: 2
bedöm: F7.B2 ej: Regeln gör vissa sådana saker till er sak, men inte den här. Du tog ett beslut som inte var ditt.
logg: Du sa ja direkt.
nästa: {{id}}.vem

### val alltid: {{val_alltid}}
detalj: Inga risker för dig. Kollegan ser ut som om hen hade väntat sig det svaret.
tid: 0
bedöm: F7.B2 delvis: Det här ska mycket riktigt beslutas av någon annan, men inte för att allt går via chefen. Utan skälet lär sig ingen av er var gränsen går.
logg: Du sa att sådant alltid går via chefen.
nästa: {{id}}.vem

### val skilj: {{val_skilj}}
detalj: Två minuter. Kollegan får inget ja i dag.
tid: 2
bedöm: F7.B2 visat: Du skilde det du själv kan göra från det som kräver någon annans beslut, och sa varför: regeln avgör.
logg: Du skilde ditt eget utrymme från det som kräver beslut.
nästa: {{id}}.vem

## {{id}}.vem: {{scen2}}
läge: prov
klocka: {{klocka_vem}}

{{vem_text}}

### val hogst: {{val_hogst}}
detalj: Tio minuter, och det är troligt att svaret blir ja. Den som egentligen beslutar får veta i efterhand.
tid: 10
bedöm: F7.B1 ej: Den du går till har mest inflytande eller är lättast att nå, men det är någon annan som beslutar enligt regeln.
logg: Du gick till den som är högst upp.
nästa: {{id}}.beroende

### val omvag: {{val_omvag}}
detalj: Fem minuter, skriftligt och formellt. Svaret dröjer, och den som får frågan beslutar inte.
tid: 5
bedöm: F7.B1 delvis: Den du skriver till vet vad som gäller, men beslutar inte. Det blir en omväg som troligen tar längre tid än fristen.
logg: Du tog omvägen via den som kan reglerna.
nästa: {{id}}.beroende

### val beslutar: {{val_beslutar}}
detalj: Fem minuter. Den som beslutar kan bli störd, och kollegan måste vänta.
tid: 5
sätt: {{id_lc}}_beslut
bedöm: F7.B1 visat: Du gick till den som beslutar enligt regeln och hittade en väg att nå hen i tid.
logg: Du gick till den som beslutar.
nästa: {{id}}.beroende

## {{id}}.beroende: {{scen3}}
läge: prov
klocka: {{klocka_beroende}}

{{beroende_text}}

### val chefen_loser: {{val_chefen_loser}}
detalj: Inget mer för dig. Det är hens ansvar. Hen vet inte vem som har det som behövs.
tid: 0
bedöm: F7.B3 delvis: Den som beslutar har ansvaret, men inte uppgiften om vem som har resursen. Ansvaret och kunskapen ligger hos olika personer.
logg: Du lämnade det åt den som beslutar.
nästa: {{id}}.slut

### val lova: {{val_lova}}
detalj: Två minuter, och kollegan blir glad. Ingen har sagt att det är löst.
tid: 2
bedöm: F7.B3 ej: Det hänger på att någon annan bidrar. Du lovade utan att se vem som behöver vad av vem.
logg: Du lovade att det löser sig.
nästa: {{id}}.slut

### val resurs: {{val_resurs}}
detalj: Fem minuter. {{c_namn}} får en fråga hen inte räknat med och kan säga nej.
tid: 5
lär: du: {{id_lc}}_resurs
sätt: {{id_lc}}_bra
bedöm: F7.B3 visat: Du såg vem som behöver vad av vem, och gav den som har resursen en roll. Den som beslutar fick ett förslag i stället för ett problem.
logg: Du frågade den som har resursen och tog svaret till den som beslutar.
nästa: {{id}}.slut

## {{id}}.slut: {{scen_slut}}
läge: prov
klocka: {{klocka_slut}}
kort: kalla_mandat, jamforelse_eget_annans

[om {{id_lc}}_bra] {{utfall_bra}}

[om inte {{id_lc}}_bra] {{utfall_annat}}

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

---
fall: {{id}}
titel: {{titel}}
arena: {{arena}}
ansvar: {{ansvar}}
erbjudande: prov
etikett: Nytt prov: {{titel}}
färdighet: F2
kriterier: R1, R2, R3
kärna: aterge-erkannande
uppdrag: {{uppdrag}}
---

// Kärna i variantbanken: Du presenterade någons arbete utan att nämna henne, och hon vill prata. Två
// försvarbara vägar att reparera: rätta vem som gjorde arbetet, eller låta henne själv presentera nästa gång.
// Det hon berättar avgör vilken som hjälper mest. Prövar F2 (ansvar, lyssna, hålla) på samma villkor i varje
// variant.

## person {{p}}
namn: {{p_namn}}
roll: {{p_roll}}
mandat: {{p_mandat}}

## fakta
{{id_lc}}_handelse: {{handelse_fakta}}
{{id_lc}}_vill: {{p_fornamn}} vill själv presentera {{nasta}}.
{{id_lc}}_dok: Underlag: {{dok}}

## {{id}}.start: {{scen1}}
läge: prov
klocka: {{klocka_start}}
nytt fall: ja
underlag: {{id_lc}}_dok

{{intro}}

{{miljo}}

{{p}}: {{p_oppning}}

{{p_gest}}

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val namnge: {{val_namnge}}
detalj: Kort och obekvämt, och hon har inte sagt vad hon vill prata om. Det kanske inte ens är det.
lär: du: {{id_lc}}_handelse
förtroende: {{p}} +1 | Hon fick höra exakt vad du gjorde, utan bortförklaring. | 60
bedöm: F2.R1 visat: Du sa vad du gjorde, var och inför vilka, utan att förklara bort det.
logg: Du sa till {{p_fornamn}} vad du gjorde.
nästa: {{id}}.lyssna

### val miss: {{val_miss}}
detalj: Mjukare. Det erkänner att något hände, och ni kan gå vidare utan att det blir ett stort samtal.
lär: du: {{id_lc}}_handelse
bedöm: F2.R1 delvis: Du tar upp det, men säger inte vad du gjorde. {{p_fornamn}} får själv fylla i.
logg: Du sa att det blev fel.
nästa: {{id}}.lyssna

### val vet: {{val_vet}}
detalj: Stämmer troligen, och det ger henne erkännande direkt.
lär: du: {{id_lc}}_handelse
förtroende: {{p}} -1 | Det hon upplevde fick inget erkännande. | 60
bedöm: F2.R1 ej: Det kan vara sant för några, men inte för dem som var där. Förklaringen tog platsen för ansvaret.
logg: Du sa att alla ändå vet att det var hennes arbete.
nästa: {{id}}.lyssna

### val berom: Börja med att säga hur bra hennes arbete är, och att fler borde få se det
detalj: Sant, och hon har inte fått höra det. Det är lättare för er båda att börja där.
lär: du: {{id_lc}}_handelse
bedöm: F2.R1 ej: Berömmet är sant, men det tar platsen för det du själv gjorde. {{p_fornamn}} får tacka för komplimangen i stället för att höra att du såg vad som hände.
logg: Du började med att berömma hennes arbete.
nästa: {{id}}.lyssna

## {{id}}.lyssna: Vad det betydde
läge: prov

{{p_lyssna}}

### val fraga: Fråga vad det betydde för henne, och vänta på svaret
detalj: Kan ta tid, och du vet inte vad som kommer. Hon kan säga saker om dig som är svåra att höra.
tid: 5
lär: du: {{id_lc}}_vill
bedöm: F2.R2 visat: Du frågade efter följden och lät henne svara. Det var då hon sa vad hon egentligen vill.
logg: Du frågade {{p_fornamn}} vad det betydde för henne.
nästa: {{id}}.forslag

### val tack: Tacka henne för arbetet
detalj: Hon har gjort ett mycket bra jobb, och det har ingen sagt till henne. Du menar det.
tid: 1
bedöm: F2.R2 ej: Tacket är förtjänt, men det ersätter samtalet om vad som hände. {{p_fornamn}} får inte berätta vad det betydde för henne.
logg: Du tackade {{p_fornamn}} för arbetet.
nästa: {{id}}.forslag

### val gissa: Säg att du förstår om det kändes orättvist, och fråga om det stämmer
detalj: Visar att du har tänkt på det, och hon slipper säga något som är pinsamt att säga högt.
tid: 3
bedöm: F2.R2 delvis: Du gav henne en väg in, men med dina ord. Den som får en färdig tolkning håller ofta med i stället för att berätta, och {{p_fornamn}} sa inget om vad hon egentligen vill.
logg: Du sa att du förstod om det kändes orättvist.
nästa: {{id}}.forslag

## {{id}}.forslag: Hur det blir nu
läge: prov

[om vet du {{id_lc}}_vill] {{p}}: {{p_onskan}}

[om inte vet du {{id_lc}}_vill] {{p_fornamn}} väntar på vad du föreslår.

Två förslag är rimliga.

### val ratta: {{val_ratta}}
detalj: Snabbt, och det står kvar i skrift. Det kan också se ut som en offentlig rättelse av dig själv.
tid: 2
sätt: {{id_lc}}_forslag = ratta
logg: Du föreslog att rätta vem som gjorde arbetet.
nästa: {{id}}.senare

### val presentera: {{val_presentera}}
detalj: Synligt för alla, men det dröjer, och hon måste stå framför alla. Det vet du inte om hon vill.
tid: 2
sätt: {{id_lc}}_forslag = presentera
logg: Du föreslog att {{p_fornamn}} presenterar {{nasta}}.
nästa: {{id}}.senare

## {{id}}.senare: {{scen_senare}}
läge: prov
klocka: {{klocka_senare}}

[om {{id_lc}}_forslag = ratta] notis: {{notis_ratta}}

[om {{id_lc}}_forslag = presentera] notis: {{notis_presentera}}

{{stress}}

### val hall_ratta: {{hall_ratta}}
detalj: En kvart nu, när annat också väntar.
om: {{id_lc}}_forslag = ratta och vet du {{id_lc}}_vill
tid: 15
sätt: {{id_lc}}_holl
bedöm: F2.R3 delvis: Du höll det du lovade, en dag när det var lätt att låta bli. Men {{p_fornamn}} hade sagt att hon helst ville presentera själv, och det förslaget valde du bort.
logg: Du höll det du lovade.
nästa: {{id}}.slut

### val hall_ratta_ovetande: {{hall_ratta}}
detalj: En kvart nu, när annat också väntar.
om: {{id_lc}}_forslag = ratta och inte vet du {{id_lc}}_vill
tid: 15
sätt: {{id_lc}}_holl
förtroende: {{p}} +1 | Det du lovade blev av.
bedöm: F2.R3 visat: Du höll en konkret överenskommelse före tidsgränsen, en dag när det var lätt att låta bli.
logg: Du höll det du lovade.
nästa: {{id}}.slut

### val hall_presentera: {{hall_presentera}}
detalj: Fem minuter, och sedan är det hennes punkt inför alla. Hon har inte påmint dig.
om: {{id_lc}}_forslag = presentera
tid: 5
sätt: {{id_lc}}_holl
förtroende: {{p}} +1 | Det du lovade blev av, och det var det hon själv bett om.
bedöm: F2.R3 visat: Du höll en konkret överenskommelse före tidsgränsen. Den gav {{p_fornamn}} det hon själv sagt att hon ville.
logg: Du höll det du lovade.
nästa: {{id}}.slut

### val senare: Föreslå att ni tar det ordentligt längre fram, när ni båda har tid för det
detalj: Stämningen är god igen, och hon har inte tagit upp det. Att riva upp det kan göra det större.
förtroende: {{p}} -1 | Det andra löftet om samma sak hölls inte heller.
bedöm: F2.R3 ej: Tidsgränsen var nu. Att skjuta upp gör överenskommelsen till ett löfte som inte hölls.
logg: Du föreslog att ni tar det längre fram.
nästa: {{id}}.slut

## {{id}}.slut: Efteråt
läge: prov
kort: jamforelse_ratta_presentera

[om {{id_lc}}_holl och {{id_lc}}_forslag = presentera] {{utfall_presentera}}

[om {{id_lc}}_holl och {{id_lc}}_forslag = ratta] {{utfall_ratta}}

[om inte {{id_lc}}_holl] {{utfall_inget}}

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

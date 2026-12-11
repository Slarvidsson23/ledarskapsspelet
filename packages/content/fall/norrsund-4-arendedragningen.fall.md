---
fall: N4
titel: Ärendedragningen
arena: offentlig
spår: norrsund
ansvar: samordnare
erbjudande: prov
efter: N3
etikett: Spåret i Norrsund, steg B: Ärendedragningen
färdighet: F9
kriterier: E1, E2, E3, E4
uppdrag: Du leder ärendedragningen på torsdagar. Kemal avbröt Saga två gånger i dag. Du är hans kollega, inte hans chef.
---

// Spåret i Norrsund, fall 4 av 8 (steg B, F9, prov). Kemal är skarp för att han bär mycket, och Saga har just
// börjat säga saker. Det spelaren gör här märks i Uppföljningen, där Kemal kan bli den som stöttar Saga. Det
// lockande felet är att säga åt honom inför alla, eller att tala om hur han är i stället för vad han gjorde.

## fakta
n4_saga: Efter mötet sa Saga att hon inte kommer att ta upp ärenden på dragningen mer. ”Det är ingen idé.”
n4_kemal: Kemal hade fyra telefonpass den veckan och en överklagan som skulle in före fyra.
dok_anteckning: Underlag: Ärendedragning, torsdag vecka 43 | 9.05 Saga: ärende Torvald, nekad hemtjänst. Kemal: ”Det där är inte en fråga för dragningen, han har fått avslag.” ¶ 9.12 Saga: ”Men om han inte förstått...” Kemal: ”Vi har fyra ärenden kvar.” ¶ 9.13 Saga drog tillbaka ärendet.

## N4.start: Efter dragningen
läge: prov
klocka: torsdag vecka 43 09.50
nytt fall: ja
underlag: dok_anteckning
kort: kalla_aterkoppling, jamforelse_oppet_enskilt

Dragningen tog slut fem minuter för tidigt. Det har aldrig hänt förut. Folk plockar ihop sina papper.

Saga gick först. Hon sa inget. Kemal sitter kvar och skriver något, snabbt, med ett kort andetag mellan meningarna.

[om n3_agare = kemal] Han har telefonen i morgon igen. Du såg det på schemat han gjorde.

[om n3_agare = du] Han tackade dig för schemat i morse, i förbifarten. Det var första gången du hörde honom tacka för något.

Inga-Lill och Therese står kvar vid fönstret och pratar.

### val nu: Säg det till Kemal direkt, medan alla är kvar: ”Kemal, det där var inte okej mot Saga.”
detalj: Det är nu det är färskt, och de andra såg vad som hände. Det visar att det inte går obemärkt förbi.
tid: 1
bedöm: F9.E4 ej: Det du har att säga är till Kemal, men du sa det inför Inga-Lill och chefen. Det han hör är att han blev tillrättavisad inför andra, inte vad som hände.
logg: Du sa till Kemal inför de andra att det inte var okej.
nästa: N4.vad

### val mejl: Skriv ett mejl till Kemal i eftermiddag, så har han det svart på vitt
detalj: Du hinner formulera dig, och han kan läsa det när han har tid. Han har en överklagan som ska in före fyra.
tid: 15
bedöm: F9.E4 delvis: Du undvek att säga det inför andra, men ett mejl om hur någon betedde sig blir lätt hårdare än det är tänkt, och han kan inte fråga dig något.
logg: Du skrev ett mejl till Kemal.
nästa: N4.vad

### val enskilt: Fråga Kemal om ni kan ta tio minuter, ni två, efter lunch
detalj: Han är stressad och kan undra vad det gäller hela förmiddagen. Saga vet inte att du gör något.
tid: 10
sätt: n4_enskilt
bedöm: F9.E4 visat: Det gäller Kemal och ingen annan, och du valde en tid och plats där han kan svara utan publik.
logg: Du bad Kemal om tio minuter efter lunch.
nästa: N4.vad

## N4.vad: Vad du säger
läge: prov
klocka: torsdag vecka 43 13.05

[om n4_enskilt] Ni sitter i det lilla rummet vid kopiatorn. Kemal har kaffe med sig och ser ut att vänta sig något.

[om inte n4_enskilt] Kemal kommer förbi din dörr senare. ”Var det något mer?”

### val van: ”Du kan vara rätt hård mot folk ibland, det har jag märkt.”
detalj: Det är ärligt, och du har märkt det fler gånger än i dag.
tid: 1
bedöm: F9.E1 ej: ”Hård mot folk” är en bild av hur han är. Han kan inte göra något åt det, bara försvara sig. Det han gjorde i dag kan han ändra.
logg: Du sa att han kan vara hård mot folk.
nästa: N4.foljden

### val avbrot: ”Du avbröt Saga på dragningen.”
detalj: Det är sant och kort. Han vet vad du menar.
tid: 1
bedöm: F9.E1 delvis: Det är en handling, men den är så kort att den kan bli en anklagelse. Han kan säga att han bara höll tiden.
logg: Du sa att han avbröt Saga.
nästa: N4.foljden

### val exakt: ”När Saga tog upp Torvald sa du två gånger att det inte var en fråga för dragningen, och hon drog tillbaka ärendet.”
detalj: Det kan låta som att du har skrivit ner det. Det har du.
tid: 2
bedöm: F9.E1 visat: Du beskrev vad han sa och när, så nära det hände att han kan känna igen det. Inget om vem han är.
logg: Du beskrev vad Kemal sa och när.
nästa: N4.foljden

## N4.foljden: Vad det ledde till
läge: prov
klocka: torsdag vecka 43 13.08

Kemal ser på dig. Han säger inget än.

### val alla: ”Det blir dålig stämning för alla.”
detalj: Det är sant, och du slipper tala om Saga när hon inte är där.
tid: 1
bedöm: F9.E2 ej: ”Dålig stämning” är för allmänt för att han ska se vad det gjorde. Det som hände var konkret och hade ett namn.
logg: Du sa att det blir dålig stämning.
nästa: N4.dialog

### val sixten: ”Torvald kanske inte har förstått sitt beslut. Nu tittar ingen på det.”
detalj: Det håller sig till ärendet och inte till Saga. Det kan låta som att du tar Sagas parti i sakfrågan.
tid: 1
bedöm: F9.E2 delvis: Du såg en följd för ärendet, men inte den för Saga, som är den som kommer att tiga nästa gång.
logg: Du sa att ingen tittar på Torvalds beslut nu.
nästa: N4.dialog

### val saga: ”Efteråt sa Saga att hon inte tänker ta upp ärenden på dragningen mer. Hon har just börjat göra det.”
detalj: Han kan ta det hårt. Saga har inte bett dig säga något, och du vet inte om hon vill att han får veta.
tid: 2
lär: du: n4_saga
bedöm: F9.E2 visat: Du sa vad det ledde till: den som är ny och tyst slutade prata. Det är följden som gör att det spelar roll.
logg: Du berättade att Saga inte tänker ta upp ärenden mer.
nästa: N4.dialog

## N4.dialog: Och sedan
läge: prov
klocka: torsdag vecka 43 13.11

[om vet du n4_saga] Kemal lutar sig bakåt. Han ser plötsligt trött ut.

kemal: ”Jag hade fyra telefonpass den här veckan och en överklagan som ska in före fyra. Jag ville bara att det skulle gå fort.”

### val forsta: ”Det förstår jag, men det ursäktar inte det.”
detalj: Du står kvar vid det du sagt, och han ska inte få komma undan.
tid: 1
bedöm: F9.E3 ej: Han berättade varför, och du stängde det. Det som skulle kunna ändra något, att dragningen ser annorlunda ut när han är pressad, får ni aldrig prata om.
logg: Du sa att det inte ursäktar det.
nästa: N4.slut

### val forsok: ”Kan du tänka på det till nästa gång?”
detalj: Det är vänligt och kort, och han har en överklagan att skriva.
tid: 1
bedöm: F9.E3 delvis: Du bad om en ändring men lät honom ensam lista ut vilken. Hans skäl, tidspressen, tog ni aldrig med.
logg: Du bad honom tänka på det till nästa gång.
nästa: N4.slut

### val tillsammans: ”Vad skulle göra det lättare att låta henne prata klart, när du har så mycket? Jag kan sätta en tid per ärende, så slipper du hålla klockan.”
detalj: Du tar på dig att ändra hur du leder dragningen, och det kan se ut som att du ursäktar honom.
tid: 3
sätt: n4_kemal
förtroende: kemal +1 | Han fick förklara sig och blev inte avfärdad. | 60
bedöm: F9.E3 visat: Du lyssnade på hans skäl, bad om en ändring och erbjöd något från ditt håll. Det blev ett samtal om hur nästa dragning ska se ut.
logg: Du frågade vad som skulle göra det lättare och erbjöd en tid per ärende.
nästa: N4.slut

## N4.slut: Nästa torsdag
läge: prov
klocka: torsdag vecka 44 09.20

[om n4_kemal] Det står en tid vid varje ärende på dagordningen, och dragningen tar tjugo minuter längre än förut. Kemal skriver sin överklagan på kvällen i stället, vid köksbordet bredvid dotterns läxor. När Saga tar upp Torvald igen säger Kemal: ”Fortsätt.” Han säger det kort, men han säger det.

[om inte n4_kemal] Saga har inga ärenden med sig. Kemal håller tiden. Dragningen tar slut fem minuter för tidigt igen.

efterord: Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

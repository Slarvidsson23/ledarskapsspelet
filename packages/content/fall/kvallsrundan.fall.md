---
fall: A3
titel: Kvällsrundan
arena: offentlig
ansvar: samordnare
erbjudande: ovning
etikett: Steg A, övning: Kvällsrundan
färdighet: F6
kriterier: J1, J2, J3
uppdrag: Du samordnar hemtjänsten i ett område. En brukare har klagat på att kvällsbesöken blivit sena, och du ska ta reda på varför.
---

// Övning för F6, nivå 2 (steg A). Det lockande felet är att fråga den som är närmast och säkrast i stället för
// den som har den unika uppgiften (post 31), och att gå vidare på ett svar som kan förstås på två sätt (post 41).
// Signalerna finns i scenen och i underlaget, och en ledtråd namnger principen.

## person liv
namn: Liv Aho
roll: undersköterska i hemtjänsten
mandat: Anställd sedan sex veckor. Har kört kvällsrundan de senaste tre veckorna.

## person sune
namn: Sune Wall
roll: undersköterska i hemtjänsten
mandat: Har arbetat i området i tolv år och känner alla brukare. Kör dagrundan.

## fakta
a3_sune: Sune säger att det är trafiken vid bron. Det har alltid varit så på kvällarna.
a3_nyckel: Nyckeln till Arnes port förvaras sedan inbrottet i augusti på kontoret, inte i nyckelskåpet vid huset. Kvällsrundan måste köra förbi kontoret varje kväll, tjugo minuter extra.
dok_klagomal: Underlag: Klagomål via telefon, tisdag | Brukare: Arne, 88 år, kvällsbesök 19.00 för medicin och kvällsmål. ¶ ”Besöken har blivit sena hela månaden. Ingen lyssnar.” ¶ Besökstider enligt planeringen, senaste tre veckorna: 19.25, 19.40, 19.20, 19.35. ¶ Kvällsrundan körs sedan tre veckor av Liv.

## A3.start: Tisdag eftermiddag
läge: övning
klocka: tisdag vecka 46 14.10
nytt fall: ja
underlag: dok_klagomal
ledtråd: Vem har varit där när det hänt?
kort: kalla_fraga

Klagomålet har kommit via växeln, och den som tog det har skrivit ner det ordagrant. ”Ingen lyssnar.” Det är understruket, men det är inte säkert vem som strukit under.

Det är skiftbyte om en timme. I personalrummet sitter Sune med dagrundans lista och äter en clementin, metodiskt, klyfta för klyfta. Han har kört i området i tolv år och vet vilken port som kärvar och vilken brukare som vill ha kaffet svart.

Ute på parkeringen, i en av bilarna, sitter Liv med telefonen. Hon kom tidigt. Hon brukar komma tidigt och sitta i bilen tills det är dags.

### val sune: Fråga Sune, som sitter här och känner Arne sedan många år
detalj: Fem minuter, och du slipper gå ut i blåsten. Han vet mer om området än någon annan. Han har inte kört kvällsrundan på ett år.
tid: 5
lär: du: a3_sune
bedöm: F6.J2 ej: Sune känner Arne, men han har inte varit där på kvällarna. Den som har det är Liv. Du frågade den som var närmast och säkrast, inte den som har uppgiften.
logg: Du frågade Sune varför kvällsbesöken blivit sena.
nästa: A3.liv

### val planering: Gå igenom planeringssystemets restider för kvällsrundan
detalj: En halvtimme vid datorn. Siffrorna är exakta och säger något om var tiden går. Om varför säger de ingenting.
tid: 30
bedöm: F6.J2 delvis: Systemet visar att tiden försvinner, men inte vad som händer i den. Uppgiften finns hos den som kört rundan.
logg: Du gick igenom planeringens restider.
nästa: A3.liv

### val liv: Gå ut till Liv i bilen, som har kört kvällsrundan de senaste tre veckorna
detalj: Tio minuter av hennes sista lugna stund före passet. Hon är ny och kan uppleva det som att du kommer för att kontrollera henne.
tid: 10
sätt: fragat_liv
bedöm: F6.J2 visat: Liv är den som har varit där varje kväll i tre veckor. Den unika uppgiften finns troligen hos henne, även om hon är ny och tyst och inte är den som är lättast att nå.
logg: Du gick ut till Liv i bilen.
nästa: A3.liv

## A3.liv: Liv
läge: övning
klocka: tisdag vecka 46 14.40
ledtråd: Öppnar frågan för något du inte vet, eller bekräftar den något du redan tror?

[om fragat_liv] Hon vevar ner rutan när hon ser dig. Värmen i bilen står på fullt, och det luktar handsprit.

[om inte fragat_liv] Liv kommer in genom personalingången med jackan öppen. Du hinner fånga henne vid tavlan med nycklarna innan hon går ut igen.

[om vet du a3_sune] tanke: Sune sa bron, utan att tveka. Han har kört den sträckan i tolv år.

Liv ser på dig och sedan på papperet i din hand. Hon vet vad det är innan du sagt något. Det märks på hur hon håller i telefonen.

### val trafiken: ”Det är väl trafiken vid bron som ställer till det på kvällarna?”
detalj: Det ger henne en väg ut, och det är vänligt mot någon som är ny. Hon behöver bara säga ja.
tid: 2
bedöm: F6.J1 ej: Frågan har redan svaret i sig, och Liv är ny. Den som är ny säger hellre ja till chefens förklaring än berättar något du inte frågat om.
logg: Du frågade Liv om det var trafiken vid bron.
nästa: A3.svaret

### val varfor: ”Varför har du blivit sen till Arne?”
detalj: Rakt och ärligt, och hon får förklara själv. Ordet ”du” lägger förseningen hos henne.
tid: 2
bedöm: F6.J1 delvis: Frågan är öppen, men den lägger förseningen hos Liv, och hon får försvara sig innan hon kan berätta.
logg: Du frågade Liv varför hon blivit sen till Arne.
nästa: A3.svaret

### val oppen: ”Arne säger att besöken har blivit sena. Hur ser kvällarna ut för dig, från början till Arne?”
detalj: Det tar tid att lyssna på svaret, och hon ska ut om en kvart. Du vet inte vad du får höra.
tid: 10
bedöm: F6.J1 visat: Frågan beskriver vad du vet och ber om hennes bild, inte om en bekräftelse eller ett försvar. Den gör plats för det du inte visste att du behövde veta.
logg: Du bad Liv beskriva hur kvällarna ser ut för henne.
nästa: A3.svaret

## A3.svaret: Svaret
läge: övning
klocka: tisdag vecka 46 14.55
ledtråd: Kan svaret betyda två saker?

Liv tittar ut genom vindrutan en stund innan hon svarar.

liv: ”Det är nyckeln. Den tar tid.”

Hon säger det som om det vore självklart, som om alla visste. Sedan tittar hon på klockan på instrumentbrädan.

tanke: Nyckeln. Nyckelskåpet vid Arnes port kärvar ibland, det har du hört. Eller så menar hon något annat.

### val okej: ”Okej, då vet jag. Jag tar det med fastighetsägaren.”
detalj: Inga fler minuter av hennes paus, och du har något konkret att göra. Om nyckelskåpet var det hon menade.
tid: 0
bedöm: F6.J3 ej: ”Nyckeln” kan betyda flera saker, och du valde en tolkning utan att stämma av den. Liv är ny och rättar dig troligen inte.
logg: Du sa att du tar nyckeln med fastighetsägaren.
nästa: A3.slut

### val mejla: ”Kan du skriva ner det i ett mejl när du har tid, så tar jag det därifrån?”
detalj: Hon slipper prata nu, och du får det skriftligt. Hon har ett kvällspass framför sig och är ny.
tid: 0
bedöm: F6.J3 delvis: Du försöker få det tydligare, men lämnar åt Liv att veta vad som är oklart. Det du behöver stämma av är det du själv inte förstår.
logg: Du bad Liv skriva ner det i ett mejl.
nästa: A3.slut

### val aterge: ”Så om jag förstår dig rätt: det är nyckeln som tar tid. Menar du skåpet vid porten, eller något annat?”
detalj: Två minuter till. Det kan låta som att du inte lyssnade första gången.
tid: 2
lär: du: a3_nyckel
bedöm: F6.J3 visat: Du återgav svaret och frågade om det du inte förstod. ”Nyckeln” visade sig vara något annat än du trodde: en omväg förbi kontoret varje kväll.
logg: Du stämde av vad Liv menade med nyckeln.
nästa: A3.slut

## A3.slut: Veckan efter
läge: övning
klocka: tisdag vecka 47 19.05
kort: kalla_fraga

[om vet du a3_nyckel] Arnes portnyckel ligger i ett nytt låst skåp i trapphuset, som du beställde på torsdagen. Liv ringer på 19.05. Arne har dukat fram en kopp till, som han inte gjort på en månad.

[om inte vet du a3_nyckel] Fastighetsägaren har smort nyckelskåpet vid porten. Liv ringer på 19.30. Arne öppnar och säger inget, och det är värre än om han hade sagt något.

tanke: Övningen är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

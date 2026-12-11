---
fall: A7
titel: Mejlet till kunden
arena: naringsliv
ansvar: samordnare
erbjudande: ovning
start: ja
etikett: Steg A, övning: Mejlet till kunden
färdighet: F5
kriterier: O1, O2, O3
uppdrag: Du samordnar kundtjänsten på ett företag som säljer kontorsmöbler. En kund har klagat på ett otrevligt mejl från en kollega, och chefen vill veta vad som hänt.
---

// Väg in för näringslivet: övning för F5, nivå 1 (steg A). Det lockande felet är att läsa ett kort mejl som en
// attityd (post 37, T26). Den vänliga tolkningen, att hon är stressad, är också en tolkning. Signalerna finns i
// underlaget, och en ledtråd namnger principen.

## person edith
namn: Edith Brandt
roll: kundtjänstmedarbetare
mandat: Har arbetat på företaget i sex år. Svarar på kundernas mejl om leveranser.

## person gustaf
namn: Gustaf Ahl
roll: försäljningschef
mandat: Ansvarar för de stora kunderna. Edith rapporterar inte till honom.

## fakta
a7_mallen: Sedan uppdateringen av kundsystemet i tisdags tas hälsningsfras och signatur bort ur alla svar som skickas från mobilen. Tre andra i kundtjänsten har skickat likadana mejl.
dok_mejlet: Underlag: Mejlväxlingen med kunden | Kunden, tisdag 16.40: ”Var är vår leverans? Vi har montörer på plats i morgon kl 7.” ¶ Edith, tisdag 17.12: ”Leverans onsdag 06.30. Chauffören ringer.” ¶ Kunden, onsdag 08.15, till Gustaf: ”Vi uppskattar inte att bli avspisade med en rad.” ¶ Kundsystemet, tisdag: version 4.2 installerad.

## A7.start: Onsdag förmiddag
läge: övning
klocka: onsdag vecka 9 09.30
nytt fall: ja
underlag: dok_mejlet
ledtråd: Vad står faktiskt i mejlet, och vad har du lagt till?
kort: kalla_attribution

Kontoret luktar nybryggt och lite av den nya mattan som lades i helgen. Gustaf står vid din plats med telefonen i handen och kundens mejl uppe på skärmen. Han läser upp det högt, med betoning på ”avspisade”.

Edith sitter fyra platser bort med hörlurar. Hon har inte sett mejlet, det syns. Hon skriver på något och dricker te ur en mugg med en tecknad katt.

gustaf: ”En rad. Till en av våra största kunder.” Han lägger ner telefonen. ”Vad är det med Edith? Du har koll på kundtjänsten.”

tanke: Han vill ha ett svar som går att göra något med. Det enklaste svaret handlar om Edith.

### val attityd: ”Hon har varit lite kort i tonen på sistone. Kanske är hon trött på jobbet.”
detalj: Det är ärligt och stämmer med en känsla du haft. Gustaf får ett besked, och ett ord om Edith som han tar med sig.
tid: 2
sätt: bild = attityd
bedöm: F5.O1 ej: Du gav Gustaf ett motiv: att hon är trött på jobbet. Det du faktiskt vet är att mejlet var en rad långt. Motivet lade du till.
logg: Du sa att Edith verkar trött på jobbet.
nästa: A7.forklaringar

### val stressad: ”Hon är nog stressad. Det har varit mycket med leveranserna.”
detalj: Vänligt, och det skyddar Edith. Det är fortfarande en gissning om varför, och Gustaf kan börja planera efter den.
tid: 2
sätt: bild = stressad
bedöm: F5.O1 delvis: Det är generöst, men det är fortfarande ett motiv du lagt till. En vänlig tolkning styr också hur andra läser det som hänt.
logg: Du sa att Edith nog är stressad.
nästa: A7.forklaringar

### val beskriv: ”Hon svarade på kundens fråga inom en halvtimme, med rätt tid, på en rad. Varför det blev så kort vet jag inte än.”
detalj: Det är exakt, och det låter nästan som ett försvar. Gustaf ville ha ett omdöme.
tid: 2
sätt: bild = oppen
bedöm: F5.O1 visat: Du beskrev det som står i mejlet: svarstid, innehåll och längd. Du sa att orsaken är okänd, och lämnade plats för fler förklaringar.
logg: Du beskrev vad Edith svarade, utan att gissa varför.
nästa: A7.forklaringar

## A7.forklaringar: Innan du gör något
läge: övning
klocka: onsdag vecka 9 10.00
ledtråd: Vilka andra förklaringar finns, och går någon av dem att kontrollera?

[om bild = attityd] Gustaf nickade, som om du bekräftat något han redan misstänkt, och sa att han tar det med Ediths chef.

[om bild = stressad] Gustaf sa att ni kanske behöver förstärka till våren. Han lät som om saken var löst.

[om bild = oppen] Gustaf sa ”hm” och gick tillbaka till sitt rum. Han lämnade dörren öppen.

Du har en halvtimme innan veckomötet. Kundtjänstens utkorg ligger öppen på skärmen bredvid. Det är en lång lista av mejl som skickats sedan i måndags.

### val policy: Skicka en påminnelse till alla i kundtjänsten om hur ett kundmejl ska se ut, med hälsning och signatur
detalj: Fem minuter, och ingen pekas ut. Alla vet vem den är till.
tid: 5
bedöm: F5.O2 ej: Påminnelsen bygger på en förklaring, att Edith inte vet hur ett mejl ska se ut. Du prövade inte om det stämmer innan du agerade.
logg: Du skickade en påminnelse om hur kundmejl ska se ut.
nästa: A7.nytt

### val kollega: Fråga Viggo, som sitter bredvid Edith, om hon har verkat sur på sistone
detalj: Fem minuter. Han ser henne varje dag. Det blir ett samtal om Edith utan Edith.
tid: 5
bedöm: F5.O2 delvis: Du sökte en annan bild, men frågade efter en tolkning, inte efter något som går att kontrollera. Nu finns det två gissningar i stället för en.
logg: Du frågade en kollega om Edith verkat sur.
nästa: A7.nytt

### val utkorgen: Skriv upp tre möjliga förklaringar och kontrollera den som går: hur ser de andra mejlen i utkorgen ut sedan i tisdags?
detalj: En kvart med en lista mejl, när du har veckomötet att förbereda. Det känns som att leta ursäkter åt någon.
tid: 15
lär: du: a7_mallen
bedöm: F5.O2 visat: Du prövade fler förklaringar innan du drog en slutsats: attityd, stress och att något i systemet ändrats. Den sista gick att kontrollera. Fler mejl såg likadana ut.
logg: Du gick igenom utkorgen och såg att fler mejl saknade hälsning.
nästa: A7.nytt

## A7.nytt: Efter lunch
läge: övning
klocka: onsdag vecka 9 13.10
ledtråd: Vad säger det nya om bilden från i morse?

[om vet du a7_mallen] tanke: Tre andra mejl sedan i tisdags ser likadana ut: ingen hälsning, ingen signatur. Alla skickade från mobilen.

Efter lunch kommer ett mejl från IT till hela företaget: ”Efter uppdateringen i tisdags försvinner hälsningsfras och signatur i svar som skickas från mobilappen. Felet är rättat i eftermiddag.”

Edith kommer förbi din plats med muggen. Hon har sett kundens klagomål nu.

edith: ”Jag skrev från mobilen på väg från tandläkaren. De hade bråttom. Jag skrev ’Hej’ och mitt namn, jag lovar.”

Gustaf står i dörren till sitt rum. Han har också sett mejlet från IT.

gustaf: ”Hon borde ändå ha läst igenom innan hon skickade.”

### val halla: Håll med Gustaf om att man läser igenom innan man skickar, och föreslå att ni påminner henne om det
detalj: Det är en bra regel, och det är lättare att inte gå emot honom.
tid: 0
bedöm: F5.O3 ej: Det nya säger att mejlet hon skrev inte var det kunden fick. Du höll fast vid den del av den första bilden som nu är det minsta i saken.
logg: Du höll med Gustaf om att hon borde ha läst igenom.
nästa: A7.slut

### val slapp: Säg att det var IT:s fel och att ni kan glömma det
detalj: Det skonar Edith. Kunden tror fortfarande att de blev avspisade.
tid: 0
bedöm: F5.O3 delvis: Du ändrade bilden av Edith, men lade ner frågan i stället för att se vad den nya uppgiften betyder: att kunden fortfarande har fel bild.
logg: Du sa att det var IT:s fel och att ni kan glömma det.
nästa: A7.slut

### val uppdatera: Säg till Gustaf vad som är nytt: kunden fick ett mejl som systemet hade klippt. Föreslå att Edith ringer kunden och förklarar, och att kundtjänsten inte svarar från mobilen förrän felet är rättat
detalj: Har du sagt något annat i morse får du ta tillbaka det, och Gustaf får höra att hans stora kund klagade på ett fel i systemet.
tid: 5
sätt: uppdaterat
bedöm: F5.O3 visat: Du ändrade din bedömning när ny information kom, och sa det till den som bar din första bild. Och du såg vad den nya uppgiften betyder för kunden.
logg: Du berättade för Gustaf vad som var nytt och föreslog vad ni gör.
nästa: A7.slut

## A7.slut: Fredag
läge: övning
klocka: fredag vecka 9 15.00
kort: kalla_attribution

[om uppdaterat] Edith ringde kunden på onsdagen. Kunden skickade en bild från bygget på fredagen: montörerna framför en vägg av nya skåp, med tummarna upp. Under stod: ”Tack för förklaringen.”

[om inte uppdaterat] Kunden har inte hört av sig igen. Edith skriver långa mejl nu, med tre hälsningsfraser, och läser dem högt för sig själv innan hon skickar.

tanke: Övningen är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

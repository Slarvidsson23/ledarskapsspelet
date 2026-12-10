---
fall: B7
titel: Två dagar av Sixtens tid
arena: naringsliv
ansvar: medarbetare
erbjudande: ovning
etikett: Steg B, övning: Två dagar av Sixtens tid
färdighet: F11
kriterier: P1, P2, P3
uppdrag: Du är analytiker på ett energibolag. För att din prognos ska bli klar behöver du två dagar av en dataingenjör i ett annat team, och han har ingen skyldighet att ge dem.
---

// Övning för F11, nivå 7 (steg B). Det lockande felet är att argumentera bara utifrån det egna behovet, och att
// gå över huvudet när kollegan tvekar (post 17, 18). Två strategier är rimliga beroende på vad kollegan oroar
// sig för. Signalerna finns i scenen, och en ledtråd namnger principen.

## person sixten
namn: Sixten Wiik
roll: dataingenjör i plattformsteamet
mandat: Bestämmer själv över sin tid inom teamets prioriteringar. Har en egen leverans om tre veckor.

## person lotta
namn: Lotta Fors
roll: chef för plattformsteamet
mandat: Sixtens chef. Prioriterar teamets arbete.

## fakta
b7_oro: Sixten oroar sig för att hans leverans om tre veckor ska bli sen, och för att han förra gången han hjälpte ett annat team fick förvalta lösningen i ett år efteråt.
b7_vinst: Den tabell du behöver skulle också ersätta ett manuellt steg i Sixtens egen leverans, som han annars måste göra varje vecka.
dok_prognos: Underlag: Din plan | Prognosen ska till ledningen fredag vecka 12. ¶ Behövs: en tabell med timdata från mätarna, som bara plattformsteamet kan bygga. Uppskattning: två dagar. ¶ Plattformsteamets tavla: Sixten, ”Mätardata v2”, leverans vecka 13.

## B7.start: Innan du frågar
läge: övning
klocka: måndag vecka 10 10.00
nytt fall: ja
underlag: dok_prognos
ledtråd: Vad behöver Sixten, och vad oroar han sig för? Vet du det?
kort: kalla_paverka

Prognosen är din första som ska till ledningen. Du har gjort allt du kan göra själv. Det som saknas är en tabell som bara plattformsteamet kan bygga, och i plattformsteamet är det Sixten som kan mätardatan.

Du har pratat med honom två gånger, båda gångerna vid kaffemaskinen och båda gångerna om cyklar. Han har en leverans om tre veckor. Det står på tavlan utanför deras rum, med hans namn och en röd prick.

### val argument: Skriv till Sixten med alla skäl till att prognosen är viktig: ledningen, fredagen, vad som står på spel
detalj: En kvart att skriva. Skälen är goda, och han förstår att det är bråttom. Det är dina skäl.
tid: 15
bedöm: F11.P1 ej: Alla skäl handlar om ditt behov. Du vet inte vad Sixten behöver eller oroar sig för, och han har ingen skyldighet att ge dig något.
logg: Du skrev till Sixten om varför prognosen är viktig.
nästa: B7.strategi

### val tavlan: Läs plattformsteamets tavla och ärenden, så att du vet vad han håller på med
detalj: En halvtimme. Du får veta vad han arbetar med, men inte vad han tycker om det.
tid: 30
bedöm: F11.P1 delvis: Du tog reda på något om hans läge, vilket är mer än de flesta gör. Men vad han oroar sig för står inte på tavlan.
logg: Du läste plattformsteamets tavla.
nästa: B7.strategi

### val fraga: Fråga Sixten vid kaffet hur hans leverans går, och vad som skulle göra den svårare eller lättare, innan du säger vad du behöver
detalj: Tio minuter, och det kan kännas som att du smyger in en begäran. Han kan märka att du vill något.
tid: 10
lär: du: b7_oro
lär: du: b7_vinst
bedöm: F11.P1 visat: Du tog reda på vad han behöver och oroar sig för innan du föreslog något: leveransen, och att bli fast med något i ett år. Och att tabellen kan spara honom ett steg.
logg: Du frågade Sixten om hans leverans innan du sa vad du behövde.
nästa: B7.strategi

## B7.strategi: Hur du frågar
läge: övning
klocka: tisdag vecka 10 09.30
ledtråd: Vilket sätt passar Sixten och den här frågan? Vad händer om du går över honom?

[om vet du b7_oro] tanke: Han oroar sig för leveransen och för att bli fast med något. Tabellen skulle ta bort ett manuellt steg ur hans egen leverans.

Det är din chef som har sagt att prognosen är viktig. Hon har också sagt att hon kan prata med Lotta, Sixtens chef, om det behövs. Det skulle gå fort.

### val lotta: Be din chef prata med Lotta, så att Sixten får det som en prioritering
detalj: Det går fort, och Lotta kan ge honom tid. Sixten får höra det från sin chef innan han hört det från dig.
tid: 5
bedöm: F11.P2 ej: Du gick över huvudet på Sixten innan han fått frågan. Det kan ge dig tiden, men han har inte fått säga något, och han kommer att minnas det.
logg: Du bad din chef prata med Lotta.
nästa: B7.nej

### val sak: Visa Sixten siffrorna: hur mycket bättre prognosen blir med tabellen, och be om två dagar
detalj: En halvtimme att förbereda. Det är starka argument, och han är en person som gillar siffror.
tid: 30
bedöm: F11.P2 delvis: Sakargument passar honom, men de svarar bara på ditt behov. Det han oroar sig för, leveransen och förvaltningen, finns inte med.
logg: Du visade Sixten siffrorna och bad om två dagar.
nästa: B7.nej

### val tillsammans: Föreslå Sixten att ni bygger tabellen så att den också ersätter hans manuella steg, att du skriver dokumentationen och att den förvaltas hos dig
om: vet du b7_vinst
detalj: Du tar på dig förvaltningen, och det kan bli ditt år av underhåll i stället för hans. Det tar längre tid att förbereda.
tid: 30
sätt: samrad
bedöm: F11.P2 visat: Du valde samråd utifrån vad han oroar sig för, och föreslog något som båda har skäl att stödja: hans steg försvinner, och förvaltningen blir inte hans.
logg: Du föreslog en tabell som också hjälper Sixten, med förvaltningen hos dig.
nästa: B7.nej

### val samtal: Be Sixten om en kvart: säg vad du behöver och fråga vad som skulle göra det möjligt för honom, innan du ber om tiden
om: inte vet du b7_vinst
detalj: En kvart av hans tid, och han kan säga att inget gör det möjligt. Du kommer utan ett färdigt förslag.
tid: 15
lär: du: b7_oro
lär: du: b7_vinst
sätt: samrad
bedöm: F11.P2 visat: Du valde samråd med någon som inte har skyldighet att hjälpa dig, och lät hans villkor forma förslaget. Då kom det fram vad han oroar sig för, och att tabellen kan hjälpa honom också.
logg: Du bad Sixten om en kvart för att höra vad som skulle göra det möjligt.
nästa: B7.nej

## B7.nej: Sixten tvekar
läge: övning
klocka: tisdag vecka 10 14.00
ledtråd: Har Sixten verkligt utrymme att säga nej?

Sixten skriver tillbaka efter lunch.

notis: ”Jag förstår att det är viktigt. Men jag vet inte om jag hinner före min leverans. Kan jag fundera?”

Det är fyra dagar kvar innan du måste börja på det sista av prognosen.

### val tryck: Svara att ledningen väntar och att du verkligen behöver svar i dag
detalj: Du får ett svar fortare, och det är sant att det är bråttom. Han frågade om han fick fundera.
tid: 2
bedöm: F11.P3 ej: Du ökade trycket när han tvekade. Det gör det svårare för honom att säga nej, och lättare för honom att säga ja och mena nej.
logg: Du sa att du behöver svar i dag.
nästa: B7.slut

### val nar: Svara: ”Absolut. Kan du säga till senast torsdag? Om det inte går, hjälper det mig att veta vem mer som kan mätardatan.”
detalj: Du ger bort två av dina fyra dagar, och du kan få ett nej. Om det blir nej måste du börja om med någon annan.
tid: 2
sätt: utrymme
bedöm: F11.P3 visat: Han fick ett verkligt utrymme att säga nej, med en tid, och du visade att ett nej leder till ett annat sätt, inte till ett problem för honom.
logg: Du gav Sixten till torsdag och frågade vem mer som kan.
nästa: B7.slut

### val lotta_nu: Svara ”Självklart” och be samtidigt din chef ta det med Lotta, ifall han säger nej
detalj: Du är vänlig mot honom och har en reserv. Han får veta att du gick till hans chef när Lotta tar upp det.
tid: 5
bedöm: F11.P3 ej: Utrymmet att säga nej är bara på ytan. Om han tvekar ska hans chef bestämma åt honom.
logg: Du gav Sixten tid och bad samtidigt din chef ta det med Lotta.
nästa: B7.slut

## B7.slut: Fredag vecka 12
läge: övning
klocka: fredag vecka 12 13.00
kort: kalla_paverka

[om samrad och utrymme] Tabellen blev klar på onsdagen. I Sixtens leverans står det nu en rad mindre i den manuella checklistan. Han har skrivit ”tack för dokumentationen” i ärendet, vilket är det längsta han skrivit till någon.

[om samrad och inte utrymme] Tabellen blev klar. Sixten svarar kortare än förut i ärendet, och han har slutat komma till kaffet klockan tio.

[om inte samrad] Prognosen går till ledningen med en fotnot: ”Timdata saknas, uppskattat från dygnsdata.”

tanke: Övningen är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

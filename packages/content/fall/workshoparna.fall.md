---
fall: D4
titel: Workshoparna
arena: naringsliv
ansvar: samordnare
erbjudande: ovning
etikett: Steg D, övning: Workshoparna
färdighet: F16
kriterier: Y1, Y2, Y3
uppdrag: Du leder ett projekt som ska ta fram ett nytt bokningssystem åt en kedja av tandvårdskliniker. Tre månader, sex workshoppar med kliniker.
---

// Övning för F16, nivå 14 (steg D). Det lockande är att behålla ledningen för att det känns tryggt, att
// delegera arbetet men behålla besluten, och att ta tillbaka vid första problem (post 2, 93, 72). Följderna syns
// över veckor. Få ledtrådar.

## person signe
namn: Signe Hall
roll: verksamhetsutvecklare
mandat: Arbetade som tandsköterska i tolv år innan hon kom till företaget. I projektet sedan start.

## person bertil_k
namn: Bertil Kron
roll: klinikchef hos kunden
mandat: Kundens kontaktperson. Tar emot projektet.

## fakta
d4_signe: Signe har arbetat på fyra av kundens kliniker och vet hur bokningen faktiskt går till vid receptionen, också det som inte står i någon process.
d4_klagomal: Bertil säger att den första workshopen blev för detaljerad för klinikcheferna. Tandsköterskorna tyckte att det var första gången någon förstod dem.
dok_projekt: Underlag: Projektplanen | Sex workshoppar med kliniker, en varannan vecka. ¶ Du: projektledare, leder workshopparna enligt planen. ¶ Signe: verksamhetsutvecklare, tidigare tandsköterska. ¶ Budget för workshopparna: 60 000 kr, du attesterar.

## D4.start: Vem leder
läge: övning
klocka: måndag vecka 3 09.00
nytt fall: ja
underlag: dok_projekt
ledtråd: Vem är bäst placerad att leda samtalet med klinikerna?
kort: kalla_fordela

Projektrummet har en vägg full av gula lappar från förstudien. På varje lapp står ett problem som någon på en klinik har berättat om. Signe har skrivit hälften av dem, med en handstil som lutar framåt.

Du har lett workshoppar förut. Det står i planen att du gör det här också. Det känns tryggt; du vet hur man håller i en whiteboardpenna och när man ska ta paus.

Signe sitter mittemot dig och läser en lapp om väntrumstider.

signe: ”Den här. Det här händer varje måndag i Kungsbacka. Receptionen dubbelbokar för att patienterna inte kommer. Ingen skriver ner det.”

Hon sätter tillbaka lappen.

### val sjalv: Led workshopparna själv, som det står i planen
detalj: Du vet hur det går till, och kunden har fått din plan. Det är det tryggaste.
tid: 0
bedöm: F16.Y1 ej: Du behöll ledningen för att det står i planen och känns tryggt. Signe vet hur bokningen går till på klinikerna; du vet hur man leder en workshop.
logg: Du ledde workshopparna själv.
nästa: D4.mandat

### val hjalp: Led workshopparna själv, och be Signe hjälpa till med frågorna
detalj: Hon får vara med och bidra, och du har fortfarande kontroll. Det är så det brukar göras.
tid: 15
bedöm: F16.Y1 delvis: Du ser att Signe kan något du inte kan, men behåller ledningen. Klinikerna kommer att prata med dig och titta på henne.
logg: Du bad Signe hjälpa till med frågorna.
nästa: D4.mandat

### val signe: Fråga Signe om hon vill leda workshopparna, med dig som stöd
detalj: Du ger bort det du är bra på, och kunden har fått en annan plan. Hon kan säga nej.
tid: 30
lär: du: d4_signe
sätt: signe
bedöm: F16.Y1 visat: Du kände igen att Signe är bättre placerad: hon har stått i receptionen och vet det som inte står i någon process. Klinikerna lyssnar på någon som har varit en av dem.
logg: Du frågade Signe om hon ville leda workshopparna.
nästa: D4.mandat

## D4.mandat: Vad hon får
läge: övning
klocka: onsdag vecka 3 14.00
ledtråd: Har hon uppgiften, eller också besluten?

[om signe] Signe sa ja efter en dag. Hon sa att hon hade väntat på frågan, och sedan att hon var rädd för den.

[om inte signe] Signe har börjat skriva frågor till workshopparna. Hon frågar om hon får boka lokalen själv.

Workshopparna kostar pengar: lokal, fika, ersättning till klinikerna för personal som går ifrån. Det är du som attesterar budgeten.

### val godkann: Låt Signe planera allt, och godkänn varje upplägg och utgift innan det gäller
detalj: Du har ansvaret för budgeten, och det är en trygghet för henne också. Hon får vänta på dig.
tid: 10
bedöm: F16.Y2 ej: Du delegerade arbetet men behöll besluten. Signe får göra planerna, men inte bestämma över dem.
logg: Du lät Signe planera och godkände varje beslut.
nästa: D4.krisen

### val fraga: Ge Signe uppgiften, och säg att hon kan fråga dig om hon behöver något
detalj: Fritt och förtroendefullt. Hon vet inte vad hon får bestämma själv, eller hur mycket pengar som finns.
tid: 5
bedöm: F16.Y2 delvis: Du lämnade över uppgiften, men inte tydligt besluten. Utan att veta budgeten och mandatet får hon fråga om allt ändå.
logg: Du gav Signe uppgiften och sa att hon kan fråga.
nästa: D4.krisen

### val mandat: Ge Signe mandat över upplägget och 60 000 kronor att disponera, och boka en halvtimme varannan fredag där hon säger vad hon behöver av dig
detalj: Du ger bort budgeten du ansvarar för. Om något går fel är det fortfarande du som får förklara det.
tid: 15
sätt: mandat
bedöm: F16.Y2 visat: Du lämnade över på riktigt: uppgiften, besluten och pengarna, och stöd på en bestämd tid.
logg: Du gav Signe mandat, budget och en tid för stöd.
nästa: D4.krisen

## D4.krisen: Efter första workshopen
läge: övning
klocka: måndag vecka 5 08.30
ledtråd: Vad behöver hon nu, och vad behöver du?

Bertil ringer klockan halv nio på måndagen. Han är vänlig, som man är när man ska säga något obekvämt.

bertil_k: ”Workshopen i torsdags … Klinikcheferna tyckte att det blev väldigt detaljerat. Kan du inte hålla i nästa?”

Signe sitter i rummet bredvid. Du ser henne genom glasväggen. Hon har inte hört samtalet.

### val ta_over: Säg till Bertil att du tar nästa workshop
detalj: Kunden är nöjd, och du vet att du kan. Signe får veta det i efterhand.
tid: 2
bedöm: F16.Y3 ej: Du tog tillbaka uppgiften vid första problemet, utan att prata med den som har den.
logg: Du sa till Bertil att du tar nästa workshop.
nästa: D4.slut

### val lat_vara: Säg till Bertil att Signe leder dem, och låt det vara
detalj: Du står bakom henne, och det är hennes uppdrag. Hon vet inte att kunden har synpunkter.
tid: 2
sätt: latit
bedöm: F16.Y3 delvis: Du tog inte tillbaka uppgiften, vilket är bra. Men du följde inte upp, och Signe får inte veta det hon behöver för nästa.
logg: Du sa att Signe leder dem och lät det vara.
nästa: D4.slut

### val folja_upp: Säg till Bertil att du tar det med Signe. Gå in till henne, berätta vad han sa och fråga vad hon tänker göra och vad hon behöver av dig.
detalj: Tio minuter och ett samtal som kan göra henne osäker. Hon kan vilja lämna tillbaka uppdraget.
tid: 10
lär: du: d4_klagomal
sätt: uppfoljt
bedöm: F16.Y3 visat: Du följde upp utan att ta tillbaka: hon fick veta vad kunden sa, och fick själv välja vad hon gör, med dig tillgänglig.
logg: Du berättade för Signe vad Bertil sa och frågade vad hon behöver.
nästa: D4.slut

## D4.slut: Mars
läge: övning
klocka: fredag vecka 13 16.00
kort: kalla_fordela

[om mandat och uppfoljt] Sista workshopen har två delar: en för klinikcheferna på trettio minuter och en för receptionerna på två timmar. Signe delade upp den själv efter Bertils samtal. På väggen sitter en ny lapp i hennes handstil: ”Måndagar i Kungsbacka: löst.”

[om uppfoljt och inte mandat] Workshopparna blev bättre efter Bertils samtal. Signe frågade om lov för varje ändring, och den sista blev en vecka sen.

[om latit] Workshopparna fortsatte som den första. Bertil ringde en gång till, och sedan inte mer. Signe fick aldrig veta varför klinikcheferna slutade komma.

[om inte uppfoljt och inte latit] Du ledde de sista workshopparna. De gick bra. Signe har sökt en tjänst i ett annat projekt.

tanke: Övningen är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

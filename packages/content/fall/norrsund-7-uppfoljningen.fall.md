---
fall: N7
titel: Uppföljningen
arena: offentlig
spår: norrsund
ansvar: samordnare
erbjudande: ovning
efter: N5
etikett: Spåret i Norrsund, steg D: Uppföljningen
färdighet: F16
kriterier: Y1, Y2, Y3
uppdrag: Therese har bett dig leda granskningen av alla beslut efter riktlinjen. Den ska vara klar i februari. Du får bestämma hur, men inte vad besluten ska bli.
---

// Spåret i Norrsund, fall 7 av 8 (steg D, F16). Här möts följderna. saga_beroende och saga_utrymme avgör om
// Saga tvekar eller redan har en plan. Kemal kan erbjuda hjälp (Ärendedragningen) och Inga-Lill kan vara
// med eller emot (Sagas torsdag). Det lockande felet är att leda själv för att chefen frågade en, eller att
// lämna över uppgiften men behålla besluten.

## fakta
n7_metod: Sagas metod: för varje beslut jämförs bedömt behov i utredningen med beviljad tid, och det noteras om en individuell bedömning finns.
n7_tid: Therese kan avsätta en dag i veckan till granskningen, december till februari.
n7_gransen: Den som granskar kan föreslå omprövning, men det är den som fattade beslutet som omprövar det. Riktlinjen ändras bara av nämnden.
dok_uppdrag: Underlag: Uppdrag från socialnämnden | Granska samtliga beslut om städ efter riktlinjen från augusti, cirka 110 stycken. ¶ Redovisning: nämndens möte i februari. ¶ Förvaltningen föreslår vem som leder arbetet. ¶ Anteckning från Therese: ”Kan du ta det här? Du får bestämma hur.”

## N7.start: Uppdraget
läge: övning
klocka: måndag vecka 49 08.30
nytt fall: ja
underlag: dok_uppdrag
ledtråd: Vem har kunskapen, och vem har förtroendet för just den här uppgiften?
kort: kalla_fordela, jamforelse_leda_lata

[om n5_i_tid] Nämnden gav uppdraget på torsdagens möte. Therese har skrivit ut det och lagt det på ditt skrivbord med en gul lapp.

[om inte n5_i_tid] Nämnden gav uppdraget först i december, efter att två av besluten överklagats. Ett av dem var Gunvors. Therese har lagt det på ditt skrivbord med en gul lapp.

tanke: Therese frågade dig. Det betyder inte att det är du som ska leda det.

[om saga_utrymme >= 2] Saga har redan skickat ett dokument till dig: Hur vi kan granska resten. Det är tre sidor och har en tabell.

[om saga_beroende >= 1] Saga har frågat två gånger om du vet vad som händer med granskningen. Hon har inte gjort något mer med den sedan torsdagen.

### val sjalv: Leda det själv. Therese frågade dig, och du har överblicken.
detalj: Det blir som Therese tänkt sig, och du vet att det blir gjort.
tid: 2
sätt: n7_ledare = du
bedöm: F16.Y1 ej: Den som har metoden och har gjort jobbet är Saga. Att chefen frågade dig säger något om vem hon litar på, inte om vem som är bäst placerad.
logg: Du bestämde dig för att leda granskningen själv.
nästa: N7.therese

### val ingalill: Föreslå Inga-Lill, som kan praxis bättre än någon och har störst förtroende i gruppen
detalj: Det gör det lättare för henne att ta det, och ingen ifrågasätter henne.
tid: 2
sätt: n7_ledare = ingalill
bedöm: F16.Y1 delvis: Inga-Lill har förtroendet och kunskapen om praxis, men hon fattade många av besluten som ska granskas. Hon är rätt person att vara med, inte att leda.
logg: Du föreslog att Inga-Lill leder granskningen.
nästa: N7.therese

### val saga: Föreslå Saga som ledare, med Inga-Lill som stöd i praxis och Kemal för listorna
detalj: Hon är ny och har aldrig lett något. Therese kan undra varför du inte tar det du blev ombedd att ta.
tid: 5
sätt: n7_ledare = saga
lär: du: n7_metod
öka: saga_utrymme 1
bedöm: F16.Y1 visat: Saga har metoden och vet var mönstret finns. Inga-Lill har praxis, Kemal har listorna. Du lät uppgiften avgöra vem som leder, inte vem som blev tillfrågad.
logg: Du föreslog Saga som ledare med Inga-Lill och Kemal som stöd.
nästa: N7.therese

## N7.therese: Samtidigt hos Therese
läge: övning
perspektiv: therese
klocka: måndag vecka 49 12.15

Therese äter lunch vid skrivbordet. Förvaltningschefen ringde i morse och frågade hur det kunde bli så här. Hon svarade att riktlinjen kom innan hon börjat, vilket var sant, och kändes som en ursäkt.

Hon har varit chef i åtta månader. Hon vet inte än vem i gruppen hon kan luta sig mot.

[om n7_ledare = saga] Hon fick ett förslag om att Saga ska leda. Hennes första tanke var att det är för riskabelt. Hennes andra tanke var att det var Saga som såg det, och ingen annan.

[om n7_ledare = du] Hon fick ett ja. Det var skönt. Hon tänker inte mer på det.

[om n7_ledare = ingalill] Hon fick ett förslag om Inga-Lill. Hon undrar om Inga-Lill själv vill granska sina egna beslut.

### val vidare: Vidare
nästa: N7.overlamning

## N7.overlamning: Att lämna över
läge: övning
klocka: tisdag vecka 49 10.00
ledtråd: Vad får den som leder bestämma, med vilken tid, och var går gränsen?

[om n7_ledare = saga] Therese sa ja. Saga sitter mittemot dig med Thereses mejl utskrivet. Hon har strukit under ordet ”leder”.

[om n7_ledare = du] Therese sa att det var bra. Du har bokat ett möte med Saga, eftersom hon har metoden.

[om n7_ledare = ingalill] Inga-Lill sa nej. ”Jag ska inte granska mig själv.” Therese bad Saga leda i stället. Saga sitter mittemot dig.

[om n4_kemal] Kemal har skickat ett kort mejl: ”Om ni behöver hjälp med listorna har jag tid i januari.”

### val sag_till: ”Det är ditt nu. Säg till om du behöver något.”
detalj: Det visar att du litar på henne, och hon slipper ha dig över axeln.
tid: 1
bedöm: F16.Y2 delvis: Uppgiften är överlämnad, men inte tiden, inte vad hon får bestämma och inte var gränsen går. Den som är ny ber sällan om något.
logg: Du sa till Saga att det är hennes nu.
nästa: N7.januari

### val kolla: ”Du gör granskningen, och så går vi igenom varje beslut tillsammans innan det går vidare.”
detalj: Det är tryggt för henne och för dig, och ingenting blir fel.
tid: 1
öka: saga_beroende 1
bedöm: F16.Y2 ej: Allt hon gör passerar dig. Då leder hon inte granskningen, hon utför den åt dig.
logg: Du sa att ni går igenom varje beslut tillsammans.
nästa: N7.januari

### val mandat: ”Du har en dag i veckan till februari. Du bestämmer metoden och vem som gör vad. Omprövningen gör den som fattat beslutet, riktlinjen är nämndens. Vi ses en kvart varje fredag, och du bestämmer vad vi pratar om.”
detalj: Det blir mycket på en gång för någon som aldrig lett något. Du lämnar ifrån dig något Therese bad dig ta.
tid: 10
sätt: n7_mandat
lär: du: n7_tid
lär: du: n7_gransen
öka: saga_utrymme 1
bedöm: F16.Y2 visat: Du gav henne mandat, tid och stöd på en bestämd tid, och sa var gränsen går. Det är mer än uppgiften.
logg: Du gav Saga tid, mandat, en gräns och en fast avstämning.
nästa: N7.januari

## N7.januari: Mötet i januari
läge: övning
klocka: torsdag vecka 3 14.00
ledtråd: Hur står du bakom henne utan att ta över?

Granskningen är halvvägs. Saga har bokat ett möte med dem som fattat besluten.

[om saga_talat] Inga-Lill har tagit med sig sina egna anteckningar från augusti, ett kollegieblock med gula flikar. Hon säger att hon vill förstå var hon tänkte fel.

[om inte saga_talat] Inga-Lill har armarna i kors och kollegieblocket från augusti framför sig.

ingalill: ”Två av de där besluten är rätt. Här gör vi hembesök innan vi skriver, det har vi alltid gjort. Det står bara inte i beslutet.”

Hon slår upp blocket. Vid det ena namnet står det, i hennes prydliga handstil: ”Sonen städar varannan vecka. Vill inte ha främmande i sovrummet.” Det är en individuell bedömning. Den finns bara inte där granskningen letar.

Saga börjar svara. Hon tappar tråden. Hon tittar på dig.

[om saga_beroende >= 2] Det är inte första gången. Hon har tittat på dig på varje möte.

### val ta: Ta över ordet och avgör frågan om de två besluten
detalj: Du kan praxis och Inga-Lill lyssnar på dig. Det går fort, och Saga slipper.
tid: 2
öka: saga_beroende 1
förtroende: saga +1 | Någon räddade henne. | 7
bedöm: F16.Y3 ej: Du räddade mötet och tog tillbaka ledningen. Alla i rummet såg vem som avgör.
logg: Du tog över och avgjorde frågan.
nästa: N7.slut

### val tyst: Säga ingenting. Det är hennes möte.
detalj: Du tar inte över, och det är viktigt att hon får leda på riktigt.
tid: 0
förtroende: saga -1 | Hon tittade på någon som inte svarade. | 7
bedöm: F16.Y3 delvis: Du tog inte över, men du stod inte heller bakom henne. När hon tittade på dig fick hon tystnad.
logg: Du sa ingenting.
nästa: N7.slut

### val bakom: ”Saga leder det här. Saga, vad behöver du veta om de två besluten för att kunna avgöra det?”
detalj: Det kan bli en lång tystnad, och hon kan uppleva att du sätter henne på plats.
tid: 2
sätt: n7_bakom
öka: saga_utrymme 1
förtroende: saga +1 | Någon stod bakom henne och lämnade ordet tillbaka. | 7, 41
bedöm: F16.Y3 visat: Du visade inför Inga-Lill vem som leder, och gav Saga en fråga att arbeta med i stället för ett svar.
logg: Du sa att Saga leder och frågade vad hon behöver veta.
nästa: N7.slut

## N7.slut: Februari
läge: övning
klocka: torsdag vecka 7 13.30

[om saga_utrymme >= 4] Saga redovisar granskningen för nämnden själv. Hon har en lapp i handen och tittar på den två gånger. Bo Göransson frågar om metoden, och hon svarar utan att se på någon annan.

[om saga_utrymme < 4 och saga_beroende < 2] Saga och du redovisar granskningen tillsammans. Hon tar siffrorna, du tar slutsatserna. När Bo Göransson frågar om metoden tittar hon på dig.

[om saga_beroende >= 2 och saga_utrymme < 4] Du redovisar granskningen för nämnden. Saga sitter längst bak. Efteråt frågar hon om du vill att hon gör något mer.

[om n7_bakom] På mötet i januari tog det fyrtio sekunder innan Saga svarade. Sedan bad hon Inga-Lill gå igenom brukarna en i taget. Efter mötet lade hon till en kolumn i granskningen: anteckningar utanför beslutet. Tre beslut till visade sig vara riktiga. De andra tog Inga-Lill själv till omprövning, ett i taget, med blocket bredvid.

efterord: Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

---
fall: M1
titel: Två saker på en gång
arena: naringsliv
ansvar: samordnare
erbjudande: kapitel
etikett: Nytt kapitel: Två saker på en gång
varför: Tre saker pågår samtidigt i en kundtjänst, och bara en av dem går inte att göra senare. Du väljer ordningen, och den som får vänta behöver veta varför.
uppdrag: Du är teamledare i kundtjänsten på ett energibolag. Klockan 13.00 pågår tre saker samtidigt. Du väljer i vilken ordning, och varje val kostar tid.
---

// Övning för F1 (fas 3e, flera fall samtidigt). Tre trådar pågår på en gång: ett prisutskick som kan vara fel och
// går 13.20 (tidskritiskt, bara Ulrika kan stoppa det), ett löfte till Oskar om återkoppling 13.00 (kan vänta om
// han får besked) och kön (syns och låter, men kan vänta en kvart). Bedömningen gäller ordningen och hur
// invändningen förs fram, med det spelaren visste när hon valde.

## fakta
m1_sms: Prisutskicket till två tusen kunder går 13.20. Ulrika Ström godkände det i går, och bara hon kan stoppa det.
m1_osaker: Dalia såg felet i förhandsvisningen. Ingen har jämfört med den nya prislistan.
m1_dalia_vill: Dalia vill inte bli nämnd förrän det är kontrollerat. Hon fick en anmärkning för ett felaktigt ärende förra veckan.
m1_lofte: Du lovade Oskar återkoppling på hans första kvalitetsgranskning i dag 13.00. Du flyttade den redan en gång, i fredags.
m1_dok: Underlag: Utskicket 13.20, förhandsvisning | ”Från den 1 januari är ditt nya elpris 1,89 kr per kWh.” ¶ Mottagare: 2 014. ¶ Godkänt av Ulrika Ström, onsdag 16.42.

## person dalia
namn: Dalia Nasser
roll: kundtjänstmedarbetare
mandat: Har inget mandat över utskicken. Har arbetat här i tre år och läser allt som går ut.

## person ulrika
namn: Ulrika Ström
roll: kundservicechef
mandat: Godkänner utskicken och kan stoppa dem.

## person oskar
namn: Oskar Berg
roll: ny kundtjänstmedarbetare
mandat: Ny sedan sex veckor. Väntar på sin första återkoppling.

## M1.start: Tio i ett
läge: övning
klocka: torsdag 12.55
nytt fall: ja
underlag: m1_dok
ledtråd: Vad av det här går inte att göra senare?

Väggskärmen ovanför kundtjänsten lyser gul: fjorton kunder väntar. Någon har ställt en burk med kanelbullar bredvid skrivaren, och ingen hinner ta.

Du har ätit lunch vid skrivbordet, en matlåda som var godare i går. Runt omkring dig pratar sex personer samtidigt i sina headset, med den lugna, lite för vänliga rösten man har när kunden är arg.

Dalia kommer fram med headsetet runt halsen. Hon ställer sig snett bakom dig, så att hon inte syns från kön.

dalia: ”Prisutskicket som går 13.20. Det står 1,89 kronor per kilowattimme. Jag tror att det nya priset är 1,98.”

notis: Oskar, 12.56: ”Vi ses 13.00 för genomgången av mina samtal? Jag har förberett mig!!”

tanke: Du lovade Oskar 13.00. Du flyttade det redan en gång.

### val fraga: Fråga Dalia hur säker hon är, och hur hon vill att det förs fram
detalj: Två minuter, och Dalia står utanför kön medan fjorton kunder väntar. Klockan är tio i ett, och Oskar är redan på väg till mötesrummet.
tid: 2
lär: du: m1_sms
lär: du: m1_osaker
lär: du: m1_dalia_vill
lär: du: m1_lofte
sätt: m1_fragat
förtroende: dalia +1 | Du frågade innan du gjorde något med det hon sa.
logg: Du frågade Dalia hur säker hon var och hur hon ville bli nämnd.
nästa: M1.dalia

### val direkt: Tacka Dalia och ta det därifrån
detalj: Dalia kan gå tillbaka till kön direkt, och det är du som får ta det vidare. Hon behöver inte stå och förklara sig.
lär: du: m1_sms
lär: du: m1_lofte
logg: Du tackade Dalia och tog det därifrån.
nästa: M1.nav

## M1.dalia: Dalia
läge: övning
klocka: torsdag 12.57

dalia: ”Jag såg det i förhandsvisningen. Jag har inte jämfört med prislistan.” Hon snurrar på sladden till headsetet. ”Och säg inte att det var jag förrän vi vet. Jag fick en anmärkning förra veckan.”

### val vidare: Tillbaka till skrivbordet
nästa: M1.nav

## M1.nav: Tre saker samtidigt
läge: övning
klocka: torsdag 13.00
reflektion: Vilken av sakerna kunde vänta, och vad behövde den som väntade för att kunna göra det?

Väggskärmen ovanför kundtjänsten räknar kön i stora siffror. Någon har satt upp en lapp under den med texten ”Andas”, och någon annan har ritat en smiley.

[om m1_ko] notis: Kön: sex väntande.

[om inte m1_ko] notis: Kön: fjorton väntande.

[om m1_chef och m1_sent och inte m1_oskar] tanke: Ulrika skulle titta efter lunch. Klockan är 13.10.

[om inte m1_chef och inte m1_ko och inte m1_oskar] tanke: Utskicket går om tjugo minuter. Oskar sitter redan i mötesrummet.

[om m1_ko och inte m1_chef] tanke: Klockan är 13.15. Kön är nere på sex. Utskicket går om fem minuter.

[om m1_oskar och inte m1_chef] tanke: Klockan är 13.30. Utskicket gick för tio minuter sedan.

[om m1_chef och inte m1_sent] Ulrika har pausat utskicket. Hon jämför med prislistan själv.

[om m1_besked och inte m1_oskar] notis: Oskar, 13.02: ”Inga problem, jag lyssnar på ett samtal till under tiden.”

[om m1_oskar] Oskar har gått tillbaka till sin plats.

### val chef: Gå till Ulrika nu. Utskicket går 13.20.
detalj: Utskicket går 13.20, och Ulrika är den enda som kan stoppa det. Oskar sitter i mötesrummet och vet inte var du är.
om: inte m1_chef och inte m1_oskar
tid: 5
nästa: M1.ulrika

### val besked: Skicka Oskar ett kort besked först: ”Ett utskick måste stoppas. Jag kommer 13.30.”
om: inte m1_besked och inte m1_oskar
detalj: En minut. Oskar får vänta en halvtimme till, för andra gången den här veckan, och utskicket kommer en minut närmare.
tid: 1
sätt: m1_besked
förtroende: oskar +1 | Han fick veta varför och när, i stället för att sitta och vänta.
logg: Du skickade Oskar ett besked med en ny tid.
nästa: M1.nav

### val oskar_forst: Sätt dig med Oskar som du lovat. Utskicket får vänta.
om: inte m1_oskar och inte m1_chef
detalj: En halvtimme. Du håller löftet till Oskar, som har förberett sig och som du redan svikit en gång. Dalia var inte säker.
tid: 30
sätt: m1_oskar
sätt: m1_sent
förtroende: oskar +1 | Du kom när du hade lovat.
bedöm: F1.K2 ej: Du visste att utskicket går 13.20 och att bara Ulrika kan stoppa det. Halvtimmen med Oskar var halvtimmen Ulrika behövde. Oskar kunde ha väntat om han fått ett besked; utskicket kunde inte vänta.
logg: Du satte dig med Oskar först.
nästa: M1.oskar

### val ko: Gå in i kön en kvart. Fjorton kunder väntar.
om: inte m1_ko och inte m1_chef
detalj: En kvart. Fjorton kunder väntar, och alla i rummet ser att du hjälper till där det märks mest.
tid: 15
sätt: m1_ko
logg: Du gick in i kön först.
nästa: M1.nav

### val chef_sent: Gå till Ulrika, fast utskicket redan har gått
detalj: Utskicket har gått till två tusen kunder. Det kan fortfarande gå att rätta, men då måste någon erkänna att det var fel.
om: inte m1_chef och m1_oskar
tid: 5
nästa: M1.sent

### val oskar: Sätt dig med Oskar
detalj: Du lovade honom genomgången i dag, och han har förberett sig.
om: inte m1_oskar och m1_chef
tid: 30
sätt: m1_oskar
nästa: M1.oskar

### val ko_efter: Gå in i kön en kvart
detalj: Kön står still, och dina medarbetare har inte haft paus sedan elva.
om: inte m1_ko och m1_chef
tid: 15
sätt: m1_ko
logg: Du hjälpte till i kön.
nästa: M1.nav

### val klar: Det som återstår kan vänta till i morgon
detalj: Du har gjort det som brann, och resten är inte akut. Det har varit en lång dag redan.
om: m1_chef och m1_oskar
nästa: M1.slut

## M1.ulrika: Ulrikas rum
läge: övning
klocka: torsdag 13.05
ledtråd: Vad vet ni, och vad vet ni inte än?

Ulrika äter en sallad framför skärmen med gaffeln i vänster hand och musen i höger. Hennes dörr står på glänt, och på den sitter en lapp: ”Knacka om det brinner”. Utskicket ligger uppe i ett fönster med en grön knapp som det står ”Schemalagd” på.

[om m1_ko] tanke: Det är fem minuter kvar.

ulrika: ”Ja?”

### val saklig: ”Utskicket kan ha fel pris: 1,89 i stället för 1,98. Vi har inte jämfört med prislistan. Kan du pausa det tills vi har gjort det?”
detalj: Säger både det ni vet och det ni inte vet. Det tar längre tid att säga, och Ulrika har en gaffel i handen.
om: m1_fragat och inte m1_ko
sätt: m1_chef
sätt: m1_paus
förtroende: ulrika +1 | Hon fick veta vad som var känt och vad som inte var det, och ett förslag.
förtroende: dalia +1 | Hennes namn kom inte upp innan det var kontrollerat, som hon bad om.
bedöm: F1.K2 visat: Du gick till den som kunde stoppa utskicket med tid kvar, sa vad som var känt och vad som återstod att kontrollera, och föreslog en paus i stället för ett stopp.
bedöm: F1.K3 visat: Dalia bad att inte bli nämnd förrän det var kontrollerat. Ulrika behövde sakfrågan, inte namnet, för att kunna pausa.
logg: Du bad Ulrika pausa utskicket tills priset var kontrollerat, utan att nämna Dalia.
nästa: M1.nav

### val saklig_ofragad: ”Utskicket kan ha fel pris: 1,89 i stället för 1,98. Vi har inte jämfört med prislistan. Kan du pausa det tills vi har gjort det?”
detalj: Säger både det ni vet och det ni inte vet. Det tar längre tid att säga, och Ulrika har en gaffel i handen.
om: inte m1_fragat och inte m1_ko
sätt: m1_chef
sätt: m1_paus
förtroende: ulrika +1 | Hon fick veta vad som var känt och vad som inte var det, och ett förslag.
bedöm: F1.K2 visat: Du gick till den som kunde stoppa utskicket med tid kvar, sa vad som var känt och vad som återstod att kontrollera, och föreslog en paus i stället för ett stopp.
bedöm: F1.K3 delvis: Ulrika fick sakfrågan utan namn, och det räckte. Men du visste inte hur Dalia ville bli nämnd. Det var en tur att valet blev rätt.
logg: Du bad Ulrika pausa utskicket tills priset var kontrollerat.
nästa: M1.nav

### val saklig_ko: ”Utskicket kan ha fel pris: 1,89 i stället för 1,98. Vi har inte jämfört med prislistan. Kan du pausa det tills vi har gjort det?”
detalj: Säger både det ni vet och det ni inte vet. Det tar längre tid att säga, och Ulrika har en gaffel i handen.
om: m1_fragat och m1_ko
sätt: m1_chef
sätt: m1_paus
förtroende: dalia +1 | Hennes namn kom inte upp innan det var kontrollerat, som hon bad om.
bedöm: F1.K2 delvis: Du sa vad som var känt och vad som återstod, och föreslog en paus. Men kön fick kvarten först. Kön syns och hörs, men den klarade en kvart till; utskicket gjorde det inte, och Ulrika fick fem minuter i stället för tjugo.
bedöm: F1.K3 visat: Dalia bad att inte bli nämnd förrän det var kontrollerat. Ulrika behövde sakfrågan, inte namnet, för att kunna pausa.
logg: Du bad Ulrika pausa utskicket, med fem minuter kvar.
nästa: M1.nav

### val saklig_ko_ofragad: ”Utskicket kan ha fel pris: 1,89 i stället för 1,98. Vi har inte jämfört med prislistan. Kan du pausa det tills vi har gjort det?”
detalj: Säger både det ni vet och det ni inte vet. Det tar längre tid att säga, och Ulrika har en gaffel i handen.
om: inte m1_fragat och m1_ko
sätt: m1_chef
sätt: m1_paus
bedöm: F1.K2 delvis: Du sa vad som var känt och vad som återstod, och föreslog en paus. Men kön fick kvarten först. Kön syns och hörs, men den klarade en kvart till; utskicket gjorde det inte, och Ulrika fick fem minuter i stället för tjugo.
bedöm: F1.K3 delvis: Ulrika fick sakfrågan utan namn, och det räckte. Men du visste inte hur Dalia ville bli nämnd. Det var en tur att valet blev rätt.
logg: Du bad Ulrika pausa utskicket, med fem minuter kvar.
nästa: M1.nav

### val namn: ”Dalia säger att priset är fel. Du måste stoppa utskicket.”
detalj: Kort och tydligt, och Ulrika vet vem hon kan fråga om detaljerna. Dalia får äran för det hon såg.
sätt: m1_chef
sätt: m1_paus
sätt: m1_namn
förtroende: dalia -1 | Hennes namn kom upp innan det var kontrollerat.
bedöm: F1.K2 delvis: Du kom i tid, men sa det som säkert. Ulrika kan inte skilja det kontrollerade från det misstänkta, och ”stoppa” är mer än vad som behövs.
bedöm: F1.K3 ej: Ulrika behövde inte namnet för att agera. Nu står Dalia som avsändare för något ingen har kontrollerat.
logg: Du sa till Ulrika att Dalia sa att priset var fel.
nästa: M1.nav

### val tona: ”Det kanske är något med priset i utskicket, men det är säkert inget. Vill du titta efter lunch?”
detalj: Ulrika slipper avbryta lunchen för något som kanske är inget, och du har inte skrämt upp någon i onödan.
sätt: m1_chef
sätt: m1_sent
bedöm: F1.K2 ej: Du tonade ner något du inte visste var litet. ”Efter lunch” är efter 13.20, och Ulrika fick inget skäl att titta nu.
logg: Du sa till Ulrika att det säkert var inget.
nästa: M1.nav

## M1.sent: Ulrikas rum, för sent
läge: övning
klocka: torsdag 13.35

Salladen är uppäten, och kartongen ligger i papperskorgen. Fönstret på Ulrikas skärm är grått nu. Det står ”Skickat 13.20. 2 014 mottagare.”

ulrika: ”Ja?”

### val saklig_sent: ”Utskicket kan ha haft fel pris. Vi har inte kontrollerat det än. Kan vi jämföra med prislistan nu, och förbereda en rättelse om det behövs?”
detalj: Ärligt om läget, och ett förslag på nästa steg. Ulrika får veta att du visste om det före 13.20.
sätt: m1_chef
förtroende: ulrika +1 | Hon fick veta vad som var känt, och ett förslag för det som gick att göra nu.
bedöm: F1.K3 visat: Ulrika fick sakfrågan och ett förslag, utan att Dalias namn kom upp innan det var kontrollerat.
logg: Du berättade för Ulrika om priset efter att utskicket gått.
nästa: M1.nav

### val namn_sent: ”Dalia säger att priset var fel. Det har redan gått ut.”
detalj: Kort, och Ulrika vet vem hon kan fråga. Det var Dalias upptäckt, och det är bra att den syns.
sätt: m1_chef
sätt: m1_namn
förtroende: dalia -1 | Hennes namn kom upp innan det var kontrollerat.
bedöm: F1.K3 ej: Ulrika behövde inte namnet för att agera. Nu står Dalia som avsändare för något ingen har kontrollerat.
logg: Du sa till Ulrika att Dalia sa att priset var fel.
nästa: M1.nav

### val forsiktigt_sent: ”Har du prislistan nära? Jag vill dubbelkolla ett pris i utskicket med dig.”
detalj: Försiktigt, och ingen pekas ut innan ni vet. Om priset är rätt har ni inte gjort någon stor sak av det.
sätt: m1_chef
bedöm: F1.K3 visat: Dalias namn kom inte upp innan det var kontrollerat.
bedöm: F1.K2 delvis: Ulrika får inte veta att utskicket kan ha fel pris, eller att det redan gått till 2 014 mottagare. Hon kan inte avgöra om en rättelse behövs.
logg: Du bad Ulrika dubbelkolla ett pris i utskicket med dig.
nästa: M1.nav

## M1.oskar: Genomgången
läge: övning
klocka: torsdag 13.30

[om m1_besked] Oskar har sitt block uppslaget. ”Jag hann lyssna på ett samtal till. Det med kvinnan som ville säga upp sig. Jag tror jag förstår vad jag gjorde fel där nu.”

[om inte m1_besked och m1_chef] Oskar sitter i mötesrummet med blocket. Han har väntat i en halvtimme utan att veta varför. Han säger ”det är lugnt” två gånger.

[om inte m1_chef] Oskar har ritat en tabell över sina samtal, med färger. Han har tagit med två kanelbullar, en till dig.

Ni går igenom fem samtal. Han skriver ner allt du säger.

### val vidare: Tillbaka till skrivbordet
nästa: M1.nav

## M1.slut: Klockan fyra
läge: övning
klocka: torsdag 16.00
kort: jamforelse_vanta_eskalera

[om m1_paus] Ulrika jämförde med prislistan. Priset i utskicket var fel. Det rättade utskicket gick 13.45, och ingen kund ringde om det.

[om m1_sent] Priset i utskicket var fel. Rättelsen gick 15.10. Fram till dess ringde fyrtio kunder, och kön låg på tjugo hela eftermiddagen.

[om m1_namn] Dalia säger hej när hon går hem, men hon stannar inte vid ditt skrivbord som hon brukar.

[om inte m1_namn och m1_fragat] Dalia stannar vid ditt skrivbord på väg hem. ”Tack för att du inte sa att det var jag. Det var ju rätt, visste du det?”

[om m1_besked] Oskar har skrivit en sammanfattning av genomgången och skickat den till dig. Överst står: ”Tack för att du sa till.”

[om inte m1_besked och m1_chef] Oskar har skickat ett meddelande: ”Tack för genomgången.” Ingenting mer.

tanke: Tre saker pågick samtidigt, och bara en av dem gick inte att göra senare. Den som fick vänta behövde veta varför och till när.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

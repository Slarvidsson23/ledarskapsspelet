---
fall: B5
titel: Vi tittar på det
arena: naringsliv
ansvar: samordnare
erbjudande: ovning
etikett: Steg B, övning: Vi tittar på det
färdighet: F10
kriterier: V1, V2, V3
uppdrag: Du leder veckomötet i kundtjänsten på ett försäkringsbolag. Alla vet att kön av obesvarade klagomål växer, och mötet håller på att ta slut.
---

// Övning för F10, nivå 6 (steg B). Det lockande felet är att avsluta med att alla vet om problemet, så att
// ingen gör något (post 28), och att tro att ett ja betyder att alla menar samma sak (post 41, 42).
// Signalerna finns i scenen, och en ledtråd namnger principen.

## person nadja
namn: Nadja Lind
roll: handläggare
mandat: Har behörighet till klagomålssystemet och kan sortera kön.

## person hampus
namn: Hampus Öst
roll: handläggare
mandat: Arbetar mest med telefon. Har varit på avdelningen i elva år.

## fakta
b5_olika: Nadja tänker sig att hon svarar på alla 63 klagomål. Hampus tänker sig att ni bara tar de som är äldre än trettio dagar, där det finns en lagstadgad svarstid.
dok_mote: Underlag: Dagordningen, veckomötet | 1. Siffror för veckan. ¶ 2. Klagomålskön: 63 obesvarade, varav 14 äldre än 30 dagar. Svarstiden enligt riktlinjen: 30 dagar. ¶ 3. Övrigt. ¶ Mötet slutar 10.00. Klockan är 09.54.

## B5.start: Punkt två
läge: övning
klocka: onsdag vecka 9 09.54
nytt fall: ja
underlag: dok_mote
ledtråd: Vem gör det, om ingen namnges?

Det är sex minuter kvar av mötet, och punkt två har tagit fyrtio. Alla har sagt att kön är ett problem. Alla har sagt att de inte har tid. Någon har sagt att det var bättre förr, när det fanns en som bara tog klagomålen.

Nadja sitter med laptopen öppen och klagomålssystemet på skärmen. Det är hon som har behörighet att sortera kön. Hampus har redan rest sig halvvägs och tittar på telefonen, där sju samtal väntar.

hampus: ”Så vi tittar på det, alltså?”

Folk börjar samla ihop sina koppar.

### val tittar: ”Ja. Vi tittar på det allihop, så tar vi det nästa vecka.”
detalj: Alla får gå i tid, och ingen känner sig utpekad. Det är så punkten har avslutats de senaste tre veckorna.
tid: 1
bedöm: F10.V1 ej: När alla tittar på det tittar ingen. Fem personer vet om kön, och var och en kan tro att någon annan tar den.
logg: Du avslutade med att ni tittar på det allihop.
nästa: B5.uppfoljning

### val sjalv: ”Jag tar det, om Nadja ger mig behörigheten i dag. Nadja, går det?”
detalj: Tydligt, och ingen annan behöver ta på sig mer. Du har tre andra uppdrag den här veckan, men behörigheten löser du nu i stället för sedan.
tid: 2
sätt: agare = du_nadja
bedöm: F10.V1 visat: Det finns en ägare, och du ordnade det ägarskapet hänger på: behörigheten, med en fråga till den som kan ge den och en möjlighet för henne att säga nej. Ett annat sätt än att låta Nadja äga det: mer på ditt bord, men frågan stannar hos någon som vill ta den.
logg: Du tog det och bad Nadja om behörigheten.
nästa: B5.uppfoljning

### val nadja: ”Nadja, du har behörigheten. Kan du äga det här till nästa möte? Säg om det inte går, så hittar vi någon annan.”
detalj: En minut. Nadja kan uppleva det som att hon får det för att hon satt med laptopen öppen. Hon kan säga nej inför alla.
tid: 1
sätt: agare = nadja
bedöm: F10.V1 visat: En namngiven person med behörigheten fick frågan, med en tid, och med en möjlighet att säga nej. Nästa steg har en ägare.
logg: Du bad Nadja äga det till nästa möte.
nästa: B5.uppfoljning

## B5.uppfoljning: Hur ni vet
läge: övning
klocka: onsdag vecka 9 09.57
ledtråd: När vet ni om det har blivit gjort?

[om agare = nadja] Nadja nickar långsamt.

nadja: ”Okej. Jag kan börja i morgon.”

[om agare = du] Nadja säger att hon kan ge dig behörighet, någon gång.

[om agare = du_nadja] Nadja nickar. Du har behörigheten före lunch.

[om inte agare] Ingen säger något. Hampus är redan i dörren.

Tre minuter kvar.

### val hor_av: ”Hör av er om det dyker upp något.”
detalj: Inget mer att boka in, och alla kan gå. Det har ingen tid och ingen plats.
tid: 1
bedöm: F10.V2 ej: Uppföljningen lämnas öppen. Ingen vet när ni ser om det blivit gjort, eller vem som frågar.
logg: Du sa att de kan höra av sig.
nästa: B5.samma

### val nar_jag: ”Jag följer upp när jag hinner.”
detalj: Du tar ansvar för uppföljningen. ”När jag hinner” har inte hänt de senaste tre veckorna.
tid: 1
bedöm: F10.V2 delvis: Det finns någon som följer upp, men ingen tid. Utan ett datum är det en avsikt, inte en överenskommelse.
logg: Du sa att du följer upp när du hinner.
nästa: B5.samma

### val punkt: ”Vi har det som första punkt nästa onsdag, fem minuter. Hur många som är kvar, och vad som behövs.”
detalj: Det tar fem minuter av nästa möte, och det blir synligt för alla om inget hänt. Det kan kännas som kontroll.
tid: 1
sätt: uppfoljning
bedöm: F10.V2 visat: Uppföljningen har en tid, en plats och en fråga. Alla vet när ni ser om det blev gjort.
logg: Du satte klagomålen som första punkt nästa möte.
nästa: B5.samma

## B5.samma: Vad det betyder
läge: övning
klocka: onsdag vecka 9 09.59
ledtråd: Har alla uppfattat samma sak? Vad är det som har bestämts?

Hampus vänder sig om i dörren.

hampus: ”Bra. Så de gamla tar vi först.”

Nadja tittar upp från skärmen. Hon säger ingenting, men hennes hand stannar på tangentbordet.

nadja: ”Ja.”

Det låter som samma sak. Det kan också vara två.

### val bra: ”Bra, då är vi överens. Tack alla.”
detalj: Mötet slutar i tid, och alla sa ja. Du har sett Nadjas hand stanna.
tid: 0
bedöm: F10.V3 ej: Ni utgår från att ni förstått samma sak, trots ett tecken på motsatsen. Hampus sa ”de gamla”, Nadja sa ja, och ingen av er vet vad den andra menar.
logg: Du avslutade mötet med att ni är överens.
nästa: B5.slut

### val forstatt: ”Har alla förstått?”
detalj: En sekund, och alla får chansen att säga något. Alla säger ja, som man gör när ett möte ska ta slut.
tid: 0
bedöm: F10.V3 delvis: Du frågade, men på ett sätt där svaret alltid blir ja. Frågan visar inte om ni menar samma sak.
logg: Du frågade om alla förstått.
nästa: B5.slut

### val sammanfatta: ”Så att vi menar samma sak: Nadja svarar först på de fjorton som är äldre än trettio dagar, och tar resten om det finns tid. Stämmer det?”
detalj: Mötet drar över med en minut, och Hampus står kvar i dörren med sju samtal i kö. Nadja kan säga att hon tänkt sig något annat.
tid: 2
lär: du: b5_olika
sätt: samma_bild
bedöm: F10.V3 visat: Du sa vad som har bestämts med egna ord och frågade om det stämmer. Då kom det fram att Nadja tänkt svara på alla 63, och Hampus på de fjorton.
logg: Du sammanfattade vad som bestämts och frågade om det stämde.
nästa: B5.slut

## B5.slut: Nästa onsdag
läge: övning
klocka: onsdag vecka 10 09.00
kort: kalla_overenskommelse

[om samma_bild och uppfoljning] Första punkten tar fyra minuter. De fjorton gamla är besvarade. Nadja har sorterat resten efter ärendetyp och föreslår att Hampus tar alla om resor, eftersom han kan dem.

[om samma_bild och inte uppfoljning] Ingen tar upp kön. Efter mötet hittar du ett mejl från Nadja: de fjorton gamla är besvarade, och hon undrar vad som händer nu.

[om inte samma_bild] Nadja har svarat på tjugo klagomål, de nyaste först, eftersom de var lättast. De gamla ligger kvar, och nu är de nitton. Hampus säger att han trodde att det var de gamla ni pratade om.

tanke: Övningen är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

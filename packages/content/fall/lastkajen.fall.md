---
fall: D1
titel: Lastkajen
arena: naringsliv
ansvar: samordnare
erbjudande: ovning
etikett: Steg D, övning: Lastkajen
färdighet: F15
kriterier: X1, X2, X3
uppdrag: Du leder plockgruppen på ett lager. Transportavdelningen klagar på sena avgångar, och din grupp har nyss fått en bonus för sin plocktakt.
---

// Övning för F15, nivå 13 (steg D). Felet uppstår i skarven mellan två grupper som var och en gör sitt bästa
// (post 49, 50, 48). Det som avgör syns i ett mönster över veckor och hos en grupp som inte är i rummet. Det
// lockande är att optimera den egna gruppens siffra. Få ledtrådar.

## person torbjorn
namn: Torbjörn Ekman
roll: lagerchef
mandat: Din chef. Satte bonusen för plocktakt i våras.

## person lisen
namn: Lisen Dahl
roll: transportledare
mandat: Planerar avgångarna från lastkajen. Sitter i transportavdelningens hus på andra sidan gården.

## fakta
d1_skarv: Var tredje försenad avgång de senaste sex veckorna började med att pallar från plock stod på fel port eller saknade sista etiketten. Plock blev snabbare samma veckor.
d1_lisen: Lisen säger att transport har bett om en sak i två år: att få veta klockan 15 vilka pallar som inte hinner bli klara, så att de kan planera om bilarna.
dok_d1_vecka: Underlag: Veckorapporten, vecka 38 | Plock: 412 rader i timmen, nytt rekord. Bonus utfaller. ¶ Transport: 14 försenade avgångar, mot 5 i våras. ¶ Kommentar från transport: ”Pallar på fel port igen.” ¶ Kontakt mellan avdelningarna: chefsmötet varannan måndag.

## D1.start: Rekordveckan
läge: övning
klocka: fredag vecka 38 15.00
nytt fall: ja
underlag: dok_d1_vecka
ledtråd: Var börjar de försenade avgångarna?
kort: kalla_samordna

Det är tårta i fikarummet. Någon har skrivit 412 med grädde, och siffran har börjat rinna åt höger. Torbjörn håller ett kort tal om att plock aldrig har varit snabbare.

Genom fönstret syns lastkajen. Två pallar står vid port fyra med transportens lapp på: ”Fel port. Igen.” Det har stått där sedan lunch.

Torbjörn klappar dig på axeln på väg ut.

torbjorn: ”Transport gnäller. Det gör de alltid. Fortsätt så här.”

### val takt: Fortsätt med det som ger resultat: håll uppe plocktakten och be gruppen vara noga med portarna
detalj: Gruppen är stolt, och bonusen är förtjänt. En påminnelse om portarna kostar ingenting.
tid: 5
bedöm: F15.X1 ej: Du optimerar den egna gruppens siffra. Rapporten visar att transportens förseningar ökade samma veckor som plock blev snabbare, och det säger något om skarven mellan er.
logg: Du höll uppe takten och påminde om portarna.
nästa: D1.kontakt

### val transport: Säg till Torbjörn att transport borde ta upp sina problem på chefsmötet
detalj: Det är den formella vägen, och den finns. Nästa chefsmöte är om tio dagar.
tid: 2
bedöm: F15.X1 delvis: Du ser att det finns ett problem mellan avdelningarna, men lägger det hos transport. Att det kan börja hos er står inte med.
logg: Du sa att transport borde ta upp det på chefsmötet.
nästa: D1.kontakt

### val monster: Gå igenom sex veckors förseningar mot era egna plocklistor: var börjar de?
detalj: En eftermiddag som du inte får betalt för i bonusen. Om du hittar något gör det tårtan mindre söt.
tid: 180
lär: du: d1_skarv
sätt: skarv
bedöm: F15.X1 visat: Du såg hur er snabbare plock hänger ihop med transportens förseningar: var tredje började vid er. Det syns bara när båda gruppernas siffror läggs bredvid varandra.
logg: Du jämförde förseningarna med plocklistorna.
nästa: D1.kontakt

## D1.kontakt: Andra sidan gården
läge: övning
klocka: måndag vecka 39 09.00
ledtråd: Vem på transport vet vad de behöver från er?

[om skarv] tanke: Var tredje försening började med en pall från plock. Ingen på plock har pratat med någon på transport på ett år.

Transportavdelningen ligger i ett eget hus på andra sidan gården. Du har varit där en gång, på en julfest. Det är Lisen som planerar avgångarna; du vet hur hon ser ut, men ni har aldrig pratat.

### val torbjorn: Be Torbjörn ta det med transportchefen på chefsmötet
detalj: Det är den väg som finns, och cheferna har mandatet. Det tar tio dagar, och ingen av dem planerar bilarna.
tid: 5
bedöm: F15.X3 delvis: Vägen finns och är rimlig, men den går förbi den som har informationen. Det Lisen vet kommer fram i andra hand, om alls.
logg: Du bad Torbjörn ta det på chefsmötet.
nästa: D1.overlamning

### val egen: Ta upp det med din egen grupp och be dem hitta en lösning
detalj: Det är er sak, och gruppen kan sina listor. Ni vet inte vad transport behöver.
tid: 30
bedöm: F15.X3 ej: Du stannar i den egna kretsen. Det som behövs för att laga skarven finns hos transport, och ingen frågar dem.
logg: Du bad din egen grupp hitta en lösning.
nästa: D1.overlamning

### val lisen: Gå över gården till Lisen och fråga vad transport behöver från plock
detalj: En halvtimme, och du kommer till ett hus där ni har ett rykte. Hon kan börja med att räkna upp allt plock har gjort fel.
tid: 30
lär: du: d1_lisen
sätt: lisen
bedöm: F15.X3 visat: Du byggde en kontakt där den saknades, till den som har informationen och planerar det din grupp påverkar.
logg: Du gick till Lisen och frågade vad transport behöver.
nästa: D1.overlamning

## D1.overlamning: Klockan tre
läge: övning
klocka: onsdag vecka 39 14.00
ledtråd: Hur vet ni att den andra sidan tagit emot det?

[om lisen] Lisen sa en sak, efter att ha räknat upp allt annat: att få veta klockan tre vilka pallar som inte hinner bli klara. Hon har bett om det i två år. Ingen på plock visste.

[om inte lisen] Transport har satt upp en ny lapp vid port fyra: ”Säg till i tid!!” Ingen vet vad i tid betyder.

### val mejl: Skicka ett mejl till transport varje eftermiddag med de pallar som är sena
detalj: Fem minuter om dagen, och allt blir skriftligt. Det går till en gemensam brevlåda som flera läser, eller ingen.
tid: 5
bedöm: F15.X2 ej: Mejlet lämnar över utan att ni vet om det togs emot. Den som planerar bilarna kan ha gått för dagen.
logg: Du började mejla sena pallar till transport.
nästa: D1.slut

### val fil: Lägg upp en gemensam fil för sena pallar. Klockan 15.00 varje dag markerar Lisen eller hennes ersättare raderna som lästa, och plock ringer om ingen har markerat.
detalj: Alltid aktuell, och ingen behöver vänta på ett samtal. Kvittensen finns i filen, och telefonen är reserven.
tid: 30
sätt: kvittens
sätt: d1_fil
bedöm: F15.X2 visat: Överlämningen har vad, vem och när, och en kvittens i filen. Uteblir den ringer plock. Båda sidor vet att den tagits emot, och en ersättare finns.
logg: Du lade upp en gemensam fil med en tid och en kvittens.
nästa: D1.slut

### val tre: Klockan 15.00 varje dag ringer plocks lagledare Lisen eller hennes ersättare och läser upp sena pallar. Lisen säger ”uppfattat”, och det skrivs i loggen.
detalj: Fem minuter om dagen för två personer, och plocks lagledare får ett samtal som ingen bett om. Det låter byråkratiskt.
tid: 15
sätt: kvittens
bedöm: F15.X2 visat: Överlämningen har vad, vem, när och en kvittens. Båda sidor vet att den tagits emot, och en ersättare finns.
logg: Du ordnade ett samtal klockan tre med kvittens.
nästa: D1.slut

## D1.slut: Sex veckor senare
läge: övning
klocka: fredag vecka 45 15.00
kort: kalla_samordna

[om kvittens och lisen] Plock gör 396 rader i timmen, och bonusen utfaller inte. Transport har fyra försenade avgångar på sex veckor. Lisen har skickat en låda kanelbullar över gården, med en lapp: ”15.00. Uppfattat.”

[om kvittens och inte lisen och inte d1_fil] Samtalet klockan tre görs varje dag. Lisen säger ”uppfattat”, men frågar en dag varför ni aldrig sagt vad som är klart.

[om kvittens och inte lisen och d1_fil] Filen fylls i varje dag, och Lisen markerar raderna klockan tre. En dag skriver hon en kommentar: varför står det aldrig vad som är klart?

[om inte kvittens] Plock slår ett nytt rekord, 421 rader i timmen. Transport har sexton försenade avgångar. På chefsmötet blir det en lång punkt.

tanke: Övningen är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

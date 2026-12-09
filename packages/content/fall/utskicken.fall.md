---
fall: M2
titel: Utskicken
arena: naringsliv
ansvar: samordnare
erbjudande: kapitel
efter: M1
etikett: Nytt kapitel: Utskicken
varför: Två saker på en gång, fem veckor senare. Ulrika vill ha en ny rutin för kundutskicken till onsdag, och nästa utskick går på torsdag. Frågan är om det var första gången.
uppdrag: Du är teamledare i kundtjänsten. Ulrika vill ha ett förslag till rutin för kundutskicken senast onsdag 15.00. Nästa utskick, fakturapåminnelsen, går torsdag 16.00.
---

// Fortsättning på Två saker på en gång (fas 3e). Prövar F3 (mönster, förankring, hållbarhet) som övning i
// kapitlet. Bågarna från M1 bär hit: hur Dalia blev nämnd (m1_namn, m1_fragat), om Oskar fick besked
// (m1_besked) och om utskicket hann pausas (m1_paus, m1_sent). Ulrikas förslag, två godkännanden, är den
// lockande vägen: det lägger till ett steg hos dem som aldrig har sett felen. Felen har alltid setts av någon i
// kundtjänsten som läste förhandsvisningen, och siffrorna klistras in för hand. Nästa utskick visar följden.

## person joel
namn: Joel Rask
roll: bygger kundutskicken på marknadsavdelningen
mandat: Bygger utskicken och bestämmer hur förhandsvisningen ser ut. Kan inte godkänna dem.

## fakta
m2_tid: Ulrika vill ha ett förslag senast onsdag 15.00. Fakturapåminnelsen till 3 400 kunder går torsdag 16.00.
m2_monster: Tre utskick av tjugotvå det senaste året fick rättas: fel förfallodag i mars, fel kundgrupp i september och fel pris i januari. Alla tre var godkända.
m2_vem: Alla tre felen sågs först av någon i kundtjänsten som läste förhandsvisningen. Två gånger var det Dalia, en gång Britt på kvällsskiftet, och den gången hann ingen säga något.
m2_godk: Ulrika läser utskicken för ton och innehåll. Hon jämför inte siffrorna med prislistan eller fakturasystemet.
m2_joel: Joel skriver in priser och datum för hand från ett kalkylark. Ingen lägger dem bredvid källan.
m2_dalia_minns: Dalia tror att det hänt förut, men hon minns inte när eller hur många gånger.
m2_mejl: Underlag: Mejl från Ulrika, måndag 08.12 | ”Efter januari vill jag att två chefer godkänner varje kundutskick, jag och Mattias på marknad. Kan du skriva ihop en rutin till onsdag 15.00? Fakturapåminnelsen går på torsdag och jag vill att den går enligt den nya rutinen.” ¶ Bifogat: Fakturapåminnelse februari, utkast. Mottagare: 3 400.
m2_logg: Underlag: Ärendeloggen, rättade utskick det senaste året | 14 mars: fakturapåminnelse med förfallodag 31 mars i stället för 28 mars. Rättelse samma dag. Sett av Dalia, kundtjänst. ¶ 9 september: erbjudande till fel kundgrupp, 600 mottagare. Rättelse nästa dag. Sett av Britt, kvällsskiftet, efter utskicket. ¶ 22 januari: nytt elpris 1,89 i stället för 1,98. Sett av kundtjänst. ¶ Godkänt av Ulrika Ström alla tre gångerna.

## M2.start: Måndag, fem veckor senare
läge: övning
klocka: måndag vecka 6 08.50
nytt fall: ja
underlag: m2_mejl
ledtråd: Var januari första gången?
kort: kalla_rutiner

Kaffemaskinen i kundtjänsten har fått en lapp: ”Avkalkas, använd fikarummet.” Ingen har tagit ner den, fast den avkalkades i fredags.

Ulrikas mejl ligger överst i inkorgen.

[om m1_sent] tanke: Efter januari fick Ulrika förklara de fyrtio samtalen för vd:n. Hon har inte nämnt det sedan dess, men hon har kört alla utskick själv.

[om m1_paus] tanke: I januari hann utskicket pausas. Ingen kund märkte något. Ulrika har ändå inte släppt det.

[om m1_namn] Dalia sitter med headsetet på redan, fast hennes pass börjar nio. Hon tittar inte upp när du går förbi.

[om inte m1_namn och m1_fragat] Dalia vinkar med en penna när du går förbi. På hennes skärm ligger förhandsvisningen av fakturapåminnelsen, redan uppe.

[om m1_besked] notis: Oskar, 08.47: ”God morgon! Jag har kvällsläsningen av utskicken den här veckan, om det spelar någon roll.”

[om inte m1_besked] Oskar har satt sig längst bort i rummet, nära fönstret. Han har kvällsläsningen av utskicken den här veckan, enligt schemat på whiteboarden.

tanke: Onsdag 15.00. Du har två teammöten och en kö som redan är gul.

### val logg: Gå igenom ärendeloggen för det senaste året: vilka utskick fick rättas, och vem såg felet först?
detalj: En och en halv timme i dag, och kön får klara sig utan dig. Ulrika bad om en rutin, inte en utredning.
tid: 90
lär: du: m2_tid
lär: du: m2_monster
lär: du: m2_vem
lär: du: m2_godk
sätt: m2_kollat = logg
bedöm: F3.U1 visat: Du tog reda på om det hänt förut innan du skrev något. Tre rättade utskick på ett år, alla godkända och alla först sedda i kundtjänsten, är ett mönster. Ulrikas förslag gäller januari; mönstret gäller alla tre.
logg: Du gick igenom ärendeloggen för det senaste året.
nästa: M2.logg

### val dalia: Fråga Dalia om hon har sett fel i utskicken förut
detalj: Kostar tio minuter. Dalia läser allt som går ut, men hon har ett pass att börja.
tid: 10
lär: du: m2_tid
lär: du: m2_dalia_minns
sätt: m2_kollat = dalia
bedöm: F3.U1 delvis: Dalia vet mer än någon om utskicken, och det var rätt att fråga henne. Men hennes minne är inte loggen. Du vet att det kan ha hänt förut, inte hur ofta eller vem som såg det.
logg: Du frågade Dalia om hon sett fel i utskicken förut.
nästa: M2.dalia

### val regel: Skriv rutinen som Ulrika vill: två chefer godkänner varje utskick
detalj: En kvart. Ulrika får det hon bad om, i god tid, och två par ögon är bättre än ett.
tid: 15
lär: du: m2_tid
sätt: m2_kollat = nej
bedöm: F3.U1 ej: Du skrev rutinen för januari utan att ta reda på om det hänt förut. Om felen har en gemensam orsak syns den inte i ett fall, och då vet du inte om två godkännanden hade stoppat något av dem.
logg: Du skrev en rutin med två godkännanden.
nästa: M2.forankra

## M2.logg: Ärendeloggen
läge: övning
klocka: måndag vecka 6 10.20
underlag: m2_logg

Loggen är en lång lista i ett grått system som ingen har gjort om sedan 2019. Tre rader har ordet ”rättelse”.

tanke: Alla tre var godkända. Ingen av gångerna var det den som godkände som såg felet.

tanke: Priset i januari kom från ett kalkylark. Förfallodagen i mars också. Någon skriver in dem för hand.

### val vidare: Skriv ner vad du hittat och gå tillbaka till kön
lär: du: m2_joel
nästa: M2.forankra

## M2.dalia: Dalia
läge: övning
klocka: måndag vecka 6 09.05

[om m1_namn] dalia: ”Jag läser dem. Mer än så vet jag inte.” Hon rättar till headsetet. ”Fråga loggen.”

[om inte m1_namn] dalia: ”Ja. Någon gång i våras var det ett datum, tror jag. Och något i höstas.” Hon rynkar pannan. ”Jag minns inte vad. Det står väl i loggen.”

tanke: Hennes pass börjar om fem minuter.

### val vidare: Tacka henne och gå tillbaka till skrivbordet
nästa: M2.forankra

## M2.forankra: Tisdag
läge: övning
paus: ja
klocka: tisdag vecka 6 13.00
ledtråd: Vilka ska använda rutinen, och vem beslutar?

Två i teamet är sjuka. Väggskärmen har varit röd sedan elva.

[om vet du m2_vem] tanke: Felen sågs alla tre gångerna av någon i kundtjänsten som läste förhandsvisningen. Ulrika godkände, men hon jämför inte siffrorna.

[om vet du m2_joel] tanke: Joel på marknad skriver in priserna för hand. Han har kanske aldrig hört talas om januari.

[om inte vet du m2_vem] tanke: Ulrika vill ha två godkännanden. Du vet inte om det hade hjälpt.

notis: Ulrika, 12.58: ”Hur går det med rutinen? Mattias säger ja till att godkänna.”

### val tillsammans: Ta en halvtimme med Dalia, Oskar och Joel om hur förhandsvisningen läses, och boka tio minuter med Ulrika i morgon före 15.00
detalj: Kostar en halvtimme för tre personer när kön är röd. Joel tycker att det är kundtjänstens sak.
tid: 30
lär: du: m2_joel
sätt: m2_med = alla
förtroende: joel -1 | Han fick lägga en halvtimme på något han inte tycker är hans fel.
förtroende: dalia +1 | Hon fick vara med och forma något hon gjort i tre år utan att någon frågat.
bedöm: F3.U2 visat: De som ska använda rutinen, de som läser förhandsvisningen och den som bygger den, formade den tillsammans. Ulrika, som beslutar, får se förslaget före 15.00. Det kostade en halvtimme av en röd kö och lite av Joels tålamod.
logg: Du tog fram förslaget med Dalia, Oskar och Joel och bokade tid med Ulrika.
nästa: M2.form

### val teamet: Bestäm med Dalia och Oskar hur kundtjänsten läser utskicken från och med torsdag, och berätta för Ulrika efteråt
detalj: En kvart. Det är ert arbete och ni kan börja direkt, men Ulrika bad om att få se förslaget först.
tid: 15
sätt: m2_med = teamet
förtroende: dalia +1 | Hon fick vara med och forma något hon gjort i tre år utan att någon frågat.
bedöm: F3.U2 delvis: De som läser utskicken var med, och det är där felen setts. Men Ulrika har bett om något annat och beslutar om utskicken, och Joel, som skriver in siffrorna, vet inte om det. En rutin som beslutaren hör talas om efteråt kan hon ändra tillbaka.
logg: Du bestämde med Dalia och Oskar hur ni läser utskicken.
nästa: M2.form

### val ulrika: Skicka ditt utkast till Ulrika och be henne besluta i dag
detalj: Fem minuter. Ulrika har frågat och beslutar, och kön är röd.
tid: 5
sätt: m2_med = ulrika
förtroende: ulrika +1 | Hon fick svar fort, på det hon frågat.
bedöm: F3.U2 ej: Ulrika kan besluta, men ingen av dem som läser förhandsvisningen eller bygger utskicken har varit med. Det går att besluta en rutin på fem minuter; att den används av den som sitter med kvällsläsningen går inte att besluta.
logg: Du bad Ulrika besluta om ditt utkast.
nästa: M2.form

## M2.form: Onsdag 14.40
läge: övning
paus: ja
klocka: onsdag vecka 6 14.40
ledtråd: Vad behöver den som läser förhandsvisningen klockan sju en kväll?

[om m2_med = alla] joel: ”Jag kan lägga priset och datumen från kalkylarket bredvid texten i förhandsvisningen. Det är en rad. Men då måste någon faktiskt titta på raden.”

[om m2_med = alla] oskar: ”Jag har kvällsläsningen den här veckan. Jag vet inte vad jag ska jämföra med. Jag läser om det låter bra.”

[om m2_med = teamet] dalia: ”Vi kan läsa noggrannare. Men vi har ingenting att jämföra siffrorna med.”

[om m2_kollat = nej] Ulrika har skrivit ut ditt utkast. Hon har strukit under ”två chefer” och skrivit ”bra” i marginalen.

[om m1_sent] ulrika: ”Jag vill inte förklara fyrtio samtal en gång till. Vad har du?”

[om inte m1_sent] ulrika: ”Tio minuter. Vad har du?”

### val enkel: Joel lägger siffrorna från källan bredvid texten i förhandsvisningen. Den som har kvällsläsningen jämför och skriver sitt namn. Ni går igenom de tre nästa utskicken tillsammans i mars.
detalj: Kostar Joel en rad per utskick och kvällsläsaren fem minuter. Ulrika får inte de två godkännandena hon bad om.
tid: 10
sätt: m2_rutin = enkel
förtroende: ulrika -1 | Hon fick inte det hon bad om, och hon ska förklara varför för Mattias.
bedöm: F3.U3 visat: Steget ligger där felen faktiskt har setts, hos den som läser förhandsvisningen, och kräver bara att två rader jämförs. Det har en ansvarig per utskick och en bestämd uppföljning i mars.
logg: Du föreslog att källans siffror visas i förhandsvisningen, att kvällsläsaren jämför och skriver sitt namn, och att ni följer upp i mars.
nästa: M2.senare

### val dubbel: Två chefer godkänner varje utskick, Ulrika och Mattias, med namn och tid i loggen
detalj: Kostar ingen i kundtjänsten något. Ulrika får det hon bad om, och det syns vem som godkänt.
tid: 10
sätt: m2_rutin = dubbel
förtroende: ulrika +1 | Hon fick den rutin hon bad om.
bedöm: F3.U3 ej: Två godkännanden lägger steget hos dem som läser för ton och innehåll. Inget i rutinen gör att någon jämför siffrorna med källan, och det var siffrorna som var fel.
logg: Du föreslog att två chefer godkänner varje utskick.
nästa: M2.senare

### val lista: En checklista med femton punkter som kvällsläsaren fyller i före varje utskick
detalj: Kostar kvällsläsaren en kvart per utskick. Allt finns med, från ton till mottagare.
tid: 10
sätt: m2_rutin = lista
bedöm: F3.U3 ej: Femton punkter tar en kvart, och den som har en kö att gå tillbaka till kryssar dem i ordning. Det som behövs, att två siffror jämförs med källan, blir en punkt av femton.
logg: Du föreslog en checklista med femton punkter.
nästa: M2.senare

### val sjalvgaende: Joel lägger siffrorna från källan bredvid texten i förhandsvisningen, och kundtjänsten jämför. Det är så enkelt att det sätter sig.
detalj: Kostar Joel en rad per utskick. Inget möte i mars, ingen lista över vems tur det är.
tid: 10
sätt: m2_rutin = sjalv
bedöm: F3.U3 delvis: Steget är enkelt och ligger där felen har setts. Men ingen bestämd person jämför vid varje utskick, och ingen tittar på om det används. Det som är allas uppgift blir lätt ingens den kvällen det behövs.
logg: Du föreslog att källans siffror visas i förhandsvisningen och att kundtjänsten jämför.
nästa: M2.senare

## M2.senare: Torsdag, två veckor senare
läge: övning
klocka: torsdag vecka 8 19.10
perspektiv: oskar

Oskar sitter kvar när de andra har gått. Det luktar avkalkningsmedel från fikarummet. Förhandsvisningen av mars fakturapåminnelse ligger uppe: 3 400 mottagare, går i morgon klockan åtta.

[om m2_rutin = enkel] Under texten finns en grå rad som inte fanns förut: ”Från fakturasystemet: förfallodag 31 mars.” I texten står det 30 mars. Han jämför en gång till, skriver ”Stämmer inte, se datum. /Oskar” och skickar till Joel. Joel svarar 19.40: ”Tack. Rättat.” Oskar skriver sitt namn under.

[om m2_rutin = dubbel] Två gröna bockar: Ulrika 15.02, Mattias 16.40. Oskar läser texten. Den låter bra. Han ser inte att förfallodagen är fel, för han vet inte vad den ska vara. På fredagen ringer sextio kunder.

[om m2_rutin = lista] Checklistan har femton rutor. Oskar kryssar ton, stavning, logotyp, länk, mottagargrupp. Vid punkt elva, ”siffror kontrollerade”, kryssar han för att de andra rutorna var ifyllda. På fredagen ringer sextio kunder.

[om m2_rutin = sjalv] Det finns en grå rad med förfallodagen under texten. Oskar vet inte om han ska titta på den eller om någon annan redan har gjort det. Dalia brukar. Dalia är ledig i dag. Han stänger förhandsvisningen. På fredagen ringer sextio kunder.

### val vidare: Tillbaka till dig själv
nästa: M2.slut

## M2.slut: Efteråt
läge: övning
kort: jamforelse_snabbt_forankrat

[om m2_rutin = enkel och m2_med = alla] I mars sitter ni fyra och går igenom de tre utskicken. Joel har gjort raden fetstilt. Ulrika säger att hon vill ha den i alla utskick, inte bara i fakturorna.

[om m2_rutin = dubbel] Ulrika skickar ett mejl till hela kundtjänsten om att rutinen ska skärpas. Det står inget i mejlet om vad som ska jämföras med vad.

[om m1_namn och m2_med = alla] Dalia stannar vid ditt skrivbord efter mötet. Hon säger ingenting om januari. Hon säger: ”Det var bra att vi fick vara med den här gången.”

tanke: Ulrika bad om en rutin för januari. Felet i januari var det tredje på ett år, och ingen av gångerna var det den som godkände som såg det.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

---
fall: H3
titel: Våren
arena: familj
ansvar: privat
erbjudande: kapitel
efter: H2
etikett: Nytt kapitel: Våren
varför: Pappas kök, ett halvår efter mötet. Spisvakten och hemtjänsten på kvällen var pappas egen plan, och nu ringer Anna och säger att han skickar hem dem. Övning och reflektion, inget intyg.
uppdrag: Det är april. Anna har hört från hemtjänsten att pappa skickar hem dem på kvällarna. Ni ses hos pappa på söndag.
---

// Tredje delen av familjekapitlet (fas 3e). Prövar F4 (uppföljning, orsak, ägarskap) i familjen, som övning.
// Det som infördes efter mötet i H1, spisvakt och hemtjänst klockan 18, har glidit av skäl som går att åtgärda:
// pappa äter klockan fem som han alltid gjort med mamma, det kommer en ny person nästan varje kväll, och
// spisvakten piper när han steker strömming. Den lockande vägen är att skärpa: fler besök, lås på spisen,
// boendet igen. Ägarskapet hör hemma hos den som bor där. Bengts båge (pb1_beslut) avgör hur lätt han säger
// vad han vill, och julen (h2_forslag) hur han tar emot ett barn som kommer med frågor.

## fakta
h3_anna_hort: Hemtjänsten har sagt till Anna att pappa ofta skickar hem dem på kvällen. Anna vet inte hur ofta.
h3_parm: I hemtjänstens pärm står det ”brukaren avböjer” vid elva av tjugoen kvällar i mars. Spisvaktens lampa är släckt; den har varit urkopplad sedan påsk.
h3_pappa_sager: Pappa säger att han klarar sig och att hemtjänsten kommer i onödan.
h3_orsak: Hemtjänsten kommer klockan sex. Pappa äter klockan fem, som han gjort i femtio år. I mars kom sju olika personer. Spisvakten piper och stänger av plattan när han steker strömming, så han drog ur sladden.
h3_dok: Underlag: Beslut från kommunen, november | Spisvakt i köket. ¶ Hemtjänst måndag till fredag klockan 18.00, tillsyn och stöd vid kvällsmåltid. ¶ Uppföljning: när den enskilde eller anhöriga begär det. ¶ Handläggare: Lena Öberg.

## H3.start: Lördag förmiddag
läge: övning
klocka: lördag vecka 16 10.15
nytt fall: ja
underlag: h3_dok
ledtråd: Vet ni hur det faktiskt går, eller bara att någon sagt något?
kort: kalla_rutiner

notis: Anna, 10.02: ”Hemtjänsten säger att pappa skickar hem dem. Igen. Jag orkar inte börja om med det här.”

[om vet du h1_anna_trott] tanke: Anna har sovit bättre sedan i november.

[om vet du h1_koren] tanke: Anna började i kören igen i januari. Torsdagarna är hennes igen.

[om pb1_beslut = vardighet] tanke: Spisvakten och kvällsbesöken var pappas eget förslag på mötet. Han sa det nästan ordagrant.

[om pb1_beslut = punkt] tanke: Pappa sa ja till allt på mötet. Han har inte sagt något om det sedan.

[om h2_forslag = du_ater] tanke: Du åt julmiddag hos honom. Han frågade om barnbarnen två gånger, och om hemtjänsten inte alls.

### val se: Kom en timme före Anna på söndag, fråga pappa hur det fungerar och titta i hemtjänstens pärm med honom
detalj: Din söndagsförmiddag. Pappa kan uppfatta det som att du kontrollerar honom.
tid: 60
lär: du: h3_anna_hort
lär: du: h3_parm
lär: du: h3_pappa_sager
sätt: h3_sett
förtroende: bengt +1 | Du kom och frågade honom, i stället för att höra det från någon annan.
bedöm: F4.H1 visat: Du tog reda på det med både uppgifter och den det gäller. Det Anna hört är en signal, inte ett mått; pärmen och pappa säger hur det faktiskt används.
logg: Du kom före Anna och tittade i pärmen med pappa.
nästa: H3.kok

### val anna: Ring Anna och fråga vad hemtjänsten har sagt
detalj: Tio minuter. Anna vet mest, men hon är redan trött, och det blir ännu ett samtal om pappa för henne.
tid: 10
lär: du: h3_anna_hort
förtroende: anna +1 | Hon fick berätta det hon burit på, och någon tog det på allvar.
bedöm: F4.H1 delvis: Anna är en viktig källa, men hon har hört det i andra hand. Du vet inte hur ofta det händer, om spisvakten används eller vad pappa själv säger.
logg: Du ringde Anna och frågade vad hemtjänsten sagt.
nästa: H3.sondag

### val lena: Skriv till Lena på kommunen och be om tätare besök och en spisvakt som inte går att stänga av
detalj: Fem minuter, och kommunen kan göra något redan i veckan. Det känns tryggare direkt.
tid: 5
lär: du: h3_anna_hort
sätt: h3_lena
bedöm: F4.H1 ej: Du vet inte hur ofta pappa skickar hem dem eller om spisvakten används. Att begära mer av samma sak bygger på att det är mängden som är fel.
logg: Du bad Lena om tätare besök och en spisvakt som inte går att stänga av.
nästa: H3.sondag

## H3.sondag: Söndag, hos pappa
läge: övning
paus: ja
klocka: söndag vecka 16 13.00

Anna har tagit med kanelbullar från Konsum. Pappa har ställt fram de finaste kopparna, de med guldkant, och en extra sockerskål fast ingen tar socker.

[om h3_lena] notis: Lena Öberg, söndag 08.14 (autosvar): ”Jag är tillbaka måndag. Ärenden om förändrad insats tas upp på uppföljningsmöte.”

tanke: Hemtjänstens pärm ligger på hallbyrån, under telefonkatalogen.

### val parm: Be pappa att ni tittar i pärmen tillsammans
detalj: Tio minuter av kaffet, och pappa kan uppfatta det som att ni kontrollerar honom. Anna ser trött ut.
tid: 10
lär: du: h3_parm
lär: du: h3_pappa_sager
logg: Du bad pappa att ni tittade i pärmen tillsammans.
nästa: H3.kok

## H3.kok: Köksbordet
läge: övning
klocka: söndag vecka 16 13.20
ledtråd: Varför slutade det fungera? Fråga innan något skärps.
reflektion: Vad hade ändrats sedan i november, och vem visste det?

[om h3_sett] Du kom klockan tolv. Pappa och du har pärmen uppslagen mellan er när Anna ringer på.

Pärmen har en rad per kväll, med datum, tid och signatur. Elva av raderna i mars är likadana:

notis: 18.05. Brukaren avböjer insats. /HT

Spisvaktens lilla lampa ovanför plattorna är släckt. Sladden ligger hoprullad bakom brödrosten.

[om pb1_beslut = vardighet] bengt: ”Jag vet vad det står där. Jag har inte bett dem gå. Jag har bara sagt att jag redan har ätit.”

[om inte pb1_beslut = vardighet] bengt: ”Det är ingen fara. De kommer i onödan.”

[om inte h3_sett] Anna tittar ut genom fönstret.

### val varfor: Fråga honom vad som har hänt sedan i november, med hemtjänsten och med spisvakten, och låt honom berätta
detalj: Det kan ta en stund, och kaffet kallnar. Han kan säga att det inte är något.
tid: 20
lär: du, anna: h3_orsak
sätt: h3_orsak_kand
förtroende: bengt +1 | Någon frågade varför, i stället för att säga vad han borde.
bedöm: F4.H2 visat: Du frågade den som använder det, innan något skärptes. Det var så du fick veta att besöken kommer efter att han redan ätit, att det är en ny person nästan varje kväll och att spisvakten stänger av när han steker.
logg: Du frågade pappa vad som hänt sedan i november.
nästa: H3.forslag

### val skarp: Säg att han måste släppa in dem, annars får ni prata om boende igen
detalj: Tydligt. Pappa vet vad som står på spel. Anna slipper vara den som säger det.
tid: 5
förtroende: bengt -1 | Han fick ett hot i stället för en fråga, i sitt eget kök.
bedöm: F4.H2 ej: Du skärpte kravet innan du visste varför det inte används. Pappa får ett ultimatum om något som kan ha en enkel förklaring.
logg: Du sa till pappa att han måste släppa in dem.
nästa: H3.forslag

### val koppla: Koppla in spisvakten igen och sätt en lapp på den: ”RÖR EJ”
detalj: Fem minuter, och spisvakten fungerar igen innan ni åker hem. Säkerheten först.
tid: 5
bedöm: F4.H2 delvis: Spisvakten fungerar igen i kväll. Men du vet inte varför den drogs ur, och om orsaken finns kvar drar han ur den igen.
logg: Du kopplade in spisvakten och satte en lapp på den.
nästa: H3.forslag

## H3.forslag: Vad ni gör nu
läge: övning
klocka: söndag vecka 16 14.00
ledtråd: Vem ska äga det här, och vem bor här?

[om h3_orsak_kand] bengt: ”Klockan fem har jag ätit med er mamma i femtio år. Sedan kommer det en ny flicka klockan sex och frågar om jag har ätit.” Han skrattar till. ”Och den där piper när jag steker strömming.”

[om h3_orsak_kand] anna: ”Varför har du inte sagt det?”

[om h3_orsak_kand] bengt: ”Ingen frågade.”

[om h3_orsak_kand och h1_viktor_ringer] Pappa nickar mot telefonen på hallbyrån.

[om h3_orsak_kand och h1_viktor_ringer] bengt: ”Viktor visste om strömmingen. Han ringer ju klockan nio.”

[om h3_orsak_kand och h1_viktor_ringer] Anna ställer ner koppen. Den slår i fatet.

[om inte h3_orsak_kand] Pappa sitter med händerna runt koppen. Anna tittar på dig.

### val tillsammans: Ring hemtjänsten med pappa på måndag och be om besök 16.30 och färre personer. Be leverantören ställa om spisvakten för stekpannan. Pappa skriver själv i pärmen när något inte fungerar, och ni tittar i den tillsammans första söndagen i juni.
detalj: Två samtal på måndag. Pappa bestämmer, och det är inte säkert att kommunen kan flytta tiden.
om: h3_orsak_kand
tid: 20
sätt: h3_plan = pappa
förtroende: bengt +1 | Planen byggde på det han själv sa, och han äger den.
bedöm: F4.H3 visat: Ni justerade det som infördes med den som använder det, pappa äger det i sitt eget hem, och det finns ett datum för nästa gång ni tittar på det.
logg: Du föreslog att ni ändrar tiden och spisvakten med pappa, att han skriver i pärmen och att ni följer upp i juni.
nästa: H3.juni

### val tillsammans_ovet: Ring hemtjänsten med pappa på måndag och fråga vad som kan göras annorlunda. Pappa skriver själv i pärmen när något inte fungerar, och ni tittar i den tillsammans första söndagen i juni.
detalj: Två samtal på måndag. Pappa bestämmer, men ingen vet än vad som ska ändras.
om: inte h3_orsak_kand
tid: 20
sätt: h3_plan = pappa_ovet
förtroende: bengt +1 | Han fick vara med och bestämma.
bedöm: F4.H3 delvis: Pappa äger det, och det finns ett datum. Men ni vet inte varför det gled, och då vet ni inte vad som ska justeras.
logg: Du föreslog att ni ringer hemtjänsten med pappa och följer upp i juni.
nästa: H3.juni

### val du_ringer: Säg att du ringer hemtjänsten varje måndag och kollar att besöken blivit av
detalj: Det tar fem minuter i veckan, och du vet hur det går. Du bor två timmar bort.
tid: 5
sätt: h3_plan = du
bedöm: F4.H3 delvis: Det finns en uppföljning, men den vilar på någon som inte finns där. Pappa blir den som det kontrolleras om, inte den som äger det.
logg: Du sa att du ringer hemtjänsten varje måndag.
nästa: H3.juni

### val anna: Be Anna hålla koll, eftersom hon bor närmast
detalj: Anna är tio minuter bort och vet redan mest. Hon har nyss börjat sova igen, och torsdagarna har hon kören.
tid: 2
sätt: h3_plan = anna
förtroende: anna -1 | Det hon hoppats slippa landade hos henne igen.
bedöm: F4.H3 ej: Ägarskapet hamnade hos den som redan bar det i november, inte hos den som bor där. Ingen justerade det som slutat fungera, och ingen bestämde när ni tittar på det igen.
logg: Du bad Anna hålla koll.
nästa: H3.juni

### val sluta: Säg upp kvällsbesöken, eftersom han ändå inte vill ha dem
detalj: Pappa får som han säger, och ingen behöver tjata på honom om sitt eget hem.
tid: 2
sätt: h3_plan = sagt_upp
bedöm: F4.H3 ej: Besöken slutade användas av skäl som går att åtgärda: tiden, personerna, spisen. Att säga upp dem tar bort det som var pappas egen plan.
logg: Du föreslog att ni säger upp kvällsbesöken.
nästa: H3.juni

## H3.juni: Första söndagen i juni
läge: övning
klocka: söndag vecka 23 13.00
perspektiv: bengt

Syrenen utanför köksfönstret har slagit ut. Bengt har ställt fram kopparna med guldkant redan klockan tolv.

[om h3_plan = pappa] Pärmen ligger på köksbordet, inte på hallbyrån. Hemtjänsten kommer halv fem nu, oftast samma två. En av dem, Malva, steker strömmingen åt honom på fredagarna. Spisvaktens lampa lyser. I pärmen har han själv skrivit på tre ställen, med versaler. Ett av dem: ”NY TJEJ IGEN. BRA ÄNDÅ.”

[om h3_plan = pappa_ovet] Pärmen ligger på köksbordet. Hemtjänsten kommer fortfarande klockan sex. Bengt har skrivit ”HAR REDAN ÄTIT” på fyra rader. Han vet inte om någon läser det.

[om h3_plan = du] Barnet ringer hemtjänsten varje måndag. Bengt vet det, för hemtjänsten nämner det. Han har slutat säga till dem att han har ätit. Han säger att det är ingen fara.

[om h3_plan = anna] Anna har varit här tre kvällar i veckan sedan april. Hon har inte varit på kören sedan påsk. Hon somnar i soffan efter Rapport. Bengt lägger en filt över henne.

[om h3_plan = sagt_upp] Ingen kommer på kvällarna längre. I maj glömde han plattan på igen. Det luktade bränt när Anna kom, och den här gången sa hon ingenting alls.

### val vidare: Tillbaka till dig själv
nästa: H3.slut

## H3.slut: Efteråt
läge: övning
kort: jamforelse_skarpa_justera

[om inte h3_plan = anna och pb1_beslut = vardighet] tanke: Det som infördes i november var pappas eget förslag. Det var behoven som ändrades sedan: klockan fem, de nya ansiktena, strömmingen. Han kunde berätta om alla tre.

[om inte h3_plan = anna och inte pb1_beslut = vardighet och h1_mote = pappa_forst] tanke: Det som infördes i november var nästan exakt det pappa skrev på kuvertet. Det var behoven som ändrades sedan, och han kunde berätta om dem.

[om inte h3_plan = anna och inte pb1_beslut = vardighet och inte h1_mote = pappa_forst] tanke: Pappa sa ja på mötet i november. Ni tog hans ja som ett ja till hur allt skulle göras: tiden, spisvakten, vem som kommer.

efterord: Det här var en övning i familjen. Den räknas inte mot något intyg, men det du visade syns i profilen. Den som bor där är den som kan äga det som införs i hans hem.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

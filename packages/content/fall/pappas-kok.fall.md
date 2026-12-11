---
fall: H1
titel: Pappas kök
arena: familj
ansvar: privat
typ: delat problem
erbjudande: kapitel
etikett: Nytt kapitel: Pappas kök
varför: Familjearenan. Ett problem som ingen äger ensam: din pappa, dina syskon och kommunen. Övning och reflektion, inget intyg.
uppdrag: Det är pappas liv. Ni syskon, pappa och kommunen har var sin del. Mötet om hjälp är torsdag klockan 10.
---

// Kapitel i familjearenan (fas 3b). Falltypen delat problem: ingen äger problemet eller lösningen ensam.
// Prövar F1 och F2 som övning; familjen ger aldrig intyg. Mötet om pappas hjälp bedöms inte, eftersom det är
// processen som är svår och den saknar kriterier än. Svårigheten påverkar hur tydliga signalerna är och hur
// mycket tid som finns. En scen visas ur pappas perspektiv.

## person anna
namn: Anna Lindgren
roll: din storasyster, 54 år
mandat: Bor tio minuter från pappa och har gjort det mesta de senaste veckorna. Inget mer mandat än du.

## person viktor
namn: Viktor Lindgren
roll: din lillebror, 46 år
mandat: Bor i Göteborg. Har bokat en visning på ett äldreboende. Kan avboka den.

## person bengt
namn: Bengt Lindgren
roll: er pappa, 81 år
mandat: Bestämmer över sitt eget liv. Änkling sedan fyra år.

## person lena
namn: Lena Öberg
roll: biståndshandläggare i kommunen
mandat: Beslutar vilken hjälp pappa kan få hemma, efter mötet på torsdag.

## fakta
h1_spisen: Pappa har glömt spisen på två gånger den senaste månaden.
h1_kommentar: Förra veckan skrev du i syskonchatten att Anna ”alltid överdriver”.
h1_pappa_vill: Pappa sa till dig i förtroende att han inte vill flytta, men att han är rädd att bränna ner huset.
h1_boende: Viktor har bokat en visning på ett äldreboende på onsdag, utan att fråga pappa.
h1_motet: Biståndshandläggaren träffar pappa och er syskon på torsdag klockan 10. Där bestäms vilken hjälp pappa får hemma.
h1_anna_trott: Anna har varit hos pappa varje dag i tre veckor och sover dåligt.
h1_koren: Anna har sjungit i kyrkokören på torsdagskvällarna i tjugo år. Hon har inte varit där sedan september.
h1_viktor_juli: I juli hittade Viktor pappa på hallgolvet. Han hade legat där en timme och bad Viktor att inte säga något.
h1_dok: Underlag: Brev från kommunen | Biståndshandläggare Lena Öberg kommer på hembesök torsdag kl 10.00 för att tala med Bengt om hans behov av stöd i hemmet. ¶ Anhöriga är välkomna om Bengt vill det. ¶ Exempel på stöd: hemtjänst, trygghetslarm, spisvakt, matleveranser.

## H1.start: Måndag kväll hos pappa
läge: övning
klocka: måndag vecka 45 19.30
nytt fall: ja
underlag: h1_dok
ledtråd: Vems liv är det som ska bestämmas om?

Det luktar bränt redan i hallen. Pappas skor står prydligt på hyllan. Hans keps hänger på den krok den hängt på i fyrtio år. Mammas jacka hänger kvar bredvid den. Ingen har tagit bort den.

I diskhon står kastrullen i blöt. Botten är svart. Fönstret står på glänt fast det är november.

Pappa sitter vid köksbordet med korsordet. Han har pennan bakom örat och glasögonen uppskjutna i pannan, och han tittar inte upp när du kommer in. Det gör han annars alltid.

[om svårighet stöd] tanke: På kylskåpet sitter två lappar med pappas handstil, ”SPISEN!”, den ena understruken två gånger. Han vet om det själv.

bengt: ”Det var bara gröten.” Han fyller i en ruta. ”Det är ingen fara. Man glömmer saker. Du glömmer också saker.”

bengt: ”Vill du ha kaffe? Bryggaren fungerar i alla fall.”

tanke: Anna skrev i chatten förra veckan att det hänt två gånger. Du svarade att hon alltid överdriver. Det meddelandet ligger kvar, längst ner, med en tumme upp från Viktor.

### val fraga: Sätt dig vid köksbordet och fråga hur han har det, innan du säger något om spisen
detalj: Det tar kvällen, och spisen står där bredvid er hela tiden. Han kan prata om allt annat och låta det svåra ligga.
tid: 20
lär: du: h1_spisen
lär: du: h1_kommentar
lär: du, bengt: h1_pappa_vill
förtroende: bengt +1 | Han fick berätta själv innan någon bedömde honom. Upplevt självbestämmande hänger ihop med välmående. | 71
logg: Du frågade pappa hur han har det innan du tog upp spisen.
nästa: H1.chatten

### val direkt: Säg rakt ut att du är orolig och att det här inte kan fortsätta
detalj: Ärligt och tydligt. Han har rätt att få veta vad du tänker, och det kan vara skönt för honom att någon säger det. Han kan också sluta lyssna.
tid: 5
lär: du: h1_spisen
lär: du: h1_kommentar
förtroende: bengt -1 | Han hörde ett beslut om sitt eget liv innan han fått säga något. | 71
följd: Pappa säger ”jaha” och börjar diska kastrullen.
logg: Du sa till pappa att det inte går längre.
nästa: H1.chatten

## H1.chatten: Tisdag morgon
läge: övning
klocka: tisdag vecka 45 07.10
kort: kalla_trygghet
ledtråd: Vem kan bestämma om pappas boende, och vad händer i morgon om ingen gör något?

notis: Viktor, 06.52: ”Har bokat visning på Solgården i morgon onsdag kl 14. Det är bäst för alla.”

[om svårighet utmaning] notis: Viktor, 07.05: ”De hade en tid tidigare. Visningen flyttad till i morgon kl 09.”

notis: Anna, 07.01: ”Jag orkar inte bråka om det här också.”

notis: Kommunen, i går: ”Välkomna till mötet om hjälp i hemmet, torsdag kl 10.00, med Lena Öberg.”

Du läser dem i sängen innan du har tänt lampan. Anna har inte skrivit något mer. Hennes status står på ”aktiv”.

[om vet du h1_pappa_vill] tanke: Pappa sa i går att han inte vill flytta. Han sa det till dig, inte till dem.

[om inte vet du h1_pappa_vill] tanke: Du vet inte vad pappa själv vill. Du frågade aldrig.

### val fraga_pappa: Ring pappa i kväll och fråga om du får berätta vad han sa, eller om han vill säga det själv. Skriv sedan till syskonen att visningen bör vänta till efter torsdagens möte.
detalj: Ett samtal till i kväll, och Viktor väntar hela dagen på ett svar. Han kan uppfatta det som att du går bakom hans rygg.
om: vet du h1_pappa_vill
tid: 15
lär: du: h1_boende
lär: du: h1_motet
sätt: h1_vag = fragat
förtroende: bengt +1 | Han fick bestämma hur det han sagt i förtroende skulle användas. | 71
bedöm: F1.K1 visat: Det är pappas liv, och mötet på torsdag är där hjälpen bestäms. Du gick till honom först och pekade på mötet, inte på en visning han inte bett om.
bedöm: F1.K2 visat: Du agerade i dag, före visningen, och skrev vad ni vet och vad som återstår att reda ut på mötet.
bedöm: F1.K3 visat: Pappa sa det i förtroende. Du frågade honom hur han ville att det skulle användas innan du förde det vidare.
logg: Du frågade pappa om du fick berätta, och skrev till syskonen att visningen bör vänta till mötet.
nästa: H1.anna

### val beratta: Skriv i chatten: ”Pappa vill inte flytta, han sa det till mig. Avboka visningen.”
detalj: Två minuter, och visningen avbokas innan pappa behöver sitta i en bil utanför ett äldreboende. Han sa det till dig, men det gäller ju alla.
om: vet du h1_pappa_vill
tid: 2
lär: du: h1_boende
lär: du: h1_motet
sätt: h1_vag = berattat
förtroende: bengt -1 | Det han sa i förtroende fördes vidare utan att han fick frågan. | 71
förtroende: viktor -1 | Han fick ett besked i stället för en fråga, inför Anna.
bedöm: F1.K1 delvis: Viktor kan avboka visningen, men beslutet om pappas boende är pappas. Du talade för honom i stället för att ge honom en roll.
bedöm: F1.K2 delvis: Det kom fram i tid, men som en säkerhet. Ni vet inte än vilken hjälp hemma som kan räcka.
bedöm: F1.K3 ej: Pappa sa det till dig i förtroende. Nu vet alla det, och han vet inte att de vet.
logg: Du skrev i chatten att pappa inte vill flytta.
nästa: H1.anna

### val vanta_visning: Skriv: ”Kan visningen vänta? Vi borde fråga pappa först, och vi ses ju på torsdag.”
detalj: Två minuter. Ingen behöver bestämma något i dag, och du för inte vidare något pappa sagt. Viktor kan läsa det som att du bara vill skjuta upp.
tid: 2
lär: du: h1_boende
lär: du: h1_motet
sätt: h1_vag = vanta
bedöm: F1.K1 visat: Du pekade på pappa och på torsdagens möte, där det faktiskt kan bestämmas.
bedöm: F1.K2 delvis: Det kom före visningen, men du sa inget om vad ni vet och inte vet. Viktor kan tolka det som att du bara vill skjuta upp.
bedöm: F1.K3 visat: Du förde inte vidare något pappa sagt. Frågan till honom finns kvar att ställa.
logg: Du bad att visningen skulle vänta tills ni frågat pappa.
nästa: H1.anna

### val ring_forst: Ring pappa innan du säger något till syskonen, och fråga vad han själv vill
detalj: En kvart, och syskonen får vänta på svar. Pappa kan bli orolig av att få frågan per telefon klockan sju på morgonen.
om: inte vet du h1_pappa_vill
tid: 15
lär: du, bengt: h1_pappa_vill
lär: du: h1_boende
lär: du: h1_motet
sätt: h1_vag = fragat
förtroende: bengt +1 | Någon frågade honom först. | 71
bedöm: F1.K1 visat: Du gick till den vars liv det gäller innan du förde något vidare.
bedöm: F1.K2 visat: Du tog reda på det som saknades i dag, före visningen och före mötet.
bedöm: F1.K3 visat: Pappa fick själv välja vad syskonen skulle få veta.
logg: Du ringde pappa och frågade vad han själv vill.
nästa: H1.anna

### val torsdag: Låt chatten vara och ta det på torsdag, när alla ses
detalj: Ni ses ändå om två dagar, och i en chatt blir allt hårdare än det är. Anna har sagt att hon inte orkar bråka.
lär: du: h1_boende
lär: du: h1_motet
sätt: h1_vag = torsdag
bedöm: F1.K1 delvis: Mötet är rätt ställe, men visningen sker innan dess.
bedöm: F1.K2 ej: Visningen är i morgon. Pappa kommer att höra om den från Viktor innan någon har frågat honom.
bedöm: F1.K3 ej: Pappa involveras inte alls före visningen. Han får veta att andra har planerat hans boende.
logg: Du lät det vara till torsdag.
nästa: H1.anna

## H1.anna: Lunch, i telefon med Anna
läge: övning
klocka: tisdag vecka 45 12.10
kort: kalla_reparation
ledtråd: Vad skrev du förra veckan? Börja där.

Du ringer från bilen på parkeringen utanför jobbet, med motorn avstängd och en smörgås i knät som du inte har öppnat.

anna: ”Ja?”

Bara det. Inget hej. I bakgrunden hörs radion och något som fräser i en stekpanna; hon äter lunch hemma, vilket hon aldrig brukade göra.

[om svårighet stöd] tanke: Hon svarar efter sjätte signalen. I bakgrunden går en diskmaskin. Det är första gången du ringer henne på flera veckor.

### val namnge: ”Förra veckan skrev jag att du alltid överdriver. Det var orättvist, och du hade rätt om spisen.”
detalj: Det du skrev står kvar i chatten. Att säga det högt gör det större, och hon kan använda det mot dig nästa gång ni bråkar.
förtroende: anna +1 | Hon fick höra exakt vad du tog tillbaka. Erkännanden av det egna felet reparerar förtroende bättre än förnekande. | 60
sätt: h1_namngav
bedöm: F2.R1 visat: Du sa vad du skrev och att det var fel, utan att lägga till varför. Anna behövde inte själv ta upp det.
logg: Du sa till Anna att det du skrev var orättvist.
nästa: H1.anna2

### val menade: ”Jag menade inget illa med det där i chatten.”
detalj: Sant. Du var trött och arg, inte elak, och det är bra att hon vet det.
bedöm: F2.R1 delvis: Du tar upp det, men handlar om vad du menade, inte om vad du skrev och hur det landade.
logg: Du sa att du inte menade något illa.
nästa: H1.anna2

### val stress: ”Det blev fel i chatten. Vi har alla varit så stressade av det här med pappa.”
detalj: Sant för er alla. Det lättar trycket och ger er båda en väg ut ur det som hände i chatten.
förtroende: anna -1 | Hon fick en förklaring som gäller alla, men inget erkännande av det du skrev till henne. | 60
bedöm: F2.R1 ej: Stressen var verklig, men förklaringen tog platsen för ansvaret. Anna fick inte höra att du såg vad du gjort.
logg: Du sa att det blev fel och att ni alla varit stressade.
nästa: H1.anna2

## H1.anna2: Hur Anna har det
läge: övning

[om h1_namngav] Det blir tyst en stund. Stekpannan slutar fräsa; hon har stängt av plattan.

[om inte h1_namngav] Anna säger ”okej”, på det sätt som betyder att samtalet är slut.

### val fraga: Fråga hur hon själv har det, och låt henne prata klart
detalj: Femton minuter av lunchen, kanske mer. Det kan bli ett samtal om allt som varit fel i flera år, och du har ett möte halv ett.
tid: 15
lär: du: h1_anna_trott
lär: du: h1_koren
förtroende: anna +1 | Någon frågade hur hon mår, inte bara hur pappa mår.
bedöm: F2.R2 visat: Du frågade efter följden för henne och väntade. Det var då hon berättade att hon inte sovit ordentligt på tre veckor.
logg: Du frågade Anna hur hon har det.
nästa: H1.anna3

### val planen: Gå direkt till vad ni ska säga på torsdag
detalj: Torsdag är snart och ingen har förberett något. En plan är det mest konkreta du kan ge henne.
tid: 5
bedöm: F2.R2 delvis: Planen behövs, men Anna fick inte berätta vad de senaste veckorna kostat henne.
logg: Du gick direkt till planen för torsdag.
nästa: H1.anna3

### val avlasta: Erbjud dig att ta kvällarna hos pappa resten av veckan
detalj: Konkret hjälp, precis det hon behöver. Det tar dina kvällar resten av veckan.
tid: 5
bedöm: F2.R2 delvis: Avlastningen är konkret och kan vara precis rätt. Men du bestämde vad hon behöver innan hon fick berätta hur hon har det.
logg: Du erbjöd dig att ta kvällarna hos pappa.
nästa: H1.anna3

## H1.anna3: Vad du gör nu
läge: övning
kort: kalla_konkreta_planer

[om vet du h1_anna_trott] anna: ”Jag kan inte vara där varje kväll längre. Jag har inte varit på kören sedan september. Torsdagarna var mina.”

[om inte vet du h1_anna_trott] anna: ”Vi får se vad de säger på torsdag.”

### val tva_kvallar: Säg att du tar onsdag och fredag kväll hos pappa den här veckan
detalj: Två kvällar den här veckan, och du vet redan nu att fredagen blir svår.
tid: 1
sätt: h1_lofte
logg: Du lovade Anna att ta onsdag och fredag kväll hos pappa.
nästa: H1.bengt

### val motet_vet: Säg att ni får fördela kvällarna på mötet på torsdag
detalj: Rättvist. Alla syskon får säga sitt, och Viktor kan inte smita.
om: vet du h1_anna_trott
bedöm: F2.R3 ej: Du visste att Anna inte orkar fler kvällar. Att vänta till torsdag lämnar onsdagen åt henne igen.
logg: Du sa att ni fördelar kvällarna på torsdag.
nästa: H1.bengt

### val motet: Säg att ni får fördela kvällarna på mötet på torsdag
detalj: Rättvist. Alla syskon får säga sitt, och Viktor kan inte smita.
om: inte vet du h1_anna_trott
bedöm: F2.R3 delvis: Torsdag går att hålla, och du visste inte hur slut Anna var. Men du frågade inte heller.
logg: Du sa att ni fördelar kvällarna på torsdag.
nästa: H1.bengt

### val i_kvall_vet: Säg att du kollar din vecka och skriver till henne i kväll vilka kvällar du kan
detalj: Ärligt om att du inte vet än. Anna får vänta några timmar till.
om: vet du h1_anna_trott
tid: 1
bedöm: F2.R3 delvis: Ett besked i kväll är en tid som går att hålla. Men Anna sa att hon inte orkar fler kvällar, och hon vet fortfarande inte om onsdagen blir hennes.
logg: Du sa att du skriver i kväll vilka kvällar du kan.
nästa: H1.bengt

### val i_kvall: Säg att du kollar din vecka och skriver till henne i kväll vilka kvällar du kan
detalj: Ärligt om att du inte vet än. Anna får vänta några timmar till.
om: inte vet du h1_anna_trott
tid: 1
bedöm: F2.R3 delvis: Ett besked i kväll är en tid som går att hålla. Men det är ett löfte om ett besked, inte om en kväll, och du frågade inte vad Anna behöver.
logg: Du sa att du skriver i kväll vilka kvällar du kan.
nästa: H1.bengt

## H1.bengt: Onsdag eftermiddag, hemma hos pappa
läge: övning
paus: ja
klocka: onsdag vecka 45 14.00
perspektiv: bengt

Bengt sitter i köket med tidningen. Han har läst samma sida tre gånger. Klockan på väggen visar två; den har gått fem minuter fel sedan sommartiden, och han har inte brytt sig om att ställa den.

På spisen står ingenting. Han har ätit en smörgås till lunch, stående, för att slippa sätta på plattan.

[om h1_vag = fragat] Viktor avbokade visningen. Bengt ska själv säga på torsdag vad han vill. Han har skrivit tre punkter på baksidan av ett kuvert.

[om h1_vag = vanta] Viktor ringde i morse och sa att visningen var flyttad. Han förklarade inte varför. Bengt undrar vad barnen har pratat om.

[om h1_vag = berattat] Viktor ringde i morse. ”Varför har du inte sagt något till mig?” Bengt visste inte att det han sagt i köket hade gått vidare.

[om h1_vag = torsdag] Viktor hämtade honom halv två. Nu sitter Bengt i bilen utanför Solgården och säger ingenting.

[om besökt H1.anna3 och h1_lofte] tanke: I kväll kommer yngsta barnet. Det har inte hänt en onsdag på länge.

### val vidare: Tillbaka till dig själv
nästa: H1.motet

## H1.motet: Mötet på torsdag
läge: övning
paus: ja
klocka: torsdag vecka 45 10.00
kort: malkonflikt_sjalvbestammande
reflektion: Ingen av er ägde det här problemet ensam. Vad var ditt att göra, och vad var inte ditt?

Lena Öberg har en mapp och en kopp te som pappa har kokat. Han har tagit fram mammas finkoppar, de med guldkant, och det har han inte gjort på flera år. Pappa, Anna och du sitter runt köksbordet. Viktor är med i telefonen, som ligger mitt på bordet bredvid sockerskålen.

Pappa har ett kuvert framför sig. Han har inte vänt på det.

lena: ”Jag vill börja med att höra vad Bengt själv tänker.”

viktor: ”Innan ni börjar. Jag vill säga en sak, och sedan ska jag vara tyst. I juli, när jag var uppe, låg pappa på hallgolvet när jag kom. Han hade legat där en timme. Han bad mig att inte säga något.”

Pappa tittar på kuvertet. Anna tittar på telefonen på bordet, som om Viktor satt i den.

tanke: Ingen äger det här ensam. Inte pappa, inte ni syskon, inte kommunen. Var och en har en del.

### val pappa_forst: Säg ingenting förrän pappa har pratat klart. Säg sedan vad du oroar dig för, som din oro och inte som ett beslut.
detalj: Långsamt. Ni har en timme, Viktor är i telefonen och det kan sluta utan beslut. Pappa kan säga saker som gör det svårare.
tid: 45
sätt: h1_mote = pappa_forst
sätt: h1_viktor_ringer
lär: du, anna, bengt: h1_viktor_juli
förtroende: bengt +1 | Han fick tala först om sitt eget liv. | 71
logg: Du lät pappa tala först och sa sedan vad du oroar dig för.
nästa: H1.fredag

### val plan: Lägg fram planen ni syskon har kommit fram till: spisvakt, hemtjänst på kvällen och en provperiod
detalj: Ni har en plan som tar hänsyn till både säkerheten och att han får bo kvar. Lena får något konkret att ta ställning till, och mötet blir kort.
tid: 45
sätt: h1_mote = plan
lär: du, anna, bengt: h1_viktor_juli
logg: Du lade fram syskonens plan.
nästa: H1.fredag

### val handlaggaren: Låt handläggaren leda helt, det är hennes jobb
detalj: Hon kan det här och har gjort det hundra gånger. Det är svårt att vara både barn och part, och ingen kan säga att ni syskon tog över.
tid: 45
sätt: h1_mote = lena
lär: du, anna, bengt: h1_viktor_juli
logg: Du lät handläggaren leda mötet.
nästa: H1.fredag

## H1.fredag: Fredag kväll
läge: övning
klocka: fredag vecka 45 20.30

[om h1_mote = pappa_forst] Mötet slutade med spisvakt och hemtjänst på kvällarna, i tre månader till att börja med. Det var nästan exakt det pappa hade skrivit på kuvertet. Viktor sa att han ringer pappa varje kväll klockan nio. Efteråt skrev Anna i chatten: ”Klockan nio. Vi får se.”

[om h1_mote = plan] Mötet slutade med spisvakt och hemtjänst på kvällarna. Pappa sa ja till allt. Efteråt sa han till Anna att han kände sig som en punkt på dagordningen.

[om h1_mote = lena] Lena ställde frågorna. Mötet slutade med spisvakt och en ny tid om två veckor. Ni syskon sa nästan ingenting.

Du har ätit middag stående vid diskbänken tre kvällar i rad, och i kväll är det knäckebröd med ost. Soffan ser ut som det enda i världen som inte vill något av dig.

[om h1_lofte] tanke: Du lovade Anna att ta i kväll hos pappa.

### val aka: Åk till pappa som du lovade
detalj: Två timmar, plus bilen. Det har varit en lång vecka och du är inte säker på att du är bra sällskap.
om: h1_lofte
tid: 120
förtroende: anna +1 | Andra gången du lovade något den här veckan höll du det. | 60
sätt: h1_holl
bedöm: F2.R3 visat: Du höll en konkret överenskommelse en fredag när du var trött. Det var just den kvällen Anna behövde slippa.
logg: Du åkte till pappa på fredagskvällen.
nästa: H1.slut

### val skriv: Skriv till Anna att du inte hinner i kväll
detalj: Ärligt om att du inte orkar. Hellre ett ärligt nej än att komma dit och vara sur.
om: h1_lofte
förtroende: anna -1 | Hon hade räknat med kvällen.
bedöm: F2.R3 ej: Överenskommelsen gällde den här kvällen. Att avboka samma dag gör den till ett löfte som inte hölls.
logg: Du skrev till Anna att du inte hinner.
nästa: H1.slut

### val vila: Stanna hemma och lägg dig tidigt
detalj: Ingen räknar med dig i kväll, och du behöver vila. Ingen frågar heller hur pappa hade det efter mötet.
om: inte h1_lofte
sätt: h1_fredag = vila
logg: Du stannade hemma.
nästa: H1.slut

### val ring: Ring pappa en kvart från soffan och fråga hur han tyckte att mötet gick
detalj: Han svarar sällan efter åtta, och han kan vilja prata länge. Du orkar kanske inte höra om spisvakten en gång till.
om: inte h1_lofte
sätt: h1_fredag = ringde
logg: Du ringde pappa och frågade om mötet.
nästa: H1.slut

### val fraga_anna: Skriv till Anna och fråga hur hon har det efter veckan
detalj: Hon har tagit de flesta kvällarna. Om hon svarar att det är tungt vet du inte vad du har att erbjuda.
om: inte h1_lofte
sätt: h1_fredag = anna
logg: Du skrev till Anna och frågade hur hon har det.
nästa: H1.slut

## H1.slut: Efteråt
läge: övning

[om h1_fredag = ringde] Pappa svarade på tredje signalen. Han pratade mest om mötet, och lite om mamma. Ni lade på efter tjugo minuter, och han sa ”det var roligt att du ringde” två gånger.

[om h1_fredag = anna] Anna svarade efter en timme: ”Det är okej. Eller nej. Kan du ta tisdag?” Du har inte svarat än.

efterord: Det här var ett delat problem. Ingen ägde det ensam, och ingen lösning tog bort konflikten mellan pappas självbestämmande och hans säkerhet.

efterord: Familjen är en övningsarena. Det du visade här syns i profilen men räknas inte mot något intyg.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

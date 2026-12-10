---
fall: B1
titel: De sista tio minuterna
arena: idrott
ansvar: informell
erbjudande: ovning
etikett: Steg B, övning: De sista tio minuterna
färdighet: F8
kriterier: T1, T2, T3
uppdrag: Du spelar i ett handbollslag i division fem. Laget har förlorat tre matcher i rad, och efter mötet i omklädningsrummet äger ingen nästa steg.
---

// Övning för F8, nivå 4 (steg B). Två initiativ är rimliga, och det som lockar mest är det spelaren själv
// tycker är roligt (post T20, 20). Signalen om vad laget behöver finns i statistiken, men den måste läsas.
// Det lockande felet i formen är att genomföra själv eller att fråga så öppet att ingen vet vad som föreslås.

## person jorgen
namn: Jörgen Ahl
roll: tränare
mandat: Har tränat laget i sex säsonger. Lägger upp träningarna och tar ut laget. Säger lite efter förluster.

## person tilde
namn: Tilde Berg
roll: målvakt och lagkapten
mandat: Håller i lagets chatt och i kassan.

## fakta
b1_statistik: I de tre förlorade matcherna släppte laget in 14 mål de sista tio minuterna, mot 6 under resten av andra halvlek. Samma sju spelare har spelat hela matcherna.
dok_matcher: Underlag: Lagets matchprotokoll, tre senaste | Mot Väster: 24–27, ledde 21–19 efter 50 minuter. ¶ Mot Söderhallen 2: 22–26, ledde 20–20 efter 50 minuter. ¶ Mot Sjöstaden: 25–28, ledde 22–21 efter 50 minuter. ¶ Byten: inga i andra halvlek i någon av matcherna.

## B1.start: Söndag, omklädningsrummet
läge: övning
klocka: söndag vecka 42 17.40
nytt fall: ja
underlag: dok_matcher
ledtråd: Var i matcherna förlorar ni? Vad säger protokollen, och vad säger känslan?
kort: kalla_initiativ

Det luktar liniment och blöta skor. Någon har sparkat en vattenflaska under bänken, och den rullar fram och tillbaka varje gång dörren slår.

Mötet har pågått i tjugo minuter. Alla har sagt något. Försvaret är för långsamt, säger någon. Anfallet är förutsägbart, säger någon annan. Det är tröttheten, säger en tredje. Jörgen står vid tavlan med pennan i handen och har inte skrivit något.

Tilde knyter upp sina målvaktsskor långsamt, som om hon inte vill gå hem än.

tilde: ”Så vad gör vi?” Hon tittar inte på någon särskild. ”Vi har pratat så här efter varje match.”

Det blir tyst. Du har tänkt på ett nytt anfallsspel i två veckor, med en kryssning på högerkanten som ni aldrig provat. Det skulle vara roligt att träna.

### val anfall: Föreslå att ni lär er ett nytt anfallsspel, kryssningen du har tänkt på
detalj: Du vet hur det ska gå till och har ritat det. Det är roligt, och laget behöver något nytt att samlas kring. Det svarar på att anfallet är förutsägbart.
tid: 2
sätt: forslag = anfall
bedöm: F8.T3 ej: Det är ett initiativ du själv tycker är roligt. Protokollen säger att ni tappar matcherna de sista tio minuterna, inte att anfallet stannar.
logg: Du föreslog ett nytt anfallsspel.
nästa: B1.omfang

### val middag: Föreslå en lagmiddag, så att ni kommer närmare varandra efter förlusterna
detalj: Billigt, uppskattat och lätt att säga ja till. Stämningen är låg, det märks. Om det är stämningen som förlorar matcherna vet ingen.
tid: 2
sätt: forslag = middag
bedöm: F8.T3 delvis: Stämningen är låg, och en middag kan göra nytta. Men den svarar på en förklaring ingen kontrollerat, medan protokollen pekar på något annat.
logg: Du föreslog en lagmiddag.
nästa: B1.omfang

### val slutet: Säg att ni har ledningen efter femtio minuter i alla tre matcherna, och föreslå att ni tar tag i slutet: byten och ork
detalj: Du har läst protokollen, och det är tråkigare än ett nytt anfallsspel. Det låter som kritik av Jörgen, som aldrig byter.
tid: 2
sätt: forslag = slutet
lär: du: b1_statistik
bedöm: F8.T3 visat: Protokollen visar var matcherna går förlorade: de sista tio minuterna, med samma sju spelare hela vägen. Initiativet svarar mot det, inte mot det som vore roligast att träna.
logg: Du pekade på slutet av matcherna och föreslog att ni tar tag i byten och ork.
nästa: B1.omfang

## B1.omfang: Vad föreslår du
läge: övning
klocka: söndag vecka 42 17.45
ledtråd: Hur stort är förslaget? Vem gör vad, och när vet ni om det fungerade?

[om forslag = slutet] Jörgen tittar upp från tavlan. Han säger inget, men han skriver ”50–60” i hörnet.

[om forslag = anfall] Några nickar. Jörgen ritar en pil på tavlan och suddar ut den igen.

[om forslag = middag] Tilde säger att hon kan kolla vilka som kan på fredag. Jörgen säger ingenting.

Någon säger att det är en bra idé. Någon annan säger att det är vad de har sagt hela tiden. Det är nu det brukar ta slut: alla håller med, och sedan händer ingenting förrän nästa förlust.

### val borde: ”Vi borde verkligen ta tag i det här på träningarna framöver.”
detalj: Alla håller med, och ingen behöver lova något i kväll. Det är så det brukar låta.
tid: 1
bedöm: F8.T1 ej: ”Vi borde” har ingen omfattning, ingen tid och ingen som gör det. Det är just så det har låtit efter varje match.
logg: Du sa att ni borde ta tag i det på träningarna.
nästa: B1.forma

### val allt: ”Vi gör om hela träningsupplägget resten av säsongen, med mer kondition och nya spel.”
detalj: Det visar att du menar allvar, och det tar sig an flera problem på en gång. Det är femton träningar, och Jörgen har lagt upp dem.
tid: 1
bedöm: F8.T1 delvis: Förslaget är konkret i riktningen men för stort för att pröva. Ingen kan säga om det hjälpte, och det tar över något som är Jörgens.
logg: Du föreslog att ni gör om hela träningsupplägget.
nästa: B1.forma

### val prova: ”Två träningar framåt: tjugo minuter i slutet av passet där vi spelar trötta och byter var femte minut. Jag håller i det första. Vi tittar på det efter matchen mot Nacka.”
detalj: Du lovar att hålla i ett pass, och det är något du kan misslyckas med inför alla. Det tar tjugo minuter från det som Jörgen hade planerat.
tid: 1
sätt: avgransat
bedöm: F8.T1 visat: Ett nästa steg med omfattning, tid och någon som gör det, och en punkt då ni vet om det hjälpte. Det går att pröva utan att någon behöver tro på det i förväg.
logg: Du föreslog två träningar med trött spel och byten, och att du håller i det första.
nästa: B1.forma

## B1.forma: Hur det blir bestämt
läge: övning
klocka: måndag vecka 42 20.10
ledtråd: Kan laget och Jörgen säga ja, nej eller ändra?

Ingen bestämde något i omklädningsrummet. Dörren slog igen bakom den sista, och flaskan rullade ut i korridoren.

Kvällen efter sitter du med lagets chatt öppen. Tilde har skrivit ”Bra möte!” med tre flexande armar. Ingen har svarat.

### val kor: Skriv i chatten: ”Från tisdag kör vi det vi pratade om. Jag har lagt upp passet.”
detalj: Det blir av, och ingen behöver ta ställning till något. Jörgen läser det samtidigt som alla andra.
tid: 5
bedöm: F8.T2 ej: Du genomförde innan laget eller Jörgen kunnat säga ja, nej eller ändra. Det är tränarens pass du tar tjugo minuter från.
logg: Du skrev i chatten att ni kör från tisdag.
nästa: B1.slut

### val fraga_alla: Skriv i chatten: ”Vad tycker ni att vi ska göra efter mötet i går?”
detalj: Alla får säga sitt, och ingen kan säga att du tog över. Det är samma fråga som Tilde ställde i går.
tid: 2
bedöm: F8.T2 delvis: Frågan är öppen för alla, men den föreslår ingenting. Ingen vet vad de ska säga ja eller nej till, och det blir samma samtal som i omklädningsrummet.
logg: Du frågade i chatten vad ni ska göra.
nästa: B1.slut

### val jorgen: Skriv förslaget till Jörgen först, och sedan i chatten: ”Förslag från i går: … Jörgen har sagt att det går. Säg till om ni vill ändra något före tisdag.”
detalj: Tio minuter, och Jörgen kan säga nej. Om han ändrar förslaget är det inte riktigt ditt längre.
tid: 10
sätt: forankrat
bedöm: F8.T2 visat: Tränaren, som lägger upp träningarna, fick säga ja, nej eller ändra, och laget fick en tydlig sak att ta ställning till med en tid. Det går att påverka, och det är ändå klart vad som föreslås.
logg: Du skickade förslaget till Jörgen och sedan till laget.
nästa: B1.slut

## B1.slut: Matchen mot Nacka
läge: övning
klocka: lördag vecka 44 15.00
kort: kalla_initiativ

[om forankrat och forslag = slutet] Efter femtio minuter står det 21–21. Jörgen byter in två nya spelare, för första gången den här säsongen. Ni vinner med ett mål. I omklädningsrummet skriver någon ”50–60” på tavlan och ringar in det.

[om inte forankrat] Ni leder efter femtio minuter. Sedan händer det som brukar hända. Tilde slår handen i stolpen efter det sista målet.

[om forankrat och inte forslag = slutet] Ni har tränat det ni bestämde. Efter femtio minuter leder ni, och sedan händer det som brukar hända. Jörgen tittar på klockan och säger ingenting.

tanke: Övningen är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

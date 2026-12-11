---
fall: D6
titel: Mötet med hyresvärden
arena: forening
ansvar: fortroendevald
erbjudande: prov
etikett: Steg D, prov: Mötet med hyresvärden
färdighet: F16
kriterier: Y1, Y2, Y3
uppdrag: Du är ordförande i en hyresgästförening. I morgon träffar styrelsen hyresvärden om fukten i hus C, och det som sägs där blir ett avtal.
---

// Systerprov för F16. Samma val som i Temadagen, men ett faktum avgör vem som är bäst placerad att leda: här
// är mötet i morgon, och bara styrelsen har mandat att komma överens med hyresvärden. Kurt vet mest om fukten
// men sitter inte i styrelsen. Inga ledtrådar.

## person kurt
namn: Kurt Lindh
roll: hyresgäst i hus C sedan trettio år, inte med i styrelsen
mandat: Har mätt fukten i sex lägenheter i ett år och har en pärm med bilder. Kan inte förhandla för föreningen.

## person staffan
namn: Staffan Rehn
roll: förvaltare hos hyresvärden
mandat: Kan komma överens med föreningens styrelse om åtgärder och tidplan.

## fakta
d6_kurt: Kurt vet vilka lägenheter som är värst, när fukten kom och vad hyresvärden lovade 2019 och inte gjorde.
dok_d6_mote: Underlag: Inför mötet | Möte med förvaltaren i morgon, onsdag 10.00. ¶ Stadgarna § 7: Föreningen företräds av styrelsen. ¶ Kurt Lindh: fuktmätningar i sex lägenheter, september–september. ¶ Förvaltarens förslag: åtgärd ”under nästa år”.

## D6.start: Kvällen före
avgör: Mötet är i morgon och bara styrelsen har mandat att komma överens med hyresvärden. Då avgör mandatet vem som leder, och den som kan mest om fukten bidrar med fakta.
läge: prov
klocka: tisdag vecka 46 19.00
nytt fall: ja
underlag: dok_d6_mote

Föreningslokalen ligger i källaren i hus A. Det är torrt här. I hus C, säger Kurt, luktar det som en båt.

Kurt har kommit med pärmen. Den är tjock, med flikar i olika färger, och han bläddrar i den utan att titta, som man gör med något man har läst hundra gånger.

kurt: ”Jag kan det här bättre än någon. Låt mig sköta mötet i morgon. Jag har väntat i fem år.”

Han lägger handen på pärmen.

Det är femton timmar till mötet. Förvaltaren har sagt att det han kommer överens om med föreningen i morgon blir avtalet.

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val hela: Låt Kurt leda det hela
detalj: Han kan fukten bättre än någon i styrelsen, och han har väntat i fem år. Han sitter inte i styrelsen.
tid: 5
sätt: leder = kurt
bedöm: F16.Y1 delvis: Kurt har kunskapen, men inte mandatet: bara styrelsen kan komma överens med hyresvärden. Det som avgör i morgon är både vad som är sant och vem som får säga ja.
logg: Du lät Kurt leda mötet.
nästa: D6.mandat

### val del: Led själv, och låt Kurt ta den del där han kan mest
detalj: Han får lägga fram fukten, och du håller i förhandlingen. Han kan uppleva det som att han blir en bilaga.
tid: 5
lär: du: d6_kurt
sätt: leder = du
bedöm: F16.Y1 visat: Du såg vem som är bäst placerad för vad: Kurt för fakta om fukten, styrelsen för att komma överens. I morgon, med ett avtal på bordet, är det mandatet som avgör vem som leder.
logg: Du ledde själv och lät Kurt lägga fram fukten.
nästa: D6.mandat

### val stod: Led själv, och be Kurt finnas med som stöd
detalj: Det är tryggt, och det är så ni brukar göra. Kurt får sitta med pärmen i knät.
tid: 2
sätt: leder = du
bedöm: F16.Y1 ej: Du behöll allt av vana. Kurt har kunskapen som ingen annan har, och den behövs i rummet.
logg: Du ledde själv med Kurt som stöd.
nästa: D6.mandat

## D6.mandat: Vad han får
läge: prov
klocka: tisdag vecka 46 20.00

[om leder = kurt] Kurt har tagit fram en ny flik, märkt ”Krav”. Han frågar vad han får gå med på.

[om leder = du] Kurt har tagit fram fliken med mätningarna. Han frågar hur länge han får prata.

Ni har en timme kvar i lokalen. Mötet i morgon är bokat till en timme.

### val godkann: Säg att han får lägga fram det, men att han ska stämma av med dig innan han säger något om krav
detalj: Det är du som har mandatet, och det skyddar föreningen. Han får titta på dig mitt i meningen.
tid: 5
bedöm: F16.Y2 ej: Du lämnade över arbetet men behöll varje beslut, också över det som var hans. Han vet inte vad han får säga utan att fråga.
logg: Du sa att Kurt ska stämma av med dig innan han säger något om krav.
nästa: D6.motet

### val fraga: Säg att han kan säga det han tycker är viktigt
detalj: Fritt och förtroendefullt. Han vet inte var hans del slutar och förhandlingen börjar.
tid: 2
bedöm: F16.Y2 delvis: Du lämnade över, men inte tydligt vad. Utan att veta vad som är hans och vad som är styrelsens kan han säga ja till något som inte är hans.
logg: Du sa att Kurt kan säga det han tycker är viktigt.
nästa: D6.motet

### val mandat: Ge Kurt de första tjugo minuterna och full frihet över hur han lägger fram fukten och vad han visar. Säg att styrelsen sedan förhandlar, och att du tar ordet om det blir en fråga om avtal.
detalj: Tjugo minuter av en timme, och han kan säga saker du inte hade sagt. Han får veta att han inte får förhandla.
tid: 10
sätt: mandat
bedöm: F16.Y2 visat: Du lämnade över på riktigt det som var hans att leda: tid, frihet och besked om var gränsen går.
logg: Du gav Kurt tjugo minuter och frihet över hur han lägger fram fukten.
nästa: D6.motet

## D6.motet: Mötet
format: bedöm varje
läge: prov
klocka: onsdag vecka 46 10.15

Förvaltaren Staffan har en kollega med sig och en kaffe från automaten. Kurt har öppnat pärmen på den första fliken.

Efter fem minuter avbryter Staffan.

staffan: ”Det här är ju mätningar från en privatperson. Vi har egna. Kan vi inte gå direkt till förslaget?”

Kurt tystnar. Han tittar på dig.

### val ta_over: Ta över: ”Låt oss gå till förslaget.”
detalj: Staffan blir nöjd, och mötet går fortare. Kurt stänger pärmen.
tid: 1
bedöm: F16.Y3 ej: Du tog tillbaka det du lämnat över vid första motstånd, mitt framför den som avbröt.
logg: Du tog över och gick till förslaget.
nästa: D6.slut

### val tyst: Säg ingenting: det är Kurts del, och han får klara den
detalj: Det är hans tjugo minuter. Han tittar på dig, och du tittar på pärmen.
tid: 0
bedöm: F16.Y3 delvis: Du tog inte tillbaka det, men du var inte där när han behövde det. Stöd att leda är också att stå bakom den som leder.
logg: Du sa ingenting.
nästa: D6.slut

### val backa: ”Styrelsen har bett Kurt lägga fram det här. Vi vill att ni hör det innan vi pratar förslag. Kurt, fortsätt.”
detalj: Staffan ser irriterad ut, och mötet blir längre. Du har tagit ställning för en mätning som hyresvärden ifrågasätter.
tid: 1
sätt: uppfoljt
bedöm: F16.Y3 visat: Du stod bakom det du lämnat över, med styrelsens mandat, och lämnade tillbaka ordet. Kurt ledde sin del, med ditt stöd.
logg: Du stod bakom Kurt och lämnade tillbaka ordet till honom.
nästa: D6.slut

## D6.slut: Mars
läge: prov
klocka: tisdag vecka 11 19.00
kort: kalla_fordela

[om uppfoljt och leder = du] Avtalet säger att dräneringen runt hus C görs före juni. Det står en rad i protokollet: ”Föreningens mätningar bifogas.” Kurt har satt in en kopia i pärmen, under en ny flik.

[om leder = kurt] Kurt sa ja till Staffans förslag, ”under nästa år”, för att få något. Styrelsen fick förklara att det inte gällde. Mötet fick göras om i januari.

[om inte uppfoljt och leder = du] Avtalet säger ”under nästa år”. Kurt kommer inte på årsmötet.

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

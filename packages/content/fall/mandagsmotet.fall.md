---
fall: A1
titel: Måndagsmötet
arena: offentlig
ansvar: samordnare
erbjudande: ovning
start: ja
etikett: Steg A, övning: Måndagsmötet
färdighet: F5
kriterier: O1, O2, O3
uppdrag: Du samordnar arbetet på stadsbiblioteket. Chefen Berit undrar vad som händer med Majken, som missat två planeringsmöten.
---

// Övning för F5, nivå 1 (steg A). Det lockande felet är det fundamentala attributionsfelet (post 37, T26):
// att läsa ett beteende som en egenskap eller ett motiv. Den vänliga tolkningen är också en tolkning.
// Signalerna finns i scenen och i underlaget, och en ledtråd namnger principen.

## person majken
namn: Majken Sund
roll: bibliotekarie, ansvarar för barnverksamheten
mandat: Har arbetat på biblioteket i nitton år. Planerar sagostunderna och kvällsöppet på torsdagar.

## person berit
namn: Berit Lind
roll: bibliotekschef
mandat: Beslutar om scheman och om mötestider.

## person adam
namn: Adam Roos
roll: bibliotekarie
mandat: Delar kontor med Majken.

## fakta
a1_schema: Sedan Majken tog över kvällsöppet i september börjar hon klockan tolv på måndagar. Planeringsmötet flyttades samtidigt från tio till halv nio.
a1_fragat: Majken bad i september två gånger att få mötestiden flyttad. Båda gångerna i förbifarten, och ingen skrev ner det.
dok_anteckningar: Underlag: Dina anteckningar från planeringsmötet | Närvarande: alla utom Majken (andra gången i rad). ¶ Beslut: sommarens läsprogram planeras av barnverksamheten. ¶ Svar från Majken på anteckningarna, i går 21.14: ”Ok.”

## A1.start: Måndag, efter mötet
läge: övning
klocka: måndag vecka 40 09.40
nytt fall: ja
underlag: dok_anteckningar
ledtråd: Vad har du faktiskt sett och hört, och vad har du lagt till?
kort: kalla_attribution

Planeringsmötet tar slut tio minuter för tidigt, vilket det aldrig gör. Någon har ställt in en låda med återlämnade böcker vid dörren, och det luktar fortfarande nybryggt från termosen som ingen hann tömma.

Majkens stol står tom igen. Den står alltid lite utdragen, som om hon bara gått och hämtat något.

Berit fångar dig i korridoren mellan tidskrifterna och magasinet. Hon har läsglasögonen uppskjutna i håret och en mapp under armen.

berit: ”Två gånger nu. Och sedan ’Ok’ på anteckningarna, klockan nio på kvällen.” Hon sänker rösten fast ingen är i närheten. ”Vad är det med Majken? Du ser henne mer än jag.”

tanke: Det är inte en fråga om fakta. Det är en fråga om vad du tror. Och Berit vill ha något hon kan göra något med.

### val tappat: ”Jag tror ärligt talat att hon har tappat intresset för planeringen.”
detalj: Det är vad du känner, och Berit får ett rakt svar. Ett ord i korridoren kan bli det Berit minns om Majken.
tid: 2
sätt: bild = tappat
bedöm: F5.O1 ej: Du gav Berit ett motiv: tappat intresse. Det du faktiskt visste var två missade möten och ett kort svar. Motivet lade du till, och nu bär Berit det vidare.
logg: Du sa till Berit att Majken verkar ha tappat intresset.
nästa: A1.forklaringar

### val overbelastad: ”Hon är nog överbelastad. Hon har ju haft hand om kvällsöppet hela hösten.”
detalj: En vänlig läsning som skyddar Majken, och den är rimlig. Den är fortfarande en gissning om varför.
tid: 2
sätt: bild = overbelastad
bedöm: F5.O1 delvis: Det är generöst, men det är fortfarande ett motiv du lagt till. En vänlig tolkning är också en tolkning, och Berit kan börja planera efter den.
logg: Du sa till Berit att Majken nog är överbelastad.
nästa: A1.forklaringar

### val beskriv: ”Hon har missat två möten och svarade ’Ok’ på anteckningarna. Varför vet jag inte än.”
detalj: Det är det du vet. Berit får inget att göra med det, och hon ser lite besviken ut, som om du hade undanhållit något.
tid: 2
sätt: bild = oppen
bedöm: F5.O1 visat: Du beskrev det du sett, två missade möten och ett kort svar, och sa uttryckligen att orsaken är okänd. Det lämnar plats för fler förklaringar, för både dig och Berit.
logg: Du beskrev för Berit vad som hänt, utan att gissa varför.
nästa: A1.forklaringar

## A1.forklaringar: Innan du gör något
läge: övning
klocka: måndag vecka 40 10.15
ledtråd: Vilka andra förklaringar finns, och går någon av dem att kontrollera?

[om bild = tappat] Berit nickade långsamt när du sa det, som om du bekräftat något. Hon sa att hon tar upp det på medarbetarsamtalet i november.

[om bild = overbelastad] Berit sa att hon får titta på bemanningen till våren. Hon lät lättad, och det var svårt att veta om det var för Majkens skull.

[om bild = oppen] Berit sa ”hm” och gick vidare. Hon vände sig om efter några steg och sa att hon gärna vill veta mer innan fredag.

Tillbaka vid skrivbordet har du en halvtimme innan disken öppnar. Mötesanteckningarna ligger kvar i inkorgen. ”Ok.” Två bokstäver kan betyda nästan vad som helst.

### val paminn: Skicka en vänlig påminnelse till alla om att planeringsmötet är viktigt
detalj: Fem minuter. Ingen pekas ut, och det tydliggör vad som gäller. Alla vet vem den är till.
tid: 5
bedöm: F5.O2 ej: Påminnelsen bygger på en förklaring: att Majken inte förstått att mötet är viktigt. Du prövade inte om det stämmer innan du agerade.
logg: Du skickade en påminnelse om mötet till alla.
nästa: A1.onsdag

### val adam: Fråga Adam, som delar kontor med Majken, vad han tror
detalj: Tio minuter. Han känner henne bättre än du. Det blir ett samtal om Majken utan Majken.
tid: 10
bedöm: F5.O2 delvis: Du sökte en annan syn, vilket är bra. Men du frågade efter Adams tolkning, inte efter något som går att kontrollera, och nu finns det två gissningar i huset i stället för en.
logg: Du frågade Adam vad han tror om Majken.
nästa: A1.onsdag

### val kolla: Skriv upp tre möjliga förklaringar och kontrollera den som går att kontrollera: schemat
detalj: En kvart du egentligen behöver till sommarens budget. Det känns lite byråkratiskt att utreda en kollega.
tid: 15
lär: du: a1_schema
bedöm: F5.O2 visat: Du prövade fler förklaringar innan du drog en slutsats: ointresse, belastning och att något i schemat krockar. Den sista gick att kontrollera, och den höll.
logg: Du kontrollerade schemat och såg att mötet flyttats.
nästa: A1.onsdag

## A1.onsdag: Onsdag
läge: övning
klocka: onsdag vecka 40 08.50
ledtråd: Vad säger de nya uppgifterna om din bild från i måndags?

[om vet du a1_schema] tanke: Mötet flyttades till halv nio i september, samma vecka som Majken började sluta klockan nio på torsdagskvällarna och börja klockan tolv på måndagar.

Onsdag morgon har Majken skickat ett mejl till hela gruppen, klockan sex. Det är ett förslag till sommarens läsprogram: datum, budget och tre skolor som redan sagt ja. Längst ner står det: ”Jag kan inte komma på måndagarna så länge mötet är halv nio. Jag har sagt det förut.”

Adam tittar upp från sin skärm när du går förbi. Han säger att hon frågade om mötestiden redan i september, två gånger, men att det var i förbifarten och att ingen skrev ner det.

Berit står i dörren till sitt rum med telefonen mot örat och gör en gest åt dig: sen.

### val halla: Håll fast vid bilden: ett bra mejl ändrar inte att hon missat två möten utan att säga något
detalj: Inget att ta tillbaka hos Berit. Att missa möten är fortfarande ett problem, oavsett skäl.
tid: 0
bedöm: F5.O3 ej: De nya uppgifterna säger att Majken både sagt något och arbetar med det mötet skulle besluta. Du behöll den första bilden ändå.
logg: Du höll fast vid din första bild av Majken.
nästa: A1.slut

### val slapp: Ta mejlet som ett tecken på att allt är bra och släpp frågan om mötena
detalj: Skönt för alla. Mötestiden krockar fortfarande, och nästa måndag är stolen tom igen.
tid: 0
bedöm: F5.O3 delvis: Du ändrade bild, men bytte bara en förklaring mot en annan. Det som faktiskt kommit fram, att mötestiden krockar med hennes schema, gör du inget med.
logg: Du släppte frågan om mötena.
nästa: A1.slut

### val uppdatera: Säg till Berit vad som är nytt: mötestiden krockar med Majkens schema, och hon har sagt det förut. Föreslå att ni ser över tiden.
detalj: Fem minuter. Har du sagt något annat i måndags får du ta tillbaka det, och Berit får en fråga om sin egen mötestid.
tid: 5
lär: berit: a1_fragat
bedöm: F5.O3 visat: Du ändrade din bedömning när nya uppgifter kom, och sa det till den som bar din första bild. Att säga ”jag hade fel” är en del av att se vad som händer.
logg: Du berättade för Berit vad som var nytt och föreslog att ni ser över mötestiden.
nästa: A1.slut

## A1.slut: Måndag igen
läge: övning
klocka: måndag vecka 41 10.30
kort: kalla_attribution

[om vet berit a1_fragat] Planeringsmötet är flyttat till halv elva. Majken kommer in med en kopp te och en pärm, sätter sig på den utdragna stolen och säger ingenting om det. När läsprogrammet kommer upp är det hon som pratar i tjugo minuter.

[om inte vet berit a1_fragat] Planeringsmötet är halv nio som vanligt. Majkens stol står tom. Läsprogrammet tas upp ändå, och Adam läser högt ur hennes mejl.

tanke: Övningen är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

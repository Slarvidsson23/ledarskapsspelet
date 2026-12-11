---
fall: I3
titel: Två tider
arena: idrott
ansvar: samordnare
erbjudande: kapitel
efter: I2
etikett: Nytt kapitel: Två tider
varför: Nivågrupperna och Testdagen i vår, ett halvår senare. Efter testdagen beslutade styrelsen att tester och cuper alltid ska ha två tider att välja mellan. Nu vill Henrik ta bort det, eftersom nästan ingen använder det. Diplomen kräver att förmågan visas i mer än en arena.
uppdrag: Du är lagledare. Henrik vill ta bort två tider på styrelsemötet torsdag 19.00. Du är inbjuden att säga något.
---

// Tredje delen av idrottskapitlet (fas 3e). Prövar F4 (uppföljning, orsak, ägarskap) i idrottsarenan, där
// banken saknade ett F4-fall. Två tider infördes i maj efter testdagen och har glidit av skäl som går att
// åtgärda: Jonna, som ägde det, flyttade till Umeå i augusti, introduktionen för nya tränare nämnde det inte,
// och i appen måste man själv välja två pass. Henriks förslag att ta bort det är den lockande vägen. Bågarna
// bär hit: Jonnas (pj1_beslut) och hur testdagen gick (i2_vag, i2_namn).

## person rasmus
namn: Rasmus Ekdahl
roll: ny tränare för P11, sedan augusti
mandat: Gör scheman för sitt lag i appen. Har aldrig hört talas om två tider.

## fakta
i3_henrik: Henrik säger att bara tre av nio lag hade två tider till höstcupen.
i3_app: I appen hade tre av nio lag två tider till höstcupen. I de tre lagen kom nästan alla barn. I de sex andra saknades i snitt fyra barn per lag. Alla sex har fått nya tränare sedan augusti.
i3_tranare: De nya tränarna har inte hört talas om två tider. Ingen har sagt något, och ingen har klagat.
i3_orsak: Jonna, som var ansvarig, flyttade till Umeå i augusti. På introduktionen för nya tränare nämndes det inte. I appen måste man själv klicka i ”två pass”; förvalt är ett.
i3_dok: Underlag: Styrelseprotokoll, 14 maj, paragraf 6 | Inför tester och cuper erbjuds två tider, en på förmiddagen och en på eftermiddagen. Föräldrar väljer pass i appen. ¶ Ansvarig: Jonna Ek. ¶ Uppföljning: inte bestämd.

## I3.start: Måndag efter träningen
läge: övning
klocka: måndag vecka 41 19.40
nytt fall: ja
underlag: i3_dok
ledtråd: Hur vet ni att ingen använder det, och varför?
kort: kalla_rutiner

Det har regnat hela träningen. Konerna ligger i en blöt hög vid målet, och någon har glömt en vante på staketet, liten och rosa.

henrik: ”Två tider. Bara tre av nio lag hade det till höstcupen. Ingen använder det. Jag tänker ta bort det på torsdag, det är ett steg för mycket i appen.”

[om pj1_beslut = vuxen] tanke: Jonna skrev i ledarchatten i augusti, dagen innan hon flyttade: ”Glöm inte två tider! Det är viktigt.” Med ett utropstecken, inte tre.

[om inte pj1_beslut = vuxen] tanke: Jonna flyttade till Umeå i augusti. Hon står fortfarande som ansvarig i protokollet.

[om i2_vag = ratt] tanke: I våras kom sju barn på förmiddagen. Fler än någon trodde.

[om i2_vag = chatt] tanke: Samar har inte kommit på träningarna sedan i våras. Noor kommer, med en kompis mamma.

[om i2_namn] tanke: Noor har slutat stanna kvar efter träningarna.

### val se: Titta i appen på höstcupen och fråga två av de nya tränarna hur de gjorde sina scheman
detalj: En kväll i appen och två samtal. Henrik tycker att siffran redan säger allt.
tid: 60
lär: du: i3_henrik
lär: du: i3_app
lär: du: i3_tranare
sätt: i3_sett
bedöm: F4.H1 visat: Du tog reda på det med både uppgifter och dem som gör schemana. Henriks siffra säger hur många som använder det; appen och tränarna säger vem som inte gör det, och vad det kostade.
logg: Du tittade i appen och frågade två av de nya tränarna.
nästa: I3.orsak

### val siffran: Be Henrik visa siffran, så att ni vet att den stämmer
detalj: Fem minuter. Han har den i telefonen, men han kan uppfatta det som att du inte tror honom.
tid: 5
lär: du: i3_henrik
bedöm: F4.H1 delvis: Siffran stämmer, och det var rätt att se den. Men den säger hur många som använde det, inte vilka som inte gjorde det eller vad det kostade.
logg: Du bad Henrik visa siffran.
nästa: I3.orsak

### val klagat: Svara att ingen förälder har hört av sig, så tiderna verkar fungera för de lag som vill ha dem
detalj: Sant. Ingen förälder har sagt något till dig, och det mesta i klubben fungerar.
tid: 1
lär: du: i3_henrik
bedöm: F4.H1 ej: Att ingen klagar är vad man ser både när det fungerar och när ingen vet om det. Henriks siffra säger att sex lag inte använt det.
logg: Du sa att du inte hört några klagomål.
nästa: I3.orsak

## I3.orsak: Tisdag
läge: övning
paus: ja
klocka: tisdag vecka 41 18.30
ledtråd: Vad har ändrats sedan i maj?

[om vet du i3_app] tanke: Alla sex lagen utan två tider har fått nya tränare sedan augusti.

[om vet du i3_tranare] tanke: Ingen av de nya hade hört talas om det.

[om inte vet du i3_app] tanke: Tre av nio. Du vet inte vilka sex som inte hade det.

notis: Henrik, 18.12: ”Torsdag 19.00 i klubbstugan. Du får fem minuter om två tider.”

### val rasmus: Ring Rasmus, ny tränare för P11, och fråga hur han gjorde sitt cupschema och vad han fick veta när han började
detalj: En kvart, och Rasmus har två barn och svarar sällan efter sex. Han är ny och kanske inte vill verka okunnig.
tid: 15
lär: du: i3_orsak
sätt: i3_orsak_kand
förtroende: rasmus +1 | Någon frågade hur han gjort, i stället för att säga vad han gjort fel.
bedöm: F4.H2 visat: Du frågade någon som var ny innan något skärptes. Det var så du fick veta vad som ändrats: Jonna har flyttat, introduktionen nämnde det inte, och appen har ett pass förvalt.
logg: Du ringde Rasmus och frågade hur han gjort sitt schema.
nästa: I3.motet

### val krav: Skriv i ledarchatten att alla lag ska ha två tider från och med nu
detalj: Två minuter. Alla tränare ser det samtidigt, och det står svart på vitt.
tid: 2
förtroende: rasmus -1 | Han fick ett krav om något han aldrig hört talas om, inför alla.
bedöm: F4.H2 ej: Du skärpte kravet innan du visste varför det inte används. De som aldrig hört talas om två tider får ett krav utan förklaring.
logg: Du skrev i ledarchatten att alla lag ska ha två tider.
nästa: I3.motet

### val paminn: Be Henrik lägga in en påminnelse i appen varje gång någon gör ett schema för en cup
detalj: En påminnelse kostar ingen något, den når alla och den glöms inte bort.
tid: 5
bedöm: F4.H2 delvis: Påminnelsen kan hjälpa, men du vet inte varför det glidit. Om orsaken finns kvar hjälper en påminnelse bara dem som redan förstår vad den gäller.
logg: Du bad Henrik lägga in en påminnelse i appen.
nästa: I3.motet

## I3.motet: Styrelsemötet
läge: övning
paus: ja
klocka: torsdag vecka 41 19.20
ledtråd: Vem ska äga det här, och var finns den personen?

Klubbstugan luktar kaffe och blöta skor. Styrelsen sitter runt två hopskjutna bord med en termos i mitten. Paragraf 4 på dagordningen heter ”Två tider – ta bort?”.

[om i3_orsak_kand] tanke: Rasmus sa: ”Jag visste inte ens att man kunde. Jag klickade bara på ’skapa’.”

[om pj1_beslut = vuxen] notis: Jonna, 19.14: ”Jag hörde att ni tar upp två tider ikväll. Jag kan fortsätta hålla i det härifrån om ni vill!”

henrik: ”Fem minuter. Vad tycker du?”

### val justera: Föreslå att två pass blir förvalt i appen, att det tas upp på introduktionen för nya tränare, och att Rasmus och en av de tränare som använt det äger det. Styrelsen tittar på hur det gick efter vårens testdag i april.
detalj: Fem minuter, och Henrik får inte det han föreslog. Rasmus har inte sagt ja än.
om: i3_orsak_kand
tid: 5
sätt: i3_plan = justera
förtroende: henrik -1 | Hans förslag föll, inför styrelsen.
bedöm: F4.H3 visat: Ni justerade det som gled, appen och introduktionen, med dem som gör schemana. Ägarskapet ligger hos tränare som finns i klubben, och det finns ett datum för nästa uppföljning.
logg: Du föreslog två pass som förval, introduktion för nya tränare, Rasmus och en till som ägare och en uppföljning i april.
nästa: I3.april

### val justera_ovet: Föreslå att det tas upp på introduktionen för nya tränare, att två tränare äger det, och att styrelsen tittar på det i april
detalj: Fem minuter, och Henrik får inte det han föreslog. Ingen av tränarna har sagt ja.
om: inte i3_orsak_kand
tid: 5
sätt: i3_plan = ovet
förtroende: henrik -1 | Hans förslag föll, inför styrelsen.
bedöm: F4.H3 delvis: Det finns ägare i klubben och ett datum. Men ni vet inte varför det gled, och då vet ni inte om introduktionen räcker eller om något annat behöver ändras.
logg: Du föreslog introduktion för nya tränare, två ägare och en uppföljning i april.
nästa: I3.april

### val jonna: Föreslå att Jonna fortsätter äga det och att styrelsen påminner tränarna inför varje cup
detalj: Jonna kan det bäst, och hon vill. Hon bor i Umeå nu och är bara hemma på loven.
tid: 5
sätt: i3_plan = jonna
bedöm: F4.H3 delvis: Det finns en ägare som bryr sig, men hon finns inte där schemana görs. Det var när hon flyttade som det slutade användas.
logg: Du föreslog att Jonna fortsätter äga det.
nästa: I3.april

### val ta_bort: Säg att du håller med Henrik: ta bort två tider, det används ändå inte
detalj: Styrelsen blir klar med punkten. Ett steg mindre i appen för alla tränare.
tid: 2
sätt: i3_plan = borttaget
förtroende: henrik +1 | Han fick stöd för sitt förslag.
bedöm: F4.H3 ej: Två tider slutade användas av skäl som går att åtgärda. I de lag som hade det kom nästan alla barn. Att ta bort det tar bort det som fungerade.
logg: Du höll med Henrik om att ta bort två tider.
nästa: I3.april

## I3.april: Vårens testdag
läge: övning
klocka: lördag vecka 15 10.00
perspektiv: rasmus

Rasmus står vid sprintbanan med ett tidtagarur och en lista. Det är samma hall som förra året, och samma ljud av gympaskor mot golvet.

[om i3_plan = justera] Förmiddagspasset är fullt. Rasmus visade en ny tränare i P9 hur man gör i appen i mars; det tog tre minuter, för två pass var redan förvalt. Han har satt upp en lapp i klubbstugan: ”Två tider: fråga Rasmus eller Hedvig.” På uppföljningen efter testdagen säger Henrik att det kom elva fler barn än i höstas.

[om i3_plan = ovet] Två tider togs upp på introduktionen i januari. Fyra av nio lag har två pass. Rasmus vet om det nu, men han glömde klicka i det för P11. Tre barn kom inte.

[om i3_plan = jonna] Jonna skrev i ledarchatten inför testdagen. Tre tränare svarade med en tumme. Två av lagen har två pass, och Rasmus vet inte om han borde.

[om i3_plan = borttaget] Testdagen är klockan två för alla. Rasmus har fyra barn mindre än på listan. En pappa skriver i appen att hans dotter har arabiskaskola på lördagar och ”förr gick det att välja”.

### val vidare: Tillbaka till dig själv
nästa: I3.slut

## I3.slut: Efteråt
läge: övning
kort: jamforelse_skarpa_justera

tanke: Två tider var inte för många steg. Det var ett steg som bara Jonna visste om, och sedan flyttade hon.

tanke: Kapitlet Två tider är slut. Bedömningen gäller vad du visste när du valde, inte hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

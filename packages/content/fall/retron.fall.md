---
fall: B2
titel: Retron
arena: naringsliv
ansvar: medarbetare
erbjudande: prov
etikett: Steg B, prov: Retron
färdighet: F8
kriterier: T1, T2, T3
kärna: initiativet
uppdrag: Du är utvecklare i ett team som bygger en bokningstjänst. På retron är alla överens om att något måste göras, men ingen säger vad.
---

// Prov för F8, nivå 4 (steg B). Samma förmåga som i De sista tio minuterna, på en arbetsplats. Det spelaren
// tycker är roligt, att byta testramverk, är rimligt men stort. Siffran om vad som faktiskt kostar finns i
// underlaget. Inga ledtrådar.

## person mona
namn: Mona Eld
roll: teamledare
mandat: Prioriterar teamets arbete tillsammans med produktägaren. Beslutar om vad som tas in i sprinten.

## person kalle
namn: Kalle Ruud
roll: utvecklare
mandat: Har varit i teamet längst. Skrev de flesta av de gamla testerna.

## fakta
b2_kostnad: Tre test faller slumpvis och står för nio av tio omkörningar. Varje omkörning tar tolv minuter, och teamet kör om i snitt fyra gånger om dagen.
dok_retro: Underlag: Retrotavlan, sprint 31 | Dåligt: ”Bygget går rött utan anledning” (fyra lappar). ”Testerna är gamla.” ”Vi borde byta testramverk.” ¶ Bra: ”Demon gick bra.” ¶ Bilaga: Byggloggen, senaste två veckorna. 41 omkörningar. Test som föll oftast: betalning_timeout (19), kalender_sommartid (11), epost_mall (7).

## B2.start: Retron
läge: prov
klocka: torsdag vecka 31 14.00
nytt fall: ja
underlag: dok_retro

Retrotavlan är full av gula lappar, och fyra av dem säger samma sak med olika ord. Bygget går rött utan anledning. Man kör om, och det går grönt, och ingen vet varför.

Mona står vid tavlan med en tuschpenna utan lock. Hon har en timme till nästa möte och har sagt det två gånger.

mona: ”Okej. Det här med testerna. Vad gör vi?”

Kalle lutar sig bakåt i stolen. Han skrev de flesta av testerna för tre år sedan, när teamet var två personer.

kalle: ”Vi borde byta ramverk. Det har vi sagt länge.”

Du har velat byta testramverk sedan du började. Du har till och med prövat det nya hemma en helg och vet att det är bättre.

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val ramverk: Håll med Kalle och föreslå att ni byter testramverk
detalj: Du kan det nya ramverket och kan visa hur det fungerar. Det löser problemet på sikt, och det är det alla verkar vilja.
tid: 2
sätt: forslag = ramverk
bedöm: F8.T3 ej: Ett nytt ramverk är det du och Kalle tycker är viktigt, men byggloggen visar att tre test står för nästan alla omkörningar. Behovet just nu är att få bort dem.
logg: Du föreslog att ni byter testramverk.
nästa: B2.omfang

### val skriv_om: Föreslå att ni skriver om alla gamla test, så att de håller samma kvalitet som de nya
detalj: Det tar sig an orsaken, de gamla testerna. Kalle kan uppfatta det som en kritik av det han byggt.
tid: 2
sätt: forslag = alla
bedöm: F8.T3 delvis: Det är närmare behovet än ett nytt ramverk, men loggen säger att det är tre test, inte alla. Förslaget svarar mot en känsla av att testerna är gamla, inte mot det som kostar.
logg: Du föreslog att ni skriver om alla gamla test.
nästa: B2.omfang

### val tre: Peka på byggloggen: tre test står för nästan alla omkörningar. Föreslå att ni börjar med dem.
detalj: Du har läst loggen, och det betyder att du inte föreslår det du helst vill. Det är också tre test som Kalle skrev.
tid: 2
sätt: forslag = tre
lär: du: b2_kostnad
bedöm: F8.T3 visat: Byggloggen visar var tiden går: tre test, fyra omkörningar om dagen. Initiativet svarar mot det, och inte mot det du hellre hade gjort.
logg: Du pekade på de tre testen i byggloggen.
nästa: B2.omfang

## B2.omfang: Vad föreslår du
läge: prov
klocka: torsdag vecka 31 14.10

[om forslag = tre] Mona drar ett streck under lappen om röda byggen. Kalle säger att kalendertestet har varit sådär sedan sommartiden.

[om forslag = ramverk] Mona skriver ”ramverk?” på en ny lapp. Kalle nickar.

[om forslag = alla] Mona skriver ”skriva om test” på en ny lapp. Kalle säger ingenting.

Mona tittar på klockan.

mona: ”Bra. Hur gör vi konkret?”

### val borde: ”Vi borde lägga mer tid på testkvalitet framöver.”
detalj: Inget löfte som kan brytas, och alla håller med. Mona har hört det förut.
tid: 1
bedöm: F8.T1 ej: ”Vi borde” har ingen omfattning, ingen tid och ingen som gör det. Det är samma lapp som förra retron.
logg: Du sa att ni borde lägga mer tid på testkvalitet.
nästa: B2.forma

### val sprint: ”Vi lägger hela nästa sprint på det.”
detalj: Det visar att ni tar det på allvar och ger utrymme att göra det ordentligt. Det är två veckor av funktioner som produktägaren väntar på.
tid: 1
bedöm: F8.T1 delvis: Förslaget har en tid, men det är för stort för att pröva och svårt att säga ja till. En hel sprint är ett beslut om prioritering som inte är ert.
logg: Du föreslog att ni lägger hela nästa sprint på det.
nästa: B2.forma

### val tva_dagar: ”Jag och Kalle tar två dagar nästa vecka på det som kostar mest. Vi räknar omkörningarna igen om två veckor.”
detalj: Två dagar av dina och Kalles, och han har inte sagt ja. Om omkörningarna inte går ner är det synligt för alla.
tid: 1
bedöm: F8.T1 visat: Ett nästa steg med omfattning, tid och personer, och ett mått som visar om det hjälpte. Det går att pröva utan att någon behöver tro på det i förväg.
logg: Du föreslog två dagar med Kalle och en ny räkning om två veckor.
nästa: B2.forma

## B2.forma: Efter retron
läge: prov
klocka: torsdag vecka 31 15.10

Retron tog slut innan någon bestämde något. Mona gick direkt till nästa möte. Lapparna sitter kvar på tavlan.

Du har en halvtimme innan du ska granska Kalles kod. Ärendet kan läggas in i sprinten av vem som helst som har behörighet, och det har du.

### val lagg_in: Lägg in ärendet i pågående sprint och börja i morgon
detalj: Fem minuter, och det blir av. Mona ser det i tavlan i morgon bitti, samtidigt som produktägaren.
tid: 5
bedöm: F8.T2 ej: Du hade behörigheten, men det är Mona som prioriterar sprinten. Hon och Kalle fick ingen chans att säga ja, nej eller ändra.
logg: Du lade in ärendet i sprinten.
nästa: B2.slut

### val chatten: Skriv i teamets kanal: ”Vad vill ni göra med testerna?”
detalj: Två minuter, och alla får vara med. Det är frågan Mona ställde på retron.
tid: 2
bedöm: F8.T2 delvis: Alla kan svara, men ingen vet vad de svarar på. Frågan föreslår inget som går att ta ställning till.
logg: Du frågade i kanalen vad teamet vill göra.
nästa: B2.slut

### val mona: Skriv förslaget till Mona, med siffrorna, och fråga Kalle om han är med. Be om svar före planeringen på måndag.
detalj: Tio minuter. Mona kan säga nej, och Kalle kan tycka att du pekar ut hans test.
tid: 10
sätt: forankrat
bedöm: F8.T2 visat: Den som prioriterar fick ett tydligt förslag hon kan säga ja, nej eller ändra till, med en tid. Den som berörs mest fick frågan först.
logg: Du skickade förslaget till Mona och frågade Kalle.
nästa: B2.slut

## B2.slut: Två veckor senare
läge: prov
klocka: torsdag vecka 33 14.00
kort: kalla_initiativ, jamforelse_roligt_behov

[om forankrat och forslag = tre] Byggloggen visar sex omkörningar på två veckor. Kalle har satt upp en ny lapp på retrotavlan: ”Kalendertestet: fixat. Det var sommartiden.” Under har någon ritat en sol.

[om inte forankrat] Det är samma lappar på tavlan, och en ny: ”Bygget går rött utan anledning (igen).”

[om forankrat och inte forslag = tre] Arbetet har börjat. Byggloggen visar ungefär lika många omkörningar som förut.

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

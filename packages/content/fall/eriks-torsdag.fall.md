---
fall: PE1
titel: Eriks torsdag
arena: naringsliv
ansvar: informell
erbjudande: perspektiv
efter: S1
etikett: Perspektiv: Eriks torsdag
uppdrag: Samma torsdag, ur Eriks ögon. Felet fanns i hans migrering, och han bär på något ingen vet. Inga betyg.
---

// Perspektiv (fas 3e). Eriks lögn: ”Så länge ingen annan kan det här behöver de mig.” Hans hemlighet: en import
// han rättar för hand varje månad. Hur han bemöttes i kapitlet styr vad han upplever; hans eget val på kvällen
// styr bågen (Grindvakten eller Den som delar).

## fakta
pe1_import: Erik rättar en import för hand den första varje månad. Ingen annan vet att den behövs.

## PE1.start: Frågan mot källtabellerna
läge: övning
klocka: torsdag 14.50
nytt fall: ja
perspektiv: erik

Erik skriver frågan utan att titta på tangentbordet. Han har skrivit den hundra gånger. Han vet svaret innan det kommer, och han hoppas att han har fel.

Oktober kom in i den andra körningen. Hela månaden ligger där två gånger, prydligt, som om ingenting hade hänt.

tanke: Min migrering. Tolv år, och det var min.

Han lutar sig bakåt. Det gör han alltid när han ska säga något svårt.

tanke: Och den där importen jag rättar varje månad. Om de börjar gräva i det här hittar de den också.

### val saga: Säg det själv, högt, innan någon annan hinner: ”Det är min migrering.”
nästa: PE1.efter

## PE1.efter: Det som hände sedan
läge: övning
klocka: torsdag 16.30
perspektiv: erik

[om erik_skuld] ”Hur kunde det här missas, Erik?” Frågan var rimlig. Den kom inför Samira. Erik svarade med tre tekniska meningar och stängde sedan sina flikar en efter en.

[om erik_overens] Samordnaren frågade hur han ville göra för att det inte skulle hända igen. Erik blev så förvånad att han svarade ärligt.

[om samira_namngiven] Han hade sagt Samiras namn på avstämningen, sakligt, som en punkt på dagordningen. Han menade inget illa. Han såg hennes ansikte och förstod att han hade gjort något han inte kunde ta tillbaka.

[om inte erik_skuld och inte erik_overens] Ingen sa något mer om migreringen. Det var nästan värre.

tanke: Jag är den enda som kan källtabellerna. Det är det enda som är säkert.

### val vidare: Stanna kvar när de andra går
nästa: PE1.kvall

## PE1.kvall: Ensam på kontoret
läge: övning
klocka: torsdag 18.40
perspektiv: erik
reflektion: Vad hade behövts för att Erik skulle våga dela med sig?

Kontorslandskapet är tomt. Städaren har gått. Erik har importen uppe, den han rättar för hand varje månad.

### val beratta: Skriv till samordnaren: ”Det finns en sak till du borde veta om källdatan. Kan vi ta en kaffe i morgon?”
om: erik_overens
sätt: pe1_beslut = dela
nästa: PE1.slut

### val kod: Skriv en kontroll i koden som varnar om en månad kommer in två gånger, och berätta om den på måndag
sätt: pe1_beslut = dela
nästa: PE1.slut

### val tyst: Rätta det som behövs för hand, som vanligt, och säg ingenting
sätt: pe1_beslut = grind
nästa: PE1.slut

## PE1.slut: Det som kom efter
läge: övning
perspektiv: erik

[om pe1_beslut = dela] En månad senare sitter Erik med Nils från kvällsskiftet och visar källtabellerna. Det är första gången på tolv år som någon annan kör frågan. Han säger att det är för att han vill gå hem i tid. Det är inte hela sanningen.

[om pe1_beslut = dela] På tredje raden i importen står en kommentar som Erik skrev för sju år sedan: ”TILLFÄLLIGT. Tas bort när Väst rättat sin export.” Nils läser den högt. Erik säger ingenting. Sedan säger han: ”Skriv det i listan. Att den finns.”

[om pe1_beslut = grind] Den första nästa månad rättar Erik importen för hand igen. Han är förkyld och kommer in ändå, för ingen annan kan.

[om pe1_beslut = grind] I april har han semester. Den första april är det ingen som rättar Väst.

efterord: Hur Erik blev bemött när han hade fel avgjorde om han vågade visa vad mer han bar på.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

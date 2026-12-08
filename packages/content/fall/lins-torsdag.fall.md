---
fall: PL1
titel: Lins torsdag
arena: naringsliv
ansvar: chef
erbjudande: perspektiv
efter: S1
etikett: Perspektiv: Lins torsdag
uppdrag: Samma torsdag, ur Lins ögon. Hon äger beslutet och bär något ingen i gruppen vet om. Inga betyg.
---

// Perspektiv (fas 3e). Lins lögn: ”Om jag släpper taget faller det.” Hennes hinder: vd:ns besked om att
// leveransarbetet kan läggas ut. Spelarens besked styr vad hon upplever; hennes svar till vd:n styr bågen
// (Släppa taget eller Kontrollen).

## fakta
pl1_vd: Vd:n skrev i morse: ”Hallbergs är en tredjedel av omsättningen. Om leveransen inte håller tittar vi på att lägga ut den.”

## PL1.start: Telefonen
läge: övning
klocka: torsdag 14.35
nytt fall: ja
perspektiv: lin

Ingrid Sandberg på Hallbergs har ringt för tredje gången den här veckan. Lin har rapporten uppe på skärmen och telefonen mot örat och svarar ”absolut” på saker hon inte hunnit höra.

Bakom glasväggen sitter gruppen. Hon ser dem hela tiden. Hon har gjort det sedan hennes förra grupp tappade en kund medan hon var föräldraledig och ingen sa något förrän det var för sent.

notis: Vd:n, 08.12: ”Hallbergs är en tredjedel av omsättningen. Om leveransen inte håller tittar vi på att lägga ut den.”

tanke: Klockan tre trycker jag på skicka. Det är mitt jobb att det håller.

### val vidare: Lägg på och läs det som kommit in
nästa: PL1.besked

## PL1.besked: Det som kom fram till henne
läge: övning
klocka: torsdag 15.05
perspektiv: lin

[om lin_pausat och inte rapport_skickad] Ett meddelande från samordnaren, före tre. Kort och med ett förslag. Lin läste det två gånger, inte för att det var oklart utan för att det var så sällsynt. Någon hade tänkt ett steg längre än hon.

[om lin_pausat och kalla_samira_lin] Det stod ett namn i meddelandet. Samira, den nya. Lin noterade det och tänkte, inte för första gången, att hon inte vet hur gruppen pratar om varandra när hon inte är där.

[om samira_namngiven] Hon fick höra det på avstämningen, inför alla. Det kändes som att få veta något sist i sitt eget hus.

[om rapport_skickad] Klockan 15.00 tryckte hon på skicka. Ingen hade sagt något. Fyrtio minuter senare såg hon samordnarens ansikte genom glasväggen och förstod att någon hade vetat.

[om rattelse] I kväll ska en rättelse till Hallbergs. Hon skriver den själv. Ingrid kommer att vara formell i mejlet och direkt i telefon.

tanke: Det spelar ingen roll hur det gick. Det som spelar roll är om jag kan lita på att jag får veta.

### val vidare: Gå hem och svara vd:n
nästa: PL1.kvall

## PL1.kvall: Svaret till vd:n
läge: övning
klocka: torsdag 22.15
perspektiv: lin
reflektion: Vad avgjorde om Lin kunde släppa taget eller höll hårdare?

Vd:ns meddelande ligger obesvarat sedan i morse. Lin sitter i soffan med datorn i knät.

### val gruppen: Skriv: ”Gruppen fångade ett fel i tid i dag. Leveransen håller. Jag vill ge dem mer mandat, inte mindre.”
om: lin_pausat och inte rapport_skickad
sätt: pl1_beslut = slappa
nästa: PL1.slut

### val kontroll: Skriv: ”Jag inför en kontroll: inget går till kund utan att jag har sett underlaget.”
sätt: pl1_beslut = kontroll
nästa: PL1.slut

### val vanta: Stäng datorn. Svara i morgon.
sätt: pl1_beslut = kontroll
nästa: PL1.slut

## PL1.slut: Det som kom efter
läge: övning
perspektiv: lin

[om pl1_beslut = slappa] Två månader senare fångar gruppen ett fel medan Lin är på kundmöte. Hon får veta det i ett meddelande med ett förslag och ett ”vi har redan pausat”. Hon går hem i tid den kvällen. Det har inte hänt på ett år.

[om pl1_beslut = kontroll] Under resten av kvartalet går allt via Lin. Hon hinner inte läsa allt. Gruppen slutar föreslå saker och väntar i stället på besked.

tanke: Det här var Lins torsdag. Det hon kan släppa beror på vad hon får veta, och när.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

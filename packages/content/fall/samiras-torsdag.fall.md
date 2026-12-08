---
fall: PS1
titel: Samiras torsdag
arena: naringsliv
ansvar: medarbetare
erbjudande: perspektiv
efter: S1
etikett: Perspektiv: Samiras torsdag
uppdrag: Samma torsdag, ur Samiras ögon. Det du gjorde i kapitlet avgör vad hon får uppleva. Inga betyg.
---

// Perspektiv (fas 3e). Samma torsdag som i Leveransen på fredag, ur Samiras ögon. Hennes lögn: ”Om jag bara
// är säker nog kan ingen ta det ifrån mig.” Hennes sår: förra jobbet. Spelarens val i kapitlet styr vad hon
// upplever, och hennes eget val på kvällen styr vilken båge hon går in i (Rösten eller Tystnaden).

## fakta
ps1_marie: Marie var den enda på Samiras förra jobb som fortsatte att äta lunch med henne efter bokslutet.

## PS1.start: Två flikar
läge: övning
klocka: torsdag 14.20
nytt fall: ja
perspektiv: samira
reflektion: Vad är det Samira egentligen är rädd för?

Oktober ser konstigt ut. Samira har haft siffrorna uppe i tjugo minuter och vet redan vad hon ser, men hon låtsas att hon inte gör det.

Volymerna är nästan dubbelt så höga som i september. Antalet leveranser är detsamma. Kostnaden per enhet sjunker. Det är för vackert, och vackra siffror brukar vara fel.

tanke: Det är säkert inget. Det är säkert jag.

Hon har en penna i handen. Hon har inte skrivit något med den på hela dagen.

tanke: På förra jobbet var siffrorna också vackra. Hon hade rätt den gången också. Sedan åt hon lunch ensam i ett halvår.

Om fyrtio minuter går rapporten till Hallbergs.

### val ga: Rulla fram stolen till samordnarens skrivbord innan du hinner ångra dig
nästa: PS1.mitt

### val rakna: Räkna en tredje gång först. Bara för att vara säker.
sätt: ps1_raknade
nästa: PS1.mitt

## PS1.mitt: Det som hände sedan
läge: övning
klocka: torsdag 15.10
perspektiv: samira

[om ps1_raknade] Den tredje räkningen gav samma svar som de två första. Det tog åtta minuter hon inte hade. Hon gick ändå.

[om fragat_samira] Samordnaren frågade hur hon ville ha det. Samira visste inte vad hon skulle svara, för ingen hade frågat henne det förut. Hon sa att hon ville vänta med sitt namn. Det kändes som att be om för mycket.

[om kollat_med_samira] De satt tillsammans med hennes två flikar. När samordnaren sa ”exakt dubbelt” högt, som en bekräftelse och inte en fråga, släppte något i hennes axlar.

[om samira_namngiven] På avstämningen sa Erik det inför alla, sakligt, som en punkt på dagordningen. ”Samira tycker att oktobersiffrorna i Hallbergsrapporten är fel.” Sex ansikten vändes mot henne. Hon höll pennan med båda händerna. Hon hörde inte vad hon själv svarade. Hon hörde bara förra jobbets tystnad, den som kom efteråt.

[om kalla_samira_lin och inte samira_namngiven] Hon såg Lin läsa något i telefonen och sedan titta ut genom glasväggen, rakt mot henne. ”Samira? Den nya?” Samira vände sig mot skärmen och låtsades skriva.

[om fel_bekraftat] Erik körde sin fråga mot källtabellerna. ”Den är dubbel. Hela oktober.” Hon hade rätt. Det borde ha känts bättre än det gjorde.

[om rapport_skickad] Klockan 15.00 såg hon rapporten gå. Hon sa ingenting. Hon tänkte att någon annan säkert hade sett samma sak och bedömt att det var okej.

[om samira_erkand] Senare sa samordnaren till Lin att det var Samira som hade sett felet. Kontrollerat, i lugn och ro, inte inför sex ansikten. Samira låtsades att hon inte hörde. Hon hörde.

### val vidare: Gå hem
nästa: PS1.kvall

## PS1.kvall: Torsdag kväll
läge: övning
klocka: torsdag 21.40
perspektiv: samira
reflektion: Vilket beslut fattade Samira i kväll, och vad i din torsdag ledde dit?

Köket är tyst. Samira sitter med telefonen och ett nytt meddelande till Marie, den enda från förra jobbet som fortfarande hör av sig.

[om samira_namngiven] tanke: Det hände igen. Inte lika illa. Men det hände.

[om samira_erkand och inte samira_namngiven] tanke: Någon sa hennes namn när det var säkert att säga det. Hon vet inte vad hon ska göra med den känslan.

[om rapport_skickad] tanke: Hallbergs har fått en rapport med fel i. Hon visste. Hon sa ingenting.

### val skriv_bra: Skriv till Marie: ”Jag sa något i dag. Det gick bra.”
om: inte samira_namngiven och inte rapport_skickad
sätt: ps1_beslut = rosten
nästa: PS1.slut

### val skriv_igen: Skriv till Marie: ”Det hände igen.”
om: samira_namngiven
sätt: ps1_beslut = tystnaden
nästa: PS1.slut

### val tyst: Radera meddelandet och lova dig själv att vara tyst nästa gång
sätt: ps1_beslut = tystnaden
nästa: PS1.slut

### val mandag: Bestäm dig för att ta upp det på måndagsmötet, vad som än händer
sätt: ps1_beslut = rosten
nästa: PS1.slut

## PS1.slut: Det som kom efter
läge: övning
perspektiv: samira

[om ps1_beslut = rosten] På måndagen tar Samira upp oktoberfelet på mötet. Hon har skrivit tre punkter i förväg. Hon läser dem från telefonen och tittar inte upp förrän hon är klar. Ingen skrattar. Lin säger ”bra”.

[om ps1_beslut = tystnaden] Nästa avvikelse hittar Samira tre veckor senare. Hon skriver ner den i ett eget dokument, med datum, och stänger det. Hon vill vara säker först.

tanke: Det här var Samiras torsdag. Hennes beslut i kväll var hennes, men det var din torsdag som gav henne något att bygga det på.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

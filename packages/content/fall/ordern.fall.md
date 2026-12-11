---
fall: C3
titel: Ordern till fredag
arena: naringsliv
ansvar: samordnare
erbjudande: ovning
etikett: Steg C, övning: Ordern till fredag
färdighet: F13
kriterier: M1, M2, M3
uppdrag: Du är skiftledare på en fabrik som gör förpackningar. Största kunden vill ha en order till fredag, och linje två behöver ett planerat underhåll samma vecka.
---

// Övning för F13, nivå 10 (steg C). Två rimliga mål krockar öppet: leveransen och underhållet (post 53, 30).
// Det lockande är att låtsas att båda går fullt ut, och att bara se den egna gruppens kostnad. Någon utanför
// rummet bär en del. Ledtrådarna pekar på villkoren.

## person rickard
namn: Rickard Holm
roll: produktionschef
mandat: Ditt närmaste chef. Har lovat kunden fredag.

## person vendela
namn: Vendela Lund
roll: underhållstekniker
mandat: Ansvarar för linje två. Har skjutit upp underhållet två gånger.

## fakta
c3_lager: Om ordern ska bli klar utan linje två måste nattskiftet köra extra två nätter. Fyra av dem har barn och fick schemat för tre veckor sedan.
c3_risk: Vendela säger att lagret i linje två kan gå sönder när som helst. Går det sönder under körning blir linjen stående i en vecka, och då blir också nästa veckas order sen.
dok_vecka: Underlag: Veckoplanen, vecka 14 | Kundorder 4471: 180 000 förpackningar, leverans fredag 14.00. Kräver båda linjerna på dagskift, eller linje ett dygnet runt. ¶ Linje två: planerat underhåll onsdag–torsdag. Uppskjutet två gånger. ¶ Rickard, mejl måndag 07.40: ”Kunden har fått fredag. Lös det.”

## C3.start: Måndag morgon
läge: övning
klocka: måndag vecka 14 07.50
nytt fall: ja
underlag: dok_vecka
ledtråd: Går båda att få fullt ut? Vad händer om ni låtsas det?
kort: kalla_malkonflikt

Det dånar från linje ett genom väggen till kontoret, ett jämnt ljud som man slutar höra efter en timme. Linje två står still. Den har stått still sedan fredag, och Vendela har lagt ett gult band runt den.

Rickards mejl är fyra ord långt. Han skriver alltid korta mejl när han redan har lovat något.

Vendela kommer in med en kopp kaffe och sätter sig på kanten av skrivbordet.

vendela: ”Du har sett planen. Om vi kör tvåan i veckan i stället för att laga den, och lagret går, står den i en vecka.” Hon blåser på kaffet. ”Jag säger det bara.”

### val bada: Säg till Rickard att ni fixar både ordern och underhållet: ni kör hårdare på linje ett och lagar tvåan på kvällarna
detalj: Det är vad Rickard vill höra, och det är tekniskt inte omöjligt. Vendela har inte sagt att kvällar räcker.
tid: 5
bedöm: F13.M1 ej: Du låtsas att båda målen går att nå fullt ut. Planen säger att ordern kräver båda linjerna eller linje ett dygnet runt, och underhållet tar två dagar.
logg: Du sa att ni fixar både ordern och underhållet.
nästa: C3.vem

### val ordern: Skriv till Rickard att ordern går först och underhållet väntar en vecka till, och säg rakt ut vad det kostar: tvåan går en vecka till med den risk Vendela beskrev
detalj: Kunden är största kunden, och Rickard har lovat. Det är tredje gången underhållet flyttas, och nu står det svart på vitt.
tid: 5
sätt: namngivet
bedöm: F13.M1 visat: Du valde, och du sa vad som står mot vad: leveransen mot risken som Vendela beskrev. Rickard tar ställning till samma bild som du, i stället för att få veta det efteråt.
logg: Du skrev att ordern går först, och vad det kostar.
nästa: C3.vem

### val namnge: Skriv till Rickard: ”Leveransen fredag och underhållet på tvåan går inte båda fullt ut den här veckan. Här är vad som står mot vad.”
detalj: Rickard har redan lovat kunden, och han tycker inte om att få problem i stället för lösningar.
tid: 10
lär: du: c3_risk
sätt: namngivet
bedöm: F13.M1 visat: Du namngav de två målen som står mot varandra, och risken som Vendela beskrev. Ingen behöver låtsas att båda går.
logg: Du skrev till Rickard vad som står mot vad.
nästa: C3.vem

## C3.vem: Vem som betalar
läge: övning
klocka: måndag vecka 14 10.30
ledtråd: Vem är inte i rummet men tar kostnaden?

[om namngivet] Rickard svarar efter en timme: ”Okej. Vad är alternativen?”

[om inte namngivet] Rickard svarar med en tumme upp.

Du räknar på det. Utan linje två går ordern bara att klara om linje ett går dygnet runt två nätter. Det är nattskiftet som kör då, och de fick sitt schema för tre veckor sedan.

### val egen: Räkna bara på ditt eget skift: vad dagskiftet klarar
detalj: Det är ditt skift och det du har ansvar för. Nattskiftet har en egen skiftledare.
tid: 15
bedöm: F13.M2 ej: Du såg bara din egen grupps del. Kostnaden för ett val hamnar på nattskiftet och på nästa veckas kunder, och de är inte med i räkningen.
logg: Du räknade på ditt eget skift.
nästa: C3.avvagning

### val natten: Fråga nattens skiftledare vad två extra nätter betyder för dem, och fråga Vendela vad som händer nästa vecka om lagret går
detalj: En timme av telefonsamtal och en fråga som nattskiftet kommer att minnas. Du får veta saker du inte kan låta bli att väga in.
tid: 60
lär: du: c3_lager
lär: du: c3_risk
sätt: kostnad
bedöm: F13.M2 visat: Du tog reda på vem som bär kostnaden för varje val: nattskiftet om ordern körs utan tvåan, nästa veckas kunder om lagret går. Båda finns utanför rummet.
logg: Du frågade nattskiftet och Vendela vad valen kostar.
nästa: C3.avvagning

### val kunden: Räkna på vad en sen leverans kostar i vite till kunden
detalj: En halvtimme med avtalet. Det ger en siffra Rickard förstår. Det är en kostnad bland flera.
tid: 30
bedöm: F13.M2 delvis: Du räknade på en kostnad utanför rummet, kunden, men inte på dem som bär de andra valen: nattskiftet och nästa veckas leveranser.
logg: Du räknade på vitet.
nästa: C3.avvagning

## C3.avvagning: Avvägningen
läge: övning
klocka: måndag vecka 14 14.00
ledtråd: Vad prioriterar du bort, och säger du det?

[om kostnad] tanke: Två nätter för nattskiftet, fyra av dem med barn. Eller en risk att linje två står en hel vecka.

Rickard har bokat tio minuter med dig klockan två. Han har ett papper med kundens logga överst.

rickard: ”Så. Vad gör vi?”

### val rickard: ”Det får du avgöra. Du har lovat kunden.”
detalj: Det är hans löfte och hans beslut, och det är sant. Han får inte veta vad du tycker.
tid: 1
bedöm: F13.M3 ej: Du sköt valet till Rickard utan att säga vad du väger eller rekommenderar. Han beslutar, men han behöver din avvägning för att göra det.
logg: Du sa att Rickard får avgöra.
nästa: C3.slut

### val allt: ”Vi kör ordern, gör underhållet på helgen och ber nattskiftet ställa upp. Det löser sig.”
detalj: Alla får något, och ingen blir besviken i dag. Helgen kostar övertid, och nattskiftet har inte tillfrågats.
tid: 2
bedöm: F13.M3 delvis: Du föreslår något, men lovar i praktiken allt till alla. Det du prioriterar bort, nattskiftets helg och schema, säger du inte.
logg: Du föreslog ordern, helgunderhåll och att nattskiftet ställer upp.
nästa: C3.slut

### val val: ”Jag föreslår underhållet onsdag–torsdag och att vi ber kunden om måndag för en tredjedel. Det kostar oss kundens förtroende den här veckan. Jag tar samtalet med dig.”
detalj: Rickard får ringa sin största kund och ta tillbaka ett löfte. Du kan få fel om att lagret skulle gå.
tid: 5
sätt: avvagt
bedöm: F13.M3 visat: Du valde med skäl och sa vad som prioriteras bort: en del av leveransen och kundens förtroende den här veckan, mot risken för en hel veckas stopp och mot nattskiftets nätter.
logg: Du föreslog underhåll och delleverans, och sa vad det kostar.
nästa: C3.slut

## C3.slut: Fredag
läge: övning
klocka: fredag vecka 14 14.00
kort: kalla_malkonflikt

[om avvagt] Två tredjedelar av ordern går klockan två. Vendela har bytt lagret på linje två: när hon höll upp det gamla i ljuset syntes sprickan. Kunden skickade ett kort mejl. Rickard vidarebefordrade det till dig utan kommentar.

[om inte avvagt] Ordern går klockan två. Linje två går för fullt med det gula bandet hopvikt i en låda. På måndagen rapporterar nattskiftet två sjukskrivningar.

tanke: Övningen är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

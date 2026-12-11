---
fall: R1
titel: Repetition: Exporten
arena: naringsliv
erbjudande: repetition
efter: P1
etikett: Repetition: Exporten klockan 14.00
uppdrag: En kort fråga om ett fall du spelade för ett tag sedan. Inga betyg.
---

// Repetition (spridd övning, post 96). Ingen bedömning: frågan plockar fram villkoret som avgjorde valet.

## R1.start: Exporten, en tid senare
läge: övning
reflektion: Vad var det i läget som avgjorde vad du skulle göra med Jonas fynd?
kort: jamforelse_vanta_eskalera

Minns du exporten klockan 14.00? Jonas såg att norska kunder kom med i den svenska listan, fem minuter innan den publicerades. Han ville själv visa felet.

tanke: I Leveransen på fredag ville Samira vänta och kontrollera först. Här var läget ett annat.

tanke: Skriv först med egna ord vad som avgjorde. Sedan får du se tre sätt att säga det.

### val visa: Visa alternativen
nästa: R1.val

// Valen nedan fanns i den här scenen före version 2026-12-11.6. De går att spela om men visas inte.

### val tid: Det var fem minuter kvar, så det gick inte att vänta på en kontroll. Och Jonas ville visa själv, så det var rätt att nämna honom.
dölj: inte rep_aldrig
följd: Ja. Tiden avgjorde att frågan måste vidare direkt, och det Jonas själv ville avgjorde hur han skulle nämnas.
logg: Du svarade att tiden och Jonas egen önskan avgjorde.
nästa: R1.slut

### val alltid: Man ska alltid nämna den som har sett felet.
dölj: inte rep_aldrig
följd: Inte alltid. Samira ville inte bli nämnd innan hon kontrollerat. Det är vad personen själv vill som avgör.
logg: Du svarade att man alltid ska nämna den som sett felet.
nästa: R1.slut

### val aldrig: Man ska aldrig nämna den som har sett felet, för att skydda personen.
dölj: inte rep_aldrig
följd: Inte alltid. Jonas ville visa själv, och Nadia behövde veta att det fanns någon som kunde förklara.
logg: Du svarade att man aldrig ska nämna den som sett felet.
nästa: R1.slut

## R1.val: Vad som avgjorde
läge: övning

Vilket ligger närmast det du skrev?

### val tid: Det var fem minuter kvar, så det gick inte att vänta på en kontroll. Och Jonas ville visa själv, så det var rätt att nämna honom.
följd: Ja. Tiden avgjorde att frågan måste vidare direkt, och det Jonas själv ville avgjorde hur han skulle nämnas.
logg: Du svarade att tiden och Jonas egen önskan avgjorde.
nästa: R1.ny

### val alltid: Man ska alltid nämna den som har sett felet.
följd: Inte alltid. Samira ville inte bli nämnd innan hon kontrollerat. Det är vad personen själv vill som avgör.
logg: Du svarade att man alltid ska nämna den som sett felet.
nästa: R1.ny

### val aldrig: Man ska aldrig nämna den som har sett felet, för att skydda personen.
följd: Inte alltid. Jonas ville visa själv, och Nadia behövde veta att det fanns någon som kunde förklara.
logg: Du svarade att man aldrig ska nämna den som sett felet.
nästa: R1.ny

## R1.ny: Ett annat läge
läge: övning

En annan gång ser Jonas något som liknar felet, men listan publiceras först i morgon klockan tio. Han är osäker och vill kontrollera en gång till innan någon får veta att det var han som såg det.

### val vanta: Låt Jonas kontrollera i kväll, och ta det vidare i morgon bitti, med eller utan hans namn som han vill
sätt: r1_ny = vanta
logg: I det nya läget lät du Jonas kontrollera först.
nästa: R1.slut

### val direkt: Ta det vidare direkt och nämn Jonas, som förra gången
sätt: r1_ny = direkt
logg: I det nya läget tog du det vidare direkt och nämnde Jonas.
nästa: R1.slut
## R1.slut: Efteråt
läge: övning

[om r1_ny = vanta] Ja. Nu fanns tiden att kontrollera, och Jonas ville inte synas än. Samma villkor som förut, men de pekar åt ett annat håll.

[om r1_ny = direkt] Förra gången var det fem minuter kvar och Jonas ville visa själv. Nu finns tid till i morgon, och han vill inte synas än. Samma handling passar inte längre.

tanke: Samma handling kan vara klok i ett läge och fel i ett annat. Det som avgör är villkoren: tiden, vad som går att ändra efteråt och vad personen själv vill.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

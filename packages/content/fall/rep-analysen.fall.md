---
fall: R2
titel: Repetition: Analysen
arena: naringsliv
erbjudande: repetition
efter: P4
etikett: Repetition: Analysen som blev din
uppdrag: En kort fråga om ett fall du spelade för ett tag sedan. Inga betyg.
---

// Repetition (spridd övning, post 96). Ingen bedömning.

## R2.start: Analysen, en tid senare
läge: övning
reflektion: Vad var det som avgjorde vilket förslag som hjälpte Karim mest?
kort: jamforelse_ratta_presentera

Minns du Karim? Du presenterade hans analys som ”vi”, och han ville prata om det.

tanke: Skriv först med egna ord vad som avgjorde. Sedan får du se tre sätt att säga det.

### val visa: Visa alternativen
nästa: R2.val

// Valen nedan fanns i den här scenen före version 2026-12-12.1. De går att spela om men visas inte.

### val fragade: Det avgjorde vad Karim själv sa att han ville: att bli rättad i efterhand eller att få presentera nästa gång.
dölj: inte rep_aldrig
följd: Ja. Båda förslagen var rimliga, och det han berättade avgjorde vilket som hjälpte honom mest.
logg: Du svarade att det Karim själv sa avgjorde.
nästa: R2.slut

### val ratta: Det bästa är alltid att rätta vem som gjorde arbetet.
dölj: inte rep_aldrig
följd: Inte alltid. Att rätta återställer historien, men om personen vill synas med sitt arbete hjälper det mer att låta henne eller honom presentera själv.
logg: Du svarade att det alltid är bäst att rätta.
nästa: R2.slut

### val ursakt: Det viktigaste var att be om ursäkt. Resten löser sig.
dölj: inte rep_aldrig
följd: En ursäkt som säger vad du gjorde är början. Men utan en uppföljning som hålls blir den lätt bara ord.
logg: Du svarade att ursäkten var det viktigaste.
nästa: R2.slut

## R2.val: Vad som avgjorde
läge: övning

Vilket ligger närmast det du skrev?

### val fragade: Det avgjorde vad Karim själv sa att han ville: att bli rättad i efterhand eller att få presentera nästa gång.
följd: Ja. Båda förslagen var rimliga, och det han berättade avgjorde vilket som hjälpte honom mest.
logg: Du svarade att det Karim själv sa avgjorde.
nästa: R2.ny

### val ratta: Det bästa är alltid att rätta vem som gjorde arbetet.
följd: Inte alltid. Att rätta återställer historien, men om personen vill synas med sitt arbete hjälper det mer att låta henne eller honom presentera själv.
logg: Du svarade att det alltid är bäst att rätta.
nästa: R2.ny

### val ursakt: Det viktigaste var att be om ursäkt. Resten löser sig.
följd: En ursäkt som säger vad du gjorde är början. Men utan en uppföljning som hålls blir den lätt bara ord.
logg: Du svarade att ursäkten var det viktigaste.
nästa: R2.ny

## R2.ny: Ett annat läge
läge: övning

Ett halvår senare presenterar du ett projekt där Lisa gjorde det mesta av analysen. Hon säger i förbifarten att hon helst slipper stå framför ledningen.

### val fraga: Fråga Lisa hur hon vill bli nämnd, och sätt hennes namn på analysen i bilderna om hon vill
sätt: r2_ny = fraga
logg: I det nya läget frågade du Lisa hur hon ville bli nämnd.
nästa: R2.slut

### val presentera: Låt Lisa presentera sin del, som Karim fick göra
sätt: r2_ny = presentera
logg: I det nya läget lät du Lisa presentera.
nästa: R2.slut
## R2.slut: Efteråt
läge: övning

[om r2_ny = fraga] Ja. Karim ville synas, Lisa vill inte stå framme. Det de själva vill avgör, och du fick veta det genom att fråga.

[om r2_ny = presentera] Karim ville presentera. Lisa har sagt att hon helst slipper. Det som hjälpte honom kan vara det hon mest vill undvika.

tanke: Att lyssna är inte bara artigt. Det är så du får veta vilket förslag som faktiskt hjälper.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

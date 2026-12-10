---
kärna: mandatet
fall: V32
titel: Lokalen på lördag
arena: forening
etikett: Steg A, prov: Lokalen på lördag
---

// Variant av kärnan mandatet. Roll: ledamot i en körförening.

## värden
id: V32
id_lc: v32
titel: Lokalen på lördag
arena: forening
ansvar: fortroendevald
uppdrag: Du sitter i styrelsen för en kör. En medlem vill låna körens repetitionslokal till sin dotters födelsedagsfest.
a: barbro
a_namn: Barbro Kling
a_roll: körmedlem
a_mandat: Har sjungit i kören i tjugo år. Inte med i styrelsen.
b: gosta
b_namn: Gösta Ring
b_roll: ordförande
b_mandat: Beslutar om uthyrning av lokalen till andra än medlemmar och om nycklar. Är bortrest till onsdag.
c: henny
c_namn: Henny Lax
c_roll: vaktmästare i kyrkan där lokalen ligger
c_mandat: Har nyckeln till ytterdörren och larmkoden. Arbetar lördagar.
resurs_fakta: Henny kan låsa upp och larma av på lördag klockan tolv, om någon från styrelsen är på plats när hon går.
dok: Körens regler för lokalen | Medlemmar får använda lokalen för körens verksamhet utan att fråga. ¶ Annan användning, också för medlemmar, beslutas av ordföranden. ¶ Ytterdörren och larmet sköts av kyrkans vaktmästare. ¶ Lördag vecka 37: lokalen ledig.
scen1: Efter repetitionen
klocka_start: tisdag vecka 36 21.15
intro: Repetitionen är slut, och stolarna står i halvcirkel kvar. Någon spelar fortfarande ackord på pianot. Barbro väntar på dig vid notskåpet med kappan på.
a_replik: ”Min dotter fyller fyrtio på lördag. Kan vi vara här? Jag är ju medlem. Det är bara mellan oss i kören.”
val_ja: ”Klart. Det är din kör också.”
val_alltid: ”Sånt går alltid via Gösta. Jag kan inte säga något.”
val_skilj: ”Gärna för min del. Men en fest är inte körens verksamhet, och då beslutar Gösta. Jag kan säga att jag tycker det går.”
scen2: Vem beslutar
klocka_vem: onsdag vecka 36 10.00
vem_text: Barbro ringer på morgonen. ”Gösta är bortrest. Men kyrkoherden har ju nycklar till allt. Hon kan säkert säga ja.” Kyrkoherdens nummer står på anslagstavlan.
val_hogst: Ring kyrkoherden: hon har nycklar till allt
val_omvag: Skicka en fråga till körens gemensamma e-post, som kassören läser
val_beslutar: Skicka ett sms till Gösta om vad det gäller, och be om svar före torsdag kväll
scen3: Dörren
klocka_beroende: torsdag vecka 36 19.00
beroende_text: Gösta svarar: ”Ok, om någon kan låsa upp och ser till att larmet slås på efteråt.” Ingen i styrelsen har larmkoden. Henny, vaktmästaren, städar trappan när du går förbi.
val_chefen_loser: Svara Gösta att du litar på att han ordnar det när han är hemma
val_lova: Säg till Barbro att det löser sig och att hon kan bjuda in
val_resurs: Fråga Henny om hon kan låsa upp på lördag, och ta hennes svar till Gösta
scen_slut: Lördag kväll
klocka_slut: lördag vecka 37 23.30
utfall_bra: Henny låste upp klockan tolv och slog på larmet klockan elva. Barbro har lämnat en tårtbit i körens kylskåp med en lapp: ”Till styrelsen.”
utfall_annat: Klockan tolv stod Barbro och fyra kassar mat utanför en låst dörr. Festen hölls i hennes dotters lägenhet.

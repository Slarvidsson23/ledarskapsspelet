---
kärna: fordela
fall: V59
titel: Kundkvällen
arena: naringsliv
etikett: Steg D, prov: Kundkvällen
---

// Variant av kärnan fordela. Roll: butikschef i en cykelbutik.

## värden
id: V59
id_lc: v59
titel: Kundkvällen
arena: naringsliv
ansvar: chef
uppdrag: Du är butikschef i en cykelbutik. Om åtta veckor har ni en kundkväll om elcyklar, och du brukar hålla i den.
a: sami
a_namn: Sami Laine
a_roll: mekaniker
a_mandat: Har arbetat i butiken i två år. Har byggt om elcyklar som hobby i tio år.
kan_fakta: Sami vet mer om elcyklarnas motorer och batterier än någon i butiken, och han har kontakter hos tre tillverkare. Han har frågat om han får hålla i något framför kunderna.
problem_fakta: Tillverkaren som skulle låna ut provcyklar har ställt in. En annan tillverkare kan skicka cyklar om någon ringer dem i veckan.
dok: Kundkvällen | Torsdag vecka 20, 30 anmälda. ¶ Budget: 5 000 kr för fika och material. ¶ Ansvarig de senaste tre åren: du. ¶ Sami Laine: mekaniker, specialist på elcyklar.
scen1: Mars
klocka_start: måndag vecka 12 08.30
intro: Butiken öppnar om en halvtimme. Du står vid kassan med kaffe och anmälningslistan. Sami skruvar på en elcykel i verkstaden; det luktar olja och nytt gummi.
a_replik: ”Jag kan elcyklarna bättre än säljarna. Jag har kontakter hos tillverkarna.”
val_hela: Låt Sami leda det hela
val_del: Led själv, och låt Sami prata om tekniken
val_stod: Led själv, och be Sami finnas med vid cyklarna
scen2: Vad han får
klocka_mandat: onsdag vecka 12 17.00
mandat_text: Sami har redan mejlat tre tillverkare. Han frågar om budgeten.
val_godkann: Låt Sami planera, och godkänn upplägget och varje utgift
val_fraga: Säg att han kan fråga dig om han behöver något
val_mandat: Ge Sami mandat över kvällen och budgeten, och boka en kvart varannan vecka där han säger vad han behöver
scen3: Två veckor före
klocka_problemet: måndag vecka 18 09.00
problemet_text: Sami står vid kassan när du kommer.
a_problem: ”Tillverkaren har ställt in provcyklarna. Vi har inga att visa.”
val_ta_over: ”Jag tar det. Jag ringer vår säljare.”
val_hennes: ”Det är din kväll. Du får lösa det.”
val_stod_upp: Fråga vad han tänker göra, säg vilken tillverkare som brukar ställa upp, och att du finns om han vill ringa härifrån
scen_slut: Kundkvällen
klocka_slut: torsdag vecka 20 21.00
utfall_bra: Fyrtio kunder kom, tio fler än anmälda. Sami visade hur ett batteri byts, och tre cyklar såldes samma kväll. Han frågar om han får göra en kväll om cykelservice i höst.
utfall_delvis: Kvällen blev av. Sami frågade om lov för varje utgift, och provcyklarna kom samma dag.
utfall_annat: Kvällen blev av. Sami stod vid cyklarna och sa inte mycket.

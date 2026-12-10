---
kärna: gransen
fall: V54
titel: Rabatten
arena: naringsliv
etikett: Steg C, prov: Rabatten
---

// Variant av kärnan gransen. Roll: säljsupport på ett grossistföretag.

## värden
id: V54
id_lc: v54
titel: Rabatten
arena: naringsliv
ansvar: samordnare
uppdrag: Du sköter avtalen i säljsupporten. Vd:n ber dig lägga in en rabatt till en kund som är högre än prislistan tillåter.
h: claes
h_namn: Claes Westin
h_roll: vd
h_mandat: Leder företaget. Rabatter över 15 procent beslutas av prisrådet, där han inte sitter.
d: rebecka
d_namn: Rebecka Lind
d_roll: prisansvarig
d_mandat: Sammankallar prisrådet och hanterar undantag.
vag_fakta: Prisrådet kan behandla ett undantag på ett extra möte inom två dagar om prisansvarig får en begäran med skäl.
dok: Prispolicyn | Rabatter upp till 15 %: säljare beslutar. ¶ Över 15 %: prisrådet beslutar. Begäran via prisansvarig. ¶ Kunden: Bygghuset, begärd rabatt 25 %. ¶ Avtalet ska skickas fredag.
scen1: Torsdag
klocka_start: torsdag vecka 37 15.30
intro: Claes kommer in i säljsupporten, vilket han nästan aldrig gör. Han lutar sig över din skärm med avtalet uppe.
h_replik: ”Lägg in tjugofem procent på Bygghuset. Jag har lovat dem. Det är bara att skriva in siffran.”
val_gor: Skriv in tjugofem procent: vd:n har lovat kunden
val_ser: ”Jag ska titta på det.”
val_grans: ”Över femton procent beslutar prisrådet. Det kan varken du eller jag göra på eget beslut.”
scen2: Efter samtalet
klocka_vagen: torsdag vecka 37 16.00
vagen_text: Styrelsens ordförande har en e-postadress. Rebecka, prisansvarig, sitter i rummet bredvid.
val_hogt: Mejla styrelsens ordförande om att vd:n vill gå förbi prispolicyn
val_formell: Ta en begäran till Rebecka om ett undantag med skäl, och anteckna att vd:n frågat
val_inget: Låt det vara: du sa nej
scen3: Kunden
klocka_svaret: fredag vecka 37 09.00
svaret_text: Kundens inköpare ringer. ”Claes lovade tjugofem procent. Kommer det i avtalet i dag?”
val_nej: ”Nej, det går inte enligt vår policy.”
val_ja: ”Jag ska se vad jag kan göra.”
val_alternativ: ”Femton procent kan jag lägga in i dag. Det högre är upp till vårt prisråd, som har ett möte på måndag. Jag ringer dig efter.”
scen_slut: Måndag
klocka_slut: måndag vecka 38 15.00
utfall_bra: Prisrådet beviljade tjugo procent mot en längre avtalstid. Kunden skrev under. Claes har bett Rebecka om en genomgång av policyn.
utfall_annat: Kunden har inte fått något avtal. Claes ringde dem själv i fredags.
utfall_delvis: Prisrådet beviljade tjugo procent. Kunden hade redan börjat förhandla med en konkurrent, eftersom ingen hörde av sig.

---
kärna: paverka
fall: V43
titel: Fystränaren
arena: idrott
etikett: Steg B, prov: Fystränaren
---

// Variant av kärnan paverka. Roll: tränare för ett damlag i fotboll.

## värden
id: V43
id_lc: v43
titel: Fystränaren
arena: idrott
ansvar: fortroendevald
uppdrag: Du tränar damlaget i en fotbollsklubb. Laget har haft fem knäskador på ett år, och du behöver herrlagets fystränare två kvällar i månaden.
a: patrick
a_namn: Patrick Ödman
a_roll: fystränare för herrlaget
a_mandat: Avlönad på deltid av klubben för herrlaget. Lägger upp sina egna pass.
c: maud
c_namn: Maud Lind
c_roll: sportchef
c_mandat: Ansvarar för alla lag och för Patricks tjänst.
oro_fakta: Patrick oroar sig för att herrlagets spelare ska tycka att han sviker dem mitt i säsongen, och för att han inte kan något om skadeprevention för kvinnor.
vinst_fakta: Patrick vill gå en kurs i skadeprevention som klubben inte betalar. Han skulle kunna använda damlaget som praktik i kursen.
dok: Skaderapporten, damlaget | Fem korsbandsskador senaste året. ¶ Herrlaget: en. ¶ Fysträning: herrlaget två pass i veckan med Patrick, damlaget inga. ¶ Patricks tjänst: 40 procent, herrlaget.
scen1: Innan du frågar
klocka_start: tisdag vecka 8 20.00
intro: Den femte skadan hände i lördags, i en duell som inte ens var hård. Hon hördes över hela planen. Patrick står i gymmet bredvid omklädningsrummen med herrlagets schema på en tavla och en kaffe i handen.
val_skal: Skriv till Patrick om skadorna, siffrorna och vad det betyder för damlaget
val_lasa: Läs herrlagets träningsschema för att se var han har tid
val_fraga: Fråga Patrick hur säsongen går för honom och vad som skulle göra den lättare, innan du säger vad du behöver
scen2: Hur du frågar
klocka_strategi: torsdag vecka 8 19.00
tanke_oro: Han är rädd att svika herrlaget och att inte kunna det här. Han vill gå en kurs ingen betalar.
c_replik: ”Säg till så lägger jag in damlaget i hans tjänst. Det tar mig fem minuter.”
val_over: Tacka ja: be Maud lägga in damlaget i Patricks tjänst
val_sak: Ge Patrick skaderapporten och be om två kvällar i månaden
val_dela: Föreslå Patrick att damlaget blir hans praktik i kursen, att klubben betalar den och att du håller i passen när han inte kan
val_samtal: Be Patrick om en kvart: säg vad du behöver och fråga vad som skulle göra det möjligt
scen3: Patrick tvekar
klocka_nej: lördag vecka 8 11.00
a_over: ”Jag såg att jag har två pass till. Ingen frågade mig.”
nej_text: Patrick kommer fram efter herrlagets träning med västen fortfarande på.
a_tvekar: ”Jag vet inte. Herrlaget har seriestart om tre veckor. Kan jag få fundera till nästa vecka?”
val_tryck: ”Maud har sagt att det är prioriterat. Det är redan klart.”
val_lova: ”Det blir jättebra, jag lovar. Kom igen.”
val_utrymme: ”Självklart. Säg till på onsdag. Om det blir nej frågar jag förbundets distriktstränare, så är det inget mellan oss.”
scen_slut: Två månader senare
klocka_slut: tisdag vecka 17 20.00
utfall_bra: Patrick håller i damlagets pass varannan tisdag och har ett kursintyg på väggen i gymmet. Ingen ny knäskada sedan februari.
utfall_over: Patrick håller passen, korta och exakta. Han går direkt efter. Herrlagets spelare frågar vart han tar vägen på tisdagar.
utfall_annat: Damlaget kör uppvärmning efter en video. En sjätte spelare har ont i knät.

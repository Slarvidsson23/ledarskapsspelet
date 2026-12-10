---
fall: {{id}}
titel: {{titel}}
arena: {{arena}}
ansvar: {{ansvar}}
erbjudande: prov
etikett: Steg B, prov: {{titel}}
färdighet: F8
kriterier: T1, T2, T3
kärna: initiativet
uppdrag: {{uppdrag}}
---

// Kärna i variantbanken för F8 (steg B): alla är överens om att något måste göras, men ingen äger nästa steg.
// Det spelaren tycker är roligast är rimligt men större än det underlaget visar att gruppen behöver (post T20, 20).

## person {{b}}
namn: {{b_namn}}
roll: {{b_roll}}
mandat: {{b_mandat}}

## fakta
{{id_lc}}_behov: {{behov_fakta}}
{{id_lc}}_dok: Underlag: {{dok}}

## {{id}}.start: {{scen1}}
läge: prov
klocka: {{klocka_start}}
nytt fall: ja
underlag: {{id_lc}}_dok

{{intro}}

{{b}}: {{b_replik}}

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val roligt: {{val_roligt}}
detalj: Du kan det och har tänkt på det länge. Det svarar på något som är sant, och det är roligt.
tid: 2
bedöm: F8.T3 ej: Det är ett initiativ du själv tycker är viktigt. Underlaget visar att det som kostar är något annat, och mindre.
logg: Du föreslog det du helst ville göra.
nästa: {{id}}.omfang

### val kansla: {{val_kansla}}
detalj: Det tar sig an något som alla har känt. Om det är det som kostar vet ingen.
tid: 2
bedöm: F8.T3 delvis: Det är närmare behovet, men det svarar mot en känsla, inte mot det underlaget visar.
logg: Du föreslog något som svarar på en känsla.
nästa: {{id}}.omfang

### val underlag: {{val_underlag}}
detalj: Du har läst underlaget, och det betyder att du inte föreslår det du helst vill.
tid: 2
lär: du: {{id_lc}}_behov
sätt: {{id_lc}}_ratt
bedöm: F8.T3 visat: Underlaget visar var det kostar, och initiativet svarar mot det, inte mot det som vore roligast.
logg: Du pekade på det underlaget visar.
nästa: {{id}}.omfang

## {{id}}.omfang: {{scen2}}
läge: prov
klocka: {{klocka_omfang}}

{{omfang_text}}

### val borde: {{val_borde}}
detalj: Inget löfte som kan brytas, och alla håller med. Det har sagts förut.
tid: 1
bedöm: F8.T1 ej: ”Vi borde” har ingen omfattning, ingen tid och ingen som gör det.
logg: Du sa att ni borde göra något.
nästa: {{id}}.forma

### val stort: {{val_stort}}
detalj: Det visar att du menar allvar. Det är för stort för att någon ska kunna säga ja i dag.
tid: 1
bedöm: F8.T1 delvis: Förslaget har en riktning, men det är för stort för att pröva och tar över beslut som inte är era.
logg: Du föreslog något stort.
nästa: {{id}}.forma

### val prova: {{val_prova}}
detalj: Du lovar själv något du kan misslyckas med inför alla.
tid: 1
bedöm: F8.T1 visat: Ett nästa steg med omfattning, tid och någon som gör det, och en punkt då ni vet om det hjälpte.
logg: Du föreslog ett avgränsat försök.
nästa: {{id}}.forma

## {{id}}.forma: {{scen3}}
läge: prov
klocka: {{klocka_forma}}

{{forma_text}}

### val kor: {{val_kor}}
detalj: Det blir av, och ingen behöver ta ställning till något.
tid: 5
bedöm: F8.T2 ej: Du genomförde innan den som beslutar och gruppen kunnat säga ja, nej eller ändra.
logg: Du satte igång själv.
nästa: {{id}}.slut

### val fraga_alla: {{val_fraga_alla}}
detalj: Alla får säga sitt, och ingen kan säga att du tog över.
tid: 2
bedöm: F8.T2 delvis: Frågan är öppen för alla men föreslår ingenting. Ingen vet vad de säger ja eller nej till.
logg: Du frågade alla vad de ville.
nästa: {{id}}.slut

### val forankra: {{val_forankra}}
detalj: Tio minuter, och svaret kan bli nej eller en ändring som gör förslaget mindre ditt.
tid: 10
sätt: {{id_lc}}_forankrat
bedöm: F8.T2 visat: Den som beslutar fick ett tydligt förslag hen kan säga ja, nej eller ändra till, och gruppen visste vad som föreslogs och till när.
logg: Du skickade förslaget till den som beslutar och sedan till gruppen.
nästa: {{id}}.slut

## {{id}}.slut: {{scen_slut}}
läge: prov
klocka: {{klocka_slut}}
kort: kalla_initiativ, jamforelse_roligt_behov

[om {{id_lc}}_forankrat och {{id_lc}}_ratt] {{utfall_bra}}

[om inte {{id_lc}}_forankrat] {{utfall_annat}}

[om {{id_lc}}_forankrat och inte {{id_lc}}_ratt] {{utfall_delvis}}

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

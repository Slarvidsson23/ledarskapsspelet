---
kärna: gruppbeslutet
fall: V46
titel: Releasen på fredag
arena: naringsliv
etikett: Steg C, prov: Releasen på fredag
---

// Variant av kärnan gruppbeslutet. Roll: releaseansvarig på ett mjukvaruföretag.

## värden
id: V46
id_lc: v46
titel: Releasen på fredag
arena: naringsliv
ansvar: samordnare
uppdrag: Du är releaseansvarig. Klockan två ska ni bestämma om den nya versionen av betalappen går ut i dag, som utlovat till kunderna.
h: bjorn
h_namn: Björn Kvist
h_roll: teknisk chef
h_mandat: Beslutar om releaser tillsammans med releaseansvarig. Har lovat kunderna fredag.
l: ylva_t
l_namn: Ylva Tran
l_roll: testare, praktikant
l_mandat: Har varit på företaget i sex veckor. Testade betalflödet i natt.
bitar_fakta: Driften säger att servrarna klarar lasten. Supporten säger att tre stora kunder väntar på en funktion i releasen.
avgorande_fakta: Ylva såg i natt att betalningar i euro avrundas fel i en av tio körningar. Hon har skrivit det i ett ärende som ingen läst.
dok: Releasechecklistan | Automatiska tester: gröna. ¶ Prestandatest: godkänt. ¶ Manuella tester: betalflödet, testat av Y. Tran i natt. Status: ”se ärende”. ¶ Kunderna har fått besked: fredag.
scen1: Klockan två
klocka_start: fredag vecka 11 14.00
intro: Mötesrummet har en skärm med en stor grön bock. Björn står vid den. Driften och supporten sitter vid bordet. Ylva sitter längst bort med datorn i knät; hon har varit vaken sedan fem.
h_replik: ”Allt är grönt. Vi kör. Några invändningar?”
val_kor: ”Ja, vi kör. Testerna är gröna.”
val_sjalv: ”Låt mig gå igenom checklistan och ärendena en gång till först.”
val_runda: ”En minut var innan vi bestämmer. Driften, supporten, Ylva.”
scen2: Ylva
klocka_tystnaden: fredag vecka 11 14.06
tystnaden_text: Driften sa servrarna. Supporten sa kunderna. Ylva sa ”det mesta såg bra ut” och tittade på sin skärm.
h_replik2: ”Bra. Då kör vi?”
val_vidare: Tacka för synpunkterna och gå vidare till beslutet, eftersom tiden är knapp
val_nagon: ”Någon som har något emot det?”
val_riktad: ”Ylva, du testade betalflödet i natt. Vad är ’det mesta’?”
scen3: Beslutet
klocka_beslut: fredag vecka 11 14.15
beslut_text: Björn tittar på klockan. ”Vi får se under eftermiddagen. Jag har ett kundmöte.” Han går. Supporten frågar vad de ska säga till kunderna.
val_luddigt: ”Vi håller releasen öppen och stämmer av klockan tre.”
val_ensam: ”Vi väntar till måndag.” Du skickar ut det direkt.
val_tydligt: Gå efter Björn till hissen med ett förslag, besluta tillsammans och säg sedan till alla vad som gäller och vem som beslutat
scen_slut: Måndag
klocka_slut: måndag vecka 12 09.00
utfall_bra: Releasen gick ut på måndagen, med avrundningen rättad. Kunderna fick ett mejl på fredagen om varför. Ylvas ärende har en kommentar från Björn: ”Tack.”
utfall_delvis: Releasen gick ut på måndagen. På tisdagen ringer en kund om fel belopp i euro.
utfall_annat: Supporten sa till kunderna att releasen kommer i dag. Driften väntade på besked till sju och gick hem.

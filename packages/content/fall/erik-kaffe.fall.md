---
fall: SQ2
titel: Kaffe med Erik
arena: naringsliv
ansvar: samordnare
sidouppdrag: buffra
gäller: erik
etikett: Kaffe med Erik innan nästa leverans
varför: Relationen med Erik är stabil. Det är ett bra läge att bygga förtroende inför nästa gång något går snett.
villkor: förtroende erik >= 0
slutscen: SQ2.slut
uppdrag: Frivilligt. Bygg förtroende med Erik innan nästa leverans.
---

// Ett frivilligt förebyggande uppdrag. Ingen bedömning: uppdraget är övning i att bygga förtroende i förväg.
// Tre rimliga vägar med olika följder. Ingen är fel, men de ger olika buffert.

## fakta
sq2_overens: Du och Erik har kommit överens om att den som hittar ett fel får ta upp det själv, efter en genomgång med honom.
sq2_migrering: Erik har varit ensam om källtabellerna sedan migreringen och vill gärna lära upp någon.
sq2_dok: Underlag: Leveransplanen | Nästa leverans till Hallbergs: om fyra veckor. ¶ Källtabeller och exporter: Erik. Ersättare: ingen utsedd. ¶ Från avstämningen: avvikelser tas upp tidigare, före godkännandet.

## SQ2.start: Fredag eftermiddag
läge: övning
klocka: fredag 15.40
nytt fall: ja
underlag: sq2_dok
kort: kalla_trygghet
reflektion: Vad hoppas du att det här samtalet gör nästa gång något går snett?

Leveransen är ute. Erik står vid kaffemaskinen och väntar på att den ska bli klar.

tanke: Nästa leverans är om fyra veckor. Erik är fortfarande den enda som kan källtabellerna.

[om pe1_beslut = dela] erik: ”Bra att du kom. Det finns en sak med importen jag har tänkt säga.”

[om pe1_beslut = grind] Erik nickar kort och tittar på kaffemaskinen, som om den gick fortare om man såg på den.

### val overens: Säg vad du uppskattade i hans arbete med migreringen, och fråga hur ni ska göra nästa gång någon hittar ett fel i hans underlag
tid: 15
förtroende: erik +1
lär: du, erik: sq2_overens
lär: du: sq2_migrering
sätt: sq2_overens
logg: Du gav Erik erkännande och frågade hur ni ska göra nästa gång.
nästa: SQ2.slut

### val gransen: Säg rakt ut att du inte vill att han tar upp andras fynd på möten innan de själva hunnit
tid: 5
sätt: sq2_gransen
följd: Erik säger ”okej” och tar sitt kaffe.
logg: Du bad Erik att låta andra ta upp sina egna fynd.
nästa: SQ2.slut

### val prat: Ta en kopp själv och prata om annat en stund
tid: 15
förtroende: erik +1
sätt: sq2_prat
logg: Du tog en kaffe med Erik och pratade om annat.
nästa: SQ2.slut

## SQ2.slut: Efteråt
läge: övning

[om sq2_overens] erik: ”Det är faktiskt skönt att någon frågar. Jag har varit ensam om de där tabellerna sedan i somras. Om någon vill lära sig dem tar jag gärna en eftermiddag.” Han vrider koppen ett halvt varv. ”Det finns saker i dem jag inte är stolt över. Det får man ta.”

[om sq2_gransen] tanke: Erik vet var gränsen går. Om han tycker att den är rimlig vet du inte.

[om sq2_gransen] De följande veckorna tar Erik inte upp några andras fynd på mötena. Han tar inte upp några av sina egna heller.

[om sq2_prat] Ni pratar om hans dotters handbollsmatch i tjugo minuter. När du går tillbaka till skrivbordet har ni inte sagt ett ord om arbetet.

efterord: Det fanns inget rätt svar här, bara olika buffertar inför nästa gång: en överenskommelse, en gräns eller en relation att ta den ifrån.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

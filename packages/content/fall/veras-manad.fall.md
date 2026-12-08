---
fall: PV1
titel: Veras första månad
arena: naringsliv
ansvar: medarbetare
erbjudande: perspektiv
efter: L1
etikett: Perspektiv: Veras första månad
uppdrag: Samma höst som i Ett halvår senare, ur Veras ögon. Ny, duktig och ensam på kvällarna. Inga betyg.
---

// Perspektiv. Veras lögn: ”Alla andra vet redan. Det är jag som har missat något.” Spelarens val i Ett halvår
// senare avgör om hon får frågan och ägarskapet. Hennes eget val styr bågen Ägaren.

## PV1.start: Andra veckan
läge: övning
klocka: onsdag vecka 26 19.50
nytt fall: ja
perspektiv: vera

Kontoret är tomt sedan sex. Vera har läst introduktionsdokumentet två gånger. Det står ingenting om vad man gör när siffrorna ser konstiga ut.

Novembersiffrorna ser konstiga ut.

tanke: Alla andra vet säkert hur man gör. Det är bara jag som inte har fått veta.

Hon googlar ”avvikelse rapport rutin” och hittar ingenting som handlar om Kvarnbacka.

### val skriv_sjalv: Skriv en anteckning till dig själv och ta det i morgon
sätt: pv1_lapp
nästa: PV1.fragan

### val fraga_nagon: Skriv till någon i gruppchatten, trots att det är kväll
sätt: pv1_fragade
nästa: PV1.fragan

## PV1.fragan: Någon frågar
läge: övning
klocka: onsdag vecka 28 20.05
perspektiv: vera

[om pv1_fragade] Ingen svarade i gruppchatten den kvällen. På morgonen hade någon reagerat med en tumme.

[om pv1_lapp] Anteckningen ligger kvar i hennes block. Hon har glömt vad den gällde.

[om vet du l1_orsak] Två veckor senare frågar samordnaren henne hur hon gör när något ser konstigt ut. Vera säger ”självklart” av gammal vana, och sedan, för första gången, ”jag vet faktiskt inte”.

[om inte vet du l1_orsak] Ingen frågar henne något. Hon antar att det betyder att hon gör rätt.

### val vidare: Fortsätt
nästa: PV1.slut

## PV1.slut: Det som kom efter
läge: övning
perspektiv: vera
reflektion: Vad behövde Vera, som hon inte kunde be om?

[om vet du l1_orsak och l1_agarskap_vera] Vera visar listan för nästa person som börjar, en kille som heter Hampus. Hon säger: ”Ingen visade mig. Så nu gör jag det.” Hon skriver introduktionen hon själv saknade.

[om inte vet du l1_orsak] Vera stannar till åtta varje kväll i tre månader till. Sedan söker hon ett annat jobb.

[om vet du l1_orsak och inte l1_agarskap_vera] Vera vet nu att listan finns. Hon skriver i den ibland. Ingen frågar henne vad som skulle göra den bättre.

tanke: Det här var Veras första månad. Det som skilde ett ”självklart” från ett ”jag vet faktiskt inte” var att någon frågade.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

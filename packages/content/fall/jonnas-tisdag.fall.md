---
fall: PJ1
titel: Jonnas tisdag
arena: idrott
ansvar: medarbetare
erbjudande: perspektiv
efter: I1
etikett: Perspektiv: Jonnas tisdag
uppdrag: Dagarna efter Nivågrupperna, ur Jonnas ögon. Nitton år, den yngsta ledaren, och Henrik var hennes tränare. Inga betyg.
---

// Perspektiv. Jonnas lögn: ”Om jag säger emot honom är jag otacksam.” Hennes sår: Henrik var den vuxne som
// fanns där när hennes föräldrar skildes. Hur spelaren förde fram hennes fynd avgör vad som möter henne; hennes
// eget val styr bågen Vuxen bland vuxna.

## PJ1.start: Tisdag
läge: övning
klocka: tisdag 18.30
nytt fall: ja
perspektiv: jonna

Klubbstugan luktar fortfarande som när hon var nio. Våta skor, kaffe, och något sött från kiosken.

[om i1_namn = tillsammans] Henrik har två koppar framme när hon kommer. ”Du tar listorna, jag tar testprotokollen.” Han säger det som till en kollega.

[om i1_namn = inget] Henrik sitter ensam med testprotokollen. Han nickar när hon går förbi. Han vet inte att det var hon som såg felet.

[om i1_namn = pekat] Henrik ställer konerna i ordning och tittar inte upp när hon kommer in.

[om i1_namn = vagt] Listorna sitter uppe på anslagstavlan. Alvas namn står under grupp 3.

[om i1_namn = chatt] Två tränare säger hej lite för hjärtligt. En av dem säger ”modigt” och blinkar.

[om i1_namn = mote] Två tränare säger hej lite för hjärtligt. I morgon ska det tas upp på mötet, och alla verkar redan veta varför.

tanke: Hon vet inte, men hon vet. Noor har ett resultat från testdagen som inte kan stämma. Fyra sekunder på trettio meter.

### val vidare: Titta på Noors resultat
nästa: PJ1.noor

## PJ1.noor: Noors resultat
läge: övning
klocka: tisdag 18.50
perspektiv: jonna
reflektion: Vad behövde Jonna för att kunna säga emot den som lärde henne allt?

Det är Henriks handstil. Fyra komma noll. Det borde vara fem komma noll.

[om i1_namn = tillsammans] tanke: Han bad om hennes hjälp. Om hon säger det nu är det för att han bad.

[om i1_namn = pekat] tanke: Han tror redan att hon går bakom ryggen på honom.

[om inte i1_namn = tillsammans och inte i1_namn = pekat] tanke: Ingen vet att det var hon förra gången. Hon kan låta bli den här gången också.

### val saga: Säg det till Henrik, direkt och själv
sätt: pj1_beslut = vuxen
nästa: PJ1.slut

### val lata: Låt det vara. Det är bara en siffra.
sätt: pj1_beslut = tacksam
nästa: PJ1.slut

## PJ1.slut: Efteråt
läge: övning
perspektiv: jonna

[om pj1_beslut = vuxen och i1_namn = pekat] Henrik tittar länge på protokollet. ”Du hade rätt förra gången också.” Det är inte en ursäkt, men det är nära.

[om pj1_beslut = vuxen och inte i1_namn = pekat] Henrik rättar siffran med sin penna. ”Bra. Vill du ta testdagen i vår? Du ser sånt jag inte ser.” Jonna skriver i ledarchatten senare samma kväll. Ett utropstecken, inte tre.

[om pj1_beslut = tacksam] Noor hamnar i grupp 1 och har svårt att hänga med. Jonna ser det varje träning. Hon säger att hon inte vet, men hon vet.

tanke: Det här var Jonnas tisdag. Det som gjorde det möjligt att säga emot var att någon tidigare hade frågat henne hur hon ville göra.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

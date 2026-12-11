---
fall: A8
titel: Nej i styrelsen
arena: forening
ansvar: fortroendevald
erbjudande: ovning
start: ja
etikett: Steg A, övning: Nej i styrelsen
färdighet: F5
kriterier: O1, O2, O3
uppdrag: Du sitter i styrelsen för en idrottsförenings stödförening. En ledamot har röstat nej två gånger och slutat svara i chatten, och ordföranden tycker att hon motarbetar styrelsen.
---

// Väg in för föreningslivet: övning för F5, nivå 1 (steg A). Det lockande felet är att läsa tystnad och nej som
// motstånd (post 37, T26). Signalerna finns i underlaget, och en ledtråd namnger principen.

## person solbritt
namn: Solbritt Hagman
roll: ledamot, kassör tidigare år
mandat: Har suttit i styrelsen i åtta år. Bytte telefon i början av månaden.

## person orvar
namn: Orvar Lindqvist
roll: ordförande
mandat: Leder styrelsen. Föreslog både den nya loppisen och de nya tröjorna.

## fakta
a8_chatten: Solbritt finns inte med i styrelsens chatt sedan den 3:e. Hon har fått förslagen bara via föreningens e-postlista, där bilagorna inte följer med.
dok_styrelsen: Underlag: Styrelsens e-postlista och chatt | Förslag 1, loppis i maj, budget i bilaga. Solbritts svar via e-post: ”Nej, underlaget saknas.” ¶ Förslag 2, nya tröjor, offert i bilaga. Solbritts svar: ”Nej, se ovan.” ¶ Chatten: 41 meddelanden sedan den 3:e, inga från Solbritt. ¶ Chattens medlemslista: 6 av 7 ledamöter.

## A8.start: Tisdag kväll
läge: övning
klocka: tisdag vecka 15 20.00
nytt fall: ja
underlag: dok_styrelsen
ledtråd: Vad har Solbritt faktiskt skrivit, och vad har du lagt till?
kort: kalla_attribution

Orvar ringer medan du diskar. Han har två röster i telefonen, den vänliga och den andra, och det är den andra nu.

orvar: ”Hon har röstat nej två gånger. Och i chatten är hon helt tyst. Jag tror att hon motarbetar oss sedan valet i mars. Vad tror du?”

Du torkar händerna. Det var Solbritt som var kassör i sex år, och som räknade loppiskassan på köksbordet med en miniräknare som skrev ut på papper.

### val motarbetar: ”Jag undrar om det sitter kvar från valet, att hon inte blev omvald som kassör.”
detalj: Det är ärligt och kan stämma. Orvar får ett motiv, och han kommer att minnas att det var du som sa det.
tid: 2
sätt: bild = motiv
bedöm: F5.O1 ej: Du gav Orvar ett motiv: att hon är sårad efter valet. Det du faktiskt vet är två nej och en tystnad. Motivet lade du till.
logg: Du sa att Solbritt nog inte kommit över valet.
nästa: A8.forklaringar

### val upptagen: ”Hon har säkert mycket annat nu. Vi ska inte vara hårda mot henne.”
detalj: Vänligt, och det skyddar henne. Det är en gissning om varför, och Orvar kan börja planera efter den.
tid: 2
sätt: bild = vanlig
bedöm: F5.O1 delvis: Du varnar för att döma, men lägger själv till en förklaring. Också en vänlig gissning styr hur Orvar läser det som hänt.
logg: Du sa att Solbritt säkert har mycket annat.
nästa: A8.forklaringar

### val beskriv: ”Hon har svarat nej två gånger med ’underlaget saknas’, och hon har inte skrivit i chatten. Varför vet jag inte än.”
detalj: Exakt, och det låter som att du tar hennes parti. Orvar ville ha en åsikt.
tid: 2
sätt: bild = oppen
bedöm: F5.O1 visat: Du beskrev vad hon faktiskt skrivit, också orden ”underlaget saknas”, och sa att orsaken är okänd.
logg: Du beskrev vad Solbritt skrivit, utan att gissa varför.
nästa: A8.forklaringar

## A8.forklaringar: Innan mötet
läge: övning
klocka: onsdag vecka 15 18.00
ledtråd: Går någon förklaring att kontrollera?

[om bild = motiv] Orvar sa att han har tänkt likadant och att han tänker ta upp det på torsdagens möte.

[om bild = vanlig] Orvar sa ”kanske” och att ni får se på torsdag.

[om bild = oppen] Orvar var tyst en stund och sa sedan att han inte tänkt på vad hon skrev.

Styrelsemötet är i morgon. Du har chatten och e-postlistan i telefonen.

### val rakt: Skriv i chatten att ni behöver vara överens i styrelsen och att nej utan förklaring sätter stopp för allt
detalj: Två minuter. Alla förstår vem det gäller.
tid: 2
bedöm: F5.O2 ej: Meddelandet bygger på en förklaring, att hon säger nej för att sätta stopp. Du prövade inte om det stämmer, och hon kanske inte ens läser chatten.
logg: Du skrev i chatten om att vara överens.
nästa: A8.nytt

### val fraga_annan: Fråga vice ordföranden vad hon tror om Solbritt
detalj: Fem minuter. Hon känner Solbritt sedan länge. Det blir ett samtal om Solbritt utan Solbritt.
tid: 5
bedöm: F5.O2 delvis: Du sökte en annan bild, men frågade efter en tolkning, inte efter något som går att kontrollera.
logg: Du frågade vice ordföranden vad hon tror.
nästa: A8.nytt

### val kolla: Skriv upp tre möjliga förklaringar och kontrollera den som går: vilka finns i chatten, och vad skickades via e-postlistan?
detalj: En kvart med två appar och en lista. Det känns som att utreda en vän.
tid: 15
lär: du: a8_chatten
bedöm: F5.O2 visat: Du prövade fler förklaringar och kontrollerade den som gick: Solbritt finns inte i chatten, och bilagorna följer inte med på e-postlistan.
logg: Du kontrollerade chatten och e-postlistan.
nästa: A8.nytt

## A8.nytt: Styrelsemötet
läge: övning
klocka: torsdag vecka 15 19.10
ledtråd: Vad säger det nya om bilden du hade?

[om vet du a8_chatten] tanke: Hon finns inte i chatten sedan hon bytte telefon. Bilagorna kom aldrig fram.

Solbritt kommer till mötet med en plastficka. Hon lägger den på bordet innan någon hunnit säga något.

solbritt: ”Jag har mejlat två gånger och bett om budgeten och offerten. Jag röstar inte på något jag inte sett. Och chatten har tystnat för mig sedan jag bytte telefon.”

Det blir tyst. Orvar tittar på plastfickan.

orvar: ”Du kunde ha ringt.”

### val ringt: Håll med Orvar om att hon kunde ha ringt någon, och föreslå att ni tar det med henne
detalj: Det stämmer, och det är lättare att inte gå emot ordföranden.
tid: 0
bedöm: F5.O3 ej: Det nya säger att hon inte sett underlaget och inte varit med i chatten. Du höll fast vid den del av den första bilden som nu är det minsta i saken.
logg: Du höll med Orvar om att hon kunde ha ringt.
nästa: A8.slut

### val glom: Föreslå att ni glömmer det och röstar om igen
detalj: Det skonar alla och löser det för stunden. Nästa bilaga går samma väg.
tid: 0
bedöm: F5.O3 delvis: Du ändrade bilden av Solbritt, men lade ner frågan i stället för att se vad den nya uppgiften säger om hur styrelsen skickar underlag.
logg: Du föreslog att ni röstar om.
nästa: A8.slut

### val uppdatera: Säg vad som är nytt: hon har inte fått underlaget och inte varit med i chatten. Föreslå att hon läggs till igen och att underlag alltid skickas som länk, och att ni röstar när alla sett det
detalj: Har du sagt något annat i telefon får du ta tillbaka det, inför Orvar och styrelsen.
tid: 5
sätt: uppdaterat
bedöm: F5.O3 visat: Du ändrade din bedömning när ny information kom och sa det där beslutet fattas. Och du såg vad det betyder för hur styrelsen arbetar.
logg: Du sa vad som var nytt och föreslog hur ni gör med underlagen.
nästa: A8.slut

## A8.slut: Maj
läge: övning
klocka: lördag vecka 20 15.00
kort: kalla_attribution

[om uppdaterat] Loppisen blev av, med den budget Solbritt röstade ja till efter att ha läst den. Hon räknade kassan på köksbordet med den gamla miniräknaren, och den skrev ut 14 260 kronor.

[om inte uppdaterat] Loppisen blev av. Solbritt kom inte. Hon har lämnat in sin avgång från styrelsen, med en kort lapp och en hälsning.

tanke: Övningen är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

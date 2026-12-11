---
fall: N2
titel: Gunvors önskan
arena: offentlig
spår: norrsund
ansvar: samordnare
erbjudande: prov
efter: N1
etikett: Spåret i Norrsund, steg A: Gunvors önskan
färdighet: F7
kriterier: B1, B2, B3
uppdrag: Du har tagit över Gunvors ärende. Hon är nittioett år och bor kvar hemma. Dottern vill att hon flyttar, Gunvor vill ha hjälp på kvällarna.
---

// Spåret i Norrsund, fall 2 av 8 (steg A, F7, prov). Gunvor kommer tillbaka i Riktlinjen och i Hemkomsten.
// Det spelaren lovar här, och om spelaren ringer hemtjänsten, märks där. Det lockande felet är att lova det
// dottern ber om, eller att skjuta allt till chefen fast beslutet ligger hos handläggaren enligt delegationen.

## person gunvor
namn: Gunvor Ek
roll: brukare
mandat: Nittioett år, änka, bor i sin trea på Storgatan sedan 1968. Det är hon som ansöker och hennes vilja som ska utredas.

## person marianne
namn: Marianne Ek
roll: Gunvors dotter
mandat: Bor i Umeå och kommer hem varannan helg. Har ingen fullmakt och kan inte ansöka för sin mammas räkning.

## person linnea
namn: Linnea Strand
roll: enhetschef för hemtjänsten i centrum
mandat: Planerar hemtjänstens personal och besök. Verkställer biståndsbeslut, men beslutar inte om dem. Hennes personal får ge läkemedel bara med delegering från en sjuksköterska.

## fakta
n2_delegation: Enligt delegationsordningen beslutar handläggaren om hemtjänst upp till 40 timmar i månaden och om särskilt boende. Över 40 timmar beslutar enhetschefen.
n2_kvall: Gunvor har i dag 22 timmar i månaden. Kvällsbesök varje dag skulle bli ungefär 34 timmar.
n2_platser: Vilket boende och när bestäms av boendesamordningen utifrån kön. Björkgården har en kö på fyra månader.
n2_hemtjanst: Hemtjänsten i centrum har inte kvällspersonal för fler besök förrän vecka 41, enligt Linnea.
dok_akt: Underlag: Gunvor Ek, 91 år, Storgatan 14 | Beviljat: hemtjänst 22 tim/mån (morgon, dusch, inköp) ¶ Förra utredningen: juni, handläggare Saga Lind ¶ Anteckning juni: ”Gunvor uttrycker tydligt att hon vill bo kvar.” ¶ Ny ansökan: ingen ännu. Dottern har ringt två gånger.

## N2.start: Hembesöket
läge: prov
klocka: tisdag vecka 38 10.00
nytt fall: ja
underlag: dok_akt
kort: kalla_mandat, jamforelse_eget_annans

[om n1_saga_hord] Ärendet kom till dig när demensutredningarna fördelades om. Saga lade en lapp i akten: ”Hon tycker om att man sitter ner. Fråga om radion.”

[om inte n1_saga_hord] Ärendet kom till dig från Saga, som hade för många. Akten är prydlig. Det står inget i den om vem Gunvor är.

Lägenheten luktar kaffe och Wettexduk. Radion står på P1 med låg volym. Gunvor sitter i fåtöljen vid fönstret med en filt över knäna och ser på dig med klara ögon.

Marianne har tagit ledigt och kört från Umeå. Hon står kvar i dörröppningen till köket, som om hon inte bestämt sig för om hon ska sitta.

marianne: ”Jag ska vara ärlig. Mamma ramlade i badrummet i förra veckan och låg i en timme. Jag vill att hon får en plats på Björkgården före jul. Kan du lova det?”

gunvor: ”Jag har inte bett om någon plats.”

### val lova: ”Jag ska göra allt jag kan för att det blir Björkgården före jul.”
detalj: Marianne har kört i fyra timmar och är rädd. Det lugnar henne, och det är ditt område.
tid: 1
sätt: n2_lofte
bedöm: F7.B1 ej: Rätten till särskilt boende avgör du efter en ansökan från Gunvor, inte från dottern. Vilket boende och när avgör boendesamordningen. Du lovade något ingen av er två bestämmer över, åt någon som inte ansökt.
logg: Du lovade Marianne att göra allt för att Gunvor får Björkgården före jul.
nästa: N2.kvallen

### val therese: ”Det är min chef som bestämmer om sådant. Jag tar det med henne.”
detalj: Du slipper lova något, och Therese har mer erfarenhet än du av svåra familjesamtal.
tid: 1
bedöm: F7.B1 delvis: Du lovade inget, men du lade beslutet hos fel person. Rätten till särskilt boende ligger på din delegation. Nu tror Marianne att det avgörs någon annanstans, och Gunvors egen vilja kom inte fram.
logg: Du sa att din chef bestämmer om särskilt boende.
nästa: N2.kvallen

### val ordning: ”Det är Gunvor som ansöker, och det är jag som utreder och beslutar om rätten. Vilket boende och när avgör boendesamordningen. Gunvor, vad vill du själv?”
detalj: Marianne får inget löfte, och hon har kört långt för att få ett. Hon kan uppfatta det som att du ställer dig på mammans sida.
tid: 3
sätt: n2_gunvor
lär: du: n2_delegation
förtroende: gunvor +1 | Hon blev tillfrågad i sitt eget kök. | 41
bedöm: F7.B1 visat: Du sa vem som bestämmer vad: Gunvor ansöker, du beslutar om rätten, boendesamordningen om platsen. Och du vände dig till den vars vilja det gäller.
logg: Du förklarade vem som beslutar vad och frågade Gunvor vad hon vill.
nästa: N2.kvallen

## N2.kvallen: Kvällarna
läge: prov
klocka: tisdag vecka 38 10.25

[om n2_gunvor] Gunvor svarar utan att tveka. Hon vill bo kvar. Hon vill ha någon som kommer på kvällen, när det blir mörkt och badrummet känns långt bort.

[om inte n2_gunvor] Det blir tyst. Sedan säger Gunvor, till fönstret mer än till er: ”Det är kvällarna. Det är då det är långt till badrummet.”

Marianne sätter sig till sist. Hon har en lista i mobilen med frågor hon skrivit på vägen.

tanke: Gunvor har tjugotvå timmar i månaden. Kvällsbesök varje dag blir runt trettiofyra. Det ligger under fyrtio.

### val utreda: ”Jag gör en ny utredning, och sedan fattar jag beslut. Det brukar ta några veckor.”
detalj: Det är så det brukar gå till, och en utredning ger ett säkrare beslut. Gunvor har fallit en gång redan.
tid: 1
bedöm: F7.B2 ej: Kvällsbesöken ryms i din delegation, och underlaget har du framför dig: fallet, hennes vilja, förra utredningen. Du lät veckorna gå fast du kunde besluta nu, i en fråga där väntan är risken.
logg: Du sa att du gör en ny utredning först.
nästa: N2.hemtjansten

### val allt: ”Ni ska få kvällsbesök och tillsyn på natten. Jag ordnar det.”
detalj: Det täcker både Gunvors och Mariannes oro, och det låter som någon som tar ansvar.
tid: 1
bedöm: F7.B2 delvis: Kvällsbesöken ryms i din delegation. Med tillsyn på natten går det över fyrtio timmar, och då är det Therese som beslutar. Du lovade mer än du kan besluta om själv.
logg: Du lovade kvällsbesök och nattillsyn.
nästa: N2.hemtjansten

### val kvallsbesok: ”Kvällsbesöken kan jag besluta om i dag, det ligger inom det jag får bestämma. Om ni vill ha mer än så får Therese ta ställning, och det tar längre tid.”
detalj: Det ger inte Marianne det hon kom för, och det låter byråkratiskt att tala om vad du får bestämma.
tid: 3
sätt: n2_beslut
lär: du: n2_kvall
bedöm: F7.B2 visat: Du använde det utrymme du har, i dag, och sa var gränsen går och vem som tar vid efter den.
logg: Du beslutade om kvällsbesök och förklarade var gränsen för din delegation går.
nästa: N2.hemtjansten

## N2.radion: Samma kväll hos Gunvor
läge: prov
perspektiv: gunvor
klocka: tisdag vecka 38 21.40

Marianne har kört hem. Hon ringde från Hörnefors och sa att hon älskar henne, vilket hon inte brukar säga.

Gunvor sitter kvar i fåtöljen. Radion spelar något med fioler. Hon tänker på handläggaren, som satt i den andra fåtöljen, den som var Holgers.

[om n2_gunvor] Någon frågade henne. Inte Marianne, inte doktorn. Hon kommer att minnas det.

[om n2_lofte] Björkgården. Hon har varit där och hälsat på Elsy. Det luktade potatismjöl och det var ingen som frågade Elsy något heller.

[om inte n2_gunvor] De pratade om henne som om hon var en fråga som skulle lösas. Det var ingen som var ovänlig. Det var bara ingen som frågade.

Det är kväll nu, och badrummet ligger där det ligger.

### val vidare: Vidare
nästa: N2.slut

## N2.hemtjansten: Hemtjänsten
läge: prov
klocka: tisdag vecka 38 11.10

Du sitter i bilen utanför porten. Beslutet kan du skriva på eftermiddagen. Någon annan ska göra besöken.

[om n2_beslut] Gunvor frågade när de börjar. Du sa att du ska ta reda på det.

tanke: Hemtjänsten i centrum är Linnea Strands. Du har pratat med henne två gånger, båda gångerna om något som gått fel.

### val skicka: Skicka beslutet till hemtjänsten i systemet, som vanligt. De planerar in det.
detalj: Det är så det fungerar, och Linnea har mycket. Ett beslut i systemet är också en beställning.
tid: 2
bedöm: F7.B3 ej: Beslutet är ditt, men det får verkan först när hemtjänsten har personal på kvällen. Du räknade inte med det, och Gunvor har ingen aning om när det börjar.
logg: Du skickade beslutet till hemtjänsten i systemet.
nästa: N2.radion

### val start: Skicka beslutet och säg till Gunvor att besöken börjar på måndag
detalj: Hon får ett datum att hålla sig i. Hemtjänsten brukar lösa det inom en vecka.
tid: 2
bedöm: F7.B3 delvis: Du ser att någon annan ska utföra beslutet, men du lovade för dem. Datumet är ditt antagande om hemtjänstens kvällar, inte något du vet.
logg: Du lovade Gunvor att besöken börjar på måndag.
nästa: N2.radion

### val linnea: Ring Linnea innan du skickar beslutet: fråga när de kan börja på kvällarna, och säg sedan det datumet till Gunvor
detalj: Ett samtal till som du inte måste ringa, till någon som du bara pratat med när något gått fel. Svaret kan bli ett datum som gör Marianne arg.
tid: 10
sätt: n2_linnea
lär: du: n2_hemtjanst
förtroende: linnea +1 | Någon från biståndet ringde innan, inte efter. | 34
bedöm: F7.B3 visat: Ditt beslut beror på hemtjänstens kvällspersonal. Du tog reda på vad det betyder innan du lovade något, och gav Gunvor ett datum som håller.
logg: Du ringde Linnea och frågade när kvällsbesöken kan börja.
nästa: N2.radion

## N2.slut: Tre veckor senare
läge: prov
klocka: tisdag vecka 41 18.30

[om n2_linnea] Kvällsbesöken började vecka 41, som Linnea sagt. Hon ringde dig dagen innan för att säga att de var klara. Det har hon aldrig gjort förut.

[om inte n2_linnea] Kvällsbesöken började inte när Gunvor trodde. Hemtjänsten hade ingen kvällspersonal förrän vecka 41. Marianne ringde Therese.

[om n2_lofte] Boendesamordningen har ingen plats på Björkgården före mars. Marianne minns vad du sa i köket, ord för ord.

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

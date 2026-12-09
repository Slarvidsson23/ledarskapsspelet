---
fall: I2
titel: Testdagen i vår
arena: idrott
ansvar: samordnare
erbjudande: kapitel
efter: I1
etikett: Nytt kapitel: Testdagen i vår
varför: Nivågrupperna, ett halvår senare. Vårens testdag ligger på en tid som inte passar alla barn, och den som planerat den är inte den som beslutar, eller kanske är det det nu. Diplomen kräver att förmågan visas i mer än en arena.
uppdrag: Du är lagledare. Testdagen är på lördag klockan 14. Schemat skickas till föräldrarna på torsdag kväll.
---

// Fortsättning på Nivågrupperna (fas 3e). Jonnas båge (pj1_beslut) avgör vem som har mandatet över testdagen:
// fick hon ansvaret av Henrik är det hennes beslut, annars hans. Prövar F1 (mandat, tid, exponering). Att gå
// till Jonna är alltså rätt i den ena berättelsen och halvvägs i den andra.

## person samar
namn: Samar Haidari
roll: Noors mamma
mandat: Kan inte ändra testdagen. Vet varför tiden inte passar Noor.

## fakta
i2_tiden: Testdagen är lördag klockan 14. Under ramadan äter och dricker Noor inte från gryningen, och klockan 14 är hon som tröttast.
i2_mandat_jonna: Henrik gav Jonna ansvaret för vårens testdag i höstas. Hon bestämmer tiderna.
i2_mandat_henrik: Henrik bestämmer tiderna för testdagen. Jonna planerar stationerna.
i2_vill: Samar vill inte att det blir känt i laget att tiden flyttats för Noors skull.
i2_andra: Ni vet inte om fler barn fastar, eller om en förmiddagstid passar dem som spelar match på söndagen.
i2_dok: Underlag: Schema för testdagen, utkast | Lördag 14.00: samling i hallen. ¶ 14.15–15.30: stationer med sprint, passningar och skott. ¶ 15.45: avslutning. ¶ Schemat skickas till föräldrarna torsdag kväll.

## I2.start: Efter träningen
läge: övning
klocka: tisdag vecka 15 19.10
nytt fall: ja
underlag: i2_dok
ledtråd: Vem bestämmer tiderna nu?

Kvällssolen ligger lågt över konstgräset, och det har blivit kallt så fort den försvann bakom klubbstugan. Någon har redan tänt strålkastarna, fast de inte behövs än. Barnen springer till omklädningsrummet med väskorna i ett enda virrvarr.

Samar står vid staketet med Noors vattenflaska i handen, fast Noor inte har druckit något på hela träningen. Hon vänder och vrider på den, som om hon letade efter något på etiketten.

samar: ”Testdagen på lördag. Klockan två. Noor fastar. Hon kommer springa sämst av alla, och sedan står det på en lista igen.”

[om pj1_beslut = vuxen] Jonna samlar ihop västarna. På hennes clipboard står det ”TESTDAGEN, mitt ansvar” med en understrykning. Hon skriver i ledarchatten med ett utropstecken nu, inte tre.

[om pj1_beslut = tacksam] Jonna samlar ihop västarna. Henrik har skickat ut testdagens schema. Jonna har inte sagt något om det.

[om inte besökt PJ1.start] Jonna samlar ihop västarna. Du vet inte riktigt hur hon och Henrik har delat upp testdagen.

Noor kommer ut sist, med jackan öppen och mössan i handen. Hon går förbi sin mamma utan att titta upp och sätter sig i bilen.

tanke: Schemat går ut till föräldrarna på torsdag kväll.

### val fraga: Fråga Samar hur hon vill att det här förs fram, och vem som vet
detalj: Tre minuter, och Noor sitter i bilen och väntar. Samar har redan sagt det hon kom för att säga.
om: inte i2_fragad
tid: 3
sätt: i2_fragad
lär: du: i2_tiden
lär: du: i2_vill
logg: Du frågade Samar hur hon vill att det förs fram.
nästa: I2.start

### val kolla_mandat: Fråga Jonna vem som bestämmer tiderna för testdagen
detalj: Jonna står tio meter bort med västarna. Hon vet hur det fungerar, men hon är också ny i rollen och kanske inte vill bli osäker inför dig.
om: inte i2_kollat
tid: 3
sätt: i2_kollat
logg: Du frågade Jonna vem som bestämmer tiderna.
nästa: I2.mandat

### val vidare: Säg till Samar att du tar det vidare
detalj: Samar slipper bära det, och hon åker hem med ett besked. Det är ditt lag, och du får ta reda på resten.
tid: 1
lär: du: i2_tiden
logg: Du sa till Samar att du tar det vidare.
nästa: I2.val

## I2.mandat: Vem som bestämmer
läge: övning
klocka: tisdag vecka 15 19.20

[om pj1_beslut = vuxen] jonna: ”Det är jag. Henrik gav mig testdagen i höstas.”

[om pj1_beslut = vuxen] Hon säger det fort, och sedan en gång till, långsammare.

[om inte pj1_beslut = vuxen] jonna: ”Henrik bestämmer tiderna. Jag gör stationerna.”

[om inte pj1_beslut = vuxen] Hon tittar ner på clipboarden, där testdagens stationer är ritade med linjal.

### val vidare: Gå vidare
nästa: I2.val

## I2.val: Före torsdag
läge: övning
klocka: onsdag vecka 15 20.00
reflektion: Vem kunde ändra tiden, och vad behövde den personen veta?

[om i2_fragad] samar: ”Säg inte att det är för Noors skull. Hon vill inte vara den som ändrade testdagen.”

[om i2_kollat och pj1_beslut = vuxen] tanke: Jonna bestämmer tiderna.

[om i2_kollat och inte pj1_beslut = vuxen] tanke: Henrik bestämmer tiderna. Jonna planerar stationerna.

Det är onsdag kväll. Du sitter i soffan med telefonen och en halväten macka på armstödet.

tanke: Schemat går ut i morgon kväll.

### val ratt: Skriv till den som bestämmer tiderna: ”Några barn kan ha svårt att testa klockan 14 under ramadan. Vi vet inte hur många. Kan testdagen delas, med ett pass på förmiddagen?”
detalj: Till den som bestämmer, vem det nu är. Om du har fel person går en kväll förlorad.
om: i2_kollat
tid: 10
lär: du: i2_andra
sätt: i2_vag = ratt
bedöm: F1.K1 visat: Du tog reda på vem som bestämmer tiderna och gick till den personen.
bedöm: F1.K2 visat: Det kom fram före utskicket, med vad ni vet och inte vet, och ett förslag som går att genomföra.
logg: Du skrev till den som bestämmer tiderna, före utskicket.
nästa: I2.vem

### val jonna: Skriv till Jonna: ”Några barn kan ha svårt att testa klockan 14 under ramadan. Vi vet inte hur många. Kan testdagen delas, med ett pass på förmiddagen?”
detalj: Jonna är den du känner, och hon gör stationerna. Det är lättare att fråga henne än att gå över huvudet på någon.
om: inte i2_kollat och pj1_beslut = vuxen
tid: 10
lär: du: i2_andra
sätt: i2_vag = jonna
bedöm: F1.K1 visat: Jonna hade skrivit att testdagen är hennes ansvar, och du gick till henne.
bedöm: F1.K2 visat: Det kom fram före utskicket, med vad ni vet och inte vet, och ett förslag som går att genomföra.
logg: Du skrev till Jonna, före utskicket.
nästa: I2.vem

### val jonna_x: Skriv till Jonna: ”Några barn kan ha svårt att testa klockan 14 under ramadan. Vi vet inte hur många. Kan testdagen delas, med ett pass på förmiddagen?”
detalj: Jonna är den du känner, och hon gör stationerna. Det är lättare att fråga henne än att gå över huvudet på någon.
om: inte i2_kollat och inte pj1_beslut = vuxen
tid: 10
lär: du: i2_andra
sätt: i2_vag = jonna
bedöm: F1.K1 delvis: Jonna planerar stationerna, men du visste inte om hon bestämmer tiderna. Henrik gör det.
bedöm: F1.K2 visat: Det kom fram före utskicket, med vad ni vet och inte vet, och ett förslag som går att genomföra.
logg: Du skrev till Jonna, före utskicket.
nästa: I2.vem

### val henrik: Skriv till Henrik: ”Några barn kan ha svårt att testa klockan 14 under ramadan. Vi vet inte hur många. Kan testdagen delas, med ett pass på förmiddagen?”
detalj: Henrik har huvudansvaret och är van att bestämma. Om han säger ja så blir det så.
om: inte i2_kollat och pj1_beslut = tacksam
tid: 10
lär: du: i2_andra
sätt: i2_vag = henrik
bedöm: F1.K1 visat: Henrik hade skickat ut schemat och bestämmer tiderna. Du gick till honom.
bedöm: F1.K2 visat: Det kom fram före utskicket, med vad ni vet och inte vet, och ett förslag som går att genomföra.
logg: Du skrev till Henrik, före utskicket.
nästa: I2.vem

### val henrik_v: Skriv till Henrik: ”Några barn kan ha svårt att testa klockan 14 under ramadan. Vi vet inte hur många. Kan testdagen delas, med ett pass på förmiddagen?”
detalj: Henrik har huvudansvaret och är van att bestämma. Om han säger ja så blir det så.
om: inte i2_kollat och pj1_beslut = vuxen
tid: 10
lär: du: i2_andra
sätt: i2_vag = henrik
bedöm: F1.K1 delvis: Henrik gav testdagen till Jonna i höstas. Hon hade skrivit det på sin clipboard, men du gick förbi henne.
bedöm: F1.K2 visat: Det kom fram före utskicket, med vad ni vet och inte vet, och ett förslag som går att genomföra.
logg: Du skrev till Henrik, före utskicket.
nästa: I2.vem

### val henrik_x: Skriv till Henrik: ”Några barn kan ha svårt att testa klockan 14 under ramadan. Vi vet inte hur många. Kan testdagen delas, med ett pass på förmiddagen?”
detalj: Henrik har huvudansvaret och är van att bestämma. Om han säger ja så blir det så.
om: inte i2_kollat och inte pj1_beslut = vuxen och inte pj1_beslut = tacksam
tid: 10
lär: du: i2_andra
sätt: i2_vag = henrik
bedöm: F1.K1 delvis: Det blev rätt person, men du visste inte vem som bestämmer tiderna. Det hade gått att fråga Jonna på en minut.
bedöm: F1.K2 visat: Det kom fram före utskicket, med vad ni vet och inte vet, och ett förslag som går att genomföra.
logg: Du skrev till Henrik, före utskicket.
nästa: I2.vem

### val noor: Skriv i ledarchatten att Noor fastar och att testdagen behöver flyttas
detalj: Alla ledare ser det på en gång, och ingen kan säga att de inte fick veta. Det blir tydligt vem det gäller.
om: i2_fragad
tid: 3
sätt: i2_vag = chatt
bedöm: F1.K1 delvis: I ledarchatten finns den som bestämmer, men också alla andra, och ingen äger frågan.
bedöm: F1.K2 delvis: Det kom fram i tid, men som ett krav om ett barn, inte som det ni vet och inte vet.
bedöm: F1.K3 ej: Samar bad att det inte skulle bli känt att tiden flyttas för Noors skull. Nu vet hela ledargruppen det.
logg: Du skrev i ledarchatten att Noor fastar.
nästa: I2.noor

### val noor_of: Skriv i ledarchatten att Noor fastar och att testdagen behöver flyttas
detalj: Alla ledare ser det på en gång, och ingen kan säga att de inte fick veta. Det blir tydligt vem det gäller.
om: inte i2_fragad
tid: 3
sätt: i2_vag = chatt
bedöm: F1.K1 delvis: I ledarchatten finns den som bestämmer, men också alla andra, och ingen äger frågan.
bedöm: F1.K2 delvis: Det kom fram i tid, men som ett krav om ett barn, inte som det ni vet och inte vet.
bedöm: F1.K3 delvis: Ingen behövde veta att det gällde Noor för att kunna flytta tiden, och du frågade inte Samar hur hon ville ha det.
logg: Du skrev i ledarchatten att Noor fastar.
nästa: I2.noor

### val lordag: Ta det med Jonna på plats på lördag
detalj: Ansikte mot ansikte är lättare, och ni har tid före passen. Schemat har då redan gått ut på torsdag kväll.
sätt: i2_vag = lordag
bedöm: F1.K1 delvis: Jonna kan ändra stationerna på plats, men inte tiden efter att schemat gått ut.
bedöm: F1.K2 ej: Schemat går ut på torsdag. På lördag är det för sent att flytta tiden.
logg: Du väntade till lördag.
nästa: I2.slut

## I2.noor: I ledarchatten
läge: övning

notis: Ledarchatten, 20.04: Henrik har reagerat med en tumme. Två andra tränare frågar vem Noor är.

### val vidare: Gå vidare
nästa: I2.slut

## I2.vem: Vem gäller det?
läge: övning
klocka: onsdag vecka 15 20.30

[om i2_vag = ratt och pj1_beslut = vuxen] jonna: ”Bra! Vilka barn gäller det? Så jag vet hur många vi blir på förmiddagen.”

[om i2_vag = jonna] jonna: ”Bra! Vilka barn gäller det? Så jag vet hur många vi blir på förmiddagen.”

[om i2_vag = ratt och inte pj1_beslut = vuxen] henrik: ”Okej. Vilka barn gäller det? Jag vill veta hur många vi blir.”

[om i2_vag = henrik] henrik: ”Okej. Vilka barn gäller det? Jag vill veta hur många vi blir.”

### val utan_namn: Svara att du inte vet än, och föreslå att föräldrarna själva får välja pass i utskicket
detalj: Ingen pekas ut, men den som frågar får inget svar. Utskicket blir krångligare, och några föräldrar kommer att undra varför.
om: i2_fragad
tid: 3
bedöm: F1.K3 visat: Samar bad att det inte skulle bli känt att det var för Noors skull. Ett val i utskicket ger alla samma möjlighet, utan att någon pekas ut.
logg: Du föreslog att föräldrarna själva väljer pass.
nästa: I2.slut

### val utan_namn_of: Svara att du inte vet än, och föreslå att föräldrarna själva får välja pass i utskicket
detalj: Ingen pekas ut, men den som frågar får inget svar. Utskicket blir krångligare, och några föräldrar kommer att undra varför.
om: inte i2_fragad
tid: 3
bedöm: F1.K3 delvis: Att låta alla välja skyddar Noor, men du frågade inte Samar hur hon ville ha det. Valet blev rätt av försiktighet, inte av att du visste.
logg: Du föreslog att föräldrarna själva väljer pass.
nästa: I2.slut

### val namn: Svara att det gäller Noor, och kanske fler
detalj: Rakt svar på frågan, så att de kan planera. Det är en vanlig sak, ramadan, och inget att hemlighålla.
om: i2_fragad
tid: 1
sätt: i2_namn
bedöm: F1.K3 ej: Samar bad uttryckligen att det inte skulle bli känt att det var för Noors skull. Namnet behövdes inte för att flytta tiden.
logg: Du sa att det gäller Noor.
nästa: I2.slut

### val namn_of: Svara att det gäller Noor, och kanske fler
detalj: Rakt svar på frågan, så att de kan planera. Det är en vanlig sak, ramadan, och inget att hemlighålla.
om: inte i2_fragad
tid: 1
sätt: i2_namn
bedöm: F1.K3 delvis: Namnet behövdes inte för att flytta tiden, och du visste inte hur Samar ville ha det.
logg: Du sa att det gäller Noor.
nästa: I2.slut

### val fraga_samar: Svara att du hör av dig i kväll, och fråga Samar först om du får nämna Noor
detalj: Svaret dröjer till i kväll, och schemat går ut i morgon. Samar får bestämma.
om: inte i2_fragad
tid: 10
lär: du: i2_vill
bedöm: F1.K3 visat: Du frågade den det gäller innan namnet gick vidare. Samar fick välja.
logg: Du frågade Samar först om du fick nämna Noor.
nästa: I2.slut

### val samar_sjalv: Svara att du hör av dig i kväll, och fråga Samar om hon själv vill säga något
detalj: Svaret dröjer till i kväll. Samar får välja om hon vill säga något, och hon kan välja att inte göra det.
om: i2_fragad
tid: 10
bedöm: F1.K3 visat: Samar hade sagt vad hon inte ville. Du lät henne välja om och hur hon själv säger något, i stället för att svara åt henne.
logg: Du frågade Samar om hon själv ville säga något.
nästa: I2.slut

## I2.slut: Lördag
läge: övning
klocka: lördag vecka 15 14.00
kort: jamforelse_vanta_eskalera

[om i2_vag = ratt och pj1_beslut = vuxen] Jonna lägger ett pass klockan tio. Sju barn kommer på förmiddagen, fler än någon trodde. Hon skriver till dig efteråt: ”Bra att du kom till mig.”

[om i2_vag = ratt och inte pj1_beslut = vuxen] Henrik lägger ett pass klockan tio. Sju barn kommer på förmiddagen. Han ber Jonna leda det.

[om i2_vag = jonna och pj1_beslut = vuxen] Jonna lägger ett pass klockan tio. Sju barn kommer på förmiddagen.

[om i2_vag = jonna och inte pj1_beslut = vuxen] Jonna frågar Henrik på torsdag eftermiddag. Han hinner inte svara innan schemat går ut. Noor testar klockan två.

[om i2_vag = henrik och pj1_beslut = vuxen] Henrik svarar att Jonna har testdagen och vidarebefordrar. Jonna läser det klockan elva på torsdag kväll, efter att schemat gått ut.

[om i2_vag = henrik och inte pj1_beslut = vuxen] Henrik lägger ett pass klockan tio. Sju barn kommer på förmiddagen.

[om i2_vag = chatt] Tiden flyttas. Två föräldrar skriver i föräldragruppen att testdagen flyttats ”för en enda spelare”. Noor vill inte gå på träningen på måndag.

[om i2_namn] Noor hör på träningen att testdagen flyttats för hennes skull. Hon frågar sin mamma vem som sa det.

[om i2_vag = lordag] Noor testar klockan två. Hon springer sist, och hon vet det.

tanke: Kapitlet Testdagen i vår är slut. Bedömningen gäller vad du visste när du valde, inte hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

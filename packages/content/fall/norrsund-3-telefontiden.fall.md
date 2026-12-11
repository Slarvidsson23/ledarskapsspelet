---
fall: N3
titel: Telefontiden
arena: offentlig
spår: norrsund
ansvar: samordnare
erbjudande: ovning
efter: N2
etikett: Spåret i Norrsund, steg B: Telefontiden
färdighet: F10
kriterier: V1, V2, V3
uppdrag: Therese har bett dig leda arbetsplatsträffens punkt om telefontiden. Ni ska komma överens om hur den fördelas. Du beslutar inte, men du håller i samtalet.
---

// Spåret i Norrsund, fall 3 av 8 (steg B, F10). Kemal gör det osynliga arbetet med scheman och blir sur när
// ingen annan tar det. Saga säger något bara om hon blivit hörd förut (Sagas ärenden). Det lockande felet är att
// nöja sig med att alla nickar, och att låta ”vi turas om” betyda olika saker för var och en (post 1, 18).

## fakta
n3_kemal: Kemal har gjort telefonschemat i två år på sin fritid och tar själv de pass som blir över.
n3_bilder: ”Rotera” betyder för Inga-Lill att man turas om per vecka, för Kemal att man turas om per dag och för Saga att den som har hembesök slipper.
dok_tider: Underlag: Telefontid, vecka 39–40 | Samtal 8.00–9.30: i snitt 31 per dag ¶ Obesvarade: 22 procent ¶ Pass tagna, senaste åtta veckorna: Kemal 19, Inga-Lill 8, Du 8, Saga 5 ¶ Klagomål till nämnden om att ingen svarar: 3 i september.

## N3.start: Arbetsplatsträffen
läge: övning
klocka: onsdag vecka 41 13.00
nytt fall: ja
underlag: dok_tider
ledtråd: Säger alla samma sak när de säger ”rotera”?
kort: kalla_overenskommelse, jamforelse_ja_samma

Sammanträdesrummet heter Älven och har en whiteboard som ingen har pennor till. Therese sitter längst bort och har sagt att hon bara lyssnar.

Kemal har skrivit ut sina siffror. Han lägger dem på bordet lite för hårt.

kemal: ”Jag har tagit nitton pass på åtta veckor. Jag gör schemat, och sedan tar jag det som blir över. Vi måste rotera.”

ingalill: ”Ja, vi roterar. Det har vi alltid gjort.”

[om n1_saga_hord] saga: ”Rotera är bra. Men jag har hembesök på måndagarna.”

[om inte n1_saga_hord] Saga nickar och tittar ner i sitt block.

Alla verkar överens. Det är tjugo minuter kvar av punkten.

### val klart: ”Bra, då roterar vi. Då går vi vidare.”
detalj: Alla har sagt ja, och det har varit en lång diskussion i flera månader. Ni hinner ta nästa punkt.
tid: 1
bedöm: F10.V3 ej: Alla sa ”rotera”, men det är inte säkert att någon menade samma sak. Kemal har just sagt att han tar det som blir över, och det kommer han fortsätta göra.
logg: Du konstaterade att ni roterar och gick vidare.
nästa: N3.agaren

### val skriv: ”Kemal, kan du skriva ett förslag på rotation till nästa vecka, så tar vi det då?”
detalj: Han har siffrorna och vet hur det ser ut. Han gör det redan, och han är bra på det.
tid: 1
bedöm: F10.V3 delvis: Du ser att det behövs något konkret, men lägger det på Kemal igen, och nu vet ingen förrän nästa vecka om de menar samma sak.
logg: Du bad Kemal skriva ett förslag på rotation.
nästa: N3.agaren

### val sag: ”Innan vi går vidare: hur ser rotationen ut för var och en? Inga-Lill, hur tänker du dig den?”
detalj: Det kan öppna det som just verkade löst, och Inga-Lill kan tycka att det är onödigt.
tid: 8
sätt: n3_bilden
lär: du: n3_bilder
bedöm: F10.V3 visat: Du kontrollerade att ”rotera” betydde samma sak för alla. Det gjorde det inte: tre personer hade tre olika scheman i huvudet.
logg: Du bad var och en beskriva hur rotationen ser ut.
nästa: N3.agaren

## N3.agaren: Vem gör vad
läge: övning
klocka: onsdag vecka 41 13.12
ledtråd: Vem ser till att det blir av, om det inte är Kemal igen?

[om n3_bilden] På whiteboarden, skrivet med en penna som du lånade av Therese, står nu tre sätt att rotera. Ni enas om det enklaste: varje person har en fast veckodag, och den som har hembesök byter i förväg.

[om inte n3_bilden] Inga-Lill har börjat prata om hur det var förr. Kemal har slutat lyssna.

Det behövs ett schema och någon som ser till att bytena blir av.

### val alla: ”Det är allas ansvar. Vi hjälps åt.”
detalj: Det låter rättvist, och ingen behöver ta på sig något.
tid: 1
sätt: n3_agare = ingen
bedöm: F10.V1 ej: När det är allas ansvar ligger det hos den som bryr sig mest. Det har varit Kemal i två år.
logg: Du sa att det är allas ansvar.
nästa: N3.kemal

### val kemal: ”Kemal, du har ju koll på det. Fortsätter du hålla i schemat?”
detalj: Han är den som kan det. Det blir rätt från början.
tid: 1
sätt: n3_agare = kemal
förtroende: kemal -1 | Det han klagade på blev hans igen. | 18
bedöm: F10.V1 delvis: Det finns en ägare, och det är tydligt. Men du gav uppgiften till den som just sagt att han bär för mycket, utan att fråga honom.
logg: Du bad Kemal fortsätta hålla i schemat.
nästa: N3.kemal

### val turas: ”Vem tar schemat i höst? Jag föreslår att det går runt varje kvartal, och att jag tar det först.”
detalj: Du tar på dig något i en redan full höst. Det kan se ut som att du vill bestämma.
tid: 3
sätt: n3_agare = du
förtroende: kemal +1 | Någon tog över det han burit ensam. | 18
bedöm: F10.V1 visat: Uppgiften har en namngiven ägare, och den flyttas på ett sätt som alla vet om. Kemal slipper bära den igen bara för att han kan.
logg: Du föreslog att schemat går runt och tog det första kvartalet.
nästa: N3.kemal

## N3.kemal: Samtidigt hos Kemal
läge: övning
perspektiv: kemal
klocka: onsdag vecka 41 18.40

Kemal sitter vid köksbordet med datorn. Hans dotter gör läxor på andra sidan och frågar varför han jobbar.

Han har gjort schemat i två år. Ingen har bett honom. Han började för att det var kaos, och sedan blev det hans. Varje gång någon blir sjuk är det han som får ett sms klockan sju.

[om n3_agare = du] I dag tog någon det. Han vet inte riktigt vad han ska göra med kvällen.

[om n3_agare = kemal] I dag blev det hans igen, inför alla. Han sa ja, för vad skulle han annars säga.

[om n3_agare = ingen] I dag blev det allas. Han vet vad det betyder. Han öppnar Excel.

### val vidare: Vidare
nästa: N3.uppfoljning

## N3.uppfoljning: Innan punkten är slut
läge: övning
klocka: onsdag vecka 41 13.18
ledtråd: Hur vet ni om det fungerar?

Therese tittar på klockan. Det är två minuter kvar av punkten.

### val fungerar: ”Bra. Säg till om det inte fungerar.”
detalj: Det ger alla en väg att ta upp det, och det tar inga minuter.
tid: 0
bedöm: F10.V2 ej: Det som inte fungerar märks i obesvarade samtal, inte i att någon säger till. Kemal har inte sagt till på två år.
logg: Du sa att de får säga till om det inte fungerar.
nästa: N3.slut

### val senare: ”Vi kan stämma av det på någon träff längre fram.”
detalj: Det finns en uppföljning, och ni slipper bestämma när just nu.
tid: 0
bedöm: F10.V2 delvis: Det finns en tanke om uppföljning, men ingen tid och inget som ska följas upp. Den blir lätt bortglömd.
logg: Du sa att ni stämmer av det längre fram.
nästa: N3.slut

### val datum: ”Vi tittar på andelen obesvarade på träffen 12 november. Om den inte gått ner gör vi om.”
detalj: Det binder er vid något ni kanske inte når, och Therese hör det.
tid: 1
sätt: n3_foljs
bedöm: F10.V2 visat: Uppföljningen har en tid och ett mått som alla kan se. Ingen behöver vara den som klagar.
logg: Du föreslog att ni följer upp obesvarade samtal den 12 november.
nästa: N3.slut

## N3.slut: Den 12 november
läge: övning
klocka: onsdag vecka 46 13.05

[om n3_foljs] Andelen obesvarade har gått ner till nio procent. Inga-Lill har bytt pass med Saga två gånger utan att någon bad henne.

[om inte n3_foljs] Ingen har tittat på siffrorna. Kemal har tagit sju pass av fjorton.

[om n3_agare = du] Du har gjort schemat i fem veckor. Det tar längre tid än du trodde. Kemal har hjälpt dig två gånger, fast han inte behövde.

tanke: Övningen är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

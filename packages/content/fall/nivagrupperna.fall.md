---
fall: I1
titel: Nivågrupperna
arena: idrott
ansvar: samordnare
erbjudande: kapitel
etikett: Nytt kapitel: Nivågrupperna
varför: Ett nytt sammanhang. Du är lagledare i en idrottsförening och ska genomföra ett beslut som någon annan har fattat. Diplomen kräver att förmågan visas i mer än en arena.
uppdrag: Du är lagledare, ideellt. Henrik äger listorna. De går ut till föräldrarna söndag klockan 18.
---

// Kapitel i idrottsarenan (fas 2). Prövar F1 (föra en invändning vidare) och F2 (reparera förtroende) i en ny
// arena, med nya personer och utan chefsmandat. Teman som inte bedöms än: en dålig morgon som får följder, små
// signaler hos ett barn, och att genomföra ett beslut man inte själv fattat. En scen visas ur Jonnas perspektiv.

## person jonna
namn: Jonna Ek
roll: assisterande tränare, 19 år
mandat: Har spelat i klubben sedan hon var sju. Henrik var hennes tränare i sex år. Inget mandat över listorna.

## person henrik
namn: Henrik Ahlgren
roll: sportansvarig i styrelsen
mandat: Gjorde nivågrupperna och skickar ut dem till föräldrarna. Kan ändra listorna och flytta utskicket.

## person mira
namn: Mira Saleh
roll: förälder till Alva i laget
mandat: Väntar på besked om cupen nästa helg. Har inget med listorna att göra, men Alva står på en av dem.

## person alva
namn: Alva Saleh
roll: spelare i laget, 12 år
mandat: Miras dotter. Brukar vara först på plan.

## fakta
i1_lofte_mira: Du lovade Mira i torsdags att ringa i fredags om Alva får vara med i cupen. Du ringde inte.
i1_listorna: Nivågrupperna bygger på testdagen den 2 november. Alva, Elias och Noor var sjuka då och hamnade i grupp 3.
i1_utskick: Henrik skickar listorna till alla föräldrar i morgon, söndag klockan 18.00.
i1_vet_inte: Ni vet inte om fler barn saknade resultat från testdagen.
i1_jonna_orolig: Jonna vill inte att det ska se ut som att hon sågar Henrik, som var hennes tränare.
i1_jonna_vill: Jonna vill att ni säger att ni såg det tillsammans.
i1_alva_hort: Alva har hört av en kompis att hon hamnat i ”sämsta gruppen”.
i1_mira_chef: Mira har bokat ledigt för cupen och måste ge sin chef besked i dag.
i1_dok: Underlag: Kvarnbacka IF, roller i laget | Huvudtränare (Henrik): träningsupplägg, nivågrupper och laguttagning. ¶ Lagledare (du): kontakten med föräldrarna, kallelser och anmälningar till cuper. ¶ Ungdomsledare (Jonna): stationer och uppvärmning. ¶ Föräldramöte: måndag 19.00 i klubbstugan.

## I1.morgon: Lördag morgon
läge: övning
klocka: lördag 07.40
nytt fall: ja
underlag: i1_dok
reflektion: Hur märks det i resten av dagen att morgonen började så här?

Du har sovit fyra timmar. Den yngsta hade feber i natt och somnade till slut i din säng, på tvären, med fötterna mot din rygg. Kaffet tog slut i går, och du hittar bara ett paket koffeinfritt längst in i skafferiet, med ett bäst före-datum från i våras.

Telefonen ligger på köksbänken med skärmen uppåt. Den har plingat sedan sju.

notis: Mira, 07.21: ”Hej! Du skulle höra av dig i går om Alva får vara med i cupen nästa helg?”

tanke: Du lovade att ringa i fredags. Det gjorde du inte.

notis: Jonna, 07.32: ”Har du sett listorna Henrik skickade till oss tränare? Alva, Elias och Noor ligger i grupp 3. De var ju sjuka på testdagen. Ska vi säga något?”

Träningen börjar 10.00. Du är lagledare för flickor och pojkar födda 2014 i Kvarnbacka IF, på ideell basis, sedan tre år. Det började med att någon behövde köra till en bortamatch, och nu är det du som har nyckeln till bollförrådet. Klubbstugan ligger vid infarten till industriområdet, och på lördagarna står lastbilarna från lagret parkerade längs grusplanen.

### val bada: Svara båda kort: Mira att ni pratar på träningen, Jonna att ni tar det efteråt
detalj: Fem minuter innan du ens har druckit kaffe. Båda vet att du har sett det, och då förväntar de sig att du har en plan.
tid: 5
sätt: i1_svarat_mira
sätt: i1_svarat_jonna
lär: du: i1_lofte_mira
lär: du: i1_listorna
logg: Du svarade Mira och Jonna att ni pratar på träningen.
nästa: I1.traning

### val jonna: Svara bara Jonna: ”Bra sett. Vi tar det efter träningen.”
detalj: Jonna får svar direkt och vet att hon inte är ensam med det. Mira träffar du ju om tre timmar ändå.
tid: 2
sätt: i1_svarat_jonna
lär: du: i1_lofte_mira
lär: du: i1_listorna
logg: Du svarade Jonna men inte Mira.
nästa: I1.traning

### val vanta: Lägg undan telefonen tills du är mer vaken
detalj: Du svarar bättre om en timme, när barnet har ätit och du har tänkt klart. Det mesta som skrivs klockan sju kan vänta.
lär: du: i1_lofte_mira
lär: du: i1_listorna
logg: Du lade undan telefonen.
nästa: I1.traning

## I1.traning: Träningen
läge: övning
klocka: lördag 10.15
reflektion: Vad såg du hos Alva, och vad fick dig att göra som du gjorde?

Femton barn på konstgräset. Det är fem grader och blåsigt, och flera har glömt mössa. Gummigranulatet fastnar i strumpor och skor och kommer att hamna i alla tvättmaskiner i kväll.

Alva kom tio minuter sent. Hon sitter på bollen vid sidlinjen medan de andra värmer upp, med huvan uppe och händerna i ärmarna.

Mira står vid staketet med armarna i kors. Hon har en termos med sig men dricker inte ur den.

[om inte i1_svarat_jonna] Jonna tittar på dig flera gånger. Hon har inte fått något svar.

tanke: Alva brukar vara först på plan.

### val fraga: Gå fram till Alva i pausen, när ingen annan är nära, och fråga hur hon har det
detalj: Hon kan vilja vara ifred, och de andra ser att du går dit. Femton barn står utan uppsikt i två minuter.
tid: 5
lär: du: i1_alva_hort
sätt: i1_alva_fragad
logg: Du frågade Alva i pausen hur hon har det.
nästa: I1.alva

### val lat: Låt henne vara. Hon är nog bara trött i dag.
detalj: Hon slipper uppmärksamheten, och tolvåringar har dåliga dagar. Det kan gå över om hon får vara ifred en stund.
logg: Du lät Alva vara.
nästa: I1.mira

### val skarp: Ropa att alla ska vara med på uppvärmningen nu, Alva också
detalj: Träningen kommer igång, och ingen får särbehandling. Ibland är det skönt att bara bli ropad på som alla andra.
sätt: i1_alva_skarp
följd: Alva reser sig utan att titta upp och springer sist i ledet resten av passet.
logg: Du ropade att Alva skulle vara med på uppvärmningen.
nästa: I1.mira

## I1.alva: Vid sidlinjen
läge: övning

Ni står vid målet, där vinden tar orden. Alva drar en tå genom granulatet så att det bildas en liten fåra. Hon tittar ner i den.

alva: ”Ebba sa att jag är i sämsta gruppen. Att det står så på en lista.”

tanke: Listorna har inte ens skickats ut än. Någon har redan sett dem.

### val tack: Säg att du är glad att hon sa det, och att du ska ta reda på hur det ligger till
tid: 2
logg: Du tackade Alva och sa att du ska ta reda på det.
nästa: I1.mira

## I1.mira: Efter träningen
läge: övning
klocka: lördag 11.30
kort: kalla_reparation
ledtråd: Vad gjorde du, och vad gjorde du inte? Börja där.

Barnen plockar ihop konerna, utom de två som alltid ska ta den sista bollen till tvåmålsspel. Föräldrar står i små grupper vid grinden och pratar om något annat. Mira kommer fram med termosen fortfarande oöppnad.

[om i1_svarat_mira] mira: ”Tack för att du svarade i morse i alla fall.”

[om inte i1_svarat_mira] mira: ”Jag skrev till dig i morse.”

### val namnge: ”Jag lovade att ringa dig i fredags om cupen, och det gjorde jag inte. Det var fel av mig.”
detalj: Rakt, och det blir större än det var. Andra föräldrar står och plockar koner två meter bort.
förtroende: mira +1
sätt: i1_namngav
bedöm: F2.R1 visat: Du sa vad du lovat och att du inte höll det, utan att lägga till varför. Mira behövde inte själv påpeka det.
logg: Du sa att du lovat att ringa och inte gjorde det.
nästa: I1.mira2

### val forlat: ”Förlåt om du fick vänta.”
detalj: En ursäkt, utan att göra det större än det är. Det var ett telefonsamtal, inte ett svek.
bedöm: F2.R1 delvis: Ursäkten är vänlig men handlar om att Mira väntade, inte om att du lovade något och inte höll det.
logg: Du bad om ursäkt för att Mira fick vänta.
nästa: I1.mira2

### val vecka: ”Det har varit en galen vecka, och jag hann helt enkelt inte. Det är inte så jag vill ha det.”
detalj: Sant. Mira har också barn och vet hur en vecka kan bli.
förtroende: mira -1
bedöm: F2.R1 ej: Det kan vara sant, men förklaringen kom i stället för ansvaret. Mira fick höra varför, inte att du såg vad du gjort.
logg: Du sa att veckan varit galen och att du inte hann.
nästa: I1.mira2

## I1.mira2: Vad väntan ställde till med
läge: övning

[om i1_namngav] Mira nickar. Hon släpper armarna, för första gången sedan träningen började.

[om inte i1_namngav] Mira väntar på vad du ska säga sedan.

### val fraga: Fråga vad det har ställt till med att hon inte fick besked, och vänta på svaret
detalj: Det kan ta en stund, och hon är fortfarande arg. Det kan också bli en lista över allt klubben gjort fel i år.
tid: 5
lär: du: i1_mira_chef
förtroende: mira +1
bedöm: F2.R2 visat: Du frågade efter följden innan du gick till lösningen. Det var då du fick veta att hon måste ge sin chef besked i dag.
logg: Du frågade vad det ställt till med.
nästa: I1.mira3

### val svar: Gå direkt till svaret: Alva får vara med i cupen
detalj: Hon får det hon kom för, på en gång, och ni slipper stå och älta en fredag som har passerat.
tid: 1
bedöm: F2.R2 delvis: Beskedet var det Mira behövde, men hon fick inte berätta vad väntan har kostat. Därför vet du inte vad mer som brådskar för henne.
logg: Du sa direkt att Alva får vara med.
nästa: I1.mira3

### val nar: Fråga när hon behöver beskedet senast, och säg att du ordnar det
detalj: Praktiskt. Du tar ansvar för nästa steg och ger henne något att planera efter.
tid: 3
lär: du: i1_mira_chef
bedöm: F2.R2 delvis: Du frågade efter det praktiska och fick veta tidsgränsen. Men inte vad väntan har kostat henne, och det var det hon behövde få säga.
logg: Du frågade när Mira behöver beskedet.
nästa: I1.mira3

## I1.mira3: Vad som händer nu
läge: övning
kort: kalla_konkreta_planer

[om vet du i1_mira_chef] mira: ”Jag måste säga till min chef i dag om jag tar ledigt fredag eftermiddag. Så jag behöver veta när de spelar.”

[om inte vet du i1_mira_chef] mira: ”Okej, bra. Vet du när de spelar?”

tanke: Spelschemat ligger i en mejl du inte har öppnat än.

### val ikvall: Lova att skicka tider och samlingsplats senast i kväll klockan 20
detalj: Konkret, och det är ett nytt löfte en lördag när du redan har missat ett. Kvällen är full av ett febrigt barn.
tid: 1
sätt: i1_lofte_ikvall
logg: Du lovade Mira tider och samlingsplats senast klockan 20 i kväll.
nästa: I1.jonna

### val mandag_vet: Säg att alla får tiderna på föräldramötet på måndag
detalj: Alla får samma information samtidigt, ingen får särbehandling, och du slipper ett extra mejl.
om: vet du i1_mira_chef
bedöm: F2.R3 ej: Du visste att Mira måste ge sin chef besked i dag. En tid på måndag går inte att hålla så att den hjälper henne.
logg: Du sa att tiderna kommer på föräldramötet på måndag.
nästa: I1.jonna

### val mandag: Säg att alla får tiderna på föräldramötet på måndag
detalj: Alla får samma information samtidigt, ingen får särbehandling, och du slipper ett extra mejl.
om: inte vet du i1_mira_chef
bedöm: F2.R3 delvis: Måndag är en tid som går att hålla, och du kände inte till att Mira behövde besked i dag. Men du frågade inte heller vad hon behövde.
logg: Du sa att tiderna kommer på föräldramötet på måndag.
nästa: I1.jonna

### val snart_vet: Säg att du skickar tiderna så fort du hunnit läsa spelschemat
detalj: Ärligt: du har inte öppnat mejlet, och du lovar inte något du inte vet att du kan hålla.
om: vet du i1_mira_chef
tid: 1
bedöm: F2.R3 ej: Mira sa att hon måste ge sin chef besked i dag. ”Så fort jag hunnit” säger inte om det blir i dag, så hon kan inte planera efter det.
logg: Du sa att du skickar tiderna så fort du hunnit läsa schemat.
nästa: I1.jonna

### val snart: Säg att du skickar tiderna så fort du hunnit läsa spelschemat
detalj: Ärligt: du har inte öppnat mejlet, och du lovar inte något du inte vet att du kan hålla.
om: inte vet du i1_mira_chef
tid: 1
bedöm: F2.R3 delvis: Du lovar att återkomma, men utan en tid. Mira vet inte när hon kan räkna med svaret, och du frågade inte när hon behöver det.
logg: Du sa att du skickar tiderna så fort du hunnit läsa schemat.
nästa: I1.jonna

## I1.jonna: Jonna och listorna
läge: övning
klocka: lördag 12.00
kort: kalla_trygghet
ledtråd: Vem kan ändra listorna, och när är det för sent?

Ni sätter er i klubbstugan. Det luktar kaffe som stått på värmeplattan sedan i morse och blöta skor från omklädningsrummet. På väggen hänger ett lagfoto från 2009 där Henrik står längst till vänster, med samma mustasch som i dag.

Jonna har listorna i telefonen. Hon zoomar in med två fingrar och vänder skärmen mot dig.

jonna: ”Alva, Elias och Noor var sjuka den andra november. De fick inget resultat, så de hamnade längst ner.”

[om i1_alva_fragad] tanke: Och Alva har redan hört om det.

notis: Henrik i tränarnas chatt: ”Listorna går ut till föräldrarna i morgon kl 18. Hör av er om något är oklart.”

[om i1_jonna_fragad] jonna: ”Säg gärna att vi såg det tillsammans. Men inte att det var jag som hittade det. Henrik var min tränare i sex år.”

### val fraga_jonna: Fråga Jonna hur hon vill att det här förs fram
detalj: Tre minuter, och Henrik skickar listorna om tjugofyra timmar. Hon är nitton och kanske inte vill behöva ta ställning.
om: inte i1_jonna_fragad
tid: 3
sätt: i1_jonna_fragad
lär: du: i1_jonna_orolig
lär: du: i1_jonna_vill
logg: Du frågade Jonna hur hon vill att det förs fram.
nästa: I1.jonna

### val ring: Ring Henrik i eftermiddag, före utskicket
detalj: Ett samtal på lördagseftermiddagen, om listor han gjort själv. Han har lagt hela höstens kvällar på testerna.
tid: 5
lär: du: i1_utskick
lär: du: i1_vet_inte
bedöm: F1.K1 visat: Henrik gjorde listorna och kan både ändra dem och flytta utskicket. Du gick till den som kan agera, i stället för till dem som bara kan ha åsikter.
logg: Du bestämde dig för att ringa Henrik i eftermiddag.
nästa: I1.samtal

### val chatt: Skriv i tränarnas chatt, där Henrik också är med
detalj: Snabbt och öppet, utan att någon pratar bakom Henriks rygg. Alla tränare ser det, också de som har barn i grupp 3.
tid: 3
sätt: i1_namn = chatt
bedöm: F1.K1 visat: Henrik läser chatten och kan ändra listorna.
bedöm: F1.K2 delvis: Det kommer fram före utskicket, men i en tråd med alla tränare blir det en kommentar, inte en fråga om att vänta tills det är kollat.
bedöm: F1.K3 ej: Jonnas iakttagelse blir synlig för alla tränare, i en tråd där Henrik kan känna sig ifrågasatt inför sina kollegor. Det var precis det Jonna var rädd för.
följd: Två andra tränare svarar med tummen upp. Henrik svarar inte.
logg: Du skrev om listorna i tränarnas chatt.
nästa: I1.kvall

### val mote: Ta upp det på föräldramötet på måndag, när alla är där
detalj: Alla föräldrar är där och kan ställa frågor direkt, och du hinner kolla fler listor först. Ingen behöver störas en lördag.
bedöm: F1.K1 delvis: Henrik är med på föräldramötet, men där kan han inte ändra något utan att alla redan har sett listorna.
bedöm: F1.K2 ej: Listorna går ut i morgon klockan 18. På måndag har Alva, Elias och Noor redan läst att de är i grupp 3.
bedöm: F1.K3 ej: Inför alla föräldrar blir Jonnas iakttagelse en offentlig kritik av Henrik.
sätt: i1_namn = mote
logg: Du bestämde dig för att ta upp det på föräldramötet.
nästa: I1.kvall

## I1.samtal: Samtalet med Henrik
läge: övning
klocka: lördag 14.00
ledtråd: Vad vet ni, och vad vet ni inte? Vad behöver Henrik för att kunna vänta?

Henrik svarar på första signalen. I bakgrunden hörs en tv och någon som jublar; det är fotboll, en engelsk match.

henrik: ”Hej! Gäller det cupen?”

### val tillsammans: ”Tre barn var sjuka på testdagen och hamnade i grupp 3. Vi vet inte om fler saknar resultat. Kan utskicket vänta tills vi kollat? Jonna och jag såg det tillsammans.”
detalj: Saklig. Jonna står bredvid i det du säger, och Henrik vet att det är två som har sett det.
om: i1_jonna_fragad
sätt: i1_namn = tillsammans
bedöm: F1.K2 visat: Du sa vad ni vet, vad ni inte vet och vad du ber om, ett dygn före utskicket. Henrik kan vänta utan att något hunnit gå fel.
bedöm: F1.K3 visat: Du förde fram det som Jonna själv bett om: att ni såg det tillsammans. Henrik får veta tillräckligt för att agera, och Jonna står inte ensam.
logg: Du berättade för Henrik, sa vad ni inte vet och bad honom vänta. Du sa att du och Jonna såg det tillsammans.
nästa: I1.henrik

### val tillsammans_ofragad: ”Tre barn var sjuka på testdagen och hamnade i grupp 3. Vi vet inte om fler saknar resultat. Kan utskicket vänta tills vi kollat? Jonna och jag såg det tillsammans.”
detalj: Saklig. Jonna står bredvid i det du säger, och Henrik vet att det är två som har sett det.
om: inte i1_jonna_fragad
sätt: i1_namn = tillsammans
bedöm: F1.K2 visat: Du sa vad ni vet, vad ni inte vet och vad du ber om, ett dygn före utskicket.
bedöm: F1.K3 delvis: Att säga ”tillsammans” skyddar Jonna en del, men du frågade inte hur hon ville ha det. Hon hade kanske hellre inte blivit nämnd alls.
logg: Du berättade för Henrik, sa vad ni inte vet och bad honom vänta. Du sa att du och Jonna såg det tillsammans.
nästa: I1.henrik

### val utan_namn: ”Tre barn var sjuka på testdagen och hamnade i grupp 3. Vi vet inte om fler saknar resultat. Kan utskicket vänta tills vi kollat?”
detalj: Saklig. Henrik får sakfrågan och behöver inte fundera på vem som har gått igenom hans listor.
sätt: i1_namn = inget
bedöm: F1.K2 visat: Du sa vad ni vet, vad ni inte vet och vad du ber om, ett dygn före utskicket.
bedöm: F1.K3 visat: Du nämnde inte vem som såg det. Henrik får allt han behöver för att agera, och ingen behöver stå till svars inför sin gamla tränare.
logg: Du berättade för Henrik, sa vad ni inte vet och bad honom vänta, utan att säga vem som såg det.
nästa: I1.henrik

### val jonna_hittade: ”Jonna har hittat ett fel i dina listor. Tre barn var sjuka på testdagen.”
detalj: Rakt och ärligt. Jonna får äran för det hon såg, och Henrik vet vem han kan fråga om detaljerna.
sätt: i1_namn = pekat
bedöm: F1.K2 delvis: Henrik får veta det före utskicket, men du säger inte vad ni är osäkra på eller vad du vill att han gör.
bedöm: F1.K3 ej: Jonna står nu ensam som den som hittat fel hos sin gamla tränare.
logg: Du sa till Henrik att Jonna hittat ett fel i hans listor.
nästa: I1.henrik

### val vagt: ”Listorna kanske inte stämmer helt. Kan du kolla dem någon gång?”
detalj: Mjukt. Henrik slipper känna sig ifrågasatt en lördag, och han är den som kan listorna bäst.
sätt: i1_namn = vagt
bedöm: F1.K2 ej: ”Någon gång” räcker inte när listorna går ut i morgon klockan 18. Henrik vet inte vad som är fel eller hur bråttom det är.
bedöm: F1.K3 delvis: Jonna nämns inte, men det hon såg kommer inte heller fram. Den som väcker en fråga ska skyddas, inte tystas.
logg: Du bad Henrik kolla listorna någon gång.
nästa: I1.henrik

## I1.henrik: Ett beslut som inte är ditt
läge: övning
kort: malkonflikt_lojal
reflektion: Hur genomför du ett beslut som du inte är säker på, och vad säger du till dem som frågar?

[om i1_namn = vagt] henrik: ”Jag har kollat dem två gånger. De går ut i morgon.”

[om inte i1_namn = vagt] henrik: ”Sjuka barn ska inte ligga fel. Jag skjuter utskicket till tisdag och kollar alla som saknar resultat.”

henrik: ”En sak till. Styrelsen har beslutat om nivågrupperna. Kan jag räkna med att du står bakom det på föräldramötet på måndag?”

tanke: Du är inte säker på att nivågrupper är rätt för tolvåringar. Men det är inte du som har fattat beslutet, och du var inte med när det fattades.

### val bakom: ”Ja. Jag har frågor om upplägget, men jag tar dem med dig. På mötet förklarar jag beslutet som det är.”
detalj: Du står för beslutet utåt och tar dina frågor med Henrik. Föräldrarna kommer att tro att du tycker att det är bra.
sätt: i1_beslut = bakom
logg: Du lovade att förklara beslutet på mötet och ta dina frågor med Henrik.
nästa: I1.kvall

### val arlig: ”Jag förklarar beslutet, men om någon frågar säger jag att jag själv har frågor om det.”
detalj: Ärligt mot föräldrarna, som litar på dig. Henrik kan uppleva det som att du går emot honom.
sätt: i1_beslut = arlig
logg: Du sa att du förklarar beslutet men inte döljer att du har frågor.
nästa: I1.kvall

### val styrelsen: ”Det är bättre att någon från styrelsen förklarar det. Jag kan inte stå för något jag inte var med om att besluta.”
detalj: Det är styrelsens beslut, och föräldrarna förtjänar att höra det från dem som tog det. Du slipper låtsas.
sätt: i1_beslut = styrelsen
logg: Du bad att någon från styrelsen förklarar beslutet.
nästa: I1.kvall

## I1.kvall: Lördag kväll
läge: övning
klocka: lördag 19.40

Barnen ska sova. Den yngsta har feber igen, inte lika hög, och vill ha vatten med sugrör. Det är halv åtta. Du har fortfarande inte öppnat mejlet med spelschemat.

[om i1_lofte_ikvall] tanke: Du lovade Mira tider före klockan 20.

[om inte i1_lofte_ikvall] tanke: Det finns ingenting du måste göra i kväll.

### val skicka: Öppna mejlet och skicka tider och samlingsplats till Mira nu
detalj: Tio minuter, och du sitter vid datorn medan barnet ropar på dig från sovrummet.
om: i1_lofte_ikvall
tid: 10
förtroende: mira +1
sätt: i1_holl
bedöm: F2.R3 visat: Du höll en konkret tid en kväll när du var trött och hade annat att göra. Andra gången du lovar Mira något har det betydelse.
logg: Du skickade tiderna till Mira 19.50.
nästa: I1.jonna_kvall

### val imorgon: Skicka det i morgon bitti i stället, när du har läst schemat ordentligt
detalj: Du är trött, och ett mejl om tider och samlingsplats ska vara rätt. Det blir bättre i morgon.
om: i1_lofte_ikvall
förtroende: mira -1
bedöm: F2.R3 ej: Det var andra gången på en vecka du lovade Mira besked vid en viss tid. Att skjuta upp nu gör två brutna löften av ett.
logg: Du väntade med tiderna till söndag morgon.
nästa: I1.jonna_kvall

### val vila: Gå och lägg dig
detalj: Det har varit en lång dag.
om: inte i1_lofte_ikvall
logg: Du gick och lade dig.
nästa: I1.jonna_kvall

## I1.jonna_kvall: Söndag kväll, hos Jonna
läge: övning
klocka: söndag 18.05
perspektiv: jonna

Jonna sitter vid köksbordet i sin studentlägenhet med datorn. Hon skriver en uppsats till måndag om något med statistik, och det är det sista hon vill göra. En kopp te har kallnat bredvid tangentbordet.

[om i1_namn = tillsammans] notis: Henrik till Jonna, 17.58: ”Bra att ni såg det där med testdagen. Vill du hjälpa mig gå igenom resultaten på tisdag?”

[om i1_namn = tillsammans] Jonna läser meddelandet två gånger. Hon svarar ”Absolut!” och lägger till en tumme.

[om i1_namn = inget] notis: Henrik i tränarnas chatt, 17.55: ”Utskicket av listorna flyttas till tisdag. Vi kollar några resultat först.”

[om i1_namn = inget] Jonna släpper telefonen, som hon har hållit i under hela samtalet. Sedan undrar hon om någon någonsin kommer att veta att det var hon som såg det.

[om i1_namn = pekat] notis: Henrik till Jonna, 17.40: ”Hörde att du tyckte att mina listor var fel. Du kunde ha sagt det till mig direkt.”

[om i1_namn = pekat] Jonna skriver ett svar och raderar det. Sedan ett till. Hon skickar inget.

[om i1_namn = vagt] notis: Föräldragruppen, 18.00: Listorna har skickats ut.

[om i1_namn = vagt] Jonna ser Alvas namn under grupp 3. Hon stänger datorn.

[om i1_namn = chatt] Jonnas telefon har plingat hela eftermiddagen. Två tränare har skrivit till henne privat och frågat om det var hon som hittade felet. Henrik har inte skrivit något alls.

[om i1_namn = mote] notis: Föräldragruppen, 18.00: Listorna har skickats ut.

[om i1_namn = mote] Jonna ser Alvas namn under grupp 3. I morgon ska du ta upp det på mötet. Hon vet inte om hon vill vara där.

### val vidare: Tillbaka till dig själv
nästa: I1.mote

## I1.mote: Föräldramötet
läge: övning
paus: ja
klocka: måndag vecka 2 18.30

Trettio föräldrar i klubbstugan. Det luktar kaffe och blöta jackor, och någon har bakat kladdkaka som står på ett papper vid dörren. Stolarna räcker inte; några står längs väggen under lagfotona. Henrik förklarar nivågrupperna med en powerpoint som är lite för liten för att läsas från bakre raden.

[om i1_beslut = bakom] Efteråt frågar en pappa dig vad du själv tycker. Du säger att du har frågor som du tar med Henrik, och att barnen ska få pröva ett halvår. Han nickar.

[om i1_beslut = arlig] Efteråt frågar en pappa dig vad du själv tycker. Du säger att du har frågor om det. Tre föräldrar ställer sig runt dig, och snart handlar samtalet om hur man kan stoppa beslutet.

[om i1_beslut = styrelsen] Henrik förklarar beslutet själv. När en mamma frågar vad lagets ledare tycker, tittar alla på dig.

[om i1_holl] Mira sitter längst bak. Hon nickar åt dig när ni möts.

[om besökt I1.kvall och inte i1_holl och i1_lofte_ikvall] Mira sitter längst bak och tittar inte åt ditt håll.

### val slut: Mötet är slut
nästa: I1.slut

## I1.slut: Efteråt
läge: övning

efterord: Bedömningen gäller vad du valde och vad du visste. Hur Henrik, Mira och Jonna reagerade är följder, inte betyg.

efterord: Att genomföra ett beslut du inte fattat bedöms inte än. Där fanns tre rimliga vägar, och var och en hade ett pris.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

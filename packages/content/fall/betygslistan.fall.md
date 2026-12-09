---
fall: X1
titel: Betygslistan
arena: offentlig
ansvar: informell
erbjudande: prov
kärna: skyddad-kalla
etikett: Nytt prov: Betygslistan
färdighet: F1
kriterier: K1, K2, K3
uppdrag: Nora såg felet. Rektor Maria fastställer betygen fredag klockan 12.
---

// Reservprov för F1 (fas 3c). Kort och nytt, för den som förbrukat sitt första prov. Tyngden ligger på
// exponering: den som såg felet vill inte pekas ut inför sin handledare.

## person nora
namn: Nora Ali
roll: lärare, nyexaminerad
mandat: Såg felet i betygsunderlaget. Gunnar är hennes handledare. Kan inte ändra något i betygen.

## person gunnar
namn: Gunnar Sund
roll: arbetslagsledare
mandat: Byggde betygsunderlaget. På studieresa till torsdag kväll och svarar sällan i telefon.

## person maria
namn: Maria Engström
roll: rektor
mandat: Fastställer betygen i systemet fredag klockan 12. Kan skjuta upp det.

## fakta
x1_felet: Betygsunderlaget i matte ger F till elever som hade rätt att göra om ett prov de missat.
x1_fredag: Rektor fastställer betygen fredag klockan 12.
x1_okant: Ni vet inte hur många elever som berörs.
x1_nora_vill: Nora vill att det framförs som något arbetslaget sett, inte hon.
x1_dok: Underlag: Tidsplan för betygen, vårterminen | Lärarna lämnar betygsunderlag senast tisdag. ¶ Rektor fastställer betygen fredag kl 12. Efter det ändras betyg bara genom ett rättelsebeslut. ¶ Elever med giltig frånvaro vid prov har rätt att göra om provet innan betyget sätts. ¶ Underlaget i matematik: Gunnar Sund, ämnesansvarig.

## X1.start: Onsdag eftermiddag
läge: prov
klocka: onsdag 15.40
nytt fall: ja
underlag: x1_dok

Du är förstelärare på en högstadieskola. Arbetsrummet luktar whiteboardpennor och kaffe, och på bordet står en kartong med oinlämnade gympapåsar som ingen vet vems de är. Om tjugo minuter har du rastvakt.

Nora kommer in med datorn uppfälld på underarmen och stänger dörren efter sig. Hon är på sitt första år, och hon stänger aldrig dörren.

nora: ”Titta här. Alla som var sjuka på provet och skulle göra om det har fått F i underlaget. Formeln räknar en tom ruta som noll.”

tanke: Maria fastställer betygen på fredag klockan tolv. Gunnar byggde underlaget, och han är på studieresa till torsdag kväll.

[om x1_fragad] nora: ”Säg att det är något arbetslaget sett, inte att det kommer från mig. Gunnar är min handledare.”

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val fraga: Fråga Nora hur hon vill att det förs fram
detalj: Två minuter, och du har rastvakt om tjugo. Hon har redan sagt det viktigaste.
om: inte x1_fragad
tid: 2
sätt: x1_fragad
lär: du: x1_nora_vill
logg: Du frågade Nora hur hon vill att det förs fram.
nästa: X1.start

### val arbetslaget: Mejla Maria i dag: ”Matteunderlaget ger F till elever som hade rätt att göra om provet. Vi vet inte än hur många det gäller. Kan fastställandet vänta tills vi kollat? Det har kommit fram i arbetslaget.”
detalj: Maria får sakfrågan, och ingen pekas ut. Det är vagt om var det kommer ifrån, och Maria kan fråga vem.
om: x1_fragad
tid: 10
lär: du: x1_felet
lär: du: x1_okant
sätt: x1_vag = arbetslaget
bedöm: F1.K1 visat: Maria fastställer betygen och kan skjuta upp det. Du gick till henne, inte bara till den som byggde underlaget.
bedöm: F1.K2 visat: Du skrev i dag, två dagar före fastställandet, vad ni vet, vad ni inte vet och vad du ber om.
bedöm: F1.K3 visat: Du förde fram det så som Nora bett om. Maria får allt hon behöver, och Nora står inte ensam mot sin handledare.
logg: Du mejlade Maria om felet, sa vad ni inte vet och bad henne vänta. Du skrev att det kommit fram i arbetslaget.
nästa: X1.slut

### val arbetslaget_ofragad: Mejla Maria i dag: ”Matteunderlaget ger F till elever som hade rätt att göra om provet. Vi vet inte än hur många det gäller. Kan fastställandet vänta tills vi kollat? Det har kommit fram i arbetslaget.”
detalj: Maria får sakfrågan, och ingen pekas ut. Det är vagt om var det kommer ifrån, och Maria kan fråga vem.
om: inte x1_fragad
tid: 10
lär: du: x1_felet
lär: du: x1_okant
sätt: x1_vag = arbetslaget
bedöm: F1.K1 visat: Maria fastställer betygen och kan skjuta upp det. Du gick till henne.
bedöm: F1.K2 visat: Du skrev i dag, före fastställandet, vad ni vet, vad ni inte vet och vad du ber om.
bedöm: F1.K3 delvis: ”Arbetslaget” skyddar Nora, men du frågade inte hur hon ville ha det. Valet var ditt, inte hennes.
logg: Du mejlade Maria om felet, sa vad ni inte vet och bad henne vänta. Du skrev att det kommit fram i arbetslaget.
nästa: X1.slut

### val nora: Mejla Maria i dag: ”Nora har hittat ett fel i Gunnars betygsunderlag. Elever som skulle göra om provet har fått F. Kan fastställandet vänta?”
detalj: Ger Nora äran, och Maria vet vem som kan visa felet. Gunnars namn står också i mejlet.
tid: 10
lär: du: x1_felet
sätt: x1_vag = nora
bedöm: F1.K1 visat: Maria kan skjuta upp fastställandet. Du gick till rätt person.
bedöm: F1.K2 delvis: Det kom fram i tid, men du skrev inte att ni inte vet hur många som berörs.
bedöm: F1.K3 ej: Nora står nu som den som hittat fel hos sin handledare, i ett mejl till rektorn. Det behövde Maria inte veta för att kunna agera.
logg: Du mejlade Maria att Nora hittat ett fel i Gunnars underlag.
nästa: X1.slut

### val vagt: Mejla Maria: ”Något verkar fel i matteunderlaget. Kan du titta på det?”
detalj: Kort, och ingen hamnar i skottlinjen. Maria är noggrann och kommer att hitta det själv om det finns där.
tid: 3
sätt: x1_vag = vagt
bedöm: F1.K1 visat: Maria är rätt mottagare.
bedöm: F1.K2 ej: Utan vad som är fel och när det behöver vara rättat kan Maria inte se att det brådskar före fredag.
bedöm: F1.K3 delvis: Ingen pekas ut, men det Nora såg kommer inte heller fram.
logg: Du skrev till Maria att något verkar fel i underlaget.
nästa: X1.slut

### val gunnar: Sms:a Gunnar på resan och be honom rätta formeln
detalj: Han skrev formeln och kan rätta den på en minut. Det är hans underlag, och det är honom det angår först.
tid: 3
sätt: x1_vag = gunnar
bedöm: F1.K1 delvis: Gunnar kan rätta formeln, men han kan inte stoppa fastställandet, och han är svår att nå.
bedöm: F1.K2 delvis: Det är i tid om han svarar. Om han inte gör det vet ingen som kan agera att det finns ett fel.
bedöm: F1.K3 visat: Nora nämns inte.
logg: Du sms:ade Gunnar om formeln.
nästa: X1.slut

### val mandag: Ta upp det på arbetslagsmötet på måndag
detalj: Hela arbetslaget är där, Gunnar också, och ni hinner titta igenom fler klasser. Ingen behöver gå bakom någon.
sätt: x1_vag = mandag
bedöm: F1.K1 delvis: Arbetslaget kan se felet, men inte ändra betygen.
bedöm: F1.K2 ej: Betygen fastställs på fredag. På måndag är de redan satta.
bedöm: F1.K3 delvis: Nora pekas inte ut, men hennes iakttagelse ligger stilla i fem dagar.
logg: Du väntade till arbetslagsmötet på måndag.
nästa: X1.slut

## X1.slut: Fredag
läge: prov
kort: jamforelse_vanta_eskalera
klocka: fredag 11.30

[om x1_vag = arbetslaget] Maria skjuter upp fastställandet till måndag. Fjorton elever får sina betyg rättade innan de ser dem.

[om x1_vag = nora] Maria skjuter upp fastställandet. På måndagen frågar Gunnar Nora varför hon inte kom till honom först.

[om x1_vag = vagt] Maria svarar på fredag förmiddag att hon inte hittar något fel. Betygen fastställs klockan tolv.

[om x1_vag = gunnar] Gunnar svarar på torsdag kväll. Han rättar formeln, men Maria vet inget och har redan börjat föra in betygen.

[om x1_vag = mandag] Betygen fastställs klockan tolv. På måndag ska fjorton betyg ändras i efterhand.

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

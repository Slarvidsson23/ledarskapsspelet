---
fall: G2
titel: Nattens läkemedel
arena: offentlig
ansvar: informell
erbjudande: prov
kärna: rutin
etikett: Nytt prov: Nattens läkemedel
färdighet: F3
kriterier: U1, U2, U3
uppdrag: Du är sjuksköterska och ombud för patientsäkerhet. Enhetschefen Britt vill ha ett förslag på en rutin till nästa arbetsplatsträff.
---

// Prov för F3. Samma förmåga som i Rutinen för avvikelser, i vården och med andra villkor.

## person britt
namn: Britt Olsson
roll: enhetschef
mandat: Beslutar om rutiner på avdelningen. Har arbetsplatsträff om tolv dagar.

## person omar
namn: Omar Nasser
roll: nattsjuksköterska
mandat: Arbetar natt tre veckor av fyra. Har aldrig varit på en arbetsplatsträff.

## fakta
g2_monster: Fyra gånger den senaste månaden gavs en nattlig dos mer än en timme för sent. Alla fyra gånger var det natten mellan skiftbyten.
g2_natt: Nattpersonalen är aldrig med på arbetsplatsträffarna.
g2_dok: Underlag: Avvikelserapport från i natt | Dos ordinerad kl 22.00 gavs kl 23.30. Patienten opåverkad. ¶ Orsak enligt rapporten: ”Hög arbetsbelastning.” ¶ Rapporterad av: nattsjuksköterskan. ¶ Arbetsplatsträff: torsdag 13.00–14.30 i konferensrummet.

## G2.start: Måndag morgon
läge: prov
klocka: måndag 08.10
nytt fall: ja
underlag: g2_dok

britt: ”I natt gavs en dos en och en halv timme för sent igen. Kan du ta fram ett förslag på en rutin till arbetsplatsträffen?”

[om omspel] tanke: Omspel: du känner redan fallet, så det räknas som övning. Inga ledtrådar eller omval.

[om inte omspel] tanke: Provläge: inga ledtrådar och inga omval.

### val monster: Gå igenom avvikelserna och journalerna för den senaste månaden
detalj: Kostar en eftermiddag.
tid: 240
lär: du: g2_monster
bedöm: F3.U1 visat: Du undersökte om det hänt förut och hittade mönstret: det händer natten mellan skiftbyten. Det är det rutinen ska ändra.
logg: Du gick igenom månadens avvikelser.
nästa: G2.forslag

### val senaste: Fråga nattsjuksköterskan som jobbade i natt vad som hände
detalj: Kostar tio minuter.
tid: 10
bedöm: F3.U1 delvis: Du får veta vad som hände i natt, men inte om det har hänt förut eller när.
logg: Du frågade om nattens dos.
nästa: G2.forslag

### val paminnelse: Sätt upp en lapp i läkemedelsrummet: ”Glöm inte nattdoserna!”
detalj: Kostar fem minuter.
tid: 5
bedöm: F3.U1 ej: Lappen svarar på det senaste fallet. Den säger inget om varför doserna blir sena, och därför inte om den hjälper.
logg: Du satte upp en lapp i läkemedelsrummet.
nästa: G2.forslag

## G2.forslag: Förslaget
läge: prov
klocka: torsdag vecka 2 14.00

[om vet du g2_monster] tanke: Det är alltid natten mellan två skift. Ingen från natten är någonsin med på arbetsplatsträffarna.

Arbetsplatsträffen är på fredag nästa vecka.

### val natt_med: Gör förslaget tillsammans med Omar och en till från natten, på deras tid, och visa Britt innan träffen. Förslaget: en kort överlämning klockan 21.30 med en rad för nattdoserna, som Britt följer upp om en månad.
detalj: Kostar två nattpass med extra tid, och Britt behöver godkänna övertid.
tid: 30
lär: du: g2_natt
bedöm: F3.U2 visat: De som ska använda rutinen formade den, på en tid när de kunde vara med, och Britt såg den innan hon ska besluta.
bedöm: F3.U3 visat: En rad i en överlämning som redan finns, vid den tid då felet uppstår, och en bestämd uppföljning om en månad.
logg: Du gjorde förslaget med nattpersonalen och visade Britt.
nästa: G2.slut

### val apt: Lägg fram ett förslag på arbetsplatsträffen och låt alla tycka till där
detalj: Kostar ingenting extra.
tid: 10
bedöm: F3.U2 delvis: Alla på träffen kan tycka till, men nattpersonalen är aldrig där. De som ska använda rutinen är inte med.
bedöm: F3.U3 delvis: Förslaget kan bli bra, men det finns ingen bestämd uppföljning.
logg: Du lade fram förslaget på arbetsplatsträffen.
nästa: G2.slut

### val checklista: Skriv en checklista med femton punkter för nattens läkemedel och be Britt besluta den
detalj: Kostar en timme av din tid.
tid: 60
bedöm: F3.U2 ej: Britt kan besluta, men ingen från natten har varit med. Det är de som ska bocka av femton punkter klockan tre på natten.
bedöm: F3.U3 ej: Femton punkter är för mycket för det som händer i ett enda moment, och det finns ingen uppföljning.
logg: Du skrev en checklista och bad Britt besluta den.
nästa: G2.slut

## G2.slut: En månad senare
läge: prov
kort: kalla_rutiner, jamforelse_snabbt_forankrat

[om vet du g2_natt] Avvikelserapporten för månaden visar en sen nattdos i stället för fyra.

[om inte vet du g2_natt] Avvikelserapporten för månaden ser ut ungefär som förra.

tanke: Provet är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

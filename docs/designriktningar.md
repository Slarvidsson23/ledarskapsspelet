# Två designriktningar för Ledarskapslyftet

Underlag för att välja ny design. Skisserna finns på designytan *Ledarskapslyftet – två designriktningar*
(Claude-artifakt), med hem, scen, efter fallet och mobil för båda riktningarna.

## Varför ny design

Gränssnittet byggdes för en liten pilot med ett kapitel och två färdigheter. Sedan dess har tjänsten fått
fyra färdigheter, sju arenor, perspektiv, kurser, evidensbank, statistik, laboratorium, experiment,
personsidor och omspel. Det syns:

- **Navigationen är platt och full.** Nio poster i toppmenyn (Tillbaka, Hem, Spela, Återblick, Utveckling,
  Profil, Kurser, Evidens, Om spelet) och fyra dolda vyer (laboratoriet, personer, minnen, kurssidor). På
  mobil bryts menyn.
- **Samma sak bor på flera ställen.** Diplom, medaljer och relationer finns både i Utveckling och Profil;
  status för färdigheterna i knutpunkten, profilen, hemvyn och utvecklingen.
- **Hierarkin i scenen konkurrerar.** Sidopanelen med läget, löften och personer tävlar med texten, och
  knutpunkten är en lång lista.
- **Ingen egen identitet.** En serif i rubrikerna och en grön accent; 2 200 rader CSS som vuxit fram vy för vy.
- **Omspelbarheten syns dåligt.** Vägar man inte gått, perspektiv och jämförelser ligger gömda i
  utfällbara listor.

## Gemensamt för båda riktningarna

- **Fem rum i stället för nio menyposter.** Allt hamnar i ett av fem rum; resten nås inifrån dem.
- **En sak, ett ställe.** Resan (färdigheter, diplom, medaljer, spegel, statistik) samlas i ett rum. Profilen
  blir inställningar och ledarfrågorna.
- **Nästa handling överst, alltid.** Varje vy har en primär knapp ovanför vecket, också på mobil.
- **Omspel som en del av berättelsen.** Efter varje fall visas vägarna: den som räknas, de som provats och
  de som ännu är okända. Okända vägar har en fråga som väcker nyfikenhet, inte ett svar.
- **Ett designsystem i tokens.** Färger, typografi, avstånd och komponenter som variabler, så att tjänsten kan
  byta riktning utan att skriva om vyerna. Ljust och mörkt tema byggs från samma tokens.
- **Tillgänglighet som krav.** Kontrast 4,5:1, mål på minst 44 px, riktiga knappar och länkar, rubriker i
  ordning, ingen information bara i färg.

## A · Romanen – en bok du spelar

**Tema.** Berättelsen först. Papper, bläck och marginalanteckningar. Newsreader för texten, Inter för
gränssnittet. Varm papperston, mörk bläckgrön accent, oxblod sparsamt för det som är nytt.

**Navigation.** En lugn toppmeny med fyra rum: *Berättelsen* (innehållsförteckning och läsning),
*Människorna* (ensemblen och personsidorna), *Din resa* (färdigheter, spegel, statistik, diplom, medaljer)
och *Biblioteket* (kurser, evidens, laboratoriet). På mobil en meny bakom en knapp.

**Hierarki.** Hemmet är en innehållsförteckning: *Fortsätt läsa* med senaste raden ur berättelsen, kapitlen
med status (läst, du är här, öppnas senare, i dimma) och andra röster (perspektiv). Ensemblen till höger med en
rad om vad varje person väntar på. Scenen är en boksida: texten i en smal spalt, marginalen med vem som är i
rummet, det du vet och dina löften, och valen som numrerade vägar i slutet.

**Nyfikenhet och engagemang.** Kapitel i dimma med titlar som antyder. Personerna har en egen rad på hemmet.
Perspektiv presenteras som andra röster i samma bok.

**Omspel.** Efter varje kapitel ett efterord med det du visade och en *grenkarta*: din väg heldragen, provade
vägar streckade, okända vägar i dimma med en fråga. *Prova en annan väg* och *Vad hade ändrat ditt beslut?*
ligger direkt under kartan.

**Passar** den som vill läsa och leva sig in. Starkast för visionen om skönlitteratur.
**Risk:** kan kännas långsam för den som vill öva snabbt; statistik och kurser måste hållas lätta att hitta.

## B · Studion – en arbetsdag du tränar i

**Tema.** Arbetsdagen. Inkorg, kalender, chatt och löften. Space Grotesk för rubriker, Inter för text.
Neutral grund, en blå handlingsfärg, bärnsten för prov och en egen färg per arena.

**Navigation.** Vänsterlist på dator och flikar längst ner på mobil: *Idag*, *Berättelse*, *Träning*,
*Bibliotek* och *Jag*.

**Hierarki.** *Idag* är det som väntar: inkorgen med meddelanden från personerna (sidouppdrag och nya
arenor), pågående fall med förlopp, ditt fokus, veckans experiment och läget i siffror. Scenen är ett
arbetsfönster: berättelsen med repliker som meddelanden och kalenderhändelser, sammanhanget till höger
(i rummet, det du vet, löften) och en mörk docka nederst med valen och säkerhetsfrågan.

**Nyfikenhet och engagemang.** Meddelanden som drar in i nästa fall, en kompetenskarta där nivåerna som ännu
inte finns är streckade och de som går att upptäcka är gråa. Korta övningar på fem minuter.

**Omspel.** *Vägträd* per fall under *Jag*, med vald väg, utforskad väg och de andra. Knappen *Vad om?* leder
till laboratoriet. Ledarskapsspegeln bredvid.

**Passar** den som vill träna ofta och kort, och grupper i workshop. Starkast för överblick och vana.
**Risk:** kan kännas som ett verktyg mer än en berättelse; prosan måste få plats och inte bli chattbubblor rakt
av.

## Jämförelse

| | A · Romanen | B · Studion |
| --- | --- | --- |
| Känsla | Litterär, lugn, inlevelse | Modern, aktiv, överblick |
| Navigation | Fyra rum i toppmeny | Fem rum, vänsterlist och flikar nederst |
| Hem | Innehållsförteckning och ensemble | Idag: inkorg, pågående, fokus |
| Scen | Boksida med marginal | Arbetsfönster med docka |
| Omspel | Grenkarta efter varje kapitel | Vägträd och Vad om? |
| Mobil | Läsning först, valen i ett blad | Flikar och kort |
| Bäst för | Visionen om skönlitteratur | Vana, korta pass, workshop |

Båda går att kombinera: Romanens scen och efterord i Studions skal är en tredje väg som behåller läsningen och
ger överblicken.

## Genomförande, oavsett riktning

1. **Tokens och skal.** Ett designsystem i CSS-variabler (färg, typ, avstånd, radie, skugga), ljust och mörkt,
   och ett nytt skal med de nya rummen. Gamla adresser pekar om till de nya.
2. **Rummen.** Slå ihop Utveckling och Profil till resan; samla kurser, evidens och laboratoriet i biblioteket;
   hemmet blir startpunkten.
3. **Scenen och efter fallet.** Ny scenlayout, valen, säkerhetsfrågan och efterordet med grenkarta eller
   vägträd. Kräver att motorn kan lista ett falls vägar (för de okända behövs bara antal och en fråga).
4. **Komponenter.** Knappar, kort, taggar, porträtt, statusmärken, staplar och tabeller som en gemensam
   uppsättning; ta bort de vystyrda stilarna.
5. **Kontroll.** axe i alla vyer, 320 och 390 px, tangentbord, mörkt läge, och ett kort test med deltagare
   innan bytet.

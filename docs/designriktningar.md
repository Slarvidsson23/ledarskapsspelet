# Designriktningar för Ledarskapslyftet

Underlag för att välja ny design. Skisserna finns på designytan *Ledarskapslyftet – designriktningar*
(Claude-artifakt). A och B är ritade för dator först med en mobilvy var. C och D är ritade för mobilen först,
med tre mobilvyer och en datorvy var. E och F bygger vidare på Romanen och är gjorda för att möta dess
risk: att den känns långsam och att statistik och kurser blir svåra att hitta.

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

## Gemensamt för alla riktningar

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

## C · Spåret – mobil först, en berättelse i ditt flöde

**Tema.** Mörkt, lugnt och modernt som en bra ljudboks- eller träningsapp. Sora för rubriker, Inter för text.
Nästan svart grund, en korallfärg för det du ska göra nu och mint för det som är klart.

**Navigation.** Tre flikar nederst på mobilen: *Spåret*, *Resan* och *Biblioteket*. På datorn blir de en smal
list till vänster. Allt annat nås inifrån de tre rummen.

**Hierarki.** Hemmet är ett enda stort kort: *Fortsätt* med kapitel och scen. Under det ligger spåret som en
vertikal linje med klara, pågående och kommande kapitel, och sidouppdragen från personerna. Scenen är byggd för
en tumme: förloppet överst som i stories, prosan i stor text och valen i ett nederblad med säkerhetsfrågan
först.

**Nyfikenhet och engagemang.** Kommande kapitel visas streckade med titel men utan innehåll. Sidouppdrag
dyker upp som korta inbjudningar (”Samira vill prata”). Ett pass ryms i en paus på fem till tio minuter.

**Omspel.** Efter varje kapitel: *Det här visade du*, och en vågrät karusell med vägarna i kapitlet: din väg,
de du provat och de som är okända. *Prova en annan väg* ligger bredvid *Nästa*.

**Passar** den som spelar i telefonen i korta pass. Starkast för vana och fokus.
**Risk:** mörkt tema och få rum kan dölja bredden (biblioteket, statistiken); kräver ett ljust läge också.

## D · Platserna – en värld att röra sig i

**Tema.** Arenorna som platser på en stiliserad karta: Kontoret, Klubbstugan, Pappas kök och Boendet. Plus
Jakarta Sans. Ljus kall grund, en egen färg per plats och rundade, mjuka former.

**Navigation.** Tre flikar nederst på mobilen: *Karta*, *Människor* och *Resan*. På datorn en flikrad överst
med *Biblioteket* som fjärde. Man går till en plats och ser vad som händer där.

**Hierarki.** Kartan visar var något väntar (”2 väntar”) och vilka platser som är låsta. Ett nederblad säger
var du senast var och tar dig dit. Platssidan har personerna, det som pågår och det som hänt där med vägar
kvar. Scenen har repliker i bubblor med avatar, ett aktivt löfte som påminnelse och stora val som piller.

**Nyfikenhet och engagemang.** Platser som öppnas senare, nya röster (perspektiv) som märks på platsen, och
personer som återkommer mellan fallen. Världen känns befolkad.

**Omspel.** *Det som hänt här* på varje plats listar tidigare fall med antal vägar kvar och nya röster. Att
gå tillbaka till en plats är att spela om.

**Passar** den som vill utforska och följa personerna. Starkast för nyfikenhet och sammanhang.
**Risk:** kartan kan bli dekoration om platserna inte skiljer sig åt i innehåll; repliker i bubblor får inte
ersätta prosan.

## E · Novellsamlingen – Romanen i korta noveller

**Tema.** Samma papper, bläck och Newsreader som Romanen, men boken är en samling noveller. Varje fall är en
novell med lästid utsatt.

**Tempo.** Varje scen finns i två lägen: *Hela texten* och *Kort version* med läget i tre rader, den viktigaste
repliken, ditt löfte och valen. Samma fakta, samma val och samma bedömning; man kan byta mitt i en scen.
*Har du fem minuter?* på hemmet visar övningar, repetition och andra röster med tid utsatt.

**Hittbarhet.** Fyra bokmärken alltid synliga, överst på dator och nederst på mobil: *Läs*, *Öva*, *Resan* och
*Biblioteket*. Hemmet visar läget (7 av 12, fokus) och biblioteket (kurser, forskning, laboratoriet) direkt.

**Kräver** en kort version per scen i skrivformatet, och ett innehållstest som kontrollerar att den korta
versionen innehåller allt som scenens observationer räknar med att spelaren vet. Annars bedöms valet på olika
underlag beroende på läsläge.

**Risk:** två versioner av varje scen är mer att skriva och granska.

## F · Pocketen – en bok i fickan, med register längst bak

**Tema.** Romanen som pocketbok i telefonen. Literata (skriven för läsning på skärm) och Inter, nattblå pärm
och ett senapsgult bokmärke.

**Tempo.** Läsningen blir inte kortare men delas i sidor som ryms på en skärm; man sveper för att bläddra.
Bokmärket säger hur många sidor och minuter som är kvar. *Lösblad* är en sida med ett val, 90 sekunder till tre
minuter. Valen visar sin kostnad (tid och vem som berörs) direkt från fallets text.

**Hittbarhet.** *Registret* längst bak, med sökning över personer, begrepp, forskning, kurser och din
statistik. Namn i texten är fotnoter som leder till personen. På dator ett uppslag med text till vänster och
vägarna till höger.

**Regel.** Ingen statistik bredvid valen, så att den inte styr valet.

**Risk:** svep och sidor kräver bra stöd för tangentbord och skärmläsare, och sidbrytningar måste sättas av
motorn, inte av skärmstorleken.

## G · Romanen i fickan – Romanen och Pocketen sammanslagna

Vald riktning, införd i webbappen i december 2026. Skissad i tre färgvarianter med hem, mobilsida och sidorna
bakom.

**I koden.** Tokens och de tre temana ligger överst i `apps/web/src/app.css`; temat väljs i Ex libris
(`lib/tema.ts`) och följer annars systemets läge. Rummen är `Hem.tsx` (Läs), `Losblad.tsx`, `Resan.tsx` och
`Register.tsx`, och profilen är `ExLibris.tsx`. Gamla adresser (`#utveckling`, `#profil`, `#aterblick`, `#kurser`,
`#evidens`) fungerar och hör till sina rum. Typsnitten Literata och Inter är självvärdade, inte hämtade från
Google.

**Från Romanen:** innehållsförteckningen med kapitel i dimma, Människorna med vad var och en väntar på,
marginalen (löften och ledtrådar), efterordet och vägkartan.

**Från Pocketen:** bokmärket med sidor och minuter kvar, en sida per skärm på mobilen, lösblad, registret med
sökning och fotnoter som leder till personerna.

**Navigation.** *Läs*, *Lösblad*, *Resan* och *Register*. *Ex libris* (profilen) ligger bakom DU uppe till höger.

**Sidorna bakom.**
- *Resan* (tidigare Utveckling) med flikarna *Översikt*, *Återblick* och *Alla val*. Översikten har fyra
  nyckeltal, kriteriekartan (fyra färdigheter × tre kriterier), andel visat över tid, ledarskapsspegeln,
  säkerhet mot utfall i bedömningen och *Mest att vinna* med vardagsprov och forskning.
- *Återblick* visar per fall vad du visste, vad du gjorde och bedömningen per kriterium, med ersatta försök
  streckade. Bredvid finns vägkartan och tabellen över alla bedömda val.
- *Ex libris* (tidigare Profil) har ledarfrågorna, diplom med arenor kvar, medaljer, relationerna över tid
  som små linjer per person och vardagsprovet som pågår.

**Data.** Nivåerna är en skala i en ton (visat mörkt, delvis ljust) och alltid med text. *Ännu ej visat* är
streckat, inte en egen färg. Ingen statistik bredvid valen.

**Färgvarianter** från samma tokens:
- *Papper och bläck*: varm papperston och bläckgrönt, som Romanen.
- *Nattblå pärm*: ljusare papper och nattblått, som Pocketen.
- *Kvällsläsning*: mörk varm grund och salviagrönt.

Alla tre har ett senapsgult bokmärke, och alla textpar har kontrast på minst 4,5:1.

## Jämförelse

| | A · Romanen | B · Studion | C · Spåret | D · Platserna | E · Novellsamlingen | F · Pocketen |
| --- | --- | --- | --- | --- | --- | --- |
| Känsla | Litterär, lugn, inlevelse | Modern, aktiv, överblick | Mörk, fokuserad, app | Ljus, lekfull, värld | Litterär, med två tempon | Litterär, i fickan |
| Navigation | Fyra rum i toppmeny | Fem rum, vänsterlist och flikar nederst | Tre flikar, smal list på dator | Tre flikar, flikrad på dator | Fyra bokmärken | Fyra flikar och sökning |
| Hem | Innehållsförteckning och ensemble | Idag: inkorg, pågående, fokus | Ett Fortsätt-kort och spåret | Karta med platser | Fortsätt, fem minuter, läget | Bokmärket, lösblad, registret |
| Scen | Boksida med marginal | Arbetsfönster med docka | Stor text, valen i nederblad | Repliker i bubblor, val som piller | Hela texten eller kort version | En sida per skärm, vägar med kostnad |
| Omspel | Grenkarta efter varje kapitel | Vägträd och Vad om? | Vägkarusell efter kapitlet | Det som hänt här, per plats | Vägar kvar per novell | Vägar kvar i registret |
| Mobil | Läsning först, valen i ett blad | Flikar och kort | Byggd för tummen först | Byggd för tummen först | Bokmärken nederst | Byggd för tummen först |
| Bäst för | Visionen om skönlitteratur | Vana, korta pass, workshop | Korta pass i telefonen | Utforska och följa personer | Både läsare och den som vill öva snabbt | Läsning i telefonen, snabbt att hitta |

Riktningarna går att kombinera. Två par ligger nära: Romanens scen och efterord i Spårets skal ger läsningen i
mobilen, och Platsernas karta som ingång till Studions arbetsdag ger både värld och överblick.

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

---
fall: N8
titel: Hemkomsten
arena: offentlig
spår: norrsund
ansvar: samordnare
erbjudande: prov
efter: N7
etikett: Spåret i Norrsund, steg D: Hemkomsten
färdighet: F15
kriterier: X1, X2, X3
uppdrag: Gunvor ligger på lasarettet efter ett fall och skrivs ut på fredag. Hon vill hem. Hemtjänsten, hemsjukvården och du ska få det att hålla. Ingen av er bestämmer över de andra.
---

// Spåret i Norrsund, fall 8 av 8 (steg D, F15, prov). Gunvors båge slutar här. Om spelaren ringde Linnea i
// Gunvors önskan svarar hon nu. Om spelaren lovade Björkgården kommer det tillbaka. Det lockande felet är att
// göra sin egen del perfekt (ett nytt beslut) och låta hemtjänst och hemsjukvård lösa resten var för sig.

## person ellinor
namn: Ellinor Viklund
roll: distriktssköterska i hemsjukvården, regionen
mandat: Ansvarar för Gunvors läkemedel efter hemkomsten och kan delegera till hemtjänstens personal. Har aldrig träffat Linnea.

## fakta
n8_lakemedel: Gunvor har fått ett nytt blodförtunnande läkemedel som ska ges på kvällen. Hemtjänsten får inte ge det utan delegering från hemsjukvården.
n8_tove: Ellinor och Linnea har aldrig pratat med varandra. Hemsjukvården och hemtjänsten kommunicerar via utskrivningssystemet, där meddelanden läses med ett par dagars fördröjning.
n8_sip: En samordnad individuell plan, SIP, kan kallas av kommunen eller regionen när någon behöver insatser från båda.
dok_utskrivning: Underlag: Utskrivningsmeddelande, lasarettet | Gunvor Ek, 91 år. Fallskada höft, opererad. ¶ Planerad utskrivning: fredag kl. 11. ¶ Ny medicinering: blodförtunnande, kvällsdos. ¶ Kommunens insatser: hemtjänst enligt tidigare beslut (kvällsbesök finns). ¶ Hemsjukvård: distriktssköterska Ellinor Viklund.

## N8.start: Tisdag
läge: prov
klocka: tisdag vecka 9 09.15
nytt fall: ja
underlag: dok_utskrivning
kort: kalla_samordna, jamforelse_formell_informell

Utskrivningsmeddelandet kom i går kväll. Gunvor föll i hallen för tolv dagar sedan och opererades för höften. Hon ska hem på fredag.

[om n2_gunvor] Hon ringde dig själv från lasarettet, på sjukhusets telefon. ”Jag vill hem. Det var du som frågade mig, så nu säger jag det till dig.”

[om n2_lofte] Marianne har mejlat. ”Du lovade Björkgården. Nu har det hänt igen.”

[om inte n2_gunvor och inte n2_lofte] Marianne har ringt två gånger och lämnat meddelanden. Gunvor har inte ringt.

Gunvor har kvällsbesök sedan i höstas. Nu har hon ett nytt läkemedel som ska ges på kvällen.

tanke: Kvällsbesöken är hemtjänstens. Läkemedlet är hemsjukvårdens. Beslutet är mitt.

### val beslut: Fatta ett nytt beslut med mer tid på kvällen, så att hemtjänsten hinner med läkemedlet
detalj: Det är det du kan göra, och du kan göra det i dag. Det ser ut som att du tar ansvar för helheten.
tid: 15
bedöm: F15.X1 ej: Mer tid hjälper inte om hemtjänsten inte får ge läkemedlet. Det beror på en delegering från hemsjukvården, och den har ingen ordnat. Du gjorde din del bättre och lät problemet ligga kvar mellan de andra två.
logg: Du fattade ett nytt beslut med mer tid på kvällen.
nästa: N8.kontakt

### val system: Skriv i utskrivningssystemet att kvällsbesök finns och att hemtjänsten kan ta läkemedlet
detalj: Det är så det ska gå till, och då står det dokumenterat. Lasarettet och hemsjukvården läser där.
tid: 5
bedöm: F15.X1 delvis: Du ser att läkemedlet hänger ihop med kvällsbesöken, men du utgår från att hemtjänsten får ge det. Det beror på en delegering som ingen har frågat om.
logg: Du skrev i systemet att hemtjänsten kan ta läkemedlet.
nästa: N8.kontakt

### val kedjan: Ta reda på vem som ska ge läkemedlet på kvällen, och vad som krävs för att hemtjänsten ska få göra det
detalj: Det tar en förmiddag med samtal till två organisationer som inte är dina. Det är inte din uppgift att ordna delegering.
tid: 40
sätt: n8_kedjan
lär: du: n8_lakemedel
bedöm: F15.X1 visat: Du såg kedjan: ditt beslut, hemtjänstens besök och hemsjukvårdens delegering hänger ihop, och den svagaste länken avgör om Gunvor får sitt läkemedel.
logg: Du tog reda på vem som ska ge läkemedlet och vad som krävs.
nästa: N8.kontakt

## N8.kontakt: Mellan två organisationer
läge: prov
klocka: tisdag vecka 9 11.30

[om förtroende linnea > 0] Linnea svarar på första signalen. ”Är det Gunvor? Jag såg utskrivningen.” Hon vet att hennes personal inte får ge läkemedlet. Hon har skrivit till hemsjukvården i systemet, i går.

[om förtroende linnea <= 0] Linnea svarar inte. Du lämnar ett meddelande. Hon ringer tillbaka efter lunch och låter misstänksam: ”Vad har gått fel nu?” Hon vet att hennes personal inte får ge läkemedlet.

Ingen i hemsjukvården har svarat. Ellinor Viklund heter distriktssköterskan. Linnea har aldrig pratat med henne.

### val vanta: Vänta på att hemsjukvården svarar i systemet. Det är deras sak att delegera.
detalj: Det är den formella vägen, och den är dokumenterad. Du har gjort det du kan.
tid: 0
bedöm: F15.X3 ej: Systemet läses med dagars fördröjning, och utskrivningen är på fredag. Kontakten som behövs finns inte, och du väntade på att den skulle uppstå av sig själv.
logg: Du väntade på att hemsjukvården svarar i systemet.
nästa: N8.overlamning

### val vidarebefordra: Ring hälsocentralen och be dem hälsa till Ellinor att hon ska höra av sig till Linnea
detalj: Det går fort, och då är det deras sak.
tid: 5
bedöm: F15.X3 delvis: Du försökte skapa kontakten, men via en växel och ett meddelande som kan stanna där. De två som behöver tala har fortfarande inte gjort det.
logg: Du bad hälsocentralen hälsa till Ellinor.
nästa: N8.overlamning

### val trepart: Ring Ellinor direkt, och fråga om du kan koppla in Linnea i samma samtal
detalj: Det är inte ditt ansvar att samordna regionen och hemtjänsten, och de kan tycka att du lägger dig i. Det tar en halvtimme att få tag på Ellinor.
tid: 30
sätt: n8_trepart
lär: du: n8_tove
förtroende: linnea +1 | Hon fick prata direkt med den hon behövde. | 34
bedöm: F15.X3 visat: Du byggde kontakten mellan de två som har kunskapen, Ellinor om läkemedlet och Linnea om personalen, i stället för att föra budskap mellan dem.
logg: Du ringde Ellinor och kopplade in Linnea i samma samtal.
nästa: N8.overlamning

## N8.overlamning: Före fredag
läge: prov
klocka: onsdag vecka 9 15.00

[om n8_trepart] Ellinor och Linnea pratade i tolv minuter. Ellinor kan delegera till två av hemtjänstens kvällspersonal på torsdag. Linnea sa ”äntligen” när samtalet var slut, men inte till dig.

[om inte n8_trepart] Det är onsdag. Ingen vet säkert vem som ger läkemedlet på fredag kväll.

Gunvor ska hem om två dagar. Någon ska veta vad som gäller när hon kommer.

### val mejl: Skicka ett mejl till alla inblandade med det som gäller
detalj: Alla får samma information samtidigt, och det finns kvar.
tid: 10
bedöm: F15.X2 delvis: Det finns en överlämning, men ingen har kvitterat att de tagit emot den eller vet vad just de ska göra. Ett mejl till alla blir lätt ett mejl till ingen.
logg: Du mejlade alla inblandade.
nästa: N8.slut

### val litar: Lita på att det ordnar sig, nu när alla vet om det
detalj: Alla är proffs. Det finns ingen anledning att detaljstyra andras verksamheter.
tid: 0
bedöm: F15.X2 ej: Att alla vet om något är inte en överlämning. Ingen har sagt vem som gör vad på fredag kväll, och ingen har bekräftat något.
logg: Du litade på att det ordnade sig.
nästa: N8.slut

### val sip: Kalla till en kort SIP på torsdag med Gunvor, Ellinor och Linnea: vem gör vad på fredag kväll, och be var och en bekräfta sin del
detalj: Det är ett möte till, för två organisationer som inte är dina, för en enda brukare. Marianne kan vilja vara med och ta över samtalet.
tid: 30
sätt: n8_sip
lär: du: n8_sip
förtroende: gunvor +1 | Hon satt med när det bestämdes. | 41
bedöm: F15.X2 visat: Överlämningen har vad, vem och när, och var och en bekräftade sin del. Gunvor var med när det bestämdes om hennes kvällar.
logg: Du kallade till en SIP där var och en bekräftade sin del.
nästa: N8.slut

## N8.slut: Fredag
läge: prov
klocka: fredag vecka 9 16.30

[om saga_utrymme >= 4] På väg ut stannar Saga vid din dörr. Hon har fått ett nytt ärende, en man som nekat hemtjänst och som hon tror inte förstått sitt beslut. Hon har redan bokat ett hembesök. Hon vill bara att du ska veta.

[om saga_beroende >= 2] I inkorgen ligger ett mejl från Saga. Hon har fått ett ärende om en man som nekat hemtjänst. Sista raden: ”Vad tycker du att jag ska göra?”

[om n8_sip och n8_kedjan] Klockan sju ringer hemtjänstens kvällspersonal på hos Gunvor. Hon har delegering sedan i går. Läkemedlet ges och signeras. Radion står på P1.

[om n8_sip och inte n8_kedjan] På mötet i torsdags kom det fram att hemtjänsten inte får ge läkemedlet utan delegering. Ellinor lovade att försöka hinna. Klockan sju står kvällspersonalen i Gunvors hall med en dosett de inte får öppna. De ringer Ellinor. Hennes pass slutade klockan fem. Jourhavande sjuksköterska kommer halv tio.

[om inte n8_sip] Klockan sju ringer hemtjänsten på. Personalen vet inte om de får ge läkemedlet. De ringer jourhavande sjuksköterska, som kommer klockan tio.

[om n2_lofte] notis: Måndag. Marianne skriver att hon fortfarande vill ha Björkgården, och att hon inte litar på vad du säger.

[om n2_gunvor] notis: Måndag.

[om n2_gunvor] Gunvor ringer. Hon säger att hon är hemma, och att det är bra.

[om n2_gunvor] gunvor: ”Du frågade mig i köket. Det var ingen annan som gjorde det.”

[om inte n2_gunvor] notis: Måndag. I systemet står det att Gunvor är hemma. Telefonen ringer inte.

efterord: Spåret i Norrsund är slut. Bedömningen bygger på vad du visste när du valde, inte på hur det gick.

### val tillbaka: Tillbaka till knutpunkten
nästa: knut

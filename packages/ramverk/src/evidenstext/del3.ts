// Samtal, samordning och överlämningar (41–50) och konflikt, förhandling och reparation (51–60).
import type { EvidensText } from "./typ.ts";

export const del3: Record<string, EvidensText> = {
  "41": {
    kort: "Ett samtal lyckas först när båda vet att de förstått varandra; det kräver bekräftelse, inte bara ett meddelande.",
    beskrivning:
      "Clark och Brennan beskrev grounding: hur samtalsparter bygger en gemensam grund genom att bekräfta, fråga och upprepa. Ansträngningen som krävs beror på mediet; i text saknas många av de signaler som i ett samtal visar att man blivit förstådd. Teorin har stöd i många experiment om kommunikation.",
    exempel:
      "Ett meddelande till Lin som slutar med en tydlig fråga, ”kan du vänta till 15.30?”, gör det lätt att svara och att se att hon förstått.",
    fraga: "Hur vet du att den du skrev till senast förstod vad du bad om?",
    prova: "Avsluta nästa viktiga meddelande med en fråga som bara kan besvaras om mottagaren förstått.",
    referenser: [
      "Clark, H. H. & Brennan, S. E. (1991). Grounding in communication. I L. B. Resnick, J. M. Levine & S. D. Teasley (red.), Perspectives on socially shared cognition (s. 127–149). APA.",
    ],
  },
  "42": {
    kort: "Att säga något är också att göra något: lova, be, varna eller besluta.",
    beskrivning:
      "Austin och Searle beskrev talakter: yttranden som utför handlingar. ”Jag lovar” skapar ett åtagande, ”kan du” är en begäran. Det som avgör om en talakt lyckas är bland annat att den som säger det har rätt att göra det och att mottagaren uppfattar vilken handling det är. Teorin är filosofisk, men ger ett användbart språk för vad ett meddelande ska åstadkomma.",
    exempel:
      "”Bara så att du vet” är en upplysning. ”Kan du vänta med helgregeln?” är en begäran. Bara den andra ger Ylva något att besluta om.",
    fraga: "Vilken handling ska ditt nästa meddelande utföra: informera, be, föreslå eller lova?",
    prova:
      "Läs igenom ett meddelande innan du skickar och stryk under verbet som säger vad du vill att mottagaren gör.",
    referenser: [
      "Austin, J. L. (1962). How to do things with words. Oxford University Press.",
      "Searle, J. R. (1969). Speech acts. Cambridge University Press.",
    ],
  },
  "43": {
    kort: "Olika kanaler passar för olika delar av kommunikationen: att föra över information och att komma överens.",
    beskrivning:
      "Teorin om mediesynkronicitet skiljer på att förmedla information, där asynkrona medier som mejl fungerar bra, och att skapa samsyn, där samtidig kommunikation som samtal fungerar bättre. Den utvecklar äldre idéer om ”rika” medier. Stödet är främst begreppsligt och från enstaka studier.",
    exempel:
      "Ett chattmeddelande räcker för att be Erik kontrollera källdatan. Att komma överens med Samira om hur hon vill bli nämnd behöver ett samtal.",
    fraga: "Vilket samtal har du försökt föra i mejl som borde ha tagits ansikte mot ansikte?",
    prova: "Byt kanal mitt i en tråd som går i cirklar: föreslå ett kort samtal.",
    referenser: [
      "Dennis, A. R., Fuller, R. M. & Valacich, J. S. (2008). Media, tasks, and communication processes: A theory of media synchronicity. MIS Quarterly, 32(3), 575–600.",
    ],
  },
  "44": {
    kort: "Team som delar en bild av uppgiften och av vem som gör vad samordnar sig bättre, särskilt under press.",
    beskrivning:
      "Forskningen om gemensamma mentala modeller visar att team presterar bättre när medlemmarna har liknande förståelse av uppgiften, utrustningen, varandras roller och hur de ska arbeta. Metaanalyser stödjer sambandet med teamprocesser och prestation. Delade modeller byggs genom genomgångar, övning och återkoppling.",
    exempel:
      "Om alla i leveransgruppen vet att Lin äger beslutet och Erik har källdatan, går det fort när något dyker upp en kvart före utskick.",
    fraga: "Skulle alla i din grupp ge samma svar på frågan vem som beslutar vad?",
    prova: "Låt var och en i gruppen rita upp vem som gör vad i ett vanligt flöde, och jämför.",
    referenser: [
      "Cannon-Bowers, J. A., Salas, E. & Converse, S. (1993). Shared mental models in expert team decision making. I N. J. Castellan (red.), Individual and group decision making (s. 221–246). Erlbaum.",
      "DeChurch, L. A. & Mesmer-Magnus, J. R. (2010). The cognitive underpinnings of effective teamwork: A meta-analysis. Journal of Applied Psychology, 95(1), 32–53.",
    ],
  },
  "45": {
    kort: "Ett team minns mer än varje medlem för sig, om alla vet vem som vet vad.",
    beskrivning:
      "Wegner beskrev transaktivt minne: ett delat system där medlemmarna specialiserar sig och vet vem de ska fråga. Team med välutvecklat transaktivt minne presterar bättre, vilket metaanalyser bekräftar. Systemet är sårbart när personer slutar eller nya kommer in utan att få veta vem som kan vad.",
    exempel:
      "Den som vet att Erik kan källtabellerna och att Samira har sett siffrorna kan få svar på tjugo minuter i stället för en dag.",
    fraga: "Vet de nya i din grupp vem de ska fråga om vad?",
    prova: "Gör en enkel lista över vem som kan vad i gruppen och ge den till nästa nyanställda.",
    referenser: [
      "Wegner, D. M. (1987). Transactive memory: A contemporary analysis of the group mind. I B. Mullen & G. R. Goethals (red.), Theories of group behavior (s. 185–208). Springer.",
      "DeChurch, L. A. & Mesmer-Magnus, J. R. (2010). The cognitive underpinnings of effective teamwork: A meta-analysis. Journal of Applied Psychology, 95(1), 32–53.",
    ],
  },
  "46": {
    kort: "Team växlar mellan att planera, att utföra och att hantera relationer, och alla tre behöver skötas.",
    beskrivning:
      "Marks, Mathieu och Zaccaro beskrev teamprocesser i episoder: övergångsfaser (planera, sätta mål), handlingsfaser (följa upp, samordna, backa upp varandra) och interpersonella processer (konflikter, motivation) som pågår hela tiden. En metaanalys visar att processerna hänger ihop med prestation.",
    exempel:
      "Avstämningen 14.45 är en övergångsfas: läget sammanfattas och nästa steg bestäms. Det är där en invändning har störst chans att ändra något.",
    fraga: "När i ert arbete finns det tid att planera, och tas den tillvara?",
    prova: "Lägg till en minut i slutet av nästa avstämning: vad kan gå fel i det vi just bestämt?",
    referenser: [
      "Marks, M. A., Mathieu, J. E. & Zaccaro, S. J. (2001). A temporally based framework and taxonomy of team processes. Academy of Management Review, 26(3), 356–376.",
      "LePine, J. A., Piccolo, R. F., Jackson, C. L., Mathieu, J. E. & Saul, J. R. (2008). A meta-analysis of teamwork processes: Tests of a multidimensional model and relationships with team effectiveness criteria. Personnel Psychology, 61(2), 273–307.",
    ],
  },
  "47": {
    kort: "Bra teamarbete bygger på ledarskap, ömsesidig uppföljning, backup, anpassningsförmåga och teamorientering.",
    beskrivning:
      "Salas, Sims och Burke föreslog fem kärnkomponenter i teamarbete och tre stödjande mekanismer: gemensamma mentala modeller, ömsesidigt förtroende och sluten kommunikation (att bekräfta att budskapet gått fram). Modellen är en sammanfattning av forskningen och används mycket i träning, men är inte prövad som helhet.",
    exempel:
      "Sluten kommunikation är när Erik säger ”jag kollar källdatan nu, återkommer 15.20” och sedan gör det.",
    fraga: "Vilken av de fem komponenterna är svagast i din grupp?",
    prova: "Bekräfta nästa uppdrag du får med vad du ska göra och när.",
    referenser: [
      "Salas, E., Sims, D. E. & Burke, C. S. (2005). Is there a ”Big Five” in teamwork? Small Group Research, 36(5), 555–599.",
    ],
  },
  "48": {
    kort: "Samordning fungerar bäst när relationerna bygger på gemensamma mål, delad kunskap och ömsesidig respekt.",
    beskrivning:
      "Gittell studerade flygbolag och sjukvård och beskrev relationell samordning: kommunikation som är frekvent, i tid, korrekt och problemlösande, buren av gemensamma mål, delad kunskap och respekt mellan yrkesgrupper. Studierna visar samband med både kvalitet och effektivitet.",
    exempel:
      "När analys och ekonomi ser sig som delar av samma leverans pratar de med varandra före utskicket, inte efter reklamationen.",
    fraga: "Vilka yrkesgrupper hos er vet för lite om varandras arbete?",
    prova: "Bjud in någon från en annan funktion för att berätta vad hon behöver av er.",
    referenser: [
      "Gittell, J. H. (2002). Coordinating mechanisms in care provider groups: Relational coordination as a mediator and input uncertainty as a moderator of performance effects. Management Science, 48(11), 1408–1426.",
      "Bolton, R., Logan, C. & Gittell, J. H. (2021). Revisiting relational coordination: A systematic review. The Journal of Applied Behavioral Science, 57(3), 290–322.",
    ],
  },
  "49": {
    kort: "Ju mer arbetsuppgifter hänger ihop, desto mer samordning och kommunikation krävs.",
    beskrivning:
      "Thompson skilde på tre typer av ömsesidigt beroende: poolat (var och en bidrar för sig), sekventiellt (den enes resultat är den andres underlag) och ömsesidigt (fram och tillbaka). Varje typ kräver olika samordning, från regler till ständig dialog. Ramverket är klassiskt inom organisationsteori.",
    exempel:
      "Samiras kontroll är underlag för Lins beslut, som är underlag för utskicket. Ett sekventiellt beroende där ett fel tidigt sprids hela vägen.",
    fraga: "Var i ert flöde blir ett fel som mest dyrt om ingen säger något?",
    prova:
      "Rita ert flöde och markera var en överlämning sker. Fråga om den som tar emot vet vad hon ska kontrollera.",
    referenser: ["Thompson, J. D. (1967). Organizations in action. McGraw-Hill."],
  },
  "50": {
    kort: "Team som aktivt söker information och stöd utanför sig själva lyckas oftare.",
    beskrivning:
      "Ancona och Caldwell studerade produktutvecklingsteam och fann att de som ägnade sig åt gränsöverskridande arbete, att representera teamet uppåt, hämta information utifrån och samordna med andra grupper, presterade bättre än team som mest arbetade inåt. Det var vilken sorts kontakter teamet hade, inte bara hur många, som avgjorde. Resultaten har stöd i senare studier.",
    exempel:
      "Den som tar reda på vad kunden faktiskt behöver före klockan tre ger gruppen ett bättre underlag än den som bara ser till interna rutiner.",
    fraga: "Vem utanför er grupp borde ni prata mer med?",
    prova: "Fråga en mottagare av ert arbete vad som skulle göra det mer användbart.",
    referenser: [
      "Ancona, D. G. & Caldwell, D. F. (1992). Bridging the boundary: External activity and performance in organizational teams. Administrative Science Quarterly, 37(4), 634–665.",
    ],
  },
  "51": {
    kort: "Förtroende är viljan att vara sårbar, byggd på bedömningar av den andras förmåga, välvilja och integritet.",
    beskrivning:
      "Mayer, Davis och Schoorman definierade förtroende som viljan att vara sårbar för någon annans handlingar. Den bygger på hur man bedömer den andra: förmåga, välvilja och integritet. Modellen är mycket citerad och metaanalyser stödjer att de tre bedömningarna hänger ihop med förtroende, och förtroende med bland annat prestation och samarbete.",
    exempel:
      "Lin kan lita på Eriks förmåga att kontrollera data, men om hon tvivlar på hans välvilja mot Samira påverkar det hur hon tolkar det han säger om henne.",
    fraga: "Vilken av de tre bedömningarna skulle de närmaste ge dig lägst på?",
    prova: "Gör något den här veckan som visar välvilja mot någon, utan att det syns för andra.",
    referenser: [
      "Mayer, R. C., Davis, J. H. & Schoorman, F. D. (1995). An integrative model of organizational trust. Academy of Management Review, 20(3), 709–734.",
      "Colquitt, J. A., Scott, B. A. & LePine, J. A. (2007). Trust, trustworthiness, and trust propensity: A meta-analytic test of their unique relationships with risk taking and job performance. Journal of Applied Psychology, 92(4), 909–927.",
    ],
  },
  "52": {
    kort: "Förtroende i arbetsrelationer utvecklas i steg: från kalkyl, via kunskap om varandra, till identifikation.",
    beskrivning:
      "Lewicki och Bunker föreslog att förtroende byggs i stadier. Först vilar det på att det lönar sig att hålla avtal, sedan på att man känner varandra och kan förutse den andra, och till sist på att man delar värderingar. Brott skadar förtroende olika mycket beroende på stadiet. Modellen är en begreppsram med begränsad prövning.",
    exempel:
      "En ny medarbetare som Samira har ännu bara kalkylbaserat förtroende i gruppen. Ett utpekande tidigt väger därför mycket tungt.",
    fraga: "I vilket stadium är ditt förtroende för den du samarbetar mest med?",
    prova: "Lär dig något om en ny kollegas arbete som du inte visste. Det flyttar relationen ett steg.",
    referenser: [
      "Lewicki, R. J. & Bunker, B. B. (1996). Developing and maintaining trust in work relationships. I R. M. Kramer & T. R. Tyler (red.), Trust in organizations (s. 114–139). Sage.",
    ],
  },
  "53": {
    kort: "När människor uppfattar sina mål som gemensamma samarbetar de, och när de uppfattar dem som motsatta konkurrerar de.",
    beskrivning:
      "Deutsch formulerade teorin om samarbete och konkurrens: hur parterna uppfattar att deras mål hänger ihop styr hur de agerar mot varandra. Positivt beroende leder till hjälp, informationsdelning och tillit. Teorin har starkt stöd, bland annat i metaanalyser om lärande och arbete.",
    exempel:
      "Om Samira och Erik båda ser en korrekt rapport som sitt mål blir hans kontroll hjälp. Om de ser det som vem som har rätt blir den ett hot.",
    fraga: "Hur skulle ett mål se ut som båda parter i en konflikt hos er kunde dela?",
    prova: "Inled nästa svåra samtal med att säga vad ni båda vill uppnå.",
    referenser: [
      "Deutsch, M. (1949). A theory of co-operation and competition. Human Relations, 2(2), 129–152.",
      "Johnson, D. W. & Johnson, R. T. (2005). New developments in social interdependence theory. Genetic, Social, and General Psychology Monographs, 131(4), 285–358.",
    ],
  },
  "54": {
    kort: "Hur man hanterar konflikter beror på hur mycket man bryr sig om sitt eget resultat och om den andras.",
    beskrivning:
      "Dual Concern-modellen beskriver fem strategier utifrån två dimensioner: omtanke om eget och om andras utfall. Hög omtanke om båda leder till problemlösning. En metaanalys av 28 studier (De Dreu m.fl. 2000) visar att förhandlare med prosocialt motiv löste problem mer och nådde bättre gemensamma resultat, men bara när de samtidigt höll fast vid sina egna krav. Experiment stödjer modellen, även om verkliga konflikter sällan följer en enda strategi.",
    exempel:
      "”Kan du vänta till 15.30, så kontrollerar vi?” försöker tillgodose både Lins behov av ett snabbt beslut och gruppens behov av en korrekt rapport.",
    fraga: "Vilken strategi väljer du när du är stressad?",
    prova: "Formulera vad den andra behöver innan du säger vad du vill.",
    referenser: [
      "Pruitt, D. G. & Rubin, J. Z. (1986). Social conflict: Escalation, stalemate, and settlement. Random House.",
      "De Dreu, C. K. W., Weingart, L. R. & Kwon, S. (2000). Influence of social motives on integrative negotiation: A meta-analytic review and test of two theories. Journal of Personality and Social Psychology, 78(5), 889–905.",
    ],
  },
  "55": {
    kort: "Konflikter om sak, om arbetssätt och om relationer får olika följder; relationskonflikter skadar mest.",
    beskrivning:
      "Jehn skilde på sakkonflikt (oenighet om innehåll), processkonflikt (om hur arbetet ska göras) och relationskonflikt (personliga spänningar). Metaanalyser visar att relationskonflikter hänger ihop med sämre prestation och trivsel, medan sakkonflikter i genomsnitt saknar samband med prestation. Sakkonflikter hänger mer positivt ihop med prestation när de bara svagt hänger ihop med relationskonflikt, i ledningsgrupper och när beslutskvalitet eller ekonomiskt resultat mäts (de Wit m.fl. 2012).",
    exempel:
      "Om siffrorna är fel är en sakfråga. Om Samira borde ha sagt det tidigare blir lätt en relationsfråga. Att hålla isär dem gör samtalet möjligt.",
    fraga: "Vilken av era konflikter började som en sakfråga och blev personlig?",
    prova: "När en diskussion blir het, säg vad ni är oense om i sak, och vad ni inte är oense om.",
    referenser: [
      "Jehn, K. A. (1995). A multimethod examination of the benefits and detriments of intragroup conflict. Administrative Science Quarterly, 40(2), 256–282.",
      "de Wit, F. R. C., Greer, L. L. & Jehn, K. A. (2012). The paradox of intragroup conflict: A meta-analysis. Journal of Applied Psychology, 97(2), 360–390.",
    ],
  },
  "56": {
    kort: "Konflikter trappas upp i steg, och för varje steg blir de svårare att lösa utan hjälp.",
    beskrivning:
      "Glasl beskrev nio steg i konflikteskalering, från förhärdade ståndpunkter via allianser och hot till ömsesidig förstörelse. Modellen är en praktisk modell som används mycket inom konflikthantering, men den är inte systematiskt prövad. Den hjälper att se när en konflikt behöver en tredje part.",
    exempel:
      "När Erik börjar prata om Samira med andra i stället för med henne har konflikten tagit ett steg upp.",
    fraga: "På vilket steg är den svåraste konflikten du känner till på jobbet?",
    prova: "Om du märker att du pratar om någon mer än med henne: ta samtalet direkt.",
    referenser: [
      "Glasl, F. (1999). Confronting conflict: A first-aid kit for handling conflict. Hawthorn Press.",
    ],
  },
  "57": {
    kort: "Förhandlingar kan handla om att dela en fast kaka eller om att göra kakan större.",
    beskrivning:
      "Walton och McKersie skilde på distributiv förhandling, där det ena partens vinst är den andras förlust, och integrativ förhandling, där parterna kan skapa värde genom att hitta lösningar som tillgodoser båda. De flesta verkliga förhandlingar innehåller båda delarna. Ramverket är en klassisk grund för förhandlingsforskning.",
    exempel:
      "Om frågan bara är skicka eller inte skicka är den distributiv. Om den blir skicka allt utom oktoberdelen, och komplettera i morgon, blir den integrativ.",
    fraga: "Vilken förhandling har du nyligen fört som om den bara gällde att dela?",
    prova: "Fråga varför den andra vill det hon vill, innan du svarar på vad hon vill.",
    referenser: [
      "Walton, R. E. & McKersie, R. B. (1965). A behavioral theory of labor negotiations. McGraw-Hill.",
    ],
  },
  "58": {
    kort: "Fokusera på intressen i stället för ståndpunkter, och sök lösningar som båda kan godta.",
    beskrivning:
      "Fisher, Ury och Patton sammanfattade principbaserad förhandling i fyra råd: skilj på person och sakfråga, fokusera på intressen, ta fram flera alternativ och använd objektiva kriterier. Metoden är en praktisk modell som används världen över. Den är inte systematiskt prövad som helhet, men flera delar har stöd i forskning om integrativ förhandling.",
    exempel:
      "Lins ståndpunkt är att rapporten ska ut 15.00. Hennes intresse är att kunden ska få något korrekt i tid. Det öppnar för att skicka kl. 15.30.",
    fraga: "Vilket intresse ligger bakom den ståndpunkt du har svårast att möta just nu?",
    prova: "I nästa oenighet: fråga ”vad är viktigast för dig i det här?” och lyssna klart.",
    referenser: ["Fisher, R., Ury, W. & Patton, B. (1991). Getting to yes (2:a uppl.). Penguin."],
  },
  "59": {
    kort: "En överenskommelse är möjlig bara där båda parters gränser överlappar, och det bästa alternativet utan avtal sätter gränsen.",
    beskrivning:
      "Raiffa beskrev förhandlingar med begrepp som reservationspunkt (den sämsta uppgörelse man accepterar) och avtalszon (där båda parters reservationspunkter överlappar). Det bästa alternativet utan avtal avgör hur långt man kan gå. Ramverket är analytiskt och grundläggande i förhandlingsundervisning.",
    exempel:
      "Om Lin hellre skickar sent än skickar fel finns det en avtalszon mellan 15.00 och 15.30. Om kunden har ett hårt krav kanske den inte finns.",
    fraga: "Vad är ditt bästa alternativ om du inte får som du vill i en pågående fråga?",
    prova: "Skriv ner din gräns innan nästa förhandling, så att du inte flyttar den i stunden.",
    referenser: ["Raiffa, H. (1982). The art and science of negotiation. Harvard University Press."],
  },
  "60": {
    kort: "Efter ett förtroendebrott beror reparationen på vad brottet gällde: förmåga eller integritet.",
    beskrivning:
      "Kim och kollegor visade att en ursäkt fungerar bättre vid brott som gäller förmåga, medan förnekelse fungerade bättre vid brott som gäller integritet. Det gällde när senare bevis visade att förnekelsen stämde; när bevisen i stället visade skuld var det ursäkten som reparerade mer. Senare forskning betonar att handlingar över tid väger tyngre än ord, och att reparation är en process. Stödet kommer från experiment och ett antal fältstudier.",
    exempel:
      "Att inte ringa tillbaka som man lovade kan uppfattas som slarv (förmåga) eller som att man inte bryr sig (integritet). Samtalet efteråt behöver möta den tolkning den andra har gjort.",
    fraga: "Hur tror du att den du svek tolkade det: att du inte kunde, eller att du inte brydde dig?",
    prova:
      "Nästa gång du brister: säg vad du gjorde, fråga vad det ledde till, och lova något litet med en tid.",
    referenser: [
      "Kim, P. H., Ferrin, D. L., Cooper, C. D. & Dirks, K. T. (2004). Removing the shadow of suspicion: The effects of apology versus denial for repairing competence- versus integrity-based trust violations. Journal of Applied Psychology, 89(1), 104–118.",
      "Dirks, K. T., Lewicki, R. J. & Zaheer, A. (2009). Repairing relationships within and between organizations: Building a conceptual foundation. Academy of Management Review, 34(1), 68–84.",
    ],
  },
};

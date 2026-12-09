// Invändningar, tystnad och trygghet (21–30) och gruppbeslut under osäkerhet (31–40).
import type { EvidensText } from "./typ.ts";

export const del2: Record<string, EvidensText> = {
  "21": {
    kort: "Medarbetare säger ifrån när de tror att det spelar roll och att det är säkert; annars tiger de, ofta med goda skäl.",
    beskrivning:
      "Morrison sammanfattar forskningen om röst (voice): att självmant föra fram idéer, oro eller invändningar för att förbättra något. Två bedömningar avgör om någon säger ifrån: kommer det att göra någon nytta, och vad kan det kosta mig? Tystnad är alltså ofta ett rationellt val utifrån tidigare erfarenheter. Metaanalyser visar samband mellan röst och bland annat chefens öppenhet och psykologisk trygghet.",
    exempel:
      "Samira säger ”det kan vara något med volymerna” och tystnar när Lin frågar ”hur osäker?”. Hon har just fått veta vad det kostar att säga något halvfärdigt.",
    fraga: "Vad har hänt de senaste gångerna någon i din grupp har sagt ifrån?",
    prova: "Tacka för en invändning innan du svarar på den i sak, och berätta senare vad den ledde till.",
    missforstand:
      "Att tystnad betyder att det inte finns något att säga. Oftare betyder den att det inte lönar sig.",
    referenser: [
      "Morrison, E. W. (2014). Employee voice and silence. Annual Review of Organizational Psychology and Organizational Behavior, 1, 173–197.",
      "Morrison, E. W. (2023). Employee voice and silence: Taking stock a decade later. Annual Review of Organizational Psychology and Organizational Behavior, 10, 79–107.",
      "Chamberlin, M., Newton, D. W. & LePine, J. A. (2017). A meta-analysis of voice and its promotive and prohibitive forms. Personnel Psychology, 70(1), 11–71.",
    ],
  },
  "22": {
    kort: "I team där man tror att det är tryggt att ta mellanmänskliga risker lär man sig mer av misstag.",
    beskrivning:
      "Edmondson definierade psykologisk trygghet som en delad tro i teamet att det är säkert att ta mellanmänskliga risker: fråga, erkänna misstag, säga emot. Redan i en tidigare studie av vårdavdelningar hade hon sett att de bättre teamen rapporterade fler fel, inte färre, eftersom de vågade berätta. I studien av 51 team på ett tillverkningsföretag hängde tryggheten ihop med lärandebeteenden, som i sin tur hängde ihop med prestationen. En metaanalys med 136 urval visar samband med bland annat informationsdelning, lärande och prestation.",
    exempel:
      "Om första invändningen på avstämningen bemöts med ”bra att du säger det, hur kan vi kolla?” blir nästa invändning lättare att säga.",
    fraga: "Hur skulle en ny medarbetare beskriva vad som händer hos er när någon gör fel?",
    prova: "Berätta om ett eget misstag i nästa möte, och vad du lärde dig av det.",
    missforstand:
      "Att trygghet betyder att man inte ställer krav. Hög trygghet och höga krav går bra ihop och ger mest lärande.",
    referenser: [
      "Edmondson, A. C. (1996). Learning from mistakes is easier said than done: Group and organizational influences on the detection and correction of human error. The Journal of Applied Behavioral Science, 32(1), 5–28.",
      "Edmondson, A. (1999). Psychological safety and learning behavior in work teams. Administrative Science Quarterly, 44(2), 350–383.",
      "Frazier, M. L., Fainshmidt, S., Klinger, R. L., Pezeshkan, A. & Vracheva, V. (2017). Psychological safety: A meta-analytic review and extension. Personnel Psychology, 70(1), 113–165.",
      "Edmondson, A. C. & Lei, Z. (2014). Psychological safety: The history, renaissance, and future of an interpersonal construct. Annual Review of Organizational Psychology and Organizational Behavior, 1, 23–43.",
    ],
  },
  "23": {
    kort: "När ledare bjuder in och uppskattar andras bidrag vågar även de med lägre status säga ifrån.",
    beskrivning:
      "Nembhard och Edmondson studerade intensivvårdsteam och fann att personal med lägre professionell status kände sig mindre trygga. Ledarinkludering, ord och handlingar som visar att andras bidrag är välkomna, minskade den skillnaden. Studien är en tvärsnittsstudie men stöds av senare forskning.",
    exempel:
      "Lin kan säga ”Samira, du har sett siffrorna närmast, vad ser du?” i stället för ”hur osäker är du?”.",
    fraga: "Vem i din grupp behöver en uttrycklig inbjudan för att säga något?",
    prova:
      "Fråga den med minst status i rummet om hennes bedömning, och lyssna klart innan någon annan svarar.",
    referenser: [
      "Nembhard, I. M. & Edmondson, A. C. (2006). Making it safe: The effects of leader inclusiveness and professional status on psychological safety and improvement efforts in health care teams. Journal of Organizational Behavior, 27(7), 941–966.",
    ],
  },
  "24": {
    kort: "Människor följer oskrivna regler om när det är farligt att säga ifrån, även där chefen säger sig vilja höra.",
    beskrivning:
      "Detert och Edmondson visade att medarbetare har tagna-för-givna regler, som att man inte ska kritisera något chefen själv skapat eller inte ska säga något utan en färdig lösning. Reglerna lever kvar även när chefen uppriktigt vill höra invändningar, eftersom de lärts in genom tidigare erfarenheter.",
    exempel:
      "Samira tror att hon måste vara säker innan hon säger något. Det är en implicit regel: ingen har sagt det, men alla verkar följa den.",
    fraga: "Vilka oskrivna regler om att säga ifrån gäller hos er?",
    prova:
      "Säg högt i gruppen att ofärdiga iakttagelser är välkomna, och visa det första gången någon kommer med en.",
    referenser: [
      "Detert, J. R. & Edmondson, A. C. (2011). Implicit voice theories: Taken-for-granted rules of self-censorship at work. Academy of Management Journal, 54(3), 461–488.",
    ],
  },
  "25": {
    kort: "Den som är missnöjd kan gå, säga ifrån eller stanna kvar och tiga; lojalitet påverkar valet.",
    beskrivning:
      "Hirschman beskrev två reaktioner på försämring i en organisation: exit (att lämna) och voice (att försöka förändra inifrån). Lojalitet gör att människor stannar och säger ifrån längre. Ramverket är klassiskt och används brett, men är mer en tankemodell än en prövad teori.",
    exempel:
      "En medarbetare som slutat säga ifrån och börjat söka andra jobb har gått från röst till utträde. Ofta märks det först när det är för sent.",
    fraga: "Vem hos er har slutat säga ifrån, och har de börjat gå?",
    prova: "Fråga någon som verkar ha tystnat om det finns något hon eller han har slutat ta upp.",
    referenser: ["Hirschman, A. O. (1970). Exit, voice, and loyalty. Harvard University Press."],
  },
  "26": {
    kort: "Tystnad kan bli en egenskap hos hela organisationen, när strukturer och föreställningar gör det riskabelt att säga ifrån.",
    beskrivning:
      "Morrison och Milliken beskrev organisatorisk tystnad som ett kollektivt fenomen: ledare som tror att medarbetare är egenintresserade och att oenighet är dåligt bygger strukturer som avskräcker från att säga ifrån. Tystnaden sprids sedan genom att människor ser vad som händer andra. Modellen är begreppslig men har inspirerat mycket empirisk forskning.",
    exempel:
      "Om de få som tog upp fel förr blev kallade besvärliga, lär sig nya snabbt att tiga, även om ingen säger det.",
    fraga: "Vilka berättelser om vad som hände den som sa ifrån lever kvar hos er?",
    prova: "Följ upp en invändning synligt: berätta för gruppen vad som ändrades tack vare den.",
    referenser: [
      "Morrison, E. W. & Milliken, F. J. (2000). Organizational silence: A barrier to change and development in a pluralistic world. Academy of Management Review, 25(4), 706–725.",
    ],
  },
  "27": {
    kort: "När alla tvivlar men tror att de andra är övertygade, upprätthåller gruppen en norm som få står bakom.",
    beskrivning:
      "Prentice och Miller visade att studenter trodde att andra var mer bekväma med alkoholvanor än de själva var. Missuppfattningen fick följder: männen i studien förflyttade sina attityder mot den norm de felaktigt trodde gällde, och de som kände sig avvikande kände sig också mer utanför. Fenomenet är väl dokumenterat i flera sammanhang.",
    exempel:
      "Ingen tror att listan för avvikelser fungerar, men alla tror att de andra tycker att den gör det. Därför säger ingen något.",
    fraga: "Vilken norm hos er tror du att alla står bakom, men har aldrig hört någon säga det?",
    prova: "Ställ en anonym fråga i gruppen om något alla verkar vara överens om, och jämför svaren.",
    referenser: [
      "Prentice, D. A. & Miller, D. T. (1993). Pluralistic ignorance and alcohol use on campus: Some consequences of misperceiving the social norm. Journal of Personality and Social Psychology, 64(2), 243–256.",
      "Miller, D. T. & McFarland, C. (1987). Pluralistic ignorance: When similarity is interpreted as dissimilarity. Journal of Personality and Social Psychology, 53(2), 298–305.",
    ],
  },
  "28": {
    kort: "Ju fler som ser ett problem, desto mindre sannolikt är det att just en person ingriper.",
    beskrivning:
      "Darley och Latané visade i experiment att människor hjälper mindre när de tror att andra också är närvarande. Ansvaret sprids, och var och en antar att någon annan redan har agerat. En metaanalys bekräftar effekten, men visar också att den minskar i tydligt farliga situationer.",
    exempel:
      "Tre personer har sett att oktobersiffrorna ser konstiga ut. Alla tre tror att någon annan har sagt till.",
    fraga: "Vilket problem hos er antar alla att någon annan har tagit?",
    prova: "När du ser något som borde göras: fråga ”vem tar det här?” högt, i stället för att anta.",
    referenser: [
      "Darley, J. M. & Latané, B. (1968). Bystander intervention in emergencies: Diffusion of responsibility. Journal of Personality and Social Psychology, 8(4), 377–383.",
      "Fischer, P. m.fl. (2011). The bystander-effect: A meta-analytic review on bystander intervention in dangerous and non-dangerous emergencies. Psychological Bulletin, 137(4), 517–537.",
    ],
  },
  "29": {
    kort: "I samtal skyddar människor sitt eget och andras ansikte, och det formar vad som går att säga.",
    beskrivning:
      "Goffman beskrev face-work: de sätt vi undviker att någon förlorar ansiktet. Att påpeka ett fel inför andra hotar ansiktet; att göra det enskilt, eller med en öppning för att det kan finnas en förklaring, sparar det. Begreppet är en klassisk ram för att förstå varför invändningar ofta låter så försiktiga.",
    exempel:
      "När Erik säger ”Samira tycker att siffrorna är fel” inför sex personer förlorar hon ansiktet innan hon hunnit kontrollera.",
    fraga: "Hur kan du säga det som behöver sägas utan att någon behöver förlora ansiktet?",
    prova: "Ta nästa obekväma besked först enskilt, och fråga hur personen vill att det tas upp i gruppen.",
    referenser: [
      "Goffman, E. (1955). On face-work: An analysis of ritual elements in social interaction. Psychiatry, 18(3), 213–231.",
      "Brown, P. & Levinson, S. C. (1987). Politeness: Some universals in language usage. Cambridge University Press.",
    ],
  },
  "30": {
    kort: "Människor bedömer rättvisa i utfall, i hur beslut fattas och i hur de blir bemötta, och alla tre spelar roll.",
    beskrivning:
      "Forskningen skiljer på distributiv rättvisa (vem får vad), processrättvisa (hur beslutet fattas) och interaktionell rättvisa (respekt och information). En metaanalys av 183 studier (Colquitt m.fl. 2001) visar att de olika formerna av rättvisa går att skilja åt och att processrättvisa och bemötande hänger ihop med bland annat förtroende, nöjdhet och åtagande.",
    exempel:
      "En ny rutin som formats med dem som ska använda den accepteras lättare än en som kommer uppifrån, även om innehållet är detsamma.",
    fraga: "När accepterade du senast ett beslut du inte gillade, och varför?",
    prova: "Förklara skälen bakom nästa beslut som påverkar andra, och vad som hade kunnat ändra det.",
    referenser: [
      "Colquitt, J. A., Conlon, D. E., Wesson, M. J., Porter, C. O. L. H. & Ng, K. Y. (2001). Justice at the millennium: A meta-analytic review of 25 years of organizational justice research. Journal of Applied Psychology, 86(3), 425–445.",
      "Greenberg, J. (1990). Organizational justice: Yesterday, today, and tomorrow. Journal of Management, 16(2), 399–432.",
    ],
  },
  "31": {
    kort: "Grupper pratar mest om det alla redan vet och missar det som bara en person vet.",
    beskrivning:
      "Stasser och Titus visade att när information är fördelad så att den rätta lösningen bara syns om alla delar det de vet, väljer grupper ofta fel. Gemensam information nämns oftare och väger tyngre. En metaanalys av 65 studier bekräftar mönstret: grupper med fördelad information hittar den bästa lösningen mer sällan, och ju mer av den unika informationen som kommer fram, desto bättre blir beslutet.",
    exempel:
      "Samira har sett siffrorna, Erik känner källdatan och Lin vet vad kunden behöver. Om ingen frågar efter det unika fattas beslutet på det alla redan visste.",
    fraga: "Vem i din grupp vet något som aldrig kommer upp på mötena?",
    prova: "Inled nästa beslutsmöte med att var och en säger en sak de tror att bara de vet.",
    referenser: [
      "Stasser, G. & Titus, W. (1985). Pooling of unshared information in group decision making: Biased information sampling during discussion. Journal of Personality and Social Psychology, 48(6), 1467–1478.",
      "Lu, L., Yuan, Y. C. & McLeod, P. L. (2012). Twenty-five years of hidden profiles in group decision making: A meta-analysis. Personality and Social Psychology Review, 16(1), 54–75.",
    ],
  },
  "32": {
    kort: "Vi anpassar oss till andra både för att de verkar veta något och för att vi vill passa in.",
    beskrivning:
      "Deutsch och Gerard skilde på informativ påverkan, där vi tar andras omdöme som bevis på hur verkligheten är, och normativ påverkan, där vi följer andra för att bli accepterade. Båda verkar i grupper samtidigt. Skillnaden hjälper att förstå varför människor håller med även när de tvivlar.",
    exempel:
      "När alla på avstämningen ser lugna ut verkar problemet litet (informativt), och den som ändå säger något riskerar att se besvärlig ut (normativt).",
    fraga: "När höll du senast med för att passa in, inte för att du var övertygad?",
    prova: "Be om individuella bedömningar på papper innan gruppen diskuterar.",
    referenser: [
      "Deutsch, M. & Gerard, H. B. (1955). A study of normative and informational social influences upon individual judgment. Journal of Abnormal and Social Psychology, 51(3), 629–636.",
    ],
  },
  "33": {
    kort: "Beslutsfattare har begränsad tid, information och förmåga, och nöjer sig därför ofta med det som är tillräckligt bra.",
    beskrivning:
      "Simon visade att verkliga beslut sällan optimeras. Människor söker tills de hittar något som duger, inom de gränser som tid och uppmärksamhet sätter. Det är en grundläggande ram i organisationsteori, och förklarar varför hur en fråga presenteras ofta avgör vilket beslut som fattas.",
    exempel:
      "Lin har en kvart före utskicket. Hon kommer att välja det alternativ som verkar tillräckligt säkert, inte det bästa möjliga.",
    fraga: "Vilken information behöver den som beslutar för att det tillräckligt bra ska bli det rätta?",
    prova: "Ge den som beslutar två alternativ med tid och risk, i stället för en lång beskrivning.",
    referenser: [
      "Simon, H. A. (1955). A behavioral model of rational choice. The Quarterly Journal of Economics, 69(1), 99–118.",
      "Simon, H. A. (1947). Administrative behavior. Macmillan.",
    ],
  },
  "34": {
    kort: "I oklara lägen skapar människor en berättelse om vad som händer, och den berättelsen styr vad de ser.",
    beskrivning:
      "Weick beskrev meningsskapande som en fortlöpande process: vi lägger märke till signaler, formar en rimlig berättelse och handlar utifrån den, och handlingen skapar nya signaler. Berättelser som verkar rimliga snarare än exakta vinner. Ramverket är teoretiskt men har gett viktiga analyser av olyckor och kriser.",
    exempel:
      "”Det är säkert inget, vi kollar efteråt” är en berättelse. Den gör att ingen letar vidare innan rapporten går ut.",
    fraga: "Vilken berättelse om ett problem hos er tas för given, och vad skulle tala emot den?",
    prova: "Säg högt minst två möjliga förklaringar till nästa oklara händelse innan ni väljer en.",
    referenser: [
      "Weick, K. E. (1995). Sensemaking in organizations. Sage.",
      "Weick, K. E., Sutcliffe, K. M. & Obstfeld, D. (2005). Organizing and the process of sensemaking. Organization Science, 16(4), 409–421.",
    ],
  },
  "35": {
    kort: "Förluster väger tyngre än lika stora vinster, och hur ett val ramas in ändrar vad vi väljer.",
    beskrivning:
      "Kahneman och Tversky visade att människor bedömer utfall i förhållande till en referenspunkt och är mer känsliga för förluster än vinster. Samma beslut beskrivet som att rädda eller att förlora leder till olika val. Effekterna är väl belagda, även om storleken varierar mellan studier.",
    exempel:
      "”Om vi väntar trettio minuter riskerar vi att kunden blir irriterad” och ”om vi skickar nu riskerar vi en felaktig rapport” beskriver samma val med olika förluster i fokus.",
    fraga: "Hur skulle ditt senaste förslag låta om du beskrev det som att undvika en förlust?",
    prova: "Beskriv nästa val både som vinst och som förlust, och se om din egen bedömning ändras.",
    referenser: [
      "Kahneman, D. & Tversky, A. (1979). Prospect theory: An analysis of decision under risk. Econometrica, 47(2), 263–291.",
      "Tversky, A. & Kahneman, D. (1981). The framing of decisions and the psychology of choice. Science, 211(4481), 453–458.",
    ],
  },
  "36": {
    kort: "När handling och övertygelse krockar ändrar vi gärna övertygelsen för att slippa obehaget.",
    beskrivning:
      "Festinger beskrev kognitiv dissonans: obehaget när två tankar eller en tanke och en handling inte går ihop. Ett vanligt sätt att minska det är att efteråt tycka att det man gjorde var rätt. Teorin har brett stöd men har reviderats; effekterna beror på hur fritt och synligt valet var.",
    exempel:
      "Den som har sagt ”det är säkert inget” inför gruppen har svårare att sedan ändra sig, även när nya uppgifter kommer.",
    fraga: "Vilket eget beslut försvarar du mer för att du fattade det än för att det var bra?",
    prova:
      "Säg ”jag har ändrat mig, för att…” högt nästa gång du gör det. Det gör det lättare för andra också.",
    referenser: ["Festinger, L. (1957). A theory of cognitive dissonance. Stanford University Press."],
  },
  "37": {
    kort: "Vi förklarar andras beteende genom att se vad som brukar hända tillsammans, och ofta förklarar vi det med personen.",
    beskrivning:
      "Kelley beskrev hur människor avgör om ett beteende beror på personen eller situationen, genom att väga hur konsekvent, särpräglat och vanligt det är. Senare forskning visar att vi gärna överskattar personens del och underskattar situationen, särskilt när det gäller andra än oss själva.",
    exempel:
      "Att ingen skriver i listan kan förklaras med att folk är lata, eller med att det aldrig händer något när någon gör det. Den andra förklaringen leder till en bättre åtgärd.",
    fraga: "Vilken förklaring som handlar om personer kunde lika gärna handla om förutsättningar?",
    prova:
      "När något gått fel: lista tre förklaringar i situationen innan du väljer en som handlar om en person.",
    referenser: [
      "Kelley, H. H. (1973). The processes of causal attribution. American Psychologist, 28(2), 107–128.",
      "Ross, L. (1977). The intuitive psychologist and his shortcomings: Distortions in the attribution process. Advances in Experimental Social Psychology, 10, 173–220.",
    ],
  },
  "38": {
    kort: "Den som är ansvarig för ett beslut som går dåligt satsar ofta mer, inte mindre.",
    beskrivning:
      "Staw visade i experiment att personer som själva fattat ett beslut satsade mer resurser när det gick dåligt, jämfört med personer som tog över beslutet. Behovet att rättfärdiga beslutet och undvika att framstå som fel driver eskaleringen. En metaanalys (Sleesman m.fl. 2012) bekräftar att eskalering förekommer och vad som påverkar den. Senare replikationer av Staws upplägg har gett blandade resultat.",
    exempel: "Den som infört ett avvikelseformulär med tolv fält försvarar det länge, även när det är tomt.",
    fraga: "Vilket av dina egna beslut skulle du ha avbrutit om någon annan hade fattat det?",
    prova: "Bestäm i förväg vid vilken punkt ni ska stanna upp och pröva ett beslut igen.",
    referenser: [
      "Staw, B. M. (1976). Knee-deep in the big muddy: A study of escalating commitment to a chosen course of action. Organizational Behavior and Human Performance, 16(1), 27–44.",
      "Sleesman, D. J., Conlon, D. E., McNamara, G. & Miles, J. E. (2012). Cleaning up the big muddy: A meta-analytic review of the determinants of escalation of commitment. Academy of Management Journal, 55(3), 541–562.",
    ],
  },
  "39": {
    kort: "Erfarna personer beslutar ofta genom att känna igen läget och pröva en lösning i tanken, inte genom att jämföra alternativ.",
    beskrivning:
      "Klein studerade brandbefäl och andra experter under tidspress. De jämförde sällan alternativ; de kände igen typen av situation, valde en rimlig handling och simulerade den i huvudet. Modellen har stöd i fältstudier och visar varför erfarenhet är svår att ersätta med regler, men också varför ovanliga lägen är farliga.",
    exempel:
      "Erik ser på siffrorna och säger direkt att det ser ut som en dubbelräkning. Han har sett mönstret förut.",
    fraga: "I vilka lägen litar du på igenkänning, och när är läget ovanligt nog för att du borde stanna?",
    prova: "Be en erfaren kollega berätta hur hon visste vad som var fel, inte bara vad hon gjorde.",
    referenser: [
      "Klein, G. A. (1998). Sources of power: How people make decisions. MIT Press.",
      "Kahneman, D. & Klein, G. (2009). Conditions for intuitive expertise: A failure to disagree. American Psychologist, 64(6), 515–526.",
    ],
  },
  "40": {
    kort: "Idén att sammanhållna grupper fattar dåliga beslut för att bevara enigheten. Stödet för modellen som helhet är svagt.",
    beskrivning:
      "Janis analyserade politiska misslyckanden och beskrev grupptänkande: tryck mot enighet, självcensur och illusion av samstämmighet. Begreppet är känt och användbart som varning, men empiriska prövningar har gett blandat stöd för modellen som helhet, särskilt för att sammanhållning i sig skulle vara orsaken.",
    exempel:
      "En grupp där ingen vill förstöra stämningen före helgen godkänner ett förslag som flera har tvivel om.",
    fraga: "När höll ni senast med varandra för snabbt?",
    prova: "Utse någon som uttryckligen ska leta efter skäl emot innan ett viktigt beslut.",
    missforstand:
      "Att sammanhållning i sig leder till dåliga beslut. Forskningen pekar snarare på slutet ledarskap och brist på rutiner för att pröva beslut.",
    referenser: [
      "Janis, I. L. (1982). Groupthink (2:a uppl.). Houghton Mifflin.",
      "Esser, J. K. (1998). Alive and well after 25 years: A review of groupthink research. Organizational Behavior and Human Decision Processes, 73(2–3), 116–141.",
    ],
  },
};

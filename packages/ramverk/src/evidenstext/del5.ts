// Organisationen runt vardagsledarskapet (81–90) och lärande och bedömning (91–100).
import type { EvidensText } from "./typ.ts";

export const del5: Record<string, EvidensText> = {
  "81": {
    kort: "Kultur finns i det synliga, i det som sägs vara viktigt och i grundantaganden som ingen ifrågasätter.",
    beskrivning:
      "Schein beskrev organisationskultur i tre nivåer: artefakter (det man ser och hör), uttalade värderingar (det man säger att man står för) och grundläggande antaganden (det man tar för givet). Förändring som bara rör de två första nivåerna håller sällan. Modellen är en mycket använd begreppsram.",
    exempel:
      "En affisch om öppenhet är en artefakt. Ett grundantagande kan vara att den som säger ifrån är besvärlig. Det senare styr.",
    fraga: "Vad tar man för givet hos er som aldrig står i någon policy?",
    prova: "Lägg märke till vad som händer, inte vad som sägs, nästa gång någon gör fel.",
    referenser: ["Schein, E. H. (2010). Organizational culture and leadership (4:e uppl.). Jossey-Bass."],
  },
  "82": {
    kort: "Att rätta ett fel är en sak; att ifrågasätta de antaganden som gjorde felet möjligt är en annan.",
    beskrivning:
      "Argyris och Schön skilde på enkelkretslärande, att justera handlingen inom givna ramar, och dubbelkretslärande, att ändra själva ramarna. De visade också att människor ofta säger en sak (uttalad teori) och gör en annan (teori i bruk), utan att märka det. Ramverket är teoretiskt men har haft stort inflytande.",
    exempel:
      "Att rätta oktobersiffrorna är enkel krets. Att fråga varför ingen sa något förrän Erik pekade ut Samira är dubbel krets.",
    fraga: "Vilket fel hos er har rättats många gånger utan att någon frågat varför det uppstår?",
    prova: "Efter nästa misstag: fråga både ”hur rättar vi det?” och ”vad gjorde det möjligt?”.",
    referenser: [
      "Argyris, C. & Schön, D. A. (1978). Organizational learning: A theory of action perspective. Addison-Wesley.",
      "Argyris, C. (1977). Double loop learning in organizations. Harvard Business Review, 55(5), 115–125.",
    ],
  },
  "83": {
    kort: "Arbete fungerar bäst när teknik och sociala förhållanden utformas tillsammans, inte var för sig.",
    beskrivning:
      "Trist, Emery och kollegor vid Tavistockinstitutet studerade kolgruvor och fann att ny teknik som infördes utan hänsyn till arbetslagen gav sämre resultat. Socioteknisk systemteori förordar att man utformar tekniska system och arbetsorganisation samtidigt, med dem som gör arbetet. Ramverket är klassiskt och har påverkat mycket av arbetslivsforskningen.",
    exempel:
      "Ett avvikelseformulär med tolv fält är en teknisk lösning. Om ingen på kvällsskiftet hinner fylla i det har det sociala systemet glömts bort.",
    fraga: "Vilket system hos er är byggt utan dem som ska använda det?",
    prova: "Låt den som ska använda ett nytt verktyg prova det en vanlig dag innan det beslutas.",
    referenser: [
      "Trist, E. L. & Bamforth, K. W. (1951). Some social and psychological consequences of the longwall method of coal-getting. Human Relations, 4(1), 3–38.",
      "Emery, F. E. & Trist, E. L. (1960). Socio-technical systems. I C. W. Churchman & M. Verhulst (red.), Management sciences, models and techniques (vol. 2, s. 83–97). Pergamon.",
    ],
  },
  "84": {
    kort: "Höga krav utan tillräckliga resurser leder till utmattning; resurser leder till engagemang.",
    beskrivning:
      "Krav–resursmodellen, utvecklad av Demerouti, Bakker och kollegor, beskriver två processer: krav som arbetsbelastning och tidspress tär på energin, medan resurser som stöd, autonomi och återkoppling bygger engagemang och buffrar mot kraven. Metaanalyser stödjer båda processerna.",
    exempel:
      "En grupp med hård tidspress men en chef som ger stöd och tydliga prioriteringar klarar sig bättre än en grupp med samma krav utan stöd.",
    fraga: "Vilken resurs saknar din grupp mest när kraven är som högst?",
    prova: "Fråga en kollega i en pressad vecka vad som skulle hjälpa, och gör en sak av det.",
    referenser: [
      "Demerouti, E., Bakker, A. B., Nachreiner, F. & Schaufeli, W. B. (2001). The job demands–resources model of burnout. Journal of Applied Psychology, 86(3), 499–512.",
      "Bakker, A. B. & Demerouti, E. (2017). Job demands–resources theory: Taking stock and looking forward. Journal of Occupational Health Psychology, 22(3), 273–285.",
    ],
  },
  "85": {
    kort: "Medarbetare har outtalade förväntningar på vad organisationen lovat dem, och upplevda brott väger tungt.",
    beskrivning:
      "Rousseau beskrev psykologiska kontrakt: en persons uppfattning om ömsesidiga åtaganden mellan sig och organisationen. När kontraktet upplevs brutet, även om inget formellt lovats, följer minskat förtroende, engagemang och lojalitet. Metaanalyser bekräftar sambanden.",
    exempel:
      "Om en ny medarbetare fått höra att man ”alltid säger ifrån här” och sedan blir utpekad, upplever hon ett brutet löfte.",
    fraga: "Vad har din organisation lovat dig utan att säga det rakt ut?",
    prova: "Var tydlig i nästa introduktion med vad ni faktiskt kan lova, och vad ni inte kan.",
    referenser: [
      "Rousseau, D. M. (1989). Psychological and implied contracts in organizations. Employee Responsibilities and Rights Journal, 2(2), 121–139.",
      "Zhao, H., Wayne, S. J., Glibkowski, B. C. & Bravo, J. (2007). The impact of psychological contract breach on work-related outcomes: A meta-analysis. Personnel Psychology, 60(3), 647–680.",
    ],
  },
  "86": {
    kort: "Medarbetare som tror att organisationen bryr sig om dem ger mer tillbaka.",
    beskrivning:
      "Eisenberger och kollegor beskrev upplevt organisatoriskt stöd: tron att organisationen värdesätter ens bidrag och bryr sig om ens välbefinnande. Det hänger enligt metaanalyser ihop med engagemang, prestation och att man stannar, i linje med normen om ömsesidighet.",
    exempel:
      "När Lin säger ”bra” efter att Samira lagt fram sina tre punkter är det ett litet tecken på stöd. Många sådana tecken bygger tilliten.",
    fraga: "Vad gör din organisation som visar att den bryr sig, och vad visar motsatsen?",
    prova: "Tacka någon specifikt för något hon gjort, och säg vad det betydde.",
    referenser: [
      "Eisenberger, R., Huntington, R., Hutchison, S. & Sowa, D. (1986). Perceived organizational support. Journal of Applied Psychology, 71(3), 500–507.",
      "Kurtessis, J. N. m.fl. (2017). Perceived organizational support: A meta-analytic evaluation of organizational support theory. Journal of Management, 43(6), 1854–1884.",
    ],
  },
  "87": {
    kort: "Grupper kan sköta gemensamma resurser väl utan styrning uppifrån, om de själva sätter och följer upp reglerna.",
    beskrivning:
      "Ostrom studerade hur samhällen förvaltar gemensamma resurser och fann principer för hållbar självstyrning: tydliga gränser, regler anpassade till platsen, deltagande i regelbeslut, övervakning och graderade sanktioner. Forskningen har stark empirisk grund från fältstudier och experiment.",
    exempel:
      "En gemensam lista för avvikelser är en gemensam resurs. Den fungerar om gruppen själv bestämt hur den används och någon följer upp.",
    fraga: "Vilken gemensam resurs hos er förfaller för att ingen äger den?",
    prova: "Låt gruppen själv bestämma en regel för något gemensamt, och vem som följer upp.",
    referenser: [
      "Ostrom, E. (1990). Governing the commons: The evolution of institutions for collective action. Cambridge University Press.",
    ],
  },
  "88": {
    kort: "Organisationer behöver både utforska nytt och utnyttja det de redan kan, och de två konkurrerar om tiden.",
    beskrivning:
      "March beskrev spänningen mellan utforskning (söka nytt, experimentera) och utnyttjande (förfina det man redan gör). Utnyttjande ger snabba och säkra resultat och tränger därför ofta ut utforskning. Ramverket är teoretiskt men mycket inflytelserikt.",
    exempel:
      "Att alltid skicka rapporten i tid är utnyttjande. Att ta en halvtimme för att förstå varför felet uppstod är utforskning.",
    fraga: "Hur mycket av din vecka går åt till att förbättra något, och hur mycket till att hinna med?",
    prova: "Avsätt en halvtimme i veckan till att undersöka ett återkommande problem.",
    referenser: [
      "March, J. G. (1991). Exploration and exploitation in organizational learning. Organization Science, 2(1), 71–87.",
    ],
  },
  "89": {
    kort: "Olyckor uppstår sällan av ett enda fel, utan när hål i flera skyddsbarriärer råkar ligga i linje.",
    beskrivning:
      "Reasons barriärmodell, ofta kallad schweizerostmodellen, beskriver hur aktiva fel i stunden samverkar med latenta förhållanden i organisationen. Modellen flyttar blicken från den enskilda till systemet. Den är en praktisk modell som används brett inom säkerhet, men har kritiserats för att förenkla.",
    exempel:
      "Ett fel som oktoberfelet kan slinka igenom när det saknas en kontroll, den som ser det är ny och osäker, och avstämningen bara är fem minuter. Tre hål i linje.",
    fraga: "Vilka hål i era barriärer känner alla till men ingen har täppt?",
    prova: "Efter nästa incident: lista minst tre saker i systemet som bidrog, innan någon person nämns.",
    referenser: [
      "Reason, J. (1990). Human error. Cambridge University Press.",
      "Reason, J. (2000). Human error: Models and management. BMJ, 320(7237), 768–770.",
    ],
  },
  "90": {
    kort: "Nya arbetssätt sprids i en organisation genom människor, i en ordning som går att förutse.",
    beskrivning:
      "Rogers beskrev hur innovationer sprids: genom kommunikation i sociala system, med olika grupper som tar dem till sig i olika takt. Egenskaper hos innovationen, som relativ fördel, förenlighet med hur man redan arbetar och hur lätt den är att prova, påverkar spridningen. Ramverket har stöd i ett mycket stort antal studier.",
    exempel:
      "En ny rutin som går att prova en vecka och som liknar hur man redan jobbar sprids snabbare än en som kräver ett nytt system.",
    fraga: "Vem hos er prövar nytt först, och vem väntar på att se om det håller?",
    prova: "Låt de som är nyfikna prova först och berätta för de andra.",
    referenser: ["Rogers, E. M. (2003). Diffusion of innovations (5:e uppl.). Free Press."],
  },
  "91": {
    kort: "Lärande går bättre när onödig belastning på arbetsminnet minskar och kraften kan läggas på det som ska läras.",
    beskrivning:
      "Sweller beskrev kognitiv belastning: inre (uppgiftens egen svårighet), yttre (sådant som tar kraft utan att hjälpa lärandet) och relevant (den ansträngning som bygger förståelse). Utformning som minskar den yttre belastningen förbättrar lärandet, särskilt för nybörjare. Stödet är brett, men mätningen av belastningen har kritiserats.",
    exempel:
      "Spelet visar det du redan vet bredvid texten, så att du inte behöver minnas allt medan du väljer.",
    fraga: "Vad i din introduktion av nya kollegor tar kraft utan att hjälpa?",
    prova: "Ta bort en sak från nästa instruktion du skriver, och se om den blir tydligare.",
    referenser: [
      "Sweller, J. (1988). Cognitive load during problem solving: Effects on learning. Cognitive Science, 12(2), 257–285.",
      "Sweller, J., van Merriënboer, J. J. G. & Paas, F. (2019). Cognitive architecture and instructional design: 20 years later. Educational Psychology Review, 31(2), 261–292.",
    ],
  },
  "92": {
    kort: "Människor lär sig bättre av ord och bild tillsammans än av ord ensamma, om de är väl utformade.",
    beskrivning:
      "Mayer formulerade principer för multimedialt lärande, till exempel att ta bort det som inte behövs, att placera text nära bilden den hör till och att inte visa samma text både skriven och uppläst. Principerna bygger på många kontrollerade experiment, även om effekterna varierar med innehåll och förkunskaper.",
    exempel:
      "Kriteriekartan i Resan visar nivåerna både som färg och text på samma ställe, i stället för en tabell på ett ställe och en förklaring på ett annat.",
    fraga: "Vilken av dina presentationer skulle bli bättre med mindre text på bilderna?",
    prova: "Gör om en bild i nästa presentation: en bild, en mening.",
    referenser: ["Mayer, R. E. (2009). Multimedia learning (2:a uppl.). Cambridge University Press."],
  },
  "93": {
    kort: "En erfaren person kan göra sitt tänkande synligt, stötta och sedan släppa taget, som en mästare med en lärling.",
    beskrivning:
      "Collins, Brown och Newman beskrev kognitiv lärlingsskap: att visa hur man tänker (modellering), stötta medan den lärande försöker (scaffolding) och gradvis dra tillbaka stödet (fading), samt att låta den lärande sätta ord på och reflektera över sitt tänkande. Ramverket är en begreppsram, men dess delar har stöd i forskning om stöttning.",
    exempel:
      "Ledtrådar i övningarna är stöttning. När du klarar kriteriet utan dem minskar stödet, och prov har inga.",
    fraga: "Vad gör du som du aldrig har förklarat för en ny kollega hur du tänker kring?",
    prova: "Tänk högt nästa gång du löser ett problem med en kollega bredvid.",
    referenser: [
      "Collins, A., Brown, J. S. & Newman, S. E. (1989). Cognitive apprenticeship: Teaching the crafts of reading, writing, and mathematics. I L. B. Resnick (red.), Knowing, learning, and instruction (s. 453–494). Erlbaum.",
    ],
  },
  "94": {
    kort: "Lärande från erfarenhet går i en cykel: uppleva, reflektera, dra slutsatser och pröva igen.",
    beskrivning:
      "Kolb beskrev erfarenhetsbaserat lärande som en cykel med fyra steg. Cykeln är en användbar struktur för övningar och genomgångar. Hans idé om fasta lärstilar har däremot svagt stöd, och att anpassa undervisning efter lärstil har inte visat sig förbättra lärandet.",
    exempel:
      "Ett fall i spelet (uppleva), återblicken (reflektera), forskningen bakom (begreppsliggöra) och nästa fall i en ny arena (pröva) följer cykeln.",
    fraga: "Vilket steg i cykeln hoppar du oftast över?",
    prova: "Efter nästa svåra samtal: skriv två meningar om vad du lärde dig och vad du ska göra annorlunda.",
    missforstand:
      "Att människor har fasta lärstilar som undervisningen ska anpassas till. Det stödjs inte av forskningen.",
    referenser: [
      "Kolb, D. A. (1984). Experiential learning. Prentice Hall.",
      "Pashler, H., McDaniel, M., Rohrer, D. & Bjork, R. (2008). Learning styles: Concepts and evidence. Psychological Science in the Public Interest, 9(3), 105–119.",
    ],
  },
  "95": {
    kort: "Att plocka fram det man lärt sig ur minnet stärker det mer än att läsa om det.",
    beskrivning:
      "Roediger och Karpicke visade att studenter som testade sig själva mindes mer en vecka senare än de som läste om texten, även om de som läste om trodde att de lärt sig bättre. Metaanalyser bekräftar att återkallningsövning är en av de mest robusta strategierna för lärande.",
    exempel:
      "Repetitionerna i spelet ber dig välja igen i ett liknande läge, i stället för att läsa vad du borde ha gjort.",
    fraga: "Hur övar du på det du vill komma ihåg: läser du om, eller försöker du minnas?",
    prova: "Efter nästa utbildning: skriv ner det du minns dagen efter innan du tittar i materialet.",
    referenser: [
      "Roediger, H. L. & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. Psychological Science, 17(3), 249–255.",
      "Adesope, O. O., Trevisan, D. A. & Sundararajan, N. (2017). Rethinking the use of tests: A meta-analysis of practice testing. Review of Educational Research, 87(3), 659–701.",
    ],
  },
  "96": {
    kort: "Övning spridd över tid ger bättre minne än samma mängd övning samlad på en gång.",
    beskrivning:
      "Cepeda och kollegor sammanställde hundratals studier och visade att utspridd övning ger bättre långtidsminne än samlad. Det bästa avståndet mellan övningstillfällena beror på hur länge man vill minnas. Effekten är en av de bäst belagda inom lärande.",
    exempel:
      "Repetitionerna i spelet erbjuds först när du spelat minst två andra fall sedan dess, för att sprida övningen.",
    fraga: "Vad lärde du dig på en kurs som du aldrig övade på igen?",
    prova: "Boka in tre korta tillfällen de närmaste veckorna för att öva på något du vill behålla.",
    referenser: [
      "Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T. & Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. Psychological Bulletin, 132(3), 354–380.",
    ],
  },
  "97": {
    kort: "Det man lär sig på en utbildning förs över till arbetet bara under vissa villkor.",
    beskrivning:
      "Baldwin och Ford beskrev tre grupper av faktorer som påverkar överföring: den lärandes egenskaper, utbildningens utformning och arbetsmiljön, till exempel stöd från chef och möjlighet att använda det man lärt sig. Senare metaanalyser bekräftar att särskilt arbetsmiljön och möjligheten att öva spelar stor roll.",
    exempel:
      "Spelet ber dig pröva i vardagen, och prov i nya arenor visar om färdigheten håller i ett annat sammanhang.",
    fraga: "Vad har du lärt dig på en kurs som du aldrig fått chans att använda?",
    prova: "Välj en sak från något du lärt dig nyligen och bestäm när du ska använda den på jobbet.",
    referenser: [
      "Baldwin, T. T. & Ford, J. K. (1988). Transfer of training: A review and directions for future research. Personnel Psychology, 41(1), 63–105.",
    ],
  },
  "98": {
    kort: "Bedömning som används för att justera undervisningen och ge återkoppling under lärandet kan förbättra resultaten.",
    beskrivning:
      "Black och Wiliam sammanställde forskning om formativ bedömning och fann betydande vinster när lärare använder information om elevernas förståelse för att justera undervisningen. Senare forskning har ifrågasatt storleken på effekterna och visat att de beror mycket på hur det görs, men grundidén har brett stöd.",
    exempel:
      "Återkopplingen efter varje val i spelet säger vad som visade kriteriet och vad du visste, så att nästa försök kan bli bättre.",
    fraga: "Får de du leder veta hur det går medan de fortfarande kan ändra något?",
    prova: "Ge återkoppling på något under arbetets gång, i stället för när det är klart.",
    referenser: [
      "Black, P. & Wiliam, D. (1998). Assessment and classroom learning. Assessment in Education, 5(1), 7–74.",
      "Kingston, N. & Nash, B. (2011). Formative assessment: A meta-analysis and a call for research. Educational Measurement: Issues and Practice, 30(4), 28–37.",
    ],
  },
  "99": {
    kort: "Nästan alla kan nå höga nivåer om de får tid, återkoppling och möjlighet att öva tills de behärskar ett steg.",
    beskrivning:
      "Bloom föreslog mastery learning: dela innehållet i enheter, ge formativa test, ge extra stöd till dem som inte nått målet och gå vidare först när enheten behärskas. Metaanalyser visar positiva effekter på lärande, även om de är mindre i stora standardiserade test.",
    exempel:
      "I spelet går en färdighet att visa igen i ett nytt fall, och diplom kräver att den visats självständigt flera gånger.",
    fraga: "Vad har du lämnat halvlärt för att det var dags att gå vidare?",
    prova: "Välj en färdighet och öva tills du klarar den utan stöd två gånger i rad.",
    referenser: [
      "Bloom, B. S. (1968). Learning for mastery. Evaluation Comment, 1(2), 1–12.",
      "Kulik, C.-L. C., Kulik, J. A. & Bangert-Drowns, R. L. (1990). Effectiveness of mastery learning programs: A meta-analysis. Review of Educational Research, 60(2), 265–299.",
    ],
  },
  "100": {
    kort: "Ett bra prov börjar med vad man vill kunna säga om den som prövas, och vilka handlingar som skulle visa det.",
    beskrivning:
      "Evidence-Centered Design, utvecklat av Mislevy och kollegor vid ETS, är ett ramverk för att utforma bedömningar. Man börjar med vad man vill påstå om den bedömdas förmåga, bestämmer vilka observerbara handlingar som skulle stödja påståendet och konstruerar sedan uppgifter som ger tillfälle till de handlingarna. Det är en begreppsram och ett arbetssätt, inte en effektteori.",
    exempel:
      "Spelets bedömning är byggd så: varje kriterium har beteenden som visar det, och varje fall ger tillfälle till dem. Om en väg inte gav tillfälle står det att underlag saknas.",
    fraga:
      "När ni bedömer någon på jobbet, vilka handlingar ser ni faktiskt, och vad drar ni för slutsatser?",
    prova:
      "Skriv ner vilka konkreta handlingar som skulle visa att någon klarar en uppgift, innan du bedömer.",
    referenser: [
      "Mislevy, R. J., Steinberg, L. S. & Almond, R. G. (2003). On the structure of educational assessments. Measurement: Interdisciplinary Research and Perspectives, 1(1), 3–62.",
      "Mislevy, R. J., Almond, R. G. & Lukas, J. F. (2003). A brief introduction to evidence-centered design (ETS Research Report RR-03-16). Educational Testing Service.",
    ],
  },
};

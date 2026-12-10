// Tillägg som projektets dokument nämner (T01–T28) och grunden för progressionen (T29–T35).
import type { EvidensText } from "./typ.ts";

export const del6: Record<string, EvidensText> = {
  T01: {
    kort: "Återkoppling förbättrar i genomsnitt prestationen, men i drygt en tredjedel av fallen gör den den sämre.",
    beskrivning:
      "Kluger och DeNisi sammanställde över hundra år av studier om återkopplingsinsatser. Effekten var i genomsnitt positiv men varierade kraftigt, och i drygt en tredjedel av jämförelserna (38 %) försämrades prestationen. Återkoppling som riktar uppmärksamheten mot uppgiften och hur den görs hjälper; återkoppling som riktar den mot jaget riskerar att stjälpa.",
    exempel:
      "Spelet säger ”frågan nådde Lin, men genom någon utan mandat”, inte ”du är dålig på att påverka”.",
    fraga: "Handlade den senaste återkoppling du gav om uppgiften eller om personen?",
    prova: "Formulera nästa återkoppling som vad som fungerade, vad som kan göras annorlunda och nästa steg.",
    missforstand: "Att all återkoppling är bra. Fel sorts återkoppling kan göra mer skada än ingen alls.",
    referenser: [
      "Kluger, A. N. & DeNisi, A. (1996). The effects of feedback interventions on performance: A historical review, a meta-analysis, and a preliminary feedback intervention theory. Psychological Bulletin, 119(2), 254–284.",
    ],
  },
  T02: {
    kort: "En strukturerad genomgång efter en övning eller insats förbättrar teamets och individens prestation.",
    beskrivning:
      "Tannenbaum och Cerasoli sammanställde studier av debriefing, genomgångar efter en uppgift där man reflekterar över vad som hände och vad man ska göra annorlunda. Genomgångarna förbättrade prestationen med i genomsnitt ungefär en fjärdedels standardavvikelse, mest när de var strukturerade och fokuserade på specifika händelser.",
    exempel: "Återblicken efter varje fall är en genomgång: vad du visste, vad du gjorde och vad det visade.",
    fraga: "När gick ni senast igenom en insats tillsammans efteråt, och vad ändrades av det?",
    prova:
      "Efter nästa större uppgift: tio minuter med tre frågor. Vad hände? Varför? Vad gör vi nästa gång?",
    referenser: [
      "Tannenbaum, S. I. & Cerasoli, C. P. (2013). Do team and individual debriefs enhance performance? A meta-analysis. Human Factors, 55(1), 231–245.",
    ],
  },
  T03: {
    kort: "Överföring av träning till arbetet påverkas mest av den lärandes motivation och av stödet på arbetsplatsen.",
    beskrivning:
      "Blume och kollegor gjorde en metaanalys av faktorer som påverkar om det man lärt sig används i arbetet. Kognitiv förmåga, motivation och ett stödjande arbetsklimat hade samband med överföring. Sambanden var starkare när samma person rapporterade både faktorer och utfall, vilket gör att storleken ska tolkas försiktigt.",
    exempel:
      "Den som får möjlighet att pröva i vardagen, och en chef som frågar hur det gick, använder mer av det hon lärt sig.",
    fraga: "Vem frågar dig om det du lärt dig efter en kurs?",
    prova:
      "Berätta för din chef eller en kollega vad du vill pröva från spelet, och be dem fråga om en vecka.",
    referenser: [
      "Blume, B. D., Ford, J. K., Baldwin, T. T. & Huang, J. L. (2010). Transfer of training: A meta-analytic review. Journal of Management, 36(4), 1065–1105.",
    ],
  },
  T04: {
    kort: "Lärande med seriösa spel ger i genomsnitt bättre lärande och minne än traditionell undervisning, men inte mer motivation.",
    beskrivning:
      "Wouters och kollegor fann i en metaanalys att seriösa spel gav bättre lärande och kvarhållande än jämförbar undervisning, särskilt när spelet kompletterades med annan undervisning och spelades flera gånger. Spelen var däremot inte mer motiverande än jämförelsegrupperna.",
    exempel:
      "Spelet är tänkt att användas flera gånger, med repetitioner och genomgångar, inte som en enstaka upplevelse.",
    fraga: "Vad skulle hjälpa dig att återvända till spelet, inte bara spela igenom det?",
    prova: "Spela ett fall igen efter en vecka och jämför vad du gör.",
    missforstand: "Att spel automatiskt motiverar mer. Det som visats är bättre lärande, inte mer lust.",
    referenser: [
      "Wouters, P., van Nimwegen, C., van Oostendorp, H. & van der Spek, E. D. (2013). A meta-analysis of the cognitive and motivational effects of serious games. Journal of Educational Psychology, 105(2), 249–265.",
    ],
  },
  T05: {
    kort: "Spelelement som poäng och märken kan ge små positiva effekter på lärande, men resultaten varierar mycket.",
    beskrivning:
      "Sailer och Homner fann i en metaanalys små positiva effekter av spelifiering på kognitivt, motivationellt och beteendemässigt lärande. Effekterna var osäkra för motivation och berodde mycket på utformningen, till exempel om spelelementen gav en meningsfull berättelse och social interaktion.",
    exempel:
      "Medaljerna i spelet belönar utforskande och reflektion, aldrig rätt svar, för att inte flytta fokus från lärandet.",
    fraga: "När har en poängräkning fått dig att göra mindre av det som var meningen?",
    prova: "Lägg märke till om du väljer för att få en medalj eller för att se vad som händer.",
    referenser: [
      "Sailer, M. & Homner, L. (2020). The gamification of learning: A meta-analysis. Educational Psychology Review, 32(1), 77–112.",
    ],
  },
  T06: {
    kort: "Att först försöka lösa ett problem man ännu inte kan, och sedan få undervisning, kan ge djupare förståelse.",
    beskrivning:
      "Sinha och Kapur sammanställde studier av produktivt misslyckande: att låta lärande ta sig an ett problem före instruktion. I genomsnitt gav det bättre begreppsförståelse och överföring än instruktion först, särskilt när försöken var välutformade. Effekterna var mindre för rena procedurkunskaper.",
    exempel: "Första kapitlet låter dig välja innan du fått någon teori. Fördjupningen kommer efter valet.",
    fraga: "Vad har du förstått bättre för att du först gjorde fel?",
    prova: "Låt en ny kollega försöka själv innan du visar, och gå sedan igenom tillsammans.",
    referenser: [
      "Sinha, T. & Kapur, M. (2021). When problem solving followed by instruction works: Evidence for productive failure. Review of Educational Research, 91(5), 761–798.",
    ],
  },
  T07: {
    kort: "Många populära påståenden om hjärnan och lärande, som lärstilar och att vi bara använder tio procent av hjärnan, saknar stöd.",
    beskrivning:
      "Howard-Jones beskriver neuromyter: missuppfattningar om hjärnan som sprids i utbildning, till exempel att man lär sig bäst i sin lärstil eller att människor är vänster- eller högerhjärnade. Undersökningar visar att många lärare tror på dem. Myterna kan leda till att tid läggs på metoder utan effekt.",
    exempel: "Spelet anpassar svårighet efter vad du visat, inte efter någon lärstil.",
    fraga: "Vilket påstående om hjärnan har du hört på en ledarskapskurs som du aldrig kontrollerat?",
    prova: "Nästa gång någon hänvisar till hjärnforskning: fråga efter källan.",
    missforstand:
      "Att neurovetenskap redan kan säga hur man ska undervisa. Avståndet mellan hjärnforskning och klassrum är fortfarande stort.",
    referenser: [
      "Howard-Jones, P. A. (2014). Neuroscience and education: Myths and messages. Nature Reviews Neuroscience, 15(12), 817–824.",
    ],
  },
  T08: {
    kort: "Ledare som erkänner sina begränsningar, lyfter andras styrkor och visar att de lär sig, får mer engagerade medarbetare.",
    beskrivning:
      "Owens och Hekman beskrev ödmjukt ledarskap som tre beteenden: att se sig själv realistiskt, att uppskatta andras bidrag och att vara öppen för att lära. Metaanalyser, bland annat av Luo och kollegor, visar samband med medarbetares engagemang, prestation och psykologiska trygghet.",
    exempel:
      "”Jag borde ha frågat Samira först i stället för att låta Erik ta det på mötet” är ödmjukt utan att vara självutplånande.",
    fraga: "När sa du senast ”det vet jag inte” inför din grupp?",
    prova: "Fråga någon i gruppen om råd i en fråga där hon kan mer än du.",
    referenser: [
      "Owens, B. P. & Hekman, D. R. (2012). Modeling how to grow: An inductive examination of humble leader behaviors, contingencies, and outcomes. Academy of Management Journal, 55(4), 787–818.",
      "Luo, Y., Zhang, Z., Chen, Q., Zhang, K., Wang, Y. & Peng, J. (2022). Humble leadership and its outcomes: A meta-analysis. Frontiers in Psychology, 13, 980322.",
    ],
  },
  T09: {
    kort: "Mentorskap ger små men konsekventa positiva effekter på bland annat attityder, hälsa och relationer.",
    beskrivning:
      "Eby och kollegor gjorde en metaanalys av mentorskap i ungdom, utbildning och arbetsliv. Effekterna var små men positiva på flera utfall. Relationens kvalitet, att mentor och adept faktiskt får kontakt och förtroende, betydde mer än formella program.",
    exempel:
      "En erfaren kollega som berättar hur hon gjorde första gången hon sa emot en chef kan vara värd mer än en kurs.",
    fraga: "Vem lär du dig mest av på jobbet, och vet hon om det?",
    prova: "Be någon du ser upp till om en halvtimme för att berätta om ett svårt beslut hon fattat.",
    referenser: [
      "Eby, L. T., Allen, T. D., Evans, S. C., Ng, T. & DuBois, D. L. (2008). Does mentoring matter? A multidisciplinary meta-analysis comparing mentored and non-mentored individuals. Journal of Vocational Behavior, 72(2), 254–267.",
    ],
  },
  T10: {
    kort: "Coaching på arbetsplatsen har positiva effekter, särskilt på lärande och färdigheter.",
    beskrivning:
      "Jones, Woods och Guillaume fann i en metaanalys att coaching på arbetsplatsen förbättrade bland annat individuella resultat och färdigheter. Effekterna var inte sämre när coachingen skedde på distans, och interna coacher var minst lika effektiva som externa.",
    exempel: "En kollega som frågar ”vad tänkte du göra nu?” i stället för att ge svaret coachar.",
    fraga: "Vem skulle du kunna coacha med en fråga i stället för ett svar den här veckan?",
    prova: "Svara på nästa fråga från en kollega med en motfråga om vad hon själv tänker.",
    referenser: [
      "Jones, R. J., Woods, S. A. & Guillaume, Y. R. F. (2016). The effectiveness of workplace coaching: A meta-analysis of learning and performance outcomes from coaching. Journal of Occupational and Organizational Psychology, 89(2), 249–277.",
    ],
  },
  T11: {
    kort: "Ledning i kris handlar om att förstå läget, fatta beslut, ge mening åt det som händer, avsluta och lära.",
    beskrivning:
      "Boin och kollegor beskrev krisledning som ett antal uppgifter: att upptäcka och förstå krisen, fatta och samordna beslut, kommunicera en begriplig bild, avsluta krisläget och lära efteråt. Ramverket bygger på analyser av många verkliga kriser och är begreppsligt snarare än prövat.",
    exempel:
      "En kvart före utskicket med en möjlig felaktig rapport är en liten kris: läget behöver förstås, ett beslut fattas och någon berätta för kunden.",
    fraga: "Vilken av uppgifterna glöms oftast bort hos er när det brinner?",
    prova: "Efter nästa akuta läge: avsätt tid för att lära, inte bara för att gå vidare.",
    referenser: [
      "Boin, A., 't Hart, P., Stern, E. & Sundelius, B. (2016). The politics of crisis management (2:a uppl.). Cambridge University Press.",
    ],
  },
  T12: {
    kort: "Under hot tenderar organisationer att strama åt kontrollen och falla tillbaka på invanda svar.",
    beskrivning:
      "Staw, Sandelands och Dutton beskrev hotstelhet (threat rigidity): under hot begränsas informationsbearbetningen och kontrollen centraliseras. Det kan vara funktionellt när det gamla svaret passar, men farligt när läget kräver något nytt. Ramverket är teoretiskt med stöd från flera studier.",
    exempel:
      "Under tidspress kan Lin säga ”allt går via mig just nu”. Det ger kontroll men gör att det Samira vet aldrig kommer fram.",
    fraga: "Vad slutar ni göra när trycket ökar, som ni egentligen behöver mer av då?",
    prova: "I nästa pressade läge: fråga en person till om hennes bild innan beslutet.",
    referenser: [
      "Staw, B. M., Sandelands, L. E. & Dutton, J. E. (1981). Threat rigidity effects in organizational behavior: A multilevel analysis. Administrative Science Quarterly, 26(4), 501–524.",
    ],
  },
  T13: {
    kort: "Organisationer lär sig lättare av det som ligger nära i tid och rum, och missar det som ligger längre bort.",
    beskrivning:
      "Levinthal och March beskrev lärandets närsynthet: tendensen att prioritera det kortsiktiga, det närliggande och framgångar framför misslyckanden. Det gör att organisationer förfinar det de redan gör och missar signaler om större förändringar. Ramverket är teoretiskt.",
    exempel:
      "Att rätta oktoberfelet är nära och synligt. Att det hänt tre gånger på ett halvår syns bara om någon tittar bakåt.",
    fraga: "Vilken långsam förändring hos er märker ingen för att den sker lite i taget?",
    prova: "Titta tillbaka ett halvår på ett återkommande problem och räkna hur ofta det hänt.",
    referenser: [
      "Levinthal, D. A. & March, J. G. (1993). The myopia of learning. Strategic Management Journal, 14(S2), 95–112.",
    ],
  },
  T14: {
    kort: "Medkänsla på jobbet är att lägga märke till någons lidande, känna med och handla för att lindra det.",
    beskrivning:
      "Dutton, Workman och Hardin beskriver medkänsla i organisationer som en process i flera steg: att märka, att tolka, att känna och att handla. Organisationer kan göra det lättare eller svårare genom sina rutiner och normer. Fältet är främst begreppsligt och kvalitativt.",
    exempel:
      "Att märka att Samira har blivit tyst sedan torsdagen, och fråga hur hon har det, är början på medkänsla.",
    fraga: "Vem i din närhet har det svårt just nu utan att det syns i arbetet?",
    prova: "Fråga en kollega som verkar ha tystnat hur hon har det, och lyssna utan att lösa.",
    referenser: [
      "Dutton, J. E., Workman, K. M. & Hardin, A. E. (2014). Compassion at work. Annual Review of Organizational Psychology and Organizational Behavior, 1, 277–304.",
    ],
  },
  T15: {
    kort: "Att hjälpa till utöver sin roll är oftast bra, men under socialt tryck kan det leda till utmattning.",
    beskrivning:
      "Bolino och kollegor har studerat medborgarskapsbeteenden, att hjälpa till utöver sin roll, och deras baksidor. När hjälpen upplevs som ett krav snarare än ett val kan den leda till stress, konflikt mellan arbete och privatliv och utmattning. Stödet kommer från flera empiriska studier.",
    exempel:
      "Den som alltid stannar kvar och rättar andras siffror blir till slut den enda som gör det, och orkar inte.",
    fraga: "Vilken hjälp ger du som har blivit en förväntan?",
    prova: "Säg nej till en extra uppgift den här veckan, och erbjud något mindre i stället.",
    referenser: [
      "Bolino, M. C., Klotz, A. C., Turnley, W. H. & Harvey, J. (2013). Exploring the dark side of organizational citizenship behavior. Journal of Organizational Behavior, 34(4), 542–559.",
    ],
  },
  T16: {
    kort: "Innovation kräver att ledare växlar mellan att öppna för nya idéer och att stänga för att få saker gjorda.",
    beskrivning:
      "Rosing, Frese och Bausch föreslog att innovationsledarskap kräver både öppnande beteenden (uppmuntra experiment, tillåta misstag) och stängande beteenden (sätta rutiner, följa upp), och förmågan att växla mellan dem. Modellen är en begreppsram baserad på en genomgång av forskningen.",
    exempel:
      "När Samira, Erik och Nils formar rutinen behövs öppnande. När den ska börja gälla på måndag behövs stängande.",
    fraga: "Är du bättre på att öppna eller på att stänga?",
    prova: "Säg högt i nästa möte vilken fas ni är i: nu samlar vi idéer, eller nu bestämmer vi.",
    referenser: [
      "Rosing, K., Frese, M. & Bausch, A. (2011). Explaining the heterogeneity of the leadership–innovation relationship: Ambidextrous leadership. The Leadership Quarterly, 22(5), 956–974.",
    ],
  },
  T17: {
    kort: "Datorbaserade simuleringsspel ger bättre kunskaper och färdigheter än jämförbar undervisning, särskilt med aktiv övning.",
    beskrivning:
      "Sitzmann fann i en metaanalys att simuleringsspel för vuxna gav högre självtillit, kunskaper och kvarhållande än jämförelsegrupperna. Fördelarna var större när spelet var aktivt snarare än passivt, när man fick spela obegränsat och när spelet kompletterades med annan undervisning.",
    exempel: "Fallen i spelet går att spela flera gånger, och återblick och forskning kompletterar dem.",
    fraga: "Vad i en simulering gör att du tar med dig något till verkligheten?",
    prova: "Efter ett fall: skriv en mening om vad du skulle göra om samma sak hände på jobbet i morgon.",
    referenser: [
      "Sitzmann, T. (2011). A meta-analytic examination of the instructional effectiveness of computer-based simulation games. Personnel Psychology, 64(2), 489–528.",
    ],
  },
  T18: {
    kort: "Empati (att känna med) och medkänsla (att vilja den andra väl) är olika processer, och medkänsla tröttar mindre.",
    beskrivning:
      "Singer och Klimecki beskriver forskning som skiljer på empatisk smärta, att dela den andras lidande, och medkänsla, en varm omtanke riktad mot den andra. Studier tyder på att träning i medkänsla kan minska den egna belastningen och öka hjälpbeteende. Stödet kommer från experiment, ofta med små grupper.",
    exempel:
      "Att ta in Samiras obehag helt kan göra dig själv handlingsförlamad. Att rikta omtanke mot henne och fråga vad hon behöver gör det möjligt att hjälpa.",
    fraga: "När blev du så berörd av någons situation att du inte kunde hjälpa?",
    prova: "Nästa gång någon har det svårt: fråga ”vad skulle hjälpa dig just nu?”.",
    referenser: [
      "Singer, T. & Klimecki, O. M. (2014). Empathy and compassion. Current Biology, 24(18), R875–R878.",
    ],
  },
  T19: {
    kort: "Ett gott omdöme växer av att handla, reflektera och lära i konkreta situationer, inte bara av att kunna regler.",
    beskrivning:
      "Dygdetiken, med rötter hos Aristoteles, ser praktisk klokhet (fronesis) som förmågan att se vad situationen kräver och handla väl i den. Den kan inte reduceras till regler utan utvecklas genom erfarenhet och reflektion. Det är en filosofisk tradition, inte en empirisk teori, men den ger språk åt varför ledarskap tränas i fall.",
    exempel:
      "Det finns ingen regel för när man ska nämna Samira vid namn. Det kräver ett omdöme om just den situationen.",
    fraga: "I vilken situation har du mer nytta av ditt omdöme än av en regel?",
    prova: "Efter ett svårt beslut: skriv ner vad i situationen som avgjorde, inte bara vad du gjorde.",
    referenser: [
      "Hursthouse, R. & Pettigrove, G. (2022). Virtue ethics. I E. N. Zalta & U. Nodelman (red.), The Stanford Encyclopedia of Philosophy (vinterutgåvan 2022).",
    ],
  },
  T20: {
    kort: "Proaktiva personer tar initiativ för att förändra sin situation, och det hänger ihop med bättre prestation och karriär.",
    beskrivning:
      "Tornau och Frese gjorde en metaanalys av fyra närliggande begrepp för proaktivitet, bland annat personligt initiativ och proaktiv personlighet. Alla hade samband med prestation, men personligt initiativ, ett beteende, förklarade mer än personlighetsdragen.",
    exempel: "Att föreslå en rutin innan Lin ber om den är personligt initiativ.",
    fraga: "Vilket problem väntar du på att någon annan ska be dig lösa?",
    prova: "Föreslå en liten förbättring i ditt arbete den här veckan, utan att någon bett om den.",
    referenser: [
      "Tornau, K. & Frese, M. (2013). Construct clean-up in proactivity research: A meta-analysis on the nomological net of work-related proactivity concepts and their incremental validities. Applied Psychology, 62(1), 44–96.",
    ],
  },
  T21: {
    kort: "Olika proaktiva beteenden, som att säga ifrån och ta ansvar, hänger ihop men är inte samma sak.",
    beskrivning:
      "Thomas, Whitman och Viswesvaran jämförde fyra proaktiva begrepp i en metaanalys, bland annat voice och att ta ansvar. Begreppen hade samband med varandra och med prestation, men skilde sig tillräckligt för att mätas var för sig.",
    exempel:
      "Att säga ifrån om oktobersiffrorna (voice) och att sedan driva fram en rutin (att ta ansvar) är två olika steg.",
    fraga: "Är du bättre på att säga ifrån eller på att ta ansvar för det du sagt?",
    prova: "Följ upp en sak du sagt ifrån om tidigare, och se vad som hänt.",
    referenser: [
      "Thomas, J. P., Whitman, D. S. & Viswesvaran, C. (2010). Employee proactivity in organizations: A comparative meta-analysis of emergent proactive constructs. Journal of Occupational and Organizational Psychology, 83(2), 275–300.",
    ],
  },
  T22: {
    kort: "Träning i personligt initiativ kan ge bättre resultat än traditionell affärsutbildning.",
    beskrivning:
      "Campos och kollegor genomförde ett randomiserat fältexperiment med småföretagare i Togo. Träning i personligt initiativ, med fokus på att tänka framåt och agera, gav större vinstökning än traditionell affärsutbildning. Studien är en enskild men stor och välgjord studie; resultaten behöver prövas i andra sammanhang.",
    exempel:
      "Spelet tränar initiativ genom att låta dig ta det, och se vad som händer, i stället för att bara läsa om det.",
    fraga: "Vad skulle du göra annorlunda om du tänkte tre månader framåt i stället för en vecka?",
    prova: "Välj ett mål för nästa kvartal och skriv första steget du kan ta i morgon.",
    referenser: [
      "Campos, F., Frese, M., Goldstein, M., Iacovone, L., Johnson, H. C., McKenzie, D. & Mensmann, M. (2017). Teaching personal initiative beats traditional training in boosting small business in West Africa. Science, 357(6357), 1287–1290.",
    ],
  },
  T23: {
    kort: "Team som arbetar aktivt över sina gränser presterar i genomsnitt bättre.",
    beskrivning:
      "En metaanalys av gränsarbete i team (boundary spanning) sammanfattar forskningen om hur team hämtar information, representerar sig och samordnar med andra. En metaanalys av 85 studier med 10 848 team (Leicht-Deobald m.fl. 2025) fann ett positivt samband med prestation. Det var starkare när gränsarbetet riktades utanför den egna organisationen, när det handlade om att söka kontakt snarare än att skydda teamet och när den formella ledaren skötte det.",
    exempel:
      "Leveransgruppen som pratar med kunden om vad som är kritiskt kan prioritera rätt när något dyker upp.",
    fraga: "Vilken grupp utanför er påverkar mest ert arbete, och hur ofta pratar ni?",
    prova: "Boka ett kort samtal med en grupp ni är beroende av, bara för att förstå deras läge.",
    referenser: [
      "Leicht-Deobald, U., Backmann, J., de Vries, T. A., Weiss, M., Hohmann, S., Walter, F., van der Vegt, G. S. & Hoegl, M. (2025). A contingency framework for the performance consequences of team boundary management: A meta-analysis of 30 years of research. Journal of Management, 51(2), 704–747.",
      "Marrone, J. A. (2010). Team boundary spanning: A multilevel review of past research and proposals for the future. Journal of Management, 36(4), 911–940.",
    ],
  },
  T24: {
    kort: "En strukturerad överlämning mellan skift minskade medicinska fel och skador i en stor studie.",
    beskrivning:
      "Starmer och kollegor införde I-PASS, ett strukturerat sätt att lämna över patienter mellan läkare, på flera barnsjukhus. Medicinska fel och förebyggbara skador minskade utan att överlämningarna tog längre tid. Studien är stor men inte randomiserad, och resultaten gäller sjukvård.",
    exempel:
      "En rutin som når kvällsskiftet behöver en fast form för vad som lämnas över, inte bara en lista som ligger någonstans.",
    fraga: "Vad tappas bort hos er när arbete lämnas över mellan personer eller skift?",
    prova: "Gör en kort mall för nästa överlämning: läget, vad som är osäkert, vad som ska göras.",
    referenser: [
      "Starmer, A. J. m.fl. (2014). Changes in medical errors after implementation of a handoff program. The New England Journal of Medicine, 371(19), 1803–1812.",
    ],
  },
  T25: {
    kort: "Träning mot tankefel kan minska dem, men effekterna är ofta begränsade och förs inte alltid över.",
    beskrivning:
      "Swaryandini och kollegor fann 54 randomiserade studier av undervisning mot kognitiva bias bland studenter. Metaanalysen av 41 av dem visar en liten men säker effekt (g = 0,26) med stor variation mellan studierna. Hur väl effekten förs över till verkliga beslut är osäkert.",
    exempel:
      "Att lära sig om bekräftelsebias hjälper lite. Att ha en rutin där någon söker skäl emot hjälper mer.",
    fraga: "Vilket tankefel vet du att du har, men gör ändå?",
    prova: "Inför nästa beslut: skriv ner vad som skulle få dig att ändra dig.",
    referenser: [
      "Swaryandini, G., Graham, J., Griffith, S. m.fl. (2025). Systematic review and meta-analysis of educational approaches to reduce cognitive biases among students. Nature Human Behaviour, 9, 2510–2538.",
      "Morewedge, C. K. m.fl. (2015). Debiasing decisions: Improved decision making with a single training intervention. Policy Insights from the Behavioral and Brain Sciences, 2(1), 129–140.",
    ],
  },
  T26: {
    kort: "Ett enda träningstillfälle med ett spel kan minska vissa tankefel i flera veckor.",
    beskrivning:
      "Morewedge och kollegor lät deltagare spela ett datorspel eller se en video om tankefel som bekräftelsebias och fundamentala attributionsfelet. Spelet minskade felen mer än videon, och effekten fanns kvar efter två månader. Resultaten gäller testuppgifter; hur väl de förs över till verkliga beslut är mindre känt.",
    exempel:
      "Återblicken visar vad du visste när du valde, för att motverka att du bedömer valet efter hur det gick.",
    fraga: "När bedömde du senast ett beslut efter utfallet i stället för efter vad man visste då?",
    prova: "Gå igenom ett eget beslut som gick dåligt och skriv vad du visste då, inte nu.",
    referenser: [
      "Morewedge, C. K., Yoon, H., Scopelliti, I., Symborski, C. W., Korris, J. H. & Kassam, K. S. (2015). Debiasing decisions: Improved decision making with a single training intervention. Policy Insights from the Behavioral and Brain Sciences, 2(1), 129–140.",
    ],
  },
  T27: {
    kort: "Belöningar som är beroende av att man gör en uppgift kan minska lusten att göra den för dess egen skull.",
    beskrivning:
      "Deci, Koestner och Ryan sammanställde 128 experiment och fann att förväntade, påtagliga belöningar för att utföra en intressant uppgift minskade den inre motivationen. Verbal uppskattning hade motsatt effekt. Resultaten har diskuterats, men huvudslutsatsen står sig i stora drag.",
    exempel: "Därför ger spelets medaljer aldrig belöning för rätt svar, och räknas inte mot diplom.",
    fraga: "Vad gör du på jobbet för att det är roligt, och vad skulle hända om det började belönas?",
    prova: "Ge någon uppskattning för hur hon tänkte, inte bara för resultatet.",
    referenser: [
      "Deci, E. L., Koestner, R. & Ryan, R. M. (1999). A meta-analytic review of experiments examining the effects of extrinsic rewards on intrinsic motivation. Psychological Bulletin, 125(6), 627–668.",
    ],
  },
  T28: {
    kort: "Påståendet att 93 procent av kommunikation är kroppsspråk och tonfall bygger på en missläsning av två små experiment.",
    beskrivning:
      "Mehrabians studier undersökte hur människor tolkar enstaka ord om känslor när ordet, tonfallet och ansiktsuttrycket säger olika saker. Resultaten gällde just den situationen. Att de skulle visa att orden bara står för sju procent av all kommunikation har Mehrabian själv tagit avstånd från.",
    exempel:
      "Spelet lägger stor vikt vid vad du faktiskt säger i ett meddelande: vad som är känt, vem som har sett det och vad du ber om.",
    fraga: "Var har du hört regeln 7–38–55, och vad användes den till?",
    prova: "Nästa gång någon citerar regeln: fråga vad experimentet faktiskt mätte.",
    missforstand: "Att ord betyder lite. I de flesta samtal på jobbet är innehållet avgörande.",
    referenser: [
      "Mehrabian, A. & Wiener, M. (1967). Decoding of inconsistent communications. Journal of Personality and Social Psychology, 6(1), 109–114.",
      "Mehrabian, A. (1971). Silent messages. Wadsworth.",
    ],
  },
  T29: {
    kort: "Ledarskap växer som annan expertis: nybörjaren och experten ser olika saker i samma läge.",
    beskrivning:
      "Lord och Hall beskriver utvecklingen av ledarskapsförmåga som en väg från nybörjare via mellannivå till expert. På varje nivå behandlas information på ett kvalitativt annat sätt: nybörjaren följer regler och ytliga drag, experten ser djupare mönster och väger in värderingar. Identitet, att se sig själv som ledare, och förmågan att reglera sina känslor driver utvecklingen.",
    exempel:
      "Spelets steg A–D bygger på det: de tidiga stegen tränar att se läget som det är, de senare att väga krav som drar åt olika håll.",
    fraga: "Vad ser du i dag i ett möte som du inte såg för fem år sedan?",
    prova: "Be någon mer erfaren berätta vad hon lade märke till i ett möte ni båda var på.",
    referenser: [
      "Lord, R. G. & Hall, R. J. (2005). Identity, deep structure and the development of leadership skill. The Leadership Quarterly, 16(4), 591–615.",
    ],
  },
  T30: {
    kort: "Att förstå människor och att tänka klart behövs på alla nivåer; strategi kommer högre upp.",
    beskrivning:
      "Mumford, Campion och Morgeson delade in ledarskapsförmågor i kognitiva, mellanmänskliga, affärsmässiga och strategiska, och mätte vad som krävdes hos omkring tusen chefer på tre nivåer. Kognitiva och mellanmänskliga förmågor behövdes redan längst ned, och kraven på alla fyra ökade uppåt. De strategiska kraven växte fram fullt först högst upp.",
    exempel:
      "Därför är spelets tidiga steg inte en förövning: att skilja iakttagelse från tolkning och fråga rätt person är förmågor som behövs hela vägen.",
    fraga: "Vilken grundläggande förmåga saknar du hos chefer långt upp i en organisation?",
    prova: "Välj en grundläggande förmåga och lägg märke till när den sviktar hos dig under tryck.",
    referenser: [
      "Mumford, T. V., Campion, M. A. & Morgeson, F. P. (2007). The leadership skills strataplex: Leadership skill requirements across organizational levels. The Leadership Quarterly, 18(2), 154–166.",
    ],
  },
  T31: {
    kort: "Nybörjaren behöver tydliga drag och regler; den erfarne ser helheten.",
    beskrivning:
      "Stuart och Hubert Dreyfus beskrev fem steg från nybörjare till expert. Nybörjaren känner igen drag i läget som går att se utan erfarenhet och följer regler. Med erfarenhet ser man mönster i situationen, och till sist helheten. Modellen används mycket i utbildning men har kritiserats, bland annat för att experter också resonerar och inte bara följer intuitionen.",
    exempel:
      "I spelets tidiga steg finns det viktiga i scenen och återkopplingen namnger principen. Längre fram måste du själv se vad som avgör.",
    fraga: "Vilken regel följde du som ny, som du i dag vet när du ska bryta?",
    prova: "Förklara för en ny kollega när en regel du följer inte gäller.",
    missforstand:
      "Att experter inte tänker utan bara känner. De resonerar också, särskilt när något är ovanligt.",
    referenser: [
      "Dreyfus, S. E. (2004). The five-stage model of adult skill acquisition. Bulletin of Science, Technology & Society, 24(3), 177–181.",
    ],
  },
  T32: {
    kort: "Stöd som hjälper nybörjare kan bli ett hinder för den som redan kan mer.",
    beskrivning:
      "Kalyuga och kollegor sammanfattade experiment där samma undervisning fungerade olika beroende på hur mycket deltagarna redan kunde. Lösta exempel och tät vägledning hjälpte nybörjare, men för dem som kunde mer var det bättre att lösa problem själva. Fenomenet kallas expertise reversal och har upprepats i många ämnen.",
    exempel:
      "Spelet ger ledtrådar och tydligare signaler i början och trappar ned dem. På de högre stegen finns inga ledtrådar.",
    fraga: "När blev en instruktion i vägen för dig, när du redan kunde?",
    prova: "Fråga en ny kollega vad hon redan kan innan du förklarar.",
    referenser: [
      "Kalyuga, S., Ayres, P., Chandler, P. & Sweller, J. (2003). The expertise reversal effect. Educational Psychologist, 38(1), 23–31.",
    ],
  },
  T33: {
    kort: "I områden utan fasta regler måste man se samma princip slå olika i många fall.",
    beskrivning:
      "Spiro och kollegor beskrev hur förenklingar som fungerar i början blir missförstånd längre fram i områden där samma begrepp tillämpas olika från fall till fall, som medicin. Avancerat lärande kräver att man korsar området från flera håll: flera fall och perspektiv, där man jämför när principen gäller och när den inte gör det.",
    exempel:
      "Systerproven bygger på det: samma val är rätt i Kylrummet på restaurangen och fel i skolköket, och ett faktum avgör.",
    fraga: "Vilken ledarskapsregel har du sett fungera i ett läge och misslyckas i ett annat?",
    prova: "Nästa gång någon ger dig en regel: fråga när den inte gäller.",
    referenser: [
      "Spiro, R. J., Coulson, R. L., Feltovich, P. J. & Anderson, D. K. (1988). Cognitive flexibility theory: Advanced knowledge acquisition in ill-structured domains. I Proceedings of the Tenth Annual Conference of the Cognitive Science Society (s. 375–383).",
    ],
  },
  T34: {
    kort: "Ledare som håller ihop motstridiga krav, i stället för att välja ett, får ofta mer initiativ från medarbetarna.",
    beskrivning:
      "Zhang och kollegor utvecklade begreppet paradoxalt ledarbeteende: att både behandla alla lika och se var och en, både hålla avstånd och vara nära, både kräva och ge frihet. I en fältstudie hängde beteendet ihop med medarbetarnas förmåga och initiativ. Senare sammanställningar stödjer sambanden men påpekar att begreppet överlappar andra ledarskapsbegrepp.",
    exempel:
      "Spelets högsta steg handlar om sådana krav: att ge någon äran och samtidigt skydda henne, att ändra en rutin och samtidigt förankra den.",
    fraga: "Vilka två krav i ditt arbete drar åt olika håll, och hur håller du ihop dem?",
    prova: "Formulera ett dilemma som ”både och” i stället för ”antingen eller”, och se vad som ändras.",
    referenser: [
      "Zhang, Y., Waldman, D. A., Han, Y.-L. & Li, X.-B. (2015). Paradoxical leader behaviors in people management: Antecedents and consequences. Academy of Management Journal, 58(2), 538–566.",
    ],
  },
  T35: {
    kort: "Ledarskapsutbildning fungerar, mest när den innehåller övning, återkoppling och utspridda tillfällen.",
    beskrivning:
      "Lacerenza och kollegor sammanställde 335 studier av ledarskapsutbildning. Utbildningen hade effekt på vad deltagarna lärde sig, på om de använde det i arbetet och på resultat. Effekten var större när utbildningen byggde på en behovsanalys, innehöll praktisk övning och återkoppling och var utspridd över flera tillfällen.",
    exempel:
      "Spelet bygger på övning i fall, återkoppling efter varje val och repetitioner med tid emellan, till exempel Veckans fall.",
    fraga:
      "Vilken utbildning har du gått som faktiskt ändrade hur du arbetar, och vad var annorlunda med den?",
    prova: "Efter nästa utbildning: välj en sak och pröva den tre gånger under de kommande veckorna.",
    referenser: [
      "Lacerenza, C. N., Reyes, D. L., Marlow, S. L., Joseph, D. L. & Salas, E. (2017). Leadership training design, delivery, and implementation: A meta-analysis. Journal of Applied Psychology, 102(12), 1686–1718.",
    ],
  },
};

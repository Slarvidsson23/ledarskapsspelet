// Ledarskap utan chefsmandat (1–10) och makt, status, nätverk och påverkan (11–20).
import type { EvidensText } from "./typ.ts";

export const del1: Record<string, EvidensText> = {
  "1": {
    kort: "Ledarskap i team kan ses som funktioner som någon behöver fylla, inte som en roll som bara chefen har.",
    beskrivning:
      "Morgeson, DeRue och Karam beskriver teamledarskap som att tillgodose teamets behov: sätta riktning, samordna, följa upp och hantera relationer utåt. Funktionerna kan fyllas av en formell ledare men också av medlemmar. Modellen samlar tidigare forskning om vad ledare i team gör; som helhet är den en ram snarare än en prövad teori.",
    exempel:
      "I en leveransgrupp utan närvarande chef är det samordnaren som sammanfattar läget, påminner om tiden och ser till att rätt person får besked. Det är teamledarskap, fast ingen kallar det så.",
    fraga: "Vilka ledarfunktioner fylls inte av någon i din grupp just nu?",
    prova:
      "Lista vad gruppen behöver för att klara nästa vecka och skriv vem som gör varje sak. Där det står ingen finns ditt utrymme.",
    missforstand:
      "Att funktionellt ledarskap betyder att alla leder lika mycket. Det handlar om att funktionerna fylls, inte om att de delas jämnt.",
    referenser: [
      "Morgeson, F. P., DeRue, D. S. & Karam, E. P. (2010). Leadership in teams: A functional approach to understanding leadership structures and processes. Journal of Management, 36(1), 5–39.",
      "Burke, C. S. m.fl. (2006). What type of leadership behaviors are functional in teams? A meta-analysis. The Leadership Quarterly, 17(3), 288–307.",
    ],
  },
  "2": {
    kort: "Team där ledarskapet delas av flera presterar i genomsnitt bättre än team där bara en leder.",
    beskrivning:
      "Delat ledarskap betyder att ledarinflytande sprids i teamet, så att olika personer leder i olika frågor. Metaanalyser visar ett positivt samband med teamets prestation, särskilt i kunskapsintensivt och komplext arbete. Sambandet säger inte att formella ledare är överflödiga; ofta är det de som gör det möjligt för andra att leda.",
    exempel:
      "I en idrottsförening leder tränaren träningen, en förälder samordnar resor och en spelare håller ihop omklädningsrummet. Föreningen fungerar för att flera tar ledarskap i det de kan bäst.",
    fraga: "I vilken fråga skulle din grupp vinna på att någon annan än chefen ledde?",
    prova:
      "Erbjud dig att leda en avgränsad fråga, till exempel en rutin eller ett möte, och säg tydligt vad du tar och inte tar.",
    missforstand:
      "Att delat ledarskap är detsamma som att ingen leder. Utan tydliga roller blir det ansvarsspridning.",
    referenser: [
      "Pearce, C. L. & Conger, J. A. (red.) (2003). Shared leadership: Reframing the hows and whys of leadership. Sage.",
      "Wang, D., Waldman, D. A. & Zhang, Z. (2014). A meta-analysis of shared leadership and team effectiveness. Journal of Applied Psychology, 99(2), 181–198.",
      "D'Innocenzo, L., Mathieu, J. E. & Kukenberger, M. R. (2016). A meta-analysis of different forms of shared leadership–team performance relations. Journal of Management, 42(7), 1964–1991.",
    ],
  },
  "3": {
    kort: "Man blir ledare i andras ögon genom att ta ledarskap och få det bekräftat, om och om igen.",
    beskrivning:
      "DeRue och Ashford beskriver ledaridentitet som något som växer fram i samspel: någon tar ett initiativ, andra bekräftar det eller inte, och båda parters bild av vem som leder förskjuts. Identiteten byggs alltså i vardagliga utbyten, inte bara genom utnämning. Modellen är teoretisk och har prövats i begränsad omfattning.",
    exempel:
      "Den som två gånger samlat gruppen när något krånglat blir den man vänder sig till tredje gången, även utan titel.",
    fraga: "När tog du senast ett initiativ som ingen bekräftade, och vad gjorde du då?",
    prova:
      "Bekräfta någon annans initiativ högt i ett möte. Lägg märke till vad det gör för hur gruppen ser på henne eller honom.",
    referenser: [
      "DeRue, D. S. & Ashford, S. J. (2010). Who will lead and who will follow? A social process of leadership identity construction in organizations. Academy of Management Review, 35(4), 627–647.",
    ],
  },
  "4": {
    kort: "Hur medarbetare följer, ifrågasätter och bidrar formar ledarskapet lika mycket som ledaren gör.",
    beskrivning:
      "Forskningen om followership vänder blicken från ledaren till dem som följer. Uhl-Bien och kollegor beskriver följarskap som ett aktivt förhållningssätt och en roll med egna val: att tiga, att ifrågasätta, att ta initiativ. Fältet är ungt och mest begreppsligt, men det ger språk åt något många känner igen.",
    exempel:
      "En medarbetare som säger ”Jag gör som du säger, men jag ser en risk här” följer och leder på samma gång.",
    fraga: "Hur följer du din chef, och vad skulle hon eller han behöva mer av från dig?",
    prova: "Nästa gång du håller med om ett beslut men ser en risk, säg båda sakerna i samma mening.",
    referenser: [
      "Uhl-Bien, M., Riggio, R. E., Lowe, K. B. & Carsten, M. K. (2014). Followership theory: A review and research agenda. The Leadership Quarterly, 25(1), 83–104.",
    ],
  },
  "5": {
    kort: "Vi har inre bilder av hur en ledare ser ut och beter sig, och de påverkar vem vi uppfattar som ledare.",
    beskrivning:
      "Lord och kollegor visade att människor bär på prototyper av ledare, till exempel att en ledare är säker, talför och tar plats. Den som liknar prototypen uppfattas lättare som ledare, oberoende av vad hon faktiskt bidrar med. Effekterna på bedömning av ledare är väl beskrivna, men varierar med kultur och sammanhang.",
    exempel:
      "En tystlåten kollega som har den viktigaste iakttagelsen blir mindre lyssnad på än den som pratar mest, för att hon inte ser ut som en ledare.",
    fraga: "Vems ledarskap missar du för att det inte ser ut som du förväntar dig?",
    prova: "Lägg märke till vem som får ordet först i nästa möte, och fråga den som inte har sagt något.",
    referenser: [
      "Lord, R. G., Foti, R. J. & De Vader, C. L. (1984). A test of leadership categorization theory: Internal structure, information processing, and leadership perceptions. Organizational Behavior and Human Performance, 34(3), 343–378.",
      "Epitropaki, O. & Martin, R. (2004). Implicit leadership theories in applied settings: Factor structure, generalizability, and stability over time. Journal of Applied Psychology, 89(2), 293–310.",
    ],
  },
  "6": {
    kort: "Relationen mellan chef och medarbetare skiljer sig mellan medarbetare, och kvaliteten på den hänger ihop med engagemang och prestation.",
    beskrivning:
      "Leader–Member Exchange (LMX) beskriver hur chefer bygger relationer av olika kvalitet med olika medarbetare: med vissa präglas den av förtroende och ömsesidigt utbyte, med andra mest av formella förväntningar. Metaanalyser visar att hög kvalitet hänger ihop med arbetstillfredsställelse, prestation och lägre personalomsättning. Sambanden är korrelationer; riktningen går troligen åt båda hållen.",
    exempel:
      "Två medarbetare får samma besked från chefen. Den ena frågar varför och får ett svar; den andra vågar inte fråga. Skillnaden byggdes långt före beskedet.",
    fraga: "Vilka i din närhet har en relation till dig som gör att de vågar fråga, och vilka har inte det?",
    prova: "Ta ett kort samtal med någon du sällan pratar med på jobbet, utan ärende.",
    missforstand:
      "Att LMX handlar om favorisering. Det beskriver att relationer skiljer sig, och att skillnaderna får följder.",
    referenser: [
      "Graen, G. B. & Uhl-Bien, M. (1995). Relationship-based approach to leadership: Development of leader–member exchange (LMX) theory of leadership over 25 years: Applying a multi-level multi-domain perspective. The Leadership Quarterly, 6(2), 219–247.",
      "Gerstner, C. R. & Day, D. V. (1997). Meta-analytic review of leader–member exchange theory: Correlates and construct issues. Journal of Applied Psychology, 82(6), 827–844.",
      "Dulebohn, J. H. m.fl. (2012). A meta-analysis of antecedents and consequences of leader–member exchange: Integrating the past with an eye toward the future. Journal of Management, 38(6), 1715–1759.",
    ],
  },
  "7": {
    kort: "Idén att vissa förhållanden, som erfarna medarbetare eller tydliga rutiner, kan ersätta ledarskap. Stödet är svagt.",
    beskrivning:
      "Kerr och Jermier föreslog att egenskaper hos medarbetare, uppgifter och organisation kan göra ledarskap överflödigt eller neutralisera det. Idén är intuitiv, men en metaanalys gav svagt stöd för huvudhypotesen. Den fungerar bättre som en fråga att ställa än som en regel.",
    exempel:
      "En erfaren grupp med väl inarbetade rutiner kan klara sig länge utan chef, tills något oväntat händer som rutinerna inte täcker.",
    fraga: "Vad i ert arbete klarar sig utan ledning, och vad gör det inte?",
    prova: "Fråga gruppen vilka beslut de helst tar själva och vilka de vill ha hjälp med.",
    missforstand: "Att goda rutiner gör ledarskap onödigt. Forskningen stödjer inte den slutsatsen.",
    referenser: [
      "Kerr, S. & Jermier, J. M. (1978). Substitutes for leadership: Their meaning and measurement. Organizational Behavior and Human Performance, 22(3), 375–403.",
      "Podsakoff, P. M., MacKenzie, S. B. & Bommer, W. H. (1996). Meta-analysis of the relationships between Kerr and Jermier's substitutes for leadership and employee job attitudes, role perceptions, and performance. Journal of Applied Psychology, 81(4), 380–399.",
    ],
  },
  "8": {
    kort: "Vissa problem har en känd lösning; andra kräver att de inblandade själva ändrar hur de tänker och arbetar.",
    beskrivning:
      "Heifetz skiljer på tekniska problem, där en expert kan ge svaret, och adaptiva problem, där människorna som har problemet måste lära sig något nytt. Det vanligaste misstaget är att behandla ett adaptivt problem som tekniskt. Modellen är praktisk och mycket använd, men inte systematiskt prövad.",
    exempel:
      "Att rätta en felaktig rapport är tekniskt. Att få en grupp att säga ifrån tidigare nästa gång är adaptivt: ingen regel löser det åt dem.",
    fraga: "Vilket problem hos er behandlas som tekniskt fast det kräver att ni ändrar er?",
    prova:
      "När någon föreslår en ny regel, fråga: vad skulle människor behöva göra annorlunda för att den ska fungera?",
    referenser: [
      "Heifetz, R. A. (1994). Leadership without easy answers. Harvard University Press.",
      "Heifetz, R. A., Grashow, A. & Linsky, M. (2009). The practice of adaptive leadership. Harvard Business Press.",
    ],
  },
  "9": {
    kort: "Ledare får inflytande när de uppfattas som en av oss och arbetar för gruppen, inte bara för sig själva.",
    beskrivning:
      "Haslam, Reicher och Platow bygger på social identitetsteori: ledare som representerar gruppens identitet, kämpar för den och hjälper till att forma den får mer förtroende och följsamhet. Metaanalytiskt stöd finns för att gruppprototypiska ledare bedöms mer positivt. Det förklarar varför samma förslag kan tas emot olika beroende på vem som lägger det.",
    exempel:
      "När samordnaren säger ”vi i leveransgruppen har sett det” låter det annorlunda än ”jag tycker”. Gruppen blir avsändare.",
    fraga: "När talar du för gruppen, och när låter det som att du talar för dig själv?",
    prova:
      "Formulera nästa förslag utifrån vad gruppen vill uppnå, och kontrollera med några att du har uppfattat det rätt.",
    referenser: [
      "Haslam, S. A., Reicher, S. D. & Platow, M. J. (2011). The new psychology of leadership: Identity, influence and power. Psychology Press.",
      "Barreto, N. B. & Hogg, M. A. (2017). Evaluation of and support for group prototypical leaders: A meta-analysis of twenty years of empirical research. Social Influence, 12(1), 41–55.",
    ],
  },
  "10": {
    kort: "I komplexa organisationer uppstår ledarskap också i samspelet mellan människor, inte bara uppifrån.",
    beskrivning:
      "Komplexitetsledarskap beskriver hur nya idéer och lösningar växer fram när människor kopplas ihop, och hur formella ledare kan skapa förutsättningar för det. Det är en begreppsram med få empiriska prövningar, men den hjälper att se ledarskap i nätverk och samspel.",
    exempel:
      "En ny rutin för avvikelser föds inte i ett beslut, utan när Samira, Erik och kvällsskiftet möts och någon formulerar det de alla sett.",
    fraga: "Var möts människor hos er som annars aldrig skulle prata med varandra?",
    prova: "Bjud in någon från ett annat skift eller en annan grupp till nästa genomgång.",
    referenser: [
      "Uhl-Bien, M., Marion, R. & McKelvey, B. (2007). Complexity leadership theory. The Leadership Quarterly, 18(4), 298–318.",
    ],
  },
  "11": {
    kort: "Inflytande kan bygga på belöning, tvång, formell rätt, expertis eller att andra vill likna en.",
    beskrivning:
      "French och Raven beskrev fem baser för social makt: belöning, tvång, legitim makt, expertmakt och referentmakt; senare lade Raven till information. Den som saknar formell makt har ofta expertis, information och relationer kvar. Indelningen är en klassisk begreppsram; mätningen av baserna har kritiserats.",
    exempel:
      "Erik kan inte stoppa utskicket, men han har källdatan och tolv års förtroende i gruppen. Hans expert- och referentmakt är större än hans formella.",
    fraga: "Vilken av dina maktbaser använder du mest, och vilken underskattar du?",
    prova: "Inför en svår fråga: skriv ner vad du vet som andra inte vet. Det är din informationsmakt.",
    missforstand: "Att makt bara är något chefer har. Expertis, information och relationer är också makt.",
    referenser: [
      "French, J. R. P. & Raven, B. (1959). The bases of social power. I D. Cartwright (red.), Studies in social power (s. 150–167). University of Michigan.",
      "Raven, B. H. (1993). The bases of power: Origins and recent developments. Journal of Social Issues, 49(4), 227–251.",
    ],
  },
  "12": {
    kort: "Makt i en relation följer av beroende: den som behöver den andra mest har minst makt.",
    beskrivning:
      "Emerson beskrev makt som relationell: A:s makt över B motsvarar B:s beroende av A. Beroendet ökar när det A har är viktigt för B och svårt att få från någon annan. Det förklarar varför en specialist utan titel kan ha stort inflytande, och varför den som har alternativ står starkare.",
    exempel:
      "Lin behöver Eriks kontroll för att kunna stå för rapporten. Just i det ögonblicket är hon mer beroende av honom än han av henne.",
    fraga: "Vem är beroende av dig, och för vad?",
    prova: "Kartlägg en fråga du driver: vem behöver vem? Börja där beroendet är ömsesidigt.",
    referenser: [
      "Emerson, R. M. (1962). Power-dependence relations. American Sociological Review, 27(1), 31–41.",
    ],
  },
  "13": {
    kort: "Grupper ger mer utrymme åt den som har hög status, ofta oberoende av vad personen faktiskt kan.",
    beskrivning:
      "Teorin om statuskarakteristiker och förväntningstillstånd beskriver hur egenskaper som titel, erfarenhet, kön eller ålder skapar förväntningar om kompetens. Förväntningarna styr vem som får tala, vem som lyssnas på och vems förslag vinner. Många studier stödjer mekanismen, även om effekterna varierar.",
    exempel:
      "Samira är ny och har sett felet. Erik har tolv år i gruppen. När han säger samma sak lyssnar fler, fast det var hon som såg det.",
    fraga: "Vems iakttagelser får mindre vikt hos er för att de kommer från fel person?",
    prova: "När en låg-status-röst säger något viktigt: upprepa det och säg vem det kom från.",
    referenser: [
      "Berger, J., Cohen, B. P. & Zelditch, M. (1972). Status characteristics and social interaction. American Sociological Review, 37(3), 241–255.",
      "Ridgeway, C. L. (2001). Gender, status, and leadership. Journal of Social Issues, 57(4), 637–655.",
    ],
  },
  "14": {
    kort: "Ny information kommer ofta genom ytliga bekantskaper, inte genom de närmaste.",
    beskrivning:
      "Granovetter visade att jobbsökande oftare fick tips genom bekanta än genom nära vänner. Svaga band kopplar ihop grupper som annars inte möts och för med sig sådant man inte redan vet. Ett stort experiment på LinkedIn med över 20 miljoner användare (Rajkumar m.fl. 2022) bekräftade effekten men nyanserade den: måttligt svaga band gav mest, och i mindre digitala branscher gav starka band mer.",
    exempel:
      "Den som har en bekant på kvällsskiftet får veta att listan aldrig når dit, långt innan det syns i någon rapport.",
    fraga: "Vem utanför din närmaste krets vet saker du borde veta?",
    prova: "Ta en kaffe med någon från en annan del av organisationen den här veckan.",
    referenser: [
      "Granovetter, M. S. (1973). The strength of weak ties. American Journal of Sociology, 78(6), 1360–1380.",
      "Rajkumar, K., Saint-Jacques, G., Bojinov, I., Brynjolfsson, E. & Aral, S. (2022). A causal test of the strength of weak ties. Science, 377(6612), 1304–1310.",
    ],
  },
  "15": {
    kort: "Den som förbinder grupper som annars inte pratar med varandra får tillgång till idéer och inflytande.",
    beskrivning:
      "Burt kallar luckorna mellan grupper strukturella hål. Personer som överbryggar dem får tidig information och kan kombinera idéer från olika håll; i studier får de oftare bättre bedömningar och idéer som uppskattas. Positionen kan också vara ansträngande, eftersom man bär förväntningar från flera håll.",
    exempel:
      "Samordnaren som pratar både med ekonomi och analys kan se att Samiras fynd och Eriks data hör ihop.",
    fraga: "Vilka grupper hos dig pratar inte med varandra, och vem skulle kunna koppla ihop dem?",
    prova: "Introducera två personer som borde känna varandra, och säg varför.",
    referenser: [
      "Burt, R. S. (1992). Structural holes: The social structure of competition. Harvard University Press.",
      "Burt, R. S. (2004). Structural holes and good ideas. American Journal of Sociology, 110(2), 349–399.",
    ],
  },
  "16": {
    kort: "Relationer i arbetet bygger på utbyte: hjälp, erkännande och förtroende ges och återgäldas över tid.",
    beskrivning:
      "Blau beskrev sociala relationer som utbyten där det man ger och får inte är bestämt i förväg, till skillnad från ett avtal. Förtroende uppstår när utbytena återgäldas, och skulder och tillgodohavanden byggs upp över tid. Det är en bred begreppsram som ligger bakom mycket senare forskning om förtroende och stöd.",
    exempel:
      "Den som har hjälpt Erik med en analys en kväll kan lättare be honom kontrollera källdatan med kort varsel.",
    fraga: "Vilka relationer på jobbet har du mest gett i, och vilka mest tagit av?",
    prova:
      "Gör något för en kollega den här veckan utan att det är ditt ansvar, och utan att säga att du väntar dig något.",
    referenser: [
      "Blau, P. M. (1964). Exchange and power in social life. Wiley.",
      "Cropanzano, R. & Mitchell, M. S. (2005). Social exchange theory: An interdisciplinary review. Journal of Management, 31(6), 874–900.",
    ],
  },
  "17": {
    kort: "Skäl, samråd och att väcka engagemang ger oftare verkligt stöd än påtryckning och legitimitet.",
    beskrivning:
      "Yukl och kollegor har studerat vilka påverkanstaktiker som leder till engagemang, följsamhet eller motstånd. Rationell övertygelse, samråd och inspirerande vädjanden hänger oftare ihop med engagemang; påtryckning och att hänvisa till regler ger i bästa fall följsamhet. En metaanalys av elva taktiker stödjer sambanden. Riktningen spelar roll: i Yukl och Traceys fältstudie fungerade inställsamhet och byteshandel måttligt mot medarbetare och kollegor, men inte mot chefen.",
    exempel:
      "”Kan du vänta till 15.30, så kontrollerar Erik och Samira mot källdatan?” är ett skäl och ett förslag. ”Du måste stoppa utskicket” är påtryckning.",
    fraga: "Vilken taktik tar du till när du har bråttom, och hur brukar den tas emot?",
    prova: "Inför nästa begäran: skriv ett skäl och ett konkret förslag i samma mening.",
    missforstand:
      "Att det finns en bästa taktik. Valet beror på relation, riktning och vad som står på spel.",
    referenser: [
      "Yukl, G. & Tracey, J. B. (1992). Consequences of influence tactics used with subordinates, peers, and the boss. Journal of Applied Psychology, 77(4), 525–535.",
      "Lee, S., Han, S., Cheong, M., Kim, S. L. & Yun, S. (2017). How do I get my way? A meta-analytic review of research on influence tactics. The Leadership Quarterly, 28(1), 210–228.",
    ],
  },
  "18": {
    kort: "När människor känner att deras frihet hotas gör de gärna motstånd, även mot goda råd.",
    beskrivning:
      "Brehm beskrev reaktans som en motivation att återta hotad frihet. Starka, kontrollerande budskap som ”du måste” väcker mer motstånd än budskap som lämnar valet öppet. En metaanalys av 20 studier (Rains 2013) visar att reaktans bäst förstås som ilska och negativa tankar som flätas samman. Att kontrollerande språk väcker mer reaktans visas i enskilda experiment, inte i metaanalysen.",
    exempel:
      "”Du måste stoppa hela schemat” får Ylva att försvara schemat. ”Kan du vänta med helgregeln tills vi visat dig?” lämnar beslutet hos henne.",
    fraga: "När blev du senast mer bestämd av att någon försökte bestämma åt dig?",
    prova: "Formulera nästa begäran som en fråga som lämnar beslutet hos den andra.",
    referenser: [
      "Brehm, J. W. (1966). A theory of psychological reactance. Academic Press.",
      "Rains, S. A. (2013). The nature of psychological reactance revisited: A meta-analytic review. Human Communication Research, 39(1), 47–73.",
    ],
  },
  "19": {
    kort: "Människor bearbetar budskap antingen noggrant eller ytligt, och det avgör vad som övertygar.",
    beskrivning:
      "Petty och Cacioppo beskrev två vägar till övertygelse. Den centrala vägen, när mottagaren har tid och motivation, gör att argumentens kvalitet avgör. Den perifera vägen, under tidspress eller låg motivation, gör att yttre signaler som avsändarens status eller hur säker den låter väger tyngre. Modellen har mycket empiriskt stöd men också kritik för att vara svår att falsifiera.",
    exempel:
      "Lin har tio minuter före utskicket. Hon hinner inte granska argument, så det som avgör är om budskapet är kort, tydligt och kommer från någon hon litar på.",
    fraga:
      "Har mottagaren tid att tänka igenom det du säger, eller behöver det gå att förstå på tio sekunder?",
    prova: "Skriv nästa viktiga besked så att den första meningen räcker för att fatta beslutet.",
    referenser: [
      "Petty, R. E. & Cacioppo, J. T. (1986). The elaboration likelihood model of persuasion. Advances in Experimental Social Psychology, 19, 123–205.",
    ],
  },
  "20": {
    kort: "Hur, när och till vem man lyfter en fråga avgör om beslutsfattare uppmärksammar den.",
    beskrivning:
      "Dutton och Ashford studerade hur mellanchefer och medarbetare får ledningen att uppmärksamma frågor. Inramning, timing, att gå tillsammans med andra och att koppla frågan till organisationens mål påverkar om frågan tas upp. Flera fältstudier stödjer det, även om en samlad metaanalys saknas.",
    exempel:
      "Att lyfta Samiras fynd som en risk för kundleveransen, med ett förslag och en tid, gör det lättare för Lin att säga ja.",
    fraga: "Vad bryr sig den du vill påverka mest om just nu, och hur hänger din fråga ihop med det?",
    prova:
      "Innan du lyfter en fråga: hitta en person till som ser samma sak och fråga om ni kan ta den tillsammans.",
    referenser: [
      "Dutton, J. E. & Ashford, S. J. (1993). Selling issues to top management. Academy of Management Review, 18(3), 397–428.",
      "Dutton, J. E., Ashford, S. J., O'Neill, R. M. & Lawrence, K. A. (2001). Moves that matter: Issue selling and organizational change. Academy of Management Journal, 44(4), 716–736.",
    ],
  },
};

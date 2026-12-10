// Vardagsexperiment: ett litet beteende att pröva på riktigt, ett per kriterium. Självrapporterade, frivilliga
// och skilda från bedömningen. Efter ett experiment föreslår spelet ett fall som prövar samma beteende i ett
// annat sammanhang.

export interface Experiment {
  id: string;
  /** Kriteriet det tränar, som "F1.K3". */
  crit: string;
  titel: string;
  /** Varför det är värt att pröva, i en mening. */
  varfor: string;
  steg: string[];
  /** Frågan efteråt. */
  efter: string;
}

export const experiment: Experiment[] = [
  {
    id: "x-k1",
    crit: "F1.K1",
    titel: "Hitta den som kan ändra beslutet",
    varfor: "En invändning gör nytta först när den når någon som kan göra något åt den.",
    steg: [
      "Välj en fråga du har synpunkter på den här veckan.",
      "Ta reda på vem som faktiskt beslutar om den, inte bara vem som pratar om den.",
      "Säg din synpunkt till den personen, kort och sakligt.",
    ],
    efter: "Var beslutet där du trodde? Vad hände när synpunkten kom rätt?",
  },
  {
    id: "x-k2",
    crit: "F1.K2",
    titel: "Säg det kända och det okända",
    varfor: "Den som får veta vad som är säkert och vad som inte är det kan ta ett bättre beslut i tid.",
    steg: [
      "Nästa gång du lyfter ett problem: säg först vad du vet.",
      "Säg sedan uttryckligen vad du inte vet än.",
      "Avsluta med vad du ber om och till när.",
    ],
    efter: "Hur tog mottagaren emot det? Blev beslutet annorlunda än det brukar?",
  },
  {
    id: "x-k3",
    crit: "F1.K3",
    titel: "Fråga hur den som sa ifrån vill bli nämnd",
    varfor: "Att skydda någon som vill synas är lika fel som att peka ut någon som vill vara anonym.",
    steg: [
      "När någon berättar något för dig som ska vidare: fråga hur hen vill att det förs fram.",
      "Vänta på svaret innan du gör något.",
      "Gör som hen sa, och berätta efteråt vad som hände.",
    ],
    efter: "Vad svarade personen? Var det det du hade gissat?",
  },
  {
    id: "x-r1",
    crit: "F2.R1",
    titel: "Säg vad du gjorde, utan men",
    varfor: "Ett erkännande utan bortförklaring gör det lättare för den andra att berätta vad det kostade.",
    steg: [
      "Tänk på något du lovat nyligen och inte hållit, hur litet som helst.",
      "Säg till personen vad du lovade och att du inte höll det.",
      "Låt bli att förklara varför, om hen inte frågar.",
    ],
    efter: "Hur kändes det att inte förklara? Vad sa den andra?",
  },
  {
    id: "x-r2",
    crit: "F2.R2",
    titel: "Lyssna innan du föreslår en lösning",
    varfor: "Det den andra behöver är ofta något annat än det du tänkt erbjuda.",
    steg: [
      "I nästa samtal om ett problem: ställ två öppna frågor innan du föreslår något.",
      "Sammanfatta med egna ord vad du hört.",
      "Fråga om du förstått rätt.",
    ],
    efter: "Vad fick du veta som du inte hade fått veta annars?",
  },
  {
    id: "x-r3",
    crit: "F2.R3",
    titel: "Ett löfte med en tid",
    varfor: "En uppföljning som går att hålla, och som hålls, bygger mer förtroende än ett stort löfte.",
    steg: [
      "Avsluta ett samtal den här veckan med en konkret tid för uppföljning.",
      "Lägg in den i kalendern direkt.",
      "Håll den, också om svaret inte är klart än.",
    ],
    efter: "Höll du tiden? Vad hände när du hörde av dig utan ett färdigt svar?",
  },
  {
    id: "x-u1",
    crit: "F3.U1",
    titel: "Har det hänt förut?",
    varfor: "Ett återkommande problem behöver en annan lösning än en engångshändelse.",
    steg: [
      "Välj ett problem som irriterar dig på jobbet.",
      "Ta reda på hur ofta det hänt det senaste halvåret: en logg, en kalender, en kollega.",
      "Skriv ner om det är ett mönster eller en engångshändelse.",
    ],
    efter: "Var det det du trodde? Ändrade det vad du vill göra åt det?",
  },
  {
    id: "x-u2",
    crit: "F3.U2",
    titel: "Låt dem som ska använda den forma den",
    varfor: "En rutin som de berörda varit med och format används oftare än en som kommer uppifrån.",
    steg: [
      "Välj en rutin eller ett arbetssätt du vill ändra.",
      "Fråga två av dem som ska använda den hur den borde se ut, innan du föreslår något.",
      "Ta med minst en av deras idéer i förslaget.",
    ],
    efter: "Vad visste de som du inte visste?",
  },
  {
    id: "x-u3",
    crit: "F3.U3",
    titel: "Pröva rutinen en vanlig dag",
    varfor: "Det som fungerar på ett möte måste också fungera en stressig eftermiddag eller en ensam kväll.",
    steg: [
      "Ta en rutin som finns eller som du föreslagit.",
      "Följ den själv, eller be någon göra det, en helt vanlig dag.",
      "Skriv ner var den tar emot.",
    ],
    efter: "Var tog den emot? Vad skulle göra den enklare?",
  },
  {
    id: "x-h1",
    crit: "F4.H1",
    titel: "Titta igen",
    varfor: "Att ingen klagar är vad man ser både när något fungerar och när ingen längre använder det.",
    steg: [
      "Välj en förbättring som infördes för en tid sedan.",
      "Ta reda på hur den används i dag, både med siffror och med någon som gör jobbet.",
      "Skriv ner vad du såg.",
    ],
    efter: "Används den som det var tänkt? Vad överraskade dig?",
  },
  {
    id: "x-h2",
    crit: "F4.H2",
    titel: "Fråga varför det gled",
    varfor: "Den som vet varför något slutade användas är oftast den som slutade.",
    steg: [
      "Hitta något som brukade göras men inte görs längre.",
      "Fråga någon som slutat göra det varför, utan att föreslå något.",
      "Vänta på svaret, också om det dröjer.",
    ],
    efter: "Vad var orsaken? Var det något du hade kunnat gissa?",
  },
  {
    id: "x-h3",
    crit: "F4.H3",
    titel: "Lämna ägarskapet där det görs",
    varfor: "En förbättring håller när någon på plats äger den, med en tid att titta igen.",
    steg: [
      "Välj något du själv håller i men inte finns på plats för.",
      "Fråga den som gör jobbet om hen vill äga det.",
      "Bestäm tillsammans när ni tittar på det igen.",
    ],
    efter: "Hur tog personen emot ägarskapet? Vad blev annorlunda?",
  },
  {
    id: "x-o1",
    crit: "F5.O1",
    titel: "Beskriv som en kamera",
    varfor: "Det som går att se och höra är lättare att prata om än det man tror om någons motiv.",
    steg: [
      "Välj en händelse i veckan som väckte något i dig.",
      "Skriv ner vad som faktiskt sades eller gjordes.",
      "Stryk varje ord som handlar om varför.",
    ],
    efter: "Vad blev kvar? Ändrade det hur du ser på händelsen?",
  },
  {
    id: "x-o2",
    crit: "F5.O2",
    titel: "Tre förklaringar",
    varfor: "Den första förklaringen är oftast den som handlar om personen, inte om läget.",
    steg: [
      "När någon gör något du inte förstår: skriv upp tre möjliga förklaringar.",
      "Minst en ska handla om omständigheterna.",
      "Kontrollera den som går att kontrollera.",
    ],
    efter: "Vilken förklaring höll? Var det den du trodde först?",
  },
  {
    id: "x-o3",
    crit: "F5.O3",
    titel: "Vad skulle ändra din bild?",
    varfor: "Det är lättare att se ny information när man bestämt i förväg vad den skulle vara.",
    steg: [
      "Välj en bild du har av en person eller ett läge.",
      "Skriv ner vilken uppgift som skulle få dig att ändra den.",
      "Lägg märke till om uppgiften kommer under veckan.",
    ],
    efter: "Kom uppgiften? Vad gjorde du med den?",
  },
  {
    id: "x-j1",
    crit: "F6.J1",
    titel: "Fråga utan svar i",
    varfor: "En fråga med svaret inbyggt får oftast just det svaret tillbaka.",
    steg: [
      "Nästa gång du frågar om något som gått snett: säg först vad du vet.",
      "Be sedan om den andras bild, utan att föreslå en förklaring.",
      "Vänta på svaret, också när det blir tyst.",
    ],
    efter: "Vad fick du veta som du inte hade frågat om?",
  },
  {
    id: "x-j2",
    crit: "F6.J2",
    titel: "Vem var där?",
    varfor: "Den som har den unika uppgiften är sällan den som är lättast att fråga.",
    steg: [
      "Välj en fråga du behöver svar på den här veckan.",
      "Ta reda på vem som faktiskt var där när det hände.",
      "Fråga den personen, inte den som sitter närmast.",
    ],
    efter: "Vad visste den personen som andra inte visste?",
  },
  {
    id: "x-j3",
    crit: "F6.J3",
    titel: "Säg tillbaka",
    varfor: "Ett ord kan betyda olika saker för den som säger det och den som hör det.",
    steg: [
      "När någon svarar dig kort: säg tillbaka vad du tror att den menar.",
      "Fråga om det stämmer.",
      "Lyssna efter om svaret ändras.",
    ],
    efter: "Menade personen det du trodde? Vad hade hänt om du inte frågat?",
  },
  {
    id: "x-b1",
    crit: "F7.B1",
    titel: "Vem beslutar egentligen?",
    varfor: "Den som har mest att säga till om är inte alltid den som beslutar.",
    steg: [
      "Välj något du vill få ändrat.",
      "Ta reda på vem som faktiskt beslutar om det.",
      "Gå dit, direkt eller via en tydlig väg.",
    ],
    efter: "Var beslutet där du trodde?",
  },
  {
    id: "x-b2",
    crit: "F7.B2",
    titel: "Det som redan är ditt",
    varfor: "Mycket av det vi väntar på lov för ligger redan i vår egen roll.",
    steg: [
      "Skriv upp tre saker du väntar på lov för.",
      "Kontrollera för var och en om den ligger i din roll.",
      "Gör en av dem som ligger hos dig.",
    ],
    efter: "Vad hände när du gjorde den? Var det någon som saknade att du frågat?",
  },
  {
    id: "x-b3",
    crit: "F7.B3",
    titel: "Vem har vad",
    varfor: "Beslut, kunskap och resurser ligger ofta hos olika personer.",
    steg: [
      "Tänk på något som ska bli av den här veckan.",
      "Skriv upp vem som beslutar, vem som kan och vem som har det som behövs.",
      "Fråga någon som har kunskapen eller resursen om den vill ha en roll.",
    ],
    efter: "Vem hade du missat? Hur tog personen emot frågan?",
  },
  {
    id: "x-t1",
    crit: "F8.T1",
    titel: "Gör det litet nog att pröva",
    varfor:
      "Ett förslag som går att pröva på två veckor blir oftare av än ett som kräver att alla tror på det.",
    steg: [
      "Välj något som någon sagt att ni borde göra.",
      "Formulera det som ett försök: vad, hur länge och vem.",
      "Bestäm när ni ser om det hjälpte.",
    ],
    efter: "Blev försöket av? Vad visade det?",
  },
  {
    id: "x-t2",
    crit: "F8.T2",
    titel: "Fråga den som beslutar",
    varfor: "Ett förslag som den som beslutar fått säga ja till håller bättre än ett som bara genomförts.",
    steg: [
      "Skriv ner en idé du vill genomföra.",
      "Skicka den till den som beslutar, med en fråga som går att svara ja, nej eller ändra på.",
      "Ge en tid för svaret.",
    ],
    efter: "Vad svarade personen? Ändrades förslaget?",
  },
  {
    id: "x-t3",
    crit: "F8.T3",
    titel: "Titta innan du föreslår",
    varfor: "Det som känns som problemet är inte alltid det som syns i underlaget.",
    steg: [
      "Välj ett problem i din grupp.",
      "Ta fram något mätbart om det: tider, antal, var det händer.",
      "Jämför med vad du trodde innan.",
    ],
    efter: "Pekade underlaget dit du trodde?",
  },
  {
    id: "x-e1",
    crit: "F9.E1",
    titel: "Handlingen, inte personen",
    varfor: "Det som går att se går att ändra. Det som sägs om en person går bara att försvara.",
    steg: [
      "Tänk på något en kollega gjort som störde dig.",
      "Skriv ner det som en kamera hade sett.",
      "Stryk alla ord om hur personen är.",
    ],
    efter: "Vad blev kvar att säga?",
  },
  {
    id: "x-e2",
    crit: "F9.E2",
    titel: "Säg vad det ledde till",
    varfor: "Den som vet varför något spelar roll har lättare att ändra det.",
    steg: [
      "Välj en återkoppling du vill ge.",
      "Lägg till en mening om vad handlingen ledde till.",
      "Säg för vem.",
    ],
    efter: "Hur tog personen emot det?",
  },
  {
    id: "x-e3",
    crit: "F9.E3",
    titel: "Avsluta med en fråga",
    varfor: "Den andras bild visar ofta något som gör ändringen möjlig.",
    steg: [
      "När du ger återkoppling: säg vad som behöver bli annorlunda.",
      "Fråga sedan hur den andra ser på det.",
      "Lyssna klart innan du föreslår något.",
    ],
    efter: "Vad fick du veta som du inte visste?",
  },
  {
    id: "x-e4",
    crit: "F9.E4",
    titel: "Rätt rum",
    varfor: "Samma ord låter olika inför fem personer och mellan fyra ögon.",
    steg: [
      "Välj något du behöver ta upp med en kollega.",
      "Bestäm var: enskilt eller inför andra, och varför.",
      "Ta det där.",
    ],
    efter: "Hur blev samtalet? Hade det blivit annorlunda inför andra?",
  },
  {
    id: "x-v1",
    crit: "F10.V1",
    titel: "Vem gör det?",
    varfor: "När alla vet om ett problem tar var och en det mindre på allvar.",
    steg: [
      "Lyssna efter ”vi tittar på det” i nästa möte.",
      "Fråga vem som gör det.",
      "Fråga om personen kan, och låt den säga nej.",
    ],
    efter: "Blev det gjort? Av den som namngavs?",
  },
  {
    id: "x-v2",
    crit: "F10.V2",
    titel: "Ett datum",
    varfor: "En uppföljning utan datum är en avsikt.",
    steg: [
      "Välj något som ska följas upp.",
      "Bestäm dag och plats för uppföljningen.",
      "Skriv in den i kalendern direkt.",
    ],
    efter: "Hände uppföljningen? Vad visade den?",
  },
  {
    id: "x-v3",
    crit: "F10.V3",
    titel: "Säg tillbaka",
    varfor: "Ett ja i slutet av ett möte kan betyda olika saker för olika personer.",
    steg: [
      "I slutet av nästa möte: säg med egna ord vad som bestämts.",
      "Fråga om det stämmer.",
      "Lyssna efter tvekan.",
    ],
    efter: "Menade alla samma sak?",
  },
  {
    id: "x-p1",
    crit: "F11.P1",
    titel: "Fråga först",
    varfor: "Den som vet vad kollegan oroar sig för kan föreslå något båda kan säga ja till.",
    steg: [
      "Välj något du behöver från en kollega.",
      "Fråga vad den har på sitt bord och vad som oroar den.",
      "Vänta med din begäran.",
    ],
    efter: "Vad fick du veta? Ändrade det vad du bad om?",
  },
  {
    id: "x-p2",
    crit: "F11.P2",
    titel: "Samråd före chef",
    varfor: "Att gå över huvudet kan ge ett ja i dag och ett motstånd sedan.",
    steg: [
      "Nästa gång du behöver något från någon som inte måste ge det: fråga personen först.",
      "Fråga vad som skulle göra det möjligt.",
      "Forma förslaget efter svaret.",
    ],
    efter: "Vad blev annorlunda mot om du gått till chefen?",
  },
  {
    id: "x-p3",
    crit: "F11.P3",
    titel: "Låt nej vara ett svar",
    varfor: "Ett ja som inte fick vara ett nej håller sämre.",
    steg: [
      "När någon tvekar inför din fråga: ge en tid för svaret.",
      "Säg vad du gör om det blir nej.",
      "Håll det.",
    ],
    efter: "Vad svarade personen? Hur kändes det att släppa trycket?",
  },
];

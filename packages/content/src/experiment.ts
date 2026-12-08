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
];

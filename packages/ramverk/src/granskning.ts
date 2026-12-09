// Granskningen av forskningsregistret: vilka poster som är kontrollerade, mot vad och när.
//
// "Kontrollerad" betyder här två saker, och inget mer:
//   1. Varje referens finns och stämmer mot förlagets eller ett bibliografiskt registers uppgifter (författare, år,
//      titel, tidskrift, volym, nummer och sidor), med DOI där en sådan hittades.
//   2. Huvudpåståendena i postens beskrivning stämmer med källornas sammanfattningar.
// Det är inte en full läsning av varje källa, och det ersätter inte ämnesgranskarens bedömning av klassningen.
// Poster som saknas här är inte granskade. Ordningen: först de poster som bär kriterier i piloten.

export type Granskningsstatus = "kontrollerad" | "rattad" | "ej";

export interface Granskning {
  datum: string;
  /** kontrollerad: allt stämde. rattad: något var fel och är rättat. */
  status: "kontrollerad" | "rattad";
  /** DOI eller stabil adress per referens, i samma ordning som postens referenser. null: ingen hittad. */
  doi: (string | null)[];
  /** Vad som ändrades, eller vad som återstår för ämnesgranskaren. */
  anmarkning?: string;
}

export const GRANSKNINGSMETOD =
  "Referenserna är kontrollerade mot förlagens och bibliografiska registers uppgifter, och huvudpåståendena mot källornas sammanfattningar. Det är inte en full läsning av varje källa.";

const D = "2026-12-09";

export const granskade: Record<string, Granskning> = {
  "1": {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1177/0149206309347376", "10.1016/j.leaqua.2006.02.007"],
  },
  "11": {
    datum: D,
    status: "kontrollerad",
    doi: [null, "10.1111/j.1540-4560.1993.tb01191.x"],
    anmarkning: "French och Raven (1959) är ett bokkapitel utan DOI; uppgifterna stämmer mot ISR:s utgåva.",
  },
  "12": { datum: D, status: "kontrollerad", doi: ["10.2307/2089716"] },
  "17": {
    datum: D,
    status: "rattad",
    doi: [null, null],
    anmarkning:
      "Påståendet att sambanden gäller i alla riktningar var för starkt. Yukl och Tracey fann att inställsamhet och byteshandel inte fungerade uppåt; texten säger nu det.",
  },
  "21": {
    datum: D,
    status: "kontrollerad",
    doi: [null, "10.1146/annurev-orgpsych-120920-054654", "10.1111/peps.12185"],
  },
  "22": {
    datum: D,
    status: "rattad",
    doi: [
      "10.1177/0021886396321001",
      "10.2307/2666999",
      "10.1111/peps.12183",
      "10.1146/annurev-orgpsych-031413-091305",
    ],
    anmarkning:
      "Fyndet att bättre team rapporterade fler fel kommer från Edmondson (1996) om vårdavdelningar, inte från studien 1999 av ett tillverkningsföretag. Referensen är tillagd och texten rättad.",
  },
  "31": {
    datum: D,
    status: "rattad",
    doi: [null, "10.1177/1088868311417243"],
    anmarkning:
      "Stasser och Titus titel saknade undertiteln. Påståendet om att strukturerade diskussioner och roller hjälper fanns inte i metaanalysens sammanfattning och är ersatt med det den visar.",
  },
  "34": { datum: D, status: "kontrollerad", doi: [null, "10.1287/orsc.1050.0133"] },
  "41": { datum: D, status: "kontrollerad", doi: ["10.1037/10096-006"] },
  "51": {
    datum: D,
    status: "rattad",
    doi: ["10.2307/258792", "10.1037/0021-9010.92.4.909"],
    anmarkning: "Titeln på Colquitt, Scott och LePine (2007) var avkortad.",
  },
  "60": {
    datum: D,
    status: "rattad",
    doi: ["10.1037/0021-9010.89.1.104", "10.5465/AMR.2009.35713285"],
    anmarkning:
      "Villkoret för när förnekelse fungerade är preciserat: när senare bevis visade att förnekelsen stämde.",
  },
  "100": {
    datum: D,
    status: "rattad",
    doi: [null, "10.1002/j.2333-8504.2003.tb01908.x"],
    anmarkning:
      "Ramverket utvecklades av Mislevy, Steinberg och Almond. Deras huvudartikel är tillagd; Mislevy, Almond och Lukas är en introduktion.",
  },
  "2": {
    datum: D,
    status: "kontrollerad",
    doi: [null, "10.1037/a0034531", "10.1177/0149206314525205"],
  },
  "6": {
    datum: D,
    status: "rattad",
    doi: ["10.1016/1048-9843(95)90036-5", "10.1037/0021-9010.82.6.827", "10.1177/0149206311415280"],
    anmarkning: "Tre titlar var avkortade och har fått sina undertitlar.",
  },
  "9": {
    datum: D,
    status: "rattad",
    doi: [null, "10.1080/15534510.2017.1316771"],
    anmarkning: "Titeln på Barreto och Hogg (2017) saknade undertiteln.",
  },
  "18": {
    datum: D,
    status: "rattad",
    doi: [null, "10.1111/j.1468-2958.2012.01443.x"],
    anmarkning:
      "Rains (2013) prövar vad reaktans består av, inte kontrollerande språk. Texten säger nu det metaanalysen visar.",
  },
  "28": {
    datum: D,
    status: "kontrollerad",
    doi: [null, "10.1037/a0023304"],
  },
  "30": {
    datum: D,
    status: "rattad",
    doi: ["10.1037/0021-9010.86.3.425", "10.1177/014920639001600208"],
    anmarkning:
      "Påståendet att sambanden gäller även när utfallet är ogynnsamt fanns inte i metaanalysens sammanfattning och är borttaget.",
  },
  "38": {
    datum: D,
    status: "rattad",
    doi: ["10.1016/0030-5073(76)90005-2", "10.5465/amj.2010.0696"],
    anmarkning: "Tillagt att senare replikationer av Staws upplägg har gett blandade resultat.",
  },
  "44": {
    datum: D,
    status: "kontrollerad",
    doi: [null, "10.1037/a0017328"],
  },
  "45": {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1007/978-1-4612-4634-3_9", "10.1037/a0017328"],
  },
  "46": {
    datum: D,
    status: "rattad",
    doi: ["10.5465/amr.2001.4845785", "10.1111/j.1744-6570.2008.00114.x"],
    anmarkning: "Titeln på LePine m.fl. (2008) saknade undertiteln.",
  },
  "53": {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1177/001872674900200204", "10.3200/MONO.131.4.285-358"],
  },
  "55": {
    datum: D,
    status: "rattad",
    doi: ["10.2307/2393638", "10.1037/a0024844"],
    anmarkning:
      "Påståendet att sakkonflikter är positiva när förtroendet är högt fanns inte i metaanalysen. Texten anger nu de villkor den fann.",
  },
  "61": {
    datum: D,
    status: "kontrollerad",
    doi: [null],
    anmarkning: "Bokkapitel utan DOI; uppgifterna stämmer mot förlagsuppgifterna.",
  },
  "63": {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1037/0033-295X.109.3.573", "10.1037/a0023557"],
  },
  "64": {
    datum: D,
    status: "kontrollerad",
    doi: [null, null],
  },
  "66": {
    datum: D,
    status: "rattad",
    doi: [null, "10.1037/0021-9010.92.3.707"],
    anmarkning: "Titeln på Bauer m.fl. (2007) saknade undertiteln.",
  },
  "67": {
    datum: D,
    status: "kontrollerad",
    doi: ["10.2307/258189", "10.1016/j.jvb.2004.05.005"],
  },
  "70": {
    datum: D,
    status: "kontrollerad",
    doi: [null, "10.1037/0022-3514.90.5.751"],
  },
  "71": {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1207/S15327965PLI1104_01", "10.1177/0149206316632058"],
  },
  "72": {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1037/0033-295X.84.2.191", null],
  },
  "73": {
    datum: D,
    status: "rattad",
    doi: ["10.1037/0003-066X.57.9.705"],
    anmarkning: "Titeln på Locke och Latham (2002) saknade undertiteln.",
  },
  "75": {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1037/0003-066X.54.7.493", "10.1016/S0065-2601(06)38002-1"],
  },
  "77": {
    datum: D,
    status: "rattad",
    doi: ["10.1037/1089-2680.2.3.271", "10.1037/a0027600"],
    anmarkning:
      "Påståendet att undertryckande påverkar relationer kommer inte från metaanalysen. Texten anger nu de effektstorlekar den fann.",
  },
  "80": {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1038/nrn2648", "10.1016/j.neubiorev.2016.06.038"],
  },
  "84": {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1037/0021-9010.86.3.499", "10.1037/ocp0000056"],
  },
  "85": {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1007/BF01384942", "10.1111/j.1744-6570.2007.00087.x"],
  },
  "86": {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1037/0021-9010.71.3.500", "10.1177/0149206315575554"],
  },
  "92": {
    datum: D,
    status: "kontrollerad",
    doi: [null],
  },
  "95": {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1111/j.1467-9280.2006.01693.x", "10.3102/0034654316689306"],
  },
  "96": {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1037/0033-2909.132.3.354"],
  },
  "97": {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1111/j.1744-6570.1988.tb00632.x"],
  },
  "99": {
    datum: D,
    status: "kontrollerad",
    doi: [null, "10.3102/00346543060002265"],
  },
  T01: {
    datum: D,
    status: "rattad",
    doi: ["10.1037/0033-2909.119.2.254"],
    anmarkning:
      "Andelen insatser som försämrade prestationen är drygt en tredjedel (38 %), inte ungefär en tredjedel.",
  },
  T02: {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1177/0018720812448394"],
  },
  T03: {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1177/0149206309352880"],
  },
  T04: {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1037/a0031311"],
  },
  T05: {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1007/s10648-019-09498-w"],
  },
  T06: {
    datum: D,
    status: "kontrollerad",
    doi: ["10.3102/00346543211019105"],
  },
  T08: {
    datum: D,
    status: "rattad",
    doi: ["10.5465/amj.2010.0441", "10.3389/fpsyg.2022.980322"],
    anmarkning: "Årtalet för Owens och Hekman (2012) saknades i upphovet.",
  },
  T09: {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1016/j.jvb.2007.04.005"],
  },
  T10: {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1111/joop.12119"],
  },
  T17: {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1111/j.1744-6570.2011.01190.x"],
  },
  T20: {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1111/j.1464-0597.2012.00514.x"],
  },
  T21: {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1348/096317910X502359"],
  },
  T23: {
    datum: D,
    status: "rattad",
    doi: ["10.1177/01492063231206107", null],
    anmarkning:
      "Platshållarreferensen ersattes med Leicht-Deobald m.fl. (2025), Journal of Management 51(2). Påståendet om vilka former av gränsarbete som ger mest skrevs om efter abstraktet.",
  },
  T27: {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1037/0033-2909.125.6.627"],
  },
  "5": {
    datum: D,
    status: "rattad",
    doi: ["10.1016/0030-5073(84)90043-6", "10.1037/0021-9010.89.2.293"],
    anmarkning: "Titlarna på Lord m.fl. (1984) och Epitropaki och Martin (2004) saknade undertitlar.",
  },
  "13": {
    datum: D,
    status: "kontrollerad",
    doi: [null, "10.1111/0022-4537.00233"],
  },
  "14": {
    datum: D,
    status: "rattad",
    doi: ["10.1086/225469", "10.1126/science.abl4476"],
    anmarkning:
      "Tillagt att Rajkumar m.fl. (2022) fann ett icke-linjärt samband: måttligt svaga band gav mest, och i mindre digitala branscher gav starka band mer.",
  },
  "15": {
    datum: D,
    status: "kontrollerad",
    doi: [null, "10.1086/421787"],
  },
  "19": {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1016/S0065-2601(08)60214-2"],
  },
  "20": {
    datum: D,
    status: "kontrollerad",
    doi: ["10.5465/amr.1993.9309035145", "10.5465/3069412"],
  },
  "23": {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1002/job.413"],
  },
  "24": {
    datum: D,
    status: "kontrollerad",
    doi: ["10.5465/amj.2011.61967925"],
  },
  "27": {
    datum: D,
    status: "rattad",
    doi: ["10.1037/0022-3514.64.2.243", null],
    anmarkning:
      "Titeln på Prentice och Miller (1993) saknade undertiteln. Att alla anpassar sig efter normen var för starkt: i studien förflyttade sig männens attityder mot den felbedömda normen, kvinnornas inte.",
  },
  "32": {
    datum: D,
    status: "kontrollerad",
    doi: [null],
  },
  "35": {
    datum: D,
    status: "kontrollerad",
    doi: ["10.2307/1914185", "10.1126/science.7455683"],
  },
  "36": {
    datum: D,
    status: "kontrollerad",
    doi: [null],
  },
  "37": {
    datum: D,
    status: "rattad",
    doi: ["10.1037/h0034225", null],
    anmarkning: "Titeln på Ross (1977) saknade undertiteln.",
  },
  "39": {
    datum: D,
    status: "kontrollerad",
    doi: [null, "10.1037/a0016755"],
  },
  "48": {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1287/mnsc.48.11.1408.268", "10.1177/0021886321991597"],
  },
  "50": {
    datum: D,
    status: "rattad",
    doi: ["10.2307/2393475"],
    anmarkning:
      "Texten sa att mer yttre arbete gav bättre prestation. Ancona och Caldwell (1992) fann att det var typen av yttre kontakter, inte bara mängden, som avgjorde. Texten säger nu det.",
  },
  "54": {
    datum: D,
    status: "rattad",
    doi: [null, "10.1037/0022-3514.78.5.889"],
    anmarkning:
      "Villkoret från De Dreu m.fl. (2000) saknades: prosociala förhandlare nådde bättre gemensamma resultat bara när motståndet mot att ge efter var högt.",
  },
  "62": {
    datum: D,
    status: "kontrollerad",
    doi: [null],
  },
  "65": {
    datum: D,
    status: "rattad",
    doi: ["10.1037/0022-3514.58.6.1015"],
    anmarkning:
      "Titeln saknade undertiteln. Att budskap om att många gör fel kan öka beteendet visas inte i 1990 års artikel, som handlar om nedskräpning i nedskräpade och rena miljöer. Påståendet är borttaget och texten beskriver nu experimenten.",
  },
  "74": {
    datum: D,
    status: "kontrollerad",
    doi: [null, "10.1037/0021-9010.81.5.575"],
  },
  "76": {
    datum: D,
    status: "kontrollerad",
    doi: [null],
  },
  "78": {
    datum: D,
    status: "rattad",
    doi: [null],
    anmarkning: "Titeln på Weiss och Cropanzano (1996) saknade undertiteln.",
  },
  "79": {
    datum: D,
    status: "kontrollerad",
    doi: [null, "10.1146/annurev-psych-120710-100422"],
  },
  "87": {
    datum: D,
    status: "kontrollerad",
    doi: [null],
  },
  "90": {
    datum: D,
    status: "kontrollerad",
    doi: [null],
  },
  "91": {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1016/0364-0213(88)90023-7", "10.1007/s10648-019-09465-5"],
  },
  "98": {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1080/0969595980050102", "10.1111/j.1745-3992.2011.00220.x"],
  },
  T15: {
    datum: D,
    status: "kontrollerad",
    doi: [null],
  },
  T18: {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1016/j.cub.2014.06.054"],
  },
  T22: {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1126/science.aan5329"],
  },
  T24: {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1056/NEJMsa1405556"],
  },
  T25: {
    datum: D,
    status: "rattad",
    doi: ["10.1038/s41562-025-02253-y", "10.1177/2372732215600886"],
    anmarkning:
      "Platshållarreferensen ersattes med Swaryandini m.fl. (2025), Nature Human Behaviour 9. Texten anger nu att studierna gällde studenter och att metaanalysen omfattade 41 av 54 studier. Påståendet att alla studier hade oklar eller hög risk för bias kunde inte bekräftas i sammanfattningen och togs bort.",
  },
  T26: {
    datum: D,
    status: "kontrollerad",
    doi: ["10.1177/2372732215600886"],
  },
};

export function granskning(id: string): { status: Granskningsstatus; g?: Granskning } {
  const g = granskade[id];
  return g ? { status: g.status, g } : { status: "ej" };
}

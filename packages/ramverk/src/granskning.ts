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
};

export function granskning(id: string): { status: Granskningsstatus; g?: Granskning } {
  const g = granskade[id];
  return g ? { status: g.status, g } : { status: "ej" };
}

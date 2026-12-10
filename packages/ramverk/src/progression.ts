// Progressionen mellan stegen A–D: vad varje steg lär ut och vad som gör ett fall svårare. Används av
// författare när ett fall skrivs och av innehållstesterna, och visas för spelaren i Resan.
//
// Grund (se docs/progression.md):
// * Lord och Hall (2005): färdighet i ledarskap växer från nybörjare till expert genom kvalitativt olika sätt
//   att behandla information, inte bara genom mer av samma.
// * Mumford, Campion och Morgeson (2007): kognitiva och mellanmänskliga förmågor behövs på alla nivåer;
//   strategiska krav växer fram först högre upp. De tidiga stegen är alltså grunden, inte en förövning.
// * Dreyfus (2004): nybörjaren behöver tydliga drag i läget och regler; den erfarne ser helheten.
// * Kalyuga m.fl. (2003): stöd som hjälper nybörjare stjälper den som kan mer (expertise reversal). Stödet
//   trappas ned.
// * Spiro m.fl. (1988): i oregelbundna kunskapsområden blir förenklingar från början till missförstånd senare.
//   Avancerat lärande kräver flera fall och perspektiv, där samma princip slår olika.
// * Zhang m.fl. (2015): de högre stegen kräver att hålla ihop krav som drar åt olika håll (både och).
// * Svårighet i situationsbedömning kommer av att flera alternativ är försvarbara och det bästa vinner på
//   grader, inte av att fel svar är dumma.

import type { StegId } from "./kompetens.ts";

export interface Svarighetsdimension {
  id: string;
  namn: string;
  /** Hur dimensionen ser ut på respektive steg. */
  steg: Record<StegId, string>;
}

/** Det som ska öka från steg A till steg D. Ett fall placeras på ett steg genom alla dimensionerna tillsammans. */
export const svarighetsdimensioner: Svarighetsdimension[] = [
  {
    id: "signaler",
    namn: "Signalerna",
    steg: {
      A: "Det viktiga finns i scenen och går att se, men det är lätt att läsa förbi det eller lägga till ett motiv.",
      B: "Signalerna finns, men en del måste spelaren själv fråga fram.",
      C: "Signalerna är svaga eller motstridiga, och någon med status drar åt ett annat håll.",
      D: "Det som avgör syns först i ett mönster över tid eller hos dem som inte är i rummet.",
    },
  },
  {
    id: "alternativ",
    namn: "Alternativen",
    steg: {
      A: "Ett alternativ är bättre, men de andra lockar av verkliga skäl: tempo, vänlighet, att slippa krångel.",
      B: "Två alternativ är rimliga. Det bästa är det som ger någon annan något att ta ställning till.",
      C: "Flera alternativ är försvarbara. Det bästa vinner på grader och på vad spelaren visste.",
      D: "Samma val kan vara rätt i ett läge och fel i ett annat. Ett faktum avgör.",
    },
  },
  {
    id: "parter",
    namn: "Parterna",
    steg: {
      A: "En eller två personer, och relationen är inte ansträngd.",
      B: "Två eller tre personer med egna, rimliga intressen.",
      C: "Flera parter, och någon har mer makt eller status än spelaren.",
      D: "Grupper och system: de som ska bära en ändring är inte de som beslutar om den.",
    },
  },
  {
    id: "mal",
    namn: "Målen",
    steg: {
      A: "Inga mål krockar. Det svåra är att se läget som det är.",
      B: "Ett mål till ligger i vägen, oftast tid.",
      C: "Två mål krockar öppet, till exempel tempo mot säkerhet eller att skydda någon mot att ge henne äran.",
      D: "Kraven drar åt olika håll och behöver hållas ihop över tid i stället för att väljas mellan.",
    },
  },
  {
    id: "tid",
    namn: "Tiden",
    steg: {
      A: "Nu och i dag. Följderna syns i samma fall.",
      B: "Dagar. Det spelaren lovar ska hållas i en senare scen.",
      C: "Timmar under tryck, med en tidsgräns som inte går att flytta.",
      D: "Veckor och månader. Följderna syns hos nästa skift eller nästa halvår.",
    },
  },
  {
    id: "stod",
    namn: "Stödet",
    steg: {
      A: "Ledtrådar och en namngiven princip i återkopplingen. Övning före prov.",
      B: "Ledtrådar i övningen, inga i provet.",
      C: "Färre ledtrådar. Återkopplingen pekar på villkoren, inte på en regel.",
      D: "Inga ledtrådar. Återkopplingen jämför med ett systerfall där samma val bedöms annorlunda.",
    },
  },
];

/** Vad varje steg lär ut, i spelarens ord. Visas i Resan. */
export const stegLar: Record<StegId, { lar: string; inteBanalt: string }> = {
  A: {
    lar: "Att se läget som det är: skilja vad som hände från vad du tror om det, fråga den som vet och veta vem som kan besluta.",
    inteBanalt:
      "Erfarna chefer gör de här felen varje vecka under tidspress. Vi tolkar andras handlingar som deras avsikt och frågar den som är närmast i stället för den som vet.",
  },
  B: {
    lar: "Att ta ett steg som andra kan ta ställning till: ett avgränsat initiativ, återkoppling som går att använda, en överenskommelse med ägare och tid, och påverkan utan att köra över.",
    inteBanalt:
      "Här avgörs om ett bra omdöme blir till något. De flesta problem som skjuts upp har ingen ägare och ingen tid.",
  },
  C: {
    lar: "Att hålla omdömet när status, tid, mål eller relationer drar åt olika håll.",
    inteBanalt: "Flera vägar är försvarbara, och det som avgör är vad du visste och vem det gällde.",
  },
  D: {
    lar: "Att ändra hur gruppen arbetar, så att samma dilemma blir lättare nästa gång.",
    inteBanalt:
      "Samma val kan vara rätt i ett läge och fel i ett annat. Följderna syns först hos nästa skift eller nästa halvår.",
  },
};

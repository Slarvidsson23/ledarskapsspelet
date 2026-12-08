// Tips per kriterium: en övning i vardagen och något att läsa. Visas för de kriterier som är svagast.
// Läsningen hänvisar till fördjupningskort, som i sin tur hänvisar till forskningsregistret.

export interface Tips {
  /** En liten övning att pröva i verkliga livet den här veckan. */
  vardag: string;
  /** Fördjupningskort att läsa. */
  kort: string[];
}

export const tips: Record<string, Tips> = {
  "F1.K1": {
    vardag:
      "Nästa gång du vill att något ska ändras: skriv ner vem som faktiskt kan ändra det, innan du säger något till någon annan.",
    kort: ["kalla_trygghet"],
  },
  "F1.K2": {
    vardag:
      "När du för en fråga vidare den här veckan: säg en mening om vad du vet, en om vad du inte vet och en om när beslutet fattas.",
    kort: ["kalla_trygghet"],
  },
  "F1.K3": {
    vardag:
      "När någon berättar något för dig som du vill föra vidare: fråga först hur den vill att det förs fram, och om den vill bli nämnd.",
    kort: ["kalla_trygghet", "malkonflikt_skydda_synas"],
  },
  "F2.R1": {
    vardag:
      "Tänk på något du gjort nyligen som landade fel hos någon. Formulera i en mening vad du gjorde, utan ordet ”men”.",
    kort: ["kalla_reparation"],
  },
  "F2.R2": {
    vardag:
      "I nästa samtal där något gått snett: ställ en fråga om vad det ledde till för den andra, och vänta tre sekunder längre än du brukar.",
    kort: ["kalla_reparation"],
  },
  "F2.R3": {
    vardag:
      "När du lovar något den här veckan: säg ett klockslag eller en dag, och skriv in det i kalendern direkt.",
    kort: ["kalla_konkreta_planer"],
  },
  "F3.U1": {
    vardag:
      "Tänk på ett problem som irriterat dig mer än en gång. Skriv ner när det hänt de tre senaste gångerna innan du föreslår något.",
    kort: ["kalla_rutiner"],
  },
  "F3.U2": {
    vardag:
      "När du vill ändra hur något görs: fråga två av dem som ska göra det hur de skulle vilja ha det, innan du skriver förslaget.",
    kort: ["kalla_rutiner"],
  },
  "F3.U3": {
    vardag:
      "Skriv din ändring så kort att den får plats på en lapp, och bestäm en dag då ni tittar på om den används.",
    kort: ["kalla_rutiner", "kalla_konkreta_planer"],
  },
  "F4.H1": {
    vardag:
      "Välj en sak ni ändrade för ett tag sedan. Ta reda på med en siffra och en fråga till någon som gör det om den fortfarande används.",
    kort: ["kalla_halla"],
  },
  "F4.H2": {
    vardag:
      "När något har börjat glida: fråga vad som har ändrats sedan det infördes, innan du påminner om hur det ska vara.",
    kort: ["kalla_halla"],
  },
  "F4.H3": {
    vardag:
      "Bestäm vem på plats som äger en rutin ni har, och skriv in en dag i kalendern då ni tittar på den igen.",
    kort: ["kalla_halla", "kalla_konkreta_planer"],
  },
};

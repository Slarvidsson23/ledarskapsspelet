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
  "F5.O1": {
    vardag:
      "Nästa gång någon gör något som irriterar dig: beskriv det för dig själv i en mening som en kamera hade kunnat spela in, utan ord om varför.",
    kort: ["kalla_attribution"],
  },
  "F5.O2": {
    vardag:
      "När du har en förklaring till varför någon gjort något: skriv upp två till, och kontrollera den som går att kontrollera.",
    kort: ["kalla_attribution"],
  },
  "F5.O3": {
    vardag:
      "Välj en bild du har av en kollega. Fråga dig vilken uppgift som skulle få dig att ändra den, och lägg märke till om den kommer.",
    kort: ["kalla_attribution"],
  },
  "F6.J1": {
    vardag:
      "Nästa gång du frågar om något som gått snett: börja med vad du vet och be om den andras bild, utan att föreslå ett svar.",
    kort: ["kalla_fraga"],
  },
  "F6.J2": {
    vardag:
      "Innan du frågar någon om ett problem den här veckan: fråga dig vem som faktiskt var där, och gå till den personen.",
    kort: ["kalla_fraga"],
  },
  "F6.J3": {
    vardag:
      "När någon svarar dig med ett ord som kan betyda flera saker: säg tillbaka vad du tror att den menar, och fråga om det stämmer.",
    kort: ["kalla_fraga"],
  },
  "F7.B1": {
    vardag:
      "Välj något du vill ändra. Ta reda på vem som faktiskt beslutar om det, och skilj det från vem som har mest att säga till om.",
    kort: ["kalla_mandat"],
  },
  "F7.B2": {
    vardag: "Skriv upp en sak du väntar på lov för. Kontrollera om den i själva verket ligger i din roll.",
    kort: ["kalla_mandat"],
  },
  "F7.B3": {
    vardag:
      "Tänk på något som ska bli av den här veckan. Skriv upp vem som har beslutet, vem som har kunskapen och vem som har resursen.",
    kort: ["kalla_mandat"],
  },
};

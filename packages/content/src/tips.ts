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
  "F8.T1": {
    vardag:
      "Nästa gång du tycker att ”någon borde”: formulera ett förslag med vad, hur länge och vem som gör det.",
    kort: ["kalla_initiativ"],
  },
  "F8.T2": {
    vardag:
      "Innan du genomför en idé: skicka den till den som beslutar som en fråga hen kan säga ja, nej eller ändra till.",
    kort: ["kalla_initiativ"],
  },
  "F8.T3": {
    vardag:
      "Välj ett problem i gruppen. Titta på något mätbart innan du föreslår något, och se om det pekar dit du trodde.",
    kort: ["kalla_initiativ"],
  },
  "F9.E1": {
    vardag:
      "Nästa gång någon irriterar dig: formulera vad personen gjorde, utan ett enda ord om hur personen är.",
    kort: ["kalla_aterkoppling"],
  },
  "F9.E2": {
    vardag: "När du ger återkoppling den här veckan: lägg till en mening om vad det ledde till, och för vem.",
    kort: ["kalla_aterkoppling"],
  },
  "F9.E3": {
    vardag:
      "Avsluta nästa återkoppling med vad du behöver ska bli annorlunda och frågan ”Hur ser du på det?”.",
    kort: ["kalla_aterkoppling"],
  },
  "F9.E4": {
    vardag: "Innan du tar upp något om en kollega: fråga dig vem som behöver höra det först, och ta det där.",
    kort: ["kalla_aterkoppling"],
  },
  "F10.V1": {
    vardag:
      "Lyssna efter ”vi tittar på det” i nästa möte. Fråga då vem som gör det, och om den personen kan.",
    kort: ["kalla_overenskommelse"],
  },
  "F10.V2": {
    vardag: "Sätt ett datum på nästa sak du lovar att följa upp, och skriv in det i kalendern direkt.",
    kort: ["kalla_overenskommelse"],
  },
  "F10.V3": {
    vardag: "I slutet av nästa möte: säg med egna ord vad som bestämts, och fråga om det stämmer.",
    kort: ["kalla_overenskommelse"],
  },
  "F11.P1": {
    vardag: "Innan du ber en kollega om något: fråga vad den har på sitt bord och vad som oroar den.",
    kort: ["kalla_paverka"],
  },
  "F11.P2": {
    vardag:
      "Nästa gång du behöver något från en kollega: fråga först vad som skulle göra det möjligt, innan du går till någon chef.",
    kort: ["kalla_paverka"],
  },
  "F11.P3": {
    vardag:
      "När någon tvekar inför en fråga från dig: ge en tid för svaret och säg vad du gör om det blir nej.",
    kort: ["kalla_paverka"],
  },
  "F12.D1": {
    vardag:
      "Innan nästa beslut i en grupp: fråga var och en som har en egen bit om en mening, innan någon säger vad den tycker.",
    kort: ["kalla_gruppbeslut"],
  },
  "F12.D2": {
    vardag:
      "Lägg märke till vem som är tyst i nästa möte. Fråga just den personen, med en fråga den kan svara på.",
    kort: ["kalla_gruppbeslut"],
  },
  "F12.D3": {
    vardag: "Avsluta nästa möte med en mening om vad som beslutats och av vem. Om ingen beslutat: säg det.",
    kort: ["kalla_gruppbeslut"],
  },
  "F13.M1": {
    vardag:
      "När två saker du vill känns omöjliga att få ihop: skriv ner dem bredvid varandra och vad som står mot vad.",
    kort: ["kalla_malkonflikt"],
  },
  "F13.M2": {
    vardag:
      "Innan nästa svåra prioritering: skriv upp vem som bär kostnaden för varje val, också de som inte är med.",
    kort: ["kalla_malkonflikt"],
  },
  "F13.M3": {
    vardag: "När du väljer bort något den här veckan: säg det till den som berörs, och varför.",
    kort: ["kalla_malkonflikt"],
  },
  "F14.G1": {
    vardag: "Nästa gång någon ber dig om något som skaver: fråga dig vems beslut det egentligen är.",
    kort: ["kalla_eskalera"],
  },
  "F14.G2": {
    vardag: "Ta reda på vilken formell väg som finns för det du oftast blir ombedd att göra undantag för.",
    kort: ["kalla_eskalera"],
  },
  "F14.G3": {
    vardag: "När du säger nej den här veckan: lägg till vad som går att göra, vem som kan avgöra och när.",
    kort: ["kalla_eskalera"],
  },
  "F15.X1": {
    vardag: "Välj ett problem som din grupp brukar klaga på hos en annan. Ta reda på om det börjar hos er.",
    kort: ["kalla_samordna"],
  },
  "F15.X2": {
    vardag: "Nästa gång du lämnar över något: säg vad, till vem och när, och be om ett ”uppfattat”.",
    kort: ["kalla_samordna"],
  },
  "F15.X3": {
    vardag:
      "Hitta en person i en annan grupp som gör det jobb ditt arbete påverkar, och fråga vad hen behöver av er.",
    kort: ["kalla_samordna"],
  },
  "F16.Y1": {
    vardag:
      "Välj något du brukar leda. Fråga dig vem som är bäst placerad för det, och om läget ger tid för någon annan.",
    kort: ["kalla_fordela"],
  },
  "F16.Y2": {
    vardag:
      "När du delegerar nästa gång: säg vad personen får bestämma själv, med vilka resurser, och när ni ses.",
    kort: ["kalla_fordela"],
  },
  "F16.Y3": {
    vardag:
      "När någon du lämnat över till stöter på problem: fråga vad hen tänker göra innan du säger vad du skulle ha gjort.",
    kort: ["kalla_fordela"],
  },
};

// Poängen: en graderad bild av framgång i stället för godkänt eller inte godkänt. Räknas helt ur valen och ur
// det spelaren gjort, aldrig ur hur berättelsen slutade, och påverkar inte intyg eller diplom.
//
// Varför poängen ser ut så här (forskningsregistret):
// * Belöningar som hänger på prestation kan tränga undan den inre motivationen (T27). Därför ger engagemang
//   också poäng, och topplistan rangordnar utveckling, inte nivå.
// * Spelifiering hjälper mest när den stöder lärandet och när tävling kombineras med samarbete (T05).
// * Samma fall och kriterium ger poäng en gång: det senaste försöket räknas, som i bedömningen. Att spela om ett
//   fall man redan kan ger ingen ny poäng för valen.
import { utveckling, type Utvecklingspunkt } from "./assess.ts";
import { medalFacts } from "./meta.ts";
import type { Course, Level, WorldState } from "./types.ts";

export const POANGREGLER = {
  niva: { visat: 3, delvis: 1, ej: 0 } as Record<Level, number>,
  /** Avdrag när spelaren fick en ledtråd eller gjorde ett omval före svaret. */
  stod: 1,
  reflektion: 1,
  nyArena: 2,
  kort: 1,
  /** Högst så många lästa kort ger poäng, så att läsning inte blir ett sätt att samla. */
  kortTak: 20,
  sidouppdrag: 2,
  /** Fall-försök som behövs för att utvecklingen ska räknas. */
  utvecklingMin: 4,
  /** Hur många försök i början och i slutet som jämförs. */
  utvecklingFonster: 3,
} as const;

export interface FallPoang {
  case: string;
  attempt: number;
  seq: number;
  /** Medel per bedömt kriterium, 0–3. */
  snitt: number;
  kriterier: number;
}

export interface Poang {
  /** Poäng för valen: varje fall och kriterium en gång, senaste försöket. */
  val: number;
  /** Poäng för reflektioner, nya arenor, lästa kort och genomförda sidouppdrag. */
  engagemang: number;
  total: number;
  /**
   * Hur mycket valen blivit bättre: medel i de senaste försöken minus medel i de första, på skalan 0–3. null när
   * det finns för få försök att jämföra.
   */
  utveckling: number | null;
  /** Antal fall med minst ett bedömt val. */
  fall: number;
  kurva: FallPoang[];
}

function punktPoang(p: Utvecklingspunkt): number {
  const bas = POANGREGLER.niva[p.level];
  return p.supported ? Math.max(0, bas - POANGREGLER.stod) : bas;
}

export function poang(course: Course, s: WorldState): Poang {
  const punkter = utveckling(course, s);

  // Valen: senaste försöket per fall och kriterium.
  const senaste = new Map<string, Utvecklingspunkt>();
  for (const p of punkter) {
    const k = `${p.case}/${p.skill}/${p.crit}`;
    const prev = senaste.get(k);
    if (!prev || p.attempt >= prev.attempt) senaste.set(k, p);
  }
  let val = 0;
  for (const p of senaste.values()) val += punktPoang(p);

  // Kurvan: ett medel per fall och försök, i tidsordning.
  const grupper = new Map<string, Utvecklingspunkt[]>();
  for (const p of punkter) {
    const k = `${p.case}/${p.attempt}`;
    grupper.set(k, [...(grupper.get(k) ?? []), p]);
  }
  const kurva: FallPoang[] = [...grupper.values()]
    .map((g) => ({
      case: g[0]!.case,
      attempt: g[0]!.attempt,
      seq: Math.min(...g.map((x) => x.seq)),
      snitt: g.reduce((a, x) => a + punktPoang(x), 0) / g.length,
      kriterier: g.length,
    }))
    .sort((a, b) => a.seq - b.seq);

  const n = POANGREGLER.utvecklingFonster;
  const medel = (xs: FallPoang[]) => xs.reduce((a, x) => a + x.snitt, 0) / xs.length;
  const utv =
    kurva.length >= POANGREGLER.utvecklingMin
      ? Math.round((medel(kurva.slice(-n)) - medel(kurva.slice(0, n))) * 100) / 100
      : null;

  const m = medalFacts(course, s);
  const engagemang =
    m.reflections * POANGREGLER.reflektion +
    m.arenas.length * POANGREGLER.nyArena +
    Math.min(m.cardsRead.length, POANGREGLER.kortTak) * POANGREGLER.kort +
    m.questsDone.length * POANGREGLER.sidouppdrag;

  return {
    val,
    engagemang,
    total: val + engagemang,
    utveckling: utv,
    fall: new Set(punkter.map((p) => p.case)).size,
    kurva,
  };
}

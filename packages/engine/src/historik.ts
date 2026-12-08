// Historiken bakom profilen: personernas utveckling, hur personer påverkat varandra och minnen av enskilda val.
// Allt räknas fram ur händelserna och tillståndet, så att samma omgång alltid ger samma historik.
import { replay, sceneOf } from "./state.ts";
import { view, type SceneView } from "./view.ts";
import type { Course, GameEvent, Observation, WorldState } from "./types.ts";

export interface PersonPunkt {
  seq: number;
  clock: string;
  scene: string;
  sceneTitle: string;
  case: string;
  d: number;
  /** Förtroendet efter förändringen. */
  total: number;
  /** Spelarens val som ledde fram till förändringen, om det fanns ett. */
  cause?: string;
  /** Andra personer som talade i scenen. */
  present: string[];
  /** Varför personen reagerade, och forskningen bakom, om innehållet anger det. */
  why?: string;
  refs?: string[];
  /** En tydlig vändning: stor förändring, eller förtroendet byter tecken. */
  vandning: boolean;
}

export interface PersonHistorik {
  who: string;
  name: string;
  punkter: PersonPunkt[];
  /** Det personen fick veta, i tidsordning. */
  lardes: { seq: number; fact: string; text: string; scene: string }[];
}

/** Hur en person har utvecklats i relation till spelaren, och var den tog en tydlig vändning. */
export function personHistorik(course: Course, s: WorldState, who: string): PersonHistorik {
  let total = 0;
  // Ersatta försök räknas inte: det nya försöket ersatte dem också i berättelsen.
  const punkter = s.trustLog
    .filter((x) => x.who === who && !x.ersatt)
    .map((x): PersonPunkt => {
      const fore = total;
      total += x.d;
      const val = s.log.find((l) => l.seq === x.seq && l.kind === "val");
      const sc = course.scenes[x.scene];
      return {
        seq: x.seq,
        clock: course.clockLabel(x.clock),
        scene: x.scene,
        sceneTitle: sc?.title ?? x.scene,
        case: sc?.case ?? "",
        d: x.d,
        total,
        cause: val?.text,
        present: x.present,
        why: x.why,
        refs: x.refs,
        vandning: Math.abs(x.d) >= 2 || Math.sign(fore) !== Math.sign(total),
      };
    });
  const lardes = s.knownLog
    .filter((x) => x.who === who && course.facts[x.fact])
    .map((x) => ({ seq: x.seq, fact: x.fact, text: course.facts[x.fact] ?? x.fact, scene: x.scene }));
  return { who, name: course.characters[who]?.name ?? who, punkter, lardes };
}

export interface Paverkan {
  from: string;
  to: string;
  /** Summan av förtroendeförändringarna. */
  d: number;
  antal: number;
  /** "direkt": spelarens egna val. "narvaro": personen talade i scenen när den andras förtroende ändrades. */
  slag: "direkt" | "narvaro";
}

/**
 * Hur personer har påverkat varandras förtroende för spelaren. Direkt: spelarens val. Närvaro: en annan person
 * talade i scenen. Närvaro är ett samband att reflektera över, inte ett bevis på orsak.
 */
export function paverkan(s: WorldState): Paverkan[] {
  const out = new Map<string, Paverkan>();
  const add = (from: string, to: string, d: number, slag: Paverkan["slag"]) => {
    const k = `${from}>${to}>${slag}`;
    const p = out.get(k) ?? { from, to, d: 0, antal: 0, slag };
    p.d += d;
    p.antal += 1;
    out.set(k, p);
  };
  for (const x of s.trustLog.filter((t) => !t.ersatt)) {
    add("du", x.who, x.d, "direkt");
    for (const p of x.present) if (p !== "du") add(p, x.who, x.d, "narvaro");
  }
  return [...out.values()];
}

export interface Minne {
  seq: number;
  /** Scenen som den såg ut precis före valet. */
  fore: SceneView;
  /** Valet, med etiketten spelaren såg. */
  val: string;
  /** Det spelaren visste när valet gjordes. */
  visste: string[];
  bedomning: Observation[];
  /** Scenen som valet ledde till. */
  efter: SceneView;
  /** Fördjupningskort som hör till scenen. */
  kort: string[];
}

/** Öppnar ett minne: återskapar scenen före och efter ett val ur händelseloggen. */
export function minne(course: Course, events: GameEvent[], seq: number): Minne | null {
  const i = events.findIndex((e) => e.seq === seq);
  const ev = events[i];
  if (i < 0 || !ev || ev.kind !== "choose") return null;
  const fore = replay(course, events.slice(0, i));
  const efter = replay(course, events.slice(0, i + 1));
  const v = view(course, fore);
  const label =
    v.choices.find((c) => c.id === ev.choice)?.label ??
    v.compose.find((c) => c.id === ev.choice)?.label ??
    ev.choice;
  const logg = efter.state.log.find((l) => l.seq === seq && l.kind === "val");
  return {
    seq,
    fore: v,
    val: logg?.text ?? label,
    // Bara det spelaren fick veta i samma fall, som i spelvyn. Andra fall har sina egna minnen.
    visste: (logg?.basis ?? [])
      .filter((f) => course.facts[f] && course.scenes[efter.state.factScene[f] ?? ""]?.case === v.caseId)
      .map((f) => course.facts[f]!),
    bedomning: efter.state.observations.filter((o) => o.seq === seq),
    efter: view(course, efter),
    kort: sceneOf(course, fore.state.scene).cards ?? [],
  };
}

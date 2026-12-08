// Författarstöd: går igenom alla vägar genom innehållet, med alla kombinationer i de konstruerade svaren.
// Hittar återvändsgränder, scener som aldrig nås och fel i innehållets funktioner. Testerna använder det för att
// kontrollera att varje väg ger bedömningsunderlag.
import { availableChoices, availableCompose, ctx, step, newGame, EngineError, type Game } from "./state.ts";
import type { Course, GameEvent } from "./types.ts";

export interface ExploreOptions {
  /** Sluta gå vidare när den här funktionen svarar sant för scenen (t.ex. vid knutpunkten). */
  stopAt?: (sceneId: string) => boolean;
  /** Anropas för varje väg som når ett slut eller en stopp-punkt. */
  onLeaf?: (game: Game, trail: string[]) => void;
  /** Anropas för varje unikt tillstånd, t.ex. för att kontrollera att scentexten går att visa. */
  onState?: (game: Game) => void;
  /** Säkerhetsgräns. */
  maxStates?: number;
  /**
   * "all": alla kombinationer i de konstruerade svaren. "pairwise": varje par av delar förekommer minst en gång,
   * vilket räcker för att hitta återvändsgränder och fel men håller antalet vägar hanterbart.
   */
  combos?: "all" | "pairwise";
  /**
   * Slå ihop vägar som leder till samma läge i världen, oavsett hur de bedömdes. Räcker för att hitta
   * återvändsgränder och fel. Bedömningen prövas i stället med randomWalk.
   */
  structural?: boolean;
}

export interface ExploreReport {
  leaves: number;
  states: number;
  reached: string[];
  unreached: string[];
  deadEnds: { scene: string; trail: string[] }[];
  errors: { trail: string[]; message: string }[];
  truncated: boolean;
}

function combos(slots: { id: string; options: { id: string }[] }[]): Record<string, string>[] {
  let acc: Record<string, string>[] = [{}];
  for (const sl of slots) {
    const next: Record<string, string>[] = [];
    for (const a of acc) for (const o of sl.options) next.push({ ...a, [sl.id]: o.id });
    acc = next;
  }
  return acc;
}

/** Ett urval där varje par av val i två olika fack förekommer minst en gång. */
export function pairwise(slots: { id: string; options: { id: string }[] }[]): Record<string, string>[] {
  const all = combos(slots);
  const pairs = new Set<string>();
  const pairsOf = (c: Record<string, string>) => {
    const out: string[] = [];
    for (let i = 0; i < slots.length; i++)
      for (let j = i + 1; j < slots.length; j++) {
        const a = slots[i]!.id;
        const b = slots[j]!.id;
        out.push(`${a}=${c[a]}|${b}=${c[b]}`);
      }
    return out;
  };
  const picked: Record<string, string>[] = [];
  for (const c of all) {
    const ps = pairsOf(c);
    if (picked.length === 0 || ps.some((p) => !pairs.has(p))) {
      picked.push(c);
      for (const p of ps) pairs.add(p);
    }
  }
  return picked;
}

function key(g: Game, structural: boolean): string {
  const { log: _log, seq: _seq, observations, supported: _sup, visited, known, ...rest } = g.state;
  if (!structural) return JSON.stringify({ ...rest, visited, known, observations });
  // Ordningen i mängderna och nycklarna spelar ingen roll för vad som kan hända härnäst.
  const k = Object.fromEntries(Object.entries(known).map(([w, f]) => [w, [...f].sort()]));
  const promises = [...rest.promises].sort((a, b) => a.id.localeCompare(b.id));
  return stable({ ...rest, promises, visited: [...visited].sort(), known: k });
}

function stable(v: unknown): string {
  if (Array.isArray(v)) return `[${v.map(stable).join(",")}]`;
  if (v && typeof v === "object")
    return `{${Object.keys(v as Record<string, unknown>)
      .sort()
      .map((k) => `${JSON.stringify(k)}:${stable((v as Record<string, unknown>)[k])}`)
      .join(",")}}`;
  return JSON.stringify(v);
}

export function explore(course: Course, opts: ExploreOptions = {}, start?: Game): ExploreReport {
  const max = opts.maxStates ?? 200_000;
  const seen = new Set<string>();
  const reached = new Set<string>();
  const report: ExploreReport = {
    leaves: 0,
    states: 0,
    reached: [],
    unreached: [],
    deadEnds: [],
    errors: [],
    truncated: false,
  };
  const stack: { g: Game; trail: string[] }[] = [{ g: start ?? newGame(course), trail: [] }];
  while (stack.length > 0) {
    const { g, trail } = stack.pop()!;
    const k = key(g, Boolean(opts.structural));
    if (seen.has(k)) continue;
    seen.add(k);
    if (seen.size > max) {
      report.truncated = true;
      break;
    }
    report.states += 1;
    const s = g.state;
    try {
      opts.onState?.(g);
    } catch (e) {
      report.errors.push({ trail, message: e instanceof Error ? e.message : String(e) });
    }
    reached.add(s.scene);
    if (s.finished || opts.stopAt?.(s.scene)) {
      report.leaves += 1;
      opts.onLeaf?.(g, trail);
      continue;
    }
    const events: { ev: GameEvent; label: string }[] = [];
    // Omtag (om-) prövas för sig: annars tar utforskningen aldrig slut.
    for (const ch of availableChoices(course, s).filter(
      (x) => !/^(om|utforska|hoppa|ateruppta|fortsatt|valj)-|^pausa$/.test(x.id),
    ))
      events.push({ ev: { kind: "choose", seq: s.seq, choice: ch.id }, label: `${s.scene}:${ch.id}` });
    for (const comp of availableCompose(course, s)) {
      const slots = comp.slots.map((sl) => ({
        id: sl.id,
        options: sl.options.filter((o) => !o.when || o.when(ctx(course, g.state))),
      }));
      for (const picks of opts.combos === "pairwise" ? pairwise(slots) : combos(slots))
        events.push({
          ev: { kind: "choose", seq: s.seq, choice: comp.id, picks },
          label: `${s.scene}:${comp.id}(${Object.values(picks).join(",")})`,
        });
    }
    if (events.length === 0) {
      report.deadEnds.push({ scene: s.scene, trail });
      continue;
    }
    for (const { ev, label } of events) {
      try {
        stack.push({ g: step(course, g, ev), trail: [...trail, label] });
      } catch (e) {
        report.errors.push({
          trail: [...trail, label],
          message: e instanceof EngineError ? e.message : String(e),
        });
      }
    }
  }
  report.reached = [...reached].sort();
  report.unreached = Object.keys(course.scenes)
    .filter((id) => !reached.has(id))
    .sort();
  return report;
}

/**
 * En slumpad genomspelning till slutet. Slumpen injiceras, så samma frö ger samma väg.
 * Används för att pröva bedömningsregler på många fullständiga vägar.
 */
export function randomWalk(
  course: Course,
  rand: () => number,
  opts: { start?: Game; stopAt?: (sceneId: string) => boolean; maxSteps?: number } = {},
): Game {
  let g = opts.start ?? newGame(course);
  const max = opts.maxSteps ?? 200;
  for (let i = 0; i < max && !g.state.finished; i++) {
    const s = g.state;
    if (i > 0 && opts.stopAt?.(s.scene)) break;
    const pick = <T>(xs: T[]): T => xs[Math.floor(rand() * xs.length)]!;
    const choices = availableChoices(course, s).filter(
      (x) => !/^(om|utforska|hoppa|ateruppta|fortsatt|valj)-|^pausa$/.test(x.id),
    );
    const comps = availableCompose(course, s);
    const total = choices.length + comps.length;
    if (total === 0) throw new EngineError("UNAVAILABLE", `Återvändsgränd i ${s.scene}.`);
    const k = Math.floor(rand() * total);
    if (k < choices.length) {
      g = step(course, g, { kind: "choose", seq: s.seq, choice: choices[k]!.id });
    } else {
      const comp = comps[k - choices.length]!;
      const c = ctx(course, s);
      const picks: Record<string, string> = {};
      for (const sl of comp.slots) picks[sl.id] = pick(sl.options.filter((o) => !o.when || o.when(c))).id;
      g = step(course, g, { kind: "choose", seq: s.seq, choice: comp.id, picks });
    }
  }
  return g;
}

/** Enkel deterministisk slump (mulberry32) för tester och författarverktyg. */
export function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

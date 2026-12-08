// Tillståndet och hur en händelse ändrar det. Allt är deterministiskt: spelomgången återskapas genom att
// köra om händelseloggen mot samma innehållsversion. Det gör en provbedömning möjlig att återge i efterhand.
import { recommend } from "./assess.ts";
import { RULES_VERSION } from "./versions.ts";
import {
  PLAYER,
  type Choice,
  type Compose,
  type Course,
  type Ctx,
  type Effect,
  type GameEvent,
  type Outcome,
  type Quest,
  type Scene,
  type WorldState,
} from "./types.ts";

export type EngineErrorCode =
  "STALE" | "UNAVAILABLE" | "INVALID" | "FINISHED" | "NO_UNDO" | "NO_HINT" | "VERSION";

export class EngineError extends Error {
  constructor(
    readonly code: EngineErrorCode,
    message: string,
  ) {
    super(`${code}: ${message}`);
  }
}

/** Tillståndet och ögonblicksbilderna före varje val, så att ett omval i övning kan återställa läget. */
export interface Game {
  state: WorldState;
  stack: WorldState[];
}

function clone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v)) as T;
}

export function sceneOf(course: Course, id: string): Scene {
  const s = course.scenes[id];
  if (!s) throw new EngineError("INVALID", `Scenen ${id} finns inte.`);
  return s;
}

export function ctx(course: Course, s: WorldState): Ctx {
  const scene = course.scenes[s.scene];
  return {
    s,
    clock: s.clock,
    mode: scene?.mode ?? "ovning",
    flag: (k) => s.flags[k],
    is: (k) => Boolean(s.flags[k]),
    num: (k) => {
      const v = s.flags[k];
      return typeof v === "number" ? v : 0;
    },
    knows: (who, fact) => (s.known[who] ?? []).includes(fact),
    trust: (who) => s.trust[who] ?? 0,
    promise: (id) => s.promises.find((p) => p.id === id),
    visited: (id) => s.visited.includes(id),
    time: (min) => course.clockLabel(min ?? s.clock),
  };
}

function learn(s: WorldState, who: string[], fact: string): void {
  for (const w of who) {
    const list = (s.known[w] ??= []);
    if (!list.includes(fact)) {
      list.push(fact);
      if (w === PLAYER) s.factScene[fact] = s.scene;
    }
  }
}

function applyEffect(s: WorldState, e: Effect): void {
  switch (e.t) {
    case "set":
      s.flags[e.k] = e.v;
      return;
    case "add": {
      const v = s.flags[e.k];
      s.flags[e.k] = (typeof v === "number" ? v : 0) + e.d;
      return;
    }
    case "learn":
      learn(s, e.who, e.fact);
      return;
    case "promise":
      // Samma löfte kan inte ges två gånger. Ett omladdat val skapar alltså inte två åtaganden.
      if (s.promises.some((p) => p.id === e.id)) return;
      s.promises.push({ id: e.id, to: e.to, what: e.what, due: e.due, made: s.clock, status: "open" });
      learn(s, [PLAYER, ...e.to], `lofte:${e.id}`);
      s.log.push({ seq: s.seq, clock: s.clock, scene: s.scene, kind: "lofte", text: `Du lovade: ${e.what}` });
      return;
    case "keep": {
      const p = s.promises.find((x) => x.id === e.id);
      if (p && p.status === "open") {
        p.status = "kept";
        learn(s, [PLAYER, ...p.to], `hallet:${e.id}`);
      }
      return;
    }
    case "trust":
      s.trust[e.who] = (s.trust[e.who] ?? 0) + e.d;
      return;
    case "schedule":
      if (!s.scheduled.some((x) => x.id === e.id))
        s.scheduled.push({ id: e.id, at: e.at, set: e.set, done: false });
      return;
    case "log":
      s.log.push({ seq: s.seq, clock: s.clock, scene: s.scene, kind: "folj", text: e.text });
      return;
  }
}

/** Löften som passerat sin tid förfaller, och fördröjda följder som nått sin tid inträffar. */
function settle(course: Course, s: WorldState): void {
  for (const p of s.promises) {
    if (p.status === "open" && s.clock > p.due) {
      p.status = "broken";
      s.flags[`brutet:${p.id}`] = true;
      learn(s, [PLAYER, ...p.to], `brutet:${p.id}`);
      s.log.push({
        seq: s.seq,
        clock: p.due,
        scene: s.scene,
        kind: "folj",
        text: `Löftet förföll ${course.clockLabel(p.due)}: ${p.what}`,
      });
    }
  }
  for (const x of s.scheduled) {
    if (!x.done && s.clock >= x.at) {
      x.done = true;
      s.flags[x.set] = true;
    }
  }
}

function enter(course: Course, s: WorldState, id: string): void {
  const scene = sceneOf(course, id);
  s.scene = id;
  if (scene.setClock !== undefined && (scene.freshCase || scene.setClock > s.clock)) s.clock = scene.setClock;
  if (!s.visited.includes(id)) s.visited.push(id);
  settle(course, s);
  for (const e of scene.onEnter?.(ctx(course, s)) ?? []) applyEffect(s, e);
  if (scene.end) s.finished = true;
}

export function newGame(course: Course): Game {
  const s: WorldState = {
    course: course.id,
    version: course.version,
    scene: course.startScene,
    clock: course.startClock,
    flags: {},
    known: {},
    trust: {},
    promises: [],
    scheduled: [],
    observations: [],
    log: [],
    supported: [],
    visited: [],
    factScene: {},
    opened: [],
    retries: 0,
    seq: 0,
    finished: false,
  };
  enter(course, s, course.startScene);
  return { state: s, stack: [] };
}

/** Sidouppdrag som går att ta nu: villkoret uppfyllt och uppdraget inte påbörjat. */
export function openQuests(course: Course, s: WorldState): Quest[] {
  const c = ctx(course, s);
  return (course.quests ?? []).filter((q) => !s.visited.includes(q.scene) && q.when(c));
}

/** Valen vid en knutpunkt byggs av anpassningen. Sidouppdrag kommer efter förslagen och är frivilliga. */
function knotChoices(course: Course, s: WorldState): Choice[] {
  const recs = recommend(course, s);
  const main: Choice[] =
    recs.length === 0
      ? [
          {
            id: "avsluta",
            label: "Avsluta och se din profil",
            resolve: () => ({ next: course.finalScene, log: "Du avslutade omgången." }),
          },
        ]
      : recs.map((r) => ({
          id: r.offer.id,
          label: r.offer.label,
          detail: r.why,
          resolve: () => ({ next: r.offer.scene, log: `Du valde: ${r.offer.label}.` }),
        }));
  const side: Choice[] = openQuests(course, s).map((q) => ({
    id: `sq-${q.id}`,
    label: `Sidouppdrag: ${q.label}`,
    detail: q.why,
    resolve: () => ({ next: q.scene, log: `Du tog sidouppdraget: ${q.label}.` }),
  }));
  return [...main, ...side];
}

export function availableChoices(course: Course, s: WorldState): Choice[] {
  const scene = sceneOf(course, s.scene);
  if (scene.knot) return knotChoices(course, s);
  const c = ctx(course, s);
  return (scene.choices ?? []).filter((ch) => !ch.when || ch.when(c));
}

export function availableCompose(course: Course, s: WorldState): Compose[] {
  const scene = sceneOf(course, s.scene);
  const c = ctx(course, s);
  return (scene.compose ?? []).filter((x) => !x.when || x.when(c));
}

/** Kontrollerar att varje fack har ett tillåtet val. Returnerar felbeskrivning eller null. */
export function invalidPicks(
  course: Course,
  s: WorldState,
  comp: Compose,
  picks: Record<string, string>,
): string | null {
  const c = ctx(course, s);
  for (const slot of comp.slots) {
    const pick = picks[slot.id];
    const opt = slot.options.find((o) => o.id === pick);
    if (!opt || (opt.when && !opt.when(c))) return `Välj något för ”${slot.label}”.`;
  }
  return null;
}

function applyOutcome(course: Course, s: WorldState, out: Outcome, reflection: string | undefined): void {
  const scene = sceneOf(course, s.scene);
  const basis = [...(s.known[PLAYER] ?? [])];
  const supported = s.supported.includes(scene.id);
  // Bedömningen läses före följderna: den bygger på vad spelaren kunde veta när beslutet fattades.
  for (const o of out.observe ?? []) {
    s.observations.push({
      ...o,
      seq: s.seq,
      scene: scene.id,
      case: scene.case,
      mode: scene.mode,
      supported,
      basis,
      clock: s.clock,
      rules: RULES_VERSION,
    });
  }
  if (out.log) s.log.push({ seq: s.seq, clock: s.clock, scene: scene.id, kind: "val", text: out.log, basis });
  if (reflection && reflection.trim()) s.flags[`reflektion:${scene.id}`] = reflection.trim().slice(0, 2000);
  for (const e of out.effects ?? []) applyEffect(s, e);
  s.clock += out.minutes ?? 0;
  settle(course, s);
  enter(course, s, out.next);
}

/** Tillämpar en händelse. Kastar EngineError om den inte är tillåten; då är tillståndet oförändrat. */
export function step(course: Course, game: Game, ev: GameEvent): Game {
  if (game.state.version !== course.version)
    throw new EngineError("VERSION", "Spelomgången startades med en annan innehållsversion.");
  if (ev.seq !== game.state.seq)
    throw new EngineError("STALE", `Väntade händelse ${game.state.seq}, fick ${ev.seq}.`);

  if (ev.kind === "undo") {
    const prev = game.stack[game.stack.length - 1];
    if (!prev) throw new EngineError("NO_UNDO", "Det finns inget val att göra om.");
    // I ett prov ligger valen fast, också det första: ett prov går inte att lämna genom ett omval.
    if (sceneOf(course, prev.scene).mode !== "ovning" || sceneOf(course, game.state.scene).mode !== "ovning")
      throw new EngineError("NO_UNDO", "I ett prov ligger valen fast.");
    const s = clone(prev);
    s.seq = game.state.seq + 1;
    // Det spelaren läst och hur många omval som gjorts följer med: omvalet ändrar valet, inte historiken.
    s.opened = [...game.state.opened];
    s.retries = game.state.retries + 1;
    if (!s.supported.includes(s.scene)) s.supported.push(s.scene);
    s.log.push({
      seq: s.seq,
      clock: s.clock,
      scene: s.scene,
      kind: "folj",
      text: "Du gjorde om valet i övningsläget.",
    });
    return { state: s, stack: game.stack.slice(0, -1) };
  }

  const s = clone(game.state);
  const scene = sceneOf(course, s.scene);
  // Kort går att läsa också när omgången är slut, t.ex. från återblicken.
  if (ev.kind === "read") {
    if (!course.cards?.[ev.card]) throw new EngineError("INVALID", `Kortet ${ev.card} finns inte.`);
    if (!s.opened.includes(ev.card)) s.opened.push(ev.card);
    s.seq += 1;
    return { state: s, stack: game.stack };
  }

  if (s.finished) throw new EngineError("FINISHED", "Omgången är avslutad.");

  if (ev.kind === "hint") {
    if (scene.mode !== "ovning" || !scene.hint)
      throw new EngineError("NO_HINT", "Det finns ingen ledtråd här.");
    if (!s.supported.includes(scene.id)) s.supported.push(scene.id);
    s.seq += 1;
    return { state: s, stack: game.stack };
  }

  const before = clone(game.state);
  const c = ctx(course, s);
  const choice = availableChoices(course, s).find((x) => x.id === ev.choice);
  let out: Outcome;
  if (choice) {
    out = choice.resolve(c);
  } else {
    const comp = availableCompose(course, s).find((x) => x.id === ev.choice);
    if (!comp) throw new EngineError("UNAVAILABLE", `Valet ${ev.choice} finns inte här.`);
    const picks = ev.picks ?? {};
    const bad = invalidPicks(course, s, comp, picks);
    if (bad) throw new EngineError("INVALID", bad);
    out = comp.resolve(c, picks);
    if (out.minutes === undefined) out = { ...out, minutes: comp.minutes };
  }
  if (choice && out.minutes === undefined) out = { ...out, minutes: choice.minutes };
  applyOutcome(course, s, out, ev.kind === "choose" ? ev.reflection : undefined);
  s.seq += 1;
  return { state: s, stack: [...game.stack, before] };
}

/** Återskapar spelomgången från händelseloggen. */
export function replay(course: Course, events: GameEvent[]): Game {
  let g = newGame(course);
  for (const ev of events) g = step(course, g, ev);
  return g;
}

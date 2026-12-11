// Spelserverns logik utan databas: granska en händelse, spela om loggen och ta fram bedömarunderlaget.
// Samma motor och samma innehåll som i webbläsaren. Testas med deno test.
import {
  diplomas,
  EngineError,
  medals,
  poang,
  replay,
  sceneOf,
  step,
  summarize,
  type Course,
  type DiagnosSvar,
  type Game,
  type GameEvent,
} from "@ledarskapsspelet/engine";

const ID = /^[a-z0-9_.\-]{1,64}$/i;

/** Tar bara med fält som motorn känner till, med rimliga längder. Returnerar null om händelsen är ogiltig. */
/** Går hela händelseloggen att spela om med det innehåll som gäller nu? */
export function kanFlyttas(course: Course, events: GameEvent[]): boolean {
  try {
    replay(course, events);
    return true;
  } catch {
    return false;
  }
}

/** Startprovets svar: bara heltal inom gränserna och kända fält. Motorn prövar sedan att svaren hänger ihop. */
function sanitizeDiagnos(raw: unknown): DiagnosSvar | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const d = raw as Record<string, unknown>;
  const heltal = (x: unknown, max: number) =>
    typeof x === "number" && Number.isInteger(x) && x >= 0 && x <= max;
  if (!Array.isArray(d.kanner) || d.kanner.length > 20 || !d.kanner.every((x) => heltal(x, 4))) return null;
  if (!Array.isArray(d.svar) || d.svar.length > 10) return null;
  const svar: DiagnosSvar["svar"] = [];
  for (const x of d.svar as unknown[]) {
    if (!x || typeof x !== "object") return null;
    const r = x as Record<string, unknown>;
    if (typeof r.fraga !== "string" || !ID.test(r.fraga)) return null;
    if (!Array.isArray(r.poang) || r.poang.length > 6 || !r.poang.every((p) => heltal(p, 10))) return null;
    if (!heltal(r.sakerhet, 100)) return null;
    svar.push({ fraga: r.fraga, poang: r.poang as number[], sakerhet: r.sakerhet as number });
  }
  const arena = d.arena ?? null;
  if (arena !== null && (typeof arena !== "string" || !/^[a-z]{1,20}$/.test(arena))) return null;
  return { kanner: d.kanner as number[], svar, arena };
}

export function sanitize(raw: unknown): GameEvent | null {
  if (!raw || typeof raw !== "object") return null;
  const e = raw as Record<string, unknown>;
  if (typeof e.seq !== "number" || !Number.isInteger(e.seq) || e.seq < 0 || e.seq > 10_000) return null;
  if (e.kind === "hint" || e.kind === "undo") return { kind: e.kind, seq: e.seq };
  if (e.kind === "utmaning")
    return typeof e.pa === "boolean" ? { kind: "utmaning", seq: e.seq, pa: e.pa } : null;
  if (e.kind === "verksamhet")
    return e.arena === null || (typeof e.arena === "string" && /^[a-z]{1,20}$/.test(e.arena))
      ? { kind: "verksamhet", seq: e.seq, arena: e.arena }
      : null;
  if (e.kind === "start") {
    if (e.seq !== 0 || typeof e.scene !== "string" || !ID.test(e.scene)) return null;
    if (e.diagnos === undefined) return { kind: "start", seq: 0, scene: e.scene };
    const d = sanitizeDiagnos(e.diagnos);
    return d ? { kind: "start", seq: 0, scene: e.scene, diagnos: d } : null;
  }
  if (e.kind === "efterarbete") {
    if (typeof e.case !== "string" || !ID.test(e.case)) return null;
    const out: Record<string, unknown> = { kind: "efterarbete", seq: e.seq, case: e.case };
    for (const k of ["bad", "antog", "foljupp", "prova"] as const) {
      const v = e[k];
      if (v === undefined) continue;
      if (typeof v !== "string") return null;
      const r = v.trim().slice(0, 1000);
      if (r) out[k] = r;
    }
    return out as GameEvent;
  }
  if (e.kind === "experiment") {
    if (typeof e.id !== "string" || !ID.test(e.id)) return null;
    const out: Record<string, unknown> = { kind: "experiment", seq: e.seq, id: e.id };
    if (e.steg !== undefined) {
      if (!Array.isArray(e.steg) || e.steg.length > 5 || e.steg.some((x) => typeof x !== "boolean"))
        return null;
      out.steg = e.steg;
    }
    if (e.reflektion !== undefined) {
      if (typeof e.reflektion !== "string") return null;
      const r = e.reflektion.trim().slice(0, 1000);
      if (r) out.reflektion = r;
    }
    if (e.klar !== undefined) {
      if (typeof e.klar !== "boolean") return null;
      out.klar = e.klar;
    }
    return out as GameEvent;
  }
  if (e.kind === "ledarsyfte") {
    const out: Record<string, unknown> = { kind: "ledarsyfte", seq: e.seq };
    for (const k of ["vara", "driver", "utveckla", "hur"] as const) {
      const v = e[k];
      if (v === undefined) continue;
      if (typeof v !== "string") return null;
      const r = v.trim().slice(0, 1000);
      if (r) out[k] = r;
    }
    return Object.keys(out).length > 2 ? (out as GameEvent) : null;
  }
  if (e.kind === "read")
    return typeof e.card === "string" && ID.test(e.card) ? { kind: "read", seq: e.seq, card: e.card } : null;
  if (e.kind !== "choose" || typeof e.choice !== "string" || !ID.test(e.choice)) return null;
  const out: GameEvent = { kind: "choose", seq: e.seq, choice: e.choice };
  if (e.picks !== undefined) {
    if (!e.picks || typeof e.picks !== "object" || Array.isArray(e.picks)) return null;
    const entries = Object.entries(e.picks as Record<string, unknown>);
    if (entries.length > 10) return null;
    const picks: Record<string, string> = {};
    for (const [k, v] of entries) {
      if (!ID.test(k) || typeof v !== "string" || !ID.test(v)) return null;
      picks[k] = v;
    }
    out.picks = picks;
  }
  if (e.reflection !== undefined) {
    if (typeof e.reflection !== "string") return null;
    const r = e.reflection.trim().slice(0, 2000);
    if (r) out.reflection = r;
  }
  if (e.sakerhet !== undefined) {
    if (typeof e.sakerhet !== "number" || !Number.isFinite(e.sakerhet) || e.sakerhet < 0 || e.sakerhet > 100)
      return null;
    out.sakerhet = Math.round(e.sakerhet);
  }
  if (e.betyg !== undefined) {
    if (!e.betyg || typeof e.betyg !== "object" || Array.isArray(e.betyg)) return null;
    const entries = Object.entries(e.betyg as Record<string, unknown>);
    if (entries.length === 0 || entries.length > 12) return null;
    const betyg: Record<string, number> = {};
    for (const [k, v] of entries) {
      if (!ID.test(k) || typeof v !== "number" || !Number.isInteger(v) || v < 1 || v > 5) return null;
      betyg[k] = v;
    }
    out.betyg = betyg;
  }
  return out;
}

export type StepResult =
  | {
      ok: true;
      next: Game;
      finished: boolean;
      summary: Record<string, unknown> | null;
      item: RatingItem | null;
      /** Händelsen gjorde ett fall klart. Då sparar servern poängen, som gruppmålet räknar med. */
      klartFall: boolean;
      /** Valet räknas in i "Så valde andra": första försöket i fallet, inte i ett utforskande omspel. */
      val: { scene: string; choice: string } | null;
    }
  | { ok: false; code: "CONFLICT" | "DENIED" | "VERSION"; detail: string };

export interface RatingItem {
  scene_id: string;
  scene_title: string;
  case_id: string;
  clock: string;
  knew: string[];
  action: string;
  reflection: string;
  criteria: { key: string; label: string; lookFor: string }[];
  engine_levels: Record<string, string>;
}

/** Spelar om loggen och prövar den nya händelsen. Ändrar ingenting; anroparen sparar. */
export function tryStep(course: Course, events: GameEvent[], ev: GameEvent): StepResult {
  let game: Game;
  try {
    game = replay(course, events);
  } catch (e) {
    if (e instanceof EngineError && e.code === "VERSION")
      return { ok: false, code: "VERSION", detail: "Omgången hör till en annan innehållsversion." };
    throw e;
  }
  let next: Game;
  try {
    next = step(course, game, ev);
  } catch (e) {
    if (e instanceof EngineError) {
      if (e.code === "STALE")
        return { ok: false, code: "CONFLICT", detail: "Omgången har ändrats. Ladda om." };
      return { ok: false, code: "DENIED", detail: e.message.replace(/^[A-Z_]+: /, "") };
    }
    throw e;
  }
  const finished = next.state.finished;
  return {
    ok: true,
    next,
    finished,
    summary: finished ? profileSummary(course, next) : null,
    item: ev.kind === "choose" ? ratingItem(course, game, next, ev) : null,
    val: valForStatistik(course, game, ev),
    klartFall: (next.state.klara ?? []).length > (game.state.klara ?? []).length,
  };
}

/**
 * Valet som räknas in i fördelningen för "Så valde andra", eller null. Bara val i en scen med flera
 * alternativ, i första försöket i fallet och utanför utforskande omspel. Databasen behåller spelarens första
 * val i scenen.
 */
export function valForStatistik(
  course: Course,
  game: Game,
  ev: GameEvent,
): { scene: string; choice: string } | null {
  if (ev.kind !== "choose") return null;
  const s = game.state;
  const scene = course.scenes[s.scene];
  if (!scene || scene.knot || scene.case === "knut" || (scene.choices?.length ?? 0) < 2) return null;
  if (!scene.choices?.some((c) => c.id === ev.choice)) return null;
  if (s.utforskar || (s.attempts[scene.case] ?? 1) !== 1) return null;
  return { scene: scene.id, choice: ev.choice };
}

/** Läge per kriterium när omgången avslutas. Inga fritextsvar. */
export function profileSummary(course: Course, game: Game): Record<string, unknown> {
  const out: Record<string, unknown> = { rules: game.state.observations[0]?.rules ?? null };
  for (const s of summarize(course, game.state)) {
    out[s.skill.id] = {
      status: s.status,
      crits: Object.fromEntries(s.crits.map((c) => [c.crit.id, { status: c.status, cases: c.cases }])),
    };
  }
  return out;
}

/** Underlag för två mänskliga bedömare, för de val som gav observationer. */
export function ratingItem(
  course: Course,
  before: Game,
  after: Game,
  ev: GameEvent & { kind: "choose" },
): RatingItem | null {
  // En utforskad väg räknas inte och bedöms därför inte heller av människor.
  if (before.state.utforskar || after.state.utforskar) return null;
  const obs = after.state.observations.filter((o) => o.seq === ev.seq);
  if (obs.length === 0) return null;
  const scene = sceneOf(course, before.state.scene);
  const entry = after.state.log.find((l) => l.seq === ev.seq && l.kind === "val");
  const keys = [...new Set(obs.map((o) => `${o.skill}.${o.crit}`))];
  const crit = (key: string) => {
    const [skill, id] = key.split(".");
    return course.skills[skill!]?.criteria.find((c) => c.id === id);
  };
  // Motorns läge per kriterium i valet: det svagaste, som i profilen.
  const rank = { ej: 0, delvis: 1, visat: 2 } as const;
  const engine: Record<string, string> = {};
  for (const o of obs) {
    const k = `${o.skill}.${o.crit}`;
    const prev = engine[k] as keyof typeof rank | undefined;
    if (!prev || rank[o.level] < rank[prev]) engine[k] = o.level;
  }
  return {
    scene_id: scene.id,
    scene_title: scene.title,
    case_id: scene.case,
    clock: course.clockLabel(before.state.clock),
    knew: (obs[0]?.basis ?? []).map((f) => course.facts[f]).filter((x): x is string => Boolean(x)),
    action: entry?.text ?? ev.choice,
    reflection: ev.reflection ?? "",
    criteria: keys.map((key) => ({ key, label: crit(key)?.label ?? key, lookFor: crit(key)?.lookFor ?? "" })),
    engine_levels: engine,
  };
}

/** Poängen som sparas i profilen: det topplistan och gruppmålet behöver. */
export interface SparadPoang {
  val: number;
  engagemang: number;
  total: number;
  utveckling: number | null;
  fall: number;
  klara: number;
  /** Medaljer och klara diplom, för gruppens flöde. Räknas här ur loggen, aldrig av klienten. */
  medaljer: number;
  diplom: number;
}

/** Poängen ur ett tillstånd som servern själv spelat fram. */
export function poangForState(course: Course, s: Game["state"]): SparadPoang {
  const p = poang(course, s);
  return {
    val: p.val,
    engagemang: p.engagemang,
    total: p.total,
    utveckling: p.utveckling,
    fall: p.fall,
    klara: (s.klara ?? []).length,
    medaljer: medals(course, s).length,
    diplom: diplomas(course, s).filter((d) => d.status === "klart").length,
  };
}

/** Poängen ur spelarens egen logg, räknade av servern. Null om loggen inte går att spela om. */
export function poangForLogg(course: Course, events: GameEvent[]): SparadPoang | null {
  try {
    return poangForState(course, replay(course, events).state);
  } catch {
    return null;
  }
}

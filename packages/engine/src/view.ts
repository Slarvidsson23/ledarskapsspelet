// Vad spelaren ser. Räknas fram ur tillståndet, både i webbläsaren och på servern.
import { availableChoices, availableCompose, ctx, sceneOf, type Game } from "./state.ts";
import { SVARIGHET_TEXT } from "./assess.ts";
import { PLAYER, type Svarighet, type Course, type Mode, type Observation, type Paragraph } from "./types.ts";

export interface SceneView {
  seq: number;
  finished: boolean;
  mode: Mode;
  sceneId: string;
  caseId: string;
  title: string;
  /** Scenen visas ur den här personens ögon. */
  perspective?: string;
  /** Försöket i fallet, från 1. */
  attempt: number;
  /** Svårigheten i fallet och varför. */
  svarighet: Svarighet;
  svarighetText: string;
  clock: string;
  paragraphs: (Paragraph & { name?: string })[];
  choices: { id: string; label: string; detail?: string; minutes?: number }[];
  compose: {
    id: string;
    label: string;
    detail?: string;
    minutes?: number;
    slots: { id: string; label: string; options: { id: string; label: string }[] }[];
  }[];
  hintAvailable: boolean;
  /** Visas först när spelaren bett om den. */
  hint?: string;
  reflect?: string;
  canUndo: boolean;
  knot: boolean;
  promises: { id: string; what: string; due: string; to: string; overdueSoon: boolean }[];
}

/** FNV-1a. Stabil över körningar och plattformar. */
function hash(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h;
}

/**
 * Alternativen visas i en ordning som bestäms av en hash, inte av författaren. Annars hamnar det bästa svaret
 * lätt först och avslöjar sig. Ordningen är densamma varje gång, så att en omladdning inte flyttar om något.
 */
function shuffle<T extends { id: string }>(xs: T[], salt: string): T[] {
  return [...xs].sort((a, b) => hash(`${salt}/${a.id}`) - hash(`${salt}/${b.id}`));
}

export function view(course: Course, game: Game): SceneView {
  const s = game.state;
  const scene = sceneOf(course, s.scene);
  const c = ctx(course, s);
  const name = (id: string) => course.characters[id]?.name ?? id;
  const prev = game.stack[game.stack.length - 1];
  return {
    seq: s.seq,
    finished: s.finished,
    mode: scene.mode,
    sceneId: scene.id,
    caseId: scene.case,
    title: scene.title,
    perspective: scene.perspective ? name(scene.perspective) : undefined,
    attempt: s.attempts[scene.case] ?? 1,
    svarighet: c.svarighet(),
    svarighetText: SVARIGHET_TEXT[c.svarighet()],
    clock: course.clockLabel(s.clock),
    paragraphs: scene.body(c).map((p) => (p.who ? { ...p, name: name(p.who) } : p)),
    choices: availableChoices(course, s).map(({ id, label, detail, minutes }) => ({
      id,
      label,
      detail,
      minutes,
    })),
    compose: availableCompose(course, s).map((x) => ({
      id: x.id,
      label: x.label,
      detail: x.detail,
      minutes: x.minutes,
      slots: x.slots.map((sl) => ({
        id: sl.id,
        label: sl.label,
        options: shuffle(
          sl.options.filter((o) => !o.when || o.when(c)).map(({ id, label }) => ({ id, label })),
          `${x.id}/${sl.id}`,
        ),
      })),
    })),
    hintAvailable: scene.mode === "ovning" && Boolean(scene.hint),
    hint: s.supported.includes(scene.id) ? scene.hint : undefined,
    reflect: scene.reflect,
    canUndo: Boolean(
      prev && sceneOf(course, prev.scene).mode === "ovning" && scene.mode === "ovning" && !s.finished,
    ),
    knot: Boolean(scene.knot),
    promises: s.promises
      .filter((p) => p.status === "open")
      .map((p) => ({
        id: p.id,
        what: p.what,
        due: course.clockLabel(p.due),
        to: p.to.map(name).join(", "),
        overdueSoon: p.due - s.clock <= 10,
      })),
  };
}

/** Förhandsvisning av ett meddelande som spelaren sätter ihop. */
export function preview(
  course: Course,
  game: Game,
  composeId: string,
  picks: Record<string, string>,
): string {
  const comp = availableCompose(course, game.state).find((x) => x.id === composeId);
  return comp ? comp.preview(ctx(course, game.state), picks) : "";
}

export interface RetroEntry {
  /** Händelsens nummer. För ett val: nyckeln till minnet. */
  seq: number;
  clock: string;
  scene: string;
  sceneTitle: string;
  kind: "val" | "folj" | "lofte";
  text: string;
  knew: string[];
  feedback: Observation[];
}

/**
 * Återblicken: vad du visste vid varje beslut, vad du gjorde och vad som följde. Bedömningen visas vid
 * valet den gäller, så att spelaren ser att den bygger på läget då och inte på utfallet.
 */
export function retrospect(course: Course, game: Game, caseId?: string): RetroEntry[] {
  const s = game.state;
  return s.log
    .filter((e) => !caseId || course.scenes[e.scene]?.case === caseId)
    .map((e) => ({
      seq: e.seq,
      clock: course.clockLabel(e.clock),
      scene: e.scene,
      sceneTitle: course.scenes[e.scene]?.title ?? e.scene,
      kind: e.kind,
      text: e.text,
      knew:
        e.kind === "val"
          ? (e.basis ?? [])
              // Bara det spelaren fick veta i samma fall: tidigare fall har sina egna rader i återblicken.
              .filter((f) => course.scenes[s.factScene[f] ?? ""]?.case === course.scenes[e.scene]?.case)
              .map((f) => course.facts[f])
              .filter((x): x is string => Boolean(x))
          : [],
      feedback: e.kind === "val" ? s.observations.filter((o) => o.seq === e.seq) : [],
    }));
}

/**
 * Vad en karaktär vet, i läsbar form. Med caseId bara det spelaren fick veta i det fallet, så att ett nytt fall
 * inte visar kunskap från en annan berättelse. Tidigare kunskap finns kvar i återblicken.
 */
export function knownBy(course: Course, game: Game, who: string = PLAYER, caseId?: string): string[] {
  const s = game.state;
  return (s.known[who] ?? [])
    .filter((f) => !caseId || who !== PLAYER || course.scenes[s.factScene[f] ?? ""]?.case === caseId)
    .map((f) => course.facts[f] ?? f);
}

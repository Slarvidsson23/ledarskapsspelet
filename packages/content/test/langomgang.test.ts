// En lång omgång: hundratals val över många fall. Spelservern spelar om hela loggen vid varje val, inom en
// tidsgräns, och klienten gör samma sak vid varje omladdning. Ett val får därför inte bli dyrare ju längre
// spelaren kommit, och ett omspelat läge ska vara detsamma som det spelaren byggt upp val för val.
import { describe, expect, it } from "vitest";
import { type Game, type GameEvent, newGame, replay, seeded, step, view } from "@ledarskapsspelet/engine";
import { course } from "../src/index.ts";

function langOmgang(antal: number, fro: number): { g: Game; events: GameEvent[] } {
  let g = newGame(course);
  const slump = seeded(fro);
  const events: GameEvent[] = [];
  while (events.length < antal) {
    const v = view(course, g);
    const komp = v.compose?.[0];
    if (komp) {
      const ev = {
        kind: "choose",
        seq: g.state.seq,
        choice: komp.id,
        picks: Object.fromEntries(komp.slots.map((s) => [s.id, s.options[0]!.id])),
      } as GameEvent;
      g = step(course, g, ev);
      events.push(ev);
      continue;
    }
    const val = v.choices.filter((c) => c.id !== "pausa" && c.id !== "avsluta");
    if (val.length === 0) break;
    const ev = {
      kind: "choose",
      seq: g.state.seq,
      choice: val[Math.floor(slump() * val.length)]!.id,
    } as GameEvent;
    g = step(course, g, ev);
    events.push(ev);
  }
  return { g, events };
}

describe("en lång omgång", () => {
  const { g, events } = langOmgang(900, 7);

  it("når långt: hundratals val över många fall", () => {
    expect(events.length).toBe(900);
    expect(new Set(g.state.visited.map((s) => course.scenes[s]?.case)).size).toBeGreaterThan(30);
  });

  it("omspelad logg ger samma läge som val för val", () => {
    expect(replay(course, events).state).toEqual(g.state);
  });

  it("ett val kostar ungefär lika mycket i slutet som i början", () => {
    const tid = (fran: number, till: number) => {
      let h = replay(course, events.slice(0, fran));
      const t = performance.now();
      for (const ev of events.slice(fran, till)) h = step(course, h, ev);
      return performance.now() - t;
    };
    const borjan = tid(0, 100);
    const slutet = tid(800, 900);
    // Med kopior av hela historiken blev de sista hundra valen över tjugo gånger dyrare än de första.
    expect(slutet).toBeLessThan(Math.max(borjan * 5, 150));
  });
});

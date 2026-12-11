// Upplevelsen från spelarens håll: man får bara förslag om personer man mött, och den som valt en verksamhet
// fortsätter i den.
import { describe, expect, it } from "vitest";
import { caseArena, openQuests, recommend, replay, view, type GameEvent } from "@ledarskapsspelet/engine";
import { course } from "../src/index.ts";

function genomIngangen(scene: string, arena: string) {
  const ev: GameEvent[] = [
    { kind: "start", seq: 0, scene },
    { kind: "verksamhet", seq: 1, arena },
  ];
  let g = replay(course, ev);
  for (let i = 0; i < 30; i++) {
    const v = view(course, g);
    if (v.knot || v.finished) break;
    const c = v.choices.find((x) => x.id !== "pausa");
    if (!c) break;
    ev.push({ kind: "choose", seq: g.state.seq, choice: c.id });
    g = replay(course, ev);
  }
  return g;
}

describe("personer man mött", () => {
  it("de som talar i en scen räknas som mötta, och ingen annan", () => {
    const g = genomIngangen("A1.start", "offentlig");
    expect(g.state.mott?.length).toBeGreaterThan(0);
    for (const who of g.state.mott ?? []) expect(course.characters[who]).toBeDefined();
    expect(g.state.mott).not.toContain("erik");
  });

  it("sidouppdrag med en person erbjuds inte innan man mött personen", () => {
    const g = genomIngangen("A1.start", "offentlig");
    const mott = g.state.mott ?? [];
    for (const q of openQuests(course, g.state)) expect(mott).toContain(q.who);
    expect(openQuests(course, g.state).some((q) => q.who === "erik")).toBe(false);
    expect(view(course, g).choices.some((c) => c.label.includes("Kaffe med Erik"))).toBe(false);
  });
});

describe("den valda verksamheten", () => {
  it.each([
    ["A1.start", "offentlig"],
    ["A7.start", "naringsliv"],
    ["A8.start", "forening"],
    ["A9.start", "idrott"],
  ])("efter ingången %s kommer förslag i %s först", (scene, arena) => {
    const g = genomIngangen(scene, arena);
    const rek = recommend(course, g.state);
    const iArenan = rek.filter((r) => caseArena(course, course.scenes[r.offer.scene]?.case ?? "") === arena);
    if (iArenan.length > 0)
      expect(caseArena(course, course.scenes[rek[0]!.offer.scene]?.case ?? "")).toBe(arena);
  });
});

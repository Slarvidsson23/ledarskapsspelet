// Katalogen ska gå att förstå utan att spela: varje fall en gång, och för varje fall var det står och vad som
// öppnar det.
import { describe, expect, it } from "vitest";
import { newGame } from "@ledarskapsspelet/engine";
import { course } from "@ledarskapsspelet/content";
import { rader, tillstand } from "./Kurser.tsx";

describe("katalogen", () => {
  it("varje fall har en rad, också när det erbjuds på två sätt", () => {
    const r = rader();
    expect(new Set(r.map((x) => x.caseId)).size).toBe(r.length);
    const p3 = r.find((x) => x.title === "Frågan som aldrig kom upp")!;
    expect(p3.andraId?.length).toBeGreaterThan(0);
  });

  it("varje rad säger var fallet står, och ett fall som inte går att starta säger varför", () => {
    const g = newGame(course);
    const s = structuredClone(g.state);
    s.scene = "knut";
    s.visited.push(course.startScene, "knut");
    const game = { state: s, stack: [] };
    for (const r of rader()) {
      const t = tillstand(game, r);
      expect(t.text).toBeTruthy();
      if (t.klass === "last" || t.klass === "vantar" || t.klass === "reserv") expect(t.varfor).toBeTruthy();
    }
    const prov = rader().find(
      (r) =>
        r.typ === "prov" && course.offers.some((o) => o.skill === r.skill && o.kind === "ovning" && !o.efter),
    )!;
    expect(tillstand(game, prov).varfor).toMatch(/^Redo efter övningen/);
  });

  it("ett fall som bygger på ett annat är låst tills det är spelat", () => {
    const g = newGame(course);
    const r = rader().find((x) => x.efter && x.typ === "perspektiv")!;
    expect(tillstand(g, r)).toMatchObject({ text: "Låst" });
    expect(tillstand(g, r).varfor).toMatch(/^Öppnas efter/);
  });
});

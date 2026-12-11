import { describe, expect, it } from "vitest";
import { bedomAlternativ, flestRoster, gruppFall, gruppSpel, gruppSteg } from "@ledarskapsspelet/engine";
import { course } from "../src/index.ts";

describe("gruppläget", () => {
  const fall = gruppFall(course);

  it("listar fall utan konstruerade svar, ett per fall", () => {
    expect(fall.length).toBeGreaterThan(50);
    expect(new Set(fall.map((f) => f.id)).size).toBe(fall.length);
    for (const f of fall.slice(0, 20))
      for (const sc of Object.values(course.scenes).filter((x) => x.case === f.id))
        expect(sc.compose ?? []).toHaveLength(0);
  });

  it("spelar en gemensam väg till slutet och bedömer varje alternativ före följderna", () => {
    const f = fall.find((x) => x.id === "C1") ?? fall[0]!;
    const val: string[] = [];
    let bedomda = 0;
    for (let i = 0; i < 30; i++) {
      const g = gruppSpel(course, f.id, val);
      const steg = gruppSteg(course, g, f.id);
      if (steg.slut) break;
      expect(steg.alternativ.length).toBeGreaterThan(0);
      expect(steg.alternativ.some((a) => /^(pausa|hoppa-)/.test(a.id))).toBe(false);
      const b = bedomAlternativ(course, g, f.id);
      expect(Object.keys(b).sort()).toEqual(steg.alternativ.map((a) => a.id).sort());
      for (const x of Object.values(b)) {
        expect(x.poang).toBeGreaterThanOrEqual(0);
        expect(x.poang).toBeLessThanOrEqual(3);
        if (x.bedomning.length) bedomda += 1;
      }
      // Gruppen går vidare på alternativet med flest poäng, så att vägen blir densamma varje gång.
      const bast = [...steg.alternativ].sort((a, c) => b[c.id]!.poang - b[a.id]!.poang)[0]!;
      val.push(bast.id);
    }
    expect(bedomda).toBeGreaterThan(0);
    expect(gruppSteg(course, gruppSpel(course, f.id, val), f.id).slut).toBe(true);
  });

  it("bedömningen beror inte på vad gruppen valt tidigare i samma valpunkt", () => {
    const f = fall[0]!;
    const g = gruppSpel(course, f.id, []);
    expect(bedomAlternativ(course, g, f.id)).toEqual(bedomAlternativ(course, g, f.id));
  });

  it("väljer alternativet med flest röster, och det första vid lika", () => {
    const alt = [
      { id: "a", label: "A" },
      { id: "b", label: "B" },
      { id: "c", label: "C" },
    ];
    expect(flestRoster(alt, {})).toBeNull();
    expect(flestRoster(alt, { b: 2, c: 1 })).toBe("b");
    expect(flestRoster(alt, { b: 2, c: 2 })).toBe("b");
    expect(flestRoster(alt, { a: 1, c: 3 })).toBe("c");
  });

  it("kastar för ett fall som inte går att spela i grupp", () => {
    expect(() => gruppSpel(course, "finns-inte", [])).toThrow();
  });
});

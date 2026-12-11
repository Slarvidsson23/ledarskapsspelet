// Formatet Bedöm varje alternativ: spelaren sätter ett värde på varje alternativ, bedömningen gäller hur väl
// ordningen stämmer, och berättelsen går vidare på det högst värderade.
import { describe, expect, it } from "vitest";
import { newGame, step, view, type Level } from "@ledarskapsspelet/engine";
import { course } from "../src/index.ts";

const scener = Object.values(course.scenes).filter((s) => s.rateAll);

const VARDE: Record<string, number> = { visat: 5, delvis: 3, ej: 1 };

describe("Bedöm varje alternativ", () => {
  it("finns i prov på steg C och D, och vyn säger det", () => {
    expect(scener.length).toBeGreaterThanOrEqual(7);
    for (const s of scener) {
      expect(s.mode).toBe("prov");
      expect(view(course, newGame(course, s.id)).bedomVarje).toBe(true);
    }
  });

  for (const s of scener)
    it(`${s.id}: rätt ordning ger visat, omvänd ordning ger ej, och berättelsen följer det högsta värdet`, () => {
      const g = newGame(course, s.id);
      const alt = view(course, g).choices.filter((x) => x.id !== "pausa");
      // Nivån per alternativ läses ur motorns egen bedömning, genom att välja varje alternativ på vanligt sätt.
      const niva: Record<string, Level> = {};
      for (const a of alt) {
        const efter = step(course, g, { kind: "choose", seq: g.state.seq, choice: a.id });
        niva[a.id] = efter.state.observations.at(-1)!.level;
      }
      const ordnad = [...alt].sort((a, b) => VARDE[niva[b.id]!]! - VARDE[niva[a.id]!]!);
      // Unika värden i rätt ordning: det bästa 5, sedan nedåt.
      const ratt = Object.fromEntries(ordnad.map((a, i) => [a.id, Math.max(1, 5 - i)]));
      const toppen = ordnad[0]!.id;
      const bra = step(course, g, { kind: "choose", seq: g.state.seq, choice: toppen, betyg: ratt });
      const nya = bra.state.observations.slice(g.state.observations.length);
      expect(nya.length).toBeGreaterThan(0);
      for (const o of nya) {
        expect(o.level).toBe("visat");
        expect(o.why.length).toBeGreaterThan(30);
      }
      expect(bra.state.log.at(-1)?.val).toBe(toppen);

      const omvand = Object.fromEntries(ordnad.map((a, i) => [a.id, Math.min(5, 1 + i)]));
      const sist = ordnad.at(-1)!.id;
      const dalig = step(course, g, { kind: "choose", seq: g.state.seq, choice: sist, betyg: omvand });
      for (const o of dalig.state.observations.slice(g.state.observations.length)) expect(o.level).toBe("ej");
    });

  it("kräver ett värde för varje alternativ, och valet ska vara bland de högst värderade", () => {
    const s = scener[0]!;
    const g = newGame(course, s.id);
    const alt = view(course, g).choices.filter((x) => x.id !== "pausa");
    const [a, b] = alt;
    const lika = Object.fromEntries(alt.map((x) => [x.id, 3]));
    expect(() =>
      step(course, g, { kind: "choose", seq: g.state.seq, choice: a!.id, betyg: lika }),
    ).not.toThrow();
    expect(() =>
      step(course, g, { kind: "choose", seq: g.state.seq, choice: a!.id, betyg: { [a!.id]: 5 } }),
    ).toThrow();
    const btopp = Object.fromEntries(alt.map((x) => [x.id, x.id === b!.id ? 5 : 2]));
    expect(() =>
      step(course, g, { kind: "choose", seq: g.state.seq, choice: a!.id, betyg: btopp }),
    ).toThrow();
  });
});

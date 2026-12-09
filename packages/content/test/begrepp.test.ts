import { describe, expect, it } from "vitest";
import { post } from "@ledarskapsspelet/ramverk";
import { begrepp, ordlista } from "../src/index.ts";

describe("begreppsbanken", () => {
  it("har unika id:n, och varje koppling pekar på ett begrepp eller en post som finns", () => {
    const ids = begrepp.map((b) => b.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const b of begrepp) {
      for (const r of b.relaterat) expect(ids, `${b.id} → ${r}`).toContain(r);
      for (const p of b.poster) expect(post(p), `${b.id} → post ${p}`).toBeDefined();
      expect(b.forklaring.length).toBeGreaterThan(80);
      expect(b.exempel.length).toBeGreaterThan(30);
    }
  });

  it("säger samma sak som ordlistan om de ord som finns i båda", () => {
    for (const b of begrepp) {
      const o = ordlista[b.term.toLowerCase()];
      if (o) expect(b.kort).toBe(o);
    }
  });

  it("har ett begrepp för varje ord i ordlistan", () => {
    const termer = new Set(begrepp.map((b) => b.term.toLowerCase()));
    for (const k of Object.keys(ordlista)) expect(termer, k).toContain(k);
  });
});

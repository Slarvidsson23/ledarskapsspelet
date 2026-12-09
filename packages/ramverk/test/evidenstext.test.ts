import { describe, expect, it } from "vitest";
import { granskade, granskning, poster } from "../src/index.ts";
import { evidensText, fordjupning } from "../src/evidenstext/index.ts";

describe("evidenstexterna", () => {
  it("finns för varje post, och bara för poster som finns", () => {
    const ids = new Set(poster.map((p) => p.id));
    for (const p of poster) expect(evidensText[p.id], p.id).toBeDefined();
    for (const id of Object.keys(evidensText)) expect(ids, id).toContain(id);
  });

  it("har beskrivning, exempel, fråga, något att pröva och minst en referens", () => {
    for (const [id, t] of Object.entries(evidensText)) {
      expect(t.kort.length, id).toBeGreaterThan(30);
      expect(t.beskrivning.length, id).toBeGreaterThan(150);
      expect(t.exempel.length, id).toBeGreaterThan(40);
      expect(t.fraga.endsWith("?"), id).toBe(true);
      expect(t.prova.length, id).toBeGreaterThan(20);
      expect(t.referenser.length, id).toBeGreaterThan(0);
    }
  });

  it("fördjupningen gäller poster som finns och har alla tre delarna", () => {
    for (const p of poster) expect(fordjupning[p.id], p.id).toBeDefined();
    for (const [id, f] of Object.entries(fordjupning)) {
      expect(evidensText[id], id).toBeDefined();
      expect(f.studier.length, id).toBeGreaterThan(100);
      expect(f.praktik.length, id).toBeGreaterThan(100);
      expect(f.granser.length, id).toBeGreaterThan(80);
      expect(JSON.stringify(f).includes('\\"'), id).toBe(false);
    }
  });

  it("innehåller inga citat ur källorna", () => {
    // Repliker i spelets egna exempel använder ” ”. Engelska citattecken skulle tyda på ett citat ur en källa.
    for (const [id, t] of Object.entries(evidensText))
      expect(JSON.stringify(t).includes('\\"'), id).toBe(false);
  });
});

describe("granskningen", () => {
  it("gäller poster som finns, med en DOI-plats per referens", () => {
    for (const [id, g] of Object.entries(granskade)) {
      expect(
        poster.some((p) => p.id === id),
        id,
      ).toBe(true);
      expect(g.doi.length, id).toBe(evidensText[id]!.referenser.length);
      for (const d of g.doi) if (d) expect(d, id).toMatch(/^10\.\d{4,}\//);
      if (g.status === "rattad") expect(g.anmarkning, id).toBeTruthy();
    }
  });
  it("alla poster som bär kriterier i piloten är granskade", () => {
    for (const p of poster.filter((x) => x.pilot)) expect(granskning(p.id).status, p.id).not.toBe("ej");
  });
});

import { describe, expect, it } from "vitest";
import { poster } from "../src/index.ts";
import { evidensText } from "../src/evidenstext/index.ts";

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

  it("innehåller inga citat ur källorna", () => {
    // Repliker i spelets egna exempel använder ” ”. Engelska citattecken skulle tyda på ett citat ur en källa.
    for (const [id, t] of Object.entries(evidensText))
      expect(JSON.stringify(t).includes('\\"'), id).toBe(false);
  });
});

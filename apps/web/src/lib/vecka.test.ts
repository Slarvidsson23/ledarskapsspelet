import { describe, expect, it } from "vitest";
import { isoVecka } from "./vecka.ts";

describe("isoVecka", () => {
  it("räknar ISO-veckan, också kring årsskiftet", () => {
    expect(isoVecka(new Date(2026, 11, 9))).toBe("2026-v50");
    expect(isoVecka(new Date(2027, 0, 1))).toBe("2026-v53");
    expect(isoVecka(new Date(2025, 11, 29))).toBe("2026-v1");
  });
});

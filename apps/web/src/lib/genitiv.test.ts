import { describe, expect, it } from "vitest";
import { genitiv, perspektivRubrik } from "./genitiv.ts";

describe("genitiv", () => {
  it("lägger till s, utom efter s, x och z", () => {
    expect(genitiv("Bengt Lindgren")).toBe("Bengt Lindgrens");
    expect(genitiv("Nils")).toBe("Nils");
    expect(genitiv("Max")).toBe("Max");
    expect(perspektivRubrik("Nils")).toBe("Ur Nils perspektiv");
  });
});

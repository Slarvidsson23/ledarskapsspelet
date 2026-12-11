// Där vägar möts ska berättelsen fortsätta från det spelaren faktiskt gjorde. Användartestet hittade två
// brott: en gemensam scen som beskrev en annan handling än den spelaren valt, och ett perspektiv som slutade
// annorlunda än huvudfallet sa att samma kväll hade slutat.
import { describe, expect, it } from "vitest";
import { type Game, newGame, step, view } from "@ledarskapsspelet/engine";
import { course } from "../src/index.ts";

const valj = (g: Game, id: string) => step(course, g, { kind: "choose", seq: g.state.seq, choice: id });
const text = (g: Game) =>
  view(course, g)
    .paragraphs.map((p) => p.text)
    .join(" ");

describe("en gemensam nästa scen börjar med det spelaren gjorde", () => {
  it.each([
    ["V29", "narmast", /Lars ringer tillbaka/, /chatten/],
    ["V29", "alla", /chatten/, /Lars ringer tillbaka/],
  ])("%s: efter %s", (fall, val, med, utan) => {
    const g = valj(newGame(course, `${fall}.start`), val);
    expect(text(g)).toMatch(med);
    expect(text(g)).not.toMatch(utan);
  });

  it("varje variant av kärnan har en egen öppning för varje väg", () => {
    const varianter = Object.values(course.cases ?? {}).filter(
      (x) =>
        x.karna === "fraga-ratt" &&
        course.scenes[`${x.id}.start`] &&
        view(course, newGame(course, `${x.id}.start`)).choices.some((c) => c.id === "narmast"),
    );
    expect(varianter.length).toBeGreaterThanOrEqual(3);
    for (const c of varianter) {
      const ut = ["narmast", "alla", "unik"].map((v) => text(valj(newGame(course, `${c.id}.start`), v)));
      expect(new Set(ut).size).toBe(3);
    }
  });
});

describe("ett perspektiv följer det som hände i huvudfallet", () => {
  function nilsKvall(rutin: string): Game {
    const g = newGame(course, "PN1.start");
    const s = structuredClone(g.state);
    s.flags.g1_rutin = rutin;
    s.visited.push("G1.form", "G1.senare");
    return valj({ state: s, stack: [] }, "vidare");
  }

  it("med den enkla listan skrev Nils, som i huvudfallet, och kunden hittar inget", () => {
    const g = valj(nilsKvall("enkel"), "sa_gick");
    expect(text(g)).toMatch(/Kanske dubbletter/);
    expect(text(g)).not.toMatch(/tangentbordet|kunden hittar/i);
  });

  it("en annan möjlig kväll sägs vara just det innan den visas", () => {
    const g = valj(nilsKvall("enkel"), "annan");
    expect(text(g)).toMatch(/Det här hände inte/);
  });

  it("Nils väljer inte fritt när huvudfallet redan berättat kvällen", () => {
    const ids = view(course, nilsKvall("tung")).choices.map((c) => c.id);
    expect(ids).toEqual(expect.arrayContaining(["sa_gick", "annan"]));
    expect(ids).not.toContain("skriv");
    // Det gamla valet finns kvar för omspel av äldre omgångar, men visas inte.
    const g = nilsKvall("tung");
    expect(() => valj(g, "skriv")).not.toThrow();
  });
});

describe("verkliga beslut har fler än en väg", () => {
  it("Pappas kök, fredag kväll utan löfte: tre möjligheter", () => {
    const g = newGame(course, "H1.fredag");
    expect(view(course, g).choices.filter((c) => c.id !== "pausa").length).toBeGreaterThanOrEqual(3);
  });
});

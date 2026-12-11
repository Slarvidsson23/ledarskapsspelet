// Alternativens kvalitet: i valpunkter på steg C och D ska det finnas försvarbara vägar, och felvalen ska låta
// rimliga. Följden i berättelsen ska stämma med vägen spelaren tog.
import { describe, expect, it } from "vitest";
import { newGame, step, view } from "@ledarskapsspelet/engine";
import { course } from "../src/index.ts";

/** Nivån för ett alternativ, läst ur motorns egen bedömning när det väljs. */
function nivaer(sceneId: string) {
  const g = newGame(course, sceneId);
  const ut: Record<string, string[]> = {};
  for (const a of view(course, g).choices.filter((x) => x.id !== "pausa")) {
    const e = step(course, g, { kind: "choose", seq: g.state.seq, choice: a.id });
    ut[a.id] = e.state.observations.slice(g.state.observations.length).map((o) => o.level);
  }
  return { g, ut };
}

describe("två försvarbara vägar", () => {
  it.each([
    ["C4.start", "regeln", "namnge"],
    ["C3.start", "ordern", "namnge"],
    ["C5.vagen", "patrik", "blankett"],
    ["D1.overlamning", "fil", "tre"],
    ["D2.overlamning", "dokument", "traning"],
    ["D3.overlamning", "dokument", "traning"],
    ["B6.start", "lennart", "rut"],
    ["B5.start", "sjalv", "nadja"],
    ["A6.truck", "solveig_loser", "tore"],
    ["A5.start", "arvid", "bokning"],
  ])("%s: både %s och %s visar kriteriet", (scen, a, b) => {
    const { ut } = nivaer(scen);
    expect(ut[a]).toEqual(["visat"]);
    expect(ut[b]).toEqual(["visat"]);
  });

  it("en överlämning med fil eller genomgång leder till en följd med kvittens, inte till den som saknar den", () => {
    for (const [scen, val] of [
      ["D1.overlamning", "fil"],
      ["D2.overlamning", "dokument"],
      ["D3.overlamning", "dokument"],
    ] as const) {
      const g = newGame(course, scen);
      const e = step(course, g, { kind: "choose", seq: g.state.seq, choice: val });
      expect(e.state.flags.kvittens).toBe(true);
      const text = view(course, e)
        .paragraphs.map((p) => p.text)
        .join(" ");
      expect(text).not.toMatch(/fick namnen i januari|elva av tjugofyra|sexton försenade/);
    }
  });
});

describe("felval som låter rimliga", () => {
  it("inga avfärdande eller tomma formuleringar bland alternativen på steg C och D", () => {
    const cd = new Set(
      Object.values(course.skills)
        .filter((s) => s.steg === "C" || s.steg === "D")
        .map((s) => s.id),
    );
    const svaga = [/Okej, okej/, /alla har haft chansen/, /Låt det vila/, /som det kommer/, /engångsgrej/i];
    for (const o of course.offers.filter((x) => cd.has(x.skill))) {
      const fallet = course.scenes[o.scene]?.case;
      for (const sc of Object.values(course.scenes).filter((x) => x.case === fallet))
        for (const ch of sc.choices ?? [])
          for (const r of svaga) expect(ch.label, `${sc.id}/${ch.id}`).not.toMatch(r);
    }
  });
});

// deno test supabase/functions/_shared/spel_test.ts
import { deepStrictEqual as assertEquals, ok } from "node:assert";

function assert(v: unknown): asserts v {
  ok(v);
}
import { course } from "@ledarskapsspelet/content";
import type { GameEvent } from "@ledarskapsspelet/engine";
import { sanitize, tryStep } from "./spel.ts";

Deno.test("sanitize tar bort okända fält och avvisar konstiga värden", () => {
  assertEquals(sanitize({ kind: "choose", seq: 0, choice: "fraga", extra: "x" }), {
    kind: "choose",
    seq: 0,
    choice: "fraga",
  });
  assertEquals(sanitize({ kind: "choose", seq: 0, choice: "<script>" }), null);
  assertEquals(sanitize({ kind: "choose", seq: -1, choice: "fraga" }), null);
  assertEquals(sanitize({ kind: "choose", seq: 0, choice: "x", picks: { a: 1 } }), null);
  assertEquals(sanitize({ kind: "undo", seq: 3, choice: "x" }), { kind: "undo", seq: 3 });
  assertEquals(sanitize({ kind: "read", seq: 2, card: "myt_7_38_55", x: 1 }), {
    kind: "read",
    seq: 2,
    card: "myt_7_38_55",
  });
  assertEquals(sanitize({ kind: "read", seq: 2, card: "../x" }), null);
  assertEquals(sanitize({ kind: "choose", seq: 0, choice: "x", reflection: "  " }), {
    kind: "choose",
    seq: 0,
    choice: "x",
  });
});

Deno.test("servern godtar samma väg som webbläsaren och tar fram bedömarunderlag", () => {
  const evs: GameEvent[] = [{ kind: "choose", seq: 0, choice: "fraga" }];
  const ev: GameEvent = {
    kind: "choose",
    seq: 1,
    choice: "till_lin",
    picks: { lage: "osaker", kalla: "vi", begaran: "paus", lofte: "tid" },
    reflection: "Jag vill ge Lin tid att välja.",
  };
  const r = tryStep(course, evs, ev);
  assert(r.ok);
  assert(r.item);
  assertEquals(r.item.engine_levels, { "F1.K1": "visat", "F1.K2": "visat", "F1.K3": "visat" });
  assertEquals(r.item.reflection, "Jag vill ge Lin tid att välja.");
  assert(r.item.knew.some((k) => k.includes("Samira vill att frågan förs vidare")));
});

Deno.test("servern avvisar ett val som inte finns och ett gammalt nummer", () => {
  const bad = tryStep(course, [], { kind: "choose", seq: 0, choice: "ratta" });
  assert(!bad.ok && bad.code === "DENIED");
  const stale = tryStep(course, [{ kind: "choose", seq: 0, choice: "fraga" }], {
    kind: "choose",
    seq: 0,
    choice: "fraga",
  });
  assert(!stale.ok && stale.code === "CONFLICT");
});

Deno.test("att läsa ett kort sparas på servern utan bedömarunderlag och ändrar inte scenen", () => {
  const r = tryStep(course, [], { kind: "read", seq: 0, card: "metod_prova_fore" });
  assert(r.ok);
  assertEquals(r.item, null);
  assertEquals(r.next.state.opened, ["metod_prova_fore"]);
  assertEquals(r.next.state.scene, "S1.start");
  const fel = tryStep(course, [], { kind: "read", seq: 0, card: "finns_inte" });
  assertEquals(fel.ok, false);
});

Deno.test("startprovet kan väljas som första händelse, men inte senare", () => {
  assertEquals(sanitize({ kind: "start", seq: 0, scene: "D0.start" }), {
    kind: "start",
    seq: 0,
    scene: "D0.start",
  });
  assertEquals(sanitize({ kind: "start", seq: 3, scene: "D0.start" }), null);
  const r = tryStep(course, [], { kind: "start", seq: 0, scene: "D0.start" });
  assert(r.ok);
  assertEquals(r.next.state.scene, "D0.start");
  assertEquals(tryStep(course, [], { kind: "start", seq: 0, scene: "P1.start" }).ok, false);
});

Deno.test("efterarbete tas emot med kortad fritext, men inte med fel typer", () => {
  const lang = "x".repeat(1500);
  const s = sanitize({ kind: "efterarbete", seq: 4, case: "P1", bad: lang, prova: "F1.K2", extra: 1 });
  assert(s && s.kind === "efterarbete");
  assertEquals((s as { bad: string }).bad.length, 1000);
  assertEquals(sanitize({ kind: "efterarbete", seq: 4, case: "P1", bad: 3 }), null);
});

import { deepStrictEqual as assertEquals, ok } from "node:assert";

function assert(v: unknown): asserts v {
  ok(v);
}
import { course } from "@ledarskapsspelet/content";
import { gruppFall } from "@ledarskapsspelet/engine";
import { arSlut, byggSvar, kanSpelasIGrupp, poangForRost, vidare, type KlassrumRad } from "./klassrum.ts";

const fall = gruppFall(course)[0]!.id;
const rad = (r: Partial<KlassrumRad> = {}): KlassrumRad => ({
  kod: "ABCDEF",
  fall,
  val: [],
  steg: 0,
  runda: 0,
  fas: "rosta",
  antal_lag: 0,
  ledare: false,
  deltagare: 3,
  svar: 0,
  jag: null,
  fordelning: null,
  fordelning_forsta: null,
  lag: null,
  lyft: null,
  ...r,
});

Deno.test("bara fall som går att spela i grupp kan väljas", () => {
  assert(kanSpelasIGrupp(course, fall));
  assert(!kanSpelasIGrupp(course, "finns-inte"));
  assert(!kanSpelasIGrupp(course, 42));
});

Deno.test("bedömningen skickas inte medan röstningen pågår, bara när den visas", () => {
  const s = byggSvar(course, rad());
  assertEquals(s.bedomning, null);
  assert(s.stegInfo.alternativ.length > 0);
  const v = byggSvar(course, rad({ fas: "visa" }));
  assertEquals(Object.keys(v.bedomning ?? {}).sort(), s.stegInfo.alternativ.map((a) => a.id).sort());
  assert(!("val" in v));
});

Deno.test("poängen för en röst kommer ur bedömningen, och okända alternativ avvisas", () => {
  const s = byggSvar(course, rad({ fas: "visa" }));
  for (const a of s.stegInfo.alternativ)
    assertEquals(poangForRost(course, fall, [], a.id), s.bedomning![a.id]!.poang);
  assertEquals(poangForRost(course, fall, [], "inte-ett-val"), null);
  assertEquals(poangForRost(course, fall, [], { id: "x" }), null);
});

Deno.test("berättelsen går vidare bara på ett alternativ som finns och tar slut till sist", () => {
  assertEquals(vidare(course, fall, [], "inte-ett-val"), null);
  let val: string[] = [];
  for (let i = 0; i < 40 && !arSlut(course, fall, val); i++) {
    const a = byggSvar(course, rad({ val })).stegInfo.alternativ[0]!;
    val = vidare(course, fall, val, a.id)!;
  }
  assert(arSlut(course, fall, val));
  assertEquals(vidare(course, fall, val, "vad-som-helst"), null);
});

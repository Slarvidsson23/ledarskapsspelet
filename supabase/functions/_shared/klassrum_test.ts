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

Deno.test("med analys efter samtalet visas bedömningen först efter andra röstningen", () => {
  assertEquals(byggSvar(course, rad({ fas: "visa", analys_efter: true })).bedomning, null);
  assert(byggSvar(course, rad({ fas: "visa", runda: 1, analys_efter: true })).bedomning !== null);
});

Deno.test("slutscenen röstas inte om, och sammanfattningen följer gruppens väg", () => {
  let val: string[] = [];
  for (let i = 0; i < 40 && !arSlut(course, fall, val); i++) {
    const a = byggSvar(course, rad({ val })).stegInfo.alternativ[0]!;
    val = vidare(course, fall, val, a.id)!;
  }
  const slut = byggSvar(course, rad({ val, fas: "slut", historik: [] }));
  assert(slut.stegInfo.slut);
  assert(slut.stegInfo.berattelse.length > 0);
  // Ingen valpunkt i sammanfattningen är ett ensamt ”tillbaka till knutpunkten”.
  assert(
    slut.sammanfattning!.every((s) => !/knutpunkten/i.test(s.alternativ.find((a) => a.id === s.valt)!.label)),
  );
  // Sidvändningar (ett enda val) är inga beslut och räknas inte i sammanfattningen.
  assert(slut.sammanfattning!.length <= val.length);
  assert(slut.sammanfattning!.every((s) => s.alternativ.length > 1));
  const fore = byggSvar(course, rad({ val: val.slice(0, -1) })).stegInfo;
  assert(fore.sista);
});

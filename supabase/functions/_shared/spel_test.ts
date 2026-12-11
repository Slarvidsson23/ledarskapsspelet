// deno test supabase/functions/_shared/spel_test.ts
import { deepStrictEqual as assertEquals, ok } from "node:assert";

function assert(v: unknown): asserts v {
  ok(v);
}
import { course } from "@ledarskapsspelet/content";
import { type GameEvent, replay, view } from "@ledarskapsspelet/engine";
import { kanFlyttas, poangForLogg, sanitize, tryStep, valForStatistik } from "./spel.ts";

Deno.test("sanitize tar bort okända fält och avvisar konstiga värden", () => {
  assertEquals(sanitize({ kind: "choose", seq: 0, choice: "fraga", extra: "x" }), {
    kind: "choose",
    seq: 0,
    choice: "fraga",
  });
  assertEquals(sanitize({ kind: "choose", seq: 0, choice: "<script>" }), null);
  assertEquals(sanitize({ kind: "choose", seq: -1, choice: "fraga" }), null);
  assertEquals(sanitize({ kind: "choose", seq: 0, choice: "x", picks: { a: 1 } }), null);
  assertEquals(sanitize({ kind: "undo", seq: 3, choice: "x" }), {
    kind: "undo",
    seq: 3,
  });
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
  assertEquals(r.item.engine_levels, {
    "F1.K1": "visat",
    "F1.K2": "visat",
    "F1.K3": "visat",
  });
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
  const r = tryStep(course, [], {
    kind: "read",
    seq: 0,
    card: "metod_prova_fore",
  });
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
  const s = sanitize({
    kind: "efterarbete",
    seq: 4,
    case: "P1",
    bad: lang,
    prova: "F1.K2",
    extra: 1,
  });
  assert(s && s.kind === "efterarbete");
  assertEquals((s as { bad: string }).bad.length, 1000);
  assertEquals(sanitize({ kind: "efterarbete", seq: 4, case: "P1", bad: 3 }), null);
});

Deno.test("en utforskad väg ger inget bedömarunderlag", () => {
  // Till knutpunkten längs första möjliga val, sedan en annan väg i kapitlet.
  const evs: GameEvent[] = [];
  let g = replay(course, evs);
  const nasta = (): GameEvent => {
    const v = view(course, g);
    const c = v.choices.find((x) => !/^(sq|om|utforska|hoppa|ateruppta)-/.test(x.id));
    if (c) return { kind: "choose", seq: g.state.seq, choice: c.id };
    const comp = v.compose[0]!;
    const picks = Object.fromEntries(comp.slots.map((s) => [s.id, s.options[0]!.id]));
    return { kind: "choose", seq: g.state.seq, choice: comp.id, picks };
  };
  const ta = (ev: GameEvent) => {
    evs.push(ev);
    g = replay(course, evs);
  };
  for (let i = 0; i < 60 && g.state.scene !== "knut"; i++) ta(nasta());
  assertEquals(g.state.scene, "knut");
  // Ett fall som spelats och går att utforska: spela det första förslaget först om inget finns än.
  const utforska = () => view(course, g).choices.find((c) => c.id.startsWith("utforska-"));
  if (!utforska()) {
    ta({
      kind: "choose",
      seq: g.state.seq,
      choice: view(course, g).choices[0]!.id,
    });
    for (let i = 0; i < 60 && g.state.scene !== "knut"; i++) ta(nasta());
  }
  ta({ kind: "choose", seq: g.state.seq, choice: utforska()!.id });
  let utan = 0;
  for (let i = 0; i < 60 && g.state.scene !== "knut"; i++) {
    const ev = nasta();
    const r = tryStep(course, evs, ev);
    assert(r.ok);
    assertEquals(r.item, null);
    utan += 1;
    ta(ev);
  }
  ok(utan > 1);
});

Deno.test("ledarfrågorna tas emot med kortad fritext men inte tomma eller med fel typer", () => {
  const ok1 = sanitize({
    kind: "ledarsyfte",
    seq: 3,
    vara: "En som lyssnar",
    annat: "x",
  });
  assertEquals(ok1, { kind: "ledarsyfte", seq: 3, vara: "En som lyssnar" });
  assertEquals(sanitize({ kind: "ledarsyfte", seq: 3 }), null);
  assertEquals(sanitize({ kind: "ledarsyfte", seq: 3, vara: 5 }), null);
  const lang = sanitize({
    kind: "ledarsyfte",
    seq: 3,
    hur: "y".repeat(5000),
  }) as { hur: string };
  assertEquals(lang.hur.length, 1000);
});

Deno.test("en omgång kan flyttas till en ny version om loggen går att spela om", () => {
  assertEquals(kanFlyttas(course, []), true);
  assertEquals(kanFlyttas(course, [{ kind: "choose", seq: 0, choice: "finns-inte" }]), false);
});

Deno.test("säkerhet och experiment tas emot inom gränserna", () => {
  assertEquals(sanitize({ kind: "choose", seq: 1, choice: "a", sakerhet: 79.6 }), {
    kind: "choose",
    seq: 1,
    choice: "a",
    sakerhet: 80,
  });
  assertEquals(sanitize({ kind: "choose", seq: 1, choice: "a", sakerhet: 140 }), null);
  assertEquals(
    sanitize({
      kind: "experiment",
      seq: 2,
      id: "x-r2",
      steg: [true, false],
      klar: true,
    }),
    {
      kind: "experiment",
      seq: 2,
      id: "x-r2",
      steg: [true, false],
      klar: true,
    },
  );
  assertEquals(sanitize({ kind: "experiment", seq: 2, id: "x-r2", steg: ["ja"] }), null);
});

Deno.test("servern räknar poängen ur loggen och avvisar en logg som inte går att spela om", () => {
  const tom = poangForLogg(course, []);
  ok(tom);
  assertEquals(tom.total, tom.val + tom.engagemang);
  assertEquals(tom.utveckling, null);
  assertEquals(tom.klara, 0);
  assertEquals(tom.medaljer, 0);
  assertEquals(tom.diplom, 0);
  assertEquals(poangForLogg(course, [{ kind: "choose", seq: 7, choice: "finns-inte" } as GameEvent]), null);
});

Deno.test("ett val i första försöket räknas in i fördelningen, men inte ett val som inte finns", () => {
  const g = replay(course, []);
  const sc = course.scenes[g.state.scene]!;
  const forsta = view(course, g).choices[0]!;
  const v = valForStatistik(course, g, { kind: "choose", seq: 0, choice: forsta.id } as GameEvent);
  if ((sc.choices?.length ?? 0) >= 2) {
    assertEquals(v, { scene: sc.id, choice: forsta.id });
  }
  assertEquals(
    valForStatistik(course, g, { kind: "choose", seq: 0, choice: "finns-inte" } as GameEvent),
    null,
  );
  assertEquals(valForStatistik(course, g, { kind: "hint", seq: 0 } as GameEvent), null);
  const omtag = { ...g, state: { ...g.state, attempts: { [sc.case]: 2 } } };
  assertEquals(
    valForStatistik(course, omtag, { kind: "choose", seq: 0, choice: forsta.id } as GameEvent),
    null,
  );
});

Deno.test("utmaningsläget tas emot som ja eller nej, inget annat", () => {
  assertEquals(sanitize({ kind: "utmaning", seq: 3, pa: true, extra: 1 }), {
    kind: "utmaning",
    seq: 3,
    pa: true,
  });
  assertEquals(sanitize({ kind: "utmaning", seq: 3, pa: "ja" }), null);
});

Deno.test("verksamheten tas emot som ett arenanamn eller null, inget annat", () => {
  assertEquals(sanitize({ kind: "verksamhet", seq: 4, arena: "offentlig", extra: 1 }), {
    kind: "verksamhet",
    seq: 4,
    arena: "offentlig",
  });
  assertEquals(sanitize({ kind: "verksamhet", seq: 4, arena: null }), {
    kind: "verksamhet",
    seq: 4,
    arena: null,
  });
  assertEquals(sanitize({ kind: "verksamhet", seq: 4, arena: "<script>" }), null);
  assertEquals(sanitize({ kind: "verksamhet", seq: 4 }), null);
});

Deno.test("värden i formatet Bedöm varje alternativ tas emot som heltal 1–5, inget annat", () => {
  assertEquals(
    sanitize({
      kind: "choose",
      seq: 1,
      choice: "a",
      betyg: { a: 5, b: 2, c: 1 },
    }),
    {
      kind: "choose",
      seq: 1,
      choice: "a",
      betyg: { a: 5, b: 2, c: 1 },
    },
  );
  assertEquals(sanitize({ kind: "choose", seq: 1, choice: "a", betyg: { a: 6 } }), null);
  assertEquals(sanitize({ kind: "choose", seq: 1, choice: "a", betyg: { a: 2.5 } }), null);
  assertEquals(sanitize({ kind: "choose", seq: 1, choice: "a", betyg: [5] }), null);
  assertEquals(sanitize({ kind: "choose", seq: 1, choice: "a", betyg: { "a b": 3 } }), null);
});

Deno.test("startprovets svar tas emot inom gränserna, och servern räknar samma resultat som webben", () => {
  const svar = {
    kanner: [0, 1, 2, 3, 4, 0, 1, 2, 3, 4],
    svar: [{ fraga: "rel-grund", poang: [10, 0, 0], sakerhet: 70 }],
    arena: "offentlig",
  };
  assertEquals(sanitize({ kind: "start", seq: 0, scene: "A1.start", diagnos: svar }), {
    kind: "start",
    seq: 0,
    scene: "A1.start",
    diagnos: svar,
  });
  assertEquals(
    sanitize({
      kind: "start",
      seq: 0,
      scene: "A1.start",
      diagnos: { ...svar, kanner: [9] },
    }),
    null,
  );
  assertEquals(
    sanitize({
      kind: "start",
      seq: 0,
      scene: "A1.start",
      diagnos: { ...svar, arena: "Offentlig!" },
    }),
    null,
  );
  assertEquals(
    sanitize({
      kind: "start",
      seq: 0,
      scene: "A1.start",
      diagnos: { ...svar, svar: [{ fraga: "x", poang: [11], sakerhet: 1 }] },
    }),
    null,
  );
});

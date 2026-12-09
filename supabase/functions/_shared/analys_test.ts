// deno test supabase/functions/_shared/analys_test.ts
import { deepStrictEqual as assertEquals, ok } from "node:assert";
import { course } from "@ledarskapsspelet/content";
import type { GameEvent } from "@ledarskapsspelet/engine";
import {
  analysera,
  anvandning,
  personDetalj,
  spelaOm,
  svarighetsrang,
  utvecklingssteg,
  type Avvikelse,
  type Handelse,
  type Indata,
  type Omgang,
  type User,
} from "./analys.ts";

const NU = Date.parse("2026-12-09T12:00:00Z");
const DAG = 86_400_000;
const iso = (t: number) => new Date(t).toISOString();

function anvandare(i: number, extra: Partial<User> = {}): User {
  return {
    id: `00000000-0000-0000-0000-${String(i).padStart(12, "0")}`,
    email: i % 2 ? `p${i}@exempel.se` : null,
    skapad: iso(NU - 10 * DAG),
    namn: null,
    grupp: null,
    samtycke: false,
    ...extra,
  };
}

/** En omgång med händelser med givna mellanrum (ms) från start. */
function omgang(
  u: User,
  n: number,
  events: GameEvent[],
  start: number,
  gap: number[],
): {
  o: Omgang;
  h: Handelse[];
} {
  const o: Omgang = {
    id: `10000000-0000-0000-0000-${String(n).padStart(12, "0")}`,
    user: u.id,
    kurs: course.id,
    version: course.version,
    status: "active",
    skapad: iso(start),
    andrad: iso(start),
  };
  let t = start;
  const h = events.map((e, i) => {
    t += gap[i] ?? gap[gap.length - 1]!;
    return { p: o.id, s: e.seq, e, t: iso(t) };
  });
  o.andrad = h.length ? h[h.length - 1]!.t : o.skapad;
  return { o, h };
}

const tomt = (): Indata => ({
  users: [],
  grupper: [],
  omgangar: [],
  handelser: [],
  spar: [],
  bedomning: [],
  noteringar: [],
});

const borjan: GameEvent[] = [
  { kind: "choose", seq: 0, choice: "fraga", reflection: "HEMLIG FRITEXT" },
  { kind: "hint", seq: 1 },
  { kind: "choose", seq: 2, choice: "kontrollera" },
];

Deno.test("tid i scenen räknas utan pauser", () => {
  const u = anvandare(1);
  const { o, h } = omgang(u, 1, borjan, NU - DAG, [30_000, 10_000, 3 * 3_600_000]);
  const r = spelaOm(course, o, h);
  assertEquals(r.fel, null);
  assertEquals(
    r.steg.map((s) => s.tidMs),
    [30_000, null, 10_000],
  );
  // Ledtråden byter inte scen, så tiden fortsätter; pausen på tre timmar räknas inte.
  assertEquals(r.steg[0]!.scen, "S1.start");
  assertEquals(r.steg[2]!.scen, "S1.start");
  ok(r.game?.state.scene === "S1.kontroll_samira");
});

Deno.test("en omgång som inte går att spela om rapporteras, utan att analysen stannar", () => {
  const u = anvandare(1);
  const { o, h } = omgang(u, 1, [{ kind: "choose", seq: 0, choice: "finns_inte" }], NU - DAG, [1000]);
  const data = { ...tomt(), users: [u], omgangar: [o], handelser: h };
  const res = analysera(course, data, { nu: NU });
  ok(res.personer[0]!.omspelningsfel);
  ok(res.avvikelser.some((a) => a.regel === "omspelning"));
});

function tioSomStannar(): Indata {
  const data = tomt();
  for (let i = 1; i <= 10; i++) {
    const u = anvandare(i, { grupp: i <= 5 ? "g1" : null, samtycke: i === 1 });
    // Två sekunder per händelse, för fem dygn sedan. Alla står kvar i samma scen.
    const { o, h } = omgang(u, i, borjan, NU - 5 * DAG, [2000]);
    data.users.push(u);
    data.omgangar.push(o);
    data.handelser.push(...h);
  }
  data.grupper.push({ id: "g1", namn: "Pilot", kod: "PILOT1", skapad: iso(NU - 20 * DAG) });
  return data;
}

Deno.test("översikten räknar spelare, avhopp, ledtrådar och val", () => {
  const res = analysera(course, tioSomStannar(), { nu: NU });
  assertEquals(res.nyckeltal.spelare, 10);
  assertEquals(res.nyckeltal.inloggade, 5);
  assertEquals(res.nyckeltal.ledtradar, 10);
  const start = res.scener.find((s) => s.id === "S1.start")!;
  assertEquals(start.nadde, 10);
  assertEquals(start.ledtrad, 10);
  assertEquals(start.fordelning.find((f) => f.id === "fraga")?.n, 10);
  // Alternativ som aldrig valts finns med, så att de går att upptäcka.
  ok(start.fordelning.some((f) => f.id === "erik" && f.n === 0));
  const kontroll = res.scener.find((s) => s.id === "S1.kontroll_samira")!;
  assertEquals(kontroll.stannade, 10);
  const regler = new Set(res.avvikelser.map((a) => a.regel));
  ok(regler.has("avhopp"), "avhoppet flaggas");
  ok(regler.has("ledtrad"), "ledtrådarna flaggas");
  ok(regler.has("val-oanvant"), "ett alternativ som aldrig valts flaggas");
  ok(!regler.has("val-dominant"), "hälften var: inget dominerar");
  ok(regler.has("snabbklick") === false, "för få val per spelare för att flagga snabbklick");
  assertEquals(res.avvikelser[0]!.niva, "hog");
});

Deno.test("den som har en profil men inte börjat spela räknas med", () => {
  const data = tioSomStannar();
  data.users.push(anvandare(99, { samtycke: true }));
  const res = analysera(course, data, { nu: NU });
  assertEquals(res.nyckeltal.spelare, 11);
  const p = res.personer.find((x) => x.id === anvandare(99).id)!;
  assertEquals([p.val, p.start, p.fallPaborjade], [0, null, 0]);
});

Deno.test("gruppfiltret tar bara med gruppens spelare", () => {
  const data = tioSomStannar();
  assertEquals(analysera(course, data, { nu: NU, grupp: "g1" }).nyckeltal.spelare, 5);
  assertEquals(analysera(course, data, { nu: NU, grupp: "ingen" }).nyckeltal.spelare, 5);
  const tot = analysera(course, data, { nu: NU });
  assertEquals(tot.grupper[0]!.spelare, 5);
});

Deno.test("fritexter lämnar inte översikten, och visas i personvyn bara med samtycke", () => {
  const data = tioSomStannar();
  ok(!JSON.stringify(analysera(course, data, { nu: NU })).includes("HEMLIG FRITEXT"));
  const med = personDetalj(course, data, data.users[0]!.id, NU)!;
  ok(JSON.stringify(med).includes("HEMLIG FRITEXT"));
  const utan = personDetalj(course, data, data.users[1]!.id, NU)!;
  ok(!JSON.stringify(utan).includes("HEMLIG FRITEXT"));
});

Deno.test("en spelare som klickar sig igenom flaggas", () => {
  const data = tomt();
  const u = anvandare(1);
  const evs: GameEvent[] = [
    { kind: "choose", seq: 0, choice: "fraga" },
    { kind: "choose", seq: 1, choice: "kontrollera" },
    { kind: "choose", seq: 2, choice: "erik_kontroll" },
  ];
  const { o, h } = omgang(u, 1, evs, NU - DAG, [1500]);
  data.users.push(u);
  data.omgangar.push(o);
  data.handelser.push(...h);
  const res = analysera(course, data, { nu: NU });
  assertEquals(res.personer[0]!.val, 3);
  assertEquals(res.personer[0]!.medianValS, 1.5);
  // Under fem val: ingen flagga ännu.
  ok(!res.personer[0]!.flaggor.includes("person-snabb"));
});

Deno.test("bedömarnas överensstämmelse flaggar ett kriterium där motorn avviker", () => {
  const data = tomt();
  for (let i = 0; i < 6; i++)
    data.bedomning.push({ scen: "S1.start", krit: "F1.K1", motor: "visat", a: "ej", b: "ej" });
  const res = analysera(course, data, { nu: NU });
  const k = res.kriterier.find((x) => x.nyckel === "F1.K1")!;
  assertEquals(k.bedomning, { n: 6, bedomareEniga: 6, motorEnig: 0 });
  ok(res.avvikelser.some((a) => a.regel === "oenighet" && a.niva === "hog"));
  ok(res.steg.some((s) => s.rubrik === "Kalibrera F1.K1"));
});

Deno.test("utvecklingsstegen slår ihop en scens signaler och hoppar över det som är åtgärdat", () => {
  const a = (nyckel: string, regel: string, extra: Partial<Avvikelse> = {}): Avvikelse => ({
    nyckel,
    regel,
    omrade: "innehall",
    niva: "medel",
    rubrik: regel,
    beskrivning: nyckel,
    forslag: `gör något åt ${regel}`,
    n: 5,
    status: "ny",
    notering: null,
    ...extra,
  });
  const steg = utvecklingssteg(
    [
      a("avhopp:S1.start", "avhopp", { scen: "S1.start", niva: "hog" }),
      a("ledtrad:S1.start", "ledtrad", { scen: "S1.start" }),
      a("tid-lang:S2.x", "tid-lang", { scen: "S2.x", status: "atgardad" }),
    ],
    [],
  );
  assertEquals(steg.length, 1);
  assertEquals(steg[0]!.signaler.length, 2);
  assertEquals(steg[0]!.prioritet, 1);
});

Deno.test("användningsspåret räknar tid per vy utan pauser", () => {
  const u = "u1";
  const t0 = NU - DAG;
  const spar = [
    { u, sid: "s1", k: "vy" as const, tg: "hem", sc: null, ms: null, t: iso(t0) },
    { u, sid: "s1", k: "vy" as const, tg: "spela", sc: null, ms: null, t: iso(t0 + 60_000) },
    {
      u,
      sid: "s1",
      k: "oppna" as const,
      tg: "underlag:Rapport",
      sc: "S1.start",
      ms: null,
      t: iso(t0 + 90_000),
    },
    { u, sid: "s1", k: "vy" as const, tg: "hem", sc: null, ms: null, t: iso(t0 + 180_000) },
    { u: "annan", sid: "s2", k: "vy" as const, tg: "hem", sc: null, ms: null, t: iso(t0) },
  ];
  const a = anvandning(spar, new Set([u]));
  assertEquals(a.samtyckt, 1);
  assertEquals(a.vyer.find((v) => v.target === "hem")?.ganger, 2);
  assertEquals(a.vyer.find((v) => v.target === "spela")?.tidMin, 2);
  assertEquals(a.oppnat[0], { target: "underlag:Rapport", n: 1, personer: 1 });
});

Deno.test("svårighetsgraden kräver fem spelare och rangordnar det svåraste först", () => {
  const r = svarighetsrang(
    new Map([
      ["A", [1, 1, 0.9, 0.8, 1]],
      ["B", [0.1, 0.3, 0.2, 0.4, 0]],
      ["C", [0.5, 0.6, 0.5, 0.4, 0.5]],
      ["D", [0, 0]],
    ]),
  );
  assertEquals(r.get("A")?.grad, "latt");
  assertEquals(r.get("B")?.grad, "svar");
  assertEquals(r.get("C")?.grad, "medel");
  assertEquals(r.get("B")?.rang, 1);
  assertEquals(r.get("A")?.rang, 3);
  assertEquals(r.get("D")?.grad, null);
  assertEquals(r.get("D")?.rang, null);
});

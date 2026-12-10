import { describe, expect, it } from "vitest";
import {
  EngineError,
  explore,
  forklara,
  knownBy,
  newGame,
  MAX_OMVAL,
  recommend,
  replay,
  retrospect,
  step,
  summarize,
  view,
  veckansFall,
  diplomas,
  utveckling,
  medalFacts,
  mottaPersoner,
  minne,
  paverkan,
  poang,
  POANGREGLER,
  personHistorik,
  svarighetFor,
  bidrag,
  medals,
  questDone,
  relations,
  type Course,
  type GameEvent,
  vagkarta,
} from "../src/index.ts";

// En liten kurs som bara finns för att pröva motorns regler.
const course: Course = {
  id: "test",
  version: "1",
  title: "Test",
  startScene: "a",
  startClock: 600,
  characters: { lin: { id: "lin", name: "Lin", role: "chef", mandate: "Beslutar." } },
  facts: { fel: "Det finns ett fel.", "lofte:aterkom": "Du har lovat Lin besked." },
  skills: {
    F1: {
      id: "F1",
      label: "Föra en invändning",
      goal: "",
      requiredCases: 2,
      criteria: [
        { id: "K1", label: "Mandat", lookFor: "" },
        { id: "K2", label: "Tid", lookFor: "" },
      ],
    },
  },
  offers: [
    { id: "o-ovn", scene: "ovn", kind: "ovning", skill: "F1", crits: ["K2"], label: "Öva tid" },
    { id: "o-prov", scene: "prov", kind: "prov", skill: "F1", crits: ["K1", "K2"], label: "Prov" },
  ],
  finalScene: "slut",
  clockLabel: (m) => `${Math.floor(m / 60)}.${String(m % 60).padStart(2, "0")}`,
  scenes: {
    a: {
      id: "a",
      case: "S1",
      title: "Start",
      mode: "ovning",
      hint: "Vem beslutar?",
      body: (c) => [{ text: c.knows("du", "fel") ? "Du vet om felet." : "Allt verkar lugnt." }],
      choices: [
        {
          id: "lova",
          label: "Lova besked om tio minuter",
          minutes: 5,
          resolve: () => ({
            effects: [
              { t: "learn", who: ["du"], fact: "fel" },
              { t: "promise", id: "aterkom", to: ["lin"], what: "besked", due: 615 },
            ],
            observe: [
              { skill: "F1", crit: "K1", level: "visat", why: "" },
              { skill: "F1", crit: "K2", level: "delvis", why: "" },
            ],
            next: "b",
            log: "Du lovade besked.",
          }),
        },
      ],
    },
    b: {
      id: "b",
      case: "S1",
      title: "Vänta",
      mode: "ovning",
      body: () => [{ text: "..." }],
      choices: [
        {
          id: "hall",
          label: "Ge besked",
          minutes: 2,
          resolve: () => ({ effects: [{ t: "keep", id: "aterkom" }], next: "knut" }),
        },
        { id: "dröj", label: "Vänta en halvtimme", minutes: 30, resolve: () => ({ next: "knut" }) },
      ],
    },
    knut: { id: "knut", case: "S1", title: "Knut", mode: "ovning", knot: true, body: () => [] },
    ovn: {
      id: "ovn",
      case: "O1",
      title: "Övning",
      mode: "ovning",
      body: () => [],
      choices: [
        {
          id: "ok",
          label: "ok",
          resolve: () => ({
            observe: [
              { skill: "F1", crit: "K1", level: "visat", why: "" },
              { skill: "F1", crit: "K2", level: "visat", why: "" },
            ],
            next: "knut",
          }),
        },
      ],
    },
    prov: {
      id: "prov",
      case: "P1",
      title: "Prov",
      mode: "prov",
      body: () => [],
      choices: [
        {
          id: "ok",
          label: "ok",
          resolve: () => ({
            observe: [
              { skill: "F1", crit: "K1", level: "visat", why: "" },
              { skill: "F1", crit: "K2", level: "visat", why: "" },
            ],
            next: "knut",
          }),
        },
      ],
    },
    slut: { id: "slut", case: "S1", title: "Slut", mode: "ovning", end: true, body: () => [] },
  },
};

const choose = (seq: number, choice: string): GameEvent => ({ kind: "choose", seq, choice });

describe("tid och löften", () => {
  it("ett löfte som hålls i tid förfaller inte", () => {
    const g = replay(course, [choose(0, "lova"), choose(1, "hall")]);
    expect(g.state.promises[0]?.status).toBe("kept");
    expect(g.state.known.lin).toContain("hallet:aterkom");
  });

  it("ett löfte förfaller när klockan passerar tidsgränsen, och mottagaren minns det", () => {
    const g = replay(course, [choose(0, "lova"), choose(1, "dröj")]);
    expect(g.state.promises[0]?.status).toBe("broken");
    expect(g.state.flags["brutet:aterkom"]).toBe(true);
    expect(g.state.known.lin).toContain("brutet:aterkom");
    expect(g.state.clock).toBe(635);
  });
});

describe("återskapning och idempotens", () => {
  it("samma händelser ger samma tillstånd", () => {
    const evs = [choose(0, "lova"), choose(1, "dröj")];
    expect(replay(course, evs).state).toEqual(replay(course, evs).state);
  });

  it("en händelse med fel nummer avvisas, så att en dubbelskickad handling inte sparas två gånger", () => {
    const g = step(course, newGame(course), choose(0, "lova"));
    expect(() => step(course, g, choose(0, "lova"))).toThrowError(EngineError);
    expect(g.state.promises).toHaveLength(1);
  });

  it("ett val som inte finns i scenen avvisas", () => {
    expect(() => step(course, newGame(course), choose(0, "hall"))).toThrow(/UNAVAILABLE/);
  });

  it("omvalsstacken har ett tak, så att långa omgångar inte bär en kopia av läget per val", () => {
    const g0 = newGame(course);
    const lang = { ...g0, stack: Array.from({ length: MAX_OMVAL + 5 }, () => g0.state) };
    const g = step(course, lang, choose(0, "lova"));
    expect(g.stack).toHaveLength(MAX_OMVAL);
    // Det senaste läget före valet ligger överst, så omval fungerar som förut.
    expect(g.stack[g.stack.length - 1]!.seq).toBe(0);
  });

  it("en annan innehållsversion avvisas", () => {
    const g = newGame(course);
    expect(() => step({ ...course, version: "2" }, g, choose(0, "lova"))).toThrow(/VERSION/);
  });
});

describe("bedömning", () => {
  it("bedömningen bygger på vad spelaren visste före valet", () => {
    const g = replay(course, [choose(0, "lova")]);
    // Spelaren fick veta om felet genom valet. Det var inte känt när beslutet fattades.
    expect(g.state.observations[0]?.basis).not.toContain("fel");
    expect(g.state.known.du).toContain("fel");
  });

  it("en ledtråd registreras som stöd", () => {
    const g = replay(course, [{ kind: "hint", seq: 0 }, choose(1, "lova")]);
    expect(g.state.observations.every((o) => o.supported)).toBe(true);
    expect(view(course, replay(course, [{ kind: "hint", seq: 0 }])).hint).toBe("Vem beslutar?");
  });

  it("ett omval i övning tar bort grenens följder och markerar scenen som stödd", () => {
    let g = replay(course, [choose(0, "lova")]);
    g = step(course, g, { kind: "undo", seq: 1 });
    expect(g.state.scene).toBe("a");
    expect(g.state.promises).toHaveLength(0);
    expect(g.state.supported).toContain("a");
    g = step(course, g, choose(2, "lova"));
    expect(g.state.observations.every((o) => o.supported)).toBe(true);
  });

  it("i ett prov ligger valen fast", () => {
    const g = replay(course, [
      choose(0, "lova"),
      choose(1, "hall"),
      choose(2, "o-ovn"),
      choose(3, "ok"),
      choose(4, "o-prov"),
      choose(5, "ok"),
    ]);
    expect(() => step(course, g, { kind: "undo", seq: 6 })).toThrow(/NO_UNDO/);
  });
});

describe("prov och kunskap per fall", () => {
  it("ett prov går inte att lämna med ett omval, inte ens före första svaret", () => {
    const g = replay(course, [
      choose(0, "lova"),
      choose(1, "hall"),
      choose(2, "o-ovn"),
      choose(3, "ok"),
      choose(4, "o-prov"),
    ]);
    expect(g.state.scene).toBe("prov");
    expect(view(course, g).canUndo).toBe(false);
    expect(() => step(course, g, { kind: "undo", seq: 5 })).toThrow(/NO_UNDO/);
  });

  it("spelvyn visar bara det spelaren fått veta i det aktuella fallet", () => {
    const g = replay(course, [choose(0, "lova")]);
    expect(knownBy(course, g, "du", "S1")).toContain("Det finns ett fel.");
    expect(knownBy(course, g, "du", "O1")).toEqual([]);
  });

  it("varje färdighet får ett begripligt besked, också när inga uppgifter återstår", () => {
    const g = replay(course, [choose(0, "lova"), choose(1, "hall"), choose(2, "o-ovn"), choose(3, "ok")]);
    const f = forklara(course, g.state)[0]!;
    expect(f.nasta).toBe("Prov");
    expect(f.saknas.length).toBeGreaterThan(0);
  });
});

describe("anpassning", () => {
  it("ett kriterium som bara delvis visats ger en riktad övning med motivering", () => {
    const g = replay(course, [choose(0, "lova"), choose(1, "hall")]);
    const recs = recommend(course, g.state);
    expect(recs.map((r) => r.offer.id)).toEqual(["o-ovn"]);
    expect(recs[0]?.why).toMatch(/tid/);
  });

  it("två självständiga fall varav ett prov ger godkänt", () => {
    const g = replay(course, [choose(0, "lova"), choose(1, "hall"), choose(2, "o-ovn"), choose(3, "ok")]);
    expect(summarize(course, g.state)[0]?.status).toBe("pagar");
    expect(recommend(course, g.state)[0]?.offer.id).toBe("o-prov");
    const done = step(course, step(course, g, choose(4, "o-prov")), choose(5, "ok"));
    expect(summarize(course, done.state)[0]?.status).toBe("godkand");
    expect(
      view(course, done)
        .choices.map((c) => c.id)
        .filter((x: string) => !/^(om|utforska)-/.test(x)),
    ).toEqual(["avsluta"]);
  });
});

describe("återblick och utforskning", () => {
  it("återblicken visar vad spelaren visste vid valet", () => {
    const g = replay(course, [choose(0, "lova"), choose(1, "dröj")]);
    const r = retrospect(course, g);
    expect(r.some((e) => e.kind === "folj" && /förföll/.test(e.text))).toBe(true);
  });

  it("utforskningen når alla scener utan återvändsgränder", () => {
    const rep = explore(course);
    expect(rep.deadEnds).toEqual([]);
    expect(rep.errors).toEqual([]);
    expect(rep.unreached).toEqual([]);
  });
});

// Samma kurs med arenor, ett sidouppdrag, ett kort, en medalj och ett diplom.
const meta: Course = {
  ...course,
  arenas: {
    naringsliv: { id: "naringsliv", label: "Näringsliv", intyg: true },
    offentlig: { id: "offentlig", label: "Offentlig sektor", intyg: true },
    familj: { id: "familj", label: "Familj", intyg: false },
  },
  cases: {
    S1: { id: "S1", title: "Start", arena: "naringsliv" },
    O1: { id: "O1", title: "Övning", arena: "naringsliv" },
    P1: { id: "P1", title: "Prov", arena: "naringsliv" },
    Q1: { id: "Q1", title: "Sidouppdrag", arena: "naringsliv" },
  },
  cards: { k1: { id: "k1", kind: "myt", title: "Myt", text: ["..."], refs: ["T28"] } },
  quests: [
    {
      id: "lin",
      kind: "reparera",
      who: "lin",
      label: "Prata med Lin",
      why: "Lin svarar kortare än förut.",
      scene: "sq",
      final: "sqslut",
      when: (c) => c.trust("lin") < 0,
    },
  ],
  medals: [
    {
      id: "relation",
      kind: "relation",
      label: "Lagade",
      text: "Du tog ett sidouppdrag för att reparera en relation.",
      earned: (m) => m.questsDone.some((q) => q.kind === "reparera"),
    },
    {
      id: "myt",
      kind: "fordjupning",
      label: "Mytjägare",
      text: "Du läste om en myt.",
      earned: (m) => m.cardKindsRead.includes("myt"),
    },
  ],
  diplomas: [{ id: "d1", label: "Diplom", kategori: "paverkan", steg: "B", skills: ["F1"], arenas: 2 }],
  scenes: {
    ...course.scenes,
    b: {
      ...course.scenes.b!,
      choices: [
        ...(course.scenes.b!.choices ?? []),
        {
          id: "ignorera",
          label: "Strunta i Lin",
          resolve: () => ({ effects: [{ t: "trust", who: "lin", d: -1 }], next: "knut" }),
        },
      ],
    },
    prov: {
      ...course.scenes.prov!,
      choices: [
        ...(course.scenes.prov!.choices ?? []),
        {
          id: "daligt",
          label: "Dåligt",
          resolve: () => ({
            observe: [
              { skill: "F1", crit: "K1", level: "ej", why: "" },
              { skill: "F1", crit: "K2", level: "ej", why: "" },
            ],
            next: "knut",
          }),
        },
      ],
    },
    sq: {
      id: "sq",
      case: "Q1",
      title: "Lin",
      mode: "ovning",
      body: () => [],
      choices: [
        {
          id: "be",
          label: "Be om ursäkt",
          resolve: () => ({
            effects: [
              { t: "trust", who: "lin", d: 2 },
              { t: "set", k: "bad", v: true },
              { t: "learn", who: ["du"], fact: "fel" },
              { t: "learn", who: ["lin"], fact: "ursakt" },
            ],
            next: "sqslut",
          }),
        },
        { id: "forklara", label: "Förklara dig", resolve: () => ({ next: "sqslut" }) },
      ],
    },
    sqslut: {
      id: "sqslut",
      case: "Q1",
      title: "Efter",
      mode: "ovning",
      body: () => [],
      choices: [{ id: "tillbaka", label: "Tillbaka", resolve: () => ({ next: "knut" }) }],
    },
  },
};

const read = (seq: number, card: string): GameEvent => ({ kind: "read", seq, card });
const godkandVag = [
  choose(0, "lova"),
  choose(1, "hall"),
  choose(2, "o-ovn"),
  choose(3, "ok"),
  choose(4, "o-prov"),
  choose(5, "ok"),
];

describe("arenor och diplom", () => {
  it("fall i en arena utan intyg syns men räknas inte mot godkänt", () => {
    const fam: Course = {
      ...meta,
      cases: { ...meta.cases, O1: { id: "O1", title: "Övning", arena: "familj" } },
    };
    const sum = summarize(fam, replay(fam, godkandVag).state)[0]!;
    const k2 = sum.crits.find((c) => c.crit.id === "K2")!;
    expect(k2.cases).toEqual(["P1"]);
    expect(k2.practiceCases).toEqual(["O1"]);
    expect(sum.status).toBe("pagar");
  });

  it("ett diplom kräver fler arenor även när färdigheten är godkänd", () => {
    const g = replay(meta, godkandVag);
    expect(summarize(meta, g.state)[0]?.status).toBe("godkand");
    const [d] = diplomas(meta, g.state);
    expect(d?.status).toBe("pagar");
    expect(d?.saknas.join(" ")).toContain("1 av 2 arenor");
    const tva: Course = {
      ...meta,
      cases: { ...meta.cases, O1: { id: "O1", title: "Övning", arena: "offentlig" } },
    };
    expect(diplomas(tva, replay(tva, godkandVag).state)[0]?.status).toBe("klart");
  });
});

describe("sidouppdrag och relationer", () => {
  it("ett reparationsuppdrag erbjuds bara när relationen blivit ansträngd", () => {
    const bra = replay(meta, [choose(0, "lova"), choose(1, "hall")]);
    expect(view(meta, bra).choices.map((c) => c.id)).not.toContain("sq-lin");
    const dalig = replay(meta, [choose(0, "lova"), choose(1, "ignorera")]);
    expect(relations(meta, dalig.state)).toEqual([
      { who: "lin", name: "Lin", value: -1, label: "anstrangd" },
    ]);
    expect(view(meta, dalig).choices.map((c) => c.id)).toContain("sq-lin");
  });

  it("uppdraget och medaljen räknas som genomförda oavsett hur det gick", () => {
    for (const val of ["be", "forklara"]) {
      const g = replay(meta, [choose(0, "lova"), choose(1, "ignorera"), choose(2, "sq-lin"), choose(3, val)]);
      expect(questDone(g.state, meta.quests![0]!)).toBe(true);
      expect(medals(meta, g.state).map((m) => m.id)).toContain("relation");
    }
  });
});

describe("fördjupningskort och medaljer", () => {
  it("att läsa ett kort sparas, påverkar inte berättelsen och överlever ett omval", () => {
    let g = replay(meta, [choose(0, "lova")]);
    const scene = g.state.scene;
    g = step(meta, g, read(1, "k1"));
    expect(g.state.opened).toEqual(["k1"]);
    expect(g.state.scene).toBe(scene);
    g = step(meta, g, { kind: "undo", seq: 2 });
    expect(g.state.opened).toEqual(["k1"]);
    expect(g.state.retries).toBe(1);
    expect(medals(meta, g.state).map((m) => m.id)).toContain("myt");
    expect(() => step(meta, g, read(3, "finns-inte"))).toThrowError(EngineError);
  });

  it("medaljernas underlag innehåller varken flaggor, förtroende eller bedömningar", () => {
    const f = medalFacts(meta, replay(meta, godkandVag).state);
    const keys = Object.keys(f);
    for (const forbjuden of ["flags", "trust", "observations", "known"])
      expect(keys).not.toContain(forbjuden);
    expect(f.arenas).toEqual(["naringsliv"]);
  });
});

describe("omtag och utveckling", () => {
  const efter = (g: ReturnType<typeof replay>, ...val: string[]) => {
    for (const v of val) g = step(meta, g, choose(g.state.seq, v));
    return g;
  };

  it("varje spelat fall går att göra om vid knutpunkten, och försöket räknas upp", () => {
    const g = replay(meta, godkandVag);
    expect(view(meta, g).choices.map((c) => c.id)).toEqual(expect.arrayContaining(["om-O1", "om-P1"]));
    const om = efter(g, "om-P1");
    expect(om.state.scene).toBe("prov");
    expect(view(meta, om).attempt).toBe(2);
  });

  it("det senaste försöket räknas: den som går bakåt syns, och spelet märker det", () => {
    const g = efter(replay(meta, godkandVag), "om-P1", "daligt");
    const sum = summarize(meta, g.state)[0]!;
    expect(sum.status).toBe("pagar");
    expect(sum.crits.every((c) => c.regressed)).toBe(true);
    const p1 = utveckling(meta, g.state).filter((u) => u.case === "P1" && u.crit === "K1");
    expect(p1.map((u) => [u.attempt, u.level])).toEqual([
      [1, "visat"],
      [2, "ej"],
    ]);
  });

  it("ett prov räknas som prov bara första gången: ett omtag som lyckas ger ett fall men inget prov", () => {
    const vag = [...godkandVag.slice(0, 5), choose(5, "daligt")];
    const g = efter(replay(meta, vag), "om-P1", "ok");
    const k1 = summarize(meta, g.state)[0]!.crits[0]!;
    expect(k1.cases).toContain("P1");
    expect(k1.provShown).toBe(false);
    expect(summarize(meta, g.state)[0]?.status).toBe("pagar");
  });

  it("ett omtag ersätter fallet, också förtroendet det ändrade, men läsningen ligger kvar", () => {
    const fore = replay(meta, [choose(0, "lova"), choose(1, "ignorera")]).state.trust.lin ?? 0;
    let g = replay(meta, [choose(0, "lova"), choose(1, "ignorera"), choose(2, "sq-lin"), choose(3, "be")]);
    g = efter(g, "tillbaka");
    expect(g.state.flags.bad).toBe(true);
    expect(g.state.known.lin).toContain("ursakt");
    g = efter(g, "om-Q1");
    expect(g.state.known.lin).not.toContain("ursakt");
    expect(g.state.flags.bad).toBeUndefined();
    expect(g.state.visited).not.toContain("sqslut");
    expect(g.state.attempts.Q1).toBe(2);
    expect(g.state.trust.lin ?? 0).toBe(fore);
    expect(g.state.trustLog.filter((x) => x.ersatt).length).toBeGreaterThan(0);
    // Faktan lärdes redan i S1. Att den nämns igen i Q1 gör inte att den glöms när Q1 görs om.
    expect(g.state.known.du ?? []).toContain("fel");
  });
});

describe("utforskande omspel", () => {
  const efter = (g: ReturnType<typeof replay>, ...val: string[]) => {
    for (const v of val) g = step(meta, g, choose(g.state.seq, v));
    return g;
  };
  it("en annan väg i ett spelat fall återställer allt vid knutpunkten och sparas som jämförelse", () => {
    let g = replay(meta, [choose(0, "lova"), choose(1, "ignorera"), choose(2, "sq-lin"), choose(3, "be")]);
    g = efter(g, "tillbaka");
    const fore = g.state;
    g = efter(g, "utforska-Q1");
    expect(g.state.utforskar?.case).toBe("Q1");
    expect(g.state.flags.bad).toBeUndefined();
    while (g.state.scene !== "knut") g = efter(g, view(meta, g).choices[0]!.id);
    expect(g.state.utforskar).toBeUndefined();
    expect(g.state.trust).toEqual(fore.trust);
    expect(g.state.trustLog).toEqual(fore.trustLog);
    expect(g.state.observations).toEqual(fore.observations);
    expect(g.state.flags).toEqual(fore.flags);
    expect(g.state.attempts).toEqual(fore.attempts);
    expect(g.state.utforskningar?.map((u) => u.case)).toEqual(["Q1"]);
    expect(g.state.seq).toBeGreaterThan(fore.seq);
  });
});

describe("historik och minnen", () => {
  const evs = [choose(0, "lova"), choose(1, "ignorera"), choose(2, "sq-lin"), choose(3, "be")];

  it("personens historik visar varje förändring, vad som ledde dit och var den vände", () => {
    const g = replay(meta, evs);
    const h = personHistorik(meta, g.state, "lin");
    expect(h.punkter.map((p) => [p.d, p.total, p.vandning])).toEqual([
      [-1, -1, true],
      [2, 1, true],
    ]);
    expect(h.punkter[0]?.scene).toBe("b");
    expect(h.lardes.map((x) => x.fact)).toContain("lofte:aterkom");
  });

  it("påverkan skiljer spelarens egna val från samband med andra personer", () => {
    const g = replay(meta, evs);
    const p = paverkan(g.state);
    expect(p.find((x) => x.from === "du" && x.to === "lin")).toMatchObject({
      d: 1,
      antal: 2,
      slag: "direkt",
    });
    expect(p.every((x) => x.slag === "direkt" || x.from !== x.to)).toBe(true);
  });

  it("ett minne återskapar scenen före valet, valet, vad spelaren visste och bedömningen", () => {
    const m = minne(meta, godkandVag, 0)!;
    expect(m.fore.sceneId).toBe("a");
    expect(m.fore.paragraphs[0]?.text).toBe("Allt verkar lugnt.");
    expect(m.val).toBe("Du lovade besked.");
    expect(m.bedomning.map((o) => o.crit)).toEqual(["K1", "K2"]);
    expect(m.efter.sceneId).toBe("b");
    expect(minne(meta, godkandVag, 99)).toBeNull();
  });
});

describe("anpassad svårighet och förklarade reaktioner", () => {
  const obs = (c: string, level: "visat" | "delvis" | "ej", crit = "K1") => ({
    skill: "F1",
    crit,
    level,
    why: "",
    seq: 0,
    scene: "x",
    case: c,
    mode: "ovning" as const,
    supported: false,
    basis: [],
    clock: 0,
    rules: "pilot-2",
    attempt: 1,
  });

  it("lite underlag ger normal svårighet, ofta visat ger utmaning, sällan visat ger stöd", () => {
    const s = newGame(meta).state;
    expect(svarighetFor(meta, s)).toBe("normal");
    s.observations = ["A", "B", "C", "D"].flatMap((c) => [obs(c, "ej"), obs(c, "delvis", "K2")]);
    expect(svarighetFor(meta, s)).toBe("stod");
    s.observations = ["A", "B", "C", "D"].flatMap((c) => [obs(c, "visat"), obs(c, "visat", "K2")]);
    expect(svarighetFor(meta, s)).toBe("utmaning");
  });

  it("svårigheten bestäms när fallet börjar, ligger fast i fallet och syns i spelvyn med en förklaring", () => {
    const g = replay(meta, godkandVag.slice(0, 3));
    const v = view(meta, g);
    expect(g.state.caseLevel.O1).toBe(v.svarighet);
    expect(v.svarighetText.length).toBeGreaterThan(10);
  });

  it("en förtroendeförändring kan bära ett skäl och en källa, och historiken visar dem", () => {
    const m2: Course = {
      ...meta,
      scenes: {
        ...meta.scenes,
        b: {
          ...meta.scenes.b!,
          choices: [
            {
              id: "ignorera",
              label: "Strunta i Lin",
              resolve: () => ({
                effects: [{ t: "trust", who: "lin", d: -1, why: "Lin fick inget besked.", refs: ["60"] }],
                next: "knut",
              }),
            },
          ],
        },
      },
    };
    const g = replay(m2, [choose(0, "lova"), choose(1, "ignorera")]);
    expect(personHistorik(m2, g.state, "lin").punkter[0]).toMatchObject({
      why: "Lin fick inget besked.",
      refs: ["60"],
    });
  });
});

describe("hoppa över och vad en uppgift bidrar med", () => {
  it("ett förslag går att hoppa över, och kommer tillbaka om inget annat finns", () => {
    const g = replay(meta, [choose(0, "lova"), choose(1, "hall")]);
    const forst = recommend(meta, g.state).map((r) => r.offer.id);
    expect(view(meta, g).choices.map((c) => c.id)).toContain(`hoppa-${forst[0]}`);
    const efter = step(meta, g, choose(2, `hoppa-${forst[0]}`));
    expect(efter.state.scene).toBe("knut");
    // En annan sorts uppgift tar platsen. Finns ingen kommer det överhoppade tillbaka, så att spelaren inte fastnar.
    const nu = recommend(meta, efter.state).map((r) => r.offer.id);
    expect(nu.length).toBeGreaterThan(0);
    expect(nu[0]).not.toBe(forst[0]);
  });

  it("bidraget skiljer nytt prov, övning, ny arena och övningsarena", () => {
    const s = newGame(meta).state;
    expect(
      bidrag(
        meta,
        s,
        meta.offers.find((o) => o.kind === "prov")!,
      ),
    ).toContain("provkravet");
    expect(
      bidrag(
        meta,
        s,
        meta.offers.find((o) => o.kind === "ovning")!,
      ),
    ).toContain("inget prov");
    const fam: Course = {
      ...meta,
      cases: { ...meta.cases, P1: { id: "P1", title: "Prov", arena: "familj" } },
    };
    expect(
      bidrag(
        fam,
        s,
        fam.offers.find((o) => o.kind === "prov")!,
      ),
    ).toContain("Övningsarena");
  });

  it("när antalet fall räcker men provet saknas säger beskedet det, inte 3 av 2", () => {
    const vag = [...godkandVag.slice(0, 5), choose(5, "daligt")];
    let g = replay(meta, vag);
    g = step(meta, g, choose(g.state.seq, "om-P1"));
    g = step(meta, g, choose(g.state.seq, "ok"));
    const text = forklara(meta, g.state)[0]!.saknas.join(" ");
    expect(text).not.toMatch(/\d+ av 2 fall/);
    expect(text).toContain("kravet på 2 fall är uppfyllt");
  });
});

describe("efterarbete och repetition", () => {
  it("efterarbete sparas per spelat fall, kortas av och räknas som reflektion, men inte för ospelade fall", () => {
    let g = replay(meta, godkandVag);
    g = step(meta, g, {
      kind: "efterarbete",
      seq: g.state.seq,
      case: "P1",
      bad: "Att jag skulle vänta",
      prova: "F1.K2",
    });
    expect(g.state.efterarbete.P1).toMatchObject({ bad: "Att jag skulle vänta", prova: "F1.K2" });
    expect(medalFacts(meta, g.state).reflections).toBeGreaterThanOrEqual(1);
    expect(() => step(meta, g, { kind: "efterarbete", seq: g.state.seq, case: "Q1" })).toThrowError(
      EngineError,
    );
  });

  it("en repetition erbjuds först när två andra fall spelats sedan fallet den följer upp", () => {
    const m: Course = {
      ...meta,
      offers: [
        ...meta.offers,
        {
          id: "o-rep",
          scene: "rep",
          kind: "repetition",
          skill: "",
          crits: [],
          label: "Repetition",
          efter: "O1",
        },
      ],
      scenes: {
        ...meta.scenes,
        rep: {
          id: "rep",
          case: "R1",
          title: "Repetition",
          mode: "ovning",
          body: () => [],
          choices: [{ id: "ok", label: "Ok", resolve: () => ({ next: "knut" }) }],
        },
      },
    };
    const g = replay(m, godkandVag);
    expect(recommend(m, g.state).map((r) => r.offer.id)).not.toContain("o-rep");
    const s2 = { ...g.state, visited: [...g.state.visited, "sq"] };
    const r = recommend(m, s2).find((x) => x.offer.id === "o-rep");
    expect(r?.why).toContain("efter en tid");
    expect(bidrag(m, s2, r!.offer)).toContain("Repetition");
  });
});

describe("uppskjutna uppgifter", () => {
  it("en överhoppad uppgift går att ta tillbaka, och kommer då tillbaka bland förslagen", () => {
    const g = replay(meta, [choose(0, "lova"), choose(1, "hall")]);
    const forst = recommend(meta, g.state)[0]!.offer.id;
    const hoppad = step(meta, g, choose(2, `hoppa-${forst}`));
    expect(view(meta, hoppad).choices.map((c) => c.id)).toContain(`ateruppta-${forst}`);
    const ater = step(meta, hoppad, choose(3, `ateruppta-${forst}`));
    expect(recommend(meta, ater.state)[0]?.offer.id).toBe(forst);
    expect(view(meta, ater).choices.map((c) => c.id)).not.toContain(`ateruppta-${forst}`);
  });
});

describe("ledarfrågorna", () => {
  it("sparas som versioner, kortas och kräver minst ett svar", () => {
    let g = replay(meta, []);
    g = step(meta, g, { kind: "ledarsyfte", seq: 0, vara: "  En som lyssnar  ", utveckla: "x".repeat(1200) });
    g = step(meta, g, { kind: "ledarsyfte", seq: 1, vara: "En som säger ifrån" });
    expect(g.state.ledarsyfte?.map((l) => l.vara)).toEqual(["En som lyssnar", "En som säger ifrån"]);
    expect(g.state.ledarsyfte?.[0]?.utveckla?.length).toBe(1000);
    expect(g.state.observations).toEqual([]);
    expect(() => step(meta, g, { kind: "ledarsyfte", seq: 2, vara: "   " })).toThrow();
  });
});

describe("klara fall", () => {
  it("ett fall räknas som klart när spelaren går från det till knutpunkten", () => {
    let g = replay(meta, [choose(0, "lova"), choose(1, "ignorera"), choose(2, "sq-lin"), choose(3, "be")]);
    expect(g.state.klara ?? []).not.toContain("Q1");
    g = step(meta, g, choose(g.state.seq, "tillbaka"));
    expect(g.state.klara).toContain("Q1");
  });
});

describe("säkerhet och vardagsexperiment", () => {
  it("säkerheten följer med observationen men ändrar inte nivån", () => {
    const utan = replay(meta, [choose(0, "lova")]);
    const med = replay(meta, [{ kind: "choose", seq: 0, choice: "lova", sakerhet: 80 }]);
    expect(med.state.observations.map((o) => o.level)).toEqual(utan.state.observations.map((o) => o.level));
    for (const o of med.state.observations) expect(o.sakerhet).toBe(80);
  });

  it("ett experiment kan påbörjas, bockas av och avslutas utan att påverka bedömningen", () => {
    let g = replay(meta, []);
    g = step(meta, g, { kind: "experiment", seq: 0, id: "x-r2", steg: [false, false, false] });
    g = step(meta, g, { kind: "experiment", seq: 1, id: "x-r2", steg: [true, false, true] });
    g = step(meta, g, {
      kind: "experiment",
      seq: 2,
      id: "x-r2",
      reflektion: "Hon sa mer än vanligt.",
      klar: true,
    });
    expect(g.state.experiment).toEqual([
      { id: "x-r2", start: 0, steg: [true, false, true], reflektion: "Hon sa mer än vanligt.", klar: 2 },
    ]);
    expect(g.state.observations).toEqual([]);
  });
});

describe("vägkartan", () => {
  it("visar vilken väg som räknas och vilka som är okända, utan bedömning", () => {
    const b = course.scenes.b!;
    const med: Course = {
      ...course,
      scenes: {
        ...course.scenes,
        b: {
          ...b,
          choices: b.choices!.map((c) => ({
            ...c,
            resolve: (x: Parameters<typeof c.resolve>[0]) => ({ ...c.resolve(x), log: c.label }),
          })),
        },
      },
    };
    const g = replay(med, [choose(0, "lova"), choose(1, "dröj")]);
    expect(g.state.log.find((l) => l.scene === "b")?.val).toBe("dröj");
    const k = vagkarta(med, g, "S1");
    expect(k).toHaveLength(1);
    expect(k[0]!.vagar.map((v) => [v.id, v.status])).toEqual([
      ["hall", "okand"],
      ["dröj", "din"],
    ]);
  });
});

describe("poäng", () => {
  const efter = (g: ReturnType<typeof replay>, ...val: string[]) => {
    for (const v of val) g = step(meta, g, choose(g.state.seq, v));
    return g;
  };

  it("valen ger graderade poäng, och totalen är valen plus engagemanget", () => {
    const p = poang(meta, replay(meta, godkandVag).state);
    expect(p.val).toBeGreaterThan(0);
    expect(p.total).toBe(p.val + p.engagemang);
    expect(p.fall).toBeGreaterThanOrEqual(2);
    const sämre = poang(meta, replay(meta, [...godkandVag.slice(0, 5), choose(5, "daligt")]).state);
    expect(sämre.val).toBeLessThan(p.val);
  });

  it("ett omtag ger inga nya poäng för valen: det senaste försöket räknas, också när det gick sämre", () => {
    const g = replay(meta, godkandVag);
    const fore = poang(meta, g.state).val;
    expect(poang(meta, efter(g, "om-P1", "ok").state).val).toBe(fore);
    expect(poang(meta, efter(g, "om-P1", "daligt").state).val).toBeLessThan(fore);
  });

  it("utvecklingen kräver tillräckligt många försök och jämför början med slutet", () => {
    const g = replay(meta, godkandVag);
    expect(poang(meta, g.state).utveckling).toBeNull();
    const kurva = poang(meta, efter(g, "om-P1", "daligt", "om-P1", "ok").state).kurva;
    expect(kurva.length).toBeGreaterThanOrEqual(3);
    expect(kurva.every((k) => k.snitt >= 0 && k.snitt <= POANGREGLER.niva.visat)).toBe(true);
  });

  it("poängen bygger bara på valen och på vad spelaren gjort, inte på förtroende eller flaggor", () => {
    const a = replay(meta, godkandVag).state;
    const b = { ...a, trust: { lin: -5 }, flags: { ...a.flags, nagot: true } };
    expect(poang(meta, b)).toEqual(poang(meta, a));
  });
});

describe("välj utmaningen", () => {
  const medLedtrad: Course = {
    ...meta,
    scenes: { ...meta.scenes, sq: { ...meta.scenes.sq!, hint: "Tänk på Lin." } },
  };
  // Relationen till Lin blir ansträngd, så sidouppdraget (en övning) erbjuds vid knutpunkten.
  const tillKnut = [choose(0, "lova"), choose(1, "ignorera")];
  const tillSq = view(medLedtrad, replay(medLedtrad, tillKnut)).choices.find((c) => c.id === "sq-lin");

  it("ett fall som påbörjas i utmaningsläget saknar ledtrådar och ger en medalj för valet, inte poäng", () => {
    expect(tillSq).toBeDefined();
    const vanlig = replay(medLedtrad, [...tillKnut, choose(2, tillSq!.id)]);
    expect(view(medLedtrad, vanlig).hintAvailable).toBe(true);
    const utm = replay(medLedtrad, [
      ...tillKnut,
      { kind: "utmaning", seq: 2, pa: true },
      choose(3, tillSq!.id),
    ]);
    const v = view(medLedtrad, utm);
    expect(v.svarighet).toBe("utmaning");
    expect(v.utmaning).toBe(true);
    expect(v.hintAvailable).toBe(false);
    expect(() => step(medLedtrad, utm, { kind: "hint", seq: 4 })).toThrow(/utmaningsläget/);
    expect(medalFacts(medLedtrad, utm.state).utmaningar).toBe(1);
    // Utmaningen ger inga extra poäng: samma val ger samma poäng.
    const a = efterVal(vanlig, "be");
    const b = efterVal(utm, "be");
    expect(poang(medLedtrad, b.state).val).toBe(poang(medLedtrad, a.state).val);
  });

  it("att lämna utmaningsläget gäller kommande fall", () => {
    const g = replay(medLedtrad, [
      ...tillKnut,
      { kind: "utmaning", seq: 2, pa: true },
      { kind: "utmaning", seq: 3, pa: false },
      choose(4, tillSq!.id),
    ]);
    expect(view(medLedtrad, g).utmaning).toBe(false);
    expect(view(medLedtrad, g).utmaningValt).toBe(false);
  });

  function efterVal(g: ReturnType<typeof replay>, id: string) {
    return step(medLedtrad, g, choose(g.state.seq, id));
  }
});

describe("veckans fall", () => {
  it("föreslår ett fall som spelats för en tid sedan, samma hela veckan, och aldrig utanför knutpunkten", () => {
    const g = replay(meta, godkandVag);
    expect(g.state.scene).toBe("knut");
    // S1, O1 och P1 är klara. Startfallet går inte att ta om, och P1 spelades senast: kvar är O1.
    const v = veckansFall(meta, g, "2026-v50");
    expect(v).toEqual({ case: "O1", title: "Övning", utforska: "utforska-O1", om: "om-O1" });
    expect(veckansFall(meta, g, "2026-v51")).toEqual(v);
    expect(veckansFall(meta, replay(meta, []), "2026-v50")).toBeNull();
  });

  it("väljer bland flera fall utifrån veckan, så att förslaget skiftar", () => {
    const g = replay(meta, godkandVag);
    const s = { ...g.state, klara: ["S1", "O1", "P1", "X", "Y"] };
    const veckor = Array.from(
      { length: 20 },
      (_, i) => veckansFall(meta, { ...g, state: s }, `2026-v${i}`)?.case,
    );
    // O1 och P1 går att ta om, och Y spelades senast: förslaget växlar mellan O1 och P1.
    for (const c of veckor) expect(["O1", "P1"]).toContain(c);
    expect(new Set(veckor).size).toBe(2);
  });
});

describe("persongalleriet", () => {
  it("räknar dem spelaren haft att göra med, en gång var, och aldrig spelaren själv", () => {
    const g = replay(meta, [choose(0, "lova"), choose(1, "ignorera")]);
    const m = mottaPersoner(meta, g.state);
    expect(m).toContain("lin");
    expect(m).not.toContain("du");
    expect(new Set(m).size).toBe(m.length);
    expect(mottaPersoner(meta, replay(meta, []).state)).toEqual([]);
  });
});

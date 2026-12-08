import { describe, expect, it } from "vitest";
import {
  EngineError,
  explore,
  forklara,
  knownBy,
  newGame,
  recommend,
  replay,
  retrospect,
  step,
  summarize,
  view,
  type Course,
  type GameEvent,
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
    expect(view(course, done).choices.map((c) => c.id)).toEqual(["avsluta"]);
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

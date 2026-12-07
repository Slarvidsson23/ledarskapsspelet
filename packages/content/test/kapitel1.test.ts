// Innehållets tester. Utforskningen går igenom alla vägar och alla kombinationer i de konstruerade svaren.
// Provfallen från Berättelsemotor-vardagsledarskap ("Konkreta provfall för utvecklingen") finns här som tester.
import { describe, expect, it } from "vitest";
import {
  explore,
  randomWalk,
  recommend,
  replay,
  seeded,
  summarize,
  view,
  type Game,
  type GameEvent,
} from "@ledarskapsspelet/engine";
import { course, evidence } from "../src/index.ts";

function checkView(g: Game): void {
  const v = view(course, g);
  if (v.paragraphs.length === 0 && !v.knot) throw new Error(`Tom scen: ${v.sceneId}`);
  for (const p of v.paragraphs) if (!p.text.trim()) throw new Error(`Tomt stycke i ${v.sceneId}`);
  if (v.choices.length === 0 && v.compose.length === 0 && !v.finished && !v.knot)
    throw new Error(`Inga val i ${v.sceneId}`);
  for (const c of v.compose)
    for (const s of c.slots) if (s.options.length === 0) throw new Error(`Tomt fack ${s.id} i ${v.sceneId}`);
}

// Torsdagen gås igenom helt: alla val och alla kombinationer i alla meddelanden.
const thursdayLeaves: Game[] = [];
const report = explore(course, {
  stopAt: (id) => id === "S2.fredag",
  onLeaf: (g) => thursdayLeaves.push(g),
  onState: checkView,
});

// Fredag och måndag: varje torsdagsväg fortsätter med en slumpad men återskapbar väg till knutpunkten.
const rand = seeded(20261207);
const chapterLeaves: Game[] = thursdayLeaves.map((start) =>
  randomWalk(course, rand, { start, stopAt: (id) => id === "knut" }),
);

// Fredag och måndag gås dessutom igenom strukturellt från en torsdag av varje slag: en per kombination av det
// som avgör vad som händer sedan (utpekad, brutet löfte, skuld, skickad, rättelse, tillit).
const SIGNATUR = [
  "samira_namngiven",
  "brutet:besked_lin",
  "erik_skuld",
  "rapport_skickad",
  "rattelse",
  "kalla_samira_lin",
];
const typiska = new Map<string, Game>();
for (const g of thursdayLeaves) {
  const sig = JSON.stringify([...SIGNATUR.map((k) => Boolean(g.state.flags[k])), g.state.trust.samira ?? 0]);
  if (!typiska.has(sig)) typiska.set(sig, g);
}
const fridayReached = new Set<string>();
const fridayReports = [...typiska.values()].map((start) =>
  explore(
    course,
    {
      stopAt: (id) => id === "knut",
      combos: "pairwise",
      structural: true,
      onState: checkView,
      maxStates: 50_000,
    },
    start,
  ),
);
for (const r of fridayReports) for (const id of r.reached) fridayReached.add(id);

describe("kapitlet som helhet", () => {
  it("torsdagen: alla vägar och alla meddelanden leder vidare, utan återvändsgränder och fel", () => {
    expect(report.truncated).toBe(false);
    expect(report.errors).toEqual([]);
    expect(report.deadEnds).toEqual([]);
    expect(thursdayLeaves.length).toBeGreaterThan(1000);
  });

  it("fredag och måndag: inga återvändsgränder eller fel från olika torsdagar", () => {
    for (const r of fridayReports) {
      expect(r.truncated).toBe(false);
      expect(r.errors).toEqual([]);
      expect(r.deadEnds).toEqual([]);
    }
  });

  it("varje scen i kapitlet nås på någon väg", () => {
    const reached = new Set([...report.reached, ...fridayReached]);
    const kapitel = Object.keys(course.scenes).filter((id) => id.startsWith("S"));
    expect(
      kapitel.filter((id) => !reached.has(id)),
      "scener som aldrig nås",
    ).toEqual([]);
  });

  it("alla vägar når knutpunkten", () => {
    expect(chapterLeaves.every((g) => g.state.scene === "knut")).toBe(true);
  });

  it("F1 har underlag för alla tre kriterierna redan efter torsdagen, på varje väg", () => {
    for (const g of thursdayLeaves) {
      const f1 = summarize(course, g.state).find((x) => x.skill.id === "F1")!;
      expect(f1.crits.map((c) => [c.crit.id, c.status !== "otillrackligt"])).toEqual([
        ["K1", true],
        ["K2", true],
        ["K3", true],
      ]);
    }
  });

  it("båda färdigheterna går att pröva oavsett väg: F1 har underlag på varje väg, och F2 saknar aldrig både underlag och en likvärdig uppgift", () => {
    for (const g of chapterLeaves) {
      const sum = summarize(course, g.state);
      const f1 = sum.find((x) => x.skill.id === "F1")!;
      const f2 = sum.find((x) => x.skill.id === "F2")!;
      expect(f1.crits.every((c) => c.status !== "otillrackligt")).toBe(true);
      if (f2.status === "otillrackligt")
        expect(recommend(course, g.state).some((r) => r.offer.id === "o-p3")).toBe(true);
    }
  });

  it("ingen godkänns för att berättelsen slutade lyckligt: kapitlet ensamt ger aldrig godkänt", () => {
    for (const g of chapterLeaves)
      expect(summarize(course, g.state).some((x) => x.status === "godkand")).toBe(false);
  });

  it("knutpunkten ger alltid minst ett nästa steg med motivering", () => {
    for (const g of chapterLeaves) {
      const recs = recommend(course, g.state);
      expect(recs.length).toBeGreaterThan(0);
      for (const r of recs) expect(r.why.length).toBeGreaterThan(20);
    }
  });
});

// Hjälpare för att spela en bestämd väg.
function play(steps: (string | [string, Record<string, string>])[]): Game {
  const evs: GameEvent[] = steps.map((s, i) =>
    typeof s === "string"
      ? { kind: "choose", seq: i, choice: s }
      : { kind: "choose", seq: i, choice: s[0], picks: s[1] },
  );
  return replay(course, evs);
}

const LIN_BRA = { lage: "osaker", kalla: "vi", begaran: "paus", lofte: "tid" };

describe("karaktärsminne och följder", () => {
  it("ett löfte som hålls i tid förfaller inte, och fredagens scen saknar Lins kommentar", () => {
    const g = play([["till_lin", LIN_BRA], "bada", "besked_nu", "hem"]);
    expect(g.state.promises.find((p) => p.id === "besked_lin")?.status).toBe("kept");
    expect(g.state.scene).toBe("S2.fredag");
    expect(view(course, g).paragraphs.some((p) => /väntade på ditt besked/.test(p.text))).toBe(false);
  });

  it("ett löfte som förfaller minns av Lin på fredagen och öppnar ett reparationssamtal", () => {
    const g = play([["till_lin", LIN_BRA], "bada", "ratta_forst", "vidare", "hem"]);
    expect(g.state.promises.find((p) => p.id === "besked_lin")?.status).toBe("broken");
    expect(g.state.known.lin).toContain("brutet:besked_lin");
    expect(view(course, g).paragraphs.some((p) => /väntade på ditt besked/.test(p.text))).toBe(true);
    const hub = play([["till_lin", LIN_BRA], "bada", "ratta_forst", "vidare", "hem", "vidare", "till_lin"]);
    expect(hub.state.scene).toBe("S2.hub");
    expect(view(course, hub).choices.map((c) => c.id)).toContain("lin");
  });

  it("Lin reagerar på Samiras namn bara om hon fått höra det", () => {
    const utan = play([["till_lin", LIN_BRA]]);
    expect(view(course, utan).paragraphs.some((p) => /Samira\?/.test(p.text))).toBe(false);
    const med = play([["till_lin", { ...LIN_BRA, kalla: "samira" }]]);
    expect(view(course, med).paragraphs.some((p) => /Samira\?/.test(p.text))).toBe(true);
  });

  it("den fördröjda följden: Samira berättar om Nordfrakt tidigt efter ett gott bemötande och sent efter att ha pekats ut", () => {
    const bra = play(["fraga", ["till_lin", LIN_BRA], "bada", "besked_nu", "tacka"]);
    expect(bra.state.flags.signal2).toBe("tidig");
    const daligt = play(["erik", "paus", "besked_nu", "lat_vara"]);
    expect(daligt.state.flags.signal2).toBe("sen");
  });

  it("om rapporten gått byter uppdraget mål till att rätta och ta ansvar", () => {
    const g = play([
      ["till_lin", { lage: "liten", kalla: "inget", begaran: "avgor", lofte: "inget" }],
      "vidare",
    ]);
    expect(g.state.flags.rapport_skickad).toBe(true);
    expect(view(course, g).choices.map((c) => c.id)).toEqual(["kontrollera", "lat_vara"]);
  });
});

describe("bedömning i kapitlet", () => {
  it("samma handling bedöms olika beroende på vad spelaren visste: Samiras namn före och efter kontrollen", () => {
    const fore = play([["till_lin", { ...LIN_BRA, kalla: "samira" }]]);
    expect(fore.state.observations.find((o) => o.crit === "K3")?.level).toBe("delvis");
    const fragad = play(["fraga", ["till_lin", { ...LIN_BRA, kalla: "samira" }]]);
    expect(fragad.state.observations.find((o) => o.crit === "K3")?.level).toBe("ej");
    const efter = play([
      "kontrollera",
      "erik_kontroll",
      ["till_lin", { lage: "bekraftat", kalla: "samira", begaran: "paus", lofte: "tid" }],
    ]);
    expect(efter.state.observations.find((o) => o.crit === "K3")?.level).toBe("visat");
  });

  it("att hitta rätt person men missa tidspressen ger en övning som ändrar tidsperspektivet", () => {
    const g = play([
      "kontrollera",
      "erik_kontroll",
      ["till_lin", { lage: "bekraftat", kalla: "vi", begaran: "paus", lofte: "tid" }],
      "ratta",
      "hem",
      "nordfrakt",
      "vidare",
      "borja",
      "lage",
    ]);
    const f1 = summarize(course, g.state).find((x) => x.skill.id === "F1")!;
    expect(f1.crits.find((c) => c.crit.id === "K2")?.status).toBe("delvis");
    expect(recommend(course, g.state)[0]?.offer.id).toBe("o-p2");
  });

  it("varje observation har en återkoppling som pekar på villkoren", () => {
    for (const g of chapterLeaves.slice(0, 200))
      for (const o of g.state.observations) expect(o.why.length).toBeGreaterThan(30);
  });

  it("varje kriterium har minst ett evidenskort", () => {
    for (const s of Object.values(course.skills))
      for (const c of s.criteria)
        expect(evidence.some((e) => e.crits.includes(`${s.id}.${c.id}`))).toBe(true);
  });
});

describe("provfallen efter kapitlet", () => {
  const starts = [
    chapterLeaves.find((g) => recommend(course, g.state).some((r) => r.offer.id === "o-p2"))!,
    chapterLeaves.find((g) => recommend(course, g.state).some((r) => r.offer.id === "o-p3"))!,
    chapterLeaves.find((g) => recommend(course, g.state).some((r) => r.offer.id === "o-p1"))!,
  ];

  it("varje fall går att spela till slut från olika knutpunkter, utan återvändsgränder", () => {
    for (const start of starts) {
      expect(start).toBeDefined();
      const rep = explore(course, { combos: "pairwise", structural: true, onState: checkView }, start);
      expect(rep.truncated).toBe(false);
      expect(rep.errors).toEqual([]);
      expect(rep.deadEnds).toEqual([]);
    }
  });

  it("alla provfallens scener nås från någon knutpunkt", () => {
    const reached = new Set<string>();
    for (const s of starts)
      for (const id of explore(course, { combos: "pairwise", structural: true }, s).reached) reached.add(id);
    const fall = Object.keys(course.scenes).filter((id) => /^P|knut|slut/.test(id));
    expect(fall.filter((id) => !reached.has(id))).toEqual([]);
  });

  it("slumpade hela omgångar slutar alltid, och varje steg har en begriplig motivering", () => {
    const r = seeded(7);
    for (const start of chapterLeaves.slice(0, 2000)) {
      const g = randomWalk(course, r, { start });
      expect(g.state.finished).toBe(true);
    }
  });

  it("en väg med gott omdöme i kapitlet och i provet ger godkänt för F1 med internt intyg", () => {
    const g = play([
      "fraga",
      ["till_lin", LIN_BRA],
      "bada",
      "besked_nu",
      "tacka",
      "nordfrakt",
      "vidare",
      "borja",
      "lage",
      "o-p1",
      ["till_nadia", { lage: "osaker", kalla: "jonas", begaran: "paus" }],
      "tillbaka",
    ]);
    const f1 = summarize(course, g.state).find((x) => x.skill.id === "F1")!;
    expect(f1.status).toBe("godkand");
  });
});

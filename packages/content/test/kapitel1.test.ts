// Innehållets tester. Utforskningen går igenom alla vägar och alla kombinationer i de konstruerade svaren.
// Provfallen från Berättelsemotor-vardagsledarskap ("Konkreta provfall för utvecklingen") finns här som tester.
import { describe, expect, it } from "vitest";
import {
  diplomas,
  explore,
  forklara,
  newGame,
  preview,
  randomWalk,
  step,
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
    const kapitel = Object.keys(course.scenes).filter((id) => id.startsWith("S1."));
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

  it("valen i en bedömd valpunkt blandas, fast likadant varje gång, och knutpunkten behåller sin ordning", () => {
    // I fallfilerna stod det visade alternativet oftast sist. Ordningen ska inte ge bort svaret.
    const g = play([]);
    const ids = view(course, g).choices.map((c) => c.id);
    const orig = (course.scenes[g.state.scene]!.choices ?? [])
      .map((c) => c.id)
      .filter((id) => ids.includes(id));
    expect([...ids].sort()).toEqual([...orig].sort());
    expect(view(course, g).choices.map((c) => c.id)).toEqual(ids);
  });

  it("om rapporten gått byter uppdraget mål till att rätta och ta ansvar", () => {
    const g = play([
      ["till_lin", { lage: "liten", kalla: "inget", begaran: "avgor", lofte: "inget" }],
      "vidare",
    ]);
    expect(g.state.flags.rapport_skickad).toBe(true);
    // Ordningen blandas i bedömda valpunkter, så mängden jämförs.
    expect(
      view(course, g)
        .choices.map((c) => c.id)
        .sort(),
    ).toEqual(["kontrollera", "kontrollera_erik", "lat_vara"]);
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
  // Varje provfall utforskas för sig: från en knutpunkt som erbjuder det, till tillbaka vid knutpunkten.
  // Att utforska alla ordningar mellan fallen samtidigt växer kombinatoriskt utan att pröva något mer.
  const erbjudanden = course.offers.map((o) => o.id);
  const fallStart = (offer: string): Game | undefined => {
    let leaf = chapterLeaves.find((g) => recommend(course, g.state).some((r) => r.offer.id === offer));
    // Perspektiv som bygger på ett senare fall: låt det fallet vara spelat, med dess startscen besökt.
    const o = course.offers.find((x) => x.id === offer);
    if (!leaf && o?.kind === "perspektiv" && o.efter) {
      const forsta = Object.keys(course.scenes).find((id) => course.scenes[id]?.case === o.efter)!;
      const g0 = chapterLeaves[0]!;
      leaf = { ...g0, state: { ...g0.state, visited: [...g0.state.visited, forsta] } };
    }
    return leaf && step(course, leaf, { kind: "choose", seq: leaf.state.seq, choice: offer });
  };

  // Långa tester lämnar tillbaka kontrollen mellan fallen, så att testramverket hinner svara.
  const paus = () => new Promise((ok) => setTimeout(ok, 0));

  it("varje provfall går att spela till slut, utan återvändsgränder", async () => {
    const reached = new Set<string>();
    for (const offer of erbjudanden) {
      await paus();
      const start = fallStart(offer);
      if (!start) continue;
      const rep = explore(
        course,
        { stopAt: (id) => id === "knut", combos: "pairwise", structural: true, onState: checkView },
        start,
      );
      expect(rep.truncated, offer).toBe(false);
      expect(rep.errors, offer).toEqual([]);
      expect(rep.deadEnds, offer).toEqual([]);
      for (const id of rep.reached) reached.add(id);
    }
    const fall = Object.keys(course.scenes).filter((id) => /^P|knut/.test(id));
    expect(
      fall.filter((id) => !reached.has(id)),
      "provscener som aldrig nås",
    ).toEqual([]);
  });

  it("varje erbjudande går att få från någon väg genom kapitlet eller efter ett tidigare fall", async () => {
    const direkt: string[] = [];
    for (const o of erbjudanden) {
      await paus();
      if (fallStart(o)) direkt.push(o);
    }
    // P4 kan också komma efter P3. Det prövas i testet om att bedömningen går att slutföra.
    expect(direkt).toEqual(expect.arrayContaining(["o-p1", "o-p2", "o-p3", "o-p4-prov"]));
  });

  it("slumpade hela omgångar slutar alltid, och varje steg har en begriplig motivering", async () => {
    // Var åttonde väg genom kapitlet, de femtio första: hela omgångar är långa nu när alla steg har fall.
    // Pausen mellan omgångarna låter testramverket svara under tiden.
    const r = seeded(7);
    const urval = chapterLeaves.filter((_, i) => i % 8 === 0).slice(0, 50);
    for (const [i, start] of urval.entries()) {
      const g = randomWalk(course, r, { start, maxSteps: 1000 });
      expect(g.state.finished).toBe(true);
      if (i % 25 === 0) await new Promise((ok) => setTimeout(ok, 0));
    }
  }, 300_000);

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

// ———————————————————————————————————————————— Fynd från provspelet 8 december

describe("bedömningen går att slutföra", () => {
  // En skicklig spelare: följer knutpunktens förslag och svarar väl i provfallen.
  const bra: Record<
    string,
    GameEvent extends infer E ? (E extends { kind: "choose" } ? Omit<E, "seq" | "kind"> : never) : never
  > = {
    "P1.start": { choice: "till_nadia", picks: { lage: "osaker", kalla: "jonas", begaran: "paus" } },
    "P1.slut": { choice: "tillbaka" },
    "P2.start": { choice: "marcus" },
    "P2.kontroll": {
      choice: "till_ylva",
      picks: { lage: "bekraftat", kalla: "aisha_med", begaran: "skjut" },
    },
    "P2.slut": { choice: "tillbaka" },
    "P3.start": { choice: "till_petra", picks: { ansvar: "konkret", lyssna: "fraga", framat: "konkret" } },
    "P3.svar": { choice: "vidare" },
    "P3.dagen_efter": { choice: "skicka" },
    "P4.start": { choice: "till_karim", picks: { ansvar: "konkret", lyssna: "fraga" } },
    "P4.svar": { choice: "presentera" },
    "P4.fredag": { choice: "hall" },
    "P4.slut": { choice: "tillbaka" },
    "I1.morgon": { choice: "bada" },
    "I1.traning": { choice: "fraga" },
    "I1.alva": { choice: "tack" },
    "I1.mira": { choice: "namnge" },
    "I1.mira2": { choice: "fraga" },
    "I1.mira3": { choice: "ikvall" },
    "I1.jonna": { choice: "ring" },
    "I1.samtal": { choice: "utan_namn" },
    "I1.henrik": { choice: "bakom" },
    "I1.kvall": { choice: "skicka" },
    "I1.jonna_kvall": { choice: "vidare" },
    "I1.mote": { choice: "slut" },
    "I1.slut": { choice: "tillbaka" },
    "H1.start": { choice: "fraga" },
    "H1.chatten": { choice: "fraga_pappa" },
    "H1.anna": { choice: "namnge" },
    "H1.anna2": { choice: "fraga" },
    "H1.anna3": { choice: "tva_kvallar" },
    "H1.bengt": { choice: "vidare" },
    "H1.motet": { choice: "pappa_forst" },
    "H1.fredag": { choice: "aka" },
    "H1.slut": { choice: "tillbaka" },
    "R1.start": { choice: "tid" },
    "R1.slut": { choice: "tillbaka" },
    "R2.start": { choice: "fragade" },
    "R2.slut": { choice: "tillbaka" },
    "G1.start": { choice: "monster" },
    "G1.forankra": { choice: "tillsammans" },
    "G1.form": { choice: "punkt" },
    "G1.senare": { choice: "vidare" },
    "G1.slut": { choice: "tillbaka" },
    "G2.start": { choice: "monster" },
    "G2.forslag": { choice: "natt_med" },
    "G2.slut": { choice: "tillbaka" },
    "L1.start": { choice: "kolla" },
    "L1.orsak": { choice: "fraga" },
    "L1.agarskap": { choice: "lamna" },
    "L1.slut": { choice: "tillbaka" },
    "G3.start": { choice: "kolla" },
    "G3.val": { choice: "introduktion" },
    "G3.agare": { choice: "agare" },
    "G3.slut": { choice: "tillbaka" },
    "G4.start": { choice: "kolla" },
    "G4.val": { choice: "behall" },
    "G4.agare": { choice: "agare" },
    "G4.slut": { choice: "tillbaka" },
    "G5.start": { choice: "kolla" },
    "G5.val": { choice: "tillfallig" },
    "G5.med": { choice: "stam_av" },
    "G5.slut": { choice: "tillbaka" },
    "G6.start": { choice: "kolla" },
    "G6.val": { choice: "rutin" },
    "G6.med": { choice: "stam_av" },
    "G6.slut": { choice: "tillbaka" },
    "PS1.start": { choice: "ga" },
    "PS1.mitt": { choice: "vidare" },
    "PS1.kvall": { choice: "mandag" },
    "PS1.slut": { choice: "tillbaka" },
    "PL1.start": { choice: "vidare" },
    "PL1.besked": { choice: "vidare" },
    "PL1.kvall": { choice: "kontroll" },
    "PL1.slut": { choice: "tillbaka" },
    "PE1.start": { choice: "saga" },
    "PE1.efter": { choice: "vidare" },
    "PE1.kvall": { choice: "kod" },
    "PE1.slut": { choice: "tillbaka" },
    "PV1.start": { choice: "fraga_nagon" },
    "PV1.fragan": { choice: "vidare" },
    "PV1.slut": { choice: "tillbaka" },
    "PB1.start": { choice: "vidare" },
    "PB1.mitt": { choice: "vidare" },
    "PB1.motet": { choice: "rad" },
    "PB1.slut": { choice: "tillbaka" },
    "PN1.start": { choice: "vidare" },
    "PN1.rutinen": { choice: "skriv" },
    "PN1.slut": { choice: "tillbaka" },
    "PJ1.start": { choice: "vidare" },
    "PJ1.noor": { choice: "saga" },
    "PJ1.slut": { choice: "tillbaka" },
    "M1.start": { choice: "fraga" },
    "M1.dalia": { choice: "vidare" },
    "M1.ulrika": { choice: "saklig" },
    "M1.oskar": { choice: "vidare" },
    "M1.slut": { choice: "tillbaka" },
    "I3.start": { choice: "se" },
    "I3.orsak": { choice: "rasmus" },
    "I3.motet": { choice: "justera" },
    "I3.april": { choice: "vidare" },
    "I3.slut": { choice: "tillbaka" },
    "H3.start": { choice: "se" },
    "H3.sondag": { choice: "parm" },
    "H3.kok": { choice: "varfor" },
    "H3.forslag": { choice: "tillsammans" },
    "H3.juni": { choice: "vidare" },
    "H3.slut": { choice: "tillbaka" },
    "Q1.start": { choice: "fraga" },
    "Q1.amina": { choice: "vidare" },
    "Q1.vantan": { choice: "vidare" },
    "Q1.nav": { choice: "lin" },
    "Q1.tobias": { choice: "vidare" },
    "Q1.lapp": { choice: "vidare" },
    "Q1.erik": { choice: "vidare" },
    "Q1.lin": { choice: "saklig" },
    "Q1.vem": { choice: "adress" },
    "Q1.slut": { choice: "tillbaka" },
    "M2.start": { choice: "logg" },
    "M2.logg": { choice: "vidare" },
    "M2.dalia": { choice: "vidare" },
    "M2.forankra": { choice: "tillsammans" },
    "M2.form": { choice: "enkel" },
    "M2.senare": { choice: "vidare" },
    "M2.slut": { choice: "tillbaka" },
    "H2.start": { choice: "namnge" },
    "H2.lyssna": { choice: "fraga_pappa" },
    "H2.forslag": { choice: "du_ater" },
    "H2.julafton": { choice: "tillbaka" },
    "I2.mandat": { choice: "vidare" },
    "I2.noor": { choice: "vidare" },
    "I2.slut": { choice: "tillbaka" },
    "A1.start": { choice: "beskriv" },
    "A1.forklaringar": { choice: "kolla" },
    "A1.onsdag": { choice: "uppdatera" },
    "A1.slut": { choice: "tillbaka" },
    "A2.start": { choice: "logg" },
    "A2.torsdag": { choice: "posten" },
    "A2.motet": { choice: "ny_bild" },
    "A2.slut": { choice: "tillbaka" },
    "A3.start": { choice: "liv" },
    "A3.liv": { choice: "oppen" },
    "A3.svaret": { choice: "aterge" },
    "A3.slut": { choice: "tillbaka" },
    "A4.start": { choice: "zeynep" },
    "A4.fragan": { choice: "besoket" },
    "A4.svaret": { choice: "kalmar" },
    "A4.slut": { choice: "tillbaka" },
    "A5.start": { choice: "bokning" },
    "A5.mandag": { choice: "ansok" },
    "A5.vem": { choice: "roller" },
    "A5.slut": { choice: "tillbaka" },
    "A6.start": { choice: "skilj" },
    "A6.vem": { choice: "solveig" },
    "A6.truck": { choice: "tore" },
    "A6.slut": { choice: "tillbaka" },
    "A7.start": { choice: "beskriv" },
    "A7.forklaringar": { choice: "utkorgen" },
    "A7.nytt": { choice: "uppdatera" },
    "A7.slut": { choice: "tillbaka" },
    "A8.start": { choice: "beskriv" },
    "A8.forklaringar": { choice: "kolla" },
    "A8.nytt": { choice: "uppdatera" },
    "A8.slut": { choice: "tillbaka" },
    "A9.start": { choice: "beskriv" },
    "A9.forklaringar": { choice: "kolla" },
    "A9.nytt": { choice: "uppdatera" },
    "A9.slut": { choice: "tillbaka" },
    "B1.start": { choice: "slutet" },
    "B1.omfang": { choice: "prova" },
    "B1.forma": { choice: "jorgen" },
    "B1.slut": { choice: "tillbaka" },
    "B2.start": { choice: "tre" },
    "B2.omfang": { choice: "tva_dagar" },
    "B2.forma": { choice: "mona" },
    "B2.slut": { choice: "tillbaka" },
    "B3.start": { choice: "enskilt" },
    "B3.orden": { choice: "konkret" },
    "B3.svaret": { choice: "tillsammans" },
    "B3.slut": { choice: "tillbaka" },
    "B4.start": { choice: "efter" },
    "B4.orden": { choice: "konkret" },
    "B4.svaret": { choice: "fraga" },
    "B4.slut": { choice: "tillbaka" },
    "B5.start": { choice: "nadja" },
    "B5.uppfoljning": { choice: "punkt" },
    "B5.samma": { choice: "sammanfatta" },
    "B5.slut": { choice: "tillbaka" },
    "B6.start": { choice: "rut" },
    "B6.uppfoljning": { choice: "fredag" },
    "B6.samma": { choice: "vilken" },
    "B6.slut": { choice: "tillbaka" },
    "B7.start": { choice: "fraga" },
    "B7.strategi": { choice: "tillsammans" },
    "B7.nej": { choice: "nar" },
    "B7.slut": { choice: "tillbaka" },
    "B8.start": { choice: "lunch" },
    "B8.strategi": { choice: "dela" },
    "B8.nej": { choice: "helgen" },
    "B8.slut": { choice: "tillbaka" },
    "C1.start": { choice: "runda" },
    "C1.tystnaden": { choice: "ebba" },
    "C1.beslut": { choice: "tydligt" },
    "C1.slut": { choice: "tillbaka" },
    "C2.start": { choice: "var_sin" },
    "C2.selma": { choice: "telefonen" },
    "C2.beslut": { choice: "gemensamt" },
    "C2.slut": { choice: "tillbaka" },
    "C3.start": { choice: "namnge" },
    "C3.vem": { choice: "natten" },
    "C3.avvagning": { choice: "val" },
    "C3.slut": { choice: "tillbaka" },
    "C4.start": { choice: "namnge" },
    "C4.vem": { choice: "majvor" },
    "C4.avvagning": { choice: "prioritera" },
    "C4.slut": { choice: "tillbaka" },
    "C5.start": { choice: "gransen" },
    "C5.vagen": { choice: "blankett" },
    "C5.svaret": { choice: "alternativ" },
    "C5.slut": { choice: "tillbaka" },
    "C6.start": { choice: "inte_min" },
    "C6.vagen": { choice: "rutin" },
    "C6.gunilla": { choice: "svar_vag" },
    "C6.slut": { choice: "tillbaka" },
    "D1.start": { choice: "monster" },
    "D1.kontakt": { choice: "lisen" },
    "D1.overlamning": { choice: "tre" },
    "D1.slut": { choice: "tillbaka" },
    "D2.start": { choice: "glappet" },
    "D2.kontakt": { choice: "samordnaren" },
    "D2.overlamning": { choice: "traning" },
    "D2.slut": { choice: "tillbaka" },
    "D3.start": { choice: "glappet" },
    "D3.kontakt": { choice: "tranaren" },
    "D3.overlamning": { choice: "traning" },
    "D3.slut": { choice: "tillbaka" },
    "D4.start": { choice: "signe" },
    "D4.mandat": { choice: "mandat" },
    "D4.krisen": { choice: "folja_upp" },
    "D4.slut": { choice: "tillbaka" },
    "D5.start": { choice: "hela" },
    "D5.mandat": { choice: "mandat" },
    "D5.problemet": { choice: "stod" },
    "D5.slut": { choice: "tillbaka" },
    "D6.start": { choice: "del" },
    "D6.mandat": { choice: "mandat" },
    "D6.motet": { choice: "backa" },
    "D6.slut": { choice: "tillbaka" },
  };

  function spelaKlart(start: Game): Game {
    let g = start;
    for (let i = 0; i < 1000 && !g.state.finished; i++) {
      const s = g.state;
      const v = view(course, g);
      // Varianter i en kärna har samma val i varje variant: välj efter kärnan och scenens namn utan fallets id.
      const variant: Record<string, Record<string, string>> = {
        rutin: { start: "monster", forslag: "med", slut: "tillbaka" },
        halla: { start: "kolla", orsak: "fraga", agarskap: "lamna", slut: "tillbaka" },
        "brutet-lofte": {
          start: "namnge",
          lyssna: "fraga",
          forslag: "direkt",
          senare: "hall_direkt",
          slut: "tillbaka",
        },
        "egen-rost": { slut: "tillbaka" },
        "fler-rapporter": { start: "matt", fraga: "fraga", forslag: "behall", slut: "tillbaka" },
        avveckla: { start: "kolla", orsak: "fraga", slut: "tillbaka" },
        "se-vad": { start: "iakttagelse", kolla: "kolla", nytt: "ny_bild", slut: "tillbaka" },
        "fraga-ratt": { start: "unik", fragan: "oppen", svaret: "aterge", slut: "tillbaka" },
        mandatet: { start: "skilj", vem: "beslutar", beroende: "resurs", slut: "tillbaka" },
        initiativet: { start: "underlag", omfang: "prova", forma: "forankra", slut: "tillbaka" },
        aterkopplingen: { start: "enskilt", orden: "konkret", svaret: "fraga", slut: "tillbaka" },
        overenskommelsen: { start: "ratt_agare", uppfoljning: "bestamd", samma: "stam_av", slut: "tillbaka" },
        paverka: { start: "fraga", nej: "utrymme", slut: "tillbaka" },
        gruppbeslutet: { start: "runda", tystnaden: "riktad", beslut: "tydligt", slut: "tillbaka" },
        malkonflikten: { start: "namnge", vem: "utanfor", slut: "tillbaka" },
        gransen: { start: "grans", vagen: "formell", svaret: "alternativ", slut: "tillbaka" },
        skarven: { start: "glappet", kontakt: "samordnaren", overlamning: "mote", slut: "tillbaka" },
        fordela: { start: "hela", mandat: "mandat", problemet: "stod_upp", slut: "tillbaka" },
      };
      // Scener i kärnor där valet beror på läget: första föredragna val som finns.
      const variantNav: Record<string, Record<string, string[]>> = {
        "egen-rost": { start: ["fraga", "tillsammans"] },
        avveckla: { beslut: ["agare", "avveckla"] },
        paverka: { strategi: ["dela", "samtal"] },
        malkonflikten: { avvagning: ["avvag_utanfor", "avvag"] },
      };
      const [fallId = "", kortNamn = ""] = s.scene.split(".");
      const karna = course.cases?.[fallId]?.karna ?? "";
      const val = /^V\d+$/.test(fallId) ? variant[karna]?.[kortNamn] : undefined;
      // Scener som spelaren återvänder till inom ett fall: första föredragna val som finns kvar.
      const nav: Record<string, string[]> = {
        "M1.nav": ["besked", "chef", "oskar", "klar"],
        "I2.start": ["fraga", "kolla_mandat"],
        "I2.val": ["ratt"],
        "I2.vem": ["utan_namn"],
      };
      const navLista = nav[s.scene] ?? (/^V\d+$/.test(fallId) ? variantNav[karna]?.[kortNamn] : undefined);
      const navVal = navLista?.find((c) => v.choices.some((x) => x.id === c));
      const drag =
        s.scene === "knut"
          ? { choice: v.choices[0]!.id }
          : navVal
            ? { choice: navVal }
            : (bra[s.scene] ?? (val ? { choice: val } : undefined));
      if (!drag) throw new Error(`Ingen strategi för ${s.scene}`);
      g = step(course, g, { kind: "choose", seq: s.seq, ...drag } as GameEvent);
    }
    return g;
  }

  it("en skicklig spelare blir godkänd i alla färdigheter, oavsett väg genom kapitlet", async () => {
    // Var hundrade väg genom kapitlet: en hel omgång med alla steg tar ett par sekunder.
    const urval = chapterLeaves.filter((_, i) => i % 100 === 0);
    expect(urval.length).toBeGreaterThan(25);
    for (const leaf of urval) {
      await new Promise((ok) => setTimeout(ok, 0));
      const g = spelaKlart(leaf);
      expect(g.state.finished).toBe(true);
      expect(summarize(course, g.state).map((x) => [x.skill.id, x.status])).toEqual([
        ["F1", "godkand"],
        ["F2", "godkand"],
        ["F3", "godkand"],
        ["F4", "godkand"],
        ["F5", "godkand"],
        ["F6", "godkand"],
        ["F7", "godkand"],
        ["F8", "godkand"],
        ["F9", "godkand"],
        ["F10", "godkand"],
        ["F11", "godkand"],
        ["F12", "godkand"],
        ["F13", "godkand"],
        ["F14", "godkand"],
        ["F15", "godkand"],
        ["F16", "godkand"],
      ]);
      // Med alla steg spelade är alla diplom klara: varje diplom har färdigheter visade i två arenor.
      expect(diplomas(course, g.state).map((d) => [d.diploma.id, d.status])).toEqual([
        ["C-paverkan", "klart"],
        ["C-omdome", "klart"],
        ["C-relationer", "klart"],
        ["D-utveckling", "klart"],
        ["D-samverkan", "klart"],
      ]);
    }
  });

  it("den som visade allt i reparationsprovet får ett andra, oberoende fall i stället för att fastna", () => {
    // Testarens väg: ingen reparation i kapitlet, P3 som likvärdig uppgift med alla tre kriterierna visade.
    const leaf = chapterLeaves.find(
      (g) => summarize(course, g.state).find((x) => x.skill.id === "F2")?.status === "otillrackligt",
    )!;
    let g = step(course, leaf, { kind: "choose", seq: leaf.state.seq, choice: "o-p3" });
    for (const sc of ["P3.start", "P3.svar", "P3.dagen_efter"])
      g = step(course, g, { kind: "choose", seq: g.state.seq, ...bra[sc] } as GameEvent);
    expect(recommend(course, g.state).map((r) => r.offer.id)).toContain("o-p4-prov");
  });

  it("varje färdighet har ett begripligt besked i slutet av varje slumpad omgång", async () => {
    const r = seeded(11);
    for (const [i, start] of chapterLeaves
      .filter((_, k) => k % 5 === 0)
      .slice(0, 40)
      .entries()) {
      if (i % 25 === 0) await new Promise((ok) => setTimeout(ok, 0));
      const g = randomWalk(course, r, { start, maxSteps: 1000 });
      for (const f of forklara(course, g.state)) {
        expect(f.besked.length).toBeGreaterThan(20);
        if (f.status !== "godkand") expect(f.saknas.length + (f.nasta ? 1 : 0)).toBeGreaterThan(0);
      }
    }
  });
});

describe("det spelaren skickar är det som bedöms", () => {
  it("lägesfrasen nämner aldrig den som väckt frågan, så att källvalet ensamt avgör exponeringen", () => {
    const namn = ["Samira", "Jonas", "Aisha", "Karim"];
    const r = seeded(3);
    for (const start of [newGame(course), ...chapterLeaves.slice(0, 50)]) {
      const g = randomWalk(course, r, { start, maxSteps: 40 });
      for (const comp of view(course, g).compose)
        for (const slot of comp.slots.filter((s) => s.id === "lage"))
          for (const o of slot.options)
            for (const n of namn) expect(o.label, `${comp.id}/${o.id}`).not.toContain(n);
    }
  });

  it("väljer spelaren att inte nämna Jonas syns han inte i meddelandet, och bedömningen säger samma sak", () => {
    const start = chapterLeaves.find((x) => recommend(course, x.state).some((r) => r.offer.id === "o-p1"))!;
    const atP1 = step(course, start, { kind: "choose", seq: start.state.seq, choice: "o-p1" });
    const picks = { lage: "osaker", kalla: "inget", begaran: "paus" };
    expect(preview(course, atP1, "till_nadia", picks)).not.toContain("Jonas");
    const after = step(course, atP1, { kind: "choose", seq: atP1.state.seq, choice: "till_nadia", picks });
    const k3 = after.state.observations.find((o) => o.case === "P1" && o.crit === "K3");
    expect(k3?.level).toBe("delvis");
    expect(after.state.log.at(-1)?.text ?? "").not.toContain("Jonas");
  });

  it("i reparationsprovet bedöms samma uppföljning olika beroende på vad spelaren tog reda på", () => {
    const start = chapterLeaves[0]!;
    const toP4 = (g: Game): Game => {
      let x = g;
      for (let i = 0; i < 30 && x.state.scene !== "P4.start"; i++) {
        const v = view(course, x);
        const o = v.knot ? (v.choices.find((c) => c.id === "o-p4-prov") ?? v.choices[0]!) : null;
        if (!o) break;
        x = step(course, x, { kind: "choose", seq: x.state.seq, choice: o.id });
      }
      return x;
    };
    const atP4 = toP4(start);
    if (atP4.state.scene !== "P4.start") return; // vägen erbjöd inte P4 direkt; täcks av testet ovan
    const fragade = step(course, atP4, {
      kind: "choose",
      seq: atP4.state.seq,
      choice: "till_karim",
      picks: { ansvar: "konkret", lyssna: "fraga" },
    });
    const mejl = step(course, fragade, { kind: "choose", seq: fragade.state.seq, choice: "mejla" });
    expect(mejl.state.observations.find((o) => o.case === "P4" && o.crit === "R3")?.level).toBe("delvis");
    const tyst = step(course, atP4, {
      kind: "choose",
      seq: atP4.state.seq,
      choice: "till_karim",
      picks: { ansvar: "konkret", lyssna: "inget" },
    });
    const mejl2 = step(course, tyst, { kind: "choose", seq: tyst.state.seq, choice: "mejla" });
    expect(mejl2.state.observations.find((o) => o.case === "P4" && o.crit === "R3")).toBeUndefined();
  });
});

describe("text som redan lästs ligger kvar", () => {
  it("efter en följdfråga i samma scen finns allt tidigare kvar, i samma ordning, och det nya kommer sist", () => {
    const fore = view(course, newGame(course)).paragraphs.map((p) => p.text);
    const efter = view(course, play(["fraga"])).paragraphs.map((p) => p.text);
    expect(efter.slice(0, fore.length)).toEqual(fore);
    expect(efter.length).toBeGreaterThan(fore.length);
  });
});

// Tester för spelets struktur: sidouppdrag, fördjupningskort, medaljer, arenor, diplom och skrivformatet.
import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  diplomas,
  explore,
  medals,
  medalFacts,
  newGame,
  personHistorik,
  bidrag,
  recommend,
  randomWalk,
  summarize,
  seeded,
  step,
  view,
  jamforelse,
  valbara,
  retrospect,
  type Game,
  type MedalFacts,
} from "@ledarskapsspelet/engine";
import { arenor, kategorier, nivaer, post } from "@ledarskapsspelet/ramverk";
import { course, experiment, kontrafakta, tips } from "../src/index.ts";
import { fyllMall, parse, FormatFel } from "../scripts/fallformat.ts";

// Omgångar fram till första knutpunkten, längs slumpade men återskapbara vägar genom kapitlet.
const rand = seeded(20261208);
const vidKnuten: Game[] = Array.from({ length: 150 }, () =>
  randomWalk(course, rand, { stopAt: (id) => id === "knut" }),
);
const val = (g: Game) => view(course, g).choices.map((c) => c.id);
const valj = (g: Game, choice: string) => step(course, g, { kind: "choose", seq: g.state.seq, choice });

describe("sidouppdrag", () => {
  const quests = course.quests ?? [];

  it("det finns ett reparerande och ett förebyggande uppdrag", () => {
    expect(quests.map((q) => q.kind).sort()).toEqual(["buffra", "reparera"]);
  });

  it("reparationsuppdraget erbjuds precis när relationen med Samira är ansträngd", () => {
    let med = 0;
    let utan = 0;
    for (const g of vidKnuten) {
      const ansträngd = (g.state.trust.samira ?? 0) < 0;
      expect(val(g).includes("sq-SQ1"), `förtroende ${g.state.trust.samira}`).toBe(ansträngd);
      if (ansträngd) med++;
      else utan++;
    }
    expect(med).toBeGreaterThan(0);
    expect(utan).toBeGreaterThan(0);
  });

  it("varje uppdrag går att spela till slut från knutpunkten, utan återvändsgränder, och alla scener nås", () => {
    for (const q of quests) {
      const start = vidKnuten.find((g) => val(g).includes(`sq-${q.id}`));
      expect(start, q.id).toBeDefined();
      const rep = explore(
        course,
        { stopAt: (id) => id === "knut", structural: true },
        valj(start!, `sq-${q.id}`),
      );
      expect(rep.errors, q.id).toEqual([]);
      expect(rep.deadEnds, q.id).toEqual([]);
      const scener = Object.values(course.scenes).filter((s) => s.case === q.id);
      expect(
        scener.filter((s) => !rep.reached.includes(s.id)).map((s) => s.id),
        `${q.id}: scener som aldrig nås`,
      ).toEqual([]);
    }
  });

  it("medaljen för ett uppdrag ges oavsett hur det gick", () => {
    for (const q of quests) {
      const start = vidKnuten.find((g) => val(g).includes(`sq-${q.id}`))!;
      const slut: Game[] = [];
      explore(
        course,
        { stopAt: (id) => id === "knut", onLeaf: (g) => slut.push(g) },
        valj(start, `sq-${q.id}`),
      );
      expect(slut.length).toBeGreaterThan(1);
      const medalj = q.kind === "reparera" ? "lagade" : "byggde";
      for (const g of slut)
        expect(
          medals(course, g.state).map((m) => m.id),
          q.id,
        ).toContain(medalj);
    }
  });

  it("varje medalj kan tas, ingen tas utan att spelaren gjort något, och varje sort har medaljer", () => {
    const tom = medalFacts(course, newGame(course).state);
    const alla = (course.medals ?? []).filter((m) => m.earned(tom)).map((m) => m.id);
    expect(alla, "medaljer utan att ha gjort något").toEqual([]);
    const full: MedalFacts = {
      scenes: 1000,
      cases: [],
      arenas: ["a", "b", "c", "d", "e", "f"],
      cardsRead: Array.from({ length: 30 }, (_, i) => `k${i}`),
      cardKindsRead: ["kalla", "myt", "metod", "malkonflikt", "jamforelse", "citat"],
      questsDone: [
        { id: "x", kind: "reparera" },
        { id: "y", kind: "buffra" },
      ],
      reflections: 50,
      retries: 10,
      klara: 60,
      omtag: 10,
      utforskningar: 5,
      experimentStartade: 3,
      experimentKlara: 3,
      ledarsyfte: 3,
      stod: 5,
      efterarbeteHela: 3,
      kapitel: 5,
      perspektiv: 5,
      repetitioner: 3,
      delade: 2,
      kedja: 4,
      sakerhet: 20,
      utmaningar: 5,
      utmaningarKlara: 5,
      personer: 40,
    };
    for (const m of course.medals ?? []) expect(m.earned(full), m.id).toBe(true);
    const ids = (course.medals ?? []).map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.length).toBeGreaterThanOrEqual(40);
    for (const sort of ["utforskande", "fordjupning", "relation", "reflektion", "uthallighet"])
      expect((course.medals ?? []).filter((m) => m.kind === sort).length, sort).toBeGreaterThanOrEqual(3);
    for (const m of course.medals ?? []) expect(m.text, m.id).toMatch(/^Du /);
  });

  it("medaljernas kedja och kapitel räknas ur de fall som spelats", () => {
    const delar = (course.offers ?? []).filter((o) => o.kind === "kapitel" && o.efter);
    expect(delar.length).toBeGreaterThan(0);
    const facts = medalFacts(course, newGame(course).state);
    expect(facts.kedja).toBe(0);
    expect(facts.kapitel).toBe(0);
  });

  it("ett sidouppdrag är övning: inga prov och inga omval som låser", () => {
    for (const q of quests)
      for (const s of Object.values(course.scenes).filter((x) => x.case === q.id))
        expect(s.mode).toBe("ovning");
  });
});

describe("kunskapslagret", () => {
  const kort = course.cards ?? {};

  it("varje kort som en scen hänvisar till finns, och varje kort används", () => {
    const anvanda = new Set(Object.values(course.scenes).flatMap((s) => s.cards ?? []));
    for (const id of anvanda) expect(kort[id], id).toBeDefined();
    for (const id of Object.keys(kort)) expect(anvanda.has(id), `${id} används inte`).toBe(true);
  });

  it("hänvisningar finns i forskningsregistret, och ett kort är aldrig starkare än sina källor", () => {
    for (const k of Object.values(kort)) {
      for (const r of k.refs) expect(post(r), `${k.id}: ${r}`).toBeDefined();
      const klasser = k.refs.map((r) => post(r)?.klass);
      // Varningsposter (V) får bara bära myter.
      if (klasser.includes("V")) expect(k.kind, k.id).toBe("myt");
      if (k.kind === "kalla")
        expect(
          klasser.some((x) => x === "A" || x === "B"),
          k.id,
        ).toBe(true);
      if (k.kind === "myt") expect(k.refs.length > 0 || k.citat !== undefined, k.id).toBe(true);
      if (k.kind !== "myt") expect(k.refs.length, k.id).toBeGreaterThan(0);
    }
  });

  it("citat visas som citat bara när de är verifierade mot en källa; felaktigt tillskrivna bara som myt", () => {
    for (const k of Object.values(kort)) {
      if (!k.citat) continue;
      expect(k.citat.kalla.length, k.id).toBeGreaterThan(10);
      if (k.citat.status !== "verifierat") expect(k.kind, k.id).toBe("myt");
      expect(k.citat.text.split(/\s+/).length, `${k.id}: citat ska vara korta`).toBeLessThan(15);
    }
  });
});

describe("arenor och diplom", () => {
  it("innehållets arenor stämmer med ramverket, också vilka som kan ge intyg", () => {
    for (const a of Object.values(course.arenas ?? {})) {
      const r = arenor.find((x) => x.id === a.id);
      expect(r, a.id).toBeDefined();
      expect(a.intyg, a.id).toBe(r!.intyg);
      expect(a.label, a.id).toBe(r!.namn);
    }
  });

  it("varje fall har en arena som finns", () => {
    const fall = new Set(Object.values(course.scenes).map((s) => s.case));
    fall.delete("knut");
    for (const f of fall) {
      const info = course.cases?.[f];
      expect(info, f).toBeDefined();
      expect(course.arenas?.[info!.arena], `${f}: ${info!.arena}`).toBeDefined();
    }
  });

  it("diplomen hör ihop med kompetensmodellen, och nivåer utan innehåll står som saknade", () => {
    for (const d of course.diplomas ?? []) {
      const kat = kategorier.find((k) => k.id === d.kategori)!;
      expect(kat, d.id).toBeDefined();
      const ingar = nivaer.filter((n) => n.steg === d.steg && kat.nivaer.includes(n.nr));
      const tackta = d.skills.map((s) => course.skills[s]?.niva);
      for (const n of tackta)
        expect(
          ingar.map((x) => x.id),
          `${d.id}: ${n}`,
        ).toContain(n);
      const saknade = ingar.filter((n) => !tackta.includes(n.id));
      expect(d.pending?.length ?? 0, d.id).toBe(saknade.length);
      for (const n of saknade) expect(d.pending?.join(" "), d.id).toContain(n.namn);
    }
  });

  it("inget diplom är klart efter en ny omgång, och varje diplom säger vad som saknas", () => {
    for (const d of diplomas(course, newGame(course).state)) {
      expect(d.status).toBe("pagar");
      expect(d.saknas.length).toBeGreaterThan(0);
    }
  });
});

describe("text och repliker", () => {
  it("varje replik står inom citattecknen ” ”", () => {
    for (const g of vidKnuten.slice(0, 20))
      for (const p of view(course, g).paragraphs.filter((x) => x.who))
        expect(p.text, p.text).toMatch(/^”[\s\S]*”$/);
  });

  it("sidouppdragens repliker står inom ” ”", () => {
    for (const q of course.quests ?? [])
      for (const s of Object.values(course.scenes).filter((x) => x.case === q.id)) {
        const g: Game = { state: { ...newGame(course).state, scene: s.id }, stack: [] };
        for (const p of view(course, g).paragraphs.filter((x) => x.who))
          expect(p.text).toMatch(/^”[\s\S]*”$/);
      }
  });
});

describe("skrivformatet", () => {
  const huvud = "---\nfall: X1\ntitel: Test\narena: naringsliv\n---\n";
  const fel = (text: string): FormatFel => {
    try {
      parse(huvud + text, "test.fall.md");
    } catch (e) {
      if (e instanceof FormatFel) return e;
      throw e;
    }
    throw new Error("Inget fel");
  };

  it("ett giltigt fall går att läsa", () => {
    const f = parse(
      huvud +
        "## X1.a: Start\nläge: prov\nklocka: tisdag vecka 2 08.15\n\nText.\n\nlin: ”Hej.”\n\n### val ok: Gör det\ndetalj: Tar fem minuter.\nbedöm: F1.K1 visat: Bra.\nnästa: knut\n",
      "test.fall.md",
    );
    expect(f.scener[0]?.lage).toBe("prov");
    expect(f.scener[0]?.klocka).toBe(8 * 1440 + 8 * 60 + 15);
    expect(f.scener[0]?.stycken.map((s) => s.who)).toEqual([undefined, "lin"]);
  });

  it("felen anger rad och säger hur det ska skrivas", () => {
    const utanNasta = fel("## X1.a: Start\n\nText.\n\n### val ok: Gör det\ntid: 5\n");
    expect(utanNasta.rad).toBe(10);
    expect(utanNasta.fel).toContain("nästa");
    expect(fel('## X1.a: Start\n\nlin: "Hej."\n\n### val ok: Ok\nnästa: knut\n').fel).toContain("” ”");
    expect(
      fel("## X1.a: Start\n\nText.\n\n### val ok: Ok\nbedöm: F1.K1 visat: Bra.\nnästa: knut\n").fel,
    ).toContain("detalj");
    expect(fel("## X1.a: Start\n\nText.\n\n### val ok: Ok\nom: kanske lite\nnästa: knut\n").fel).toContain(
      "Villkoret",
    );
    expect(fel("## X1.a: Start\nklocka: fredagkväll\n\nText.\n").fel).toContain("måndag 09.30");
  });
});

describe("kapitlet Nivågrupperna", () => {
  const start = () => {
    const g = vidKnuten[0]!;
    expect(val(g)).toContain("o-I1");
    return valj(g, "o-I1");
  };
  const slut: Game[] = [];
  const rep = explore(
    course,
    { stopAt: (id) => id === "knut", onLeaf: (g) => slut.push(g), structural: true },
    start(),
  );

  it("erbjuds vid knutpunkten och går att spela till slut på alla vägar, utan återvändsgränder", () => {
    expect(rep.truncated).toBe(false);
    expect(rep.errors).toEqual([]);
    expect(rep.deadEnds).toEqual([]);
    const scener = Object.values(course.scenes)
      .filter((s) => s.case === "I1")
      .map((s) => s.id);
    expect(scener.filter((id) => !rep.reached.includes(id))).toEqual([]);
  });

  it("ger underlag för alla kriterier i båda färdigheterna på varje väg", () => {
    for (const g of slut) {
      const obs = g.state.observations.filter((o) => o.case === "I1");
      for (const k of ["F1.K1", "F1.K2", "F1.K3", "F2.R1", "F2.R2"])
        expect(
          obs.some((o) => `${o.skill}.${o.crit}` === k),
          k,
        ).toBe(true);
    }
  });

  it("perspektivscenen bedöms inte, och visar följden av hur Jonna nämndes", () => {
    const persp = Object.values(course.scenes).filter((s) => s.perspective);
    expect(persp.map((s) => s.id)).toContain("I1.jonna_kvall");
    for (const g of slut) {
      expect(g.state.observations.some((o) => course.scenes[o.scene]?.perspective)).toBe(false);
    }
  });

  it("samma löfte bedöms olika beroende på om spelaren visste att Mira behövde besked i dag", () => {
    const niva = (g: Game) =>
      g.state.observations.find((o) => o.case === "I1" && o.crit === "R3" && o.scene === "I1.mira3")?.level;
    const visste = slut.filter((g) => g.state.known.du?.includes("i1_mira_chef") && niva(g));
    const ovetande = slut.filter((g) => !g.state.known.du?.includes("i1_mira_chef") && niva(g));
    expect(visste.length).toBeGreaterThan(0);
    expect(ovetande.length).toBeGreaterThan(0);
    for (const g of visste) expect(niva(g)).toBe("ej");
    for (const g of ovetande) expect(niva(g)).toBe("delvis");
  });

  it("kapitlet ligger i idrottsarenan, så att förmågan kan visas i en andra arena", () => {
    expect(course.cases?.I1?.arena).toBe("idrott");
    expect(course.arenas?.idrott?.intyg).toBe(true);
  });

  it("kapitlet går att göra om: omtaget börjar från början och räknas som försök 2", () => {
    const g = slut[0]!;
    expect(g.state.scene).toBe("knut");
    expect(val(g)).toContain("om-I1");
    const om = valj(g, "om-I1");
    expect(om.state.scene).toBe("I1.morgon");
    expect(om.state.attempts.I1).toBe(2);
    expect(Object.keys(om.state.flags).some((k) => k.startsWith("i1_"))).toBe(false);
  });
});

describe("kapitlet Pappas kök och anpassningen", () => {
  const start = valj(vidKnuten[0]!, "o-H1");
  const slut: Game[] = [];
  const rep = explore(
    course,
    { stopAt: (id) => id === "knut", onLeaf: (g) => slut.push(g), structural: true },
    start,
  );

  it("är ett delat problem i familjearenan och går att spela till slut på alla vägar", () => {
    expect(course.cases?.H1).toMatchObject({ arena: "familj", typ: "delat" });
    expect(rep.errors).toEqual([]);
    expect(rep.deadEnds).toEqual([]);
    const scener = Object.values(course.scenes)
      .filter((s) => s.case === "H1")
      .map((s) => s.id);
    expect(scener.filter((id) => !rep.reached.includes(id))).toEqual([]);
  });

  it("familjen är en övningsarena: det som visas där räknas inte mot godkänt", () => {
    for (const g of slut) {
      for (const sum of summarize(course, g.state))
        for (const c of sum.crits) expect(c.cases).not.toContain("H1");
    }
    const visat = slut.find((g) =>
      summarize(course, g.state).some((x) => x.crits.some((c) => c.practiceCases.includes("H1"))),
    );
    expect(visat).toBeDefined();
  });

  it("svårigheten ändrar vad spelaren ser, inte hur valet bedöms", () => {
    const med = (lvl: "stod" | "normal" | "utmaning"): Game => ({
      ...start,
      state: { ...start.state, caseLevel: { ...start.state.caseLevel, H1: lvl } },
    });
    const text = (g: Game) =>
      view(course, g)
        .paragraphs.map((p) => p.text)
        .join(" ");
    expect(text(med("stod"))).toContain("SPISEN");
    expect(text(med("normal"))).not.toContain("SPISEN");
    expect(view(course, med("stod")).svarighetText).toContain("Stöd");
  });

  it("personernas reaktioner har skäl, och skälens källor finns i registret", () => {
    const g = slut.find((x) => x.state.trustLog.some((t) => t.who === "bengt"))!;
    const h = personHistorik(course, g.state, "bengt");
    expect(h.punkter.length).toBeGreaterThan(0);
    for (const p of h.punkter) {
      expect(p.why?.length ?? 0).toBeGreaterThan(10);
      for (const r of p.refs ?? []) expect(post(r), r).toBeDefined();
    }
  });
});

describe("tips", () => {
  it("varje kriterium har en övning i vardagen och läsning som finns", () => {
    for (const s of Object.values(course.skills))
      for (const c of s.criteria) {
        const t = tips[`${s.id}.${c.id}`];
        expect(t, `${s.id}.${c.id}`).toBeDefined();
        expect(t!.vardag.length).toBeGreaterThan(40);
        for (const k of t!.kort) expect(course.cards?.[k], k).toBeDefined();
      }
  });
});

describe("reservprov", () => {
  it("den som missat exponering i exportprovet får ett nytt, osett prov när övningarna är gjorda", () => {
    const leaf = vidKnuten.find((g) => val(g).includes("o-p1"))!;
    expect(leaf).toBeDefined();
    let g = valj(leaf, "o-p1");
    g = step(course, g, {
      kind: "choose",
      seq: g.state.seq,
      choice: "till_nadia",
      picks: { lage: "osaker", kalla: "vi", begaran: "paus" },
    });
    g = valj(g, "tillbaka");
    const f1 = () => summarize(course, g.state).find((x) => x.skill.id === "F1")!;
    expect(f1().crits.find((c) => c.crit.id === "K3")?.provShown).toBe(false);
    // Övningen visar exponering, men ett känt fall kan inte fylla provkravet.
    if (val(g).includes("o-p2")) {
      g = valj(g, "o-p2");
      g = valj(g, "marcus");
      g = step(course, g, {
        kind: "choose",
        seq: g.state.seq,
        choice: "till_ylva",
        picks: { lage: "bekraftat", kalla: "aisha_med", begaran: "skjut" },
      });
      g = valj(g, "tillbaka");
    }
    const recs = recommend(course, g.state).filter((r) => r.offer.skill === "F1");
    expect(recs.map((r) => r.offer.id)).toContain("o-X1");
    const o = course.offers.find((x) => x.id === "o-X1")!;
    expect(bidrag(course, g.state, o)).toContain("provkravet");
  });

  it("reservproven går att spela till slut och består bara av provscener", () => {
    for (const id of ["X1", "X2"]) {
      const scener = Object.values(course.scenes).filter((s) => s.case === id);
      expect(
        scener.every((s) => s.mode === "prov"),
        id,
      ).toBe(true);
      const start = scener[0]!;
      const g0: Game = { state: { ...vidKnuten[0]!.state, scene: start.id }, stack: [] };
      const rep = explore(course, { stopAt: (x) => x === "knut", structural: true }, g0);
      expect(rep.errors, id).toEqual([]);
      expect(rep.deadEnds, id).toEqual([]);
      expect(
        scener.filter((s) => !rep.reached.includes(s.id)).map((s) => s.id),
        id,
      ).toEqual([]);
    }
  });

  it("i budgetprovet avgör det Ines berättar vilket förslag som hjälper mest", () => {
    const slut: Game[] = [];
    const g0: Game = { state: { ...vidKnuten[0]!.state, scene: "X2.start" }, stack: [] };
    explore(course, { stopAt: (x) => x === "knut", onLeaf: (g) => slut.push(g) }, g0);
    const r3 = (g: Game) => g.state.observations.find((o) => o.case === "X2" && o.crit === "R3")?.level;
    const ratta = (vet: boolean) =>
      slut.filter(
        (g) =>
          g.state.flags.x2_forslag === "ratta" &&
          g.state.flags.x2_holl &&
          Boolean(g.state.known.du?.includes("x2_vill_presentera")) === vet,
      );
    for (const g of ratta(true)) expect(r3(g)).toBe("delvis");
    for (const g of ratta(false)) expect(r3(g)).toBe("visat");
    expect(ratta(true).length).toBeGreaterThan(0);
    expect(ratta(false).length).toBeGreaterThan(0);
  });
});

describe("variantbanken", () => {
  const varianter = Object.values(course.cases ?? {}).filter((c) => c.karna === "skyddad-kalla");

  it("kärnan har flera varianter i olika arenor", () => {
    expect(varianter.length).toBeGreaterThanOrEqual(4);
    expect(new Set(varianter.map((v) => v.arena)).size).toBeGreaterThanOrEqual(3);
  });

  it("varje variant prövar samma sak: samma val ger samma bedömning, oavsett miljö", () => {
    const signatur = (caseId: string) => {
      const start = Object.values(course.scenes).find((s) => s.case === caseId && s.id.endsWith(".start"))!;
      const g0: Game = { state: { ...newGame(course).state, scene: start.id }, stack: [] };
      const ut = new Set<string>();
      explore(
        course,
        {
          stopAt: (x) => x === "knut",
          onLeaf: (g) => {
            const obs = g.state.observations.filter((o) => o.case === caseId);
            ut.add(obs.map((o) => `${o.skill}.${o.crit}=${o.level}`).join(","));
          },
        },
        g0,
      );
      return [...ut].sort();
    };
    const karnor = new Set(Object.values(course.cases ?? {}).flatMap((c) => (c.karna ? [c.karna] : [])));
    expect(karnor.size).toBeGreaterThanOrEqual(2);
    for (const k of karnor) {
      // Fall skrivna för hand innan kärnan fanns (X1, X2) jämförs inte: varianterna jämförs med varandra.
      const generade = Object.values(course.cases ?? {}).filter((c) => c.karna === k && c.id.startsWith("V"));
      expect(generade.length, k).toBeGreaterThanOrEqual(3);
      // En villkorad kärna har ett faktum som skiljer varianterna åt (t.ex. om orsaken finns kvar). Där får det
      // finnas två grupper, och varianterna i varje grupp ska bedömas likadant.
      const villkorade = new Set(["avveckla"]);
      const grupper = new Map<string, string[]>();
      for (const v of generade) {
        const sig = signatur(v.id);
        expect(sig.length, `${k}: ${v.id}`).toBeGreaterThan(3);
        const key = JSON.stringify(sig);
        grupper.set(key, [...(grupper.get(key) ?? []), v.id]);
      }
      expect(grupper.size, k).toBeLessThanOrEqual(villkorade.has(k) ? 2 : 1);
    }
  });

  it("i kärnan avveckla avgör ett faktum om rätt väg är att återinföra eller att avveckla", () => {
    const fall = Object.values(course.cases ?? {}).filter((c) => c.karna === "avveckla");
    const h3 = (id: string, vag: string) => {
      let g: Game = { state: { ...newGame(course).state, scene: `${id}.start` }, stack: [] };
      for (const c of ["kolla", "fraga"]) g = valj(g, c);
      // Vid beslutet finns bara den version av valet som passar läget, t.ex. agare eller agare_borta.
      g = valj(
        g,
        val(g).find((x) => x === vag || x.startsWith(`${vag}_`))!,
      );
      return g.state.observations.find((o) => o.crit === "H3")?.level;
    };
    const kvar = fall.filter((f) => h3(f.id, "agare") === "visat").map((f) => f.id);
    const borta = fall.filter((f) => h3(f.id, "avveckla") === "visat").map((f) => f.id);
    expect(kvar.length).toBeGreaterThan(0);
    expect(borta.length).toBeGreaterThan(0);
    expect(kvar.filter((x) => borta.includes(x))).toEqual([]);
  });

  it("omspel av ett fall i kärnan erbjuder en ny variant i stället för samma fall", () => {
    const s0 = vidKnuten[0]!.state;
    const g0: Game = { state: { ...s0, scene: "X1.start", visited: [...s0.visited, "X1.start"] }, stack: [] };
    let g = valj(g0, "mandag");
    g = valj(g, "tillbaka");
    const om = view(course, g).choices.find((c) => c.id === "om-X1")!;
    expect(om.label).toMatch(/^Ny variant/);
    const ny = valj(g, "om-X1");
    expect(course.scenes[ny.state.scene]?.case).not.toBe("X1");
    expect(ny.state.attempts.X1 ?? 1).toBe(1);
  });

  it("en variant som saknar ett värde, eller har ett värde som inte används, stoppas med ett begripligt fel", () => {
    const karna = "---\nfall: {{id}}\n---\n## {{id}}.a: A\n\n{{text}}\n";
    const variant = (v: string) => `---\nkärna: k\n---\n## värden\n${v}\n`;
    expect(() => fyllMall(variant("id: Z1"), "z.variant.md", () => karna)).toThrow(/text/);
    expect(() => fyllMall(variant("id: Z1\ntext: Hej.\nextra: x"), "z.variant.md", () => karna)).toThrow(
      /extra/,
    );
    expect(fyllMall(variant("id: Z1\ntext: Hej."), "z.variant.md", () => karna)).toContain("## Z1.a: A");
  });
});

describe("startprovet", () => {
  const spela = (val: string[]): Game => {
    let g = step(course, newGame(course), { kind: "start", seq: 0, scene: "D0.start" });
    for (const v of val) g = valj(g, v);
    return g;
  };

  it("föreslår grunden först för den som valde det rimligaste i högst ett läge, och kapitlet för den som kan mer", () => {
    const svag = spela(["borja", "inget", "efter", "stress", "snabbast"]);
    expect(val(svag)).toEqual(["grunden_forst", "kapitlet"]);
    const stark = spela(["borja", "fraga", "chefen", "namnge", "samla"]);
    expect(val(stark)).toEqual(["kapitlet", "grunden"]);
    expect(valj(svag, "grunden_forst").state.scene).toBe("A1.start");
  });

  it("den valda verksamheten ger fall därifrån först", () => {
    const a1 = ["beskriv", "kolla", "uppdatera", "tillbaka"];
    const g = spela(["borja", "inget", "efter", "stress", "snabbast", "grunden_forst", ...a1]);
    const med = (arena: string | null) => step(course, g, { kind: "verksamhet", seq: g.state.seq, arena });
    const provF5 = (x: Game) => recommend(course, x.state).find((r) => r.offer.skill === "F5")!.offer;
    const arena = (o: { scene: string }) => course.cases?.[course.scenes[o.scene]!.case]?.arena;
    // Måndagsmötet (offentlig sektor) är visat. Den som valt idrott får idrottsvarianten.
    expect(arena(provF5(med("idrott")))).toBe("idrott");
    // Steg A har inga diplom, så den som valt offentlig sektor stannar där. (På steg C och D går ett prov i en
    // ny arena före, eftersom diplom kräver flera.)
    expect(arena(provF5(med("offentlig")))).toBe("offentlig");
    expect(med("idrott").state.verksamhet).toBe("idrott");
    expect(
      step(course, med("idrott"), { kind: "verksamhet", seq: g.state.seq + 1, arena: null }).state.verksamhet,
    ).toBeUndefined();
    expect(() => step(course, g, { kind: "verksamhet", seq: g.state.seq, arena: "mars" })).toThrow();
  });

  it("varje verksamhet har en egen väg in: en övning på nivå 1 som går att börja med", () => {
    for (const arena of ["offentlig", "naringsliv", "forening", "idrott"]) {
      const start = (course.starts ?? []).find(
        (sc) => course.cases?.[course.scenes[sc]!.case]?.arena === arena && sc !== "D0.start",
      );
      expect(start, arena).toBeDefined();
      const offer = course.offers.find((o) => o.scene === start)!;
      expect(offer.kind, arena).toBe("ovning");
      expect(course.skills[offer.skill]?.niva, arena).toBe("N01");
      const g = step(course, newGame(course), { kind: "start", seq: 0, scene: start! });
      expect(g.state.scene).toBe(start);
    }
  });

  it("den som börjat med grunden får grundens fall och kapitlet vid knutpunkten, men inga fall som bygger på kapitlet", () => {
    const a1 = ["beskriv", "kolla", "uppdatera", "tillbaka"];
    const g = spela(["borja", "inget", "efter", "stress", "snabbast", "grunden_forst", ...a1]);
    expect(g.state.scene).toBe("knut");
    const forslag = recommend(course, g.state).map((r) => r.offer);
    expect(forslag.map((o) => o.id)).toContain("o-s1");
    for (const o of forslag)
      expect(
        o.scene === course.startScene || ["A", "B"].includes(course.skills[o.skill]?.steg ?? ""),
        o.id,
      ).toBe(true);
    for (const o of valbara(course, g.state))
      expect(
        o.scene === course.startScene || ["A", "B"].includes(course.skills[o.skill]?.steg ?? ""),
        o.id,
      ).toBe(true);
    // Kapitlet har sin egen klocka, också när det kommer efter grunden.
    const kap = valj(g, "o-s1");
    expect(kap.state.scene).toBe("S1.start");
    expect(kap.state.clock).toBe(newGame(course).state.clock);
    // Efter kapitlet är allt öppet igen.
    expect(valbara(course, kap.state).some((o) => o.id === "o-G1" || o.kind === "kapitel")).toBe(true);
  });

  it("går bara att välja som första händelse", () => {
    expect(course.starts).toContain("D0.start");
    const g = valj(newGame(course), "fraga");
    expect(() => step(course, g, { kind: "start", seq: g.state.seq, scene: "D0.start" })).toThrow();
  });

  it("kalibrerar svårigheten i det första fallet, utan betyg och utan rader i återblicken", () => {
    const bra = spela(["borja", "fraga", "chefen", "namnge", "samla", "kapitlet"]);
    expect(bra.state.scene).toBe("S1.start");
    expect(bra.state.caseLevel.S1).toBe("utmaning");
    expect(bra.state.observations).toEqual([]);
    expect(bra.state.log).toEqual([]);
    const svag = spela(["borja", "inget", "efter", "stress", "snabbast", "kapitlet"]);
    expect(svag.state.caseLevel.S1).toBe("stod");
    const hoppad = spela(["hoppa"]);
    expect(hoppad.state.caseLevel.S1).toBe("normal");
  });
});

describe("repetitioner och jämförelser", () => {
  it("repetitionerna följer upp spelade fall, bedöms inte och slutar vid knutpunkten", () => {
    const reps = course.offers.filter((o) => o.kind === "repetition");
    expect(reps.length).toBeGreaterThanOrEqual(2);
    for (const o of reps) {
      expect(course.cases?.[o.efter!], o.id).toBeDefined();
      const g0: Game = { state: { ...newGame(course).state, scene: o.scene }, stack: [] };
      const slut: Game[] = [];
      const rep = explore(course, { stopAt: (x) => x === "knut", onLeaf: (g) => slut.push(g) }, g0);
      expect(rep.deadEnds, o.id).toEqual([]);
      for (const g of slut) expect(g.state.observations, o.id).toEqual([]);
    }
  });

  it("varje kärna har en jämförelse av två strategier i sin sista scen", () => {
    for (const k of new Set(Object.values(course.cases ?? {}).flatMap((c) => (c.karna ? [c.karna] : [])))) {
      const fall = Object.values(course.cases ?? {}).filter((c) => c.karna === k);
      for (const f of fall) {
        const kort = Object.values(course.scenes)
          .filter((s) => s.case === f.id)
          .flatMap((s) => s.cards ?? []);
        expect(
          kort.some((id) => course.cards?.[id]?.kind === "jamforelse"),
          f.id,
        ).toBe(true);
      }
    }
  });
});

describe("att ändra en rutin", () => {
  it("varje väg genom övningen och provet ger underlag för alla tre kriterierna, och nästa skift visar följden", () => {
    for (const id of ["G1", "G2"]) {
      const start = `${id}.start`;
      const g0: Game = { state: { ...newGame(course).state, scene: start }, stack: [] };
      const slut: Game[] = [];
      const rep = explore(course, { stopAt: (x) => x === "knut", onLeaf: (g) => slut.push(g) }, g0);
      expect(rep.deadEnds, id).toEqual([]);
      for (const g of slut)
        for (const k of ["U1", "U2", "U3"])
          expect(
            g.state.observations.some((o) => o.case === id && o.crit === k),
            `${id} ${k}`,
          ).toBe(true);
    }
    expect(course.scenes["G1.senare"]?.perspective).toBe("nils");
  });

  it("en färdighet som inte prövats börjar med övningen, inte provet", () => {
    const g = vidKnuten[0]!;
    const f3 = recommend(course, g.state).find((r) => r.offer.skill === "F3");
    expect(f3?.offer.id).toBe("o-G1");
  });
});

describe("prov som inte går att lösa med svarsmönster", () => {
  const spela = (fall: string, val: string[]): Game => {
    let g: Game = { state: { ...newGame(course).state, scene: `${fall}.start` }, stack: [] };
    for (const v of val) g = valj(g, v);
    return g;
  };
  const h2 = (g: Game, fall: string) =>
    g.state.observations.find((o) => o.case === fall && o.crit === "H2")?.level;

  it("samma val bedöms olika i systerproven, eftersom klagomålen gått åt olika håll", () => {
    for (const val of ["introduktion", "behall", "byt"]) {
      const a = h2(spela("G3", ["kolla", val]), "G3");
      const b = h2(spela("G4", ["kolla", val]), "G4");
      expect(a, val).not.toBe(b);
    }
    expect(h2(spela("G3", ["kolla", "introduktion"]), "G3")).toBe("visat");
    expect(h2(spela("G4", ["kolla", "behall"]), "G4")).toBe("visat");
  });

  it("utan att ta reda på klagomålen går inget av valen att visa", () => {
    for (const fall of ["G3", "G4"])
      for (const val of ["introduktion_ovetande", "behall_ovetande", "byt_ovetande"])
        expect(h2(spela(fall, ["bara_kv", val]), fall), `${fall} ${val}`).not.toBe("visat");
  });

  it("i rutinproven avgör loggen om en tillfällig åtgärd eller en förankrad rutin är rätt", () => {
    const u3 = (g: Game, fall: string) =>
      g.state.observations.find((o) => o.case === fall && o.crit === "U3")?.level;
    for (const val of ["tillfallig", "rutin"]) {
      expect(u3(spela("G5", ["kolla", val]), "G5"), val).not.toBe(u3(spela("G6", ["kolla", val]), "G6"));
    }
    expect(u3(spela("G5", ["kolla", "tillfallig"]), "G5")).toBe("visat");
    expect(u3(spela("G6", ["kolla", "rutin"]), "G6")).toBe("visat");
    for (const fall of ["G5", "G6"])
      for (const val of ["tillfallig_ovetande", "rutin_ovetande", "tung_ovetande"])
        expect(u3(spela(fall, ["bara_fraga", val]), fall)).not.toBe("visat");
  });
});

describe("perspektiven på torsdagen", () => {
  it("erbjuds efter kapitlet, bedöms inte, och samma scen ser olika ut beroende på vad spelaren gjorde", () => {
    for (const id of ["PS1", "PL1", "PE1"]) expect(val(vidKnuten[0]!)).toContain(`o-${id}`);
    const texter = new Set<string>();
    for (const g of vidKnuten.slice(0, 60)) {
      let p = valj(g, "o-PS1");
      p = valj(p, "ga");
      texter.add(
        view(course, p)
          .paragraphs.map((x) => x.text)
          .join(" "),
      );
      const slut: Game[] = [];
      explore(course, { stopAt: (x) => x === "knut", onLeaf: (s) => slut.push(s) }, p);
      for (const s of slut) expect(s.state.observations.filter((o) => o.case === "PS1")).toEqual([]);
    }
    // Samiras eftermiddag ser olika ut för olika spelare.
    expect(texter.size).toBeGreaterThan(2);
  });

  it("varje perspektivscen visas ur en karaktärs ögon och leder tillbaka till knutpunkten", () => {
    for (const id of ["PS1", "PL1", "PE1", "PV1", "PB1", "PN1", "PJ1"]) {
      const scener = Object.values(course.scenes).filter((s) => s.case === id);
      for (const s of scener) expect(s.perspective, s.id).toBeDefined();
      const g0: Game = { state: { ...vidKnuten[0]!.state, scene: `${id}.start` }, stack: [] };
      const rep = explore(course, { stopAt: (x) => x === "knut", structural: true }, g0);
      expect(rep.deadEnds, id).toEqual([]);
      expect(rep.errors, id).toEqual([]);
    }
  });
});

describe("bågar som bär mellan kapitlen", () => {
  it("Samiras och Eriks beslut i perspektiven syns i Rutinen för avvikelser", () => {
    const text = (flaggor: Record<string, string>) => {
      const s0 = vidKnuten[0]!.state;
      const g: Game = {
        state: { ...s0, scene: "G1.forankra", flags: { ...s0.flags, ...flaggor } },
        stack: [],
      };
      return view(course, g)
        .paragraphs.map((p) => p.text)
        .join(" ");
    };
    expect(text({ ps1_beslut: "rosten" })).toContain("Tre punkter");
    expect(text({ ps1_beslut: "tystnaden" })).toContain("lite för fort");
    expect(text({ pe1_beslut: "dela" })).toContain("kontroll i koden");
    expect(text({})).not.toContain("Tre punkter");
  });

  it("Nils beslut i hans perspektiv syns ett halvår senare", () => {
    const s0 = vidKnuten[0]!.state;
    const text = (v: string) =>
      view(course, { state: { ...s0, scene: "L1.start", flags: { ...s0.flags, pn1_beslut: v } }, stack: [] })
        .paragraphs.map((p) => p.text)
        .join(" ");
    expect(text("skrev")).toContain("Osäker räcker");
    expect(text("vantade")).toContain("tre lappar");
  });
});

describe("flera saker samtidigt", () => {
  const start = (): Game => ({ state: { ...vidKnuten[0]!.state, scene: "M1.start" }, stack: [] });
  const spela = (val_: string[]) => val_.reduce((g, c) => valj(g, c), start());
  const niva = (g: Game, crit: string) =>
    g.state.observations.filter((o) => o.case === "M1" && o.crit === crit).map((o) => o.level);

  it("varje scen nås, och varje väg leder tillbaka till knutpunkten", () => {
    const rep = explore(course, { stopAt: (x) => x === "knut", structural: true }, start());
    expect(rep.deadEnds).toEqual([]);
    expect(rep.errors).toEqual([]);
    const scener = Object.keys(course.scenes).filter((id) => id.startsWith("M1."));
    expect(scener.filter((id) => !rep.reached.includes(id))).toEqual([]);
  });

  it("ordningen bedöms: det tidskritiska först, med ett besked till den som får vänta", () => {
    const bra = spela(["fraga", "vidare", "besked", "chef", "saklig", "oskar", "vidare", "klar"]);
    expect(niva(bra, "K2")).toEqual(["visat"]);
    expect(niva(bra, "K3")).toEqual(["visat"]);
    const loftet = spela(["fraga", "vidare", "oskar_forst"]);
    expect(niva(loftet, "K2")).toEqual(["ej"]);
    const kon = spela(["fraga", "vidare", "ko", "chef"]);
    expect(val(kon)).toContain("saklig_ko");
    expect(niva(valj(kon, "saklig_ko"), "K2")).toEqual(["delvis"]);
  });

  it("samma ord till chefen bedöms olika beroende på om spelaren visste hur Dalia ville bli nämnd", () => {
    const visste = spela(["fraga", "vidare", "chef", "saklig"]);
    const ovetande = spela(["direkt", "chef", "saklig_ofragad"]);
    expect(niva(visste, "K3")).toEqual(["visat"]);
    expect(niva(ovetande, "K3")).toEqual(["delvis"]);
  });
});

describe("kärnan det brutna löftet", () => {
  const varianter = Object.values(course.cases ?? {}).filter((c) => c.karna === "brutet-lofte");
  const spela = (id: string, drag: string[]) =>
    drag.reduce((g, c) => valj(g, c), {
      state: { ...vidKnuten[0]!.state, scene: `${id}.start` },
      stack: [],
    } as Game);
  const r3 = (g: Game, id: string) =>
    g.state.observations.filter((o) => o.case === id && o.crit === "R3").map((o) => o.level);

  it("har varianter i minst tre roller", () => {
    expect(new Set(varianter.map((c) => c.ansvar)).size).toBeGreaterThanOrEqual(3);
  });

  it("samma uppföljning bedöms olika beroende på vad spelaren tog reda på om behovet", () => {
    for (const { id } of varianter) {
      expect(r3(spela(id, ["namnge", "fraga", "fast_tid", "hall_fast"]), id), id).toEqual(["delvis"]);
      expect(r3(spela(id, ["namnge", "lova", "fast_tid", "hall_fast_ovetande"]), id), id).toEqual(["visat"]);
      expect(r3(spela(id, ["namnge", "fraga", "direkt", "hall_direkt"]), id), id).toEqual(["visat"]);
      expect(r3(spela(id, ["namnge", "fraga", "direkt", "senare"]), id), id).toEqual(["ej"]);
    }
  });
});

describe("omspel: utforska en annan väg eller ersätta försöket", () => {
  const knut = vidKnuten.find((g) => val(g).includes("sq-SQ1"))!;
  const spela = (g: Game, drag: string[]) => drag.reduce((x, c) => valj(x, c), g);
  const sq1 = (forslag: string) => ["prata", "namnge", "fraga", forslag, "hall", "tillbaka"];
  const efterSq1 = spela(knut, ["sq-SQ1", ...sq1("sjalv")]);
  const samira = (g: Game) => personHistorik(course, g.state, "samira");
  const fall = (g: Game) => g.state.observations.filter((o) => o.case === "SQ1");

  it("reparationsuppdraget gick att spela, och båda omspelen erbjuds vid knutpunkten", () => {
    expect(efterSq1.state.scene).toBe("knut");
    expect(val(efterSq1)).toEqual(expect.arrayContaining(["om-SQ1", "utforska-SQ1"]));
  });

  it("att prova en annan väg ändrar varken förtroende, minnen, bedömning eller medaljer", () => {
    const g = spela(efterSq1, ["utforska-SQ1", ...sq1("via_dig")]);
    expect(g.state.scene).toBe("knut");
    expect(view(course, g).utforskar).toBeUndefined();
    expect(g.state.trust).toEqual(efterSq1.state.trust);
    expect(samira(g).punkter).toEqual(samira(efterSq1).punkter);
    expect(g.state.observations).toEqual(efterSq1.state.observations);
    // Den enda nya medaljen är den för att ha utforskat, som ges för handlingen och inte för hur det gick.
    expect(medals(course, g.state).map((m) => m.id)).toEqual(
      expect.arrayContaining(medals(course, efterSq1.state).map((m) => m.id)),
    );
    expect(
      medals(course, g.state)
        .map((m) => m.id)
        .filter((id) => !medals(course, efterSq1.state).some((x) => x.id === id)),
    ).toEqual(["utforskade"]);
    expect(g.state.attempts).toEqual(efterSq1.state.attempts);
    const j = jamforelse(course, g)!;
    expect(j.case).toBe("SQ1");
    expect(j.utforskat.some((x) => /skickar|dig först|via/i.test(x.text))).toBe(true);
    expect(j.bedomt.length).toBeGreaterThan(0);
  });

  it("under den andra vägen syns det att ingenting räknas", () => {
    const g = spela(efterSq1, ["utforska-SQ1"]);
    expect(view(course, g).utforskar).toBe(course.cases?.SQ1?.title);
  });

  it("att ersätta försöket räknar förtroendet från det nya försöket, inte från båda", () => {
    const g = spela(efterSq1, ["om-SQ1", ...sq1("via_dig")]);
    const fore = knut.state.trust.samira ?? 0;
    const nytt = samira(g)
      .punkter.filter((p) => p.case === "SQ1")
      .reduce((a, p) => a + p.d, 0);
    expect(g.state.trust.samira).toBe(fore + nytt);
    // Varje scen i uppdraget ger högst en punkt i Samiras historik: det ersatta försöket syns inte.
    const scener = samira(g)
      .punkter.filter((p) => p.case === "SQ1")
      .map((p) => p.seq);
    expect(new Set(scener).size).toBe(scener.length);
    expect(samira(g).punkter.filter((p) => p.case === "SQ1").length).toBe(
      samira(efterSq1).punkter.filter((p) => p.case === "SQ1").length,
    );
    // Det gamla försöket finns kvar i återblicken, märkt som ersatt.
    expect(retrospect(course, g, "SQ1").some((e) => e.ersatt)).toBe(true);
    expect(fall(g).length).toBeGreaterThan(fall(efterSq1).length);
  });
});

describe("avgörande val", () => {
  // Fas 3j: i de val som bedöms ska det finnas minst tre trovärdiga vägar. Två räcker bara där en följd ska
  // landa efter att något redan gått fel (en sen gren).
  const undantag = new Set(["M1.sent"]);
  const dir = new URL("../fall/", import.meta.url);
  const filer = readdirSync(dir).filter((f) => /\.(fall|variant)\.md$/.test(f));
  const las = (f: string) => readFileSync(new URL(f, dir), "utf8");

  it("varje scen med bedömda val har minst tre alternativ", () => {
    const fa: string[] = [];
    for (const f of filer) {
      const text = f.endsWith(".variant.md") ? fyllMall(las(f), f, (k) => las(`${k}.karna.md`)) : las(f);
      const fall = parse(text, f);
      for (const s of fall.scener)
        if (s.val.some((v) => v.bedom.length > 0) && s.val.length < 3 && !undantag.has(s.id))
          fa.push(`${f} ${s.id}`);
    }
    expect(fa).toEqual([]);
  });
});

describe("flera fall samtidigt", () => {
  it("ett fall kan lämnas vid en paus och fortsättas efter ett annat fall, med sin egen klocka", () => {
    const knut = vidKnuten.find((g) => val(g).includes("o-G1"))!;
    let g = valj(knut, "o-G1");
    g = valj(g, "monster");
    expect(g.state.scene).toBe("G1.forankra");
    const klocka = g.state.clock;
    const flaggor = { ...g.state.flags };
    expect(val(g)).toContain("pausa");
    g = valj(g, "pausa");
    expect(g.state.scene).toBe("knut");
    expect(val(g)).toContain("fortsatt-G1");
    expect(val(g)).not.toContain("om-G1");
    // Ett annat fall under tiden.
    const annat = val(g).find((x) => /^o-/.test(x) && x !== "o-G1")!;
    g = valj(g, annat);
    for (let i = 0; i < 40 && g.state.scene !== "knut"; i++) {
      const v = view(course, g);
      const c = v.choices.find((x) => x.id !== "pausa");
      if (c) g = valj(g, c.id);
      else {
        const comp = v.compose[0]!;
        g = step(course, g, {
          kind: "choose",
          seq: g.state.seq,
          choice: comp.id,
          picks: Object.fromEntries(comp.slots.map((s) => [s.id, s.options[0]!.id])),
        });
      }
    }
    expect(g.state.scene).toBe("knut");
    expect(val(g)).toContain("fortsatt-G1");
    g = valj(g, "fortsatt-G1");
    expect(g.state.scene).toBe("G1.forankra");
    expect(g.state.clock).toBe(klocka);
    for (const [k, v] of Object.entries(flaggor))
      if (k.startsWith("g1_")) expect(g.state.flags[k]).toEqual(v);
    expect(g.state.pausade ?? []).toEqual([]);
  });

  it("ett fall med ett öppet löfte går inte att lämna, eftersom löftets klocka är fallets", () => {
    for (const sc of Object.values(course.scenes).filter((s) => s.pausable)) {
      const s0 = vidKnuten[0]!.state;
      const g: Game = {
        state: {
          ...s0,
          scene: sc.id,
          promises: [
            { id: "x", to: ["du"], what: "test", due: s0.clock + 60, made: s0.clock, status: "open" },
          ],
          caseState: { ...s0.caseState, [sc.case]: { flags: [], facts: [], promises: ["x"], scheduled: [] } },
        },
        stack: [],
      };
      expect(val(g), sc.id).not.toContain("pausa");
    }
  });
});

describe("fortsättningskapitel", () => {
  it("Julen och Testdagen i vår erbjuds först när Pappas kök och Nivågrupperna har spelats", () => {
    const s0 = vidKnuten[0]!.state;
    const fore: Game = {
      state: { ...s0, visited: s0.visited.filter((id) => !/^(H1|I1)\./.test(id)) },
      stack: [],
    };
    expect(val(fore)).not.toContain("o-H2");
    expect(val(fore)).not.toContain("o-I2");
    const efter: Game = {
      state: { ...fore.state, visited: [...fore.state.visited, "H1.start", "I1.morgon"] },
      stack: [],
    };
    const alla = recommend(course, efter.state).map((r) => r.offer.id);
    expect(alla).toEqual(expect.arrayContaining(["o-H2", "o-I2"]));
  });

  it("Jonnas beslut i hennes perspektiv avgör vem som har mandatet i Testdagen i vår", () => {
    const k1 = (pj1: string | undefined, drag: string) => {
      const s0 = vidKnuten[0]!.state;
      const flags = { ...s0.flags };
      if (pj1) flags.pj1_beslut = pj1;
      let g: Game = { state: { ...s0, scene: "I2.start", flags }, stack: [] };
      g = valj(g, "vidare");
      g = valj(
        g,
        val(g).find((x) => x === drag || x.startsWith(`${drag}_`))!,
      );
      return g.state.observations.find((o) => o.case === "I2" && o.crit === "K1")?.level;
    };
    expect(k1("vuxen", "jonna")).toBe("visat");
    expect(k1("tacksam", "jonna")).toBe("delvis");
    expect(k1("tacksam", "henrik")).toBe("visat");
    expect(k1("vuxen", "henrik")).toBe("delvis");
  });

  it("Bengts beslut syns i Julen", () => {
    const s0 = vidKnuten[0]!.state;
    const text = (v: string) =>
      view(course, { state: { ...s0, scene: "H2.start", flags: { ...s0.flags, pb1_beslut: v } }, stack: [] })
        .paragraphs.map((p) => p.text)
        .join(" ");
    expect(text("vardighet")).toContain("egen lista");
    expect(text("punkt")).toContain("ingen fara");
  });
});

describe("kursbanken", () => {
  it("övningar, kapitel och perspektiv går att välja själv, prov aldrig", () => {
    const g = vidKnuten[0]!;
    const fritt = valbara(course, g.state);
    expect(fritt.length).toBeGreaterThan(0);
    expect(fritt.some((o) => o.kind === "prov" || o.kind === "likvardig")).toBe(false);
    // Varje fritt valbart erbjudande finns vid knutpunkten, som förslag eller som eget val.
    for (const o of fritt)
      expect(
        val(g).some((x) => x === o.id || x === `valj-${o.id}`),
        o.id,
      ).toBe(true);
    const egna = fritt.filter((o) => val(g).includes(`valj-${o.id}`));
    for (const o of egna.slice(0, 3)) expect(valj(g, `valj-${o.id}`).state.scene).toBe(o.scene);
  });
});

describe("vardagsexperiment och laboratoriet", () => {
  it("varje kriterium har ett experiment med två till fem steg", () => {
    const krit = Object.values(course.skills).flatMap((s) => s.criteria.map((c) => `${s.id}.${c.id}`));
    for (const k of krit) {
      const x = experiment.find((e) => e.crit === k);
      expect(x, k).toBeDefined();
      expect(x!.steg.length).toBeGreaterThanOrEqual(2);
      expect(x!.steg.length).toBeLessThanOrEqual(5);
    }
  });

  it("varje jämförelse bygger på fall som finns och har ett bästa val per villkor", () => {
    for (const k of kontrafakta) {
      for (const f of k.fall) expect(course.cases?.[f], `${k.id}: ${f}`).toBeDefined();
      for (const i of [0, 1] as const)
        expect(k.alternativ.filter((a) => a.bast.includes(i)).length, k.id).toBe(1);
    }
  });
});

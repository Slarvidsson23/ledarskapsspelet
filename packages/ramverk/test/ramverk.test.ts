import { describe, expect, it } from "vitest";
import { nivaer, steg, kvaliteter, lagen } from "../src/kompetens.ts";
import { poster, post } from "../src/evidens.ts";

describe("kompetensmodellen", () => {
  it("har 16 nivåer i ordning, var och en i exakt ett steg", () => {
    expect(nivaer.map((n) => n.nr)).toEqual(Array.from({ length: 16 }, (_, i) => i + 1));
    expect(steg.flatMap((s) => s.nivaer).sort((a, b) => a - b)).toEqual(nivaer.map((n) => n.nr));
    for (const n of nivaer) expect(steg.find((s) => s.id === n.steg)?.nivaer).toContain(n.nr);
  });

  it("varje nivå har 3–4 kriterier med unika id:n i rätt form", () => {
    const ids = nivaer.flatMap((n) => n.kriterier.map((k) => k.id));
    expect(new Set(ids).size).toBe(ids.length);
    for (const n of nivaer) {
      expect(n.kriterier.length).toBeGreaterThanOrEqual(3);
      expect(n.kriterier.length).toBeLessThanOrEqual(4);
      for (const k of n.kriterier) {
        expect(k.id.startsWith(`${n.id}.K`)).toBe(true);
        expect(k.visar.length).toBeGreaterThan(20);
        expect(k.brist.length).toBeGreaterThan(15);
      }
    }
  });

  it("varje nivå anger villkor som gör kriterierna synliga", () => {
    for (const n of nivaer) expect(n.synsNar.length).toBeGreaterThan(0);
  });

  it("förkunskaper pekar bara bakåt eller till lägre nivå, så att stegen går att gå i ordning", () => {
    for (const n of nivaer) for (const p of n.forkunskap) expect(p).toBeLessThan(n.nr);
  });

  it("lägen och kvaliteter som nämns finns", () => {
    const l = new Set(lagen.map((x) => x.id));
    for (const n of nivaer) for (const x of n.lagen) expect(l.has(x)).toBe(true);
    expect(kvaliteter).toHaveLength(4);
  });
});

describe("evidensen", () => {
  it("registrets 100 poster finns, plus tillägg med unika id:n", () => {
    const ids = poster.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (let i = 1; i <= 100; i++) expect(post(String(i))).toBeDefined();
  });

  it("de tolv pilotposterna är stjärnmärkta som i registret", () => {
    const pilot = poster.filter((p) => p.pilot).map((p) => p.id);
    expect(pilot).toEqual(["1", "11", "12", "17", "21", "22", "31", "34", "41", "51", "60", "100"]);
  });

  it("varje hänvisning från en nivå eller kvalitet finns i registret", () => {
    for (const id of [...nivaer.flatMap((n) => n.evidens), ...kvaliteter.flatMap((q) => q.evidens)])
      expect(post(id), id).toBeDefined();
  });

  it("ingen varningspost bär ett kriterium", () => {
    for (const n of nivaer)
      for (const id of n.evidens) expect(post(id)?.klass, `${n.id} ${id}`).not.toBe("V");
  });

  it("varje nivå har minst en post med empiriskt stöd (A eller B)", () => {
    for (const n of nivaer)
      expect(
        n.evidens.some((id) => ["A", "B"].includes(post(id)?.klass ?? "")),
        n.id,
      ).toBe(true);
  });

  it("varje klassning har en grund", () => {
    for (const p of poster) expect(p.grund.length, p.id).toBeGreaterThan(20);
  });
});

import { karaktarer, sasonger, varld } from "../src/bibel.ts";
import { characters } from "../../content/src/ram.ts";

describe("berättelsebibeln", () => {
  it("säsongerna täcker alla 16 nivåer", () => {
    const n = new Set(sasonger.flatMap((s) => s.avsnitt.flatMap((a) => a.nivaer)));
    expect([...n].sort((a, b) => a - b)).toEqual(Array.from({ length: 16 }, (_, i) => i + 1));
  });

  it("karaktärernas nivåer finns", () => {
    for (const k of karaktarer)
      for (const n of k.nivaer) expect(n >= 1 && n <= 16, `${k.id} ${n}`).toBe(true);
  });

  it("karaktärerna från kapitel 1 heter samma sak i bibeln som i spelet", () => {
    for (const id of ["samira", "lin", "erik"])
      expect(karaktarer.find((k) => k.id === id)?.namn).toBe(characters[id]?.name);
  });

  it("varje karaktär har drivkraft, rädsla, hemlighet, båge och röst", () => {
    for (const k of karaktarer)
      for (const f of [k.drivs, k.radd, k.hemlighet, k.bage, k.rost])
        expect(f.length, k.id).toBeGreaterThan(10);
  });

  it("organisationen är namngiven och kunderna från kapitel 1 finns med", () => {
    expect(varld.kunder.map((k) => k.namn)).toEqual(
      expect.arrayContaining(["Hallbergs Logistik", "Nordfrakt"]),
    );
  });
});

describe("spelstrukturen", () => {
  it("varje nivå hör till exakt en kategori", async () => {
    const { kategorier } = await import("../src/spelstruktur.ts");
    const alla = kategorier.flatMap((k) => k.nivaer).sort((a, b) => a - b);
    expect(alla).toEqual(nivaer.map((n) => n.nr));
  });

  it("arenor har unika id:n, och familj och nära relationer ger aldrig intyg", async () => {
    const { arenor } = await import("../src/spelstruktur.ts");
    expect(new Set(arenor.map((a) => a.id)).size).toBe(arenor.length);
    for (const id of ["familj", "relationer"]) expect(arenor.find((a) => a.id === id)?.intyg).toBe(false);
    for (const a of arenor) expect(a.motivering.length).toBeGreaterThan(20);
  });

  it("diplomreglerna kräver mer ju högre steg, och fler arenor än en från steg B", async () => {
    const { diplomregler, diplomniva } = await import("../src/spelstruktur.ts");
    const ordning = ["A", "B", "C", "D"] as const;
    for (const [i, s] of ordning.entries()) {
      if (i === 0) continue;
      const a = diplomregler[ordning[i - 1] ?? "A"];
      const b = diplomregler[s];
      expect(b.fallPerNiva).toBeGreaterThanOrEqual(a.fallPerNiva);
      expect(b.arenor).toBeGreaterThanOrEqual(a.arenor);
      expect(b.prov).toBeGreaterThanOrEqual(a.prov);
    }
    expect(diplomregler.B.arenor).toBeGreaterThanOrEqual(2);
    for (const s of ordning) expect(diplomniva[s].namn.length).toBeGreaterThan(2);
  });

  it("medaljreglerna vilar på registrerade poster", () => {
    expect(post("T27")?.klass).toBe("A");
    expect(post("T05")).toBeDefined();
    expect(post("T28")?.klass).toBe("V");
  });

  it("poängreglerna stämmer med motorns regler och säger att utfall inte ger poäng", async () => {
    const { poangregler, medaljregler } = await import("../src/spelstruktur.ts");
    expect(poangregler.some((r) => r.includes("aldrig ur utfallet"))).toBe(true);
    expect(poangregler.some((r) => r.includes("diplom"))).toBe(true);
    expect(medaljregler.some((r) => r.includes("Topplistan är frivillig"))).toBe(true);
  });
});

describe("karaktärsdjup", () => {
  it("varje fördjupad karaktär har vilja, behov, lögn, sår, minst två maner och minst en båge", async () => {
    const { djup } = await import("../src/karaktarsdjup.ts");
    expect(djup.length).toBeGreaterThanOrEqual(6);
    for (const d of djup) {
      for (const k of ["vill", "behover", "logn", "sar", "hinder", "kansla"] as const)
        expect(d[k].length, `${d.id}: ${k}`).toBeGreaterThan(15);
      expect(d.maner.length, d.id).toBeGreaterThanOrEqual(2);
      expect(d.bagar.length, d.id).toBeGreaterThanOrEqual(1);
    }
  });
});

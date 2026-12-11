// Det diagnostiska startprovet: anpassningen, resultatet utan betyg och förslagen som motorn låter spelaren
// börja i.
import { describe, expect, it } from "vitest";
import { kategorier } from "@ledarskapsspelet/ramverk";
import { caseArena, replay, type DiagnosSvar } from "@ledarskapsspelet/engine";
import {
  course,
  IGENKANNING,
  nastaFraga,
  STARTPROV_FRAGOR,
  STARTPROV_KATEGORIER,
  startprovProfil,
  traff,
} from "../src/index.ts";

/** Spelar provet: för varje fråga läggs poängen på ett alternativ av den nivån, med säkerheten. */
function svara(
  niva: "visat" | "ej",
  sakerhet: number,
  kanner = IGENKANNING.map(() => 2),
  arena?: string,
): DiagnosSvar {
  const svar: DiagnosSvar["svar"] = [];
  for (let f = nastaFraga(svar); f; f = nastaFraga(svar)) {
    const i = f.alternativ.findIndex((a) => a.niva === niva);
    svar.push({ fraga: f.id, poang: f.alternativ.map((_, j) => (j === i ? 10 : 0)), sakerhet });
  }
  return { kanner, svar, arena: arena ?? null };
}

describe("startprovet", () => {
  it("har samma kategorier och nivåer som ramverket, och en grund och en fördjupning per kategori", () => {
    expect(STARTPROV_KATEGORIER.map((k) => [k.id, k.nivaer]).sort()).toEqual(
      kategorier.map((k) => [k.id, k.nivaer]).sort(),
    );
    for (const k of STARTPROV_KATEGORIER) {
      const fr = STARTPROV_FRAGOR.filter((f) => f.kategori === k.id);
      expect(fr.map((f) => f.niva).sort()).toEqual(["fordjupning", "grund"]);
      for (const f of fr) {
        expect(f.alternativ.map((a) => a.niva).sort()).toEqual(["delvis", "ej", "visat"]);
        for (const a of f.alternativ) expect(a.varfor.length).toBeGreaterThan(30);
      }
    }
  });

  it("det starkaste alternativet står inte på samma plats i alla frågor", () => {
    const platser = new Set(STARTPROV_FRAGOR.map((f) => f.alternativ.findIndex((a) => a.niva === "visat")));
    expect(platser.size).toBe(3);
  });

  it("träffen räknar visat helt och delvis till hälften", () => {
    const f = STARTPROV_FRAGOR[0]!;
    const p = (niva: string, n: number) => f.alternativ.map((a) => (a.niva === niva ? n : 0));
    expect(traff(f, p("visat", 10))).toBe(1);
    expect(traff(f, p("delvis", 10))).toBe(0.5);
    expect(traff(f, p("ej", 10))).toBe(0);
  });

  it("den som svarar bra och säkert får fördjupningen, den som svarar svagt grunden", () => {
    const bra = svara("visat", 80);
    expect(bra.svar[0]!.fraga).toMatch(/-grund$/);
    expect(bra.svar.slice(1).every((x) => x.fraga.endsWith("-fordjupning"))).toBe(true);
    const osaker = svara("visat", 20);
    expect(osaker.svar.every((x) => x.fraga.endsWith("-grund"))).toBe(true);
    expect(svara("ej", 90).svar.every((x) => x.fraga.endsWith("-grund"))).toBe(true);
  });

  it("ger en startpunkt per kategori, kalibrering och högst tre förslag med skäl, utan betyg", () => {
    const stark = startprovProfil(course, svara("visat", 80));
    expect(Object.values(stark.steg).filter((x) => x === "C").length).toBe(4);
    expect(stark.kalibrering).toBe(4);
    expect(stark.forslag.some((f) => f.scene === course.startScene)).toBe(true);
    expect(stark.forslag).toHaveLength(3);

    const ny = startprovProfil(course, svara("ej", 90, undefined, "offentlig"));
    expect(Object.values(ny.steg).every((x) => x === "A")).toBe(true);
    expect(ny.kalibrering).toBe(0);
    expect(ny.sakerhetMotTraff).toBeGreaterThan(0.5);
    expect(ny.forslag.length).toBeGreaterThan(0);
    expect(ny.forslag.length).toBeLessThanOrEqual(3);
    for (const f of ny.forslag) {
      expect(f.why.length).toBeGreaterThan(30);
      expect(course.scenes[f.scene]).toBeDefined();
    }
    // Den valda verksamheten går först där det finns en övning i den.
    expect(
      ny.forslag.some((f) => caseArena(course, course.scenes[f.scene]?.case ?? "") === "offentlig"),
    ).toBe(true);
  });

  it("de lägen man känner igen mest styr vilka kategorier förslagen gäller", () => {
    const kanner = IGENKANNING.map((g) => (g.kategori === "paverkan" ? 4 : 0));
    const p = startprovProfil(course, svara("ej", 50, kanner));
    expect(p.forslag[0]!.kategori).toBe("paverkan");
    expect(p.relevans.paverkan).toBe(8);
  });

  it("avvisar svar som provet inte kunde ha gett", () => {
    const ok = svara("visat", 80);
    expect(() => startprovProfil(course, { ...ok, kanner: [1, 2] })).toThrow();
    const fel = { ...ok, svar: [...ok.svar].reverse() };
    expect(() => startprovProfil(course, fel)).toThrow();
    const nio = { ...ok, svar: ok.svar.map((x, i) => (i === 0 ? { ...x, poang: x.poang.map(() => 3) } : x)) };
    expect(() => startprovProfil(course, nio)).toThrow();
  });

  it("motorn börjar i ett förslag, sparar resultatet och föreslår de andra förslagen först", () => {
    const svar = svara("ej", 60, undefined, "naringsliv");
    const profil = startprovProfil(course, svar);
    const forsta = profil.forslag[0]!;
    const g = replay(course, [{ kind: "start", seq: 0, scene: forsta.scene, diagnos: svar }]);
    expect(g.state.scene).toBe(forsta.scene);
    expect(g.state.diagnos?.steg).toEqual(profil.steg);
    expect(g.state.flags.diagnos).toBe(profil.kalibrering);
    // En scen som inte är ett förslag eller en ingång går inte att börja i.
    const annan = course.offers.find(
      (o) =>
        o.kind === "prov" &&
        !profil.forslag.some((f) => f.scene === o.scene) &&
        !(course.starts ?? []).includes(o.scene),
    )!;
    expect(() => replay(course, [{ kind: "start", seq: 0, scene: annan.scene, diagnos: svar }])).toThrow();
    // Utan svar gäller bara de vanliga ingångarna.
    if (!(course.starts ?? []).includes(forsta.scene))
      expect(() => replay(course, [{ kind: "start", seq: 0, scene: forsta.scene }])).toThrow();
  });
});

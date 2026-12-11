// Där vägar möts ska berättelsen fortsätta från det spelaren faktiskt gjorde. Användartestet hittade två
// brott: en gemensam scen som beskrev en annan handling än den spelaren valt, och ett perspektiv som slutade
// annorlunda än huvudfallet sa att samma kväll hade slutat.
import { describe, expect, it } from "vitest";
import { type Game, newGame, skillnaderMotTidigare, step, view } from "@ledarskapsspelet/engine";
import { course } from "../src/index.ts";

const valj = (g: Game, id: string) => step(course, g, { kind: "choose", seq: g.state.seq, choice: id });
const text = (g: Game) =>
  view(course, g)
    .paragraphs.map((p) => p.text)
    .join(" ");

describe("en gemensam nästa scen börjar med det spelaren gjorde", () => {
  it.each([
    ["V29", "narmast", /Lars ringer tillbaka/, /chatten/],
    ["V29", "alla", /chatten/, /Lars ringer tillbaka/],
  ])("%s: efter %s", (fall, val, med, utan) => {
    const g = valj(newGame(course, `${fall}.start`), val);
    expect(text(g)).toMatch(med);
    expect(text(g)).not.toMatch(utan);
  });

  it("varje variant av kärnan har en egen öppning för varje väg", () => {
    const varianter = Object.values(course.cases ?? {}).filter(
      (x) =>
        x.karna === "fraga-ratt" &&
        course.scenes[`${x.id}.start`] &&
        view(course, newGame(course, `${x.id}.start`)).choices.some((c) => c.id === "narmast"),
    );
    expect(varianter.length).toBeGreaterThanOrEqual(3);
    for (const c of varianter) {
      const ut = ["narmast", "alla", "unik"].map((v) => text(valj(newGame(course, `${c.id}.start`), v)));
      expect(new Set(ut).size).toBe(3);
    }
  });
});

describe("ett perspektiv följer det som hände i huvudfallet", () => {
  function nilsKvall(rutin: string): Game {
    const g = newGame(course, "PN1.start");
    const s = structuredClone(g.state);
    s.flags.g1_rutin = rutin;
    s.visited.push("G1.form", "G1.senare");
    return valj({ state: s, stack: [] }, "vidare");
  }

  it("med den enkla listan skrev Nils, som i huvudfallet, och kunden hittar inget", () => {
    const g = valj(nilsKvall("enkel"), "sa_gick");
    expect(text(g)).toMatch(/Kanske dubbletter/);
    expect(text(g)).not.toMatch(/tangentbordet|kunden hittar/i);
  });

  it("en annan möjlig kväll sägs vara just det innan den öppnas, med en valtext som säger vad som ändras", () => {
    const val = view(course, nilsKvall("enkel")).choices.find((c) => c.id === "annan")!;
    expect(val.label).toBe("Se vad som kunde ha hänt om Nils väntat");
    expect(val.detail).toMatch(/^Det här hände inte/);
    expect(text(valj(nilsKvall("enkel"), "annan"))).toMatch(/En kväll som inte hände/);
    const tung = view(course, nilsKvall("tung")).choices.find((c) => c.id === "annan_skriv")!;
    expect(tung.label).toBe("Se vad som kunde ha hänt om Nils sagt till ändå");
  });

  it("Nils väljer inte fritt när huvudfallet redan berättat kvällen", () => {
    const ids = view(course, nilsKvall("tung")).choices.map((c) => c.id);
    expect(ids).toEqual(expect.arrayContaining(["sa_gick", "annan_skriv"]));
    expect(ids).not.toContain("skriv");
    // Det gamla valet finns kvar för omspel av äldre omgångar, men visas inte.
    const g = nilsKvall("tung");
    expect(() => valj(g, "skriv")).not.toThrow();
  });
});

describe("verkliga beslut har fler än en väg", () => {
  it("Pappas kök, fredag kväll utan löfte: tre möjligheter", () => {
    const g = newGame(course, "H1.fredag");
    expect(view(course, g).choices.filter((c) => c.id !== "pausa").length).toBeGreaterThanOrEqual(3);
  });
});

describe("samma val, en annan bedömning", () => {
  const spela = (start: string, val: string[]) => val.reduce(valj, newGame(course, start));

  it("Kylrummet: samma val i restaurangen och skolköket förklaras med det som avgör i varje fall", () => {
    const g1 = spela("G5.start", ["kolla", "tillfallig"]);
    const g2 = spela("G6.start", ["kolla", "tillfallig"]);
    const s = structuredClone(g2.state);
    s.observations = [...g1.state.observations, ...g2.state.observations];
    s.log = [...g1.state.log, ...g2.state.log];
    const lista = skillnaderMotTidigare(course, s, "G6");
    const u3 = lista.find((x) => x.crit === "U3")!;
    expect(u3.dar).toMatchObject({ fall: "G5", niva: "visat" });
    expect(u3.har).toMatchObject({ fall: "G6", niva: "delvis" });
    expect(u3.har.avgor).toMatch(/fyra gånger/);
    expect(u3.dar.avgor).toMatch(/åtta år/);
  });

  it("varje par av systerprov har en mening om vad som avgör i valpunkten där de skiljer sig", () => {
    for (const id of ["G5.val", "G6.val", "G3.val", "G4.val"])
      if (course.scenes[id]) expect(course.scenes[id]!.avgor, id).toBeTruthy();
  });
});

describe("repetitionen ber först om spelarens egna ord", () => {
  it.each(["R1", "R2"])("%s: en skrivfråga, sedan alternativen och sist ett ändrat läge", (r) => {
    const g = newGame(course, `${r}.start`);
    const v = view(course, g);
    expect(v.reflect).toBeTruthy();
    expect(v.choices.map((c) => c.id).filter((x) => x !== "pausa")).toEqual(["visa"]);
    const skrev = step(course, g, { kind: "choose", seq: g.state.seq, choice: "visa", reflection: "Tiden." });
    expect(skrev.state.scene).toBe(`${r}.val`);
    expect(view(course, skrev).choices.filter((c) => c.id !== "pausa")).toHaveLength(3);
    const efter = valj(skrev, view(course, skrev).choices[0]!.id);
    expect(efter.state.scene).toBe(`${r}.ny`);
    expect(view(course, efter).choices.filter((c) => c.id !== "pausa").length).toBeGreaterThanOrEqual(2);
  });

  it("de gamla valen i första scenen går att spela om, så att äldre omgångar kan flyttas", () => {
    const g = newGame(course, "R1.start");
    expect(valj(g, "tid").state.scene).toBe("R1.slut");
  });
});

describe("provvarianter som skiljer sig", () => {
  const spela = (start: string, val: string[]) => val.reduce(valj, newGame(course, start));
  const niva = (g: Game) => g.state.observations.filter((o) => o.crit === "U3").map((o) => o.level);

  it("kärnan rutin: samma förankrade rutin räcker när inget kan hända före mötet, men inte när risken finns i morgon", () => {
    const fall = (start: string) => course.scenes[start]!.case;
    const lugn = Object.values(course.cases ?? {}).find(
      (c) => c.karna === "rutin" && c.title === "Felanmälningarna",
    )!;
    const akut = Object.values(course.cases ?? {}).find(
      (c) => c.karna === "rutin" && c.title === "Skyddsronden",
    )!;
    for (const [c, med, tillfallig] of [
      [lugn.id, "visat", "delvis"],
      [akut.id, "delvis", "visat"],
    ] as const) {
      const fore = spela(`${c}.start`, ["monster"]);
      expect(fall(`${c}.start`)).toBe(c);
      expect(niva(valj(fore, "med"))).toEqual([med]);
      expect(niva(valj(fore, "tillfallig"))).toEqual([tillfallig]);
      expect(course.scenes[`${c}.forslag`]!.avgor).toBeTruthy();
    }
  });
});

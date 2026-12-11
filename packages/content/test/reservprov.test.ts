// Ett intyg ska alltid gå att nå. När alla prov för en färdighet är spelade och ett kriterium saknar ett prov,
// ges ett nytt bedömningstillfälle i ett spelat provfall, och det försöket räknas som prov. Användartestet
// fastnade här på nivå 13 (Samordna över gruppgränser): alla fall klara, Kontakt där den saknas visad i tre fall,
// men inget nytt prov att få.
import { describe, expect, it } from "vitest";
import {
  type Game,
  type Observation,
  type WorldState,
  forklara,
  newGame,
  recommend,
  step,
  summarize,
  view,
} from "@ledarskapsspelet/engine";
import { course } from "../src/index.ts";

const SKILL = "F15";
const prov = course.offers.filter((o) => o.skill === SKILL && o.kind === "prov" && !o.efter);
const ovning = course.offers.filter((o) => o.skill === SKILL && o.kind === "ovning" && !o.efter);
const fallFor = (scene: string) => course.scenes[scene]!.case;

function obs(
  c: string,
  scene: string,
  crit: string,
  level: Observation["level"],
  mode: Observation["mode"],
  attempt = 1,
  seq = 0,
): Observation {
  return {
    skill: SKILL,
    crit,
    level,
    text: "",
    seq,
    scene,
    case: c,
    mode,
    supported: false,
    basis: [],
    clock: 0,
    rules: "",
    attempt,
  } as unknown as Observation;
}

/** Alla prov och övningar för färdigheten spelade. X1 och X2 visade överallt, X3 bara i övningen. */
function allaProvSpelade(): Game {
  const g = newGame(course);
  const s: WorldState = structuredClone(g.state);
  s.scene = "knut";
  s.visited = [course.startScene, "knut", ...ovning.map((o) => o.scene), ...prov.map((o) => o.scene)];
  let seq = 1;
  for (const o of [...ovning, ...prov]) {
    const c = fallFor(o.scene);
    for (const crit of ["X1", "X2"])
      s.observations.push(obs(c, o.scene, crit, "visat", o.kind === "prov" ? "prov" : "ovning", 1, seq++));
    s.observations.push(
      obs(
        c,
        o.scene,
        "X3",
        o.kind === "prov" ? "delvis" : "visat",
        o.kind === "prov" ? "prov" : "ovning",
        1,
        seq++,
      ),
    );
  }
  return { state: s, stack: [] };
}

describe("ett nytt bedömningstillfälle när proven är slut", () => {
  it("knutpunkten ger ett nytt bedömningstillfälle i det provfall som spelades först, och säger vad som saknas", () => {
    const g = allaProvSpelade();
    const rec = recommend(course, g.state).find((r) => r.offer.skill === SKILL);
    expect(rec?.omprov).toBe(fallFor(prov[0]!.scene));
    expect(rec?.offer.label).toMatch(/^Nytt bedömningstillfälle/);
    expect(rec?.why).toMatch(/kontakt där den saknas i ett prov/);
    const f = forklara(course, g.state).find((x) => x.skill === SKILL)!;
    expect(f.besked).toMatch(/Nytt bedömningstillfälle/);
  });

  it("försöket räknas som prov när det håller, och nästa saknade prov ges i ett annat fall", () => {
    let g = allaProvSpelade();
    const rec = recommend(course, g.state).find((r) => r.offer.skill === SKILL)!;
    g = step(course, g, { kind: "choose", seq: g.state.seq, choice: rec.offer.id });
    const c = rec.omprov!;
    expect(g.state.reservprov?.[c]).toBe(2);
    expect(g.state.scene).toBe(rec.offer.scene);
    expect(view(course, g).choices.length).toBeGreaterThan(0);

    // Spelaren visar alla tre i det nya försöket.
    const s = structuredClone(g.state);
    s.visited.push(rec.offer.scene, "knut");
    s.scene = "knut";
    for (const crit of ["X1", "X2", "X3"])
      s.observations.push(obs(c, rec.offer.scene, crit, "visat", "prov", 2, 900));
    const x3 = summarize(course, s)
      .find((x) => x.skill.id === SKILL)!
      .crits.find((k) => k.crit.id === "X3")!;
    expect(x3.provCases).toBe(1);

    // Två prov krävs: nästa tillfälle ges i ett annat fall, aldrig samma igen.
    const nasta = recommend(course, s).find((r) => r.offer.skill === SKILL);
    expect(nasta?.omprov).toBeDefined();
    expect(nasta?.omprov).not.toBe(c);
  });

  it("ett vanligt omtag av ett prov räknas fortfarande som övning", () => {
    const g = allaProvSpelade();
    const s = structuredClone(g.state);
    const c = fallFor(prov[0]!.scene);
    s.attempts[c] = 2;
    for (const crit of ["X1", "X2", "X3"])
      s.observations.push(obs(c, prov[0]!.scene, crit, "visat", "prov", 2, 900));
    const x3 = summarize(course, s)
      .find((x) => x.skill.id === SKILL)!
      .crits.find((k) => k.crit.id === "X3")!;
    expect(x3.provCases).toBe(0);
  });

  it("finns ett ospelat prov kvar ges inget reservprov", () => {
    const g = allaProvSpelade();
    const s = structuredClone(g.state);
    s.visited = s.visited.filter((v) => v !== prov.at(-1)!.scene);
    expect(recommend(course, s).some((r) => r.omprov)).toBe(false);
  });
});

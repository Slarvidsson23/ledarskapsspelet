// Bedömning och anpassning. Profilen räknas fram ur observationerna, aldrig ur hur berättelsen slutade.
// Pilotregel (att kalibrera): ett kriterium räknas som självständigt visat i ett fall när alla observationer
// av det i fallet är "visat" och ingen fick stöd. En färdighet är godkänd när varje kriterium har visats så i
// minst requiredCases olika fall, varav minst ett prov.
import { RULES_VERSION } from "./versions.ts";
import type { CritStatus, Course, Criterion, Level, Observation, Offer, Skill, WorldState } from "./types.ts";

const RANK: Record<Level, number> = { ej: 0, delvis: 1, visat: 2 };

export interface CritSummary {
  crit: Criterion;
  status: CritStatus;
  /** Den senaste observationen fick stöd (ledtråd eller omval). */
  supported: boolean;
  /** Fall där kriteriet visats självständigt. */
  cases: string[];
  provShown: boolean;
  latest?: Observation;
  observations: Observation[];
}

export interface SkillSummary {
  skill: Skill;
  status: "godkand" | "pagar" | "otillrackligt";
  crits: CritSummary[];
}

export function summarize(course: Course, s: WorldState): SkillSummary[] {
  return Object.values(course.skills).map((skill) => {
    const crits = skill.criteria.map((crit): CritSummary => {
      const obs = s.observations.filter((o) => o.skill === skill.id && o.crit === crit.id);
      // Per fall räknas det svagaste valet: en senare bra handling döljer inte en tidigare brist i samma fall.
      const byCase = new Map<string, { level: Level; supported: boolean; mode: Observation["mode"] }>();
      for (const o of obs) {
        const prev = byCase.get(o.case);
        byCase.set(o.case, {
          level: prev && RANK[prev.level] < RANK[o.level] ? prev.level : o.level,
          supported: Boolean(prev?.supported) || o.supported,
          mode: o.mode,
        });
      }
      const shown = [...byCase.entries()].filter(([, v]) => v.level === "visat" && !v.supported);
      const latest = obs[obs.length - 1];
      const latestCase = latest ? byCase.get(latest.case) : undefined;
      return {
        crit,
        status: latestCase ? latestCase.level : "otillrackligt",
        supported: Boolean(latestCase?.supported),
        cases: shown.map(([c]) => c),
        provShown: shown.some(([, v]) => v.mode === "prov"),
        latest,
        observations: obs,
      };
    });
    const godkand = crits.every((c) => c.cases.length >= skill.requiredCases && c.provShown);
    const none = crits.every((c) => c.status === "otillrackligt");
    return { skill, status: godkand ? "godkand" : none ? "otillrackligt" : "pagar", crits };
  });
}

export interface Recommendation {
  offer: Offer;
  /** Begriplig motivering till spelaren. */
  why: string;
}

function list(labels: string[]): string {
  if (labels.length <= 1) return labels.join("");
  return `${labels.slice(0, -1).join(", ")} och ${labels[labels.length - 1]}`;
}

/** Nästa steg per färdighet, bland uppgifter spelaren inte redan gjort. */
export function recommend(course: Course, s: WorldState): Recommendation[] {
  const out: Recommendation[] = [];
  const open = course.offers.filter((o) => !s.visited.includes(o.scene));
  for (const sum of summarize(course, s)) {
    if (sum.status === "godkand") continue;
    const id = sum.skill.id;
    const missing = sum.crits.filter((c) => c.status === "otillrackligt");
    const weak = sum.crits.filter((c) => c.status === "ej" || c.status === "delvis" || c.supported);
    const of = (kind: Offer["kind"], crits: CritSummary[] = []) =>
      open.filter(
        (o) =>
          o.skill === id &&
          o.kind === kind &&
          (crits.length === 0 || crits.some((c) => o.crits.includes(c.crit.id))),
      );

    if (missing.length === sum.crits.length) {
      const o = of("likvardig")[0];
      if (o)
        out.push({
          offer: o,
          why: `Din väg gav inget tillfälle att visa ${sum.skill.label.toLowerCase()}. Det säger inget om din förmåga, bara att underlaget saknas. Den här uppgiften ger samma möjlighet.`,
        });
      continue;
    }
    if (weak.length > 0) {
      const o = of("ovning", weak)[0];
      if (o) {
        out.push({
          offer: o,
          why: `Du har ännu inte självständigt visat ${list(weak.map((c) => c.crit.label.toLowerCase()))}. Övningen ändrar villkoren så att just det blir synligt, och ledtrådar finns.`,
        });
        continue;
      }
    }
    const o = of("prov")[0] ?? of("likvardig", missing)[0];
    if (o)
      out.push({
        offer: o,
        why:
          o.kind === "prov"
            ? "Ett nytt fall utan ledtrådar prövar om ditt omdöme håller när personer, mandat och tidspress är andra."
            : `${list(missing.map((c) => c.crit.label))} saknar fortfarande underlag.`,
      });
  }
  // Samma uppgift kan rekommenderas för två färdigheter. Visa den en gång.
  return out.filter((r, i) => out.findIndex((x) => x.offer.id === r.offer.id) === i);
}

export interface Certificate {
  skill: string;
  label: string;
  goal: string;
  criteria: { id: string; label: string; cases: string[] }[];
  course: string;
  version: string;
  rules: string;
}

/** Internt intyg: anger färdighet, kriterier, prövningsform och versioner. */
export function certificates(course: Course, s: WorldState): Certificate[] {
  return summarize(course, s)
    .filter((x) => x.status === "godkand")
    .map((x) => ({
      skill: x.skill.id,
      label: x.skill.label,
      goal: x.skill.goal,
      criteria: x.crits.map((c) => ({ id: c.crit.id, label: c.crit.label, cases: c.cases })),
      course: course.id,
      version: course.version,
      rules: RULES_VERSION,
    }));
}

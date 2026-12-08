// Bedömning och anpassning. Profilen räknas fram ur observationerna, aldrig ur hur berättelsen slutade.
// Pilotregel (att kalibrera): ett kriterium räknas som självständigt visat i ett fall när alla observationer
// av det i fallet är "visat" och ingen fick stöd. En färdighet är godkänd när varje kriterium har visats så i
// minst requiredCases olika fall, varav minst requiredProv (1) prov. Fall i arenor utan intyg (familj, nära
// relationer, självledarskap) är övning: de syns i profilen men räknas inte mot godkänt.
import { RULES_VERSION } from "./versions.ts";
import type { CritStatus, Course, Criterion, Level, Observation, Offer, Skill, WorldState } from "./types.ts";

const RANK: Record<Level, number> = { ej: 0, delvis: 1, visat: 2 };

export interface CritSummary {
  crit: Criterion;
  status: CritStatus;
  /** Den senaste observationen fick stöd (ledtråd eller omval). */
  supported: boolean;
  /** Fall där kriteriet visats självständigt, i arenor som kan ge intyg. */
  cases: string[];
  /** Fall där kriteriet visats självständigt i en arena utan intyg. Räknas inte mot godkänt. */
  practiceCases: string[];
  /** Antal av fallen i cases som var prov. */
  provCases: number;
  provShown: boolean;
  latest?: Observation;
  observations: Observation[];
}

export interface SkillSummary {
  skill: Skill;
  status: "godkand" | "pagar" | "otillrackligt";
  crits: CritSummary[];
}

/** Arenan ett fall hör till. Ett fall utan uppgift antas höra till en arena med intyg. */
export function caseArena(course: Course, caseId: string): string | undefined {
  return course.cases?.[caseId]?.arena;
}

export function countsForCertificate(course: Course, caseId: string): boolean {
  const arena = caseArena(course, caseId);
  if (!arena) return true;
  return course.arenas?.[arena]?.intyg ?? true;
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
      const all = [...byCase.entries()].filter(([, v]) => v.level === "visat" && !v.supported);
      const shown = all.filter(([c]) => countsForCertificate(course, c));
      const latest = obs[obs.length - 1];
      const latestCase = latest ? byCase.get(latest.case) : undefined;
      return {
        crit,
        status: latestCase ? latestCase.level : "otillrackligt",
        supported: Boolean(latestCase?.supported),
        cases: shown.map(([c]) => c),
        practiceCases: all.filter(([c]) => !countsForCertificate(course, c)).map(([c]) => c),
        provCases: shown.filter(([, v]) => v.mode === "prov").length,
        provShown: shown.some(([, v]) => v.mode === "prov"),
        latest,
        observations: obs,
      };
    });
    const prov = skill.requiredProv ?? 1;
    const godkand = crits.every((c) => c.cases.length >= skill.requiredCases && c.provCases >= prov);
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

export interface Forklaring {
  skill: string;
  label: string;
  status: SkillSummary["status"];
  /** Vad som saknas för godkänt, ett kriterium per rad. Tomt när färdigheten är godkänd. */
  saknas: string[];
  /** Nästa uppgift, om det finns en. */
  nasta?: string;
  /** Hela beskedet i en mening. Ingen färdighet får lämnas utan ett begripligt besked. */
  besked: string;
}

/** Ett begripligt besked per färdighet: godkänd, nästa steg, eller varför underlaget inte räcker. */
export function forklara(course: Course, s: WorldState): Forklaring[] {
  const recs = recommend(course, s);
  return summarize(course, s).map((sum) => {
    const req = sum.skill.requiredCases;
    if (sum.status === "godkand")
      return {
        skill: sum.skill.id,
        label: sum.skill.label,
        status: sum.status,
        saknas: [],
        besked: `Godkänd: varje kriterium är visat självständigt i minst ${req} fall, varav minst ett prov.`,
      };
    const saknas = sum.crits
      .filter((c) => c.cases.length < req || c.provCases < (sum.skill.requiredProv ?? 1))
      .map((c) => {
        if (c.status === "otillrackligt") return `${c.crit.label}: inget underlag än.`;
        const delar = [`visat självständigt i ${c.cases.length} av ${req} fall`];
        if (!c.provShown) delar.push("inte i ett prov än");
        return `${c.crit.label}: ${delar.join(", ")}.`;
      });
    const rec = recs.find((r) => r.offer.skill === sum.skill.id);
    return {
      skill: sum.skill.id,
      label: sum.skill.label,
      status: sum.status,
      saknas,
      nasta: rec?.offer.label,
      besked: rec
        ? `Nästa steg: ${rec.offer.label}.`
        : "Det finns inga fler uppgifter för den här färdigheten i piloten. Underlaget räcker inte för ett intyg än, men det betyder inte att förmågan saknas.",
    };
  });
}

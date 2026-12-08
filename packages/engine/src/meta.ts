// Det som ligger runt bedömningen: relationer, medaljer och diplom. Rena funktioner av tillståndet.
// Medaljer räknas fram ur MedalFacts, som bara innehåller vad spelaren gjorde. Diplom bygger på summarize och
// kräver dessutom att förmågan visats i flera arenor med intyg.
import { caseArena, countsForCertificate, summarize } from "./assess.ts";
import type { Course, Diploma, Medal, MedalFacts, Quest, WorldState } from "./types.ts";

export interface Relation {
  who: string;
  name: string;
  value: number;
  /** "anstrangd" under noll, "stark" från två. */
  label: "anstrangd" | "stabil" | "stark";
}

/** Relationerna spelaren har påverkat. Personer utan förtroendeförändring visas inte. */
export function relations(course: Course, s: WorldState): Relation[] {
  return Object.entries(s.trust).map(([who, value]) => ({
    who,
    name: course.characters[who]?.name ?? who,
    value,
    label: value < 0 ? "anstrangd" : value >= 2 ? "stark" : "stabil",
  }));
}

export function questDone(s: WorldState, q: Quest): boolean {
  return s.visited.includes(q.final);
}

/** Fall spelaren har varit i, utom knutpunkten. */
function playedCases(course: Course, s: WorldState): string[] {
  const out: string[] = [];
  for (const id of s.visited) {
    const c = course.scenes[id]?.case;
    if (c && c !== "knut" && !out.includes(c)) out.push(c);
  }
  return out;
}

export function medalFacts(course: Course, s: WorldState): MedalFacts {
  const cases = playedCases(course, s);
  const arenas: string[] = [];
  for (const c of cases) {
    const a = caseArena(course, c);
    if (a && !arenas.includes(a)) arenas.push(a);
  }
  const cardsRead = s.opened.filter((id) => course.cards?.[id]);
  const kinds = [...new Set(cardsRead.map((id) => course.cards?.[id]?.kind).filter((k) => k !== undefined))];
  return {
    scenes: s.visited.length,
    cases,
    arenas,
    cardsRead,
    cardKindsRead: kinds,
    questsDone: (course.quests ?? []).filter((q) => questDone(s, q)).map((q) => ({ id: q.id, kind: q.kind })),
    reflections:
      Object.keys(s.flags).filter((k) => k.startsWith("reflektion:")).length +
      Object.keys(s.efterarbete ?? {}).length,
    retries: s.retries,
  };
}

export function medals(course: Course, s: WorldState): Medal[] {
  const m = medalFacts(course, s);
  return (course.medals ?? []).filter((x) => x.earned(m));
}

export interface DiplomaStatus {
  diploma: Diploma;
  status: "klart" | "pagar";
  /** Arenor med intyg där diplomets färdigheter visats. */
  arenas: string[];
  saknas: string[];
}

export function diplomas(course: Course, s: WorldState): DiplomaStatus[] {
  const sums = summarize(course, s);
  return (course.diplomas ?? []).map((d) => {
    const saknas: string[] = [...(d.pending ?? [])];
    const arenas: string[] = [];
    for (const id of d.skills) {
      const sum = sums.find((x) => x.skill.id === id);
      if (!sum) continue;
      if (sum.status !== "godkand") saknas.push(`${sum.skill.label}: inte godkänd än.`);
      for (const c of sum.crits.flatMap((x) => x.cases)) {
        const a = caseArena(course, c) ?? "okand";
        if (countsForCertificate(course, c) && !arenas.includes(a)) arenas.push(a);
      }
    }
    if (arenas.length < d.arenas) {
      const namn = arenas.map((a) => course.arenas?.[a]?.label ?? a);
      saknas.push(
        `Visat i ${arenas.length} av ${d.arenas} arenor${namn.length ? ` (${namn.join(", ")})` : ""}. Diplomet intygar att förmågan går att föra över.`,
      );
    }
    return { diploma: d, status: saknas.length === 0 ? "klart" : "pagar", arenas, saknas };
  });
}

// Det som ligger runt bedömningen: relationer, medaljer och diplom. Rena funktioner av tillståndet.
// Medaljer räknas fram ur MedalFacts, som bara innehåller vad spelaren gjorde. Diplom bygger på summarize och
// kräver dessutom att förmågan visats i flera arenor med intyg.
import { caseArena, countsForCertificate, summarize } from "./assess.ts";
import {
  PLAYER,
  type Course,
  type Diploma,
  type Medal,
  type MedalFacts,
  type Quest,
  type WorldState,
} from "./types.ts";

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

/**
 * Personerna spelaren haft att göra med: de vars förtroende ändrats, de som talade när det hände och de som
 * fått veta något. I den ordning de dök upp. Spelaren själv räknas inte.
 */
export function mottaPersoner(course: Course, s: WorldState): string[] {
  const out: string[] = [];
  const lagg = (who: string) => {
    if (who !== PLAYER && course.characters[who] && !out.includes(who)) out.push(who);
  };
  const handelser = [
    ...s.trustLog.filter((t) => !t.ersatt).map((t) => ({ seq: t.seq, vem: [t.who, ...t.present] })),
    ...s.knownLog.map((k) => ({ seq: k.seq, vem: [k.who] })),
  ].sort((a, b) => a.seq - b.seq);
  for (const h of handelser) for (const w of h.vem) lagg(w);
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
  // Startkapitlet räknas inte som ett nytt kapitel, också när det erbjuds vid knutpunkten.
  const spelade = (kind: string) =>
    (course.offers ?? []).filter(
      (o) => o.kind === kind && o.scene !== course.startScene && cases.includes(offerCase(course, o) ?? ""),
    ).length;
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
    klara: (s.klara ?? []).length,
    omtag: Object.values(s.attempts).filter((n) => n >= 2).length,
    utforskningar: (s.utforskningar ?? []).length,
    experimentStartade: (s.experiment ?? []).length,
    experimentKlara: (s.experiment ?? []).filter((e) => e.klar !== undefined).length,
    ledarsyfte: (s.ledarsyfte ?? []).length,
    stod: s.supported.length,
    efterarbeteHela: Object.values(s.efterarbete ?? {}).filter(
      (e) => e.bad?.trim() && e.antog?.trim() && e.foljupp?.trim() && e.prova?.trim(),
    ).length,
    kapitel: spelade("kapitel"),
    perspektiv: spelade("perspektiv"),
    repetitioner: spelade("repetition"),
    delade: cases.filter((c) => course.cases?.[c]?.typ === "delat").length,
    kedja: langstaKedja(course, cases),
    sakerhet: s.observations.filter((o) => o.sakerhet !== undefined).length,
    utmaningar: (s.utmaningsfall ?? []).length,
    personer: mottaPersoner(course, s).length,
    utmaningarKlara: (s.utmaningsfall ?? []).filter((c) => (s.klara ?? []).includes(c)).length,
  };
}

/** Fallet bakom varje erbjudande. */
function offerCase(course: Course, o: { scene: string }): string | undefined {
  return course.scenes[o.scene]?.case;
}

/** Den längsta kedjan av spelade fall där varje kapiteldel följer på det förra fallet. */
function langstaKedja(course: Course, cases: string[]): number {
  const foregaende = new Map<string, string>();
  for (const o of course.offers ?? []) {
    const c = offerCase(course, o);
    if (o.kind === "kapitel" && o.efter && c) foregaende.set(c, o.efter);
  }
  let langst = 0;
  for (const c of cases) {
    let n = 1;
    let x = c;
    const sedda = new Set([x]);
    while (foregaende.has(x)) {
      x = foregaende.get(x)!;
      if (sedda.has(x) || !cases.includes(x)) break;
      sedda.add(x);
      n++;
    }
    if (n > 1) langst = Math.max(langst, n);
  }
  return langst;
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

import type { Course, Scene } from "@ledarskapsspelet/engine";
import { fall } from "./fall.ts";
import { kapitel1 } from "./kapitel1.ts";
import { characters, clockLabel, facts, skills, T, TOR } from "./ram.ts";

export { characters, evidence, facts, skills, clockLabel, type EvidenceCard } from "./ram.ts";

/**
 * Innehållets version. Höj den när en scen, ett villkor eller en bedömning ändras: pågående omgångar hör till
 * versionen de startades med, och servern vägrar spela en omgång mot en annan version.
 */
export const CONTENT_VERSION = "2026-12-08.1";

const scenes: Record<string, Scene> = {};
for (const s of [...kapitel1, ...fall]) {
  if (scenes[s.id]) throw new Error(`Scenen ${s.id} finns två gånger.`);
  scenes[s.id] = s;
}

export const course: Course = {
  id: "vardagsledarskap-1",
  version: CONTENT_VERSION,
  title: "Leveransen på fredag",
  startScene: "S1.start",
  startClock: T(TOR, 14, 35),
  characters,
  facts,
  skills,
  scenes,
  finalScene: "slut",
  clockLabel,
  offers: [
    {
      id: "o-p1",
      scene: "P1.start",
      kind: "prov",
      skill: "F1",
      crits: ["K1", "K2", "K3"],
      label: "Självständig prövning: Exporten klockan 14.00",
    },
    {
      id: "o-p2",
      scene: "P2.start",
      kind: "ovning",
      skill: "F1",
      crits: ["K1", "K2", "K3"],
      label: "Riktad övning: Schemat som beslutas i morgon",
    },
    {
      id: "o-p3",
      scene: "P3.start",
      kind: "likvardig",
      skill: "F2",
      crits: ["R1", "R2", "R3"],
      label: "Likvärdig uppgift: Frågan som aldrig kom upp",
    },
    {
      id: "o-p4-prov",
      scene: "P4.start",
      kind: "prov",
      skill: "F2",
      crits: ["R1", "R2", "R3"],
      label: "Självständig prövning: Analysen som blev din",
    },
    {
      id: "o-p3-prov",
      scene: "P3.start",
      kind: "prov",
      skill: "F2",
      crits: ["R1", "R2", "R3"],
      label: "Självständig prövning: Frågan som aldrig kom upp",
    },
  ],
};

/** Rollistan som spelaren kan läsa. Bara personerna i kapitlet; provfallens personer presenteras i scenen. */
export const castOrder = ["du", "samira", "lin", "erik"];

import type { Course, Scene } from "@ledarskapsspelet/engine";
import { fall } from "./fall.ts";
import { filer } from "./gen/index.ts";
import { cards } from "./kort.ts";
import { arenas, diplomas, handskrivnaFall, medals } from "./struktur.ts";
import { kapitel1 } from "./kapitel1.ts";
import { characters, clockLabel, facts, skills, T, TOR } from "./ram.ts";
import { startprovProfil } from "./startprov.ts";

export { characters, evidence, facts, skills, clockLabel, type EvidenceCard } from "./ram.ts";
export { cards } from "./kort.ts";
export { ordlista, vardagsfraga } from "./ordlista.ts";
export { begrepp, begreppMedId, BEGREPP_KATEGORIER, type Begrepp, type BegreppKategori } from "./begrepp.ts";
export { experiment, type Experiment } from "./experiment.ts";
export { kontrafakta, type Kontrafakta } from "./kontrafakta.ts";
export { tips, type Tips } from "./tips.ts";
export { arenas, diplomas, medals } from "./struktur.ts";
export {
  IGENKANNING,
  IGENKANNING_SKALA,
  STARTPROV_FRAGOR,
  STARTPROV_KATEGORIER,
  nastaFraga,
  startprovProfil,
  traff,
  type StartprovFraga,
} from "./startprov.ts";

/**
 * Innehållets version. Höj den när en scen, ett villkor eller en bedömning ändras: pågående omgångar hör till
 * versionen de startades med, och servern vägrar spela en omgång mot en annan version.
 */
export const CONTENT_VERSION = "2026-12-12.1";

const scenes: Record<string, Scene> = {};
for (const s of [...kapitel1, ...fall, ...filer.flatMap((f) => f.scenes)]) {
  if (scenes[s.id]) throw new Error(`Scenen ${s.id} finns två gånger.`);
  scenes[s.id] = s;
}

// Fall i skrivformatet tar med sig sina fakta och personer. Ett id får inte krocka med kapitlets.
const allFacts = { ...facts };
const allCharacters = { ...characters };
for (const f of filer) {
  for (const [k, v] of Object.entries(f.facts)) {
    if (allFacts[k]) throw new Error(`Faktan ${k} i fallet ${f.info.id} finns redan.`);
    allFacts[k] = v;
  }
  for (const [k, v] of Object.entries(f.characters)) {
    if (allCharacters[k]) throw new Error(`Personen ${k} i fallet ${f.info.id} finns redan.`);
    allCharacters[k] = v;
  }
}

export const course: Course = {
  id: "vardagsledarskap-1",
  version: CONTENT_VERSION,
  title: "Leveransen på fredag",
  startScene: "S1.start",
  starts: filer.filter((f) => f.start).map((f) => f.scenes[0]!.id),
  startClock: T(TOR, 14, 35),
  characters: allCharacters,
  facts: allFacts,
  skills,
  scenes,
  arenas,
  cases: { ...handskrivnaFall, ...Object.fromEntries(filer.map((f) => [f.info.id, f.info])) },
  quests: filer.flatMap((f) => (f.quest ? [f.quest] : [])),
  cards,
  medals,
  diplomas,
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
    // Startkapitlet erbjuds vid knutpunkten för den som börjat med grunden efter startprovet.
    {
      id: "o-s1",
      scene: "S1.start",
      kind: "kapitel",
      skill: "",
      crits: [],
      label: "Kapitel 1: Leveransen på fredag",
      why: "Kapitlet där steg C börjar: att föra en invändning vidare när tiden är knapp och någon annan beslutar. Du kan ta det när du vill; grunden ligger kvar.",
    },
    ...filer.flatMap((f) => (f.offer ? [f.offer] : [])),
  ],
};

/** Rollistan som spelaren kan läsa. Bara personerna i kapitlet; provfallens personer presenteras i scenen. */
export const castOrder = ["du", "samira", "lin", "erik"];

// Startprovet räknar sitt resultat ur svaren med kursens egna fall och färdigheter.
course.diagnos = (svar) => startprovProfil(course, svar);

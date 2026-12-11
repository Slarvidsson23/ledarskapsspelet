// Bedömning och anpassning. Profilen räknas fram ur observationerna, aldrig ur hur berättelsen slutade.
// Pilotregel (att kalibrera): ett kriterium räknas som självständigt visat i ett fall när alla observationer
// av det i fallet är "visat" och ingen fick stöd. En färdighet är godkänd när varje kriterium har visats så i
// minst requiredCases olika fall, varav minst requiredProv (1) prov. Per fall räknas senaste försöket, och
// ett prov räknas som prov bara första gången, utom i ett nytt bedömningstillfälle när alla prov för färdigheten är
// spelade (regler pilot-3). Fall i arenor utan intyg (familj, nära
// relationer, självledarskap) är övning: de syns i profilen men räknas inte mot godkänt.
import { RULES_VERSION } from "./versions.ts";
import type {
  Svarighet,
  CritStatus,
  Course,
  Criterion,
  Level,
  Observation,
  Offer,
  Skill,
  WorldState,
} from "./types.ts";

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
  /** Visat självständigt i ett tidigare försök, men inte i det senaste i samma fall. */
  regressed: boolean;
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
      // Per fall och försök räknas det svagaste valet: en senare bra handling döljer inte en tidigare brist.
      type Utfall = { level: Level; supported: boolean; mode: Observation["mode"] };
      const tries = new Map<string, Map<number, Utfall>>();
      for (const o of obs) {
        const perCase = tries.get(o.case) ?? new Map<number, Utfall>();
        tries.set(o.case, perCase);
        const a = o.attempt ?? 1;
        const prev = perCase.get(a);
        perCase.set(a, {
          level: prev && RANK[prev.level] < RANK[o.level] ? prev.level : o.level,
          supported: Boolean(prev?.supported) || o.supported,
          mode: o.mode,
        });
      }
      // Det senaste försöket i varje fall räknas. Ett prov räknas som prov bara om första försöket var ett
      // självständigt visat prov och det senaste försöket håller.
      const byCase = new Map<string, Utfall & { prov: boolean }>();
      let regressed = false;
      for (const [c, perCase] of tries) {
        const latestTry = Math.max(...perCase.keys());
        const latest = perCase.get(latestTry)!;
        const first = perCase.get(1);
        const ok = (u?: Utfall) => Boolean(u && u.level === "visat" && !u.supported);
        // Ett nytt bedömningstillfälle (reservprov) räknas som prov när det försöket håller.
        const reserv = s.reservprov?.[c] === latestTry && latest.mode === "prov";
        byCase.set(c, {
          ...latest,
          prov: ok(latest) && ((first?.mode === "prov" && ok(first)) || reserv),
        });
        if (!ok(latest) && [...perCase.entries()].some(([a, u]) => a < latestTry && ok(u))) regressed = true;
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
        provCases: shown.filter(([, v]) => v.prov).length,
        provShown: shown.some(([, v]) => v.prov),
        regressed,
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

/** En punkt i utvecklingen: ett kriterium i ett försök i ett fall. */
export interface Utvecklingspunkt {
  seq: number;
  skill: string;
  crit: string;
  case: string;
  attempt: number;
  level: Level;
  supported: boolean;
  mode: Observation["mode"];
}

/**
 * Hela utvecklingen i tidsordning: en punkt per kriterium och försök, med det svagaste valet i försöket. Visar
 * både framsteg och tillbakagång. Underlag för utvecklingsmatrisen.
 */
export function utveckling(course: Course, s: WorldState): Utvecklingspunkt[] {
  const out = new Map<string, Utvecklingspunkt>();
  for (const o of s.observations) {
    if (!course.skills[o.skill]) continue;
    const a = o.attempt ?? 1;
    const key = `${o.skill}/${o.crit}/${o.case}/${a}`;
    const prev = out.get(key);
    if (!prev)
      out.set(key, {
        seq: o.seq,
        skill: o.skill,
        crit: o.crit,
        case: o.case,
        attempt: a,
        level: o.level,
        supported: o.supported,
        mode: o.mode,
      });
    else {
      if (RANK[o.level] < RANK[prev.level]) prev.level = o.level;
      prev.supported ||= o.supported;
    }
  }
  return [...out.values()].sort((a, b) => a.seq - b.seq);
}

export interface Recommendation {
  offer: Offer;
  /** Begriplig motivering till spelaren. */
  why: string;
  /**
   * Ett nytt bedömningstillfälle i ett spelat fall: fallet börjar om, och försöket räknas som prov. Ges bara när
   * alla prov för färdigheten är spelade.
   */
  omprov?: string;
}

function list(labels: string[]): string {
  if (labels.length <= 1) return labels.join("");
  return `${labels.slice(0, -1).join(", ")} och ${labels[labels.length - 1]}`;
}

/**
 * Den som börjat med grunden har inte spelat startkapitlet än. Då erbjuds bara grundens fall (steg A och B) och
 * kapitlet självt, eftersom fallen efter kapitlet bygger på det.
 */
export function tillgangligt(course: Course, s: WorldState, o: Offer): boolean {
  if (s.visited.includes(course.startScene) || o.scene === course.startScene) return true;
  // Ett spår bär sin egen ordning: ett fall som bygger på ett spelat fall i spåret är öppet, också på steg C och
  // D, eftersom det föregående fallet i spåret ger samma grund som startkapitlet.
  const spar = course.cases?.[course.scenes[o.scene]?.case ?? ""]?.spar;
  if (spar && o.efter && s.visited.some((id) => course.scenes[id]?.case === o.efter)) return true;
  const steg = course.skills[o.skill]?.steg;
  return steg === "A" || steg === "B";
}

/**
 * Ett nytt bedömningstillfälle när alla prov för en färdighet är spelade: det provfall som spelades för längst
 * sedan, där det som saknas inte visades första gången. Varje fall ges som reservprov en gång. Spelaren känner
 * fallet, men bedömningen gäller samma kriterier utan ledtrådar, och kravet på fall i flera miljöer står kvar.
 */
function reservprov(
  course: Course,
  s: WorldState,
  sum: SkillSummary,
  kvar: CritSummary[],
): Recommendation | undefined {
  const finnsOspelat = course.offers.some(
    (o) =>
      o.skill === sum.skill.id &&
      (o.kind === "prov" || o.kind === "likvardig") &&
      !s.visited.includes(o.scene) &&
      tillgangligt(course, s, o) &&
      (!o.efter || s.visited.some((id) => course.scenes[id]?.case === o.efter)),
  );
  if (finnsOspelat) return undefined;
  const saknas = kvar.filter((c) => c.provCases < (sum.skill.requiredProv ?? 1));
  const provfall = course.offers.filter(
    (o) => o.skill === sum.skill.id && o.kind === "prov" && s.visited.includes(o.scene),
  );
  const ordning = (o: Offer) => s.visited.indexOf(o.scene);
  const kandidat = provfall
    .filter((o) => {
      const c = course.scenes[o.scene]!.case;
      if (s.reservprov?.[c] !== undefined) return false;
      if ((s.pausade ?? []).some((p) => p.case === c)) return false;
      // Fallet ska kunna ge det som saknas.
      return saknas.some((k) => o.crits.includes(k.crit.id) && !k.cases.includes(c));
    })
    .sort((a, b) => ordning(a) - ordning(b))[0];
  if (!kandidat) return undefined;
  const c = course.scenes[kandidat.scene]!.case;
  const titel = course.cases?.[c]?.title ?? c;
  const fall = Math.min(...sum.crits.map((k) => k.cases.length));
  return {
    offer: { ...kandidat, id: `reserv-${c}`, label: `Nytt bedömningstillfälle: ${titel}` },
    omprov: c,
    why: `Du har visat ${sum.skill.label.toLowerCase()} i ${fall} fall. För intyget återstår ${list(saknas.map((k) => k.crit.label.toLowerCase()))} i ett prov, och alla prov för färdigheten är spelade. Ett nytt försök i ${titel}, som du spelade för längst sedan, räknas därför som prov.`,
  };
}

/** Nästa steg per färdighet, bland uppgifter spelaren inte redan gjort. */
export function recommend(course: Course, s: WorldState): Recommendation[] {
  const out: Recommendation[] = [];
  // Den valda verksamheten först. Sorteringen är stabil, så ordningen i övrigt är densamma som förut.
  const hemma = (o: Offer) =>
    s.verksamhet && caseArena(course, course.scenes[o.scene]?.case ?? "") === s.verksamhet ? 1 : 0;
  const spelatFall = (c?: string) => !c || s.visited.some((id) => course.scenes[id]?.case === c);
  const open = course.offers
    .filter(
      (o) =>
        !s.visited.includes(o.scene) &&
        tillgangligt(course, s, o) &&
        // Övningar och prov i ett spår öppnas i ordning.
        (!(o.kind === "ovning" || o.kind === "prov") || spelatFall(o.efter)),
    )
    .sort((a, b) => hemma(b) - hemma(a));
  const sparRec: Recommendation[] = [];
  // Spår: nästa fall i ett påbörjat spår erbjuds oavsett bedömningen, så att berättelsen kan fortsätta. Det första
  // fallet erbjuds den som valt spårets verksamhet.
  for (const o of open.filter(
    (x) =>
      (x.kind === "ovning" || x.kind === "prov") &&
      !s.flags[`hoppad:${x.id}`] &&
      Boolean(course.cases?.[course.scenes[x.scene]?.case ?? ""]?.spar),
  )) {
    const info = course.cases?.[course.scenes[o.scene]?.case ?? ""];
    if (o.efter)
      sparRec.push({
        offer: o,
        why: `Fortsättningen på ${course.cases?.[o.efter]?.title ?? o.efter}: samma arbetsplats och samma personer, och det du valde där märks här.`,
      });
    else if (s.verksamhet && info?.arena === s.verksamhet)
      sparRec.push({
        offer: o,
        why: "Början på ett eget spår i din verksamhet: samma arbetsplats och samma personer genom alla steg.",
      });
  }
  // Kärnan för det senast spelade provet per färdighet, räknat en gång.
  const senasteProvKarna = new Map<string, string | undefined>();
  {
    const provVid = new Map(course.offers.filter((o) => o.kind === "prov").map((o) => [o.scene, o]));
    for (const scen of s.visited) {
      const o = provVid.get(scen);
      if (o) senasteProvKarna.set(o.skill, course.cases?.[course.scenes[o.scene]?.case ?? ""]?.karna);
    }
  }
  for (const sum of summarize(course, s)) {
    if (sum.status === "godkand") continue;
    const id = sum.skill.id;
    const missing = sum.crits.filter((c) => c.status === "otillrackligt");
    const weak = sum.crits.filter((c) => c.status === "ej" || c.status === "delvis" || c.supported);
    const regressed = sum.crits.filter((c) => c.regressed);
    // Överhoppade uppgifter kommer bara tillbaka när inget annat finns, så att spelaren aldrig blir utan nästa steg.
    const of = (kind: Offer["kind"], crits: CritSummary[] = [], medHoppade = false) =>
      open.filter(
        (o) =>
          o.skill === id &&
          o.kind === kind &&
          (medHoppade || !s.flags[`hoppad:${o.id}`]) &&
          (crits.length === 0 || crits.some((c) => o.crits.includes(c.crit.id))),
      );
    const antal = out.length;
    // Prov som prövar just det som saknar provunderlag kommer först.
    const utanProv = sum.crits
      .filter((c) => c.provCases < (sum.skill.requiredProv ?? 1))
      .map((c) => c.crit.id);
    // Med en vald verksamhet, på steg C och D: arenor där färdigheten redan visats. Ett diplom kräver flera arenor,
    // så ett prov i en ny arena går då före ett i samma, också före den valda verksamheten. Steg A och B har inga
    // diplom, så där stannar spelaren i sin verksamhet. Utan val är ordningen som förut.
    const diplomsteg = ["C", "D"].includes(course.skills[sum.skill.id]?.steg ?? "C");
    const visadeArenor = new Set(
      s.verksamhet && diplomsteg
        ? sum.crits.flatMap((c) => c.cases).map((c) => caseArena(course, c) ?? "")
        : [],
    );
    const nyArena = (o: Offer) =>
      visadeArenor.size > 0 && !visadeArenor.has(caseArena(course, course.scenes[o.scene]?.case ?? "") ?? "")
        ? 1
        : 0;
    // Nästa prov ska inte vara en variant av samma kärna som det senaste: då prövas om spelaren läser läget,
    // inte om hen känner igen ordningen och svarsmönstret från förra fallet.
    const karnaFor = (o: Offer) => course.cases?.[course.scenes[o.scene]?.case ?? ""]?.karna;
    const senasteKarna = senasteProvKarna.get(id);
    const sammaKarna = (o: Offer) => (senasteKarna && karnaFor(o) === senasteKarna ? 1 : 0);
    const provFor = () =>
      [...of("prov")].sort(
        (a, b) =>
          b.crits.filter((c) => utanProv.includes(c)).length -
            a.crits.filter((c) => utanProv.includes(c)).length ||
          nyArena(b) - nyArena(a) ||
          sammaKarna(a) - sammaKarna(b),
      );

    if (missing.length === sum.crits.length) {
      const o = of("likvardig")[0];
      if (o) {
        out.push({
          offer: o,
          why: `Din väg gav inget tillfälle att visa ${sum.skill.label.toLowerCase()}. Det säger inget om din förmåga, bara att underlaget saknas. Den här uppgiften ger samma möjlighet.`,
        });
        continue;
      }
      // En färdighet som ännu inte prövats alls börjar med en övning, om det finns en.
      const ovn = of("ovning")[0];
      if (ovn && sum.crits.every((c) => c.observations.length === 0)) {
        out.push({
          offer: ovn,
          why: `Du har inte prövat ${sum.skill.label.toLowerCase()} än. Övningen har ledtrådar, och ett prov kommer sedan.`,
        });
        continue;
      }
    }
    // Uppfångning: något som visats förut håller inte längre. Ett nytt sammanhang i stället för samma fall igen.
    if (regressed.length > 0) {
      const o = of("ovning", regressed)[0] ?? of("likvardig")[0];
      if (o) {
        out.push({
          offer: o,
          why: `Du har visat ${list(regressed.map((c) => c.crit.label.toLowerCase()))} förut, men inte i ditt senaste försök. Det händer, särskilt när läget är ett annat. Här får du pröva i ett nytt sammanhang.`,
        });
        continue;
      }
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
    // Det som återstår, med namn: kriterier som saknar fall eller prov.
    const kvar = sum.crits.filter(
      (c) => c.cases.length < sum.skill.requiredCases || c.provCases < (sum.skill.requiredProv ?? 1),
    );
    const kvarText = list(kvar.map((c) => c.crit.label.toLowerCase()));
    const o = provFor()[0] ?? of("likvardig", missing)[0];
    if (o)
      out.push({
        offer: o,
        why:
          o.kind === "prov"
            ? kvar.length > 0
              ? `Det som återstår för ${sum.skill.label.toLowerCase()}: ${kvarText} i ett nytt fall utan ledtrådar.`
              : "Ett nytt fall utan ledtrådar prövar om ditt omdöme håller när personer, mandat och tidspress är andra."
            : `${list(missing.map((c) => c.crit.label))} saknar fortfarande underlag.`,
      });
    // Alla prov för färdigheten är spelade men ett kriterium saknar ännu ett prov. Då ges ett nytt
    // bedömningstillfälle i det provfall som spelades för längst sedan, så att intyget alltid går att nå.
    if (out.length === antal && kvar.some((c) => c.provCases < (sum.skill.requiredProv ?? 1))) {
      const r = reservprov(course, s, sum, kvar);
      if (r) out.push(r);
    }
    // Har spelaren hoppat över allt som passar kommer det överhoppade tillbaka, så att ingen blir utan nästa steg.
    if (out.length === antal) {
      const o = (["ovning", "prov", "likvardig"] as const).flatMap((k) => of(k, [], true))[0];
      if (o)
        out.push({
          offer: o,
          why: "Du hoppade över den här tidigare. Det finns ingen annan uppgift för det här just nu.",
        });
    }
  }
  // Repetition: ett fall som spelats för en stund sedan följs upp med en kort fråga (spridd övning, post 96).
  for (const o of open.filter((x) => x.kind === "repetition" && !s.flags[`hoppad:${x.id}`])) {
    const efter = o.efter ?? "";
    const forsta = s.visited.findIndex((id) => course.scenes[id]?.case === efter);
    if (forsta < 0) continue;
    const sedan = new Set(
      s.visited
        .slice(forsta)
        .map((id) => course.scenes[id]?.case)
        .filter((c) => c && c !== efter && c !== "knut" && c !== course.scenes[o.scene]?.case),
    );
    if (sedan.size >= 2)
      out.push({
        offer: o,
        why: `En kort fråga om ${course.cases?.[efter]?.title ?? efter}, som du spelade för ett tag sedan. Att plocka fram något efter en tid gör att det sitter bättre.`,
      });
  }
  // Perspektiv: samma händelser ur någon annans ögon, när fallet de bygger på har spelats.
  for (const o of open.filter((x) => x.kind === "perspektiv" && !s.flags[`hoppad:${x.id}`])) {
    if (s.visited.some((id) => course.scenes[id]?.case === o.efter))
      out.push({
        offer: o,
        why: `Samma händelser som i ${course.cases?.[o.efter ?? ""]?.title ?? o.efter}, men ur någon annans ögon. Det du valde där avgör vad du får se.`,
      });
  }
  // Nya kapitel erbjuds tills de spelats: de ger nya arenor och nya personer, oavsett bedömningen.
  // Ett kapitel med "efter" fortsätter en berättelse och erbjuds först när det fallet spelats.
  const spelat = (c?: string) => !c || s.visited.some((id) => course.scenes[id]?.case === c);
  for (const o of open.filter((x) => x.kind === "kapitel" && !s.flags[`hoppad:${x.id}`] && spelat(x.efter)))
    out.push({ offer: o, why: o.why ?? "Ett nytt kapitel med andra personer och en annan arena." });
  // Samma uppgift kan rekommenderas för två färdigheter. Visa den en gång.
  const alla = [...sparRec, ...out];
  const unika = alla.filter((r, i) => alla.findIndex((x) => x.offer.id === r.offer.id) === i);
  // Grunden (steg A och B) i den valda verksamheten först, så att spelaren kan fortsätta där hen började. På steg
  // C och D är en ny arena en del av poängen, så där ändras inte ordningen.
  // Startprovets förslag kommer före allt annat, så länge de inte är spelade.
  // Ett spår i den valda verksamheten fortsätter på alla steg: det är en berättelse spelaren valt att följa.
  const iSpar = (o: Offer) => Boolean(course.cases?.[course.scenes[o.scene]?.case ?? ""]?.spar);
  const forst = (r: Recommendation) =>
    (s.diagnos?.forslag.some((f) => f.scene === r.offer.scene) ? 2 : 0) +
    (s.verksamhet &&
    hemma(r.offer) &&
    (iSpar(r.offer) || ["A", "B"].includes(course.skills[r.offer.skill]?.steg ?? ""))
      ? 1
      : 0);
  return s.verksamhet || s.diagnos ? [...unika].sort((a, b) => forst(b) - forst(a)) : unika;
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
        // Kravet på antal fall kan vara uppfyllt medan provet saknas. Då ska det stå så, inte "3 av 2".
        if (c.cases.length >= req)
          return `${c.crit.label}: kravet på ${req} fall är uppfyllt (${c.cases.length} fall), men inte i ett nytt prov än.`;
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
        : !s.visited.includes(course.startScene) && !["A", "B"].includes(sum.skill.steg ?? "")
          ? "Öppnas när du har spelat Kapitel 1. Fallen för den här färdigheten bygger på det."
          : "Det finns inga fler uppgifter för den här färdigheten i piloten. Underlaget räcker inte för ett intyg än, men det betyder inte att förmågan saknas.",
    };
  });
}

/**
 * Svårigheten för nästa fall, utifrån det senaste försöket i varje fall. Med lite underlag: normal. Den som
 * oftast visat självständigt får utmaning, den som sällan gjort det får stöd. Reglerna är en pilot och ska
 * kalibreras; de visas för spelaren så att anpassningen går att förstå.
 */
export function svarighetFor(course: Course, s: WorldState): Svarighet {
  const punkter = summarize(course, s).flatMap((x) => x.crits);
  let visat = 0;
  let totalt = 0;
  for (const c of punkter) {
    // Senaste försöket per fall för kriteriet.
    const senaste = new Map<string, { a: number; ok: boolean }>();
    for (const o of c.observations) {
      const a = o.attempt ?? 1;
      const p = senaste.get(o.case);
      const ok = o.level === "visat" && !o.supported;
      if (!p || a > p.a) senaste.set(o.case, { a, ok });
      else if (a === p.a) p.ok &&= ok;
    }
    for (const v of senaste.values()) {
      totalt++;
      if (v.ok) visat++;
    }
  }
  // Med lite underlag kalibrerar startprovet, om spelaren gjort det: antal rimliga val av fyra.
  if (totalt < 4) {
    const d = s.flags["diagnos"];
    if (typeof d !== "number") return "normal";
    return d >= 3 ? "utmaning" : d <= 1 ? "stod" : "normal";
  }
  const andel = visat / totalt;
  if (andel < 0.35) return "stod";
  if (andel >= 0.75 && totalt >= 6) return "utmaning";
  return "normal";
}

export const SVARIGHET_TEXT: Record<Svarighet, string> = {
  stod: "Stöd: fallet visar tydligare signaler och ger mer tid, eftersom du ännu sällan visat kriterierna självständigt.",
  normal: "Normal svårighet.",
  utmaning:
    "Utmaning: fallet är mer tvetydigt och har mindre tid, eftersom du oftast har visat kriterierna självständigt.",
};

/**
 * Vad en uppgift kan bidra med, så att spelaren ser skillnaden mellan övning, intyg och diplom redan vid valet.
 */
export function bidrag(course: Course, s: WorldState, offer: Offer): string {
  const caseId = course.scenes[offer.scene]?.case ?? "";
  const arenaId = course.cases?.[caseId]?.arena;
  const arena = arenaId ? course.arenas?.[arenaId] : undefined;
  if (arena && !arena.intyg) return "Övningsarena · syns i profilen men ger inget intyg";
  if (offer.kind === "prov") return "Nytt prov · kan uppfylla provkravet";
  if (offer.kind === "ovning") return "Övning · ger underlag men inget prov";
  if (offer.kind === "likvardig") return "Likvärdig uppgift · ger underlag där det saknas";
  if (offer.kind === "repetition") return "Repetition · en kort fråga, inga betyg";
  if (offer.kind === "perspektiv") return "Perspektiv · samma händelser ur någon annans ögon, inga betyg";
  const spelade = new Set(
    s.visited
      .map((id) => course.cases?.[course.scenes[id]?.case ?? ""]?.arena)
      .filter((x) => x !== undefined),
  );
  if (arenaId && !spelade.has(arenaId)) return "Ny arena · kan bidra till diplom";
  return "Nytt kapitel · ger underlag";
}

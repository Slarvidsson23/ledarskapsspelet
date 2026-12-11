// Skrivformatet för fall: en textfil som en författare utan programmeringsvana kan skriva, och som översätts
// till TypeScript. Formatet beskrivs i packages/content/fall/README.md. Den här filen är ren: ingen fil- eller
// nätverksåtkomst, så att den kan testas direkt.

export class FormatFel extends Error {
  readonly fil: string;
  readonly rad: number;
  readonly fel: string;
  constructor(fil: string, rad: number, fel: string) {
    super(`${fil}:${rad}: ${fel}`);
    this.fil = fil;
    this.rad = rad;
    this.fel = fel;
  }
}

const DAGAR = ["måndag", "tisdag", "onsdag", "torsdag", "fredag", "lördag", "söndag"];
const ID = /^[a-z0-9_]+$/;
const SCEN_ID = /^[A-Za-z0-9_.]+$/;
const FAKTA_ID = /^[a-z0-9_:]+$/;

interface Stycke {
  rad: number;
  om?: string;
  who?: string;
  kind?: "tanke" | "notis" | "efterord";
  text: string;
}

interface Val {
  rad: number;
  id: string;
  label: string;
  tid?: number;
  detalj?: string;
  dolj?: string;
  om?: string;
  logg?: string;
  nasta?: string;
  effekter: string[];
  bedom: { skill: string; crit: string; level: string; why: string }[];
}

interface Scen {
  rad: number;
  id: string;
  titel: string;
  lage: "ovning" | "prov";
  klocka?: number;
  nyttFall: boolean;
  kort: string[];
  ledtrad?: string;
  avgor?: string;
  reflektion?: string;
  slut: boolean;
  perspektiv?: string;
  /** Fakta (dokument) som spelaren har framför sig när scenen börjar. */
  underlag: string[];
  /** Spelaren kan lämna fallet här och fortsätta senare, efter ett annat fall. */
  paus: boolean;
  /** Formatet Bedöm varje alternativ: ett värde per alternativ i stället för ett val. */
  bedomVarje: boolean;
  stycken: Stycke[];
  val: Val[];
}

export interface Fall {
  meta: Record<string, string>;
  personer: Record<string, { name: string; role: string; mandate: string }>;
  fakta: Record<string, string>;
  scener: Scen[];
}

/** "måndag vecka 2 09.30" → minuter från första måndagen 00.00. */
export function klocka(v: string, fel: (m: string) => never): number {
  const m = /^(\p{L}+)(?: vecka (\d+))? (\d{1,2})[.:](\d{2})$/u.exec(v.trim());
  const dag = m ? DAGAR.indexOf(m[1]!.toLowerCase()) : -1;
  if (!m || dag < 0)
    return fel(`Klockan ska skrivas som ”måndag 09.30” eller ”måndag vecka 2 09.30”, inte ”${v}”.`);
  const vecka = m[2] ? Number(m[2]) : 1;
  return (dag + 7 * (vecka - 1)) * 1440 + Number(m[3]) * 60 + Number(m[4]);
}

/** Ett villkor på svenska → ett uttryck mot spelets Ctx. */
export function villkor(v: string, fel: (m: string) => never): string {
  const OP: Record<string, string> = { "<": "<", "<=": "<=", ">": ">", ">=": ">=", "=": "===" };
  const term = (t: string): string => {
    t = t.trim();
    let m: RegExpExecArray | null;
    if ((m = /^inte (.+)$/.exec(t))) return `!(${term(m[1]!)})`;
    if ((m = /^förtroende ([a-z0-9_]+) (<=|>=|<|>|=) (-?\d+)$/.exec(t)))
      return `c.trust(${JSON.stringify(m[1])}) ${OP[m[2]!]} ${m[3]}`;
    if ((m = /^vet ([a-z0-9_]+) ([a-z0-9_:]+)$/.exec(t)))
      return `c.knows(${JSON.stringify(m[1])}, ${JSON.stringify(m[2])})`;
    if ((m = /^besökt ([A-Za-z0-9_.]+)$/.exec(t))) return `c.visited(${JSON.stringify(m[1])})`;
    if (t === "omspel") return "c.attempt() > 1";
    if ((m = /^svårighet (stöd|normal|utmaning)$/.exec(t)))
      return `c.svarighet() === ${JSON.stringify(m[1] === "stöd" ? "stod" : m[1])}`;
    if ((m = /^([a-z0-9_:]+) (<=|>=|<|>|=) (-?\d+)$/.exec(t)))
      return `c.num(${JSON.stringify(m[1])}) ${OP[m[2]!]} ${m[3]}`;
    if ((m = /^([a-z0-9_:]+) = ([a-zåäö_]+)$/.exec(t)))
      return `c.flag(${JSON.stringify(m[1])}) === ${JSON.stringify(m[2])}`;
    if ((m = /^([a-z0-9_:]+)$/.exec(t))) return `c.is(${JSON.stringify(m[1])})`;
    return fel(
      `Villkoret ”${t}” går inte att läsa. Skriv t.ex. ”pratat”, ”inte pratat”, ”forslag = sjalv”, ”förtroende samira < 0”, ”vet du fakta” eller ”besökt Q1.start”, och bind ihop med ”och”.`,
    );
  };
  return v
    .split(/ och /)
    .map((t) => term(t))
    .join(" && ");
}

function nyckel(rad: string): [string, string] | null {
  const m = /^([a-zåäö ]+):\s*(.*)$/.exec(rad);
  return m ? [m[1]!.trim(), m[2]!.trim()] : null;
}

export function parse(text: string, fil: string): Fall {
  const rader = text.replace(/\r\n/g, "\n").split("\n");
  const fall: Fall = { meta: {}, personer: {}, fakta: {}, scener: [] };
  let i = 0;
  const fel = (m: string, rad = i + 1): never => {
    throw new FormatFel(fil, rad, m);
  };

  if (rader[0]?.trim() !== "---") fel("Filen ska börja med ---, följt av fallets uppgifter.", 1);
  for (i = 1; i < rader.length && rader[i]!.trim() !== "---"; i++) {
    const r = rader[i]!.trim();
    if (!r || r.startsWith("//")) continue;
    const kv = nyckel(r) ?? fel(`Väntade ”namn: värde”, fick ”${r}”.`);
    fall.meta[kv[0]] = kv[1];
  }
  if (i >= rader.length) fel("Fallets uppgifter avslutas inte med ---.", 1);
  i++;

  type Del =
    | { t: "fakta" }
    | { t: "person"; id: string }
    | { t: "scen"; scen: Scen; huvud: boolean; stycke: string[]; styckeRad: number }
    | { t: "val"; scen: Scen; val: Val }
    | null;
  let del: Del = null;

  const avslutaStycke = () => {
    if (del?.t !== "scen" || del.stycke.length === 0) return;
    const rad = del.styckeRad;
    let text = del.stycke.join(" ").trim();
    del.stycke = [];
    const st: Stycke = { rad, text };
    const om = /^\[om ([^\]]+)\]\s*(.*)$/.exec(text);
    if (om) {
      st.om = villkor(om[1]!, (m) => fel(m, rad));
      text = om[2]!;
    }
    const tal = /^([a-z0-9_]+):\s*(.*)$/.exec(text);
    if (tal && (tal[1] === "tanke" || tal[1] === "notis" || tal[1] === "efterord")) {
      st.kind = tal[1];
      text = tal[2]!;
    } else if (tal && tal[2]!.startsWith("”")) {
      st.who = tal[1];
      text = tal[2]!;
      if (!text.endsWith("”")) fel(`Repliken ska sluta med ”.`, rad);
    } else if (/^[a-z0-9_]+:\s*["“]/.test(text)) {
      fel("Repliker skrivs med citattecknen ” ”.", rad);
    }
    st.text = text;
    if (!st.text) fel("Stycket är tomt.", rad);
    del.scen.stycken.push(st);
  };

  for (; i < rader.length; i++) {
    const rå = rader[i]!;
    const r = rå.trim();
    if (r.startsWith("//")) continue;

    let m: RegExpExecArray | null;
    if ((m = /^##\s+(.+)$/.exec(r)) && !r.startsWith("###")) {
      avslutaStycke();
      const rubrik = m[1]!.trim();
      if (rubrik === "fakta") {
        del = { t: "fakta" };
      } else if ((m = /^person ([a-z0-9_]+)$/.exec(rubrik))) {
        fall.personer[m[1]!] = { name: "", role: "", mandate: "" };
        del = { t: "person", id: m[1]! };
      } else if ((m = /^([^:]+):\s*(.+)$/.exec(rubrik))) {
        const id = m[1]!.trim();
        if (!SCEN_ID.test(id))
          fel(`Scenens id ”${id}” får bara innehålla bokstäver a–z, siffror, _ och punkt.`);
        if (fall.scener.some((s) => s.id === id)) fel(`Scenen ${id} finns redan.`);
        const scen: Scen = {
          rad: i + 1,
          id,
          titel: m[2]!.trim(),
          lage: "ovning",
          nyttFall: false,
          kort: [],
          underlag: [],
          slut: false,
          paus: false,
          bedomVarje: false,
          stycken: [],
          val: [],
        };
        fall.scener.push(scen);
        del = { t: "scen", scen, huvud: true, stycke: [], styckeRad: 0 };
      } else {
        fel(`Rubriken ”${rubrik}” ska vara ”## fakta”, ”## person id” eller ”## Scenid: Titel”.`);
      }
      continue;
    }

    if ((m = /^###\s+val\s+([a-z0-9_]+):\s*(.+)$/.exec(r))) {
      avslutaStycke();
      const nu: Del = del;
      if (!nu || (nu.t !== "scen" && nu.t !== "val")) return fel("Ett val måste ligga i en scen.");
      const scen: Scen = nu.scen;
      if (scen.val.some((v) => v.id === m![1])) fel(`Valet ${m[1]} finns redan i scenen.`);
      const val: Val = { rad: i + 1, id: m[1]!, label: m[2]!.trim(), effekter: [], bedom: [] };
      scen.val.push(val);
      del = { t: "val", scen, val };
      continue;
    }
    if (r.startsWith("###")) fel("Ett val skrivs ”### val id: Det spelaren gör”.");

    if (!del) {
      if (r) fel("Text utanför en scen. Börja med ”## Scenid: Titel”.");
      continue;
    }

    if (del.t === "fakta") {
      if (!r) continue;
      const kv = /^([a-z0-9_:]+):\s*(.+)$/.exec(r) ?? fel("Fakta skrivs ”id: Det spelaren vet”.");
      if (!FAKTA_ID.test(kv[1]!)) fel(`Faktans id ”${kv[1]}” får bara innehålla a–z, siffror, _ och :.`);
      fall.fakta[kv[1]!] = kv[2]!;
      continue;
    }

    if (del.t === "person") {
      if (!r) continue;
      const kv = nyckel(r) ?? fel(`Väntade ”namn:”, ”roll:” eller ”mandat:”, fick ”${r}”.`);
      const p = fall.personer[del.id]!;
      if (kv[0] === "namn") p.name = kv[1];
      else if (kv[0] === "roll") p.role = kv[1];
      else if (kv[0] === "mandat") p.mandate = kv[1];
      else fel(`Okänd uppgift om personen: ”${kv[0]}”.`);
      continue;
    }

    if (del.t === "scen") {
      const scen = del.scen;
      if (del.huvud) {
        const kv = r ? nyckel(r) : null;
        const kanda = [
          "läge",
          "klocka",
          "nytt fall",
          "kort",
          "ledtråd",
          "avgör",
          "reflektion",
          "slut",
          "perspektiv",
          "paus",
          "underlag",
          "format",
        ];
        if (kv && kanda.includes(kv[0])) {
          const [k, v] = kv;
          if (k === "läge") {
            if (v !== "övning" && v !== "prov") fel("Läget är ”övning” eller ”prov”.");
            scen.lage = v === "prov" ? "prov" : "ovning";
          } else if (k === "klocka") scen.klocka = klocka(v, fel);
          else if (k === "nytt fall") scen.nyttFall = v === "ja";
          else if (k === "kort")
            scen.kort = v
              .split(",")
              .map((x) => x.trim())
              .filter(Boolean);
          else if (k === "ledtråd") scen.ledtrad = v;
          else if (k === "avgör") scen.avgor = v;
          else if (k === "reflektion") scen.reflektion = v;
          else if (k === "slut") scen.slut = v === "ja";
          else if (k === "paus") scen.paus = v === "ja";
          else if (k === "format") {
            if (v !== "bedöm varje") fel("Formatet är ”bedöm varje”.");
            scen.bedomVarje = true;
          } else if (k === "underlag")
            scen.underlag = v
              .split(",")
              .map((x) => x.trim())
              .filter(Boolean);
          else if (k === "perspektiv") {
            if (!ID.test(v)) fel(`Perspektivet anges med personens id, t.ex. ”perspektiv: jonna”.`);
            scen.perspektiv = v;
          }
          continue;
        }
        if (!r) continue;
        del.huvud = false;
      }
      if (!r) {
        avslutaStycke();
        continue;
      }
      if (del.stycke.length === 0) del.styckeRad = i + 1;
      del.stycke.push(r);
      continue;
    }

    // Ett val.
    if (!r) continue;
    const v = del.val;
    const kv = nyckel(r) ?? fel(`I ett val skrivs varje rad ”nyckel: värde”, fick ”${r}”.`);
    const [k, val] = kv;
    switch (k) {
      case "tid":
        if (!/^\d+$/.test(val)) fel("Tiden anges i minuter, t.ex. ”tid: 10”.");
        v.tid = Number(val);
        break;
      case "detalj":
        v.detalj = val;
        break;
      case "om":
        v.om = villkor(val, fel);
        break;
      case "dölj":
        v.dolj = villkor(val, fel);
        break;
      case "logg":
        v.logg = val;
        break;
      case "nästa":
        if (!SCEN_ID.test(val)) fel(`Nästa scen ”${val}” är inget giltigt id.`);
        v.nasta = val;
        break;
      case "sätt": {
        const s =
          /^([a-z0-9_:]+)(?:\s*=\s*(.+))?$/.exec(val) ??
          fel("Skriv ”sätt: flagga” eller ”sätt: flagga = 2”.");
        const rå = s[2]?.trim();
        const värde =
          rå === undefined || rå === "ja"
            ? "true"
            : rå === "nej"
              ? "false"
              : /^-?\d+$/.test(rå)
                ? rå
                : JSON.stringify(rå);
        v.effekter.push(`{ t: "set", k: ${JSON.stringify(s[1])}, v: ${värde} }`);
        break;
      }
      case "öka": {
        const s = /^([a-z0-9_:]+)\s+(-?\d+)$/.exec(val) ?? fel("Skriv ”öka: räknare 1”.");
        v.effekter.push(`{ t: "add", k: ${JSON.stringify(s[1])}, d: ${Number(s[2])} }`);
        break;
      }
      case "förtroende": {
        const s =
          /^([a-z0-9_]+)\s+([+-]\d+)(?:\s*\|\s*([^|]+?))?(?:\s*\|\s*([A-Za-z0-9 ,]+))?$/.exec(val) ??
          fel(
            "Skriv ”förtroende: samira +1”, gärna med skäl och källa: ”förtroende: samira +1 | Skälet. | 60”.",
          );
        const refs = (s[4] ?? "")
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean);
        v.effekter.push(
          `{ t: "trust", who: ${JSON.stringify(s[1])}, d: ${Number(s[2])}${s[3] ? `, why: ${JSON.stringify(s[3].trim())}` : ""}${refs.length ? `, refs: ${JSON.stringify(refs)}` : ""} }`,
        );
        break;
      }
      case "lär": {
        const s = /^([a-z0-9_, ]+):\s*([a-z0-9_:]+)$/.exec(val) ?? fel("Skriv ”lär: du, samira: fakta_id”.");
        const vem = s[1]!
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean);
        for (const w of vem) if (!ID.test(w)) fel(`”${w}” är inget giltigt person-id.`);
        v.effekter.push(`{ t: "learn", who: ${JSON.stringify(vem)}, fact: ${JSON.stringify(s[2])} }`);
        break;
      }
      case "följd":
        v.effekter.push(`{ t: "log", text: ${JSON.stringify(val)} }`);
        break;
      case "bedöm": {
        const s =
          /^([A-Za-z0-9]+)\.([A-Za-z0-9]+)\s+(visat|delvis|ej):\s*(.+)$/.exec(val) ??
          fel("Skriv ”bedöm: F2.R1 visat: Återkopplingen, med villkoren i scenen.”");
        v.bedom.push({ skill: s[1]!, crit: s[2]!, level: s[3]!, why: s[4]! });
        break;
      }
      default:
        fel(`Okänd nyckel i ett val: ”${k}”.`);
    }
  }
  avslutaStycke();

  for (const s of fall.scener) {
    if (!s.slut && s.val.length === 0)
      fel(`Scenen ${s.id} har inga val och är inte markerad ”slut: ja”.`, s.rad);
    for (const v of s.val) if (!v.nasta) fel(`Valet ${v.id} saknar ”nästa:”.`, v.rad);
    for (const v of s.val)
      if (v.bedom.length > 0 && !v.detalj)
        fel(`Valet ${v.id} bedöms men saknar ”detalj:” som säger vad valet ger och kostar.`, v.rad);
    if (s.stycken.length === 0) fel(`Scenen ${s.id} har ingen text.`, s.rad);
    for (const u of s.underlag)
      if (!fall.fakta[u]) fel(`Underlaget ”${u}” i scenen ${s.id} finns inte under ## fakta.`, s.rad);
  }
  for (const k of ["fall", "titel", "arena"]) if (!fall.meta[k]) fel(`Fallet saknar ”${k}:” överst.`, 1);
  for (const s of fall.scener) {
    if (s.bedomVarje && (s.val.length < 3 || s.val.some((v) => v.bedom.length === 0)))
      fel(
        `Scenen ${s.id} har formatet bedöm varje: den behöver minst tre val, och varje val en bedömning.`,
        s.rad,
      );
    if (s.bedomVarje) {
      const krit = (v: Val) => new Set(v.bedom.map((b) => `${b.skill}.${b.crit}`));
      const forsta = krit(s.val[0]!);
      if (!s.val.every((v) => [...forsta].every((k) => krit(v).has(k))))
        fel(`Scenen ${s.id} har formatet bedöm varje: alla val ska bedömas på samma kriterier.`, s.rad);
    }
  }
  for (const s of fall.scener)
    if (s.perspektiv && s.val.some((v) => v.bedom.length > 0))
      fel(`Scenen ${s.id} visas ur ett annat perspektiv och får därför inte bedömas.`, s.rad);
  if (fall.meta.typ !== undefined && fall.meta.typ !== "delat problem")
    fel("Falltypen kan just nu bara vara ”delat problem”.", 1);
  if (fall.meta.erbjudande !== undefined) {
    const e = fall.meta.erbjudande;
    if (e !== "kapitel" && e !== "prov" && e !== "repetition" && e !== "ovning" && e !== "perspektiv")
      fel("Erbjudandet är ”kapitel”, ”prov”, ”ovning”, ”repetition” eller ”perspektiv”.", 1);
    if (e === "perspektiv") {
      for (const k of ["etikett", "efter"])
        if (!fall.meta[k]) fel(`Ett perspektiv behöver ”${k}:” överst.`, 1);
      if (fall.scener.some((s) => s.val.some((v) => v.bedom.length > 0)))
        fel("Ett perspektiv bedöms inte. Ta bort ”bedöm:”.", 1);
    }
    if (e === "ovning")
      for (const k of ["etikett", "färdighet", "kriterier"])
        if (!fall.meta[k]) fel(`En övning behöver ”${k}:” överst.`, 1);
    if (e === "repetition") {
      for (const k of ["etikett", "efter"])
        if (!fall.meta[k]) fel(`En repetition behöver ”${k}:” överst.`, 1);
      if (fall.scener.some((s) => s.val.some((v) => v.bedom.length > 0)))
        fel("En repetition bedöms inte. Ta bort ”bedöm:”.", 1);
    }
    if (e === "kapitel")
      for (const k of ["etikett", "varför"]) if (!fall.meta[k]) fel(`Ett kapitel behöver ”${k}:” överst.`, 1);
    if (fall.meta["spår"] !== undefined && !/^[a-z]+$/.test(fall.meta["spår"]))
      fel("Spåret skrivs med små bokstäver a–z, till exempel ”spår: norrsund”.", 1);
    if (e === "prov") {
      for (const k of ["etikett", "färdighet", "kriterier"])
        if (!fall.meta[k]) fel(`Ett prov behöver ”${k}:” överst.`, 1);
      if (fall.scener.some((s) => s.lage !== "prov")) fel("Alla scener i ett prov ska ha ”läge: prov”.", 1);
    }
  }
  if (fall.meta.sidouppdrag) {
    for (const k of ["gäller", "etikett", "varför", "villkor", "slutscen"])
      if (!fall.meta[k]) fel(`Ett sidouppdrag behöver ”${k}:” överst.`, 1);
    if (fall.meta.sidouppdrag !== "reparera" && fall.meta.sidouppdrag !== "buffra")
      fel("Sidouppdraget är ”reparera” eller ”buffra”.", 1);
  }
  return fall;
}

const S = (v: string) => JSON.stringify(v);

/** Fallet som TypeScript. Formateras sedan med prettier. */
export function emit(fall: Fall, namn: string, kalla: string): string {
  const m = fall.meta;
  const fallId = m.fall!;
  const scener = fall.scener.map((s) => {
    const behoverC = s.stycken.some((p) => p.om);
    const stycken = s.stycken.map((p) => {
      const obj = `{ ${p.who ? `who: ${S(p.who)}, ` : ""}${p.kind ? `kind: ${S(p.kind)} as const, ` : ""}text: ${S(p.text)} }`;
      return p.om ? `...(${p.om} ? [${obj}] : [])` : obj;
    });
    const val = s.val.map((v) => {
      const delar = [
        v.tid !== undefined ? `minutes: ${v.tid}` : "",
        v.effekter.length ? `effects: [${v.effekter.join(", ")}]` : "",
        v.bedom.length
          ? `observe: [${v.bedom.map((b) => `{ skill: ${S(b.skill)}, crit: ${S(b.crit)}, level: ${S(b.level)}, why: ${S(b.why)} }`).join(", ")}]`
          : "",
        `next: ${S(v.nasta!)}`,
        v.logg ? `log: ${S(v.logg)}` : "",
      ].filter(Boolean);
      return `{
        id: ${S(v.id)},
        label: ${S(v.label)},
        ${v.detalj ? `detail: ${S(v.detalj)},` : ""}
        ${v.tid !== undefined ? `minutes: ${v.tid},` : ""}
        ${v.om ? `when: (c) => ${v.om},` : ""}
        ${v.dolj ? `hidden: (c) => ${v.dolj},` : ""}
        resolve: () => ({ ${delar.join(", ")} }),
      }`;
    });
    return `{
      id: ${S(s.id)},
      case: ${S(fallId)},
      title: ${S(s.titel)},
      mode: ${S(s.lage)},
      ${s.klocka !== undefined ? `setClock: ${s.klocka},` : ""}
      ${s.nyttFall ? "freshCase: true," : ""}
      ${s.kort.length ? `cards: ${JSON.stringify(s.kort)},` : ""}
      ${s.ledtrad ? `hint: ${S(s.ledtrad)},` : ""}
      ${s.avgor ? `avgor: ${S(s.avgor)},` : ""}
      ${s.reflektion ? `reflect: ${S(s.reflektion)},` : ""}
      ${s.slut ? "end: true," : ""}
      ${s.paus ? "pausable: true," : ""}
      ${s.bedomVarje ? "rateAll: true," : ""}
      ${s.perspektiv ? `perspective: ${S(s.perspektiv)},` : ""}
      ${s.underlag.length ? `onEnter: () => [${s.underlag.map((u) => `{ t: "learn" as const, who: ["du"], fact: ${S(u)} }`).join(", ")}],` : ""}
      body: (${behoverC ? "c" : ""}) => [${stycken.join(", ")}],
      ${val.length ? `choices: [${val.join(", ")}],` : ""}
    }`;
  });

  const quest = m.sidouppdrag
    ? `{
        id: ${S(fallId)},
        kind: ${S(m.sidouppdrag)},
        who: ${S(m["gäller"]!)},
        label: ${S(m.etikett!)},
        why: ${S(m["varför"]!)},
        scene: ${S(fall.scener[0]!.id)},
        final: ${S(m.slutscen!)},
        when: (c) => ${villkor(m.villkor!, (e) => {
          throw new FormatFel(kalla, 1, e);
        })},
      }`
    : "undefined";

  const personer = Object.entries(fall.personer).map(
    ([id, p]) =>
      `${S(id)}: { id: ${S(id)}, name: ${S(p.name)}, role: ${S(p.role)}, mandate: ${S(p.mandate)} }`,
  );

  const anpassad = scener.some((x) => x.includes("c.svarighet()"));
  const objekt = `{
  info: { id: ${S(fallId)}, title: ${S(m.titel!)}, arena: ${S(m.arena!)}${m.ansvar ? `, ansvar: ${S(m.ansvar)}` : ""}${m.typ === "delat problem" ? `, typ: "delat"` : ""}${m["kärna"] ? `, karna: ${S(m["kärna"])}` : ""}${anpassad ? ", anpassad: true" : ""}${m.uppdrag ? `, uppdrag: ${S(m.uppdrag)}` : ""}${m["spår"] ? `, spar: ${S(m["spår"])}` : ""} },
  quest: ${quest},
  facts: { ${Object.entries(fall.fakta)
    .map(([k, v]) => `${S(k)}: ${S(v)}`)
    .join(", ")} },
  characters: { ${personer.join(", ")} },
  start: ${m.start === "ja" ? "true" : "false"},
  offer: ${
    m.erbjudande === "kapitel"
      ? `{ id: ${S(`o-${fallId}`)}, scene: ${S(fall.scener[0]!.id)}, kind: "kapitel", skill: "", crits: [], label: ${S(m.etikett!)}, why: ${S(m["varför"]!)}${m.efter ? `, efter: ${S(m.efter)}` : ""} }`
      : m.erbjudande === "prov" || m.erbjudande === "ovning"
        ? `{ id: ${S(`o-${fallId}`)}, scene: ${S(fall.scener[0]!.id)}, kind: ${S(m.erbjudande)}, skill: ${S(m["färdighet"]!)}, crits: ${JSON.stringify(
            m.kriterier!.split(",").map((x) => x.trim()),
          )}, label: ${S(m.etikett!)}${m["kärna"] ? `, karna: ${S(m["kärna"])}` : ""}${m.efter ? `, efter: ${S(m.efter)}` : ""} }`
        : m.erbjudande === "repetition" || m.erbjudande === "perspektiv"
          ? `{ id: ${S(`o-${fallId}`)}, scene: ${S(fall.scener[0]!.id)}, kind: ${S(m.erbjudande)}, skill: "", crits: [], label: ${S(m.etikett!)}, efter: ${S(m.efter!)} }`
          : "undefined"
  },
  scenes: [${scener.join(", ")}],
}`.replace(/\n\s*\n/g, "\n");

  return `// Genererad från ${kalla} med \`pnpm fall\`. Ändra källfilen, inte den här.
import type { FallFil } from "../fallfil.ts";

export const ${namn}: FallFil = ${objekt};
`;
}

/**
 * Variantbanken: en variant fyller i en kärna (mall) med egna värden. Kärnan har samma bedömningsvillkor för
 * alla varianter; varianten byter miljö, personer och detaljer. Resultatet är en vanlig fallfil.
 *
 * Variantfilen har fallets uppgifter överst (de ersätter kärnans), med "kärna: namn", och sedan en del
 * "## värden" med en rad "nyckel: värde" per platshållare {{nyckel}} i kärnan.
 */
export function fyllMall(variant: string, fil: string, lasKarna: (namn: string) => string): string {
  const rader = variant.replace(/\r\n/g, "\n").split("\n");
  const fel = (m: string, rad = 1): never => {
    throw new FormatFel(fil, rad, m);
  };
  if (rader[0]?.trim() !== "---") fel("Variantfilen ska börja med ---.");
  const slut = rader.indexOf("---", 1);
  if (slut < 0) fel("Variantens uppgifter avslutas inte med ---.");
  const meta = new Map<string, string>();
  for (const r of rader.slice(1, slut)) {
    const m = /^([a-zåäö ]+):\s*(.*)$/.exec(r.trim());
    if (m) meta.set(m[1]!.trim(), m[2]!.trim());
  }
  const karna = meta.get("kärna") ?? fel("Varianten saknar ”kärna:”.");
  const varden = new Map<string, string>();
  let i = rader.indexOf("## värden");
  if (i < 0) fel("Varianten saknar ”## värden”.");
  for (i = i + 1; i < rader.length; i++) {
    const r = rader[i]!.trim();
    if (!r || r.startsWith("//")) continue;
    const m = /^([a-z0-9_]+):\s*(.*)$/.exec(r) ?? fel(`Ett värde skrivs ”nyckel: text”, fick ”${r}”.`, i + 1);
    varden.set(m[1]!, m[2]!);
  }
  let mall: string;
  try {
    mall = lasKarna(karna);
  } catch {
    return fel(`Kärnan ${karna}.karna.md finns inte.`);
  }
  const anvanda = new Set<string>();
  let ut = mall.replace(/\{\{([a-z0-9_]+)\}\}/g, (_, k: string) => {
    anvanda.add(k);
    return varden.get(k) ?? fel(`Värdet ”${k}” saknas i varianten men används i kärnan ${karna}.`);
  });
  for (const k of varden.keys()) if (!anvanda.has(k)) fel(`Värdet ”${k}” används inte i kärnan ${karna}.`);
  // Variantens uppgifter ersätter kärnans.
  const ur = ut.split("\n");
  const kslut = ur.indexOf("---", 1);
  const kmeta = new Map<string, string>();
  for (const r of ur.slice(1, kslut)) {
    const m = /^([a-zåäö ]+):\s*(.*)$/.exec(r.trim());
    if (m) kmeta.set(m[1]!.trim(), m[2]!.trim());
  }
  for (const [k, v] of meta) kmeta.set(k, v);
  ut = ["---", ...[...kmeta].map(([k, v]) => `${k}: ${v}`), "---", ...ur.slice(kslut + 1)].join("\n");
  return ut;
}

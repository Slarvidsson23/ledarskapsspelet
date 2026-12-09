// Statistik över tid: varje bedömt val, som går att filtrera, sortera och vända på, och en kurva över vad som
// visats självständigt. Varje kriterium länkar till forskningen bakom.
import { useMemo, useState } from "react";
import type { Game, Level, Observation } from "@ledarskapsspelet/engine";
import { course, vardagsfraga } from "@ledarskapsspelet/content";
import { EvidensLiten, posterFor } from "./EvidensLiten.tsx";

const SERIE = ["#257de0", "#f47230", "#00b894", "#f2a600"];
const NIVA: Record<Level, string> = { visat: "Visat", delvis: "Delvis", ej: "Inte visat" };
const RANK: Record<Level, number> = { ej: 0, delvis: 1, visat: 2 };

type Kolumn = "tid" | "fall" | "kriterium" | "niva" | "lage";

interface Rad {
  o: Observation;
  fall: string;
  arena: string;
  kriterium: string;
  nyckel: string;
  /** Det senaste försöket i fallet, det som räknas. */
  senaste: boolean;
}

const kritNamn = (o: Observation) =>
  course.skills[o.skill]?.criteria.find((c) => c.id === o.crit)?.label ?? `${o.skill}.${o.crit}`;

export function Statistik({
  game,
  goto,
  del = "allt",
}: {
  game: Game;
  goto: (hash: string) => void;
  /** Översikten i Resan visar kurvor och kalibrering; Alla val visar tabellen. */
  del?: "allt" | "oversikt" | "tabell";
}) {
  const obs = game.state.observations;
  const senastePerFall = useMemo(() => {
    const m = new Map<string, number>();
    for (const o of obs) m.set(o.case, Math.max(m.get(o.case) ?? 1, o.attempt ?? 1));
    return m;
  }, [obs]);
  const alla: Rad[] = obs.map((o) => ({
    o,
    fall: course.cases?.[o.case]?.title ?? o.case,
    arena: course.arenas?.[course.cases?.[o.case]?.arena ?? ""]?.label ?? "",
    kriterium: kritNamn(o),
    nyckel: `${o.skill}.${o.crit}`,
    senaste: (o.attempt ?? 1) === senastePerFall.get(o.case),
  }));
  const [skill, setSkill] = useState("");
  const [niva, setNiva] = useState<Level | "">("");
  const [lage, setLage] = useState<"" | "prov" | "ovning">("");
  const [bara, setBara] = useState(true);
  const [sort, setSort] = useState<{ k: Kolumn; upp: boolean }>({ k: "tid", upp: false });
  const lista = alla
    .filter(
      (r) =>
        (!skill || r.o.skill === skill) &&
        (!niva || r.o.level === niva) &&
        (!lage || r.o.mode === lage) &&
        (!bara || r.senaste),
    )
    .sort((a, b) => {
      const v = (r: Rad) =>
        sort.k === "tid"
          ? r.o.seq
          : sort.k === "fall"
            ? r.fall
            : sort.k === "kriterium"
              ? r.kriterium
              : sort.k === "niva"
                ? RANK[r.o.level]
                : r.o.mode;
      const x = v(a);
      const y = v(b);
      const c =
        typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), "sv");
      return sort.upp ? c : -c;
    });

  // Andel visat per kriterium, i det som räknas.
  const perKrit = new Map<string, { namn: string; visat: number; alla: number }>();
  for (const r of alla.filter((x) => x.senaste)) {
    const p = perKrit.get(r.nyckel) ?? { namn: r.kriterium, visat: 0, alla: 0 };
    p.alla += 1;
    if (r.o.level === "visat" && !r.o.supported) p.visat += 1;
    perKrit.set(r.nyckel, p);
  }
  const svagast = [...perKrit.entries()].sort((a, b) => a[1].visat / a[1].alla - b[1].visat / b[1].alla)[0];

  const rubrik = (k: Kolumn, text: string) => (
    <th scope="col" aria-sort={sort.k === k ? (sort.upp ? "ascending" : "descending") : "none"}>
      <button className="sortera" onClick={() => setSort({ k, upp: sort.k === k ? !sort.upp : true })}>
        {text}
        <span aria-hidden="true">{sort.k === k ? (sort.upp ? " ↑" : " ↓") : ""}</span>
      </button>
    </th>
  );

  if (obs.length === 0) return null;
  return (
    <div className="chart statistik">
      {del !== "tabell" && (
        <>
          <h3>Statistik över tid</h3>
          <Kurva game={game} />
          <h4>Andel självständigt visat per kriterium</h4>
          <ul className="andel">
            {[...perKrit.entries()].map(([k, p]) => (
              <li key={k}>
                <span className="andel-namn">{p.namn}</span>
                <span className="andel-stapel" aria-hidden="true">
                  <span style={{ width: `${(p.visat / p.alla) * 100}%` }} />
                </span>
                <span className="small">
                  {p.visat} av {p.alla}
                </span>
              </li>
            ))}
          </ul>
          {del === "allt" && svagast && svagast[1].visat < svagast[1].alla && (
            <div className="utvecklingsomrade">
              <p>
                <strong>Mest att vinna:</strong> {svagast[1].namn}. {vardagsfraga[svagast[0]] ?? ""}
              </p>
              {posterFor(svagast[0]).length > 0 && (
                <p>
                  <span className="small">Läs vidare: </span>
                  {posterFor(svagast[0]).map((id) => (
                    <EvidensLiten key={id} id={id} goto={goto} />
                  ))}
                </p>
              )}
            </div>
          )}

          <Kalibrering obs={alla.filter((r) => r.senaste).map((r) => r.o)} />
        </>
      )}
      {del !== "oversikt" && (
        <>
          {del === "tabell" ? <h3>Alla bedömda val</h3> : <h4>Alla bedömda val</h4>}
          <div className="filter" role="group" aria-label="Filtrera valen">
            <label>
              Färdighet
              <select value={skill} onChange={(e) => setSkill(e.target.value)}>
                <option value="">Alla</option>
                {Object.values(course.skills).map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Nivå
              <select value={niva} onChange={(e) => setNiva(e.target.value as Level | "")}>
                <option value="">Alla</option>
                <option value="visat">Visat</option>
                <option value="delvis">Delvis</option>
                <option value="ej">Inte visat</option>
              </select>
            </label>
            <label>
              Läge
              <select value={lage} onChange={(e) => setLage(e.target.value as typeof lage)}>
                <option value="">Alla</option>
                <option value="prov">Prov</option>
                <option value="ovning">Övning</option>
              </select>
            </label>
            <label className="check">
              <input type="checkbox" checked={bara} onChange={(e) => setBara(e.target.checked)} />
              Bara försöken som räknas
            </label>
          </div>
          <p className="small" role="status">
            {lista.length} av {alla.length} bedömningar.
          </p>
          <div className="tabell-wrap">
            <table className="stat-tabell">
              <thead>
                <tr>
                  {rubrik("tid", "Ordning")}
                  {rubrik("fall", "Fall")}
                  {rubrik("kriterium", "Kriterium")}
                  {rubrik("niva", "Nivå")}
                  {rubrik("lage", "Läge")}
                  <th scope="col">Minne</th>
                </tr>
              </thead>
              <tbody>
                {lista.map((r, i) => (
                  <tr key={i} className={r.senaste ? undefined : "ersatt"}>
                    <td>{r.o.seq}</td>
                    <td>
                      {r.fall}
                      {(r.o.attempt ?? 1) > 1 && <span className="small"> · försök {r.o.attempt}</span>}
                      {r.arena && <span className="small"> · {r.arena}</span>}
                    </td>
                    <td>{r.kriterium}</td>
                    <td className={`lv-${r.o.level}`}>
                      {NIVA[r.o.level]}
                      {r.o.supported ? " med stöd" : ""}
                    </td>
                    <td>{r.o.mode === "prov" ? "Prov" : "Övning"}</td>
                    <td>
                      <button className="btn link small" onClick={() => goto(`minne-${r.o.seq}`)}>
                        Öppna
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

/** Självständigt visat per färdighet, ackumulerat över omgången. */
function Kurva({ game }: { game: Game }) {
  const obs = game.state.observations;
  const skills = Object.values(course.skills).filter((s) => obs.some((o) => o.skill === s.id));
  if (obs.length < 2 || skills.length === 0) return null;
  const serier = skills.map((s) => {
    let t = 0;
    return obs.map((o) => (o.skill === s.id && o.level === "visat" && !o.supported ? (t += 1) : t));
  });
  const hi = Math.max(1, ...serier.flat());
  const W = 640;
  const H = 200;
  const P = { l: 32, r: 150, t: 10, b: 26 };
  const x = (i: number) => P.l + (i / (obs.length - 1)) * (W - P.l - P.r);
  const y = (v: number) => P.t + ((hi - v) / hi) * (H - P.t - P.b);
  return (
    <figure className="kurva">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="kurva-titel">
        <title id="kurva-titel">
          Självständigt visade kriterier över tid:{" "}
          {skills.map((s, i) => `${s.label} ${serier[i]![serier[i]!.length - 1]}`).join(", ")}.
        </title>
        {[0, Math.ceil(hi / 2), hi].map((v) => (
          <g key={v}>
            <line x1={P.l} x2={W - P.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={P.l - 6} y={y(v) + 4} textAnchor="end" className="axis">
              {v}
            </text>
          </g>
        ))}
        <text x={P.l} y={H - 6} className="axis">
          Första valet
        </text>
        <text x={W - P.r} y={H - 6} textAnchor="end" className="axis">
          Nu
        </text>
        {serier.map((ser, i) => (
          <g key={skills[i]!.id}>
            <polyline
              fill="none"
              stroke={SERIE[i % SERIE.length]}
              strokeWidth={2}
              points={ser.map((v, j) => `${x(j)},${y(v)}`).join(" ")}
            />
            <text x={W - P.r + 6} y={y(ser[ser.length - 1]!) + 4 + i * 2} className="axis serie-etikett">
              {skills[i]!.label.split(" ").slice(0, 3).join(" ")}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="small">
        Antal kriterier du visat på egen hand, per färdighet, i den ordning du spelade. Ersatta försök ingår,
        eftersom kurvan visar vägen, inte bara läget nu.
      </figcaption>
    </figure>
  );
}

/**
 * Stämmer säkerheten med besluten? Andelen visat per nivå av säkerhet, för de val där spelaren angav den.
 * Påverkar aldrig bedömningen.
 */
export function Kalibrering({ obs }: { obs: Observation[] }) {
  const med = obs.filter((o) => typeof o.sakerhet === "number");
  if (med.length < 3)
    return (
      <p className="small">
        I proven, och i alla val i utmaningsläget, kan du ange hur säker du är innan du väljer. Efter några
        sådana val visar spelet här om din säkerhet stämmer med dina beslut.
      </p>
    );
  const band: [string, (n: number) => boolean][] = [
    ["Osäker (under 50)", (n) => n < 50],
    ["Ganska säker (50–79)", (n) => n >= 50 && n < 80],
    ["Säker (80 eller mer)", (n) => n >= 80],
  ];
  const rader = band.map(([namn, i]) => {
    const x = med.filter((o) => i(o.sakerhet!));
    return { namn, n: x.length, visat: x.filter((o) => o.level === "visat" && !o.supported).length };
  });
  const sakra = rader[2]!;
  const osakra = rader[0]!;
  const overmod = sakra.n >= 3 && sakra.visat / sakra.n < 0.5;
  const undermod = osakra.n >= 3 && osakra.visat / osakra.n > 0.7;
  return (
    <div className="kalibrering">
      <h4>Stämmer din säkerhet?</h4>
      <table className="stat-tabell">
        <thead>
          <tr>
            <th scope="col">Hur säker du var</th>
            <th scope="col">Val</th>
            <th scope="col">Visat på egen hand</th>
          </tr>
        </thead>
        <tbody>
          {rader.map((r) => (
            <tr key={r.namn}>
              <td>{r.namn}</td>
              <td>{r.n}</td>
              <td>{r.n ? `${Math.round((r.visat / r.n) * 100)} %` : "–"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="small">
        {overmod
          ? "När du är säker visar du kriteriet i mindre än hälften av fallen. Det kan vara värt att stanna upp och fråga en gång till just när du känner dig säker."
          : undermod
            ? "När du känner dig osäker väljer du ofta bra. Du kan lita lite mer på ditt omdöme."
            : "Underlaget är litet. Mönstret blir tydligare efter fler val där du angett säkerheten."}{" "}
        Säkerheten påverkar aldrig bedömningen eller intygen.
      </p>
    </div>
  );
}

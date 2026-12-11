import { useState } from "react";
import {
  mottaPersoner,
  paverkan,
  personHistorik,
  relations,
  summarize,
  type Game,
} from "@ledarskapsspelet/engine";
import { course } from "@ledarskapsspelet/content";
import { diplomniva, kategorier, nivaer, post } from "@ledarskapsspelet/ramverk";
import { Statistik } from "./Statistik.tsx";
import { Spegel } from "./Spegel.tsx";
import { Portratt } from "./Bild.tsx";
import { Term } from "./Term.tsx";

// Kategorisk palett i fast ordning (validerad mot ljus yta: CVD och normalseende godkända; kontrasten kräver
// direkta etiketter och tabellvy, som finns). Färgen följer personen i den ordning de först påverkades.
const SERIE = ["#257de0", "#f47230", "#00b894", "#f2a600", "#ee7fac", "#008a17"];
// Statusfärger är reserverade för läge och visas alltid med text.
const STATUS = {
  // Mörkare grönt än paletten, så att den vita symbolen når minst 4,5:1 i kontrast.
  godkand: { fill: "#0b6e1d", ink: "#ffffff", label: "Godkänd" },
  pagar: { fill: "#fbb315", ink: "#0b0b0b", label: "Pågår" },
  otillrackligt: { fill: "#d9d6cf", ink: "#191919", label: "Inget underlag än" },
  saknas: { fill: "#f2f0ec", ink: "#666666", label: "Inget innehåll än" },
};

export function UtvecklingVy({ game, goto }: { game: Game; goto: (hash: string) => void }) {
  return (
    <section className="panel" aria-labelledby="utv-title">
      <h2 id="utv-title">Din utveckling</h2>
      <p className="lead">
        Var du står i varje kategori, hur relationerna har förändrats och var personerna tog tydliga
        vändningar. Klicka på ett val för att öppna minnet.
      </p>
      <Spegel game={game} />
      <KategoriStaplar game={game} />
      <Statistik game={game} goto={goto} />
      <Relationskurva game={game} />
      <Personer game={game} goto={goto} />
      <Persongalleri game={game} goto={goto} />
    </section>
  );
}

export function KategoriStaplar({ game }: { game: Game }) {
  const sums = summarize(course, game.state);
  // Nivån som valts med klick, tangentbord eller beröring. Namnet visas under kartan, inte bara vid muspekaren.
  const [vald, setVald] = useState<string | null>(null);
  const status = (nivaId: string): keyof typeof STATUS => {
    const s = sums.find((x) => x.skill.niva === nivaId);
    return s ? s.status : "saknas";
  };
  const ikon = { godkand: "✓", pagar: "◐", otillrackligt: "○", saknas: "–" } as const;
  return (
    <div className="chart">
      <h3>Dina färdigheter</h3>
      <ul className="spelbara">
        {sums.map((s) => (
          <li key={s.skill.id} className={`st-${s.status}`}>
            <span aria-hidden="true" className="ikon">
              {ikon[s.status]}
            </span>{" "}
            <a href={`#kurser-fardighet-${s.skill.id}`}>
              <strong>{s.skill.label}</strong>
            </a>{" "}
            · {STATUS[s.status].label}
            {s.skill.niva && (
              <span className="small">
                {" "}
                · nivå {Number(s.skill.niva.slice(1))} i kategorin{" "}
                {kategorier.find((k) => k.nivaer.includes(Number(s.skill.niva!.slice(1))))?.namn}
              </span>
            )}
          </li>
        ))}
      </ul>
      <h3>Kategorier och nivåer</h3>
      <p className="small">
        Hela kompetensmodellen, en ruta per nivå i stegordning. ✓ godkänd, ◐ pågår, ○ inget underlag än, –
        spelet saknar ännu uppgifter. Välj en ruta för att se nivåns namn.
      </p>
      <ul className="legend" aria-label="Förklaring">
        {Object.values(STATUS).map((s) => (
          <li key={s.label}>
            <span className="swatch" style={{ background: s.fill }} /> {s.label}
          </li>
        ))}
      </ul>
      <div className="staplar">
        {kategorier.map((k) => {
          const niv = nivaer.filter((n) => k.nivaer.includes(n.nr)).sort((a, b) => a.nr - b.nr);
          const klara = niv.filter((n) => status(n.id) === "godkand").length;
          return (
            <div key={k.id} className="stapel-rad">
              <span className="stapel-namn">{k.namn}</span>
              <span className="stapel">
                {niv.map((n) => {
                  const st = STATUS[status(n.id)];
                  const text = `Nivå ${n.nr}, ${n.namn} (steg ${n.steg}, ${diplomniva[n.steg].namn.toLowerCase()}): ${st.label.toLowerCase()}`;
                  return (
                    <button
                      type="button"
                      key={n.id}
                      className={vald === n.id ? "segment vald" : "segment"}
                      style={{ background: st.fill, color: st.ink }}
                      title={text}
                      aria-label={text}
                      aria-pressed={vald === n.id}
                      onClick={() => setVald(vald === n.id ? null : n.id)}
                    >
                      <span aria-hidden="true">{ikon[status(n.id)]}</span>
                    </button>
                  );
                })}
              </span>
              <span className="small stapel-summa">
                {klara} av {niv.length} godkända
              </span>
            </div>
          );
        })}
      </div>
      <p className="vald-niva" aria-live="polite">
        {(() => {
          const n = nivaer.find((x) => x.id === vald);
          if (!n) return "Välj en ruta för att se nivåns namn.";
          return `Nivå ${n.nr}, ${n.namn}. Steg ${n.steg}, ${diplomniva[n.steg].namn.toLowerCase()}. ${STATUS[status(n.id)].label}.`;
        })()}
      </p>
    </div>
  );
}

export function Relationskurva({ game }: { game: Game }) {
  const log = game.state.trustLog.filter((x) => !x.ersatt);
  const [hover, setHover] = useState<number | null>(null);
  if (log.length === 0) return null;
  const personer: string[] = [];
  for (const x of log) if (!personer.includes(x.who)) personer.push(x.who);
  const visade = personer.slice(0, SERIE.length);
  // Förtroendet per person efter varje händelse (index 0 = start).
  const serier = visade.map((who) => {
    let t = 0;
    return [0, ...log.map((x) => (x.who === who ? (t += x.d) : t))];
  });
  const alla = serier.flat();
  const lo = Math.min(0, ...alla);
  const hi = Math.max(1, ...alla);
  const W = 640;
  const H = 220;
  const P = { l: 36, r: 110, t: 12, b: 28 };
  const x = (i: number) => P.l + (i / log.length) * (W - P.l - P.r);
  const y = (v: number) => P.t + ((hi - v) / (hi - lo)) * (H - P.t - P.b);
  const steg = (vals: number[]) =>
    vals.map((v, i) => (i === 0 ? `M${x(0)},${y(v)}` : `H${x(i)}V${y(v)}`)).join("");
  const name = (who: string) => course.characters[who]?.name ?? who;
  const h = hover !== null ? log[hover - 1] : undefined;

  return (
    <div className="chart">
      <h3>Relationerna över tid</h3>
      <p className="small">
        Förtroendet för dig, person för person, efter varje förändring. Över nollinjen stabilt eller starkt,
        under nollinjen ansträngt.
      </p>
      <ul className="legend" aria-label="Personer">
        {visade.map((who, i) => (
          <li key={who}>
            <span className="swatch line" style={{ background: SERIE[i] }} /> {name(who)}
          </li>
        ))}
      </ul>
      <div className="kurva">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label="Förtroendet per person över tid. Samma uppgifter finns i tabellen nedanför."
          onMouseLeave={() => setHover(null)}
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            const px = ((e.clientX - r.left) / r.width) * W;
            const i = Math.round(((px - P.l) / (W - P.l - P.r)) * log.length);
            setHover(Math.max(1, Math.min(log.length, i)));
          }}
        >
          {[lo, 0, hi].map((v) => (
            <g key={v}>
              <line x1={P.l} x2={W - P.r} y1={y(v)} y2={y(v)} stroke={v === 0 ? "#b5b0a6" : "#e7e7e7"} />
              <text x={P.l - 6} y={y(v) + 4} textAnchor="end" className="axis">
                {v > 0 ? `+${v}` : v}
              </text>
            </g>
          ))}
          {hover !== null && (
            <line x1={x(hover)} x2={x(hover)} y1={P.t} y2={H - P.b} stroke="#666666" strokeDasharray="2 3" />
          )}
          {serier.map((vals, i) => (
            <g key={visade[i]}>
              <path d={steg(vals)} fill="none" stroke={SERIE[i]} strokeWidth={2} />
              <circle
                cx={x(log.length)}
                cy={y(vals[vals.length - 1]!)}
                r={4}
                fill={SERIE[i]}
                stroke="#fffdf8"
                strokeWidth={2}
              />
              {/* Ett namn per slutvärde: linjer som slutar på samma ställe delar etikett i stället för att krocka. */}
              {serier.findIndex((v) => v[v.length - 1] === vals[vals.length - 1]) === i && (
                <text x={x(log.length) + 8} y={y(vals[vals.length - 1]!) + 4} className="direkt">
                  {(() => {
                    const samma = visade.filter(
                      (_, j) => serier[j]![serier[j]!.length - 1] === vals[vals.length - 1],
                    );
                    const forsta = samma.map((w) => name(w).split(" ")[0]);
                    return forsta.length > 2
                      ? `${forsta[0]} och ${forsta.length - 1} till`
                      : forsta.join(", ");
                  })()}
                </text>
              )}
            </g>
          ))}
          <text x={P.l} y={H - 8} className="axis">
            Början
          </text>
          <text x={W - P.r} y={H - 8} textAnchor="end" className="axis">
            Nu
          </text>
        </svg>
        {h && hover !== null && (
          <div className="kurva-tip" style={{ left: `${(x(hover) / W) * 100}%` }} role="status">
            <strong>{name(h.who)}</strong> {h.d > 0 ? `+${h.d}` : h.d}
            <br />
            <span className="small">
              {course.scenes[h.scene]?.title} · {course.clockLabel(h.clock)}
            </span>
          </div>
        )}
      </div>
      <details>
        <summary>Visa som tabell</summary>
        <table className="tabell">
          <thead>
            <tr>
              <th scope="col">Person</th>
              <th scope="col">Förändring</th>
              <th scope="col">Scen</th>
              <th scope="col">Tid</th>
            </tr>
          </thead>
          <tbody>
            {log.map((r, i) => (
              <tr key={i}>
                <td>{name(r.who)}</td>
                <td>{r.d > 0 ? `+${r.d}` : r.d}</td>
                <td>{course.scenes[r.scene]?.title ?? r.scene}</td>
                <td>{course.clockLabel(r.clock)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}

const RELATION = { anstrangd: "Ansträngd", stabil: "Stabil", stark: "Stark" };

export function Personer({ game, goto }: { game: Game; goto: (hash: string) => void }) {
  const [allaPersoner, setAllaPersoner] = useState(false);
  const rs = relations(course, game.state);
  const p = paverkan(game.state);
  if (rs.length === 0) return null;
  const name = (who: string) => course.characters[who]?.name ?? who;
  return (
    <div className="chart">
      <h3>Personerna</h3>
      <p className="small">
        Hur varje person har förändrats i relation till dig. En <Term term="vändning">vändning</Term> är en
        stor förändring på en gång, eller att relationen bytte riktning.
      </p>
      {(allaPersoner ? rs : rs.slice(0, 4)).map((r, idx) => {
        const h = personHistorik(course, game.state, r.who);
        const andra = p.filter((x) => x.to === r.who && x.slag === "narvaro");
        return (
          <details key={r.who} className="person" open={idx === 0 && h.punkter.some((x) => x.vandning)}>
            <summary>
              <Portratt id={r.who} namn={r.name} storlek={28} /> <strong>{r.name}</strong> ·{" "}
              {RELATION[r.label]} ({r.value > 0 ? `+${r.value}` : r.value}) ·{" "}
              {(() => {
                const n = h.punkter.filter((x) => x.vandning).length;
                return n === 1 ? "1 vändning" : `${n} vändningar`;
              })()}
            </summary>
            <p>
              <button className="btn link small" onClick={() => goto(`person-${r.who}`)}>
                {r.name.split(" ")[0]}s sida
              </button>
            </p>
            <ol className="person-tid">
              {h.punkter.map((x) => (
                <li key={x.seq + x.scene} className={x.vandning ? "vandning" : undefined}>
                  <span className="t-time">{x.clock}</span>{" "}
                  <span className={x.d > 0 ? "upp" : "ner"}>{x.d > 0 ? `+${x.d}` : x.d}</span>{" "}
                  {x.cause ? (
                    <button className="btn link" onClick={() => goto(`minne-${x.seq}`)}>
                      {x.cause}
                    </button>
                  ) : (
                    <span>{x.sceneTitle}</span>
                  )}
                  {x.vandning && <span className="small"> · vändning</span>}
                  {x.why && (
                    <span className="varfor">
                      {x.why}
                      {x.refs && x.refs.length > 0 && (
                        <span className="small">
                          {" "}
                          Stöd:{" "}
                          {x.refs
                            .map((r) => post(r))
                            .filter((p) => p !== undefined)
                            .map((p) => `${p.namn} (${p.upphov})`)
                            .join("; ")}
                          .
                        </span>
                      )}
                    </span>
                  )}
                  {x.present.length > 0 && (
                    <span className="small"> · i scenen: {x.present.map(name).join(", ")}</span>
                  )}
                </li>
              ))}
            </ol>
            {andra.length > 0 && (
              <p className="small">
                Andra som talade när {r.name.split(" ")[0]}s förtroende ändrades:{" "}
                {andra
                  .map((a) => `${name(a.from)} (${a.antal} gånger, ${a.d > 0 ? "+" : ""}${a.d})`)
                  .join(", ")}
                . Det är ett samband att fundera över, inte ett bevis på orsak.
              </p>
            )}
            {h.lardes.length > 0 && (
              <p className="small">
                {r.name.split(" ")[0]} fick veta {h.lardes.length} saker under spelet, bland annat:{" "}
                {h.lardes
                  .slice(-2)
                  .map((l) => l.text)
                  .join(" ")}
              </p>
            )}
          </details>
        );
      })}
      {rs.length > 4 && (
        <button
          className="btn link small"
          aria-expanded={allaPersoner}
          onClick={() => setAllaPersoner(!allaPersoner)}
        >
          {allaPersoner ? "Visa färre" : `Visa alla ${rs.length} personer`}
        </button>
      )}
    </div>
  );
}

/** Alla personer i kursen: de spelaren haft att göra med, och tomma platser för dem hon ännu inte mött. */
export function Persongalleri({ game, goto }: { game: Game; goto: (hash: string) => void }) {
  const motta = mottaPersoner(course, game.state);
  const alla = Object.keys(course.characters).filter((id) => id !== "du");
  const rel = new Map(relations(course, game.state).map((r) => [r.who, r.label]));
  const kvar = alla.length - motta.length;
  return (
    <div className="chart persongalleri">
      <h3>Persongalleriet</h3>
      <p className="small">
        {motta.length} av {alla.length} personer. Här samlas alla du haft att göra med. De tomma platserna är
        personer du ännu inte mött.
      </p>
      <ul className="galleri">
        {motta.map((id) => {
          const c = course.characters[id]!;
          const r = rel.get(id);
          return (
            <li key={id} className={r ? `rel-${r}` : undefined}>
              <button className="btn link" onClick={() => goto(`person-${id}`)}>
                <Portratt id={id} namn={c.name} storlek={36} />
                <span>
                  <strong>{c.name}</strong>
                  <span className="small">{c.role}</span>
                  {r && <span className="small">{GALLERI_REL[r]}</span>}
                </span>
              </button>
            </li>
          );
        })}
        {Array.from({ length: Math.min(kvar, 12) }, (_, i) => (
          <li key={`tom-${i}`} className="tom" aria-hidden="true">
            <span className="tom-ruta">?</span>
          </li>
        ))}
      </ul>
      {kvar > 12 && <p className="small">Och {kvar - 12} till att möta.</p>}
    </div>
  );
}

const GALLERI_REL = { anstrangd: "Ansträngd relation", stabil: "Stabil relation", stark: "Stark relation" };

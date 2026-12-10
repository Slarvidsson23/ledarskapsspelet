import {
  certificates,
  diplomas,
  forklara,
  medals,
  openQuests,
  relations,
  utveckling,
  knownBy,
  retrospect,
  summarize,
  view,
  type EventInput,
  type Game,
  type Level,
} from "@ledarskapsspelet/engine";
import { useState } from "react";
import { KortLista } from "./Kort.tsx";
import { SaValdeAndra, useFordelning } from "./Andra.tsx";
import { Kalibrering } from "./Statistik.tsx";
import type { Konto } from "../lib/konto.ts";
import { Term } from "./Term.tsx";
import { course, evidence, tips, vardagsfraga } from "@ledarskapsspelet/content";
import { EvidensLiten, posterFor } from "./EvidensLiten.tsx";
import { Fall, KategoriMarke, Relaterat, Ruta, StegMarke } from "./Design.tsx";
import { kategorier } from "@ledarskapsspelet/ramverk";

export const LEVEL: Record<Level | "otillrackligt", string> = {
  visat: "Visat",
  delvis: "Delvis visat",
  ej: "Ännu ej visat",
  otillrackligt: "Otillräckligt underlag",
};

const CASE_NAME: Record<string, string> = Object.fromEntries(
  Object.values(course.cases ?? {}).map((c) => [c.id, c.title]),
);
const arenaOf = (caseId: string) => course.arenas?.[course.cases?.[caseId]?.arena ?? ""];
const RELATION = { anstrangd: "Ansträngd", stabil: "Stabil", stark: "Stark" };

/** Ett underlag är en fakta som börjar med ”Underlag:”, med titel, lodstreck och innehåll. ¶ ger ny rad. */
export function lasUnderlag(text: string): { titel: string; rader: string[] } {
  const [titel, ...rest] = text.replace(/^Underlag:\s*/, "").split("|");
  return {
    titel: titel!.trim(),
    rader: rest
      .join("|")
      .split("¶")
      .map((x) => x.trim())
      .filter(Boolean),
  };
}

/** I återblicken räcker underlagets titel. */
export const kortUnderlag = (text: string) =>
  text.startsWith("Underlag:") ? `Underlag: ${lasUnderlag(text).titel}` : text;

export function Sidebar({ game }: { game: Game }) {
  const v = view(course, game);
  // Bara det aktuella fallets kunskap. Tidigare fall finns i återblicken.
  const known = knownBy(course, game, "du", v.caseId);
  const alla = known.filter((k) => !/^(lofte|hallet|brutet):/.test(k));
  const underlag = alla.filter((k) => k.startsWith("Underlag:")).map(lasUnderlag);
  const vet = alla.filter((k) => !k.startsWith("Underlag:"));
  return (
    <aside className="side" aria-label="Läget">
      <section className="du-vet" aria-labelledby="du-vet-titel">
        <h3 id="du-vet-titel">Det du redan vet</h3>
        {vet.length > 0 ? (
          <ul className="known">
            {vet.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
        ) : (
          <p className="small">Inget mer än det som står i texten. Det du får veta samlas här.</p>
        )}
      </section>
      {underlag.length > 0 && (
        <section className="underlag" aria-labelledby="underlag-titel">
          <h3 id="underlag-titel">Underlag</h3>
          {underlag.map((u) => (
            <details key={u.titel} className="dokument" data-spar={`underlag:${u.titel}`}>
              <summary>{u.titel}</summary>
              <div className="dokument-text">
                {u.rader.map((r, i) => (
                  <p key={i}>{r}</p>
                ))}
              </div>
            </details>
          ))}
        </section>
      )}
      {v.promises.length > 0 && (
        <section className="du-lovat" aria-labelledby="lovat-titel">
          <h3 id="lovat-titel">Dina åtaganden</h3>
          <ul className="promises">
            {v.promises.map((p) => (
              <li key={p.id} className={p.overdueSoon ? "soon" : undefined}>
                <span>{p.what}</span>
                <span className="small">
                  till {p.to} · senast {p.due}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </aside>
  );
}

export function Retro({
  game,
  dispatch,
  goto,
  konto,
}: {
  game: Game;
  dispatch: (ev: EventInput) => Promise<string | null>;
  goto: (hash: string) => void;
  /** I molnläget: för "Så valde andra". */
  konto?: Konto;
}) {
  const [tagg, setTagg] = useState<string | null>(null);
  const fordelning = useFordelning(konto, game);
  const alla = retrospect(course, game);
  const critLabel = (k: string) => {
    const [s, c] = k.split(".");
    return course.skills[s ?? ""]?.criteria.find((x) => x.id === c)?.label ?? k;
  };
  const taggar = [...new Set(alla.flatMap((e) => e.feedback.map((o) => `${o.skill}.${o.crit}`)))];
  // Med en tagg vald visas bara de val som bedömts på det kriteriet.
  const entries = tagg ? alla.filter((e) => e.feedback.some((o) => `${o.skill}.${o.crit}` === tagg)) : alla;
  const cases = [...new Set(entries.map((e) => course.scenes[e.scene]?.case ?? ""))].filter(
    (c) => c !== "knut",
  );
  return (
    <section className="panel" aria-labelledby="retro-title">
      <h2 id="retro-title">Återblick</h2>
      <p className="lead">
        Vad du visste vid varje beslut, vad du gjorde och vad som följde. Bedömningen gäller valet utifrån
        läget då, inte hur det gick sedan.
      </p>
      {taggar.length > 0 && (
        <div className="taggar" role="group" aria-label="Visa val per kriterium">
          <span className="small">Visa bara:</span>
          {taggar.map((k) => (
            <button
              key={k}
              className={tagg === k ? "tagg on" : "tagg"}
              aria-pressed={tagg === k}
              onClick={() => setTagg(tagg === k ? null : k)}
            >
              {critLabel(k)}
            </button>
          ))}
          {tagg && (
            <button className="btn link" onClick={() => setTagg(null)}>
              Visa alla
            </button>
          )}
        </div>
      )}
      {(() => {
        // Kalibreringen syns här när spelaren angett säkerheten före minst tre val i de gällande försöken.
        const obs = game.state.observations.filter(
          (o) => o.attempt === (game.state.attempts[o.case] ?? 1) && typeof o.sakerhet === "number",
        );
        return obs.length >= 3 ? <Kalibrering obs={obs} /> : null;
      })()}
      {cases.length === 0 && (
        <Ruta ton="nyckel" rubrik="Här samlas dina beslut" ikon="kapitel">
          <p>
            När du har valt i ett fall ser du här vad du visste, vad du gjorde och vad som följde. Inget har
            hänt än.
          </p>
          <a className="btn primary" href="#spela">
            Börja spela
          </a>
        </Ruta>
      )}
      {cases.map((c) => (
        <div key={c} className="retro-case">
          <h3>
            {course.cases?.[c] ? <a href={`#kurs-${c}`}>{CASE_NAME[c] ?? c}</a> : (CASE_NAME[c] ?? c)}
            {arenaOf(c) && (
              <a className="arena" href={`#kurser-arena-${course.cases?.[c]?.arena ?? ""}`}>
                {arenaOf(c)!.label}
              </a>
            )}
          </h3>
          <ol className="timeline">
            {entries
              .filter((e) => course.scenes[e.scene]?.case === c)
              .map((e, i) => (
                <li key={i} className={e.ersatt ? `t-${e.kind} ersatt` : `t-${e.kind}`}>
                  <span className="t-time">
                    {e.clock}
                    {e.ersatt && <span className="ersatt-tagg">Ersatt försök</span>}
                  </span>
                  <div className="t-body">
                    <p>
                      {e.text}{" "}
                      {e.kind === "val" && (
                        <button className="btn link small" onClick={() => goto(`minne-${e.seq}`)}>
                          Öppna minnet
                        </button>
                      )}
                    </p>
                    {e.knew.length > 0 && (
                      <details>
                        <summary>Det här visste du</summary>
                        <ul>
                          {e.knew.map((k) => (
                            <li key={k}>{kortUnderlag(k)}</li>
                          ))}
                        </ul>
                      </details>
                    )}
                    {e.feedback.map((o, j) => {
                      const crit = course.skills[o.skill]?.criteria.find((x) => x.id === o.crit);
                      return (
                        <div key={j} className={`fb lv-${o.level}`}>
                          <span className={`level lv-${o.level}`}>{LEVEL[o.level]}</span>
                          <strong>
                            <Term>{crit?.label ?? o.crit}</Term>
                          </strong>{" "}
                          {vardagsfraga[`${o.skill}.${o.crit}`] && (
                            <span className="vardag">{vardagsfraga[`${o.skill}.${o.crit}`]} </span>
                          )}
                          {o.why}
                          {posterFor(`${o.skill}.${o.crit}`).length > 0 && (
                            <span className="evidens-not">
                              <span className="small">Forskningen bakom: </span>
                              {posterFor(`${o.skill}.${o.crit}`).map((id) => (
                                <EvidensLiten key={id} id={id} goto={goto} />
                              ))}
                            </span>
                          )}
                          {o.supported && (
                            <span className="small">
                              {" "}
                              <Term>Med stöd</Term>.
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </li>
              ))}
          </ol>
          <SaValdeAndra game={game} caseId={c} fordelning={fordelning} />
          <KortLista
            ids={[
              ...new Set(
                game.state.visited
                  .filter((id) => course.scenes[id]?.case === c)
                  .flatMap((id) => course.scenes[id]?.cards ?? []),
              ),
            ]}
            game={game}
            dispatch={dispatch}
            rubrik="Fördjupning till fallet"
          />
        </div>
      ))}
    </section>
  );
}

/** Färdigheterna i detalj: status, besked, matris, vardagsövningar och kriterierna. Visas i Resan. */
export function Fardigheter({
  game,
  dispatch,
}: {
  game: Game;
  dispatch: (ev: EventInput) => Promise<string | null>;
}) {
  const sums = summarize(course, game.state);
  if (game.state.observations.length === 0) return null;
  return (
    <section className="chart fardigheter" aria-labelledby="fard-titel">
      <h3 id="fard-titel">Färdigheterna i detalj</h3>
      <p className="small">
        Pilotregel: ett kriterium räknas som visat när du har visat det självständigt i två olika fall, varav
        ett prov. Gör du om ett fall räknas det senaste försöket, och ett prov räknas som prov bara första
        gången. Reglerna ska kalibreras med målgruppen.
      </p>
      {sums.map((s) => (
        <details key={s.skill.id} className="skill">
          <summary className="skill-head">
            <a className="skill-namn" href={`#kurser-fardighet-${s.skill.id}`}>
              {s.skill.label}
            </a>
            <span className={`badge st-${s.status}`}>
              {s.status === "godkand" ? "Godkänd" : s.status === "pagar" ? "Pågår" : "Otillräckligt underlag"}
            </span>
          </summary>
          <p className="small">{s.skill.goal}</p>
          <Besked game={game} skill={s.skill.id} />
          <Matris game={game} skill={s.skill.id} />
          <Vardag game={game} skillId={s.skill.id} dispatch={dispatch} />
          <div className="tabell-wrap">
            <table className="crits">
              <thead>
                <tr>
                  <th scope="col">Kriterium</th>
                  <th scope="col">Senaste fallet</th>
                  <th scope="col">Självständigt visat</th>
                </tr>
              </thead>
              <tbody>
                {s.crits.map((c) => (
                  <tr key={c.crit.id}>
                    <th scope="row">
                      {c.crit.label}
                      <span className="small">{c.crit.lookFor}</span>
                    </th>
                    <td>
                      <span className={`level lv-${c.status}`}>{LEVEL[c.status]}</span>
                      {c.supported && <span className="small"> med stöd</span>}
                    </td>
                    <td>
                      {c.cases.length >= s.skill.requiredCases
                        ? `Krav uppfyllt · visat i ${c.cases.length} fall`
                        : `${c.cases.length} av ${s.skill.requiredCases} fall`}
                      {c.cases.length > 0 && (
                        <span className="small">{c.cases.map((x) => CASE_NAME[x] ?? x).join(", ")}</span>
                      )}
                      <span className="small">{c.provShown ? "Visat i prov" : "Inte i prov än"}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      ))}
    </section>
  );
}

/** Interna intyg för godkända färdigheter. */
export function Intyg({ game }: { game: Game }) {
  const certs = certificates(course, game.state);
  if (certs.length === 0) return null;
  return (
    <>
      {certs.map((c) => (
        <div key={c.skill} className="cert">
          <h3>Internt intyg: {c.label}</h3>
          <p>{c.goal}</p>
          <ul>
            {c.criteria.map((k) => (
              <li key={k.id}>
                {k.label}: visat i {k.cases.map((x) => CASE_NAME[x] ?? x).join(" och ")}
              </li>
            ))}
          </ul>
          <p className="small">
            Prövningsform: övning och självständigt prov i webbformat. Innehåll {c.version}, regler {c.rules}.
            Intyget gäller utbildning och utveckling, inte urval eller personalbeslut.
          </p>
        </div>
      ))}
    </>
  );
}

/** Tips för de kriterier som ännu inte är uppfyllda: en övning i verkliga livet och något att läsa. */
function Vardag({
  game,
  skillId,
  dispatch,
}: {
  game: Game;
  skillId: string;
  dispatch: (ev: EventInput) => Promise<string | null>;
}) {
  const sum = summarize(course, game.state).find((x) => x.skill.id === skillId);
  if (!sum || sum.status === "godkand") return null;
  const svaga = sum.crits.filter((c) => c.cases.length < sum.skill.requiredCases).slice(0, 2);
  const t = svaga.map((c) => ({ c, t: tips[`${skillId}.${c.crit.id}`] })).filter((x) => x.t);
  if (t.length === 0) return null;
  return (
    <details className="vardag">
      <summary>Prova i vardagen</summary>
      <ul>
        {t.map(({ c, t }) => (
          <li key={c.crit.id}>
            <strong>
              <Term>{c.crit.label}</Term>:
            </strong>{" "}
            {t!.vardag}
          </li>
        ))}
      </ul>
      <KortLista
        ids={[...new Set(t.flatMap((x) => x.t!.kort))]}
        game={game}
        dispatch={dispatch}
        rubrik="Läs mer"
      />
    </details>
  );
}

const KORT_LAGE: Record<Level, string> = { visat: "V", delvis: "D", ej: "E" };

/**
 * Utvecklingsmatrisen: kriterier som rader, försök i tidsordning som kolumner. Färgen visar läget, och texten
 * i cellen gör det läsbart utan färg. Muspekaren (och skärmläsaren) får fall, försök och prövningsform.
 */
function Matris({ game, skill }: { game: Game; skill: string }) {
  const punkter = utveckling(course, game.state).filter((p) => p.skill === skill);
  if (punkter.length === 0) return null;
  const kolumner: { case: string; attempt: number }[] = [];
  for (const p of punkter)
    if (!kolumner.some((k) => k.case === p.case && k.attempt === p.attempt))
      kolumner.push({ case: p.case, attempt: p.attempt });
  const crits = course.skills[skill]?.criteria ?? [];
  return (
    <details className="matris" open={kolumner.length > 1}>
      <summary>Din utveckling ({kolumner.length} försök)</summary>
      <div className="matris-scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">Kriterium</th>
              {kolumner.map((k, i) => (
                <th key={i} scope="col" title={`${CASE_NAME[k.case] ?? k.case}, försök ${k.attempt}`}>
                  {k.case}
                  {k.attempt > 1 && <sup>{k.attempt}</sup>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {crits.map((c) => (
              <tr key={c.id}>
                <th scope="row">
                  <Term>{c.label}</Term>
                </th>
                {kolumner.map((k, i) => {
                  const p = punkter.find(
                    (x) => x.crit === c.id && x.case === k.case && x.attempt === k.attempt,
                  );
                  if (!p) return <td key={i} className="tom" aria-label="Inget underlag" />;
                  const text = `${CASE_NAME[k.case] ?? k.case}, försök ${k.attempt}: ${LEVEL[p.level].toLowerCase()}${p.supported ? ", med stöd" : ""}${p.mode === "prov" && k.attempt === 1 ? ", prov" : ""}`;
                  return (
                    <td key={i} className={`lv-${p.level}${p.supported ? " stod" : ""}`} title={text}>
                      <span aria-hidden="true">{KORT_LAGE[p.level]}</span>
                      <span className="sr-only">{text}</span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small">
        V visat, D delvis, E ännu ej. Streckad ram: med stöd. Håll muspekaren över en ruta för fall och
        försök.
      </p>
    </details>
  );
}

/** Det spelaren valt att pröva i verkligheten i sitt efterarbete. */
export function Atagaden({ game }: { game: Game }) {
  const rader = Object.entries(game.state.efterarbete ?? {}).filter(([, e]) => e.prova && tips[e.prova]);
  if (rader.length === 0) return null;
  return (
    <div className="skill">
      <h3>Att pröva i vardagen</h3>
      <ul>
        {rader.map(([c, e]) => (
          <li key={c}>
            {tips[e.prova!]!.vardag}{" "}
            <span className="small">
              (efter <a href={`#kurs-${c}`}>{CASE_NAME[c] ?? c}</a>)
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Diplom({ game }: { game: Game }) {
  const ds = diplomas(course, game.state);
  if (ds.length === 0) return null;
  return (
    <div className="skill">
      <h3>
        <a href="#diplom">Diplom</a>
      </h3>
      <p className="small">
        Ett diplom gäller en kategori på ett steg. Det kräver att färdigheterna är godkända och visade i flera
        arenor, eftersom det intygar att förmågan går att föra över. Familj, nära relationer och
        självledarskap är övningsarenor och räknas inte.
      </p>
      <ul className="diplom">
        {ds.map((d) => (
          <li key={d.diploma.id} className={`dipl-${d.status}`}>
            <a href={`#diplom-${d.diploma.id}`}>
              <strong>{d.diploma.label}</strong>
            </a>{" "}
            <span className={`badge st-${d.status === "klart" ? "godkand" : "pagar"}`}>
              {d.status === "klart"
                ? "Klart"
                : (d.diploma.pending?.length ?? 0) > 0
                  ? "Kan ännu inte slutföras i piloten"
                  : "Pågår"}
            </span>
            <p className="small grund">
              {d.status === "klart"
                ? `Grundas på: godkända färdigheter, visade i uppgifter i ${d.arenas.length} simulerade sammanhang (${d.arenas.map((a) => course.arenas?.[a]?.label ?? a).join(", ")}), med minst ett prov per kriterium.`
                : "Kräver godkända färdigheter i alla kategorins nivåer på steget, visade i flera simulerade sammanhang."}{" "}
              Ett internt intyg från en simulering. Det säger inget om hur du agerar i din arbetsvardag; det
              kräver uppföljning där.
            </p>
            {d.saknas.length > 0 && (
              <ul className="small">
                {d.saknas.map((s) => (
                  <li key={s}>
                    {s.replace(/: inget innehåll ännu\./, ": spelet saknar ännu uppgifter för den nivån.")}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Relationer({ game }: { game: Game }) {
  const rs = relations(course, game.state);
  const quests = openQuests(course, game.state);
  if (rs.length === 0) return null;
  return (
    <div className="skill">
      <h3>Relationer</h3>
      <p className="small">
        Hur dina handlingar har påverkat förtroendet. Det bedöms inte, men en ansträngd relation kan öppna ett
        sidouppdrag vid knutpunkten.
      </p>
      <ul className="relationer">
        {rs.map((r) => (
          <li key={r.who} className={`rel-${r.label}`}>
            {r.name}: <strong>{RELATION[r.label]}</strong>
            {quests.some((q) => q.who === r.who) && <span className="small"> · sidouppdrag finns</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export const MEDALJSLAG: [string, string][] = [
  ["utforskande", "Att pröva nya arenor och sammanhang."],
  ["fordjupning", "Att läsa vad forskningen säger bakom valen."],
  ["relation", "Att ta tag i relationer, både för att laga och för att bygga i förväg."],
  ["reflektion", "Att stanna upp och skriva vad du lärde dig."],
  ["uthallighet", "Att komma tillbaka och öva vidare."],
];

export const MEDALJNAMN: Record<string, string> = {
  utforskande: "Utforskande",
  fordjupning: "Fördjupning",
  relation: "Relationer",
  reflektion: "Reflektion",
  uthallighet: "Uthållighet",
};

const MEDALJFORM: Record<string, { fa: string; d: string }> = {
  utforskande: { fa: "#2f6f62", d: "M16 4 L28 16 L16 28 L4 16 Z" },
  fordjupning: { fa: "#3c5a8a", d: "M16 3 A13 13 0 1 0 16.1 3 M16 9 L16 23 M10 16 L22 16" },
  relation: {
    fa: "#8a3a2b",
    d: "M16 27 C6 20 3 13 8 8 C11 5 15 6 16 10 C17 6 21 5 24 8 C29 13 26 20 16 27 Z",
  },
  reflektion: { fa: "#6b4e8f", d: "M6 26 L6 8 L26 8 L26 26 Z M10 13 L22 13 M10 18 L22 18 M10 23 L18 23" },
  uthallighet: {
    fa: "#8a5a12",
    d: "M16 3 L19.5 12 L29 12 L21.5 18 L24.5 28 L16 22 L7.5 28 L10.5 18 L3 12 L12.5 12 Z",
  },
};

/** En medaljs märke: formen visar slaget, färgen om den är tagen. Dekorativt. */
export function MedaljMarke({ kind, tagen }: { kind: string; tagen: boolean }) {
  const f = MEDALJFORM[kind] ?? MEDALJFORM.utforskande!;
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      className="medalj-marke"
    >
      <path
        d={f.d}
        fill={tagen ? f.fa : "none"}
        fillOpacity={tagen ? 0.18 : 0}
        stroke={tagen ? f.fa : "currentColor"}
        strokeWidth={1.8}
        strokeLinejoin="round"
        opacity={tagen ? 1 : 0.4}
      />
    </svg>
  );
}

export function Medaljer({ game }: { game: Game }) {
  const ms = medals(course, game.state);
  return (
    <div className="skill">
      <h3>Medaljer</h3>
      <p className="small">
        Medaljer visar vad du har gjort, aldrig hur det gick. De räknas inte mot diplom.
      </p>
      <p className="small">
        {ms.length} av {(course.medals ?? []).length} medaljer tagna.
      </p>
      {MEDALJSLAG.map(([kind, text]) => {
        const alla = (course.medals ?? []).filter((m) => m.kind === kind);
        if (alla.length === 0) return null;
        const tagna = alla.filter((m) => ms.some((x) => x.id === m.id)).length;
        return (
          <section key={kind} className="medalj-grupp" aria-labelledby={`medalj-${kind}`}>
            <h4 id={`medalj-${kind}`}>
              {MEDALJNAMN[kind] ?? kind}{" "}
              <span className="small">
                · {tagna} av {alla.length}
              </span>
            </h4>
            <p className="small">{text}</p>
            <ul className="medaljskap">
              {alla.map((m) => {
                const tagen = ms.find((x) => x.id === m.id);
                return (
                  <li key={m.id} className={tagen ? "tagen" : "ej-tagen"}>
                    <MedaljMarke kind={m.kind} tagen={Boolean(tagen)} />
                    <span>
                      <a href={`#medalj-${m.id}`}>
                        <strong>{m.label}</strong>
                      </a>
                      {tagen && <span className="small">{tagen.text}</span>}
                    </span>
                    <span className="sr-only">{tagen ? "Tagen." : "Inte tagen än."}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

export function About({ mode }: { mode: "lokal" | "moln" }) {
  const antal = Object.keys(course.skills).length;
  return (
    <section className="panel" aria-labelledby="about-title">
      <h2 id="about-title">Om spelet</h2>
      <p className="lead">
        Ledarskapslyftet är ett spel om vardagsledarskap: att leda med eller utan chefsmandat, i det som
        händer mellan människor på jobbet, i föreningen och i laget. Du väljer i fall som liknar verkligheten,
        och bedömningen gäller vad du visste när du valde, inte hur det gick.
      </p>
      <Ruta ton="nyckel" rubrik={`Fem kategorier, fyra steg, ${antal} färdigheter`} ikon="karta">
        <p>
          Kompetensmodellen har sexton nivåer i fyra steg. De tidiga stegen tränar grunden, som behövs på alla
          nivåer. De senare tränar svåra avvägningar där flera val går att försvara.
        </p>
        <ul className="om-kategorier">
          {kategorier.map((k) => (
            <li key={k.id}>
              <KategoriMarke id={k.id} />
              <span className="small">{k.fraga}</span>
            </li>
          ))}
        </ul>
        <p className="marken">
          {(["A", "B", "C", "D"] as const).map((x) => (
            <StegMarke key={x} steg={x} />
          ))}
        </p>
        <a className="btn primary" href="#utveckling">
          Se din resa
        </a>
      </Ruta>
      <Ruta ton="info" rubrik="Dina uppgifter">
        <p>
          {mode === "lokal"
            ? "Omgången sparas bara i den här webbläsaren. Ingenting skickas någonstans."
            : "Du spelar som gäst med ett anonymt id, eller med e-post om du sparat din profil. Dina val och frivilliga fritextsvar sparas i en databas i EU. Fritextsvar kan läsas av två bedömare utan att de ser vem du är. Ditt första val i varje scen räknas utan namn in i ”Så valde andra”, som bara visar antal och bara när minst fem har valt. Pilotens forskargrupp ser dina val och tider för att förbättra spelet, och om du samtyckt även vilka vyer du öppnar och vad du klickar på. Du kan ta tillbaka samtycket och radera allt när som helst i Ex libris."}{" "}
          <strong>Skriv inga verkliga namn eller personuppgifter i fritextsvaren.</strong>
        </p>
      </Ruta>
      <Fall rubrik={`Evidenskorten (${evidence.length})`} ikon="lar">
        <p className="small">
          Vad källan stödjer, vad som är manusantagande och hur det används. Numren hänvisar till
          forskningsregistret.
        </p>
        <div className="cards">
          {evidence.map((e) => (
            <article key={e.id} className="ecard">
              <h4>
                {e.id} · {e.sources}
              </h4>
              <p>{e.claim}</p>
              <p className="small">
                <strong>Avgränsning.</strong> {e.limits}
              </p>
              <p className="small">
                <strong>I spelet.</strong> {e.design}
              </p>
              <p className="small">
                Register {e.register.join(", ")} · {e.crits.join(", ")}
              </p>
            </article>
          ))}
        </div>
      </Fall>
      <Relaterat
        lankar={[
          { href: "#evidens", text: "Evidensbanken", sma: "forskningen bakom", ikon: "lar" },
          { href: "#kurser", text: "Kurser och fall", sma: "allt som går att spela", ikon: "ovning" },
          { href: "#verksamheter", text: "Verksamheterna", sma: "välj din ingång", ikon: "karta" },
          { href: "#begrepp", text: "Begreppen", sma: "orden spelet använder", ikon: "info" },
          { href: "#diplom", text: "Diplomen", ikon: "prov" },
        ]}
      />
    </section>
  );
}

/** Ett begripligt besked per färdighet: godkänd, nästa steg eller varför underlaget inte räcker. */
export function Besked({ game, skill, kort }: { game: Game; skill?: string; kort?: boolean }) {
  const lista = forklara(course, game.state).filter((f) => !skill || f.skill === skill);
  return (
    <>
      {lista.map((f) => (
        <div key={f.skill} className={`besked st-${f.status}`}>
          {!skill && <strong>{f.label}. </strong>}
          {/* Vid knutpunkten står nästa steg redan i förslagen nedanför. */}
          {kort && f.nasta ? "Det här saknas för ett intyg:" : f.besked}
          {f.saknas.length > 0 && (
            <ul>
              {f.saknas.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </>
  );
}

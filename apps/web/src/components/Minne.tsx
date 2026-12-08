import { minne, type EventInput, type Game, type GameEvent } from "@ledarskapsspelet/engine";
import { course, evidence } from "@ledarskapsspelet/content";
import { KortLista } from "./Kort.tsx";
import { LEVEL } from "./Panels.tsx";
import { Term } from "./Term.tsx";

/**
 * Ett minne: scenen som den såg ut före valet, valet, vad du visste, bedömningen, vad det ledde till och
 * fördjupning. Därifrån går det att gå till föregående och nästa val och till relaterade minnen.
 */
export function MinneVy({
  game,
  events,
  seq,
  goto,
  dispatch,
}: {
  game: Game;
  events: GameEvent[];
  seq: number;
  goto: (hash: string) => void;
  dispatch: (ev: EventInput) => Promise<string | null>;
}) {
  const m = minne(course, events, seq);
  const val = game.state.log.filter((l) => l.kind === "val").map((l) => l.seq);
  const i = val.indexOf(seq);
  if (!m)
    return (
      <section className="panel">
        <h2>Minnet finns inte</h2>
        <button className="btn ghost" onClick={() => goto("aterblick")}>
          Till återblicken
        </button>
      </section>
    );
  const caseId = m.fore.caseId;
  const arena = course.arenas?.[course.cases?.[caseId]?.arena ?? ""];
  const crits = [...new Set(m.bedomning.map((o) => `${o.skill}.${o.crit}`))];
  // Relaterat: andra val som bedömts på samma kriterium.
  const relaterade = [
    ...new Set(
      game.state.observations
        .filter((o) => o.seq !== seq && crits.includes(`${o.skill}.${o.crit}`))
        .map((o) => o.seq),
    ),
  ].slice(0, 6);
  const evidens = evidence.filter((e) => e.crits.some((c) => crits.includes(c)));

  return (
    <article className="panel minne" aria-labelledby="minne-title">
      <nav className="minne-nav" aria-label="Minnen">
        <button className="btn link" onClick={() => goto("aterblick")}>
          ← Återblicken
        </button>
        <span>
          <button className="btn ghost" disabled={i <= 0} onClick={() => goto(`minne-${val[i - 1]}`)}>
            Föregående val
          </button>{" "}
          <button
            className="btn ghost"
            disabled={i < 0 || i >= val.length - 1}
            onClick={() => goto(`minne-${val[i + 1]}`)}
          >
            Nästa val
          </button>
        </span>
      </nav>

      <p className="small">
        {course.cases?.[caseId]?.title ?? caseId}
        {arena && <span className="arena">{arena.label}</span>}
        {m.fore.attempt > 1 && <span className="arena">Försök {m.fore.attempt}</span>} · {m.fore.clock} ·{" "}
        <Term>{m.fore.mode === "prov" ? "Prov" : "Övning"}</Term>
      </p>
      <h2 id="minne-title">{m.fore.title}</h2>

      <div className="story minne-story">
        {m.fore.paragraphs.map((p, k) =>
          p.who ? (
            <p key={k} className="line">
              <span className="who">{p.name}</span>
              {p.text}
            </p>
          ) : (
            <p key={k} className={p.kind ? `para ${p.kind}` : "para"}>
              {p.text}
            </p>
          ),
        )}
      </div>

      <section className="minne-del">
        <h3>Det här gjorde du</h3>
        <p className="minne-val">{m.val}</p>
        {m.visste.length > 0 && (
          <details>
            <summary>Det här visste du ({m.visste.length})</summary>
            <ul>
              {m.visste.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
          </details>
        )}
      </section>

      {m.bedomning.length > 0 && (
        <section className="minne-del">
          <h3>Så bedömdes valet</h3>
          {m.bedomning.map((o, k) => {
            const crit = course.skills[o.skill]?.criteria.find((x) => x.id === o.crit);
            return (
              <div key={k} className={`fb lv-${o.level}`}>
                <span className={`level lv-${o.level}`}>{LEVEL[o.level]}</span>{" "}
                <strong>
                  <Term>{crit?.label ?? o.crit}</Term>
                </strong>{" "}
                {o.why}
                {o.supported && (
                  <span className="small">
                    {" "}
                    <Term>Med stöd</Term>.
                  </span>
                )}
              </div>
            );
          })}
        </section>
      )}

      <section className="minne-del">
        <h3>Det ledde till</h3>
        <p>
          <strong>{m.efter.title}</strong>
          {m.efter.perspective && <span className="small"> (ur {m.efter.perspective}s perspektiv)</span>}
        </p>
        {m.efter.paragraphs.slice(0, 2).map((p, k) => (
          <p key={k} className="small">
            {p.name ? `${p.name}: ` : ""}
            {p.text}
          </p>
        ))}
      </section>

      {evidens.length > 0 && (
        <section className="minne-del">
          <h3>Vad forskningen säger</h3>
          {evidens.map((e) => (
            <div key={e.id} className="evidens">
              <p>{e.claim}</p>
              <p className="small">
                Begränsning: {e.limits} Källor: {e.sources}
              </p>
            </div>
          ))}
        </section>
      )}

      <KortLista ids={m.kort} game={game} dispatch={dispatch} />

      {relaterade.length > 0 && (
        <section className="minne-del">
          <h3>Relaterade val</h3>
          <ul className="relaterat">
            {relaterade.map((r) => {
              const l = game.state.log.find((x) => x.seq === r && x.kind === "val");
              const c = course.scenes[l?.scene ?? ""]?.case ?? "";
              return (
                <li key={r}>
                  <button className="btn link" onClick={() => goto(`minne-${r}`)}>
                    {l?.text ?? `Val ${r}`}
                  </button>{" "}
                  <span className="small">{course.cases?.[c]?.title ?? c}</span>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </article>
  );
}

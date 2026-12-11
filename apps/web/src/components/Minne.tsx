import { minne, type EventInput, type Game, type GameEvent } from "@ledarskapsspelet/engine";
import { perspektivRubrik } from "../lib/genitiv.ts";
import { course, evidence } from "@ledarskapsspelet/content";
import { KortLista } from "./Kort.tsx";
import { LEVEL } from "./Panels.tsx";
import { Term } from "./Term.tsx";
import { Portratt } from "./Bild.tsx";
import { Fall, Ikon, Ruta } from "./Design.tsx";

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

  const berattelse = (ps: typeof m.fore.paragraphs) =>
    ps.map((p, k) =>
      p.who ? (
        <div key={k} className="line">
          <span className="who">
            <Portratt id={p.who} namn={p.name ?? ""} storlek={30} />
            <span className="who-namn">{p.name}</span>
          </span>
          <p className="said">{p.text}</p>
        </div>
      ) : (
        <p key={k} className={p.kind === "tanke" || p.kind === "notis" ? p.kind : "narr"}>
          {p.text}
        </p>
      ),
    );
  const andra = [...m.fore.choices.map((c) => c.label), ...m.fore.compose.map((c) => c.label)].filter(
    (l) => l !== m.val && !/^(Tillbaka|Vidare|Pausa|Hoppa)/.test(l),
  );

  return (
    <article className="rum minne" aria-labelledby="minne-title">
      <nav className="minne-nav" aria-label="Minnen">
        <p className="kicker">
          <a href="#aterblick">Återblicken</a> · val {i + 1} av {val.length}
        </p>
        <span className="row">
          <button className="btn ghost small" disabled={i <= 0} onClick={() => goto(`minne-${val[i - 1]}`)}>
            ‹ Föregående
          </button>
          <button
            className="btn ghost small"
            disabled={i < 0 || i >= val.length - 1}
            onClick={() => goto(`minne-${val[i + 1]}`)}
          >
            Nästa ›
          </button>
        </span>
      </nav>

      <p className="marken">
        <span className="typ-marke">
          <Ikon namn={m.fore.mode === "prov" ? "prov" : "ovning"} storlek={16} />{" "}
          <Term>{m.fore.mode === "prov" ? "Prov" : "Övning"}</Term>
        </span>
        <span className="small">{course.cases?.[caseId]?.title ?? caseId}</span>
        {arena && <span className="arena">{arena.label}</span>}
        {m.fore.attempt > 1 && <span className="arena">Försök {m.fore.attempt}</span>}
        <span className="small">{m.fore.clock}</span>
      </p>
      <h2 id="minne-title">{m.fore.title}</h2>

      <Ruta ton="nyckel" rubrik="Det här valde du" ikon="nyckel">
        <p className="minne-val">{m.val}</p>
        {m.bedomning.length > 0 ? (
          <ul className="minne-bedomning">
            {m.bedomning.map((o, k) => {
              const crit = course.skills[o.skill]?.criteria.find((x) => x.id === o.crit);
              return (
                <li key={k} className={`fb lv-${o.level}`}>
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
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="small">Valet bedömdes inte. Det förde berättelsen vidare.</p>
        )}
        {m.visste.length > 0 && (
          <details className="minne-visste">
            <summary>Det här visste du när du valde ({m.visste.length})</summary>
            <ul>
              {m.visste.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
          </details>
        )}
      </Ruta>

      {andra.length > 0 && (
        <Fall rubrik={`De andra vägarna du kunde ta (${andra.length})`} ikon="karta">
          <ul className="minne-andra">
            {andra.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
          <p className="small">Vill du pröva en annan väg kan du göra om fallet från Återblicken.</p>
        </Fall>
      )}

      <Fall rubrik="Scenen före valet" ikon="lar" oppen>
        <div className="story minne-story">{berattelse(m.fore.paragraphs)}</div>
      </Fall>

      <Fall rubrik={`Det ledde till: ${m.efter.title}`} ikon="pil">
        {m.efter.perspective && <p className="small">{perspektivRubrik(m.efter.perspective)}.</p>}
        <div className="story minne-story">{berattelse(m.efter.paragraphs.slice(0, 4))}</div>
      </Fall>

      {evidens.length > 0 && (
        <Ruta ton="lar" rubrik="Vad forskningen säger" ikon="lar">
          {evidens.map((e) => (
            <div key={e.id} className="evidens">
              <p>{e.claim}</p>
              <p className="small">
                Begränsning: {e.limits} <a href={`#evidens-${e.id}`}>Läs mer om {e.id}</a>
              </p>
            </div>
          ))}
        </Ruta>
      )}

      <KortLista ids={m.kort} game={game} dispatch={dispatch} />

      {relaterade.length > 0 && (
        <section className="minne-del">
          <h3>Andra val på samma kriterium</h3>
          <ul className="minne-relaterade">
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

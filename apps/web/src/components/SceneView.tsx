import { useEffect, useRef, useState } from "react";
import { bidrag, preview, summarize, view, type EventInput, type Game } from "@ledarskapsspelet/engine";
import { course, tips } from "@ledarskapsspelet/content";
import { Composer } from "./Composer.tsx";
import { Besked } from "./Panels.tsx";
import { KortLista } from "./Kort.tsx";
import { Term } from "./Term.tsx";

interface Props {
  game: Game;
  busy: boolean;
  dispatch: (ev: EventInput) => Promise<string | null>;
  onRetro: () => void;
  onProfile: () => void;
}

function minutes(m?: number): string | null {
  if (!m) return null;
  return m >= 60 ? `${Math.round(m / 60)} tim` : `${m} min`;
}

export function SceneView({ game, busy, dispatch, onRetro, onProfile }: Props) {
  const v = view(course, game);
  const heading = useRef<HTMLHeadingElement>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [reflection, setReflection] = useState("");
  const [error, setError] = useState<string | null>(null);

  const story = useRef<HTMLDivElement>(null);
  const seen = useRef<{ scene: string; count: number }>({ scene: "", count: 0 });

  // Ny scen: fokus till rubriken. Samma scen med nya stycken (svaret på en följdfråga): fokus till det första nya
  // stycket, så att läsaren fortsätter där hen var i stället för att hamna överst.
  useEffect(() => {
    setOpen(null);
    setReflection("");
    setError(null);
    const prev = seen.current;
    const count = v.paragraphs.length;
    if (prev.scene === v.sceneId && count > prev.count) {
      const el = story.current?.children.item(prev.count) as HTMLElement | null;
      el?.focus();
      el?.scrollIntoView?.({ block: "center" });
    } else {
      heading.current?.focus();
    }
    seen.current = { scene: v.sceneId, count };
  }, [v.sceneId, v.seq, v.paragraphs.length]);

  const send = async (ev: EventInput) => {
    const withReflection =
      ev.kind === "choose" && v.reflect && reflection.trim() ? { ...ev, reflection: reflection.trim() } : ev;
    const e = await dispatch(withReflection as EventInput);
    setError(e);
  };

  const huvud = v.choices.filter((c) => !/^(sq|om|hoppa|ateruppta)-/.test(c.id));
  const uppskjutna = v.choices.filter((c) => c.id.startsWith("ateruppta-"));
  const renderVal = (c: (typeof v.choices)[number], rek: boolean) => (
    <li key={c.id} className={v.knot ? (rek ? "med-hoppa rekommenderad" : "med-hoppa") : undefined}>
      {rek && <p className="rek-etikett">Rekommenderat nästa steg</p>}
      <button
        className={rek ? "choice primar" : "choice"}
        disabled={busy}
        onClick={() => send({ kind: "choose", choice: c.id })}
      >
        <span className="choice-label">{c.label}</span>
        {c.detail && <span className="choice-detail">{c.detail}</span>}
        {v.knot && <Smakprov offerId={c.id} game={game} />}
        {minutes(c.minutes) && <span className="choice-time">{minutes(c.minutes)}</span>}
      </button>
      {v.choices.some((x) => x.id === `hoppa-${c.id}`) && (
        <button
          aria-label={`Hoppa över: ${c.label}`}
          className="btn link small hoppa"
          disabled={busy}
          onClick={() => send({ kind: "choose", choice: `hoppa-${c.id}` })}
        >
          Hoppa över
        </button>
      )}
    </li>
  );

  return (
    <article className="scene" aria-labelledby="scene-title">
      <header className="scene-head">
        <div className="scene-meta">
          <span className="clock">{v.clock}</span>
          <span className={`badge mode-${v.mode === "prov" && v.attempt > 1 ? "ovning" : v.mode}`}>
            {v.mode === "prov" ? (v.attempt > 1 ? "Omspel · övning" : "Prov") : "Övning"}
          </span>
          {v.svarighet !== "normal" && course.cases?.[v.caseId]?.anpassad && (
            <span className={`badge svar-${v.svarighet}`} title={v.svarighetText}>
              <Term>{v.svarighet === "stod" ? "Stöd" : "Utmaning"}</Term>
            </span>
          )}
          {course.cases?.[v.caseId]?.typ === "delat" && (
            <span className="badge delat">
              <Term>Delat problem</Term>
            </span>
          )}
          {v.attempt > 1 && <span className="badge attempt">Försök {v.attempt}</span>}
        </div>
        {course.cases?.[v.caseId]?.uppdrag && <p className="uppdrag">{course.cases[v.caseId]!.uppdrag}</p>}
        {!v.knot && !v.finished && (
          <a
            className="ga-till-valen"
            href="#valen"
            onClick={(e) => {
              e.preventDefault();
              const h = document.getElementById("valen");
              h?.scrollIntoView({ block: "start" });
              h?.focus();
            }}
          >
            Gå till valen ↓
          </a>
        )}
        {v.perspective && (
          <p className="perspektiv">
            Ur {v.perspective}s perspektiv. Den här scenen visar en följd av dina val och bedöms inte.
          </p>
        )}
        <h2 id="scene-title" ref={heading} tabIndex={-1}>
          {v.title}
        </h2>
      </header>

      <div className="story" aria-live="polite" ref={story}>
        {v.paragraphs.map((p, i) =>
          p.who ? (
            <p key={i} className="line" tabIndex={-1}>
              <span className="who">{p.name}</span>
              <span className="said">{p.text}</span>
            </p>
          ) : p.kind === "notis" ? (
            <p key={i} className="notis" tabIndex={-1}>
              {p.text}
            </p>
          ) : p.kind === "tanke" ? (
            <p key={i} className="tanke" tabIndex={-1}>
              {p.text}
            </p>
          ) : (
            <p key={i} className="narr" tabIndex={-1}>
              {p.text}
            </p>
          ),
        )}
      </div>

      {v.hint && (
        <aside className="hint" aria-label="Ledtråd">
          <strong>Ledtråd.</strong> {v.hint}
          <span className="small"> Att du tog ledtråden registreras som stöd i bedömningen.</span>
        </aside>
      )}

      {v.knot && <SenasteFallet game={game} dispatch={dispatch} />}
      {v.knot && (
        <div className="knot-status">
          <Besked game={game} kort />
        </div>
      )}
      {/* Teorin kommer efter valen: kort visas i scenen bara där inget bedöms. Övriga finns i återblicken. */}
      {(v.knot || v.finished) && (
        <KortLista ids={course.scenes[v.sceneId]?.cards ?? []} game={game} dispatch={dispatch} />
      )}
      {v.knot && (
        <div className="knot-links">
          <button className="btn ghost" onClick={onRetro}>
            Öppna återblicken
          </button>
          <button className="btn ghost" onClick={onProfile}>
            Se din profil
          </button>
        </div>
      )}

      {!v.finished && (
        <section className="actions" aria-label={v.knot ? "Nästa steg" : "Vad gör du?"}>
          <h3 className="actions-title" id="valen" tabIndex={-1}>
            {v.knot ? "Förslag på nästa steg" : "Vad gör du?"}
          </h3>

          {v.reflect && (
            <label className="reflect">
              <span>
                {v.reflect}{" "}
                <span className="small">
                  Frivilligt. Svaret sparas för bedömare. Skriv inga verkliga namn.
                </span>
              </span>
              <textarea
                value={reflection}
                maxLength={2000}
                rows={2}
                onChange={(e) => setReflection(e.target.value)}
              />
            </label>
          )}

          {v.knot && <HoppNotis game={game} busy={busy} send={send} choices={v.choices} />}
          {v.knot && huvud.length > 0 && <ul className="choices knot">{renderVal(huvud[0]!, true)}</ul>}
          {v.knot && huvud.length > 1 && (
            <details className="andra-vagar">
              <summary>Andra vägar ({huvud.length - 1})</summary>
              <ul className="choices knot">{huvud.slice(1).map((c) => renderVal(c, false))}</ul>
            </details>
          )}
          {v.knot && uppskjutna.length > 0 && (
            <details className="andra-vagar">
              <summary>Uppskjutna uppgifter ({uppskjutna.length})</summary>
              <ul className="uppskjutna">
                {uppskjutna.map((c) => (
                  <li key={c.id}>
                    {c.label.replace(/^Ta tillbaka: /, "")}{" "}
                    <button
                      className="btn link small"
                      disabled={busy}
                      aria-label={c.label}
                      onClick={() => send({ kind: "choose", choice: c.id })}
                    >
                      Ta tillbaka
                    </button>
                  </li>
                ))}
              </ul>
            </details>
          )}
          <ul className={v.knot ? "choices knot" : "choices"}>
            {!v.knot && huvud.map((c) => renderVal(c, false))}
            {v.compose.map((c) => (
              <li key={c.id}>
                {open === c.id ? (
                  <Composer
                    compose={c}
                    busy={busy}
                    preview={(picks) => preview(course, game, c.id, picks)}
                    onCancel={() => setOpen(null)}
                    onSend={(picks) => send({ kind: "choose", choice: c.id, picks })}
                  />
                ) : (
                  <button className="choice compose" disabled={busy} onClick={() => setOpen(c.id)}>
                    <span className="choice-label">{c.label} …</span>
                    {c.detail && <span className="choice-detail">{c.detail}</span>}
                    {minutes(c.minutes) && <span className="choice-time">{minutes(c.minutes)}</span>}
                  </button>
                )}
              </li>
            ))}
          </ul>

          {v.knot && v.choices.some((c) => c.id.startsWith("sq-")) && (
            <>
              <h3 className="actions-title">Sidouppdrag</h3>
              <p className="small">
                Frivilliga. De handlar om en relation och påverkar inte vilka förslag du får ovanför.
              </p>
              <ul className="choices knot side">
                {v.choices
                  .filter((c) => c.id.startsWith("sq-"))
                  .map((c) => (
                    <li key={c.id}>
                      <button
                        className="choice"
                        disabled={busy}
                        onClick={() => send({ kind: "choose", choice: c.id })}
                      >
                        <span className="choice-label">{c.label.replace(/^Sidouppdrag: /, "")}</span>
                        {c.detail && <span className="choice-detail">{c.detail}</span>}
                      </button>
                    </li>
                  ))}
              </ul>
            </>
          )}

          {v.knot && v.choices.some((c) => c.id.startsWith("om-")) && (
            <details className="omtag">
              <summary>Gör om ett fall</summary>
              <p className="small">
                Alla fall går att göra om hur många gånger som helst. Det senaste försöket räknas, och
                profilen visar hur du utvecklats. Ett prov räknas som prov bara första gången.
              </p>
              <ul className="choices knot side">
                {v.choices
                  .filter((c) => c.id.startsWith("om-"))
                  .map((c) => (
                    <li key={c.id}>
                      <button
                        className="choice"
                        disabled={busy}
                        onClick={() => send({ kind: "choose", choice: c.id })}
                      >
                        <span className="choice-label">{c.label.replace(/^Gör om: /, "")}</span>
                        {c.detail && <span className="choice-detail">{c.detail}</span>}
                      </button>
                    </li>
                  ))}
              </ul>
            </details>
          )}

          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}

          {(v.hintAvailable || v.canUndo) && (
            <div className="support">
              {v.hintAvailable && !v.hint && (
                <button className="btn link" disabled={busy} onClick={() => send({ kind: "hint" })}>
                  Visa ledtråd
                </button>
              )}
              {v.canUndo && (
                <button className="btn link" disabled={busy} onClick={() => send({ kind: "undo" })}>
                  Gör om förra valet
                </button>
              )}
              <span className="small">Övningsläge: ledtrådar och omval registreras som stöd.</span>
            </div>
          )}
        </section>
      )}

      {v.finished && (
        <div className="knot-links">
          <button className="btn primary" onClick={onProfile}>
            Se din profil
          </button>
          <button className="btn ghost" onClick={onRetro}>
            Öppna återblicken
          </button>
        </div>
      )}
    </article>
  );
}

/** Smakprov på ett erbjudande: arena, falltyp och om det kan ge intyg, så att spelaren kan välja med öppna ögon. */
function Smakprov({ offerId, game }: { offerId: string; game: Game }) {
  const o = course.offers.find((x) => x.id === offerId);
  if (!o) return null;
  const b = bidrag(course, game.state, o);
  const caseId = course.scenes[o.scene]?.case ?? "";
  const info = course.cases?.[caseId];
  const arena = course.arenas?.[info?.arena ?? ""];
  const skill = course.skills[o.skill];
  return (
    <span className="smakprov">
      <span className="bidrag">{b}</span>
      {arena && <span className="arena">{arena.label}</span>}
      {info?.typ === "delat" && <span className="arena">Delat problem</span>}
      {skill && <span className="arena">{skill.label}</span>}
    </span>
  );
}

/**
 * Besked direkt efter ett fall: vad som visades i det senaste fallet, om det var ett prov, och om en färdighet
 * nu är godkänd. Så behöver spelaren inte gå till profilen för att se vad som hände.
 */
function SenasteFallet({
  game,
  dispatch,
}: {
  game: Game;
  dispatch: (ev: EventInput) => Promise<string | null>;
}) {
  const obs = game.state.observations;
  const sista = obs[obs.length - 1];
  if (!sista) return null;
  const caseId = sista.case;
  const forsok = Math.max(...obs.filter((o) => o.case === caseId).map((o) => o.attempt ?? 1));
  const iFallet = obs.filter((o) => o.case === caseId && (o.attempt ?? 1) === forsok);
  const rank = { ej: 0, delvis: 1, visat: 2 } as const;
  const perKrit = new Map<string, (typeof iFallet)[number]>();
  for (const o of iFallet) {
    const k = `${o.skill}.${o.crit}`;
    const p = perKrit.get(k);
    if (!p || rank[o.level] < rank[p.level]) perKrit.set(k, o);
  }
  const prov = sista.mode === "prov" && forsok === 1;
  const sums = summarize(course, game.state);
  const intyg = sums.filter((s) => s.status === "godkand" && iFallet.some((o) => o.skill === s.skill.id));
  const ord = { visat: "visad", delvis: "delvis visad", ej: "inte visad än" } as const;
  return (
    <section className="senaste" aria-label="Det senaste fallet">
      <h3>
        {course.cases?.[caseId]?.title ?? caseId}
        {prov ? " · prov" : " · övning"}
      </h3>
      <ul>
        {[...perKrit.values()].map((o) => {
          const crit = course.skills[o.skill]?.criteria.find((c) => c.id === o.crit);
          return (
            <li key={`${o.skill}.${o.crit}`} className={`lv-${o.level}`}>
              <span aria-hidden="true">{o.level === "visat" ? "✓" : o.level === "delvis" ? "◐" : "○"} </span>
              {crit?.label} {ord[o.level]}
              {prov && o.level === "visat" && !o.supported ? " i prov" : ""}
              {o.supported ? " med stöd" : ""}
            </li>
          );
        })}
      </ul>
      <Efterarbete
        game={game}
        caseId={caseId}
        skills={[...new Set(iFallet.map((o) => `${o.skill}.${o.crit}`))]}
        dispatch={dispatch}
      />
      {intyg.map((s) => (
        <p key={s.skill.id} className="intyg-besked">
          ✓ {s.skill.label}: godkänd · internt intyg utfärdat
        </p>
      ))}
    </section>
  );
}

/**
 * Efterarbete, som ett kort utvecklingssamtal med sig själv: vad bad personen om, vad antog jag, vad ska följas
 * upp, och vilket litet beteende provar jag i ett riktigt möte. Frivilligt och utan betyg.
 */
function Efterarbete({
  game,
  caseId,
  skills,
  dispatch,
}: {
  game: Game;
  caseId: string;
  skills: string[];
  dispatch: (ev: EventInput) => Promise<string | null>;
}) {
  const sparat = game.state.efterarbete?.[caseId];
  const [bad, setBad] = useState("");
  const [antog, setAntog] = useState("");
  const [foljupp, setFoljupp] = useState("");
  const [prova, setProva] = useState("");
  const forslag = skills.map((k) => ({ k, t: tips[k] })).filter((x) => x.t);
  if (sparat)
    return (
      <p className="small">
        Efterarbetet är sparat.
        {sparat.prova && tips[sparat.prova] && <> Du ska pröva: {tips[sparat.prova]!.vardag}</>}
      </p>
    );
  return (
    <details className="efterarbete">
      <summary>Efterarbete: tre frågor och något att pröva (frivilligt)</summary>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void dispatch({ kind: "efterarbete", case: caseId, bad, antog, foljupp, prova });
        }}
      >
        <label>
          Vad bad personen om, med sina egna ord?
          <textarea value={bad} onChange={(e) => setBad(e.target.value)} rows={2} />
        </label>
        <label>
          Vad antog du själv, utan att fråga?
          <textarea value={antog} onChange={(e) => setAntog(e.target.value)} rows={2} />
        </label>
        <label>
          Vad behöver följas upp, och när?
          <textarea value={foljupp} onChange={(e) => setFoljupp(e.target.value)} rows={2} />
        </label>
        {forslag.length > 0 && (
          <fieldset>
            <legend>Något litet att pröva i ett riktigt möte den här veckan</legend>
            {forslag.map(({ k, t }) => (
              <label key={k} className={prova === k ? "opt on" : "opt"}>
                <input
                  type="radio"
                  name={`prova-${caseId}`}
                  value={k}
                  checked={prova === k}
                  onChange={() => setProva(k)}
                />
                <span>{t!.vardag}</span>
              </label>
            ))}
          </fieldset>
        )}
        <p className="small">
          Skriv inga verkliga namn. Svaren sparas för dig och för bedömarna, men poängsätts inte.
        </p>
        <button type="submit" className="btn primary">
          Spara efterarbetet
        </button>
      </form>
    </details>
  );
}

/** Direkt efter ett överhopp: säg vad som hoppades över och erbjud Ångra. */
function HoppNotis({
  game,
  busy,
  send,
  choices,
}: {
  game: Game;
  busy: boolean;
  send: (ev: EventInput) => void;
  choices: { id: string; label: string }[];
}) {
  const sista = game.state.log[game.state.log.length - 1];
  if (!sista || !sista.text.startsWith("Du hoppade över ")) return null;
  const titel = sista.text.replace(/^Du hoppade över /, "").replace(/\.$/, "");
  const angra = choices.find((c) => c.id.startsWith("ateruppta-") && c.label === `Ta tillbaka: ${titel}`);
  return (
    <p className="hopp-notis" role="status">
      Du hoppade över {titel}.{" "}
      {angra && (
        <button
          className="btn link small"
          disabled={busy}
          onClick={() => send({ kind: "choose", choice: angra.id })}
        >
          Ångra
        </button>
      )}
    </p>
  );
}

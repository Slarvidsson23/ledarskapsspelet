// Hemvyn: platsen att återvända till. Var berättelsen står, pågående fall, ditt fokus, nytt i berättelsen och
// läget i korthet. Allt här finns också på andra ställen; hemvyn ordnar det.
import { medals, summarize, valbara, view, type EventInput, type Game } from "@ledarskapsspelet/engine";
import { course, vardagsfraga } from "@ledarskapsspelet/content";
import { senasteLedarsyfte } from "./Ledarsyfte.tsx";
import { posterFor, EvidensLiten } from "./Evidens.tsx";
import { ExperimentKort } from "./Experiment.tsx";
import { oppnaLabb } from "./Labb.tsx";
import { ArenaEmblem } from "./Bild.tsx";

export function Hem({
  game,
  goto,
  dispatch,
}: {
  game: Game;
  goto: (hash: string) => void;
  dispatch: (ev: EventInput) => Promise<string | null>;
}) {
  const s = game.state;
  const v = view(course, game);
  const scen = course.scenes[s.scene];
  const fallTitel = scen ? (course.cases?.[scen.case]?.title ?? course.title) : course.title;
  const forslag = v.knot
    ? v.choices.find((c) => !/^(sq|om|utforska|hoppa|ateruppta|fortsatt|valj)-|^pausa$/.test(c.id))
    : undefined;
  const sums = summarize(course, s);
  const intyg = sums.filter((x) => x.status === "godkand").length;
  // Kriterier som visats på egen hand i det försök som räknas.
  const senaste = new Map<string, number>();
  for (const o of s.observations) senaste.set(o.case, Math.max(senaste.get(o.case) ?? 1, o.attempt ?? 1));
  const visade = new Set(
    s.observations
      .filter((o) => o.level === "visat" && !o.supported && (o.attempt ?? 1) === senaste.get(o.case))
      .map((o) => `${o.skill}.${o.crit}`),
  );
  const allaKrit = Object.values(course.skills).flatMap((k) => k.criteria.map((c) => `${k.id}.${c.id}`));
  const fokusKrit = allaKrit.find(
    (k) => !visade.has(k) && s.observations.some((o) => `${o.skill}.${o.crit}` === k),
  );
  const ls = senasteLedarsyfte(game);
  const nytt = [
    ...v.choices
      .filter((c) => c.id.startsWith("sq-"))
      .map((c) => ({ id: c.id, label: c.label, typ: "Sidouppdrag" })),
    ...valbara(course, s)
      .filter((o) => o.kind === "perspektiv" || o.kind === "kapitel")
      .map((o) => ({
        id: `valj-${o.id}`,
        label: o.label.replace(/^[^:]+: /, ""),
        typ: o.kind === "perspektiv" ? "Perspektiv" : "Kapitel",
      })),
  ].filter((x) => v.choices.some((c) => c.id === x.id));
  const pagaende = (s.pausade ?? []).map((p) => ({
    id: `fortsatt-${p.case}`,
    title: course.cases?.[p.case]?.title ?? p.case,
  }));
  const valj = (id: string) => void dispatch({ kind: "choose", choice: id }).then((e) => !e && goto("spela"));

  return (
    <section className="panel hem" aria-labelledby="hem-titel">
      <h2 id="hem-titel">Din ledarskapsresa</h2>

      <div className="hem-kort fortsatt">
        <p className="kicker">{v.knot ? "Nästa steg" : "Fortsätt berättelsen"}</p>
        <h3>
          {scen && !v.knot && course.cases?.[scen.case]?.arena && (
            <ArenaEmblem arena={course.cases[scen.case]!.arena} storlek={36} />
          )}
          {v.knot ? (forslag?.label.replace(/^[^:]+: /, "") ?? "Se din profil") : fallTitel}
        </h3>
        <p className="small">{v.knot ? (forslag?.detail ?? "") : `${scen?.title ?? ""} · ${v.clock}`}</p>
        <button className="btn primary" onClick={() => goto("spela")}>
          {v.knot ? "Till knutpunkten" : "Fortsätt"}
        </button>
      </div>

      {pagaende.length > 0 && v.knot && (
        <div className="hem-kort">
          <p className="kicker">Pågående fall</p>
          <ul className="hem-lista">
            {pagaende.map((p) => (
              <li key={p.id}>
                {p.title}{" "}
                <button className="btn ghost small" onClick={() => valj(p.id)}>
                  Fortsätt
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <ul className="hem-siffror" aria-label="Läget i korthet">
        <li>
          <strong>
            {visade.size}/{allaKrit.length}
          </strong>
          <span>kriterier visade på egen hand</span>
        </li>
        <li>
          <strong>{(s.klara ?? []).length}</strong>
          <span>fall spelade klart</span>
        </li>
        <li>
          <strong>
            {intyg}/{sums.length}
          </strong>
          <span>interna intyg</span>
        </li>
        <li>
          <strong>{medals(course, s).length}</strong>
          <span>medaljer</span>
        </li>
      </ul>

      <div className="hem-kort">
        <p className="kicker">Ditt fokus</p>
        {ls?.utveckla && (
          <p>
            Du skrev att du vill utveckla: <q>{ls.utveckla}</q>
          </p>
        )}
        {fokusKrit ? (
          <>
            <p>
              <strong>
                {
                  course.skills[fokusKrit.split(".")[0]!]?.criteria.find(
                    (c) => `${fokusKrit.split(".")[0]}.${c.id}` === fokusKrit,
                  )?.label
                }
                .
              </strong>{" "}
              {vardagsfraga[fokusKrit]} Det har du ännu inte visat på egen hand.
            </p>
            <div className="evidens-rad">
              {posterFor(fokusKrit).map((id) => (
                <EvidensLiten key={id} id={id} goto={goto} />
              ))}
            </div>
          </>
        ) : (
          <p className="small">Spela några fall, så visar spelet var du har mest att vinna.</p>
        )}
        {!ls && (
          <button className="btn link small" onClick={() => goto("profil")}>
            Svara på ledarfrågorna
          </button>
        )}
      </div>

      <ExperimentKort game={game} krit={fokusKrit} dispatch={dispatch} goto={goto} />

      {oppnaLabb(game).length > 0 && (
        <div className="hem-kort">
          <p className="kicker">Vad hade ändrat ditt beslut?</p>
          <p>
            Samma dilemma med ett faktum ändrat. {oppnaLabb(game).length}{" "}
            {oppnaLabb(game).length === 1 ? "jämförelse är öppen" : "jämförelser är öppna"}.
          </p>
          <button className="btn ghost small" onClick={() => goto("labb")}>
            Öppna laboratoriet
          </button>
        </div>
      )}

      {nytt.length > 0 && (
        <div className="hem-kort">
          <p className="kicker">Nytt i berättelsen</p>
          <ul className="hem-lista">
            {nytt.map((n) => (
              <li key={n.id}>
                <span className="tagg">{n.typ}</span> {n.label.replace(/^[^:]+: /, "")}{" "}
                <button className="btn ghost small" onClick={() => valj(n.id)}>
                  Öppna
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="hem-lankar">
        <a href="#kurser">Kurser och fall</a> · <a href="#evidens">Evidensbanken</a> ·{" "}
        <a href="#utveckling">Din utveckling</a> · <a href="#aterblick">Återblick</a>
      </p>
    </section>
  );
}

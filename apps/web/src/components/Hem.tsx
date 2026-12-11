// Läs: platsen att återvända till. Bokmärket (var berättelsen står), innehållet (fallen du läst och det som går
// att läsa nu), människorna och lösbladen. Allt här finns också på andra ställen; hemmet ordnar det.
import { relations, valbara, view, type EventInput, type Game } from "@ledarskapsspelet/engine";
import { course } from "@ledarskapsspelet/content";
import { fallStatus } from "./Kurser.tsx";
import { Portratt } from "./Bild.tsx";

const RELATION: Record<string, string> = {
  anstrangd: "Ansträngt förtroende",
  stabil: "Stabilt",
  stark: "Starkt förtroende",
};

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
  const fall = scen ? course.cases?.[scen.case] : undefined;
  const forslag = v.knot
    ? v.choices.find((c) => !/^(sq|om|utforska|hoppa|ateruppta|fortsatt|valj)-|^pausa$/.test(c.id))
    : undefined;
  const ids = new Set(v.choices.map((c) => c.id));
  const valj = (id: string) => void dispatch({ kind: "choose", choice: id }).then((e) => !e && goto("spela"));

  // Sidan i det pågående fallet: hur många av fallets scener spelaren läst. Fallen grenar sig, så antalet
  // sidor kvar går inte att säga.
  const lasta = fall ? new Set(s.visited.filter((id) => course.scenes[id]?.case === fall.id)).size : 0;

  // Innehållet: fallen i den ordning de lästes, och sedan det som går att läsa nu.
  const lasta_fall: string[] = [];
  for (const id of s.visited) {
    const c = course.scenes[id]?.case;
    if (c && c !== "knut" && course.cases?.[c] && !lasta_fall.includes(c)) lasta_fall.push(c);
  }
  const oppna = valbara(course, s).filter(
    (o) => (o.kind === "kapitel" || o.kind === "perspektiv") && ids.has(`valj-${o.id}`),
  );
  const pausade = s.pausade ?? [];
  const nyttFranPersoner = v.choices.filter((c) => c.id.startsWith("sq-"));

  // Människorna: de du har mött, de som påverkats först och sedan de senast mötta. Ingen du inte har träffat.
  const rs = relations(course, s);
  const mott = [...(s.mott ?? [])].reverse();
  const personer = [...new Set([...rs.map((r) => r.who).filter((w) => mott.includes(w)), ...mott])].slice(
    0,
    6,
  );
  const losblad = valbara(course, s)
    .filter((o) => (o.kind === "ovning" || o.kind === "repetition") && ids.has(`valj-${o.id}`))
    .slice(0, 3);

  return (
    <section className="rum las" aria-labelledby="hem-titel">
      <h1 id="hem-titel" className="sr-only">
        Din ledarskapsresa
      </h1>
      <div className="g-rad">
        <div className="g-kolumn bred">
          <a
            className="bokmarket"
            href="#spela"
            onClick={(e) => {
              e.preventDefault();
              goto("spela");
            }}
          >
            <span className="bokmarke-band" aria-hidden="true" />
            <span className="kicker">
              {v.knot
                ? "Bokmärket · mellan kapitlen"
                : `Bokmärket · ${scen?.title ?? ""}${lasta > 0 ? ` · sidan ${lasta}` : ""}`}
            </span>
            <span className="bokmarke-titel">
              {v.knot
                ? (forslag?.label.replace(/^[^:]+: /, "") ?? "Se din profil")
                : (fall?.title ?? course.title)}
            </span>
            {!v.knot && fall?.uppdrag && <span className="bokmarke-citat">{fall.uppdrag}</span>}
            {v.knot && forslag?.detail && <span className="bokmarke-citat">{forslag.detail}</span>}
            <span className="bokmarke-fot">
              <span className="bokmarke-knapp">{v.knot ? "Till nästa kapitel" : "Öppna vid bokmärket"}</span>
              <span>{v.clock}</span>
            </span>
          </a>

          {(pausade.length > 0 || nyttFranPersoner.length > 0) && (
            <section className="g-kort" aria-labelledby="vantar-titel">
              <h2 id="vantar-titel">Väntar på dig</h2>
              <ul className="g-lista">
                {pausade.map((p) => (
                  <li key={p.case}>
                    <span className="g-lista-text">
                      <strong>{course.cases?.[p.case]?.title ?? p.case}</strong>
                      <span className="small">Pausat</span>
                    </span>
                    {ids.has(`fortsatt-${p.case}`) && (
                      <button className="btn ghost small" onClick={() => valj(`fortsatt-${p.case}`)}>
                        Fortsätt
                      </button>
                    )}
                  </li>
                ))}
                {nyttFranPersoner.map((c) => (
                  <li key={c.id}>
                    <span className="g-lista-text">
                      <strong>{c.label.replace(/^Sidouppdrag: /, "")}</strong>
                      <span className="small">{c.detail ?? "Sidouppdrag"}</span>
                    </span>
                    <button className="btn ghost small" onClick={() => valj(c.id)}>
                      Öppna
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="innehall" aria-labelledby="innehall-titel">
            <h2 id="innehall-titel">Innehåll</h2>
            <ol className="innehall-lista">
              {lasta_fall.map((c, i) => {
                const st = fallStatus(game, c);
                const nu = !v.knot && fall?.id === c;
                return (
                  <li key={c} className={nu ? "nu" : undefined}>
                    <span className="innehall-nr">{i + 1}</span>
                    <a className="innehall-titel" href={`#kurs-${c}`}>
                      {course.cases?.[c]?.title ?? c}
                    </a>
                    <span className="innehall-status">
                      {nu ? "Du är här" : st === "klar" ? "Läst" : st === "pausad" ? "Pausat" : "Påbörjat"}
                    </span>
                  </li>
                );
              })}
              {oppna.map((o) => {
                const c = course.scenes[o.scene]?.case ?? o.id;
                return (
                  <li key={o.id} className="kan-lasas">
                    <span className="innehall-nr" aria-hidden="true">
                      ·
                    </span>
                    <span className="innehall-titel">
                      {course.cases?.[c]?.title ?? o.label.replace(/^[^:]+: /, "")}
                    </span>
                    <span className="innehall-status">
                      {o.kind === "perspektiv" ? "Andra röster · " : ""}
                      {v.knot ? (
                        <button className="btn link small" onClick={() => valj(`valj-${o.id}`)}>
                          Läs nu
                        </button>
                      ) : (
                        "Kan läsas efter det här fallet"
                      )}
                    </span>
                  </li>
                );
              })}
            </ol>
            <p className="small">
              <a href="#kurser">Alla fall och kurser</a> finns i registret.
            </p>
          </section>
        </div>

        <aside className="g-kolumn" aria-label="Människorna och lösbladen">
          <section className="g-kort" aria-labelledby="mann-titel">
            <h2 id="mann-titel">Människorna</h2>
            {personer.length === 0 && (
              <p className="small">Här samlas de du möter i fallen, och hur ni har det.</p>
            )}
            <ul className="personer-lista">
              {personer.map((who) => {
                const c = course.characters[who];
                if (!c) return null;
                const r = rs.find((x) => x.who === who);
                const q = (course.quests ?? []).some((qq) => qq.who === who && ids.has(`sq-${qq.id}`));
                return (
                  <li key={who}>
                    <a href={`#person-${who}`}>
                      <Portratt id={who} namn={c.name} storlek={38} />
                      <span>
                        <strong>{c.name}</strong>
                        <span className="small">
                          {q ? "Vill prata med dig" : r ? RELATION[r.label] : c.role}
                        </span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
          <section className="g-kort" aria-labelledby="los-titel">
            <h2 id="los-titel">Lösblad, en sida var</h2>
            {losblad.length > 0 ? (
              <ul className="g-lista">
                {losblad.map((o) => (
                  <li key={o.id}>
                    <span className="g-lista-text">
                      <strong>{o.label.replace(/^[^:]+: /, "")}</strong>
                      <span className="small">{o.kind === "repetition" ? "Repetition" : "Övning"}</span>
                    </span>
                    {v.knot && (
                      <button className="btn ghost small" onClick={() => valj(`valj-${o.id}`)}>
                        Öppna
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="small">Övningar och repetitioner dyker upp här när du läst fler kapitel.</p>
            )}
            <a className="btn link small" href="#losblad">
              Alla lösblad
            </a>
          </section>
        </aside>
      </div>
    </section>
  );
}

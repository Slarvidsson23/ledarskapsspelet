// En persons egen sida: vem hen är, er gemensamma historia och det hen fått veta av dig. Bara det spelaren
// kunnat se: inga dolda tankar och inga exakta förtroendesiffror.
import { personHistorik, relations, type Game } from "@ledarskapsspelet/engine";
import { course } from "@ledarskapsspelet/content";
import { Portratt } from "./Bild.tsx";

const RELATION = {
  anstrangd: "Relationen är ansträngd",
  stabil: "Relationen är stabil",
  stark: "Relationen är stark",
};

export function PersonSida({ id, game, goto }: { id: string; game?: Game; goto: (hash: string) => void }) {
  const c = course.characters[id];
  if (!c)
    return (
      <section className="panel">
        <h2>Personen finns inte</h2>
        <button className="btn ghost" onClick={() => goto("utveckling")}>
          Till utvecklingen
        </button>
      </section>
    );
  const h = game ? personHistorik(course, game.state, id) : undefined;
  const r = game ? relations(course, game.state).find((x) => x.who === id) : undefined;
  const fall = [...new Set((h?.punkter ?? []).map((p) => p.case))];
  const perspektiv = course.offers.filter(
    (o) => o.kind === "perspektiv" && course.scenes[o.scene]?.perspective === id,
  );
  const riktning = (() => {
    const p = h?.punkter ?? [];
    if (p.length < 2) return null;
    const sista = p.slice(-2).reduce((a, x) => a + x.d, 0);
    return sista > 0
      ? "och har blivit bättre på sistone"
      : sista < 0
        ? "och har blivit sämre på sistone"
        : null;
  })();
  return (
    <section className="panel person-sida" aria-labelledby="person-titel">
      <p className="small">
        <a
          href="#utveckling"
          onClick={(e) => {
            e.preventDefault();
            goto("utveckling");
          }}
        >
          Utveckling
        </a>{" "}
        · Personerna
      </p>
      <div className="person-huvud">
        <Portratt id={id} namn={c.name} storlek={64} />
        <div>
          <h2 id="person-titel">{c.name}</h2>
          <p className="lead">{c.role}</p>
        </div>
      </div>
      <p>{c.mandate}</p>
      {r && (
        <p>
          <strong>{RELATION[r.label]}</strong>
          {riktning ? ` ${riktning}.` : "."}
        </p>
      )}

      <h3>Er gemensamma historia</h3>
      {!h || h.punkter.length === 0 ? (
        <p className="small">Ni har inte haft något med varandra att göra än.</p>
      ) : (
        fall.map((f) => (
          <div key={f} className="person-fall">
            <h4>{course.cases?.[f]?.title ?? f}</h4>
            <ol className="person-tid">
              {h.punkter
                .filter((p) => p.case === f)
                .map((p) => (
                  <li key={p.seq + p.scene} className={p.vandning ? "vandning" : undefined}>
                    <span className="t-time">{p.clock}</span>{" "}
                    {p.cause ? (
                      <button className="btn link" onClick={() => goto(`minne-${p.seq}`)}>
                        {p.cause}
                      </button>
                    ) : (
                      <span>{p.sceneTitle}</span>
                    )}
                    {p.why && <span className="varfor"> {p.why}</span>}
                    {p.vandning && <span className="small"> · en vändning</span>}
                  </li>
                ))}
            </ol>
          </div>
        ))
      )}

      {h && h.lardes.length > 0 && (
        <>
          <h3>Det {c.name.split(" ")[0]} fått veta</h3>
          <ul>
            {h.lardes.map((l) => (
              <li key={l.seq + l.fact}>{l.text}</li>
            ))}
          </ul>
        </>
      )}

      {perspektiv.length > 0 && (
        <>
          <h3>Ur {c.name.split(" ")[0]}s ögon</h3>
          <ul>
            {perspektiv.map((o) => (
              <li key={o.id}>
                <a
                  href={`#kurs-${course.scenes[o.scene]?.case}`}
                  onClick={(e) => {
                    e.preventDefault();
                    goto(`kurs-${course.scenes[o.scene]?.case}`);
                  }}
                >
                  {o.label.replace(/^[^:]+: /, "")}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
      <p className="small varning-not">
        Sidan visar bara det du kunnat se och höra i spelet. Vad {c.name.split(" ")[0]} tänker, vet du inte
        mer om än en ledare skulle göra.
      </p>
    </section>
  );
}

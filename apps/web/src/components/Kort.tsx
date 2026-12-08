import type { CardKind, EventInput, Game } from "@ledarskapsspelet/engine";
import { course } from "@ledarskapsspelet/content";
import { klasser, post } from "@ledarskapsspelet/ramverk";

const SORT: Record<CardKind, string> = {
  kalla: "Källa",
  citat: "Citat",
  myt: "Myt",
  metod: "Varför spelet gör så",
  malkonflikt: "Målkonflikt",
  jamforelse: "Två strategier",
};

const STATUS = {
  verifierat: "Kontrollerat mot källan",
  felattribuerat: "Felaktigt tillskrivet",
  okant: "Ursprunget okänt",
};

/**
 * Fördjupningskort. Att öppna ett kort registreras (för medaljer) så länge omgången pågår. När den är slut går
 * korten fortfarande att läsa, men servern tar inte emot fler händelser.
 */
export function KortLista({
  ids,
  game,
  dispatch,
  rubrik = "Fördjupning",
}: {
  ids: string[];
  game: Game;
  dispatch: (ev: EventInput) => Promise<string | null>;
  rubrik?: string;
}) {
  const kort = ids.map((id) => course.cards?.[id]).filter((k) => k !== undefined);
  if (kort.length === 0) return null;
  return (
    <section className="kort-lista" aria-label={rubrik}>
      <h4>{rubrik}</h4>
      {kort.map((k) => (
        <details
          key={k.id}
          className={`kort kort-${k.kind}`}
          onToggle={(e) => {
            if (
              (e.target as HTMLDetailsElement).open &&
              !game.state.opened.includes(k.id) &&
              !game.state.finished
            )
              void dispatch({ kind: "read", card: k.id });
          }}
        >
          <summary>
            <span className="kort-sort">{SORT[k.kind]}</span> {k.title}
            {game.state.opened.includes(k.id) && <span className="small"> · läst</span>}
          </summary>
          {k.citat && (
            <blockquote className={`citat citat-${k.citat.status}`}>
              <p>”{k.citat.text}”</p>
              <footer>
                {k.citat.upphov}.{" "}
                <span className="small">
                  {STATUS[k.citat.status]}: {k.citat.kalla}
                </span>
              </footer>
            </blockquote>
          )}
          {k.text.map((t, i) => (
            <p key={i}>{t}</p>
          ))}
          {k.refs.length > 0 && (
            <ul className="refs">
              {k.refs.map((r) => {
                const p = post(r);
                return (
                  <li key={r}>
                    {p ? `${p.namn} (${p.upphov}).` : r}{" "}
                    {p && <span className="small">Evidens: {klasser[p.klass].namn.toLowerCase()}.</span>}{" "}
                    {p && <a href={`#evidens-${r}`}>Läs mer</a>}
                  </li>
                );
              })}
            </ul>
          )}
          {k.lasMer && k.lasMer.length > 0 && (
            <>
              <p className="small">Läs mer</p>
              <ul className="refs">
                {k.lasMer.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </>
          )}
        </details>
      ))}
    </section>
  );
}

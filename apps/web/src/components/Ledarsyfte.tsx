// Ledarfrågorna: spelarens egna svar på vilken ledare hen vill vara. Bedöms aldrig. Varje sparad version ligger
// kvar, så att spelaren kan se hur svaren ändrats över tid.
import { useState } from "react";
import type { EventInput, Game, LedarsyfteSvar } from "@ledarskapsspelet/engine";

export const LEDARFRAGOR: { id: keyof LedarsyfteSvar; fraga: string; hjalp: string }[] = [
  {
    id: "vara",
    fraga: "Vilken ledare vill du vara?",
    hjalp: "Tänk på en situation där du gärna blir ihågkommen för hur du gjorde.",
  },
  {
    id: "driver",
    fraga: "Vad driver dig i ditt ledarskap?",
    hjalp: "Det som får dig att ta ansvar också när ingen ber dig.",
  },
  {
    id: "utveckla",
    fraga: "Vad behöver du utveckla?",
    hjalp: "Något konkret, gärna något du sett i spelet eller på jobbet.",
  },
  {
    id: "hur",
    fraga: "Hur jobbar du med den utvecklingen?",
    hjalp: "Ett litet steg du kan ta den här veckan, och hur du märker att det hjälper.",
  },
];

export function senasteLedarsyfte(game: Game): (LedarsyfteSvar & { seq: number }) | undefined {
  const l = game.state.ledarsyfte ?? [];
  return l[l.length - 1];
}

export function Ledarsyfte({
  game,
  dispatch,
}: {
  game: Game;
  dispatch: (ev: EventInput) => Promise<string | null>;
}) {
  const sista = senasteLedarsyfte(game);
  const [svar, setSvar] = useState<LedarsyfteSvar>(() => ({ ...sista }));
  const [andrar, setAndrar] = useState(!sista);
  const [fel, setFel] = useState<string | null>(null);
  const [sparat, setSparat] = useState(false);
  const tidigare = (game.state.ledarsyfte ?? []).slice(0, -1).reverse();
  const visade = game.state.observations.filter(
    (o) => o.level === "visat" && !o.supported && o.seq > (sista?.seq ?? -1),
  ).length;

  return (
    <section className="panel ledarsyfte" aria-labelledby="ledarsyfte-titel" id="ledarsyfte">
      <h2 id="ledarsyfte-titel">Ditt ledarskap</h2>
      <p className="lead">
        Fyra frågor som bara du svarar på. Spelet knyter förslagen och efterarbetet till det du skriver här,
        och du kan skriva om svaren när du vill. De bedöms aldrig och påverkar inga intyg.
      </p>
      {!andrar && sista ? (
        <>
          <dl className="ledarsvar">
            {LEDARFRAGOR.map((f) =>
              sista[f.id] ? (
                <div key={f.id}>
                  <dt>{f.fraga}</dt>
                  <dd>{sista[f.id]}</dd>
                </div>
              ) : null,
            )}
          </dl>
          <p className="small">
            Sedan du skrev det här har du visat {visade} {visade === 1 ? "kriterium" : "kriterier"} på egen
            hand i fallen.
          </p>
          <button className="btn ghost" onClick={() => setAndrar(true)}>
            Skriv om svaren
          </button>
        </>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void dispatch({ kind: "ledarsyfte", ...svar }).then((err) => {
              setFel(err);
              if (!err) {
                setAndrar(false);
                setSparat(true);
              }
            });
          }}
        >
          {LEDARFRAGOR.map((f) => (
            <label key={f.id}>
              <span className="fraga">{f.fraga}</span>
              <span className="small">{f.hjalp}</span>
              <textarea
                rows={2}
                maxLength={1000}
                value={svar[f.id] ?? ""}
                onChange={(e) => setSvar({ ...svar, [f.id]: e.target.value })}
              />
            </label>
          ))}
          <p className="small">
            Skriv inga verkliga namn. Svaren sparas i din omgång och läses inte av bedömarna.
          </p>
          {fel && (
            <p className="error" role="alert">
              {fel}
            </p>
          )}
          <div className="row">
            <button type="submit" className="btn primary">
              Spara
            </button>
            {sista && (
              <button type="button" className="btn ghost" onClick={() => setAndrar(false)}>
                Avbryt
              </button>
            )}
          </div>
        </form>
      )}
      {sparat && !andrar && (
        <p className="small" role="status">
          Sparat.
        </p>
      )}
      {tidigare.length > 0 && (
        <details>
          <summary>Tidigare svar ({tidigare.length})</summary>
          <ol className="ledar-historik">
            {tidigare.map((t) => (
              <li key={t.seq}>
                {LEDARFRAGOR.map((f) =>
                  t[f.id] ? (
                    <p key={f.id}>
                      <strong>{f.fraga}</strong> {t[f.id]}
                    </p>
                  ) : null,
                )}
              </li>
            ))}
          </ol>
        </details>
      )}
    </section>
  );
}

// Veckans ledarskapsexperiment: ett litet beteende att pröva på riktigt. Självrapporterat och skilt från
// bedömningen. Efteråt föreslås ett fall som prövar samma beteende i ett annat sammanhang.
import { useState } from "react";
import { valbara, type EventInput, type Game } from "@ledarskapsspelet/engine";
import { course, experiment } from "@ledarskapsspelet/content";

export function ExperimentKort({
  game,
  krit,
  dispatch,
  goto,
}: {
  game: Game;
  /** Kriteriet att föreslå ett experiment för, om inget pågår. */
  krit?: string;
  dispatch: (ev: EventInput) => Promise<string | null>;
  goto: (hash: string) => void;
}) {
  const lista = game.state.experiment ?? [];
  const pagaende = lista.find((x) => x.klar === undefined);
  const gjorda = lista.filter((x) => x.klar !== undefined);
  const forslag =
    experiment.find((e) => e.crit === krit && !gjorda.some((g) => g.id === e.id)) ??
    experiment.find((e) => !gjorda.some((g) => g.id === e.id));
  const x = pagaende ? experiment.find((e) => e.id === pagaende.id) : forslag;
  const [reflektion, setReflektion] = useState("");
  const [klar, setKlar] = useState<string | null>(null);
  if (!x) return null;
  const steg = pagaende?.steg ?? [];
  const skicka = (ev: Omit<Extract<EventInput, { kind: "experiment" }>, "kind">) =>
    dispatch({ kind: "experiment", ...ev } as EventInput);
  const skill = x.crit.split(".")[0]!;
  const nastaFall = valbara(course, game.state).find((o) => o.skill === skill && o.kind === "ovning");

  if (klar)
    return (
      <div className="hem-kort experiment">
        <p className="kicker">Vardagsexperiment</p>
        <p>Tack. Det du skrev finns i din profil, bara för dig.</p>
        {nastaFall && (
          <p>
            Pröva samma beteende i ett annat sammanhang:{" "}
            <button className="btn link" onClick={() => goto(`kurs-${course.scenes[nastaFall.scene]?.case}`)}>
              {course.cases?.[course.scenes[nastaFall.scene]?.case ?? ""]?.title ?? nastaFall.label}
            </button>
          </p>
        )}
      </div>
    );

  return (
    <div className="hem-kort experiment">
      <p className="kicker">Veckans ledarskapsexperiment</p>
      <h3>{x.titel}</h3>
      <p className="small">{x.varfor}</p>
      {!pagaende ? (
        <>
          <ol>
            {x.steg.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <button
            className="btn primary"
            onClick={() => void skicka({ id: x.id, steg: x.steg.map(() => false) })}
          >
            Pröva det här i veckan
          </button>
          <p className="small">Självrapporterat. Det bedöms inte och påverkar inga intyg.</p>
        </>
      ) : (
        <>
          <ul className="experiment-steg">
            {x.steg.map((s, i) => (
              <li key={s}>
                <label>
                  <input
                    type="checkbox"
                    checked={Boolean(steg[i])}
                    onChange={(e) => {
                      const ny = x.steg.map((_, j) => (j === i ? e.target.checked : Boolean(steg[j])));
                      void skicka({ id: x.id, steg: ny });
                    }}
                  />
                  {s}
                </label>
              </li>
            ))}
          </ul>
          <p className="small">
            {steg.filter(Boolean).length} av {x.steg.length} gjorda
          </p>
          <label className="reflect">
            <span>{x.efter}</span>
            <textarea
              rows={2}
              maxLength={1000}
              value={reflektion}
              onChange={(e) => setReflektion(e.target.value)}
            />
          </label>
          <button
            className="btn ghost"
            onClick={() =>
              void skicka({ id: x.id, reflektion, klar: true }).then((e) => {
                if (!e) setKlar(x.id);
              })
            }
          >
            Klart
          </button>
        </>
      )}
    </div>
  );
}

// Lösblad: korta pass. Övningar, repetitioner, andra röster (perspektiv) och sidouppdrag, med ungefärlig tid.
// Det som går att läsa nu står först. Proven finns inte här; de erbjuds vid knutpunkten när de mäter rätt sak.
import { useMemo } from "react";
import type { EventInput, Game } from "@ledarskapsspelet/engine";
import { course } from "@ledarskapsspelet/content";
import { StartKnapp, TYP, fallStatus, rader, startVal, type Rad } from "./Kurser.tsx";

const SORTER: Rad["typ"][] = ["ovning", "repetition", "perspektiv", "sidouppdrag"];

function minuter(caseId: string) {
  const n = Object.values(course.scenes).filter((x) => x.case === caseId).length;
  return Math.max(3, Math.round(n * 1.5));
}

export function Losblad({
  game,
  goto,
  dispatch,
}: {
  game?: Game;
  goto: (hash: string) => void;
  dispatch: (ev: EventInput) => Promise<string | null>;
}) {
  const alla = useMemo(() => rader().filter((r) => SORTER.includes(r.typ)), []);
  const nu = alla.filter((r) => startVal(game, r).val && fallStatus(game, r.caseId) === "ej");
  const ovriga = alla.filter((r) => !nu.includes(r));
  const rad = (r: Rad, kanStarta: boolean) => (
    <li key={r.id} className="losblad">
      <span className="losblad-text">
        <a href={`#kurs-${r.caseId}`} className="losblad-titel">
          {r.title}
        </a>
        <span className="small">
          {TYP[r.typ]}
          {r.skill && course.skills[r.skill] ? ` · ${course.skills[r.skill]!.label}` : ""}
          {fallStatus(game, r.caseId) === "klar" ? " · läst" : ""}
        </span>
      </span>
      <span className="losblad-tid">{minuter(r.caseId)} min</span>
      {kanStarta && <StartKnapp game={game} rad={r} goto={goto} dispatch={dispatch} kompakt />}
    </li>
  );
  return (
    <section className="rum losblad-rum" aria-labelledby="losblad-titel">
      <p className="kicker">Lösblad</p>
      <h1 id="losblad-titel">Korta pass, en sida var</h1>
      <p className="lead">
        Övningar, repetitioner och andra röster ur berättelsen. De flesta tar några minuter.
      </p>
      <section className="g-kort" aria-labelledby="los-nu">
        <h2 id="los-nu">Kan läsas nu</h2>
        {nu.length > 0 ? (
          <ul className="losblad-lista">{nu.map((r) => rad(r, true))}</ul>
        ) : (
          <p className="small">
            {game
              ? "Inget lösblad är öppet just nu. Läs vidare i berättelsen, så öppnas fler."
              : "Börja läsa först. Lösbladen öppnas efter hand."}
          </p>
        )}
      </section>
      <section className="g-kort" aria-labelledby="los-alla">
        <h2 id="los-alla">Alla lösblad</h2>
        <ul className="losblad-lista">{ovriga.map((r) => rad(r, false))}</ul>
      </section>
    </section>
  );
}

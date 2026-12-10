// Resan (tidigare Utveckling): det du visat i fallen, över tid. Tre flikar: Översikt, Återblick och Alla val.
// Bedömningen gäller valen utifrån läget då. Det försök som räknas är det senaste i varje fall.
import { diplomas, type EventInput, type Game } from "@ledarskapsspelet/engine";
import { course, vardagsfraga } from "@ledarskapsspelet/content";
import { Statistik } from "./Statistik.tsx";
import { Spegel } from "./Spegel.tsx";
import { KategoriStaplar } from "./Utveckling.tsx";
import { Fardigheter } from "./Panels.tsx";
import { ExperimentKort } from "./Experiment.tsx";
import { EvidensLiten, posterFor } from "./EvidensLiten.tsx";
import { oppnaLabb } from "./Labb.tsx";
import { DinResa } from "./DinResa.tsx";

export type ResanFlik = "utveckling" | "aterblick" | "allaval";

const FLIKAR: [ResanFlik, string][] = [
  ["utveckling", "Översikt"],
  ["aterblick", "Återblick"],
  ["allaval", "Alla val"],
];

export function ResanHuvud({ aktiv }: { aktiv: ResanFlik | null }) {
  return (
    <div className="rum-huvud">
      <p className="kicker">Resan</p>
      <nav className="flikar" aria-label="Resan">
        {FLIKAR.map(([id, namn]) => (
          <a key={id} href={`#${id}`} aria-current={aktiv === id ? "page" : undefined}>
            {namn}
          </a>
        ))}
        <a href="#medaljer">Medaljer</a>
        <a href="#diplom">Diplom</a>
      </nav>
    </div>
  );
}

/** Det som räknas: senaste försöket i varje fall. */
export function raknas(game: Game) {
  const obs = game.state.observations;
  const senaste = new Map<string, number>();
  for (const o of obs) senaste.set(o.case, Math.max(senaste.get(o.case) ?? 1, o.attempt ?? 1));
  return obs.filter((o) => (o.attempt ?? 1) === senaste.get(o.case));
}

export function alltKrit(): { nyckel: string; skill: string; namn: string; fardighet: string }[] {
  return Object.values(course.skills).flatMap((k) =>
    k.criteria.map((c) => ({ nyckel: `${k.id}.${c.id}`, skill: k.id, namn: c.label, fardighet: k.label })),
  );
}

type Niva = "visat" | "delvis" | "ej" | "inget";

/** Bästa nivån per kriterium i det som räknas. Med stöd räknas som delvis. */
export function nivaPerKrit(game: Game): Map<string, Niva> {
  const m = new Map<string, Niva>();
  const rang: Record<Niva, number> = { inget: 0, ej: 1, delvis: 2, visat: 3 };
  for (const o of raknas(game)) {
    const k = `${o.skill}.${o.crit}`;
    const n: Niva = o.level === "visat" ? (o.supported ? "delvis" : "visat") : o.level;
    if (rang[n] > rang[m.get(k) ?? "inget"]) m.set(k, n);
  }
  return m;
}

const NIVATEXT: Record<Niva, string> = {
  visat: "Visat",
  delvis: "Delvis",
  ej: "Ännu ej",
  inget: "Inget underlag",
};

export function Kriteriekarta({ game, kompakt }: { game: Game; kompakt?: boolean }) {
  const niva = nivaPerKrit(game);
  return (
    <section className="g-kort kriteriekarta" aria-labelledby="kk-titel">
      <h2 id="kk-titel">Kriteriekartan</h2>
      <p className="small">
        {Object.keys(course.skills).length} färdigheter med tre eller fyra kriterier var. Det senaste försöket
        i varje fall räknas.
      </p>
      <div className={kompakt ? "kk kompakt" : "kk"}>
        {Object.values(course.skills).map((k) => (
          <div key={k.id} className="kk-rad">
            <span className="kk-fardighet">{k.label}</span>
            <ul className="kk-celler">
              {k.criteria.map((c) => {
                const n = niva.get(`${k.id}.${c.id}`) ?? "inget";
                return (
                  <li key={c.id} className={`kk-cell n-${n}`}>
                    <span className="kk-namn">{c.label}</span>
                    <span className="kk-niva">{NIVATEXT[n]}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <ul className="kk-teckenforklaring" aria-label="Teckenförklaring">
        <li>
          <span className="kk-prov n-visat" aria-hidden="true" /> Visat på egen hand
        </li>
        <li>
          <span className="kk-prov n-delvis" aria-hidden="true" /> Delvis eller med stöd
        </li>
        <li>
          <span className="kk-prov n-ej" aria-hidden="true" /> Ännu ej visat
        </li>
      </ul>
    </section>
  );
}

export function Nyckeltal({ game }: { game: Game }) {
  const s = game.state;
  const niva = nivaPerKrit(game);
  const krit = alltKrit();
  const visade = krit.filter((k) => niva.get(k.nyckel) === "visat").length;
  const omspel = new Set(s.observations.filter((o) => (o.attempt ?? 1) > 1).map((o) => o.case)).size;
  const ds = diplomas(course, s);
  const klaraD = ds.filter((d) => d.status === "klart").length;
  const medSak = raknas(game).filter((o) => typeof o.sakerhet === "number" && o.sakerhet >= 80);
  const sakVisat = medSak.filter((o) => o.level === "visat" && !o.supported).length;
  return (
    <ul className="nyckeltal" aria-label="Läget i korthet">
      <li>
        <strong>
          {visade} av {krit.length}
        </strong>
        <span>kriterier visade på egen hand</span>
      </li>
      <li>
        <strong>{(s.klara ?? []).length} fall</strong>
        <span>spelade klart{omspel ? `, ${omspel} med omspel` : ""}</span>
        <span className="small">{s.observations.length} bedömningar</span>
      </li>
      <li>
        <strong>
          {klaraD} av {ds.length}
        </strong>
        <span>diplom</span>
      </li>
      <li>
        <strong>{medSak.length >= 3 ? `${Math.round((sakVisat / medSak.length) * 100)} %` : "–"}</strong>
        <span>visat när du var säker</span>
        {medSak.length < 3 && <span className="small">Ange säkerhet i proven</span>}
      </li>
    </ul>
  );
}

/** Det kriterium där det finns mest att vinna: inte visat på egen hand, men prövat. */
function MestAttVinna({ game, goto }: { game: Game; goto: (hash: string) => void }) {
  const niva = nivaPerKrit(game);
  const k = alltKrit().find((x) => niva.has(x.nyckel) && niva.get(x.nyckel) !== "visat");
  if (!k) return null;
  return (
    <section className="g-kort bokmarkt" aria-labelledby="mest-titel">
      <p className="kicker" id="mest-titel">
        Mest att vinna
      </p>
      <h2>{k.namn}</h2>
      <p>{vardagsfraga[k.nyckel]}</p>
      {posterFor(k.nyckel).length > 0 && (
        <p className="evidens-rad">
          <span className="small">Forskningen bakom: </span>
          {posterFor(k.nyckel).map((id) => (
            <EvidensLiten key={id} id={id} goto={goto} />
          ))}
        </p>
      )}
    </section>
  );
}

export function ResanOversikt({
  game,
  goto,
  dispatch,
}: {
  game: Game;
  goto: (hash: string) => void;
  dispatch: (ev: EventInput) => Promise<string | null>;
}) {
  const tom = game.state.observations.length === 0;
  const labb = oppnaLabb(game);
  const niva = nivaPerKrit(game);
  const fokus = alltKrit().find((x) => niva.has(x.nyckel) && niva.get(x.nyckel) !== "visat");
  return (
    <section className="rum resan" aria-labelledby="resan-titel">
      <ResanHuvud aktiv="utveckling" />
      <h1 id="resan-titel" className="sr-only">
        Resan: översikt
      </h1>
      <p className="lead">
        Det du visat i fallen, över tid. Bedömningen gäller valen utifrån läget då, inte hur det gick.
      </p>
      <DinResa game={game} />
      {tom ? (
        <div className="g-kort">
          <p>Här syns det du visar i fallen. Du har inte gjort några bedömda val än.</p>
          <a className="btn primary" href="#spela">
            Börja läsa
          </a>
        </div>
      ) : (
        <>
          <Nyckeltal game={game} />
          <div className="g-rad">
            <Kriteriekarta game={game} />
            <div className="g-kort">
              <Statistik game={game} goto={goto} del="oversikt" />
            </div>
          </div>
          <div className="g-rad">
            <div className="g-kort">
              <Spegel game={game} />
            </div>
            <div className="g-kolumn">
              <MestAttVinna game={game} goto={goto} />
              <ExperimentKort game={game} krit={fokus?.nyckel} dispatch={dispatch} goto={goto} />
              {labb.length > 0 && (
                <section className="g-kort" aria-labelledby="labb-titel">
                  <h2 id="labb-titel">Vad hade ändrat ditt beslut?</h2>
                  <p>
                    Samma dilemma med ett faktum ändrat. {labb.length}{" "}
                    {labb.length === 1 ? "jämförelse är öppen" : "jämförelser är öppna"}.
                  </p>
                  <a className="btn ghost small" href="#labb">
                    Öppna laboratoriet
                  </a>
                </section>
              )}
            </div>
          </div>
          <div className="g-kort">
            <KategoriStaplar game={game} />
          </div>
          <div className="g-kort">
            <Fardigheter game={game} dispatch={dispatch} />
          </div>
        </>
      )}
    </section>
  );
}

export function AllaVal({ game, goto }: { game: Game; goto: (hash: string) => void }) {
  return (
    <section className="rum resan" aria-labelledby="allaval-titel">
      <ResanHuvud aktiv="allaval" />
      <h1 id="allaval-titel" className="sr-only">
        Resan: alla val
      </h1>
      <p className="lead">Varje bedömt val, att filtrera och sortera. Öppna ett minne för att se läget då.</p>
      {game.state.observations.length === 0 ? (
        <p>Inga bedömda val än.</p>
      ) : (
        <div className="g-kort">
          <Statistik game={game} goto={goto} del="tabell" />
        </div>
      )}
    </section>
  );
}

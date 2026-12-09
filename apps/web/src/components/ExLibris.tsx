// Ex libris (tidigare Profil): ledarfrågorna, diplom och intyg, medaljer, relationerna över tid, det du prövar i
// vardagen och inställningar. Det du visat per kriterium finns i Resan.
import { useState, type ReactNode } from "react";
import type { EventInput, Game } from "@ledarskapsspelet/engine";
import { tips } from "@ledarskapsspelet/content";
import { Ledarsyfte } from "./Ledarsyfte.tsx";
import { Atagaden, Diplom, Intyg, Medaljer, Relationer } from "./Panels.tsx";
import { Personer, Relationskurva } from "./Utveckling.tsx";
import { TEMAN, lasTema, sattTema, type Tema } from "../lib/tema.ts";

export function ExLibris({
  game,
  dispatch,
  goto,
  omgangen,
  konto,
}: {
  game?: Game;
  dispatch: (ev: EventInput) => Promise<string | null>;
  goto: (hash: string) => void;
  omgangen?: ReactNode;
  konto?: ReactNode;
}) {
  const s = game?.state;
  const harAtagaden = Object.values(s?.efterarbete ?? {}).some((e) => e.prova && tips[e.prova]);
  return (
    <section className="rum exlibris" aria-labelledby="profile-title">
      <div className="exlibris-plat">
        <p className="kicker">Ex libris</p>
        <h1 id="profile-title">Din profil</h1>
        {s && (
          <p className="small">
            {(s.klara ?? []).length} fall spelade klart · {s.observations.length} bedömda val
          </p>
        )}
      </div>
      {konto && <div className="g-rad konto-rad">{konto}</div>}
      {!game && (
        <div className="g-kort">
          <p>Ledarfrågorna, diplom och medaljer syns här när du har börjat spela.</p>
          <a className="btn primary" href="#spela">
            Börja läsa
          </a>
        </div>
      )}
      {game && (
        <div className="g-rad">
          <div className="g-kolumn bred">
            <Ledarsyfte game={game} dispatch={dispatch} />
            {game.state.observations.length === 0 && (
              <div className="g-kort">
                <p>Här syns det du visar i fallen. Du har inte gjort några bedömda val än.</p>
                <button className="btn primary" onClick={() => goto("spela")}>
                  {game.state.visited.length <= 1 ? "Börja kapitlet" : "Fortsätt spela"}
                </button>
              </div>
            )}
            {game.state.trustLog.length > 0 && (
              <div className="g-kort">
                <Relationer game={game} />
                <Relationskurva game={game} />
                <Personer game={game} goto={goto} />
              </div>
            )}
          </div>
          <div className="g-kolumn">
            <div className="g-kort">
              <Diplom game={game} />
              <Intyg game={game} />
            </div>
            <div className="g-kort">
              <Medaljer game={game} />
            </div>
            <div className="g-kort">
              {harAtagaden ? <Atagaden game={game} /> : <h3>Att pröva i vardagen</h3>}
              <a className="btn link small" href="#utveckling">
                Välj ett vardagsprov i Resan
              </a>
            </div>
          </div>
        </div>
      )}
      <div className="g-rad">
        <TemaVal />
        <section className="g-kort" aria-labelledby="omg-titel">
          <h2 id="omg-titel">Omgången och dina uppgifter</h2>
          {omgangen ?? <p className="small">Du har ingen omgång än.</p>}
          <p className="small">
            <a href="#om">Om spelet</a>, hur bedömningen fungerar och vad som sparas.
          </p>
        </section>
      </div>
    </section>
  );
}

function TemaVal() {
  const [tema, setTema] = useState<Tema>(lasTema);
  return (
    <fieldset className="g-kort tema-val">
      <legend>Färgtema</legend>
      <p className="small">Gäller bara i den här webbläsaren.</p>
      {TEMAN.map((t) => (
        <label key={t.id} className={`tema-rad tema-${t.id}`}>
          <input
            type="radio"
            name="tema"
            value={t.id}
            checked={tema === t.id}
            onChange={() => {
              setTema(t.id);
              sattTema(t.id);
            }}
          />
          <span className="tema-prov" aria-hidden="true" />
          <span>
            <strong>{t.namn}</strong>
            <span className="small">{t.text}</span>
          </span>
        </label>
      ))}
    </fieldset>
  );
}

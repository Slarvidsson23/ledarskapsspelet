// Vad hade ändrat ditt beslut? Samma dilemma med ett faktum ändrat. Spelaren väljer för båda lägena och ser
// sedan vad som skiljer. Bedöms inte och sparas inte: det är en övning i att se vilket faktum som avgör.
import { Ruta } from "./Design.tsx";
import { useState } from "react";
import type { Game } from "@ledarskapsspelet/engine";
import { course, kontrafakta, type Kontrafakta } from "@ledarskapsspelet/content";

export function oppnaLabb(game?: Game): Kontrafakta[] {
  if (!game) return [];
  return kontrafakta.filter((k) =>
    k.fall.some((f) => game.state.visited.some((id) => course.scenes[id]?.case === f)),
  );
}

export function Labb({ game, goto }: { game?: Game; goto: (hash: string) => void }) {
  const oppna = oppnaLabb(game);
  return (
    <section className="panel labb" aria-labelledby="labb-titel">
      <h2 id="labb-titel">Vad hade ändrat ditt beslut?</h2>
      <p className="lead">
        Samma dilemma, med ett faktum ändrat. Välj vad du gör i båda lägena och se sedan vad som skiljer.
        Ingenting här bedöms eller sparas.
      </p>
      {oppna.length === 0 && (
        <Ruta ton="nyckel" rubrik={`${kontrafakta.length} jämförelser väntar`} ikon="variant">
          <p>
            Varje jämförelse öppnas när du spelat ett av fallen den bygger på. Där ser du hur samma val kan
            vara rätt i ett läge och fel i ett annat.
          </p>
          <button className="btn primary" onClick={() => goto("kurser")}>
            Se fallen
          </button>
        </Ruta>
      )}
      {oppna.map((k) => (
        <Jamforelse key={k.id} k={k} />
      ))}
      {kontrafakta.length > oppna.length && oppna.length > 0 && (
        <p className="small">Fler jämförelser öppnas när du spelar fler fall.</p>
      )}
    </section>
  );
}

function Jamforelse({ k }: { k: Kontrafakta }) {
  const [val, setVal] = useState<[string | null, string | null]>([null, null]);
  const [visa, setVisa] = useState(false);
  const klart = val[0] && val[1];
  return (
    <article className="labb-fall" aria-labelledby={`${k.id}-t`}>
      <h3 id={`${k.id}-t`}>{k.titel}</h3>
      <p>{k.lage}</p>
      <div className="labb-lagen">
        {([0, 1] as const).map((i) => (
          <fieldset key={i}>
            <legend>
              <strong>Läge {i === 0 ? "A" : "B"}.</strong> {k.villkor[i]} {k.fraga}
            </legend>
            {k.alternativ.map((a) => {
              const bast = a.bast.includes(i);
              return (
                <label key={a.id} className={visa ? (bast ? "ratt" : val[i] === a.id ? "fel" : "") : ""}>
                  <input
                    type="radio"
                    name={`${k.id}-${i}`}
                    checked={val[i] === a.id}
                    disabled={visa}
                    onChange={() => setVal(i === 0 ? [a.id, val[1]] : [val[0], a.id])}
                  />
                  {a.text}
                  {visa && bast && <span className="small"> · passar bäst här</span>}
                </label>
              );
            })}
          </fieldset>
        ))}
      </div>
      {!visa ? (
        <button className="btn primary" disabled={!klart} onClick={() => setVisa(true)}>
          Visa vad som avgör
        </button>
      ) : (
        <div className="labb-svar" role="status">
          <p>
            {val[0] === val[1]
              ? "Du valde samma sak i båda lägena. "
              : "Du ändrade ditt val när faktumet ändrades. "}
            {k.alternativ.find((a) => a.bast.includes(0))?.id === val[0] &&
            k.alternativ.find((a) => a.bast.includes(1))?.id === val[1]
              ? "Och båda valen passar sitt läge."
              : "Jämför med det som passar bäst i varje läge."}
          </p>
          <p>{k.forklaring}</p>
          <button
            className="btn ghost small"
            onClick={() => {
              setVal([null, null]);
              setVisa(false);
            }}
          >
            Försök igen
          </button>
        </div>
      )}
    </article>
  );
}

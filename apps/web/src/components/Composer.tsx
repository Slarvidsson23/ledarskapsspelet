import { useEffect, useRef, useState } from "react";
import type { SceneView } from "@ledarskapsspelet/engine";

/** Utkastet sparas i webbläsaren, så att delvalen finns kvar om sidan laddas om innan meddelandet skickas. */
const UTKAST = "ledarskapslyftet.utkast.";
export function lasUtkast(nyckel: string): Record<string, string> | null {
  try {
    const x = localStorage.getItem(UTKAST + nyckel);
    return x ? (JSON.parse(x) as Record<string, string>) : null;
  } catch {
    return null;
  }
}
function sparaUtkast(nyckel: string, picks: Record<string, string> | null) {
  try {
    if (picks && Object.keys(picks).length > 0) localStorage.setItem(UTKAST + nyckel, JSON.stringify(picks));
    else localStorage.removeItem(UTKAST + nyckel);
  } catch {
    // Utan lagring finns utkastet bara medan sidan är öppen.
  }
}

interface Props {
  /** Scen, meddelande och läge i omgången: ett utkast hör till just den här gången meddelandet skrivs. */
  utkast: string;
  compose: SceneView["compose"][number];
  busy: boolean;
  preview: (picks: Record<string, string>) => string;
  onSend: (picks: Record<string, string>) => void;
  onCancel: () => void;
}

/** Spelaren sätter ihop sitt meddelande av delar. Inget är förvalt, så att inget alternativ signalerar rätt svar. */
export function Composer({ utkast, compose, busy, preview, onSend, onCancel }: Props) {
  // Ett sparat utkast gäller bara delar som fortfarande finns att välja.
  const [picks, setPicks] = useState<Record<string, string>>(() => {
    const u = lasUtkast(utkast) ?? {};
    return Object.fromEntries(
      Object.entries(u).filter(([slot, opt]) =>
        compose.slots.some((s) => s.id === slot && s.options.some((o) => o.id === opt)),
      ),
    );
  });
  useEffect(() => sparaUtkast(utkast, picks), [utkast, picks]);
  const form = useRef<HTMLFormElement>(null);
  // När byggaren öppnas hamnar fokus på första svarsalternativet, inte på sidan.
  useEffect(() => {
    form.current?.querySelector<HTMLInputElement>("input")?.focus();
  }, []);
  const done = compose.slots.every((s) => picks[s.id]);
  const text = preview(picks);

  return (
    <form
      ref={form}
      className="composer"
      onSubmit={(e) => {
        e.preventDefault();
        if (done) {
          sparaUtkast(utkast, null);
          onSend(picks);
        }
      }}
    >
      <div className="composer-head">
        <strong>{compose.label}</strong>
        {compose.detail && <span className="small">{compose.detail}</span>}
      </div>
      {compose.slots.map((s) => (
        <fieldset key={s.id} className="slot">
          <legend>{s.label}</legend>
          {s.options.map((o) => (
            <label key={o.id} className={picks[s.id] === o.id ? "opt on" : "opt"}>
              <input
                type="radio"
                name={`${compose.id}-${s.id}`}
                value={o.id}
                checked={picks[s.id] === o.id}
                onChange={() => setPicks({ ...picks, [s.id]: o.id })}
              />
              <span>{o.label}</span>
            </label>
          ))}
        </fieldset>
      ))}
      {/* På smal skärm ligger förhandsvisningen och skicka-knappen kvar i nederkant medan man väljer. */}
      <div className="composer-foot">
        <div className="bubble" aria-live="polite">
          <span className="small">
            Det här säger du
            {Object.keys(picks).length > 0 && !done && " · utkastet sparas i webbläsaren"}
          </span>
          <p>{text || "…"}</p>
        </div>
        <div className="composer-actions">
          <button type="submit" className="btn primary" disabled={!done || busy}>
            {done ? "Skicka" : `Välj i alla ${compose.slots.length} delar`}
          </button>
          <button type="button" className="btn ghost" onClick={onCancel}>
            Tillbaka
          </button>
        </div>
      </div>
    </form>
  );
}

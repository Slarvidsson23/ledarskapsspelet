import { useEffect, useRef, useState } from "react";
import type { SceneView } from "@ledarskapsspelet/engine";

interface Props {
  compose: SceneView["compose"][number];
  busy: boolean;
  preview: (picks: Record<string, string>) => string;
  onSend: (picks: Record<string, string>) => void;
  onCancel: () => void;
}

/** Spelaren sätter ihop sitt meddelande av delar. Inget är förvalt, så att inget alternativ signalerar rätt svar. */
export function Composer({ compose, busy, preview, onSend, onCancel }: Props) {
  const [picks, setPicks] = useState<Record<string, string>>({});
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
        if (done) onSend(picks);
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
          <span className="small">Det här säger du</span>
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

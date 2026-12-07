// Bedömarläget: två bedömare bedömer samma val oberoende av varandra, utan att se vem som spelade eller hur
// motorn bedömde. När båda har bedömt visas överensstämmelsen, som underlag för att förbättra matrisen innan
// bedömningen automatiseras.
import { useCallback, useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { LEVEL } from "./Panels.tsx";

interface Item {
  id: string;
  scene_title: string;
  case_id: string;
  clock: string;
  knew: string[];
  action: string;
  reflection: string | null;
  criteria: { key: string; label: string; lookFor: string }[];
}

interface Agreement {
  items: number;
  criteria: number;
  raters_exact: number;
  engine_exact: number;
  disagreements: {
    scene_title: string;
    label: string;
    engine: string;
    a: string;
    b: string;
    action: string;
  }[];
}

const LEVELS = ["visat", "delvis", "ej", "otillrackligt"] as const;

async function call<T>(client: SupabaseClient, path: string, body: Record<string, unknown> = {}): Promise<T> {
  const { data, error } = await client.functions.invoke(path, { body });
  if (error) throw new Error("Det gick inte att nå bedömningstjänsten.");
  return data as T;
}

export function Rating({ client }: { client: SupabaseClient }) {
  const [state, setState] = useState<{ isRater: boolean; userId: string; pending: number } | null>(null);
  const [item, setItem] = useState<Item | null | undefined>(undefined);
  const [levels, setLevels] = useState<Record<string, string>>({});
  const [note, setNote] = useState("");
  const [agreement, setAgreement] = useState<Agreement | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const { data } = await client.auth.getSession();
      if (!data.session) await client.auth.signInAnonymously();
      const s = await call<{ is_rater: boolean; user_id: string; pending: number }>(client, "rate/status");
      setState({ isRater: s.is_rater, userId: s.user_id, pending: s.pending });
      if (s.is_rater) {
        setItem((await call<{ item: Item | null }>(client, "rate/next")).item);
        setAgreement(await call<Agreement>(client, "rate/agreement"));
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }, [client]);

  useEffect(() => {
    void load();
  }, [load]);

  if (error) return <p role="alert">{error}</p>;
  if (!state) return <p className="center">Laddar …</p>;

  if (!state.isRater)
    return (
      <section className="panel">
        <h2>Bedömarläge</h2>
        <p>
          Du är inte registrerad som bedömare. Ge ditt id till den som administrerar piloten. Hen lägger till
          det med en rad i databasen.
        </p>
        <p>
          <code>{state.userId}</code>
        </p>
      </section>
    );

  const done = item ? item.criteria.every((c) => levels[c.key]) : false;

  return (
    <section className="panel" aria-labelledby="rate-title">
      <h2 id="rate-title">Bedömarläge</h2>
      <p className="lead">
        Bedöm valet utifrån vad spelaren visste då. Du ser inte vem som spelade, hur motorn bedömde eller vad
        den andra bedömaren tyckte. {state.pending} val väntar.
      </p>
      {item === null && <p>Inga fler val att bedöma just nu.</p>}
      {item && (
        <form
          className="rate-item"
          onSubmit={async (e) => {
            e.preventDefault();
            await call(client, "rate/submit", { item_id: item.id, levels, note });
            setLevels({});
            setNote("");
            await load();
          }}
        >
          <p className="small">
            {item.scene_title} · {item.clock}
          </p>
          <h3>Spelaren visste</h3>
          <ul>
            {item.knew.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
          <h3>Spelaren gjorde</h3>
          <p className="bubble">{item.action}</p>
          {item.reflection && (
            <>
              <h3>Spelarens motivering</h3>
              <p className="bubble">{item.reflection}</p>
            </>
          )}
          {item.criteria.map((c) => (
            <fieldset key={c.key} className="slot">
              <legend>
                {c.label} <span className="small">{c.lookFor}</span>
              </legend>
              {LEVELS.map((l) => (
                <label key={l} className={levels[c.key] === l ? "opt on" : "opt"}>
                  <input
                    type="radio"
                    name={c.key}
                    checked={levels[c.key] === l}
                    onChange={() => setLevels({ ...levels, [c.key]: l })}
                  />
                  <span>{LEVEL[l]}</span>
                </label>
              ))}
            </fieldset>
          ))}
          <label className="reflect">
            <span>Anteckning till matrisen (frivillig)</span>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} maxLength={1000} />
          </label>
          <button className="btn primary" disabled={!done}>
            Spara bedömningen
          </button>
        </form>
      )}
      {agreement && agreement.criteria > 0 && (
        <div className="agreement">
          <h3>Överensstämmelse</h3>
          <p>
            {agreement.items} val med två bedömningar, {agreement.criteria} kriteriebedömningar. Bedömarna
            helt överens: {Math.round(agreement.raters_exact * 100)} %. Motorn överens med båda:{" "}
            {Math.round(agreement.engine_exact * 100)} %.
          </p>
          {agreement.disagreements.length > 0 && (
            <table className="crits">
              <thead>
                <tr>
                  <th scope="col">Val</th>
                  <th scope="col">Kriterium</th>
                  <th scope="col">Motorn</th>
                  <th scope="col">Bedömare A</th>
                  <th scope="col">Bedömare B</th>
                </tr>
              </thead>
              <tbody>
                {agreement.disagreements.map((d, i) => (
                  <tr key={i}>
                    <td>
                      {d.scene_title}
                      <span className="small">{d.action}</span>
                    </td>
                    <td>{d.label}</td>
                    <td>{LEVEL[d.engine as keyof typeof LEVEL] ?? d.engine}</td>
                    <td>{LEVEL[d.a as keyof typeof LEVEL] ?? d.a}</td>
                    <td>{LEVEL[d.b as keyof typeof LEVEL] ?? d.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </section>
  );
}

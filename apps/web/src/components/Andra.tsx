// Så valde andra: hur spelarna fördelade sina val i samma scener. Bara första försöket räknas, och en scen visas
// först när minst fem spelare har valt där. Fördelningen säger vad andra gjorde, inte vad som var rätt.
import { useEffect, useState } from "react";
import type { Game } from "@ledarskapsspelet/engine";
import { course } from "@ledarskapsspelet/content";
import type { Konto } from "../lib/konto.ts";

export type Fordelning = Record<string, { n: number; val: Record<string, number> }>;

/** Scenerna där spelaren valt något, i den ordning hon kom dit. */
export function valdaScener(game: Game): string[] {
  const out: string[] = [];
  for (const l of game.state.log)
    if (l.kind === "val" && l.val && !out.includes(l.scene) && course.scenes[l.scene]?.case !== "knut")
      out.push(l.scene);
  return out;
}

/** Hämtar fördelningen för spelarens scener. Null i lokalt läge eller när den inte gick att hämta. */
export function useFordelning(konto: Konto | undefined, game: Game, grupp = false): Fordelning | null {
  const [f, setF] = useState<Fordelning | null>(null);
  const scener = valdaScener(game).slice(-100);
  const nyckel = scener.join(",");
  useEffect(() => {
    if (!konto || konto.kind !== "moln" || !nyckel) return;
    let aktiv = true;
    konto
      .anropa<{ fordelning: Fordelning }>("konto/valfordelning", {
        scener: nyckel.split(","),
        ...(grupp ? { grupp } : {}),
      })
      .then((r) => aktiv && setF(r.fordelning))
      .catch(() => aktiv && setF(null));
    return () => {
      aktiv = false;
    };
  }, [konto, nyckel, grupp]);
  return f;
}

export function SaValdeAndra({
  game,
  caseId,
  fordelning,
  grupp = false,
}: {
  game: Game;
  caseId: string;
  fordelning: Fordelning | null;
  /** Fördelningen gäller bara spelarna i den egna gruppen. */
  grupp?: boolean;
}) {
  if (!fordelning) return null;
  const scener = valdaScener(game).filter((id) => course.scenes[id]?.case === caseId && fordelning[id]);
  if (scener.length === 0) return null;
  const mina = (scen: string) =>
    new Set(game.state.log.filter((l) => l.scene === scen && l.val).map((l) => l.val as string));
  return (
    <details className="andra">
      <summary>{grupp ? "Så valde gruppen" : "Så valde andra"}</summary>
      <p className="small">
        Hur {grupp ? "de andra i din grupp" : "andra spelare"} valde i samma lägen, i sitt första försök. Det
        säger vad andra gjorde, inte vad som var rätt: bedömningen gäller hur väl valet passade läget. En scen
        visas när minst fem har valt där.
      </p>
      {scener.map((id) => {
        const sc = course.scenes[id]!;
        const d = fordelning[id]!;
        const egna = mina(id);
        const alternativ = (sc.choices ?? [])
          .map((c) => ({ id: c.id, label: c.label, k: d.val[c.id] ?? 0 }))
          .sort((a, b) => b.k - a.k);
        return (
          <section key={id} className="andra-scen" aria-labelledby={`andra-${id}`}>
            <h4 id={`andra-${id}`}>
              {sc.title} <span className="small">· {d.n} spelare</span>
            </h4>
            <ul>
              {alternativ.map((a) => {
                const p = Math.round((a.k / d.n) * 100);
                const ditt = egna.has(a.id);
                return (
                  <li key={a.id} className={ditt ? "ditt" : undefined}>
                    <span className="namn">
                      {a.label}
                      {ditt && <strong className="small"> · ditt val</strong>}
                    </span>
                    <span className="stapel-bakgrund" aria-hidden="true">
                      <span className="stapel" style={{ width: `${p}%` }} />
                    </span>
                    <span className="varde">{p} %</span>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </details>
  );
}

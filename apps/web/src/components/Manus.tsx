// Manusläsning för redaktörer: en fristående läsväg genom ett fall, utan spelprofil. Vägen står i adressen
// (#manus-FALL~val~val), så att redaktören kan återvända till samma väg och dela den. Villkor före starten
// (flaggor och kända fakta från tidigare fall) skrivs i en ruta och följer också med i adressen. Ingenting
// sparas, ingenting bedöms och ingenting skickas till spelservern.
import { useMemo, useState } from "react";
import { type Game, type Paragraph, availableChoices, newGame, step, view } from "@ledarskapsspelet/engine";
import { course } from "@ledarskapsspelet/content";
import { perspektivRubrik } from "../lib/genitiv.ts";

export interface ManusVag {
  fall: string;
  val: string[];
  villkor: string;
}

/** Läser en väg ur adressen: FALL~val~val och, efter ?, villkoren. */
export function lasVag(post: string | undefined): ManusVag {
  const [vag = "", villkor = ""] = (post ?? "").split("?");
  const [fall = "", ...val] = vag.split("~").filter(Boolean);
  return { fall, val, villkor: safeDecode(villkor) };
}

export function skrivVag(v: ManusVag): string {
  const vag = [v.fall, ...v.val].join("~");
  return `manus-${vag}${v.villkor.trim() ? `?${encodeURIComponent(v.villkor.trim())}` : ""}`;
}

function safeDecode(s: string) {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}

/**
 * Villkor före starten, en rad var: `flagga`, `flagga = värde`, `räknare = 3` eller `vet fakta` (spelaren vet
 * fakta). Värdena sätts i läget innan fallets första scen.
 */
export function medVillkor(game: Game, villkor: string): Game {
  const s = structuredClone(game.state);
  for (const rad of villkor
    .split("\n")
    .map((r) => r.trim())
    .filter(Boolean)) {
    const vet = /^vet\s+([a-z0-9_]+)$/.exec(rad);
    if (vet) {
      s.known.du = [...new Set([...(s.known.du ?? []), vet[1]!])];
      continue;
    }
    const m = /^([a-z0-9_:]+)\s*(?:=\s*(.+))?$/.exec(rad);
    if (!m) continue;
    const v = m[2]?.trim();
    s.flags[m[1]!] = v === undefined ? true : /^-?\d+$/.test(v) ? Number(v) : v;
  }
  return { state: s, stack: [] };
}

/** Spelar vägen: fallets första scen, villkoren och valen i ordning. Stannar vid första val som inte finns. */
export function spelaVag(v: ManusVag): { game: Game; fel: string | null; spelade: number } {
  const start =
    course.offers.find((o) => course.scenes[o.scene]?.case === v.fall)?.scene ?? `${v.fall}.start`;
  let game = medVillkor(newGame(course, start), v.villkor);
  let spelade = 0;
  for (const val of v.val) {
    try {
      game = step(course, game, { kind: "choose", seq: game.state.seq, choice: val });
      spelade++;
    } catch {
      return { game, fel: `Valet ”${val}” finns inte i ${game.state.scene} med de här villkoren.`, spelade };
    }
  }
  return { game, fel: null, spelade };
}

function Stycke({ p }: { p: Paragraph & { name?: string } }) {
  if (p.who)
    return (
      <p className="manus-replik">
        <strong>{p.name ?? p.who}:</strong> {p.text}
      </p>
    );
  if (p.kind === "efterord") return <p className="manus-efterord">{p.text}</p>;
  return <p className={p.kind ? `manus-${p.kind}` : undefined}>{p.text}</p>;
}

export function Manus({ post, goto }: { post?: string; goto: (hash: string) => void }) {
  const vag = lasVag(post);
  const [utkast, setUtkast] = useState(vag.villkor);
  const fall = useMemo(
    () =>
      Object.values(course.cases ?? {})
        .filter((c) => course.offers.some((o) => course.scenes[o.scene]?.case === c.id))
        .sort((a, b) => a.title.localeCompare(b.title, "sv")),
    [],
  );
  const { game, fel, spelade } = useMemo(
    () => (vag.fall ? spelaVag(vag) : { game: null, fel: null, spelade: 0 }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [post],
  );
  const g = (v: Partial<ManusVag>) => goto(skrivVag({ ...vag, ...v }));

  if (!vag.fall || !game)
    return (
      <section className="rum manus" aria-labelledby="manus-titel">
        <h1 id="manus-titel">Manusläsning</h1>
        <p>
          Läs ett fall som berättelse, utan spelprofil. Vägen står i adressen, så att du kan gå tillbaka till
          samma väg eller skicka den till någon annan. Inget sparas och inget bedöms.
        </p>
        <ul className="manus-fall">
          {fall.map((c) => (
            <li key={c.id}>
              <a href={`#${skrivVag({ fall: c.id, val: [], villkor: "" })}`}>{c.title}</a>{" "}
              <span className="small">{c.id}</span>
            </li>
          ))}
        </ul>
      </section>
    );

  const v = view(course, game);
  const alla = availableChoices(course, game.state);
  const synliga = new Set(v.choices.map((c) => c.id));
  const dolda = alla.filter((c) => !synliga.has(c.id));
  const titel = course.cases?.[vag.fall]?.title ?? vag.fall;

  return (
    <section className="rum manus" aria-labelledby="manus-titel">
      <p className="kicker">
        Manusläsning · <a href="#manus">Alla fall</a>
      </p>
      <h1 id="manus-titel">{titel}</h1>

      <details className="manus-villkor" open={Boolean(vag.villkor)}>
        <summary>Villkor före starten</summary>
        <p className="small">
          En rad var: <code>flagga</code>, <code>flagga = värde</code>, <code>räknare = 3</code> eller{" "}
          <code>vet fakta</code>. Till exempel <code>pb1_beslut = vardighet</code> eller{" "}
          <code>vet h1_anna_trott</code>.
        </p>
        <textarea rows={4} value={utkast} onChange={(e) => setUtkast(e.target.value)} aria-label="Villkor" />
        <button className="btn small" onClick={() => g({ villkor: utkast, val: [] })}>
          Läs från början med villkoren
        </button>
      </details>

      <ol className="manus-vag" aria-label="Vägen hittills">
        {vag.val.slice(0, spelade).map((x, i) => (
          <li key={i}>
            <a href={`#${skrivVag({ ...vag, val: vag.val.slice(0, i) })}`}>{x}</a>
          </li>
        ))}
      </ol>

      {fel && (
        <p className="fel" role="alert">
          {fel}
        </p>
      )}

      <article className="manus-scen">
        <p className="small">
          {v.sceneId} · {v.clock}
          {v.perspective ? ` · ${perspektivRubrik(v.perspective)}` : ""}
        </p>
        <h2>{v.title}</h2>
        {v.paragraphs.map((p, i) => (
          <Stycke key={i} p={p} />
        ))}
      </article>

      <div className="manus-val">
        {v.choices.map((c) => (
          <button key={c.id} className="btn" onClick={() => g({ val: [...vag.val.slice(0, spelade), c.id] })}>
            <span className="small">{c.id}</span> {c.label}
            {c.detail && <span className="manus-detalj">{c.detail}</span>}
          </button>
        ))}
        {dolda.length > 0 && (
          <p className="small">
            Dolda val som bara finns för äldre omgångar: {dolda.map((c) => c.id).join(", ")}.
          </p>
        )}
      </div>

      <p className="row">
        {spelade > 0 && (
          <a
            className="btn ghost small"
            href={`#${skrivVag({ ...vag, val: vag.val.slice(0, spelade - 1) })}`}
          >
            Ett steg tillbaka
          </a>
        )}
        <button
          className="btn ghost small"
          onClick={() =>
            void navigator.clipboard?.writeText(
              `${location.origin}${location.pathname}#${post ? `manus-${post}` : "manus"}`,
            )
          }
        >
          Kopiera länk till vägen
        </button>
      </p>
    </section>
  );
}

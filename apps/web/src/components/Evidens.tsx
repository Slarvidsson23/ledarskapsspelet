// Evidensbanken: forskningsregistrets poster i tre storlekar. Litet kort med nyckelinformation, mellanstort med
// källa, kategori och taggar, och en egen sida med allt. Alla tre bygger på samma post, så att påståendet och
// begränsningen alltid är desamma.
import { useMemo, useState } from "react";
import { course, evidence, tips, vardagsfraga } from "@ledarskapsspelet/content";
import { klasser, poster, post, type Klass, type Post } from "@ledarskapsspelet/ramverk";

const KLASSER: Klass[] = ["A", "B", "C", "D", "V"];

export interface Koppling {
  post: Post;
  /** Evidenskort i spelet som bygger på posten: påstående, begränsning och hur spelet använder det. */
  kort: typeof evidence;
  /** Fördjupningskort i spelet som hänvisar till posten. */
  fordjupning: { id: string; title: string }[];
  /** Kriterier som posten ger stöd åt, som "F1.K3". */
  crits: string[];
  /** Fall där kriterierna prövas. */
  fall: { id: string; title: string }[];
  /** Andra poster i samma område eller som nämns på samma kort. */
  relaterade: Post[];
}

export function kopplingar(id: string): Koppling | null {
  const p = post(id);
  if (!p) return null;
  const nr = Number(id);
  const kort = evidence.filter((e) => e.register.includes(nr));
  const fordjupning = Object.values(course.cards ?? {})
    .filter((c) => c.refs.includes(id))
    .map((c) => ({ id: c.id, title: c.title }));
  // Bara kriterier som ett evidenskort uttryckligen bygger på posten. Ett fördjupningskort kan vara läsning
  // för många kriterier utan att posten bär dem.
  const crits = [...new Set(kort.flatMap((e) => e.crits))].sort();
  const fall = course.offers
    .filter((o) => o.skill && o.crits?.some((c) => crits.includes(`${o.skill}.${c}`)))
    .map((o) => {
      const caseId = course.scenes[o.scene]?.case ?? o.id;
      return { id: caseId, title: course.cases?.[caseId]?.title ?? o.label };
    })
    .filter((f, i, xs) => xs.findIndex((x) => x.id === f.id) === i)
    .slice(0, 8);
  const sammaKort = new Set(
    [
      ...kort.flatMap((e) => e.register.map(String)),
      ...Object.values(course.cards ?? {})
        .filter((c) => c.refs.includes(id))
        .flatMap((c) => c.refs),
    ].filter((x) => x !== id),
  );
  const relaterade = [
    ...poster.filter((x) => sammaKort.has(x.id)),
    ...poster.filter((x) => x.omrade === p.omrade && x.id !== id && !sammaKort.has(x.id)),
  ].slice(0, 6);
  return { post: p, kort, fordjupning, crits, fall, relaterade };
}

const kritNamn = (k: string) => {
  const [s, c] = k.split(".");
  return course.skills[s ?? ""]?.criteria.find((x) => x.id === c)?.label ?? k;
};

function KlassMarke({ k }: { k: Klass }) {
  return (
    <span className={`klass klass-${k}`} title={klasser[k].betyder}>
      {k} · {klasser[k].namn}
    </span>
  );
}

/** Litet kort: nyckelinformation och en länk. Används vid återkopplingen och i listor. */
export function EvidensLiten({ id, goto }: { id: string; goto: (hash: string) => void }) {
  const p = post(id);
  if (!p) return null;
  return (
    <a
      className="evidens-liten"
      href={`#evidens-${id}`}
      onClick={(e) => {
        e.preventDefault();
        goto(`evidens-${id}`);
      }}
    >
      <KlassMarke k={p.klass} />
      <span className="evidens-namn">{p.namn}</span>
      <span className="small">{p.upphov}</span>
    </a>
  );
}

/** Mellanstort kort: källa, kategori, stöd, taggar och länk till sidan. */
export function EvidensMellan({ id, goto }: { id: string; goto: (hash: string) => void }) {
  const k = kopplingar(id);
  if (!k) return null;
  const p = k.post;
  return (
    <article className="evidens-mellan" aria-labelledby={`ev-${id}`}>
      <header>
        <KlassMarke k={p.klass} />
        <span className="small">{p.omrade}</span>
      </header>
      <h3 id={`ev-${id}`}>{p.namn}</h3>
      <p className="small">{p.upphov}</p>
      <p>{k.kort[0]?.claim ?? p.grund}</p>
      {(k.crits.length > 0 || p.pilot || p.foreslagen) && (
        <ul className="taggar-lista" aria-label="Taggar">
          {k.crits.map((c) => (
            <li key={c} className="tagg">
              {kritNamn(c)}
            </li>
          ))}
          {p.pilot && <li className="tagg">Pilotpost</li>}
          {p.foreslagen && <li className="tagg">Föreslaget tillägg</li>}
        </ul>
      )}
      <a
        href={`#evidens-${id}`}
        onClick={(e) => {
          e.preventDefault();
          goto(`evidens-${id}`);
        }}
      >
        Läs mer om {p.namn.toLowerCase()}
      </a>
    </article>
  );
}

/** Sidan: allt om en post, med visualisering av stödet, exempel ur spelet och relaterade poster. */
export function EvidensSida({ id, goto }: { id: string; goto: (hash: string) => void }) {
  const k = kopplingar(id);
  if (!k)
    return (
      <section className="panel">
        <h2>Posten finns inte</h2>
        <button className="btn ghost" onClick={() => goto("evidens")}>
          Till evidensbanken
        </button>
      </section>
    );
  const p = k.post;
  return (
    <section className="panel evidens-sida" aria-labelledby="ev-sida-titel">
      <p className="small">
        <a
          href="#evidens"
          onClick={(e) => {
            e.preventDefault();
            goto("evidens");
          }}
        >
          Evidensbanken
        </a>{" "}
        · {p.omrade}
      </p>
      <h2 id="ev-sida-titel">{p.namn}</h2>
      <p className="lead">{p.upphov}</p>

      <h3>Hur starkt är stödet?</h3>
      <ol className="klass-skala" aria-label={`Stöd: ${klasser[p.klass].namn}`}>
        {KLASSER.map((x) => (
          <li
            key={x}
            className={x === p.klass ? `klass-steg on klass-${x}` : "klass-steg"}
            aria-current={x === p.klass}
          >
            <strong>
              {x} · {klasser[x].namn}
            </strong>
            <span className="small">{klasser[x].betyder}</span>
          </li>
        ))}
      </ol>
      <p>
        <strong>Grund för klassningen.</strong> {p.grund}
      </p>
      <p>
        <strong>Vad det får användas till i spelet.</strong> {klasser[p.klass].far}
      </p>

      {k.kort.length > 0 && (
        <>
          <h3>Vad källan stödjer, och var gränsen går</h3>
          {k.kort.map((e) => (
            <div key={e.id} className="evidens-pastaende">
              <p>
                <strong>Påstående.</strong> {e.claim}
              </p>
              <p>
                <strong>Begränsning.</strong> {e.limits}
              </p>
              <p>
                <strong>Exempel ur spelet.</strong> {e.design}
              </p>
              <p className="small">Källor: {e.sources}</p>
            </div>
          ))}
        </>
      )}

      {k.crits.length > 0 && (
        <>
          <h3>Det här tränar du i spelet</h3>
          <ul>
            {k.crits.map((c) => (
              <li key={c}>
                <strong>{kritNamn(c)}.</strong> {vardagsfraga[c] ?? ""}
                {tips[c]?.vardag && <span className="small"> Att pröva i vardagen: {tips[c]!.vardag}</span>}
              </li>
            ))}
          </ul>
        </>
      )}
      {k.fall.length > 0 && (
        <>
          <h3>Fall där det prövas</h3>
          <ul className="taggar-lista">
            {k.fall.map((f) => (
              <li key={f.id} className="tagg">
                {f.title}
              </li>
            ))}
          </ul>
        </>
      )}
      {k.fordjupning.length > 0 && (
        <>
          <h3>Fördjupning i spelet</h3>
          <ul>
            {k.fordjupning.map((f) => (
              <li key={f.id}>{f.title}</li>
            ))}
          </ul>
        </>
      )}
      {k.relaterade.length > 0 && (
        <>
          <h3>Närliggande</h3>
          <div className="evidens-rad">
            {k.relaterade.map((r) => (
              <EvidensLiten key={r.id} id={r.id} goto={goto} />
            ))}
          </div>
        </>
      )}
      <p className="small varning-not">
        Klassningen är ett utkast utifrån forskningsläget och ska granskas mot källan av en ämnesgranskare
        innan den bär publicerat innehåll. Spelet bygger inga kort på källor som ingen har läst.
      </p>
    </section>
  );
}

/** Evidensbanken: sök, filtrera på stöd och område, och visa bara det spelet använder. */
export function EvidensBank({ goto }: { goto: (hash: string) => void }) {
  const [q, setQ] = useState("");
  const [klass, setKlass] = useState<Klass | "">("");
  const [omrade, setOmrade] = useState("");
  const [anvands, setAnvands] = useState(false);
  const omraden = useMemo(() => [...new Set(poster.map((p) => p.omrade))].sort(), []);
  const iSpelet = useMemo(
    () => new Set(poster.filter((p) => (kopplingar(p.id)?.crits.length ?? 0) > 0).map((p) => p.id)),
    [],
  );
  const lista = poster.filter(
    (p) =>
      (!klass || p.klass === klass) &&
      (!omrade || p.omrade === omrade) &&
      (!anvands || iSpelet.has(p.id)) &&
      (!q || `${p.namn} ${p.upphov} ${p.grund} ${p.omrade}`.toLowerCase().includes(q.toLowerCase())),
  );
  const perKlass = KLASSER.map((k) => ({ k, n: poster.filter((p) => p.klass === k).length }));
  const max = Math.max(...perKlass.map((x) => x.n));
  return (
    <section className="panel" aria-labelledby="bank-titel">
      <h2 id="bank-titel">Evidensbanken</h2>
      <p className="lead">
        Forskning, teorier och praktiska modeller bakom spelet, från flera närliggande områden. Varje post
        visar hur starkt stödet är och vad det får användas till. {poster.length} poster.
      </p>
      <figure className="klass-fordelning">
        <figcaption className="small">Posterna efter stöd</figcaption>
        <ul>
          {perKlass.map(({ k, n }) => (
            <li key={k}>
              <button
                className={klass === k ? "klass-stapel on" : "klass-stapel"}
                aria-pressed={klass === k}
                onClick={() => setKlass(klass === k ? "" : k)}
              >
                <span
                  className={`stapel klass-${k}`}
                  style={{ width: `${(n / max) * 100}%` }}
                  aria-hidden="true"
                />
                <span>
                  {k} · {klasser[k].namn}: {n}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </figure>
      <div className="filter" role="search">
        <label>
          Sök
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="t.ex. trygghet"
          />
        </label>
        <label>
          Område
          <select value={omrade} onChange={(e) => setOmrade(e.target.value)}>
            <option value="">Alla</option>
            {omraden.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </label>
        <label className="check">
          <input type="checkbox" checked={anvands} onChange={(e) => setAnvands(e.target.checked)} />
          Bara det spelet tränar
        </label>
      </div>
      <p className="small" role="status">
        {lista.length} av {poster.length} poster.
      </p>
      <div className="evidens-grid">
        {lista.map((p) => (
          <EvidensMellan key={p.id} id={p.id} goto={goto} />
        ))}
      </div>
    </section>
  );
}

/** Poster som stöder ett kriterium, för en liten not vid återkopplingen. */
export function posterFor(crit: string): string[] {
  const fran = evidence.filter((e) => e.crits.includes(crit)).flatMap((e) => e.register.map(String));
  return [...new Set(fran)].filter((id) => post(id)).slice(0, 2);
}

// Evidensbanken: forskningsregistrets poster i tre storlekar. Litet kort med nyckelinformation, mellanstort med
// källa, kategori och taggar, och en egen sida med allt. Alla tre bygger på samma post, så att påståendet och
// begränsningen alltid är desamma.
import { useMemo, useState } from "react";
import { begrepp, course, evidence, tips, vardagsfraga } from "@ledarskapsspelet/content";
import { evidensText, klasser, poster, post, type Klass, type Post } from "@ledarskapsspelet/ramverk";
import { AktivaFilter, KLASSFARG, Tagg, omradeFarg } from "./Tagg.tsx";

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
      {evidensText[id] && <span className="evidens-kort">{evidensText[id]!.kort}</span>}
    </a>
  );
}

/** Mellanstort kort: källa, kategori, stöd, taggar och länk till sidan. Taggarna filtrerar banken. */
export function EvidensMellan({
  id,
  goto,
  filtrera,
}: {
  id: string;
  goto: (hash: string) => void;
  filtrera?: {
    omrade: (o: string) => void;
    klass: (k: Klass) => void;
    valt?: { omrade?: string; klass?: string };
  };
}) {
  const k = kopplingar(id);
  if (!k) return null;
  const p = k.post;
  const t = evidensText[id];
  return (
    <article
      className="evidens-mellan"
      aria-labelledby={`ev-${id}`}
      style={{ "--k": omradeFarg(p.omrade) } as React.CSSProperties}
    >
      <header className="taggrad">
        <Tagg
          farg={KLASSFARG[p.klass]}
          title={klasser[p.klass].betyder}
          vald={filtrera?.valt?.klass === p.klass}
          onClick={filtrera ? () => filtrera.klass(p.klass) : undefined}
        >
          {p.klass} · {klasser[p.klass].namn}
        </Tagg>
        <Tagg
          farg={omradeFarg(p.omrade)}
          vald={filtrera?.valt?.omrade === p.omrade}
          onClick={filtrera ? () => filtrera.omrade(p.omrade) : undefined}
        >
          {p.omrade}
        </Tagg>
      </header>
      <h3 id={`ev-${id}`}>{p.namn}</h3>
      <p className="small">{p.upphov}</p>
      <p>{t?.kort ?? k.kort[0]?.claim ?? p.grund}</p>
      {(k.crits.length > 0 || p.pilot || p.foreslagen) && (
        <ul className="taggar-lista" aria-label="Taggar">
          {k.crits.map((c) => (
            <li key={c} className="tagg">
              Tränas: {kritNamn(c)}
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
  const t = evidensText[id];
  const relBegrepp = begrepp.filter((b) => b.poster.includes(id));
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
      <p className="small ev-upphov">
        {p.upphov} · <Tagg farg={omradeFarg(p.omrade)}>{p.omrade}</Tagg>{" "}
        <Tagg farg={KLASSFARG[p.klass]}>
          {p.klass} · {klasser[p.klass].namn}
        </Tagg>
      </p>
      {t && <p className="lead">{t.kort}</p>}
      {t && (
        <div className="g-rad ev-text">
          <div className="g-kolumn bred">
            <section className="g-kort" aria-labelledby="ev-vad">
              <h3 id="ev-vad">Vad det handlar om</h3>
              <p>{t.beskrivning}</p>
            </section>
            <section className="g-kort" aria-labelledby="ev-ex">
              <h3 id="ev-ex">I vardagen</h3>
              <p>{t.exempel}</p>
            </section>
            {t.missforstand && (
              <section className="g-kort varning-kort" aria-labelledby="ev-miss">
                <h3 id="ev-miss">Vanligt missförstånd</h3>
                <p>{t.missforstand}</p>
              </section>
            )}
          </div>
          <div className="g-kolumn">
            <section className="g-kort bokmarkt" aria-labelledby="ev-tank">
              <p className="kicker" id="ev-tank">
                Att tänka vidare på
              </p>
              <p className="fraga-stor">{t.fraga}</p>
              <p>
                <strong>Pröva:</strong> {t.prova}
              </p>
            </section>
            {relBegrepp.length > 0 && (
              <section className="g-kort" aria-labelledby="ev-begr">
                <h3 id="ev-begr">Begrepp</h3>
                <div className="taggrad">
                  {relBegrepp.map((b) => (
                    <a key={b.id} className="begrepp-lank" href={`#begrepp-${b.id}`}>
                      {b.term}
                    </a>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      )}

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
      {t && (
        <>
          <h3>Referenser</h3>
          <ol className="referenser">
            {t.referenser.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ol>
          <p className="small">
            Texten är återgiven med egna ord, utan citat. Referenserna är sammanställda ur kännedom om
            litteraturen och ska kontrolleras mot källan, liksom klassningen.
          </p>
        </>
      )}
      <p className="small varning-not">
        Klassningen är ett utkast utifrån forskningsläget och ska granskas mot källan av en ämnesgranskare
        innan den bär publicerat innehåll. Spelet bygger inga kort på källor som ingen har läst.
      </p>
    </section>
  );
}

/** Evidensbanken: sök, filtrera på stöd och område med färgade taggar, sortera, och visa det spelet använder. */
type Sortering = "klass" | "namn" | "omrade";
export function EvidensBank({ goto }: { goto: (hash: string) => void }) {
  const [q, setQ] = useState("");
  const [klass, setKlass] = useState<Klass | "">("");
  const [omrade, setOmrade] = useState("");
  const [anvands, setAnvands] = useState(false);
  const [sort, setSort] = useState<Sortering>("klass");
  const omraden = useMemo(() => [...new Set(poster.map((p) => p.omrade))], []);
  const iSpelet = useMemo(
    () => new Set(poster.filter((p) => (kopplingar(p.id)?.crits.length ?? 0) > 0).map((p) => p.id)),
    [],
  );
  const fraga = q.trim().toLocaleLowerCase("sv");
  const lista = poster
    .filter(
      (p) =>
        (!klass || p.klass === klass) &&
        (!omrade || p.omrade === omrade) &&
        (!anvands || iSpelet.has(p.id)) &&
        (!fraga ||
          `${p.namn} ${p.upphov} ${p.grund} ${p.omrade} ${evidensText[p.id]?.kort ?? ""} ${evidensText[p.id]?.beskrivning ?? ""}`
            .toLocaleLowerCase("sv")
            .includes(fraga)),
    )
    .sort((a, b) =>
      sort === "namn"
        ? a.namn.localeCompare(b.namn, "sv")
        : sort === "omrade"
          ? omraden.indexOf(a.omrade) - omraden.indexOf(b.omrade) || a.namn.localeCompare(b.namn, "sv")
          : KLASSER.indexOf(a.klass) - KLASSER.indexOf(b.klass) || a.namn.localeCompare(b.namn, "sv"),
    );
  const perKlass = KLASSER.map((k) => ({ k, n: poster.filter((p) => p.klass === k).length }));
  const max = Math.max(...perKlass.map((x) => x.n));
  const aktiva = [
    ...(klass
      ? [{ nyckel: "klass", etikett: `${klass} · ${klasser[klass].namn}`, farg: KLASSFARG[klass] }]
      : []),
    ...(omrade ? [{ nyckel: "omrade", etikett: omrade, farg: omradeFarg(omrade) }] : []),
    ...(anvands ? [{ nyckel: "anvands", etikett: "Det spelet tränar", farg: "#7a6a5a" }] : []),
  ];
  return (
    <section className="panel evidensbank" aria-labelledby="bank-titel">
      <h2 id="bank-titel">Evidensbanken</h2>
      <p className="lead">
        Forskning, teorier och praktiska modeller bakom spelet, från flera närliggande områden. Varje post
        förklarar idén, ger ett exempel och en fråga att tänka vidare på, och visar hur starkt stödet är och
        vad det får användas till. {poster.length} poster.
      </p>
      <figure className="klass-fordelning">
        <figcaption className="small">Posterna efter stöd. Klicka för att visa bara en klass.</figcaption>
        <ul>
          {perKlass.map(({ k, n }) => (
            <li key={k}>
              <button
                className={klass === k ? "klass-stapel on" : "klass-stapel"}
                aria-pressed={klass === k}
                onClick={() => setKlass(klass === k ? "" : k)}
              >
                <span
                  className="stapel"
                  style={{ width: `${(n / max) * 100}%`, background: KLASSFARG[k] }}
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
      <div className="register-sok" role="search">
        <label htmlFor="bank-q" className="sr-only">
          Sök i evidensbanken
        </label>
        <input
          id="bank-q"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Sök, t.ex. trygghet, förtroende eller Edmondson"
        />
      </div>
      <div className="taggrad" role="group" aria-label="Område">
        {omraden.map((o) => (
          <Tagg
            key={o}
            farg={omradeFarg(o)}
            vald={omrade === o}
            onClick={() => setOmrade(omrade === o ? "" : o)}
          >
            {o} <span className="tg-antal">{poster.filter((p) => p.omrade === o).length}</span>
          </Tagg>
        ))}
      </div>
      <div className="sortrad">
        <label className="check">
          <input type="checkbox" checked={anvands} onChange={(e) => setAnvands(e.target.checked)} />
          Bara det spelet tränar
        </label>
        <label>
          Sortera{" "}
          <select value={sort} onChange={(e) => setSort(e.target.value as Sortering)}>
            <option value="klass">Efter stöd, starkast först</option>
            <option value="namn">A–Ö</option>
            <option value="omrade">Efter område</option>
          </select>
        </label>
      </div>
      <AktivaFilter
        filter={aktiva}
        ta={(n) => (n === "klass" ? setKlass("") : n === "omrade" ? setOmrade("") : setAnvands(false))}
        rensa={() => {
          setKlass("");
          setOmrade("");
          setAnvands(false);
        }}
      />
      <p className="small" role="status">
        {lista.length} av {poster.length} poster.
      </p>
      <div className="evidens-grid">
        {lista.map((p) => (
          <EvidensMellan
            key={p.id}
            id={p.id}
            goto={goto}
            filtrera={{
              omrade: (o) => setOmrade(omrade === o ? "" : o),
              klass: (k) => setKlass(klass === k ? "" : k),
              valt: { omrade, klass },
            }}
          />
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

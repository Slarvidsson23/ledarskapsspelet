// Evidensbanken: forskningsregistrets poster i tre storlekar. Litet kort med nyckelinformation, mellanstort med
// källa, kategori och taggar, och en egen sida med allt. Alla tre bygger på samma post, så att påståendet och
// begränsningen alltid är desamma.
import { useMemo, useState } from "react";
import { begrepp, tips, vardagsfraga } from "@ledarskapsspelet/content";
import { GRANSKNINGSMETOD, granskning, klasser, poster, type Klass } from "@ledarskapsspelet/ramverk";
import { evidensText, fordjupning } from "@ledarskapsspelet/ramverk/evidenstext";
import { EvidensLiten, kopplingar, kritNamn } from "./EvidensLiten.tsx";
import { AktivaFilter, KLASSFARG, Tagg, omradeFarg, registerLank } from "./Tagg.tsx";

const KLASSER: Klass[] = ["A", "B", "C", "D", "V"];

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
  const gr = granskning(id);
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
        {p.upphov} ·{" "}
        <Tagg
          farg={omradeFarg(p.omrade)}
          href={registerLank("omrade", p.omrade)}
          title="All forskning i området"
        >
          {p.omrade}
        </Tagg>{" "}
        <Tagg
          farg={KLASSFARG[p.klass]}
          href={registerLank("klass", p.klass)}
          title="All forskning med samma stöd"
        >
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
            {fordjupning[p.id] && (
              <section className="g-kort fordjupning" aria-labelledby="ev-fordj">
                <h3 id="ev-fordj">Fördjupning</h3>
                <h4>Så har det undersökts</h4>
                <p>{fordjupning[p.id]!.studier}</p>
                <h4>I praktiken</h4>
                <p>{fordjupning[p.id]!.praktik}</p>
                <h4>Var gränserna går</h4>
                <p>{fordjupning[p.id]!.granser}</p>
              </section>
            )}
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
              <li key={f.id}>
                <a className="tagg" href={`#kurs-${f.id}`} title="Om fallet">
                  {f.title}
                </a>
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
            {t.referenser.map((r, i) => {
              const doi = gr.g?.doi[i];
              return (
                <li key={r}>
                  {r}{" "}
                  {doi && (
                    <a href={`https://doi.org/${doi}`} rel="noreferrer" target="_blank">
                      doi:{doi}
                    </a>
                  )}
                </li>
              );
            })}
          </ol>
          <aside className={`granskning g-${gr.status}`} aria-label="Granskning">
            {gr.g ? (
              <>
                <p>
                  <strong>{gr.status === "rattad" ? "Granskad och rättad" : "Granskad"}</strong> {gr.g.datum}.{" "}
                  {GRANSKNINGSMETOD}
                </p>
                {gr.g.anmarkning && <p className="small">{gr.g.anmarkning}</p>}
              </>
            ) : (
              <p>
                <strong>Inte granskad än.</strong> Texten är återgiven med egna ord, utan citat. Referenserna
                är sammanställda ur kännedom om litteraturen och ska kontrolleras mot källan, liksom
                klassningen.
              </p>
            )}
          </aside>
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
  const [granskad, setGranskad] = useState(false);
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
        (!granskad || granskning(p.id).status !== "ej") &&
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
    ...(granskad ? [{ nyckel: "granskad", etikett: "Granskade", farg: "#2f8a6b" }] : []),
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
        <label className="check">
          <input type="checkbox" checked={granskad} onChange={(e) => setGranskad(e.target.checked)} />
          Bara granskade ({poster.filter((p) => granskning(p.id).status !== "ej").length})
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
        ta={(n) =>
          n === "klass"
            ? setKlass("")
            : n === "omrade"
              ? setOmrade("")
              : n === "granskad"
                ? setGranskad(false)
                : setAnvands(false)
        }
        rensa={() => {
          setKlass("");
          setOmrade("");
          setAnvands(false);
          setGranskad(false);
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

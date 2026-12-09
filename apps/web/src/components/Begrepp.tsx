// Begreppsbanken: orden spelet använder, med förklaring, exempel ur fallen, varför det spelar roll och
// forskningen bakom. En egen sida per begrepp.
import { useState } from "react";
import { BEGREPP_KATEGORIER, begrepp, begreppMedId } from "@ledarskapsspelet/content";
import { EvidensLiten } from "./EvidensLiten.tsx";
import { AktivaFilter, Tagg, kategoriFarg, registerLank } from "./Tagg.tsx";

export function BegreppBank() {
  const [q, setQ] = useState("");
  const [kat, setKat] = useState<string | null>(null);
  const fraga = q.trim().toLocaleLowerCase("sv");
  const lista = begrepp
    .filter(
      (b) =>
        (!kat || b.kategori === kat) &&
        (!fraga || `${b.term} ${b.kort} ${b.forklaring}`.toLocaleLowerCase("sv").includes(fraga)),
    )
    .sort((a, b) => a.term.localeCompare(b.term, "sv"));
  return (
    <section className="rum begreppsbank" aria-labelledby="begrepp-titel">
      <p className="kicker">Register</p>
      <h1 id="begrepp-titel">Begreppen</h1>
      <p className="lead">
        Orden spelet använder, förklarade med exempel ur fallen och kopplade till forskningen.{" "}
        {begrepp.length} begrepp i {BEGREPP_KATEGORIER.length} kategorier.
      </p>
      <div className="register-sok" role="search">
        <label htmlFor="begrepp-q" className="sr-only">
          Sök bland begreppen
        </label>
        <input
          id="begrepp-q"
          type="search"
          placeholder="Sök bland begreppen"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>
      <div className="taggrad" role="group" aria-label="Kategori">
        {BEGREPP_KATEGORIER.map((k) => (
          <Tagg key={k} farg={kategoriFarg(k)} vald={kat === k} onClick={() => setKat(kat === k ? null : k)}>
            {k} <span className="tg-antal">{begrepp.filter((b) => b.kategori === k).length}</span>
          </Tagg>
        ))}
      </div>
      <AktivaFilter
        filter={kat ? [{ nyckel: kat, etikett: kat, farg: kategoriFarg(kat) }] : []}
        ta={() => setKat(null)}
        rensa={() => setKat(null)}
      />
      <p className="small" role="status">
        {lista.length} av {begrepp.length} begrepp.
      </p>
      <ul className="begrepp-grid">
        {lista.map((b) => (
          <li
            key={b.id}
            className="begrepp-kort"
            style={{ "--k": kategoriFarg(b.kategori) } as React.CSSProperties}
          >
            <a href={`#begrepp-${b.id}`} className="begrepp-term">
              {b.term}
            </a>
            <p>{b.kort}</p>
            <Tagg
              farg={kategoriFarg(b.kategori)}
              vald={kat === b.kategori}
              onClick={() => setKat(b.kategori)}
            >
              {b.kategori}
            </Tagg>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function BegreppSida({ id, goto }: { id: string; goto: (hash: string) => void }) {
  const b = begreppMedId(id);
  if (!b)
    return (
      <section className="rum">
        <h1>Begreppet finns inte</h1>
        <a href="#begrepp">Till begreppen</a>
      </section>
    );
  return (
    <article className="rum begrepp-sida" aria-labelledby="begrepp-sida-titel">
      <p className="small">
        <a href="#begrepp">Begreppen</a> ·{" "}
        <Tagg
          farg={kategoriFarg(b.kategori)}
          href={registerLank("kategori", b.kategori)}
          title="Alla begrepp i kategorin"
        >
          {b.kategori}
        </Tagg>
      </p>
      <h1 id="begrepp-sida-titel">{b.term}</h1>
      <p className="lead">{b.kort}</p>
      <div className="g-rad">
        <div className="g-kolumn bred">
          <section className="g-kort" aria-labelledby="bs-vad">
            <h2 id="bs-vad">Vad det betyder</h2>
            <p>{b.forklaring}</p>
          </section>
          <section className="g-kort" aria-labelledby="bs-ex">
            <h2 id="bs-ex">Exempel ur spelet</h2>
            <p>{b.exempel}</p>
          </section>
          <section className="g-kort" aria-labelledby="bs-varfor">
            <h2 id="bs-varfor">Varför det spelar roll</h2>
            <p>{b.varfor}</p>
          </section>
        </div>
        <div className="g-kolumn">
          <section className="g-kort bokmarkt" aria-labelledby="bs-fraga">
            <p className="kicker" id="bs-fraga">
              Att ta med sig
            </p>
            <p className="fraga-stor">{b.fraga}</p>
          </section>
          {b.relaterat.length > 0 && (
            <section className="g-kort" aria-labelledby="bs-rel">
              <h2 id="bs-rel">Närliggande begrepp</h2>
              <ul className="g-lista">
                {b.relaterat.map((r) => {
                  const x = begreppMedId(r);
                  return x ? (
                    <li key={r}>
                      <span className="g-lista-text">
                        <a href={`#begrepp-${r}`}>{x.term}</a>
                        <span className="small">{x.kort}</span>
                      </span>
                    </li>
                  ) : null;
                })}
              </ul>
            </section>
          )}
          {b.poster.length > 0 && (
            <section className="g-kort" aria-labelledby="bs-forsk">
              <h2 id="bs-forsk">Forskningen bakom</h2>
              <div className="evidens-rad">
                {b.poster.map((p) => (
                  <EvidensLiten key={p} id={p} goto={goto} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </article>
  );
}

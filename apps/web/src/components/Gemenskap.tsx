// Din grupp: kompisgäng och team skapar en egen grupp, delar koden och ser varandras framgångar. Flödet visar
// bara alias för dem som valt att synas på topplistan, och bara sådant de gjort: klara fall, medaljer och diplom.
import { useEffect, useState } from "react";
import type { Konto, KontoLage } from "../lib/konto.ts";
import { KontoFel } from "../lib/konto.ts";
import { Ikon, Ruta } from "./Design.tsx";

export interface Gruppflode {
  grupp: string;
  egen: boolean;
  medlemmar: number;
  rader: {
    alias: string;
    du: boolean;
    klara: number;
    medaljer: number;
    diplom: number;
    utveckling: number | null;
    senast: string | null;
  }[];
}

export function GruppKort({
  konto,
  lage,
  uppdatera,
}: {
  konto: Konto;
  lage: KontoLage;
  uppdatera: () => void;
}) {
  if (lage.kind !== "moln") return null;
  const grupp = lage.profil?.grupp ?? null;
  return (
    <section className="g-kort gruppkort" aria-labelledby="gruppkort-titel">
      <h2 id="gruppkort-titel">
        <Ikon namn="relationer" storlek={20} /> Din grupp
      </h2>
      {grupp ? (
        <MinGrupp konto={konto} namn={grupp.namn} kod={grupp.kod} />
      ) : (
        <SkapaGrupp konto={konto} uppdatera={uppdatera} />
      )}
      <p className="small">
        Ska ni spela samtidigt i ett rum? <a href="#grupp">Starta ett pass i gruppläget</a>.
      </p>
    </section>
  );
}

function MinGrupp({ konto, namn, kod }: { konto: Konto; namn: string; kod: string }) {
  const [flode, setFlode] = useState<Gruppflode | null>(null);
  const [kopierad, setKopierad] = useState(false);
  useEffect(() => {
    let aktiv = true;
    konto
      .anropa<{ flode: Gruppflode | null }>("konto/gruppflode", {})
      .then((r) => aktiv && setFlode(r.flode))
      .catch(() => aktiv && setFlode(null));
    return () => {
      aktiv = false;
    };
  }, [konto]);
  return (
    <>
      <Ruta ton="nyckel" rubrik={namn} ikon="relationer">
        <p className="gruppkod-rad">
          Bjud in med koden <strong className="gruppkod">{kod}</strong>
          <button
            className="btn small ghost"
            onClick={() => {
              void navigator.clipboard?.writeText(kod).then(() => setKopierad(true));
            }}
          >
            {kopierad ? "Kopierad" : "Kopiera"}
          </button>
        </p>
        <p className="small">
          Den som går med skriver koden under Profil. {flode ? `Ni är ${flode.medlemmar} i gruppen.` : ""}
        </p>
      </Ruta>
      {flode && flode.rader.length > 0 && (
        <>
          <h3>Framgångar i gruppen</h3>
          <ul className="gruppflode">
            {flode.rader.map((r) => (
              <li key={r.alias} className={r.du ? "du" : undefined}>
                <span className="flode-alias">
                  {r.alias}
                  {r.du && <span className="small"> (du)</span>}
                </span>
                <span className="flode-tal" title="Klara fall">
                  <Ikon namn="kapitel" storlek={15} /> {r.klara}
                </span>
                <span className="flode-tal" title="Medaljer">
                  <Ikon namn="nyckel" storlek={15} /> {r.medaljer}
                </span>
                <span className="flode-tal" title="Diplom">
                  <Ikon namn="lar" storlek={15} /> {r.diplom}
                </span>
                <span className="small">{r.senast ? `senast ${r.senast}` : ""}</span>
              </li>
            ))}
          </ul>
          <p className="small">
            Klara fall, medaljer och diplom, för dem som valt att synas på topplistan. Inga bedömningar av
            enskilda val visas.
          </p>
        </>
      )}
      {flode && flode.rader.length === 0 && (
        <p className="small">
          Ingen i gruppen syns i flödet än. Välj ett alias och att synas på topplistan under Poäng, så ser ni
          varandras framgångar.
        </p>
      )}
    </>
  );
}

function SkapaGrupp({ konto, uppdatera }: { konto: Konto; uppdatera: () => void }) {
  const [namn, setNamn] = useState("");
  const [fel, setFel] = useState<string | null>(null);
  return (
    <>
      <p>
        Spela med kollegor eller vänner: skapa en grupp och dela koden. Ni får en egen topplista, ett
        gemensamt mål och ser varandras framgångar.
      </p>
      <form
        className="rad-form"
        onSubmit={async (e) => {
          e.preventDefault();
          setFel(null);
          try {
            await konto.anropa("konto/grupp/skapa", { namn });
            uppdatera();
          } catch (x) {
            setFel(x instanceof KontoFel ? x.message : "Det gick inte att skapa gruppen.");
          }
        }}
      >
        <label className="falt">
          <span>Gruppens namn</span>
          <input
            value={namn}
            maxLength={40}
            onChange={(e) => setNamn(e.target.value)}
            placeholder="Fredagslaget"
          />
        </label>
        <button className="btn small" disabled={namn.trim().length < 2}>
          Skapa gruppen
        </button>
      </form>
      {fel && <p role="alert">{fel}</p>}
      <p className="small">Har du fått en kod? Skriv den under Profil.</p>
    </>
  );
}

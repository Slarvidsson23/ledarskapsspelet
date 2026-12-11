// Poäng och topplista i Ex libris. Poängen ger en graderad bild av framgång: valen ger 3, 1 eller 0 per
// kriterium, engagemang ger tillägg. Spelaren ser sina egna poäng direkt (samma motor som servern). I molnläget
// kan hon välja att synas på topplistan med ett alias; listan rangordnar utveckling, inte nivå. Den som är med
// i en testgrupp kan också se gruppens lista.
import { useCallback, useEffect, useState } from "react";
import { poang, POANGREGLER, type Game } from "@ledarskapsspelet/engine";
import { course } from "@ledarskapsspelet/content";
import { poangregler } from "@ledarskapsspelet/ramverk";
import type { Konto, KontoLage, Profil, Topplista } from "../lib/konto.ts";

const tecken = (n: number) => (n > 0 ? `+${n.toLocaleString("sv-SE")}` : n.toLocaleString("sv-SE"));

export function PoangKort({
  game,
  konto,
  lage,
  sattProfil,
}: {
  game: Game;
  konto: Konto;
  lage: KontoLage;
  sattProfil: (p: Profil) => void;
}) {
  const p = poang(course, game.state);
  const max = POANGREGLER.niva.visat;
  return (
    <section className="g-kort poang" aria-labelledby="poang-titel">
      <h2 id="poang-titel">Poäng</h2>
      <p className="poang-total">
        <strong>{p.total}</strong> poäng
        <span className="small">
          {" "}
          · {p.val} för valen, {p.engagemang} för engagemanget · {p.fall} fall
        </span>
      </p>
      <p className="small">
        Poängen räknas ur hur du läste läget i valen, aldrig ur hur berättelsen slutade. Varje fall räknas en
        gång, med ditt senaste försök. Poängen påverkar inte intyg eller diplom.
      </p>
      {p.kurva.length > 0 && (
        <>
          <h3>Försök för försök</h3>
          <p className="small">
            Snittet per kriterium i varje försök, från 0 till {max}.{" "}
            {p.utveckling === null
              ? `Utvecklingen räknas från ${POANGREGLER.utvecklingMin} försök.`
              : `Din utveckling: ${tecken(p.utveckling)} (de tre senaste mot de tre första).`}
          </p>
          <KurvLista kurva={p.kurva} max={max} />
        </>
      )}
      <details>
        <summary>Så räknas poängen</summary>
        <ul className="small">
          {poangregler.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </details>
      {lage.kind === "moln" && lage.profil?.grupp && <GruppMal konto={konto} />}
      {lage.kind === "moln" ? (
        <ToppListan konto={konto} profil={lage.profil} sattProfil={sattProfil} />
      ) : (
        lage.kind === "lokal" && (
          <p className="small">Topplistan finns i molnläget. Här ser du bara dina egna poäng.</p>
        )
      )}
    </section>
  );
}

function ToppListan({
  konto,
  profil,
  sattProfil,
}: {
  konto: Konto;
  profil: Profil | null;
  sattProfil: (p: Profil) => void;
}) {
  const [alias, setAlias] = useState(profil?.alias ?? "");
  const [lista, setLista] = useState<Topplista | null>(null);
  const [besked, setBesked] = useState<{ text: string; fel: boolean } | null>(null);
  const [grupp, setGrupp] = useState(false);
  const med = Boolean(profil?.topplista);
  const harGrupp = Boolean(profil?.grupp);
  useEffect(() => setAlias(profil?.alias ?? ""), [profil?.alias]);

  const hamta = useCallback(async () => {
    try {
      // Servern räknar om poängen ur loggen innan listan läses.
      await konto.anropa("konto/poang", {});
      setLista(await konto.anropa<Topplista>("konto/topplista", { grupp: grupp && harGrupp }));
    } catch (e) {
      setBesked({ text: e instanceof Error ? e.message : String(e), fel: true });
    }
  }, [konto, grupp, harGrupp]);
  useEffect(() => void hamta(), [hamta]);

  const spara = async (andring: Parameters<Konto["sparaProfil"]>[0], ok: string) => {
    try {
      sattProfil(await konto.sparaProfil(andring));
      setBesked({ text: ok, fel: false });
      await hamta();
    } catch (e) {
      setBesked({ text: e instanceof Error ? e.message : String(e), fel: true });
    }
  };

  return (
    <div className="topplista">
      <h3>Topplistan</h3>
      <p className="small">
        Frivillig. Listan rangordnar utveckling, alltså hur mycket du förbättrat dig, inte hur högt du ligger.
        Där syns bara ditt alias och dina poäng, inte namn, e-post eller grupp.
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void spara(
            med ? { topplista: false } : { alias, topplista: true },
            med ? "Du syns inte längre på topplistan." : "Du syns nu på topplistan.",
          );
        }}
      >
        <label className="falt">
          <span>Alias (2–24 tecken)</span>
          <input
            value={alias}
            maxLength={24}
            disabled={med}
            onChange={(e) => setAlias(e.target.value)}
            autoComplete="off"
          />
        </label>
        <button className="btn ghost small" disabled={!med && alias.trim().length < 2}>
          {med ? "Sluta synas" : "Synas på topplistan"}
        </button>
      </form>
      {besked && <p role={besked.fel ? "alert" : "status"}>{besked.text}</p>}
      {harGrupp && (
        <div className="row" role="group" aria-label="Vilken lista">
          <button
            className={`btn small ${grupp ? "ghost" : ""}`}
            aria-pressed={!grupp}
            onClick={() => setGrupp(false)}
          >
            Alla
          </button>
          <button
            className={`btn small ${grupp ? "" : "ghost"}`}
            aria-pressed={grupp}
            onClick={() => setGrupp(true)}
          >
            {profil?.grupp?.namn ?? "Min grupp"}
          </button>
        </div>
      )}
      {lista && lista.rader.length > 0 ? (
        <table className="topplista-tabell">
          <caption className="small">
            {lista.antal} spelare på listan{lista.grupp ? ` för ${lista.grupp}` : ""}
            {lista.din_plats ? ` · du är nummer ${lista.din_plats}` : ""}
          </caption>
          <thead>
            <tr>
              <th scope="col">Plats</th>
              <th scope="col">Alias</th>
              <th scope="col">Utveckling</th>
              <th scope="col">Poäng</th>
              <th scope="col">Fall</th>
            </tr>
          </thead>
          <tbody>
            {lista.rader.map((r) => (
              <tr key={r.plats} className={r.du ? "du" : undefined} aria-current={r.du ? "true" : undefined}>
                <td>{r.plats}</td>
                <td>
                  {r.alias}
                  {r.du && <span className="small"> (du)</span>}
                </td>
                <td>{r.utveckling === null ? "–" : tecken(Number(r.utveckling))}</td>
                <td>{r.total}</td>
                <td>{r.fall}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        lista && (
          <p className="small">
            {lista.grupp
              ? `Ingen i ${lista.grupp} har valt att synas på listan än.`
              : "Ingen har valt att synas på listan än."}
          </p>
        )
      )}
    </div>
  );
}

export interface Gruppmal {
  grupp: string;
  mal: number;
  spelare: number;
  /** Null när gruppen har färre än tre spelare. */
  klara: number | null;
}

/** Gruppens gemensamma mål: summan av alla klara fall, aldrig vem som spelat vad. */
export function GruppMal({ konto }: { konto: Konto }) {
  const [g, setG] = useState<Gruppmal | null>(null);
  useEffect(() => {
    let aktiv = true;
    konto
      .anropa<{ gruppmal: Gruppmal | null }>("konto/gruppmal", {})
      .then((r) => aktiv && setG(r.gruppmal))
      .catch(() => aktiv && setG(null));
    return () => {
      aktiv = false;
    };
  }, [konto]);
  if (!g) return null;
  const andel = g.klara === null ? 0 : Math.min(1, g.klara / g.mal);
  return (
    <div className="gruppmal">
      <h3>Gruppens mål</h3>
      <p className="small">
        {g.grupp} spelar tillsammans mot {g.mal} klara fall. Mätaren visar bara gruppens summa, aldrig vem som
        spelat vad.
      </p>
      {g.klara === null ? (
        <p className="small">Mätaren visas när minst tre är med i gruppen. Nu är ni {g.spelare}.</p>
      ) : (
        <>
          <div
            className="gruppmal-matare"
            role="meter"
            aria-label="Gruppens klara fall"
            aria-valuemin={0}
            aria-valuemax={g.mal}
            aria-valuenow={Math.min(g.klara, g.mal)}
          >
            <span className="fylld" style={{ width: `${andel * 100}%` }} />
            {[0.25, 0.5, 0.75].map((m) => (
              <span
                key={m}
                className={andel >= m ? "milstolpe nadd" : "milstolpe"}
                style={{ left: `${m * 100}%` }}
              />
            ))}
          </div>
          <p>
            <strong>
              {g.klara} av {g.mal}
            </strong>{" "}
            fall · {g.spelare} spelare
            {g.klara >= g.mal && " · Målet är nått. Bra jobbat, allihop."}
          </p>
        </>
      )}
    </div>
  );
}

type Kurvpunkt = { case: string; attempt: number; seq: number; snitt: number };

/** Försök för försök, med ordning och de åtta första synliga. Listan växer med varje fall. */
function KurvLista({ kurva, max }: { kurva: Kurvpunkt[]; max: number }) {
  const [ordning, setOrdning] = useState<"senast" | "forst" | "hogst" | "lagst">("senast");
  const [alla, setAlla] = useState(false);
  const sorterad = [...kurva];
  if (ordning === "senast") sorterad.reverse();
  if (ordning === "hogst") sorterad.sort((a, b) => b.snitt - a.snitt);
  if (ordning === "lagst") sorterad.sort((a, b) => a.snitt - b.snitt);
  const visade = alla ? sorterad : sorterad.slice(0, 8);
  return (
    <>
      {kurva.length > 8 && (
        <label className="verktyg-ordning kurv-ordning">
          Ordning{" "}
          <select value={ordning} onChange={(e) => setOrdning(e.target.value as typeof ordning)}>
            <option value="senast">Senaste först</option>
            <option value="forst">Första först</option>
            <option value="hogst">Högst snitt först</option>
            <option value="lagst">Lägst snitt först</option>
          </select>
        </label>
      )}
      <ol className="poang-kurva">
        {visade.map((k) => (
          <li key={`${k.case}-${k.attempt}-${k.seq}`}>
            <span className="namn">
              <a href={`#kurs-${k.case}`}>{course.cases?.[k.case]?.title ?? k.case}</a>
              {k.attempt > 1 && <span className="small"> · omtag {k.attempt - 1}</span>}
            </span>
            <span className="stapel-bakgrund" aria-hidden="true">
              <span className="stapel" style={{ width: `${(k.snitt / max) * 100}%` }} />
            </span>
            <span className="varde">{k.snitt.toLocaleString("sv-SE", { maximumFractionDigits: 1 })}</span>
          </li>
        ))}
      </ol>
      {kurva.length > 8 && (
        <button className="btn link small" aria-expanded={alla} onClick={() => setAlla(!alla)}>
          {alla ? "Visa färre" : `Visa alla ${kurva.length} försök`}
        </button>
      )}
    </>
  );
}

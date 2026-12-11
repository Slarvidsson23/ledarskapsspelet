// Gruppläget i webben. Ledaren för passet ser en skärmvy att visa för gruppen; deltagarna röstar i mobilen.
// Allt går via spelservern (funktionen klassrum). Ingen enskild röst syns för andra, fördelningen visas från
// tre röster och poängen kommer bara ur bedömningen av valet.
import { useCallback, useEffect, useMemo, useState } from "react";
import { gruppFall, type GruppAlternativBedomning, type GruppSteg } from "@ledarskapsspelet/engine";
import { course, vardagsfraga } from "@ledarskapsspelet/content";
import type { Konto } from "../lib/konto.ts";
import { KontoFel } from "../lib/konto.ts";
import { Fall, Ikon, Ruta } from "./Design.tsx";
import { EvidensLiten, posterFor } from "./EvidensLiten.tsx";
import { LEVEL } from "./Panels.tsx";

type Fas = "samlas" | "rosta" | "visa" | "slut";

export interface KlassrumLage {
  kod: string;
  fall: string;
  titel: string;
  steg: number;
  runda: 0 | 1;
  fas: Fas;
  antal_lag: number;
  ledare: boolean;
  deltagare: number;
  svar: number;
  valpunkter: number;
  stegInfo: GruppSteg;
  jag: {
    alias: string;
    lag: number | null;
    synas: boolean;
    rost: string | null;
    forsta: string | null;
    poang: number;
  } | null;
  fordelning: Record<string, number> | null;
  fordelning_forsta: Record<string, number> | null;
  lag: { lag: number; medlemmar: number; snitt: number | null }[] | null;
  lyft: { alias: string; lyft: number }[] | null;
  bedomning: Record<string, GruppAlternativBedomning> | null;
}

const LAGNAMN = ["Lag Ek", "Lag Björk", "Lag Lönn", "Lag Lind", "Lag Rönn", "Lag Asp"];
const BOKSTAV = "ABCDEFGHIJ";
const lankTill = (kod: string) =>
  typeof location === "undefined" ? `#grupp-${kod}` : `${location.origin}${location.pathname}#grupp-${kod}`;

/** Startsidan för gruppläget: leda ett pass eller gå med i ett. */
export function GruppStart({ konto, goto }: { konto: Konto; goto: (hash: string) => void }) {
  const [kod, setKod] = useState("");
  return (
    <section className="rum grupp" aria-labelledby="grupp-titel">
      <p className="kicker">Spela tillsammans</p>
      <h1 id="grupp-titel">Gruppläget</h1>
      <p className="lead">
        En grupp spelar samma fall samtidigt, till exempel i ett klassrum med en skärm. Alla röstar i mobilen,
        sedan visar skärmen hur gruppen röstade och hur varje alternativ bedöms. Ni samtalar, röstar gärna
        igen, och berättelsen går vidare.
      </p>
      {konto.kind !== "moln" ? (
        <Ruta ton="obs" rubrik="Gruppläget kräver molnläget" ikon="obs">
          <p>Den här versionen sparar bara i webbläsaren. Gruppläget behöver spelservern.</p>
        </Ruta>
      ) : (
        <div className="grupp-val">
          <Ruta ton="nyckel" rubrik="Gå med i ett pass" ikon="relationer">
            <form
              className="grupp-ga-med"
              onSubmit={(e) => {
                e.preventDefault();
                if (kod.trim().length === 6) goto(`grupp-${kod.trim().toUpperCase()}`);
              }}
            >
              <label htmlFor="grupp-kod">Koden från skärmen</label>
              <input
                id="grupp-kod"
                className="kodfalt"
                inputMode="text"
                autoComplete="off"
                autoCapitalize="characters"
                maxLength={6}
                value={kod}
                onChange={(e) => setKod(e.target.value.replace(/[^A-Za-z0-9]/g, "").toUpperCase())}
                placeholder="ABC234"
              />
              <button className="btn primary" disabled={kod.length !== 6}>
                Gå med
              </button>
            </form>
          </Ruta>
          <SkapaPass konto={konto} goto={goto} />
        </div>
      )}
      <Fall rubrik="Så fungerar ett pass" ikon="info">
        <ol>
          <li>
            Ledaren väljer ett fall och visar koden på skärmen. Deltagarna går med i mobilen med ett alias.
          </li>
          <li>Alla läser läget och röstar på vad de skulle göra, och kan säga hur säkra de är.</li>
          <li>
            Skärmen visar hur gruppen röstade och vad varje alternativ visar, med frågor att samtala om och
            forskningen bakom.
          </li>
          <li>Efter samtalet kan gruppen rösta igen. Berättelsen går vidare på det val ledaren väljer.</li>
        </ol>
        <p className="small">
          Ingen ser vem som röstade på vad. Fördelningen visas först när minst tre har röstat. Poängen kommer
          ur hur valet bedöms, aldrig ur hur berättelsen slutade och aldrig ur hur snabbt man svarade. Det som
          lyfts fram är lagens snitt och vem som lyft sig mest efter samtalet, och bara för den som valt att
          synas. Samtal med kamrater om en fråga höjer förståelsen, också när ingen i gruppen kunde svaret
          från början (<a href="#evidens">Smith m.fl. 2009</a>).
        </p>
      </Fall>
    </section>
  );
}

function SkapaPass({ konto, goto }: { konto: Konto; goto: (hash: string) => void }) {
  const alla = useMemo(() => gruppFall(course), []);
  const [sok, setSok] = useState("");
  const [arena, setArena] = useState<string>("");
  const [fall, setFall] = useState<string>(alla.find((f) => f.id === "C1")?.id ?? alla[0]?.id ?? "");
  const [lag, setLag] = useState(0);
  const [fel, setFel] = useState<string | null>(null);
  const [upptagen, setUpptagen] = useState(false);
  const arenor = [...new Set(alla.map((f) => f.arena))].filter(Boolean);
  const q = sok.trim().toLowerCase();
  const lista = alla.filter(
    (f) => (!arena || f.arena === arena) && (!q || f.titel.toLowerCase().includes(q)),
  );
  return (
    <Ruta ton="info" rubrik="Led ett pass" ikon="kapitel">
      <form
        className="grupp-skapa"
        onSubmit={async (e) => {
          e.preventDefault();
          setFel(null);
          setUpptagen(true);
          try {
            const r = await konto.anropa<{ kod: string }>("klassrum/skapa", { fall, antal_lag: lag });
            goto(`grupp-${r.kod}`);
          } catch (x) {
            setFel(x instanceof KontoFel ? x.message : "Det gick inte att skapa passet.");
          } finally {
            setUpptagen(false);
          }
        }}
      >
        <div className="grupp-filter">
          <label>
            <span className="sr-only">Sök fall</span>
            <input
              type="search"
              placeholder="Sök fall"
              value={sok}
              onChange={(e) => setSok(e.target.value)}
            />
          </label>
          <label>
            Arena{" "}
            <select value={arena} onChange={(e) => setArena(e.target.value)}>
              <option value="">Alla</option>
              {arenor.map((a) => (
                <option key={a} value={a}>
                  {course.arenas?.[a]?.label ?? a}
                </option>
              ))}
            </select>
          </label>
        </div>
        <fieldset className="grupp-fallval">
          <legend>Fall ({lista.length})</legend>
          <div className="grupp-falllista">
            {lista.map((f) => (
              <label key={f.id} className={fall === f.id ? "vald" : undefined}>
                <input
                  type="radio"
                  name="fall"
                  value={f.id}
                  checked={fall === f.id}
                  onChange={() => setFall(f.id)}
                />
                <Ikon namn={f.mode === "prov" ? "prov" : "ovning"} storlek={15} />
                <span>{f.titel}</span>
                <span className="small">{course.arenas?.[f.arena]?.label ?? ""}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label>
          Lag{" "}
          <select value={lag} onChange={(e) => setLag(Number(e.target.value))}>
            <option value={0}>Inga lag, alla tillsammans</option>
            {[2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n} lag
              </option>
            ))}
          </select>
        </label>
        {fel && (
          <p className="fel" role="alert">
            {fel}
          </p>
        )}
        <button className="btn primary" disabled={!fall || upptagen}>
          Skapa passet
        </button>
      </form>
    </Ruta>
  );
}

/** Ett pass: skärmvyn för ledaren och röstningen för deltagarna. */
export function GruppPass({ konto, kod }: { konto: Konto; kod: string }) {
  const [lage, setLage] = useState<KlassrumLage | null>(null);
  const [fel, setFel] = useState<KontoFel | null>(null);
  const [upptagen, setUpptagen] = useState(false);

  const hamta = useCallback(async () => {
    try {
      const r = await konto.anropa<{ klassrum: KlassrumLage }>("klassrum/lage", { kod });
      setLage(r.klassrum);
      setFel(null);
    } catch (x) {
      setFel(x instanceof KontoFel ? x : new KontoFel("INTERNAL", "Det gick inte att läsa passet."));
    }
  }, [konto, kod]);

  // Läget hämtas varannan sekund medan sidan syns.
  useEffect(() => {
    if (konto.kind !== "moln") return;
    void hamta();
    const t = setInterval(() => {
      if (typeof document === "undefined" || document.visibilityState === "visible") void hamta();
    }, 2000);
    return () => clearInterval(t);
  }, [hamta, konto.kind]);

  const gor = async (vag: string, body: Record<string, unknown>) => {
    setUpptagen(true);
    try {
      await konto.anropa(`klassrum/${vag}`, { kod, ...body });
      await hamta();
    } catch (x) {
      setFel(x instanceof KontoFel ? x : new KontoFel("INTERNAL", "Det gick inte."));
    } finally {
      setUpptagen(false);
    }
  };

  if (konto.kind !== "moln")
    return (
      <section className="rum grupp">
        <h1>Gruppläget</h1>
        <Ruta ton="obs" rubrik="Gruppläget kräver molnläget" ikon="obs">
          <p>Den här versionen sparar bara i webbläsaren.</p>
        </Ruta>
      </section>
    );
  if (!lage && fel?.code === "NOT_FOUND" && /Gå med/.test(fel.message))
    return <GaMed kod={kod} gaMed={(alias, synas) => gor("ga-med", { alias, synas })} upptagen={upptagen} />;
  if (!lage)
    return (
      <section className="rum grupp">
        <h1>Pass {kod}</h1>
        {fel ? (
          <Ruta ton="obs" rubrik="Passet gick inte att öppna" ikon="obs">
            <p>{fel.message}</p>
            <a className="btn" href="#grupp">
              Till gruppläget
            </a>
          </Ruta>
        ) : (
          <p aria-live="polite">Hämtar passet …</p>
        )}
      </section>
    );
  return lage.ledare ? (
    <Skarm lage={lage} gor={gor} upptagen={upptagen} fel={fel} />
  ) : (
    <Deltagare lage={lage} gor={gor} upptagen={upptagen} fel={fel} />
  );
}

function GaMed({
  kod,
  gaMed,
  upptagen,
}: {
  kod: string;
  gaMed: (alias: string, synas: boolean) => void;
  upptagen: boolean;
}) {
  const [alias, setAlias] = useState("");
  const [synas, setSynas] = useState(false);
  return (
    <section className="rum grupp" aria-labelledby="ga-med-titel">
      <p className="kicker">Pass {kod}</p>
      <h1 id="ga-med-titel">Gå med</h1>
      <Ruta ton="nyckel" rubrik="Välj ett alias" ikon="relationer">
        <form
          className="grupp-ga-med"
          onSubmit={(e) => {
            e.preventDefault();
            if (alias.trim().length >= 2) gaMed(alias.trim(), synas);
          }}
        >
          <label htmlFor="alias">Alias i passet</label>
          <input
            id="alias"
            maxLength={24}
            value={alias}
            onChange={(e) => setAlias(e.target.value)}
            autoComplete="off"
          />
          <p className="small">Skriv inte ditt riktiga namn om du inte vill. Ingen ser vad du röstar på.</p>
          <label className="rad">
            <input type="checkbox" checked={synas} onChange={(e) => setSynas(e.target.checked)} /> Visa mitt
            alias på skärmen om jag lyfter mig mest efter samtalen
          </label>
          <button className="btn primary" disabled={upptagen || alias.trim().length < 2}>
            Gå med
          </button>
        </form>
      </Ruta>
    </section>
  );
}

// ———————————————————————————————————————————— Ledarens skärm

function Skarm({
  lage,
  gor,
  upptagen,
  fel,
}: {
  lage: KlassrumLage;
  gor: (vag: string, body: Record<string, unknown>) => Promise<void>;
  upptagen: boolean;
  fel: KontoFel | null;
}) {
  const s = lage.stegInfo;
  const visa = lage.fas === "visa";
  const flest =
    visa && lage.fordelning ? Object.entries(lage.fordelning).sort((a, b) => b[1] - a[1])[0]?.[0] : null;
  const [vald, setVald] = useState<string | null>(null);
  useEffect(() => setVald(null), [lage.steg]);
  const vidareMed = vald ?? flest ?? s.alternativ[0]?.id ?? null;
  const fullskarm = () => {
    const el = document.documentElement;
    if (document.fullscreenElement) void document.exitFullscreen?.();
    else void el.requestFullscreen?.();
  };
  const krit = visa
    ? [...new Set(Object.values(lage.bedomning ?? {}).flatMap((b) => b.bedomning.map((x) => x.kriterium)))]
    : [];

  return (
    <section className="rum grupp skarm" aria-labelledby="skarm-titel">
      <header className="skarm-huvud">
        <div>
          <p className="kicker">
            {lage.titel} · valpunkt {lage.valpunkter + 1}
            {lage.runda === 1 ? " · efter samtalet" : ""}
          </p>
          <h1 id="skarm-titel">{lage.fas === "slut" ? "Passet är slut" : s.titel}</h1>
        </div>
        <div className="skarm-kod" aria-label={`Koden är ${lage.kod.split("").join(" ")}`}>
          <span className="small">Gå med med koden</span>
          <strong>{lage.kod}</strong>
          <span className="small">
            {lage.deltagare} med · {lage.svar} har röstat
          </span>
        </div>
      </header>

      {lage.fas === "samlas" && (
        <Ruta ton="nyckel" rubrik="Gå med i mobilen" ikon="relationer">
          <p className="skarm-lank">
            Öppna <strong>{lankTill(lage.kod)}</strong> eller välj <em>Spela i grupp</em> och skriv koden{" "}
            <strong>{lage.kod}</strong>.
          </p>
          <p>
            {lage.deltagare === 0
              ? "Ingen har gått med än."
              : `${lage.deltagare} ${lage.deltagare === 1 ? "deltagare" : "deltagare"} har gått med.`}
          </p>
        </Ruta>
      )}

      {lage.fas !== "slut" && lage.fas !== "samlas" && (
        <div className="skarm-lage">
          <Fall rubrik="Läget" ikon="lar" oppen={lage.fas === "rosta"}>
            <div className="story skarm-story">
              {s.berattelse.map((p, i) =>
                p.who ? (
                  <p key={i} className="said-rad">
                    <strong>{p.name}:</strong> {p.text}
                  </p>
                ) : (
                  <p key={i} className={p.kind ?? "narr"}>
                    {p.text}
                  </p>
                ),
              )}
            </div>
          </Fall>
          <h2 className="skarm-fraga">Vad gör du?</h2>
          <ol className="skarm-alternativ">
            {s.alternativ.map((a, i) => {
              const n = lage.fordelning?.[a.id] ?? 0;
              const n0 = lage.fordelning_forsta?.[a.id];
              const andel = lage.svar ? n / lage.svar : 0;
              const b = lage.bedomning?.[a.id];
              return (
                <li key={a.id} className={visa && b?.niva ? `alt niva-${b.niva}` : "alt"}>
                  <span className="alt-bokstav" aria-hidden="true">
                    {BOKSTAV[i]}
                  </span>
                  <div className="alt-kropp">
                    <p className="alt-text">{a.label}</p>
                    {visa && lage.fordelning && (
                      <div className="alt-stapel" aria-label={`${n} röster`}>
                        <span style={{ width: `${Math.round(andel * 100)}%` }} />
                        <em>
                          {n} {n === 1 ? "röst" : "röster"}
                          {n0 !== undefined && ` (före samtalet ${n0})`}
                        </em>
                      </div>
                    )}
                    {visa && b && b.bedomning.length > 0 && (
                      <ul className="alt-bedomning">
                        {b.bedomning.map((x) => (
                          <li key={x.kriterium}>
                            <span className={`level lv-${x.niva}`}>{LEVEL[x.niva]}</span>{" "}
                            <strong>{x.label}</strong> {x.varfor}
                          </li>
                        ))}
                      </ul>
                    )}
                    {visa && b && b.bedomning.length === 0 && <p className="small">Bedöms inte.</p>}
                  </div>
                </li>
              );
            })}
          </ol>
          {visa && !lage.fordelning && (
            <p className="small">Fördelningen visas när minst tre har röstat. Nu har {lage.svar} röstat.</p>
          )}
        </div>
      )}

      {visa && krit.length > 0 && (
        <Ruta ton="lar" rubrik="Att samtala om" ikon="lar">
          <ul className="samtal">
            <li>Vad visste ni när ni valde? Vad gissade ni?</li>
            {krit
              .map((k) => vardagsfraga[k])
              .filter(Boolean)
              .slice(0, 3)
              .map((f) => (
                <li key={f}>{f}</li>
              ))}
            <li>Vilket alternativ är lättast att försvara, och inför vem?</li>
          </ul>
          <p className="small">Forskningen bakom:</p>
          <span className="evidens-not">
            {[...new Set(krit.flatMap((k) => posterFor(k)))].slice(0, 4).map((id) => (
              <EvidensLiten key={id} id={id} goto={(h) => window.open(`#${h}`, "_blank")} />
            ))}
          </span>
        </Ruta>
      )}

      {(lage.lag?.length || lage.lyft?.length) && lage.fas !== "rosta" ? (
        <div className="skarm-stallning">
          {lage.lag && lage.lag.length > 0 && (
            <div>
              <h3>Lagen</h3>
              <p className="small">Snittet per röst, så att lagets storlek inte avgör.</p>
              <ol className="lagtavla">
                {[...lage.lag]
                  .sort((a, b) => (b.snitt ?? -1) - (a.snitt ?? -1))
                  .map((l) => (
                    <li key={l.lag}>
                      <span>{LAGNAMN[l.lag - 1]}</span>
                      <span className="small">{l.medlemmar} med</span>
                      <strong>{l.snitt === null ? "–" : l.snitt.toLocaleString("sv-SE")}</strong>
                    </li>
                  ))}
              </ol>
            </div>
          )}
          {lage.lyft && lage.lyft.length > 0 && (
            <div>
              <h3>Störst lyft efter samtalen</h3>
              <ol className="lagtavla">
                {lage.lyft.map((l) => (
                  <li key={l.alias}>
                    <span>{l.alias}</span>
                    <strong>+{l.lyft}</strong>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      ) : null}

      <div className="skarm-styr" role="group" aria-label="Styr passet">
        {fel && (
          <p className="fel" role="alert">
            {fel.message}
          </p>
        )}
        {lage.fas === "samlas" && (
          <button
            className="btn primary"
            disabled={upptagen}
            onClick={() => void gor("styr", { gor: "rosta" })}
          >
            Börja: öppna röstningen
          </button>
        )}
        {lage.fas === "rosta" && (
          <button
            className="btn primary"
            disabled={upptagen}
            onClick={() => void gor("styr", { gor: "visa" })}
          >
            Visa svaren ({lage.svar})
          </button>
        )}
        {visa && (
          <>
            {lage.runda === 0 && (
              <button
                className="btn"
                disabled={upptagen}
                onClick={() => void gor("styr", { gor: "omrosta" })}
              >
                Rösta igen efter samtalet
              </button>
            )}
            <label className="vidare-val">
              Gå vidare med{" "}
              <select value={vidareMed ?? ""} onChange={(e) => setVald(e.target.value)}>
                {s.alternativ.map((a, i) => (
                  <option key={a.id} value={a.id}>
                    {BOKSTAV[i]}
                    {a.id === flest ? " (flest röster)" : ""}
                  </option>
                ))}
              </select>
            </label>
            <button
              className="btn primary"
              disabled={upptagen || !vidareMed}
              onClick={() => void gor("styr", { gor: "vidare", val: vidareMed })}
            >
              Berättelsen går vidare
            </button>
          </>
        )}
        {lage.fas !== "slut" && (
          <button
            className="btn ghost small"
            disabled={upptagen}
            onClick={() => void gor("styr", { gor: "avsluta" })}
          >
            Avsluta passet
          </button>
        )}
        <button className="btn ghost small" onClick={fullskarm}>
          Helskärm
        </button>
      </div>

      {lage.fas === "slut" && (
        <Ruta ton="nyckel" rubrik="Tack för passet" ikon="nyckel">
          <p>
            Gruppen gick igenom {lage.valpunkter} valpunkter i {lage.titel}. Deltagarna kan spela fallet
            själva och jämföra med hur gruppen valde.
          </p>
          <a className="btn" href={`#kurs-${lage.fall}`}>
            Om fallet
          </a>{" "}
          <a className="btn" href="#grupp">
            Nytt pass
          </a>
        </Ruta>
      )}
    </section>
  );
}

// ———————————————————————————————————————————— Deltagarens mobil

function Deltagare({
  lage,
  gor,
  upptagen,
  fel,
}: {
  lage: KlassrumLage;
  gor: (vag: string, body: Record<string, unknown>) => Promise<void>;
  upptagen: boolean;
  fel: KontoFel | null;
}) {
  const s = lage.stegInfo;
  const [valt, setValt] = useState<string | null>(lage.jag?.rost ?? null);
  const [sakerhet, setSakerhet] = useState(50);
  useEffect(() => setValt(lage.jag?.rost ?? null), [lage.steg, lage.runda, lage.jag?.rost]);
  const min = lage.jag?.rost ? lage.bedomning?.[lage.jag.rost] : undefined;
  const lag = lage.jag?.lag ? LAGNAMN[lage.jag.lag - 1] : null;

  return (
    <section className="rum grupp deltagare" aria-labelledby="delt-titel">
      <p className="kicker">
        {lage.jag?.alias}
        {lag ? ` · ${lag}` : ""} · {lage.jag?.poang ?? 0} poäng
      </p>
      <h1 id="delt-titel">{lage.fas === "slut" ? "Passet är slut" : s.titel}</h1>
      {fel && (
        <p className="fel" role="alert">
          {fel.message}
        </p>
      )}
      {lage.fas === "samlas" && (
        <Ruta ton="info" rubrik="Du är med" ikon="relationer">
          <p>Vänta tills ledaren öppnar röstningen. Läget visas på skärmen och här.</p>
        </Ruta>
      )}
      {(lage.fas === "rosta" || lage.fas === "visa") && (
        <>
          <Fall rubrik="Läget" ikon="lar" oppen={lage.fas === "rosta"}>
            {s.berattelse.map((p, i) => (
              <p key={i} className={p.who ? "said-rad" : (p.kind ?? "narr")}>
                {p.who && <strong>{p.name}: </strong>}
                {p.text}
              </p>
            ))}
          </Fall>
          {lage.fas === "rosta" ? (
            <form
              className="delt-rost"
              onSubmit={(e) => {
                e.preventDefault();
                if (valt) void gor("rosta", { val: valt, sakerhet });
              }}
            >
              <fieldset>
                <legend>{lage.runda === 1 ? "Rösta igen efter samtalet" : "Vad gör du?"}</legend>
                {s.alternativ.map((a, i) => (
                  <label key={a.id} className={valt === a.id ? "delt-alt vald" : "delt-alt"}>
                    <input
                      type="radio"
                      name="rost"
                      value={a.id}
                      checked={valt === a.id}
                      onChange={() => setValt(a.id)}
                    />
                    <span className="alt-bokstav" aria-hidden="true">
                      {BOKSTAV[i]}
                    </span>
                    <span>{a.label}</span>
                  </label>
                ))}
              </fieldset>
              <label className="sakerhet">
                Hur säker är du? <strong>{sakerhet} %</strong>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={10}
                  value={sakerhet}
                  onChange={(e) => setSakerhet(Number(e.target.value))}
                />
                <span className="small sakerhet-skala" aria-hidden="true">
                  <span>Gissar</span>
                  <span>Helt säker</span>
                </span>
              </label>
              <button className="btn primary" disabled={!valt || upptagen}>
                {lage.jag?.rost ? (lage.jag.rost === valt ? "Röstat" : "Ändra rösten") : "Rösta"}
              </button>
              {lage.jag?.rost && <p className="small">Du kan ändra rösten tills ledaren visar svaren.</p>}
            </form>
          ) : (
            <Ruta ton="nyckel" rubrik="Ditt val" ikon="nyckel">
              {lage.jag?.rost ? (
                <>
                  <p className="minne-val">{s.alternativ.find((a) => a.id === lage.jag!.rost)?.label}</p>
                  {min?.bedomning.map((x) => (
                    <p key={x.kriterium} className={`fb lv-${x.niva}`}>
                      <span className={`level lv-${x.niva}`}>{LEVEL[x.niva]}</span> <strong>{x.label}</strong>{" "}
                      {x.varfor}
                    </p>
                  ))}
                  {min && min.bedomning.length === 0 && <p className="small">Valet bedöms inte.</p>}
                </>
              ) : (
                <p>Du röstade inte på den här valpunkten.</p>
              )}
              <p className="small">Titta på skärmen för hur gruppen röstade och samtala om varför.</p>
            </Ruta>
          )}
        </>
      )}
      {lage.fas === "slut" && (
        <Ruta ton="nyckel" rubrik="Tack för passet" ikon="nyckel">
          <p>
            Du fick {lage.jag?.poang ?? 0} poäng i passet. Poängen kommer ur hur valen bedömdes och räknas
            inte mot dina intyg.
          </p>
          <a className="btn" href={`#kurs-${lage.fall}`}>
            Spela fallet själv
          </a>
        </Ruta>
      )}
    </section>
  );
}

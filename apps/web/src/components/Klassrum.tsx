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
import { QrKod } from "./QrKod.tsx";

type Fas = "samlas" | "rosta" | "visa" | "slut";

export interface KlassrumLage {
  kod: string;
  fall: string;
  titel: string;
  steg: number;
  runda: 0 | 1;
  fas: Fas;
  antal_lag: number;
  analys_efter?: boolean;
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
  lag: { lag: number; medlemmar: number; svar?: number; snitt: number | null }[] | null;
  lyft: { alias: string; lyft: number }[] | null;
  bedomning: Record<string, GruppAlternativBedomning> | null;
  skal?: string[] | null;
  sammanfattning?: Sammanfattning[] | null;
}

export interface Sammanfattning {
  titel: string;
  alternativ: { id: string; label: string; niva: string | null }[];
  valt: string;
  flest: string | null;
  fore: Record<string, number> | null;
  efter: Record<string, number> | null;
  svar: number;
}

/** Var passet är, i ord som ledaren kan läsa högt. */
export function ledarSteg(lage: Pick<KlassrumLage, "fas" | "runda" | "stegInfo">): string {
  if (lage.fas === "samlas") return "Väntar på deltagare";
  if (lage.fas === "slut") return "Sammanfattning";
  if (lage.stegInfo.passage) return "Spela vidare";
  if (lage.fas === "rosta") return lage.runda === 1 ? "Rösta igen" : "Röstning öppen";
  return lage.runda === 1 ? "Spela vidare" : "Samtal";
}
const STEGEN = [
  "Väntar på deltagare",
  "Röstning öppen",
  "Samtal",
  "Rösta igen",
  "Spela vidare",
  "Sammanfattning",
];

/** Frågor att ta med från passet: vardagsfrågorna för fallets kriterier. */
function fragorFor(fallId: string): string[] {
  const o = course.offers.find((x) => course.scenes[x.scene]?.case === fallId && x.skill);
  if (!o) return [];
  return o.crits.map((c) => vardagsfraga[`${o.skill}.${c}`]).filter((x): x is string => Boolean(x));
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

/** Ungefär hur många valpunkter fallet har: scener med fler än ett val. */
function valpunkterI(fallId: string): number {
  return Object.values(course.scenes).filter((x) => x.case === fallId && (x.choices?.length ?? 0) > 1).length;
}

function SkapaPass({ konto, goto }: { konto: Konto; goto: (hash: string) => void }) {
  const alla = useMemo(() => gruppFall(course), []);
  const [sok, setSok] = useState("");
  const [arena, setArena] = useState<string>("");
  const [fall, setFall] = useState<string>(alla.find((f) => f.id === "C1")?.id ?? alla[0]?.id ?? "");
  const [lag, setLag] = useState(0);
  const [analysEfter, setAnalysEfter] = useState(true);
  const [fel, setFel] = useState<string | null>(null);
  const [upptagen, setUpptagen] = useState(false);
  const arenor = [...new Set(alla.map((f) => f.arena))].filter(Boolean);
  const q = sok.trim().toLowerCase();
  const lista = alla.filter(
    (f) => (!arena || f.arena === arena) && (!q || f.titel.toLowerCase().includes(q)),
  );
  // Bara ett fall som syns i listan kan startas: ett dolt val ska aldrig starta något.
  const vald = lista.find((f) => f.id === fall) ?? null;
  const dubbletter = new Set(alla.map((f) => f.titel).filter((t, i, a) => a.indexOf(t) !== i));
  const rensa = () => {
    setSok("");
    setArena("");
  };
  return (
    <Ruta ton="info" rubrik="Led ett pass" ikon="kapitel">
      <form
        className="grupp-skapa"
        onSubmit={async (e) => {
          e.preventDefault();
          if (!vald) return;
          setFel(null);
          setUpptagen(true);
          try {
            const r = await konto.anropa<{ kod: string }>("klassrum/skapa", {
              fall: vald.id,
              antal_lag: lag,
              analys_efter: analysEfter,
            });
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
          {lista.length === 0 ? (
            <div className="grupp-tom" role="status">
              <p>Inga fall matchar.</p>
              <button type="button" className="btn small" onClick={rensa}>
                Rensa filter
              </button>
            </div>
          ) : (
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
                  <span>
                    {f.titel}
                    {dubbletter.has(f.titel) && <span className="small"> ({f.id})</span>}
                  </span>
                  <span className="small">
                    {course.arenas?.[f.arena]?.label ?? ""} · {f.mode === "prov" ? "prov" : "övning"}
                  </span>
                </label>
              ))}
            </div>
          )}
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
        <label className="rad">
          <input type="checkbox" checked={analysEfter} onChange={(e) => setAnalysEfter(e.target.checked)} />{" "}
          Tyst röst, samtal, tyst röst igen: visa bedömningen av alternativen först efter andra röstningen
        </label>
        {fel && (
          <p className="fel" role="alert">
            {fel}
          </p>
        )}
        <p className="grupp-startar" aria-live="polite">
          {vald ? (
            <>
              Startar <strong>{vald.titel}</strong>
              {dubbletter.has(vald.titel) ? ` (${vald.id})` : ""} ·{" "}
              {course.arenas?.[vald.arena]?.label ?? vald.arena} · {vald.mode === "prov" ? "prov" : "övning"}{" "}
              · upp till {valpunkterI(vald.id)} valpunkter
            </>
          ) : (
            "Välj ett fall i listan för att kunna skapa passet."
          )}
        </p>
        <button className="btn primary" disabled={!vald || upptagen}>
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
  const [kopierad, setKopierad] = useState(false);
  const [forhand, setForhand] = useState(false);
  useEffect(() => setVald(null), [lage.steg]);
  const vidareMed = vald ?? flest ?? s.alternativ[0]?.id ?? null;
  // Ledaren går vidare med något annat än det flesta röstade på, eller utan röster: det är ledarens val.
  const ledarensVal = vidareMed !== null && vidareMed !== flest;
  const fullskarm = () => {
    const el = document.documentElement;
    if (document.fullscreenElement) void document.exitFullscreen?.();
    else void el.requestFullscreen?.();
  };
  const krit = visa
    ? [...new Set(Object.values(lage.bedomning ?? {}).flatMap((b) => b.bedomning.map((x) => x.kriterium)))]
    : [];
  const analysVantar = visa && lage.runda === 0 && lage.analys_efter;
  const nu = ledarSteg(lage);
  const kopiera = async () => {
    try {
      await navigator.clipboard.writeText(lankTill(lage.kod));
      setKopierad(true);
      setTimeout(() => setKopierad(false), 2500);
    } catch {
      setKopierad(false);
    }
  };
  const altText = (id: string) => {
    const i = s.alternativ.findIndex((a) => a.id === id);
    return i < 0 ? id : `${BOKSTAV[i]}: ${s.alternativ[i]!.label}`;
  };

  if (forhand)
    return (
      <section className="rum grupp" aria-label="Förhandsvisning av deltagarvyn">
        <Ruta ton="obs" rubrik="Förhandsvisning" ikon="info">
          <p>Så här ser deltagarna passet i mobilen just nu. Inget du gör här skickas.</p>
          <button className="btn" onClick={() => setForhand(false)}>
            Tillbaka till skärmen
          </button>
        </Ruta>
        <Deltagare
          lage={{
            ...lage,
            ledare: false,
            jag: {
              alias: "Förhandsvisning",
              lag: lage.antal_lag ? 1 : null,
              synas: false,
              rost: null,
              forsta: null,
              poang: 0,
            },
          }}
          gor={async () => {}}
          upptagen={false}
          fel={null}
        />
      </section>
    );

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

      <ol className="ledarsteg" aria-label="Passets steg">
        {STEGEN.map((x) => (
          <li key={x} className={x === nu ? "nu" : undefined} aria-current={x === nu ? "step" : undefined}>
            {x}
          </li>
        ))}
      </ol>

      {lage.fas === "samlas" && (
        <Ruta ton="nyckel" rubrik="Gå med i mobilen" ikon="relationer">
          <p className="skarm-lank">
            Öppna <strong>{lankTill(lage.kod)}</strong> eller välj <em>Spela i grupp</em> och skriv koden{" "}
            <strong>{lage.kod}</strong>.
          </p>
          <p>
            {lage.deltagare === 0 ? "Ingen har gått med än." : `${lage.deltagare} deltagare har gått med.`}
          </p>
          <QrKod text={lankTill(lage.kod)} etikett={`QR-kod till passet ${lage.kod}`} />
          <div className="row">
            <button className="btn" onClick={() => void kopiera()}>
              {kopierad ? "Länken är kopierad" : "Kopiera deltagarlänk"}
            </button>
            <button className="btn ghost" onClick={() => setForhand(true)}>
              Förhandsvisa deltagarvyn
            </button>
          </div>
        </Ruta>
      )}

      {lage.fas !== "samlas" && (
        <div className="skarm-lage">
          <Fall rubrik={lage.fas === "slut" ? "Slutet" : "Läget"} ikon="lar" oppen={lage.fas !== "visa"}>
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
          {!s.slut && !s.passage && (
            <>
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
                <p className="small">
                  Fördelningen visas när minst tre har röstat. Nu har {lage.svar} röstat. Samtala ändå: vad
                  skulle var och en göra, och varför?
                </p>
              )}
            </>
          )}
        </div>
      )}

      {analysVantar && (
        <Ruta ton="lar" rubrik="Samtal före andra röstningen" ikon="lar">
          <ul className="samtal">
            <li>Vad visste ni när ni valde? Vad gissade ni?</li>
            <li>Vem i berättelsen vet något som ingen har frågat om?</li>
            <li>Vilket alternativ är lättast att försvara, och inför vem?</li>
          </ul>
          <p className="small">
            Bedömningen av alternativen visas efter andra röstningen. Den som byter alternativ kan skriva vad
            som fick hen att byta.
          </p>
        </Ruta>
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

      {visa && lage.runda === 1 && lage.skal && lage.skal.length > 0 && (
        <Ruta ton="info" rubrik="Det här fick några att byta" ikon="relationer">
          <ul className="skal">
            {lage.skal.map((x, i) => (
              <li key={i}>”{x}”</li>
            ))}
          </ul>
          <p className="small">Skälen visas utan namn.</p>
        </Ruta>
      )}

      {(lage.lag?.length || lage.lyft?.length) && lage.fas !== "rosta" ? (
        <div className="skarm-stallning">
          {lage.lag && lage.lag.length > 0 && (
            <div>
              <h3>Lagen</h3>
              <p className="small">
                Snittet per röst, så att lagets storlek inte avgör. Ett lag med färre än tre röster visar
                inget snitt.
              </p>
              <ol className="lagtavla">
                {[...lage.lag]
                  .sort((a, b) => (b.snitt ?? -1) - (a.snitt ?? -1))
                  .map((l) => (
                    <li key={l.lag}>
                      <span>{LAGNAMN[l.lag - 1]}</span>
                      <span className="small">
                        {l.medlemmar} med{l.svar !== undefined ? ` · ${l.svar} svar` : ""}
                      </span>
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
            {s.passage ? "Börja: läs första scenen" : "Börja: öppna röstningen"}
          </button>
        )}
        {s.passage && lage.fas !== "slut" && lage.fas !== "samlas" && (
          <button
            className="btn primary"
            disabled={upptagen}
            onClick={() => void gor("styr", { gor: "vidare", val: s.alternativ[0]!.id })}
          >
            {s.sista ? "Fortsätt och avsluta" : "Fortsätt"}
          </button>
        )}
        {!s.passage && lage.fas === "rosta" && (
          <button
            className="btn primary"
            disabled={upptagen}
            onClick={() => void gor("styr", { gor: "visa" })}
          >
            {lage.analys_efter && lage.runda === 0
              ? `Stäng röstningen och visa fördelningen (${lage.svar})`
              : `Stäng röstningen och visa svaren (${lage.svar})`}
          </button>
        )}
        {visa && !s.passage && (
          <>
            {lage.runda === 0 && (
              <button
                className={analysVantar ? "btn primary" : "btn"}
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
                    {BOKSTAV[i]}: {a.label.length > 60 ? `${a.label.slice(0, 57)} …` : a.label}
                    {a.id === flest ? " (flest röster)" : ""}
                  </option>
                ))}
              </select>
            </label>
            {vidareMed && (
              <p className="small vidare-not">
                {altText(vidareMed)}
                {ledarensVal && <strong> · Ledarens val</strong>}
              </p>
            )}
            <button
              className={analysVantar ? "btn" : "btn primary"}
              disabled={upptagen || !vidareMed}
              onClick={() => void gor("styr", { gor: "vidare", val: vidareMed })}
            >
              {s.sista ? "Gå vidare och avsluta" : "Berättelsen går vidare"}
            </button>
          </>
        )}
        {lage.fas !== "slut" && (
          <button
            className="btn ghost small"
            disabled={upptagen}
            onClick={() => void gor("styr", { gor: "avsluta" })}
          >
            Avsluta passet i förtid
          </button>
        )}
        <button className="btn ghost small" onClick={fullskarm}>
          Helskärm
        </button>
      </div>

      {lage.fas === "slut" && <Slutvy lage={lage} />}
    </section>
  );
}

/** Slutvyn: gruppens väg, var den ändrade sig och en fråga att ta med tillbaka till arbetet. */
function Slutvy({ lage }: { lage: KlassrumLage }) {
  const sum = lage.sammanfattning ?? [];
  const andrade = sum.filter(
    (x) => x.fore && x.efter && Object.entries(x.efter).some(([k, v]) => (x.fore![k] ?? 0) !== v),
  );
  const fragor = fragorFor(lage.fall).slice(0, 2);
  const label = (x: Sammanfattning, id: string | null) => {
    const i = x.alternativ.findIndex((a) => a.id === id);
    return i < 0 ? "" : `${BOKSTAV[i]}: ${x.alternativ[i]!.label}`;
  };
  return (
    <>
      <Ruta ton="nyckel" rubrik="Sammanfattning" ikon="nyckel">
        {sum.length === 0 ? (
          <p>Passet avslutades innan gruppen hade gått vidare från någon valpunkt.</p>
        ) : (
          <ol className="grupp-sammanfattning">
            {sum.map((x, i) => (
              <li key={i}>
                <strong>{x.titel}.</strong>{" "}
                {x.svar === 0
                  ? "Ledaren valde"
                  : x.flest && x.flest !== x.valt
                    ? "Ledaren valde, mot flest röster,"
                    : "Gruppen gick vidare med"}{" "}
                {label(x, x.valt)}.
                {x.fore && x.efter ? (
                  <span className="small">
                    {" "}
                    Före samtalet:{" "}
                    {x.alternativ.map((a, j) => `${BOKSTAV[j]} ${x.fore![a.id] ?? 0}`).join(", ")}. Efter:{" "}
                    {x.alternativ.map((a, j) => `${BOKSTAV[j]} ${x.efter![a.id] ?? 0}`).join(", ")}.
                  </span>
                ) : x.svar > 0 && !x.fore ? (
                  <span className="small"> Fördelningen visas inte med färre än tre röster.</span>
                ) : null}
              </li>
            ))}
          </ol>
        )}
        {andrade.length > 0 && (
          <p>
            Gruppen ändrade sig efter samtalet i{" "}
            {andrade.length === 1 ? "en valpunkt" : `${andrade.length} valpunkter`}:{" "}
            {andrade.map((x) => x.titel).join(", ")}. Vad var det som fick er att byta?
          </p>
        )}
      </Ruta>
      {fragor.length > 0 && (
        <Ruta ton="lar" rubrik="Att ta med till nästa möte" ikon="lar">
          <ul className="samtal">
            {fragor.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </Ruta>
      )}
      <p className="row">
        <a className="btn" href={`#kurs-${lage.fall}`}>
          Om fallet
        </a>{" "}
        <a className="btn" href="#grupp">
          Nytt pass
        </a>
      </p>
    </>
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
  const [skal, setSkal] = useState("");
  useEffect(() => setValt(lage.jag?.rost ?? null), [lage.steg, lage.runda, lage.jag?.rost]);
  useEffect(() => setSkal(""), [lage.steg, lage.runda]);
  // I andra röstningen: den som byter alternativ kan säga vad som fick hen att byta.
  const byter = lage.runda === 1 && !!lage.jag?.forsta && !!valt && valt !== lage.jag.forsta;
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
      {s.passage && (lage.fas === "rosta" || lage.fas === "visa") && (
        <>
          <Fall rubrik="Läget" ikon="lar" oppen>
            {s.berattelse.map((p, i) => (
              <p key={i} className={p.who ? "said-rad" : (p.kind ?? "narr")}>
                {p.who && <strong>{p.name}: </strong>}
                {p.text}
              </p>
            ))}
          </Fall>
          <p className="small">Läs tillsammans. Ledaren går vidare när alla är klara.</p>
        </>
      )}
      {!s.passage && (lage.fas === "rosta" || lage.fas === "visa") && (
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
                if (valt)
                  void gor("rosta", {
                    val: valt,
                    sakerhet,
                    ...(byter && skal.trim() ? { skal: skal.trim() } : {}),
                  });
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
              {byter && (
                <label className="skal-falt">
                  Vad fick dig att byta?{" "}
                  <span className="small">Frivilligt. Visas på skärmen utan namn.</span>
                  <textarea
                    maxLength={200}
                    rows={2}
                    value={skal}
                    onChange={(e) => setSkal(e.target.value)}
                    placeholder="En uppgift eller invändning som ändrade ditt omdöme"
                  />
                </label>
              )}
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
                  {!lage.bedomning && lage.analys_efter && lage.runda === 0 && (
                    <p className="small">Bedömningen av alternativen visas efter andra röstningen.</p>
                  )}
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
          {fragorFor(lage.fall)
            .slice(0, 1)
            .map((f) => (
              <p key={f}>
                <strong>Att ta med:</strong> {f}
              </p>
            ))}
          <a className="btn" href={`#kurs-${lage.fall}`}>
            Spela fallet själv
          </a>
        </Ruta>
      )}
    </section>
  );
}

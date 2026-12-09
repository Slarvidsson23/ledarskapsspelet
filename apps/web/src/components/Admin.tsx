// Administrationen: hur testpersonerna använder verktyget, på total-, grupp- och personnivå, och avvikelser
// som pekar på vad som behöver rättas och vad som kan bli nästa utvecklingssteg. Analysen görs i spelservern
// (supabase/functions/_shared/analys.ts); här visas den.
import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import type {
  Avvikelse,
  Niva,
  Omrade,
  Oversikt,
  PersonDetalj,
  PersonRad,
  ScenStat,
  Status,
} from "../../../../supabase/functions/_shared/analys_typer.ts";
import type { Konto, KontoLage } from "../lib/konto.ts";

const SVARIGHET_MIN = 5;
const SVARIGHETSNAMN = { latt: "Lätt", medel: "Medel", svar: "Svår" } as const;

export type Hamta = <T>(path: string, body: Record<string, unknown>) => Promise<T>;
type Data = Oversikt & { dagar: number };

export const OMRADE: Record<Omrade, string> = {
  innehall: "Innehåll",
  bedomning: "Bedömning",
  anvandning: "Användning",
  teknik: "Teknik",
  person: "Person",
  grupp: "Grupp",
};
export const NIVA: Record<Niva, string> = { hog: "Hög", medel: "Medel", lag: "Låg" };
export const STATUS: Record<Status, string> = {
  ny: "Ny",
  noterad: "Noterad",
  atgardad: "Åtgärdad",
  ignorerad: "Ignorerad",
};
const KRIT_NIVA: Record<string, string> = {
  visat: "Visat",
  delvis: "Delvis",
  ej: "Ej visat",
  otillrackligt: "Otillräckligt",
};

const FLIKAR = [
  ["oversikt", "Överblick"],
  ["avvikelser", "Avvikelser"],
  ["steg", "Utvecklingssteg"],
  ["scener", "Scener"],
  ["kriterier", "Kriterier"],
  ["personer", "Personer"],
  ["grupper", "Grupper"],
  ["anvandning", "Användning"],
  ["regler", "Så bedöms det"],
] as const;
type Flik = (typeof FLIKAR)[number][0];

const pct = (a: number, b: number) => (b > 0 ? `${Math.round((a / b) * 100)} %` : "–");
/** Tal med decimalkomma. */
const sv = (x: number | null | undefined) =>
  x === null || x === undefined ? "–" : x.toLocaleString("sv-SE");
const OMG_STATUS: Record<string, string> = { active: "pågår", finished: "avslutad", abandoned: "avbruten" };
const datum = (iso: string | null) => (iso ? iso.slice(0, 16).replace("T", " ") : "–");
const vem = (p: { namn: string | null; email: string | null; id: string; gast?: boolean }) =>
  p.namn ?? p.email ?? `Gäst ${p.id.slice(0, 8)}`;

export function Admin({ konto, lage }: { konto: Konto; lage: KontoLage }) {
  const hamta = useCallback<Hamta>((path, body) => konto.anropa(path, body), [konto]);
  if (lage.kind === "lokal")
    return (
      <section className="rum admin">
        <h1>Administration</h1>
        <p>Administrationen kräver molnläget, med inloggning.</p>
      </section>
    );
  if (lage.kind === "laddar") return <p className="center">Laddar …</p>;
  if (!lage.admin)
    return (
      <section className="rum admin" aria-labelledby="admin-titel">
        <h1 id="admin-titel">Administration</h1>
        <div className="g-kort">
          <p>Den här sidan är för pilotens administratörer.</p>
          {lage.anonym ? (
            <p>
              Spara först din profil med e-post i <a href="#profil">Ex libris</a>. En administratör behöver
              ett konto med e-post.
            </p>
          ) : (
            <>
              <p>
                Be den som sköter databasen att lägga till ditt konto ({lage.email}). Den som är bedömare kan
                inte samtidigt vara administratör, så att bedömningen förblir blind.
              </p>
              <pre className="kod">
                {`insert into public.admin_user (user_id, note)\nvalues ('${lage.userId}', '${lage.email ?? ""}');`}
              </pre>
            </>
          )}
        </div>
      </section>
    );
  return <AdminPanel hamta={hamta} />;
}

export function AdminPanel({ hamta }: { hamta: Hamta }) {
  const [dagar, setDagar] = useState(30);
  const [grupp, setGrupp] = useState("");
  const [flik, setFlik] = useState<Flik>("oversikt");
  const [data, setData] = useState<Data | null>(null);
  const [fel, setFel] = useState<string | null>(null);
  const [laddar, setLaddar] = useState(false);
  const [person, setPerson] = useState<string | null>(null);
  const [scenFilter, setScenFilter] = useState<string | null>(null);

  const ladda = useCallback(() => {
    setLaddar(true);
    setFel(null);
    hamta<Data>("admin/oversikt", { dagar, grupp: grupp || null })
      .then(setData)
      .catch((e: unknown) => setFel(e instanceof Error ? e.message : String(e)))
      .finally(() => setLaddar(false));
  }, [hamta, dagar, grupp]);
  useEffect(ladda, [ladda]);

  const oppna = data?.avvikelser.filter((a) => a.status === "ny" || a.status === "noterad") ?? [];
  const gruppNamn = (id: string | null) => data?.grupper.find((g) => g.id === id)?.namn ?? null;

  return (
    <section className="rum admin" aria-labelledby="admin-titel">
      <div className="admin-huvud">
        <div>
          <p className="kicker">Administration</p>
          <h1 id="admin-titel">Piloten i siffror</h1>
          {data && (
            <p className="small">
              Senaste {data.dagar} dagarna{data.grupp ? `, ${gruppNamn(data.grupp) ?? "utan grupp"}` : ""} ·
              uppdaterad {datum(data.nu)}
            </p>
          )}
        </div>
        <div className="admin-filter">
          <label className="falt">
            <span>Period</span>
            <select value={dagar} onChange={(e) => setDagar(Number(e.target.value))}>
              <option value={7}>7 dagar</option>
              <option value={30}>30 dagar</option>
              <option value={90}>90 dagar</option>
              <option value={365}>Ett år</option>
            </select>
          </label>
          <label className="falt">
            <span>Grupp</span>
            <select value={grupp} onChange={(e) => setGrupp(e.target.value)}>
              <option value="">Alla</option>
              <option value="ingen">Utan grupp</option>
              {data?.grupper.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.namn}
                </option>
              ))}
            </select>
          </label>
          <button className="btn ghost small" onClick={ladda} disabled={laddar}>
            {laddar ? "Hämtar …" : "Hämta igen"}
          </button>
        </div>
      </div>

      <nav className="admin-flikar" aria-label="Administrationens delar">
        {FLIKAR.map(([id, namn]) => (
          <button
            key={id}
            className={flik === id && !person ? "aktiv" : ""}
            aria-current={flik === id && !person ? "page" : undefined}
            onClick={() => {
              setPerson(null);
              setFlik(id);
            }}
          >
            {namn}
            {id === "avvikelser" && oppna.length > 0 && <span className="antal">{oppna.length}</span>}
          </button>
        ))}
      </nav>

      {fel && (
        <p role="alert" className="banner varning">
          {fel}
        </p>
      )}
      {!data && !fel && <p className="center">Hämtar …</p>}
      {data && person && (
        <PersonVy
          hamta={hamta}
          id={person}
          tillbaka={() => setPerson(null)}
          gruppNamn={gruppNamn}
          regelNamn={(id) => data.regler.find((r) => r.id === id)?.rubrik ?? id}
        />
      )}
      {data && !person && (
        <>
          {flik === "oversikt" && <OversiktVy data={data} visa={setFlik} />}
          {flik === "avvikelser" && (
            <AvvikelseVy
              data={data}
              hamta={hamta}
              efter={ladda}
              visaPerson={setPerson}
              visaScen={(id) => {
                setScenFilter(id);
                setFlik("scener");
              }}
            />
          )}
          {flik === "steg" && <StegVy data={data} />}
          {flik === "scener" && <ScenVy data={data} markerad={scenFilter} />}
          {flik === "kriterier" && <KriterieVy data={data} />}
          {flik === "personer" && <PersonLista data={data} visa={setPerson} gruppNamn={gruppNamn} />}
          {flik === "grupper" && <GruppVy data={data} hamta={hamta} efter={ladda} />}
          {flik === "anvandning" && <AnvandningVy a={data.anvandning} />}
          {flik === "regler" && <ReglerVy data={data} />}
        </>
      )}
    </section>
  );
}

// ———————————————————————————————————————————— Byggstenar

function Tal({ varde, etikett, under }: { varde: ReactNode; etikett: string; under?: string }) {
  return (
    <div className="admin-tal">
      <span className="varde">{varde}</span>
      <span className="etikett">{etikett}</span>
      {under && <span className="under">{under}</span>}
    </div>
  );
}

/** En staplad stapel. Andelarna står också i text, så att färgen aldrig bär informationen ensam. */
function Stapel({ delar }: { delar: { n: number; klass: string; namn: string }[] }) {
  const tot = delar.reduce((s, d) => s + d.n, 0);
  if (tot === 0) return <span className="small">–</span>;
  return (
    <span className="admin-stapel" role="img" aria-label={delar.map((d) => `${d.namn} ${d.n}`).join(", ")}>
      {delar
        .filter((d) => d.n > 0)
        .map((d) => (
          <span
            key={d.namn}
            className={`del ${d.klass}`}
            style={{ flexGrow: d.n }}
            title={`${d.namn}: ${d.n} (${pct(d.n, tot)})`}
          />
        ))}
    </span>
  );
}

function Andel({ a, b, varn }: { a: number; b: number; varn?: number }) {
  const x = b > 0 ? a / b : 0;
  return (
    <span className={varn !== undefined && b > 0 && x >= varn ? "admin-andel varn" : "admin-andel"}>
      {pct(a, b)}
    </span>
  );
}

function NivaTagg({ niva }: { niva: Niva }) {
  return <span className={`niva niva-${niva}`}>{NIVA[niva]}</span>;
}

function laddaNer(namn: string, innehall: string, typ: string) {
  const url = URL.createObjectURL(new Blob([innehall], { type: typ }));
  const a = document.createElement("a");
  a.href = url;
  a.download = namn;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function tillCsv(rader: Record<string, unknown>[]): string {
  if (rader.length === 0) return "";
  const kol = Object.keys(rader[0]!);
  const cell = (v: unknown) => {
    const s = v === null || v === undefined ? "" : typeof v === "object" ? JSON.stringify(v) : String(v);
    return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [kol.join(";"), ...rader.map((r) => kol.map((k) => cell(r[k])).join(";"))].join("\n");
}

// ———————————————————————————————————————————— Överblick

function OversiktVy({ data, visa }: { data: Data; visa: (f: Flik) => void }) {
  const n = data.nyckeltal;
  const maxDag = Math.max(1, ...data.perDag.map((d) => d.spelare));
  const hoga = data.avvikelser.filter((a) => a.niva === "hog" && a.status === "ny");
  return (
    <>
      <div className="admin-tal-rad">
        <Tal varde={n.spelare} etikett="spelare" under={`${n.inloggade} inloggade · ${n.gaster} gäster`} />
        <Tal varde={n.aktiva7} etikett="aktiva senaste veckan" />
        <Tal
          varde={n.medianAktivMin ?? "–"}
          etikett="minuter i spelet (median)"
          under={`${n.aterkommer} har kommit tillbaka`}
        />
        <Tal
          varde={n.fallKlara}
          etikett="fall spelade klart"
          under={`median ${n.medianFallKlara ?? "–"} per spelare`}
        />
        <Tal varde={n.val} etikett="val" under={`${n.ledtradar} ledtrådar · ${n.omval} omval`} />
        <Tal varde={n.medianValS === null ? "–" : `${sv(n.medianValS)} s`} etikett="per val (median)" />
        <Tal
          varde={pct(n.samtyckt, n.spelare)}
          etikett="har samtyckt till spåret"
          under={`${n.samtyckt} personer`}
        />
      </div>

      <div className="g-rad">
        <section className="g-kort bred" aria-labelledby="per-dag">
          <h2 id="per-dag">Spelare per dag</h2>
          <div className="admin-dagar" role="img" aria-label="Antal spelare per dag de senaste 30 dagarna">
            {data.perDag.map((d) => (
              <span
                key={d.dag}
                className="dag"
                title={`${d.dag}: ${d.spelare} spelare, ${d.val} val`}
                style={{ height: `${Math.max(2, (d.spelare / maxDag) * 100)}%` }}
              />
            ))}
          </div>
          <p className="small">
            {data.perDag[0]?.dag} – {data.perDag[data.perDag.length - 1]?.dag}. Högst {maxDag} spelare på en
            dag.
          </p>
        </section>
        <section className="g-kort" aria-labelledby="att-titta">
          <h2 id="att-titta">Att titta på först</h2>
          {hoga.length === 0 ? (
            <p>Inga nya avvikelser med hög nivå.</p>
          ) : (
            <ul className="admin-lista">
              {hoga.slice(0, 5).map((a) => (
                <li key={a.nyckel}>
                  <strong>{a.rubrik}.</strong> {a.beskrivning}
                </li>
              ))}
            </ul>
          )}
          <button className="btn link small" onClick={() => visa("avvikelser")}>
            Alla avvikelser
          </button>{" "}
          <button className="btn link small" onClick={() => visa("steg")}>
            Utvecklingsstegen
          </button>
        </section>
      </div>

      <section className="g-kort" aria-labelledby="fall-titel">
        <h2 id="fall-titel">Fallen</h2>
        <p className="small">
          Svårigheten räknas ur spelarnas första försök: hur stor andel av maxpoängen för valen de fick, i
          snitt. Över 70 % lätt, under 40 % svår. Numret är platsen bland fallen, där 1 är svårast. Ett fall
          får en grad först när minst {SVARIGHET_MIN} spelare har spelat det.
        </p>
        <table className="admin-tabell">
          <thead>
            <tr>
              <th scope="col">Fall</th>
              <th scope="col">Arena</th>
              <th scope="col">Påbörjat</th>
              <th scope="col">Klart</th>
              <th scope="col">Andel klart</th>
              <th scope="col">Svårighet</th>
            </tr>
          </thead>
          <tbody>
            {data.fall.map((f) => (
              <tr key={f.id}>
                <th scope="row">{f.titel}</th>
                <td>{f.arena}</td>
                <td>{f.paborjade}</td>
                <td>{f.klara}</td>
                <td>
                  <Stapel
                    delar={[
                      { n: f.klara, klass: "visat", namn: "Klart" },
                      { n: f.paborjade - f.klara, klass: "tom", namn: "Inte klart" },
                    ]}
                  />{" "}
                  {pct(f.klara, f.paborjade)}
                </td>
                <td>
                  {f.svarighet.grad ? (
                    <>
                      {SVARIGHETSNAMN[f.svarighet.grad]} · {Math.round((f.svarighet.andel ?? 0) * 100)} %
                      <span className="small"> · nr {f.svarighet.rang}</span>
                    </>
                  ) : (
                    <span className="small">
                      För få ({f.svarighet.spelare} av {SVARIGHET_MIN})
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}

// ———————————————————————————————————————————— Avvikelser

function AvvikelseVy({
  data,
  hamta,
  efter,
  visaPerson,
  visaScen,
}: {
  data: Data;
  hamta: Hamta;
  efter: () => void;
  visaPerson: (id: string) => void;
  visaScen: (id: string) => void;
}) {
  const [omrade, setOmrade] = useState<Omrade | "">("");
  const [status, setStatus] = useState<"oppna" | Status | "">("oppna");
  const lista = data.avvikelser.filter(
    (a) =>
      (!omrade || a.omrade === omrade) &&
      (status === "" ||
        (status === "oppna" ? a.status === "ny" || a.status === "noterad" : a.status === status)),
  );
  const omraden = [...new Set(data.avvikelser.map((a) => a.omrade))];
  return (
    <>
      <div className="admin-filter rad">
        <div role="group" aria-label="Område" className="admin-chips">
          <button aria-pressed={omrade === ""} onClick={() => setOmrade("")}>
            Alla områden
          </button>
          {omraden.map((o) => (
            <button key={o} aria-pressed={omrade === o} onClick={() => setOmrade(o)}>
              {OMRADE[o]} ({data.avvikelser.filter((a) => a.omrade === o).length})
            </button>
          ))}
        </div>
        <label className="falt">
          <span>Visa</span>
          <select value={status} onChange={(e) => setStatus(e.target.value as typeof status)}>
            <option value="oppna">Nya och noterade</option>
            <option value="">Alla</option>
            {Object.entries(STATUS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </label>
      </div>
      {lista.length === 0 && <p>Inga avvikelser med det urvalet.</p>}
      <ul className="admin-avvikelser">
        {lista.map((a) => (
          <AvvikelseKort
            key={a.nyckel}
            a={a}
            hamta={hamta}
            efter={efter}
            visaPerson={visaPerson}
            visaScen={visaScen}
          />
        ))}
      </ul>
    </>
  );
}

function AvvikelseKort({
  a,
  hamta,
  efter,
  visaPerson,
  visaScen,
}: {
  a: Avvikelse;
  hamta: Hamta;
  efter: () => void;
  visaPerson: (id: string) => void;
  visaScen: (id: string) => void;
}) {
  const [status, setStatus] = useState<Status>(a.status);
  const [notering, setNotering] = useState(a.notering ?? "");
  const [besked, setBesked] = useState<string | null>(null);
  return (
    <li className={`g-kort avvikelse niva-${a.niva}`}>
      <div className="avvikelse-huvud">
        <NivaTagg niva={a.niva} />
        <span className="omrade">{OMRADE[a.omrade]}</span>
        <h3>{a.rubrik}</h3>
      </div>
      <p>{a.beskrivning}</p>
      <p className="small">
        <strong>Förslag:</strong> {a.forslag}
      </p>
      <div className="row">
        {a.scen && (
          <button className="btn link small" onClick={() => visaScen(a.scen!)}>
            Visa scenen
          </button>
        )}
        {a.person && (
          <button className="btn link small" onClick={() => visaPerson(a.person!)}>
            Visa personen
          </button>
        )}
      </div>
      <form
        className="avvikelse-status"
        onSubmit={(e) => {
          e.preventDefault();
          hamta("admin/notera", { nyckel: a.nyckel, status, notering })
            .then(() => {
              setBesked("Sparat.");
              efter();
            })
            .catch((err: unknown) => setBesked(err instanceof Error ? err.message : String(err)));
        }}
      >
        <label className="falt">
          <span>Status</span>
          <select value={status} onChange={(e) => setStatus(e.target.value as Status)}>
            {Object.entries(STATUS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </label>
        <label className="falt bred">
          <span>Anteckning</span>
          <input value={notering} maxLength={2000} onChange={(e) => setNotering(e.target.value)} />
        </label>
        <button className="btn ghost small">Spara</button>
        {besked && <span role="status">{besked}</span>}
      </form>
    </li>
  );
}

// ———————————————————————————————————————————— Utvecklingssteg

function StegVy({ data }: { data: Data }) {
  if (data.steg.length === 0)
    return (
      <p>
        Inga öppna utvecklingssteg. Stegen kommer från avvikelserna: när underlaget räcker och något sticker
        ut hamnar det här, ordnat efter hur allvarligt det är och hur många som berörs.
      </p>
    );
  return (
    <>
      <p className="small">
        Avvikelser i samma scen eller om samma kriterium är sammanslagna till ett steg. Steg försvinner när
        avvikelserna markeras som åtgärdade eller ignorerade.
      </p>
      <ol className="admin-steg">
        {data.steg.map((s) => (
          <li key={s.nyckel} className="g-kort">
            <div className="avvikelse-huvud">
              <span className={`prioritet p${s.prioritet}`}>Prioritet {s.prioritet}</span>
              <span className="omrade">{OMRADE[s.omrade]}</span>
              <h3>{s.rubrik}</h3>
            </div>
            <p className="small">Berör {s.berorda}.</p>
            <h4>Det här syns</h4>
            <ul>
              {s.signaler.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <h4>Att göra</h4>
            <ul>
              {s.forslag.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <button
        className="btn ghost small"
        onClick={() =>
          laddaNer(
            "utvecklingssteg.md",
            data.steg
              .map(
                (s, i) =>
                  `## ${i + 1}. ${s.rubrik} (prioritet ${s.prioritet})\n\n${s.signaler.map((x) => `- ${x}`).join("\n")}\n\nAtt göra:\n${s.forslag.map((x) => `- ${x}`).join("\n")}\n`,
              )
              .join("\n"),
            "text/markdown",
          )
        }
      >
        Ladda ner som text
      </button>
    </>
  );
}

// ———————————————————————————————————————————— Scener

type ScenSort = "nadde" | "medianS" | "avhopp" | "ledtrad" | "omval" | "visat";
const scenVarde = (s: ScenStat, k: ScenSort): number => {
  const obs = s.obs.visat + s.obs.delvis + s.obs.ej;
  return k === "nadde"
    ? s.nadde
    : k === "medianS"
      ? (s.medianS ?? -1)
      : k === "avhopp"
        ? s.stannade / Math.max(1, s.nadde)
        : k === "ledtrad"
          ? s.ledtrad / Math.max(1, s.nadde)
          : k === "omval"
            ? s.omval / Math.max(1, s.nadde)
            : obs
              ? s.obs.visat / obs
              : -1;
};

function ScenVy({ data, markerad }: { data: Data; markerad: string | null }) {
  const [sort, setSort] = useState<ScenSort>("nadde");
  const [oppen, setOppen] = useState<string | null>(markerad);
  const [sok, setSok] = useState("");
  const avv = useMemo(() => new Set(data.avvikelser.filter((a) => a.scen).map((a) => a.scen!)), [data]);
  const lista = data.scener
    .filter((s) => !sok || `${s.titel} ${s.fallTitel} ${s.id}`.toLowerCase().includes(sok.toLowerCase()))
    .sort((a, b) => scenVarde(b, sort) - scenVarde(a, sort));
  const Rubrik = ({ k, children }: { k: ScenSort; children: ReactNode }) => (
    <th scope="col" aria-sort={sort === k ? "descending" : undefined}>
      <button className="btn link small" onClick={() => setSort(k)}>
        {children}
      </button>
    </th>
  );
  return (
    <>
      <div className="admin-filter rad">
        <label className="falt">
          <span>Sök scen eller fall</span>
          <input value={sok} onChange={(e) => setSok(e.target.value)} />
        </label>
        <button
          className="btn ghost small"
          onClick={() =>
            laddaNer(
              "scener.csv",
              tillCsv(
                data.scener.map(({ fordelning: _f, obs, ...s }) => ({
                  ...s,
                  visat: obs.visat,
                  delvis: obs.delvis,
                  ej: obs.ej,
                })),
              ),
              "text/csv",
            )
          }
        >
          Ladda ner CSV
        </button>
      </div>
      <p className="small">
        Tid i scenen är tiden fram till valet, utan pauser över 20 minuter. Stannat: inte aktiv på tre dygn
        och står kvar i scenen. Klicka på en rad för valfördelningen.
      </p>
      <div className="admin-rulla">
        <table className="admin-tabell">
          <thead>
            <tr>
              <th scope="col">Scen</th>
              <Rubrik k="nadde">Nådde</Rubrik>
              <Rubrik k="medianS">Tid (median)</Rubrik>
              <Rubrik k="avhopp">Stannat</Rubrik>
              <Rubrik k="ledtrad">Ledtråd</Rubrik>
              <Rubrik k="omval">Omval</Rubrik>
              <Rubrik k="visat">Bedömning</Rubrik>
            </tr>
          </thead>
          <tbody>
            {lista.map((s) => (
              <ScenRad
                key={s.id}
                s={s}
                oppen={oppen === s.id}
                vaxla={() => setOppen(oppen === s.id ? null : s.id)}
                flaggad={avv.has(s.id)}
              />
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function ScenRad({
  s,
  oppen,
  vaxla,
  flaggad,
}: {
  s: ScenStat;
  oppen: boolean;
  vaxla: () => void;
  flaggad: boolean;
}) {
  const tot = s.fordelning.reduce((a, f) => a + f.n, 0);
  return (
    <>
      <tr className={oppen ? "oppen" : undefined}>
        <th scope="row">
          <button className="btn link small" aria-expanded={oppen} onClick={vaxla}>
            {flaggad && (
              <span className="flagga" aria-label="har avvikelser">
                ⚑{" "}
              </span>
            )}
            {s.titel}
          </button>
          <span className="small block">
            {s.fallTitel}
            {s.harUnderlag ? " · underlag" : ""}
          </span>
        </th>
        <td>{s.nadde}</td>
        <td>
          {s.medianS === null ? "–" : `${sv(s.medianS)} s`}
          {s.q1S !== null && s.q3S !== null && (
            <span className="small block">
              {sv(s.q1S)}–{sv(s.q3S)} s
            </span>
          )}
        </td>
        <td>
          <Andel a={s.stannade} b={s.nadde} varn={0.25} />
        </td>
        <td>
          <Andel a={s.ledtrad} b={s.nadde} varn={0.4} />
        </td>
        <td>
          <Andel a={s.omval} b={s.nadde} varn={0.3} />
        </td>
        <td>
          {s.bedomd ? (
            <Stapel
              delar={[
                { n: s.obs.visat, klass: "visat", namn: "Visat" },
                { n: s.obs.delvis, klass: "delvis", namn: "Delvis" },
                { n: s.obs.ej, klass: "ej", namn: "Ej visat" },
              ]}
            />
          ) : (
            <span className="small">Inte bedömd</span>
          )}
        </td>
      </tr>
      {oppen && (
        <tr className="detalj">
          <td colSpan={7}>
            <p className="small">
              {s.id} · {s.val} val
              {s.harUnderlag && s.sett > 0
                ? ` · underlaget öppnat av ${s.underlagOppnat} av ${s.sett} med samtycke`
                : ""}
            </p>
            <ul className="admin-fordelning">
              {s.fordelning
                .slice()
                .sort((a, b) => b.n - a.n)
                .map((f) => (
                  <li key={f.id}>
                    <span className="text">{f.text}</span>
                    <span className="stapel-bakgrund">
                      <span className="stapel" style={{ width: tot ? `${(f.n / tot) * 100}%` : 0 }} />
                    </span>
                    <span className="n">
                      {f.n} ({pct(f.n, tot)})
                    </span>
                  </li>
                ))}
            </ul>
          </td>
        </tr>
      )}
    </>
  );
}

// ———————————————————————————————————————————— Kriterier

function KriterieVy({ data }: { data: Data }) {
  return (
    <>
      <p className="small">
        Observationer: varje bedömt val. Personer: läget i profilen just nu. Bedömarna: val som två bedömare
        bedömt, för alla grupper. Motorn räknas som överens när den ger samma läge som två eniga bedömare.
      </p>
      <div className="admin-rulla">
        <table className="admin-tabell">
          <thead>
            <tr>
              <th scope="col">Kriterium</th>
              <th scope="col">Observationer</th>
              <th scope="col">Personer</th>
              <th scope="col">Bedömarna eniga</th>
              <th scope="col">Motorn håller med</th>
            </tr>
          </thead>
          <tbody>
            {data.kriterier.map((k) => {
              const n = k.obs.visat + k.obs.delvis + k.obs.ej;
              return (
                <tr key={k.nyckel}>
                  <th scope="row">
                    {k.nyckel} <span className="small block">{k.label}</span>
                  </th>
                  <td>
                    <Stapel
                      delar={[
                        { n: k.obs.visat, klass: "visat", namn: "Visat" },
                        { n: k.obs.delvis, klass: "delvis", namn: "Delvis" },
                        { n: k.obs.ej, klass: "ej", namn: "Ej visat" },
                      ]}
                    />
                    <span className="small block">
                      {n} · {pct(k.obs.visat, n)} visat
                    </span>
                  </td>
                  <td className="small">
                    {Object.entries(k.personer)
                      .filter(([, v]) => v > 0)
                      .map(([nyckel, v]) => `${KRIT_NIVA[nyckel]} ${v}`)
                      .join(" · ") || "–"}
                  </td>
                  <td>{k.bedomning.n ? `${k.bedomning.bedomareEniga} av ${k.bedomning.n}` : "–"}</td>
                  <td>
                    {k.bedomning.bedomareEniga
                      ? `${k.bedomning.motorEnig} av ${k.bedomning.bedomareEniga} (${pct(k.bedomning.motorEnig, k.bedomning.bedomareEniga)})`
                      : "–"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

// ———————————————————————————————————————————— Personer

type PersonSort = "senast" | "aktivMin" | "val" | "fallKlara" | "medianValS";

function PersonLista({
  data,
  visa,
  gruppNamn,
}: {
  data: Data;
  visa: (id: string) => void;
  gruppNamn: (id: string | null) => string | null;
}) {
  const [sok, setSok] = useState("");
  const [sort, setSort] = useState<PersonSort>("senast");
  const [baraFlaggade, setBaraFlaggade] = useState(false);
  const varde = (p: PersonRad) =>
    sort === "senast" ? Date.parse(p.senast ?? "1970-01-01") : ((p[sort] as number | null) ?? -1);
  const lista = data.personer
    .filter((p) => !baraFlaggade || p.flaggor.length > 0)
    .filter(
      (p) => !sok || `${p.namn ?? ""} ${p.email ?? ""} ${p.id}`.toLowerCase().includes(sok.toLowerCase()),
    )
    .sort((a, b) => varde(b) - varde(a));
  const Rubrik = ({ k, children }: { k: PersonSort; children: ReactNode }) => (
    <th scope="col" aria-sort={sort === k ? "descending" : undefined}>
      <button className="btn link small" onClick={() => setSort(k)}>
        {children}
      </button>
    </th>
  );
  return (
    <>
      <div className="admin-filter rad">
        <label className="falt">
          <span>Sök namn, e-post eller id</span>
          <input value={sok} onChange={(e) => setSok(e.target.value)} />
        </label>
        <label className="kryss">
          <input type="checkbox" checked={baraFlaggade} onChange={(e) => setBaraFlaggade(e.target.checked)} />
          <span>Bara de med flaggor</span>
        </label>
        <button
          className="btn ghost small"
          onClick={() =>
            laddaNer(
              "personer.csv",
              tillCsv(data.personer.map((p) => ({ ...p, grupp: gruppNamn(p.grupp) ?? "" }))),
              "text/csv",
            )
          }
        >
          Ladda ner CSV
        </button>
      </div>
      <div className="admin-rulla">
        <table className="admin-tabell">
          <thead>
            <tr>
              <th scope="col">Person</th>
              <th scope="col">Grupp</th>
              <Rubrik k="senast">Senast</Rubrik>
              <Rubrik k="aktivMin">Minuter</Rubrik>
              <th scope="col">Besök</th>
              <Rubrik k="val">Val</Rubrik>
              <Rubrik k="medianValS">s/val</Rubrik>
              <Rubrik k="fallKlara">Fall klara</Rubrik>
              <th scope="col">Flaggor</th>
            </tr>
          </thead>
          <tbody>
            {lista.map((p) => (
              <tr key={p.id}>
                <th scope="row">
                  <button className="btn link small" onClick={() => visa(p.id)}>
                    {vem(p)}
                  </button>
                  <span className="small block">
                    {p.gast ? "gäst" : "inloggad"}
                    {p.samtycke ? " · samtycke" : ""}
                  </span>
                </th>
                <td>{gruppNamn(p.grupp) ?? "–"}</td>
                <td>{datum(p.senast)}</td>
                <td>{p.aktivMin}</td>
                <td>{p.besok}</td>
                <td>
                  {p.val}
                  <span className="small block">
                    {p.ledtrad} ledtr · {p.omval} omval
                  </span>
                </td>
                <td>{sv(p.medianValS)}</td>
                <td>
                  {p.fallKlara} av {p.fallPaborjade}
                </td>
                <td className="small">
                  {p.flaggor.map((f) => data.regler.find((r) => r.id === f)?.rubrik ?? f).join(", ") || "–"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function PersonVy({
  hamta,
  id,
  tillbaka,
  gruppNamn,
  regelNamn,
}: {
  hamta: Hamta;
  id: string;
  tillbaka: () => void;
  gruppNamn: (id: string | null) => string | null;
  regelNamn: (id: string) => string;
}) {
  const [d, setD] = useState<PersonDetalj | null>(null);
  const [fel, setFel] = useState<string | null>(null);
  useEffect(() => {
    hamta<PersonDetalj>("admin/person", { user_id: id })
      .then(setD)
      .catch((e: unknown) => setFel(e instanceof Error ? e.message : String(e)));
  }, [hamta, id]);
  if (fel) return <p role="alert">{fel}</p>;
  if (!d) return <p className="center">Hämtar …</p>;
  const p = d.rad;
  return (
    <div className="admin-person">
      <button className="tillbaka" onClick={tillbaka}>
        ‹ Alla personer
      </button>
      <h2>{vem(p)}</h2>
      <p className="small">
        {p.gast ? "Gäst" : `Inloggad (${p.email})`} · {d.grupp ?? gruppNamn(p.grupp) ?? "ingen grupp"} ·{" "}
        {p.samtycke ? "har samtyckt till spåret" : "inget samtycke: inga klick, vyer eller fritexter"} · id{" "}
        <code>{p.id}</code>
      </p>
      <div className="admin-tal-rad">
        <Tal varde={p.aktivMin} etikett="minuter" under={`${p.besok} besök`} />
        <Tal varde={p.val} etikett="val" under={`${p.ledtrad} ledtrådar · ${p.omval} omval`} />
        <Tal varde={p.medianValS === null ? "–" : `${sv(p.medianValS)} s`} etikett="per val (median)" />
        <Tal varde={`${p.fallKlara} av ${p.fallPaborjade}`} etikett="fall klara" />
        <Tal varde={datum(p.senast)} etikett="senast aktiv" under={p.plats ?? undefined} />
      </div>
      {p.flaggor.length > 0 && (
        <p className="banner">
          <strong>Flaggor:</strong> {p.flaggor.map(regelNamn).join(", ")}
        </p>
      )}
      <section className="g-kort" aria-labelledby="pers-krit">
        <h3 id="pers-krit">Kriterierna nu</h3>
        <ul className="admin-krit">
          {Object.entries(p.kriterier).map(([k, v]) => (
            <li key={k}>
              <span>{k}</span> <span className={`niva-text ${v}`}>{KRIT_NIVA[v] ?? v}</span>
            </li>
          ))}
        </ul>
      </section>
      {d.omgangar.map((o) => (
        <section key={o.id} className="g-kort" aria-label={`Omgång ${datum(o.skapad)}`}>
          <h3>
            Omgång {datum(o.skapad)} · {OMG_STATUS[o.status] ?? o.status} · innehåll {o.version}
          </h3>
          {o.fel && <p role="alert">Går inte att spela om: {o.fel}</p>}
          <div className="admin-rulla">
            <table className="admin-tabell tat">
              <thead>
                <tr>
                  <th scope="col">Tid</th>
                  <th scope="col">Scen</th>
                  <th scope="col">Händelse</th>
                  <th scope="col">I scenen</th>
                  <th scope="col">Bedömning</th>
                </tr>
              </thead>
              <tbody>
                {o.steg.map((s) => (
                  <tr key={s.seq} className={s.utforskar ? "utforskar" : undefined}>
                    <td>{datum(new Date(s.t).toISOString())}</td>
                    <td>
                      {s.titel}
                      <span className="small block">{s.fall}</span>
                    </td>
                    <td>
                      {HANDELSE[s.kind] ?? s.kind}
                      {s.text && <span className="block">{s.text}</span>}
                      {s.sakerhet !== undefined && <span className="small block">Säkerhet {s.sakerhet}</span>}
                      {s.fritext && <q className="block fritext">{s.fritext}</q>}
                    </td>
                    <td>{s.tidMs === null ? "" : `${Math.round(s.tidMs / 1000)} s`}</td>
                    <td className="small">
                      {s.obs.map((x) => `${x.krit} ${KRIT_NIVA[x.niva] ?? x.niva}`).join(", ")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
      {p.samtycke && (
        <section className="g-kort" aria-labelledby="pers-besok">
          <h3 id="pers-besok">Besök</h3>
          {d.besok.length === 0 && <p>Inget spår sparat ännu.</p>}
          <ul className="admin-lista">
            {d.besok.map((b) => (
              <li key={b.sid}>
                {datum(b.start)} · {sv(b.min)} min · {b.skarm ?? "okänd skärm"} · {b.vyer.join(" → ")}
              </li>
            ))}
          </ul>
          <AnvandningVy a={d.anvandning} kort />
        </section>
      )}
    </div>
  );
}

const HANDELSE: Record<string, string> = {
  choose: "Val",
  hint: "Ledtråd",
  undo: "Omval",
  start: "Start",
  read: "Läste kort",
  efterarbete: "Efterarbete",
  ledarsyfte: "Ledarfrågorna",
  experiment: "Vardagsexperiment",
};

// ———————————————————————————————————————————— Grupper

function GruppVy({ data, hamta, efter }: { data: Data; hamta: Hamta; efter: () => void }) {
  const [namn, setNamn] = useState("");
  const [ny, setNy] = useState<{ namn: string; kod: string } | null>(null);
  const [fel, setFel] = useState<string | null>(null);
  const lank = (kod: string) =>
    typeof location === "undefined" ? `?grupp=${kod}` : `${location.origin}${location.pathname}?grupp=${kod}`;
  return (
    <>
      <div className="admin-rulla">
        <table className="admin-tabell">
          <thead>
            <tr>
              <th scope="col">Grupp</th>
              <th scope="col">Kod</th>
              <th scope="col">Spelare</th>
              <th scope="col">Aktiva 7 d</th>
              <th scope="col">Minuter (median)</th>
              <th scope="col">Fall klara (median)</th>
              <th scope="col">Andel visat</th>
            </tr>
          </thead>
          <tbody>
            {data.grupper.map((g) => (
              <tr key={g.id}>
                <th scope="row">{g.namn}</th>
                <td>
                  <code>{g.kod}</code>
                </td>
                <td>{g.spelare}</td>
                <td>{g.aktiva7}</td>
                <td>{g.medianAktivMin ?? "–"}</td>
                <td>{g.fallKlaraMedian ?? "–"}</td>
                <td>{g.visatAndel === null ? "–" : `${Math.round(g.visatAndel * 100)} %`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <form
        className="g-kort"
        onSubmit={(e) => {
          e.preventDefault();
          setFel(null);
          hamta<{ grupp: { namn: string; kod: string } }>("admin/grupp", { namn })
            .then((r) => {
              setNy(r.grupp);
              setNamn("");
              efter();
            })
            .catch((err: unknown) => setFel(err instanceof Error ? err.message : String(err)));
        }}
      >
        <h2>Ny testgrupp</h2>
        <label className="falt">
          <span>Namn</span>
          <input value={namn} maxLength={80} onChange={(e) => setNamn(e.target.value)} required />
        </label>
        <button className="btn primary small">Skapa grupp</button>
        {fel && <p role="alert">{fel}</p>}
        {ny && (
          <p role="status">
            {ny.namn} har koden <code>{ny.kod}</code>. Inbjudningslänk: <code>{lank(ny.kod)}</code>
          </p>
        )}
        <p className="small">
          Deltagarna går med genom länken eller genom att skriva koden i Ex libris. En spelare kan vara med i
          en grupp åt gången.
        </p>
      </form>
      <GruppMalForm hamta={hamta} />
    </>
  );
}

// ———————————————————————————————————————————— Användning

const VY_NAMN: Record<string, string> = {
  hem: "Hem",
  spela: "Läsa (scen)",
  aterblick: "Återblick",
  utveckling: "Resan",
  allaval: "Alla val",
  profil: "Ex libris",
  register: "Register",
  evidens: "Evidensbanken",
  begrepp: "Begrepp",
  kurser: "Kurser",
  losblad: "Lösblad",
  minne: "Minnen",
  person: "Personer",
  labb: "Labbet",
  om: "Om",
  bedom: "Bedömarläget",
  admin: "Administration",
};

function AnvandningVy({ a, kort }: { a: Oversikt["anvandning"]; kort?: boolean }) {
  if (a.samtyckt === 0) return <p>Inget spår ännu. Spåret sparas bara för dem som samtyckt.</p>;
  const lista = (rubrik: string, rader: { target: string; n: number; personer?: number }[]) => (
    <section className="g-kort">
      <h3>{rubrik}</h3>
      {rader.length === 0 ? (
        <p className="small">Inget.</p>
      ) : (
        <ul className="admin-lista">
          {rader.map((r) => (
            <li key={r.target}>
              {r.target} · {r.n}
              {r.personer !== undefined && !kort ? ` (${r.personer} pers.)` : ""}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
  return (
    <>
      {!kort && (
        <p className="small">
          {a.samtyckt} personer med samtycke, {a.besok} besök. Tid räknas mellan vybyten, utan pauser över 20
          minuter.
        </p>
      )}
      <div className="admin-rulla">
        <table className="admin-tabell">
          <thead>
            <tr>
              <th scope="col">Vy</th>
              <th scope="col">Besökare</th>
              <th scope="col">Gånger</th>
              <th scope="col">Minuter</th>
            </tr>
          </thead>
          <tbody>
            {a.vyer.map((v) => (
              <tr key={v.target}>
                <th scope="row">{VY_NAMN[v.target] ?? v.target}</th>
                <td>{v.besokare}</td>
                <td>{v.ganger}</td>
                <td>{sv(v.tidMin)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="g-rad">
        {lista("Öppnat", a.oppnat)}
        {lista("Klick", a.klick)}
        {!kort && lista("Fel i webbläsaren", a.fel)}
        {!kort && lista("Skärmar", a.skarmar)}
        {!kort && lista("Teman", a.teman)}
      </div>
    </>
  );
}

// ———————————————————————————————————————————— Reglerna

function ReglerVy({ data }: { data: Data }) {
  return (
    <>
      <p>
        Avvikelserna räknas fram med fasta regler. Varje regel kräver ett minsta underlag, så att en enda
        spelare inte kan ge en flagga på helheten. Reglerna finns i{" "}
        <code>supabase/functions/_shared/analys.ts</code>.
      </p>
      <div className="admin-rulla">
        <table className="admin-tabell">
          <thead>
            <tr>
              <th scope="col">Regel</th>
              <th scope="col">Område</th>
              <th scope="col">Flaggas när</th>
              <th scope="col">Minsta underlag</th>
              <th scope="col">Förslag</th>
            </tr>
          </thead>
          <tbody>
            {data.regler.map((r) => (
              <tr key={r.id}>
                <th scope="row">{r.rubrik}</th>
                <td>{OMRADE[r.omrade]}</td>
                <td>{r.villkor}</td>
                <td>{r.minsta}</td>
                <td>{r.forslag}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function GruppMalForm({ hamta }: { hamta: Hamta }) {
  const [kod, setKod] = useState("");
  const [mal, setMal] = useState(100);
  const [besked, setBesked] = useState<{ text: string; fel: boolean } | null>(null);
  return (
    <form
      className="g-kort"
      onSubmit={(e) => {
        e.preventDefault();
        hamta("admin/gruppmal", { kod, mal })
          .then(() => setBesked({ text: `Målet för ${kod.toUpperCase()} är ${mal} fall.`, fel: false }))
          .catch((err: unknown) =>
            setBesked({ text: err instanceof Error ? err.message : String(err), fel: true }),
          );
      }}
    >
      <h2>Gruppmål</h2>
      <p className="small">
        Hur många klara fall gruppen ska nå tillsammans. Spelarna ser bara gruppens summa, och först när minst
        tre är med. Förvalt är 100.
      </p>
      <label className="falt">
        <span>Gruppkod</span>
        <input value={kod} maxLength={12} onChange={(e) => setKod(e.target.value.toUpperCase())} required />
      </label>
      <label className="falt">
        <span>Mål (antal klara fall)</span>
        <input
          type="number"
          min={1}
          max={100000}
          value={mal}
          onChange={(e) => setMal(Number(e.target.value))}
          required
        />
      </label>
      <button className="btn ghost small">Sätt målet</button>
      {besked && <p role={besked.fel ? "alert" : "status"}>{besked.text}</p>}
    </form>
  );
}

// Medaljerna och diplomen: egna sidor att läsa om dem, med en sida per medalj och per diplom. Medaljer ges för
// vad spelaren gjort; diplom intygar godkända färdigheter i flera arenor. De två hålls isär.
import { diplomas, forklara, medals, summarize, type Game } from "@ledarskapsspelet/engine";
import { course } from "@ledarskapsspelet/content";
import {
  diplomniva,
  diplomregler,
  diplomstatus,
  kategorier,
  medaljregler,
  nivaer,
  poangregler,
} from "@ledarskapsspelet/ramverk";
import { MEDALJNAMN, MEDALJSLAG, MedaljMarke } from "./Panels.tsx";
import { rader, TYP } from "./Kurser.tsx";
import { kursLank } from "./Tagg.tsx";
import { Fall, KategoriMarke, Ruta, StegMarke } from "./Design.tsx";

export type UtmarkelseFlik = "medaljer" | "diplom";

export function UtmarkelseHuvud({ aktiv }: { aktiv: UtmarkelseFlik }) {
  return (
    <div className="rum-huvud">
      <p className="kicker">Resan</p>
      <nav className="flikar" aria-label="Utmärkelser">
        <a href="#utveckling">Översikt</a>
        <a href="#medaljer" aria-current={aktiv === "medaljer" ? "page" : undefined}>
          Medaljer
        </a>
        <a href="#diplom" aria-current={aktiv === "diplom" ? "page" : undefined}>
          Diplom
        </a>
      </nav>
    </div>
  );
}

// ———————————————————————————————————————————— Medaljer

export function MedaljerSida({ game }: { game?: Game }) {
  const tagna = game ? medals(course, game.state) : [];
  const alla = course.medals ?? [];
  return (
    <section className="rum resan utmarkelser" aria-labelledby="medaljer-titel">
      <UtmarkelseHuvud aktiv="medaljer" />
      <h2 id="medaljer-titel">Medaljerna</h2>
      <p className="lead">
        Medaljerna uppmärksammar vad du gör i spelet: att du prövar nya arenor, läser forskningen, tar hand om
        relationer, skriver reflektioner och kommer tillbaka. De säger aldrig hur ett val bedömdes eller hur
        berättelsen slutade.{" "}
        {game ? `Du har tagit ${tagna.length} av ${alla.length}.` : `Det finns ${alla.length}.`}
      </p>
      <Fall rubrik="Så fungerar medaljerna" ikon="info">
        <ul>
          {medaljregler.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </Fall>
      {MEDALJSLAG.map(([kind, text]) => {
        const ms = alla.filter((m) => m.kind === kind);
        if (ms.length === 0) return null;
        const n = ms.filter((m) => tagna.some((t) => t.id === m.id)).length;
        return (
          <section key={kind} className="medalj-grupp" aria-labelledby={`ms-${kind}`}>
            <h3 id={`ms-${kind}`}>
              <MedaljMarke kind={kind} tagen /> {MEDALJNAMN[kind]}{" "}
              <span className="small">· {game ? `${n} av ${ms.length}` : `${ms.length} medaljer`}</span>
            </h3>
            <p className="small">{text}</p>
            <ul className="medalj-kort">
              {ms.map((m) => {
                const tagen = tagna.some((t) => t.id === m.id);
                return (
                  <li key={m.id} className={tagen ? "tagen" : "ej-tagen"}>
                    <a href={`#medalj-${m.id}`}>
                      <MedaljMarke kind={m.kind} tagen={tagen} />
                      <span>
                        <strong>{m.label}</strong>
                        <span className="small">{m.text}</span>
                        <span className="small status">{tagen ? "Tagen" : "Inte tagen än"}</span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </section>
  );
}

export function MedaljSida({ id, game }: { id: string; game?: Game }) {
  const m = (course.medals ?? []).find((x) => x.id === id);
  if (!m)
    return (
      <section className="panel">
        <h2>Medaljen finns inte</h2>
        <a href="#medaljer">Till alla medaljer</a>
      </section>
    );
  const tagen = game ? medals(course, game.state).some((x) => x.id === id) : false;
  const syskon = (course.medals ?? []).filter((x) => x.kind === m.kind && x.id !== id);
  return (
    <section className="rum resan utmarkelser" aria-labelledby="medalj-titel">
      <UtmarkelseHuvud aktiv="medaljer" />
      <p className="kicker">
        <a href="#medaljer">Medaljerna</a> · {MEDALJNAMN[m.kind]}
      </p>
      <h2 id="medalj-titel" className="medalj-rubrik">
        <MedaljMarke kind={m.kind} tagen={tagen} /> {m.label}
      </h2>
      <p className="lead">{m.text}</p>
      <p>
        <span className={`badge ${tagen ? "st-godkand" : "st-pagar"}`}>
          {tagen ? "Tagen" : "Inte tagen än"}
        </span>
      </p>
      <h3>Varför den finns</h3>
      <p>{MEDALJSLAG.find(([k]) => k === m.kind)?.[1]} Medaljen ges för handlingen, inte för hur det gick.</p>
      <p className="small">
        Medaljer räknas inte mot diplom och ger inga poäng för valen. Grunden är forskningen om belöningar:
        belöningar som hänger på prestation kan tränga undan lusten att lära (<a href="#evidens-T27">T27</a>),
        och spelifiering hjälper när den stöder lärandet (<a href="#evidens-T05">T05</a>).
      </p>
      {syskon.length > 0 && (
        <>
          <h3>Andra medaljer för {MEDALJNAMN[m.kind]?.toLowerCase()}</h3>
          <ul className="lankar">
            {syskon.map((s) => (
              <li key={s.id}>
                <a href={`#medalj-${s.id}`}>{s.label}</a>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

// ———————————————————————————————————————————— Diplom

const STEG = ["A", "B", "C", "D"] as const;

export function DiplomenSida({ game }: { game?: Game }) {
  const ds = game ? diplomas(course, game.state) : [];
  const alla = course.diplomas ?? [];
  // Det diplom som är närmast att klaras: klara först, sedan flest godkända färdigheter och arenor.
  const godkanda = (d: (typeof ds)[number]) =>
    game
      ? summarize(course, game.state).filter(
          (x) => d.diploma.skills.includes(x.skill.id) && x.status === "godkand",
        ).length
      : 0;
  const narmast = ds
    .map((d) => ({ ...d, godkanda: godkanda(d) }))
    .filter((d) => d.status === "klart" || d.godkanda > 0 || d.arenas.length > 0)
    .sort((a, b) => b.godkanda + b.arenas.length - (a.godkanda + a.arenas.length))[0];
  return (
    <section className="rum resan utmarkelser" aria-labelledby="diplom-titel">
      <UtmarkelseHuvud aktiv="diplom" />
      <h2 id="diplom-titel">Diplomen</h2>
      <p className="lead">
        Ett diplom intygar att du klarat en kategori av ledarskap på ett steg: att färdigheterna är godkända
        och att du visat dem i flera arenor, eftersom det är så man ser att en förmåga går att föra över.
        Diplomen är något annat än medaljerna och poängen, som aldrig räknas hit.
      </p>
      {narmast && (
        <Ruta
          ton="nyckel"
          rubrik={
            narmast.status === "klart"
              ? `Klart: ${narmast.diploma.label}`
              : `Närmast: ${narmast.diploma.label}`
          }
          ikon="prov"
        >
          <p>
            {narmast.status === "klart"
              ? "Du har klarat diplomet. Det syns i din profil."
              : `${narmast.godkanda} av ${narmast.diploma.skills.length} färdigheter godkända, visat i ${narmast.arenas.length} av ${narmast.diploma.arenas} arenor.`}
          </p>
          <a className="btn primary" href={`#diplom-${narmast.diploma.id}`}>
            Se vad som krävs
          </a>
        </Ruta>
      )}
      <h3>Fyra steg</h3>
      <dl className="steg-lista">
        {STEG.map((s) => (
          <div key={s}>
            <dt>
              <StegMarke steg={s} kort /> {diplomniva[s].namn}
            </dt>
            <dd>
              {diplomniva[s].beskrivning}{" "}
              <span className="small">
                {s === "A" || s === "B"
                  ? "Grunden: inget diplom. Det du visar syns i Din resa och i färdigheterna."
                  : `Kräver ${diplomregler[s].fallPerNiva} fall per nivå, minst ${diplomregler[s].arenor} arenor och ${diplomregler[s].prov} prov per kriterium.`}
              </span>
            </dd>
          </div>
        ))}
      </dl>
      <h3>Kategorier och steg</h3>
      <p className="small">
        Varje ruta är ett möjligt diplom. De med en länk finns i spelet nu, de andra kommer när det finns fall
        för dem.
      </p>
      <div className="tabell-rulla">
        <table className="stat-tabell diplomkarta">
          <thead>
            <tr>
              <th scope="col">Kategori</th>
              {STEG.map((s) => (
                <th key={s} scope="col">
                  {diplomniva[s].namn}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {kategorier.map((k) => (
              <tr key={k.id}>
                <th scope="row">
                  <KategoriMarke id={k.id} />
                  <span className="small">{k.fraga}</span>
                </th>
                {STEG.map((s) => {
                  const d = alla.find((x) => x.kategori === k.id && x.steg === s);
                  const st = ds.find((x) => x.diploma.id === d?.id);
                  return (
                    <td key={s} className={d ? `dipl-${st?.status ?? "inget"}` : "tom"}>
                      {d ? (
                        <a href={`#diplom-${d.id}`}>
                          {st?.status === "klart" ? "Klart" : game ? "Pågår" : "Läs mer"}
                        </a>
                      ) : s === "A" || s === "B" ? (
                        <span className="small">Grund</span>
                      ) : (
                        <span className="small">Kommer</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small">{diplomstatus.nu}</p>
      <Fall rubrik="Poäng, topplista och diplom" ikon="info">
        <ul>
          {poangregler.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </Fall>
    </section>
  );
}

export function DiplomSida({ id, game }: { id: string; game?: Game }) {
  const d = (course.diplomas ?? []).find((x) => x.id === id);
  if (!d)
    return (
      <section className="panel">
        <h2>Diplomet finns inte</h2>
        <a href="#diplom">Till alla diplom</a>
      </section>
    );
  const kat = kategorier.find((k) => k.id === d.kategori);
  const st = game ? diplomas(course, game.state).find((x) => x.diploma.id === id) : undefined;
  const regel = diplomregler[d.steg];
  const nivaLista = nivaer.filter((n) => kat?.nivaer.includes(n.nr) && n.steg === d.steg);
  const fall = rader().filter((r) => r.skill && d.skills.includes(r.skill));
  // Vad som återstår per färdighet, med namn, och nästa giltiga sätt att visa det.
  const vagen = game
    ? forklara(course, game.state).filter((f) => d.skills.includes(f.skill) && f.status !== "godkand")
    : [];
  return (
    <section className="rum resan utmarkelser" aria-labelledby="diplomet-titel">
      <UtmarkelseHuvud aktiv="diplom" />
      <p className="kicker">
        <a href="#diplom">Diplomen</a> · Steg {d.steg}
      </p>
      <h2 id="diplomet-titel">{d.label}</h2>
      <div className="marken">
        {kat && <KategoriMarke id={kat.id} />}
        <StegMarke steg={d.steg} />
      </div>
      <p className="lead">{kat?.fraga}</p>
      {st && (
        <p>
          <span className={`badge ${st.status === "klart" ? "st-godkand" : "st-pagar"}`}>
            {st.status === "klart" ? "Klart" : "Pågår"}
          </span>{" "}
          {st.arenas.length > 0 &&
            `Visat i ${st.arenas.length} ${st.arenas.length === 1 ? "arena" : "arenor"}: ${st.arenas
              .map((a) => course.arenas?.[a]?.label ?? a)
              .join(", ")}.`}
        </p>
      )}
      <Ruta ton="nyckel" rubrik="Det här krävs" ikon="prov">
        <ul>
          <li>
            Godkänt i{" "}
            {d.skills.map((s, i) => (
              <span key={s}>
                {i > 0 && " och "}
                <a href={kursLank("fardighet", s)}>{course.skills[s]?.label ?? s}</a>
              </span>
            ))}
            .
          </li>
          <li>
            Visat i minst {d.arenas} {d.arenas === 1 ? "arena" : "arenor"} med intyg. Familj, nära relationer
            och självledarskap är övningsarenor och räknas inte.
          </li>
          <li>
            {regel.fallPerNiva} fall per nivå och {regel.prov} prov per kriterium.
          </li>
        </ul>
      </Ruta>
      {nivaLista.length > 0 && (
        <>
          <h3>Nivåerna i diplomet</h3>
          <ul>
            {nivaLista.map((n) => (
              <li key={n.id}>
                <strong>
                  Nivå {n.nr}, {n.namn}.
                </strong>{" "}
                {n.mal}
              </li>
            ))}
          </ul>
        </>
      )}
      {st && st.saknas.length > 0 && (
        <>
          <h3>Det som saknas</h3>
          <ul>
            {st.saknas.map((s) => (
              <li key={s}>
                {s.replace(/: inget innehåll ännu\./, ": spelet saknar ännu uppgifter för den nivån.")}
              </li>
            ))}
          </ul>
        </>
      )}
      {vagen.length > 0 && (
        <Ruta ton="lar" rubrik="Vägen vidare" ikon="karta">
          <ul>
            {vagen.map((f) => (
              <li key={f.skill}>
                <strong>{f.label}.</strong> {f.saknas.join(" ")} {f.besked}
              </li>
            ))}
          </ul>
          {vagen.some((f) => f.nasta) && (
            <a className="btn primary" href="#spela">
              Till knutpunkten
            </a>
          )}
        </Ruta>
      )}
      {fall.length > 0 && (
        <>
          <h3>Fall som räknas</h3>
          <ul className="lankar">
            {fall.map((r) => (
              <li key={r.id}>
                <a href={`#kurs-${r.caseId}`}>{r.title}</a>{" "}
                <span className="small">
                  · <a href={kursLank("typ", r.typ)}>{TYP[r.typ]}</a> ·{" "}
                  <a href={kursLank("arena", r.arena)}>{course.arenas?.[r.arena]?.label ?? r.arena}</a>
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
      <p className="small">
        {diplomstatus.nu} {diplomstatus.certifiering}
      </p>
    </section>
  );
}

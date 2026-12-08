import {
  certificates,
  forklara,
  knownBy,
  retrospect,
  summarize,
  view,
  type Game,
  type Level,
} from "@ledarskapsspelet/engine";
import { castOrder, course, evidence } from "@ledarskapsspelet/content";

export const LEVEL: Record<Level | "otillrackligt", string> = {
  visat: "Visat",
  delvis: "Delvis visat",
  ej: "Ännu ej visat",
  otillrackligt: "Otillräckligt underlag",
};

const CASE_NAME: Record<string, string> = {
  S1: "Leveransen på fredag",
  P1: "Exporten klockan 14.00",
  P2: "Schemat som beslutas i morgon",
  P3: "Frågan som aldrig kom upp",
  P4: "Analysen som blev din",
};

export function Sidebar({ game }: { game: Game }) {
  const v = view(course, game);
  const inChapter = v.caseId === "S1";
  const present = new Set(v.paragraphs.map((p) => p.who).filter((x): x is string => Boolean(x)));
  const cast = inChapter ? castOrder : ["du", ...present];
  // Bara det aktuella fallets kunskap. Tidigare fall finns i återblicken.
  const known = knownBy(course, game, "du", v.caseId);
  return (
    <aside className="side" aria-label="Läget">
      {v.promises.length > 0 && (
        <section>
          <h3>Dina åtaganden</h3>
          <ul className="promises">
            {v.promises.map((p) => (
              <li key={p.id} className={p.overdueSoon ? "soon" : undefined}>
                <span>{p.what}</span>
                <span className="small">
                  till {p.to} · senast {p.due}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section>
        <h3>Personerna</h3>
        <dl className="cast">
          {cast.map((id) => {
            const c = course.characters[id];
            if (!c) return null;
            return (
              <div key={id}>
                <dt>
                  {c.name} <span className="small">{c.role}</span>
                </dt>
                <dd>{c.mandate}</dd>
              </div>
            );
          })}
        </dl>
      </section>
      {known.length > 0 && (
        <details>
          <summary>Det här vet du ({known.filter((k) => !/^(lofte|hallet|brutet):/.test(k)).length})</summary>
          <ul className="known">
            {known
              .filter((k) => !/^(lofte|hallet|brutet):/.test(k))
              .map((k) => (
                <li key={k}>{k}</li>
              ))}
          </ul>
        </details>
      )}
    </aside>
  );
}

export function Retro({ game }: { game: Game }) {
  const entries = retrospect(course, game);
  const cases = [...new Set(entries.map((e) => course.scenes[e.scene]?.case ?? ""))].filter(
    (c) => c !== "knut",
  );
  return (
    <section className="panel" aria-labelledby="retro-title">
      <h2 id="retro-title">Återblick</h2>
      <p className="lead">
        Vad du visste vid varje beslut, vad du gjorde och vad som följde. Bedömningen gäller valet utifrån
        läget då, inte hur det gick sedan.
      </p>
      {cases.length === 0 && <p>Inget har hänt än.</p>}
      {cases.map((c) => (
        <div key={c} className="retro-case">
          <h3>{CASE_NAME[c] ?? c}</h3>
          <ol className="timeline">
            {entries
              .filter((e) => course.scenes[e.scene]?.case === c)
              .map((e, i) => (
                <li key={i} className={`t-${e.kind}`}>
                  <span className="t-time">{e.clock}</span>
                  <div className="t-body">
                    <p>{e.text}</p>
                    {e.knew.length > 0 && (
                      <details>
                        <summary>Det här visste du</summary>
                        <ul>
                          {e.knew.map((k) => (
                            <li key={k}>{k}</li>
                          ))}
                        </ul>
                      </details>
                    )}
                    {e.feedback.map((o, j) => {
                      const crit = course.skills[o.skill]?.criteria.find((x) => x.id === o.crit);
                      return (
                        <div key={j} className={`fb lv-${o.level}`}>
                          <span className={`level lv-${o.level}`}>{LEVEL[o.level]}</span>
                          <strong>{crit?.label}</strong> {o.why}
                          {o.supported && <span className="small"> Med stöd.</span>}
                        </div>
                      );
                    })}
                  </div>
                </li>
              ))}
          </ol>
        </div>
      ))}
    </section>
  );
}

export function Profile({ game }: { game: Game }) {
  const sums = summarize(course, game.state);
  const certs = certificates(course, game.state);
  return (
    <section className="panel" aria-labelledby="profile-title">
      <h2 id="profile-title">Din profil</h2>
      <p className="lead">
        Pilotregel: ett kriterium räknas som visat när du har visat det självständigt i två olika fall, varav
        ett prov. Regeln ska kalibreras med målgruppen.
      </p>
      {sums.map((s) => (
        <div key={s.skill.id} className="skill">
          <div className="skill-head">
            <h3>{s.skill.label}</h3>
            <span className={`badge st-${s.status}`}>
              {s.status === "godkand" ? "Godkänd" : s.status === "pagar" ? "Pågår" : "Otillräckligt underlag"}
            </span>
          </div>
          <p className="small">{s.skill.goal}</p>
          <Besked game={game} skill={s.skill.id} />
          <table className="crits">
            <thead>
              <tr>
                <th scope="col">Kriterium</th>
                <th scope="col">Senaste fallet</th>
                <th scope="col">Självständigt visat</th>
              </tr>
            </thead>
            <tbody>
              {s.crits.map((c) => (
                <tr key={c.crit.id}>
                  <th scope="row">
                    {c.crit.label}
                    <span className="small">{c.crit.lookFor}</span>
                  </th>
                  <td>
                    <span className={`level lv-${c.status}`}>{LEVEL[c.status]}</span>
                    {c.supported && <span className="small"> med stöd</span>}
                  </td>
                  <td>
                    {c.cases.length >= s.skill.requiredCases
                      ? `Krav uppfyllt · visat i ${c.cases.length} fall`
                      : `${c.cases.length} av ${s.skill.requiredCases} fall`}
                    {c.cases.length > 0 && (
                      <span className="small">{c.cases.map((x) => CASE_NAME[x] ?? x).join(", ")}</span>
                    )}
                    <span className="small">{c.provShown ? "Visat i prov" : "Inte i prov än"}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
      {certs.map((c) => (
        <div key={c.skill} className="cert">
          <h3>Internt intyg: {c.label}</h3>
          <p>{c.goal}</p>
          <ul>
            {c.criteria.map((k) => (
              <li key={k.id}>
                {k.label}: visat i {k.cases.map((x) => CASE_NAME[x] ?? x).join(" och ")}
              </li>
            ))}
          </ul>
          <p className="small">
            Prövningsform: övning och självständigt prov i webbformat. Innehåll {c.version}, regler {c.rules}.
            Intyget gäller utbildning och utveckling, inte urval eller personalbeslut.
          </p>
        </div>
      ))}
    </section>
  );
}

export function About({ mode }: { mode: "lokal" | "moln" }) {
  return (
    <section className="panel" aria-labelledby="about-title">
      <h2 id="about-title">Om spelet</h2>
      <p className="lead">
        En pilot för utbildningsspåret Vardagsledarskap: att leda utan att vara chef. Två färdigheter prövas:
        att föra en invändning vidare och att reparera förtroende efter ett eget agerande.
      </p>
      <h3>Dina uppgifter</h3>
      <p>
        {mode === "lokal"
          ? "Omgången sparas bara i den här webbläsaren. Ingenting skickas någonstans."
          : "Du spelar med ett anonymt id. Dina val och frivilliga fritextsvar sparas i en databas i EU. Fritextsvar kan läsas av två bedömare utan att de ser vem du är. Du kan radera allt när som helst."}{" "}
        Skriv inga verkliga namn eller personuppgifter i fritextsvaren.
      </p>
      <h3>Evidenskort</h3>
      <p className="small">
        Vad källan stödjer, vad som är manusantagande och hur det används. Numren hänvisar till
        forskningsregistret.
      </p>
      <div className="cards">
        {evidence.map((e) => (
          <article key={e.id} className="ecard">
            <h4>
              {e.id} · {e.sources}
            </h4>
            <p>{e.claim}</p>
            <p className="small">
              <strong>Avgränsning.</strong> {e.limits}
            </p>
            <p className="small">
              <strong>I spelet.</strong> {e.design}
            </p>
            <p className="small">
              Register {e.register.join(", ")} · {e.crits.join(", ")}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

/** Ett begripligt besked per färdighet: godkänd, nästa steg eller varför underlaget inte räcker. */
export function Besked({ game, skill, kort }: { game: Game; skill?: string; kort?: boolean }) {
  const lista = forklara(course, game.state).filter((f) => !skill || f.skill === skill);
  return (
    <>
      {lista.map((f) => (
        <div key={f.skill} className={`besked st-${f.status}`}>
          {!skill && <strong>{f.label}. </strong>}
          {/* Vid knutpunkten står nästa steg redan i förslagen nedanför. */}
          {kort && f.nasta ? "Det här saknas för ett intyg:" : f.besked}
          {f.saknas.length > 0 && (
            <ul>
              {f.saknas.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </>
  );
}

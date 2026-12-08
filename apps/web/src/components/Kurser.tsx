// Kursbanken: alla fall, övningar, prov, kapitel och perspektiv, ordnade efter färdighet, med arena, roll och
// var spelaren står. Fallen spelas via knutpunkten, där spelet föreslår dem när de passar.
import { useMemo, useState } from "react";
import { summarize, type Game, type Offer } from "@ledarskapsspelet/engine";
import { course, vardagsfraga } from "@ledarskapsspelet/content";
import { nivaer } from "@ledarskapsspelet/ramverk";

const TYP: Record<Offer["kind"] | "sidouppdrag", string> = {
  ovning: "Övning",
  prov: "Prov",
  likvardig: "Likvärdig uppgift",
  kapitel: "Kapitel",
  repetition: "Repetition",
  perspektiv: "Perspektiv",
  sidouppdrag: "Sidouppdrag",
};

const ANSVAR: Record<string, string> = {
  medarbetare: "Medarbetare",
  samordnare: "Samordnare",
  fortroendevald: "Förtroendevald",
  chef: "Chef",
  privat: "Privat",
  informell: "Informell ledare",
};

interface Rad {
  id: string;
  caseId: string;
  title: string;
  typ: keyof typeof TYP;
  skill?: string;
  crits: string[];
  arena: string;
  ansvar?: string;
  karna?: string;
  uppdrag?: string;
}

function rader(): Rad[] {
  const ut: Rad[] = course.offers.map((o) => {
    const caseId = course.scenes[o.scene]?.case ?? o.id;
    const c = course.cases?.[caseId];
    return {
      id: o.id,
      caseId,
      title: c?.title ?? o.label.replace(/^[^:]+: /, ""),
      typ: o.kind,
      skill: o.skill || undefined,
      crits: o.crits ?? [],
      arena: c?.arena ?? "",
      ansvar: c?.ansvar,
      karna: c?.karna,
      uppdrag: c?.uppdrag,
    };
  });
  for (const q of course.quests ?? []) {
    const caseId = course.scenes[q.scene]?.case ?? q.id;
    const c = course.cases?.[caseId];
    ut.push({
      id: q.id,
      caseId,
      title: c?.title ?? q.label,
      typ: "sidouppdrag",
      crits: [],
      arena: c?.arena ?? "",
      ansvar: c?.ansvar,
      uppdrag: c?.uppdrag,
    });
  }
  return ut;
}

export function Kurser({ game, goto }: { game?: Game; goto: (hash: string) => void }) {
  const alla = useMemo(rader, []);
  const [skill, setSkill] = useState("");
  const [arena, setArena] = useState("");
  const [typ, setTyp] = useState("");
  const [roll, setRoll] = useState("");
  const [visa, setVisa] = useState<"alla" | "ospelade" | "spelade">("alla");
  const spelat = (caseId: string) =>
    Boolean(game?.state.visited.some((id) => course.scenes[id]?.case === caseId));
  const sums = game ? summarize(course, game.state) : [];
  const lista = alla.filter(
    (r) =>
      (!skill || r.skill === skill) &&
      (!arena || r.arena === arena) &&
      (!typ || r.typ === typ) &&
      (!roll || r.ansvar === roll) &&
      (visa === "alla" || (visa === "spelade") === spelat(r.caseId)),
  );
  const arenor = [...new Set(alla.map((r) => r.arena).filter(Boolean))];
  const roller = [...new Set(alla.map((r) => r.ansvar).filter((x): x is string => Boolean(x)))];
  const typer = [...new Set(alla.map((r) => r.typ))];
  const grupper = [...Object.values(course.skills).map((s) => s.id), ""];
  return (
    <section className="panel" aria-labelledby="kurser-titel">
      <h2 id="kurser-titel">Kurser och fall</h2>
      <p className="lead">
        Allt som finns att spela, ordnat efter färdighet. Spelet föreslår nästa steg vid knutpunkten utifrån
        vad du visat, så att proven kommer när de passar. Här ser du helheten och var du står.
      </p>
      <div className="filter" role="search">
        <label>
          Färdighet
          <select value={skill} onChange={(e) => setSkill(e.target.value)}>
            <option value="">Alla</option>
            {Object.values(course.skills).map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Arena
          <select value={arena} onChange={(e) => setArena(e.target.value)}>
            <option value="">Alla</option>
            {arenor.map((a) => (
              <option key={a} value={a}>
                {course.arenas?.[a]?.label ?? a}
              </option>
            ))}
          </select>
        </label>
        <label>
          Roll
          <select value={roll} onChange={(e) => setRoll(e.target.value)}>
            <option value="">Alla</option>
            {roller.map((r) => (
              <option key={r} value={r}>
                {ANSVAR[r] ?? r}
              </option>
            ))}
          </select>
        </label>
        <label>
          Typ
          <select value={typ} onChange={(e) => setTyp(e.target.value)}>
            <option value="">Alla</option>
            {typer.map((t) => (
              <option key={t} value={t}>
                {TYP[t]}
              </option>
            ))}
          </select>
        </label>
        {game && (
          <label>
            Visa
            <select value={visa} onChange={(e) => setVisa(e.target.value as typeof visa)}>
              <option value="alla">Alla</option>
              <option value="ospelade">Inte spelade</option>
              <option value="spelade">Spelade</option>
            </select>
          </label>
        )}
      </div>
      <p className="small" role="status">
        {lista.length} av {alla.length}.
      </p>
      {grupper.map((g) => {
        const iGrupp = lista.filter((r) => (r.skill ?? "") === g);
        if (iGrupp.length === 0) return null;
        const s = course.skills[g];
        const sum = sums.find((x) => x.skill.id === g);
        const niva = s?.niva ? nivaer.find((n) => n.id === s.niva) : undefined;
        return (
          <div key={g || "ovrigt"} className="kurs-grupp">
            <h3>
              {s ? s.label : "Utan bedömning: kapitel, perspektiv och sidouppdrag"}
              {sum && (
                <span className={`badge st-${sum.status}`}>
                  {sum.status === "godkand" ? "Godkänd" : sum.status === "pagar" ? "Pågår" : "Inte påbörjad"}
                </span>
              )}
            </h3>
            {s && (
              <p className="small">
                {niva ? `Nivå ${niva.nr}, ${niva.namn}. ` : ""}
                {s.goal}
              </p>
            )}
            <ul className="kurs-lista">
              {iGrupp.map((r) => (
                <li key={r.id} className={spelat(r.caseId) ? "spelad" : undefined}>
                  <div className="kurs-rad">
                    <strong>{r.title}</strong>
                    <span className={`tagg typ-${r.typ}`}>{TYP[r.typ]}</span>
                    {r.arena && <span className="tagg">{course.arenas?.[r.arena]?.label ?? r.arena}</span>}
                    {r.ansvar && <span className="tagg">{ANSVAR[r.ansvar] ?? r.ansvar}</span>}
                    {r.karna && <span className="tagg">Variant</span>}
                    {game && <span className="small">{spelat(r.caseId) ? "✓ Spelad" : "Inte spelad"}</span>}
                  </div>
                  {r.uppdrag && <p className="small">{r.uppdrag}</p>}
                  {r.crits.length > 0 && s && (
                    <p className="small">
                      Prövar:{" "}
                      {r.crits
                        .map(
                          (c) =>
                            `${s.criteria.find((x) => x.id === c)?.label ?? c} (${vardagsfraga[`${g}.${c}`] ?? ""})`,
                        )
                        .join(", ")}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
      <p>
        <button className="btn primary" onClick={() => goto("spela")}>
          {game ? "Till knutpunkten" : "Börja spela"}
        </button>
      </p>
    </section>
  );
}

// Registret längst bak i boken: sök bland personer, fall, forskning och begrepp, och hitta sidorna som inte
// har en egen flik (kurserna, evidensbanken, laboratoriet, om spelet).
import { useMemo, useState } from "react";
import { course, ordlista } from "@ledarskapsspelet/content";
import { poster } from "@ledarskapsspelet/ramverk";

type Slag = "person" | "fall" | "forskning" | "begrepp" | "sida";

interface Post {
  slag: Slag;
  namn: string;
  under: string;
  href?: string;
}

const SLAG: [Slag | "", string][] = [
  ["", "Allt"],
  ["person", "Personer"],
  ["fall", "Fall"],
  ["forskning", "Forskning"],
  ["begrepp", "Begrepp"],
];

const SIDOR: Post[] = [
  { slag: "sida", namn: "Kurser och fall", under: "Alla fall ordnade efter färdighet", href: "#kurser" },
  {
    slag: "sida",
    namn: "Evidensbanken",
    under: "Forskningen bakom valen, och hur starkt stödet är",
    href: "#evidens",
  },
  { slag: "sida", namn: "Laboratoriet", under: "Samma dilemma med ett faktum ändrat", href: "#labb" },
  { slag: "sida", namn: "Om spelet", under: "Hur bedömningen fungerar och vad som sparas", href: "#om" },
];

function allaPoster(): Post[] {
  const ut: Post[] = [];
  for (const c of Object.values(course.characters)) {
    if (c.id === "du") continue;
    ut.push({ slag: "person", namn: c.name, under: c.role, href: `#person-${c.id}` });
  }
  for (const c of Object.values(course.cases ?? {})) {
    if (c.id === "knut") continue;
    ut.push({
      slag: "fall",
      namn: c.title,
      under: course.arenas?.[c.arena]?.label ?? "Fall",
      href: `#kurs-${c.id}`,
    });
  }
  for (const p of poster)
    ut.push({ slag: "forskning", namn: p.namn, under: p.omrade, href: `#evidens-${p.id}` });
  for (const [term, def] of Object.entries(ordlista))
    ut.push({ slag: "begrepp", namn: term.charAt(0).toUpperCase() + term.slice(1), under: def });
  return ut.sort((a, b) => a.namn.localeCompare(b.namn, "sv"));
}

const ETIKETT: Record<Slag, string> = {
  person: "person",
  fall: "fall",
  forskning: "forskning",
  begrepp: "begrepp",
  sida: "sida",
};

export function Register() {
  const alla = useMemo(allaPoster, []);
  const [q, setQ] = useState("");
  const [slag, setSlag] = useState<Slag | "">("");
  const fraga = q.trim().toLocaleLowerCase("sv");
  const lista = alla.filter(
    (p) =>
      (!slag || p.slag === slag) &&
      // Utan sökord och filter visas inte de hundra forskningsposterna; de finns ett klick bort.
      (fraga || slag || p.slag !== "forskning") &&
      (!fraga ||
        p.namn.toLocaleLowerCase("sv").includes(fraga) ||
        p.under.toLocaleLowerCase("sv").includes(fraga)),
  );
  const grupper = new Map<string, Post[]>();
  for (const p of lista) {
    const b = p.namn.charAt(0).toLocaleUpperCase("sv");
    grupper.set(b, [...(grupper.get(b) ?? []), p]);
  }
  return (
    <section className="rum register" aria-labelledby="register-titel">
      <p className="kicker">Register</p>
      <h1 id="register-titel">Registret</h1>
      <div className="register-sok" role="search">
        <label htmlFor="register-q" className="sr-only">
          Sök i registret
        </label>
        <input
          id="register-q"
          type="search"
          placeholder="Sök: personer, fall, forskning, begrepp"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>
      <div className="chips" role="group" aria-label="Visa bara">
        {SLAG.map(([id, namn]) => (
          <button key={id || "allt"} className="chip" aria-pressed={slag === id} onClick={() => setSlag(id)}>
            {namn}
          </button>
        ))}
      </div>
      {!fraga && !slag && (
        <ul className="register-sidor">
          {SIDOR.map((p) => (
            <li key={p.namn}>
              <a href={p.href}>
                <strong>{p.namn}</strong>
                <span className="small">{p.under}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
      <p className="small" role="status">
        {lista.length} {lista.length === 1 ? "post" : "poster"}
        {!fraga && !slag ? ". Forskningen visas när du söker eller väljer Forskning." : "."}
      </p>
      <div className="register-lista">
        {[...grupper.entries()].map(([b, ps]) => (
          <section key={b} aria-label={b}>
            <h2 className="register-bokstav" aria-hidden="true">
              {b}
            </h2>
            <ul>
              {ps.map((p, i) =>
                p.href ? (
                  <li key={i}>
                    <a href={p.href}>
                      <span className="register-namn">{p.namn}</span>
                      <span className="register-under">
                        {ETIKETT[p.slag]} · {p.under}
                      </span>
                    </a>
                  </li>
                ) : (
                  <li key={i} className="begrepp">
                    <span className="register-namn">{p.namn}</span>
                    <span className="register-under">{p.under}</span>
                  </li>
                ),
              )}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}

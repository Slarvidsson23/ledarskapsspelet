// Registret längst bak i boken: sök bland personer, fall, forskning och begrepp, filtrera med färgade taggar
// och sortera. Varje tagg på en post går att klicka på för att visa bara det slaget.
import { useEffect, useMemo, useState } from "react";
import { begrepp, course } from "@ledarskapsspelet/content";
import { klasser, poster, type Klass } from "@ledarskapsspelet/ramverk";
import { evidensText } from "@ledarskapsspelet/ramverk/evidenstext";
import { StartKnapp, TYP, rader } from "./Kurser.tsx";
import type { EventInput, Game } from "@ledarskapsspelet/engine";
import { Ikon, type IkonNamn } from "./Design.tsx";
import { AktivaFilter, KLASSFARG, SLAGFARG, Tagg, arenaFarg, kategoriFarg, omradeFarg } from "./Tagg.tsx";

type Slag = "person" | "fall" | "forskning" | "begrepp" | "sida";
type Dim = "slag" | "arena" | "typ" | "fardighet" | "omrade" | "klass" | "kategori";

interface Etikett {
  dim: Dim;
  varde: string;
  text: string;
  farg: string;
}

interface Post {
  slag: Slag;
  namn: string;
  under: string;
  href: string;
  taggar: Etikett[];
  /** För sortering efter stöd. */
  klass?: Klass;
  /** Fallets rad i kursbanken, så att fallet går att starta från registret. */
  rad?: { id: string; caseId: string; typ: string };
}

const SLAG: Record<Slag, string> = {
  person: "Personer",
  fall: "Fall",
  forskning: "Forskning",
  begrepp: "Begrepp",
  sida: "Sidor",
};
const SLAGIKON: Record<Slag, IkonNamn> = {
  person: "person",
  fall: "kapitel",
  forskning: "lar",
  begrepp: "nyckel",
  sida: "karta",
};
const ETT: Record<Slag, string> = {
  person: "person",
  fall: "fall",
  forskning: "forskning",
  begrepp: "begrepp",
  sida: "sida",
};
const DIMNAMN: Record<Exclude<Dim, "slag">, string> = {
  arena: "Arena",
  typ: "Typ av fall",
  fardighet: "Färdighet",
  omrade: "Forskningsområde",
  klass: "Stöd",
  kategori: "Begreppskategori",
};
const GRAA = "#7a6a5a";

const SIDOR: Post[] = [
  ["Kurser och fall", "Alla fall ordnade efter färdighet", "#kurser"],
  ["Evidensbanken", "Forskningen bakom valen, och hur starkt stödet är", "#evidens"],
  ["Begreppen", "Orden spelet använder, med exempel och forskning", "#begrepp"],
  ["Laboratoriet", "Samma dilemma med ett faktum ändrat", "#labb"],
  ["Medaljerna", "Alla medaljer, vad de uppmärksammar och vilka du tagit", "#medaljer"],
  ["Diplomen", "Kategorier, steg och vad som krävs för ett diplom", "#diplom"],
  ["Om spelet", "Hur bedömningen fungerar och vad som sparas", "#om"],
].map(([namn, under, href]) => ({
  slag: "sida" as const,
  namn: namn!,
  under: under!,
  href: href!,
  taggar: [],
}));

function allaPoster(): Post[] {
  const ut: Post[] = [...SIDOR];
  for (const c of Object.values(course.characters)) {
    if (c.id === "du") continue;
    ut.push({ slag: "person", namn: c.name, under: c.role, href: `#person-${c.id}`, taggar: [] });
  }
  for (const m of course.medals ?? [])
    ut.push({ slag: "sida", namn: `Medalj: ${m.label}`, under: m.text, href: `#medalj-${m.id}`, taggar: [] });
  for (const d of course.diplomas ?? [])
    ut.push({
      slag: "sida",
      namn: `Diplom: ${d.label}`,
      under: "Vad diplomet kräver och vilka fall som räknas",
      href: `#diplom-${d.id}`,
      taggar: [],
    });
  const fallRader = rader();
  for (const c of Object.values(course.cases ?? {})) {
    if (c.id === "knut") continue;
    const r = fallRader.find((x) => x.caseId === c.id);
    const taggar: Etikett[] = [];
    if (c.arena)
      taggar.push({
        dim: "arena",
        varde: c.arena,
        text: course.arenas?.[c.arena]?.label ?? c.arena,
        farg: arenaFarg(c.arena),
      });
    if (r) taggar.push({ dim: "typ", varde: r.typ, text: TYP[r.typ], farg: GRAA });
    if (r?.skill && course.skills[r.skill])
      taggar.push({ dim: "fardighet", varde: r.skill, text: course.skills[r.skill]!.label, farg: "#3d6fb6" });
    ut.push({ slag: "fall", namn: c.title, under: c.uppdrag ?? "", href: `#kurs-${c.id}`, taggar, rad: r });
  }
  for (const p of poster)
    ut.push({
      slag: "forskning",
      namn: p.namn,
      under: `${p.upphov}. ${evidensText[p.id]?.kort ?? ""}`,
      href: `#evidens-${p.id}`,
      klass: p.klass,
      taggar: [
        {
          dim: "klass",
          varde: p.klass,
          text: `${p.klass} · ${klasser[p.klass].namn}`,
          farg: KLASSFARG[p.klass],
        },
        { dim: "omrade", varde: p.omrade, text: p.omrade, farg: omradeFarg(p.omrade) },
      ],
    });
  for (const b of begrepp)
    ut.push({
      slag: "begrepp",
      namn: b.term,
      under: b.kort,
      href: `#begrepp-${b.id}`,
      taggar: [{ dim: "kategori", varde: b.kategori, text: b.kategori, farg: kategoriFarg(b.kategori) }],
    });
  return ut;
}

type Sortering = "az" | "slag" | "styrka";
const KLASSORDNING: Klass[] = ["A", "B", "C", "D", "V"];

/** start: ett filter från adressen, "dim:värde", till exempel "omrade:Motivation". */
/** Registrets läge sparas för fliken, så att sökord, filter, ordning och plats finns kvar när man kommer tillbaka. */
const LAGE_NYCKEL = "ledarskapslyftet.register";
type Lage = { q: string; filter: Etikett[]; sort: Sortering; y: number };
function lasLage(): Lage | null {
  try {
    const x = sessionStorage.getItem(LAGE_NYCKEL);
    return x ? (JSON.parse(x) as Lage) : null;
  } catch {
    return null;
  }
}
function sparaLage(l: Lage) {
  try {
    sessionStorage.setItem(LAGE_NYCKEL, JSON.stringify(l));
  } catch {
    // Utan lagring börjar registret om, som förut.
  }
}

export function Register({
  start,
  game,
  goto,
  dispatch,
}: {
  start?: string;
  game?: Game;
  goto?: (hash: string) => void;
  dispatch?: (ev: EventInput) => Promise<string | null>;
} = {}) {
  const alla = useMemo(allaPoster, []);
  const [sparat] = useState(() => (start ? null : lasLage()));
  const [q, setQ] = useState(sparat?.q ?? "");
  const [filter, setFilter] = useState<Etikett[]>(() => {
    if (sparat) return sparat.filter;
    if (!start) return [];
    const i = start.indexOf(":");
    const dim = start.slice(0, i) as Dim;
    const varde = start.slice(i + 1);
    if (dim === "slag")
      return varde in SLAG ? [{ dim, varde, text: SLAG[varde as Slag], farg: SLAGFARG[varde] ?? GRAA }] : [];
    const t = alla.flatMap((p) => p.taggar).find((x) => x.dim === dim && x.varde === varde);
    return t ? [t] : [];
  });
  const [sort, setSort] = useState<Sortering>(sparat?.sort ?? "az");
  // Platsen i listan återställs en gång, när registret öppnas igen.
  useEffect(() => {
    if (sparat?.y) requestAnimationFrame(() => window.scrollTo(0, sparat.y));
  }, [sparat]);
  useEffect(() => {
    const spara = () => sparaLage({ q, filter, sort, y: window.scrollY });
    spara();
    window.addEventListener("scroll", spara, { passive: true });
    return () => {
      spara();
      window.removeEventListener("scroll", spara);
    };
  }, [q, filter, sort]);
  const fraga = q.trim().toLocaleLowerCase("sv");
  const slagFilter = filter.find((f) => f.dim === "slag")?.varde;

  const passar = (p: Post, utan?: Dim) =>
    filter.every((f) =>
      f.dim === utan
        ? true
        : f.dim === "slag"
          ? p.slag === f.varde
          : p.taggar.some((t) => t.dim === f.dim && t.varde === f.varde),
    ) &&
    (!fraga ||
      p.namn.toLocaleLowerCase("sv").includes(fraga) ||
      p.under.toLocaleLowerCase("sv").includes(fraga) ||
      p.taggar.some((t) => t.text.toLocaleLowerCase("sv").includes(fraga)));

  // Utan sökord och filter visas inte de över hundra forskningsposterna; de finns ett klick bort.
  const lista = alla
    .filter((p) => passar(p) && (fraga || filter.length > 0 || p.slag !== "forskning"))
    .sort((a, b) =>
      sort === "styrka"
        ? (a.klass ? KLASSORDNING.indexOf(a.klass) : 9) - (b.klass ? KLASSORDNING.indexOf(b.klass) : 9) ||
          a.namn.localeCompare(b.namn, "sv")
        : a.namn.localeCompare(b.namn, "sv"),
    );

  const satt = (e: Etikett) =>
    setFilter((fs) => {
      const finns = fs.some((f) => f.dim === e.dim && f.varde === e.varde);
      const utan = fs.filter((f) => f.dim !== e.dim);
      return finns ? utan : [...utan, e];
    });
  const vald = (e: { dim: Dim; varde: string }) => filter.some((f) => f.dim === e.dim && f.varde === e.varde);

  // Fasetter: alla taggar i det urval som de andra filtren ger, med antal.
  const fasetter = new Map<Dim, Map<string, Etikett & { n: number }>>();
  for (const p of alla) {
    for (const t of p.taggar) {
      if (!passar(p, t.dim)) continue;
      const m = fasetter.get(t.dim) ?? new Map<string, Etikett & { n: number }>();
      const x = m.get(t.varde) ?? { ...t, n: 0 };
      x.n += 1;
      m.set(t.varde, x);
      fasetter.set(t.dim, m);
    }
  }
  const slagAntal = (s: Slag) => alla.filter((p) => p.slag === s && passar(p, "slag")).length;

  const grupper = new Map<string, Post[]>();
  for (const p of lista) {
    const g =
      sort === "slag"
        ? SLAG[p.slag]
        : sort === "styrka"
          ? p.klass
            ? `${p.klass} · ${klasser[p.klass].namn}`
            : "Övrigt"
          : p.namn.charAt(0).toLocaleUpperCase("sv");
    grupper.set(g, [...(grupper.get(g) ?? []), p]);
  }
  const gruppOrdning = sort === "slag" ? (Object.values(SLAG) as string[]) : [...grupper.keys()];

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
      <div className="taggrad" role="group" aria-label="Visa bara">
        {(Object.keys(SLAG) as Slag[]).map((s) => (
          <Tagg
            key={s}
            farg={SLAGFARG[s]!}
            vald={slagFilter === s}
            onClick={() => satt({ dim: "slag", varde: s, text: SLAG[s], farg: SLAGFARG[s]! })}
          >
            {SLAG[s]} <span className="tg-antal">{slagAntal(s)}</span>
          </Tagg>
        ))}
      </div>
      <details className="fasetter">
        <summary>Filtrera på arena, typ, färdighet, område, stöd och kategori</summary>
        {(Object.keys(DIMNAMN) as Exclude<Dim, "slag">[]).map((d) => {
          const m = fasetter.get(d);
          if (!m || m.size === 0) return null;
          const vals = [...m.values()].sort((a, b) =>
            d === "klass" ? a.varde.localeCompare(b.varde) : b.n - a.n || a.text.localeCompare(b.text, "sv"),
          );
          return (
            <div key={d} className="fasett">
              <span className="fasett-namn">{DIMNAMN[d]}</span>
              <div className="taggrad">
                {vals.map((v) => (
                  <Tagg key={v.varde} farg={v.farg} vald={vald(v)} onClick={() => satt(v)}>
                    {v.text} <span className="tg-antal">{v.n}</span>
                  </Tagg>
                ))}
              </div>
            </div>
          );
        })}
      </details>
      <div className="sortrad">
        <AktivaFilter
          filter={filter.map((f) => ({ nyckel: `${f.dim}:${f.varde}`, etikett: f.text, farg: f.farg }))}
          ta={(n) => setFilter((fs) => fs.filter((f) => `${f.dim}:${f.varde}` !== n))}
          rensa={() => setFilter([])}
        />
        <label>
          Sortera{" "}
          <select value={sort} onChange={(e) => setSort(e.target.value as Sortering)}>
            <option value="az">A–Ö</option>
            <option value="slag">Efter slag</option>
            <option value="styrka">Efter stöd i forskningen</option>
          </select>
        </label>
      </div>
      <p className="small" role="status">
        {lista.length} {lista.length === 1 ? "post" : "poster"}
        {!fraga && filter.length === 0
          ? ". Forskningen visas när du söker, filtrerar eller väljer Forskning."
          : "."}
      </p>
      {sort === "az" && gruppOrdning.length > 5 && (
        <nav className="bokstavsrad" aria-label="Hoppa till bokstav">
          {gruppOrdning.map((g) => (
            <button
              key={g}
              className="btn link"
              onClick={() =>
                document.getElementById(`reg-${g}`)?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
            >
              {g}
            </button>
          ))}
        </nav>
      )}
      <div className="register-lista">
        {gruppOrdning
          .filter((g) => grupper.has(g))
          .map((g) => (
            <section
              key={g}
              id={`reg-${g}`}
              aria-label={g}
              className={sort === "az" ? undefined : "bred-grupp"}
            >
              <h2 className="register-bokstav" aria-hidden={sort === "az" ? true : undefined}>
                {g}
              </h2>
              <ul>
                {grupper.get(g)!.map((p, i) => (
                  <li key={i}>
                    <a href={p.href}>
                      <span className="register-ikon" style={{ color: SLAGFARG[p.slag] }}>
                        <Ikon namn={SLAGIKON[p.slag]} storlek={16} titel={ETT[p.slag]} />
                      </span>
                      <span className="register-namn">{p.namn}</span>
                      <span className="register-under">{p.under}</span>
                    </a>
                    {p.rad && goto && (
                      <StartKnapp game={game} rad={p.rad} goto={goto} dispatch={dispatch} kompakt />
                    )}
                    {p.taggar.length > 0 && (
                      <span className="taggrad liten">
                        {p.taggar.map((t) => (
                          <Tagg
                            key={`${t.dim}:${t.varde}`}
                            farg={t.farg}
                            vald={vald(t)}
                            onClick={() => satt(t)}
                          >
                            {t.text}
                          </Tagg>
                        ))}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
      </div>
    </section>
  );
}

// Kursbanken: alla fall, övningar, prov, kapitel och perspektiv, ordnade efter färdighet, med arena, roll och
// var spelaren står. Fallen spelas via knutpunkten, där spelet föreslår dem när de passar.
import { useMemo, useState } from "react";
import { summarize, view, type EventInput, type Game, type Offer } from "@ledarskapsspelet/engine";
import { course, vardagsfraga } from "@ledarskapsspelet/content";
import { nivaer } from "@ledarskapsspelet/ramverk";
import { EvidensLiten, posterFor } from "./EvidensLiten.tsx";
import { ArenaEmblem } from "./Bild.tsx";
import { kursLank } from "./Tagg.tsx";
import {
  Ikon,
  KATEGORI,
  KategoriMarke,
  kategoriForSkill,
  Relaterat,
  Ruta,
  StegMarke,
  TypIkon,
  typForklaring,
} from "./Design.tsx";

export const TYP: Record<Offer["kind"] | "sidouppdrag", string> = {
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

export interface Rad {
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
  /** Andra erbjudanden för samma fall, t.ex. en likvärdig uppgift. Fallet visas på en rad. */
  andraId?: string[];
  /** Fallet öppnas när det här fallet har spelats. */
  efter?: string;
}

export function rader(): Rad[] {
  // Ett fall visas en gång, också om det erbjuds på två sätt (prov och likvärdig uppgift).
  const forsta = new Map<string, string>();
  for (const o of course.offers) {
    const c = course.scenes[o.scene]?.case ?? o.id;
    if (!forsta.has(c)) forsta.set(c, o.id);
  }
  const ut: Rad[] = course.offers
    .filter((o) => forsta.get(course.scenes[o.scene]?.case ?? o.id) === o.id)
    .map((o) => {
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
        efter: o.efter,
        andraId: course.offers
          .filter((x) => x.id !== o.id && course.scenes[x.scene]?.case === caseId)
          .map((x) => x.id),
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

export type FallStatus = "klar" | "pausad" | "paborjad" | "ej";

export function fallStatus(game: Game | undefined, caseId: string): FallStatus {
  if (!game) return "ej";
  const s = game.state;
  if ((s.pausade ?? []).some((p) => p.case === caseId)) return "pausad";
  if ((s.klara ?? []).includes(caseId)) return "klar";
  if (s.visited.some((id) => course.scenes[id]?.case === caseId)) return "paborjad";
  return "ej";
}

const STATUS: Record<FallStatus, string> = {
  klar: "✓ Klar",
  pausad: "Pausad",
  paborjad: "Påbörjad",
  ej: "Inte spelad",
};

/**
 * Var fallet står för spelaren, i ett ord och med skälet: klart, tränat, tillgängligt nu, eller vad som
 * öppnar det. Katalogen ska gå att förstå utan att spela för att ta reda på det.
 */
export function tillstand(game: Game | undefined, r: Rad): { text: string; varfor?: string; klass: string } {
  if (!game) return { text: "Inte spelad", klass: "ej" };
  const st = fallStatus(game, r.caseId);
  if (st === "pausad") return { text: "Pausad", klass: "pausad" };
  if (st === "paborjad") return { text: "Påbörjad", klass: "paborjad" };
  if (st === "klar")
    return r.typ === "ovning" ? { text: "Tränat", klass: "tranat" } : { text: "✓ Klar", klass: "klar" };
  if (startVal(game, r).val) return { text: "Tillgängligt nu", klass: "tillganglig" };
  const s = game.state;
  const titel = (c: string) => course.cases?.[c]?.title ?? c;
  const spelat = (c: string) => s.visited.some((id) => course.scenes[id]?.case === c);
  if (r.efter && !spelat(r.efter))
    return { text: "Låst", varfor: `Öppnas efter ${titel(r.efter)}.`, klass: "last" };
  const startfall = course.scenes[course.startScene]?.case ?? "";
  const steg = r.skill ? course.skills[r.skill]?.steg : undefined;
  if (!s.visited.includes(course.startScene) && steg && !["A", "B"].includes(steg))
    return { text: "Låst", varfor: `Öppnas efter ${titel(startfall)}.`, klass: "last" };
  if (r.typ === "prov" || r.typ === "likvardig") {
    const ovning = course.offers.find(
      (o) => o.skill === r.skill && o.kind === "ovning" && !s.visited.includes(o.scene),
    );
    if (ovning)
      return {
        text: "Väntar",
        varfor: `Redo efter övningen ${titel(course.scenes[ovning.scene]?.case ?? "")}.`,
        klass: "vantar",
      };
    if (r.karna && rader().some((x) => x.karna === r.karna && x.caseId !== r.caseId && spelat(x.caseId)))
      return {
        text: "Reserv",
        varfor: "Ospelad variant av ett prov du redan gjort. Den erbjuds om du behöver ett nytt prov.",
        klass: "reserv",
      };
    return {
      text: "Väntar",
      varfor: "Erbjuds vid knutpunkten när färdigheten behöver ett prov.",
      klass: "vantar",
    };
  }
  return { text: "Väntar", varfor: "Öppnas senare i berättelsen.", klass: "vantar" };
}

// Vyn räknas en gång per läge: katalogen frågar för över hundra rader.
const vyer = new WeakMap<Game, { ids: string[]; knot: boolean }>();
function vyFor(game: Game) {
  let v = vyer.get(game);
  if (!v) {
    const x = view(course, game);
    v = { ids: x.choices.map((c) => c.id), knot: x.knot };
    vyer.set(game, v);
  }
  return v;
}

/** Hur fallet kan startas just nu: ett val vid knutpunkten, eller varför det inte går. */
export function startVal(
  game: Game | undefined,
  r: { id: string; caseId: string; typ: string; andraId?: string[] },
) {
  if (!game) return { val: null, varfor: "Börja spela först. Kapitel 1 är början på berättelsen." };
  const v = vyFor(game);
  const st = fallStatus(game, r.caseId);
  const ids = v.ids;
  const kandidater =
    st === "pausad"
      ? [`fortsatt-${r.caseId}`]
      : st === "klar"
        ? [`utforska-${r.caseId}`]
        : r.typ === "sidouppdrag"
          ? [r.id.startsWith("sq-") ? r.id : `sq-${r.id}`]
          : [r.id, ...(r.andraId ?? [])].flatMap((id) => [id, `valj-${id}`, `ateruppta-${id}`]);
  const val = kandidater.find((k) => ids.includes(k)) ?? null;
  if (val) return { val, varfor: null };
  if (!v.knot)
    return { val: null, varfor: "Du är mitt i ett fall. Spela klart det, eller lämna det vid en paus." };
  if (r.typ === "prov" || r.typ === "likvardig")
    return {
      val: null,
      varfor: "Prov erbjuds vid knutpunkten när du har övat färdigheten, så att provet mäter det det ska.",
    };
  if (st === "paborjad") return { val: null, varfor: "Fallet är påbörjat." };
  return { val: null, varfor: "Öppnas senare i berättelsen." };
}

export function Kurser({
  game,
  goto,
  dispatch,
  start,
}: {
  game?: Game;
  goto: (hash: string) => void;
  dispatch?: (ev: EventInput) => Promise<string | null>;
  /** Ett filter från adressen, "dim:värde", till exempel "fardighet:F1". */
  start?: string;
}) {
  const alla = useMemo(rader, []);
  const [dim, varde] = start
    ? [start.slice(0, start.indexOf(":")), start.slice(start.indexOf(":") + 1)]
    : ["", ""];
  const [skill, setSkill] = useState(dim === "fardighet" ? varde : "");
  const [arena, setArena] = useState(dim === "arena" ? varde : "");
  const [typ, setTyp] = useState(dim === "typ" ? varde : "");
  const [roll, setRoll] = useState(dim === "roll" ? varde : "");
  const [visa, setVisa] = useState<"alla" | "ospelade" | "spelade" | "nu">("alla");
  const spelat = (caseId: string) => fallStatus(game, caseId) !== "ej";
  const sums = game ? summarize(course, game.state) : [];
  const lista = alla.filter(
    (r) =>
      (!skill || r.skill === skill) &&
      (!arena || r.arena === arena) &&
      (!typ || r.typ === typ) &&
      (!roll || r.ansvar === roll) &&
      (visa === "alla" ||
        (visa === "nu"
          ? tillstand(game, r).klass === "tillganglig"
          : (visa === "spelade") === spelat(r.caseId))),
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
              <option value="nu">Tillgängliga nu</option>
            </select>
          </label>
        )}
      </div>
      <p className="small" role="status">
        {lista.length} av {alla.length}.
      </p>
      {game && (
        <p className="small tillstand-forklaring">
          <strong>Klar</strong>: spelat. <strong>Tränat</strong>: en övning du har gjort.{" "}
          <strong>Tillgängligt nu</strong>: går att starta härifrån. <strong>Väntar</strong> och{" "}
          <strong>Låst</strong>: vad som öppnar fallet står bredvid. <strong>Reserv</strong>: en ospelad
          variant av ett prov du redan gjort.
        </p>
      )}
      {grupper.map((g) => {
        const iGrupp = lista.filter((r) => (r.skill ?? "") === g);
        if (iGrupp.length === 0) return null;
        const s = course.skills[g];
        const sum = sums.find((x) => x.skill.id === g);
        const niva = s?.niva ? nivaer.find((n) => n.id === s.niva) : undefined;
        return (
          <div
            key={g || "ovrigt"}
            className="kurs-grupp"
            style={
              {
                "--kat": KATEGORI[kategoriForSkill(g)?.id ?? ""]?.farg ?? "var(--line)",
              } as React.CSSProperties
            }
          >
            <h3>
              {s && kategoriForSkill(s.id) && <KategoriMarke id={kategoriForSkill(s.id)!.id} kort />}
              {s ? (
                <button type="button" className="btn link rubrik-lank" onClick={() => setSkill(s.id)}>
                  {s.label}
                </button>
              ) : (
                "Utan bedömning: kapitel, perspektiv och sidouppdrag"
              )}
              {s?.steg && <StegMarke steg={s.steg} kort />}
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
                    <a
                      href={`#kurs-${r.caseId}`}
                      onClick={(e) => {
                        e.preventDefault();
                        goto(`kurs-${r.caseId}`);
                      }}
                    >
                      <strong>{r.title}</strong>
                    </a>
                    <button
                      type="button"
                      className={`tagg typ-${r.typ} tagg-knapp typ-marke`}
                      onClick={() => setTyp(r.typ)}
                      title={`${typForklaring(r.typ)} Klicka för att visa bara den här typen.`}
                    >
                      <TypIkon typ={r.typ} storlek={14} />
                      {TYP[r.typ]}
                    </button>
                    {r.arena && (
                      <button
                        type="button"
                        className="tagg tagg-knapp"
                        onClick={() => setArena(r.arena)}
                        title="Visa bara den här arenan"
                      >
                        {course.arenas?.[r.arena]?.label ?? r.arena}
                      </button>
                    )}
                    {r.ansvar && (
                      <button
                        type="button"
                        className="tagg tagg-knapp"
                        onClick={() => setRoll(r.ansvar!)}
                        title="Visa bara den här rollen"
                      >
                        {ANSVAR[r.ansvar] ?? r.ansvar}
                      </button>
                    )}
                    {r.karna && (
                      <span
                        className="tagg typ-marke"
                        title="Samma val och bedömning som andra fall i samma kärna, i en annan miljö."
                      >
                        <Ikon namn="variant" storlek={14} />
                        Variant
                      </span>
                    )}
                    {game && <Tillstand game={game} rad={r} />}
                    <StartKnapp game={game} rad={r} goto={goto} dispatch={dispatch} kompakt />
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

function Tillstand({ game, rad }: { game: Game; rad: Rad }) {
  const t = tillstand(game, rad);
  return (
    <span className={`small tillstand t-${t.klass}`} title={t.varfor}>
      {t.text}
      {t.varfor && <span className="tillstand-varfor"> · {t.varfor}</span>}
    </span>
  );
}

export function StartKnapp({
  game,
  rad,
  goto,
  dispatch,
  kompakt,
}: {
  game?: Game;
  rad: { id: string; caseId: string; typ: string };
  goto: (hash: string) => void;
  dispatch?: (ev: EventInput) => Promise<string | null>;
  kompakt?: boolean;
}) {
  const [fel, setFel] = useState<string | null>(null);
  const { val, varfor } = startVal(game, rad);
  if (!val || !dispatch)
    return kompakt ? null : (
      <p className="small">
        {varfor}{" "}
        {game && (
          <button className="btn link small" onClick={() => goto("spela")}>
            {varfor?.startsWith("Du är mitt i") ? "Till fallet du spelar" : "Till knutpunkten"}
          </button>
        )}
      </p>
    );
  const text = val.startsWith("fortsatt-")
    ? "Fortsätt"
    : val.startsWith("utforska-")
      ? "Prova en annan väg"
      : "Starta";
  return (
    <>
      <button
        className={kompakt ? "btn ghost small" : "btn primary"}
        onClick={() =>
          void dispatch({ kind: "choose", choice: val }).then((e) => {
            setFel(e);
            if (!e) goto("spela");
          })
        }
      >
        {text}
      </button>
      {fel && (
        <span className="error small" role="alert">
          {fel}
        </span>
      )}
    </>
  );
}

/** Ett falls egen sida: vad det handlar om, vad det tränar, forskningen och hur det startas. */
export function KursSida({
  id,
  game,
  goto,
  dispatch,
}: {
  id: string;
  game?: Game;
  goto: (hash: string) => void;
  dispatch?: (ev: EventInput) => Promise<string | null>;
}) {
  const rad = rader().find((r) => r.caseId === id);
  if (!rad)
    return (
      <section className="panel">
        <h2>Fallet finns inte</h2>
        <button className="btn ghost" onClick={() => goto("kurser")}>
          Till kurserna
        </button>
      </section>
    );
  const s = rad.skill ? course.skills[rad.skill] : undefined;
  const niva = s?.niva ? nivaer.find((n) => n.id === s.niva) : undefined;
  const scener = Object.values(course.scenes).filter((x) => x.case === id).length;
  const minuter = Math.max(3, Math.round(scener * 1.5));
  const krit = rad.crits.map((c) => `${rad.skill}.${c}`);
  const poster = [...new Set(krit.flatMap((k) => posterFor(k)))].slice(0, 4);
  const syskon = rad.karna ? rader().filter((r) => r.karna === rad.karna && r.caseId !== id) : [];
  const efter = course.offers.find((o) => o.id === rad.id)?.efter;
  const kat = kategoriForSkill(rad.skill);
  const relaterat = [
    ...(rad.skill && s
      ? [
          {
            href: kursLank("fardighet", rad.skill),
            text: `Alla fall i ${s.label.toLowerCase()}`,
            ikon: "ovning" as const,
          },
        ]
      : []),
    ...(rad.arena
      ? [
          {
            href: `#verksamhet-${rad.arena}`,
            text: course.arenas?.[rad.arena]?.label ?? rad.arena,
            sma: "fall per steg",
            ikon: "karta" as const,
          },
        ]
      : []),
    ...(niva
      ? [{ href: "#utveckling", text: "Din resa", sma: `nivå ${niva.nr} av 16`, ikon: "karta" as const }]
      : []),
    ...(course.diplomas ?? [])
      .filter((d) => rad.skill && d.skills.includes(rad.skill))
      .map((d) => ({ href: `#diplom-${d.id}`, text: d.label, sma: "diplom", ikon: "prov" as const })),
    { href: "#begrepp", text: "Begreppen", sma: "orden spelet använder", ikon: "lar" as const },
  ];
  return (
    <section className="panel kurs-sida" aria-labelledby="kurs-titel">
      <p className="small">
        <a
          href="#kurser"
          onClick={(e) => {
            e.preventDefault();
            goto("kurser");
          }}
        >
          Kurser och fall
        </a>{" "}
        · {rad.skill && s ? <a href={kursLank("fardighet", rad.skill)}>{s.label}</a> : "Utan bedömning"}
      </p>
      <div className="person-huvud">
        {rad.arena && <ArenaEmblem arena={rad.arena} storlek={56} />}
        <h2 id="kurs-titel">{rad.title}</h2>
      </div>
      <div className="marken">
        {kat && <KategoriMarke id={kat.id} />}
        {s?.steg && <StegMarke steg={s.steg} />}
      </div>
      <div className="kurs-rad">
        <a
          className={`tagg typ-${rad.typ} typ-marke`}
          href={kursLank("typ", rad.typ)}
          title={typForklaring(rad.typ)}
        >
          <TypIkon typ={rad.typ} storlek={14} />
          {TYP[rad.typ]}
        </a>
        {rad.arena && (
          <a className="tagg" href={kursLank("arena", rad.arena)}>
            {course.arenas?.[rad.arena]?.label ?? rad.arena}
          </a>
        )}
        {rad.ansvar && (
          <a className="tagg" href={kursLank("roll", rad.ansvar)}>
            {ANSVAR[rad.ansvar] ?? rad.ansvar}
          </a>
        )}
        <span className="tagg">Cirka {minuter} minuter</span>
        {game && <span className="small">{STATUS[fallStatus(game, id)]}</span>}
      </div>
      {rad.uppdrag && <p className="lead">{rad.uppdrag}</p>}
      <StartKnapp game={game} rad={rad} goto={goto} dispatch={dispatch} />
      {krit.length > 0 && (
        <Ruta ton="nyckel" rubrik="Det här tränar du" ikon={kat ? KATEGORI[kat.id]!.ikon : "nyckel"}>
          <ul>
            {krit.map((k) => (
              <li key={k}>
                <strong>{s?.criteria.find((c) => `${rad.skill}.${c.id}` === k)?.label ?? k}.</strong>{" "}
                {vardagsfraga[k] ?? ""}
              </li>
            ))}
          </ul>
        </Ruta>
      )}
      {(niva || efter) && (
        <>
          <h3>Svårighet och förkunskaper</h3>
          <p>
            {niva ? `Nivå ${niva.nr} i kompetensmodellen: ${niva.namn}. ` : ""}
            {efter && (
              <>
                Bygger på <a href={`#kurs-${efter}`}>{course.cases?.[efter]?.title ?? efter}</a>, som behöver
                vara spelat först.
              </>
            )}
            {rad.typ === "prov" ? " Ett prov räknas som prov första gången du spelar det." : ""}
          </p>
        </>
      )}
      {poster.length > 0 && (
        <>
          <h3>Forskningen bakom</h3>
          <div className="evidens-rad">
            {poster.map((p) => (
              <EvidensLiten key={p} id={p} goto={goto} />
            ))}
          </div>
        </>
      )}
      {syskon.length > 0 && (
        <>
          <h3>Samma dilemma i andra sammanhang</h3>
          <ul>
            {syskon.map((x) => (
              <li key={x.caseId}>
                <a
                  href={`#kurs-${x.caseId}`}
                  onClick={(e) => {
                    e.preventDefault();
                    goto(`kurs-${x.caseId}`);
                  }}
                >
                  {x.title}
                </a>{" "}
                <span className="small">
                  {course.arenas?.[x.arena]?.label ?? x.arena}
                  {x.ansvar ? `, ${ANSVAR[x.ansvar] ?? x.ansvar}` : ""}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
      <Relaterat lankar={relaterat} />
    </section>
  );
}

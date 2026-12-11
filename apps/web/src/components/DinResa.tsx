// Din resa: var spelaren är i kompetensmodellens fyra steg och vad som är kvar. Varje nivå visar om den är
// visad, påbörjad, inte påbörjad eller saknar innehåll än. Diplom finns bara på steg C och D; steg A och B är
// grunden och syns här (docs/progression.md).
import { certificates, diplomas, summarize, type Game } from "@ledarskapsspelet/engine";
import { course } from "@ledarskapsspelet/content";
import { kategorier, nivaer, steg, stegLar, type StegId } from "@ledarskapsspelet/ramverk";
import { Ikon, KATEGORI, KategoriMarke, kategoriForNivaNr, Ruta, StegMarke } from "./Design.tsx";

const katStil = (nr: number) =>
  ({ "--kat": KATEGORI[kategoriForNivaNr(nr)?.id ?? "omdome"]!.farg }) as React.CSSProperties;

export type NivaStatus = "visad" | "paborjad" | "ej" | "saknas";

const STATUSTEXT: Record<NivaStatus, string> = {
  visad: "Visad",
  paborjad: "Påbörjad",
  ej: "Inte påbörjad",
  saknas: "Inget innehåll än",
};

export interface ResaNiva {
  id: string;
  nr: number;
  namn: string;
  steg: StegId;
  status: NivaStatus;
  fardighet?: string;
}

/** Status per nivå i ramverket, ur bedömningen av färdigheterna som hör till nivån. */
export function resanNivaer(game: Game): ResaNiva[] {
  const sum = summarize(course, game.state);
  return nivaer.map((n) => {
    const egna = sum.filter((x) => x.skill.niva === n.id);
    let status: NivaStatus = "saknas";
    if (egna.length > 0)
      status = egna.every((x) => x.status === "godkand")
        ? "visad"
        : egna.some((x) => x.status !== "otillrackligt")
          ? "paborjad"
          : "ej";
    return {
      id: n.id,
      nr: n.nr,
      namn: n.namn,
      steg: n.steg as StegId,
      status,
      fardighet: egna.map((x) => x.skill.label).join(", ") || undefined,
    };
  });
}

/** Nästa nivå att arbeta med: den första i ordning som har innehåll och inte är visad. */
export function duArHar(rader: ResaNiva[]): ResaNiva | undefined {
  return rader.find((r) => r.status === "paborjad") ?? rader.find((r) => r.status === "ej");
}

/** Det som finns kvar att upptäcka utan att något står på spel: kapitel, perspektiv och spår som inte spelats. */
export function kvarAttUpptacka(game: Game): { caseId: string; titel: string; typ: string }[] {
  const s = game.state;
  const spelat = (scen: string) => s.visited.includes(scen);
  const ut: { caseId: string; titel: string; typ: string }[] = [];
  for (const o of course.offers) {
    const c = course.scenes[o.scene]?.case ?? "";
    const info = course.cases?.[c];
    const upptack = o.kind === "kapitel" || o.kind === "perspektiv" || Boolean(info?.spar);
    if (!upptack || spelat(o.scene) || ut.some((x) => x.caseId === c)) continue;
    ut.push({
      caseId: c,
      titel: info?.title ?? o.label,
      typ: info?.spar ? "spår" : o.kind === "kapitel" ? "kapitel" : "perspektiv",
    });
  }
  return ut;
}

/**
 * Avslutet på kompetensresan: vilka färdigheter som är styrkta och varför, vilka diplom som är klara, och vad som
 * finns kvar att upptäcka. En spelare ska kunna bli färdig med utbildningen och ändå vilja stanna i berättelsen.
 */
export function ResansAvslut({ game, klar }: { game: Game; klar: boolean }) {
  const intyg = certificates(course, game.state);
  if (intyg.length === 0) return null;
  const sum = summarize(course, game.state);
  const ds = diplomas(course, game.state).filter((d) => d.status === "klart");
  const titel = (c: string) => course.cases?.[c]?.title ?? c;
  const upptacka = kvarAttUpptacka(game);
  return (
    <Ruta
      ton={klar ? "nyckel" : "lar"}
      rubrik={
        klar
          ? "Du är klar med kompetensresan"
          : `Styrkt hittills: ${intyg.length} ${intyg.length === 1 ? "färdighet" : "färdigheter"}`
      }
      ikon={klar ? "nyckel" : "prov"}
    >
      {klar && (
        <p>
          Du har visat alla nivåer som går att spela. Intygen nedan säger vad du visat och i vilka fall. Det
          du gör härifrån räknas inte mot något, men berättelserna fortsätter.
        </p>
      )}
      <details open={klar}>
        <summary>Styrkta färdigheter och varför intyget gavs</summary>
        <ul className="resa-intyg">
          {intyg.map((x) => {
            const s = sum.find((y) => y.skill.id === x.skill);
            const prov = Math.min(...(s?.crits.map((c) => c.provCases) ?? [0]));
            const fall = [...new Set(x.criteria.flatMap((c) => c.cases))];
            return (
              <li key={x.skill}>
                <strong>{x.label}.</strong> Varje kriterium (
                {x.criteria.map((c) => c.label.toLowerCase()).join(", ")}) visat självständigt i minst{" "}
                {s?.skill.requiredCases ?? 2} fall, varav {prov} {prov === 1 ? "prov" : "prov"}. Fallen:{" "}
                {fall.map(titel).join(", ")}.
              </li>
            );
          })}
        </ul>
      </details>
      {ds.length > 0 && (
        <p>
          Klara diplom: {ds.map((d) => d.diploma.label).join(", ")}. <a href="#diplom">Diplomen</a>
        </p>
      )}
      {upptacka.length > 0 && (
        <>
          <p>
            <strong>Kvar att upptäcka.</strong> Kapitel, perspektiv och spår som du inte har spelat:
          </p>
          <ul className="lankar">
            {upptacka.slice(0, 8).map((x) => (
              <li key={x.caseId}>
                <a href={`#kurs-${x.caseId}`}>{x.titel}</a> <span className="small">· {x.typ}</span>
              </li>
            ))}
          </ul>
          {upptacka.length > 8 && <p className="small">Och {upptacka.length - 8} till i katalogen.</p>}
        </>
      )}
    </Ruta>
  );
}

export function DinResa({ game }: { game: Game }) {
  const rader = resanNivaer(game);
  const har = duArHar(rader);
  const medInnehall = rader.filter((r) => r.status !== "saknas");
  const visade = medInnehall.filter((r) => r.status === "visad").length;
  const kvar = medInnehall.length - visade;
  const saknas = rader.length - medInnehall.length;
  const ds = diplomas(course, game.state);
  return (
    <section className="g-kort din-resa" aria-labelledby="resa-titel">
      <h2 id="resa-titel">Din resa</h2>
      <p>
        Kompetensmodellen har fyra steg och sexton nivåer. Du har visat {visade} av de {medInnehall.length}{" "}
        nivåer som går att spela{kvar === 0 ? ", och inget av det som finns är kvar." : `. ${kvar} är kvar.`}
        {saknas > 0 && ` ${saknas} nivåer har inget innehåll än.`} Diplom finns på steg C och D; steg A och B
        är grunden.
      </p>
      <ResansAvslut game={game} klar={medInnehall.length > 0 && kvar === 0} />
      {har && (
        <Ruta ton="nyckel" rubrik={`Du är här: nivå ${har.nr}, ${har.namn}`} ikon="karta">
          <p>
            {har.status === "paborjad"
              ? "Du har börjat visa den här nivån. Spela vidare, så föreslår knutpunkten nästa fall."
              : "Nästa nivå att visa. Knutpunkten föreslår ett fall som passar."}
            {har.fardighet && har.fardighet !== har.namn ? ` Färdigheten heter ${har.fardighet}.` : ""}
          </p>
          <a className="btn primary" href="#spela">
            Fortsätt spela
          </a>
        </Ruta>
      )}
      <ol className="resa-steg">
        {steg.map((s) => {
          const egna = rader.filter((r) => r.steg === s.id);
          const diplom = ds.filter((d) => d.diploma.steg === s.id);
          return (
            <li key={s.id} className="resa-ett-steg">
              <h3>
                <StegMarke steg={s.id as StegId} kort /> {s.namn}
              </h3>
              <p className="small">{stegLar[s.id as StegId].lar}</p>
              <ul className="resa-nivaer">
                {egna.map((r) => (
                  <li
                    key={r.id}
                    className={`resa-niva s-${r.status}${har?.id === r.id ? " har" : ""}`}
                    aria-current={har?.id === r.id ? "step" : undefined}
                  >
                    <span className="resa-nr" style={katStil(r.nr)}>
                      <Ikon namn={KATEGORI[kategoriForNivaNr(r.nr)?.id ?? "omdome"]!.ikon} storlek={14} />
                      {r.nr}
                    </span>
                    <span className="resa-namn">{r.namn}</span>
                    <span className="resa-status">{STATUSTEXT[r.status]}</span>
                  </li>
                ))}
              </ul>
              {diplom.length > 0 ? (
                <p className="small">
                  Diplom:{" "}
                  {diplom
                    .map((d) => `${d.diploma.label} (${d.status === "klart" ? "klart" : "pågår"})`)
                    .join(", ")}
                  .
                </p>
              ) : (
                <p className="small">
                  Inget diplom på det här steget. Det du visar syns här och i färdigheterna.
                </p>
              )}
            </li>
          );
        })}
      </ol>
      <div className="marken" aria-label="Kategorierna">
        <span className="small">Kategorier:</span>
        {kategorier.map((k) => (
          <KategoriMarke key={k.id} id={k.id} />
        ))}
      </div>
    </section>
  );
}

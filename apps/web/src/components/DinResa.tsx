// Din resa: var spelaren är i kompetensmodellens fyra steg och vad som är kvar. Varje nivå visar om den är
// visad, påbörjad, inte påbörjad eller saknar innehåll än. Diplom finns bara på steg C och D; steg A och B är
// grunden och syns här (docs/progression.md).
import { diplomas, summarize, type Game } from "@ledarskapsspelet/engine";
import { course } from "@ledarskapsspelet/content";
import { nivaer, steg, stegLar, type StegId } from "@ledarskapsspelet/ramverk";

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
      {har && (
        <p className="resa-har">
          <strong>Du är här:</strong> nivå {har.nr}, {har.namn}
          {har.fardighet && har.fardighet !== har.namn ? ` (${har.fardighet})` : ""}.
        </p>
      )}
      <ol className="resa-steg">
        {steg.map((s) => {
          const egna = rader.filter((r) => r.steg === s.id);
          const diplom = ds.filter((d) => d.diploma.steg === s.id);
          return (
            <li key={s.id} className="resa-ett-steg">
              <h3>
                Steg {s.id}: {s.namn}
              </h3>
              <p className="small">{stegLar[s.id as StegId].lar}</p>
              <ul className="resa-nivaer">
                {egna.map((r) => (
                  <li
                    key={r.id}
                    className={`resa-niva s-${r.status}${har?.id === r.id ? " har" : ""}`}
                    aria-current={har?.id === r.id ? "step" : undefined}
                  >
                    <span className="resa-nr">{r.nr}</span>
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
    </section>
  );
}

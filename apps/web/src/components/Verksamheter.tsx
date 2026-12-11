// Ingångar per verksamhet: offentlig sektor, näringsliv, förening och idrott. Spelaren kan välja en verksamhet
// som ingång; förslagen vid knutpunkten tar då fall därifrån först. Bedömningen ändras inte, och diplom kräver
// fortfarande flera arenor, så ett prov i en ny arena kan ändå komma före.
import { useState } from "react";
import type { EventInput, Game } from "@ledarskapsspelet/engine";
import { course } from "@ledarskapsspelet/content";
import { steg as allaSteg, type StegId } from "@ledarskapsspelet/ramverk";
import { fallStatus, rader, TYP } from "./Kurser.tsx";
import { ArenaEmblem } from "./Bild.tsx";
import { Ruta, StegMarke, TypIkon } from "./Design.tsx";

/** Verksamheterna som går att välja som ingång: arenorna som kan ge intyg. */
export const VERKSAMHETER: { id: string; text: string }[] = [
  {
    id: "offentlig",
    text: "Vård, skola, omsorg och förvaltning. Regler och delegeringar avgör vem som får göra vad, och de som påverkas av besluten är ofta inte i rummet: patienter, elever, brukare.",
  },
  {
    id: "naringsliv",
    text: "Företag med kunder, leveranser och siffror. Tidspress, en kund som väntar och en chef som redan lovat något är vanliga lägen.",
  },
  {
    id: "forening",
    text: "Ideellt arbete, styrelser och volontärer. Ingen måste ställa upp, mandatet står i stadgarna, och den som vet mest sitter sällan i styrelsen.",
  },
  {
    id: "idrott",
    text: "Lag, klubbar och tränare. Barn, föräldrar och resultat drar åt olika håll, och mycket avgörs mellan två träningar.",
  },
];

/** Spåren: en arbetsplats med samma personer genom alla steg. Fallen öppnas i ordning. */
export const SPAR: Record<string, { namn: string; text: string }> = {
  norrsund: {
    namn: "Spåret i Norrsund",
    text: "Biståndsenheten i Norrsunds kommun, från första hösten till februari. Saga är ny och tyst, Inga-Lill har varit här i tjugotvå år, Kemal bär det ingen ser, Therese är ny chef och Gunvor, nittioett, vill bo kvar hemma. Det du gör tidigt märks senare, och förtroende, handlingsutrymme och beroende kan gå åt olika håll.",
  },
};

/** Fallen i ett spår, i ordning. */
export function sparFall(spar: string): { caseId: string; title: string }[] {
  return Object.values(course.cases ?? {})
    .filter((c) => c.spar === spar)
    .sort((a, b) => a.id.localeCompare(b.id, "sv", { numeric: true }))
    .map((c) => ({ caseId: c.id, title: c.title }));
}

export const arenaNamn = (id: string) => course.arenas?.[id]?.label ?? id;

/** Verksamhetens väg in: övningen på nivå 1 som går att börja en omgång med. */
export function vagIn(arena: string): { scene: string; titel: string } | undefined {
  const scene = (course.starts ?? []).find(
    (sc) => sc !== "D0.start" && course.cases?.[course.scenes[sc]?.case ?? ""]?.arena === arena,
  );
  if (!scene) return undefined;
  return { scene, titel: course.cases?.[course.scenes[scene]!.case]?.title ?? scene };
}

/** Val av verksamhet som rad med knappar. Används på startsidan och vid knutpunkten. */
export function VerksamhetVal({
  valt,
  onVal,
  disabled,
}: {
  valt?: string;
  onVal: (arena: string | null) => void;
  disabled?: boolean;
}) {
  return (
    <div className="verksamhet-val" role="group" aria-label="Verksamhet">
      {VERKSAMHETER.map((v) => (
        <button
          key={v.id}
          type="button"
          className={`chip${valt === v.id ? " vald" : ""}`}
          aria-pressed={valt === v.id}
          disabled={disabled}
          onClick={() => onVal(valt === v.id ? null : v.id)}
        >
          {arenaNamn(v.id)}
        </button>
      ))}
      <button
        type="button"
        className={`chip${!valt ? " vald" : ""}`}
        aria-pressed={!valt}
        disabled={disabled}
        onClick={() => onVal(null)}
      >
        Alla
      </button>
    </div>
  );
}

/** Översikt: alla verksamheter med antal fall. */
export function Verksamheter({ game }: { game?: Game }) {
  const alla = rader();
  return (
    <section className="rum" aria-labelledby="vh-titel">
      <p className="kicker">Ingångar</p>
      <h1 id="vh-titel">Välj din verksamhet</h1>
      <p className="lead">
        Samma förmågor prövas i olika verksamheter, med andra roller och andra risker. Välj den du känner igen
        dig i, så tar spelet fall därifrån först.
      </p>
      <ul className="verksamhet-kort">
        {VERKSAMHETER.map((v) => {
          const fall = alla.filter((r) => r.arena === v.id && r.typ !== "sidouppdrag");
          const valt = game?.state.verksamhet === v.id;
          return (
            <li key={v.id} className={`g-kort${valt ? " vald" : ""}`}>
              <h2>
                <ArenaEmblem arena={v.id} /> <a href={`#verksamhet-${v.id}`}>{arenaNamn(v.id)}</a>
              </h2>
              <p>{v.text}</p>
              <p className="small">
                {fall.length} fall{valt ? " · din ingång" : ""}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** En verksamhet: fallen per steg, och valet att göra den till ingång. */
export function VerksamhetSida({
  arena,
  game,
  dispatch,
}: {
  arena: string;
  game?: Game;
  dispatch?: (ev: EventInput) => Promise<string | null>;
}) {
  const [fel, setFel] = useState<string | null>(null);
  const v = VERKSAMHETER.find((x) => x.id === arena);
  if (!v)
    return (
      <section className="rum">
        <p>Verksamheten finns inte.</p>
        <a href="#verksamheter">Alla verksamheter</a>
      </section>
    );
  const fall = rader().filter((r) => r.arena === arena && r.typ !== "sidouppdrag");
  const stegFor = (skill?: string): StegId | undefined => (skill ? course.skills[skill]?.steg : undefined);
  const valt = game?.state.verksamhet === arena;
  return (
    <section className="rum" aria-labelledby="vs-titel">
      <p className="kicker">
        <a href="#verksamheter">Ingångar</a>
      </p>
      <h1 id="vs-titel">
        <ArenaEmblem arena={arena} /> {arenaNamn(arena)}
      </h1>
      <p className="lead">{v.text}</p>
      <Ruta ton="nyckel" rubrik={vagIn(arena) ? `Väg in: ${vagIn(arena)!.titel}` : "Din ingång"} ikon="karta">
        {vagIn(arena) && (
          <p>
            En övning på nivå 1. Väljer du {arenaNamn(arena).toLowerCase()} på startsidan börjar omgången där.{" "}
            <a href={`#kurs-${course.scenes[vagIn(arena)!.scene]!.case}`}>Om fallet</a>
          </p>
        )}
        {game && dispatch ? (
          valt ? (
            <div className="row">
              <p>Det här är din ingång. Förslagen tar fall härifrån först.</p>
              <button
                className="btn ghost"
                onClick={() => void dispatch({ kind: "verksamhet", arena: null }).then(setFel)}
              >
                Ta bort som ingång
              </button>
            </div>
          ) : (
            <button
              className="btn primary"
              onClick={() => void dispatch({ kind: "verksamhet", arena }).then(setFel)}
            >
              Gör {arenaNamn(arena).toLowerCase()} till min ingång
            </button>
          )
        ) : (
          <a className="btn primary" href="#hem">
            Till startsidan
          </a>
        )}
      </Ruta>
      {fel && <p role="alert">{fel}</p>}
      {Object.entries(SPAR)
        .filter(([id]) => sparFall(id).some((f) => course.cases?.[f.caseId]?.arena === arena))
        .map(([id, sp]) => (
          <Ruta key={id} ton="nyckel" rubrik={sp.namn} ikon="karta">
            <p>{sp.text}</p>
            <ol className="spar-fall">
              {sparFall(id).map((f) => (
                <li key={f.caseId}>
                  <a href={`#kurs-${f.caseId}`}>{f.title}</a>
                  {fallStatus(game, f.caseId) === "klar" ? <span className="small"> · spelat</span> : null}
                </li>
              ))}
            </ol>
            <p className="small">
              Spåret börjar med {sparFall(id)[0]?.title}. Nästa fall föreslås vid knutpunkten när det förra är
              spelat.
            </p>
          </Ruta>
        ))}
      <p className="small">
        Diplom kräver att en färdighet visats i flera verksamheter. Därför kan ett prov från en annan
        verksamhet ändå komma först när du redan visat färdigheten här.
      </p>
      {allaSteg.map((s) => {
        const egna = fall.filter((r) => stegFor(r.skill) === s.id);
        if (egna.length === 0) return null;
        return (
          <section key={s.id} className="g-kort" aria-label={`Steg ${s.id}`}>
            <h2 className="med-marke">
              <StegMarke steg={s.id as StegId} kort /> {s.namn}
            </h2>
            <ul className="verksamhet-fall">
              {egna.map((r) => {
                const st = fallStatus(game, r.caseId);
                return (
                  <li key={r.id}>
                    <TypIkon typ={r.typ} storlek={14} /> <a href={`#kurs-${r.caseId}`}>{r.title}</a>{" "}
                    <span className="small">
                      {TYP[r.typ]}
                      {r.skill ? ` · ${course.skills[r.skill]?.label ?? r.skill}` : ""}
                      {st === "klar" ? " · spelat" : ""}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
      {(() => {
        const ovriga = fall.filter((r) => !stegFor(r.skill));
        if (ovriga.length === 0) return null;
        return (
          <section className="g-kort" aria-label="Kapitel och andra fall">
            <h2>Kapitel och andra fall</h2>
            <ul className="verksamhet-fall">
              {ovriga.map((r) => (
                <li key={r.id}>
                  <a href={`#kurs-${r.caseId}`}>{r.title}</a> <span className="small">{TYP[r.typ]}</span>
                </li>
              ))}
            </ul>
          </section>
        );
      })()}
    </section>
  );
}

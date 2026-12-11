import { VerksamhetVal } from "./Verksamheter.tsx";
import { perspektivRubrik } from "../lib/genitiv.ts";
import { Fall } from "./Design.tsx";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  vagkarta,
  bidrag,
  jamforelse,
  medals,
  preview,
  skillnaderMotTidigare,
  summarize,
  view,
  veckansFall,
  type EventInput,
  type Game,
} from "@ledarskapsspelet/engine";
import { course, tips, vardagsfraga } from "@ledarskapsspelet/content";
import { Composer, lasUtkast } from "./Composer.tsx";
import { Besked } from "./Panels.tsx";
import { Portratt } from "./Bild.tsx";
import { KortLista } from "./Kort.tsx";
import { Term } from "./Term.tsx";
import { senasteLedarsyfte } from "./Ledarsyfte.tsx";
import { isoVecka } from "../lib/vecka.ts";

interface Props {
  game: Game;
  busy: boolean;
  dispatch: (ev: EventInput) => Promise<string | null>;
  onRetro: () => void;
  onProfile: () => void;
  /** Till Resan: det du visat. */
  onResan: () => void;
  /** Marginalen: det du redan vet, dina löften och personerna. Står ovanför valen i högerspalten. */
  marginal?: ReactNode;
}

function minutes(m?: number): string | null {
  if (!m) return null;
  return m >= 60 ? `${Math.round(m / 60)} tim` : `${m} min`;
}

/**
 * Förnamn och vilka förnamn som är unika i spelet. Räknas en gång: personerna är många sedan variantbanken kom,
 * och att jämföra alla med alla i varje scen tog upp till en sekund per val.
 */
let namnCache: {
  fornamn: (id: string) => string;
  unikt: (id: string) => boolean;
  kandidater: string[];
} | null = null;
function namnregister() {
  if (namnCache) return namnCache;
  const forn = new Map<string, string>();
  const antal = new Map<string, number>();
  for (const [id, c] of Object.entries(course.characters)) {
    const f = c.name.split(" ")[0] ?? "";
    forn.set(id, f);
    antal.set(f, (antal.get(f) ?? 0) + 1);
  }
  const fornamn = (id: string) => forn.get(id) ?? "";
  // Förnamn som också är vanliga ord (”Hans röst …”) räknas bara med efternamnet.
  const unikt = (id: string) => fornamn(id) !== "Hans" && antal.get(fornamn(id)) === 1;
  namnCache = { fornamn, unikt, kandidater: Object.keys(course.characters).filter((id) => id !== "du") };
  return namnCache;
}

export function SceneView({ game, busy, dispatch, onRetro, onProfile, onResan, marginal }: Props) {
  const v = view(course, game);
  const heading = useRef<HTMLHeadingElement>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [reflection, setReflection] = useState("");
  const [error, setError] = useState<string | null>(null);

  const story = useRef<HTMLDivElement>(null);
  const [sakerhet, setSakerhet] = useState<number | undefined>(undefined);
  const seen = useRef<{ scene: string; count: number }>({ scene: "", count: 0 });
  // Var den nya texten börjar efter ett val i samma scen, så att den kan märkas ut. Null: ingen ny text i scenen.
  const [nyFran, setNyFran] = useState<number | null>(null);
  const [nyScen, setNyScen] = useState(false);
  const valMarke = useRef<HTMLParagraphElement>(null);
  // På smal skärm visas en sida i taget: texten först, sedan läget och valen. Bladet vänds med en knapp.
  const [sida, setSida] = useState<"v" | "h">("v");
  const sidaRef = useRef<"v" | "h">("v");
  // Fokus flyttas först när den nya sidan syns, alltså efter att sidbytet har ritats.
  const efterVand = useRef<(() => void) | null>(null);
  useEffect(() => {
    efterVand.current?.();
    efterVand.current = null;
  }, [sida]);
  const vand = (till: "v" | "h", mal: () => HTMLElement | null) => {
    const gor = () => {
      const el = mal();
      el?.scrollIntoView?.({ block: "start" });
      el?.focus();
    };
    if (sidaRef.current === till) return gor();
    sidaRef.current = till;
    efterVand.current = gor;
    setSida(till);
  };
  const hogerSida = useRef<HTMLDivElement>(null);
  // På smal skärm börjar valsidan överst, med läget och underlaget före valen. På bred skärm går fokus till valen.
  const smal = () => typeof window !== "undefined" && window.matchMedia?.("(max-width: 959px)").matches;
  const tillValen = () =>
    vand("h", () => {
      if (!smal()) return document.getElementById("valen");
      window.scrollTo?.(0, 0);
      hogerSida.current?.focus({ preventScroll: true });
      return null;
    });
  const tillTexten = () => vand("v", () => heading.current);

  // Ny scen: fokus till rubriken. Samma scen med nya stycken (svaret på en följdfråga): fokus till det första nya
  // stycket, så att läsaren fortsätter där hen var i stället för att hamna överst.
  useEffect(() => {
    setOpen(null);
    setReflection("");
    setSakerhet(undefined);
    setError(null);
    const prev = seen.current;
    const count = v.paragraphs.length;
    const sammaScen = prev.scene === v.sceneId && count > prev.count;
    setNyFran(sammaScen ? prev.count : null);
    // En ny scen efter ett val i spelet (inte första gången sidan visas) märks ut med valet överst.
    setNyScen(!sammaScen && prev.scene !== "" && prev.scene !== v.sceneId);
    const fokus = () => {
      if (sammaScen) {
        // Märket med valet står före den nya texten. Läsaren hamnar där, med valet överst i bild.
        const el = (valMarke.current ?? story.current?.children.item(prev.count)) as HTMLElement | null;
        el?.scrollIntoView?.({ block: "start", behavior: "smooth" });
        el?.focus({ preventScroll: true });
      } else {
        // Ny scen: till början av sidan, också på bred skärm där valen står längst ner.
        const topp = document.getElementById("scene-top") ?? heading.current;
        topp?.scrollIntoView?.({ block: "start" });
        heading.current?.focus({ preventScroll: true });
      }
    };
    // Efter ett val visas texten igen. Var valsidan uppe väntar fokus tills texten syns.
    if (sidaRef.current === "h") {
      sidaRef.current = "v";
      efterVand.current = fokus;
      setSida("v");
    } else fokus();
    seen.current = { scene: v.sceneId, count };
  }, [v.sceneId, v.seq, v.paragraphs.length]);

  const send = async (ev: EventInput) => {
    let withReflection =
      ev.kind === "choose" && v.reflect && reflection.trim() ? { ...ev, reflection: reflection.trim() } : ev;
    if (withReflection.kind === "choose" && fragaSakerhet && sakerhet !== undefined)
      withReflection = { ...withReflection, sakerhet };
    const e = await dispatch(withReflection as EventInput);
    setError(e);
  };

  // Säkerhet före valet frågas i proven, där valen är avgörande. Den används bara för kalibreringen i statistiken.
  // I utmaningsläget frågas säkerheten före varje val, också i övningarna.
  const fragaSakerhet =
    (v.mode === "prov" || v.utmaning) && !v.knot && v.choices.length + v.compose.length > 1;

  const huvud = v.choices.filter(
    (c) => !/^(sq|om|utforska|hoppa|ateruppta|fortsatt|valj)-|^pausa$/.test(c.id),
  );
  const pagaende = v.choices.filter((c) => c.id.startsWith("fortsatt-"));
  const pausa = v.choices.find((c) => c.id === "pausa");
  const uppskjutna = v.choices.filter((c) => c.id.startsWith("ateruppta-"));
  const renderVal = (c: (typeof v.choices)[number], rek: boolean) => (
    <li key={c.id} className={v.knot ? (rek ? "med-hoppa rekommenderad" : "med-hoppa") : undefined}>
      {rek && <p className="rek-etikett">Rekommenderat nästa steg</p>}
      <button
        className={rek ? "choice primar" : "choice"}
        disabled={busy}
        onClick={() => send({ kind: "choose", choice: c.id })}
      >
        <span className="choice-label">{c.label}</span>
        {c.detail && <span className="choice-detail">{c.detail}</span>}
        {v.knot && <Smakprov offerId={c.id} game={game} />}
        {minutes(c.minutes) && <span className="choice-time">{minutes(c.minutes)}</span>}
      </button>
      {v.choices.some((x) => x.id === `hoppa-${c.id}`) && (
        <button
          aria-label={`Hoppa över: ${c.label}`}
          className="btn link small hoppa"
          disabled={busy}
          onClick={() => send({ kind: "choose", choice: `hoppa-${c.id}` })}
        >
          Hoppa över
        </button>
      )}
    </li>
  );

  // Personerna i scenen får en fotnot första gången de talar eller nämns, med roll och mandat längst ner på
  // sidan. Ett förnamn räknas bara om ingen annan person i spelet har samma förnamn.
  const { fornamn, unikt, kandidater } = namnregister();
  const talare: string[] = [];
  for (const p of v.paragraphs) {
    if (p.who && p.who !== "du" && course.characters[p.who] && !talare.includes(p.who)) talare.push(p.who);
    if (p.who) continue;
    const hittade: [number, string][] = [];
    for (const id of kandidater) {
      if (talare.includes(id)) continue;
      // Snabb förkontroll: varken namnet eller förnamnet står i stycket.
      if (!p.text.includes(fornamn(id))) continue;
      const namn = course.characters[id]!.name;
      const i = p.text.indexOf(namn);
      const m = unikt(id) ? new RegExp(`\\b${fornamn(id)}\\b`).exec(p.text) : null;
      const pos = i >= 0 ? i : m ? m.index : -1;
      if (pos >= 0) hittade.push([pos, id]);
    }
    for (const [, id] of hittade.sort((a, b) => a[0] - b[0])) talare.push(id);
  }
  const sedda = new Set<string>();
  const fotnot = (who: string) => {
    if (sedda.has(who) || !talare.includes(who)) return null;
    sedda.add(who);
    const n = talare.indexOf(who) + 1;
    return (
      <sup className="fotnot-ref">
        <a href={`#fotnot-${n}`} aria-label={`Fotnot ${n}`}>
          {n}
        </a>
      </sup>
    );
  };
  /** Sätter en fotnot efter första omnämnandet av varje person i ett stycke berättartext. */
  const medFotnoter = (text: string) => {
    const delar: ReactNode[] = [];
    let rest = text;
    for (;;) {
      let basta: { i: number; len: number; who: string } | null = null;
      for (const id of talare) {
        if (sedda.has(id)) continue;
        const namn = course.characters[id]!.name;
        let i = rest.indexOf(namn);
        let len = namn.length;
        if (i < 0 && unikt(id)) {
          const m = new RegExp(`\\b${fornamn(id)}\\b`).exec(rest);
          if (m) {
            i = m.index;
            len = fornamn(id).length;
          }
        }
        if (i >= 0 && (!basta || i < basta.i)) basta = { i, len, who: id };
      }
      if (!basta) break;
      delar.push(rest.slice(0, basta.i + basta.len), fotnot(basta.who));
      rest = rest.slice(basta.i + basta.len);
    }
    delar.push(rest);
    return delar;
  };
  // Sidnumret: hur många av fallets scener som lästs. Vänster sida udda, höger jämn, som i en bok.
  const lastaSidor = new Set(game.state.visited.filter((id) => course.scenes[id]?.case === v.caseId)).size;
  const sidaV = Math.max(1, lastaSidor * 2 - 1);
  const ORD = ["Ingen väg", "En väg", "Två vägar", "Tre vägar", "Fyra vägar", "Fem vägar", "Sex vägar"];
  const antalVagar = huvud.length + v.compose.length;
  const uppslag = !v.knot && !v.finished;

  // Efterordet står utanför berättelsen: en gemensam övergång efter det sista skönlitterära stycket.
  const efterord = v.paragraphs.filter((p) => p.kind === "efterord");
  const efterordRubrik =
    SLUTRUBRIK[course.offers.find((o) => course.scenes[o.scene]?.case === v.caseId)?.kind ?? ""] ?? "Efteråt";
  const senasteVal = [...game.state.log].reverse().find((l) => l.kind === "val" && !l.ersatt);
  const ny = (i: number) => (nyFran !== null && i >= nyFran ? " ny" : "");
  const berattelse = (
    <div className={nyScen ? "story ny-scen" : "story"} aria-live="polite" ref={story}>
      {v.paragraphs.map((p, i) => [
        nyFran !== null && i === nyFran && senasteVal ? (
          <p key={`val-${i}`} className="ditt-val" ref={valMarke} tabIndex={-1}>
            <span className="kicker">Ditt val</span> {senasteVal.text}
          </p>
        ) : null,
        p.who ? (
          <div key={i} className={`line${ny(i)}`} tabIndex={-1} data-who={p.who}>
            <span className="who">
              <Portratt id={p.who} namn={p.name ?? ""} storlek={34} />
              <span className="who-namn">
                {p.name}
                {fotnot(p.who)}
              </span>
            </span>
            <p className="said">{p.text}</p>
          </div>
        ) : p.kind === "notis" ? (
          <p key={i} className={`notis${ny(i)}`} tabIndex={-1}>
            {p.text}
          </p>
        ) : p.kind === "efterord" ? null : p.kind === "tanke" ? (
          <p key={i} className={`tanke${ny(i)}`} tabIndex={-1}>
            {p.text}
          </p>
        ) : (
          <p key={i} className={`narr${ny(i)}`} tabIndex={-1}>
            {uppslag ? medFotnoter(p.text) : p.text}
          </p>
        ),
      ])}
      {efterord.length > 0 && (
        <aside className="efterord" aria-label={efterordRubrik}>
          <p className="kicker">{efterordRubrik}</p>
          {efterord.map((p, i) => (
            <p key={i}>{p.text}</p>
          ))}
        </aside>
      )}
      {nyFran !== null && !v.knot && !v.finished && (
        <p className="vidare-valen">
          <a
            href="#valen"
            onClick={(e) => {
              e.preventDefault();
              tillValen();
            }}
          >
            Vidare till valen →
          </a>
        </p>
      )}
    </div>
  );

  const valen = (
    <>
      {!v.finished && (
        <section className="actions" aria-label={v.knot ? "Nästa steg" : "Vad gör du?"}>
          <h3 className="actions-title" id="valen" tabIndex={-1}>
            {v.knot ? "Fler vägar" : `${ORD[antalVagar] ?? `${antalVagar} vägar`} härifrån`}
          </h3>

          {fragaSakerhet && (
            <fieldset className="sakerhet">
              <legend>
                Hur säker är du på det du tänker välja?{" "}
                <span className="small">Frivilligt. Påverkar inte bedömningen.</span>
              </legend>
              <div className="sakerhet-val">
                {SAKERHET.map(([varde, text]) => (
                  <label key={varde}>
                    <input
                      type="radio"
                      name={`sakerhet-${v.sceneId}`}
                      checked={sakerhet === varde}
                      onChange={() => setSakerhet(varde)}
                    />
                    {text}
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {(() => {
            // Det spelaren skrev i förra scenen i samma fall, så att alternativen kan jämföras med det.
            const vis = game.state.visited;
            const har = vis.indexOf(game.state.scene);
            const forra = vis
              .slice(0, har < 0 ? vis.length : har)
              .reverse()
              .find((id) => course.scenes[id]?.case === v.caseId);
            const skrev = forra ? game.state.flags[`reflektion:${forra}`] : undefined;
            return typeof skrev === "string" && !v.reflect ? (
              <blockquote className="du-skrev">
                <span className="small">Du skrev:</span> {skrev}
              </blockquote>
            ) : null;
          })()}
          {v.reflect && (
            <label className="reflect">
              <span>
                {v.reflect}{" "}
                <span className="small">
                  Frivilligt. Svaret sparas för bedömare. Skriv inga verkliga namn.
                </span>
              </span>
              <textarea
                value={reflection}
                maxLength={2000}
                rows={2}
                onChange={(e) => setReflection(e.target.value)}
              />
            </label>
          )}

          {v.knot && <VeckansFallRuta game={game} busy={busy} send={send} />}
          {v.knot && (
            <div className="verksamhet-knut">
              <p className="small">
                Fall från <a href="#verksamheter">din verksamhet</a> först:
              </p>
              <VerksamhetVal
                valt={game.state.verksamhet}
                disabled={busy}
                onVal={(arena) => void send({ kind: "verksamhet", arena })}
              />
            </div>
          )}
          {v.knot && (
            <div className="utmaningslage">
              <label>
                <input
                  type="checkbox"
                  checked={v.utmaningValt}
                  disabled={busy}
                  onChange={(e) => void send({ kind: "utmaning", pa: e.target.checked })}
                />{" "}
                Utmaningsläge för kommande fall
              </label>
              <p className="small">
                Inga ledtrådar, och du anger hur säker du är före varje val. Fall som har en svårare version
                spelas i den. Det ger inga extra poäng, men en medalj för att du valde det.
              </p>
            </div>
          )}
          {v.knot && huvud.length === 0 && (
            <HoppNotis game={game} busy={busy} send={send} choices={v.choices} />
          )}
          {v.knot && huvud.length > 1 && (
            <details className="andra-vagar">
              <summary>Andra vägar ({huvud.length - 1})</summary>
              <ul className="choices knot">{huvud.slice(1).map((c) => renderVal(c, false))}</ul>
            </details>
          )}
          {v.knot && uppskjutna.length > 0 && (
            <details className="andra-vagar">
              <summary>Uppskjutna uppgifter ({uppskjutna.length})</summary>
              <ul className="uppskjutna">
                {uppskjutna.map((c) => (
                  <li key={c.id}>
                    {c.label.replace(/^Ta tillbaka: /, "")}{" "}
                    <button
                      className="btn link small"
                      disabled={busy}
                      aria-label={c.label}
                      onClick={() => send({ kind: "choose", choice: c.id })}
                    >
                      Ta tillbaka
                    </button>
                  </li>
                ))}
              </ul>
            </details>
          )}
          {v.bedomVarje && !v.knot && (
            <BedomVarje
              key={v.seq}
              alternativ={huvud}
              busy={busy}
              onSend={(choice, betyg) => send({ kind: "choose", choice, betyg })}
            />
          )}
          <ul className={v.knot ? "choices knot" : "choices"}>
            {!v.knot && !v.bedomVarje && huvud.map((c) => renderVal(c, false))}
            {v.compose.map((c) => (
              <li key={c.id}>
                {open === c.id ? (
                  <Composer
                    utkast={`${v.sceneId}/${c.id}/${v.seq}`}
                    compose={c}
                    busy={busy}
                    preview={(picks) => preview(course, game, c.id, picks)}
                    onCancel={() => setOpen(null)}
                    onSend={(picks) => send({ kind: "choose", choice: c.id, picks })}
                  />
                ) : (
                  <button className="choice compose" disabled={busy} onClick={() => setOpen(c.id)}>
                    <span className="choice-label">{c.label} …</span>
                    {c.detail && <span className="choice-detail">{c.detail}</span>}
                    {lasUtkast(`${v.sceneId}/${c.id}/${v.seq}`) && (
                      <span className="choice-detail">
                        <strong>Utkast sparat.</strong> Dina delval finns kvar.
                      </span>
                    )}
                    {minutes(c.minutes) && <span className="choice-time">{minutes(c.minutes)}</span>}
                  </button>
                )}
              </li>
            ))}
          </ul>

          {v.knot && v.choices.some((c) => c.id.startsWith("sq-")) && (
            <>
              <h3 className="actions-title">Sidouppdrag</h3>
              <p className="small">
                Frivilliga. De handlar om en relation och påverkar inte vilka förslag du får ovanför.
              </p>
              <ul className="choices knot side">
                {v.choices
                  .filter((c) => c.id.startsWith("sq-"))
                  .map((c) => (
                    <li key={c.id}>
                      <button
                        className="choice"
                        disabled={busy}
                        onClick={() => send({ kind: "choose", choice: c.id })}
                      >
                        <span className="choice-label">{c.label.replace(/^Sidouppdrag: /, "")}</span>
                        {c.detail && <span className="choice-detail">{c.detail}</span>}
                      </button>
                    </li>
                  ))}
              </ul>
            </>
          )}

          {v.knot && v.choices.some((c) => /^(om|utforska)-/.test(c.id)) && (
            <details className="omtag">
              <summary>Spela ett fall igen</summary>
              <p className="small">
                Två sätt. <strong>Prova en annan väg</strong> räknas inte i bedömningen och ändrar inga
                relationer eller minnen: du ser vägen bredvid ditt bedömda försök, och att utforska kan ge en
                medalj. <strong>Ersätt mitt försök</strong> gör om fallet på riktigt: det nya försöket räknas,
                också om det går sämre, och relationer och minnen från det förra ersätts. Ett prov räknas som
                prov bara första gången, utom i ett nytt bedömningstillfälle när alla prov är spelade.
              </p>
              <ul className="omspel">
                {[
                  ...new Set(
                    v.choices
                      .filter((c) => /^(om|utforska)-/.test(c.id))
                      .map((c) => c.id.replace(/^\w+-/, "")),
                  ),
                ].map((fall) => {
                  const ut = v.choices.find((c) => c.id === `utforska-${fall}`);
                  const om = v.choices.find((c) => c.id === `om-${fall}`);
                  return (
                    <li key={fall}>
                      <span className="omspel-titel">{course.cases?.[fall]?.title ?? fall}</span>
                      {ut && (
                        <button
                          className="btn ghost small"
                          disabled={busy}
                          title={ut.detail}
                          aria-label={ut.label}
                          onClick={() => send({ kind: "choose", choice: ut.id })}
                        >
                          Prova en annan väg
                        </button>
                      )}
                      {om && (
                        <button
                          className="btn ghost small"
                          disabled={busy}
                          title={om.detail}
                          aria-label={om.label}
                          onClick={() => send({ kind: "choose", choice: om.id })}
                        >
                          {om.label.startsWith("Ny variant") ? om.label : "Ersätt mitt försök"}
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            </details>
          )}

          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}

          {pausa && (
            <p className="pausa">
              <button
                className="btn ghost small"
                disabled={busy}
                onClick={() => send({ kind: "choose", choice: "pausa" })}
              >
                {pausa.label}
              </button>{" "}
              <span className="small">{pausa.detail}</span>
            </p>
          )}

          {(v.hintAvailable || v.canUndo) && (
            <div className="support">
              {v.hintAvailable && !v.hint && (
                <button className="btn link" disabled={busy} onClick={() => send({ kind: "hint" })}>
                  Visa ledtråd
                </button>
              )}
              {v.canUndo && (
                <button className="btn link" disabled={busy} onClick={() => send({ kind: "undo" })}>
                  Gör om förra valet
                </button>
              )}
              <span className="small">Övningsläge: ledtrådar och omval registreras som stöd.</span>
            </div>
          )}
        </section>
      )}
    </>
  );

  return (
    <div className={uppslag ? "uppslag" : "bok knut"} data-sida={uppslag ? sida : undefined}>
      <article className={uppslag ? "scene sida vanster" : "scene"} aria-labelledby="scene-title">
        {uppslag && <span className="bokmarke-band" aria-hidden="true" />}
        {uppslag && (
          <nav className="scen-nav" aria-label="I boken">
            <a href="#hem">‹ Innehåll</a>
            <a href="#aterblick">Återblick</a>
            <a href="#begrepp">Begreppen</a>
          </nav>
        )}
        <header className="scene-head" id="scene-top">
          <div className="scene-meta">
            {uppslag && course.cases?.[v.caseId] && (
              <span className="fall-namn">
                <a href={`#kurs-${v.caseId}`} title="Om fallet">
                  {course.cases[v.caseId]!.title}
                </a>{" "}
                ·
              </span>
            )}
            <span className="clock">{v.clock}</span>
            <span className={`badge mode-${v.mode === "prov" && v.attempt > 1 ? "ovning" : v.mode}`}>
              {v.mode === "prov" ? (v.attempt > 1 ? "Omspel · övning" : "Prov") : "Övning"}
            </span>
            {v.utmaning && (
              <span
                className="badge svar-utmaning"
                title="Du valde utmaningsläget: inga ledtrådar, och säkerheten före varje val."
              >
                Utmaningsläge
              </span>
            )}
            {!v.utmaning && v.svarighet !== "normal" && course.cases?.[v.caseId]?.anpassad && (
              <span className={`badge svar-${v.svarighet}`} title={v.svarighetText}>
                <Term>{v.svarighet === "stod" ? "Stöd" : "Utmaning"}</Term>
              </span>
            )}
            {course.cases?.[v.caseId]?.typ === "delat" && (
              <span className="badge delat">
                <Term>Delat problem</Term>
              </span>
            )}
            {v.attempt > 1 && !v.utforskar && <span className="badge attempt">Försök {v.attempt}</span>}
            {v.utforskar && <span className="badge attempt">Annan väg · räknas inte</span>}
          </div>
          {course.cases?.[v.caseId]?.uppdrag && <p className="uppdrag">{course.cases[v.caseId]!.uppdrag}</p>}
          {!v.knot && !v.finished && (
            <a
              className="ga-till-valen"
              href="#valen"
              onClick={(e) => {
                e.preventDefault();
                tillValen();
              }}
            >
              Gå till valen ↓
            </a>
          )}
          {v.utforskar && (
            <p className="utforskar" role="status">
              Du provar en annan väg i {v.utforskar}. Det räknas inte i bedömningen och ändrar inga relationer
              eller minnen. När du är tillbaka vid knutpunkten ser du vägen bredvid ditt bedömda försök. Att
              utforska kan ge en medalj för utforskande.
            </p>
          )}
          {v.perspective && (
            <p className="perspektiv">
              {perspektivRubrik(v.perspective)}. Den här scenen visar en följd av dina val och bedöms inte.
            </p>
          )}
          <h2 id="scene-title" ref={heading} tabIndex={-1}>
            {v.title}
          </h2>
        </header>

        {!v.knot && nyScen && senasteVal && senasteVal.scene !== v.sceneId && (
          <p className="ditt-val forra">
            <span className="kicker">Ditt val</span> {senasteVal.text}
          </p>
        )}
        {!v.knot && berattelse}

        {v.hint && (
          <aside className="hint" aria-label="Ledtråd">
            <strong>Ledtråd.</strong> {v.hint}
            <span className="small"> Att du tog ledtråden registreras som stöd i bedömningen.</span>
          </aside>
        )}

        {v.knot && <Resultat game={game} />}
        {v.knot && !v.finished && pagaende.length > 0 && (
          <section className="pagaende" aria-labelledby="pagaende-titel">
            <h3 id="pagaende-titel" className="actions-title">
              Pågående fall
            </h3>
            <ul className="choices knot">
              {pagaende.map((c) => (
                <li key={c.id}>
                  <button
                    className="choice"
                    disabled={busy}
                    onClick={() => send({ kind: "choose", choice: c.id })}
                  >
                    <span className="choice-label">{c.label}</span>
                    {c.detail && <span className="choice-detail">{c.detail}</span>}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
        {v.knot && !v.finished && huvud.length > 0 && (
          <section className="nasta-steg" aria-labelledby="nasta-titel">
            <h3 id="nasta-titel" className="actions-title">
              Det här ska du pröva nu
            </h3>
            <HoppNotis game={game} busy={busy} send={send} choices={v.choices} />
            <ul className="choices knot">{renderVal(huvud[0]!, true)}</ul>
            <LedarKoppling game={game} onProfile={onProfile} />
          </section>
        )}
        {v.knot && berattelse}
        {v.knot && <Vagkarta game={game} busy={busy} choices={v.choices} send={send} />}
        {v.knot && <SenasteEfterarbete game={game} dispatch={dispatch} />}
        {v.knot && (
          <Fall rubrik="Läget per färdighet" ikon="karta">
            <div className="knot-status">
              <Besked game={game} kort />
            </div>
          </Fall>
        )}
        {/* Teorin kommer efter valen: kort visas i scenen bara där inget bedöms. Övriga finns i återblicken. */}
        {(v.knot || v.finished) && (
          <KortLista ids={course.scenes[v.sceneId]?.cards ?? []} game={game} dispatch={dispatch} />
        )}
        {v.knot && (
          <div className="knot-links">
            <button className="btn ghost" onClick={onRetro}>
              Öppna återblicken
            </button>
            <button className="btn ghost" onClick={onResan}>
              Se din resa
            </button>
          </div>
        )}

        {v.finished && (
          <div className="knot-links">
            <button className="btn primary" onClick={onResan}>
              Se din resa
            </button>
            <button className="btn ghost" onClick={onRetro}>
              Öppna återblicken
            </button>
          </div>
        )}
        {uppslag && (
          <footer className="sid-fot">
            {talare.length > 0 && (
              <ol className="fotnoter" aria-label="Fotnoter">
                {talare.map((w, i) => {
                  const c = course.characters[w]!;
                  return (
                    <li key={w} id={`fotnot-${i + 1}`} value={i + 1}>
                      <a href={`#person-${w}`}>{c.name}</a>, {c.role}. {c.mandate}
                    </li>
                  );
                })}
              </ol>
            )}
            <button className="btn primary vand-blad" onClick={tillValen}>
              Vänd blad: läget och valen ›
            </button>
            <span className="sidnr">{sidaV}</span>
          </footer>
        )}
        {!uppslag && valen}
      </article>
      <div
        className={uppslag ? "sida hoger" : "bok-hoger"}
        ref={hogerSida}
        tabIndex={uppslag ? -1 : undefined}
        aria-label={uppslag ? "Läget och valen" : undefined}
        role={uppslag ? "region" : undefined}
      >
        {uppslag && (
          <button className="btn ghost small vand-blad tillbaka-text" onClick={tillTexten}>
            ‹ Tillbaka till texten
          </button>
        )}
        {uppslag && marginal}
        {uppslag && valen}
        {uppslag && talare.length > 0 && (
          <nav className="i-registret" aria-label="Personerna i registret">
            {talare.map((w) => (
              <a key={w} href={`#person-${w}`}>
                <span className="small">I registret</span>
                <strong>{course.characters[w]!.name}</strong>
              </a>
            ))}
          </nav>
        )}
        {uppslag && <span className="sidnr">{sidaV + 1}</span>}
      </div>
    </div>
  );
}

/** Smakprov på ett erbjudande: arena, falltyp och om det kan ge intyg, så att spelaren kan välja med öppna ögon. */
function Smakprov({ offerId, game }: { offerId: string; game: Game }) {
  const o = course.offers.find((x) => x.id === offerId);
  if (!o) return null;
  const b = bidrag(course, game.state, o);
  const caseId = course.scenes[o.scene]?.case ?? "";
  const info = course.cases?.[caseId];
  const arena = course.arenas?.[info?.arena ?? ""];
  const skill = course.skills[o.skill];
  return (
    <span className="smakprov">
      <span className="bidrag">{b}</span>
      {arena && <span className="arena">{arena.label}</span>}
      {info?.typ === "delat" && <span className="arena">Delat problem</span>}
      {skill && <span className="arena">{skill.label}</span>}
    </span>
  );
}

/**
 * Besked direkt efter ett fall: vad som visades i det senaste fallet, om det var ett prov, och om en färdighet
 * nu är godkänd. Så behöver spelaren inte gå till profilen för att se vad som hände.
 */
const SAKERHET: [number, string][] = [
  [20, "Mycket osäker"],
  [40, "Ganska osäker"],
  [60, "Ganska säker"],
  [80, "Säker"],
  [100, "Helt säker"],
];

/** Knyter nästa steg till det spelaren själv skrivit om sitt ledarskap, eller bjuder in till frågorna. */
function LedarKoppling({ game, onProfile }: { game: Game; onProfile: () => void }) {
  const l = senasteLedarsyfte(game);
  if (l?.utveckla)
    return (
      <p className="ledar-koppling">
        Du skrev att du vill utveckla: <q>{l.utveckla}</q>{" "}
        <button className="btn link small" onClick={onProfile}>
          Ändra
        </button>
      </p>
    );
  if (l) return null;
  return (
    <p className="ledar-koppling">
      Vilken ledare vill du vara? Fyra frågor, bara för dig.{" "}
      <button className="btn link small" onClick={onProfile}>
        Svara i profilen
      </button>
    </p>
  );
}

/** Det senaste bedömda försöket i ett fall: fall, försök och observationer. */
function senaste(game: Game) {
  const obs = game.state.observations;
  const sista = obs[obs.length - 1];
  if (!sista) return null;
  const caseId = sista.case;
  const forsok = Math.max(...obs.filter((o) => o.case === caseId).map((o) => o.attempt ?? 1));
  const iFallet = obs.filter((o) => o.case === caseId && (o.attempt ?? 1) === forsok);
  return { sista, caseId, forsok, iFallet };
}

/**
 * Överst vid knutpunkten: vad som hände i det senaste fallet, nya intyg och medaljer. Efter en utforskad väg
 * visas den i stället, bredvid det bedömda försöket.
 */
function Resultat({ game }: { game: Game }) {
  const j = jamforelse(course, game);
  const s = senaste(game);
  const sistaUtforskning = game.state.utforskningar?.[game.state.utforskningar.length - 1];
  if (j && sistaUtforskning && (!s || sistaUtforskning.seq > s.sista.seq)) return <Jamforelse game={game} />;
  // Det senast spelade fallet kan sakna bedömning, t.ex. ett perspektiv eller ett förebyggande sidouppdrag.
  const sistaVal = [...game.state.log]
    .reverse()
    .find((l) => l.kind === "val" && course.scenes[l.scene]?.case !== "knut");
  const sistaFall = sistaVal ? course.scenes[sistaVal.scene]?.case : undefined;
  if (sistaVal?.text.startsWith("Du lämnade ") && game.state.pausade?.some((p) => p.case === sistaFall))
    return (
      <section className="senaste" aria-label="Det senaste fallet">
        <h3>{course.cases?.[sistaFall ?? ""]?.title ?? sistaFall} · pågår</h3>
        <p className="small">
          Du lämnade fallet för nu. Det väntar under Pågående fall, där du var. Det du valt hittills ligger
          kvar, också bedömningen.
        </p>
      </section>
    );
  if (sistaFall && (!s || (sistaFall !== s.caseId && sistaVal!.seq > s.sista.seq)))
    return (
      <section className="senaste" aria-label="Det senaste fallet">
        <h3>{course.cases?.[sistaFall]?.title ?? sistaFall}</h3>
        <p className="small">
          {course.scenes[sistaVal!.scene]?.perspective
            ? "Ett perspektiv: följder av dina val, ur någon annans ögon. Det bedöms inte."
            : "Det här fallet bedöms inte. Det du gjorde syns i relationerna och i återblicken."}
        </p>
        <NyaMedaljer game={game} />
      </section>
    );
  if (!s) return null;
  const { sista, caseId, forsok, iFallet } = s;
  const rank = { ej: 0, delvis: 1, visat: 2 } as const;
  const perKrit = new Map<string, (typeof iFallet)[number]>();
  for (const o of iFallet) {
    const k = `${o.skill}.${o.crit}`;
    const p = perKrit.get(k);
    if (!p || rank[o.level] < rank[p.level]) perKrit.set(k, o);
  }
  const prov = sista.mode === "prov" && forsok === 1;
  // Ett intyg visas här bara om det blev klart sedan förra besöket vid knutpunkten. Äldre intyg finns i profilen.
  const fore = forraKnuten(game);
  const godkandFore = new Set(
    summarize(course, fore)
      .filter((x) => x.status === "godkand")
      .map((x) => x.skill.id),
  );
  const nyaIntyg = summarize(course, game.state).filter(
    (x) =>
      x.status === "godkand" && !godkandFore.has(x.skill.id) && iFallet.some((o) => o.skill === x.skill.id),
  );
  const ord = { visat: "visad", delvis: "delvis visad", ej: "inte visad än" } as const;
  return (
    <section className="senaste" aria-label="Det senaste fallet">
      <h3>
        {course.cases?.[caseId]?.title ?? caseId}
        {prov ? " · prov" : " · övning"}
        {forsok > 1 ? ` · försök ${forsok}` : ""}
      </h3>
      <ul>
        {[...perKrit.values()].map((o) => {
          const crit = course.skills[o.skill]?.criteria.find((c) => c.id === o.crit);
          return (
            <li key={`${o.skill}.${o.crit}`} className={`lv-${o.level}`}>
              <span aria-hidden="true">{o.level === "visat" ? "✓" : o.level === "delvis" ? "◐" : "○"} </span>
              <Term>{crit?.label ?? o.crit}</Term> {ord[o.level]}
              {prov && o.level === "visat" && !o.supported ? " i prov" : ""}
              {o.supported ? " med stöd" : ""}
              {vardagsfraga[`${o.skill}.${o.crit}`] && (
                <span className="vardag"> · {vardagsfraga[`${o.skill}.${o.crit}`]}</span>
              )}
            </li>
          );
        })}
      </ul>
      <Skillnader game={game} caseId={caseId} />
      {nyaIntyg.map((x) => (
        <p key={x.skill.id} className="intyg-besked">
          ✓ {x.skill.label}: godkänd · internt intyg utfärdat nu
        </p>
      ))}
      <NyaMedaljer game={game} />
    </section>
  );
}

/**
 * Samma val som i ett tidigare fall, men en annan bedömning: vilken omständighet som gjorde skillnaden. Två
 * varianter med nästan samma val prövar om spelaren läser läget, inte om hen känner igen ett svarsmönster.
 */
function Skillnader({ game, caseId }: { game: Game; caseId: string }) {
  const lista = skillnaderMotTidigare(course, game.state, caseId);
  if (lista.length === 0) return null;
  const ord = { visat: "visad", delvis: "delvis visad", ej: "inte visad" } as const;
  return (
    <div className="skillnader">
      {lista.map((x) => {
        const crit = course.skills[x.skill]?.criteria.find((c) => c.id === x.crit)?.label ?? x.crit;
        return (
          <div key={`${x.skill}.${x.crit}`} className="skillnad">
            <p>
              <strong>Samma val, en annan bedömning.</strong> I {x.dar.titel} blev {crit.toLowerCase()}{" "}
              {ord[x.dar.niva]} med samma val. Här blev den {ord[x.har.niva]}.
            </p>
            {x.har.avgor || x.dar.avgor ? (
              <dl className="skillnad-lista">
                {x.har.avgor && (
                  <>
                    <dt>Det som avgör här</dt>
                    <dd>{x.har.avgor}</dd>
                  </>
                )}
                {x.dar.avgor && (
                  <>
                    <dt>Det som avgjorde i {x.dar.titel}</dt>
                    <dd>{x.dar.avgor}</dd>
                  </>
                )}
              </dl>
            ) : (
              <p className="small">
                Här: {x.har.varfor} I {x.dar.titel}: {x.dar.varfor}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

const SLUTRUBRIK: Record<string, string> = {
  prov: "Provet är slut",
  ovning: "Övningen är slut",
  likvardig: "Uppgiften är slut",
  kapitel: "Kapitlet är slut",
  perspektiv: "Perspektivet är slut",
  repetition: "Repetitionen är slut",
};

/** Läget förra gången spelaren stod vid knutpunkten, eller vid starten. */
function forraKnuten(game: Game) {
  return [...game.stack].reverse().find((st) => st.scene === "knut") ?? game.stack[0] ?? game.state;
}

/** Medaljer som togs sedan förra besöket vid knutpunkten, visade där handlingen skedde. */
function NyaMedaljer({ game }: { game: Game }) {
  const hade = new Set(medals(course, forraKnuten(game)).map((m) => m.id));
  const nya = medals(course, game.state).filter((m) => !hade.has(m.id));
  if (nya.length === 0) return null;
  return (
    <div className="nya-medaljer" role="status">
      {nya.map((m) => (
        <p key={m.id} className="medalj-besked">
          <span aria-hidden="true">🏅 </span>
          Ny medalj:{" "}
          <a href={`#medalj-${m.id}`}>
            <strong>{m.label}</strong>
          </a>
          . {m.text}
        </p>
      ))}
      <p className="small">
        Medaljer uppmärksammar sätt att använda spelet. De räknas inte mot intyg eller diplom.
      </p>
    </div>
  );
}

/** Efterarbetet till det senaste fallet, under nästa steg så att det inte skymmer vägen vidare. */
function SenasteEfterarbete({
  game,
  dispatch,
}: {
  game: Game;
  dispatch: (ev: EventInput) => Promise<string | null>;
}) {
  const s = senaste(game);
  if (!s) return null;
  return (
    <Efterarbete
      game={game}
      caseId={s.caseId}
      skills={[...new Set(s.iFallet.map((o) => `${o.skill}.${o.crit}`))]}
      dispatch={dispatch}
    />
  );
}

/** Den utforskade vägen bredvid det bedömda försöket. Ingenting här räknas. */
function Jamforelse({ game }: { game: Game }) {
  const j = jamforelse(course, game);
  if (!j) return null;
  const ord = { visat: "visad", delvis: "delvis visad", ej: "inte visad" } as const;
  // Den första punkten där vägarna skiljer sig. Samma väg två gånger säger spelet rakt ut.
  const n = Math.max(j.bedomt.length, j.utforskat.length);
  let forsta = -1;
  for (let i = 0; i < n; i++)
    if (j.bedomt[i]?.text !== j.utforskat[i]?.text) {
      forsta = i;
      break;
    }
  const samma = forsta === -1;
  // Samma person kan få flera förändringar: visa summan en gång per person.
  const trust = [
    ...j.trust
      .reduce(
        (m, t) => m.set(t.who, { name: t.name, d: (m.get(t.who)?.d ?? 0) + t.d }),
        new Map<string, { name: string; d: number }>(),
      )
      .values(),
  ].filter((t) => t.d !== 0);
  const kol = (rubrik: string, rader: typeof j.bedomt) => (
    <div className="jamf-kol">
      <h4>{rubrik}</h4>
      <ol>
        {rader.map((r, i) => (
          <li key={i} className={i === forsta ? "skiljer" : i < forsta || samma ? "lika" : undefined}>
            {i === forsta && <span className="skiljer-etikett">Här skiljer vägarna sig</span>}
            {r.text}
            {r.feedback.map((o, k) => {
              const crit = course.skills[o.skill]?.criteria.find((c) => c.id === o.crit);
              return (
                <span key={k} className={`jamf-fb lv-${o.level}`}>
                  {" "}
                  {crit?.label ?? o.crit} {ord[o.level]}.
                </span>
              );
            })}
          </li>
        ))}
      </ol>
    </div>
  );
  return (
    <section className="senaste jamforelse" aria-label="Jämförelse mellan två vägar">
      <h3>{j.title} · två vägar</h3>
      {samma ? (
        <p className="utforskar" role="status">
          Du valde samma väg igen, så det finns ingen skillnad att jämföra. Prova ett annat val vid något av
          besluten nästa gång, till exempel det första.
        </p>
      ) : (
        <p className="small">
          Den andra vägen räknades inte i bedömningen och ändrade inga relationer. Den första skillnaden är
          val {forsta + 1}.
        </p>
      )}
      <div className="jamf">
        {kol("Ditt bedömda försök", j.bedomt)}
        {kol("Vägen du provade", j.utforskat)}
      </div>
      {!samma && trust.length > 0 && (
        <p className="small">
          På den andra vägen hade{" "}
          {trust
            .map((t) => `${t.name.split(" ")[0]} ${t.d > 0 ? "fått mer" : "fått mindre"} förtroende`)
            .join(", ")}
          . Det räknades inte.
        </p>
      )}
    </section>
  );
}

/**
 * Efterarbete, som ett kort utvecklingssamtal med sig själv: vad bad personen om, vad antog jag, vad ska följas
 * upp, och vilket litet beteende provar jag i ett riktigt möte. Frivilligt och utan betyg.
 */
function Efterarbete({
  game,
  caseId,
  skills,
  dispatch,
}: {
  game: Game;
  caseId: string;
  skills: string[];
  dispatch: (ev: EventInput) => Promise<string | null>;
}) {
  const sparat = game.state.efterarbete?.[caseId];
  const [bad, setBad] = useState("");
  const [antog, setAntog] = useState("");
  const [foljupp, setFoljupp] = useState("");
  const [prova, setProva] = useState("");
  const forslag = skills.map((k) => ({ k, t: tips[k] })).filter((x) => x.t);
  if (sparat)
    return (
      <p className="small">
        Efterarbetet är sparat.
        {sparat.prova && tips[sparat.prova] && <> Du ska pröva: {tips[sparat.prova]!.vardag}</>}
      </p>
    );
  return (
    <details className="efterarbete">
      <summary>Efterarbete: tre frågor och något att pröva (frivilligt)</summary>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void dispatch({ kind: "efterarbete", case: caseId, bad, antog, foljupp, prova });
        }}
      >
        <label>
          Vad bad personen om, med sina egna ord?
          <textarea value={bad} onChange={(e) => setBad(e.target.value)} rows={2} />
        </label>
        <label>
          Vad antog du själv, utan att fråga?
          <textarea value={antog} onChange={(e) => setAntog(e.target.value)} rows={2} />
        </label>
        <label>
          Vad behöver följas upp, och när?
          <textarea value={foljupp} onChange={(e) => setFoljupp(e.target.value)} rows={2} />
        </label>
        {forslag.length > 0 && (
          <fieldset>
            <legend>Något litet att pröva i ett riktigt möte den här veckan</legend>
            {forslag.map(({ k, t }) => (
              <label key={k} className={prova === k ? "opt on" : "opt"}>
                <input
                  type="radio"
                  name={`prova-${caseId}`}
                  value={k}
                  checked={prova === k}
                  onChange={() => setProva(k)}
                />
                <span>{t!.vardag}</span>
              </label>
            ))}
          </fieldset>
        )}
        <p className="small">
          Skriv inga verkliga namn. Svaren sparas för dig och för bedömarna, men poängsätts inte.
        </p>
        <button type="submit" className="btn primary">
          Spara efterarbetet
        </button>
      </form>
    </details>
  );
}

/** Direkt efter ett överhopp: säg vad som hoppades över och erbjud Ångra. */
function HoppNotis({
  game,
  busy,
  send,
  choices,
}: {
  game: Game;
  busy: boolean;
  send: (ev: EventInput) => void;
  choices: { id: string; label: string }[];
}) {
  const sista = game.state.log[game.state.log.length - 1];
  if (!sista || !sista.text.startsWith("Du hoppade över ")) return null;
  const titel = sista.text.replace(/^Du hoppade över /, "").replace(/\.$/, "");
  const angra = choices.find((c) => c.id.startsWith("ateruppta-") && c.label === `Ta tillbaka: ${titel}`);
  return (
    <p className="hopp-notis" role="status">
      Du hoppade över {titel}.{" "}
      {angra && (
        <button
          className="btn link small"
          disabled={busy}
          onClick={() => send({ kind: "choose", choice: angra.id })}
        >
          Ångra
        </button>
      )}
    </p>
  );
}

/**
 * Vägkartan efter ett fall: varje beslut, med din väg, vägar du provat och de som ännu är okända. Kartan
 * säger inget om vilken väg som var bäst; det gör bedömningen, som gäller valet utifrån läget då.
 */
function Vagkarta({
  game,
  busy,
  choices,
  send,
}: {
  game: Game;
  busy: boolean;
  choices: { id: string; label: string }[];
  send: (ev: EventInput) => Promise<void> | void;
}) {
  const sista = [...game.state.log]
    .reverse()
    .find((l) => l.kind === "val" && !l.ersatt && course.scenes[l.scene]?.case !== "knut");
  const caseId = sista ? course.scenes[sista.scene]?.case : undefined;
  if (!caseId || (game.state.pausade ?? []).some((p) => p.case === caseId)) return null;
  const steg = vagkarta(course, game, caseId);
  if (steg.length === 0) return null;
  const okanda = steg.reduce((n, x) => n + x.vagar.filter((v) => v.status === "okand").length, 0);
  const prova = choices.find((c) => c.id === `utforska-${caseId}`);
  const STATUS = { din: "Din väg", provad: "Provad", okand: "Okänd väg" } as const;
  return (
    <section className="vagkarta" aria-labelledby="vagkarta-titel">
      <h3 id="vagkarta-titel">Vägarna i {course.cases?.[caseId]?.title ?? "fallet"}</h3>
      <p className="small">
        Varje beslut du fattade, med vägarna du inte tog.{" "}
        {okanda > 0 ? `${okanda} vägar är ännu okända.` : ""}
      </p>
      <ol className="vagkarta-steg">
        {steg.map((x) => (
          <li key={x.scene}>
            <span className="vagkarta-scen">{x.title}</span>
            <ul className="vagkarta-vagar">
              {x.vagar.map((v) => (
                <li key={v.id} className={`vag vag-${v.status}`}>
                  <span className="vag-status">{STATUS[v.status]}</span>
                  <span className="vag-text">{v.label.replace(/ …$/, "")}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      {prova && (
        <button
          className="btn ghost small"
          disabled={busy}
          onClick={() => void send({ kind: "choose", choice: prova.id })}
        >
          Prova en annan väg
        </button>
      )}
    </section>
  );
}

/** Veckans fall: ett fall spelaren spelat för en tid sedan, att gå tillbaka till. Samma förslag hela veckan. */
function VeckansFallRuta({
  game,
  busy,
  send,
}: {
  game: Game;
  busy: boolean;
  send: (ev: EventInput) => Promise<void>;
}) {
  const f = veckansFall(course, game, isoVecka());
  if (!f) return null;
  return (
    <div className="veckans-fall">
      <p className="rek-etikett">Veckans fall</p>
      <p>
        <strong>{f.title}</strong>. Det var ett tag sedan. Att gå tillbaka till ett fall efter en tid är ett
        av de säkraste sätten att minnas det man lärt sig.
      </p>
      <div className="row">
        {f.utforska && (
          <button
            className="btn ghost small"
            disabled={busy}
            onClick={() => void send({ kind: "choose", choice: f.utforska! })}
          >
            Prova en annan väg i {f.title}
          </button>
        )}
        {f.om && (
          <button
            className="btn link small"
            disabled={busy}
            onClick={() => void send({ kind: "choose", choice: f.om! })}
          >
            Ta om {f.title}
          </button>
        )}
      </div>
      <p className="small">
        En annan väg räknas inte i bedömningen och ändrar inga relationer. Ett omtag ersätter ditt försök.
      </p>
    </div>
  );
}

const SKALA: [number, string][] = [
  [1, "Skulle inte göra det"],
  [2, "Svagt"],
  [3, "Går att försvara"],
  [4, "Bra"],
  [5, "Bästa draget"],
];

/**
 * Formatet Bedöm varje alternativ: spelaren sätter ett värde på varje alternativ. Bedömningen gäller hur väl
 * ordningen stämmer, och berättelsen går vidare på det högst värderade. Står flera högst väljer spelaren vilket.
 */
function BedomVarje({
  alternativ,
  busy,
  onSend,
}: {
  alternativ: { id: string; label: string; detail?: string }[];
  busy: boolean;
  onSend: (choice: string, betyg: Record<string, number>) => void;
}) {
  const [betyg, setBetyg] = useState<Record<string, number>>({});
  const [forst, setForst] = useState<string | null>(null);
  const klara = alternativ.every((a) => betyg[a.id]);
  const max = Math.max(0, ...alternativ.map((a) => betyg[a.id] ?? 0));
  const toppen = klara ? alternativ.filter((a) => betyg[a.id] === max) : [];
  const val =
    toppen.length === 1 ? toppen[0]!.id : forst && toppen.some((a) => a.id === forst) ? forst : null;
  return (
    <div className="bedom-varje">
      <p className="bedom-varje-intro">
        <strong>Bedöm varje alternativ.</strong> Flera kan vara rimliga. Sätt ett värde på alla, från{" "}
        <em>skulle inte göra det</em> till <em>bästa draget</em>. Bedömningen gäller hur du ordnar dem, och
        berättelsen går vidare med det du satte högst.
      </p>
      <ol className="bedom-varje-lista">
        {alternativ.map((a, i) => (
          <li key={a.id} className={betyg[a.id] ? "satt" : undefined}>
            <fieldset>
              <legend>
                <span className="alt-bokstav" aria-hidden="true">
                  {"ABCDEFGHIJ"[i]}
                </span>
                <span>
                  <span className="choice-label">{a.label}</span>
                  {a.detail && <span className="choice-detail">{a.detail}</span>}
                </span>
              </legend>
              <div className="skala" role="radiogroup" aria-label={`Värde för ${a.label}`}>
                {SKALA.map(([v, text]) => (
                  <label
                    key={v}
                    className={betyg[a.id] === v ? "skala-steg vald" : "skala-steg"}
                    title={text}
                  >
                    <input
                      type="radio"
                      name={`betyg-${a.id}`}
                      value={v}
                      checked={betyg[a.id] === v}
                      onChange={() => setBetyg({ ...betyg, [a.id]: v })}
                    />
                    <span className="skala-siffra">{v}</span>
                    <span className="skala-text">{text}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </li>
        ))}
      </ol>
      {klara && toppen.length > 1 && (
        <fieldset className="bedom-varje-forst">
          <legend>Flera fick högst värde. Vilket gör du?</legend>
          {toppen.map((a) => (
            <label key={a.id}>
              <input type="radio" name="forst" checked={forst === a.id} onChange={() => setForst(a.id)} />{" "}
              {a.label}
            </label>
          ))}
        </fieldset>
      )}
      <button
        className="btn primary"
        disabled={busy || !klara || !val}
        onClick={() => {
          if (val) onSend(val, betyg);
        }}
      >
        {klara ? "Lämna bedömningen och gör det" : `Sätt ett värde på alla ${alternativ.length}`}
      </button>
    </div>
  );
}

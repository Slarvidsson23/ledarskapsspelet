import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { course } from "@ledarskapsspelet/content";
import { cloudBackend, localBackend, type Backend } from "./lib/backend.ts";
import { supabase } from "./lib/supabase.ts";
import { useGame } from "./lib/useGame.ts";
import { SceneView } from "./components/SceneView.tsx";
import { About, Profile, Retro, Sidebar } from "./components/Panels.tsx";
import { MinneVy } from "./components/Minne.tsx";
import { UtvecklingVy } from "./components/Utveckling.tsx";
import { Rating } from "./components/Rating.tsx";
import { EvidensBank, EvidensSida } from "./components/Evidens.tsx";
import { KursSida, Kurser } from "./components/Kurser.tsx";
import { Hem } from "./components/Hem.tsx";
import { Labb } from "./components/Labb.tsx";
import { PersonSida } from "./components/PersonSida.tsx";

type Tab =
  | "hem"
  | "labb"
  | "person"
  | "spela"
  | "aterblick"
  | "utveckling"
  | "profil"
  | "kurser"
  | "evidens"
  | "om"
  | "bedom"
  | "minne";

const TABS: Tab[] = [
  "hem",
  "labb",
  "spela",
  "aterblick",
  "utveckling",
  "profil",
  "kurser",
  "evidens",
  "om",
  "bedom",
];

/** Vyn står i adressens #, så att webbläsarens fram och tillbaka fungerar och ett minne går att länka till. */
function lasRoute(): { tab: Tab; seq?: number; post?: string; tom?: boolean } {
  const h = typeof location === "undefined" ? "" : location.hash.slice(1);
  const m = /^minne-(\d+)$/.exec(h);
  if (m) return { tab: "minne", seq: Number(m[1]) };
  const e = /^evidens-([A-Za-z0-9]+)$/.exec(h);
  if (e) return { tab: "evidens", post: e[1] };
  const k = /^kurs-([A-Za-z0-9]+)$/.exec(h);
  if (k) return { tab: "kurser", post: k[1] };
  const p = /^person-([a-z0-9_]+)$/.exec(h);
  if (p) return { tab: "person", post: p[1] };
  return { tab: (TABS as string[]).includes(h) ? (h as Tab) : "spela", tom: h === "" };
}

export function App({ backend: injected }: { backend?: Backend }) {
  const backend = useMemo(() => injected ?? (supabase ? cloudBackend(supabase) : localBackend()), [injected]);
  const { status, busy, start, dispatch, abandon, deleteAll, reload, sparfel, flyttad, glomFlytt } =
    useGame(backend);
  const [route, setRoute] = useState(lasRoute);
  // Den som kommer tillbaka till en påbörjad omgång utan en adress landar i hemvyn.
  const tab: Tab = route.tom && status.kind === "playing" && status.game.state.seq > 0 ? "hem" : route.tab;
  // Antal vybyten inne i appen. Tillbaka använder webbläsarens historik bara så långt, så att knappen aldrig
  // leder ut ur tjänsten.
  const inne = useRef(0);
  useEffect(() => {
    const on = () => {
      // Hopplänken (#main) ändrar inte vyn.
      if (location.hash === "#main") return;
      inne.current += 1;
      setRoute(lasRoute());
      if (!navigator.userAgent.includes("jsdom")) window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  const goto = useCallback((hash: string) => {
    if (location.hash === `#${hash}`) setRoute(lasRoute());
    else location.hash = hash;
  }, []);
  const setTab = (t: Tab) => goto(t);
  // När vyn byts (också med webbläsarens bakåtknapp) flyttas fokus till vyns rubrik, så att tangentbord och
  // skärmläsare hamnar i den nya vyn. Inte vid första visningen.
  const forsta = useRef(true);
  useEffect(() => {
    if (forsta.current) {
      forsta.current = false;
      return;
    }
    const h = document.querySelector<HTMLElement>("main h2, main h1");
    if (h) {
      h.setAttribute("tabindex", "-1");
      h.focus();
    }
  }, [route]);
  const playing = status.kind === "playing";

  const tabs: [Tab, string][] = [
    ["hem", "Hem"],
    ["spela", "Spela"],
    ["aterblick", "Återblick"],
    ["utveckling", "Utveckling"],
    ["profil", "Profil"],
    ["kurser", "Kurser"],
    ["evidens", "Evidens"],
    ["om", "Om spelet"],
  ];

  return (
    <div className="app">
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          // Flytta fokus till innehållet utan att ändra adressen, så att vyn bevaras vid omladdning.
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        Hoppa till innehållet
      </a>
      <header className="top">
        <div className="brand">
          <span className="kicker">Ledarskapslyftet</span>
          <span className="title">{course.title}</span>
        </div>
        {(playing || tab !== "spela") && (
          <nav aria-label="Vyer">
            {tab !== "spela" && (
              <button
                className="tab tillbaka"
                onClick={() => {
                  if (inne.current > 0) {
                    // Bakåt ger ett nytt vybyte; räkna bort både det och det vi går tillbaka från.
                    inne.current -= 2;
                    history.back();
                  } else goto("spela");
                }}
                aria-label="Tillbaka till föregående vy"
              >
                ← Tillbaka
              </button>
            )}
            {tabs
              .filter(([t]) => playing || t === "spela" || t === "om" || t === "kurser" || t === "evidens")
              .map(([t, l]) => (
                <button
                  key={t}
                  className={tab === t || (t === "aterblick" && tab === "minne") ? "tab on" : "tab"}
                  aria-current={tab === t}
                  onClick={() => setTab(t)}
                >
                  {l}
                </button>
              ))}
          </nav>
        )}
      </header>

      {sparfel && (
        <p className="banner varning" role="alert">
          Din omgång kunde inte sparas i webbläsaren, till exempel för att lagringen är avstängd eller full.
          Du kan spela vidare, men om du laddar om sidan försvinner det du gjort sedan förra sparningen.
        </p>
      )}
      {flyttad && playing && (
        <p className="banner" role="status">
          Innehållet har uppdaterats sedan du spelade senast. Din omgång fortsätter i den nya versionen, med
          samma val; bedömningen är räknad med det nya innehållet.{" "}
          <button className="btn link small" onClick={glomFlytt}>
            Stäng
          </button>
        </p>
      )}
      <main id="main" tabIndex={-1} className={playing && tab === "spela" ? "main with-side" : "main"}>
        {tab === "bedom" && supabase && <Rating client={supabase} />}
        {tab === "om" && <About mode={backend.kind} />}
        {tab === "person" && route.post && (
          <PersonSida
            id={route.post}
            game={status.kind === "playing" ? status.game : undefined}
            goto={goto}
          />
        )}
        {tab === "labb" && <Labb game={status.kind === "playing" ? status.game : undefined} goto={goto} />}
        {tab === "hem" && status.kind === "playing" && (
          <Hem game={status.game} goto={goto} dispatch={dispatch} />
        )}
        {tab === "evidens" &&
          (route.post ? <EvidensSida id={route.post} goto={goto} /> : <EvidensBank goto={goto} />)}
        {tab === "kurser" &&
          (route.post ? (
            <KursSida
              id={route.post}
              game={status.kind === "playing" ? status.game : undefined}
              goto={goto}
              dispatch={dispatch}
            />
          ) : (
            <Kurser
              game={status.kind === "playing" ? status.game : undefined}
              goto={goto}
              dispatch={dispatch}
            />
          ))}

        {tab !== "om" &&
          tab !== "bedom" &&
          tab !== "evidens" &&
          tab !== "kurser" &&
          tab !== "hem" &&
          tab !== "labb" &&
          tab !== "person" && (
            <>
              {status.kind === "loading" && <p className="center">Laddar …</p>}
              {status.kind === "error" && (
                <div className="panel">
                  <p role="alert">{status.message}</p>
                  <div className="row">
                    <button className="btn primary" onClick={() => reload()}>
                      Försök igen
                    </button>
                    <button
                      className="btn ghost"
                      onClick={() => {
                        if (confirm("Börja en ny omgång? Den du har nu går inte att fortsätta."))
                          void start();
                      }}
                    >
                      Börja en ny omgång
                    </button>
                  </div>
                </div>
              )}
              {status.kind === "outdated" && (
                <div className="panel">
                  <h2>Kapitlet har uppdaterats</h2>
                  <p>
                    Din omgång startades med en tidigare version av innehållet, och några av dina val finns
                    inte längre i den nya. Därför går den inte att flytta, och du behöver börja om. Det händer
                    bara när ett fall du spelat har skrivits om.
                  </p>
                  <button
                    className="btn primary"
                    onClick={() =>
                      abandon()
                        .then(() => start())
                        .then(() => goto("spela"))
                    }
                  >
                    Börja om
                  </button>
                </div>
              )}
              {status.kind === "none" && (
                <Start
                  onStart={(scene) => void start(scene).then(() => goto("spela"))}
                  busy={busy}
                  mode={backend.kind}
                />
              )}
              {status.kind === "playing" && tab === "spela" && (
                <>
                  <SceneView
                    game={status.game}
                    busy={busy}
                    dispatch={dispatch}
                    onRetro={() => setTab("aterblick")}
                    onProfile={() => setTab("profil")}
                  />
                  <Sidebar game={status.game} />
                </>
              )}
              {status.kind === "playing" && tab === "aterblick" && (
                <Retro game={status.game} dispatch={dispatch} goto={goto} />
              )}
              {status.kind === "playing" && tab === "minne" && route.seq !== undefined && (
                <MinneVy
                  game={status.game}
                  events={status.session.events}
                  seq={route.seq}
                  goto={goto}
                  dispatch={dispatch}
                />
              )}
              {status.kind === "playing" && tab === "utveckling" && (
                <UtvecklingVy game={status.game} goto={goto} />
              )}
              {status.kind === "playing" && tab === "profil" && (
                <>
                  <Profile game={status.game} dispatch={dispatch} goto={goto} />
                  <div className="panel quiet">
                    <h3>Omgången</h3>
                    <div className="row">
                      <Confirm
                        label="Börja om"
                        ask="Klicka igen för att börja om"
                        onConfirm={() => void abandon()}
                      />
                      <Confirm
                        label="Radera mina uppgifter"
                        ask="Klicka igen: allt raderas och går inte att ångra"
                        danger
                        onConfirm={() => void deleteAll()}
                      />
                    </div>
                  </div>
                </>
              )}
            </>
          )}
      </main>
      <footer className="foot">
        <span>
          {backend.kind === "lokal"
            ? "Lokalt läge: sparas bara i den här webbläsaren."
            : "Anonymt id. Data i EU."}
        </span>
        <span>Pilot · innehåll {course.version}</span>
      </footer>
    </div>
  );
}

/** Bekräftelse i sidan. window.confirm fungerar inte i alla inramningar. */
function Confirm({
  label,
  ask,
  danger,
  onConfirm,
}: {
  label: string;
  ask: string;
  danger?: boolean;
  onConfirm: () => void;
}) {
  const [armed, setArmed] = useState(false);
  return (
    <button
      className={danger ? "btn ghost danger" : "btn ghost"}
      onClick={() => (armed ? onConfirm() : setArmed(true))}
      onBlur={() => setArmed(false)}
      aria-live="polite"
    >
      {armed ? ask : label}
    </button>
  );
}

function Start({
  onStart,
  busy,
  mode,
}: {
  onStart: (scene?: string) => void;
  busy: boolean;
  mode: "lokal" | "moln";
}) {
  return (
    <section className="start" aria-labelledby="start-title">
      <div className="hero">
        <p className="kicker">Ledarskapslyftet</p>
        <h1 id="start-title">Ledarskap börjar med dina val.</h1>
        <p className="lead">
          Verklighetsnära dilemman med människor som minns vad du gjorde. Forskning om varför det spelar roll.
          Och en resa där du ser vad du visat och vad du vill utveckla.
        </p>
        <ul className="pelare">
          <li>
            <strong>Upplev</strong> En berättelse med kollegor som har egna mål, minnen och skäl.
          </li>
          <li>
            <strong>Förstå</strong> <a href="#evidens">Evidensbanken</a> visar forskningen bakom varje val,
            och hur starkt stödet är.
          </li>
          <li>
            <strong>Utvecklas</strong> Övningar, prov och diplom för det du visat, i{" "}
            <a href="#kurser">kurser</a> efter färdighet.
          </li>
        </ul>
      </div>
      <p className="kicker">Kapitel 1</p>
      <h2>Leveransen på fredag</h2>
      <p className="lead">
        Torsdag 14.35. En rapport ska till kunden klockan 15.00. Samira, som är ny, har sett något som inte
        stämmer. Lin äger beslutet. Erik har källdatan. Du samordnar leveransen, men du är inte chef.
      </p>
      <ul className="facts">
        <li>
          <strong>Ungefär 20 minuter.</strong> Kapitlet går från torsdag eftermiddag till måndag morgon. Det
          du lovar och hur du bemöter folk följer med.
        </li>
        <li>
          <strong>Övning, sedan prov.</strong> I övningen finns ledtrådar och omval. I proven ligger valen
          fast.
        </li>
        <li>
          <strong>Bedömningen gäller valet, inte utfallet.</strong> Den utgår från vad du visste när du valde.
          Där din väg inte gav underlag står det så, och du får en likvärdig uppgift.
        </li>
        <li>
          <strong>{mode === "lokal" ? "Sparas i webbläsaren." : "Anonymt."}</strong>{" "}
          {mode === "lokal"
            ? "Ingenting skickas någonstans."
            : "Du får ett anonymt id. Du kan radera dina uppgifter när som helst."}{" "}
          Skriv inga verkliga namn i fritextsvaren.
        </li>
      </ul>
      <div className="row">
        <button className="btn primary big" onClick={() => onStart()} disabled={busy}>
          Börja
        </button>
        {course.starts?.includes("D0.start") && (
          <button className="btn ghost big" onClick={() => onStart("D0.start")} disabled={busy}>
            Gör ett kort startprov först
          </button>
        )}
      </div>
      <p className="small">
        Startprovet tar ett par minuter och ger inga betyg. Det väljer hur tydliga signalerna ska vara i de
        första fallen.
      </p>
    </section>
  );
}

import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { course } from "@ledarskapsspelet/content";
import { cloudBackend, localBackend, type Backend } from "./lib/backend.ts";
import { supabase } from "./lib/supabase.ts";
import { useGame } from "./lib/useGame.ts";
import { SceneView } from "./components/SceneView.tsx";
import { About, Retro, Sidebar } from "./components/Panels.tsx";
import { MinneVy } from "./components/Minne.tsx";
import { Rating } from "./components/Rating.tsx";
import { KursSida, Kurser } from "./components/Kurser.tsx";
import { Hem } from "./components/Hem.tsx";
import { Labb } from "./components/Labb.tsx";
import { PersonSida } from "./components/PersonSida.tsx";

// Registret, evidensbanken och begreppen bär mycket text. De laddas först när de öppnas.
const EvidensBank = lazy(() => import("./components/Evidens.tsx").then((m) => ({ default: m.EvidensBank })));
const EvidensSida = lazy(() => import("./components/Evidens.tsx").then((m) => ({ default: m.EvidensSida })));
const Register = lazy(() => import("./components/Register.tsx").then((m) => ({ default: m.Register })));
const BegreppBank = lazy(() => import("./components/Begrepp.tsx").then((m) => ({ default: m.BegreppBank })));
const BegreppSida = lazy(() => import("./components/Begrepp.tsx").then((m) => ({ default: m.BegreppSida })));
import { AllaVal, ResanHuvud, ResanOversikt } from "./components/Resan.tsx";
import { ExLibris } from "./components/ExLibris.tsx";
import { Losblad } from "./components/Losblad.tsx";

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
  | "minne"
  | "register"
  | "losblad"
  | "allaval"
  | "begrepp";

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
  "register",
  "losblad",
  "allaval",
  "begrepp",
];

/** De fyra rummen i menyn. Varje vy hör till ett rum, så att menyn visar var man är. */
type Rum = "las" | "losblad" | "resan" | "register";
const RUM: { id: Rum; namn: string; tabs: Tab[]; ikon: string }[] = [
  {
    id: "las",
    namn: "Läs",
    tabs: ["hem", "spela", "person"],
    ikon: "M3 5 C6 4 9 4 11 6 C13 4 16 4 19 5 L19 18 C16 17 13 17 11 19 C9 17 6 17 3 18 Z M11 6 L11 19",
  },
  {
    id: "losblad",
    namn: "Lösblad",
    tabs: ["losblad"],
    ikon: "M6 3 L15 3 L18 6 L18 19 L6 19 Z M15 3 L15 6 L18 6",
  },
  {
    id: "resan",
    namn: "Resan",
    tabs: ["utveckling", "aterblick", "allaval", "minne", "labb"],
    ikon: "M4 17 L9 11 L12 14 L18 6",
  },
  {
    id: "register",
    namn: "Register",
    tabs: ["register", "evidens", "kurser", "om", "begrepp"],
    ikon: "M5 4 L17 4 L17 18 L5 18 Z M8 8 L14 8 M8 11 L14 11 M8 14 L12 14",
  },
];

/** Vyer som man når inifrån ett rum. Där visas Tillbaka. */
const DJUPA: Tab[] = ["person", "minne", "labb", "om", "kurser", "evidens", "begrepp"];

/** Vyn står i adressens #, så att webbläsarens fram och tillbaka fungerar och ett minne går att länka till. */
function lasRoute(): { tab: Tab; seq?: number; post?: string; tom?: boolean } {
  const h = typeof location === "undefined" ? "" : location.hash.slice(1);
  const m = /^minne-(\d+)$/.exec(h);
  if (m) return { tab: "minne", seq: Number(m[1]) };
  const e = /^evidens-([A-Za-z0-9]+)$/.exec(h);
  if (e) return { tab: "evidens", post: e[1] };
  const k = /^kurs-([A-Za-z0-9]+)$/.exec(h);
  if (k) return { tab: "kurser", post: k[1] };
  const b = /^begrepp-([a-z0-9-]+)$/.exec(h);
  if (b) return { tab: "begrepp", post: b[1] };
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
  const rum = RUM.find((r) => r.tabs.includes(tab))?.id;
  const djup = DJUPA.includes(tab);
  const tillbaka = () => {
    if (inne.current > 0) {
      // Bakåt ger ett nytt vybyte; räkna bort både det och det vi går tillbaka från.
      inne.current -= 2;
      history.back();
    } else goto(playing ? "hem" : "register");
  };

  return (
    <div className={playing && tab === "spela" ? "app i-scen" : "app"}>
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
        <a className="brand" href={playing ? "#hem" : "#spela"}>
          Ledarskapslyftet
        </a>
        <nav className="rum-nav" aria-label="Huvudmeny">
          {RUM.map((r) => {
            const href = r.id === "las" ? (playing ? "hem" : "spela") : r.tabs[0]!;
            return (
              <a key={r.id} href={`#${href}`} aria-current={rum === r.id ? "page" : undefined}>
                <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
                  <path d={r.ikon} />
                </svg>
                <span>{r.namn}</span>
              </a>
            );
          })}
        </nav>
        <a className="sok-lank" href="#register">
          <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="9" cy="9" r="6" />
            <path d="M14 14 L18 18" />
          </svg>
          Sök i registret
        </a>
        <a
          className="exlibris-knapp"
          href="#profil"
          aria-label="Ex libris, din profil"
          aria-current={tab === "profil" ? "page" : undefined}
        >
          DU
        </a>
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
      <main id="main" tabIndex={-1} className={playing && tab === "spela" ? "main i-boken" : "main"}>
        {djup && (
          <button className="tillbaka" onClick={tillbaka} aria-label="Tillbaka till föregående vy">
            ‹ Tillbaka
          </button>
        )}
        {tab === "bedom" && supabase && <Rating client={supabase} />}
        <Suspense fallback={<p className="center">Laddar …</p>}>
          {tab === "register" && <Register />}
          {tab === "begrepp" && (route.post ? <BegreppSida id={route.post} goto={goto} /> : <BegreppBank />)}
          {tab === "evidens" &&
            (route.post ? <EvidensSida id={route.post} goto={goto} /> : <EvidensBank goto={goto} />)}
        </Suspense>
        {tab === "losblad" && (
          <Losblad
            game={status.kind === "playing" ? status.game : undefined}
            goto={goto}
            dispatch={dispatch}
          />
        )}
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
          tab !== "person" &&
          tab !== "register" &&
          tab !== "losblad" &&
          tab !== "begrepp" && (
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
                    onResan={() => setTab("utveckling")}
                    marginal={<Sidebar game={status.game} />}
                  />
                </>
              )}
              {status.kind === "playing" && tab === "aterblick" && (
                <section className="rum resan">
                  <ResanHuvud aktiv="aterblick" />
                  <Retro game={status.game} dispatch={dispatch} goto={goto} />
                </section>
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
                <ResanOversikt game={status.game} goto={goto} dispatch={dispatch} />
              )}
              {status.kind === "playing" && tab === "allaval" && <AllaVal game={status.game} goto={goto} />}
              {status.kind === "playing" && tab === "profil" && (
                <ExLibris
                  game={status.game}
                  dispatch={dispatch}
                  goto={goto}
                  omgangen={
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
                  }
                />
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

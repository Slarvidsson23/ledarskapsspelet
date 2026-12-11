import { Fall, Ikon } from "./components/Design.tsx";
import { arenaNamn, vagIn, Verksamheter, VerksamhetSida, VerksamhetVal } from "./components/Verksamheter.tsx";
import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { course } from "@ledarskapsspelet/content";
import type { Game } from "@ledarskapsspelet/engine";
import { cloudBackend, localBackend, type Backend } from "./lib/backend.ts";
import { supabase } from "./lib/supabase.ts";
import { useGame } from "./lib/useGame.ts";
import { lokaltKonto, molnKonto, useKonto, type Konto } from "./lib/konto.ts";
import { Manus } from "./components/Manus.tsx";
import { GruppPass, GruppStart } from "./components/Klassrum.tsx";
import { GruppKort } from "./components/Gemenskap.tsx";
import { Startprov } from "./components/Startprov.tsx";
import { klickMal, skapaSparare, skarmklass } from "./lib/spar.ts";
import { lasTema } from "./lib/tema.ts";
import { KontoKort, SamtyckeFraga } from "./components/Konto.tsx";
import { PoangKort } from "./components/Poang.tsx";
import { MedaljPopup } from "./components/MedaljPopup.tsx";
import { DiplomSida, DiplomenSida, MedaljSida, MedaljerSida } from "./components/Utmarkelser.tsx";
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
const Admin = lazy(() => import("./components/Admin.tsx").then((m) => ({ default: m.Admin })));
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
  | "begrepp"
  | "medaljer"
  | "diplom"
  | "verksamheter"
  | "grupp"
  | "startprov"
  | "manus"
  | "admin";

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
  "medaljer",
  "diplom",
  "verksamheter",
  "grupp",
  "startprov",
  "manus",
  "admin",
];

/** De fyra rummen i menyn. Varje vy hör till ett rum, så att menyn visar var man är. */
type Rum = "las" | "losblad" | "resan" | "register";
const RUM: { id: Rum; namn: string; tabs: Tab[]; ikon: string }[] = [
  {
    id: "las",
    namn: "Läs",
    tabs: ["hem", "spela", "person", "grupp", "startprov"],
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
    tabs: ["utveckling", "aterblick", "allaval", "minne", "labb", "medaljer", "diplom"],
    ikon: "M4 17 L9 11 L12 14 L18 6",
  },
  {
    id: "register",
    namn: "Register",
    tabs: ["register", "evidens", "kurser", "om", "begrepp", "verksamheter", "manus"],
    ikon: "M5 4 L17 4 L17 18 L5 18 Z M8 8 L14 8 M8 11 L14 11 M8 14 L12 14",
  },
];

/** Vyer som man når inifrån ett rum. Där visas Tillbaka. */
const DJUPA: Tab[] = [
  "person",
  "minne",
  "labb",
  "om",
  "kurser",
  "evidens",
  "begrepp",
  "medaljer",
  "diplom",
  "verksamheter",
];

/** Vyn står i adressens #, så att webbläsarens fram och tillbaka fungerar och ett minne går att länka till. */
function safeDecode(x: string): string {
  try {
    return decodeURIComponent(x);
  } catch {
    return x;
  }
}

function lasRoute(): { tab: Tab; seq?: number; post?: string; tom?: boolean; filter?: string } {
  const h = typeof location === "undefined" ? "" : location.hash.slice(1);
  const m = /^minne-(\d+)$/.exec(h);
  if (m) return { tab: "minne", seq: Number(m[1]) };
  const e = /^evidens-([A-Za-z0-9]+)$/.exec(h);
  if (e) return { tab: "evidens", post: e[1] };
  const k = /^kurs-([A-Za-z0-9]+)$/.exec(h);
  if (k) return { tab: "kurser", post: k[1] };
  const b = /^begrepp-([a-z0-9-]+)$/.exec(h);
  if (b) return { tab: "begrepp", post: b[1] };
  const rf = /^register-(slag|arena|typ|fardighet|omrade|klass|kategori)-(.+)$/.exec(h);
  if (rf) return { tab: "register", post: `${rf[1]}:${safeDecode(rf[2]!)}` };
  const kf = /^kurser-(fardighet|arena|typ|roll)-(.+)$/.exec(h);
  if (kf) return { tab: "kurser", filter: `${kf[1]}:${safeDecode(kf[2]!)}` };
  const md = /^medalj-([a-z0-9_]+)$/.exec(h);
  if (md) return { tab: "medaljer", post: md[1] };
  const dp = /^diplom-([A-Za-z0-9-]+)$/.exec(h);
  if (dp) return { tab: "diplom", post: dp[1] };
  const vh = /^verksamhet-([a-z]+)$/.exec(h);
  if (vh) return { tab: "verksamheter", post: vh[1] };
  const ms = /^manus-(.+)$/.exec(h);
  if (ms) return { tab: "manus", post: ms[1] };
  const gr = /^grupp-([A-Za-z0-9]{6})$/.exec(h);
  if (gr) return { tab: "grupp", post: gr[1]!.toUpperCase() };
  const p = /^person-([a-z0-9_]+)$/.exec(h);
  if (p) return { tab: "person", post: p[1] };
  return { tab: (TABS as string[]).includes(h) ? (h as Tab) : "spela", tom: h === "" };
}

export function App({ backend: injected, konto: injKonto }: { backend?: Backend; konto?: Konto }) {
  const backend = useMemo(() => injected ?? (supabase ? cloudBackend(supabase) : localBackend()), [injected]);
  const konto = useMemo(
    () => injKonto ?? (injected ? lokaltKonto : supabase ? molnKonto(supabase) : lokaltKonto),
    [injKonto, injected],
  );
  const { status, busy, start, dispatch, abandon, deleteAll, reload, sparfel, flyttad, glomFlytt } =
    useGame(backend);
  const { lage, uppdatera, sattProfil } = useKonto(konto);
  const [route, setRoute] = useState(lasRoute);

  // Byts inloggningen (inloggning, utloggning, länken i mejlet) läses omgången och kontot in på nytt.
  useEffect(
    () =>
      konto.vidByte(() => {
        reload();
        uppdatera();
      }),
    [konto, reload, uppdatera],
  );

  // Gruppkoden i en inbjudningslänk (?grupp=KOD) och koden från inloggningslänken (?code=…) tas bort ur
  // adressen när de är använda.
  const [gruppBesked, setGruppBesked] = useState<string | null>(null);
  const gruppKod = useRef<string | null>(
    typeof location === "undefined" ? null : new URLSearchParams(location.search).get("grupp"),
  );
  useEffect(() => {
    if (lage.kind !== "moln") return;
    const q = new URLSearchParams(location.search);
    const kod = gruppKod.current;
    if (kod) {
      gruppKod.current = null;
      konto
        .sparaProfil({ gruppkod: kod })
        .then((p) => {
          sattProfil(p);
          setGruppBesked(`Du är med i testgruppen ${p.grupp?.namn ?? kod}.`);
        })
        .catch((e: unknown) => setGruppBesked(e instanceof Error ? e.message : String(e)));
    }
    if (q.has("grupp") || q.has("code"))
      history.replaceState(null, "", `${location.pathname}${location.hash}`);
  }, [lage.kind, konto, sattProfil]);

  // Användningsspåret, bara med samtycke.
  const sparare = useMemo(() => skapaSparare((sid, rader) => konto.skickaSpar(sid, rader)), [konto]);
  const samtycke = lage.kind === "moln" && lage.profil?.samtycke === true;
  const scenRef = useRef<string | null>(null);
  useEffect(() => {
    sparare.satt(samtycke);
    if (!samtycke) return;
    sparare.logga("session", skarmklass(window.innerWidth));
    sparare.logga("tema", lasTema());
    const klick = (e: MouseEvent) => {
      const mal = klickMal(e.target as Element | null);
      if (mal) sparare.logga("klick", mal, scenRef.current);
    };
    const oppna = (e: Event) => {
      const d = e.target as HTMLDetailsElement;
      if (d.tagName !== "DETAILS" || !d.open) return;
      const mal = d.getAttribute("data-spar") ?? `detalj:${d.querySelector("summary")?.textContent ?? ""}`;
      sparare.logga("oppna", mal, scenRef.current);
    };
    const fel = (e: ErrorEvent) => sparare.logga("fel", e.message || "okänt fel", scenRef.current);
    const avvisat = (e: PromiseRejectionEvent) =>
      sparare.logga("fel", e.reason instanceof Error ? e.reason.message : String(e.reason), scenRef.current);
    const dold = () => {
      if (document.visibilityState === "hidden") sparare.tomma();
    };
    document.addEventListener("click", klick, true);
    document.addEventListener("toggle", oppna, true);
    window.addEventListener("error", fel);
    window.addEventListener("unhandledrejection", avvisat);
    document.addEventListener("visibilitychange", dold);
    window.addEventListener("pagehide", sparare.tomma);
    return () => {
      sparare.tomma();
      document.removeEventListener("click", klick, true);
      document.removeEventListener("toggle", oppna, true);
      window.removeEventListener("error", fel);
      window.removeEventListener("unhandledrejection", avvisat);
      document.removeEventListener("visibilitychange", dold);
      window.removeEventListener("pagehide", sparare.tomma);
    };
  }, [samtycke, sparare]);
  // Den som kommer tillbaka till en påbörjad omgång utan en adress landar i hemvyn.
  const tab: Tab = route.tom && status.kind === "playing" && status.game.state.seq > 0 ? "hem" : route.tab;
  useEffect(() => {
    sparare.logga("vy", tab);
    if (route.post) sparare.logga("oppna", `${tab}:${route.post}`);
  }, [sparare, tab, route.post, samtycke]);
  const aktuellScen = status.kind === "playing" ? status.game.state.scene : null;
  useEffect(() => {
    scenRef.current = aktuellScen;
    if (aktuellScen) sparare.logga("scen", null, aktuellScen);
  }, [sparare, aktuellScen, samtycke]);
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
      {lage.kind === "moln" && lage.profil && lage.profil.samtycke === null && tab !== "admin" && (
        <SamtyckeFraga konto={konto} sattProfil={sattProfil} />
      )}
      {gruppBesked && (
        <p className="banner" role="status">
          {gruppBesked}{" "}
          <button className="btn link small" onClick={() => setGruppBesked(null)}>
            Stäng
          </button>
        </p>
      )}
      <MedaljPopup game={status.kind === "playing" ? status.game : undefined} />
      <main id="main" tabIndex={-1} className={playing && tab === "spela" ? "main i-boken" : "main"}>
        {djup && (
          <button className="tillbaka" onClick={tillbaka} aria-label="Tillbaka till föregående vy">
            ‹ Tillbaka
          </button>
        )}
        {status.kind === "playing" && !["spela", "hem", "grupp", "admin", "bedom"].includes(tab) && (
          <FortsattRad game={status.game} goto={goto} />
        )}
        {tab === "bedom" && supabase && <Rating client={supabase} />}
        <Suspense fallback={<p className="center">Laddar …</p>}>
          {tab === "register" && (
            <Register
              key={route.post ?? ""}
              start={route.post}
              game={status.kind === "playing" ? status.game : undefined}
              goto={goto}
              dispatch={dispatch}
            />
          )}
          {tab === "admin" && <Admin konto={konto} lage={lage} />}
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
        {tab === "startprov" && (
          <Startprov
            busy={busy}
            harOmgang={status.kind === "playing"}
            onStart={(scene, verksamhet, diagnos) =>
              void start(scene, verksamhet, diagnos).then(() => goto("spela"))
            }
          />
        )}
        {tab === "manus" && <Manus post={route.post} goto={goto} />}
        {tab === "grupp" &&
          (route.post ? (
            <GruppPass key={route.post} konto={konto} kod={route.post} />
          ) : (
            <GruppStart konto={konto} goto={goto} />
          ))}
        {tab === "medaljer" &&
          (route.post ? (
            <MedaljSida id={route.post} game={status.kind === "playing" ? status.game : undefined} />
          ) : (
            <MedaljerSida game={status.kind === "playing" ? status.game : undefined} />
          ))}
        {tab === "diplom" &&
          (route.post ? (
            <DiplomSida id={route.post} game={status.kind === "playing" ? status.game : undefined} />
          ) : (
            <DiplomenSida game={status.kind === "playing" ? status.game : undefined} />
          ))}
        {tab === "verksamheter" &&
          (route.post ? (
            <VerksamhetSida
              arena={route.post}
              game={status.kind === "playing" ? status.game : undefined}
              dispatch={status.kind === "playing" ? dispatch : undefined}
            />
          ) : (
            <Verksamheter game={status.kind === "playing" ? status.game : undefined} />
          ))}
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
              key={route.filter ?? ""}
              start={route.filter}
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
          tab !== "admin" &&
          tab !== "begrepp" &&
          tab !== "medaljer" &&
          tab !== "verksamheter" &&
          tab !== "grupp" &&
          tab !== "startprov" &&
          tab !== "manus" &&
          tab !== "diplom" && (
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
              {status.kind === "none" && tab === "profil" && (
                <ExLibris
                  dispatch={dispatch}
                  goto={goto}
                  konto={
                    <KontoKort konto={konto} lage={lage} uppdatera={uppdatera} sattProfil={sattProfil} />
                  }
                />
              )}
              {status.kind === "none" && tab !== "profil" && (
                <Start
                  onStart={(scene, verksamhet) => void start(scene, verksamhet).then(() => goto("spela"))}
                  busy={busy}
                  mode={backend.kind}
                  inloggning={lage.kind === "moln" && lage.anonym}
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
                  <Retro game={status.game} dispatch={dispatch} goto={goto} konto={konto} />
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
                  konto={
                    <>
                      <PoangKort game={status.game} konto={konto} lage={lage} sattProfil={sattProfil} />
                      <GruppKort konto={konto} lage={lage} uppdatera={uppdatera} />
                      <KontoKort konto={konto} lage={lage} uppdatera={uppdatera} sattProfil={sattProfil} />
                    </>
                  }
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
            : lage.kind === "moln" && !lage.anonym
              ? "Inloggad. Data i EU."
              : "Gäst med anonymt id. Data i EU."}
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
  inloggning,
}: {
  onStart: (scene?: string, verksamhet?: string) => void;
  busy: boolean;
  mode: "lokal" | "moln";
  inloggning?: boolean;
}) {
  const [verksamhet, setVerksamhet] = useState<string | null>(null);
  return (
    <section className="start" aria-labelledby="start-title">
      <div className="hero">
        <h1 id="start-title">Ledarskap börjar med dina val.</h1>
        <p className="lead">
          Verklighetsnära dilemman med människor som minns vad du gjorde. Forskning om varför det spelar roll.
          Och en resa där du ser vad du visat och vad du vill utveckla.
        </p>
      </div>
      <div className="start-val" role="group" aria-labelledby="start-val-titel">
        <h2 id="start-val-titel">Var leder du?</h2>
        <p>
          Välj din verksamhet, så börjar du där och får fall därifrån först.{" "}
          <a href="#verksamheter">Om verksamheterna</a>
        </p>
        <VerksamhetVal valt={verksamhet ?? undefined} onVal={setVerksamhet} disabled={busy} />
        {verksamhet && vagIn(verksamhet) && (
          <p className="small">
            Du börjar med <strong>{vagIn(verksamhet)!.titel}</strong>, en övning på nivå 1. Kapitel 1, som
            utspelar sig på ett företag, finns kvar vid knutpunkten.
          </p>
        )}
        <div className="row">
          {verksamhet && vagIn(verksamhet) ? (
            <>
              <button
                className="btn primary big"
                onClick={() => onStart(vagIn(verksamhet)!.scene, verksamhet)}
                disabled={busy}
              >
                Börja i {arenaNamn(verksamhet).toLowerCase()}
              </button>
              <button
                className="btn ghost big"
                onClick={() => onStart(undefined, verksamhet)}
                disabled={busy}
              >
                Börja med kapitlet
              </button>
            </>
          ) : (
            <button
              className="btn primary big"
              onClick={() => onStart(undefined, verksamhet ?? undefined)}
              disabled={busy}
            >
              Börja
            </button>
          )}
          <a className="btn ghost big" href="#startprov">
            Gör startprovet först
          </a>
        </div>
        <p className="small">
          Startprovet tar tre minuter och ger inga betyg. Du säger vilka lägen du känner igen, fördelar poäng
          mellan alternativ och ser hur de bedöms. Sedan får du din startpunkt och tre fall som passar dig.
        </p>
        <p className="small start-grupp">
          <Ikon namn="relationer" storlek={16} /> Ska ni vara flera? <a href="#grupp">Spela i grupp</a>, med
          en skärm i klassrummet och röstning i mobilen.
        </p>
        {inloggning && (
          <p className="small">
            Har du sparat din profil förut? <a href="#profil">Logga in</a> för att fortsätta där du var.
          </p>
        )}
      </div>
      <ul className="pelare">
        <li>
          <Ikon namn="kapitel" storlek={22} />
          <strong>Upplev</strong> En berättelse med kollegor som har egna mål, minnen och skäl.
        </li>
        <li>
          <Ikon namn="lar" storlek={22} />
          <strong>Förstå</strong> <a href="#evidens">Evidensbanken</a> visar forskningen bakom varje val, och
          hur starkt stödet är.
        </li>
        <li>
          <Ikon namn="karta" storlek={22} />
          <strong>Utvecklas</strong> Fyra steg, sexton nivåer och diplom för det du visat. Se allt i{" "}
          <a href="#kurser">kurserna</a>.
        </li>
      </ul>
      <Fall rubrik="Kapitel 1: Leveransen på fredag" ikon="kapitel">
        <p>
          Torsdag 14.35. En rapport ska till kunden klockan 15.00. Samira, som är ny, har sett något som inte
          stämmer. Lin äger beslutet. Erik har källdatan. Du samordnar leveransen, men du är inte chef.
        </p>
        <p className="small">
          Ungefär 20 minuter. Kapitlet går från torsdag eftermiddag till måndag morgon. Det du lovar och hur
          du bemöter folk följer med.
        </p>
      </Fall>
      <Fall rubrik="Så fungerar spelet" ikon="info">
        <ul className="facts">
          <li>
            <strong>Övning, sedan prov.</strong> I övningen finns ledtrådar och omval. I proven ligger valen
            fast.
          </li>
          <li>
            <strong>Bedömningen gäller valet, inte utfallet.</strong> Den utgår från vad du visste när du
            valde. Där din väg inte gav underlag står det så, och du får en likvärdig uppgift.
          </li>
          <li>
            <strong>{mode === "lokal" ? "Sparas i webbläsaren." : "Anonymt."}</strong>{" "}
            {mode === "lokal"
              ? "Ingenting skickas någonstans."
              : "Du spelar som gäst med ett anonymt id, och kan spara profilen med e-post. Du kan radera dina uppgifter när som helst."}{" "}
            Skriv inga verkliga namn i fritextsvaren.
          </li>
        </ul>
      </Fall>
    </section>
  );
}

/** Var spelaren är i berättelsen, på varje sida utanför boken: ett klick tillbaka till beslutet som väntar. */
function FortsattRad({ game, goto }: { game: Game; goto: (hash: string) => void }) {
  const s = game.state;
  const sc = course.scenes[s.scene];
  if (!sc || s.finished) return null;
  const pausad = sc.knot ? (s.pausade ?? [])[(s.pausade ?? []).length - 1] : undefined;
  const scen = pausad ? course.scenes[pausad.scene] : sc.knot ? undefined : sc;
  if (!scen) return null;
  const fall = course.cases?.[scen.case]?.title ?? scen.case;
  return (
    <p className="fortsatt-rad" role="note">
      <Ikon namn="kapitel" storlek={16} />
      <span>
        {pausad ? "Pausat: " : "Du läser "}
        <strong>{fall}</strong>,{" "}
        {scen.title.toLowerCase().startsWith(fall.toLowerCase()) ? "" : `${scen.title}, `}
        {course.clockLabel(pausad ? pausad.clock : s.clock)}.
      </span>
      <button className="btn small" onClick={() => goto("spela")}>
        {pausad ? `Fortsätt vid ${scen.title}` : "Fortsätt läsa"}
      </button>
    </p>
  );
}

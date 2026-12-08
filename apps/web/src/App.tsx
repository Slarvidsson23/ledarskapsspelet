import { useMemo, useState } from "react";
import { course } from "@ledarskapsspelet/content";
import { cloudBackend, localBackend, type Backend } from "./lib/backend.ts";
import { supabase } from "./lib/supabase.ts";
import { useGame } from "./lib/useGame.ts";
import { SceneView } from "./components/SceneView.tsx";
import { About, Profile, Retro, Sidebar } from "./components/Panels.tsx";
import { Rating } from "./components/Rating.tsx";

type Tab = "spela" | "aterblick" | "profil" | "om" | "bedom";

export function App({ backend: injected }: { backend?: Backend }) {
  const backend = useMemo(() => injected ?? (supabase ? cloudBackend(supabase) : localBackend()), [injected]);
  const { status, busy, start, dispatch, abandon, deleteAll } = useGame(backend);
  const [tab, setTab] = useState<Tab>(() =>
    typeof location !== "undefined" && location.hash === "#bedom" ? "bedom" : "spela",
  );
  const playing = status.kind === "playing";

  const tabs: [Tab, string][] = [
    ["spela", "Spela"],
    ["aterblick", "Återblick"],
    ["profil", "Profil"],
    ["om", "Om spelet"],
  ];

  return (
    <div className="app">
      <a className="skip" href="#main">
        Hoppa till innehållet
      </a>
      <header className="top">
        <div className="brand">
          <span className="kicker">Vardagsledarskap</span>
          <span className="title">{course.title}</span>
        </div>
        {(playing || tab !== "spela") && (
          <nav aria-label="Vyer">
            {tabs
              .filter(([t]) => playing || t === "spela" || t === "om")
              .map(([t, l]) => (
                <button
                  key={t}
                  className={tab === t ? "tab on" : "tab"}
                  aria-current={tab === t}
                  onClick={() => setTab(t)}
                >
                  {l}
                </button>
              ))}
          </nav>
        )}
      </header>

      <main id="main" className={playing && tab === "spela" ? "main with-side" : "main"}>
        {tab === "bedom" && supabase && <Rating client={supabase} />}
        {tab === "om" && <About mode={backend.kind} />}

        {tab !== "om" && tab !== "bedom" && (
          <>
            {status.kind === "loading" && <p className="center">Laddar …</p>}
            {status.kind === "error" && (
              <div className="panel">
                <p role="alert">{status.message}</p>
                <button className="btn primary" onClick={start}>
                  Försök igen
                </button>
              </div>
            )}
            {status.kind === "outdated" && (
              <div className="panel">
                <h2>Kapitlet har uppdaterats</h2>
                <p>
                  Din omgång startades med en tidigare version av innehållet. För att bedömningen ska gå att
                  återge fortsätter den inte i den nya versionen.
                </p>
                <button className="btn primary" onClick={() => abandon().then(start)}>
                  Börja om
                </button>
              </div>
            )}
            {status.kind === "none" && <Start onStart={start} busy={busy} mode={backend.kind} />}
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
              <Retro game={status.game} dispatch={dispatch} />
            )}
            {status.kind === "playing" && tab === "profil" && (
              <>
                <Profile game={status.game} />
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

function Start({ onStart, busy, mode }: { onStart: () => void; busy: boolean; mode: "lokal" | "moln" }) {
  return (
    <section className="start" aria-labelledby="start-title">
      <p className="kicker">Kapitel 1</p>
      <h1 id="start-title">Leveransen på fredag</h1>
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
      <button className="btn primary big" onClick={onStart} disabled={busy}>
        Börja
      </button>
    </section>
  );
}

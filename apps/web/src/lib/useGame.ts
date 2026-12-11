import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  EngineError,
  replay,
  step,
  type DiagnosSvar,
  type EventInput,
  type Game,
  type GameEvent,
} from "@ledarskapsspelet/engine";
import { CONTENT_VERSION, course } from "@ledarskapsspelet/content";
import { BackendError, SPARAT, SPARFEL, type Backend, type Session } from "./backend.ts";

export type GameStatus =
  | { kind: "loading" }
  | { kind: "none" }
  | { kind: "playing"; session: Session; game: Game }
  | { kind: "outdated"; session: Session }
  | { kind: "error"; message: string };

export function useGame(backend: Backend) {
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const busyRef = useRef(false);

  const [laddning, setLaddning] = useState(0);
  const [sparfel, setSparfel] = useState(false);
  const [flyttad, setFlyttad] = useState<string | null>(null);
  const [flyttFel, setFlyttFel] = useState(false);

  useEffect(() => {
    let active = true;
    backend
      .resume()
      .then((s) => active && setSession(s))
      .catch((e: unknown) => active && setError(e instanceof Error ? e.message : String(e)));
    return () => {
      active = false;
    };
  }, [backend, laddning]);

  useEffect(() => {
    const fel = () => setSparfel(true);
    const ok = () => setSparfel(false);
    window.addEventListener(SPARFEL, fel);
    window.addEventListener(SPARAT, ok);
    return () => {
      window.removeEventListener(SPARFEL, fel);
      window.removeEventListener(SPARAT, ok);
    };
  }, []);

  // Omgången räknas fram ur händelseloggen. Med en ny innehållsversion prövas loggen mot det nya innehållet:
  // går den att spela om fortsätter omgången där. Ett fel i samma version är något annat än en ny version.
  const omspelad = useMemo<{ game: Game | null; fel: string | null }>(() => {
    if (!session) return { game: null, fel: null };
    try {
      return { game: replay(course, session.events), fel: null };
    } catch (e) {
      return { game: null, fel: e instanceof Error ? e.message : String(e) };
    }
  }, [session]);

  // Flytta omgången till den nya versionen, en gång, när loggen gick att spela om.
  const flyttar = useRef<string | null>(null);
  useEffect(() => {
    if (!session || session.version === CONTENT_VERSION || !omspelad.game) return;
    if (flyttar.current === session.id) return;
    flyttar.current = session.id;
    const fran = session.version;
    backend
      .migrate(session)
      .then((s) => {
        setSession(s);
        setFlyttad(fran);
      })
      .catch(() => {
        // Servern kunde inte flytta omgången. Då gäller den gamla vägen: börja om.
        setFlyttFel(true);
      });
  }, [backend, session, omspelad.game]);

  const game = session && session.version === CONTENT_VERSION ? omspelad.game : null;
  const status: GameStatus = error
    ? { kind: "error", message: error }
    : session === undefined
      ? { kind: "loading" }
      : session === null
        ? { kind: "none" }
        : session.version === CONTENT_VERSION && omspelad.fel
          ? {
              kind: "error",
              message:
                "Din omgång gick inte att läsa in. Det beror inte på en ny version av innehållet. Försök igen, eller börja om om felet står kvar.",
            }
          : session.version !== CONTENT_VERSION && omspelad.game && !flyttFel
            ? { kind: "loading" }
            : !game
              ? { kind: "outdated", session }
              : { kind: "playing", session, game };

  /** Läser in den befintliga omgången igen, utan att starta en ny. */
  const reload = useCallback(() => {
    setError(null);
    setSession(undefined);
    setLaddning((n) => n + 1);
  }, []);

  /**
   * Startar en ny omgång. Med en startscen (t.ex. startprovet) blir valet av den den första händelsen. Med en
   * verksamhet följer valet av den direkt efter, så att förslagen tar fall därifrån först.
   */
  const start = useCallback(
    async (scene?: string, verksamhet?: string, diagnos?: DiagnosSvar) => {
      setError(null);
      setBusy(true);
      try {
        let s = await backend.start();
        if (scene)
          s = {
            ...s,
            events: await backend.send(s, { kind: "start", seq: 0, scene, ...(diagnos ? { diagnos } : {}) }),
          };
        if (verksamhet)
          s = {
            ...s,
            events: await backend.send(s, { kind: "verksamhet", seq: s.events.length, arena: verksamhet }),
          };
        setSession(s);
      } catch (e) {
        setError(e instanceof Error ? e.message : String(e));
      } finally {
        setBusy(false);
      }
    },
    [backend],
  );

  /** Prövar händelsen lokalt först, så att ett ogiltigt val aldrig skickas. Servern har sista ordet. */
  const dispatch = useCallback(
    async (ev: EventInput): Promise<string | null> => {
      if (!session || !game || busyRef.current) return null;
      const full = { ...ev, seq: game.state.seq } as GameEvent;
      try {
        step(course, game, full);
      } catch (e) {
        return e instanceof EngineError ? e.message : String(e);
      }
      busyRef.current = true;
      setBusy(true);
      try {
        const events = await backend.send(session, full);
        setSession({ ...session, events });
        return null;
      } catch (e) {
        if (e instanceof BackendError && (e.code === "CONFLICT" || e.code === "STALE")) {
          const fresh = await backend.resume();
          if (fresh) setSession(fresh);
          return "Omgången hade ändrats i ett annat fönster. Den är uppdaterad nu.";
        }
        return e instanceof Error ? e.message : String(e);
      } finally {
        busyRef.current = false;
        setBusy(false);
      }
    },
    [backend, game, session],
  );

  const abandon = useCallback(async () => {
    if (session) await backend.abandon(session);
    setSession(null);
  }, [backend, session]);

  const deleteAll = useCallback(async () => {
    await backend.deleteAll();
    setSession(null);
  }, [backend]);

  return {
    status,
    busy,
    start,
    dispatch,
    abandon,
    deleteAll,
    reload,
    sparfel,
    flyttad,
    glomFlytt: () => setFlyttad(null),
  };
}

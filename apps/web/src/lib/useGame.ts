import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  EngineError,
  replay,
  step,
  type EventInput,
  type Game,
  type GameEvent,
} from "@ledarskapsspelet/engine";
import { CONTENT_VERSION, course } from "@ledarskapsspelet/content";
import { BackendError, type Backend, type Session } from "./backend.ts";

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

  useEffect(() => {
    let active = true;
    backend
      .resume()
      .then((s) => active && setSession(s))
      .catch((e: unknown) => active && setError(e instanceof Error ? e.message : String(e)));
    return () => {
      active = false;
    };
  }, [backend]);

  const game = useMemo<Game | null>(() => {
    if (!session || session.version !== CONTENT_VERSION) return null;
    try {
      return replay(course, session.events);
    } catch {
      return null;
    }
  }, [session]);

  const status: GameStatus = error
    ? { kind: "error", message: error }
    : session === undefined
      ? { kind: "loading" }
      : session === null
        ? { kind: "none" }
        : !game
          ? { kind: "outdated", session }
          : { kind: "playing", session, game };

  /** Startar en ny omgång. Med en startscen (t.ex. startprovet) blir valet av den den första händelsen. */
  const start = useCallback(
    async (scene?: string) => {
      setError(null);
      setBusy(true);
      try {
        const s = await backend.start();
        if (scene) {
          const events = await backend.send(s, { kind: "start", seq: 0, scene });
          setSession({ ...s, events });
        } else setSession(s);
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

  return { status, busy, start, dispatch, abandon, deleteAll };
}

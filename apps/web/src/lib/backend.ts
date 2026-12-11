// Var spelomgången sparas. Lokalt: i webbläsaren, för provspel på papper och utan konto.
// Moln: i Supabase. Klienten läser sina egna händelser direkt (RLS) och skriver bara via Edge Function play,
// som spelar om händelserna med samma motor och vägrar allt som inte är tillåtet.
import type { SupabaseClient } from "@supabase/supabase-js";
import type { GameEvent } from "@ledarskapsspelet/engine";
import { CONTENT_VERSION, course } from "@ledarskapsspelet/content";
import { sakerstallSession } from "./supabase.ts";

export interface Session {
  id: string;
  events: GameEvent[];
  version: string;
}

export interface Backend {
  readonly kind: "lokal" | "moln";
  resume(): Promise<Session | null>;
  start(): Promise<Session>;
  /** Skickar en händelse. Returnerar den godkända händelseloggen. */
  send(session: Session, ev: GameEvent): Promise<GameEvent[]>;
  abandon(session: Session): Promise<void>;
  /** Flyttar omgången till innehållsversionen som gäller nu. Servern kontrollerar att loggen går att spela om. */
  migrate(session: Session): Promise<Session>;
  /** Raderar alla spelomgångar och fritextsvar för den här spelaren. */
  deleteAll(): Promise<void>;
  /** Spelarens id i molnet, för bedömarläget. */
  userId(): Promise<string | null>;
}

export class BackendError extends Error {
  constructor(
    readonly code: string,
    message: string,
    /** Skälet servern angav, t.ex. "VERSION" när omgången och spelservern har olika innehållsversion. */
    readonly reason?: string,
  ) {
    super(message);
  }
}

const KEY = `ledarskapsspelet:${course.id}`;

function readLocal(): Session | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

/** Meddelar gränssnittet om omgången gick att spara i webbläsaren eller inte. */
export const SPARFEL = "ledarskapslyftet:sparfel";
export const SPARAT = "ledarskapslyftet:sparat";

function writeLocal(s: Session | null): void {
  try {
    if (s) localStorage.setItem(KEY, JSON.stringify(s));
    else localStorage.removeItem(KEY);
    if (typeof window !== "undefined") window.dispatchEvent(new Event(SPARAT));
  } catch {
    // Lagringen kan vara avstängd eller full. Spelet fungerar ändå, men spelaren ska veta att det inte sparas.
    if (typeof window !== "undefined") window.dispatchEvent(new Event(SPARFEL));
  }
}

export function localBackend(): Backend {
  return {
    kind: "lokal",
    resume: async () => readLocal(),
    start: async () => {
      const s: Session = { id: `lokal-${Date.now()}`, events: [], version: CONTENT_VERSION };
      writeLocal(s);
      return s;
    },
    send: async (session, ev) => {
      const events = [...session.events, ev];
      writeLocal({ ...session, events });
      return events;
    },
    abandon: async () => writeLocal(null),
    migrate: async (session) => {
      const s = { ...session, version: CONTENT_VERSION };
      writeLocal(s);
      return s;
    },
    deleteAll: async () => writeLocal(null),
    userId: async () => null,
  };
}

function newKey(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

async function invoke<T>(client: SupabaseClient, path: string, body: Record<string, unknown>): Promise<T> {
  const { data, error } = await client.functions.invoke(path, { body });
  if (error) {
    let code = "INTERNAL";
    let detail = "Något gick fel. Försök igen.";
    let reason: string | undefined;
    try {
      const ctx = (error as { context?: Response }).context;
      if (ctx) {
        const j = (await ctx.json()) as { code?: string; detail?: string; reason?: string };
        code = j.code ?? code;
        detail = j.detail ?? detail;
        reason = j.reason;
      }
    } catch {
      // Svaret gick inte att läsa. Behåll det allmänna beskedet.
    }
    throw new BackendError(code, detail, reason);
  }
  return data as T;
}

export function cloudBackend(client: SupabaseClient): Backend {
  const ensure = async (): Promise<string> => {
    const id = await sakerstallSession(client);
    if (!id) throw new BackendError("UNAUTHENTICATED", "Det gick inte att starta en anonym session.");
    return id;
  };

  return {
    kind: "moln",
    resume: async () => {
      await ensure();
      const { data: p, error } = await client
        .from("playthrough")
        .select("id, content_version")
        .eq("course_id", course.id)
        .eq("status", "active")
        .maybeSingle();
      if (error) throw new BackendError("INTERNAL", "Det gick inte att läsa din omgång.");
      if (!p) return null;
      const { data: evs, error: e2 } = await client
        .from("playthrough_event")
        .select("seq, event")
        .eq("playthrough_id", p.id)
        .order("seq");
      if (e2) throw new BackendError("INTERNAL", "Det gick inte att läsa din omgång.");
      return {
        id: p.id as string,
        version: p.content_version as string,
        events: (evs ?? []).map((r) => r.event as GameEvent),
      };
    },
    start: async () => {
      await ensure();
      const r = await invoke<{ id: string; version: string; events: GameEvent[] }>(client, "play/start", {
        course_id: course.id,
        content_version: CONTENT_VERSION,
      });
      return { id: r.id, version: r.version, events: r.events };
    },
    send: async (session, ev) => {
      const key = newKey();
      const body = { playthrough_id: session.id, event: ev, idempotency_key: key };
      try {
        return (await invoke<{ events: GameEvent[] }>(client, "play/event", body)).events;
      } catch (e) {
        // Ett nätverksfel kan betyda att händelsen ändå kom fram. Samma nyckel ger samma svar en gång till.
        if (e instanceof BackendError && e.code === "INTERNAL")
          return (await invoke<{ events: GameEvent[] }>(client, "play/event", body)).events;
        throw e;
      }
    },
    abandon: async (session) => {
      await invoke(client, "play/abandon", { playthrough_id: session.id });
    },
    migrate: async (session) => {
      const r = await invoke<{ version: string; events: GameEvent[] }>(client, "play/migrate", {
        playthrough_id: session.id,
      });
      return { ...session, version: r.version, events: r.events };
    },
    deleteAll: async () => {
      await invoke(client, "play/delete-mine", {});
    },
    userId: async () => {
      const { data } = await client.auth.getSession();
      return data.session?.user.id ?? null;
    },
  };
}

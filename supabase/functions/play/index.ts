// Spelservern. Varje händelse spelas mot hela loggen med samma motor som i webbläsaren innan den sparas.
//   POST /play/start        { course_id, content_version }           → { id, version, events }
//   POST /play/event        { playthrough_id, event, idempotency_key } → { events }
//   POST /play/migrate      { playthrough_id }                         → { version, events }
//   POST /play/abandon      { playthrough_id }                         → { ok }
//   POST /play/delete-mine  {}                                         → { ok }
import { CONTENT_VERSION, course } from "@ledarskapsspelet/content";
import type { GameEvent } from "@ledarskapsspelet/engine";
import { corsHeaders, json, problem, readJson, subpath, UUID_RE } from "../_shared/http.ts";
import { dbError, requireUser, serviceClient } from "../_shared/supabase.ts";
import { kanFlyttas, poangForState, sanitize, tryStep } from "../_shared/spel.ts";

const KEY_RE = /^[A-Za-z0-9-]{8,80}$/;

async function loadEvents(playthroughId: string): Promise<GameEvent[] | null> {
  const { data, error } = await serviceClient()
    .from("playthrough_event")
    .select("seq, event, idempotency_key")
    .eq("playthrough_id", playthroughId)
    .order("seq");
  if (error) return null;
  return (data ?? []).map((r) => r.event as GameEvent);
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return problem("BAD_REQUEST", "Använd POST.");
  const user = await requireUser(req);
  if (!user) return problem("UNAUTHENTICATED", "Logga in först.");
  const body = (await readJson(req)) ?? {};
  const db = serviceClient();
  const path = subpath(req, "play");

  if (path === "/start") {
    if (body.course_id !== course.id) return problem("NOT_FOUND", "Kursen finns inte.");
    if (body.content_version !== CONTENT_VERSION)
      return problem("CONFLICT", "Appen är inaktuell. Ladda om sidan.", { reason: "VERSION" });
    const { data, error } = await db.rpc("start_playthrough", {
      p_user: user,
      p_course: course.id,
      p_version: CONTENT_VERSION,
    });
    if (error || !data) return dbError(error);
    const pt = data as { id: string; content_version: string };
    const events = await loadEvents(pt.id);
    if (!events) return problem("INTERNAL", "Det gick inte att läsa omgången.");
    return json({ id: pt.id, version: pt.content_version, events });
  }

  if (path === "/event") {
    const id = body.playthrough_id;
    const key = body.idempotency_key;
    if (typeof id !== "string" || !UUID_RE.test(id)) return problem("BAD_REQUEST", "Ogiltig omgång.");
    if (typeof key !== "string" || !KEY_RE.test(key))
      return problem("IDEMPOTENCY_KEY_REQUIRED", "Nyckel saknas.");
    const ev = sanitize(body.event);
    if (!ev) return problem("BAD_REQUEST", "Ogiltig händelse.");

    const { data: pt } = await db
      .from("playthrough")
      .select("id, user_id, content_version, status")
      .eq("id", id)
      .maybeSingle();
    // "Finns inte" och "inte din" ger samma svar.
    if (!pt || pt.user_id !== user) return problem("NOT_FOUND", "Finns inte.");
    if (pt.content_version !== CONTENT_VERSION)
      return problem("CONFLICT", "Omgången hör till en tidigare version av kapitlet.", { reason: "VERSION" });

    const { data: rows, error: e1 } = await db
      .from("playthrough_event")
      .select("seq, event, idempotency_key")
      .eq("playthrough_id", id)
      .order("seq");
    if (e1) return dbError(e1);
    const events = (rows ?? []).map((r) => r.event as GameEvent);
    // Omladdning eller nytt försök efter ett nätverksfel: händelsen finns redan.
    if ((rows ?? []).some((r) => r.idempotency_key === key)) return json({ events });

    const res = tryStep(course, events, ev);
    if (!res.ok) return problem(res.code === "VERSION" ? "CONFLICT" : res.code, res.detail);

    const { error } = await db.rpc("append_event", {
      p_playthrough: id,
      p_user: user,
      p_seq: ev.seq,
      p_event: ev,
      p_key: key,
      p_finished: res.finished,
      p_summary: res.summary,
      p_item: res.item,
    });
    if (error) return dbError(error);
    // Fördelningen för "Så valde andra". Ett fel här ska inte stoppa spelet.
    if (res.val) {
      const { error: e2 } = await db.rpc("spara_val", {
        p_user: user,
        p_scene: res.val.scene,
        p_choice: res.val.choice,
      });
      if (e2) console.error("spara_val", e2.message);
    }
    // Ett fall blev klart: poängen sparas, så att topplistan och gruppmålet följer med utan att spelaren
    // behöver öppna Ex libris.
    if (res.klartFall) {
      const { error: e3 } = await db.rpc("spara_poang", {
        p_user: user,
        p_poang: poangForState(course, res.next.state),
      });
      if (e3) console.error("spara_poang", e3.message);
    }
    return json({ events: [...events, ev] });
  }

  // Ny innehållsversion: omgången flyttas om hela loggen går att spela om med det nya innehållet. Bedömningen
  // räknas då om med samma val. Går det inte, får spelaren börja om, som förut.
  if (path === "/migrate") {
    const id = body.playthrough_id;
    if (typeof id !== "string" || !UUID_RE.test(id)) return problem("BAD_REQUEST", "Ogiltig omgång.");
    const { data: pt } = await db
      .from("playthrough")
      .select("id, user_id, content_version, status")
      .eq("id", id)
      .maybeSingle();
    if (!pt || pt.user_id !== user || pt.status !== "active") return problem("NOT_FOUND", "Finns inte.");
    const events = await loadEvents(id);
    if (!events) return problem("INTERNAL", "Det gick inte att läsa omgången.");
    if (pt.content_version === CONTENT_VERSION) return json({ version: CONTENT_VERSION, events });
    if (!kanFlyttas(course, events))
      return problem("CONFLICT", "Omgången går inte att flytta till den nya versionen.", {
        reason: "VERSION",
      });
    const { error } = await db
      .from("playthrough")
      .update({ content_version: CONTENT_VERSION })
      .eq("id", id)
      .eq("user_id", user)
      .eq("content_version", pt.content_version);
    if (error) return dbError(error);
    return json({ version: CONTENT_VERSION, events });
  }

  if (path === "/abandon") {
    const id = body.playthrough_id;
    if (typeof id !== "string" || !UUID_RE.test(id)) return problem("BAD_REQUEST", "Ogiltig omgång.");
    const { error } = await db
      .from("playthrough")
      .update({ status: "abandoned" })
      .eq("id", id)
      .eq("user_id", user)
      .eq("status", "active");
    if (error) return dbError(error);
    return json({ ok: true });
  }

  if (path === "/delete-mine") {
    const { error } = await db.rpc("delete_player_data", { p_user: user });
    if (error) return dbError(error);
    return json({ ok: true });
  }

  return problem("NOT_FOUND", "Finns inte.");
});

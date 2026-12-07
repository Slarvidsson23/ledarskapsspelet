// Bedömarläget. Bara registrerade bedömare (public.rater) får underlag, och aldrig om sina egna val.
//   POST /rate/status     → { is_rater, user_id, pending }
//   POST /rate/next       → { item }
//   POST /rate/submit     { item_id, levels, note } → { ok }
//   POST /rate/agreement  → överensstämmelse för val med två bedömningar
import { corsHeaders, json, problem, readJson, subpath, UUID_RE } from "../_shared/http.ts";
import { dbError, requireUser, serviceClient } from "../_shared/supabase.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return problem("BAD_REQUEST", "Använd POST.");
  const user = await requireUser(req);
  if (!user) return problem("UNAUTHENTICATED", "Logga in först.");
  const body = (await readJson(req)) ?? {};
  const db = serviceClient();
  const path = subpath(req, "rate");

  if (path === "/status") {
    const { data: isRater, error } = await db.rpc("is_rater", { p_user: user });
    if (error) return dbError(error);
    let pending = 0;
    if (isRater) {
      const { data } = await db.rpc("rating_next", { p_rater: user });
      pending = (data as { pending?: number } | null)?.pending ?? 0;
    }
    return json({ is_rater: Boolean(isRater), user_id: user, pending });
  }

  if (path === "/next") {
    const { data, error } = await db.rpc("rating_next", { p_rater: user });
    if (error) return dbError(error);
    return json(data);
  }

  if (path === "/submit") {
    const item = body.item_id;
    const levels = body.levels;
    if (typeof item !== "string" || !UUID_RE.test(item)) return problem("BAD_REQUEST", "Ogiltigt val.");
    if (!levels || typeof levels !== "object" || Array.isArray(levels))
      return problem("BAD_REQUEST", "Ogiltig bedömning.");
    const note = typeof body.note === "string" ? body.note.slice(0, 1000) : "";
    const { error } = await db.rpc("rating_submit", {
      p_rater: user,
      p_item: item,
      p_levels: levels,
      p_note: note,
    });
    if (error) return dbError(error);
    return json({ ok: true });
  }

  if (path === "/agreement") {
    const { data, error } = await db.rpc("rating_agreement", { p_rater: user });
    if (error) return dbError(error);
    return json(data);
  }

  return problem("NOT_FOUND", "Finns inte.");
});

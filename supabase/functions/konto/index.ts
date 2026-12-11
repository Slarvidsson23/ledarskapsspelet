// Profilen och användningsspåret. Gäster och inloggade är samma slags användare: id:t följer med när en gäst
// sparar sin profil med e-post.
//   POST /konto/profil        {}                                        → { profil }
//   POST /konto/profil/spara  { visningsnamn?, gruppkod?, samtycke? }   → { profil }
//   POST /konto/profil/spara  { alias?, topplista? }                    → { profil }
//   POST /konto/poang         {}   → { poang }  räknas ur spelarens senaste omgång och sparas
//   POST /konto/topplista     { grupp? } → { rader: [{ plats, alias, utveckling, total, fall, du }], antal, din_plats }
//   POST /konto/valfordelning { scener: string[] } → { fordelning: { [scen]: { n, val: { [val]: antal } } } }
//   POST /konto/gruppmal      {}   → { gruppmal: { grupp, mal, spelare, klara } | null }
//   POST /konto/grupp/skapa   { namn } → { grupp: { namn, kod } }  en egen grupp, och spelaren går med
//   POST /konto/gruppflode    {}   → { flode: { grupp, egen, medlemmar, rader: [{ alias, klara, medaljer, … }] } | null }
//   POST /konto/valfordelning { scener, grupp: true } → bara spelarna i den egna gruppen
//   POST /konto/spar          { session, rader: [{ kind, target?, scene?, ms?, at? }] } → { sparade }
import { corsHeaders, json, problem, readJson, subpath } from "../_shared/http.ts";
import { dbError, requireUser, serviceClient } from "../_shared/supabase.ts";
import { poangForLogg } from "../_shared/spel.ts";
import { CONTENT_VERSION, course } from "@ledarskapsspelet/content";
import type { GameEvent } from "@ledarskapsspelet/engine";

const FALT = ["visningsnamn", "gruppkod", "samtycke", "alias", "topplista"] as const;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return problem("BAD_REQUEST", "Använd POST.");
  const user = await requireUser(req);
  if (!user) return problem("UNAUTHENTICATED", "Logga in först.");
  const body = (await readJson(req)) ?? {};
  const db = serviceClient();
  const path = subpath(req, "konto");

  if (path === "/profil") {
    const { data, error } = await db.rpc("las_profil", { p_user: user });
    if (error) return dbError(error);
    return json({ profil: data });
  }

  if (path === "/profil/spara") {
    const andring: Record<string, unknown> = {};
    for (const k of FALT) if (k in body) andring[k] = body[k];
    if (Object.keys(andring).length === 0) return problem("BAD_REQUEST", "Inget att spara.");
    if (
      "visningsnamn" in andring &&
      andring.visningsnamn !== null &&
      typeof andring.visningsnamn !== "string"
    )
      return problem("BAD_REQUEST", "Ogiltigt namn.");
    if ("gruppkod" in andring && typeof andring.gruppkod !== "string")
      return problem("BAD_REQUEST", "Ogiltig gruppkod.");
    if ("samtycke" in andring && typeof andring.samtycke !== "boolean")
      return problem("BAD_REQUEST", "Samtycket är ja eller nej.");
    if ("alias" in andring && andring.alias !== null && typeof andring.alias !== "string")
      return problem("BAD_REQUEST", "Ogiltigt alias.");
    if ("topplista" in andring && typeof andring.topplista !== "boolean")
      return problem("BAD_REQUEST", "Topplistan är ja eller nej.");
    const { data, error } = await db.rpc("spara_profil", { p_user: user, p_andring: andring });
    if (error) {
      if ((error.message ?? "").includes("NOT_FOUND"))
        return problem("NOT_FOUND", "Gruppkoden finns inte. Kontrollera stavningen.");
      if ((error.message ?? "").includes("ALIAS_TAKEN"))
        return problem("CONFLICT", "Aliaset är upptaget. Välj ett annat.");
      if ((error.message ?? "").includes("ALIAS_REQUIRED"))
        return problem("BAD_REQUEST", "Välj ett alias först.");
      if ((error.message ?? "").includes("INVALID"))
        return problem(
          "BAD_REQUEST",
          "Aliaset får vara 2–24 tecken: bokstäver, siffror, mellanslag och bindestreck.",
        );
      return dbError(error);
    }
    return json({ profil: data });
  }

  if (path === "/poang") {
    // Poängen räknas här, ur händelserna i databasen. Klienten skickar inga poäng.
    const { data: pt, error: e0 } = await db
      .from("playthrough")
      .select("id")
      .eq("user_id", user)
      .eq("course_id", course.id)
      .eq("content_version", CONTENT_VERSION)
      .neq("status", "abandoned")
      .order("updated_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    if (e0) return dbError(e0);
    if (!pt) return json({ poang: null });
    const { data: rows, error: e1 } = await db
      .from("playthrough_event")
      .select("seq, event")
      .eq("playthrough_id", pt.id)
      .order("seq");
    if (e1) return dbError(e1);
    const p = poangForLogg(
      course,
      (rows ?? []).map((r) => r.event as GameEvent),
    );
    if (!p) return problem("CONFLICT", "Omgången gick inte att räkna.");
    const { error: e2 } = await db.rpc("spara_poang", { p_user: user, p_poang: p });
    if (e2) return dbError(e2);
    return json({ poang: p });
  }

  if (path === "/topplista") {
    if ("grupp" in body && typeof body.grupp !== "boolean")
      return problem("BAD_REQUEST", "Gruppen är ja eller nej.");
    const { data, error } = await db.rpc("las_topplista", { p_user: user, p_grupp: body.grupp === true });
    if (error) return dbError(error);
    return json(data);
  }

  if (path === "/valfordelning") {
    const scener = body.scener;
    if (
      !Array.isArray(scener) ||
      scener.length > 100 ||
      !scener.every((x) => typeof x === "string" && x.length <= 120 && course.scenes[x])
    )
      return problem("BAD_REQUEST", "Ogiltiga scener.");
    const { data, error } =
      body.grupp === true
        ? await db.rpc("las_valfordelning_grupp", { p_user: user, p_scenes: scener })
        : await db.rpc("las_valfordelning", { p_scenes: scener });
    if (error) return dbError(error);
    return json({ fordelning: data ?? {} });
  }

  if (path === "/gruppmal") {
    const { data, error } = await db.rpc("las_gruppmal", { p_user: user });
    if (error) return dbError(error);
    return json({ gruppmal: data ?? null });
  }

  if (path === "/grupp/skapa") {
    const namn = typeof body.namn === "string" ? body.namn.trim().replace(/\s+/g, " ") : "";
    if (namn.length < 2 || namn.length > 40)
      return problem("BAD_REQUEST", "Gruppens namn har 2 till 40 tecken.");
    const { data, error } = await db.rpc("skapa_egen_grupp", { p_user: user, p_namn: namn });
    if (error) {
      if ((error.message ?? "").includes("TOO_MANY"))
        return problem("CONFLICT", "Du har redan skapat tre grupper.");
      return dbError(error);
    }
    return json({ grupp: data });
  }

  if (path === "/gruppflode") {
    const { data, error } = await db.rpc("las_gruppflode", { p_user: user });
    if (error) return dbError(error);
    return json({ flode: data ?? null });
  }

  if (path === "/spar") {
    const session = body.session;
    const rader = body.rader;
    if (typeof session !== "string" || !Array.isArray(rader) || rader.length > 200)
      return problem("BAD_REQUEST", "Ogiltigt spår.");
    const { data, error } = await db.rpc("spara_spar", { p_user: user, p_session: session, p_rader: rader });
    if (error) return dbError(error);
    return json({ sparade: data });
  }

  return problem("NOT_FOUND", "Finns inte.");
});

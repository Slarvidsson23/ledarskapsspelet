// Profilen och användningsspåret. Gäster och inloggade är samma slags användare: id:t följer med när en gäst
// sparar sin profil med e-post.
//   POST /konto/profil        {}                                        → { profil }
//   POST /konto/profil/spara  { visningsnamn?, gruppkod?, samtycke? }   → { profil }
//   POST /konto/spar          { session, rader: [{ kind, target?, scene?, ms?, at? }] } → { sparade }
import { corsHeaders, json, problem, readJson, subpath } from "../_shared/http.ts";
import { dbError, requireUser, serviceClient } from "../_shared/supabase.ts";

const FALT = ["visningsnamn", "gruppkod", "samtycke"] as const;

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
    const { data, error } = await db.rpc("spara_profil", { p_user: user, p_andring: andring });
    if (error) {
      if ((error.message ?? "").includes("NOT_FOUND"))
        return problem("NOT_FOUND", "Gruppkoden finns inte. Kontrollera stavningen.");
      return dbError(error);
    }
    return json({ profil: data });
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

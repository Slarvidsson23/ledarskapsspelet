// Administratörens analys. Bara registrerade administratörer (public.admin_user) som inte är bedömare.
//   POST /admin/status   {}                               → { is_admin, user_id }
//   POST /admin/oversikt { dagar?, grupp? }               → Oversikt (se _shared/analys.ts)
//   POST /admin/person   { user_id }                      → PersonDetalj
//   POST /admin/grupp    { namn }                         → { grupp }
//   POST /admin/gruppmal { kod, mal }                      → { ok }
//   POST /admin/notera   { nyckel, status, notering? }    → { ok }
import { course } from "@ledarskapsspelet/content";
import { analysera, personDetalj, type Grupp, type Indata } from "../_shared/analys.ts";
import { corsHeaders, json, problem, readJson, subpath, UUID_RE } from "../_shared/http.ts";
import { dbError, requireUser, serviceClient } from "../_shared/supabase.ts";

const DAGAR = [7, 30, 90, 365];
const STATUS = ["ny", "noterad", "atgardad", "ignorerad"];

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return problem("BAD_REQUEST", "Använd POST.");
  const user = await requireUser(req);
  if (!user) return problem("UNAUTHENTICATED", "Logga in först.");
  const body = (await readJson(req)) ?? {};
  const db = serviceClient();
  const path = subpath(req, "admin");

  if (path === "/status") {
    const { data, error } = await db.rpc("is_admin", { p_user: user });
    if (error) return dbError(error);
    return json({ is_admin: Boolean(data), user_id: user });
  }

  // Allt nedan kräver behörighet; databasfunktionerna kontrollerar den igen.
  const { data: ok } = await db.rpc("is_admin", { p_user: user });
  if (!ok) return problem("NOT_FOUND", "Finns inte.");

  if (path === "/oversikt") {
    const dagar = typeof body.dagar === "number" && DAGAR.includes(body.dagar) ? body.dagar : 30;
    const grupp =
      body.grupp === "ingen" || (typeof body.grupp === "string" && UUID_RE.test(body.grupp))
        ? (body.grupp as string)
        : null;
    const nu = Date.now();
    const { data, error } = await db.rpc("admin_export", {
      p_admin: user,
      p_fran: new Date(nu - dagar * 86_400_000).toISOString(),
    });
    if (error) return dbError(error);
    return json({ dagar, ...analysera(course, data as Indata, { nu, grupp }) });
  }

  if (path === "/person") {
    const id = body.user_id;
    if (typeof id !== "string" || !UUID_RE.test(id)) return problem("BAD_REQUEST", "Ogiltig spelare.");
    const { data, error } = await db.rpc("admin_person", { p_admin: user, p_user: id });
    if (error) return dbError(error);
    const { data: grupper } = await db.from("grupp").select("id, namn, kod, skapad:created_at");
    const d = data as { user: Indata["users"][number] } & Pick<Indata, "omgangar" | "handelser" | "spar">;
    const indata: Indata = {
      users: [d.user],
      grupper: (grupper ?? []) as Grupp[],
      omgangar: d.omgangar,
      handelser: d.handelser,
      spar: d.spar,
      bedomning: [],
      noteringar: [],
    };
    const res = personDetalj(course, indata, id, Date.now());
    if (!res) return problem("NOT_FOUND", "Finns inte.");
    return json(res);
  }

  if (path === "/grupp") {
    if (typeof body.namn !== "string") return problem("BAD_REQUEST", "Ange ett namn.");
    const { data, error } = await db.rpc("admin_skapa_grupp", { p_admin: user, p_namn: body.namn });
    if (error) return dbError(error);
    return json({ grupp: data });
  }

  if (path === "/gruppmal") {
    const mal = body.mal;
    if (
      typeof body.kod !== "string" ||
      typeof mal !== "number" ||
      !Number.isInteger(mal) ||
      mal < 1 ||
      mal > 100000
    )
      return problem("BAD_REQUEST", "Ange en gruppkod och ett mål mellan 1 och 100 000.");
    const { error } = await db.rpc("admin_satt_gruppmal", { p_admin: user, p_kod: body.kod, p_mal: mal });
    if (error) {
      if ((error.message ?? "").includes("NOT_FOUND")) return problem("NOT_FOUND", "Gruppkoden finns inte.");
      return dbError(error);
    }
    return json({ ok: true });
  }

  if (path === "/notera") {
    if (typeof body.nyckel !== "string" || typeof body.status !== "string" || !STATUS.includes(body.status))
      return problem("BAD_REQUEST", "Ogiltig notering.");
    const { error } = await db.rpc("admin_notera", {
      p_admin: user,
      p_nyckel: body.nyckel,
      p_status: body.status,
      p_notering: typeof body.notering === "string" ? body.notering : "",
    });
    if (error) return dbError(error);
    return json({ ok: true });
  }

  return problem("NOT_FOUND", "Finns inte.");
});

// Gruppläget: ett pass där en grupp spelar ett fall tillsammans. Ledaren styr, deltagarna röstar.
//   POST /klassrum/skapa  { fall, antal_lag?, analys_efter? } → { kod }
//   POST /klassrum/ga-med { kod, alias, synas? }              → { ok }
//   POST /klassrum/lage   { kod }                             → { klassrum }
//   POST /klassrum/rosta  { kod, val, sakerhet?, skal? }      → { ok }
//   POST /klassrum/styr   { kod, gor, val? }                  → { ok }
//     gor: "rosta" (öppna röstningen), "visa" (visa fördelning och bedömning), "omrosta" (rösta igen efter
//     samtalet), "vidare" (berättelsen går vidare på val), "avsluta".
// Poängen för en röst räknas här ur motorns bedömning av alternativet, aldrig ur hur berättelsen slutade.
import { corsHeaders, json, problem, readJson, subpath } from "../_shared/http.ts";
import { dbError, requireUser, serviceClient } from "../_shared/supabase.ts";
import {
  arSlut,
  byggSvar,
  kanSpelasIGrupp,
  poangForRost,
  vidare,
  type KlassrumRad,
} from "../_shared/klassrum.ts";
import { course } from "@ledarskapsspelet/content";

const KOD = /^[A-Za-z0-9]{6}$/;

function fel(error: { message?: string; code?: string }): Response {
  const m = error.message ?? "";
  if (m.includes("NOT_FOUND"))
    return problem("NOT_FOUND", "Passet finns inte eller har gått ut. Kontrollera koden.");
  if (m.includes("NOT_MEMBER")) return problem("NOT_FOUND", "Gå med i passet först.");
  if (m.includes("FORBIDDEN")) return problem("NOT_FOUND", "Bara ledaren för passet kan styra det.");
  if (m.includes("ALIAS_TAKEN"))
    return problem("CONFLICT", "Någon i passet har redan det aliaset. Välj ett annat.");
  if (m.includes("CLOSED")) return problem("CONFLICT", "Röstningen är stängd.");
  if (m.includes("FINISHED")) return problem("CONFLICT", "Passet är avslutat.");
  if (m.includes("TOO_MANY")) return problem("CONFLICT", "Du har redan fem pass igång. Avsluta ett först.");
  if (m.includes("INVALID")) return problem("BAD_REQUEST", "Ogiltiga uppgifter.");
  return dbError(error);
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return problem("BAD_REQUEST", "Använd POST.");
  const user = await requireUser(req);
  if (!user) return problem("UNAUTHENTICATED", "Logga in först.");
  const body = (await readJson(req)) ?? {};
  const db = serviceClient();
  const path = subpath(req, "klassrum");

  if (path === "/skapa") {
    if (!kanSpelasIGrupp(course, body.fall))
      return problem("BAD_REQUEST", "Fallet går inte att spela i grupp.");
    const lag = typeof body.antal_lag === "number" && Number.isInteger(body.antal_lag) ? body.antal_lag : 0;
    const { data, error } = await db.rpc("skapa_klassrum", {
      p_user: user,
      p_fall: body.fall,
      p_antal_lag: lag,
      p_analys_efter: body.analys_efter === true,
    });
    if (error) return fel(error);
    return json({ kod: data });
  }

  const kod = body.kod;
  if (typeof kod !== "string" || !KOD.test(kod)) return problem("BAD_REQUEST", "Koden har sex tecken.");

  const las = async (): Promise<KlassrumRad | Response> => {
    const { data, error } = await db.rpc("las_klassrum", { p_user: user, p_kod: kod });
    if (error) return fel(error);
    return data as KlassrumRad;
  };

  if (path === "/ga-med") {
    if (typeof body.alias !== "string") return problem("BAD_REQUEST", "Välj ett alias.");
    const alias = body.alias.trim().replace(/\s+/g, " ").slice(0, 24);
    if (alias.length < 2) return problem("BAD_REQUEST", "Aliaset behöver minst två tecken.");
    const { error } = await db.rpc("ga_med_klassrum", {
      p_user: user,
      p_kod: kod,
      p_alias: alias,
      p_synas: body.synas === true,
    });
    if (error) return fel(error);
    return json({ ok: true });
  }

  if (path === "/lage") {
    const rad = await las();
    if (rad instanceof Response) return rad;
    try {
      return json({ klassrum: byggSvar(course, rad) });
    } catch {
      return problem("CONFLICT", "Passet går inte att visa med det innehåll som gäller nu.");
    }
  }

  if (path === "/rosta") {
    const rad = await las();
    if (rad instanceof Response) return rad;
    if (rad.fas !== "rosta") return problem("CONFLICT", "Röstningen är stängd.");
    const poang = poangForRost(course, rad.fall, rad.val, body.val);
    if (poang === null) return problem("BAD_REQUEST", "Det alternativet finns inte här.");
    const s = body.sakerhet;
    const sakerhet = typeof s === "number" && Number.isInteger(s) && s >= 0 && s <= 100 ? s : null;
    const { error } = await db.rpc("rosta_klassrum", {
      p_user: user,
      p_kod: kod,
      p_steg: rad.steg,
      p_val: body.val,
      p_sakerhet: sakerhet,
      p_poang: poang,
      // Skälet till att byta, bara i andra röstningen. Databasen sparar det bara vid ett verkligt byte.
      p_skal: typeof body.skal === "string" ? body.skal.trim().slice(0, 200) || null : null,
    });
    if (error) return fel(error);
    return json({ ok: true });
  }

  if (path === "/styr") {
    const rad = await las();
    if (rad instanceof Response) return rad;
    if (!rad.ledare) return problem("NOT_FOUND", "Bara ledaren för passet kan styra det.");
    const gor = body.gor;
    let fas: string;
    let runda = rad.runda;
    let val: string[] | null = null;
    if (gor === "rosta") {
      fas = "rosta";
      runda = 0;
    } else if (gor === "visa") fas = "visa";
    else if (gor === "omrosta") {
      fas = "rosta";
      runda = 1;
    } else if (gor === "vidare") {
      val = vidare(course, rad.fall, rad.val, body.val);
      if (!val) return problem("BAD_REQUEST", "Det alternativet finns inte här.");
      fas = arSlut(course, rad.fall, val) ? "slut" : "rosta";
      runda = 0;
    } else if (gor === "avsluta") fas = "slut";
    else return problem("BAD_REQUEST", "Okänd åtgärd.");
    const { error } = await db.rpc("styr_klassrum", {
      p_user: user,
      p_kod: kod,
      p_fas: fas,
      p_runda: runda,
      p_val: val,
    });
    if (error) return fel(error);
    return json({ ok: true });
  }

  return problem("NOT_FOUND", "Finns inte.");
});

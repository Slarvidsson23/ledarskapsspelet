// Hälsokontroll för drift och CI. Kräver ingen inloggning och läser ingen data.
import { ENGINE_VERSION, RULES_VERSION } from "@ledarskapsspelet/engine";
import { CONTENT_VERSION } from "@ledarskapsspelet/content";
import { corsHeaders, json } from "../_shared/http.ts";

Deno.serve((req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  return json({ ok: true, engine: ENGINE_VERSION, rules: RULES_VERSION, content: CONTENT_VERSION });
});

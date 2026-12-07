// Två klienter: en som agerar som spelaren (för att kontrollera inloggningen) och en serverklient som skriver.
// Serverklienten används bara efter att spelarens id är kontrollerat.
import { createClient, type SupabaseClient } from "npm:@supabase/supabase-js@2.47.10";
import { problem, type ErrorCode } from "./http.ts";

const url = () => Deno.env.get("SUPABASE_URL")!;

export function serviceClient(): SupabaseClient {
  return createClient(url(), Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
}

/** Den inloggades id (även anonyma), eller null. Frågar Auth om token. */
export async function requireUser(req: Request): Promise<string | null> {
  const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!token) return null;
  const { data, error } = await serviceClient().auth.getUser(token);
  if (error || !data.user) return null;
  return data.user.id;
}

const DB_ERRORS: Record<string, [ErrorCode, string]> = {
  NOT_FOUND: ["NOT_FOUND", "Finns inte."],
  STALE: ["CONFLICT", "Omgången har ändrats. Ladda om och försök igen."],
  CLOSED: ["DENIED", "Det är redan avslutat."],
  NOT_ALLOWED: ["DENIED", "Det kräver att du är bedömare."],
  INVALID: ["BAD_REQUEST", "Ogiltig begäran."],
};

export function dbError(error: { message?: string; code?: string } | null): Response {
  const msg = error?.message ?? "";
  const hit = Object.entries(DB_ERRORS).find(([k]) => msg.includes(k));
  if (hit) return problem(hit[1][0], hit[1][1], { reason: hit[0] });
  console.error("db", error);
  return problem("INTERNAL", "Något gick fel. Försök igen.");
}

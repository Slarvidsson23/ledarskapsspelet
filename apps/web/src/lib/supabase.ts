import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
export const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

/**
 * null när miljövariablerna saknas. Då körs spelet i lokalt läge.
 * PKCE: inloggningslänken i mejlet kommer tillbaka med ?code=… i stället för token i adressens #, som spelet
 * använder för sina vyer.
 */
export const supabase: SupabaseClient | null =
  SUPABASE_URL && SUPABASE_KEY
    ? createClient(SUPABASE_URL, SUPABASE_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, flowType: "pkce", detectSessionInUrl: true },
      })
    : null;

const pagaende = new WeakMap<SupabaseClient, Promise<string | null>>();

/**
 * Spelarens id, med en anonym gästsession om ingen finns. Kontot och omgången frågar samtidigt vid start, så
 * samma inloggning delas: annars kunde två gästkonton skapas på en gång.
 */
export function sakerstallSession(client: SupabaseClient): Promise<string | null> {
  const p = pagaende.get(client);
  if (p) return p;
  const ny = (async () => {
    const { data } = await client.auth.getSession();
    if (data.session) return data.session.user.id;
    const { data: d, error } = await client.auth.signInAnonymously();
    return error || !d.user ? null : d.user.id;
  })().finally(() => pagaende.delete(client));
  pagaende.set(client, ny);
  return ny;
}

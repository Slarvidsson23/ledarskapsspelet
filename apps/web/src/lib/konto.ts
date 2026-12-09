// Kontot: gäst eller inloggad med e-post, profilen och samtycket. Gästen är ett anonymt konto i Supabase. När
// gästen sparar sin profil med e-post blir samma konto permanent, så omgången följer med.
import { useCallback, useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { SUPABASE_KEY, SUPABASE_URL, sakerstallSession } from "./supabase.ts";

export interface Profil {
  visningsnamn: string | null;
  samtycke: boolean | null;
  grupp: { namn: string; kod: string } | null;
  /** Alias på topplistan. Inget annat om spelaren visas där. */
  alias?: string | null;
  topplista?: boolean;
}

/** Poängen som spelservern räknat ur spelarens logg. */
export interface ServerPoang {
  val: number;
  engagemang: number;
  total: number;
  utveckling: number | null;
  fall: number;
}

export interface Topplista {
  rader: {
    plats: number;
    alias: string;
    utveckling: number | null;
    total: number;
    fall: number;
    du: boolean;
  }[];
  antal: number;
  din_plats: number | null;
  /** Gruppens namn när listan gäller en testgrupp. */
  grupp?: string | null;
}

export type KontoLage =
  | { kind: "lokal" }
  | { kind: "laddar" }
  | {
      kind: "moln";
      userId: string;
      email: string | null;
      /** E-post som väntar på bekräftelse. */
      vantar: string | null;
      anonym: boolean;
      profil: Profil | null;
      admin: boolean;
    };

export interface Konto {
  readonly kind: "lokal" | "moln";
  lage(): Promise<KontoLage>;
  sparaProfil(
    andring: Partial<{
      visningsnamn: string;
      gruppkod: string;
      samtycke: boolean;
      alias: string;
      topplista: boolean;
    }>,
  ): Promise<Profil>;
  /** Gäst: koppla e-post till gästkontot. Ett mejl med kod och länk skickas. */
  kopplaEpost(email: string): Promise<"skickat" | "finns">;
  /** Logga in på ett befintligt konto. Ett mejl med kod och länk skickas. */
  loggaIn(email: string): Promise<void>;
  verifiera(email: string, kod: string, typ: "koppla" | "logga-in"): Promise<void>;
  loggaUt(): Promise<void>;
  /** Anropas när inloggningen byts, så att omgången kan läsas in på nytt. */
  vidByte(cb: (userId: string | null) => void): () => void;
  anropa<T>(path: string, body: Record<string, unknown>): Promise<T>;
  /** Skickar spår även när sidan stängs (keepalive). */
  skickaSpar(session: string, rader: unknown[]): Promise<void>;
}

export class KontoFel extends Error {
  constructor(
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

export const lokaltKonto: Konto = {
  kind: "lokal",
  lage: async () => ({ kind: "lokal" }),
  sparaProfil: async () => {
    throw new KontoFel("LOKAL", "Profilen sparas bara i molnläget.");
  },
  kopplaEpost: async () => {
    throw new KontoFel("LOKAL", "Inloggning finns bara i molnläget.");
  },
  loggaIn: async () => {
    throw new KontoFel("LOKAL", "Inloggning finns bara i molnläget.");
  },
  verifiera: async () => {
    throw new KontoFel("LOKAL", "Inloggning finns bara i molnläget.");
  },
  loggaUt: async () => {},
  vidByte: () => () => {},
  anropa: async () => {
    throw new KontoFel("LOKAL", "Kräver molnläget.");
  },
  skickaSpar: async () => {},
};

const tillbaka = () =>
  typeof location === "undefined" ? undefined : `${location.origin}${location.pathname}`;

/** Översätter Supabase-fel till begripliga besked. */
function besked(e: { message?: string; code?: string; status?: number } | null | undefined): KontoFel {
  const m = `${e?.code ?? ""} ${e?.message ?? ""}`.toLowerCase();
  if (m.includes("rate") || e?.status === 429)
    return new KontoFel("FOR_MANGA", "För många försök. Vänta en stund och försök igen.");
  if (m.includes("expired") || m.includes("invalid") || m.includes("otp"))
    return new KontoFel("FEL_KOD", "Koden stämmer inte eller har gått ut. Be om en ny.");
  if (m.includes("email") && (m.includes("valid") || m.includes("format")))
    return new KontoFel("FEL_EPOST", "Kontrollera e-postadressen.");
  if (m.includes("signups not allowed") || m.includes("not found") || m.includes("user_not_found"))
    return new KontoFel("INGET_KONTO", "Det finns inget konto med den adressen.");
  return new KontoFel("OKANT", "Det gick inte. Försök igen om en stund.");
}

export function molnKonto(client: SupabaseClient): Konto {
  const anropa = async <T>(path: string, body: Record<string, unknown>): Promise<T> => {
    const { data, error } = await client.functions.invoke(path, { body });
    if (error) {
      let code = "INTERNAL";
      let detail = "Något gick fel. Försök igen.";
      try {
        const ctx = (error as { context?: Response }).context;
        if (ctx) {
          const j = (await ctx.json()) as { code?: string; detail?: string };
          code = j.code ?? code;
          detail = j.detail ?? detail;
        }
      } catch {
        // Svaret gick inte att läsa.
      }
      throw new KontoFel(code, detail);
    }
    return data as T;
  };
  return {
    kind: "moln",
    anropa,
    lage: async () => {
      await sakerstallSession(client);
      const { data } = await client.auth.getSession();
      const u = data.session?.user;
      if (!u) throw new KontoFel("UNAUTHENTICATED", "Det gick inte att starta en session.");
      const [p, a] = await Promise.all([
        anropa<{ profil: Profil }>("konto/profil", {}).catch(() => null),
        anropa<{ is_admin: boolean }>("admin/status", {}).catch(() => null),
      ]);
      return {
        kind: "moln",
        userId: u.id,
        email: u.email || null,
        vantar: u.new_email || null,
        anonym: Boolean(u.is_anonymous) && !u.email,
        profil: p?.profil ?? null,
        admin: Boolean(a?.is_admin),
      };
    },
    sparaProfil: async (andring) => (await anropa<{ profil: Profil }>("konto/profil/spara", andring)).profil,
    kopplaEpost: async (email) => {
      const { error } = await client.auth.updateUser({ email }, { emailRedirectTo: tillbaka() });
      if (!error) return "skickat";
      const m = `${error.code ?? ""} ${error.message}`.toLowerCase();
      if (m.includes("already") || m.includes("exists")) return "finns";
      throw besked(error);
    },
    loggaIn: async (email) => {
      const { error } = await client.auth.signInWithOtp({
        email,
        options: { shouldCreateUser: false, emailRedirectTo: tillbaka() },
      });
      if (error) throw besked(error);
    },
    verifiera: async (email, kod, typ) => {
      const { error } = await client.auth.verifyOtp({
        email,
        token: kod.replace(/\s/g, ""),
        type: typ === "koppla" ? "email_change" : "email",
      });
      if (error) throw besked(error);
    },
    loggaUt: async () => {
      await client.auth.signOut();
    },
    vidByte: (cb) => {
      let forra: string | null | undefined;
      const { data } = client.auth.onAuthStateChange((_h, session) => {
        const id = session?.user.id ?? null;
        // Från ingen session till en gäst är appens egen start, inte ett byte.
        if (forra !== undefined && forra !== null && id !== forra) cb(id);
        forra = id;
      });
      return () => data.subscription.unsubscribe();
    },
    skickaSpar: async (session, rader) => {
      const { data } = await client.auth.getSession();
      const token = data.session?.access_token;
      if (!token || !SUPABASE_URL || !SUPABASE_KEY) return;
      await fetch(`${SUPABASE_URL}/functions/v1/konto/spar`, {
        method: "POST",
        keepalive: true,
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ session, rader }),
      });
    },
  };
}

/** Kontots läge i gränssnittet. `uppdatera` läser om det, till exempel efter inloggning. */
export function useKonto(konto: Konto) {
  const [lage, setLage] = useState<KontoLage>(
    konto.kind === "lokal" ? { kind: "lokal" } : { kind: "laddar" },
  );
  const [n, setN] = useState(0);
  useEffect(() => {
    let aktiv = true;
    konto
      .lage()
      .then((l) => aktiv && setLage(l))
      .catch(() => aktiv && setLage({ kind: "lokal" }));
    return () => {
      aktiv = false;
    };
  }, [konto, n]);
  const uppdatera = useCallback(() => setN((x) => x + 1), []);
  const sattProfil = useCallback(
    (p: Profil) => setLage((l) => (l.kind === "moln" ? { ...l, profil: p } : l)),
    [],
  );
  return { lage, uppdatera, sattProfil };
}

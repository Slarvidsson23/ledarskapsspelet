// Användningsspåret: vilka vyer som öppnas, vad som klickas på och hur lång tid det tar. Skickas bara med
// samtycke, i satser, och aldrig med text som spelaren själv skrivit.

export type SparSlag = "session" | "vy" | "scen" | "oppna" | "klick" | "fel" | "tema";

export interface SparRad {
  kind: SparSlag;
  target?: string;
  scene?: string;
  ms?: number;
  at: string;
}

export interface Sparare {
  logga(kind: SparSlag, target?: string | null, scene?: string | null, ms?: number): void;
  satt(aktiv: boolean): void;
  tomma(): void;
  readonly session: string;
}

function nyttId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(16)}-${Math.random().toString(16).slice(2, 10)}`;
}

export function skapaSparare(
  skicka: (session: string, rader: SparRad[]) => Promise<void>,
  opts: { intervallMs?: number; max?: number } = {},
): Sparare {
  const session = nyttId();
  let aktiv = false;
  let ko: SparRad[] = [];
  const max = opts.max ?? 50;
  const tomma = () => {
    if (!aktiv || ko.length === 0) return;
    const rader = ko.slice(0, 200);
    ko = ko.slice(200);
    void skicka(session, rader).catch(() => {
      // Spåret är inte viktigare än spelet. Det som inte kom fram släpps.
    });
  };
  let timer: ReturnType<typeof setInterval> | null = null;
  return {
    session,
    satt(v) {
      aktiv = v;
      if (!v) ko = [];
      if (v && !timer) timer = setInterval(tomma, opts.intervallMs ?? 15_000);
      if (!v && timer) {
        clearInterval(timer);
        timer = null;
      }
    },
    logga(kind, target, scene, ms) {
      if (!aktiv) return;
      const rad: SparRad = { kind, at: new Date().toISOString() };
      if (target) rad.target = target.replace(/\s+/g, " ").trim().slice(0, 120);
      if (scene) rad.scene = scene;
      if (ms !== undefined) rad.ms = Math.round(ms);
      ko.push(rad);
      if (ko.length >= max) tomma();
    },
    tomma,
  };
}

/** Skärmens storlek i grova klasser, inte i pixlar. */
export function skarmklass(bredd: number): string {
  return bredd < 600 ? "mobil" : bredd < 1024 ? "surfplatta" : "dator";
}

/** Vad ett klick gällde: data-spar om det finns, annars knappens namn. Aldrig innehållet i ett textfält. */
export function klickMal(el: Element | null): string | null {
  if (!el) return null;
  const markt = el.closest("[data-spar]");
  if (markt) return markt.getAttribute("data-spar");
  const k = el.closest("button, a, summary, [role=button], label");
  if (!k) return null;
  if (k.closest("input, textarea, select")) return null;
  const namn = k.getAttribute("aria-label") || k.textContent || "";
  const typ = k.tagName === "A" ? "länk" : k.tagName === "SUMMARY" ? "detalj" : "knapp";
  const t = namn.replace(/\s+/g, " ").trim().slice(0, 80);
  return t ? `${typ}:${t}` : null;
}

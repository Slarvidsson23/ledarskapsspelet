// Taggar med färg per kategori. Färgen är bara ett stöd för ögat: texten står alltid i taggen och har
// textfärg, så att kontrasten håller i alla teman. En tagg med onClick är en knapp som filtrerar.
import type { CSSProperties } from "react";
import { BEGREPP_KATEGORIER, course } from "@ledarskapsspelet/content";
import { poster, type Klass } from "@ledarskapsspelet/ramverk";

/** Mellantoner som syns mot både ljus och mörk yta. Används för kant och svag ton, aldrig för text. */
const PALETT = [
  "#3d6fb6",
  "#b5523b",
  "#2f8a6b",
  "#8a5bb0",
  "#b8862b",
  "#2b8a9a",
  "#b04a7a",
  "#6a7d2b",
  "#4a5bbd",
  "#a0603a",
  "#3a8a3a",
  "#7a6a5a",
];

const OMRADEN = [...new Set(poster.map((p) => p.omrade))];
export const omradeFarg = (o: string) => PALETT[Math.max(0, OMRADEN.indexOf(o)) % PALETT.length]!;

export const KLASSFARG: Record<Klass, string> = {
  A: "#2f8a6b",
  B: "#3d6fb6",
  C: "#8a5bb0",
  D: "#b8862b",
  V: "#b5523b",
};

const ARENOR = Object.keys(course.arenas ?? {});
export const arenaFarg = (a: string) => PALETT[(ARENOR.indexOf(a) + 2) % PALETT.length]!;

export const kategoriFarg = (k: string) =>
  PALETT[(BEGREPP_KATEGORIER.indexOf(k as never) + 5) % PALETT.length]!;

export const SLAGFARG: Record<string, string> = {
  person: "#b04a7a",
  fall: "#3d6fb6",
  forskning: "#2f8a6b",
  begrepp: "#b8862b",
  sida: "#7a6a5a",
};

export function Tagg({
  farg,
  children,
  vald,
  onClick,
  title,
  href,
}: {
  farg: string;
  children: React.ReactNode;
  vald?: boolean;
  onClick?: () => void;
  title?: string;
  /** En tagg med href är en länk, till exempel till registret filtrerat på taggen. */
  href?: string;
}) {
  const stil = { "--k": farg } as CSSProperties;
  if (href)
    return (
      <a className="tg tg-lank" style={stil} title={title} href={href}>
        {children}
      </a>
    );
  if (!onClick)
    return (
      <span className="tg" style={stil} title={title}>
        {children}
      </span>
    );
  return (
    <button
      type="button"
      className={vald ? "tg vald" : "tg"}
      style={stil}
      aria-pressed={vald ?? false}
      onClick={onClick}
      title={title}
    >
      {children}
    </button>
  );
}

/** Raden med aktiva filter, var och ett med en knapp som tar bort det. */
export function AktivaFilter({
  filter,
  ta,
  rensa,
}: {
  filter: { nyckel: string; etikett: string; farg: string }[];
  ta: (nyckel: string) => void;
  rensa: () => void;
}) {
  if (filter.length === 0) return null;
  return (
    <div className="aktiva-filter" role="group" aria-label="Aktiva filter">
      <span className="small">Visar bara:</span>
      {filter.map((f) => (
        <button
          key={f.nyckel}
          type="button"
          className="tg vald"
          style={{ "--k": f.farg } as CSSProperties}
          onClick={() => ta(f.nyckel)}
          aria-label={`Ta bort filtret ${f.etikett}`}
        >
          {f.etikett} <span aria-hidden="true">✕</span>
        </button>
      ))}
      <button type="button" className="btn link small" onClick={rensa}>
        Rensa alla
      </button>
    </div>
  );
}

/** Länk till registret filtrerat på en tagg, till exempel arena, forskningsområde eller begreppskategori. */
export const registerLank = (dim: string, varde: string) => `#register-${dim}-${encodeURIComponent(varde)}`;
/** Länk till kurserna filtrerade på färdighet, arena, typ eller roll. */
export const kursLank = (dim: "fardighet" | "arena" | "typ" | "roll", varde: string) =>
  `#kurser-${dim}-${encodeURIComponent(varde)}`;

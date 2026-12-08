// Bildvärlden, första steget: ett gemensamt formspråk i linjer för arenorna och ett porträttmärke per person.
// Inga riktiga porträtt och inget lånat uttryck. Färgerna är dämpade och följer temat.

const ARENA: Record<string, { fa: string; linjer: string }> = {
  // Lager och kontor: hallens tak, portar och ett fönsterband.
  naringsliv: {
    fa: "#2f6f62",
    linjer: "M6 44 L6 22 L32 10 L58 22 L58 44 M14 44 L14 30 L24 30 L24 44 M34 30 L52 30 M34 36 L52 36",
  },
  // Offentlig sektor: en byggnad med pelare.
  offentlig: {
    fa: "#3c5a8a",
    linjer: "M8 44 L56 44 M10 20 L32 10 L54 20 Z M14 22 L14 40 M24 22 L24 40 M40 22 L40 40 M50 22 L50 40",
  },
  // Förening: ett bord med stolar runt.
  forening: {
    fa: "#6b4e8f",
    linjer:
      "M14 30 L50 30 M20 30 L20 42 M44 30 L44 42 M10 24 A4 4 0 1 0 10.1 24 M54 24 A4 4 0 1 0 54.1 24 M32 18 A4 4 0 1 0 32.1 18",
  },
  // Idrott: planens linjer och mittcirkel.
  idrott: {
    fa: "#8a5a12",
    linjer: "M6 12 L58 12 L58 44 L6 44 Z M32 12 L32 44 M32 22 A6 6 0 1 0 32.1 22 M6 22 L14 22 L14 34 L6 34",
  },
  // Familj: ett hus med ett upplyst fönster.
  familj: {
    fa: "#8a3a2b",
    linjer: "M10 44 L10 24 L32 10 L54 24 L54 44 Z M26 44 L26 32 L38 32 L38 44 M42 24 L48 24 L48 30 L42 30 Z",
  },
  relationer: { fa: "#7a2f4f", linjer: "M20 26 A8 8 0 1 0 20.1 26 M44 26 A8 8 0 1 0 44.1 26 M26 30 L38 30" },
  sjalv: { fa: "#4a5a2b", linjer: "M32 20 A8 8 0 1 0 32.1 20 M18 44 Q32 26 46 44" },
};

/** Ett emblem för en arena. Dekorativt: namnet står alltid i text bredvid. */
export function ArenaEmblem({ arena, storlek = 40 }: { arena: string; storlek?: number }) {
  const a = ARENA[arena] ?? ARENA.naringsliv!;
  return (
    <svg
      className="arena-emblem"
      width={storlek}
      height={(storlek * 52) / 64}
      viewBox="0 0 64 52"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d={a.linjer}
        fill="none"
        stroke={a.fa}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const TONER = ["#2f6f62", "#3c5a8a", "#6b4e8f", "#8a5a12", "#8a3a2b", "#4a5a2b", "#7a2f4f", "#2b5a6b"];

function ton(id: string) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 997;
  return TONER[h % TONER.length]!;
}

/** Porträttmärke: initialer på en ton som hör till personen. Dekorativt: namnet står alltid bredvid. */
export function Portratt({ id, namn, storlek = 40 }: { id: string; namn: string; storlek?: number }) {
  const init = namn
    .split(" ")
    .slice(0, 2)
    .map((d) => d[0])
    .join("");
  return (
    <span
      className="portratt"
      aria-hidden="true"
      style={{ width: storlek, height: storlek, background: ton(id), fontSize: storlek * 0.38 }}
    >
      {init}
    </span>
  );
}

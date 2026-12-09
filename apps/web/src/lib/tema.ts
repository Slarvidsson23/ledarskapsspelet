// Färgtema. Tre varianter av samma tokens (se app.css). "auto" följer systemets ljusa eller mörka läge.
// Valet sparas bara i den här webbläsaren och påverkar ingenting i spelet.

export type Tema = "auto" | "papper" | "nattbla" | "kvall";

export const TEMAN: { id: Tema; namn: string; text: string }[] = [
  {
    id: "auto",
    namn: "Automatiskt",
    text: "Papper och bläck på dagen, Kvällsläsning när enheten är i mörkt läge.",
  },
  { id: "papper", namn: "Papper och bläck", text: "Varm papperston och bläckgrönt." },
  { id: "nattbla", namn: "Nattblå pärm", text: "Ljust papper och nattblått." },
  { id: "kvall", namn: "Kvällsläsning", text: "Mörk, varm grund och salviagrönt." },
];

const NYCKEL = "ll-tema";

export function lasTema(): Tema {
  try {
    const t = localStorage.getItem(NYCKEL);
    return TEMAN.some((x) => x.id === t) ? (t as Tema) : "auto";
  } catch {
    return "auto";
  }
}

export function sattTema(t: Tema) {
  try {
    if (t === "auto") localStorage.removeItem(NYCKEL);
    else localStorage.setItem(NYCKEL, t);
  } catch {
    // Utan lagring gäller valet bara tills sidan laddas om.
  }
  tillampaTema(t);
}

export function tillampaTema(t: Tema = lasTema()) {
  if (typeof document === "undefined") return;
  const el = document.documentElement;
  if (t === "auto") el.removeAttribute("data-tema");
  else el.setAttribute("data-tema", t);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    const bg = getComputedStyle(el).getPropertyValue("--bg").trim();
    if (bg) meta.setAttribute("content", bg);
  }
}

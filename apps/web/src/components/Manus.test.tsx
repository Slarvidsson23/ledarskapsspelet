// Manusläsningen: en väg i adressen, villkor före starten och samma väg tillbaka utan spelprofil.
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { view } from "@ledarskapsspelet/engine";
import { course } from "@ledarskapsspelet/content";
import { Manus, lasVag, skrivVag, spelaVag } from "./Manus.tsx";

describe("manusläsning", () => {
  it("vägen och villkoren går fram och tillbaka genom adressen", () => {
    const v = { fall: "PB1", val: ["vidare"], villkor: "vet h1_pappa_vill\nh1_vag = fragat" };
    const h = skrivVag(v);
    expect(h.startsWith("manus-PB1~vidare?")).toBe(true);
    expect(lasVag(h.slice("manus-".length))).toEqual(v);
  });

  it("villkoren ändrar vad scenen säger, som i spelet", () => {
    const med = spelaVag({ fall: "PB1", val: ["vidare"], villkor: "vet h1_pappa_vill\nh1_vag = fragat" });
    const utan = spelaVag({ fall: "PB1", val: ["vidare"], villkor: "" });
    const text = (g: typeof med.game) =>
      view(course, g)
        .paragraphs.map((p) => p.text)
        .join(" ");
    expect(text(med.game)).toMatch(/frågade det yngsta barnet/);
    expect(text(med.game)).toMatch(/tre punkter på baksidan av ett kuvert/);
    expect(text(utan.game)).toMatch(/det inte går längre/);
  });

  it("ett val som inte finns stoppar vägen med ett besked", () => {
    const r = spelaVag({ fall: "PB1", val: ["finns_inte"], villkor: "" });
    expect(r.fel).toMatch(/finns inte/);
    expect(r.spelade).toBe(0);
  });

  it("sidan visar scenen, valens id och en väg tillbaka", () => {
    const goto = vi.fn();
    render(<Manus post="PB1~vidare" goto={goto} />);
    expect(screen.getByRole("heading", { level: 1, name: "Bengts vecka" })).toBeInTheDocument();
    expect(screen.getByText(/PB1\.mitt/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ett steg tillbaka" })).toHaveAttribute("href", "#manus-PB1");
  });
});

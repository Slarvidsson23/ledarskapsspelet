import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { Fall, KategoriMarke, Relaterat, Ruta, StegMarke } from "./Design.tsx";

afterEach(cleanup);

describe("formspråket", () => {
  it("märken har en förklaring som skärmläsare når, inte bara färg", () => {
    render(<KategoriMarke id="samverkan" />);
    const tips = screen.getByText("Samverkan och att leda genom andra").closest(".tips")!;
    const id = tips.getAttribute("aria-describedby")!;
    expect(document.getElementById(id)?.textContent).toMatch(/^Samverkan och att leda genom andra: /);
    expect(tips.getAttribute("tabindex")).toBe("0");
  });

  it("stegmärket säger steget i text också i kort form", () => {
    render(<StegMarke steg="C" kort />);
    expect(screen.getByText("Steg C")).toBeInTheDocument();
    expect(screen.getByRole("tooltip").textContent).toMatch(/^Steg C: /);
  });

  it("en ruta har en rubrik och en fällbar del går att öppna utan skript", () => {
    render(
      <>
        <Ruta ton="nyckel" rubrik="Det här krävs">
          <p>Innehåll</p>
        </Ruta>
        <Fall rubrik="Mer">
          <p>Dolt</p>
        </Fall>
      </>,
    );
    expect(screen.getByRole("complementary", { name: "Det här krävs" })).toBeInTheDocument();
    expect(screen.getByText("Mer").closest("details")).not.toHaveAttribute("open");
  });

  it("relaterat är en navigering med länkar", () => {
    render(<Relaterat lankar={[{ href: "#kurser", text: "Kurser" }]} />);
    expect(screen.getByRole("navigation", { name: "Relaterat" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Kurser/ }).getAttribute("href")).toBe("#kurser");
  });
});

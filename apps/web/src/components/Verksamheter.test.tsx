import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { replay } from "@ledarskapsspelet/engine";
import { course } from "@ledarskapsspelet/content";
import { SPAR, VERKSAMHETER, Verksamheter, VerksamhetSida, VerksamhetVal } from "./Verksamheter.tsx";

afterEach(cleanup);

const g = replay(course, []);

describe("ingångar per verksamhet", () => {
  it("varje verksamhet finns som arena som ger intyg, och har fall i flera steg", () => {
    for (const v of VERKSAMHETER) {
      expect(course.arenas?.[v.id]?.intyg, v.id).toBe(true);
      render(<VerksamhetSida arena={v.id} game={g} />);
      expect(screen.getAllByRole("region", { name: /^Steg [A-D]$/ }).length, v.id).toBeGreaterThanOrEqual(3);
      cleanup();
    }
  });

  it("sidan för offentlig sektor listar Måndagsmötet i steg A och låter spelaren välja den som ingång", async () => {
    const dispatch = vi.fn(async () => null);
    render(<VerksamhetSida arena="offentlig" game={g} dispatch={dispatch} />);
    expect(screen.getByRole("region", { name: "Steg A" }).textContent).toContain("Måndagsmötet");
    fireEvent.click(screen.getByRole("button", { name: /Gör offentlig sektor till min ingång/ }));
    expect(dispatch).toHaveBeenCalledWith({ kind: "verksamhet", arena: "offentlig" });
  });

  it("valet visar vilken verksamhet som är vald, och ett nytt klick på den tar bort valet", () => {
    const onVal = vi.fn();
    render(<VerksamhetVal valt="idrott" onVal={onVal} />);
    const idrott = screen.getByRole("button", { name: "Idrott och lag" });
    expect(idrott.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(idrott);
    expect(onVal).toHaveBeenCalledWith(null);
    fireEvent.click(screen.getByRole("button", { name: "Näringsliv" }));
    expect(onVal).toHaveBeenCalledWith("naringsliv");
  });

  it("översikten länkar till varje verksamhet", () => {
    render(<Verksamheter game={g} />);
    for (const v of VERKSAMHETER)
      expect(screen.getByRole("link", { name: course.arenas![v.id]!.label }).getAttribute("href")).toBe(
        `#verksamhet-${v.id}`,
      );
  });

  it("offentlig sektor visar spåret i Norrsund med fallen i ordning, och andra verksamheter gör det inte", () => {
    render(<VerksamhetSida arena="offentlig" game={g} />);
    const lista = screen.getByText(SPAR.norrsund!.namn).closest("aside, section, div")!;
    const titlar = [...lista.querySelectorAll(".spar-fall a")].map((a) => a.textContent);
    expect(titlar[0]).toBe("Sagas ärenden");
    expect(titlar.at(-1)).toBe("Hemkomsten");
    expect(titlar).toHaveLength(8);
    cleanup();
    render(<VerksamhetSida arena="idrott" game={g} />);
    expect(screen.queryByText(SPAR.norrsund!.namn)).toBeNull();
  });
});

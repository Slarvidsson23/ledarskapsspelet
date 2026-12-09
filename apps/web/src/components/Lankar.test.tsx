import { afterEach, describe, expect, it } from "vitest";
import { act, cleanup, render, screen } from "@testing-library/react";
import { replay } from "@ledarskapsspelet/engine";
import { course } from "@ledarskapsspelet/content";
import { poster } from "@ledarskapsspelet/ramverk";
import { Register } from "./Register.tsx";
import { Kurser } from "./Kurser.tsx";
import { DiplomSida, MedaljSida, MedaljerSida } from "./Utmarkelser.tsx";
import { MedaljPopup } from "./MedaljPopup.tsx";

afterEach(cleanup);

describe("länkar, medaljer och diplom", () => {
  it("registret öppnas filtrerat på en tagg från adressen", () => {
    const omrade = poster[0]!.omrade;
    render(<Register start={`omrade:${omrade}`} />);
    expect(
      screen.getAllByRole("button", { pressed: true }).some((b) => b.textContent?.includes(omrade)),
    ).toBe(true);
  });

  it("kurserna öppnas filtrerade på en färdighet från adressen", () => {
    const f = Object.keys(course.skills)[0]!;
    render(<Kurser start={`fardighet:${f}`} goto={() => {}} />);
    expect((screen.getByLabelText("Färdighet") as HTMLSelectElement).value).toBe(f);
  });

  it("varje medalj och varje diplom har en egen sida", () => {
    render(<MedaljerSida />);
    expect(
      screen.getAllByRole("link").filter((a) => a.getAttribute("href")?.startsWith("#medalj-")).length,
    ).toBe((course.medals ?? []).length);
    cleanup();
    const m = course.medals![0]!;
    render(<MedaljSida id={m.id} />);
    expect(screen.getByRole("heading", { level: 2 }).textContent).toContain(m.label);
    cleanup();
    const d = course.diplomas![0]!;
    render(<DiplomSida id={d.id} game={replay(course, [])} />);
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe(d.label);
  });

  it("en ny medalj visas i en ruta, men inte de som fanns när sidan laddades", () => {
    const g = replay(course, []);
    const { rerender } = render(<MedaljPopup game={g} />);
    expect(screen.queryByText("Ny medalj")).toBeNull();
    const nyare = { ...g, state: { ...g.state, retries: 5 } };
    act(() => rerender(<MedaljPopup game={nyare} />));
    expect(screen.getByText(/Ny medalj/)).toBeTruthy();
    // Flera nya medaljer visas en i taget, med antalet i rubriken.
    expect(screen.getByText(/Ny medalj · \d+ nya/)).toBeTruthy();
    expect(screen.getByRole("link", { name: "Läs om medaljen" }).getAttribute("href")).toMatch(/^#medalj-/);
  });
});

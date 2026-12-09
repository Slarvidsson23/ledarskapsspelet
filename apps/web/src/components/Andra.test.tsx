import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { replay, view, type GameEvent } from "@ledarskapsspelet/engine";
import { course } from "@ledarskapsspelet/content";
import { SaValdeAndra, valdaScener, type Fordelning } from "./Andra.tsx";
import { Retro } from "./Panels.tsx";
import { lokaltKonto, type Konto } from "../lib/konto.ts";

afterEach(cleanup);

const g0 = replay(course, []);
const forsta = view(course, g0).choices[0]!;
const game = replay(course, [{ kind: "choose", seq: 0, choice: forsta.id } as GameEvent]);
const scen = g0.state.scene;
const andraVal = course.scenes[scen]!.choices!.find((c) => c.id !== forsta.id)!;

describe("så valde andra", () => {
  it("visar andelarna och markerar spelarens eget val", () => {
    expect(valdaScener(game)).toContain(scen);
    const f: Fordelning = { [scen]: { n: 10, val: { [forsta.id]: 3, [andraVal.id]: 7 } } };
    render(<SaValdeAndra game={game} caseId={course.scenes[scen]!.case} fordelning={f} />);
    expect(screen.getByText("Så valde andra")).toBeTruthy();
    expect(screen.getByText("70 %")).toBeTruthy();
    expect(screen.getByText("30 %")).toBeTruthy();
    expect(screen.getByText("· ditt val")).toBeTruthy();
    expect(screen.getByText(/inte vad som var\s+rätt/)).toBeTruthy();
  });

  it("visar inget när servern inte har tillräckligt många val, eller i lokalt läge", () => {
    const { container } = render(
      <SaValdeAndra game={game} caseId={course.scenes[scen]!.case} fordelning={{}} />,
    );
    expect(container.textContent).toBe("");
    const anropa = vi.fn();
    render(
      <Retro
        game={game}
        dispatch={async () => null}
        goto={() => {}}
        konto={{ ...lokaltKonto, anropa } as Konto}
      />,
    );
    expect(anropa).not.toHaveBeenCalled();
  });

  it("hämtar fördelningen för spelarens scener i molnläget", async () => {
    const anropa = vi.fn(async () => ({ fordelning: { [scen]: { n: 5, val: { [forsta.id]: 5 } } } }));
    const konto = { ...lokaltKonto, kind: "moln", anropa } as unknown as Konto;
    render(<Retro game={game} dispatch={async () => null} goto={() => {}} konto={konto} />);
    expect(await screen.findByText("Så valde andra")).toBeTruthy();
    expect(anropa).toHaveBeenCalledWith("konto/valfordelning", { scener: [scen] });
  });
});

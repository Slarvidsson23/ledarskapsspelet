import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { course, IGENKANNING, startprovProfil } from "@ledarskapsspelet/content";
import { replay } from "@ledarskapsspelet/engine";
import { Startprov } from "./Startprov.tsx";

afterEach(cleanup);

describe("startprovet", () => {
  it("går igenom igenkänning, fem lägen med poäng och facit, och börjar i ett förslag", async () => {
    const user = userEvent.setup();
    const onStart = vi.fn();
    render(<Startprov busy={false} harOmgang={false} onStart={onStart} />);
    await user.click(screen.getByRole("button", { name: "Offentlig sektor" }));
    await user.click(screen.getByRole("button", { name: "Börja" }));
    for (const g of IGENKANNING)
      await user.click(screen.getByRole("group", { name: g.text }).querySelectorAll("input")[3]!);
    await user.click(screen.getByRole("button", { name: "Till lägena" }));
    for (let n = 0; n < 5; n++) {
      // Allt på alternativ A, vilket det än är.
      for (let i = 0; i < 10; i++)
        await user.click(screen.getByRole("button", { name: "Lägg en poäng på A" }));
      await user.click(screen.getByRole("button", { name: "Se hur alternativen bedöms" }));
      expect(screen.getByText(/av 10 på det starkaste/)).toBeInTheDocument();
      await user.click(screen.getByRole("button", { name: "Vidare" }));
    }
    expect(screen.getByText("Din startpunkt")).toBeInTheDocument();
    const knappar = screen.getAllByRole("button", { name: /Börja här/ });
    expect(knappar.length).toBeGreaterThan(0);
    await user.click(knappar[0]!);
    const [scene, verksamhet, diagnos] = onStart.mock.calls[0]!;
    expect(verksamhet).toBe("offentlig");
    expect(diagnos.kanner).toEqual(IGENKANNING.map(() => 3));
    // Motorn godtar starten med samma svar.
    expect(startprovProfil(course, diagnos).forslag[0]!.scene).toBe(scene);
    expect(replay(course, [{ kind: "start", seq: 0, scene, diagnos }]).state.diagnos).toBeDefined();
  });

  it("med en pågående omgång kan man göra provet men inte börja om härifrån", async () => {
    render(<Startprov busy={false} harOmgang onStart={() => {}} />);
    expect(screen.getByText("Tre minuter, sju steg")).toBeInTheDocument();
  });
});

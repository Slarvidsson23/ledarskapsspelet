import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { replay, type Observation } from "@ledarskapsspelet/engine";
import { course } from "@ledarskapsspelet/content";
import { DinResa, duArHar, resanNivaer } from "./DinResa.tsx";

afterEach(cleanup);

const g = replay(course, []);

describe("din resa", () => {
  it("visar alla sexton nivåer, alla med innehåll", () => {
    const rader = resanNivaer(g);
    expect(rader).toHaveLength(16);
    // Alla nivåer har innehåll nu, och en ny spelare har inte påbörjat någon.
    for (const r of rader) expect(r.status, r.id).toBe("ej");
  });

  it("en ny spelare börjar på nivå 1, och diplom nämns bara på steg C och D", () => {
    expect(duArHar(resanNivaer(g))?.nr).toBe(1);
    render(<DinResa game={g} />);
    expect(screen.getByText(/Du är här:/).parentElement?.textContent).toContain("nivå 1, Se vad som händer");
    expect(screen.getAllByText(/Inget diplom på det här steget/)).toHaveLength(2);
  });

  it("den som visat nivå 1 i två fall, varav ett prov, går vidare till nivå 2", () => {
    const obs = (krit: string, fall: string, mode: "ovning" | "prov", seq: number): Observation => ({
      skill: "F5",
      crit: krit,
      level: "visat",
      why: "",
      seq,
      scene: `${fall}.start`,
      case: fall,
      mode,
      supported: false,
      basis: [],
      clock: 0,
      rules: "x",
      attempt: 1,
    });
    const observations = ["O1", "O2", "O3"].flatMap((k, i) => [
      obs(k, "A1", "ovning", i * 2),
      obs(k, "A2", "prov", i * 2 + 1),
    ]);
    const med = { ...g, state: { ...g.state, observations } };
    const rader = resanNivaer(med);
    expect(rader[0]!.status).toBe("visad");
    expect(duArHar(rader)?.nr).toBe(2);
  });
});

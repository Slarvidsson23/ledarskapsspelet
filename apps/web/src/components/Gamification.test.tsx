import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { mottaPersoner, replay, type Observation } from "@ledarskapsspelet/engine";
import { course } from "@ledarskapsspelet/content";
import { Persongalleri } from "./Utveckling.tsx";
import { Retro } from "./Panels.tsx";

afterEach(cleanup);

const g = replay(course, []);
const antal = Object.keys(course.characters).filter((id) => id !== "du").length;

describe("persongalleriet och kalibreringen", () => {
  it("galleriet visar hur många personer som finns och tomma platser för dem som inte mötts", () => {
    render(<Persongalleri game={g} goto={() => {}} />);
    const motta = mottaPersoner(course, g.state).length;
    expect(screen.getByText(new RegExp(`^${motta} av ${antal} personer`))).toBeTruthy();
    expect(screen.getByText(`Och ${antal - motta - 12} till att möta.`)).toBeTruthy();
  });

  it("återblicken visar kalibreringen när säkerheten angetts före minst tre val", () => {
    const obs = (sakerhet: number, i: number): Observation => ({
      skill: "F1",
      crit: "K1",
      level: "visat",
      why: "",
      seq: i,
      scene: "S1.start",
      case: "S1",
      mode: "prov",
      supported: false,
      basis: [],
      clock: 0,
      rules: "x",
      attempt: 1,
      sakerhet,
    });
    const med = { ...g, state: { ...g.state, observations: [obs(90, 1), obs(85, 2), obs(30, 3)] } };
    render(<Retro game={med} dispatch={async () => null} goto={() => {}} />);
    expect(screen.getByText("Stämmer din säkerhet?")).toBeTruthy();
    cleanup();
    render(<Retro game={g} dispatch={async () => null} goto={() => {}} />);
    expect(screen.queryByText("Stämmer din säkerhet?")).toBeNull();
  });
});

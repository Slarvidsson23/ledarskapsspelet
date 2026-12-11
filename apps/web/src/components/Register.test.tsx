import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Register } from "./Register.tsx";

afterEach(cleanup);

describe("registret", () => {
  it("behåller sökordet när man kommer tillbaka", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<Register />);
    await user.type(screen.getByLabelText("Sök i registret"), "trygghet");
    unmount();
    render(<Register />);
    expect(screen.getByLabelText("Sök i registret")).toHaveValue("trygghet");
  });

  it("en länk med filter börjar från filtret, inte från det sparade läget", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<Register />);
    await user.type(screen.getByLabelText("Sök i registret"), "trygghet");
    unmount();
    render(<Register start="slag:fall" />);
    expect(screen.getByLabelText("Sök i registret")).toHaveValue("");
  });
});

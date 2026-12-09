import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Admin, AdminPanel, tillCsv, type Hamta } from "./Admin.tsx";
import { lokaltKonto } from "../lib/konto.ts";
import { detalj, oversikt } from "./Admin.fixtur.ts";

afterEach(cleanup);

function fejkHamta() {
  return vi.fn(async (path: string) => {
    if (path === "admin/oversikt") return oversikt;
    if (path === "admin/person") return detalj;
    if (path === "admin/notera") return { ok: true };
    if (path === "admin/grupp") return { grupp: { namn: "Höst", kod: "HXST42" } };
    throw new Error(path);
  }) as unknown as Hamta & ReturnType<typeof vi.fn>;
}

describe("administrationen", () => {
  it("visar nyckeltal och det som behöver ses över först", async () => {
    render(<AdminPanel hamta={fejkHamta()} />);
    expect(await screen.findByText("spelare")).toBeInTheDocument();
    expect(screen.getByText("spelare").previousSibling).toHaveTextContent("12");
    expect(screen.getByText(/5 inloggade · 7 gäster/)).toBeInTheDocument();
    const forst = screen.getByRole("region", { name: "Att titta på först" });
    expect(within(forst).getByText(/4 av 12 har stannat/)).toBeInTheDocument();
  });

  it("filtrerar avvikelser och sparar en notering", async () => {
    const user = userEvent.setup();
    const hamta = fejkHamta();
    render(<AdminPanel hamta={hamta} />);
    await user.click(await screen.findByRole("button", { name: /Avvikelser/ }));
    expect(screen.getAllByRole("listitem").length).toBeGreaterThanOrEqual(2);
    await user.click(screen.getByRole("button", { name: /Person \(1\)/ }));
    expect(screen.queryByText(/4 av 12 har stannat/)).not.toBeInTheDocument();
    expect(screen.getByText("Alma: 4,5 s per val.")).toBeInTheDocument();
    await user.selectOptions(screen.getByLabelText("Visa"), "Nya och noterade");
    const kort = screen.getByText("Alma: 4,5 s per val.").closest("li")!;
    await user.selectOptions(within(kort).getByLabelText("Status"), "atgardad");
    await user.type(within(kort).getByLabelText("Anteckning"), "Pratat med Alma");
    await user.click(within(kort).getByRole("button", { name: "Spara" }));
    expect(hamta).toHaveBeenCalledWith("admin/notera", {
      nyckel: "person-snabb:00000000-0000-0000-0000-000000000001",
      status: "atgardad",
      notering: "Pratat med Alma",
    });
  });

  it("går från personlistan till en persons tidslinje", async () => {
    const user = userEvent.setup();
    render(<AdminPanel hamta={fejkHamta()} />);
    await user.click(await screen.findByRole("button", { name: "Personer" }));
    await user.click(screen.getByRole("button", { name: "Alma" }));
    expect(await screen.findByRole("heading", { name: "Alma" })).toBeInTheDocument();
    expect(screen.getByText("Du frågar Samira.")).toBeInTheDocument();
    expect(screen.getByText("Jag ville förstå först.")).toBeInTheDocument();
    expect(screen.getByText(/hem → spela/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "‹ Alla personer" }));
    expect(screen.getByRole("columnheader", { name: "Grupp" })).toBeInTheDocument();
  });

  it("visar valfördelningen i en scen och reglerna", async () => {
    const user = userEvent.setup();
    render(<AdminPanel hamta={fejkHamta()} />);
    await user.click(await screen.findByRole("button", { name: "Scener" }));
    await user.click(screen.getByRole("button", { name: /Rapporten till Hallbergs/ }));
    expect(screen.getByText("Fråga Samira")).toBeInTheDocument();
    expect(screen.getByText("15 (75 %)")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Så bedöms det" }));
    expect(screen.getByText("Mediantiden per val är under 6 sekunder.")).toBeInTheDocument();
  });

  it("skapar en testgrupp med kod och inbjudningslänk", async () => {
    const user = userEvent.setup();
    render(<AdminPanel hamta={fejkHamta()} />);
    await user.click(await screen.findByRole("button", { name: "Grupper" }));
    await user.type(screen.getByLabelText("Namn"), "Höst");
    await user.click(screen.getByRole("button", { name: "Skapa grupp" }));
    expect(await screen.findByText(/\?grupp=HXST42/)).toBeInTheDocument();
  });

  it("utan behörighet eller i lokalt läge visas ingen data", () => {
    render(<Admin konto={lokaltKonto} lage={{ kind: "lokal" }} />);
    expect(screen.getByText(/kräver molnläget/)).toBeInTheDocument();
    cleanup();
    render(
      <Admin
        konto={lokaltKonto}
        lage={{
          kind: "moln",
          userId: "u1",
          email: "a@b.se",
          vantar: null,
          anonym: false,
          profil: null,
          admin: false,
        }}
      />,
    );
    expect(screen.getByText(/pilotens administratörer/)).toBeInTheDocument();
    expect(screen.getByText(/insert into public.admin_user/)).toBeInTheDocument();
  });

  it("CSV-exporten citerar fält med semikolon och citattecken", () => {
    expect(tillCsv([{ a: "x;y", b: 'sa "hej"', c: null }])).toBe('a;b;c\n"x;y";"sa ""hej""";');
  });
});

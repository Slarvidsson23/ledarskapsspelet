import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { KontoKort, SamtyckeFraga } from "./Konto.tsx";
import { lokaltKonto, type Konto, type KontoLage, type Profil } from "../lib/konto.ts";

afterEach(cleanup);

const profil: Profil = { visningsnamn: null, samtycke: null, grupp: null };
const gast: KontoLage = {
  kind: "moln",
  userId: "u1",
  email: null,
  vantar: null,
  anonym: true,
  profil,
  admin: false,
};

function fejk(over: Partial<Konto> = {}): Konto {
  return {
    ...lokaltKonto,
    kind: "moln",
    sparaProfil: vi.fn(async (a) => ({
      ...profil,
      ...(a.samtycke !== undefined ? { samtycke: a.samtycke } : {}),
    })),
    kopplaEpost: vi.fn(async () => "skickat" as const),
    loggaIn: vi.fn(async () => {}),
    verifiera: vi.fn(async () => {}),
    ...over,
  };
}

describe("kontot", () => {
  it("en gäst sparar profilen med e-post och bekräftar med koden", async () => {
    const user = userEvent.setup();
    const konto = fejk();
    const uppdatera = vi.fn();
    render(<KontoKort konto={konto} lage={gast} uppdatera={uppdatera} sattProfil={() => {}} />);
    expect(screen.getByText(/Du spelar som/)).toHaveTextContent("gäst");
    await user.click(screen.getByRole("button", { name: "Spara profilen med e-post" }));
    await user.type(screen.getByLabelText("E-post"), "alma@exempel.se");
    await user.click(screen.getByRole("button", { name: "Spara med e-post" }));
    expect(konto.kopplaEpost).toHaveBeenCalledWith("alma@exempel.se");
    expect(await screen.findByText(/Vi har skickat ett mejl till/)).toBeInTheDocument();
    await user.type(screen.getByLabelText("Koden från mejlet"), "123 456");
    await user.click(screen.getByRole("button", { name: "Bekräfta" }));
    expect(konto.verifiera).toHaveBeenCalledWith("alma@exempel.se", "123 456", "koppla");
    expect(uppdatera).toHaveBeenCalled();
  });

  it("finns adressen redan erbjuds inloggning, med en varning om gästomgången", async () => {
    const user = userEvent.setup();
    const konto = fejk({ kopplaEpost: vi.fn(async () => "finns" as const) });
    render(<KontoKort konto={konto} lage={gast} uppdatera={() => {}} sattProfil={() => {}} />);
    await user.click(screen.getByRole("button", { name: "Spara profilen med e-post" }));
    await user.type(screen.getByLabelText("E-post"), "alma@exempel.se");
    await user.click(screen.getByRole("button", { name: "Spara med e-post" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(/finns redan ett konto/);
    await user.click(screen.getByRole("button", { name: "Skicka kod" }));
    expect(konto.loggaIn).toHaveBeenCalledWith("alma@exempel.se");
  });

  it("en inloggad ser sin adress och kan logga ut; en administratör får en länk", async () => {
    const user = userEvent.setup();
    const loggaUt = vi.fn(async () => {});
    render(
      <KontoKort
        konto={fejk({ loggaUt })}
        lage={{ ...gast, anonym: false, email: "alma@exempel.se", admin: true }}
        uppdatera={() => {}}
        sattProfil={() => {}}
      />,
    );
    expect(screen.getByText("alma@exempel.se")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Administration" })).toHaveAttribute("href", "#admin");
    await user.click(screen.getByRole("button", { name: "Logga ut" }));
    expect(loggaUt).toHaveBeenCalled();
  });

  it("samtycket frågas en gång och sparas", async () => {
    const user = userEvent.setup();
    const konto = fejk();
    const satt = vi.fn();
    render(<SamtyckeFraga konto={konto} sattProfil={satt} />);
    await user.click(screen.getByRole("button", { name: "Nej, tack" }));
    expect(konto.sparaProfil).toHaveBeenCalledWith({ samtycke: false });
    expect(satt).toHaveBeenCalledWith(expect.objectContaining({ samtycke: false }));
  });

  it("i lokalt läge finns ingen inloggning", () => {
    render(
      <KontoKort konto={lokaltKonto} lage={{ kind: "lokal" }} uppdatera={() => {}} sattProfil={() => {}} />,
    );
    expect(screen.getByText(/lokalt läge/)).toBeInTheDocument();
  });
});

import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { GruppKort } from "./Gemenskap.tsx";
import { lokaltKonto, type Konto, type KontoLage } from "../lib/konto.ts";

afterEach(cleanup);

const lage = (grupp: { namn: string; kod: string } | null): KontoLage => ({
  kind: "moln",
  userId: "u1",
  email: null,
  vantar: null,
  anonym: true,
  profil: { visningsnamn: null, samtycke: true, grupp },
  admin: false,
});

describe("din grupp", () => {
  it("syns inte i lokalt läge", () => {
    const { container } = render(
      <GruppKort konto={lokaltKonto} lage={{ kind: "lokal" }} uppdatera={() => {}} />,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("en spelare utan grupp skapar en och läser in profilen på nytt", async () => {
    const user = userEvent.setup();
    const anropa = vi.fn(async () => ({ grupp: { namn: "Fredagslaget", kod: "ABC234" } }));
    const uppdatera = vi.fn();
    render(
      <GruppKort
        konto={{ ...lokaltKonto, kind: "moln", anropa } as Konto}
        lage={lage(null)}
        uppdatera={uppdatera}
      />,
    );
    await user.type(screen.getByLabelText("Gruppens namn"), "Fredagslaget");
    await user.click(screen.getByRole("button", { name: "Skapa gruppen" }));
    expect(anropa).toHaveBeenCalledWith("konto/grupp/skapa", { namn: "Fredagslaget" });
    expect(uppdatera).toHaveBeenCalled();
  });

  it("i en grupp visas koden och flödet med alias", async () => {
    const anropa = vi.fn(async () => ({
      flode: {
        grupp: "Fredagslaget",
        egen: true,
        medlemmar: 4,
        rader: [
          {
            alias: "Räven",
            du: false,
            klara: 4,
            medaljer: 9,
            diplom: 1,
            utveckling: 0.5,
            senast: "2026-12-10",
          },
          {
            alias: "Ugglan",
            du: true,
            klara: 2,
            medaljer: 5,
            diplom: 0,
            utveckling: null,
            senast: "2026-12-09",
          },
        ],
      },
    }));
    render(
      <GruppKort
        konto={{ ...lokaltKonto, kind: "moln", anropa } as Konto}
        lage={lage({ namn: "Fredagslaget", kod: "ABC234" })}
        uppdatera={() => {}}
      />,
    );
    expect(screen.getByText("ABC234")).toBeInTheDocument();
    expect(await screen.findByText("Räven")).toBeInTheDocument();
    expect(screen.getByText("Ni är 4 i gruppen.", { exact: false })).toBeInTheDocument();
  });
});

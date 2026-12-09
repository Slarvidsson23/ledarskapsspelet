import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { replay } from "@ledarskapsspelet/engine";
import { course } from "@ledarskapsspelet/content";
import { GruppMal, PoangKort } from "./Poang.tsx";
import { lokaltKonto, type Konto, type KontoLage, type Profil } from "../lib/konto.ts";

afterEach(cleanup);

const game = replay(course, []);
const profil: Profil = { visningsnamn: null, samtycke: null, grupp: null, alias: null, topplista: false };
const moln: KontoLage = {
  kind: "moln",
  userId: "u1",
  email: null,
  vantar: null,
  anonym: true,
  profil,
  admin: false,
};

describe("poängen", () => {
  it("i lokalt läge visas bara de egna poängen", () => {
    render(<PoangKort game={game} konto={lokaltKonto} lage={{ kind: "lokal" }} sattProfil={() => {}} />);
    expect(screen.getByRole("heading", { name: "Poäng" })).toBeTruthy();
    expect(screen.getByText(/aldrig ur hur berättelsen slutade/)).toBeTruthy();
    expect(screen.queryByRole("table")).toBeNull();
  });

  it("i molnläget väljer spelaren att synas med ett alias och ser sin rad", async () => {
    const user = userEvent.setup();
    const anropa = vi.fn(async (path: string) =>
      path === "konto/topplista"
        ? {
            rader: [{ plats: 1, alias: "Älgen", utveckling: 0.5, total: 30, fall: 5, du: true }],
            antal: 1,
            din_plats: 1,
          }
        : { poang: null },
    );
    const sparaProfil = vi.fn(async (a: Record<string, unknown>) => ({ ...profil, ...a }) as Profil);
    const konto: Konto = { ...lokaltKonto, kind: "moln", anropa: anropa as Konto["anropa"], sparaProfil };
    render(<PoangKort game={game} konto={konto} lage={moln} sattProfil={() => {}} />);
    await user.type(screen.getByLabelText(/Alias/), "Älgen");
    await user.click(screen.getByRole("button", { name: "Synas på topplistan" }));
    expect(sparaProfil).toHaveBeenCalledWith({ alias: "Älgen", topplista: true });
    expect(anropa).toHaveBeenCalledWith("konto/poang", {});
    expect(await screen.findByText("(du)")).toBeTruthy();
    expect(screen.getByText(/du är nummer 1/)).toBeTruthy();
  });

  it("den som är med i en testgrupp kan byta till gruppens lista", async () => {
    const user = userEvent.setup();
    const anropa = vi.fn(async (path: string, body: Record<string, unknown>) =>
      path === "konto/topplista"
        ? { rader: [], antal: 0, din_plats: null, grupp: body.grupp ? "Pilot höst" : null }
        : { poang: null },
    );
    const konto: Konto = { ...lokaltKonto, kind: "moln", anropa: anropa as Konto["anropa"] };
    const iGrupp: KontoLage = { ...moln, profil: { ...profil, grupp: { namn: "Pilot höst", kod: "HOST1" } } };
    render(<PoangKort game={game} konto={konto} lage={iGrupp} sattProfil={() => {}} />);
    await user.click(screen.getByRole("button", { name: "Pilot höst" }));
    expect(anropa).toHaveBeenCalledWith("konto/topplista", { grupp: true });
    expect(await screen.findByText("Ingen i Pilot höst har valt att synas på listan än.")).toBeTruthy();
  });

  it("gruppmålet visar summan från tre spelare och annars bara antalet", async () => {
    const med = (gruppmal: unknown) =>
      ({ ...lokaltKonto, kind: "moln", anropa: vi.fn(async () => ({ gruppmal })) }) as unknown as Konto;
    render(<GruppMal konto={med({ grupp: "Pilot höst", mal: 40, spelare: 4, klara: 10 })} />);
    expect(await screen.findByText("10 av 40")).toBeTruthy();
    expect(screen.getByRole("meter")).toBeTruthy();
    cleanup();
    render(<GruppMal konto={med({ grupp: "Pilot höst", mal: 40, spelare: 2, klara: null })} />);
    expect(await screen.findByText(/minst tre är med i gruppen\. Nu är ni 2/)).toBeTruthy();
    expect(screen.queryByRole("meter")).toBeNull();
  });
});

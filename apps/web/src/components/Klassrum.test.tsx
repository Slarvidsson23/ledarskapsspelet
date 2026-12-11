import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { course } from "@ledarskapsspelet/content";
import { bedomAlternativ, gruppFall, gruppSpel, gruppSteg } from "@ledarskapsspelet/engine";
import { GruppPass, GruppStart, type KlassrumLage } from "./Klassrum.tsx";
import { KontoFel, lokaltKonto, type Konto } from "../lib/konto.ts";

afterEach(cleanup);

const fall = gruppFall(course)[0]!.id;
const game = gruppSpel(course, fall, []);
const steg = gruppSteg(course, game, fall);

function lage(over: Partial<KlassrumLage> = {}): KlassrumLage {
  return {
    kod: "K7QM2P",
    fall,
    titel: "Fallet",
    steg: 0,
    runda: 0,
    fas: "rosta",
    antal_lag: 0,
    ledare: false,
    deltagare: 4,
    svar: 0,
    valpunkter: 0,
    stegInfo: steg,
    jag: { alias: "Ugglan", lag: null, synas: false, rost: null, forsta: null, poang: 0 },
    fordelning: null,
    fordelning_forsta: null,
    lag: null,
    lyft: null,
    bedomning: null,
    ...over,
  };
}

function konto(svar: (path: string, body: Record<string, unknown>) => unknown): Konto {
  return { ...lokaltKonto, kind: "moln", anropa: vi.fn(async (p, b) => svar(p, b)) as Konto["anropa"] };
}

describe("gruppläget", () => {
  it("i lokalt läge förklaras att gruppläget kräver spelservern", () => {
    render(<GruppStart konto={lokaltKonto} goto={() => {}} />);
    expect(screen.getByText("Gruppläget kräver molnläget")).toBeInTheDocument();
  });

  it("den som inte gått med får välja alias och går med", async () => {
    const user = userEvent.setup();
    let med = false;
    const k = konto((p) => {
      if (p === "klassrum/ga-med") {
        med = true;
        return { ok: true };
      }
      if (!med) throw new KontoFel("NOT_FOUND", "Gå med i passet först.");
      return { klassrum: lage({ fas: "samlas" }) };
    });
    render(<GruppPass konto={k} kod="K7QM2P" />);
    await user.type(await screen.findByLabelText("Alias i passet"), "Ugglan");
    await user.click(screen.getByRole("button", { name: "Gå med" }));
    expect(k.anropa).toHaveBeenCalledWith("klassrum/ga-med", {
      kod: "K7QM2P",
      alias: "Ugglan",
      synas: false,
    });
    expect(await screen.findByText("Du är med")).toBeInTheDocument();
  });

  it("en deltagare röstar med säkerhet och ser inte bedömningen medan röstningen pågår", async () => {
    const user = userEvent.setup();
    const k = konto(() => ({ klassrum: lage() }));
    render(<GruppPass konto={k} kod="K7QM2P" />);
    const forsta = steg.alternativ[0]!;
    await user.click(await screen.findByText(forsta.label));
    await user.click(screen.getByRole("button", { name: "Rösta" }));
    expect(k.anropa).toHaveBeenCalledWith("klassrum/rosta", { kod: "K7QM2P", val: forsta.id, sakerhet: 50 });
    expect(screen.queryByText("Visat")).not.toBeInTheDocument();
  });

  it("skärmen visar fördelningen och bedömningen, och ledaren låter berättelsen gå vidare", async () => {
    const user = userEvent.setup();
    const [a, b] = steg.alternativ;
    const fordelning = { [a!.id]: 1, [b!.id]: 3 };
    const k = konto((p) =>
      p === "klassrum/lage"
        ? {
            klassrum: lage({
              ledare: true,
              jag: null,
              fas: "visa",
              svar: 4,
              fordelning,
              bedomning: bedomAlternativ(course, game, fall),
            }),
          }
        : { ok: true },
    );
    render(<GruppPass konto={k} kod="K7QM2P" />);
    expect(await screen.findByText("3 röster")).toBeInTheDocument();
    expect(screen.getByText("Att samtala om")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Berättelsen går vidare" }));
    await waitFor(() =>
      expect(k.anropa).toHaveBeenCalledWith("klassrum/styr", { kod: "K7QM2P", gor: "vidare", val: b!.id }),
    );
  });

  it("med färre än tre röster visas ingen fördelning", async () => {
    const k = konto(() => ({ klassrum: lage({ ledare: true, jag: null, fas: "visa", svar: 2 }) }));
    render(<GruppPass konto={k} kod="K7QM2P" />);
    expect(await screen.findByText(/visas när minst tre har röstat/)).toBeInTheDocument();
  });
});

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

  it("utan träffar kan inget pass skapas, och filtret går att rensa", async () => {
    const user = userEvent.setup();
    const k = konto(() => ({ kod: "K7QM2P" }));
    render(<GruppStart konto={k} goto={() => {}} />);
    const knapp = screen.getByRole("button", { name: "Skapa passet" });
    expect(knapp).toBeEnabled();
    expect(screen.getByText(/^Startar/)).toBeInTheDocument();
    await user.type(screen.getByPlaceholderText("Sök fall"), "finns inte alls");
    expect(screen.getByText("Inga fall matchar.")).toBeInTheDocument();
    expect(knapp).toBeDisabled();
    expect(screen.getByText(/Välj ett fall i listan/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Rensa filter" }));
    expect(knapp).toBeEnabled();
  });

  it("utan röster är det ledarens val, och skärmen säger vilket steg passet är i", async () => {
    const k = konto(() => ({ klassrum: lage({ ledare: true, jag: null, fas: "visa", svar: 0 }) }));
    render(<GruppPass konto={k} kod="K7QM2P" />);
    expect(await screen.findByText(/Ledarens val/)).toBeInTheDocument();
    expect(screen.getByText("Samtal")).toHaveAttribute("aria-current", "step");
  });

  it("med analysen efter samtalet visar skärmen samtalsfrågor men ingen bedömning i första rundan", async () => {
    const k = konto(() => ({
      klassrum: lage({ ledare: true, jag: null, fas: "visa", svar: 4, analys_efter: true }),
    }));
    render(<GruppPass konto={k} kod="K7QM2P" />);
    expect(await screen.findByText("Samtal före andra röstningen")).toBeInTheDocument();
    expect(screen.queryByText("Visat")).not.toBeInTheDocument();
  });

  it("den som byter i andra röstningen kan skriva varför", async () => {
    const user = userEvent.setup();
    const [a, b] = steg.alternativ;
    const k = konto(() => ({
      klassrum: lage({
        runda: 1,
        jag: { alias: "Ugglan", lag: null, synas: false, rost: null, forsta: a!.id, poang: 0 },
      }),
    }));
    render(<GruppPass konto={k} kod="K7QM2P" />);
    await user.click(await screen.findByText(b!.label));
    await user.type(screen.getByLabelText(/Vad fick dig att byta/), "Lin visste mer.");
    await user.click(screen.getByRole("button", { name: "Rösta" }));
    expect(k.anropa).toHaveBeenCalledWith("klassrum/rosta", {
      kod: "K7QM2P",
      val: b!.id,
      sakerhet: 50,
      skal: "Lin visste mer.",
    });
  });

  it("slutvyn sammanfattar gruppens väg och ger en fråga att ta med", async () => {
    const [a, b] = steg.alternativ;
    const k = konto(() => ({
      klassrum: lage({
        ledare: true,
        jag: null,
        fas: "slut",
        stegInfo: { ...steg, slut: true, alternativ: [] },
        sammanfattning: [
          {
            titel: steg.titel,
            alternativ: steg.alternativ.map((x) => ({ id: x.id, label: x.label, niva: null })),
            valt: b!.id,
            flest: b!.id,
            fore: { [a!.id]: 3, [b!.id]: 1 },
            efter: { [a!.id]: 1, [b!.id]: 3 },
            svar: 4,
          },
        ],
      }),
    }));
    render(<GruppPass konto={k} kod="K7QM2P" />);
    expect(await screen.findByText("Sammanfattning", { selector: "span" })).toBeInTheDocument();
    expect(screen.getByText(/ändrade sig efter samtalet i en valpunkt/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Avsluta passet/ })).not.toBeInTheDocument();
  });

  it("startskärmen visar en QR-kod till passet", async () => {
    const k = konto(() => ({ klassrum: lage({ ledare: true, jag: null, fas: "samlas" }) }));
    render(<GruppPass konto={k} kod="K7QM2P" />);
    const qr = await screen.findByRole("img", { name: "QR-kod till passet K7QM2P" });
    expect(qr.querySelector("svg")).not.toBeNull();
  });
});

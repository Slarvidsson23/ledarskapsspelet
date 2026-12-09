import { afterEach, describe, expect, it, vi } from "vitest";
import { klickMal, skapaSparare, skarmklass } from "./spar.ts";

afterEach(() => {
  vi.useRealTimers();
  document.body.innerHTML = "";
});

describe("användningsspåret", () => {
  it("skickar ingenting utan samtycke", () => {
    const skicka = vi.fn(async () => {});
    const s = skapaSparare(skicka, { max: 2 });
    s.logga("vy", "hem");
    s.logga("vy", "spela");
    s.tomma();
    expect(skicka).not.toHaveBeenCalled();
  });

  it("skickar i satser med samtycke, och släpper kön när samtycket tas tillbaka", () => {
    vi.useFakeTimers();
    const skicka = vi.fn(async () => {});
    const s = skapaSparare(skicka, { max: 3, intervallMs: 1000 });
    s.satt(true);
    s.logga("vy", "  hem  ");
    s.logga("scen", null, "S1.start");
    expect(skicka).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1000);
    expect(skicka).toHaveBeenCalledTimes(1);
    const [sid, rader] = skicka.mock.calls[0] as unknown as [string, { kind: string; target?: string }[]];
    expect(sid).toBe(s.session);
    expect(rader.map((r) => r.kind)).toEqual(["vy", "scen"]);
    expect(rader[0]!.target).toBe("hem");
    s.logga("klick", "knapp:x");
    s.satt(false);
    s.tomma();
    expect(skicka).toHaveBeenCalledTimes(1);
  });

  it("namnger klick efter knappen, aldrig efter vad som skrivits i ett fält", () => {
    document.body.innerHTML = `
      <button aria-label="Ex libris">DU</button>
      <a href="#x"><span id="inne">Register</span></a>
      <details data-spar="underlag:Rapport"><summary id="sum">Rapport</summary></details>
      <input id="falt" value="hemligt" />`;
    expect(klickMal(document.querySelector("button"))).toBe("knapp:Ex libris");
    expect(klickMal(document.getElementById("inne"))).toBe("länk:Register");
    expect(klickMal(document.getElementById("sum"))).toBe("underlag:Rapport");
    expect(klickMal(document.getElementById("falt"))).toBeNull();
  });

  it("delar in skärmar i grova klasser", () => {
    expect(skarmklass(390)).toBe("mobil");
    expect(skarmklass(800)).toBe("surfplatta");
    expect(skarmklass(1440)).toBe("dator");
  });
});

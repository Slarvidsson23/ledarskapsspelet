// Spåret i Norrsund: en arbetsplats, samma personer från steg A till D, och följder som märks senare.
// Testerna spelar spåret hela vägen och kontrollerar att det spelaren gjorde tidigt syns i slutet, och att
// förtroende, handlingsutrymme och beroende kan röra sig åt olika håll.
import { describe, expect, it } from "vitest";
import { type Game, newGame, recommend, step, view } from "@ledarskapsspelet/engine";
import { course } from "../src/index.ts";

const FALL = ["N1", "N2", "N3", "N4", "N5", "N6", "N7", "N8"];

function valj(g: Game, id: string): Game {
  const finns = view(course, g).choices.map((c) => c.id);
  if (!finns.includes(id)) throw new Error(`${g.state.scene}: ${id} finns inte bland ${finns.join(", ")}`);
  return step(course, g, { kind: "choose", seq: g.state.seq, choice: id });
}

function spela(g: Game, val: string[]): Game {
  return val.reduce(valj, g);
}

const text = (g: Game) =>
  view(course, g)
    .paragraphs.filter((p) => p.kind !== "efterord")
    .map((p) => p.text)
    .join(" ");

/** Spelar spåret från början med en väg per fall. Mellan fallen väljs nästa fall i knutpunkten. */
function spar(vagar: Record<string, string[]>, stoppa?: string): Game {
  let g = newGame(course, "N1.start");
  for (const fall of FALL) {
    if (fall !== "N1") g = valj(g, `o-${fall}`);
    if (fall === stoppa) return g;
    g = spela(g, vagar[fall]!);
  }
  return g;
}

const LYSSNANDE: Record<string, string[]> = {
  N1: ["sett", "arendetyper", "vidare", "fordelningen"],
  N2: ["ordning", "kvallsbesok", "linnea", "vidare"],
  N3: ["sag", "turas", "vidare", "datum"],
  N4: ["enskilt", "exakt", "saga", "tillsammans"],
  N5: ["therese", "kant", "fraga"],
  N6: ["vidare", "forklara"],
  N7: ["saga", "vidare", "mandat", "bakom"],
  N8: ["kedjan", "trepart", "sip"],
};

const TAR_OVER: Record<string, string[]> = {
  N1: ["haller_med", "therese", "vidare", "tempo"],
  N2: ["lova", "utreda", "skicka", "vidare"],
  N3: ["klart", "kemal", "vidare", "fungerar"],
  N4: ["nu", "van", "alla", "forsta"],
  N5: ["ordforande", "vanta", "sjalv"],
  N6: ["vidare", "hanvisa"],
  N7: ["sjalv", "vidare", "kolla", "ta"],
  N8: ["beslut", "vanta", "litar"],
};

/** Varje fall avslutas med ”tillbaka” till knutpunkten. */
for (const v of [LYSSNANDE, TAR_OVER]) for (const f of FALL) v[f]!.push("tillbaka");

describe("spåret i Norrsund", () => {
  it("fallen hör till samma spår och samma arena, och varje fall efter det första bygger på det förra", () => {
    for (const f of FALL) {
      expect(course.cases?.[f]?.spar).toBe("norrsund");
      expect(course.cases?.[f]?.arena).toBe("offentlig");
    }
    const efter = Object.fromEntries(
      course.offers.filter((o) => FALL.includes(o.id.slice(2))).map((o) => [o.id.slice(2), o.efter]),
    );
    expect(efter).toEqual({
      N1: undefined,
      N2: "N1",
      N3: "N2",
      N4: "N3",
      N5: "N4",
      N6: "N5",
      N7: "N5",
      N8: "N7",
    });
  });

  it("nästa fall erbjuds först när det förra är spelat, också på steg C och D före startkapitlet", () => {
    const g = spar(LYSSNANDE, "N5");
    expect(g.state.scene).toBe("N5.start");
    const fore = newGame(course, "N1.start");
    expect(recommend(course, fore.state).map((r) => r.offer.id)).not.toContain("o-N5");
  });

  it("det första fallet erbjuds den som valt offentlig verksamhet", () => {
    const g = newGame(course);
    const s = { ...g.state, verksamhet: "offentlig" };
    expect(recommend(course, s).map((r) => r.offer.id)).toContain("o-N1");
  });

  it("den som lyssnar och lämnar över får se Saga ta egna steg i slutet", () => {
    const g = spar(LYSSNANDE);
    expect((g.state.flags.saga_utrymme as number) ?? 0).toBeGreaterThanOrEqual(4);
    expect((g.state.flags.saga_beroende as number | undefined) ?? 0).toBe(0);
    const slut = spar(LYSSNANDE, "N8");
    const sist = spela(slut, LYSSNANDE.N8!.slice(0, -1));
    expect(text(sist)).toMatch(/redan bokat ett hembesök/);
    expect(text(sist)).toMatch(/Du frågade mig i köket/);
  });

  it("den som tar över får förtroende i stunden men ett beroende som märks i februari", () => {
    const g = spar(TAR_OVER, "N7");
    const feb = spela(g, TAR_OVER.N7!.slice(0, -1));
    expect((feb.state.flags.saga_beroende as number) ?? 0).toBeGreaterThanOrEqual(2);
    expect(feb.state.trust.saga ?? 0).toBeGreaterThan(0);
    expect(text(feb)).toMatch(/Du redovisar granskningen/);
  });

  it("ett samtal till hemtjänsten i steg A gör att hemtjänsten svarar i steg D", () => {
    const bra = spela(spar(LYSSNANDE, "N8"), ["kedjan"]);
    expect(text(bra)).toMatch(/första signalen/);
    const utan = spela(spar(TAR_OVER, "N8"), ["kedjan"]);
    expect(text(utan)).toMatch(/Vad har gått fel nu/);
  });

  it("ett löfte om Björkgården i steg A kommer tillbaka i steg D", () => {
    const g = spar(TAR_OVER, "N8");
    expect(text(g)).toMatch(/Du lovade Björkgården/);
  });

  it("Sagas torsdag visar det spelaren valde, och Sagas eget val är olika öppet beroende på vägen", () => {
    const lyss = spela(spar(LYSSNANDE, "N6"), ["vidare"]);
    expect(view(course, lyss).choices.map((c) => c.id)).toContain("forklara");
    const tar = spela(spar(TAR_OVER, "N6"), ["vidare"]);
    const val = view(course, tar).choices.map((c) => c.id);
    expect(val).not.toContain("forklara");
    expect(val).toContain("hanvisa");
  });

  it("Hemkomsten: en samordnad plan utan bekräftad kedja har ett eget förlopp", () => {
    const g = spela(spar(LYSSNANDE, "N8"), ["beslut", "trepart", "sip"]);
    expect(text(g)).toMatch(/dosett de inte får öppna/);
    expect(text(g)).not.toMatch(/Läkemedlet ges och signeras/);
  });

  it("Hemkomsten: fredagen kommer före måndagen, och en svagare väg slutar i tystnad", () => {
    const bra = spela(spar(LYSSNANDE, "N8"), LYSSNANDE.N8!.slice(0, -1));
    const t = text(bra);
    expect(t.indexOf("redan bokat ett hembesök")).toBeLessThan(t.indexOf("Måndag"));
    expect(t.trim().endsWith("Det var ingen annan som gjorde det.”")).toBe(true);
    const svag = text(spela(spar(TAR_OVER, "N8"), TAR_OVER.N8!.slice(0, -1)));
    expect(svag).toMatch(/Telefonen ringer inte/);
    expect(svag).toMatch(/Vad tycker du att jag ska göra/);
  });
});

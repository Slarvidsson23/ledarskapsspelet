// Din ledarskapsspegel: beteenden som faktiskt observerats i fallen, med antal tillfällen och hur säkert
// underlaget är. Ingen personlighetstyp och ingen poäng. Bygger på det försök som räknas i varje fall.
import type { Game, Observation } from "@ledarskapsspelet/engine";
import { vardagsfraga } from "@ledarskapsspelet/content";

const BETEENDEN: { id: string; namn: string; krit: string[]; nar: string }[] = [
  {
    id: "undersoker",
    namn: "Undersöker innan du agerar",
    krit: ["F3.U1", "F4.H1", "F4.H2"],
    nar: "tar reda på om något hänt förut och varför, innan du bestämmer",
  },
  {
    id: "i-tid",
    namn: "Säger till i tid, till rätt person",
    krit: ["F1.K1", "F1.K2"],
    nar: "går till den som kan ändra beslutet medan det fortfarande går",
  },
  {
    id: "involverar",
    namn: "Involverar dem det gäller",
    krit: ["F1.K3", "F2.R2", "F3.U2"],
    nar: "frågar och lyssnar på dem som berörs innan du väljer åt dem",
  },
  {
    id: "foljer-upp",
    namn: "Följer upp dina åtaganden",
    krit: ["F2.R3", "F3.U3", "F4.H3"],
    nar: "gör överenskommelser som går att hålla, och håller dem",
  },
  {
    id: "ansvar",
    namn: "Tar ansvar för egna misstag",
    krit: ["F2.R1"],
    nar: "säger vad du själv gjorde, utan bortförklaring",
  },
];

export function Spegel({ game }: { game: Game }) {
  const obs = game.state.observations;
  const senaste = new Map<string, number>();
  for (const o of obs) senaste.set(o.case, Math.max(senaste.get(o.case) ?? 1, o.attempt ?? 1));
  const raknas = obs.filter((o: Observation) => (o.attempt ?? 1) === senaste.get(o.case));
  const rader = BETEENDEN.map((b) => {
    const x = raknas.filter((o) => b.krit.includes(`${o.skill}.${o.crit}`));
    const visat = x.filter((o) => o.level === "visat" && !o.supported).length;
    const delvis = x.filter((o) => o.level === "delvis" || (o.level === "visat" && o.supported)).length;
    return { ...b, n: x.length, visat, delvis, andel: x.length ? visat / x.length : 0 };
  });
  const medUnderlag = rader.filter((r) => r.n >= 3);
  if (raknas.length === 0) return null;
  const starkast = [...medUnderlag].sort((a, b) => b.andel - a.andel)[0];
  const svagast = [...medUnderlag].sort((a, b) => a.andel - b.andel)[0];
  const svagKrit = svagast?.krit.find((k) =>
    raknas.some((o) => `${o.skill}.${o.crit}` === k && o.level !== "visat"),
  );
  return (
    <div className="chart spegel">
      <h3>Din ledarskapsspegel</h3>
      <p className="small">
        Beteenden som observerats i dina val, med hur många tillfällen de bygger på. Det är en spegel av vad
        du gjort i spelet, inte en personlighetstyp.
      </p>
      <ul className="spegel-lista">
        {rader.map((r) => (
          <li key={r.id}>
            <span className="spegel-namn">{r.namn}</span>
            <span className="spegel-stapel" aria-hidden="true">
              <span className="visat" style={{ width: r.n ? `${(r.visat / r.n) * 100}%` : 0 }} />
              <span className="delvis" style={{ width: r.n ? `${(r.delvis / r.n) * 100}%` : 0 }} />
            </span>
            <span className="small">
              {r.n === 0
                ? "inget underlag än"
                : `${r.visat} av ${r.n} tillfällen${r.n < 3 ? " · litet underlag" : ""}`}
            </span>
          </li>
        ))}
      </ul>
      {starkast && svagast && starkast.id !== svagast.id && svagast.andel < starkast.andel && (
        <div className="utvecklingsomrade">
          <p>
            <strong>Ett mönster att undersöka.</strong> Du {starkast.nar} oftare än du {svagast.nar}.
            {svagKrit && vardagsfraga[svagKrit]
              ? ` Nästa gång kan du fråga dig: ${vardagsfraga[svagKrit]}`
              : ""}
          </p>
          <p className="small">
            Bygger på {starkast.n + svagast.n} tillfällen. Mönstret kan ändras när du spelar fler fall.
          </p>
        </div>
      )}
    </div>
  );
}

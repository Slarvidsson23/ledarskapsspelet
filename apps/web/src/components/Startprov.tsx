// Det diagnostiska startprovet. Lekfullt och kort: vilka lägen känner du igen, fördela tio poäng mellan
// alternativen och säg hur säker du är. Efter varje fråga syns hur alternativen bedöms. Resultatet är en
// startpunkt per kategori och tre förslag med skälen, inget betyg. Provet räknas inte mot intyg.
import { useMemo, useState } from "react";
import type { DiagnosProfil, DiagnosSvar } from "@ledarskapsspelet/engine";
import {
  IGENKANNING,
  IGENKANNING_SKALA,
  STARTPROV_FRAGOR,
  STARTPROV_KATEGORIER,
  course,
  nastaFraga,
  startprovProfil,
  traff,
} from "@ledarskapsspelet/content";
import { Ikon, KategoriMarke, Ruta, StegMarke } from "./Design.tsx";
import { VerksamhetVal } from "./Verksamheter.tsx";
import { LEVEL } from "./Panels.tsx";

type Fas = "intro" | "kanner" | "fraga" | "facit" | "resultat";

const STEGTEXT: Record<"A" | "B" | "C", string> = {
  A: "Grunden: se läget, fråga och förstå mandatet.",
  B: "Ta steg som andra kan följa: initiativ, återkoppling, överenskommelser.",
  C: "Avvägningar under tryck. Öppnas efter Kapitel 1.",
};

export function Startprov({
  busy,
  harOmgang,
  onStart,
}: {
  busy: boolean;
  /** En omgång pågår redan. Startprovet görs innan man börjar. */
  harOmgang: boolean;
  onStart: (scene: string, verksamhet: string | undefined, diagnos: DiagnosSvar) => void;
}) {
  const [fas, setFas] = useState<Fas>("intro");
  const [arena, setArena] = useState<string | null>(null);
  const [kanner, setKanner] = useState<(number | null)[]>(() => IGENKANNING.map(() => null));
  const [svar, setSvar] = useState<DiagnosSvar["svar"]>([]);
  const [poang, setPoang] = useState<number[]>([]);
  const [sakerhet, setSakerhet] = useState(50);
  const fraga = useMemo(() => nastaFraga(svar), [svar]);
  const senaste = svar.at(-1);
  const total = 1 + 1 + 5;
  const steg =
    fas === "intro"
      ? 0
      : fas === "kanner"
        ? 1
        : fas === "resultat"
          ? total
          : 1 + svar.length + (fas === "facit" ? 0 : 1);

  const profil: DiagnosProfil | null = useMemo(
    () =>
      fas === "resultat" ? startprovProfil(course, { kanner: kanner.map((x) => x ?? 0), svar, arena }) : null,
    [fas, kanner, svar, arena],
  );

  return (
    <section className="rum startprov" aria-labelledby="startprov-titel">
      <p className="kicker">Startprovet · inget betyg</p>
      <h1 id="startprov-titel">Var börjar du?</h1>
      <div
        className="startprov-matare"
        role="progressbar"
        aria-label="Hur långt du har kommit"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={steg}
      >
        <span style={{ width: `${(steg / total) * 100}%` }} />
      </div>

      {fas === "intro" && (
        <Ruta ton="nyckel" rubrik="Tre minuter, sju steg" ikon="karta">
          <p>
            Först får du säga vilka vardagslägen du känner igen. Sedan fem korta lägen där du fördelar tio
            poäng mellan alternativen, så att du kan visa att två kan vara rimliga, och säger hur säker du är.
            Efter varje läge ser du hur alternativen bedöms.
          </p>
          <p>
            Resultatet är var du börjar i varje kategori och tre fall som passar dig, med skälen. Inget sparas
            som bedömning, och du kan alltid välja något annat.
          </p>
          <p className="small">Var leder du oftast? Frivilligt; det styr vilka fall som föreslås.</p>
          <VerksamhetVal valt={arena ?? undefined} onVal={setArena} />
          <button className="btn primary big" onClick={() => setFas("kanner")}>
            Börja
          </button>
        </Ruta>
      )}

      {fas === "kanner" && (
        <form
          className="startprov-kanner"
          onSubmit={(e) => {
            e.preventDefault();
            setFas("fraga");
          }}
        >
          <h2>Vilka lägen känner du igen?</h2>
          <p className="small">Hur ofta är du med om det här, på jobbet, i föreningen eller i laget?</p>
          <ol>
            {IGENKANNING.map((g, i) => (
              <li key={g.text}>
                <fieldset>
                  <legend>{g.text}</legend>
                  <div className="skala" role="radiogroup">
                    {IGENKANNING_SKALA.map((t, v) => (
                      <label key={t} className={kanner[i] === v ? "skala-steg vald" : "skala-steg"}>
                        <input
                          type="radio"
                          name={`kanner-${i}`}
                          checked={kanner[i] === v}
                          onChange={() => setKanner(kanner.map((x, j) => (j === i ? v : x)))}
                        />
                        <span className="skala-text">{t}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </li>
            ))}
          </ol>
          <button className="btn primary" disabled={kanner.some((x) => x === null)}>
            {kanner.some((x) => x === null)
              ? `${kanner.filter((x) => x === null).length} kvar att svara på`
              : "Till lägena"}
          </button>
        </form>
      )}

      {fas === "fraga" && fraga && (
        <Fraga
          key={fraga.id}
          nr={svar.length + 1}
          fraga={fraga}
          poang={poang.length === fraga.alternativ.length ? poang : fraga.alternativ.map(() => 0)}
          setPoang={setPoang}
          sakerhet={sakerhet}
          setSakerhet={setSakerhet}
          onKlar={(p) => {
            setSvar([...svar, { fraga: fraga.id, poang: p, sakerhet }]);
            setPoang([]);
            setFas("facit");
          }}
        />
      )}

      {fas === "facit" && senaste && (
        <Facit svar={senaste} vidare={() => setFas(nastaFraga(svar) ? "fraga" : "resultat")} />
      )}

      {fas === "resultat" && profil && (
        <Resultat
          profil={profil}
          busy={busy}
          harOmgang={harOmgang}
          onStart={(scene) =>
            onStart(scene, arena ?? undefined, { kanner: kanner.map((x) => x ?? 0), svar, arena })
          }
        />
      )}
    </section>
  );
}

function Fraga({
  nr,
  fraga,
  poang,
  setPoang,
  sakerhet,
  setSakerhet,
  onKlar,
}: {
  nr: number;
  fraga: NonNullable<ReturnType<typeof nastaFraga>>;
  poang: number[];
  setPoang: (p: number[]) => void;
  sakerhet: number;
  setSakerhet: (n: number) => void;
  onKlar: (p: number[]) => void;
}) {
  const kvar = 10 - poang.reduce((a, b) => a + b, 0);
  const kat = STARTPROV_KATEGORIER.find((k) => k.id === fraga.kategori)!;
  const andra = (i: number, d: number) => {
    const ny = [...poang];
    ny[i] = Math.max(0, Math.min(10, (ny[i] ?? 0) + d));
    if (ny.reduce((a, b) => a + b, 0) <= 10) setPoang(ny);
  };
  return (
    <form
      className="startprov-fraga"
      onSubmit={(e) => {
        e.preventDefault();
        if (kvar === 0) onKlar(poang);
      }}
    >
      <p className="marken">
        <span className="small">Läge {nr} av 5</span>
        <KategoriMarke id={kat.id} />
        {fraga.niva === "fordjupning" && <span className="typ-marke">Fördjupning</span>}
      </p>
      <h2>{fraga.rubrik}</h2>
      <div className="story startprov-lage">
        {fraga.lage.map((t) => (
          <p key={t} className="narr">
            {t}
          </p>
        ))}
      </div>
      <p className="startprov-instruktion">
        <strong>Fördela tio poäng</strong> efter hur bra du tycker att alternativen är. Allt på ett, eller
        delat om flera är rimliga.{" "}
        <span className={kvar === 0 ? "kvar klart" : "kvar"} aria-live="polite">
          {kvar === 0 ? "Alla tio är fördelade." : `${kvar} kvar`}
        </span>
      </p>
      <ol className="poangfordelning">
        {fraga.alternativ.map((a, i) => (
          <li key={a.id}>
            <span className="alt-bokstav" aria-hidden="true">
              {"ABC"[i]}
            </span>
            <span className="pf-text">{a.text}</span>
            <span className="pf-styr">
              <button
                type="button"
                className="btn small ghost"
                aria-label={`Ta bort en poäng från ${"ABC"[i]}`}
                onClick={() => andra(i, -1)}
                disabled={(poang[i] ?? 0) === 0}
              >
                −
              </button>
              <output aria-label={`Poäng på ${"ABC"[i]}`}>{poang[i] ?? 0}</output>
              <button
                type="button"
                className="btn small ghost"
                aria-label={`Lägg en poäng på ${"ABC"[i]}`}
                onClick={() => andra(i, 1)}
                disabled={kvar === 0}
              >
                +
              </button>
            </span>
            <span className="pf-stapel" aria-hidden="true">
              {Array.from({ length: 10 }, (_, k) => (
                <span key={k} className={k < (poang[i] ?? 0) ? "fylld" : undefined} />
              ))}
            </span>
          </li>
        ))}
      </ol>
      <label className="sakerhet">
        Hur säker är du? <strong>{sakerhet} %</strong>
        <input
          type="range"
          min={0}
          max={100}
          step={10}
          value={sakerhet}
          onChange={(e) => setSakerhet(Number(e.target.value))}
        />
        <span className="small sakerhet-skala" aria-hidden="true">
          <span>Gissar</span>
          <span>Helt säker</span>
        </span>
      </label>
      <button className="btn primary" disabled={kvar !== 0}>
        {kvar === 0 ? "Se hur alternativen bedöms" : `Fördela ${kvar} poäng till`}
      </button>
    </form>
  );
}

function Facit({ svar, vidare }: { svar: DiagnosSvar["svar"][number]; vidare: () => void }) {
  const f = useMemo(() => nastaFragaFor(svar.fraga), [svar.fraga]);
  if (!f) return null;
  const t = traff(f, svar.poang);
  const ord = t >= 0.8 ? "Starkt läst." : t >= 0.5 ? "Delvis på spåret." : "Ett läge att öva på.";
  return (
    <div className="startprov-facit">
      <Ruta ton={t >= 0.5 ? "nyckel" : "info"} rubrik={ord} ikon="lar">
        <p className="small">
          Du lade {svar.poang[f.alternativ.findIndex((a) => a.niva === "visat")]} av 10 på det starkaste
          alternativet och var {svar.sakerhet} % säker.
        </p>
        <ol className="facit-lista">
          {f.alternativ.map((a, i) => (
            <li key={a.id} className={`fb lv-${a.niva}`}>
              <span className={`level lv-${a.niva}`}>{LEVEL[a.niva]}</span> <strong>{"ABC"[i]}.</strong>{" "}
              {a.varfor} <span className="small">({svar.poang[i]} p)</span>
            </li>
          ))}
        </ol>
      </Ruta>
      <button className="btn primary" onClick={vidare} autoFocus>
        Vidare
      </button>
    </div>
  );
}

/** Frågan med ett visst id, ur samma lista som provet. */
function nastaFragaFor(id: string) {
  return STARTPROV_FRAGOR.find((f) => f.id === id) ?? null;
}

function Resultat({
  profil,
  busy,
  harOmgang,
  onStart,
}: {
  profil: DiagnosProfil;
  busy: boolean;
  harOmgang: boolean;
  onStart: (scene: string) => void;
}) {
  const maxRel = Math.max(1, ...Object.values(profil.relevans));
  const kalib =
    profil.sakerhetMotTraff > 0.25
      ? "Du var ofta säkrare än svaren gav stöd för. Det är vanligt, och det är just det spelet tränar: att se vad man vet och inte vet."
      : profil.sakerhetMotTraff < -0.25
        ? "Du var ofta osäkrare än du behövde vara. Dina svar var bättre än du trodde."
        : "Din säkerhet följde ganska väl hur bra dina val var.";
  return (
    <div className="startprov-resultat">
      <Ruta ton="nyckel" rubrik="Din startpunkt" ikon="karta">
        <ul className="startpunkt">
          {STARTPROV_KATEGORIER.map((k) => {
            const st = profil.steg[k.id] ?? "A";
            return (
              <li key={k.id}>
                <KategoriMarke id={k.id} />
                <StegMarke steg={st} />
                <span className="small">{STEGTEXT[st]}</span>
                <span className="relevans" title="Hur ofta du känner igen lägena">
                  <span style={{ width: `${((profil.relevans[k.id] ?? 0) / maxRel) * 100}%` }} />
                </span>
              </li>
            );
          })}
        </ul>
        <p className="small">Stapeln visar hur ofta du känner igen lägena i kategorin. {kalib}</p>
      </Ruta>
      <h2>{profil.forslag.length === 3 ? "Tre fall för dig" : "Fall för dig"}</h2>
      {harOmgang && (
        <p className="small">
          Du har redan en omgång. Börja om under <a href="#profil">Profil</a> för att börja i ett av
          förslagen, eller välj fallen själv vid knutpunkten.
        </p>
      )}
      <ol className="forslag-kort">
        {profil.forslag.map((f, i) => (
          <li key={f.scene}>
            <p className="kicker">
              <KategoriMarke id={f.kategori} kort />{" "}
              {i === 0 ? "Förslag ett" : i === 1 ? "Förslag två" : "Förslag tre"}
            </p>
            <h3>{f.titel}</h3>
            <p>{f.why}</p>
            <button
              className={i === 0 ? "btn primary" : "btn"}
              disabled={busy || harOmgang}
              onClick={() => onStart(f.scene)}
            >
              <Ikon namn="kapitel" storlek={16} /> Börja här
            </button>
          </li>
        ))}
      </ol>
      <p className="small">De andra förslagen väntar vid knutpunkten när du är klar med det första.</p>
    </div>
  );
}

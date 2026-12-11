// Konto och profil i Ex libris: spela som gäst, spara profilen med e-post eller logga in, visningsnamn,
// testgrupp och samtycket till att användningen studeras.
import { useEffect, useState } from "react";
import { KontoFel, type Konto, type KontoLage, type Profil } from "../lib/konto.ts";

type Steg =
  | { kind: "start" }
  | { kind: "epost"; syfte: "koppla" | "logga-in" }
  | { kind: "kod"; syfte: "koppla" | "logga-in"; email: string };

export function KontoKort({
  konto,
  lage,
  uppdatera,
  sattProfil,
}: {
  konto: Konto;
  lage: KontoLage;
  uppdatera: () => void;
  sattProfil: (p: Profil) => void;
}) {
  if (lage.kind === "lokal")
    return (
      <section className="g-kort konto" aria-labelledby="konto-titel">
        <h2 id="konto-titel">Konto</h2>
        <p>
          Den här versionen körs i lokalt läge. Allt sparas i webbläsaren, och det finns ingen inloggning.
        </p>
      </section>
    );
  if (lage.kind === "laddar")
    return (
      <section className="g-kort konto" aria-labelledby="konto-titel">
        <h2 id="konto-titel">Konto</h2>
        <p>Laddar …</p>
      </section>
    );
  return (
    <>
      <section className="g-kort konto" aria-labelledby="konto-titel">
        <h2 id="konto-titel">Konto</h2>
        <Inloggning konto={konto} lage={lage} uppdatera={uppdatera} />
        {lage.admin && (
          <p>
            <a className="btn ghost small" href="#admin">
              Administration
            </a>
          </p>
        )}
      </section>
      <ProfilKort konto={konto} profil={lage.profil} sattProfil={sattProfil} />
      <SamtyckeKort konto={konto} profil={lage.profil} sattProfil={sattProfil} />
    </>
  );
}

function Inloggning({
  konto,
  lage,
  uppdatera,
}: {
  konto: Konto;
  lage: Extract<KontoLage, { kind: "moln" }>;
  uppdatera: () => void;
}) {
  const [steg, setSteg] = useState<Steg>({ kind: "start" });
  const [email, setEmail] = useState("");
  const [kod, setKod] = useState("");
  const [fel, setFel] = useState<string | null>(null);
  const [upptagen, setUpptagen] = useState(false);

  const gor = async (f: () => Promise<void>) => {
    setFel(null);
    setUpptagen(true);
    try {
      await f();
    } catch (e) {
      setFel(e instanceof KontoFel || e instanceof Error ? e.message : String(e));
    } finally {
      setUpptagen(false);
    }
  };

  if (!lage.anonym)
    return (
      <>
        <p>
          Inloggad som <strong>{lage.email}</strong>. Din omgång sparas på kontot och går att fortsätta på en
          annan enhet.
        </p>
        <button className="btn ghost" onClick={() => void gor(() => konto.loggaUt())} disabled={upptagen}>
          Logga ut
        </button>
      </>
    );

  if (steg.kind === "kod")
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void gor(async () => {
            await konto.verifiera(steg.email, kod, steg.syfte);
            setSteg({ kind: "start" });
            setKod("");
            uppdatera();
          });
        }}
      >
        <p role="status">
          Vi har skickat ett mejl till <strong>{steg.email}</strong>. Skriv koden från mejlet här, eller
          klicka på länken i mejlet i den här webbläsaren.
        </p>
        <label className="falt">
          <span>Koden från mejlet</span>
          <input
            inputMode="numeric"
            autoComplete="one-time-code"
            value={kod}
            onChange={(e) => setKod(e.target.value)}
            required
            minLength={6}
            maxLength={10}
          />
        </label>
        {fel && <p role="alert">{fel}</p>}
        <div className="row">
          <button className="btn primary" disabled={upptagen}>
            Bekräfta
          </button>
          <button type="button" className="btn ghost" onClick={() => setSteg({ kind: "start" })}>
            Avbryt
          </button>
        </div>
      </form>
    );

  if (steg.kind === "epost")
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const adress = email.trim();
          void gor(async () => {
            if (steg.syfte === "koppla") {
              const r = await konto.kopplaEpost(adress);
              if (r === "finns") {
                setFel(
                  "Det finns redan ett konto med den adressen. Logga in i stället; omgången du har som gäst här ersätts då av kontots.",
                );
                setSteg({ kind: "epost", syfte: "logga-in" });
                return;
              }
            } else await konto.loggaIn(adress);
            setSteg({ kind: "kod", syfte: steg.syfte, email: adress });
          });
        }}
      >
        <p>
          {steg.syfte === "koppla"
            ? "Din omgång följer med. Du får ett mejl med en kod för att bekräfta adressen."
            : "Du får ett mejl med en kod. Omgången du har som gäst i den här webbläsaren ersätts av kontots."}
        </p>
        <label className="falt">
          <span>E-post</span>
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        {fel && <p role="alert">{fel}</p>}
        <div className="row">
          <button className="btn primary" disabled={upptagen}>
            {steg.syfte === "koppla" ? "Spara med e-post" : "Skicka kod"}
          </button>
          <button type="button" className="btn ghost" onClick={() => setSteg({ kind: "start" })}>
            Avbryt
          </button>
        </div>
      </form>
    );

  return (
    <>
      <p>
        Du spelar som <strong>gäst</strong>. Omgången sparas på ett anonymt gästkonto i den här webbläsaren.
        Spara din profil med e-post för att kunna fortsätta på en annan enhet.
      </p>
      {lage.vantar && (
        <p className="small" role="status">
          Väntar på att {lage.vantar} bekräftas. Kolla mejlet.
        </p>
      )}
      <div className="row">
        <button className="btn primary" onClick={() => setSteg({ kind: "epost", syfte: "koppla" })}>
          Spara profilen med e-post
        </button>
        <button className="btn ghost" onClick={() => setSteg({ kind: "epost", syfte: "logga-in" })}>
          Jag har redan ett konto
        </button>
      </div>
    </>
  );
}

function ProfilKort({
  konto,
  profil,
  sattProfil,
}: {
  konto: Konto;
  profil: Profil | null;
  sattProfil: (p: Profil) => void;
}) {
  const [namn, setNamn] = useState(profil?.visningsnamn ?? "");
  const [kod, setKod] = useState("");
  const [besked, setBesked] = useState<{ text: string; fel: boolean } | null>(null);
  useEffect(() => setNamn(profil?.visningsnamn ?? ""), [profil?.visningsnamn]);
  const spara = async (andring: Parameters<Konto["sparaProfil"]>[0], ok: string) => {
    try {
      sattProfil(await konto.sparaProfil(andring));
      setBesked({ text: ok, fel: false });
    } catch (e) {
      setBesked({ text: e instanceof Error ? e.message : String(e), fel: true });
    }
  };
  return (
    <section className="g-kort konto" aria-labelledby="profil-titel">
      <h2 id="profil-titel">Profil</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void spara({ visningsnamn: namn }, "Namnet är sparat.");
        }}
      >
        <label className="falt">
          <span>Visningsnamn (frivilligt)</span>
          <input value={namn} maxLength={60} onChange={(e) => setNamn(e.target.value)} />
        </label>
        <button className="btn ghost small">Spara namnet</button>
      </form>
      <p>
        {profil?.grupp ? (
          <>
            Grupp: <strong>{profil.grupp.namn}</strong>.{" "}
            <button
              className="btn link small"
              onClick={() => void spara({ gruppkod: "" }, "Du har lämnat gruppen.")}
            >
              Lämna gruppen
            </button>
          </>
        ) : (
          "Du är inte med i någon grupp."
        )}
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void spara({ gruppkod: kod }, "Du är med i gruppen.").then(() => setKod(""));
        }}
      >
        <label className="falt">
          <span>Gruppkod från en kollega, en vän eller den som leder piloten</span>
          <input
            value={kod}
            onChange={(e) => setKod(e.target.value.toUpperCase())}
            maxLength={12}
            autoCapitalize="characters"
          />
        </label>
        <button className="btn ghost small" disabled={!kod.trim()}>
          Gå med
        </button>
      </form>
      {besked && <p role={besked.fel ? "alert" : "status"}>{besked.text}</p>}
    </section>
  );
}

export const SAMTYCKE_TEXT =
  "Får vi spara hur du använder Ledarskapslyftet: vilka vyer du öppnar, vad du klickar på och hur lång tid det tar? Det hjälper oss att se vad som är otydligt och göra spelet bättre. Det du skriver själv sparas inte i spåret.";

function SamtyckeKort({
  konto,
  profil,
  sattProfil,
}: {
  konto: Konto;
  profil: Profil | null;
  sattProfil: (p: Profil) => void;
}) {
  const [fel, setFel] = useState<string | null>(null);
  const satt = async (v: boolean) => {
    setFel(null);
    try {
      sattProfil(await konto.sparaProfil({ samtycke: v }));
    } catch (e) {
      setFel(e instanceof Error ? e.message : String(e));
    }
  };
  return (
    <section className="g-kort konto" aria-labelledby="samtycke-titel">
      <h2 id="samtycke-titel">Hjälp oss förbättra spelet</h2>
      <p>{SAMTYCKE_TEXT}</p>
      <label className="kryss">
        <input
          type="checkbox"
          checked={profil?.samtycke === true}
          onChange={(e) => void satt(e.target.checked)}
        />
        <span>Ja, spara hur jag använder sidorna</span>
      </label>
      <p className="small">
        Dina val, tider och svar sparas ändå, som en del av piloten. Tar du tillbaka samtycket raderas spåret
        direkt. Fritextsvar visas för forskargruppen bara om du samtyckt.
      </p>
      {fel && <p role="alert">{fel}</p>}
    </section>
  );
}

/** Frågan om samtycke, en gång, tills spelaren svarat. */
export function SamtyckeFraga({ konto, sattProfil }: { konto: Konto; sattProfil: (p: Profil) => void }) {
  const [fel, setFel] = useState(false);
  const svara = async (v: boolean) => {
    try {
      sattProfil(await konto.sparaProfil({ samtycke: v }));
    } catch {
      setFel(true);
    }
  };
  return (
    <section className="banner samtycke" aria-labelledby="samtycke-fraga">
      <p>
        <strong id="samtycke-fraga">Hjälp oss förbättra spelet.</strong> {SAMTYCKE_TEXT}{" "}
        <a href="#profil">Läs mer i Ex libris</a>.
      </p>
      <div className="row">
        <button className="btn primary small" onClick={() => void svara(true)}>
          Ja, gärna
        </button>
        <button className="btn ghost small" onClick={() => void svara(false)}>
          Nej, tack
        </button>
      </div>
      {fel && <p role="alert">Svaret kunde inte sparas. Försök igen.</p>}
    </section>
  );
}

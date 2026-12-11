// Spelets formspråk: ikoner för kategorier, steg och falltyper, rutor för det som ska synas först, förklaringar
// vid hover och fokus, och fällbara avsnitt. Färgen bär aldrig ensam en betydelse: varje märke har också en ikon
// och en text, och förklaringen finns för skärmläsare.
import { useId, type ReactNode } from "react";
import { kategorier, nivaer, stegLar, steg as allaSteg, type StegId } from "@ledarskapsspelet/ramverk";
import { course } from "@ledarskapsspelet/content";

/** Ikonernas ritningar, i ett rutnät på 24. Linjer, inga fyllningar, så att de fungerar i alla teman. */
const RITNING = {
  // Kategorier
  omdome:
    "M2 12 C5 7 8.5 5 12 5 C15.5 5 19 7 22 12 C19 17 15.5 19 12 19 C8.5 19 5 17 2 12 Z M12 9 A3 3 0 1 0 12.01 9",
  relationer: "M9 8 A4 4 0 1 0 9 16 A4 4 0 1 0 9 8 M15 8 A4 4 0 1 0 15 16 A4 4 0 1 0 15 8",
  paverkan: "M4 15 L4 9 L13 5 L13 19 L4 15 M13 9 C16 9 18 10.5 18 12 C18 13.5 16 15 13 15 M7 16 L8 20",
  samverkan:
    "M5 7 A2 2 0 1 0 5.01 7 M19 7 A2 2 0 1 0 19.01 7 M12 18 A2 2 0 1 0 12.01 18 M7 7 L17 7 M6 9 L11 16 M18 9 L13 16",
  utveckling: "M19 12 A7 7 0 1 1 15 5.7 M15 2.5 L15.5 6 L12 6.7",
  // Falltyper
  ovning: "M4 20 L8 19 L19 8 L16 5 L5 16 Z M14 7 L17 10",
  prov: "M12 3 L19 6 L19 12 C19 16 16 19 12 21 C8 19 5 16 5 12 L5 6 Z M9 12 L11 14 L15 10",
  kapitel: "M4 5 C7 4 10 4 12 6 C14 4 17 4 20 5 L20 19 C17 18 14 18 12 20 C10 18 7 18 4 19 Z M12 6 L12 20",
  perspektiv: "M3 12 C6 7 9 6 12 6 C15 6 18 7 21 12 M12 9 A3 3 0 1 0 12.01 9 M5 18 L19 18",
  repetition: "M4 12 A8 8 0 0 1 18 7 M18 3 L18 7 L14 7 M20 12 A8 8 0 0 1 6 17 M6 21 L6 17 L10 17",
  likvardig: "M12 4 L12 20 M5 8 L19 8 M5 8 L3 14 L7 14 Z M19 8 L17 14 L21 14 Z M8 20 L16 20",
  sidouppdrag: "M12 3 A9 9 0 1 0 12.01 3 M15.5 8.5 L13.5 13.5 L8.5 15.5 L10.5 10.5 Z",
  variant: "M4 7 L15 7 M12 4 L15 7 L12 10 M20 17 L9 17 M12 14 L9 17 L12 20",
  // Övrigt
  info: "M12 3 A9 9 0 1 0 12.01 3 M12 11 L12 17 M12 7.5 L12 8",
  sok: "M10.5 4 A6.5 6.5 0 1 0 10.51 4 M15.5 15.5 L20.5 20.5",
  person: "M12 4 A4 4 0 1 0 12.01 4 M4.5 20 C5.5 15.5 8.5 13.5 12 13.5 C15.5 13.5 18.5 15.5 19.5 20",
  lar: "M4 6 L12 3 L20 6 L12 9 Z M7 8 L7 13 C9 15 15 15 17 13 L17 8 M20 6 L20 11",
  nyckel: "M12 3 L14.5 9 L21 9.5 L16 13.5 L17.5 20 L12 16.5 L6.5 20 L8 13.5 L3 9.5 L9.5 9 Z",
  obs: "M12 3 L22 20 L2 20 Z M12 9 L12 14 M12 17 L12 17.5",
  pil: "M5 12 L19 12 M13 6 L19 12 L13 18",
  karta: "M3 6 L9 4 L15 6 L21 4 L21 18 L15 20 L9 18 L3 20 Z M9 4 L9 18 M15 6 L15 20",
} as const;

export type IkonNamn = keyof typeof RITNING;

export function Ikon({ namn, storlek = 18, titel }: { namn: IkonNamn; storlek?: number; titel?: string }) {
  return (
    <svg
      className="ikon"
      width={storlek}
      height={storlek}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={titel ? "img" : undefined}
      aria-hidden={titel ? undefined : true}
      aria-label={titel}
    >
      <path d={RITNING[namn]} />
    </svg>
  );
}

/** Kategorierna i kompetensmodellen med färg och ikon. Färgerna håller kontrast mot de ljusa ytorna. */
export const KATEGORI: Record<string, { farg: string; ikon: IkonNamn }> = {
  omdome: { farg: "#2a5d8f", ikon: "omdome" },
  relationer: { farg: "#a3405e", ikon: "relationer" },
  paverkan: { farg: "#8f5a0e", ikon: "paverkan" },
  samverkan: { farg: "#2e7656", ikon: "samverkan" },
  utveckling: { farg: "#6a4c9c", ikon: "utveckling" },
};

/** Kategorin som en färdighet hör till, via dess nivå. */
export function kategoriForSkill(skillId?: string) {
  const nivaId = skillId ? course.skills[skillId]?.niva : undefined;
  const nr = nivaer.find((n) => n.id === nivaId)?.nr;
  return nr ? kategorier.find((k) => k.nivaer.includes(nr)) : undefined;
}

export function kategoriForNivaNr(nr: number) {
  return kategorier.find((k) => k.nivaer.includes(nr));
}

/** Förklaring som visas vid hover och tangentbordsfokus, och som skärmläsare läser som beskrivning. */
export function Tips({ text, children }: { text: string; children: ReactNode }) {
  const id = useId();
  return (
    <span className="tips" tabIndex={0} aria-describedby={id}>
      {children}
      <span role="tooltip" id={id} className="tips-text">
        {text}
      </span>
    </span>
  );
}

export function KategoriMarke({ id, kort }: { id: string; kort?: boolean }) {
  const k = kategorier.find((x) => x.id === id);
  const d = KATEGORI[id];
  if (!k || !d) return null;
  return (
    <Tips text={`${k.namn}: ${k.fraga}`}>
      <span className="kat-marke" style={{ "--kat": d.farg } as React.CSSProperties}>
        <Ikon namn={d.ikon} storlek={16} />
        {!kort && <span>{k.namn}</span>}
      </span>
    </Tips>
  );
}

/** Stegets märke. Fyllnaden ökar från A till D, så att progressionen syns också utan färg. */
export function StegMarke({ steg, kort }: { steg?: StegId; kort?: boolean }) {
  if (!steg) return null;
  const s = allaSteg.find((x) => x.id === steg);
  return (
    <Tips text={`Steg ${steg}: ${s?.namn ?? ""}. ${stegLar[steg].lar}`}>
      <span className={`steg-marke steg-${steg}`}>
        <span className="steg-bokstav" aria-hidden="true">
          {steg}
        </span>
        {!kort && <span>Steg {steg}</span>}
        {kort && <span className="sr-only">Steg {steg}</span>}
      </span>
    </Tips>
  );
}

const TYPIKON: Record<string, IkonNamn> = {
  ovning: "ovning",
  prov: "prov",
  kapitel: "kapitel",
  perspektiv: "perspektiv",
  repetition: "repetition",
  likvardig: "likvardig",
  sidouppdrag: "sidouppdrag",
};

const TYPTEXT: Record<string, string> = {
  ovning: "Övning: ledtrådar och omval finns. Räknas mot färdigheten, inte mot provkravet.",
  prov: "Prov: inga ledtrådar eller omval. Första försöket räknas som prov.",
  kapitel: "Kapitel: en längre berättelse som andra fall bygger på.",
  perspektiv: "Perspektiv: samma händelse genom någon annans ögon. Bedöms inte.",
  repetition: "Repetition: kom tillbaka till något du övat, med tid emellan.",
  likvardig: "Likvärdig uppgift: ger samma möjlighet att visa ett kriterium som din väg missade.",
  sidouppdrag: "Sidouppdrag: en kortare händelse vid sidan av. Bedöms inte.",
};

export function TypIkon({ typ, storlek = 16 }: { typ: string; storlek?: number }) {
  const namn = TYPIKON[typ];
  return namn ? <Ikon namn={namn} storlek={storlek} /> : null;
}

export const typForklaring = (typ: string) => TYPTEXT[typ] ?? "";

/**
 * En ruta som lyfter fram något. Tonerna har var sin betydelse:
 * nyckel = det viktigaste på sidan, lar = läs mer och fördjupning, info = bra att veta, obs = något att se upp med.
 */
export function Ruta({
  ton,
  rubrik,
  ikon,
  children,
  id,
}: {
  ton: "nyckel" | "lar" | "info" | "obs";
  rubrik?: ReactNode;
  ikon?: IkonNamn;
  children: ReactNode;
  id?: string;
}) {
  const standard: Record<string, IkonNamn> = { nyckel: "nyckel", lar: "lar", info: "info", obs: "obs" };
  return (
    <aside
      className={`ruta ruta-${ton}`}
      id={id}
      aria-label={typeof rubrik === "string" ? rubrik : undefined}
    >
      {rubrik && (
        <p className="ruta-rubrik">
          <Ikon namn={ikon ?? standard[ton]!} storlek={18} />
          <span>{rubrik}</span>
        </p>
      )}
      <div className="ruta-innehall">{children}</div>
    </aside>
  );
}

/** Ett fällbart avsnitt, byggt på details så att det fungerar utan skript och med tangentbord. */
export function Fall({
  rubrik,
  children,
  oppen,
  ikon,
}: {
  rubrik: ReactNode;
  children: ReactNode;
  oppen?: boolean;
  ikon?: IkonNamn;
}) {
  return (
    <details className="fall-ut" open={oppen}>
      <summary>
        {ikon && <Ikon namn={ikon} storlek={18} />}
        <span>{rubrik}</span>
        <svg className="fall-pil" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M6 9 L12 15 L18 9"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </summary>
      <div className="fall-innehall">{children}</div>
    </details>
  );
}

/** Länkar till sådant som hör ihop, i en ruta längst ner på sidan. */
export function Relaterat({
  lankar,
}: {
  lankar: { href: string; text: string; ikon?: IkonNamn; sma?: string }[];
}) {
  if (lankar.length === 0) return null;
  return (
    <nav className="relaterat" aria-label="Relaterat">
      <p className="relaterat-rubrik">Relaterat</p>
      <ul>
        {lankar.map((l) => (
          <li key={l.href + l.text}>
            <a href={l.href}>
              <Ikon namn={l.ikon ?? "pil"} storlek={16} />
              <span>
                {l.text}
                {l.sma && <span className="small"> {l.sma}</span>}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

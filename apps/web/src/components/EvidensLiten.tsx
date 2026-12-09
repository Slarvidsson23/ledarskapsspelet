// Det lilla evidenskortet och kopplingarna mellan forskningsregistret och spelet. Ligger i huvudpaketet, eftersom
// kortet visas vid återkopplingen. Texterna till posterna laddas först när banken eller en post öppnas.
import { course, evidence } from "@ledarskapsspelet/content";
import { klasser, poster, post, type Klass, type Post } from "@ledarskapsspelet/ramverk";

export interface Koppling {
  post: Post;
  /** Evidenskort i spelet som bygger på posten: påstående, begränsning och hur spelet använder det. */
  kort: typeof evidence;
  /** Fördjupningskort i spelet som hänvisar till posten. */
  fordjupning: { id: string; title: string }[];
  /** Kriterier som posten ger stöd åt, som "F1.K3". */
  crits: string[];
  /** Fall där kriterierna prövas. */
  fall: { id: string; title: string }[];
  /** Andra poster i samma område eller som nämns på samma kort. */
  relaterade: Post[];
}

export function kopplingar(id: string): Koppling | null {
  const p = post(id);
  if (!p) return null;
  const nr = Number(id);
  const kort = evidence.filter((e) => e.register.includes(nr));
  const fordjupning = Object.values(course.cards ?? {})
    .filter((c) => c.refs.includes(id))
    .map((c) => ({ id: c.id, title: c.title }));
  // Bara kriterier som ett evidenskort uttryckligen bygger på posten. Ett fördjupningskort kan vara läsning
  // för många kriterier utan att posten bär dem.
  const crits = [...new Set(kort.flatMap((e) => e.crits))].sort();
  const fall = course.offers
    .filter((o) => o.skill && o.crits?.some((c) => crits.includes(`${o.skill}.${c}`)))
    .map((o) => {
      const caseId = course.scenes[o.scene]?.case ?? o.id;
      return { id: caseId, title: course.cases?.[caseId]?.title ?? o.label };
    })
    .filter((f, i, xs) => xs.findIndex((x) => x.id === f.id) === i)
    .slice(0, 8);
  const sammaKort = new Set(
    [
      ...kort.flatMap((e) => e.register.map(String)),
      ...Object.values(course.cards ?? {})
        .filter((c) => c.refs.includes(id))
        .flatMap((c) => c.refs),
    ].filter((x) => x !== id),
  );
  const relaterade = [
    ...poster.filter((x) => sammaKort.has(x.id)),
    ...poster.filter((x) => x.omrade === p.omrade && x.id !== id && !sammaKort.has(x.id)),
  ].slice(0, 6);
  return { post: p, kort, fordjupning, crits, fall, relaterade };
}

export const kritNamn = (k: string) => {
  const [s, c] = k.split(".");
  return course.skills[s ?? ""]?.criteria.find((x) => x.id === c)?.label ?? k;
};

export function KlassMarke({ k }: { k: Klass }) {
  return (
    <span className={`klass klass-${k}`} title={klasser[k].betyder}>
      {k} · {klasser[k].namn}
    </span>
  );
}

/** Litet kort: nyckelinformation och en länk. Används vid återkopplingen och i listor. */
export function EvidensLiten({ id, goto }: { id: string; goto: (hash: string) => void }) {
  const p = post(id);
  if (!p) return null;
  return (
    <a
      className="evidens-liten"
      href={`#evidens-${id}`}
      onClick={(e) => {
        e.preventDefault();
        goto(`evidens-${id}`);
      }}
    >
      <KlassMarke k={p.klass} />
      <span className="evidens-namn">{p.namn}</span>
      <span className="small">{p.upphov}</span>
    </a>
  );
}

/** Poster som stöder ett kriterium, för en liten not vid återkopplingen. */
export function posterFor(crit: string): string[] {
  const fran = evidence.filter((e) => e.crits.includes(crit)).flatMap((e) => e.register.map(String));
  return [...new Set(fran)].filter((id) => post(id)).slice(0, 2);
}

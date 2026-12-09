// Typerna för administratörens analys, utan beroenden, så att webbklienten kan använda dem.
export type Status = "ny" | "noterad" | "atgardad" | "ignorerad";
export type Niva = "hog" | "medel" | "lag";
export type Omrade = "innehall" | "bedomning" | "anvandning" | "teknik" | "person" | "grupp";

export interface Regel {
  id: string;
  omrade: Omrade;
  rubrik: string;
  villkor: string;
  minsta: string;
  forslag: string;
}

export interface Avvikelse {
  nyckel: string;
  regel: string;
  omrade: Omrade;
  niva: Niva;
  rubrik: string;
  beskrivning: string;
  forslag: string;
  n: number;
  scen?: string;
  person?: string;
  grupp?: string;
  krit?: string;
  status: Status;
  notering: string | null;
}

export interface Steg {
  nyckel: string;
  omrade: Omrade;
  prioritet: 1 | 2 | 3;
  rubrik: string;
  signaler: string[];
  forslag: string[];
  berorda: number;
  avvikelser: string[];
}

export interface ScenStat {
  id: string;
  titel: string;
  fall: string;
  fallTitel: string;
  bedomd: boolean;
  harUnderlag: boolean;
  nadde: number;
  val: number;
  medianS: number | null;
  q1S: number | null;
  q3S: number | null;
  stannade: number;
  ledtrad: number;
  omval: number;
  fordelning: { id: string; text: string; n: number }[];
  alternativ: number;
  obs: { visat: number; delvis: number; ej: number };
  sett: number;
  underlagOppnat: number;
}

/** Svårigheten ur spelarnas första försök: andel av maxpoängen för valen, i snitt per spelare. */
export interface Svarighet {
  spelare: number;
  andel: number | null;
  grad: "latt" | "medel" | "svar" | null;
  /** Plats bland fallen med tillräckligt underlag, 1 = svårast. */
  rang: number | null;
}

export interface FallStat {
  id: string;
  titel: string;
  arena: string;
  paborjade: number;
  klara: number;
  svarighet: Svarighet;
}

export interface KritStat {
  nyckel: string;
  label: string;
  obs: { visat: number; delvis: number; ej: number };
  personer: { visat: number; delvis: number; ej: number; otillrackligt: number };
  bedomning: { n: number; bedomareEniga: number; motorEnig: number };
}

export interface PersonRad {
  id: string;
  namn: string | null;
  email: string | null;
  gast: boolean;
  grupp: string | null;
  samtycke: boolean;
  start: string | null;
  senast: string | null;
  aktivMin: number;
  besok: number;
  val: number;
  ledtrad: number;
  omval: number;
  lasningar: number;
  fallKlara: number;
  fallPaborjade: number;
  medianValS: number | null;
  avslutad: boolean;
  plats: string | null;
  kriterier: Record<string, string>;
  flaggor: string[];
  omspelningsfel: boolean;
}

export interface GruppStat {
  id: string;
  namn: string;
  kod: string;
  spelare: number;
  aktiva7: number;
  medianAktivMin: number | null;
  fallKlaraMedian: number | null;
  visatAndel: number | null;
  kriterier: Record<string, { visat: number; n: number }>;
}

export interface Anvandning {
  samtyckt: number;
  besok: number;
  vyer: { target: string; besokare: number; ganger: number; tidMin: number }[];
  oppnat: { target: string; n: number; personer: number }[];
  klick: { target: string; n: number }[];
  fel: { target: string; n: number; personer: number }[];
  skarmar: { target: string; n: number }[];
  teman: { target: string; n: number }[];
}

export interface Oversikt {
  nu: string;
  grupp: string | null;
  nyckeltal: {
    spelare: number;
    inloggade: number;
    gaster: number;
    aktiva7: number;
    samtyckt: number;
    omgangar: number;
    avslutade: number;
    val: number;
    ledtradar: number;
    omval: number;
    medianAktivMin: number | null;
    medianValS: number | null;
    fallKlara: number;
    medianFallKlara: number | null;
    aterkommer: number;
  };
  perDag: { dag: string; spelare: number; val: number }[];
  grupper: GruppStat[];
  fall: FallStat[];
  scener: ScenStat[];
  kriterier: KritStat[];
  personer: PersonRad[];
  anvandning: Anvandning;
  avvikelser: Avvikelse[];
  steg: Steg[];
  regler: Regel[];
}

export interface Steg1 {
  seq: number;
  kind: string;
  t: number;
  /** Scenen spelaren stod i när händelsen gjordes. */
  scen: string;
  /** Tid i scenen fram till händelsen, utan pauser. Bara för val. */
  tidMs: number | null;
  /** Gapet sedan förra händelsen, utan att pauser tagits bort. */
  gapMs: number | null;
  val?: string;
  text?: string;
  picks?: Record<string, string>;
  obs: { krit: string; niva: string }[];
  fritext?: string;
  sakerhet?: number;
  utforskar: boolean;
}

export interface PersonDetalj {
  rad: PersonRad;
  grupp: string | null;
  omgangar: {
    id: string;
    version: string;
    status: string;
    skapad: string;
    fel: string | null;
    steg: (Omit<Steg1, "fritext"> & { titel: string; fall: string; fritext?: string })[];
  }[];
  anvandning: Anvandning;
  besok: { sid: string; start: string; slut: string; min: number; vyer: string[]; skarm: string | null }[];
}

// Spelets struktur ovanpå kompetensmodellen: tre axlar (förmåga, arena, mognad), kategorier som diplomen
// gäller, regler för diplom och medaljer, och kortsorterna i kunskapslagret.
//
// Status: utkast 2026-12-08 (fas 1). Arenornas och kategoriernas indelning ska prövas med målgruppen.

import type { StegId } from "./kompetens.ts";

// ———————————————————————————————————————————— Arenor

export type ArenaGrupp = "arbete" | "vardag" | "sjalv";

export interface Arena {
  id: string;
  namn: string;
  grupp: ArenaGrupp;
  /** Exempel på roller och situationer, som stöd för författaren. */
  exempel: string[];
  /** Fall i arenan kan räknas mot ett diplom. Annars är arenan en övningsplats. */
  intyg: boolean;
  /** Varför arenan kan eller inte kan ge intyg. */
  motivering: string;
}

export const arenor: Arena[] = [
  {
    id: "naringsliv",
    namn: "Näringsliv",
    grupp: "arbete",
    exempel: ["konsultbolag", "tillverkning", "handel", "startup"],
    intyg: true,
    motivering: "Kärnan i forskningsregistret gäller arbetsgrupper i organisationer.",
  },
  {
    id: "offentlig",
    namn: "Offentlig sektor",
    grupp: "arbete",
    exempel: ["kommunal förvaltning", "skola", "vård", "myndighet"],
    intyg: true,
    motivering:
      "Samma förmågor, men med politisk styrning, offentlighet och lagbundet mandat. Därför en egen arena.",
  },
  {
    id: "forening",
    namn: "Förening och ideellt arbete",
    grupp: "vardag",
    exempel: ["styrelse", "bostadsrättsförening", "frivilligorganisation"],
    intyg: true,
    motivering:
      "Ledarskap utan anställning och ofta utan mandat. Prövar påverkan och samverkan på riktigt, och räknas därför mot diplom.",
  },
  {
    id: "idrott",
    namn: "Idrott och lag",
    grupp: "vardag",
    exempel: ["ungdomstränare", "lagledare", "föräldragrupp i ett lag"],
    intyg: true,
    motivering:
      "Ledarrollen i en förening. Det som bedöms är hur spelaren leder vuxna och samordnar, aldrig hur barn uppfostras.",
  },
  {
    id: "familj",
    namn: "Familj och föräldraskap",
    grupp: "vardag",
    exempel: ["barn", "tonåringar", "gemensamma beslut i hushållet"],
    intyg: false,
    motivering:
      "Övning och reflektion, inget intyg. Att intyga någons föräldraskap är etiskt tveksamt och vilar på en annan forskning än registrets.",
  },
  {
    id: "relationer",
    namn: "Nära relationer",
    grupp: "vardag",
    exempel: ["partner", "syskon", "åldrande föräldrar", "vänner"],
    intyg: false,
    motivering: "Övning och reflektion, inget intyg, av samma skäl som familjen.",
  },
  {
    id: "sjalv",
    namn: "Självledarskap",
    grupp: "sjalv",
    exempel: ["prioritera", "hålla egna åtaganden", "återhämtning", "be om hjälp"],
    intyg: false,
    motivering:
      "Övning tills kriterierna för självledarskap är granskade. Förmågan syns i de andra arenorna och intygas där.",
  },
];

/** Ansvarsnivå är en egenskap hos fallet, inte en mognadsnivå: förmågan är densamma, mandatet skiljer sig. */
export const ansvarsnivaer = [
  { id: "medarbetare", namn: "Medarbetare", mandat: "Inget formellt mandat över andra." },
  {
    id: "informell",
    namn: "Informell ledare eller specialist",
    mandat: "Inflytande genom kunskap och förtroende.",
  },
  { id: "samordnare", namn: "Samordnare eller projektledare", mandat: "Leder arbete men inte personal." },
  { id: "chef", namn: "Första linjens chef", mandat: "Personalansvar och budget för en grupp." },
  { id: "chef_chefer", namn: "Chef över chefer", mandat: "Leder genom andra chefer." },
  { id: "ledning", namn: "Högsta ledning", mandat: "Ansvar för helheten, inför styrelse eller politik." },
  {
    id: "fortroendevald",
    namn: "Förtroendevald",
    mandat: "Mandat från medlemmar eller väljare, ofta ideellt.",
  },
  { id: "privat", namn: "Privat roll", mandat: "Förälder, partner, syskon eller vän. Inget mandat alls." },
] as const;

export type AnsvarId = (typeof ansvarsnivaer)[number]["id"];

// ———————————————————————————————————————————— Kategorier och diplom

export interface Kategori {
  id: string;
  namn: string;
  /** Vad kategorin handlar om, i en mening. */
  fraga: string;
  /** Nivåerna (1–16) som ingår. Varje nivå hör till exakt en kategori. */
  nivaer: number[];
}

export const kategorier: Kategori[] = [
  {
    id: "omdome",
    namn: "Omdöme och beslut",
    fraga:
      "Ser jag vad som händer, och hjälper jag gruppen att besluta när det är osäkert eller målen krockar?",
    nivaer: [1, 3, 9, 10],
  },
  {
    id: "relationer",
    namn: "Relationer och förtroende",
    fraga: "Förstår jag andra, säger jag det som behöver sägas, och reparerar jag när något gått sönder?",
    nivaer: [2, 5, 11],
  },
  {
    id: "paverkan",
    namn: "Påverka utan mandat",
    fraga: "Tar jag initiativ och påverkar, också uppåt och när det kostar något?",
    nivaer: [4, 7, 8, 12],
  },
  {
    id: "samverkan",
    namn: "Samverkan och att leda genom andra",
    fraga: "Får jag personer och grupper som inte lyder under mig att arbeta mot samma sak?",
    nivaer: [6, 13, 14],
  },
  {
    id: "utveckling",
    namn: "Utveckla hur vi arbetar",
    fraga: "Gör jag så att samma problem blir lättare nästa gång?",
    nivaer: [15, 16],
  },
];

/** Diplomets namn per steg. Spelarens egna ord för mognaden, kopplade till kompetensmodellens steg. */
export const diplomniva: Record<StegId, { namn: string; beskrivning: string }> = {
  A: { namn: "Nyfiken", beskrivning: "Nybörjare som ser läget och frågar innan hen drar slutsatser." },
  B: { namn: "Mogen", beskrivning: "Analyserar och tar steg som andra kan ta ställning till och följa." },
  C: { namn: "Förtroendeingivande", beskrivning: "Engagerar andra och håller sitt omdöme under tryck." },
  D: {
    namn: "Stringent",
    beskrivning: "Tydlig och systematisk. Ändrar hur gruppen arbetar så att det håller.",
  },
};

/**
 * Regler för ett diplom i en kategori på ett steg. Ett diplom intygar att förmågan går att föra över, och kräver
 * därför fler arenor ju högre steget är. Arenor utan intyg räknas inte.
 */
export const diplomregler: Record<StegId, { fallPerNiva: number; arenor: number; prov: number }> = {
  A: { fallPerNiva: 2, arenor: 1, prov: 1 },
  B: { fallPerNiva: 2, arenor: 2, prov: 1 },
  C: { fallPerNiva: 2, arenor: 2, prov: 1 },
  D: { fallPerNiva: 3, arenor: 2, prov: 2 },
};

/** Ett diplom är internt tills spelets bedömning har jämförts med något utanför spelet. */
export const diplomstatus = {
  nu: "Internt intyg. Anger kategori, steg, fall, arenor, prövningsform och versioner.",
  certifiering:
    "För en certifiering som andra kan lita på krävs en valideringsstudie: spelets bedömning jämförs med bedömning av samma förmåga utanför spelet, och bedömarnas samstämmighet mäts.",
};

// ———————————————————————————————————————————— Medaljer

export type MedaljSort = "utforskande" | "fordjupning" | "relation" | "reflektion" | "uthallighet";

export const medaljsorter: Record<MedaljSort, string> = {
  utforskande: "Prövade en annan väg i en övning, eller spelade ett fall i en ny arena.",
  fordjupning: "Läste källor, citat och myter bakom valen.",
  relation: "Tog ett sidouppdrag för att reparera eller stärka en relation.",
  reflektion: "Skrev egna reflektioner efter valen.",
  uthallighet: "Kom tillbaka och fortsatte över tid.",
};

/**
 * Medaljer belönar engagemang, aldrig utfall. Grunden: belöningar som väntas och hänger på prestation kan
 * tränga undan den inre motivationen (T27), och spelifiering hjälper bara när den stöder lärandet (T05).
 */
export const medaljregler = [
  "En medalj ges för något spelaren gjorde, aldrig för hur berättelsen slutade eller hur ett val bedömdes.",
  "Medaljer räknas inte mot diplom, och diplom delas inte ut som medaljer.",
  "Topplistan är frivillig och visar bara ett alias som spelaren valt. Den rangordnar utveckling, inte nivå.",
  "Medaljen beskrivs i efterhand som en iakttagelse (”Du läste tre källor”), inte som ett mål att jaga.",
  "Ett sidouppdrag ger medaljen när det är genomfört, oavsett om relationen blev bättre.",
];

/**
 * Poängen ger en graderad bild av framgång i stället för godkänt eller inte. De räknas ur valen (hur väl
 * spelaren läste läget, inte hur berättelsen slutade) och ur engagemang. Topplistan jämför utveckling, så att
 * den som börjar svagt kan ligga först. Grund: T27 (väntade belöningar för prestation kan tränga undan den
 * inre motivationen) och T05 (spelifiering verkar bäst när tävling kombineras med samarbete och berättelse).
 */
export const poangregler = [
  "Ett val ger 3 poäng per kriterium när det visar förmågan, 1 när det visar den delvis och 0 annars. Ett val med ledtråd ger en poäng mindre.",
  "Poängen läses ur valet, aldrig ur utfallet. Ett lyckligt slut ger inga poäng.",
  "Varje fall räknas en gång: det senaste försöket gäller. Ett omtag kan höja eller sänka poängen men aldrig ge dubbelt.",
  "Engagemang ger poäng: en reflektion 1, en ny arena 2, ett läst kort 1 (högst 20), ett genomfört sidouppdrag 2.",
  "Utvecklingen är snittet i de tre senaste försöken minus snittet i de tre första, och räknas från fyra försök.",
  "Poängen räknas av spelservern ur spelarens egen logg. De påverkar inte intyg eller diplom.",
  "Den som är med i en testgrupp kan också se gruppens lista, med samma regler och bara alias.",
  "Utmaningsläget ger inga extra poäng. Det belönas med en medalj för valet, eftersom valet är det spelaren gör.",
  "Gruppmålet visar bara gruppens summa av klara fall, och först när minst tre är med i gruppen.",
];

// ———————————————————————————————————————————— Kunskapslagret

export type KortSort = "kalla" | "citat" | "myt" | "metod" | "malkonflikt" | "jamforelse";

export const kortsorter: Record<KortSort, { namn: string; krav: string }> = {
  kalla: {
    namn: "Källa och läsning",
    krav: "Hänvisar till minst en post i forskningsregistret. Påståendet får inte vara starkare än postens klass.",
  },
  citat: {
    namn: "Citat",
    krav: "Kontrollerat mot primärkällan. Felaktigt tillskrivna citat visas bara som myt, med vad som är känt om ursprunget.",
  },
  myt: {
    namn: "Myt eller missförstånd",
    krav: "Anger vad som påstås, vad forskningen visar och varifrån missförståndet kommer. Hänvisar till en post.",
  },
  metod: {
    namn: "Pedagogiskt grepp",
    krav: "Förklarar varför spelet gör som det gör, t.ex. hämtningsövning eller att pröva före teori.",
  },
  jamforelse: {
    namn: "Två strategier",
    krav: "Jämför två försvarbara strategier och anger villkoret som avgör när vardera passar.",
  },
  malkonflikt: {
    namn: "Målkonflikt",
    krav: "Visar två rimliga mål som krockar och vad som går förlorat med varje val. Utser ingen vinnare.",
  },
};

export type CitatStatus = "verifierat" | "felattribuerat" | "okant";

/** Regler för citat. Ledarskapscitat är ofta felaktigt tillskrivna, därför krävs primärkälla. */
export const citatregler = [
  "Ett citat visas som citat bara med status verifierat och en angiven primärkälla.",
  "Ett felattribuerat citat får bara förekomma i ett mytkort, med det som är känt om ursprunget.",
  "Citat återges kort. Längre resonemang återges med egna ord.",
];

// ———————————————————————————————————————————— Sidouppdrag

export const sidouppdrag = {
  reparera:
    "Låses upp när en relation blivit ansträngd. Spelaren prövar att ta ansvar för sin del, lyssna och hålla ett åtagande.",
  buffra:
    "Kan tas när relationen är stabil. Spelaren bygger förtroende i förväg, t.ex. genom att ge erkännande eller komma överens om hur svåra frågor tas upp.",
  regel:
    "Sidouppdrag är övning. De kan ge bedömningsunderlag men aldrig ett prov, och de är alltid frivilliga.",
};

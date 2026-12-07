import type { Ctx, Level, ObsSpec, Paragraph } from "@ledarskapsspelet/engine";

export const n = (text: string): Paragraph => ({ text });
export const say = (who: string, text: string): Paragraph => ({ who, text });
export const tanke = (text: string): Paragraph => ({ text, kind: "tanke" });
export const notis = (text: string): Paragraph => ({ text, kind: "notis" });

export const obs = (skill: string, crit: string, level: Level, why: string): ObsSpec => ({
  skill,
  crit,
  level,
  why,
});

/** Behåll bara stycken vars villkor är sant. */
export function when(...items: (Paragraph | false | null | undefined)[]): Paragraph[] {
  return items.filter((p): p is Paragraph => Boolean(p));
}

/** Gör om valda repliker till ett sammanhängande meddelande. */
export function message(parts: (string | undefined)[]): string {
  return parts
    .filter((p): p is string => Boolean(p))
    .map((p) => p.replace(/^”|”$/g, ""))
    .join(" ");
}

export function label(
  slots: { id: string; options: { id: string; label: string }[] }[],
  slot: string,
  pick: string | undefined,
): string | undefined {
  const l = slots.find((s) => s.id === slot)?.options.find((o) => o.id === pick)?.label;
  if (!l || !l.startsWith("”")) return undefined;
  return l;
}

export type C = Ctx;

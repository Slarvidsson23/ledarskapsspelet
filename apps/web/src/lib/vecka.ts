// ISO-veckan, till exempel "2026-v50". Räknas i webbläsaren, eftersom motorn inte läser klockan.
export function isoVecka(d: Date = new Date()): string {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dag = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - dag);
  const ar = t.getUTCFullYear();
  const vecka = Math.ceil(((t.getTime() - Date.UTC(ar, 0, 1)) / 86_400_000 + 1) / 7);
  return `${ar}-v${vecka}`;
}

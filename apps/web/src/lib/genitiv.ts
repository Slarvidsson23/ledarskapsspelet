/**
 * Svensk genitiv för ett namn: ett s läggs till, utom när namnet redan slutar på s, x eller z (”Nils perspektiv”,
 * ”Bengt Lindgrens perspektiv”).
 */
export function genitiv(namn: string): string {
  const n = namn.trim();
  return /[sxz]$/i.test(n) ? n : `${n}s`;
}

/** Den gemensamma rubriken för ett perspektiv, samma i alla vyer. */
export function perspektivRubrik(namn: string): string {
  return `Ur ${genitiv(namn)} perspektiv`;
}

import { del1 } from "./del1.ts";
import { del2 } from "./del2.ts";
import { del3 } from "./del3.ts";
import { del4 } from "./del4.ts";
import { del5 } from "./del5.ts";
import { del6 } from "./del6.ts";
import { fordjupning1 } from "./fordjupning1.ts";
import { fordjupning2 } from "./fordjupning2.ts";
import { fordjupning3 } from "./fordjupning3.ts";
import { fordjupning4 } from "./fordjupning4.ts";
import { fordjupning5 } from "./fordjupning5.ts";
import type { EvidensText, Fordjupning } from "./typ.ts";

export type { EvidensText, Fordjupning } from "./typ.ts";

/** Text till varje post i forskningsregistret, med postens id som nyckel. */
export const evidensText: Record<string, EvidensText> = {
  ...del1,
  ...del2,
  ...del3,
  ...del4,
  ...del5,
  ...del6,
};

/** Fördjupning till varje post: hur forskningen gjorts, praktiken och gränserna. Postens id är nyckel. */
export const fordjupning: Record<string, Fordjupning> = {
  ...fordjupning1,
  ...fordjupning2,
  ...fordjupning3,
  ...fordjupning4,
  ...fordjupning5,
};

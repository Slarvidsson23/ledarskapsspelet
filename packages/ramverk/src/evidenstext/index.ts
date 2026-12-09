import { del1 } from "./del1.ts";
import { del2 } from "./del2.ts";
import { del3 } from "./del3.ts";
import { del4 } from "./del4.ts";
import { del5 } from "./del5.ts";
import { del6 } from "./del6.ts";
import type { EvidensText } from "./typ.ts";

export type { EvidensText } from "./typ.ts";

/** Text till varje post i forskningsregistret, med postens id som nyckel. */
export const evidensText: Record<string, EvidensText> = {
  ...del1,
  ...del2,
  ...del3,
  ...del4,
  ...del5,
  ...del6,
};

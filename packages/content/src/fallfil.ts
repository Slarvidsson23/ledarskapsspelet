// Ett fall skrivet i skrivformatet (fall/*.fall.md), efter översättning. Se fall/README.md.
import type { CaseInfo, Character, Offer, Quest, Scene } from "@ledarskapsspelet/engine";

export interface FallFil {
  info: CaseInfo;
  quest: Quest | undefined;
  facts: Record<string, string>;
  characters: Record<string, Character>;
  offer: Offer | undefined;
  scenes: Scene[];
}

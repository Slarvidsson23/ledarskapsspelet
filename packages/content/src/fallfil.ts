// Ett fall skrivet i skrivformatet (fall/*.fall.md), efter översättning. Se fall/README.md.
import type { CaseInfo, Character, Quest, Scene } from "@ledarskapsspelet/engine";

export interface FallFil {
  info: CaseInfo;
  quest: Quest | undefined;
  facts: Record<string, string>;
  characters: Record<string, Character>;
  scenes: Scene[];
}

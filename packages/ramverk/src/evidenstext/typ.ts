// Text till forskningsregistrets poster: vad posten handlar om, ett exempel ur vardagen, en fråga och något
// att pröva, ett vanligt missförstånd och de viktigaste referenserna.
//
// Texterna är skrivna 2026-12-09 utifrån kännedom om litteraturen, inte efter ny läsning av varje källa.
// Referenserna anger de verk som posten oftast hänvisar till. De ska kontrolleras mot källan av en
// ämnesgranskare, som för klassningen, innan de bär publicerat innehåll. Inga citat: allt är återgivet med
// egna ord.

export interface EvidensText {
  /** En mening: vad posten säger, i vardagliga ord. */
  kort: string;
  /** Två till fyra meningar: idén, var den kommer ifrån och vad forskningen visat. */
  beskrivning: string;
  /** Ett vardagsexempel, gärna ur spelets arenor. */
  exempel: string;
  /** En fråga att tänka vidare på. */
  fraga: string;
  /** Något litet att pröva på riktigt. */
  prova: string;
  /** Ett vanligt missförstånd eller en överdrift. */
  missforstand?: string;
  /** De viktigaste referenserna. */
  referenser: string[];
}

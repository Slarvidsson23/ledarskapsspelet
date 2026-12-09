# Instruktioner för agenter i Ledarskapsspelet

Läs README.md först. Designdokumenten är källan när koden och dokumenten skiljer sig, och skillnaden ska rapporteras.

## Måste alltid gälla

- **Motorn är ren.** `packages/engine` får inte använda `Math.random`, `Date.now`, nätverk eller databas. Slump
  injiceras (`seeded`). Imports skrivs med `.ts`-ändelse så att samma kod körs i Deno och Node.
- **Bedömningen gäller valet, inte utfallet.** En observation läses före valets följder och sparar vad spelaren visste.
  Ingen får bli godkänd för att berättelsen slutade lyckligt.
- **Skrivning går via spelservern.** Klienten skriver inte till några tabeller. Nya tabeller får RLS från början, och
  varje ny läsväg behöver ett test i `supabase/tests/database`.
- **Bedömarna är blinda.** Bedömarunderlaget ligger i `game_private` och når bedömare bara via `rate`, utan spelarens
  id, motorns bedömning eller den andra bedömarens svar.
- **Höj `CONTENT_VERSION`** när en scen, ett villkor eller en bedömning ändras.
- **Innehållstesterna ska gå igenom.** Ny scen: se till att den nås, att den inte är en återvändsgränd och att varje
  observation har en återkoppling som pekar på villkoren i scenen.
- **Nya fall skrivs i `packages/content/fall`** när skrivformatet räcker. Kör `pnpm fall` och ändra aldrig
  `src/gen` för hand.
- **Medaljer får aldrig bero på utfall** och räknas inte mot diplom. Kort hänvisar till forskningsregistret, och
  citat visas bara när de är kontrollerade mot primärkällan.
- **Poäng räknas ur valen och engagemanget, aldrig ur utfall**, och bara av spelservern ur loggen. Topplistan är
  frivillig, visar bara alias och rangordnar utveckling (`poangregler` i `packages/ramverk`).
- **Svenska** i allt spelaren ser. Repliker med citattecken ” ”. Inga verkliga personer i fallen.
- Inga hemligheter i repot. Bara `.env.example` checkas in.

## Innan du är klar

`pnpm check`, och om databasen eller funktionerna ändrats: `supabase test db` (eller `scripts/db-local/test.sh`) och
`deno check */index.ts && deno test _shared/` i `supabase/functions`.

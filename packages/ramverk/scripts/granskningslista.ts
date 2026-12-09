import { poster, granskning } from "../src/index.ts";
import { evidensText } from "../src/evidenstext/index.ts";
const rad = (p: (typeof poster)[number]) => {
  const g = granskning(p.id);
  const st = g.status === "ej" ? "☐ ej granskad" : g.status === "rattad" ? "☑ rättad" : "☑ kontrollerad";
  return `| ${p.id} | ${p.namn} | ${p.klass} | ${p.pilot ? "ja" : ""} | ${evidensText[p.id]?.referenser.length ?? 0} | ${st} | ${g.g?.anmarkning ?? ""} |`;
};
const ord = [...poster].sort(
  (a, b) => Number(!!b.pilot) - Number(!!a.pilot) || "ABCDV".indexOf(a.klass) - "ABCDV".indexOf(b.klass),
);
const n = poster.filter((p) => granskning(p.id).status !== "ej").length;
console.log(`# Granskning av evidensbanken

Status ${new Date().toISOString().slice(0, 10)}: ${n} av ${poster.length} poster granskade. Listan genereras ur
\`packages/ramverk/src/granskning.ts\`; ändra där, inte här.

## Vad granskningen omfattar

1. **Referenserna** kontrolleras mot förlagets eller ett bibliografiskt registers uppgifter: författare, år, titel
   med undertitel, tidskrift, volym, nummer och sidor. DOI läggs in där en finns.
2. **Påståendena** i postens text jämförs med källornas sammanfattningar. Ett påstående som inte står i källan
   skrivs om eller tas bort, och rättelsen noteras.
3. **Citat** finns inte i evidenstexterna. De två citat som visas i kunskapslagret (\`packages/content/src/kort.ts\`)
   är kontrollerade och märkta som verifierat respektive felattribuerat.

Det som återstår för en **ämnesgranskare** för varje post: att läsa huvudkällan, bedöma klassningen (A–V) och
pröva om överföringen till vardagsledarskap håller.

## Ordning

Först de poster som bär kriterier i piloten (klara), sedan A- och B-poster (klara), därefter C, D och V.

## Listan

| Id | Post | Klass | Bär kriterier | Referenser | Status | Anmärkning |
| --- | --- | --- | --- | --- | --- | --- |
${ord.map(rad).join("\n")}
`);

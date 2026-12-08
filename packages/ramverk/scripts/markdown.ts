// Skriver ramverkets tabeller som markdown, så att dokumentet byggs från samma data som testerna läser.
//   node --experimental-strip-types scripts/markdown.ts kompetens|evidens|bibel
import { nivaer, steg, kvaliteter } from "../src/kompetens.ts";
import { poster } from "../src/evidens.ts";

const vad = process.argv[2] ?? "kompetens";
const esc = (s: string) => s.replace(/\|/g, "\\|");

function main() {
  if (vad === "kompetens") {
    for (const s of steg) {
      console.log(`### Steg ${s.id}: ${s.namn}\n`);
      console.log(`${s.fraga}\n`);
      console.log("| Nivå | Kriterium | Spelaren … | Syns när | Evidens |");
      console.log("| --- | --- | --- | --- | --- |");
      for (const n of nivaer.filter((x) => x.steg === s.id)) {
        n.kriterier.forEach((c, i) => {
          const first = i === 0;
          const pre = n.forkunskap.length
            ? ` Bygger på ${n.forkunskap.map((p) => `N${String(p).padStart(2, "0")}`).join(", ")}.`
            : "";
          console.log(
            `| ${first ? `**${n.nr}. ${esc(n.namn)}**` : ""} | ${c.id.slice(4)} ${esc(c.namn)} | ${esc(c.visar)} | ${first ? esc(n.synsNar.join(" ")) + pre : ""} | ${first ? n.evidens.join(", ") : ""} |`,
          );
        });
      }
      console.log("");
    }
    console.log("### Mänskliga kvaliteter, bedömda på tvären\n");
    console.log("| Kvalitet | Spelaren … | Evidens |");
    console.log("| --- | --- | --- |");
    for (const q of kvaliteter) console.log(`| ${q.namn} | ${esc(q.visar)} | ${q.evidens.join(", ")} |`);
  }
  if (vad === "evidens") {
    const bar = (id: string) =>
      [
        ...nivaer.filter((n) => n.evidens.includes(id)).map((n) => n.id),
        ...kvaliteter.filter((q) => q.evidens.includes(id)).map((q) => q.namn),
      ].join(", ");
    console.log("| Nr | Post | Klass | Grund för klassningen | Bär |");
    console.log("| --- | --- | --- | --- | --- |");
    for (const p of poster)
      console.log(
        `| ${p.id}${p.pilot ? " ★" : ""} | **${esc(p.namn)}**, ${esc(p.upphov)} | ${p.klass} | ${esc(p.grund)}${p.foreslagen ? " Föreslagen av Claude." : ""} | ${bar(p.id) || "–"} |`,
      );
  }
}
void main();

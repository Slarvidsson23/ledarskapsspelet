// Översätter fall/*.fall.md till src/gen/*.ts.
//   pnpm fall           skriver om de genererade filerna
//   pnpm fall --check   kontrollerar att de är aktuella (körs i pnpm check)
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import * as prettier from "prettier";
import { emit, fyllMall, parse, FormatFel } from "./fallformat.ts";

const rot = join(dirname(fileURLToPath(import.meta.url)), "..");
const kalldir = join(rot, "fall");
const gendir = join(rot, "src", "gen");
const check = process.argv.includes("--check");

const namnFor = (fil: string) =>
  "fall_" +
  fil
    .replace(/\.fall\.md$/, "")
    .replace(/[^a-z0-9]/gi, "_")
    .toLowerCase();

async function main() {
  const filer = readdirSync(kalldir)
    .filter((f) => f.endsWith(".fall.md") || f.endsWith(".variant.md"))
    .sort();
  const config = (await prettier.resolveConfig(join(gendir, "index.ts"))) ?? {};
  const format = (kod: string, fil: string) => prettier.format(kod, { ...config, filepath: fil });

  const ut = new Map<string, string>();
  for (const f of filer) {
    const kalla = `packages/content/fall/${f}`;
    let fall;
    try {
      const text = readFileSync(join(kalldir, f), "utf8");
      fall = f.endsWith(".variant.md")
        ? parse(
            fyllMall(text, kalla, (k) => readFileSync(join(kalldir, `${k}.karna.md`), "utf8")),
            kalla,
          )
        : parse(text, kalla);
    } catch (e) {
      if (e instanceof FormatFel) {
        console.error(e.message);
        process.exit(1);
      }
      throw e;
    }
    const namn = namnFor(f);
    ut.set(`${namn}.ts`, await format(emit(fall, namn, kalla), join(gendir, `${namn}.ts`)));
  }
  const index =
    `// Genererad med \`pnpm fall\`: alla fall skrivna i skrivformatet.\n` +
    `import type { FallFil } from "../fallfil.ts";\n` +
    [...ut.keys()].map((f) => `import { ${f.replace(/\.ts$/, "")} } from "./${f}";\n`).join("") +
    `\nexport const filer: FallFil[] = [${[...ut.keys()].map((f) => f.replace(/\.ts$/, "")).join(", ")}];\n`;
  ut.set("index.ts", await format(index, join(gendir, "index.ts")));

  if (check) {
    const fel: string[] = [];
    for (const [f, kod] of ut) {
      const p = join(gendir, f);
      if (!existsSync(p) || readFileSync(p, "utf8") !== kod) fel.push(f);
    }
    if (existsSync(gendir))
      for (const f of readdirSync(gendir)) if (!ut.has(f)) fel.push(`${f} (har ingen källfil)`);
    if (fel.length) {
      console.error(`De genererade fallen är inte aktuella: ${fel.join(", ")}. Kör pnpm fall.`);
      process.exit(1);
    }
    console.log(`Fallen är aktuella (${filer.length} filer).`);
    return;
  }
  if (existsSync(gendir)) rmSync(gendir, { recursive: true });
  mkdirSync(gendir, { recursive: true });
  for (const [f, kod] of ut) writeFileSync(join(gendir, f), kod);
  console.log(`Skrev ${ut.size} filer till packages/content/src/gen.`);
}

await main();

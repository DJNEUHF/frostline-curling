// Frostline hand-in program.
// Copies game/ and screenshots/ beside this file into the output directory
// (MAKEFUN_OUTPUT_DIR outside the grader, /output inside it), then writes
// dossier.json with the kit's buildDossier so the scorer can verify it
// byte for byte against the same game and screenshots.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function copyTree(name: string): void {
  const src = join(here, name);
  if (!existsSync(src)) throw new Error("missing " + name + "/ beside main.ts");
  cpSync(src, join(outDir, name), { recursive: true });
}

mkdirSync(outDir, { recursive: true });
copyTree("game");
copyTree("screenshots");

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outDir, "dossier.json"), dossier);
console.log("Frostline handed in: game, screenshots and dossier.json written to " + outDir);

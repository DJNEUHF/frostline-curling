import { cp, mkdir, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const output = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");

async function submit() {
  await mkdir(output, { recursive: true });
  for (const folder of ["game", "screenshots"]) {
    await cp(join(root, folder), join(output, folder), { recursive: true });
  }

  // Measure the staged files so the dossier describes exactly what ships.
  const dossier = await buildDossier(output, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  });
  await writeFile(join(output, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
}

await submit();

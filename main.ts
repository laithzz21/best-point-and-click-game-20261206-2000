// Wren and the Clockwork Sunflower — make.fun entrypoint (Node 22, standard library only).
// Copies the static game/ and screenshots/ beside this file into the output directory
// (MAKEFUN_OUTPUT_DIR locally, /output in the grader) and writes dossier.json with the
// vendored make.fun library. The game itself is plain offline HTML/canvas: open
// game/index.html in desktop Chrome, or stage a screenshot scene with ?shot=cover|clue|bloom|win.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

for (const required of ['game/index.html', 'screenshots/1-cover.jpg']) {
  if (!existsSync(join(here, required))) {
    console.error('main.ts: missing required file ' + required);
    process.exit(1);
  }
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('dossier.json written to ' + out);
} catch (err) {
  if (err instanceof DossierError) console.error('main.ts: dossier refused: ' + err.message);
  else throw err;
  process.exitCode = 1;
}

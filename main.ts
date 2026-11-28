// Household Ledger — entrypoint (Node 22, standard library only).
//
// The site itself is the static app/ folder beside this file: plain HTML, CSS
// and ES modules, no build step, and the Alvarez family budget it shows lives
// in its own data.js. The screenshots/ folder holds real renders of that site.
// This program is only the handoff: it checks the entry against the scorer's
// caps first, copies both folders into the output directory, and writes
// dossier.json there with the vendored make.fun library
// (vendor/makefun-frontend.ts, left exactly as the kit shipped it). It reads
// nothing from the network and writes the same bytes every run.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The entry is refused upstream when a cap is breached, so check the ones
// this program can see before copying anything: app/index.html must exist,
// screenshots/ must hold 3 or 4 images of at most 256 KiB each, and app/
// must stay inside its 993-file, 16 MiB budget.
const fail = (message) => {
  console.error(`household-ledger: ${message}`);
  process.exit(1);
};
const indexPath = join(here, 'app', 'index.html');
if (!existsSync(indexPath)) fail('app/index.html is missing');
const shotDir = join(here, 'screenshots');
const shots = existsSync(shotDir)
  ? readdirSync(shotDir).filter((f) => !f.startsWith('.'))
  : [];
if (shots.length < 3 || shots.length > 4) fail(`screenshots/ holds ${shots.length} images, need 3 or 4`);
for (const shot of shots) {
  const bytes = statSync(join(shotDir, shot)).size;
  if (bytes > 262144) fail(`${shot} is ${bytes} bytes, over the 256 KiB cap`);
}
const countFiles = (dir) => {
  let n = 0;
  let bytes = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      const sub = countFiles(path);
      n += sub.n;
      bytes += sub.bytes;
    } else {
      n += 1;
      bytes += statSync(path).size;
    }
  }
  return { n, bytes };
};
const appSize = countFiles(join(here, 'app'));
if (appSize.n > 993) fail(`app/ holds ${appSize.n} files, over the 993 cap`);
if (appSize.bytes > 16777216) fail(`app/ is ${appSize.bytes} bytes, over the 16 MiB cap`);

// Fresh output directory, then the site and its screenshots, copied whole.
mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(shotDir)) {
  cpSync(shotDir, join(out, 'screenshots'), { recursive: true });
}

// The dossier is the judge's view of the entry: the first load's files and
// bytes, the screenshots, and the source outline. It must be byte for byte
// what the vendored library writes, so the caps below mirror the scorer's
// gate (reference/gate.json): at most 4 screenshots of 256 KiB, app/ at
// most 993 files and 16 MiB, and the dossier text itself capped.
const dossierPath = join(out, 'dossier.json');
const dossierBytes = buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 });
writeFileSync(dossierPath, dossierBytes);
// The dossier must be valid JSON under its 1.5 MiB cap; refuse to hand in
// a broken one instead of discovering it at the gate. buildDossier hands
// back bytes, so decode them before parsing.
const dossierJson = Buffer.from(dossierBytes).toString('utf8');
if (Buffer.byteLength(dossierJson, 'utf8') > 1572864) fail(`dossier.json is ${Buffer.byteLength(dossierJson, 'utf8')} bytes, over the 1.5 MiB cap`);
JSON.parse(dossierJson);

// A short build summary on stdout (never into /output, so the bytes the
// grader compares stay identical run to run).
console.log(
  `household-ledger: app/ (${appSize.n} files, ${appSize.bytes} bytes) + ${shots.length} screenshot(s) -> ${out} (dossier.json ${statSync(dossierPath).size} bytes)`,
);

// Wgrywa paczki zip z treścią. Użycie: node narzedzia/importuj.mjs paczka1.zip paczka2.zip
// Bierze tylko lekcje, pytania i analizę. Lekcje działu z paczki zastępują poprzednie.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const kat = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WOLNO = [/^tresci\/[^/]+\/.+\.md$/, /^pytania\/.+\.json$/, /^fiszki\/.+\.json$/, /^analiza\/.+\.(md|json)$/];
const tar = process.platform === 'win32' ? path.join(process.env.SystemRoot, 'System32/tar.exe') : 'unzip';
for (const zip of process.argv.slice(2)) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'makler-paczka-'));
  try {
    execFileSync(tar, process.platform === 'win32' ? ['-xf', path.resolve(zip), '-C', tmp] : ['-q', path.resolve(zip), '-d', tmp]);
    const pliki = fs.readdirSync(tmp, { recursive: true, withFileTypes: true }).filter((f) => f.isFile())
      .map((f) => path.join(f.parentPath, f.name)).map((f) => [f, path.relative(tmp, f).replaceAll('\\', '/').replace(/^makler\//, '')]);
    const dobre = pliki.filter(([, c]) => WOLNO.some((w) => w.test(c)));
    for (const d of new Set(dobre.filter(([, c]) => c.startsWith('tresci/')).map(([, c]) => c.split('/')[1]))) fs.rmSync(path.join(kat, 'tresci', d), { recursive: true, force: true });
    for (const [f, c] of dobre) { fs.mkdirSync(path.dirname(path.join(kat, c)), { recursive: true }); fs.copyFileSync(f, path.join(kat, c)); }
    console.log(`${path.basename(zip)}: ${dobre.length} plików, pominięte: ${pliki.length - dobre.length}`);
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
}

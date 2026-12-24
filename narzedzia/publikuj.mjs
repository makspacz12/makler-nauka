// Buduje stronę, sprawdza ją i wysyła gotowe pliki na gałąź gh-pages, z której GitHub Pages wyświetla stronę.
// Z dopiskiem --proba robi wszystko poza wysłaniem.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const korzen = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const strona = path.join(korzen, 'gotowe');
const indeks = path.join(korzen, '.git', 'indeks-strony');
const git = (...a) => execFileSync('git', a, { cwd: korzen, encoding: 'utf8', env: { ...process.env, GIT_INDEX_FILE: indeks }, stdio: ['ignore', 'pipe', 'inherit'] }).trim();
const node = (...a) => execFileSync(process.execPath, a, { cwd: korzen, stdio: 'inherit' });

node('--test', ...fs.readdirSync(path.join(korzen, 'testy')).filter((p) => p.endsWith('.test.mjs')).map((p) => `testy/${p}`));
node('narzedzia/buduj.mjs', '--scisle');
fs.writeFileSync(path.join(strona, '.nojekyll'), '');
fs.rmSync(indeks, { force: true });
try {
  git(`--work-tree=${strona}`, 'add', '-A', '-f', '.');
  const drzewo = git('write-tree');
  const pliki = git('ls-files').split('\n').length;
  if (process.argv.includes('--proba')) console.log(`Próba: ${pliki} plików, nic nie wysłano.`);
  else {
    const zdalna = git('ls-remote', 'origin', 'refs/heads/gh-pages').split(/\s/)[0];
    if (zdalna) git('fetch', '-q', 'origin', 'gh-pages');
    const zmiana = git('commit-tree', drzewo, ...(zdalna ? ['-p', zdalna] : []), '-m', 'Nowa wersja strony');
    git('push', '-q', 'origin', `${zmiana}:refs/heads/gh-pages`);
    console.log(`Wysłano ${pliki} plików. Strona odświeży się w ciągu kilku minut.`);
  }
} finally { fs.rmSync(indeks, { force: true }); }

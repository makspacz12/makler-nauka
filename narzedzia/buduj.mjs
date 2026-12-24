// Składa gotową stronę w folderze gotowe/. Uruchom: npm run buduj
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { wczytaj, pliki } from './tresc.mjs';

const kat = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const p = (...x) => path.join(kat, ...x);
const konf = JSON.parse(fs.readFileSync(p('konfiguracja.json'), 'utf8'));
const prawdziwa = pliki(p('tresci'), '.md').length + pliki(p('pytania'), '.json').length > 0;
const testowe = !prawdziwa && fs.existsSync(p('dane-testowe'));
const d = wczytaj(testowe ? p('dane-testowe') : kat, konf);

// Bez ręcznego rozkładu w konfiguracji próbny egzamin naśladuje proporcje działów z oficjalnych testów KNF.
const oficjalne = d.pytania.filter((q) => q.oficjalne);
if (!Object.keys(konf.egzamin.rozklad ?? {}).length && oficjalne.length >= konf.egzamin.liczbaPytan) {
  konf.egzamin.rozklad = {};
  for (const q of oficjalne) konf.egzamin.rozklad[q.dzial] = (konf.egzamin.rozklad[q.dzial] ?? 0) + 1;
}

fs.rmSync(p('gotowe'), { recursive: true, force: true });
fs.cpSync(p('strona'), p('gotowe'), { recursive: true });
const nm = p('node_modules');
fs.mkdirSync(p('gotowe/czcionki'), { recursive: true });
fs.cpSync(path.join(nm, 'katex/dist/katex.min.css'), p('gotowe/katex/katex.min.css'));
for (const f of fs.readdirSync(path.join(nm, 'katex/dist/fonts'))) {
  if (f.endsWith('.woff2')) fs.cpSync(path.join(nm, 'katex/dist/fonts', f), p('gotowe/katex/fonts', f));
}
const af = path.join(nm, '@fontsource-variable/atkinson-hyperlegible-next/files');
for (const f of fs.readdirSync(af)) fs.cpSync(path.join(af, f), p('gotowe/czcionki', f));

const zapisz = (nazwa, klucz, dane) => {
  fs.mkdirSync(p('gotowe/dane'), { recursive: true });
  fs.writeFileSync(p('gotowe/dane', `${nazwa}.js`), `(window.DANE=window.DANE||{})[${JSON.stringify(klucz)}]=${JSON.stringify(dane)};\n`);
};
zapisz('indeks', 'indeks', {
  konf, testowe, dzialy: d.dzialy, analiza: d.analiza, typy: d.typy, wersja: Date.now().toString(36),
  lekcje: d.lekcje.map(({ html, esencja, pulapki, zrodla, ...l }) => l),
});
zapisz('pytania', 'pytania', d.pytania);
zapisz('kompendium', 'kompendium', { wzory: d.wzory, lekcje: d.lekcje.map(({ id, esencja, pulapki }) => ({ id, esencja, pulapki })) });
zapisz('fiszki', 'fiszki', d.fiszki);
zapisz('szukaj', 'szukaj', d.szukaj);
for (const x of d.dzialy) {
  zapisz(`lekcje-${x.id}`, `lekcje-${x.id}`, Object.fromEntries(d.lekcje.filter((l) => l.dzial === x.id).map(({ id, html, zrodla }) => [id, { html, zrodla }])));
}
// Znacznik wersji, żeby przeglądarka po aktualizacji nie pokazała starych plików.
const v = Date.now().toString(36);
fs.writeFileSync(p('gotowe/index.html'), fs.readFileSync(p('gotowe/index.html'), 'utf8').replaceAll('__V__', v));
fs.writeFileSync(p('gotowe/.nojekyll'), '');

console.log(`${testowe ? 'DANE TESTOWE. ' : ''}Działy: ${d.dzialy.length}, lekcje: ${d.lekcje.length}, wzory: ${d.wzory.length}, fiszki: ${d.fiszki.length}, `
  + `pytania: ${d.pytania.length} (oficjalne: ${d.pytania.filter((q) => q.oficjalne).length}, nieaktualne: ${d.pytania.filter((q) => q.stare).length}, odrzucone: ${d.odrzucone})`);
const bezLekcji = d.pytania.filter((q) => !q.lekcja).length;
if (bezLekcji) console.log(`Pytania bez pasującej lekcji: ${bezLekcji}`);
if (d.uwagi.length) console.log(`\nDo poprawy (${d.uwagi.length}):\n- ${d.uwagi.join('\n- ')}`);
if (process.argv.includes('--scisle') && d.uwagi.length) process.exit(1);

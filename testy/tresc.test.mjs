import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { wczytaj, wzorTekstem } from '../narzedzia/tresc.mjs';

const zrob = (pliki, konf = {}) => {
  const k = fs.mkdtempSync(path.join(os.tmpdir(), 'makler-'));
  for (const [f, t] of Object.entries(pliki)) { fs.mkdirSync(path.dirname(path.join(k, f)), { recursive: true }); fs.writeFileSync(path.join(k, f), t); }
  try { return wczytaj(k, konf); } finally { fs.rmSync(k, { recursive: true }); }
};
const q = (x) => ({ id: '1', dzial: 'Prawo rynku', temat: 'zlecenia', typ: 'teoria', tresc: 'T', odpowiedzi: { A: 'a', B: 'b', C: 'c', D: 'd' }, poprawna: 'A', wyjasnienie: 'w', podstawa: 'p', zrodlo: 'autorskie', trudnosc: 1, nieaktualne: false, ...x });
const lekcja = '---\ntytul: Zlecenia\ndzial: Prawo rynku\ntemat: zlecenia\nstan_prawny: 2026-12-01\nzrodla: [a, {tytul: b, url: "https://x.pl"}]\n---\n';

test('nowy dział powstaje z folderu, a pytania łączą się z lekcją', () => {
  const d = zrob({ 'tresci/prawo/01-zlecenia.md': lekcja + 'Tekst', 'pytania/a.json': JSON.stringify([q(), q({ id: '2', dzial: 'prawo' }), q({ id: '3', dzial: 'Nowy dział' })]) });
  assert.deepEqual(d.dzialy.map((x) => x.nazwa), ['Prawo rynku', 'Nowy dział']);
  assert.deepEqual(d.pytania.map((x) => x.lekcja), ['prawo/01-zlecenia', 'prawo/01-zlecenia', null]);
  assert.equal(d.lekcje[0].stan, '2026-12-01'); assert.equal(d.lekcje[0].zrodla.length, 2);
});
test('dzialy.json ustala nazwy i kolejność, a puste działy się nie pokazują', () => {
  const d = zrob({ 'analiza/dzialy.json': JSON.stringify([{ slug: 'b', dzial: 'Zet', tematy: [{ temat: 'T1' }] }, { slug: 'a', dzial: 'Alfa', tematy: [] }, { slug: 'c', dzial: 'Pusty', tematy: [] }]), 'pytania/a.json': JSON.stringify([q({ dzial: 'Alfa' }), q({ id: '2', dzial: 'b' })]) });
  assert.deepEqual(d.dzialy.map((x) => [x.id, x.nazwa]), [['b', 'Zet'], ['a', 'Alfa']]); assert.deepEqual(d.dzialy[0].tematy, ['T1']);
});
test('kompendium i wzory: esencja, pułapki, bez wzorów z przykładów', () => {
  const d = zrob({ 'tresci/x/01.md': lekcja + '## Cena\n\n$$P=1$$\n\n## Przykład\n\n### Krok\n\n$$2=2$$\n\n## Do zapamiętania\n\n- raz\n\n## Typowe błędy\n\n- dwa\n' });
  assert.equal(d.wzory.length, 1); assert.match(d.lekcje[0].esencja, /raz/); assert.match(d.lekcje[0].pulapki, /dwa/); assert.doesNotMatch(d.lekcje[0].esencja, /dwa/);
});
test('kwoty w dolarach nie są wzorem, a zły wzór jest zgłaszany', () => {
  const d = zrob({ 'tresci/x/01.md': lekcja + 'Kurs $5 i $6. Wzór $x^2$.\n\n$$\\frac{1$$\n' });
  assert.match(d.lekcje[0].html, /Kurs \$5 i \$6/); assert.equal(d.lekcje[0].html.match(/class="katex"/g).length, 1);
  assert.ok(d.uwagi.some((u) => /LaTeX/.test(u)));
});
test('błędne pytania są pomijane i opisane', () => {
  const d = zrob({ 'pytania/a.json': JSON.stringify([q(), q(), q({ id: '2', poprawna: 'E' }), q({ id: '3', zrodlo: 'KNF, egzamin 2024-03-17, pytanie 12', nieaktualne: true })]), 'pytania/b.json': '[' });
  assert.equal(d.pytania.length, 2); assert.equal(d.odrzucone, 2); assert.equal(d.uwagi.length, 3);
  assert.deepEqual([d.pytania[1].oficjalne, d.pytania[1].stare, d.pytania[1].zestaw], [true, true, 'KNF, egzamin 2024-03-17']);
});
test('dział spoza egzaminu jest oznaczony i stoi na końcu', () => {
  const d = zrob({ 'tresci/dodatkowe/01-a.md': lekcja.replace('Prawo rynku', 'Dodatkowe'), 'tresci/prawo/01-a.md': lekcja, 'pytania/a.json': JSON.stringify([q(), q({ id: '2', dzial: 'dodatkowe' })]) }, { dzialyPozaEgzaminem: ['dodatkowe'] });
  assert.deepEqual(d.dzialy.map((x) => [x.id, x.poza]), [['prawo', false], ['dodatkowe', true]]); assert.deepEqual(d.pytania.map((x) => x.poza), [false, true]);
});
test('uwaga do pytania jest nieobowiązkowa', () => {
  const d = zrob({ 'pytania/a.json': JSON.stringify([q({ uwaga: 'Zmiana $x$' }), q({ id: '2' })]) });
  assert.match(d.pytania[0].uwaga, /Zmiana.*katex/s); assert.equal(d.pytania[1].uwaga, '');
});
test('HTML w treści nie działa jako kod', () => {
  const d = zrob({ 'pytania/a.json': JSON.stringify([q({ tresc: '<img src=x onerror=alert(1)>', odpowiedzi: { A: '- 5%', B: '<b>x</b>' } })]) });
  assert.doesNotMatch(d.pytania[0].tresc + d.pytania[0].odp.B, /<img|<b>/); assert.equal(d.pytania[0].odp.A, '- 5%');
});
test('odnośnik między lekcjami prowadzi do lekcji na stronie', () => {
  const d = zrob({ 'tresci/x/01-a.md': lekcja + '[b](../y/02-b.md)', 'tresci/y/02-b.md': lekcja });
  assert.match(d.lekcje[0].html, /href="#\/kurs\/y\/02-b"/);
});
test('fiszki: z pliku i ze wzorów, błędne są pomijane', () => {
  const d = zrob({ 'tresci/prawo/01-a.md': lekcja + '## Cena\n\n$$P=1$$\n\n$$P=2$$\n', 'fiszki/a.json': JSON.stringify([{ id: 'f1', dzial: 'Prawo rynku', temat: 'zlecenia', przod: 'Próg?', tyl: '**5%**' }, { id: 'f1', przod: 'a', tyl: 'b' }]) });
  assert.deepEqual(d.fiszki.map((k) => [k.id, k.lekcja]), [['f1', 'prawo/01-a'], ['wzor:prawo/01-a#cena', 'prawo/01-a']]); assert.equal(d.uwagi.length, 1);
  assert.equal(d.fiszki[1].tyl.match(/class="wzor"/g).length, 2);
});
test('powracające typy pytań: tylko częste i tylko istniejące pytania', () => {
  const typy = [{ egzaminow: 6, pytania: ['1', 'brak'] }, { egzaminow: 4, pytania: ['1'] }, { egzaminow: 9, pytania: ['brak'] }];
  const d = zrob({ 'pytania/a.json': JSON.stringify([q()]), 'analiza/czestotliwosc.json': JSON.stringify({ typy_powracajace: typy }) });
  assert.deepEqual(d.typy, [['1']]); assert.deepEqual(zrob({ 'pytania/a.json': JSON.stringify([q()]) }).typy, []);
});
test('wzór w podglądzie jest zwykłym tekstem', () => {
  assert.equal(wzorTekstem('\\Delta P/P\\approx -MD\\cdot\\Delta y'), 'Δ P/P≈ -MD·Δ y');
  assert.equal(wzorTekstem('r = \\frac{N-P}{P}\\cdot\\frac{360}{t}'), 'r = (N-P)/P·360/t');
});
test('rozwiązania zadań i typowe błędy są zwijane, a ich adresy zostają', () => {
  const t = zrob({ 'tresci/prawo/01-a.md': '---\ntytul: A\ndzial: prawo\n---\n## Zadania z rozwiązaniem\n\n**Zadanie 1.** Ile?\n\n1. Pięć.\n\n**Zadanie 2.** Od razu **7**.\n\n## Typowe błędy\n\n### Pomyłka 1: zła stopa\n\nOpis.\n\n### Pomyłka 2: brak podatku\n\nOpis 2.\n\n## Do zapamiętania\n\n- x\n' });
  const h = t.lekcje[0].html;
  assert.equal((h.match(/<details/g) ?? []).length, 3); assert.equal((h.match(/<\/details>/g) ?? []).length, 3);
  assert.match(h, /Ile\?<\/p>\s*<details class="zwin rozw"><summary>Pokaż rozwiązanie/);
  assert.match(h, /id="pomylka-1-zla-stopa"><summary>Zła stopa/);
  assert.ok(h.lastIndexOf('</details>') < h.indexOf('do-zapamietania'));
});
test('wzór ze spacją przed końcowym znakiem dolara też działa', () => {
  const h = zrob({ 'tresci/x/01.md': lekcja + 'Razem $8 \\cdot 2 = $ **16**, a kwoty $5 i $ 6 zostają.' }).lekcje[0].html;
  assert.equal((h.match(/class="katex"/g) ?? []).length, 1); assert.match(h, /\$5 i \$ 6/);
});

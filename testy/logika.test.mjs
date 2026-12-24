import test from 'node:test';
import assert from 'node:assert/strict';
import '../strona/zasoby/logika.js';
const L = globalThis.Logika;
const e = { liczbaPytan: 120, czasMin: 180, punktyDobra: 2, punktyZla: -1, punktyBrak: 0, prog: 160 };
const pyt = (n, x = {}) => Array.from({ length: n }, (_, i) => ({ id: `q${i}`, popr: 'A', dzial: i % 2 ? 'a' : 'b', stare: false, ...x }));

test('punktacja: +2, -1, 0 i próg 160', () => {
  const q = pyt(120); const odp = {};
  q.forEach((x, i) => { if (i < 90) odp[x.id] = 'A'; else if (i < 110) odp[x.id] = 'B'; });
  const w = L.wynik(e, q, odp);
  assert.deepEqual([w.pkt, w.dobre, w.zle, w.puste, w.zdany], [160, 90, 20, 10, true]);
  odp.q119 = 'B';
  assert.equal(L.wynik(e, q, odp).zdany, false);
});
test('krótszy test ma proporcjonalny próg i czas', () => {
  assert.deepEqual(L.zasady(e, 120), { n: 120, max: 240, prog: 160, sekundy: 10800 });
  assert.deepEqual(L.zasady(e, 30), { n: 30, max: 60, prog: 40, sekundy: 2700 });
});
test('egzamin pomija pytania nieaktualne i nie powtarza pytań', () => {
  const p = [...pyt(50), ...pyt(50, { stare: true }).map((q) => ({ ...q, id: `s${q.id}` }))];
  const w = L.losujEgzamin(p, 120);
  assert.equal(w.length, 50); assert.ok(w.every((q) => !q.stare)); assert.equal(new Set(w.map((q) => q.id)).size, 50);
});
test('egzamin trzyma rozkład działów, a braki uzupełnia', () => {
  const w = L.losujEgzamin(pyt(100), 40, { a: 3, b: 1 });
  assert.equal(w.filter((q) => q.dzial === 'a').length, 30);
  assert.equal(L.losujEgzamin(pyt(100), 80, { a: 3, b: 1 }).length, 80);
});
test('powtórki: 1, 3, 7, 21, 45 dni, a potem koniec', () => {
  let s = L.poOdpowiedzi(undefined, 'zle', '2027-01-01'); assert.equal(s.nast, '2027-01-02');
  s = L.poOdpowiedzi(s, 'dobre', '2027-01-01'); assert.equal(s.nast, '2027-01-02', 'tego samego dnia nie awansuje');
  s = L.poOdpowiedzi(s, 'dobre', '2027-01-02'); assert.equal(s.nast, '2027-01-05');
  s = L.poOdpowiedzi(s, 'dobre', '2027-01-05'); assert.equal(s.nast, '2027-01-12');
  s = L.poOdpowiedzi(s, 'dobre', '2027-01-12'); assert.equal(s.nast, '2027-02-02');
  s = L.poOdpowiedzi(s, 'dobre', '2027-02-02'); assert.equal(s.nast, '2027-03-19');
  s = L.poOdpowiedzi(s, 'dobre', '2027-03-19'); assert.equal(s.pud, 0);
  assert.equal(L.poOdpowiedzi(undefined, 'dobre', '2027-01-01').pud, 0);
});
test('plan: każda lekcja raz, tylko w wybrane dni, bez próbnego w przeddzień', () => {
  const lekcje = Array.from({ length: 60 }, (_, i) => ({ id: `l${i}` }));
  const p = L.plan({ dzis: '2026-12-24', egzamin: '2027-03-20', dniTyg: [1, 2, 3, 4, 6], lekcje, zrobione: { l0: '2026-12-20' } });
  assert.equal(p.doEgz, 86);
  assert.equal(p.dni.flatMap((d) => d.lekcje).length, 59);
  assert.ok(p.dni.every((d) => [1, 2, 3, 4, 6].includes(L.naDate(d.data).getDay())));
  assert.ok(p.dni.some((d) => d.proba));
  assert.ok(p.dni.filter((d) => d.proba).every((d) => L.roznica(d.data, '2027-03-20') > 1));
  assert.ok(Math.max(...p.dni.map((d) => d.lekcje.length)) <= 2);
});
test('przy małej liczbie lekcji plan daje jedną dziennie od razu, a nie rozciąga', () => {
  const lekcje = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
  const p = L.plan({ dzis: '2026-12-24', egzamin: '2027-03-20', dniTyg: [0, 1, 2, 3, 4, 5, 6], lekcje, zrobione: {} });
  assert.deepEqual(p.dni.slice(0, 4).map((d) => d.lekcje.length), [1, 1, 1, 0]);
});
test('plan działa też tuż przed egzaminem, po nim i bez lekcji', () => {
  const l = [{ id: 'x' }];
  assert.equal(L.plan({ dzis: '2027-03-19', egzamin: '2027-03-20', dniTyg: [0, 1, 2, 3, 4, 5, 6], lekcje: l, zrobione: {} }).dni[0].lekcje.length, 1);
  assert.equal(L.plan({ dzis: '2027-03-21', egzamin: '2027-03-20', dniTyg: [1], lekcje: l, zrobione: {} }).dni.length, 0);
  assert.ok(L.plan({ dzis: '2027-01-01', egzamin: '2027-03-20', dniTyg: [1], lekcje: [], zrobione: {} }).dni.length);
});
test('zmiana czasu nie przesuwa dat', () => {
  assert.equal(L.plusDni('2027-03-27', 2), '2027-03-29'); assert.equal(L.roznica('2027-03-20', '2027-04-02'), 13);
});
test('szukanie radzi sobie z odmianą i polskimi znakami', () => {
  assert.ok(L.trafnosc(L.rdzenie('obligacji'), L.norm('Wycena obligacje'), ''));
  assert.ok(L.trafnosc(L.rdzenie('zlecenia'), '', L.norm('Zleceniem z limitem')));
  assert.equal(L.trafnosc(L.rdzenie('obligacja xyz'), 'obligacja', ''), 0);
});
test('stary zapis postępu działa dalej, a pierwsza odpowiedź jest pamiętana', () => {
  const s = L.poOdpowiedzi({ n: 2, dobre: 1, ost: 'zle', pud: 1, nast: '2027-01-02' }, 'dobre', '2027-01-02');
  assert.equal(s.pierw, undefined); assert.equal(s.pud, 2);
  assert.equal(L.poOdpowiedzi(L.poOdpowiedzi(undefined, 'zle', '2027-01-01'), 'dobre', '2027-01-02').pierw, 'zle');
});
test('fiszki: odstępy rosną, a po „nie umiem” zaczynają się od nowa', () => {
  let s = L.poFiszce(undefined, 2, '2027-01-01'); assert.equal(s.nast, '2027-01-02');
  s = L.poFiszce(s, 2, '2027-01-02'); assert.equal(s.nast, '2027-01-05'); s = L.poFiszce(s, 1, '2027-01-05'); assert.equal(s.nast, '2027-01-08');
  s = L.poFiszce(s, 0, '2027-01-08'); assert.deepEqual([s.pud, s.nast, s.od], [1, '2027-01-09', '2027-01-01']);
});
test('talia: limit nowych fiszek dziennie i powroty', () => {
  const f = Array.from({ length: 30 }, (_, i) => ({ id: `f${i}` })); const st = { f0: { od: '2027-01-01', nast: '2027-01-03' }, f1: { od: '2027-01-03', nast: '2027-01-04' } };
  const t = L.talia(f, st, '2027-01-03', 10); assert.equal(t.wracaja.length, 1); assert.equal(t.nowe.length, 9);
});
test('zestaw na dziś: powtórki najwyżej 60%, bez powtórzeń i bez starych pytań', () => {
  const p = [...pyt(100), { id: 'stare', stare: true, dzial: 'a' }]; const st = {}; for (let i = 0; i < 30; i++) st[`q${i}`] = { n: 1, pud: 1, nast: '2027-01-01' };
  const w = L.zestawDnia({ pytania: p, stany: st, dzis: '2027-01-02', ile: 20, rozklad: {}, przerobione: new Set() });
  assert.equal(w.length, 20); assert.equal(new Set(w).size, 20); assert.equal(w.filter((q) => st[q.id]).length, 12); assert.ok(w.every((q) => !q.stare));
  assert.equal(L.zestawDnia({ pytania: pyt(8), stany: {}, dzis: '2027-01-02', ile: 20, rozklad: {}, przerobione: new Set() }).length, 8);
});
test('prognoza: 78% trafień to około progu, a za mała próba nic nie pokazuje', () => {
  assert.equal(L.prognoza(e, { a: 1 }, { a: { n: 49, dobre: 49 } }).brakuje, 1);
  const p = L.prognoza(e, { a: 1, b: 1 }, { a: { n: 100, dobre: 78 }, b: { n: 100, dobre: 78 } }); assert.equal(p.pkt, 161);
  assert.equal(L.prognoza(e, {}, { a: { n: 60, dobre: 10 } }).pkt, 0);
});
test('seria dni nie przerywa się, zanim skończy się dzisiejszy dzień', () => {
  const d = { '2027-01-01': 1, '2027-01-02': 3 }; assert.equal(L.seria(d, '2027-01-03'), 2); assert.equal(L.seria(d, '2027-01-02'), 2); assert.equal(L.seria(d, '2027-01-04'), 0);
});
test('trafiony strzał wraca następnego dnia', () => {
  const s = L.poOdpowiedzi(undefined, 'dobre', '2027-01-01', true); assert.deepEqual([s.pud, s.nast, s.dobre], [1, '2027-01-02', 1]);
});
test('fiszki: najwyżej 60 powrotów dziennie, a przed egzaminem wraca każda poznana', () => {
  const f = Array.from({ length: 100 }, (_, i) => ({ id: `f${i}` })); const st = {}; f.forEach((x) => { st[x.id] = { od: '2027-01-01', ost: '2027-01-02', nast: '2027-01-05', pud: 1 }; });
  assert.equal(L.talia(f, st, '2027-01-10', 10).wracaja.length, 60);
  f.forEach((x) => { st[x.id] = { od: '2027-01-01', ost: '2027-02-20', nast: '2027-04-06', pud: 5 }; });
  assert.equal(L.talia(f, st, '2027-03-09', 0, 11).wracaja.length, 0);
  const bylo = new Set(); for (let i = 0; i < 10; i++) { const d = L.plusDni('2027-03-10', i); for (const k of L.talia(f, st, d, 0, 10 - i).wracaja) { bylo.add(k.id); st[k.id] = L.poFiszce(st[k.id], 2, d); } }
  assert.equal(bylo.size, 100);
});
test('tempo fiszek: wszystkie poznane na 10 dni przed egzaminem', () => {
  const f = Array.from({ length: 744 }, (_, i) => ({ id: String(i) })); const tyg = [1, 2, 3, 4, 5, 6]; const st = {}; const egz = '2027-03-20';
  for (let d = '2026-12-24'; L.roznica(d, egz) > 10; d = L.plusDni(d, 1)) {
    if (!tyg.includes(L.naDate(d).getDay())) continue;
    const n = L.tempoFiszek(f, st, d, L.roznica(d, egz), tyg); assert.ok(n >= 10 && n <= 13);
    for (const k of L.talia(f, st, d, n, L.roznica(d, egz)).nowe) st[k.id] = L.poFiszce(st[k.id], 2, d);
    assert.equal(L.tempoFiszek(f, st, d, L.roznica(d, egz), tyg), n);
  }
  assert.equal(Object.keys(st).length, 744); assert.equal(L.tempoFiszek(f, {}, '2027-03-15', 5, tyg), 30);
});

test('zdania prawda/fałsz: z "wskaż nieprawdziwe" i z zestawów I, II, III', () => {
  const n = { id: 'n', x: 'Wskaż, które z poniższych stwierdzeń dotyczących duration obligacji jest nieprawdziwe:', odp: { A: 'a', B: 'b', C: 'c', D: 'd' }, popr: 'C', tresc: '' };
  assert.equal(L.forma(n), 'neg');
  assert.deepEqual(L.stwierdzenia(n).map((z) => z.prawda), [true, true, false, true]);
  assert.equal(L.stwierdzenia(n)[0].temat, 'Stwierdzenie dotyczące duration obligacji:');
  const r = { id: 'r', x: 'Klientem profesjonalnym zgodnie z ustawą jest: I. bank; II. osoba fizyczna; III. zakład ubezpieczeń. Wersje odpowiedzi:', odp: { A: '(I, II)', B: '(I, III)', C: '(II)', D: '(I, II, III)' }, popr: 'B', tresc: '' };
  assert.equal(L.forma(r), 'rzym');
  assert.deepEqual(L.stwierdzenia(r).map((z) => [z.tekst, z.prawda]), [['bank', true], ['osoba fizyczna', false], ['zakład ubezpieczeń', true]]);
  assert.deepEqual(L.stwierdzenia({ ...n, odp: { ...n.odp, D: 'żadne z powyższych' } }), []);
  assert.equal(L.forma({ ...n, x: 'Ile wynosi cena obligacji?' }), null);
});
test('zestaw prawda/fałsz: jedno zdanie z pytania, najpierw błędne, po równo', () => {
  const l = Array.from({ length: 40 }, (_, i) => ({ id: `z${i}`, q: `q${i >> 1}`, prawda: i % 4 !== 0 }));
  const w = L.zestawPF(l, { z5: { n: 1, ost: 'zle' } }, 10);
  assert.equal(w.length, 10); assert.equal(new Set(w.map((z) => z.q)).size, 10); assert.ok(w.some((z) => z.id === 'z5')); assert.equal(w.filter((z) => z.prawda).length, 5);
});

// Czysta logika bez ekranu: punkty, losowanie, powtórki, plan. Sprawdzana w testy/.
(function (g) {
  const DOBA = 86400000;
  const dwa = (n) => String(n).padStart(2, '0');
  const dzien = (d = new Date()) => `${d.getFullYear()}-${dwa(d.getMonth() + 1)}-${dwa(d.getDate())}`;
  const naDate = (s) => { const [r, m, d] = s.split('-').map(Number); return new Date(r, m - 1, d, 12); };
  const plusDni = (s, n) => { const d = naDate(s); d.setDate(d.getDate() + n); return dzien(d); };
  const roznica = (a, b) => Math.round((naDate(b) - naDate(a)) / DOBA);

  const norm = (s) => s.toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  function tasuj(t, los = Math.random) {
    const a = t.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(los() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  // Dla krótszego testu próg i czas maleją proporcjonalnie.
  function zasady(e, n) {
    const u = n / e.liczbaPytan;
    return { n, max: n * e.punktyDobra, prog: Math.ceil(e.prog * u - 1e-9), sekundy: Math.round(e.czasMin * 60 * u) };
  }

  function wynik(e, pytania, odp, niepewne = {}) {
    const w = { pkt: 0, dobre: 0, zle: 0, puste: 0, stracone: 0, dzialy: {}, niepewne: { n: 0, dobre: 0, pkt: 0 } };
    for (const q of pytania) {
      const o = odp[q.id]; const d = (w.dzialy[q.dzial] ??= { n: 0, dobre: 0, zle: 0, puste: 0, pkt: 0 });
      const r = !o ? 'puste' : o === q.popr ? 'dobre' : 'zle';
      const p = r === 'puste' ? e.punktyBrak : r === 'dobre' ? e.punktyDobra : e.punktyZla;
      w[r]++; w.pkt += p; d.n++; d[r]++; d.pkt += p;
      if (r === 'zle') w.stracone -= e.punktyZla;
      if (niepewne[q.id] && o) { w.niepewne.n++; w.niepewne.pkt += p; if (r === 'dobre') w.niepewne.dobre++; }
    }
    w.zdany = w.pkt >= zasady(e, pytania.length).prog;
    return w;
  }

  // Losuje według rozkładu działów; braki uzupełnia resztą puli. Pytania stare nigdy nie wchodzą.
  function losujEgzamin(pula, n, rozklad = {}, los = Math.random) {
    const dost = tasuj(pula.filter((q) => !q.stare), los);
    const suma = Object.values(rozklad).reduce((a, b) => a + b, 0);
    if (!suma) return dost.slice(0, n);
    const wzial = new Set();
    for (const [d, w] of Object.entries(rozklad)) {
      dost.filter((q) => q.dzial === d).slice(0, Math.floor((n * w) / suma)).forEach((q) => wzial.add(q));
    }
    for (const q of dost) { if (wzial.size >= n) break; wzial.add(q); }
    return tasuj([...wzial].slice(0, n), los);
  }

  // Powtórki: po błędzie wraca jutro, potem po 3, 7, 21 i 45 dniach dobrych odpowiedzi. Trafiony strzał liczy się jak błąd.
  const ODSTEPY = [1, 3, 7, 21, 45];
  function poOdpowiedzi(stan, r, dzis, strzal = false) {
    const s = { n: 0, dobre: 0, ost: null, pud: 0, nast: null, ...stan };
    if (r !== 'puste') { if (!s.n) s.pierw = r; s.n++; s.ost = r; }
    if (r === 'dobre') {
      s.dobre++;
      if (strzal) { s.pud = 1; s.nast = plusDni(dzis, ODSTEPY[0]); } else if (s.pud && s.nast <= dzis) { s.pud++; if (s.pud > ODSTEPY.length) { s.pud = 0; s.nast = null; } else s.nast = plusDni(dzis, ODSTEPY[s.pud - 1]); }
    } else { s.pud = 1; s.nast = plusDni(dzis, ODSTEPY[0]); }
    return s;
  }

  // Fiszki: ocena 0 = nie umiem, 1 = z trudem, 2 = umiem. Umiana fiszka wraca coraz rzadziej.
  const MAX_POWTOREK = 60;
  function poFiszce(stan, ocena, dzis) {
    const s = { pud: 0, n: 0, od: dzis, ...stan }; s.n++;
    s.pud = ocena === 0 ? 1 : ocena === 1 ? Math.max(1, s.pud) : Math.min(ODSTEPY.length, s.pud + 1);
    s.nast = plusDni(dzis, ODSTEPY[s.pud - 1]); s.ost = dzis;
    return s;
  }
  // Ile nowych fiszek dziennie, żeby poznać wszystkie na 10 dni przed egzaminem. Od 10 do 30.
  function tempoFiszek(fiszki, stany, dzis, doEgz, dniTyg) {
    const zostalo = fiszki.filter((f) => !stany[f.id] || stany[f.id].od === dzis).length;
    let dni = 0; for (let i = 0; i < doEgz - 10; i++) if (dniTyg.includes(naDate(plusDni(dzis, i)).getDay())) dni++;
    return Math.min(30, Math.max(10, Math.ceil(zostalo / Math.max(1, dni))));
  }
  // W ostatnich 10 dniach przed egzaminem każda poznana fiszka wraca choć raz.
  function talia(fiszki, stany, dzis, noweDziennie, doEgz = 999, los = Math.random) {
    const nowychDzis = Object.values(stany).filter((s) => s.od === dzis).length;
    const dzisZrobione = Object.values(stany).filter((s) => s.ost === dzis && s.od !== dzis).length;
    const znane = fiszki.filter((f) => stany[f.id]);
    const wracaja = znane.filter((f) => stany[f.id].nast <= dzis).sort((a, b) => stany[a.id].nast.localeCompare(stany[b.id].nast)).slice(0, Math.max(0, MAX_POWTOREK - dzisZrobione));
    if (doEgz > 0 && doEgz <= 10) {
      const od = plusDni(dzis, doEgz - 10); const mam = new Set(wracaja);
      const reszta = znane.filter((f) => !mam.has(f) && (stany[f.id].ost ?? stany[f.id].od) < od);
      wracaja.push(...reszta.slice(0, Math.ceil(reszta.length / doEgz)));
    }
    const nowe = fiszki.filter((f) => !stany[f.id]).slice(0, Math.max(0, noweDziennie - nowychDzis));
    return { wracaja, nowe, razem: tasuj([...wracaja, ...nowe], los) };
  }

  // Zestaw na dziś: najwyżej 60% to powtórki, reszta to nowe pytania w proporcjach egzaminu.
  function zestawDnia({ pytania, stany, dzis, ile, rozklad, przerobione, los = Math.random }) {
    const akt = pytania.filter((q) => !q.stare && !q.poza);
    const czeka = akt.filter((q) => stany[q.id]?.pud > 0 && stany[q.id].nast <= dzis).sort((a, b) => stany[a.id].nast.localeCompare(stany[b.id].nast));
    const nowe = akt.filter((q) => !stany[q.id]?.n && !(stany[q.id]?.pud > 0));
    const znane = nowe.filter((q) => przerobione.has(q.lekcja));
    const pow = czeka.slice(0, Math.max(Math.round(ile * 0.6), ile - nowe.length));
    const n = ile - pow.length;
    const a = losujEgzamin(znane, n, rozklad, los); const mam = new Set(a);
    const b = losujEgzamin(nowe.filter((q) => !mam.has(q)), n - a.length, rozklad, los);
    let w = [...pow, ...a, ...b];
    if (w.length < ile) { const jest = new Set(w); w = w.concat(tasuj(akt.filter((q) => !jest.has(q)), los).slice(0, ile - w.length)); }
    return tasuj(w, los);
  }

  // Prognoza liczy tylko pierwsze odpowiedzi, bo na egzaminie pytania są nowe. Działy z małą próbą ciągnie do średniej.
  const PROG_MIN = 50;
  function prognoza(e, rozklad, dz) {
    const n = Object.values(dz).reduce((a, x) => a + x.n, 0); if (n < PROG_MIN) return { n, brakuje: PROG_MIN - n };
    const sr = Object.values(dz).reduce((a, x) => a + x.dobre, 0) / n;
    const w = Object.entries(rozklad); const suma = w.reduce((a, [, x]) => a + x, 0) || 1;
    const p = w.length ? w.reduce((a, [d, x]) => { const y = dz[d] ?? { n: 0, dobre: 0 }; return a + (x / suma) * ((y.dobre + 5 * sr) / (y.n + 5)); }, 0) : sr;
    return { n, traf: p, pkt: Math.max(0, Math.round(e.liczbaPytan * (p * e.punktyDobra + (1 - p) * e.punktyZla))) };
  }

  // Ile dni z rzędu była nauka. Dzisiejszy dzień bez nauki jeszcze nie przerywa serii.
  function seria(dni, dzis) {
    let d = dni[dzis] ? dzis : plusDni(dzis, -1); let n = 0;
    while (dni[d]) { n++; d = plusDni(d, -1); }
    return n;
  }

  // Plan liczy się od nowa każdego dnia z tego, co zostało. Końcówka jest na próbne egzaminy.
  function plan({ dzis, egzamin, dniTyg, lekcje, zrobione }) {
    const doEgz = roznica(dzis, egzamin);
    if (doEgz <= 0) return { doEgz, dni: [] };
    const wsz = [];
    for (let i = 0; i < doEgz; i++) { const d = plusDni(dzis, i); if (dniTyg.includes(naDate(d).getDay())) wsz.push(d); }
    const doZrob = lekcje.filter((l) => !zrobione[l.id] || zrobione[l.id] >= dzis);
    const konc = Math.min(21, Math.max(1, Math.round(doEgz * 0.25)));
    let nauka = wsz.filter((d) => roznica(d, egzamin) > konc);
    if (!nauka.length) nauka = wsz.slice(0, Math.max(1, Math.ceil(wsz.length / 2)));
    const mapa = new Map(wsz.map((d) => [d, { data: d, lekcje: [], proba: false, faza: nauka.includes(d) ? 'nauka' : 'powtorka' }]));
    // Gdy lekcji jest więcej niż dni, dzieli je po równo według czasu czytania.
    const suma = doZrob.reduce((a, l) => a + (l.min || 1), 0); let przed = 0;
    doZrob.forEach((l, i) => { const m = l.min || 1; const d = nauka[doZrob.length <= nauka.length ? i : Math.min(nauka.length - 1, Math.floor(((przed + (l.min ? m / 2 : 0)) * nauka.length) / suma))]; przed += m; if (d) mapa.get(d).lekcje.push(l.id); });
    // Próbny egzamin: co 3. tydzień w trakcie nauki, a w końcówce co tydzień i nigdy w przeddzień.
    const ostTyg = {};
    for (const d of wsz) if (roznica(d, egzamin) > 1) ostTyg[Math.floor((roznica(d, egzamin) - 2) / 7)] = d;
    for (const [t, d] of Object.entries(ostTyg)) {
      const x = mapa.get(d);
      if (x.faza === 'powtorka' || (+t % 3 === 0 && roznica(dzis, d) >= 14)) x.proba = true;
    }
    return { doEgz, dni: [...mapa.values()] };
  }

  // Proste szukanie odporne na polskie końcówki: dłuższe słowa porównuje bez dwóch ostatnich liter.
  const rdzenie = (z) => norm(z).split(/[^a-z0-9]+/).filter((w) => w.length > 1).map((w) => (w.length > 5 ? w.slice(0, -2) : w));
  function trafnosc(rd, tytul, tekst) {
    let p = 0;
    for (const r of rd) {
      const a = tytul.includes(r); const i = tekst.indexOf(r);
      if (!a && i < 0) return 0;
      p += (a ? 10 : 0) + (i >= 0 ? 1 + Math.min(4, tekst.split(r).length - 1) : 0);
    }
    return p;
  }

  /* Forma pytania na egzaminie: "rzym" to zestaw stwierdzeń I, II, III, "neg" to polecenie "wskaż nieprawdziwe". */
  const goly = (h) => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const RZYM = ['I', 'II', 'III', 'IV', 'V', 'VI'];
  const zbior = (o) => { const t = goly(o).replace(/^(działani[ea]|stwierdzeni[ea]|zdani[ea]|tylko)\s+/i, '').replace(/[().;]/g, ' ').replace(/\s+(i|oraz)\s+/g, ', ').trim(); const z = t.split(/[\s,]+/); return z.length && z.every((x) => RZYM.includes(x)) ? z : null; };
  const NEG = /nieprawdziw|nieprawdą|nie jest prawd|fałszyw/i;
  function forma(q) {
    if (Object.values(q.odp).filter(zbior).length >= 3) return 'rzym';
    const kon = q.x.slice(-140); return NEG.test(q.x) || /niezgodn|(^|\s)nie (jest|są|był[ay]?|należ|zalicza|wchodz|stanowi|moż|mog|obejmuj|podlega|wymaga|ma\s|mają|stosuje|dotycz|określa|zawiera|musi|spełnia|wpływa|przysługuje)(?![^,.]*\sniż(\s|:))[^,.]*[:?]?\s*$/i.test(kon) ? 'neg' : null;
  }
  /* Zdania "prawda czy fałsz" z pytania testowego. Gdy nie da się ich wyjąć na pewno, zwraca pustą listę. */
  function stwierdzenia(q) {
    const f = forma(q);
    if (f === 'rzym') {
      const dobre = zbior(q.odp[q.popr]); if (!dobre || /[<]table/.test(q.tresc)) return [];
      const t = q.x.replace(/\s*Wersje odpowiedzi:?\s*$/i, ''); const m = []; let od = 0;
      for (const r of RZYM) { const w = new RegExp('(^|[\\s:;,.])' + r + '[.)]\\s+').exec(t.slice(od)); if (!w) break; m.push([od + w.index, od + w.index + w[0].length]); od = m[m.length - 1][1]; }
      if (m.length < 2 || !Object.values(q.odp).every((o) => !zbior(o) || zbior(o).every((x) => RZYM.indexOf(x) < m.length))) return [];
      const temat = t.slice(0, m[0][0] + 1).trim().replace(/^Wskaż, które z poniższych stwierdzeń dotyczących (.*) są prawdziwe:$/, 'Stwierdzenie dotyczące $1:'); if (temat.length < 15 || NEG.test(temat) || /\snie\s[^,]*:$/.test(temat)) return [];
      return m.map(([, p], i) => ({ id: q.id + '#' + RZYM[i], q: q.id, temat, html: false, tekst: t.slice(p, m[i + 1]?.[0] ?? t.length).trim().replace(/[;,.]+$/, ''), prawda: dobre.includes(RZYM[i]) }));
    }
    const poz = !f && /(jest|są) prawdziw|prawdą jest|zdanie prawdziwe|stwierdzenie prawdziwe/i.test(q.x);
    if (!NEG.test(q.x) && !poz) return [];
    const temat = q.x.replace(/[,\s]*(nie jest prawdą|nieprawdą jest|prawdą jest)[,;]?\s*że\s*[:;]?\s*$/i, ':')
      .replace(/wskaż,?\s*(które\s+z\s+(poniższych\s+)?|które\s+)?(stwierdze[nń]\w*|twierdze[nń]\w*|zda[nń]\w*)\s+(.*?),?\s+jest\s+(nie)?prawdziwe\s*:?\s*$/i, 'Stwierdzenie $4:')
      .replace(/wskaż\s+(zdanie|stwierdzenie|twierdzenie)\s+(nie)?prawdziwe\s+(.*?)[:.]?\s*$/i, 'stwierdzenie $3:')
      .replace(/^Które zdanie (.*?) jest prawdziwe\??$/i, 'Zdanie $1:').replace(/dotyczących/, 'dotyczące').replace(/, Stwierdzenie/, ', stwierdzenie').trim();
    if (!/:$/.test(temat) || NEG.test(temat) || /prawdziw|wskaż/i.test(temat)) return [];
    const o = Object.entries(q.odp); if (o.some(([, v]) => /żadn|wszystkie|powyższ|odpowied[zź]/i.test(goly(v)))) return [];
    return o.map(([k, v]) => ({ id: q.id + '#' + k, q: q.id, temat, html: true, tekst: v, prawda: (k === q.popr) === poz }));
  }
  /* Jedno zdanie z pytania, prawda i fałsz mniej więcej po połowie, najpierw błędne i nowe. */
  function zestawPF(lista, stany, ile, los = Math.random) {
    const waga = (z) => { const s = stany[z.id]; return !s ? 1 : s.ost === 'zle' ? 0 : 1 + s.n; };
    const kol = tasuj(lista, los).sort((a, b) => waga(a) - waga(b)); const w = []; const byly = new Set(); const licz = { true: 0, false: 0 };
    for (const luz of [false, true]) for (const z of kol) {
      if (w.length >= ile) break;
      if (byly.has(z.q) || (!luz && licz[z.prawda] >= Math.ceil(ile / 2))) continue;
      byly.add(z.q); licz[z.prawda]++; w.push(z);
    }
    return tasuj(w, los);
  }

  g.Logika = { forma, stwierdzenia, zestawPF, dzien, naDate, plusDni, roznica, norm, tasuj, zasady, wynik, losujEgzamin, poOdpowiedzi, poFiszce, talia, tempoFiszek, zestawDnia, prognoza, seria, plan, rdzenie, trafnosc };
})(globalThis);

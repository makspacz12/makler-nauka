(function () {
  'use strict';
  const L = globalThis.Logika; const D = window.DANE; const I = D.indeks; const E = I.konf.egzamin;
  const $ = (s, r = document) => r.querySelector(s);
  const main = $('#tresc'); const okno = $('#okno');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const PYT = new Map(D.pytania.map((q) => [q.id, q]));
  const LEK = new Map(I.lekcje.map((l) => [l.id, l]));
  const DZ = new Map(I.dzialy.map((d) => [d.id, d]));
  const WEGZ = I.lekcje.filter((l) => !DZ.get(l.dzial).poza); // lekcje potrzebne do egzaminu
  const nazwaDz = (id) => DZ.get(id)?.nazwa ?? id;
  const odmiana = (n, a, b, c) => { const d = n % 10; const s = n % 100; return `${n} ${n === 1 ? a : d >= 2 && d <= 4 && (s < 12 || s > 14) ? b : c}`; };
  const pytan = (n) => odmiana(n, 'pytanie', 'pytania', 'pytań');
  const dataPl = (s, o = { day: 'numeric', month: 'long', year: 'numeric' }) => L.naDate(s).toLocaleDateString('pl-PL', o);
  const ze = (n) => String(n).replace('-', '−');
  const proc = (a, b) => (b ? Math.round((100 * a) / b) : 0);
  const dzis = () => L.dzien();

  /* ---------- Zapis postępu (tylko w tej przeglądarce) ---------- */
  const KLUCZ = 'makler-nauka-v1';
  const PUSTY = () => ({ v: 1, motyw: null, dataEgz: null, dniTyg: [1, 2, 3, 4, 5, 6], cel: 20, lekcje: {}, odp: {}, egzaminy: [], dni: {}, dob: {}, fiszki: {}, noweFiszki: 10, nfAuto: true, pew: {}, pytajPew: true, sesja: null, egz: null, pf: {} });
  let stan = PUSTY();
  try { stan = { ...stan, ...JSON.parse(localStorage.getItem(KLUCZ) || '{}') }; } catch { /* uszkodzony zapis */ }
  function zapisz() {
    try { localStorage.setItem(KLUCZ, JSON.stringify(stan)); } catch { komunikat('Nie udało się zapisać postępu. Sprawdź, czy przeglądarka nie działa w trybie prywatnym.'); }
  }
  // Druga karta tej samej strony: bierzemy nowszy zapis, żeby nie nadpisać postępu.
  addEventListener('storage', (e) => { if (e.key === KLUCZ && e.newValue) { try { stan = { ...PUSTY(), ...JSON.parse(e.newValue) }; } catch { /* nic */ } } });
  const dataEgz = () => stan.dataEgz || E.data;

  // Najnowsze testy KNF są odłożone na próbne egzaminy, dopóki dany test nie zostanie rozwiązany.
  const odlozony = (z) => (I.konf.tylkoNaProbny ?? []).includes(z) && !stan.egzaminy.some((e) => e.nazwa === z);
  const dostepne = () => { const o = new Set((I.konf.tylkoNaProbny ?? []).filter(odlozony)); return D.pytania.filter((q) => !o.has(q.zestaw)); };

  function zaliczOdp(q, r, pew) {
    stan.odp[q.id] = L.poOdpowiedzi(stan.odp[q.id], r, dzis(), pew === 's');
    if (pew) { const x = (stan.pew[pew] ??= { n: 0, d: 0 }); x.n++; if (r === 'dobre') x.d++; }
    if (r !== 'puste') stan.dni[dzis()] = (stan.dni[dzis()] || 0) + 1;
    if (r !== 'puste') stan.dob[dzis()] = (stan.dob[dzis()] || 0) + (r === 'dobre');
  }
  const doPowtorki = (wszystkie) => D.pytania.filter((q) => { const s = stan.odp[q.id]; return s && s.pud > 0 && (wszystkie || s.nast <= dzis()); });
  function statystyka(klucz) {
    const w = {};
    const o = new Set(dostepne());
    for (const q of D.pytania) {
      const s = stan.odp[q.id]; if (!o.has(q) && !s) continue; const k = klucz(q); const x = (w[k] ??= { n: 0, ruszone: 0, dobre: 0 });
      x.n++; if (s?.ost) { x.ruszone++; if (s.ost === 'dobre') x.dobre++; }
    }
    return w;
  }

  /* ---------- Pomocnicze ---------- */
  const wczytane = {};
  // Gdy w czasie wczytywania ktoś przejdzie na inny ekran, stary ekran ma się już nie narysować.
  const STARY = new Error('Ekran zmieniony'); let numer = 0;
  const skrypt = async (n) => { const nr = numer; const w = await plik(n); if (nr !== numer) throw STARY; return w; };
  const plik = (n) => (D[n] ? Promise.resolve(D[n]) : (wczytane[n] ??= new Promise((ok, zle) => {
    const s = document.createElement('script'); s.src = `dane/${encodeURIComponent(n)}.js?v=${document.body.dataset.v}`;
    s.onload = () => ok(D[n]); s.onerror = () => { delete wczytane[n]; zle(new Error(`Nie udało się wczytać pliku ${n}`)); };
    document.head.append(s);
  })));
  function komunikat(t) {
    let k = $('#komunikat'); if (!k) { k = document.createElement('div'); k.id = 'komunikat'; k.setAttribute('role', 'status'); document.body.append(k); }
    k.textContent = t; k.classList.add('widac'); clearTimeout(k.t); k.t = setTimeout(() => k.classList.remove('widac'), 5000);
  }
  function zapytaj(tytul, tresc, tak, nie = 'Anuluj') {
    return new Promise((ok) => {
      okno.innerHTML = `<form method="dialog"><h2>${esc(tytul)}</h2><p>${esc(tresc)}</p><div class="przyciski"><button value="tak" class="glowny">${esc(tak)}</button><button value="nie">${esc(nie)}</button></div></form>`;
      okno.returnValue = 'nie'; okno.addEventListener('close', () => ok(okno.returnValue === 'tak'), { once: true }); okno.showModal();
    });
  }
  const pasek = (a, b, op) => `<span class="pasek" role="img" aria-label="${esc(op ?? `${proc(a, b)}%`)}"><i style="width:${proc(a, b)}%"></i></span>`;
  const znak = (q) => `<span class="znak ${q.oficjalne ? 'ofic' : 'aut'}">${q.oficjalne ? 'Pytanie z egzaminu KNF' : 'Pytanie autorskie'}</span>${q.stare ? '<span class="znak stare">Nieaktualny stan prawny</span>' : ''}`;
  const pusto = (t) => `<p class="pusto">${t}</p>`;

  /* ---------- Nawigacja ---------- */
  const NAV = [['', 'Dziś', '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/>'], ['kurs', 'Kurs', '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM9 9h6M9 13h6"/>'], ['cwicz', 'Ćwicz', '<path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4"/>'], ['egzamin', 'Egzamin', '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>'], ['postep', 'Statystyki', '<path d="M5 20v-7M12 20V4M19 20v-10"/>']];
  const GRUPA = { '': '', kurs: 'kurs', kompendium: 'kurs', wzory: 'kurs', szukaj: 'kurs', cwicz: 'cwicz', 'prawda-falsz': 'cwicz', trening: 'cwicz', zadania: 'cwicz', powtorka: 'cwicz', fiszki: 'cwicz', sesja: 'cwicz', egzamin: 'egzamin', 'o-egzaminie': 'egzamin', postep: 'postep', plan: 'postep' };
  const nav = $('#nawigacja');
  function rysujNav(w) {
    nav.innerHTML = NAV.map(([h, t, ik]) => `<a href="#/${h}"${h === GRUPA[w] ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ik}</svg>${t}</a>`).join('');
  }
  const zakladki = (akt, l) => `<nav class="zakladki" aria-label="Zakładki">${l.map(([h, t]) => `<a href="#/${h}"${h === akt ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>`;
  const Z_KURS = [['kurs', 'Lekcje'], ['kompendium', 'Skróty'], ['wzory', 'Wzory']];
  const Z_EGZ = [['egzamin', 'Próbny egzamin'], ['o-egzaminie', 'O egzaminie']];
  const Z_STAT = [['postep', 'Statystyki'], ['plan', 'Plan nauki']];
  const skupienie = (t) => { document.body.classList.toggle('skupienie', t); };
  const ciemny = () => (stan.motyw ? stan.motyw === 'ciemny' : matchMedia('(prefers-color-scheme: dark)').matches);

  /* ---------- Dziś ---------- */
  const planDzis = () => L.plan({ dzis: dzis(), egzamin: dataEgz(), dniTyg: stan.dniTyg, lekcje: WEGZ, zrobione: stan.lekcje });
  const FISZ = D.fiszki;
  const noweDz = () => (stan.nfAuto && stan.noweFiszki === 10 ? L.tempoFiszek(FISZ.filter((k) => !DZ.get(k.dzial).poza), stan.fiszki, dzis(), L.roznica(dzis(), dataEgz()), stan.dniTyg) : stan.noweFiszki);
  const taliaDzis = (f = FISZ) => L.talia(f, stan.fiszki, dzis(), noweDz(), L.roznica(dzis(), dataEgz()));
  const kolejnoscFiszek = () => { const z = (k) => (k.lekcja && stan.lekcje[k.lekcja] ? 0 : 1); return FISZ.filter((k) => !DZ.get(k.dzial).poza).sort((a, b) => z(a) - z(b)); };
  const pierwsze = () => { const w = {}; for (const q of D.pytania) { const s = stan.odp[q.id]; const r = s?.pierw ?? (s?.n === 1 ? s.ost : null); if (!r || q.poza || q.stare) continue; const x = (w[q.dzial] ??= { n: 0, dobre: 0 }); x.n++; if (r === 'dobre') x.dobre++; } return w; };
  const L_PROG = 50;
  const prognoza = () => L.prognoza(E, E.rozklad ?? {}, pierwsze());
  const dniNauki = () => { const w = { ...stan.dni }; for (const d of [...Object.values(stan.lekcje), ...Object.keys(stan.dniF ?? {}), ...Object.values(stan.pf).map((x) => x.d)]) w[d] ??= 1; return w; };
  function zacznijDzis(ile) {
    const w = L.zestawDnia({ pytania: dostepne(), stany: stan.odp, dzis: dzis(), ile, rozklad: E.rozklad ?? {}, przerobione: new Set(Object.keys(stan.lekcje)) });
    zacznij(w.map((q) => q.id), 'Zestaw na dziś');
  }
  function start() {
    const p = planDzis(); const d = p.dni[0]?.data === dzis() ? p.dni[0] : null; const odp = stan.dni[dzis()] || 0; const t = taliaDzis(kolejnoscFiszek());
    const nowychDzis = Object.values(stan.fiszki).filter((s) => s.od === dzis()).length;
    const kroki = [];
    if (stan.egz) kroki.push({ t: 'Dokończ próbny egzamin', o: 'Czas biegnie', h: '#/egzamin' });
    if (FISZ.length) kroki.push({ t: 'Fiszki', o: t.razem.length ? `${t.razem.length} na dziś` : 'gotowe', h: '#/fiszki/start', ok: !t.razem.length && (nowychDzis > 0 || !!stan.dniF?.[dzis()]), pusty: !t.razem.length });
    (d?.lekcje ?? []).forEach((id) => kroki.push({ t: `Lekcja: ${LEK.get(id).tytul}`, o: `${LEK.get(id).min} min`, h: `#/kurs/${id}`, ok: !!stan.lekcje[id] }));
    if (D.pytania.length) kroki.push({ t: 'Pytania', o: `${Math.min(odp, stan.cel)} z ${stan.cel}`, dzis: true, ok: odp >= stan.cel });
    if (d?.proba && !stan.egz) kroki.push({ t: 'Próbny egzamin', o: '3 godziny', h: '#/egzamin', ok: stan.egzaminy.some((e) => e.data === dzis()) });
    const widoczne = kroki.filter((k) => !k.pusty || k.ok); const nast = widoczne.find((k) => !k.ok); const pr = prognoza(); const dn = dniNauki();
    const pon = L.plusDni(dzis(), -((L.naDate(dzis()).getDay() + 6) % 7));
    const akcja = (k, tresc, kl) => (k.dzis ? `<button class="${kl}" data-dzis>${tresc}</button>` : `<a class="${kl}" href="${k.h}">${tresc}</a>`);
    main.innerHTML = `<h1>${p.doEgz > 1 ? `${p.doEgz} dni do egzaminu` : p.doEgz === 1 ? 'Egzamin jest jutro' : p.doEgz === 0 ? 'Egzamin jest dzisiaj' : 'Termin egzaminu minął'}</h1>
      <p class="wstep">${p.doEgz >= 0 ? `${dataPl(dataEgz())}${dataEgz() === E.data ? `, godz. ${E.godzina}` : ''}.` : 'Ustaw nową datę.'} <a href="#/plan">Zobacz plan</a></p>
      <section class="panel"><h2>${nast ? 'Na dziś' : 'Na dziś wszystko zrobione'}</h2><ol class="kroki">${widoczne.map((k) => `<li class="${k.ok ? 'ok' : ''}"><span class="babel${k.ok ? ' pelny' : ''}" aria-hidden="true"></span>${akcja(k, esc(k.t), 'lacze')}<small>${k.ok ? 'zrobione' : esc(k.o)}</small></li>`).join('')}</ol>
        ${nast ? akcja(nast, `${widoczne.some((k) => k.ok) || odp ? 'Dalej' : 'Zacznij'}: ${nast.t.startsWith('Lekcja') ? 'lekcja' : esc(nast.t.toLowerCase())}`, 'przycisk glowny duzy') : '<button class="przycisk duzy" data-wiecej>Jeszcze 10 pytań</button>'}</section>
      ${Object.keys(stan.odp).length + Object.keys(stan.lekcje).length + Object.keys(stan.fiszki).length ? '' : `<section class="pierwszy"><h2>Pierwszy raz tutaj?</h2><ul class="wiersze"><li><a href="#/egzamin">Zrób sprawdzian na start</a><span>prawdziwy test KNF, 3 godziny</span></li><li><a href="#/o-egzaminie/jak-sie-uczyc">Przeczytaj, jak się uczyć</a><span>2 minuty</span></li><li><a href="#/o-egzaminie/zakres">Zobacz zakres egzaminu</a><span>wszystkie wymagane tematy</span></li></ul><p class="drobne">Potem wystarczy codziennie robić listę „Na dziś”. Lekcje, skróty i wzory są w zakładce Kurs, a pytania i fiszki w zakładce Ćwicz. Lupa u góry szuka we wszystkim.</p></section>`}
      <dl class="liczby"><div><dt>Dni nauki z rzędu</dt><dd>${L.seria(dn, dzis())}</dd></div><div><dt>Lekcje</dt><dd>${WEGZ.filter((l) => stan.lekcje[l.id]).length} z ${WEGZ.length}</dd></div><div><dt>Prognoza wyniku</dt><dd>${pr.pkt == null ? `<a class="maly-dd" href="#/postep">po ${pytanD(pr.brakuje)}</a>` : `<a href="#/postep">${pr.pkt} pkt</a>`}</dd></div></dl>
      <div class="tydz" role="img" aria-label="Dni z nauką w tym tygodniu">${['pn', 'wt', 'śr', 'cz', 'pt', 'sb', 'nd'].map((n, i) => { const x = L.plusDni(pon, i); return `<span${x === dzis() ? ' class="teraz"' : ''}><i class="babel${dn[x] ? ' pelny' : ''}"></i>${n}</span>`; }).join('')}</div>`;
  }
  const pytanD = (n) => `${n} ${n === 1 ? 'odpowiedzi' : 'odpowiedziach'}`;

  /* ---------- Ćwicz ---------- */
  // Po jednym pytaniu z każdego typu, który wraca w egzaminach. Najpierw pytania najrzadziej ćwiczone.
  const zestawTypow = () => { const w = new Map(dostepne().filter((q) => !q.stare).map((q) => [q.id, q])); return L.tasuj((I.typy ?? []).map((t) => L.tasuj(t.filter((id) => w.has(id))).sort((a, b) => (stan.odp[a]?.n || 0) - (stan.odp[b]?.n || 0))[0]).filter(Boolean)); };
  const zHaczykiem = () => dostepne().filter((q) => !q.stare && !q.poza && L.forma(q));
  let zdania = null;
  // Pytania z uwagą (sporne albo po zmianie prawa) nie dają zdań prawda/fałsz.
  const zdaniaPF = () => { zdania ??= D.pytania.filter((q) => !q.stare && !q.poza && !q.uwaga).flatMap(L.stwierdzenia); const w = new Set(dostepne().map((q) => q.id)); return zdania.filter((z) => w.has(z.q)); };
  function prawdaFalsz() {
    const kol = L.zestawPF(zdaniaPF(), stan.pf, 15); const ile = kol.length; const zrobione = new Set(); const bledne = new Set();
    if (!ile) { main.innerHTML = `<h1>Prawda czy fałsz</h1>${pusto('Zdania pojawią się po dodaniu pytań.')}`; return; }
    const rys = (odp) => {
      skupienie(true);
      if (!kol.length) { skupienie(false); main.innerHTML = `<h1>${ile - bledne.size} z ${ile} od razu dobrze</h1><p class="wstep">${bledne.size ? 'Zdania z błędem wrócą w następnym zestawie.' : 'Wszystko z pamięci.'} To ćwiczenie dodatkowe. Na egzaminie nie ma pytań prawda/fałsz, więc nie zmienia prognozy wyniku.</p><div class="przyciski"><button class="glowny" data-pf>Następne 15 zdań</button><a class="przycisk" href="#/cwicz">Wróć do ćwiczeń</a></div>`; return; }
      const z = kol[0]; const q = PYT.get(z.q); const jest = odp != null; const dobrze = odp === z.prawda;
      main.innerHTML = `<div class="sesja-gora"><h1 class="maly" tabindex="-1">${bledne.has(z.id) && !jest ? 'Jeszcze raz' : `Zdanie ${Math.min(ile, zrobione.size + (jest && dobrze ? 0 : 1))} z ${ile}`}</h1><a href="#/cwicz">Zakończ</a></div>${pasek(zrobione.size, ile)}
        <p class="pf-temat">${esc(z.temat)}</p><div class="fiszka pf"><div class="tekst przod">${z.html ? z.tekst : esc(z.tekst)}</div></div>
        ${jest ? `<div class="wyjasnienie" role="status"><h3>${dobrze ? 'Dobrze' : 'Źle'}. To ${z.prawda ? 'prawda' : 'fałsz'}.</h3></div><div class="przyciski"><button class="glowny" id="pf-dalej">Dalej</button></div><details class="spis pf-cale"><summary>Całe pytanie i wyjaśnienie</summary><p>${znak(q)}</p>${trescPytania(q, { wyb: null, spr: true, zablok: true })}<div class="tekst">${q.wyj}</div>${q.lekcja ? `<p><a href="#/kurs/${q.lekcja}">Otwórz lekcję</a></p>` : ''}</details>` : '<div class="oceny pf-odp"><button data-pfo="1">Prawda</button><button data-pfo="0">Fałsz</button></div>'}`;
      if (jest) { $('#pf-dalej').onclick = () => { kol.shift(); if (!dobrze) kol.splice(Math.min(5, kol.length), 0, z); rys(); scrollTo(0, 0); ($('h1', main)).focus(); }; $('#pf-dalej').focus({ preventScroll: true }); return; }
      main.querySelectorAll('[data-pfo]').forEach((b) => { b.onclick = () => {
        const o = b.dataset.pfo === '1'; const ok = o === z.prawda;
        if (!zrobione.has(z.id) && !bledne.has(z.id)) { stan.pf[z.id] = { n: (stan.pf[z.id]?.n || 0) + 1, ost: ok ? 'dobre' : 'zle', d: dzis() }; zapisz(); }
        if (ok) zrobione.add(z.id); else bledne.add(z.id);
        rys(o);
      }; });
    };
    rys();
  }
  function cwicz() {
    const typy = zestawTypow().length;
    const pow = doPowtorki().length; const f = taliaDzis(kolejnoscFiszek()).razem.length;
    const obl = dostepne().filter((q) => q.typ === 'obliczenia' && !q.stare).length;
    const k = (h, t, o, b, dane) => `<li>${dane ? `<button class="lacze" ${dane}>${t}</button>` : `<a href="#/${h}">${t}</a>`}<p>${o}</p>${b ? `<b class="licznik">${b}</b>` : ''}</li>`;
    const of = D.pytania.filter((q) => q.oficjalne); const pr = (w) => `${Math.round((of.filter(w).length / (of.length || 1)) * 100)}%`; const ha = zHaczykiem().length;
    main.innerHTML = `<h1>Ćwicz</h1>${stan.sesja && stan.sesja.i < stan.sesja.ids.length ? '<p><a class="przycisk glowny" href="#/sesja">Wróć do rozpoczętego zestawu</a></p>' : ''}
      <section class="grupa"><h2>Jak na egzaminie</h2><p class="cichy-tekst">Cztery odpowiedzi, jedna poprawna. Egzamin KNF ma tylko takie pytania.</p>
      <ul class="tryby">${k('', 'Szybki quiz', '10 losowych pytań z całego materiału, około 10 minut.', '', 'data-quiz')}
      ${k('powtorka', 'Powtórka błędów', 'Pytania, na które była zła odpowiedź.', pow)}
      ${typy ? k('', 'Najczęstsze typy pytań', `${pytan(typy)}, po jednym z każdego typu, który wracał w co najmniej ${I.konf.typyMinEgzaminow ?? 5} egzaminach KNF.`, '', 'data-typy') : ''}
      ${ha ? k('', 'Pytania z haczykiem', `Pytania z przeczeniem, na przykład „wskaż nieprawdziwe” (${pr((q) => L.forma(q) === 'neg')} pytań KNF) i zestawy stwierdzeń I, II, III (${pr((q) => L.forma(q) === 'rzym')}). 20 pytań.`, '', 'data-haczyk') : ''}
      ${k('zadania', 'Zadania obliczeniowe', `${obl} zadań. Obliczenia to ${pr((q) => q.typ === 'obliczenia')} pytań KNF. Najpierw liczysz, potem widzisz odpowiedzi.`)}
      ${k('trening', 'Wybrany temat', 'Wybierz dział, temat i liczbę pytań.')}
      ${k('egzamin', 'Próbny egzamin', 'Pełne 120 pytań na czas albo krótsza wersja.')}</ul></section>
      <section class="grupa"><h2>Do zapamiętywania</h2><p class="cichy-tekst">Ćwiczenia dodatkowe. Na egzaminie nie ma takich pytań, więc nie wchodzą do prognozy wyniku.</p>
      <ul class="tryby">${k('fiszki', 'Fiszki', 'Wzory, progi i definicje do zapamiętania.', f)}
      ${k('prawda-falsz', 'Prawda czy fałsz', '15 pojedynczych zdań z pytań testowych. Ćwiczy ocenianie każdej odpowiedzi osobno.')}</ul></section>`;
  }

  /* ---------- Fiszki ---------- */
  // Najwyżej 20 fiszek naraz, najpierw te najsłabiej znane.
  const porcja = (l) => L.tasuj(l).sort((a, b) => (stan.fiszki[a.id]?.pud ?? 0) - (stan.fiszki[b.id]?.pud ?? 0)).slice(0, 20);
  function fiszki(a, dz) {
    if (a === 'start') return fiszkiSesja(taliaDzis(kolejnoscFiszek()).razem);
    const t = taliaDzis(kolejnoscFiszek()); const um = FISZ.filter((k) => stan.fiszki[k.id]?.pud >= 3).length;
    main.innerHTML = `<h1>Fiszki</h1><p class="wstep">Odpowiedz z pamięci, dopiero potem odwróć fiszkę. To, co umiesz, wraca coraz rzadziej.</p>
      ${!FISZ.length ? pusto('Fiszki pojawią się po dodaniu treści.') : t.razem.length ? `<p><a class="przycisk glowny duzy" href="#/fiszki/start">Zacznij: ${fiszek(t.razem.length)}</a></p>` : pusto('Na dziś fiszki są zrobione. Możesz poćwiczyć wybrany temat poniżej.')}
      <dl class="liczby"><div><dt>Zapamiętane</dt><dd>${um}</dd></div><div><dt>W trakcie nauki</dt><dd>${FISZ.filter((k) => stan.fiszki[k.id]).length - um}</dd></div><div><dt>Nowe</dt><dd>${FISZ.filter((k) => !stan.fiszki[k.id]).length}</dd></div></dl>
      <section><h2>Wybierz dział lub temat</h2>${I.dzialy.map((d) => [d, FISZ.filter((k) => k.dzial === d.id)]).filter(([, l]) => l.length).map(([d, l]) => { const um2 = l.filter((k) => stan.fiszki[k.id]?.pud >= 3).length; const tm = [...new Set([...d.tematy, ...l.map((k) => k.temat)])].filter((t) => l.some((k) => k.temat === t)); return `<details class="dz talie"${d.id === dz ? ' open' : ''}><summary><span>${esc(d.nazwa)}</span>${pasek(um2, l.length, `Zapamiętane: ${um2} z ${l.length}`)}<span>${um2} z ${l.length}</span></summary><ul class="wiersze"><li><button class="lacze" data-talia="${d.id}"><b>Cały dział</b></button><span>${fiszek(l.length)}</span></li>${tm.map((t) => `<li><button class="lacze" data-talia="${d.id}" data-temat="${esc(t)}">${esc(t || 'Bez tematu')}</button><span>${fiszek(l.filter((k) => k.temat === t).length)}</span></li>`).join('')}</ul></details>`; }).join('')}<p class="drobne">Jednorazowo dostaniesz najwyżej 20 fiszek, najpierw te, które znasz najsłabiej.</p></section>`;
    main.querySelectorAll('[data-talia]').forEach((b) => { b.onclick = () => fiszkiSesja(porcja(FISZ.filter((k) => k.dzial === b.dataset.talia && (b.dataset.temat == null || k.temat === b.dataset.temat)))); });
  }
  const fiszek = (n) => odmiana(n, 'fiszka', 'fiszki', 'fiszek');
  function fiszkiSesja(lista) {
    const kol = lista.slice(); const ile = kol.length; const zrobione = new Set(); let znane = 0;
    if (!ile) { location.hash = '#/fiszki'; return fiszki(); }
    const rys = (tyl) => {
      skupienie(true);
      if (!kol.length) {
        skupienie(false); main.innerHTML = `<h1>Fiszki zrobione</h1><p class="wstep">${znane} z ${ile} od razu z pamięci. Reszta wróci jutro.</p><div class="przyciski"><a class="przycisk glowny" href="#/">Wróć do planu na dziś</a><a class="przycisk" href="#/cwicz">Ćwicz dalej</a></div>`; return;
      }
      const k = kol[0];
      main.innerHTML = `<div class="sesja-gora"><h1 class="maly" tabindex="-1">Fiszka ${Math.min(ile, zrobione.size + 1)} z ${ile}</h1><a href="#/fiszki" data-koniec>Zakończ</a></div>${pasek(zrobione.size, ile)}
        <div class="fiszka"><p class="drobne">${esc(nazwaDz(k.dzial))}</p><div class="tekst przod">${k.przod}</div>${tyl ? `<div class="tekst tyl">${k.tyl}</div>` : ''}</div>
        ${tyl ? '<div class="oceny"><button data-oc="0">Nie umiem<small>wróci za chwilę</small></button><button data-oc="1">Z trudem</button><button data-oc="2">Umiem</button></div>' : '<p><button class="glowny duzy" id="odwroc">Pokaż odpowiedź</button></p>'}
        ${tyl && k.lekcja ? `<p class="drobne"><a href="#/kurs/${k.lekcja}">Otwórz lekcję</a></p>` : ''}`;
      if (!tyl) { $('#odwroc').onclick = () => { rys(true); $('[data-oc="2"]').focus({ preventScroll: true }); }; $('#odwroc').focus({ preventScroll: true }); return; }
      main.querySelectorAll('[data-oc]').forEach((b) => { b.onclick = () => {
        const o = +b.dataset.oc; kol.shift();
        // Do harmonogramu liczy się pierwsza ocena danego dnia, powtórzenia w tej samej serii tylko utrwalają.
        if (!zrobione.has(k.id)) { stan.fiszki[k.id] = L.poFiszce(stan.fiszki[k.id], o, dzis()); if (o === 2) znane++; zrobione.add(k.id); (stan.dniF ??= {})[dzis()] = (stan.dniF[dzis()] || 0) + 1; zapisz(); }
        if (o === 0) kol.splice(Math.min(10, kol.length), 0, k);
        rys(false); scrollTo(0, 0);
      }; });
    };
    rys(false);
  }

  /* ---------- Kurs ---------- */
  const naEgz = (d) => { const r = E.rozklad ?? {}; const sr = Object.values(r).reduce((a, b) => a + b, 0); return sr && r[d] ? `ok. ${Math.round((r[d] / sr) * E.liczbaPytan)} pyt. na egzaminie` : ''; };
  function kurs(dz) {
    const nast = WEGZ.find((l) => !stan.lekcje[l.id]); const otw = dz ?? nast?.dzial;
    main.innerHTML = `<h1>Kurs</h1>${zakladki('kurs', Z_KURS)}${nast ? `<p class="nast"><a class="przycisk glowny" href="#/kurs/${nast.id}">${Object.keys(stan.lekcje).length ? 'Następna lekcja' : 'Zacznij pierwszą lekcję'}</a><span>${esc(nast.tytul)}</span></p>` : ''}${I.dzialy.filter((d) => d.lekcje.length).map((d) => {
      const z = d.lekcje.filter((id) => stan.lekcje[id]).length; const n = dostepne().filter((q) => q.dzial === d.id && !q.stare).length; const f = FISZ.filter((k) => k.dzial === d.id).length;
      return `<details class="dz"${d.id === otw ? ' open' : ''}><summary><span>${esc(d.nazwa)}<small>${[odmiana(d.lekcje.length, 'lekcja', 'lekcje', 'lekcji'), naEgz(d.id)].filter(Boolean).join(', ')}</small></span>${pasek(z, d.lekcje.length, `Przerobione lekcje: ${z} z ${d.lekcje.length}`)}<span>${z} z ${d.lekcje.length}</span></summary><ol class="lekcje">${d.lekcje.map((id) => { const l = LEK.get(id); return `<li><span class="babel${stan.lekcje[id] ? ' pelny' : ''}" aria-hidden="true"></span><a href="#/kurs/${id}">${esc(l.tytul)}</a><small>${l.min} min</small></li>`; }).join('')}</ol>
        <p class="caly-dzial"><b>Cały dział:</b> ${n ? `<button class="lacze" data-tren="${d.id}">Pytania</button>` : ''} ${f ? `<a href="#/fiszki/dzial/${d.id}">Fiszki</a>` : ''} <a href="#/kompendium/${d.id}">Skróty</a> <a href="#/wzory/${d.id}">Wzory</a></p></details>`;
    }).join('') || pusto('Lekcje pojawią się po dodaniu treści.')}`;
  }
  async function lekcja(id, kotwica) {
    const l = LEK.get(id); if (!l) return brak();
    const c = (await skrypt(`lekcje-${l.dzial}`))[id]; const i = I.lekcje.indexOf(l);
    const pop = I.lekcje[i - 1]; const nas = I.lekcje[i + 1];
    const q = dostepne().filter((x) => x.lekcja === id && !x.stare).length; const fl = FISZ.filter((k) => k.lekcja === id);
    main.innerHTML = `<p class="okruchy"><a href="#/kurs">Kurs</a> / <a href="#/kurs/${l.dzial}">${esc(nazwaDz(l.dzial))}</a></p><h1>${esc(l.tytul)}</h1>
      <p class="wstep">${l.min} min czytania${l.stan ? `. Stan prawny: ${esc(/^\d{4}-\d\d-\d\d$/.test(l.stan) ? dataPl(l.stan) : l.stan)}` : ''}</p>
      ${l.spis.length > 2 ? `<details class="spis" id="spis"><summary>Spis treści</summary><ol>${l.spis.map((s) => `<li><button class="lacze" data-skok="${s.id}">${esc(s.tytul)}</button></li>`).join('')}</ol></details>` : ''}
      <article class="tekst">${c.html}</article>
      ${l.spis.length > 2 ? '<button class="do-spisu bez-druku" data-spis hidden>Spis treści</button>' : ''}
      <div class="koniec-lekcji"><button id="zrobione" class="${stan.lekcje[id] ? '' : 'glowny'}">${stan.lekcje[id] ? 'Cofnij oznaczenie „przerobiona”' : 'Oznacz jako przerobioną'}</button>
      ${q ? `<button data-lekcja="${id}">Sprawdź się: ${pytan(Math.min(q, 20))}</button>` : ''}${fl.length ? `<button id="flek">Fiszki z tego tematu: ${fl.length}</button>` : ''}</div>
      ${c.zrodla.length ? `<details class="zrodla"><summary>Źródła (${c.zrodla.length})</summary><ul>${c.zrodla.map((z) => `<li>${z}</li>`).join('')}</ul></details>` : ''}
      <nav class="obok" aria-label="Sąsiednie lekcje">${pop ? `<a href="#/kurs/${pop.id}"><small>Poprzednia</small>${esc(pop.tytul)}</a>` : '<span></span>'}${nas ? `<a href="#/kurs/${nas.id}"><small>Następna</small>${esc(nas.tytul)}</a>` : ''}</nav>`;
    $('#zrobione').onclick = () => { if (stan.lekcje[id]) delete stan.lekcje[id]; else stan.lekcje[id] = dzis(); zapisz(); const y = scrollY; lekcja(id).then(() => scrollTo(0, y)); };
    rozwijanie(); const ds = $('.do-spisu'); if (ds) { new IntersectionObserver(([w]) => { ds.hidden = w.isIntersecting || w.boundingClientRect.top > 0; }).observe($('#spis')); }
    if (fl.length) $('#flek').onclick = () => fiszkiSesja(porcja(fl));
    if (kotwica) skok(kotwica);
  }
  const skok = (id) => { const x = document.getElementById(id); if (!x) return; for (let d = x.closest('details'); d; d = d.parentElement.closest('details')) d.open = true; x.scrollIntoView(); const f = x.matches('details') ? $('summary', x) : x; if (f === x) x.tabIndex = -1; f.focus({ preventScroll: true }); };
  // Zwijane części: przycisk do rozwinięcia wszystkich pod nagłówkiem, a do druku wszystko otwarte.
  function rozwijanie() {
    main.querySelectorAll('.tekst h2').forEach((h) => {
      const l = []; for (let x = h.nextElementSibling; x && x.tagName !== 'H2'; x = x.nextElementSibling) if (x.matches('details.zwin')) l.push(x);
      if (l.length < 2) return;
      const b = document.createElement('button'); b.className = 'lacze bez-druku rozwin'; b.textContent = 'Rozwiń wszystkie'; h.after(b);
      b.onclick = () => { const o = l.some((d) => !d.open); l.forEach((d) => { d.open = o; }); b.textContent = o ? 'Zwiń wszystkie' : 'Rozwiń wszystkie'; };
    });
  }
  addEventListener('beforeprint', () => main.querySelectorAll('details.zwin').forEach((d) => { d.open = true; }));

  /* ---------- Kompendium i wzory ---------- */
  const wybor = (h, l) => (l.length ? `<ul class="wiersze wybor-dz">${l.map(([d, o]) => `<li><a href="#/${h}/${d.id}">${esc(d.nazwa)}</a><span>${o}</span></li>`).join('')}<li><a href="#/${h}/wszystkie">Wszystkie działy na jednej stronie</a><span>do druku</span></li></ul>` : pusto('Pojawi się po dodaniu lekcji.'));
  async function kompendium(dz) {
    const K = new Map((await skrypt('kompendium')).lekcje.map((l) => [l.id, l])); const d = I.dzialy.filter((x) => x.lekcje.length && (dz === 'wszystkie' || x.id === dz));
    main.innerHTML = `<h1>Skróty lekcji</h1>${zakladki('kompendium', Z_KURS)}<p class="wstep">Sama esencja z lekcji: co zapamiętać i na co uważać. ${dz ? 'Dobre na szybką powtórkę i do druku.' : 'Wybierz dział.'}</p>
      ${dz ? '' : wybor('kompendium', I.dzialy.filter((x) => x.lekcje.length).map((x) => [x, odmiana(x.lekcje.length, 'lekcja', 'lekcje', 'lekcji')]))}<div class="filtry bez-druku"${dz ? '' : ' hidden'}><label>Dział <select id="dz"><option value="">Lista działów</option><option value="wszystkie"${dz === 'wszystkie' ? ' selected' : ''}>Wszystkie działy</option>${I.dzialy.filter((x) => x.lekcje.length).map((x) => `<option value="${x.id}"${x.id === dz ? ' selected' : ''}>${esc(x.nazwa)}</option>`).join('')}</select></label><button id="druk">Drukuj</button></div>
      ${d.map((x) => `<section><h2>${esc(x.nazwa)}</h2>${x.lekcje.map((id) => { const k = K.get(id); return `<div class="haslo tekst"><h3><a href="#/kurs/${id}">${esc(LEK.get(id).tytul)}</a></h3>${k.esencja}${k.pulapki ? `<div class="pulapki"><h4>Typowe błędy</h4>${k.pulapki}</div>` : ''}${!k.esencja && !k.pulapki ? '<p class="cichy-tekst">Ta lekcja nie ma skrótu. Otwórz całą lekcję.</p>' : ''}</div>`; }).join('')}</section>`).join('')}`;
    $('#dz').onchange = (e) => { location.hash = `#/kompendium${e.target.value ? `/${e.target.value}` : ''}`; };
    $('#druk').onclick = () => print();
  }
  async function wzory(dz) {
    const W = (await skrypt('kompendium')).wzory; const dzialy = I.dzialy.filter((d) => W.some((w) => w.dzial === d.id));
    main.innerHTML = `<h1>Wzory</h1>${zakladki('wzory', Z_KURS)}<p class="wstep">${dz ? 'Ukryj wzory i spróbuj odtworzyć je z pamięci, a potem kliknij, żeby sprawdzić.' : 'Wszystkie wzory z kursu. Wybierz dział.'}</p>
      ${dz ? '' : wybor('wzory', dzialy.map((x) => [x, odmiana(W.filter((w) => w.dzial === x.id).length, 'wzór', 'wzory', 'wzorów')]))}<div class="filtry bez-druku"${dz ? '' : ' hidden'}><label>Dział <select id="dz"><option value="">Lista działów</option><option value="wszystkie"${dz === 'wszystkie' ? ' selected' : ''}>Wszystkie działy</option>${dzialy.map((x) => `<option value="${x.id}"${x.id === dz ? ' selected' : ''}>${esc(x.nazwa)}</option>`).join('')}</select></label><button id="ukryj" aria-pressed="false">Ukryj wzory</button><button id="druk">Drukuj</button></div>
      <div id="wz">${dzialy.filter((x) => dz === 'wszystkie' || x.id === dz).map((x) => `<section><h2>${esc(x.nazwa)}</h2>${W.filter((w) => w.dzial === x.id).map((w) => `<div class="wzor-karta"><a href="#/kurs/${w.lekcja}${w.sekcja ? `/~${w.sekcja}` : ''}">${esc(w.tytul)}</a><div class="zaslona">${w.html}<button class="odslon">Pokaż wzór</button></div></div>`).join('')}</section>`).join('')}</div>`;
    $('#dz').onchange = (e) => { location.hash = `#/wzory${e.target.value ? `/${e.target.value}` : ''}`; };
    $('#druk').onclick = () => print();
    $('#ukryj').onclick = (e) => { const u = $('#wz').classList.toggle('ukryte-wzory'); e.target.setAttribute('aria-pressed', u); e.target.textContent = u ? 'Pokaż wszystkie' : 'Ukryj wzory'; main.querySelectorAll('.zaslona.jest').forEach((x) => x.classList.remove('jest')); };
    $('#wz').onclick = (e) => { if (e.target.classList.contains('odslon')) e.target.parentElement.classList.add('jest'); };
  }

  /* ---------- Trening ---------- */
  const zacznij = (ids, tytul, opcje = {}) => { stan.sesja = { ids, i: 0, odp: {}, tytul, ...opcje }; zapisz(); if (location.hash === '#/sesja') sesja(); else location.hash = '#/sesja'; };
  function trening(typStart) {
    const zad = typStart === 'obliczenia';
    if (!D.pytania.length) { main.innerHTML = `<h1>Pytania</h1>${pusto('Pytania pojawią się po dodaniu treści.')}`; return; }
    main.innerHTML = `<h1>${zad ? 'Zadania obliczeniowe' : 'Wybrany temat'}</h1>
      <p class="wstep">${zad ? 'Najpierw policz na kartce, dopiero potem odsłoń odpowiedzi. Na końcu zobaczysz pełne rozwiązanie.' : 'Po każdej odpowiedzi zobaczysz wyjaśnienie i podstawę prawną.'}</p>
      ${stan.sesja ? '<p class="dalej"><a class="przycisk" href="#/sesja">Wróć do rozpoczętego zestawu</a></p>' : ''}
      <form id="f" class="formularz">
        <label>Dział <select name="dzial"><option value="">Wszystkie działy</option>${I.dzialy.filter((d) => dostepne().some((q) => q.dzial === d.id && (!zad || q.typ === 'obliczenia'))).map((d) => `<option value="${d.id}">${esc(d.nazwa)}</option>`).join('')}</select></label>
        <label>Temat <select name="temat"></select></label>
        <label>Ile pytań <select name="ile"><option>10</option><option selected>20</option><option>40</option><option value="9999">Wszystkie</option></select></label>
        <details class="wiecej"><summary>Więcej opcji</summary><div class="formularz">
        ${zad ? '' : '<label>Rodzaj <select name="typ"><option value="">Teoria i obliczenia</option><option value="teoria">Tylko teoria</option><option value="obliczenia">Tylko obliczenia</option></select></label>'}
        <label>Źródło <select name="zr"><option value="">Oficjalne i autorskie</option><option value="o">Tylko z egzaminów KNF</option><option value="a">Tylko autorskie</option></select></label>
        <label>Trudność <select name="tr"><option value="">Każda</option><option value="1">Łatwe</option><option value="2">Średnie</option><option value="3">Trudne</option></select></label>
        <label>Które <select name="kt"><option value="">Najpierw nowe</option><option value="n">Tylko nowe</option><option value="z">Tylko ostatnio błędne</option></select></label>
        <label class="wybor"><input type="checkbox" name="stare"> Pokaż też pytania z nieaktualnym stanem prawnym</label></div></details>
        ${zad ? '<label class="wybor"><input type="checkbox" name="policz" checked> Ukryj odpowiedzi, dopóki nie policzę</label>' : ''}
        <div class="przyciski"><button class="glowny" id="go">Zacznij</button><span id="ile" role="status"></span></div>
      </form>`;
    const f = $('#f'); const g = (n) => f.elements[n]?.value ?? '';
    const wolne = dostepne(); const pula = (bezTematu) => wolne.filter((q) => (!g('dzial') || q.dzial === g('dzial')) && (bezTematu || !g('temat') || q.temat === g('temat'))
      && (zad ? q.typ === 'obliczenia' : !g('typ') || q.typ === g('typ')) && (!g('zr') || q.oficjalne === (g('zr') === 'o')) && (!g('tr') || q.trud === +g('tr'))
      && (f.elements.stare.checked || !q.stare) && (g('kt') !== 'n' || !stan.odp[q.id]?.n) && (g('kt') !== 'z' || stan.odp[q.id]?.ost === 'zle'));
    const wsz = I.dzialy.flatMap((d) => d.tematy); const kolT = (t) => (wsz.indexOf(t) + 1 || 1e3);
    const odswiez = (tematy) => {
      if (tematy) { const t = [...new Set(pula(true).map((q) => q.temat).filter(Boolean))].sort((a, b) => kolT(a) - kolT(b) || a.localeCompare(b, 'pl')); const s = g('temat'); f.elements.temat.innerHTML = `<option value="">Wszystkie tematy</option>${t.map((x) => `<option${x === s ? ' selected' : ''}>${esc(x)}</option>`).join('')}`; }
      const n = pula().length; $('#ile').textContent = n ? `Pasuje ${pytan(n)}` : 'Żadne pytanie nie pasuje. Zmień filtry.'; $('#go').disabled = !n;
    };
    f.onchange = (e) => odswiez(e.target.name !== 'temat'); odswiez(true);
    f.onsubmit = (e) => {
      e.preventDefault();
      const t = L.tasuj(pula()).sort((a, b) => (stan.odp[a.id]?.n || 0) - (stan.odp[b.id]?.n || 0)).slice(0, +g('ile'));
      zacznij(t.map((q) => q.id), g('temat') || (g('dzial') ? nazwaDz(g('dzial')) : zad ? 'Zadania obliczeniowe' : 'Pytania mieszane'), { policz: !!f.elements.policz?.checked });
    };
  }
  function trescPytania(q, { wyb, spr, zablok, niep }) {
    return `<div class="tekst pytanie">${q.tresc}</div><div class="odpowiedzi" role="group" aria-label="Odpowiedzi">${Object.entries(q.odp).map(([k, v]) => {
      const kl = spr ? (k === q.popr ? ' dobra' : k === wyb ? ' zla' : '') : k === wyb ? ' wybrana' : '';
      return `<button class="odp${kl}" data-odp="${k}" aria-pressed="${k === wyb}"${zablok ? ' disabled' : ''}><span class="babel${k === wyb || (spr && k === q.popr) ? ' pelny' : ''}">${k}</span><span>${v}</span>${spr && k === q.popr ? '<em>Poprawna</em>' : spr && k === wyb ? '<em>Twoja odpowiedź</em>' : ''}</button>`;
    }).join('')}</div>${niep ?? ''}`;
  }
  const wyjasnienie = (q, wyb) => `<div class="wyjasnienie" role="status"><h3>${!wyb ? 'Bez odpowiedzi' : wyb === q.popr ? 'Dobrze' : `Źle. Poprawna odpowiedź: ${q.popr}`}</h3><div class="tekst">${q.wyj || '<p>To pytanie nie ma jeszcze wyjaśnienia.</p>'}${q.uwaga ? `<div class="uwaga"><h4>Uwaga</h4>${q.uwaga}</div>` : ''}</div>
    <p class="drobne">${q.podst ? `Podstawa: ${q.podst}<br>` : ''}Źródło: ${esc(q.zrodlo)}${q.oficjalne ? '<br>Oficjalne są treść pytania i klucz odpowiedzi. Wyjaśnienie przygotował Claude.' : ''}${q.lekcja ? `<br><a href="#/kurs/${q.lekcja}">Wróć do lekcji: ${esc(LEK.get(q.lekcja).tytul)}</a>` : ''}</p></div>`;

  const PEW = [['w', 'Wiem'], ['z', 'Zawężam'], ['s', 'Strzelam']];
  function sesja() {
    const s = stan.sesja; const ids = s?.ids.filter((id) => PYT.has(id));
    if (!ids?.length) { main.innerHTML = `<h1>Ćwicz</h1>${pusto('Nie ma rozpoczętego zestawu.')}<p><a class="przycisk" href="#/cwicz">Wybierz ćwiczenie</a></p>`; return; }
    if (ids.length !== s.ids.length) { s.ids = ids; s.i = Math.min(s.i, ids.length); }
    // Starsze zapisy nie mają pola "pierw": wtedy liczą się odpowiedzi z zestawu.
    s.pierw ??= { ...s.odp }; const rozne = [...new Set(ids)];
    if (s.i >= ids.length) {
      skupienie(false); const dob = rozne.filter((id) => s.pierw[id] === PYT.get(id).popr); const zle = rozne.filter((id) => s.pierw[id] && s.pierw[id] !== PYT.get(id).popr);
      main.innerHTML = `<h1>${dob.length} z ${rozne.length} dobrze</h1><p class="wstep">${esc(s.tytul)}. Na egzaminie ten zestaw dałby ${ze(dob.length * E.punktyDobra + zle.length * E.punktyZla)} z ${rozne.length * E.punktyDobra} pkt, a potrzeba ${L.zasady(E, rozne.length).prog}.</p>
        ${zle.length ? `<section><h2>Do zapamiętania</h2><ul class="wiersze">${zle.map((id) => `<li><button class="lacze" data-pyt="${esc(id)}">${esc(PYT.get(id).x.slice(0, 110))}</button></li>`).join('')}</ul><p>Te pytania wrócą jutro.</p></section>` : ''}
        <div class="przyciski"><a class="przycisk glowny" href="#/">Wróć do planu na dziś</a><a class="przycisk" href="#/cwicz">Ćwicz dalej</a></div>`;
      return;
    }
    skupienie(true); const q = PYT.get(ids[s.i]); const wyb = s.odp[q.id]; const kryj = s.policz && !wyb && !s.odkryte; const powt = !!s.pierw[q.id] && ids.indexOf(q.id) < s.i;
    const nr = new Set(ids.slice(0, s.i + 1)).size;
    main.innerHTML = `<div class="sesja-gora"><h1 class="maly" tabindex="-1">${powt ? 'Jeszcze raz' : `Pytanie ${nr} z ${rozne.length}`}</h1><a href="#/cwicz">Zakończ</a></div>${pasek(s.i + (wyb ? 1 : 0), ids.length)}<p>${znak(q)}</p>
      ${kryj ? `<div class="tekst pytanie">${q.tresc}</div><p><button class="glowny" id="odkryj">Policzone, pokaż odpowiedzi</button></p>` : trescPytania(q, { wyb: wyb ?? s.wybor, spr: !!wyb, zablok: !!wyb })}
      ${wyb ? `${wyjasnienie(q, wyb)}<div class="przyciski"><button class="glowny" id="nast">${s.i + 1 < ids.length || (wyb !== q.popr && !s.raz) ? 'Dalej' : 'Zobacz wynik'}</button></div>`
    : s.wybor ? `<div class="pewnosc" role="group" aria-label="Pewność"><p>Czy to pewna odpowiedź?</p><div class="oceny">${PEW.map(([k, t]) => `<button data-pew="${k}">${t}</button>`).join('')}</div></div>` : '<div class="przyciski"><button id="pomin-p" class="cichy">Pomiń</button></div>'}`;
    const dalej = () => {
      // Błąd wraca w tym samym zestawie po około 10 innych pytaniach, aż padnie dobra odpowiedź.
      if (wyb && wyb !== q.popr && !s.raz) s.ids.splice(Math.min(s.i + 11, s.ids.length), 0, q.id);
      s.i++; s.odkryte = false; s.wybor = null; if (s.ids[s.i]) delete s.odp[s.ids[s.i]]; zapisz(); sesja(); scrollTo(0, 0); (main.querySelector('h1') ?? main).focus();
    };
    const sprawdz = (o, pew) => {
      s.odp[q.id] = o; s.wybor = null;
      if (!powt) { s.pierw[q.id] = o; zaliczOdp(q, o === q.popr ? 'dobre' : 'zle', pew); }
      zapisz(); sesja(); $('#nast').focus({ preventScroll: true }); $('.wyjasnienie').scrollIntoView({ block: 'nearest' });
    };
    if (kryj) $('#odkryj').onclick = () => { s.odkryte = true; zapisz(); sesja(); };
    main.querySelectorAll('.odp:not([disabled])').forEach((b) => { b.onclick = () => {
      const o = b.dataset.odp; if (!stan.pytajPew || powt) return sprawdz(o);
      s.wybor = o; zapisz(); const y = scrollY; sesja(); scrollTo(0, y); $(`[data-odp="${o}"]`).focus({ preventScroll: true }); $('.pewnosc').scrollIntoView({ block: 'nearest' });
    }; });
    main.querySelectorAll('[data-pew]').forEach((b) => { b.onclick = () => sprawdz(s.wybor, b.dataset.pew); });
    if ($('#nast')) $('#nast').onclick = dalej; if ($('#pomin-p')) $('#pomin-p').onclick = dalej;
  }
  function powtorka() {
    const d = doPowtorki(); const w = doPowtorki(true);
    main.innerHTML = `<h1>Powtórka błędów</h1><p class="wstep">Każde błędne lub puste pytanie wraca następnego dnia, a po dobrych odpowiedziach po 3, 7, 21 i 45 dniach. Trafiony strzał też wraca. Potem znika z listy.</p>
      ${d.length ? `<p><button class="glowny" id="p1">Powtórz na dziś: ${pytan(d.length)}</button></p>` : pusto(w.length ? 'Na dziś nic nie czeka.' : 'Nie masz jeszcze błędów do powtórzenia. Zacznij od pytań według tematu.')}
      ${w.length > d.length ? `<p><button id="p2">Przejrzyj wszystkie: ${pytan(w.length)}</button></p>` : ''}
      ${w.length ? `<section><h2>Gdzie są błędy</h2><ul class="wiersze">${Object.entries(w.reduce((a, q) => { const k = q.temat || nazwaDz(q.dzial); a[k] = (a[k] || 0) + 1; return a; }, {})).sort((a, b) => b[1] - a[1]).map(([t, n]) => `<li><span>${esc(t)}</span><span>${pytan(n)}</span></li>`).join('')}</ul></section>` : ''}`;
    const go = (x) => zacznij(L.tasuj(x).map((q) => q.id), 'Powtórka błędów');
    if (d.length) $('#p1').onclick = () => go(d); if ($('#p2')) $('#p2').onclick = () => go(w);
  }

  /* ---------- Próbny egzamin ---------- */
  let zegar = null;
  const czas = (s) => `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  function egzamin(a, b) {
    if (a === 'wynik') return wynikEgz(+b);
    if (stan.egz) return trwa();
    const wszystkie = D.pytania.filter((q) => !q.stare && !q.poza); const wolne = new Set(dostepne());
    const akt = wszystkie.filter((q) => wolne.has(q)); const of = akt.filter((q) => q.oficjalne); const au = akt.filter((q) => !q.oficjalne);
    const byl = (z) => stan.egzaminy.some((e) => e.nazwa === z);
    // Najpierw testy nierozwiązane, od najstarszego: najnowsze zostają na koniec przygotowań.
    const zest = Object.entries(wszystkie.filter((q) => q.oficjalne).reduce((x, q) => { (x[q.zestaw] ??= []).push(q); return x; }, {})).filter(([, x]) => x.length >= 20)
      .sort((x, y) => byl(x[0]) - byl(y[0]) || odlozony(y[0]) - odlozony(x[0]) || x[0].localeCompare(y[0], 'pl', { numeric: true }));
    const nazwaZ = (z) => { const m = /(\d{4}-\d\d-\d\d)/.exec(z); return m ? `Test KNF z ${dataPl(m[1])}` : z; };
    main.innerHTML = `<h1>Próbny egzamin</h1>${zakladki('egzamin', Z_EGZ)}<p class="wstep">${pytan(E.liczbaPytan)}, ${E.czasMin / 60} godziny. Dobra odpowiedź ${E.punktyDobra} pkt, zła ${String(E.punktyZla).replace('-', '−')} pkt, brak odpowiedzi 0. Zdajesz od ${E.prog} pkt.</p>
      <p>${esc(I.konf.opisProb ?? '')} Zegar nie zatrzymuje się po zamknięciu strony.</p>
      ${akt.length ? `<form id="f" class="formularz"><label>Który egzamin <select name="zr">${zest.map(([n, x], i) => `<option value="z${i}" data-n="${esc(n)}">${esc(nazwaZ(n))}${byl(n) ? ' (rozwiązany)' : ''}</option>`).join('')}<option value="w">Losowy z całej puli</option>${of.length ? '<option value="o">Losowy z pytań KNF</option>' : ''}${au.length ? '<option value="a">Losowy z pytań autorskich</option>' : ''}</select></label>
      <label>Długość <select name="ile"><option value="${E.liczbaPytan}">Pełny: ${pytan(E.liczbaPytan)}</option><option value="60">Połowa: 60 pytań</option><option value="30">Krótki: 30 pytań</option></select></label>
      <div class="przyciski"><button class="glowny">Zacznij egzamin</button><span id="ile" role="status"></span></div></form>` : pusto('Egzamin będzie dostępny po dodaniu pytań.')}
      ${historia()}`;
    if (!akt.length) return;
    const f = $('#f'); const pula = () => { const z = f.elements.zr.value; return z === 'w' ? akt : z === 'o' ? of : z === 'a' ? au : zest[+z.slice(1)][1]; };
    const ile = () => Math.min(+f.elements.ile.value, pula().length);
    const opis = () => { const z = L.zasady(E, ile()); $('#ile').textContent = `${pytan(z.n)}, ${Math.round(z.sekundy / 60)} min, próg ${z.prog} z ${z.max} pkt${ile() < +f.elements.ile.value ? '. Pytania nieaktualne lub skreślone są pominięte, więc czas i próg są proporcjonalnie mniejsze' : ''}. ${f.elements.zr.value[0] === 'z' ? I.konf.uwagiDoEgzaminow?.[zest[+f.elements.zr.value.slice(1)][0]] ?? '' : ''}`; };
    f.onchange = opis; opis();
    f.onsubmit = (e) => {
      e.preventDefault(); const p = L.losujEgzamin(pula(), ile(), f.elements.zr.value[0] === 'z' ? {} : E.rozklad); const z = L.zasady(E, p.length);
      stan.egz = { ids: p.map((q) => q.id), odp: {}, niep: {}, i: 0, start: Date.now(), koniec: Date.now() + z.sekundy * 1000, nazwa: f.elements.zr.selectedOptions[0].dataset.n ?? f.elements.zr.selectedOptions[0].textContent };
      zapisz(); trwa(); scrollTo(0, 0);
    };
  }
  function trwa() {
    const e = stan.egz; const q = PYT.get(e.ids[e.i]);
    if (Date.now() >= e.koniec) return zakoncz(true);
    if (!q) { stan.egz = null; zapisz(); komunikat('Zmieniły się pytania, więc przerwany egzamin usunięto.'); return egzamin(); }
    skupienie(true); main.innerHTML = `<div class="egz-gora"><h1 class="maly" tabindex="-1">Pytanie ${e.i + 1} z ${e.ids.length}</h1><span id="zegar" role="timer"></span></div>
      <div class="egz"><div>${trescPytania(q, { wyb: e.odp[q.id] })}
        <label class="wybor"><input type="checkbox" id="niep"${e.niep[q.id] ? ' checked' : ''}> Nie mam pewności, chcę tu wrócić</label>
        <div class="przyciski"><button id="pop"${e.i ? '' : ' disabled'}>Poprzednie</button><button id="nas" class="glowny"${e.i + 1 < e.ids.length ? '' : ' disabled'}>Następne</button></div>
        <p class="drobne">Kliknij zaznaczoną odpowiedź jeszcze raz, żeby ją wycofać. Strzał bez wykluczenia żadnej odpowiedzi średnio odbiera punkty.</p></div>
      <aside class="karta-odp"><h2>Karta odpowiedzi</h2><div class="krata">${e.ids.map((id, i) => `<button class="babel${e.odp[id] ? ' pelny' : ''}${e.niep[id] ? ' niepewny' : ''}" data-i="${i}"${i === e.i ? ' aria-current="true"' : ''} aria-label="Pytanie ${i + 1}${e.odp[id] ? ', z odpowiedzią' : ', puste'}${e.niep[id] ? ', niepewne' : ''}">${i + 1}</button>`).join('')}</div>
        <p class="drobne">Z odpowiedzią: ${Object.keys(e.odp).length}. Niepewne (z kropką): ${Object.keys(e.niep).length}.</p><button id="koniec">Zakończ egzamin</button></aside></div>`;
    const idz = (i) => { e.i = i; zapisz(); trwa(); scrollTo(0, 0); $('h1', main).focus(); };
    $('.odpowiedzi').onclick = (x) => { const b = x.target.closest('.odp'); if (!b) return; const o = b.dataset.odp; if (e.odp[q.id] === o) delete e.odp[q.id]; else e.odp[q.id] = o; zapisz(); const y = scrollY; trwa(); scrollTo(0, y); $(`[data-odp="${o}"]`).focus({ preventScroll: true }); };
    $('#niep').onchange = (x) => { if (x.target.checked) e.niep[q.id] = 1; else delete e.niep[q.id]; zapisz(); trwa(); $('#niep').focus({ preventScroll: true }); };
    $('#pop').onclick = () => idz(e.i - 1); $('#nas').onclick = () => idz(e.i + 1);
    $('.karta-odp .krata').onclick = (x) => { if (x.target.dataset.i) idz(+x.target.dataset.i); };
    $('#koniec').onclick = async () => { const p = e.ids.length - Object.keys(e.odp).length; if (await zapytaj('Zakończyć egzamin?', p ? `Bez odpowiedzi: ${pytan(p)}. Po zakończeniu nie można nic zmienić.` : 'Po zakończeniu nie można nic zmienić.', 'Zakończ', 'Wróć do pytań') && stan.egz) zakoncz(); };
    const tik = () => { const z = $('#zegar'); if (!z || !stan.egz) return clearInterval(zegar); const s = Math.ceil((stan.egz.koniec - Date.now()) / 1000); if (s <= 0) return zakoncz(true); z.textContent = `Zostało ${czas(s)}`; z.classList.toggle('malo', s < 600); };
    clearInterval(zegar); zegar = setInterval(tik, 1000); tik();
  }
  function zakoncz(poCzasie) {
    clearInterval(zegar); const e = stan.egz; stan.egz = null; if (okno.open) okno.close();
    const p = e.ids.map((id) => PYT.get(id)).filter(Boolean); const w = L.wynik(E, p, e.odp, e.niep); const z = L.zasady(E, p.length);
    for (const q of p) { const o = e.odp[q.id]; zaliczOdp(q, !o ? 'puste' : o === q.popr ? 'dobre' : 'zle'); }
    stan.egzaminy.push({ data: dzis(), nazwa: e.nazwa, n: p.length, pkt: w.pkt, max: z.max, prog: z.prog, zdany: w.zdany, min: Math.round((Math.min(Date.now(), e.koniec) - e.start) / 60000), ids: p.map((q) => q.id), odp: e.odp, niep: e.niep });
    if (stan.egzaminy.length > 40) stan.egzaminy.splice(0, stan.egzaminy.length - 40);
    zapisz(); if (poCzasie) komunikat('Czas minął. Egzamin zakończony.');
    location.hash = `#/egzamin/wynik/${stan.egzaminy.length - 1}`;
  }
  const historia = () => (stan.egzaminy.length ? `<section><h2>Twoje próby</h2><ul class="proby">${stan.egzaminy.map((e, i) => `<li><a href="#/egzamin/wynik/${i}">${dataPl(e.data, { day: 'numeric', month: 'short', year: 'numeric' })}</a><span class="pasek proba${e.zdany ? ' zdany' : ''}" role="img" aria-label="Próg ${e.prog} pkt"><i style="width:${Math.max(0, proc(e.pkt, e.max))}%"></i><u style="left:${(100 * e.prog) / e.max}%"></u></span><span>${ze(e.pkt)} z ${e.max} pkt, ${e.zdany ? 'zdany' : 'niezdany'}</span></li>`).reverse().join('')}</ul><p class="drobne">Pionowa kreska to próg zdania.</p></section>` : '');
  function wynikEgz(nr) {
    const e = stan.egzaminy[nr]; if (!e) return brak();
    const p = e.ids.map((id) => PYT.get(id)).filter(Boolean); const w = L.wynik(E, p, e.odp, e.niep);
    main.innerHTML = `<p class="okruchy"><a href="#/egzamin">Próbny egzamin</a> / ${dataPl(e.data)}</p><h1>${e.zdany ? 'Zdany' : 'Niezdany'}: ${ze(e.pkt)} z ${e.max} pkt</h1>
      <p class="wstep">${e.zdany ? `Zapas ponad próg: ${e.pkt - e.prog} pkt.` : `Do progu ${e.prog} pkt zabrakło ${e.prog - e.pkt} pkt.`} ${esc(e.nazwa)}, ${e.min} min.</p>
      <dl class="liczby"><div><dt>Dobre</dt><dd>${w.dobre}</dd></div><div><dt>Złe</dt><dd>${w.zle}</dd></div><div><dt>Puste</dt><dd>${w.puste}</dd></div><div><dt>Punkty ujemne</dt><dd>${w.stracone ? `−${w.stracone}` : 0}</dd></div></dl>
      ${w.niepewne.n ? `<p>Odpowiedzi niepewne: ${w.niepewne.dobre} z ${w.niepewne.n} dobrych, razem ${ze(w.niepewne.pkt)} pkt. ${w.niepewne.pkt < 0 ? 'Zostawienie ich pustych dałoby lepszy wynik.' : w.niepewne.pkt > 0 ? 'Opłacało się odpowiadać.' : 'Wyszło na zero.'}</p>` : ''}
      <section><h2>Wynik według działów</h2><ul class="wiersze szer">${Object.entries(w.dzialy).sort((a, b) => a[1].pkt / a[1].n - b[1].pkt / b[1].n).map(([d, x]) => `<li><span>${esc(nazwaDz(d))}</span>${pasek(x.dobre, x.n)}<span>${x.dobre} z ${x.n}, ${ze(x.pkt)} pkt</span></li>`).join('')}</ul></section>
      <section><h2>Przegląd pytań</h2><div class="filtry"><label>Pokaż <select id="kt"><option value="zle">Złe (${w.zle})</option><option value="puste">Puste (${w.puste})</option><option value="dobre">Dobre (${w.dobre})</option><option value="">Wszystkie (${p.length})</option></select></label></div><div id="lista"></div></section>`;
    const kt = $('#kt'); if (!w.zle) kt.value = w.puste ? 'puste' : '';
    const r = () => { $('#lista').innerHTML = p.map((q, i) => [q, i]).filter(([q]) => { const o = e.odp[q.id]; return !kt.value || kt.value === (!o ? 'puste' : o === q.popr ? 'dobre' : 'zle'); }).map(([q, i]) => `<article class="przeglad"><h3>Pytanie ${i + 1}</h3><p>${znak(q)}</p>${trescPytania(q, { wyb: e.odp[q.id], spr: true, zablok: true })}${wyjasnienie(q, e.odp[q.id])}</article>`).join('') || pusto('Brak pytań w tej grupie.'); };
    kt.onchange = r; r();
  }

  /* ---------- Plan, postęp, o egzaminie ---------- */
  function plan() {
    const p = planDzis(); const NAZ = [[1, 'pon'], [2, 'wt'], [3, 'śr'], [4, 'czw'], [5, 'pt'], [6, 'sob'], [0, 'nd']];
    const tyg = {}; for (const d of p.dni) { const dt = L.naDate(d.data); (tyg[L.plusDni(d.data, -((dt.getDay() + 6) % 7))] ??= []).push(d); }
    const ter = (I.konf.terminy ?? []).map((t) => ({ ...t, data: L.plusDni(dataEgz(), -t.dniPrzed) })).filter((t) => t.data >= dzis()).sort((a, b) => a.data.localeCompare(b.data));
    main.innerHTML = `<h1>Plan nauki</h1>${zakladki('plan', Z_STAT)}<p class="wstep">Plan liczy się codziennie od nowa z tego, co zostało. Zaległości same rozkładają się na kolejne dni.</p>
      <form id="f" class="formularz"><label>Data egzaminu <input type="date" name="data" value="${dataEgz()}" required></label><label>Pytań dziennie <input type="number" name="cel" min="5" max="200" value="${stan.cel}"></label><label>Nowych fiszek dziennie <input type="number" name="nf" min="0" max="50" value="${noweDz()}"></label>
      <fieldset><legend>Dni nauki</legend>${NAZ.map(([n, t]) => `<label class="wybor"><input type="checkbox" name="d" value="${n}"${stan.dniTyg.includes(n) ? ' checked' : ''}> ${t}</label>`).join('')}</fieldset></form>
      ${ter.length ? `<section><h2>Terminy</h2><ul class="wiersze">${ter.map((t) => `<li><span>${esc(t.opis)}</span><b>${dataPl(t.data)}</b></li>`).join('')}</ul><p class="drobne">Terminy sprawdź jeszcze w komunikacie KNF o egzaminie.</p></section>` : ''}
      ${p.doEgz <= 0 ? pusto('Podaj datę kolejnego egzaminu, żeby zobaczyć plan.') : !p.dni.length ? pusto('Wybierz przynajmniej jeden dzień nauki.') : Object.entries(tyg).map(([t, dni], nr) => `<details class="tydzien"${nr < 2 ? ' open' : ''}><summary><h2>${dataPl(t, { day: 'numeric', month: 'long' })} – ${dataPl(L.plusDni(t, 6), { day: 'numeric', month: 'long' })}${dni.every((d) => d.faza === 'powtorka') ? ' <small>powtórki i próbne egzaminy</small>' : ''}</h2></summary><ul>${dni.map((d) => `<li><b>${dataPl(d.data, { weekday: 'short', day: 'numeric', month: 'numeric' })}</b><span>${[...d.lekcje.map((id) => `<a href="#/kurs/${id}">${esc(LEK.get(id).tytul)}</a>${stan.lekcje[id] ? ' (zrobione)' : ''}`), d.proba ? '<b>Próbny egzamin</b>' : '', !d.lekcje.length && !d.proba ? 'Pytania i powtórka błędów' : ''].filter(Boolean).join('<br>')}</span></li>`).join('')}</ul></details>`).join('')}`;
    const f = $('#f'); f.onsubmit = (e) => e.preventDefault();
    const noweDz0 = noweDz();
    f.onchange = () => { if (!f.elements.data.value) return; stan.dataEgz = f.elements.data.value === E.data ? null : f.elements.data.value; stan.cel = Math.min(200, Math.max(5, +f.elements.cel.value || 20)); const nf = Math.min(50, Math.max(0, Math.round(+f.elements.nf.value) || 0)); if (nf !== noweDz0) { stan.noweFiszki = nf; stan.nfAuto = false; } stan.dniTyg = [...f.querySelectorAll('[name=d]:checked')].map((x) => +x.value); zapisz(); const a = document.activeElement; const s = a?.name ? `[name="${a.name}"]${a.type === 'checkbox' ? `[value="${a.value}"]` : ''}` : null; const y = scrollY; plan(); scrollTo(0, y); if (s) $(s)?.focus({ preventScroll: true }); };
  }
  // Tematy, na których można zyskać najwięcej punktów: częste na egzaminie i słabo opanowane.
  function doPoprawy() {
    const waga = {}; let of = 0; for (const q of D.pytania) if (q.oficjalne) { const k = `${q.dzial}|${q.temat}`; waga[k] = (waga[k] || 0) + 1; of++; }
    return Object.entries(statystyka((q) => `${q.dzial}|${q.temat}`)).filter(([k, x]) => x.ruszone >= 4 && x.dobre / x.ruszone < 0.8 && !DZ.get(k.split('|')[0]).poza)
      .map(([k, x]) => ({ k, x, ile: of ? (waga[k] || 0) / of * E.liczbaPytan : 0 })).sort((a, b) => (b.ile + 0.5) * (1 - b.x.dobre / b.x.ruszone) - (a.ile + 0.5) * (1 - a.x.dobre / a.x.ruszone)).slice(0, 3);
  }
  function wykresDni() {
    const dni = Array.from({ length: 14 }, (_, i) => L.plusDni(dzis(), i - 13)); const max = Math.max(stan.cel, ...dni.map((d) => stan.dni[d] || 0));
    const op = (d) => `${dataPl(d, { weekday: 'long', day: 'numeric', month: 'long' })}: ${stan.dni[d] ? `${odmiana(stan.dni[d], 'odpowiedź', 'odpowiedzi', 'odpowiedzi')}${stan.dob[d] != null ? `, ${proc(stan.dob[d], stan.dni[d])}% dobrych` : ''}` : 'bez pytań'}`;
    return `<div class="slupki"><u style="bottom:${(100 * stan.cel) / max}%"><span>cel ${stan.cel}</span></u>${dni.map((d) => `<div class="slup" tabindex="0" aria-label="${esc(op(d))}"><i style="height:${(100 * (stan.dni[d] || 0)) / max}%"></i><span class="dymek">${esc(op(d))}</span></div>`).join('')}</div><div class="os" aria-hidden="true">${dni.map((d, i) => `<span>${i % 2 ? L.naDate(d).getDate() : ''}</span>`).join('')}</div>`;
  }
  function postep() {
    const s = statystyka((q) => q.dzial); const t = statystyka((q) => `${q.dzial}|${q.temat}`); const suma = Object.values(stan.dni).reduce((a, b) => a + b, 0);
    const pr = prognoza(); const maks = E.liczbaPytan * E.punktyDobra; const pop = doPoprawy(); const sr = Object.values(E.rozklad ?? {}).reduce((a, b) => a + b, 0);
    let t7 = 0; let d7 = 0; for (let i = 0; i < 7; i++) { const d = L.plusDni(dzis(), -i); if (stan.dob[d] != null) { t7 += stan.dni[d] || 0; d7 += stan.dob[d] || 0; } }
    main.innerHTML = `<h1>Statystyki</h1>${zakladki('postep', Z_STAT)}
      <section class="panel prognoza"><h2>Prognoza wyniku na egzaminie</h2>${pr.pkt == null ? `<p class="wstep">Pojawi się po odpowiedzi na ${L_PROG} różnych pytań. Brakuje jeszcze ${pr.brakuje}.</p>${pasek(pr.n, L_PROG)}`
    : `<p class="hero">${pr.pkt} <small>z ${maks} pkt</small></p><span class="pasek proba${pr.pkt >= E.prog ? ' zdany' : ''}" role="img" aria-label="Próg ${E.prog} pkt"><i style="width:${proc(pr.pkt, maks)}%"></i><u style="left:${(100 * E.prog) / maks}%"></u></span><p>${pr.pkt >= E.prog ? `Powyżej progu ${E.prog} pkt.` : `Do progu ${E.prog} pkt brakuje ${E.prog - pr.pkt} pkt.`}</p><p class="drobne">Szacunek z ${pr.n} pierwszych odpowiedzi, przy założeniu, że odpowiadasz na wszystkie pytania. Im więcej pytań, tym dokładniejszy.</p>`}</section>
      <dl class="liczby"><div><dt>Odpowiedzi</dt><dd>${suma}</dd></div><div><dt>Dobre w ostatnich 7 dniach</dt><dd>${t7 ? `${proc(d7, t7)}%` : 'brak'}</dd></div><div><dt>Dni nauki z rzędu</dt><dd>${L.seria(dniNauki(), dzis())}</dd></div><div><dt>Lekcje</dt><dd>${WEGZ.filter((l) => stan.lekcje[l.id]).length} z ${WEGZ.length}</dd></div><div><dt>Powtórki na dziś</dt><dd>${doPowtorki().length + taliaDzis().wracaja.length}</dd></div><div><dt>Zapamiętane fiszki</dt><dd>${FISZ.filter((k) => stan.fiszki[k.id]?.pud >= 3).length} z ${FISZ.length}</dd></div></dl>
      ${pop.length ? `<section><h2>Co poprawić najpierw</h2><ul class="wiersze">${pop.map(({ k, x, ile }) => { const [dz, te] = k.split('|'); return `<li><button class="lacze" data-tren="${esc(dz)}" data-temat="${esc(te)}">${esc(te || nazwaDz(dz))}</button><span>${proc(x.dobre, x.ruszone)}% dobrze${ile >= 0.5 ? `, na egzaminie ok. ${Math.round(ile)} pyt.` : ''}</span></li>`; }).join('')}</ul></section>` : ''}
      <section><h2>Odpowiedzi w ostatnich 14 dniach</h2>${wykresDni()}</section>
      ${Object.values(stan.pew).reduce((a, x) => a + x.n, 0) >= 20 ? `<section><h2>Czy znasz swoją pewność?</h2><ul class="wiersze szer">${PEW.filter(([k]) => stan.pew[k]).map(([k, n]) => `<li><span>${n}</span>${pasek(stan.pew[k].d, stan.pew[k].n)}<span>${proc(stan.pew[k].d, stan.pew[k].n)}%</span></li>`).join('')}</ul><p class="drobne">Na egzaminie odpowiedź opłaca się, gdy trafiasz częściej niż w 1 na 3 pytania (33%).</p></section>` : ''}
      <section><h2>Skuteczność według działów</h2>${I.dzialy.filter((d) => s[d.id]).map((d) => { const x = s[d.id]; return `<details class="dz"><summary><span>${esc(d.nazwa)}${sr && E.rozklad[d.id] ? `<small>ok. ${Math.round((E.rozklad[d.id] / sr) * E.liczbaPytan)} pyt. na egzaminie</small>` : ''}</span>${pasek(x.dobre, x.ruszone)}<span>${x.ruszone ? `${proc(x.dobre, x.ruszone)}%` : 'brak'}</span></summary><ul class="wiersze">${Object.entries(t).filter(([k]) => k.startsWith(`${d.id}|`)).map(([k, y]) => `<li><button class="lacze" data-tren="${d.id}" data-temat="${esc(k.slice(d.id.length + 1))}">${esc(k.slice(d.id.length + 1) || 'Bez tematu')}</button><span>${y.ruszone ? `${proc(y.dobre, y.ruszone)}% dobrze, ` : ''}${y.ruszone} z ${y.n}</span></li>`).join('')}</ul></details>`; }).join('') || pusto('Statystyki pojawią się po pierwszych pytaniach.')}<p class="drobne">Liczy się ostatnia odpowiedź na każde pytanie. Kliknij dział, żeby zobaczyć tematy.</p></section>
      ${historia()}
      <section><h2>Ustawienia i kopia postępu</h2><p>Postęp zapisuje się tylko w tej przeglądarce. Kopia pozwala przenieść go na inny komputer.</p><div class="przyciski"><label class="wybor"><input type="checkbox" id="pewn"${stan.pytajPew ? ' checked' : ''}> Pytaj o pewność odpowiedzi</label><button id="motyw">Włącz ${ciemny() ? 'jasny' : 'ciemny'} wygląd</button><button id="eksp">Zapisz kopię do pliku</button><label class="przycisk">Wczytaj kopię<input type="file" id="imp" accept=".json" class="ukryte"></label><button id="zeruj" class="cichy">Usuń cały postęp</button></div></section>`;
    $('#pewn').onchange = (e) => { stan.pytajPew = e.target.checked; zapisz(); };
    $('#motyw').onclick = (e) => { stan.motyw = ciemny() ? 'jasny' : 'ciemny'; document.documentElement.dataset.motyw = stan.motyw; zapisz(); e.target.textContent = `Włącz ${ciemny() ? 'jasny' : 'ciemny'} wygląd`; };
    $('#eksp').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(stan)], { type: 'application/json' })); a.download = `makler-postep-${dzis()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
    $('#imp').onchange = async (e) => {
      const plik = e.target.files[0]; e.target.value = ''; if (!plik) return;
      try {
        const n = JSON.parse(await plik.text()); const ob = (x) => x && typeof x === 'object' && !Array.isArray(x);
        if (n?.v !== 1 || !ob(n.odp) || !ob(n.lekcje) || !ob(n.dni) || !Array.isArray(n.egzaminy) || !Array.isArray(n.dniTyg)) throw new Error();
        if (await zapytaj('Wczytać kopię?', 'Zastąpi postęp zapisany w tej przeglądarce.', 'Wczytaj')) { stan = { ...PUSTY(), ...n }; zapisz(); rysuj(); komunikat('Kopia wczytana.'); }
      } catch { komunikat('To nie jest plik z kopią postępu.'); }
    };
    $('#zeruj').onclick = async () => { if (await zapytaj('Usunąć cały postęp?', 'Znikną wyniki, przerobione lekcje i powtórki. Tego nie można cofnąć.', 'Usuń postęp')) { stan = { ...PUSTY(), motyw: stan.motyw }; zapisz(); rysuj(); } };
  }
  function oEgzaminie(id) {
    const a = I.analiza.find((x) => x.id === id) ?? I.analiza[0];
    main.innerHTML = `<h1>O egzaminie</h1>${zakladki('o-egzaminie', Z_EGZ)}<dl class="liczby"><div><dt>Pytania</dt><dd>${E.liczbaPytan}</dd></div><div><dt>Czas</dt><dd>${E.czasMin / 60} godz.</dd></div><div><dt>Próg</dt><dd>${E.prog} z ${E.liczbaPytan * E.punktyDobra} pkt</dd></div><div><dt>Punkty</dt><dd>+${E.punktyDobra} / ${String(E.punktyZla).replace('-', '−')} / 0</dd></div></dl>
      <p class="drobne">Zasady: ${esc(E.zrodloZasad)}.</p>
      ${a ? '' : `<section class="tekst"><h2>Kiedy strzelać</h2><p>Każda odpowiedź ma średni wynik zależny od tego, ile wariantów wykluczysz:</p><div class="tabela"><table><tr><th>Wykluczone odpowiedzi</th><th>Średni wynik strzału</th></tr><tr><td>żadna</td><td>−0,25 pkt</td></tr><tr><td>jedna</td><td>0 pkt</td></tr><tr><td>dwie</td><td>+0,5 pkt</td></tr></table></div><p>Bez wykluczenia choćby jednej odpowiedzi lepiej zostawić pytanie puste.</p></section>`}
      ${I.analiza.length > 1 ? `<ul class="wiersze rozdzialy">${I.analiza.map((x) => `<li><a href="#/o-egzaminie/${x.id}"${x === a ? ' aria-current="page"' : ''}>${esc(x.tytul)}</a></li>`).join('')}</ul>` : ''}
      ${a ? `<article class="tekst" id="rozdz"><h2>${esc(a.tytul)}</h2>${a.html}</article>` : ''}`;
    const art = $('#rozdz'); const nag = art ? [...art.querySelectorAll('h2,h3')].slice(1) : [];
    if (nag.length > 3) { nag.forEach((x, i) => { x.id ||= `r${i}`; }); $('h2', art).insertAdjacentHTML('afterend', `<details class="spis"><summary>Spis treści</summary><ol>${nag.map((x) => `<li><button class="lacze" data-skok="${x.id}">${esc(x.textContent.replace(/^\d+\.\s*/, ''))}</button></li>`).join('')}</ol></details>`); }
    if (id && art) skok('rozdz');
  }

  /* ---------- Szukanie ---------- */
  let indeks = null;
  async function szukaj(z) {
    const pole = `<form id="szukajka" role="search"><label class="ukryte" for="q">Szukaj</label><input id="q" type="search" placeholder="Na przykład: duration, wezwanie" autocomplete="off" value="${esc(z)}"><button class="glowny">Szukaj</button></form>`;
    const podepnij = () => { $('#szukajka').onsubmit = (e) => { e.preventDefault(); const v = $('#q').value.trim(); if (v) location.hash = `#/szukaj/${encodeURIComponent(v)}`; }; };
    if (!z) { main.innerHTML = `<h1>Szukaj</h1>${pole}`; podepnij(); $('#q').focus(); return; }
    const S = await skrypt('szukaj');
    indeks ??= { s: S.map((x) => [x, L.norm(`${x.t} ${LEK.get(x.l).tytul}`), L.norm(x.x)]), q: D.pytania.map((q) => [q, L.norm(q.temat), L.norm(`${q.x} ${q.wyj.replace(/<[^>]+>/g, ' ')}`)]) };
    const rd = L.rdzenie(z); const naj = (t) => (rd.length ? t.map(([x, a, b]) => [L.trafnosc(rd, a, b), x]).filter(([p]) => p).sort((a, b) => b[0] - a[0]).map(([, x]) => x) : []);
    const les = naj(indeks.s); const wolne = new Set(dostepne()); const pyt = naj(indeks.q).filter((q) => wolne.has(q));
    const urywek = (x) => { const n = L.norm(x); const i = Math.max(0, Math.min(...rd.map((r) => { const k = n.indexOf(r); return k < 0 ? 1e9 : k; }), n.length) - 60); return `${i ? '…' : ''}${esc(x.slice(i, i + 200))}${x.length > i + 200 ? '…' : ''}`; };
    main.innerHTML = `<h1>Wyniki dla „${esc(z)}”</h1>${pole}${!les.length && !pyt.length ? pusto('Nic nie znaleziono. Spróbuj krótszego hasła albo jednego słowa.') : ''}
      ${les.length ? `<section><h2>Lekcje <small>${les.length}</small></h2><ul class="trafienia">${les.slice(0, 30).map((x) => `<li><a href="#/kurs/${x.l}${x.s ? `/~${x.s}` : ''}">${esc(x.t)}</a><small>${esc(LEK.get(x.l).tytul)}</small><p>${urywek(x.x)}</p></li>`).join('')}</ul></section>` : ''}
      ${pyt.length ? `<section><h2>Pytania <small>${pyt.length}</small></h2><ul class="wiersze">${pyt.slice(0, 30).map((q) => `<li><button class="lacze" data-pyt="${esc(q.id)}">${esc(q.x.slice(0, 140))}</button></li>`).join('')}</ul></section>` : ''}`;
    podepnij();
  }
  const brak = () => { main.innerHTML = '<h1>Nie ma takiej strony</h1><p><a class="przycisk" href="#/">Wróć na start</a></p>'; };

  /* ---------- Wspólne kliknięcia i klawiatura ---------- */
  main.addEventListener('click', (e) => {
    // Odnośnik do ekranu, na którym już jesteśmy (na przykład z sesji fiszek otwartej w lekcji), rysuje go od nowa.
    const od = e.target.closest('a[href^="#/"]'); if (od && od.getAttribute('href') === location.hash) { e.preventDefault(); rysuj().then(() => scrollTo(0, 0)); return; }
    const b = e.target.closest('button'); if (!b) return; const x = b.dataset;
    if (x.skok) skok(x.skok);
    if ('spis' in x) { $('#spis').open = true; skok('spis'); }
    if ('dzis' in x) zacznijDzis(Math.max(5, stan.cel - (stan.dni[dzis()] || 0)));
    if ('wiecej' in x) zacznijDzis(10);
    if ('quiz' in x) zacznij(L.losujEgzamin(dostepne().filter((q) => !q.poza), 10, E.rozklad ?? {}).map((q) => q.id), 'Szybki quiz');
    if ('pf' in x) prawdaFalsz();
    if ('haczyk' in x) zacznij(L.tasuj(zHaczykiem()).sort((a, b) => (stan.odp[a.id]?.n || 0) - (stan.odp[b.id]?.n || 0)).slice(0, 20).map((q) => q.id), 'Pytania z haczykiem');
    if ('typy' in x) zacznij(zestawTypow(), 'Najczęstsze typy pytań');
    if (x.pyt) zacznij([x.pyt], 'Pojedyncze pytanie', { raz: true });
    if (x.lekcja) { const l = LEK.get(x.lekcja); zacznij(L.tasuj(dostepne().filter((q) => q.lekcja === x.lekcja && !q.stare)).sort((a, c) => (stan.odp[a.id]?.n || 0) - (stan.odp[c.id]?.n || 0)).slice(0, 20).map((q) => q.id), l.tytul); }
    if (x.tren) zacznij(L.tasuj(dostepne().filter((q) => q.dzial === x.tren && (x.temat == null || q.temat === x.temat) && !q.stare)).slice(0, 20).map((q) => q.id), x.temat || nazwaDz(x.tren));
  });
  addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || okno.open || /^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement?.tagName)) return;
    const k = e.key.toUpperCase(); const oc = main.querySelectorAll('[data-oc],[data-pew]');
    if (/^[1-3]$/.test(k) && oc.length) { e.preventDefault(); oc[k - 1].click(); return; }
    const o = main.querySelector(`.pytanie + .odpowiedzi .odp[data-odp="${/^[1-6]$/.test(k) ? 'ABCDEF'[k - 1] : k}"]:not([disabled])`);
    if (/^[A-F1-6]$/.test(k) && o) { e.preventDefault(); o.click(); }
    if (stan.egz && $('#zegar') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); $(e.key === 'ArrowRight' ? '#nas' : '#pop').click(); }
  });

  /* ---------- Adresy ---------- */
  async function rysuj() {
    const nr = ++numer; clearInterval(zegar);
    const cz = location.hash.replace(/^#\/?/, '').split('/').map((x) => { try { return decodeURIComponent(x); } catch { return x; } }); const [w, a, b, c] = cz;
    rysujNav(w); skupienie(false); document.body.classList.toggle('testowe', I.testowe);
    try {
      if (!w) start(); else if (w === 'kurs' && b) await lekcja(`${a}/${b}`, c?.startsWith('~') ? c.slice(1) : null); else if (w === 'kurs') kurs(a);
      else if (w === 'kompendium') await kompendium(a); else if (w === 'wzory') await wzory(a); else if (w === 'cwicz') cwicz(); else if (w === 'prawda-falsz') prawdaFalsz(); else if (w === 'fiszki') fiszki(a, b); else if (w === 'trening') trening(); else if (w === 'zadania') trening('obliczenia');
      else if (w === 'sesja') sesja(); else if (w === 'powtorka') powtorka(); else if (w === 'egzamin') egzamin(a, b); else if (w === 'plan') plan(); else if (w === 'postep') postep();
      else if (w === 'o-egzaminie') oEgzaminie(a); else if (w === 'szukaj') await szukaj(a ?? ''); else brak();
    } catch (e) { if (e === STARY) return; console.error(e); main.innerHTML = `<h1>Coś poszło nie tak</h1><p>${esc(e.message)}. Odśwież stronę.</p>`; }
    if (nr !== numer) return;
    document.title = `${$('h1', main)?.textContent ?? ''} · ${I.konf.nazwa}`;
  }
  addEventListener('hashchange', async () => { if (location.hash === '#tresc') return; await rysuj(); if (!location.hash.includes('/~')) { scrollTo(0, 0); if (!main.contains(document.activeElement)) main.focus({ preventScroll: true }); } });
  rysuj();
})();

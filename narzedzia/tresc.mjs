// Czyta lekcje (.md) i pytania (.json) i zamienia je na dane dla strony.
import fs from 'node:fs';
import path from 'node:path';
import MarkdownIt from 'markdown-it';
import katex from 'katex';
import { load as yaml } from 'js-yaml';

export const slug = (s) => String(s ?? '').toLowerCase().replace(/ł/g, 'l').normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const ESENCJA = /^(do zapamietania|najwazniejsze|w skrocie|podsumowanie|esencja)/;
const PULAPKI = /^(typowe bledy|pulapki|typowe pulapki|najczestsze bledy|uwaga na)/;
const PRZYKLAD = /(przyklad|rozwiazani|zadani|cwiczeni|obliczeni[ae] krok)/;
const naglowek = (s) => slug(s).replace(/-/g, ' ').replace(/^[\d ]+/, '');

export function pliki(kat, rozsz) {
  if (!fs.existsSync(kat)) return [];
  return fs.readdirSync(kat, { recursive: true }).map(String)
    .filter((f) => f.endsWith(rozsz) && !path.basename(f).startsWith('_'))
    .map((f) => f.replaceAll('\\', '/')).sort((a, b) => a.localeCompare(b, 'pl', { numeric: true }));
}

export function nowyRenderer(uwagi) {
  const md = new MarkdownIt({ html: false, linkify: true, breaks: false, typographer: false });
  md.linkify.set({ fuzzyLink: false, fuzzyEmail: false });
  const tex = (src, blok, env) => {
    try {
      return katex.renderToString(src, { displayMode: blok, throwOnError: true, strict: false });
    } catch (e) {
      uwagi.push(`${env.plik}: błędny wzór LaTeX: ${src.slice(0, 80)} (${e.message.slice(0, 120)})`);
      return `<code class="zly-wzor">${esc(src)}</code>`;
    }
  };
  // $...$ według zasad Pandoc: kwoty w rodzaju "$5 i $6" nie są wzorem.
  md.inline.ruler.after('escape', 'wzor', (st, cicho) => {
    const s = st.src; const p = st.pos;
    if (s[p] !== '$') return false;
    const blok = s[p + 1] === '$'; const d = blok ? 2 : 1;
    if (!blok && /\s/.test(s[p + 1] ?? ' ')) return false;
    let k = p + d;
    for (;;) {
      k = s.indexOf('$', k);
      if (k < 0) return false;
      if (s[k - 1] === '\\') { k++; continue; }
      if (blok) { if (s[k + 1] !== '$') { k++; continue; } break; }
      // Spacja przed końcowym $ przechodzi tylko wtedy, gdy w środku jest polecenie LaTeX.
      if ((/\s/.test(s[k - 1]) && !/\\[a-z]/.test(s.slice(p + d, k))) || /\d/.test(s[k + 1] ?? '')) return false;
      break;
    }
    if (k === p + d) return false;
    if (!cicho) { const t = st.push('wzor', 'math', 0); t.content = s.slice(p + d, k).trim(); t.meta = { blok }; }
    st.pos = k + d;
    return true;
  });
  md.block.ruler.after('blockquote', 'wzor_blok', (st, start, koniec, cicho) => {
    const linia = (n) => st.src.slice(st.bMarks[n] + st.tShift[n], st.eMarks[n]);
    if (st.sCount[start] - st.blkIndent >= 4 || !linia(start).startsWith('$$')) return false;
    const wiersze = []; let n = start; let l = linia(n).slice(2); let ok = false;
    for (;;) {
      const i = l.indexOf('$$');
      if (i >= 0) { if (l.slice(i + 2).trim().replace(/^[.,;]$/, '')) return false; wiersze.push(l.slice(0, i)); ok = true; break; }
      wiersze.push(l); n++;
      if (n >= koniec) break;
      l = linia(n);
    }
    if (!ok) return false;
    if (cicho) return true;
    const t = st.push('wzor_blok', 'math', 0);
    t.block = true; t.content = wiersze.join('\n').trim(); t.map = [start, n + 1];
    st.line = n + 1;
    return true;
  }, { alt: ['paragraph', 'reference', 'blockquote', 'list'] });
  md.renderer.rules.wzor = (t, i, o, env) => tex(t[i].content, t[i].meta.blok, env);
  md.renderer.rules.wzor_blok = (t, i, o, env) => `<div class="wzor">${tex(t[i].content, true, env)}</div>\n`;
  md.renderer.rules.table_open = () => '<div class="tabela" tabindex="0"><table>\n';
  md.renderer.rules.table_close = () => '</table></div>\n';
  const tekst = md.renderer.rules.text;
  md.renderer.rules.text = (...a) => tekst(...a).replace(/&lt;br ?\/?&gt;/g, '<br>').replace(/&lt;(\/?su[bp])&gt;/g, '<$1>');
  md.renderer.rules.link_open = (t, i, o, env, self) => {
    const h = t[i].attrGet('href') ?? '';
    if (/^https?:/.test(h)) { t[i].attrSet('target', '_blank'); t[i].attrSet('rel', 'noopener'); }
    else if (/\.md(#.*)?$/.test(h)) {
      const cel = path.posix.join(path.posix.dirname(env.plik), decodeURI(h).replace(/#.*$/, '')).replace(/^.*?tresci\//, '');
      const [kat, ...r] = cel.split('/');
      t[i].attrSet('href', `#/kurs/${slug(kat)}/${slug(r.join('-').replace(/\.md$/, ''))}`);
    }
    return self.renderToken(t, i, o);
  };
  return md;
}

// Wzór LaTeX zapisany zwykłym tekstem, do wyników szukania i krótkich podglądów.
const ZNAKI = { cdot: '·', times: '×', Delta: 'Δ', sigma: 'σ', beta: 'β', alpha: 'α', rho: 'ρ', lambda: 'λ', mu: 'μ', pi: 'π', sum: 'Σ', approx: '≈', leq: '≤', le: '≤', geq: '≥', ge: '≥', neq: '≠', infty: '∞', sqrt: '√', dots: '…', ldots: '…', cdots: '…', pm: '±', to: '→', rightarrow: '→', Rightarrow: '⇒', quad: ' ', qquad: ' ' };
export function wzorTekstem(t) {
  let s = t; let p;
  do { p = s; s = s.replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, (_, a, b) => { const n = (x) => (/[\s+−\-·*/]/.test(x.trim()) ? `(${x.trim()})` : x.trim()); return `${n(a)}/${n(b)}`; }).replace(/\\(?:text|mathrm|mathbf|operatorname|bar|hat|overline)\s*\{([^{}]*)\}/g, '$1').replace(/([_^])\{([^{}]*)\}/g, '$1$2'); } while (s !== p);
  return s.replace(/\\([a-zA-Z]+)/g, (_, k) => ZNAKI[k] ?? (/^(left|right|big|Big|bigl|bigr|displaystyle)$/.test(k) ? '' : k)).replace(/\\[,;:! ]/g, ' ').replace(/\\([%$&#_])/g, '$1').replace(/[{}\\]/g, '').replace(/\s+/g, ' ').trim();
}
const czysty = (tokeny) => tokeny.map((t) => {
  if (t.type === 'inline') return t.children.map((c) => (c.type === 'softbreak' ? ' ' : /\\[a-zA-Z,%;]|[_^]\{/.test(c.content) && c.type !== 'text' ? wzorTekstem(c.content) : c.content)).join('') + ' ';
  return t.type === 'fence' || t.type === 'code_block' ? t.content + ' ' : '';
}).join('').replace(/\s+/g, ' ').trim();

// Kawałek gotowego HTML między tokenami markdown.
const wstaw = (content) => ({ type: 'html_block', content, level: 0, map: null, children: null });
/* "**Zadanie N.** treść", a po niej rozwiązanie: rozwiązanie chowa się pod "Pokaż rozwiązanie". */
export function schowajRozwiazania(tok) {
  const w = []; let otwarte = false; let zad = false;
  const zamknij = () => { if (otwarte) w.push(wstaw('</div></details>\n')); otwarte = false; };
  for (let i = 0; i < tok.length; i++) {
    const t = tok[i];
    if (t.type === 'paragraph_open' && t.level === 0 && /^\*\*Zadanie\s/.test(tok[i + 1].content)) { zamknij(); w.push(t, tok[i + 1], tok[i + 2]); i += 2; zad = true; continue; }
    if (zad && !otwarte) { w.push(wstaw('<details class="zwin rozw"><summary>Pokaż rozwiązanie</summary><div>\n')); otwarte = true; }
    w.push(t);
  }
  zamknij(); return w;
}
function rozdzielNaglowek(tekst) {
  const m = /^\uFEFF?---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(tekst);
  if (!m) return [{}, tekst.replace(/^\uFEFF/, '')];
  return [yaml(m[1]) ?? {}, tekst.slice(m[0].length)];
}

const jakTekst = (v) => {
  if (v == null) return '';
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  if (typeof v === 'object') return Object.values(v).map(jakTekst).join(', ');
  return String(v);
};

export function wczytaj(katalog, konf) {
  const uwagi = [];
  const md = nowyRenderer(uwagi);
  const dzialy = new Map(); const aliasy = new Map();
  const dzial = (klucz, nazwa) => {
    if (!dzialy.has(klucz)) {
      dzialy.set(klucz, { id: klucz, nazwa: null, lekcje: [] });
      aliasy.set(klucz, klucz);
    }
    const d = dzialy.get(klucz);
    if (nazwa) { d.nazwa ??= nazwa; aliasy.set(slug(nazwa), klucz); }
    return d;
  };
  const lekcje = []; const wzory = []; const szukaj = [];
  // analiza/dzialy.json (jeśli jest) ustala nazwy, kolejność działów i tematów.
  let wykaz = [];
  try {
    const f = path.join(katalog, 'analiza/dzialy.json');
    if (fs.existsSync(f)) wykaz = [].concat(JSON.parse(fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '')));
  } catch (e) { uwagi.push(`analiza/dzialy.json: pominięto (${e.message})`); }
  for (const w of wykaz) if (w?.slug) dzial(slug(w.slug), jakTekst(w.dzial) || null);

  for (const f of pliki(path.join(katalog, 'tresci'), '.md')) {
    const plik = `tresci/${f}`;
    let meta; let cialo;
    try { [meta, cialo] = rozdzielNaglowek(fs.readFileSync(path.join(katalog, plik), 'utf8')); }
    catch (e) { uwagi.push(`${plik}: pominięto, błędny nagłówek YAML (${e.message.split('\n')[0]})`); continue; }
    const cz = f.split('/');
    const kat = cz.length > 1 ? cz[0] : (meta.dzial ?? 'inne');
    const d = dzial(slug(kat), jakTekst(meta.dzial) || null);
    const reszta = cz.length > 1 ? cz.slice(1).join('-') : f;
    const env = { plik };
    let tok = md.parse(cialo, env);
    let tytul = jakTekst(meta.tytul);
    if (tok[0]?.type === 'heading_open' && tok[0].tag === 'h1') { tytul ||= czysty([tok[1]]); tok = tok.slice(3); }
    tytul ||= reszta.replace(/\.md$/, '');
    const l = {
      id: `${d.id}/${slug(reszta.replace(/\.md$/, ''))}`, dzial: d.id, tytul,
      temat: jakTekst(meta.temat) || tytul, stan: jakTekst(meta.stan_prawny),
      zrodla: [].concat(meta.zrodla ?? []).map((z) => md.renderInline(jakTekst(z), env)), spis: [],
    };
    // Podział na sekcje: do wyszukiwarki, kompendium i strony wzorów.
    const uzyte = new Set(); const sekcje = [{ tytul, id: '', poz: 1, tok: [] }];
    for (let i = 0; i < tok.length; i++) {
      const t = tok[i];
      if (t.type === 'heading_open' && t.level === 0) {
        const nazwa = czysty([tok[i + 1]]);
        let id = slug(nazwa) || 'sekcja'; for (let n = 2; uzyte.has(id); n++) id = `${slug(nazwa)}-${n}`;
        uzyte.add(id); t.attrSet('id', id);
        const poz = +t.tag[1];
        if (poz <= 2) l.spis.push({ id, tytul: nazwa });
        sekcje.push({ tytul: nazwa, id, poz, tok: [], nagl: tok.slice(i, i + 3) }); i += 2; continue;
      }
      sekcje.at(-1).tok.push(t);
    }
    const calosc = []; let otwarta = false; const zwin = (s, id) => `<details class="zwin"${id ? ` id="${s.id}"` : ''}><summary>${esc(s.tytul.replace(/^(Pomyłka|Błąd)\s+\d+[:.]\s*(.)/, (_, p, z) => z.toUpperCase()))}</summary><div>\n`;
    const kawalki = { esencja: [], pulapki: [] };
    let tryb = null; let wPrzykladzie = false;
    for (const s of sekcje) {
      const n = naglowek(s.tytul);
      if (s.poz <= 2 && s.id) {
        tryb = ESENCJA.test(n) ? 'esencja' : PULAPKI.test(n) ? 'pulapki' : null;
        wPrzykladzie = PRZYKLAD.test(n);
      }
      const blad = tryb === 'pulapki' && s.poz === 3;
      if (otwarta && s.poz <= 3) { calosc.push(wstaw('</div></details>\n')); otwarta = false; }
      if (blad) { calosc.push(wstaw(zwin(s, true))); otwarta = true; } else if (s.nagl) calosc.push(...s.nagl);
      calosc.push(...(wPrzykladzie ? schowajRozwiazania(s.tok) : s.tok));
      if (tryb) { const h = md.renderer.render(s.tok, md.options, env); kawalki[tryb].push(blad ? `${zwin(s)}${h}</div></details>` : (s.poz > 2 ? `<h4>${esc(s.tytul)}</h4>` : '') + h); }
      if (!wPrzykladzie && !(s.id && PRZYKLAD.test(n))) {
        for (const t of s.tok) if (t.type === 'wzor_blok') {
          wzory.push({ dzial: d.id, lekcja: l.id, sekcja: s.id, tytul: s.id ? s.tytul : tytul, html: katexBezBledu(md, t, env) });
        }
      }
      const tx = czysty(s.tok);
      if (tx || s.id) szukaj.push({ l: l.id, s: s.id, t: s.id ? s.tytul : tytul, x: tx });
    }
    l.esencja = kawalki.esencja.join(''); l.pulapki = kawalki.pulapki.join('');
    if (otwarta) calosc.push(wstaw('</div></details>\n'));
    l.html = md.renderer.render(calosc, md.options, env);
    l.min = Math.max(1, Math.round(cialo.split(/\s+/).length / 180));
    if (/<(?!br|\/?su[bp]|https?:)\/?[a-z][^>]*>/i.test(cialo.replace(/`[^`]*`|\$[^$]*\$/g, ''))) uwagi.push(`${plik}: surowy HTML zostanie pokazany jako zwykły tekst`);
    if (lekcje.some((x) => x.id === l.id)) { uwagi.push(`${plik}: pominięto, powtórzony adres lekcji ${l.id}`); continue; }
    lekcje.push(l); d.lekcje.push(l.id);
  }

  const pytania = []; const idy = new Set(); let odrzucone = 0;
  for (const f of pliki(path.join(katalog, 'pytania'), '.json')) {
    const plik = `pytania/${f}`; let lista;
    try { lista = JSON.parse(fs.readFileSync(path.join(katalog, plik), 'utf8').replace(/^\uFEFF/, '')); }
    catch (e) { uwagi.push(`${plik}: pominięto cały plik, błędny JSON (${e.message})`); continue; }
    if (!Array.isArray(lista)) lista = lista?.pytania ?? [];
    lista.forEach((q, i) => {
      const gdzie = `${plik} [${q?.id ?? `poz. ${i + 1}`}]`;
      const odp = Object.entries(q?.odpowiedzi ?? {}).filter(([, v]) => v != null && String(v) !== '');
      const popr = String(q?.poprawna ?? '').trim().toUpperCase();
      const brak = !q?.id ? 'brak id' : idy.has(String(q.id)) ? 'powtórzone id' : !q.tresc ? 'brak treści'
        : odp.length < 2 ? 'za mało odpowiedzi' : !odp.some(([k]) => k === popr) ? `poprawna="${q.poprawna}" nie pasuje do odpowiedzi` : null;
      if (brak) { odrzucone++; uwagi.push(`${gdzie}: pominięto pytanie, ${brak}`); return; }
      idy.add(String(q.id));
      const env = { plik: gdzie };
      const sd = slug(q.dzial) || 'inne';
      const klucz = aliasy.get(sd) ?? dzial(sd, q.dzial ? String(q.dzial) : 'Inne').id;
      const zr = String(q.zrodlo ?? 'autorskie');
      const oficjalne = /^\s*(oficjalne|knf|uknf|komisj|kpwig)/i.test(zr);
      const st = slug(q.temat);
      const lek = lekcje.find((l) => l.dzial === klucz && st && [slug(l.temat), slug(l.tytul), l.id.split('/')[1], l.id.split('/')[1].replace(/^\d+-/, '')].includes(st));
      pytania.push({
        id: String(q.id), dzial: klucz, temat: String(q.temat ?? ''), lekcja: lek?.id ?? null,
        typ: /^oblicz/i.test(q.typ ?? '') ? 'obliczenia' : 'teoria',
        tresc: md.render(String(q.tresc), env),
        odp: Object.fromEntries(odp.map(([k, v]) => [k.toUpperCase(), md.renderInline(String(v), env)])),
        popr, wyj: md.render(String(q.wyjasnienie ?? ''), env), podst: md.renderInline(jakTekst(q.podstawa), env),
        uwaga: q.uwaga ? md.render(jakTekst(q.uwaga), env) : '',
        zrodlo: zr, oficjalne,
        zestaw: oficjalne ? zr.replace(/[\s,;(–-]*(pytanie|pyt\.?|zadanie|zad\.?|nr)\s*(nr)?\s*\.?\s*\d+.*$/i, '').trim() : null,
        poza: (konf.dzialyPozaEgzaminem ?? []).map(slug).includes(klucz), trud: Math.min(3, Math.max(1, Number(q.trudnosc) || 2)), stare: q.nieaktualne === true || q.nieaktualne === 'true',
        x: czysty(md.parse(String(q.tresc), env)),
      });
    });
  }

  // Fiszki: z plików fiszki/*.json oraz automatycznie ze wzorów z lekcji (jedna na sekcję).
  const fiszki = []; const idf = new Set();
  for (const f of pliki(path.join(katalog, 'fiszki'), '.json')) {
    const plik = `fiszki/${f}`; let lista;
    try { lista = JSON.parse(fs.readFileSync(path.join(katalog, plik), 'utf8').replace(/^\uFEFF/, '')); }
    catch (e) { uwagi.push(`${plik}: pominięto cały plik, błędny JSON (${e.message})`); continue; }
    [].concat(lista).forEach((k, i) => {
      const gdzie = `${plik} [${k?.id ?? `poz. ${i + 1}`}]`;
      const brak = !k?.id ? 'brak id' : idf.has(String(k.id)) ? 'powtórzone id' : !k.przod || !k.tyl ? 'brak przodu lub tyłu' : null;
      if (brak) { uwagi.push(`${gdzie}: pominięto fiszkę, ${brak}`); return; }
      idf.add(String(k.id)); const sd = slug(k.dzial) || 'inne';
      const klucz = aliasy.get(sd) ?? dzial(sd, jakTekst(k.dzial) || 'Inne').id; const env = { plik: gdzie };
      const lek = lekcje.find((l) => l.dzial === klucz && k.temat && slug(l.temat) === slug(k.temat));
      fiszki.push({ id: String(k.id), dzial: klucz, temat: jakTekst(k.temat), lekcja: lek?.id ?? null, przod: md.render(String(k.przod), env), tyl: md.render(String(k.tyl), env) });
    });
  }
  const zeWzoru = new Map();
  for (const w of wzory) {
    const id = `wzor:${w.lekcja}#${w.sekcja}`; const l = lekcje.find((x) => x.id === w.lekcja);
    if (!zeWzoru.has(id)) zeWzoru.set(id, { id, dzial: w.dzial, temat: l.temat, lekcja: l.id, wzor: true, przod: `<p>Podaj wzór: <strong>${esc(w.tytul)}</strong></p>${w.tytul === l.tytul ? '' : `<p>${esc(l.tytul)}</p>`}`, tyl: '' });
    zeWzoru.get(id).tyl += w.html;
  }
  fiszki.push(...zeWzoru.values());

  const analiza = pliki(path.join(katalog, 'analiza'), '.md').filter((f) => !(konf.analizaUkryta ?? []).includes(f.replace(/\.md$/, '')))
    .sort((a, b) => (b === 'zakres.md') - (a === 'zakres.md') || a.localeCompare(b, 'pl')).map((f) => {
      const plik = `analiza/${f}`; let meta = {}; let cialo;
      const surowy = fs.readFileSync(path.join(katalog, plik), 'utf8');
      try { [meta, cialo] = rozdzielNaglowek(surowy); } catch { cialo = surowy; }
      let tok = md.parse(cialo, { plik }); let tytul = jakTekst(meta.tytul);
      if (tok[0]?.type === 'heading_open' && tok[0].tag === 'h1') { tytul ||= czysty([tok[1]]); tok = tok.slice(3); }
      return { id: slug(f.replace(/\.md$/, '')), tytul: tytul || f, html: md.renderer.render(tok, md.options, { plik }) };
    });

  // Typy pytań, które wracają w kolejnych egzaminach: lista list id, od najczęstszych.
  let typy = [];
  const plikTypow = path.join(katalog, 'analiza/czestotliwosc.json');
  if (fs.existsSync(plikTypow)) {
    try {
      const znane = new Set(pytania.map((q) => q.id));
      typy = (JSON.parse(fs.readFileSync(plikTypow, 'utf8')).typy_powracajace ?? []).filter((t) => t.egzaminow >= (konf.typyMinEgzaminow ?? 5))
        .map((t) => t.pytania.map(String).filter((id) => znane.has(id))).filter((t) => t.length);
    } catch (e) { uwagi.push(`analiza/czestotliwosc.json: pominięto (${e.message})`); }
  }

  const kol = konf.kolejnoscDzialow?.length ? konf.kolejnoscDzialow.map(slug) : wykaz.map((w) => slug(w.slug));
  const lista = [...dzialy.values()].filter((d) => d.lekcje.length || pytania.some((q) => q.dzial === d.id) || fiszki.some((k) => k.dzial === d.id)).map((d) => ({
    ...d, poza: (konf.dzialyPozaEgzaminem ?? []).map(slug).includes(d.id), tematy: (wykaz.find((w) => slug(w.slug) === d.id)?.tematy ?? []).map((t) => jakTekst(t.temat ?? t)), nazwa: konf.nazwyDzialow?.[d.id] ?? ladna(d.nazwa ?? d.id),
  })).sort((a, b) => {
    const x = kol.indexOf(a.id); const y = kol.indexOf(b.id);
    return a.poza - b.poza || (x < 0 ? 999 : x) - (y < 0 ? 999 : y) || !a.lekcje.length - !b.lekcje.length || a.id.localeCompare(b.id, 'pl', { numeric: true });
  });
  const kolejnosc = new Map(lista.map((d, i) => [d.id, i]));
  lekcje.sort((a, b) => kolejnosc.get(a.dzial) - kolejnosc.get(b.dzial));
  wzory.sort((a, b) => kolejnosc.get(a.dzial) - kolejnosc.get(b.dzial));
  fiszki.sort((a, b) => kolejnosc.get(a.dzial) - kolejnosc.get(b.dzial));
  return { dzialy: lista, lekcje, pytania, wzory, szukaj, analiza, fiszki, typy, uwagi, odrzucone };
}

const katexBezBledu = (md, t, env) => md.renderer.rules.wzor_blok([t], 0, md.options, env);
// "prawo-rynku" -> "Prawo rynku"; pełne nazwy zostają bez zmian.
const ladna = (n) => {
  const s = /\s/.test(n) ? n : n.replace(/^\d+[-_]/, '').replace(/[-_]/g, ' ');
  return s.charAt(0).toUpperCase() + s.slice(1);
};

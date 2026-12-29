const $ = id => document.getElementById(id);
const el = (tag, cls, tekst) => { const e = document.createElement(tag); if (cls) e.className = cls; if (tekst !== undefined) e.textContent = tekst; return e; };
const ma = (tekst, q) => (tekst || '').toLocaleLowerCase('pl').includes(q);
let wybrany = WYKAZ.regiony[0].nazwa;

function odmiana(n, jedna, kilka, wiele) {
  if (n === 1) return `${n} ${jedna}`;
  const j = n % 10, d = n % 100;
  return `${n} ${j >= 2 && j <= 4 && (d < 12 || d > 14) ? kilka : wiele}`;
}

function pola(lista) {
  const dl = el('dl', 'pola');
  lista.filter(p => p[1]).forEach(([n, w]) => dl.append(el('dt', '', n), el('dd', '', w)));
  return dl;
}

function nazwy(lista, q) {
  const ul = el('ul', 'gminy');
  lista.forEach(g => {
    const li = el('li', q && ma(g.nazwa, q) ? 'trafienie' : '', g.nazwa);
    if (g.miejska) li.append(el('span', 'miejska', 'miejska'));
    ul.append(li);
  });
  return ul;
}

function karta(tytul, etykieta, zawartosc) {
  const a = el('article', 'karta'), h = el('header');
  h.append(el('h3', '', tytul), el('span', 'etykieta', etykieta));
  a.append(h, ...zawartosc);
  return a;
}

function kartyRegionu(r, q) {
  const wynik = [];
  (r.miasta || []).forEach(m => {
    if (q && !ma(m.nazwa, q) && !ma(m.kraina, q) && !ma(m.tytul, q)) return;
    wynik.push(karta(m.nazwa, 'miasto szlacheckie', [pola([['Kraina', m.kraina], ['Urząd burgrabiego miejskiego', m.tytul], ['Podstawa prawna', `${m.podstawa} ustawy`]])]));
  });
  (r.prowincje || []).forEach(p => {
    const calosc = !q || [p.nazwa, p.kraina, p.siedziba, p.tytul].some(t => ma(t, q));
    if (!calosc && !p.gminy.some(g => ma(g.nazwa, q))) return;
    wynik.push(karta(p.nazwa, odmiana(p.gminy.length, 'gmina', 'gminy', 'gmin'), [
      pola([['Kraina', p.kraina], ['Siedziba organów', p.siedziba], ['Urząd burgrabiego', p.tytul || 'bez powiązanego tytułu szlacheckiego'], ['Podstawa prawna', `${p.podstawa} ustawy`]]),
      nazwy(p.gminy, q)
    ]));
  });
  if (r.dzielnice && (!q || ma(r.nazwa, q) || r.dzielnice.some(d => ma(d, q)))) {
    wynik.push(karta('Dzielnice Domeny', odmiana(r.dzielnice.length, 'dzielnica', 'dzielnice', 'dzielnic'), [
      pola([['Kraina', 'Ziemia Tarkwinogrodzka'], ['Status', 'Domena nie dzieli się na prowincje i gminy'], ['Podział obowiązuje', 'od 03.01.2027 r.'], ['Podstawa prawna', 'art. 28 ustawy o ustroju Domeny Krulewskiej (Kr. Dz. U. z 2027 r. poz. 2)']]),
      nazwy(r.dzielnice.map(nazwa => ({ nazwa })), q)
    ]));
  }
  return wynik;
}

function naglowek(r) {
  const h = el('div', 'region'), i = el('img');
  i.src = `../KRA/${r.herb}.png`; i.alt = `Herb: ${r.nazwa}`;
  const t = el('div');
  t.append(el('h2', '', r.nazwa));
  t.append(el('p', '', r.dzielnice ? 'Region stołeczny Korony' : [odmiana(r.prowincje.length, 'prowincja ziemska', 'prowincje ziemskie', 'prowincji ziemskich'), r.miasta.length && odmiana(r.miasta.length, 'miasto szlacheckie', 'miasta szlacheckie', 'miast szlacheckich'), odmiana(r.prowincje.reduce((s, p) => s + p.gminy.length, 0), 'gmina', 'gminy', 'gmin')].filter(Boolean).join(', ')));
  h.append(i, t);
  return h;
}

function historia() {
  const o = el('ol', 'historia');
  WYKAZ.historia.forEach(z => { const li = el('li'); li.append(el('strong', '', `${z.data} r.`), el('p', '', z.opis), el('p', 'podstawa', `Podstawa prawna: ${z.podstawa}`)); o.append(li); });
  return o;
}

function pokaz() {
  const q = $('szukaj').value.trim().toLocaleLowerCase('pl'), t = $('tresc');
  t.replaceChildren();
  document.querySelectorAll('.tab-button').forEach(b => { const a = !q && b.dataset.nazwa === wybrany; b.classList.toggle('active', a); b.setAttribute('aria-pressed', a); });
  if (q) {
    WYKAZ.regiony.forEach(r => { const k = kartyRegionu(r, q); if (k.length) t.append(naglowek(r), ...k); });
    if (!t.children.length) t.append(el('p', 'pusto', 'Nie znaleziono takiej jednostki. Sprawdź pisownię albo wpisz krótszy fragment nazwy.'));
    return;
  }
  if (wybrany === 'historia') { t.append(historia()); return; }
  const r = WYKAZ.regiony.find(x => x.nazwa === wybrany);
  t.append(naglowek(r), ...kartyRegionu(r, ''));
}

$('stan').textContent = `Wykaz według stanu na ${WYKAZ.stan} r.`;
[...WYKAZ.regiony.map(r => [r.nazwa, r.nazwa.replace('Księstwo ', '')]), ['historia', 'Historia zmian']].forEach(([nazwa, tekst]) => {
  const b = el('button', 'tab-button', tekst);
  b.type = 'button'; b.dataset.nazwa = nazwa;
  b.addEventListener('click', () => { $('szukaj').value = ''; wybrany = nazwa; pokaz(); });
  $('zakladki').append(b);
});
$('szukaj').addEventListener('input', pokaz);
pokaz();

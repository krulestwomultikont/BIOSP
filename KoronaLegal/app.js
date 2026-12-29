'use strict';
(() => {
  const data = window.KORONA_DATA;
  const main = document.getElementById('main');
  if (!data) {
    main.innerHTML = '<div class="empty">Nie załadowano biblioteki. Uruchom <code>py tools/build.py</code> i odśwież stronę.</div>';
    return;
  }
  const acts = data.acts;
  const DWZZM_FILTER = '__publisher_dudwzzm__';
  const cases = data.cases || [];
  const allItems = [...acts, ...cases];
  const byId = new Map(allItems.map(a => [a.id, a]));
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = s => String(s).toLocaleLowerCase('pl').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l');
  const date = s => s ? s.slice(0, 10).split('-').reverse().join('.') : 'nieustalona';
  const link = (id, tab = 'text', unit = '', version = 'current') => `#act/${id}?tab=${tab}${unit ? '&unit=' + encodeURIComponent(unit) : ''}${version !== 'current' ? '&version='+encodeURIComponent(version) : ''}`;
  const statusClass = s => s === 'Obowiązujący' ? 'active' : s === 'Akt utracił moc' ? 'repealed' : s === 'Ogłoszony' ? 'pending' : '';
  const badge = a => a.kind === 'case'
    ? `<span class="badge final">Prawomocne</span>`
    : a.status === 'Znowelizowany' ? '' : `<span class="badge ${statusClass(a.status)}">${esc(a.status)}</span>`;
  const searchIndex = new Map(allItems.map(a => [a.id, norm([a.title,a.citation,a.signature,a.caseType,a.court,a.judges,a.thesis,a.legalPrinciple,a.sentence,...a.units.map(u => u.label + ' ' + u.text)].filter(Boolean).join(' '))]));
  const decisionKind = item => /^uchwała/i.test(item.caseType) ? 'Uchwała' : /^postanowienie/i.test(item.caseType) ? 'Postanowienie' : 'Wyrok';
  const panelState = {
    acts: {q:'',year:'',status:'',type:'',sort:'new',visible:5,expanded:false},
    cases: {q:'',year:'',status:'',caseKind:'',precedent:'',sort:'new',visible:5,expanded:false},
  };
  let searchTimer;
  let selectedVersion = 'current';

  function options(values, selected, all) {
    return `<option value="">${all}</option>` + values.map(v => `<option value="${esc(v)}" ${v === selected ? 'selected' : ''}>${esc(v)}</option>`).join('');
  }

  function snippet(item, query) {
    const needle = norm(query.trim().split(/\s+/)[0] || '');
    if (!needle) return '';
    const unit = item.units.find(u => norm(u.text).includes(needle));
    if (!unit) return '';
    const index = norm(unit.text).indexOf(needle);
    const start = Math.max(0, index - 65);
    const end = Math.min(unit.text.length, index + 180);
    const fragment = unit.text.slice(start, end);
    const offset = index - start;
    return `<p class="snippet">${esc(unit.label)} · ${start ? '…' : ''}${esc(fragment.slice(0, offset))}<mark>${esc(fragment.slice(offset, offset + needle.length))}</mark>${esc(fragment.slice(offset + needle.length))}${end < unit.text.length ? '…' : ''}</p>`;
  }

  function row(a, query = '') {
    const title = a.kind === 'case' ? `${a.caseType} · ${a.signature}` : a.title;
    const rowType = a.kind === 'case' ? a.court : a.type;
    const dateLabel = a.kind === 'case' ? 'Orzeczenie' : 'Publikacja';
    return `<a class="act-row" href="${link(a.id)}"><div class="row-top"><span class="citation">${esc(a.citation)}</span>${badge(a)}</div><h3>${esc(title)}</h3>${snippet(a, query)}<div class="row-bottom"><span>${esc(rowType)}</span><span>${dateLabel} ${date(a.date)}</span><span class="publisher-tags">${a.publications.map(p=>`<span class="publisher-tag">${esc(p.short)}</span>`).join('')}</span><span class="arrow" aria-hidden="true">›</span></div></a>`;
  }

  function library(active = 'acts') {
    const actTypes = [...new Set(acts.map(a => a.type).filter(t=>t!=='Akt prawa DWZZM'))].sort();
    const caseKinds = ['Uchwała','Wyrok','Postanowienie'];
    const actYears = [...new Set(acts.map(a => a.year))].sort().reverse();
    const caseYears = [...new Set(cases.map(c => c.year))].sort().reverse();
    const actFilter = panelState.acts;
    const caseFilter = panelState.cases;
      main.innerHTML = `<div class="shell"><section class="hero"><div><div class="eyebrow">AKTY Z KDU, DUDWZZM I ACTA PATRIARCHATUS · ORZECZENIA Z CROS I ZBIORU KORONALEGAL</div><h1>Prawo Koronne i Międzynarodowe.<br><em>Baza aktów i orzeczeń prawa koronnego i międzynarodowego</em></h1><p>Przeglądaj akty prawne oraz orzeczenia w osobnych zbiorach z niezależnymi filtrami.</p></div><div class="hero-note"><strong>${acts.length + cases.length}</strong><p>aktów i orzeczeń<br>w uporządkowanych zbiorach</p><span class="eyebrow"><span class="dot"></span>ZBIÓR 2021–2026</span></div></section><div class="quick-links"><span>SZYBKI DOSTĘP</span><a class="chip" href="${link('2025-26')}">Konstytucja Korony</a><a class="chip" href="${link('2026-15')}">Kodeks postępowania administracyjnego</a><a class="chip" href="${link('2026-30')}">Kodeks cywilny</a><a class="chip" href="${link('2026-28')}">Kodeks karny</a></div>
      <section class="library-panel" aria-labelledby="acts-heading"><div class="panel-heading"><div><div class="eyebrow">KDU, DUDWZZM I ACTA PATRIARCHATUS</div><h2 id="acts-heading">Akty prawne <span class="count" id="acts-count"></span></h2></div></div><form id="acts-search" role="search"><div class="search-wrap"><input id="acts-q" name="q" type="search" autocomplete="off" placeholder="Szukaj aktów po tytule…" aria-label="Szukaj aktów prawnych po tytule"><button class="primary" type="submit">Szukaj</button></div></form><div class="panel-grid"><aside class="filters" aria-label="Filtry aktów prawnych"><h3 class="filter-title">FILTRY AKTÓW</h3><div><label for="acts-type">Rodzaj aktu</label><select id="acts-type">${options(actTypes,actFilter.type,'Wszystkie rodzaje')}<option value="${DWZZM_FILTER}" ${actFilter.type===DWZZM_FILTER?'selected':''}>Akty prawa DWZZM</option></select></div><div><label for="acts-status">Status aktu</label><select id="acts-status">${options(['Obowiązujący','Ogłoszony','Akt utracił moc','Akt jednorazowy'],actFilter.status,'Wszystkie statusy')}</select></div><div><label for="acts-year">Rok publikacji</label><select id="acts-year">${options(actYears,actFilter.year,'Wszystkie lata')}</select></div><button class="reset" id="acts-reset" type="button">Wyczyść filtry aktów</button></aside><div><div id="acts-results" aria-live="polite"></div><div id="acts-pagination"></div></div></div></section>
      <section class="library-panel cases-panel" aria-labelledby="cases-heading"><div class="panel-heading"><div><div class="eyebrow">CROS · WTK I ZASADY PRAWNE · INNE ORZECZENIA W KORONALEGAL</div><h2 id="cases-heading">Orzeczenia <span class="count" id="cases-count"></span></h2></div></div><form id="cases-search" role="search"><div class="search-wrap"><input id="cases-q" name="q" type="search" autocomplete="off" placeholder="Szukaj sygnatury lub treści…" aria-label="Szukaj orzeczeń"><button class="primary" type="submit">Szukaj</button></div></form><div class="panel-grid"><aside class="filters" aria-label="Filtry orzeczeń"><h3 class="filter-title">FILTRY ORZECZEŃ</h3><div><label for="cases-kind">Rodzaj orzeczenia</label><select id="cases-kind">${options(caseKinds,caseFilter.caseKind,'Wszystkie rodzaje')}</select></div><div><label for="cases-precedent">Precedens / zasada prawna</label><select id="cases-precedent"><option value="" ${!caseFilter.precedent?'selected':''}>Wszystkie</option><option value="yes" ${caseFilter.precedent==='yes'?'selected':''}>Zawierają zasadę prawną</option><option value="no" ${caseFilter.precedent==='no'?'selected':''}>Pozostałe</option></select></div><div><label for="cases-year">Rok orzeczenia</label><select id="cases-year">${options(caseYears,caseFilter.year,'Wszystkie lata')}</select></div><button class="reset" id="cases-reset" type="button">Wyczyść filtry orzeczeń</button></aside><div><div id="cases-results" aria-live="polite"></div><div id="cases-pagination"></div></div></div></section><div class="side-note"><strong>Publikatory źródłowe</strong>KDU, DUDWZZM i CROS.<br><br><a href="#about">O serwisie</a></div></div>`;

    const tabs = document.createElement('nav');
    tabs.className = 'library-tabs';
    tabs.setAttribute('aria-label', 'Zbiory biblioteki');
    tabs.innerHTML = `<a href="#" ${active === 'acts' ? 'aria-current="page" class="selected"' : ''}>Akty prawne <span>${acts.length}</span></a><a href="#cases" ${active === 'cases' ? 'aria-current="page" class="selected"' : ''}>Orzeczenia <span>${cases.length}</span></a>`;
    tabs.querySelectorAll('a').forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      const target = a.getAttribute('href') === '#cases' ? 'cases' : 'acts';
      if (target === active) return;
      history.pushState(null, '', target === 'cases' ? '#cases' : location.pathname + location.search);
      document.title = target === 'cases' ? 'KoronaLegal — Orzeczenia' : 'KoronaLegal — Akty prawne';
      library(target);
    }));
    main.querySelector('.library-panel').before(tabs);
    main.querySelector('.library-panel').hidden = active !== 'acts';
    main.querySelector('.cases-panel').hidden = active !== 'cases';

    for (const [kind,state] of [['acts',actFilter],['cases',caseFilter]]) {
      const prefix = kind === 'acts' ? 'acts' : 'cases';
      document.getElementById(`${prefix}-q`).value = state.q;
      document.getElementById(`${prefix}-search`).addEventListener('submit',e=>{e.preventDefault();state.q=document.getElementById(`${prefix}-q`).value;state.visible=5;state.expanded=false;renderResults(kind)});
      document.getElementById(`${prefix}-q`).addEventListener('input',e=>{state.q=e.target.value;state.visible=5;state.expanded=false;clearTimeout(searchTimer);searchTimer=setTimeout(()=>renderResults(kind),130)});
      const controls = kind==='acts' ? ['type','status','year'] : ['kind','precedent','year'];
      for (const control of controls) document.getElementById(`${prefix}-${control}`).addEventListener('change',e=>{state[control==='kind'?'caseKind':control]=e.target.value;state.visible=5;state.expanded=false;renderResults(kind)});
      document.getElementById(`${prefix}-reset`).onclick=()=>{if(kind==='acts')panelState.acts={q:'',year:'',status:'',type:'',sort:'new',visible:5,expanded:false};else panelState.cases={q:'',year:'',status:'',caseKind:'',precedent:'',sort:'new',visible:5,expanded:false};library(active)};
      renderResults(kind);
    }
  }

  function renderResults(kind) {
    const isCases = kind === 'cases';
    const state = isCases ? panelState.cases : panelState.acts;
    const candidates = isCases ? cases : (state.type === DWZZM_FILTER ? acts.filter(a=>a.publications.some(p=>p.short==='DUDWZZM')) : state.type ? acts.filter(a=>a.type===state.type) : acts);
    const tokens = norm(state.q.trim()).split(/\s+/).filter(Boolean);
    const found = candidates.filter(a => (!state.year || a.year===state.year) && (!isCases && state.status ? a.status===state.status : true) && (!isCases || ((!state.caseKind || decisionKind(a)===state.caseKind) && (!state.precedent || (state.precedent==='yes')===Boolean(a.legalPrinciple)))) && tokens.every(t=>(isCases?searchIndex.get(a.id):norm(a.title)).includes(t)));
    found.sort((a,b)=>state.sort==='title'?a.title.localeCompare(b.title,'pl'):(state.sort==='old'?1:-1)*(a.date.localeCompare(b.date)||Number(a.year)-Number(b.year)||a.pos-b.pos));
    const prefix=isCases?'cases':'acts';
    document.getElementById(`${prefix}-count`).textContent=`(${found.length})`;
    const visible=state.expanded?found.length:Math.min(state.visible,found.length);
    document.getElementById(`${prefix}-results`).innerHTML=found.slice(0,visible).map(item=>row(item,state.q)).join('')||'<div class="empty">Brak wyników. Zmień lub wyczyść filtry tego zbioru.</div>';
    document.getElementById(`${prefix}-pagination`).innerHTML=found.length>5?`<div class="list-expand"><span>Wyświetlono ${visible} z ${found.length}</span><button class="secondary" id="${prefix}-expand">${state.expanded?'Zwiń listę':'Pokaż całą listę'}</button></div>`:'';
    const expandButton=document.getElementById(`${prefix}-expand`);
    if(expandButton)expandButton.onclick=()=>{state.expanded=!state.expanded;state.visible=5;renderResults(kind)};
  }

  function family(act) {
    // A law's version chain contains only amending publications that point out
    // from that law. Reverse links on a collective amendment enumerate affected
    // laws; traversing them would incorrectly make those laws versions of one
    // another (and of the amendment act).
    const amendments = act.relations
      .filter(r => r.kind === 'nowelizacja' && r.direction === 'out')
      .map(r => byId.get(r.target))
      .filter(a => a && !a.isAmendingAct);
    const unique = new Map([[act.id, act], ...amendments.map(a => [a.id, a])]);
    return [...unique.values()].sort((a,b) => a.date.localeCompare(b.date));
  }

  function versions(act) {
    const chain = [...act.archives.map(v => ({...v, publicationDate:v.date, label:v.label || `Tekst opublikowany ${date(v.date)}`})),
      ...family(act).filter(a => a.id !== act.id).map(a => ({id:a.id,publicationDate:a.date,label:`${a.citation} · ${date(a.date)}`,units:a.units,pdf:a.pdf})),
      ...(act.originalUnits ? [{id:'original',publicationDate:act.date,label:`Tekst pierwotny · ${act.citation} · ${date(act.date)}`,units:act.originalUnits,pdf:act.pdf}] : []),
      {id:'current',publicationDate:act.consolidatedAt || act.date,
       label:act.consolidatedAt ? `Tekst ujednolicony (opracowanie KoronaLegal) · stan na ${date(act.consolidatedAt)}` : `${act.citation} · ${date(act.date)}`,
       units:act.units,pdf:act.pdf,consolidated:Boolean(act.consolidatedAt)}];
    const unique = new Map();
    for (const version of chain) unique.set(version.id,version);
    return [...unique.values()].sort((a,b)=>a.publicationDate.localeCompare(b.publicationDate)||String(a.id).localeCompare(String(b.id)));
  }

  function courtCaseView(item) {
    document.title = `${item.caseType} · ${item.signature} — KoronaLegal`;
     main.innerHTML = `<div class="shell"><div class="breadcrumbs"><a href="#cases">Orzeczenia</a> <span aria-hidden="true"> / </span> ${esc(item.signature)}</div><header class="document-header"><div class="row-top"><span class="eyebrow">ORZECZENIE · ${esc(item.court)}</span>${badge(item)}</div><h1>${esc(item.caseType)} · ${esc(item.signature)}</h1><div class="metadata"><span>Sygnatura: <strong>${esc(item.signature)}</strong></span><span>Data: <strong>${date(item.date)}</strong></span></div></header>${item.crosEligible?`<div class="document-toolbar"><a class="secondary" href="${esc(item.pdf)}" target="_blank" rel="noopener">Otwórz orzeczenie w CROS ↗</a></div>`:''}<article class="text-paper case-paper"><div class="case-meta"><div><span>Sąd orzekający</span><strong>${esc(item.court)}</strong></div><div><span>Skład sądu</span><strong>${esc(item.judges)}</strong></div><div><span>Prawomocność</span><strong>${esc(item.status)}</strong></div></div>${item.thesis ? `<section class="legal-unit"><h3>Teza orzeczenia</h3><p>${esc(item.thesis)}</p></section>` : ''}${item.legalPrinciple ? `<section class="legal-unit"><h3>Zasada prawna</h3><p>${esc(item.legalPrinciple)}</p></section>` : ''}<section class="legal-unit"><h3>Sentencja orzeczenia</h3><p>${esc(item.sentence)}</p></section>${!item.crosEligible?'<p class="note">Orzeczenie udostępnione w zbiorze KoronaLegal; nie należy do zakresu publikacji CROS.</p>':''}${item.crosEligible?`<p class="note">Urzędowy wpis: <a href="${esc(item.pdf)}" target="_blank" rel="noopener">Centralne Repozytorium Orzeczeń Sądowych ↗</a></p>`:''}</article></div>`;
  }

  function documentView(act, params) {
    if (act.kind === 'case') return courtCaseView(act);
    const legacyTab = params.get('tab');
    const tab = ['text','versions','links','cases'].includes(legacyTab) ? legacyTab : legacyTab==='history' ? 'versions' : legacyTab==='compare' ? 'versions' : 'text';
    selectedVersion = params.get('version') || 'current';
    const readVersion = versions(act).find(v => v.id === selectedVersion) || versions(act)[0];
    document.title = `${act.title} — KoronaLegal`;
    main.innerHTML = `<div class="shell"><div class="breadcrumbs"><a href="#">Biblioteka</a> <span aria-hidden="true"> / </span> ${esc(act.citation)}</div><header class="document-header"><div class="row-top"><span class="eyebrow">${esc(act.type)} · ${esc(act.year)}</span>${badge(act)}</div><h1>${esc(act.title)}</h1><div class="metadata"><span>${esc(act.citation)}</span><span>Publikacja: <strong>${date(act.date)}</strong></span></div>${act.note ? `<div class="notice">${esc(act.note)}</div>` : ''}</header><div class="document-toolbar"><input type="search" id="within" placeholder="Znajdź w tekście aktu…" aria-label="Znajdź w wyświetlonym tekście">${act.publications.map(p=>`<a class="secondary source-link" href="${esc(p.pdf)}" target="_blank" rel="noopener">${esc(p.short)} · PDF ↗</a>`).join('')}<button class="secondary" id="print">Drukuj</button></div><div class="document-tabs" role="tablist" aria-label="Widok aktu">${[['text','Tekst aktu'],['versions','Wersje'],['links','Akty powiązane'],['cases','Orzecznictwo']].map(([t,label]) => `<button role="tab" aria-selected="${tab===t}" class="${tab===t ? 'selected' : ''}" data-tab="${t}">${label}</button>`).join('')}</div><div id="document-content" role="tabpanel"></div></div>`;
    document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => {
      const scrollY = window.scrollY;
      const contentHeight = document.getElementById('document-content').offsetHeight;
      history.pushState(null, '', link(act.id, b.dataset.tab));
      route();
      // Keep the previous height if the selected tab has less content, so the
      // browser can retain the reader's scroll position instead of clamping it.
      document.getElementById('document-content').style.minHeight = `${contentHeight}px`;
      window.scrollTo(0, scrollY);
    });
    if (tab === 'text' && readVersion.id !== 'current') {
      main.querySelectorAll('.source-link').forEach(a => {a.href=readVersion.pdf;a.textContent='PDF czytanej wersji ↗';});
    }
    document.getElementById('print').onclick = () => window.print();
    document.getElementById('within').disabled = tab !== 'text';
    if (tab === 'text') renderText(act, params);
    else if (tab === 'versions') renderVersions(act, params);
    else if (tab === 'links') renderLinks(act);
    else renderActCases(act);
  }

  function unitHTML(u, i, query = '') {
    let text = esc(u.text);
    if (query) {
      const index = norm(u.text).indexOf(norm(query));
      if (index >= 0) text = esc(u.text.slice(0,index)) + '<mark>' + esc(u.text.slice(index,index+query.length)) + '</mark>' + esc(u.text.slice(index+query.length));
    }
    return `<section class="legal-unit ${u.kind}" id="unit-${i}"><h3>${esc(u.label)}<a href="${link(currentAct.id,'text',String(i),selectedVersion)}" aria-label="Link do ${esc(u.label)}">§ ↗</a></h3><p>${text}</p></section>`;
  }
  let currentAct;

  function renderText(act, params) {
    currentAct = act;
    const content = document.getElementById('document-content');
    const allVersions = versions(act);
    if (!allVersions.some(v => v.id === selectedVersion)) selectedVersion = 'current';
    const v = allVersions.find(v => v.id === selectedVersion);
    const readingNotice = v.consolidated
      ? `<div class="notice">${esc(v.consolidationNotice || act.consolidationNotice)} Przy cytowaniu korzystaj z oryginalnego aktu w KDU; tekst ujednolicony nie jest urzędowo ogłoszonym tekstem jednolitym.</div>`
      : '<div class="notice">Przy cytowaniu i weryfikacji treści korzystaj z oryginalnego dokumentu w publikatorze.</div>';
    const endNote = v.consolidated
      ? `<p class="note">Koniec tekstu · opracowanie ujednolicone przez KoronaLegal. Podstawa zmian: ${esc(v.consolidationCitation || act.consolidationCitation)}.</p>`
      : `<p class="note">Koniec tekstu · <a href="${esc(v.pdf)}" target="_blank" rel="noopener">Sprawdź źródłowy PDF ↗</a></p>`;
    content.innerHTML = `${readingNotice}${allVersions.length > 1 ? `<label class="note" for="read-version">Czytana wersja <select id="read-version" class="secondary">${allVersions.map(x => `<option value="${esc(x.id)}" ${x.id===v.id?'selected':''}>${esc(x.label)}</option>`).join('')}</select></label>` : ''}${v.id !== 'current' && !v.consolidated ? '<div class="notice">Czytasz wersję wskazaną datą jej publikacji. Przy cytowaniu korzystaj z oryginalnego dokumentu w publikatorze.</div>' : ''}<div class="reading-layout"><aside class="toc" aria-label="Spis treści"><h2 class="filter-title">SPIS TREŚCI</h2>${v.units.map((u,i) => `<a href="#unit-${i}" data-scroll="${i}" class="${u.kind==='heading'?'chapter':''}">${esc(u.label)}</a>`).join('')}</aside><article class="text-paper" aria-label="Treść aktu"><div id="legal-text">${v.units.map((u,i) => unitHTML(u,i)).join('')}</div>${endNote}</article></div>`;
    const selector = document.getElementById('read-version');
    if (selector) selector.onchange = e => {location.hash = link(act.id,'text','',e.target.value);};
    content.querySelectorAll('[data-scroll]').forEach(a => a.onclick = e => {e.preventDefault(); document.getElementById('unit-'+a.dataset.scroll)?.scrollIntoView();});
    document.getElementById('within').oninput = e => {
      const q = e.target.value.trim();
      const visible = v.units.map((u,i) => ({u,i})).filter(({u}) => !q || norm(u.text + ' ' + u.label).includes(norm(q)));
      document.getElementById('legal-text').innerHTML = visible.map(({u,i}) => unitHTML(u,i,q)).join('') || '<p class="empty">Nie znaleziono frazy w tej wersji tekstu.</p>';
      trackReading(content);
    };
    trackReading(content);
    const target = params.get('unit');
    if (target !== null && /^\d+$/.test(target)) requestAnimationFrame(() => document.getElementById('unit-'+target)?.scrollIntoView());
  }

  // Podświetla w spisie treści jednostkę, którą czytelnik ma u góry ekranu.
  let readingObserver;
  function trackReading(content) {
    readingObserver?.disconnect();
    const toc = content.querySelector('.toc');
    readingObserver = new IntersectionObserver(entries => {
      const entry = entries.find(e => e.isIntersecting);
      if (!entry) return;
      const item = toc.querySelector(`[data-scroll="${entry.target.id.slice(5)}"]`);
      toc.querySelector('.current')?.classList.remove('current');
      if (!item) return;
      item.classList.add('current');
      const top = item.getBoundingClientRect().top - toc.getBoundingClientRect().top;
      if (top < 0 || top > toc.clientHeight - 30) toc.scrollTop += top - toc.clientHeight / 2;
    }, {rootMargin: '-110px 0px -75% 0px'});
    content.querySelectorAll('.legal-unit').forEach(unit => readingObserver.observe(unit));
  }

  function renderVersions(act, params) {
    const versionsList = versions(act);
    const requested = Number(params.get('compare'));
    const selected = Number.isInteger(requested) && requested > 0 && requested < versionsList.length ? requested : null;
    const rows = versionsList.map((v,i) => `<div class="timeline-item"><span class="eyebrow">${v.consolidated?'TEKST UJEDNOLICONY · STAN NA':'WERSJA · PUBLIKACJA'} ${date(v.publicationDate)}</span><h3>${esc(v.label)}</h3><a class="secondary" href="${link(act.id,'text','',v.id)}">Otwórz tekst ${v.consolidated?'ujednolicony':'tej wersji'} ↗</a>${i>0?` <a class="secondary" href="#act/${act.id}?tab=versions&compare=${i}">Porównaj z poprzednią wersją ↗</a>`:''}</div>`).join('');
    const description = act.originalUnits
      ? 'Porównaj tekst pierwotny z tekstem ujednoliconym przez KoronaLegal. Tekst ujednolicony uwzględnia nowelizację, lecz nie jest urzędowo ogłoszonym tekstem jednolitym.'
      : 'Wersje uporządkowano według daty publikacji w publikatorze. Porównanie obejmuje wyłącznie sąsiednie wersje.';
    document.getElementById('document-content').innerHTML = `<div class="wide-content"><h2>Wersje aktu</h2><p class="note">${description}</p>${rows}${selected!==null?`<section class="adjacent-diff"><h2>Zmiany między sąsiednimi wersjami</h2>${renderDiffHTML(versionsList[selected-1],versionsList[selected])}</section>`:''}</div>`;
  }

  function renderLinks(act) {
    const relations = act.relations.filter(r=>r.kind==='nowelizacja' || r.kind==='uchylenie' || (r.direction!=='cross' && byId.has(r.target)));
    const linked = relations.map(r=>({r,a:byId.get(r.target)})).filter(x=>x.a).sort((x,y)=>x.a.date.localeCompare(y.a.date));
    document.getElementById('document-content').innerHTML = `<div class="wide-content"><h2>Akty powiązane</h2><p class="note">Akty zmieniające, uchylające i pozostałe powiązania wskazane w źródłach.</p><div class="publication-links">${act.publications.map(p=>`<a class="secondary" href="${esc(p.pdf)}" target="_blank" rel="noopener">${esc(p.name)} · ${esc(p.citation)} ↗</a>`).join('')}</div>${linked.length?linked.map(({r,a})=>`<div class="timeline-item"><span class="eyebrow">${esc(r.kind)} · PUBLIKACJA ${date(a.date)}</span><h3><a href="${link(a.id)}">${esc(a.citation)}</a></h3><p>${esc(a.title)}</p>${badge(a)}</div>`).join(''):'<div class="empty">Brak zarejestrowanych aktów zmieniających, uchylających ani innych powiązań.</div>'}</div>`;
  }

  function renderActCases(act) {
    const links = (data.caseActLinks || []).filter(ref=>ref.actId===act.id);
    const rows = links.map(ref=>({ref,case:cases.find(c=>c.id===ref.caseId)})).filter(x=>x.case).sort((a,b)=>b.case.date.localeCompare(a.case.date));
    document.getElementById('document-content').innerHTML = `<div class="wide-content"><h2>Orzecznictwo dotyczące aktu</h2><p class="note">Lista obejmuje orzeczenia ręcznie powiązane z przepisami tego aktu, które zostały w nich powołane.</p>${rows.length?rows.map(({ref,case:c})=>`<div class="timeline-item"><span class="eyebrow">${esc(ref.provisions.join(', '))} · ${date(c.date)}</span><h3><a href="${link(c.id)}">${esc(c.caseType)} · ${esc(c.signature)}</a></h3>${c.thesis?`<p><strong>Teza:</strong> ${esc(c.thesis)}</p>`:''}${c.legalPrinciple?`<p><strong>Zasada prawna:</strong> ${esc(c.legalPrinciple)}</p>`:''}</div>`).join(''):'<div class="empty">Nie dodano jeszcze ręcznych powiązań orzeczeń z przepisami tego aktu.</div>'}</div>`;
  }

  // Word-level LCS for modest provisions; long units use whole-unit highlighting.
  function wordDiff(before, after) {
    const a = before.split(/(\s+)/), b = after.split(/(\s+)/);
    if (a.length * b.length > 350000) return [esc(before),esc(after)];
    const dp = Array.from({length:a.length+1}, () => new Uint16Array(b.length+1));
    for (let i=a.length-1;i>=0;i--) for(let j=b.length-1;j>=0;j--) dp[i][j] = a[i]===b[j] ? dp[i+1][j+1]+1 : Math.max(dp[i+1][j],dp[i][j+1]);
    let i=0,j=0,left='',right='';
    while(i<a.length || j<b.length) {
      if(i<a.length && j<b.length && a[i]===b[j]) {left+=esc(a[i]);right+=esc(b[j]);i++;j++;}
      else if(i<a.length && (j===b.length || dp[i+1][j]>=dp[i][j+1])) left+='<del>'+esc(a[i++])+'</del>';
      else right+='<ins>'+esc(b[j++])+'</ins>';
    }
    return [left,right];
  }

  function keyed(units) {
    const counts = {};
    return units.map(u => {const n = counts[u.key] = (counts[u.key] || 0)+1; return {...u, diffKey:u.key+'-'+n};});
  }

  function renderDiffHTML(left,right) {
    const aa=keyed(left.units),bb=keyed(right.units),am=new Map(aa.map(u=>[u.diffKey,u])),bm=new Map(bb.map(u=>[u.diffKey,u]));
    const keys=[...new Set([...aa.map(u=>u.diffKey),...bb.map(u=>u.diffKey)])];
    const blocks=keys.map(key=>{const a=am.get(key),b=bm.get(key);const differs=(a?.text??'').replace(/\s+/g,' ')!==(b?.text??'').replace(/\s+/g,' ')||!a||!b;if(!differs)return '';const [oldText,newText]=a&&b?wordDiff(a.text,b.text):[esc(a?.text||'— brak fragmentu —'),esc(b?.text||'— brak fragmentu —')];return `<section class="diff-block"><h3>${esc((b||a).label)}</h3><div class="diff-columns"><div class="removed">${oldText}</div><div class="added">${newText}</div></div></section>`}).join('');
    return `<p class="note">${esc(left.label)} → ${esc(right.label)}</p>${blocks||'<div class="empty">Brak różnic między tymi sąsiednimi tekstami.</div>'}`;
  }

  function about() {
    main.innerHTML = `<div class="shell"><article class="about"><div class="eyebrow">O SERWISIE</div><h1>Prawo w jednym miejscu.</h1><p>KoronaLegal ułatwia przeglądanie aktów prawnych Korony i DWZZM oraz orzeczeń sądów i trybunałów. Wyszukuj przepisy i rozstrzygnięcia, poznawaj powiązane publikacje i porównuj sąsiednie wersje tekstów.</p><h2>Publikatory</h2><p>Oryginalne dokumenty i ich urzędowe brzmienie znajdziesz w publikatorach:</p><div class="publication-links"><a class="secondary" href="https://krulestwomultikont.github.io/KDU/" target="_blank" rel="noopener">Krulewski Dziennik Ustaw ↗</a><a class="secondary" href="https://krulestwomultikont.github.io/DUDWZZM/" target="_blank" rel="noopener">Dziennik Urzędowy DWZZM ↗</a><a class="secondary" href="https://krulestwomultikont.github.io/BIOSP/CRO/" target="_blank" rel="noopener">Centralne Repozytorium Orzeczeń Sądowych — WTK i zasady prawne ↗</a></div><p>W KoronaLegal znajdziesz również pozostałe orzeczenia, a przy aktach — ręcznie przypisane orzeczenia powołujące konkretne przepisy.</p></article></div>`;
  }

  function route() {
    clearTimeout(searchTimer);
    const raw = location.hash.slice(1);
    const [path, query = ''] = raw.split('?');
    const isAct = path.startsWith('act/');
    document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === (path==='about'?'about':'library')));
     document.title = path==='cases' ? 'KoronaLegal — Orzeczenia' : 'KoronaLegal — Akty prawne';
    if (isAct) {
      const act = byId.get(path.slice(4));
      if (act) {selectedVersion='current';documentView(act,new URLSearchParams(query));}
      else main.innerHTML='<div class="empty">Nie odnaleziono aktu. <a href="#">Wróć do biblioteki.</a></div>';
    } else if(path==='about') about();
     else library(path==='cases'?'cases':'acts');
    // Keep the current scroll position during internal navigation. Explicit
    // links to a provision still scroll to their target in renderText().
  }
  const themeButton = document.getElementById('theme-toggle');
  const isDark = () => document.documentElement.dataset.theme === 'dark';
  themeButton.setAttribute('aria-pressed', isDark());
  themeButton.onclick = () => {
    const theme = isDark() ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    themeButton.setAttribute('aria-pressed', theme === 'dark');
    try { localStorage.setItem('koronalegal-theme', theme); } catch {}
  };
  window.addEventListener('hashchange', route);
  route();
})();

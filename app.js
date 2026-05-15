// ResMAP — UI controller: search, side panel, country list, paper rendering
(function () {
  const papers = window.RESMAP_PAPERS || [];
  const countries = window.RESMAP_COUNTRIES || {};
  const counts = {};
  papers.forEach(p => { counts[p.country] = (counts[p.country] || 0) + 1; });

  // -- DOM
  const $panelEyebrow = document.getElementById('panelEyebrow');
  const $panelTitle   = document.getElementById('panelTitle');
  const $panelSub     = document.getElementById('panelSub');
  const $panelBody    = document.getElementById('panelBody');
  const $panelTabs    = document.getElementById('panelTabs');
  const $papersCount  = document.getElementById('papersCount');
  const $statCountries = document.getElementById('statCountries');
  const $statPapers    = document.getElementById('statPapers');
  const $search       = document.getElementById('searchInput');
  const $clearBtn     = document.getElementById('clearBtn');
  const $searchSeal   = document.getElementById('searchSeal');

  $statCountries.textContent = Object.keys(counts).length;
  $statPapers.textContent = papers.length;

  // -- ISO -> a stylised SVG "flag" placeholder (3 bars colored per country)
  // The treasure-map look means tiny crests, not real flags.
  const flagPalette = {
    US: ['#7a1f1f', '#f3e5b8', '#1f3a78'],
    CN: ['#a31818', '#ffd24a', '#a31818'],
    GB: ['#1f3a78', '#f3e5b8', '#7a1f1f'],
    DE: ['#1c1c1c', '#a31818', '#d4a017'],
    IN: ['#c47c1f', '#f3e5b8', '#3d6b3d'],
    IL: ['#1f3a78', '#f3e5b8', '#1f3a78'],
    CA: ['#7a1f1f', '#f3e5b8', '#7a1f1f'],
    CH: ['#a31818', '#f3e5b8', '#a31818'],
    NL: ['#7a1f1f', '#f3e5b8', '#1f3a78'],
    FR: ['#1f3a78', '#f3e5b8', '#7a1f1f'],
    JP: ['#f3e5b8', '#a31818', '#f3e5b8'],
    KR: ['#f3e5b8', '#1f3a78', '#a31818'],
    SG: ['#a31818', '#f3e5b8', '#f3e5b8'],
    AU: ['#1f3a78', '#7a1f1f', '#f3e5b8'],
    IT: ['#3d6b3d', '#f3e5b8', '#a31818'],
    ES: ['#a31818', '#d4a017', '#a31818'],
    RU: ['#f3e5b8', '#1f3a78', '#a31818'],
    BR: ['#3d6b3d', '#d4a017', '#1f3a78'],
    SE: ['#1f3a78', '#d4a017', '#1f3a78']
  };
  function crestSVG(iso) {
    const p = flagPalette[iso] || ['#b08530','#e8d09a','#6e4a2a'];
    return `<svg width="22" height="14" viewBox="0 0 22 14" aria-hidden="true" style="flex:0 0 auto">
      <rect width="22" height="14" fill="${p[1]}" stroke="#2a1a0d" stroke-width="0.6"/>
      <rect x="0" y="0" width="7" height="14" fill="${p[0]}"/>
      <rect x="15" y="0" width="7" height="14" fill="${p[2]}"/>
    </svg>`;
  }

  // -- highlights for keyword matches
  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  function highlight(text, q) {
    if (!q) return escapeHtml(text);
    const tokens = q.split(/\s+/).filter(t => t.length > 1);
    if (!tokens.length) return escapeHtml(text);
    let safe = escapeHtml(text);
    tokens.forEach(tok => {
      const re = new RegExp('(' + tok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
      safe = safe.replace(re, '<mark style="background:rgba(217,168,71,0.45); color:inherit; border-bottom:1px solid var(--burgundy); padding:0 1px;">$1</mark>');
    });
    return safe;
  }

  // -- paper card markup
  function paperCardHTML(p, q) {
    const url = `https://arxiv.org/abs/${p.id.replace(/^v.*/, '')}`;
    return `<article class="paper-card">
      <div class="ribbon"></div>
      <a class="open-icon" href="${url}" target="_blank" rel="noopener" aria-label="Open on arXiv">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M15 3h6v6"/><path d="M10 14L21 3"/><path d="M21 14v7H3V3h7"/>
        </svg>
      </a>
      <div class="meta">
        <span class="arxiv-id">arXiv:${p.id}</span>
        <span class="dot"></span>
        <span>${p.year}</span>
        <span class="dot"></span>
        <span>${(countries[p.country] || {}).name || p.country}</span>
      </div>
      <h3><a href="${url}" target="_blank" rel="noopener">${highlight(p.title, q)}</a></h3>
      <div class="authors">${highlight(p.authors, q)} &middot; <span style="opacity:0.8">${escapeHtml(p.inst)}</span></div>
      <p class="abstract">${highlight(p.abstract, q)}</p>
      <div class="tags">${p.tags.map(t => `<span class="tag">${escapeHtml(t)}</span>`).join('')}</div>
    </article>`;
  }

  // -- state
  let state = {
    country: null,     // ISO code or null
    query: '',         // search text
  };

  // -- views
  function renderCountryList() {
    $panelEyebrow.textContent = 'The Cartographer\'s Index';
    $panelTitle.textContent = 'All Known Realms';
    $panelSub.textContent = 'Tap a realm on the globe to chart its discoveries.';
    $panelTabs.style.display = 'none';

    const rows = Object.entries(counts)
      .map(([iso, c]) => ({ iso, count: c, name: (countries[iso] || {}).name || iso }))
      .sort((a, b) => b.count - a.count);

    $panelBody.innerHTML = `<ul class="country-list">${rows.map((r, i) => `
      <li data-iso="${r.iso}" class="${state.country === r.iso ? 'active' : ''}">
        <span class="rank">${String(i + 1).padStart(2, '0')}</span>
        <span class="name">${crestSVG(r.iso)} ${escapeHtml(r.name)}</span>
        <span class="count">${r.count} paper${r.count === 1 ? '' : 's'}</span>
      </li>`).join('')}</ul>`;

    $panelBody.querySelectorAll('li').forEach(li => {
      li.addEventListener('click', () => selectCountry(li.getAttribute('data-iso')));
    });
  }

  function renderCountryPapers(iso, q) {
    const c = countries[iso];
    if (!c) return;
    const cps = papers.filter(p => p.country === iso);
    const matched = q ? cps.filter(p => matchPaper(p, q)) : cps;

    $panelEyebrow.textContent = q ? 'Filtered Manuscripts' : 'A Realm\'s Manuscripts';
    $panelTitle.textContent = c.name;
    $panelSub.innerHTML = `${cps.length} manuscript${cps.length === 1 ? '' : 's'} from this realm${q ? ` &middot; <em>filtered by "${escapeHtml(q)}"</em>` : ''}.`;
    $panelTabs.style.display = 'none';
    $papersCount.textContent = matched.length;

    if (matched.length === 0) {
      $panelBody.innerHTML = emptyState(q
        ? `No manuscripts from ${escapeHtml(c.name)} match &ldquo;${escapeHtml(q)}&rdquo;.`
        : `No manuscripts charted for ${escapeHtml(c.name)} yet.`);
      attachBackButton();
      return;
    }
    $panelBody.innerHTML = backButtonHTML() + matched.map(p => paperCardHTML(p, q)).join('');
    attachBackButton();
  }

  function renderSearchResults(q) {
    const matched = papers.filter(p => matchPaper(p, q));
    // group by country, sorted by count
    const grouped = {};
    matched.forEach(p => {
      (grouped[p.country] = grouped[p.country] || []).push(p);
    });
    const groupKeys = Object.keys(grouped).sort((a, b) => grouped[b].length - grouped[a].length);

    $panelEyebrow.textContent = 'Treasure-Hunt Results';
    $panelTitle.textContent = `&ldquo;${q}&rdquo;`;
    $panelTitle.innerHTML = `&ldquo;${escapeHtml(q)}&rdquo;`;
    $panelSub.innerHTML = matched.length
      ? `${matched.length} manuscript${matched.length === 1 ? '' : 's'} across ${groupKeys.length} realm${groupKeys.length === 1 ? '' : 's'}.`
      : `No manuscripts found.`;
    $panelTabs.style.display = 'none';

    if (matched.length === 0) {
      $panelBody.innerHTML = emptyState(`Try keywords like <em>jailbreak</em>, <em>side-channel</em>, <em>LLM</em>, <em>backdoor</em>, <em>privacy</em>.`);
      return;
    }

    let html = '';
    groupKeys.forEach(iso => {
      const c = countries[iso] || { name: iso };
      html += `<div style="margin: 6px 0 8px; display:flex; align-items:center; gap:10px;">
        <span style="font-family: var(--serif-fell-sc); font-size: 11px; letter-spacing: 0.25em; color: var(--ink-faded); text-transform: uppercase;">${escapeHtml(c.name)}</span>
        <span style="flex:1; height:1px; background:rgba(74,47,26,0.35);"></span>
        <span style="font-family: var(--mono); font-size: 11px; color: var(--ink-faded);">${grouped[iso].length}</span>
      </div>`;
      html += grouped[iso].map(p => paperCardHTML(p, q)).join('');
    });
    $panelBody.innerHTML = html;
  }

  function backButtonHTML() {
    return `<button id="backBtn" style="
      display:inline-flex; align-items:center; gap:6px;
      background: transparent; border: 1px solid var(--ink-soft);
      color: var(--ink-soft);
      font-family: var(--serif-fell-sc);
      font-size: 11px; letter-spacing: 0.22em; text-transform: uppercase;
      padding: 6px 12px; border-radius: 4px;
      margin: 0 0 14px 0;
      cursor: pointer;
    ">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
      All Realms
    </button>`;
  }
  function attachBackButton() {
    const b = document.getElementById('backBtn');
    if (b) b.addEventListener('click', () => clearCountry());
  }

  function emptyState(msgHtml) {
    return `<div class="empty-state">
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="11" cy="11" r="7"/>
        <line x1="21" y1="21" x2="16.65" y2="16.65"/>
      </svg>
      <div style="margin-top:10px; max-width: 280px; margin-left:auto; margin-right:auto;">${msgHtml}</div>
      <div class="hint">— No treasure found —</div>
    </div>`;
  }

  function matchPaper(p, q) {
    if (!q) return true;
    const toks = q.toLowerCase().split(/\s+/).filter(t => t.length > 1);
    if (!toks.length) return true;
    const blob = (p.title + ' ' + p.authors + ' ' + p.abstract + ' ' + (p.tags || []).join(' ') + ' ' + p.inst + ' ' + ((countries[p.country] || {}).name || '')).toLowerCase();
    return toks.every(t => blob.includes(t));
  }

  function render() {
    if (state.country) {
      renderCountryPapers(state.country, state.query);
    } else if (state.query) {
      renderSearchResults(state.query);
    } else {
      renderCountryList();
    }
  }

  // -- public actions
  function selectCountry(iso, opts = {}) {
    state.country = iso;
    render();
    if (window.__resmapHighlight) window.__resmapHighlight(iso);
  }
  function clearCountry(opts = {}) {
    state.country = null;
    render();
    if (window.__resmapHighlight) window.__resmapHighlight(null);
  }

  window.__resmapSelectCountry = selectCountry;
  window.__resmapClearCountry  = clearCountry;

  // -- search
  function setQuery(q) {
    state.query = q.trim();
    $clearBtn.style.display = state.query ? 'inline-block' : 'none';
    render();
  }
  let debounceT;
  $search.addEventListener('input', (e) => {
    clearTimeout(debounceT);
    const v = e.target.value;
    debounceT = setTimeout(() => setQuery(v), 120);
  });
  $search.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { $search.value = ''; setQuery(''); }
  });
  $clearBtn.addEventListener('click', () => { $search.value = ''; setQuery(''); $search.focus(); });
  $searchSeal.addEventListener('click', () => { setQuery($search.value); });

  // -- keyboard shortcut "/" focuses search
  window.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== $search) {
      e.preventDefault();
      $search.focus();
      $search.select();
    }
  });

  // initial render
  render();
})();

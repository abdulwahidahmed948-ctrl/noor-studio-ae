/* NOOR STUDIO — website behaviour */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* Navigation */
  var nav = $('#nav');
  var menuBtn = $('#menuBtn');
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('#nav a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* Gallery lightbox */
  var lb = $('#lightbox');
  var lbImg = lb ? lb.querySelector('img') : null;
  $$('.gallery figure').forEach(function (fig) {
    fig.addEventListener('click', function () {
      var img = fig.querySelector('img');
      if (!img) return;
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lb.hidden = false;
    });
  });
  if (lb) {
    lb.addEventListener('click', function () { lb.hidden = true; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.hidden = true; });
  }

  /* Preset library browser */
  var TABS = [
    { id: 'all', label: 'All' },
    { id: 'transitions', label: 'Transitions' },
    { id: 'text', label: 'Text Motion' },
    { id: 'glass', label: 'Glass' },
    { id: 'motion', label: 'Motion Graphics' },
    { id: 'effects', label: 'Effects' },
    { id: 'color', label: 'Color' },
    { id: 'animation', label: 'Animate' }
  ];
  var state = { tab: 'all', q: '', limit: 16, presets: [], shown: [] };
  var tabsEl = $('#libTabs');
  var gridEl = $('#presetGrid');
  var countEl = $('#libCount');
  var subEl = $('#libSub');
  var moreBtn = $('#libMore');
  var searchEl = $('#libSearch');

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function valid(c) { return /^#[0-9a-fA-F]{6}$/.test(String(c || '')) ? c : '#2fa8ff'; }

  function group(engine) {
    return { text: 'pv-text', glass: 'pv-glass', graphic: 'pv-graphic', effect: 'pv-effect', color: 'pv-color', animation: 'pv-animate' }[engine] || 'pv-motion';
  }
  function inner(p) {
    if (p.engine === 'text') {
      var word = String((p.defaults && p.defaults.text) || 'NOOR').split('\n')[0].split(' ')[0].slice(0, 9);
      return '<div class="big">' + esc(word) + '<em>.</em></div><div class="rule"></div>';
    }
    if (p.engine === 'glass') return '<div class="glow"></div><div class="panel"></div><div class="title"></div><div class="sub"></div>';
    if (p.engine === 'graphic') return '<div class="ring"></div><div class="ring r2"></div>';
    if (p.engine === 'effect') return '<div class="glow"></div>';
    if (p.engine === 'color') return '<div class="sa"></div><div class="sb"></div>';
    if (p.engine === 'animation') return '<div class="bar"></div><div class="bar"></div><div class="bar"></div>';
    return '<div class="la"></div><div class="lb"></div>';
  }
  function preview(p) {
    var colors = (p.preview && p.preview.colors) || ['#2fa8ff', '#f2c14e'];
    var kind = String(p.kind || '').replace(/[^a-zA-Z0-9_-]/g, '');
    return '<div class="pv ' + group(p.engine) + (kind ? ' pv-k-' + kind : '') + '" style="--a:' + valid(colors[0]) + ';--b:' + valid(colors[1]) + '">' + inner(p) + '</div>';
  }

  function counts() {
    var c = { all: state.presets.length };
    state.presets.forEach(function (p) { c[p.category] = (c[p.category] || 0) + 1; });
    return c;
  }

  function renderTabs() {
    if (!tabsEl) return;
    var c = counts();
    tabsEl.innerHTML = '';
    TABS.forEach(function (t) {
      var b = document.createElement('button');
      b.className = 'tab' + (state.tab === t.id ? ' active' : '');
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', state.tab === t.id ? 'true' : 'false');
      b.innerHTML = esc(t.label) + ' <span style="opacity:.55">' + (c[t.id] || 0) + '</span>';
      b.addEventListener('click', function () {
        state.tab = t.id;
        state.limit = 16;
        renderTabs();
        render();
      });
      tabsEl.appendChild(b);
    });
  }

  function filtered() {
    var q = state.q.trim().toLowerCase();
    return state.presets.filter(function (p) {
      if (state.tab !== 'all' && p.category !== state.tab) return false;
      if (!q) return true;
      var hay = [p.name, p.description, p.subcategory, p.category, (p.tags || []).join(' ')].join(' ').toLowerCase();
      return q.split(/\s+/).every(function (t) { return hay.indexOf(t) >= 0; });
    }).sort(function (a, b) { return String(a.name).localeCompare(String(b.name)); });
  }

  function render() {
    var list = filtered();
    var show = list.slice(0, state.limit);
    state.shown = show;
    if (countEl) countEl.textContent = 'Showing ' + show.length + ' of ' + list.length + ' presets';
    if (subEl) subEl.textContent = state.q ? 'Search: “' + state.q + '”' : 'Full library data shipped inside the panel';
    if (moreBtn) moreBtn.style.display = list.length > show.length ? 'inline-flex' : 'none';
    if (!gridEl) return;
    if (!list.length) {
      gridEl.innerHTML = '<p class="micro" style="grid-column:1/-1;padding:30px 0">No presets match this filter.</p>';
      return;
    }
    gridEl.innerHTML = show.map(function (p) {
      return '<article class="pcard" title="' + esc(p.description || '') + '">' + preview(p) +
        '<div class="pinfo"><b>' + esc(p.name) + '</b><span>' + esc(p.subcategory) + '</span><em>' + esc(p.engine) + '</em></div></article>';
    }).join('');
  }

  if (searchEl) {
    searchEl.addEventListener('input', function () {
      state.q = searchEl.value;
      state.limit = 16;
      state.tab = 'all';
      renderTabs();
      render();
    });
  }
  if (moreBtn) {
    moreBtn.addEventListener('click', function () {
      state.limit += 16;
      render();
    });
  }

  function activateTab(id) {
    state.tab = TABS.some(function (t) { return t.id === id; }) ? id : 'all';
    state.limit = 16;
    renderTabs();
    render();
  }

  $$('[data-tab]').forEach(function (a) {
    a.addEventListener('click', function () {
      setTimeout(function () { activateTab(a.getAttribute('data-tab')); }, 60);
    });
  });

  function demoGrid() {
    var box = $('#demoGrid');
    if (!box || !state.presets.length) return;
    var ids = ['tr-zoom-punch', 'tx-cine-epic', 'gl-lux-gold', 'mg-hud-ring', 'fx-glitch', 'cl-teal-orange', 'an-pop-in', 'mg-logo-light'];
    var items = ids.map(function (id) { return state.presets.filter(function (p) { return p.id === id; })[0]; }).filter(Boolean);
    box.innerHTML = items.map(function (p) {
      return '<div class="demo">' + preview(p) + '<p><b>' + esc(p.name) + '</b><span>' + esc(p.subcategory) + '</span></p></div>';
    }).join('');
  }

  fetch('data/library.json')
    .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function (lib) {
      state.presets = [];
      (lib.packs || []).forEach(function (pack) {
        (pack.presets || []).forEach(function (p) { state.presets.push(p); });
      });
      renderTabs();
      render();
      demoGrid();
      var sub = $('#libSub');
      if (sub) sub.textContent = lib.total + ' presets · ' + lib.packs.length + ' packs · library.json ' + new Date(lib.generated).getFullYear();
    })
    .catch(function (err) {
      if (countEl) countEl.textContent = 'Library data could not be loaded (' + err.message + '). Serve this folder over HTTP.';
      if (gridEl) gridEl.innerHTML = '';
    });

  /* Live checksums from the shipped SHA256SUMS.txt */
  fetch('downloads/SHA256SUMS.txt')
    .then(function (r) { return r.ok ? r.text() : ''; })
    .then(function (text) {
      var map = {};
      String(text).split(/\r?\n/).forEach(function (line) {
        var m = line.trim().match(/^([0-9a-f]{64})\s+(.+)$/i);
        if (m) map[m[2]] = m[1];
      });
      var msi = map['NOOR-STUDIO-Setup-1.0.0.msi'];
      var zip = map['NOOR-STUDIO-1.0.0-Portable.zip'];
      if (msi && document.getElementById('msiHash')) document.getElementById('msiHash').textContent = msi;
      if (zip && document.getElementById('zipHash')) document.getElementById('zipHash').textContent = zip;
    })
    .catch(function () {});

  /* Active nav link on scroll */
  if ('IntersectionObserver' in window) {
    var links = $$('#nav a');
    var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) { a.style.color = ''; });
        var link = links.filter(function (a) { return a.getAttribute('href') === '#' + entry.target.id; })[0];
        if (link) link.style.color = 'var(--text)';
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { io.observe(s); });
  }
})();

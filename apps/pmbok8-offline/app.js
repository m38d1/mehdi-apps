/* ============================================================================
 * pmbok8-offline — app.js
 * «راهنمای تعاملی آفلاین PMBOK® ویرایش هشتم»
 * بدون وابستگی، بدون fetch، سازگار با file:// (داده‌ها از data/pmbok8.js)
 * ========================================================================== */
(function () {
  'use strict';

  var DATA = window.PMBOK8;
  var U = window.RTLUtils;
  var STORAGE_KEY = 'pmbok8-offline:v1';
  var LEITNER = { 1: 10 * 60 * 1000, 2: 24 * 3600 * 1000, 3: 3 * 24 * 3600 * 1000, 4: 7 * 24 * 3600 * 1000, 5: 14 * 24 * 3600 * 1000 };
  var AREA_ORDER = ['initiating', 'planning', 'executing', 'monitoring', 'closing'];

  /* ------------------------------ ابزارها --------------------------------- */
  function esc(s) {
    return String(s === null || s === undefined ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fa(n) { return U.formatFaNumber(n); }
  function faInt(n) { return U.toPersianDigits(String(Math.round(Number(n) || 0))); }
  function pct(x) { return U.toPersianDigits(String(Math.round(Number(x) || 0))) + '٪'; }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function dateKey(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function todayKey() { return dateKey(new Date()); }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function normText(s) {
    return U.toPersianDigits(U.normalizePersianText(String(s || ''))).toLowerCase();
  }
  function byId(list) { var m = {}; list.forEach(function (x) { m[x.id] = x; }); return m; }

  /* ------------------------------ داده‌ها --------------------------------- */
  var procById = byId(DATA.processes);
  var domainById = byId(DATA.domains);
  var areaById = byId(DATA.focusAreas);
  var principleById = byId(DATA.principles);
  var articleById = byId(DATA.articles);
  var cardById = byId(DATA.flashcards);
  var quizById = byId(DATA.quiz);
  var CARD_TAGS = (function () {
    var seen = {}, out = [];
    DATA.flashcards.forEach(function (c) { if (!seen[c.tag]) { seen[c.tag] = 1; out.push(c.tag); } });
    return out;
  })();

  /* ------------------------------ وضعیت ----------------------------------- */
  function defaultState() {
    return {
      v: 1,
      learned: {},
      cards: {},
      quiz: { bestPct: null, lastPct: null, attempts: [], wrong: {}, seen: {} },
      bookmarks: {},
      activity: {},
      visited: {},
      quick: { sessions: 0, lastAt: null }
    };
  }
  var state = (function () {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      var obj = JSON.parse(raw);
      var base = defaultState();
      if (!obj || typeof obj !== 'object') return base;
      base.learned = obj.learned || {};
      base.cards = obj.cards || {};
      base.quiz = Object.assign(base.quiz, obj.quiz || {});
      base.bookmarks = obj.bookmarks || {};
      base.activity = obj.activity || {};
      base.visited = obj.visited || {};
      base.quick = Object.assign(base.quick, obj.quick || {});
      return base;
    } catch (e) { return defaultState(); }
  })();
  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* حافظهٔ خصوصی/پر */ }
  }
  function touchActivity(n) {
    var k = todayKey();
    state.activity[k] = (state.activity[k] || 0) + (n || 1);
    // prune > 400 days
    var keys = Object.keys(state.activity);
    if (keys.length > 400) { keys.sort(); keys.slice(0, keys.length - 400).forEach(function (k2) { delete state.activity[k2]; }); }
  }
  function calcStreak() {
    var d = new Date();
    if (!state.activity[dateKey(d)]) d.setDate(d.getDate() - 1);
    var n = 0;
    while (state.activity[dateKey(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function isDue(c) {
    var st = state.cards[c.id];
    return !st || !st.due || st.due <= Date.now();
  }
  function dueCount() { return DATA.flashcards.filter(isDue).length; }
  function wrongIds() { return Object.keys(state.quiz.wrong).filter(function (id) { return quizById[id]; }); }
  function bookmarkKey(type, id) { return type + ':' + id; }
  function isBookmarked(type, id) { return !!state.bookmarks[bookmarkKey(type, id)]; }
  function bookmarkCount() { return Object.keys(state.bookmarks).length; }
  function learnedCount() { return Object.keys(state.learned).filter(function (id) { return procById[id]; }).length; }

  function mastery() {
    var learned = learnedCount();
    var box4 = DATA.flashcards.filter(function (c) { var s = state.cards[c.id]; return s && s.box >= 4; }).length;
    var box3 = DATA.flashcards.filter(function (c) { var s = state.cards[c.id]; return s && s.box >= 3; }).length;
    var best = state.quiz.bestPct || 0;
    var procPct = learned / DATA.processes.length * 100;
    var cardPct = box4 / DATA.flashcards.length * 100;
    var overall = Math.round(0.45 * procPct + 0.30 * cardPct + 0.25 * (best || 0));
    return { learned: learned, box4: box4, box3: box3, best: best, procPct: procPct, cardPct: cardPct, quizPct: best || 0, overall: overall };
  }

  function stageDone(stage) {
    var m = mastery();
    if (stage.id === 'stage-1') return !!state.visited.principles;
    if (stage.id === 'stage-2') return !!state.visited.changes;
    if (stage.id === 'stage-3') return m.learned >= 20;
    if (stage.id === 'stage-4') return m.box3 >= 20;
    if (stage.id === 'stage-5') return (state.quiz.bestPct || 0) >= 80 && wrongIds().length === 0;
    if (stage.id === 'stage-6') return m.learned >= 40 && m.box4 >= 30 && (state.quiz.bestPct || 0) >= 85;
    return false;
  }

  /* ------------------------------ ایندکس جست‌وجو --------------------------- */
  var SEARCH = [];
  (function buildSearchIndex() {
    DATA.processes.forEach(function (p) {
      SEARCH.push({
        type: 'process', id: p.id, ico: '🧩', badge: 'فرآیند', title: faInt(p.num) + '. ' + p.fa, sub: p.en,
        body: p.purpose,
        text: normText([p.fa, p.en, p.was, p.purpose, p.plain, p.example, p.tip, p.inputs.join(' '), p.tools.join(' '), p.outputs.join(' '), p.checklist.join(' ')].join(' '))
      });
    });
    DATA.principles.forEach(function (pr) {
      SEARCH.push({
        type: 'principle', id: pr.id, ico: pr.icon, badge: 'اصل', title: pr.title, sub: pr.en,
        body: pr.summary,
        text: normText([pr.title, pr.en, pr.summary, pr.why, pr.absence, pr.tip, pr.question, (pr.keyIdeas || []).join(' ')].join(' '))
      });
    });
    DATA.changes.forEach(function (c, i) {
      SEARCH.push({
        type: 'change', id: 'chg' + i, ico: '🔀', badge: 'تغییر', title: c.aspect, sub: 'ویرایش ۶ ← ۷ ← ۸',
        body: c.eighth,
        text: normText([c.aspect, c.sixth, c.seventh, c.eighth].join(' '))
      });
    });
    DATA.flashcards.forEach(function (c) {
      SEARCH.push({
        type: 'card', id: c.id, ico: '🗂', badge: 'فلش‌کارت', title: c.front, sub: c.tag, body: c.back,
        text: normText(c.front + ' ' + c.back + ' ' + c.tag)
      });
    });
    DATA.quiz.forEach(function (q) {
      SEARCH.push({
        type: 'quiz', id: q.id, ico: '📝', badge: 'پرسش', title: q.q, sub: q.topic, body: q.explain,
        text: normText([q.q, q.options.join(' '), q.explain].join(' '))
      });
    });
    DATA.articles.forEach(function (a) {
      var body = [a.title, a.en, a.summary];
      a.sections.forEach(function (s) {
        body.push(s.h, s.p || '', (s.bullets || []).join(' '));
        if (s.table) { body.push(s.table.head.join(' ')); s.table.rows.forEach(function (r) { body.push(r.join(' ')); }); }
      });
      (a.keyTerms || []).forEach(function (t) { body.push(t.term, t.def); });
      SEARCH.push({ type: 'article', id: a.id, ico: a.icon, badge: 'دانش‌نامه', title: a.title, sub: a.en, body: a.summary, text: normText(body.join(' ')) });
    });
  })();

  var TYPE_ORDER = { process: 0, article: 1, principle: 2, change: 3, card: 4, quiz: 5 };
  function doSearch(q) {
    var nq = normText(q).trim();
    if (!nq) return [];
    var terms = nq.split(/\s+/).filter(Boolean);
    var out = [];
    SEARCH.forEach(function (it) {
      for (var i = 0; i < terms.length; i++) { if (it.text.indexOf(terms[i]) === -1) return; }
      var inTitle = terms.every(function (t) { return normText(it.title).indexOf(t) !== -1; });
      out.push({ it: it, titleHit: inTitle });
    });
    out.sort(function (a, b) {
      if (a.titleHit !== b.titleHit) return a.titleHit ? -1 : 1;
      var d = TYPE_ORDER[a.it.type] - TYPE_ORDER[b.it.type];
      return d !== 0 ? d : 0;
    });
    return out.map(function (x) { return x.it; });
  }

  /* ------------------------------ وضعیت موقت UI ---------------------------- */
  var matrixFilter = { domain: 'all', area: 'all' };
  var flashFilter = 'due';
  var flashTag = 'all';
  var flashQueue = [];
  var flashIndex = 0;
  var flashFlipped = false;
  var quizSession = null;
  var currentRoute = { name: 'dashboard', id: null, params: new URLSearchParams('') };
  var openProcessId = null;
  var qs = { active: false, endAt: 0, remaining: 600000, timer: null, cards: 0, quiz: 0, learned: 0, principle: false };

  /* ------------------------------ ناوبری ----------------------------------- */
  function parseHash() {
    var h = location.hash || '#/dashboard';
    if (h.indexOf('#/') !== 0) h = '#/dashboard';
    var qi = h.indexOf('?');
    var path = qi >= 0 ? h.slice(0, qi) : h;
    var params = new URLSearchParams(qi >= 0 ? h.slice(qi + 1) : '');
    var parts = path.slice(2).split('/').filter(Boolean);
    return { path: path, parts: parts, params: params, name: parts[0] || 'dashboard', id: parts[1] ? decodeURIComponent(parts[1]) : null };
  }

  var TITLES = {
    dashboard: 'داشبورد', matrix: 'ماتریس ۴۰ فرآیند', process: 'ماتریس ۴۰ فرآیند', principles: '۶ اصل کلیدی',
    changes: 'تغییرات ویرایش‌ها', flashcards: 'فلش‌کارت‌های لایتنر', quiz: 'آزمون', mistakes: 'بانک غلط‌ها',
    library: 'کتابخانه و جست‌وجو', article: 'دانش‌نامه', bookmarks: 'نشان‌شده‌ها', handbook: 'کتاب راهنمای چاپی', quickstart: 'جلسهٔ ۱۰ دقیقه‌ای'
  };

  function go(hash) { if (location.hash === hash) { render(); } else { location.hash = hash; } }


  /* ------------------------- لایهٔ تصویری (SVG) ---------------------------- */
  var PRINCIPLE_SHORT = {
    'pr-1': 'نگاه کل‌نگر',
    'pr-2': 'تمرکز بر ارزش',
    'pr-3': 'نهادینه‌سازی کیفیت',
    'pr-4': 'رهبر پاسخ‌گو',
    'pr-5': 'پایداری',
    'pr-6': 'فرهنگ توانمندساز'
  };

  function hexPoints(cx, cy, r) {
    var pts = [];
    for (var i = 0; i < 6; i++) {
      var a = (-90 + i * 60) * Math.PI / 180;
      pts.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1));
    }
    return pts.join(' ');
  }

  /* نقشهٔ شش‌ضلعی شش اصل + شش کارت قابل‌لمس */
  function principlesMapHtml(targetId) {
    var cx = 380, cy = 230, rx = 268, ry = 158;
    var spokes = '', nodes = '';
    DATA.principles.forEach(function (p, i) {
      var a = (-90 + i * 60) * Math.PI / 180;
      var x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
      var ly = y + 70;
      spokes += '<line class="pmap-spoke" x1="' + cx + '" y1="' + cy + '" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '"></line>';
      nodes += '<a class="pmap-node' + (targetId === p.id ? ' is-target' : '') + '" href="#/principles?id=' + p.id + '" aria-label="اصل ' + faInt(p.num) + ': ' + esc(p.title) + '">' +
        '<circle class="pmap-node-bg" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="46"></circle>' +
        '<text class="pmap-node-num" x="' + x.toFixed(1) + '" y="' + (y + 10).toFixed(1) + '" text-anchor="middle">' + faInt(p.num) + '</text>' +
        '<text class="pmap-lbl" x="' + x.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle">' + esc(PRINCIPLE_SHORT[p.id] || p.title) + '</text>' +
        '</a>';
    });
    var svg = '<svg class="pmap-svg" viewBox="0 0 760 490" role="img" aria-label="نقشهٔ شش اصل کلیدی PMBOK ویرایش هشتم">' +
      '<circle class="pmap-orbit" cx="' + cx + '" cy="' + cy + '" r="205"></circle>' +
      spokes +
      '<polygon class="pmap-hex-ring" points="' + hexPoints(cx, cy, 92) + '"></polygon>' +
      '<polygon class="pmap-hex" points="' + hexPoints(cx, cy, 80) + '"></polygon>' +
      '<text class="pmap-center-t" x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle">۶ اصل</text>' +
      '<text class="pmap-center-s" x="' + cx + '" y="' + (cy + 26) + '" text-anchor="middle">PMBOK 8</text>' +
      nodes +
      '</svg>';
    var cards = '<div class="pj-grid">' + DATA.principles.map(function (p) {
      return '<a class="pj-card' + (targetId === p.id ? ' is-target' : '') + '" href="#/principles?id=' + p.id + '">' +
        '<div class="pj-top"><span class="pj-ico" aria-hidden="true">' + p.icon + '</span><div><div class="pj-num">اصل ' + faInt(p.num) + '</div><strong class="pj-title">' + esc(p.title) + '</strong></div></div>' +
        '<span class="pj-en">' + esc(p.en) + '</span>' +
        '<span class="pj-go">رفتن به این اصل ←</span></a>';
    }).join('') + '</div>';
    return '<section class="card pmap-card block-gap" aria-labelledby="pmap-title">' +
      '<div class="card__header"><div><h2 class="card__title" id="pmap-title">نقشهٔ شش اصل در یک نگاه</h2><p class="card__desc">روی هر شماره در شش‌ضلعی یا هر کارت پایین بزنید تا مستقیم به همان اصل بروید.</p></div><span class="badge badge--accent">۶ اصل</span></div>' +
      '<div class="pmap-scroll">' + svg + '</div>' + cards +
      '</section>';
  }

  /* خط زمانی/پل تحول ۶ ← ۷ ← ۸ */
  function evolutionSvg() {
    var eras = [
      { x: 520, year: '۲۰۱۷', title: 'ویرایش ۶', hi: false, rows: [['فرآیند', '۴۹'], ['اصل', '—'], ['حوزه', '۱۰']], foot: '۵ گروه فرآیندی' },
      { x: 276, year: '۲۰۲۱', title: 'ویرایش ۷', hi: false, rows: [['فرآیند', '—'], ['اصل', '۱۲'], ['حوزه', '۸']], foot: '۴۹ فرآیند · راهنمای جدا' },
      { x: 32, year: '۲۰۲۵', title: 'ویرایش ۸', hi: true, rows: [['فرآیند', '۴۰'], ['اصل', '۶'], ['حوزه', '۷']], foot: '۵ حوزهٔ تمرکز' }
    ];
    var w = 208, h = 248, y0 = 44;
    var out = '';
    eras.forEach(function (e) {
      var x = e.x, cx = x + w / 2;
      out += '<rect class="evo-era-bg' + (e.hi ? ' evo-era-bg--hi' : '') + '" x="' + x + '" y="' + y0 + '" width="' + w + '" height="' + h + '" rx="18"></rect>';
      out += '<text class="evo-year" x="' + cx + '" y="' + (y0 + 30) + '" text-anchor="middle">' + e.year + '</text>';
      out += '<text class="evo-title' + (e.hi ? ' evo-title--hi' : '') + '" x="' + cx + '" y="' + (y0 + 62) + '" text-anchor="middle">' + e.title + '</text>';
      out += '<line class="evo-rule" x1="' + (x + 18) + '" y1="' + (y0 + 78) + '" x2="' + (x + w - 18) + '" y2="' + (y0 + 78) + '"></line>';
      e.rows.forEach(function (r, i) {
        var ry = y0 + 116 + i * 44;
        out += '<text class="evo-lbl" x="' + (x + w - 18) + '" y="' + ry + '" text-anchor="start">' + r[0] + '</text>';
        out += '<text class="evo-num' + (e.hi ? ' evo-num--hi' : '') + '" x="' + (x + 18) + '" y="' + ry + '" text-anchor="end">' + r[1] + '</text>';
      });
      out += '<text class="evo-foot' + (e.hi ? ' evo-foot--hi' : '') + '" x="' + cx + '" y="' + (y0 + 228) + '" text-anchor="middle">' + e.foot + '</text>';
    });
    // پیکان‌ها از ویرایش ۶ به ۷ و از ۷ به ۸ (راست به چپ)
    out += '<path class="evo-arrow" d="M514 168H492M500 161l-8 7 8 7"></path>';
    out += '<path class="evo-arrow" d="M270 168H248M256 161l-8 7 8 7"></path>';
    return '<svg class="evo-svg" viewBox="0 0 760 320" role="img" aria-label="خط زمانی تحول PMBOK از ویرایش ۶ به ۷ به ۸: ویرایش ۶ با ۴۹ فرآیند، بی‌اصل و ۱۰ حوزهٔ دانشی؛ ویرایش ۷ با ۱۲ اصل و ۸ حوزهٔ عملکرد و بدون فرآیند در متن اصلی (۴۹ فرآیند در راهنمای جداگانهٔ گروه‌های فرآیندی)؛ ویرایش ۸ با ۶ اصل، ۷ حوزهٔ عملکرد و ۴۰ فرآیند">' + out + '</svg>';
  }

  /* نقشهٔ حرارتی ۷ حوزهٔ عملکرد × ۵ حوزهٔ تمرکز */
  function clusterMapHtml() {
    var areas = DATA.focusAreas;
    var cell = {};
    DATA.processes.forEach(function (p) { var k = p.domain + ':' + p.area; cell[k] = (cell[k] || 0) + 1; });
    var activeCells = Object.keys(cell).length;
    function heat(n) { return Math.min(58, 8 + n * 12.5); }
    var html = '<section class="card cluster-card block-gap" aria-labelledby="heat-title">' +
      '<div class="card__header"><div><h2 class="card__title" id="heat-title">نقشهٔ حرارتی ۷ حوزهٔ عملکرد × ۵ حوزهٔ تمرکز</h2><p class="card__desc">رنگ هر خانه شدت تمرکز فرآیندها را نشان می‌دهد؛ روی هر خانهٔ رنگی بزنید تا ماتریس پایین همان‌جا فیلتر شود.</p></div><span class="badge badge--outline">' + faInt(activeCells) + ' خانهٔ فعال</span></div>' +
      '<div class="heat-scroll"><div class="heatmap">' +
      '<div class="heat-corner">حوزهٔ عملکرد ↓ / حوزهٔ تمرکز ←</div>' +
      areas.map(function (a) { return '<div class="heat-area"><strong>' + esc(a.title) + '</strong><span>' + faInt(a.count) + ' فرآیند</span></div>'; }).join('');
    DATA.domains.forEach(function (d) {
      html += '<div class="heat-domain" data-domain="' + d.id + '"><span class="m-ico" aria-hidden="true">' + d.icon + '</span><span><strong>' + esc(d.title) + '</strong><small>' + faInt(d.count) + ' فرآیند</small></span></div>';
      areas.forEach(function (a) {
        var n = cell[d.id + ':' + a.id] || 0;
        if (!n) { html += '<div class="heat-cell heat-cell--zero" aria-hidden="true">·</div>'; return; }
        var active = matrixFilter.domain === d.id && matrixFilter.area === a.id;
        html += '<button type="button" class="heat-cell' + (active ? ' is-active' : '') + '" data-action="heat-cell" data-domain="' + d.id + '" data-area="' + a.id + '" style="--heat:' + heat(n) + '%" aria-pressed="' + active + '" aria-label="' + esc(d.title) + '، ' + esc(a.title) + ': ' + faInt(n) + ' فرآیند">' + faInt(n) + '</button>';
      });
    });
    html += '</div></div>' +
      '<div class="heat-legend"><span>کم</span><span class="heat-scale" aria-hidden="true">' +
      [20, 32, 44, 56].map(function (v) { return '<i style="background:color-mix(in srgb, var(--accent) ' + v + '%, var(--surface))"></i>'; }).join('') +
      '</span><span>زیاد</span><span>·</span><span>خانهٔ خالی</span></div>' +
      '</section>';
    return html;
  }

  /* نوار جریان فرآیند: ورودی ← هستهٔ فرآیند (ابزارها) ← خروجی */
  var FLOW_ARROW_SVG = '<svg viewBox="0 0 28 16" aria-hidden="true"><path d="M26 8H4M10 2 4 8l6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
  function flowChips(arr, kind) {
    return arr.map(function (x) { return '<span class="flow-chip flow-chip--' + kind + '">' + esc(x) + '</span>'; }).join('');
  }
  function processFlowHtml(p, d) {
    return '<div class="pflow" role="group" aria-label="نمودار جریان فرآیند: ورودی‌ها، هستهٔ فرآیند و خروجی‌ها">' +
      '<div class="pflow-col pflow-col--in">' +
        '<div class="pflow-head"><span class="pflow-ico" aria-hidden="true">📥</span><span>ورودی‌های کلیدی</span><span class="pflow-count">' + faInt(p.inputs.length) + '</span></div>' +
        '<div class="pflow-chips">' + flowChips(p.inputs, 'in') + '</div>' +
      '</div>' +
      '<div class="pflow-arrow" aria-hidden="true">' + FLOW_ARROW_SVG + '</div>' +
      '<div class="pflow-col pflow-col--core">' +
        '<div class="pflow-core">' +
          '<span class="pflow-core-badge" aria-hidden="true">' + d.icon + '</span>' +
          '<span class="pflow-core-num">فرآیند ' + faInt(p.num) + '</span>' +
          '<strong class="pflow-core-title">' + esc(p.fa) + '</strong>' +
          '<span class="pflow-core-sub">' + esc(p.en) + '</span>' +
        '</div>' +
        '<div class="pflow-tools"><span class="pflow-tools-lbl">🧰 ابزارها و تکنیک‌های کلیدی</span><div class="pflow-chips">' + flowChips(p.tools, 'tool') + '</div></div>' +
      '</div>' +
      '<div class="pflow-arrow" aria-hidden="true">' + FLOW_ARROW_SVG + '</div>' +
      '<div class="pflow-col pflow-col--out">' +
        '<div class="pflow-head"><span class="pflow-ico" aria-hidden="true">📤</span><span>خروجی‌های کلیدی</span><span class="pflow-count">' + faInt(p.outputs.length) + '</span></div>' +
        '<div class="pflow-chips">' + flowChips(p.outputs, 'out') + '</div>' +
      '</div>' +
    '</div>';
  }

  /* ------------------------------ رندر کلی -------------------------------- */
  function render() {
    var route = parseHash();
    currentRoute = route;
    var view = document.getElementById('view');
    var title = TITLES[route.name] || 'داشبورد';
    document.getElementById('tb-title').textContent = title;
    document.title = title + ' — راهنمای تعاملی آفلاین PMBOK® ویرایش هشتم';

    // بازبینی دسترسی‌ها
    if (route.name === 'principles') state.visited.principles = Date.now();
    if (route.name === 'changes') state.visited.changes = Date.now();
    if (route.name === 'handbook') state.visited.handbook = Date.now();
    if (route.name === 'principles' && qs.active) qs.principle = true;

    var html = '';
    switch (route.name) {
      case 'dashboard': html = viewDashboard(); break;
      case 'matrix': html = viewMatrix(); break;
      case 'process': html = viewMatrix(); break;
      case 'principles': html = viewPrinciples(route); break;
      case 'changes': html = viewChanges(); break;
      case 'flashcards': html = viewFlashcards(route); break;
      case 'quiz': html = viewQuiz(); break;
      case 'mistakes': html = viewMistakes(); break;
      case 'library': html = viewLibrary(route); break;
      case 'article': html = viewArticle(route); break;
      case 'bookmarks': html = viewBookmarks(); break;
      case 'handbook': html = viewHandbook(); break;
      case 'quickstart': html = viewQuickStart(); break;
      default: html = viewDashboard();
    }
    view.innerHTML = html;

    save();
    renderSidebar(route);
    updateTopbar();
    renderShortcutBar(route);

    if (route.name === 'process') {
      var pid = procById[route.id] ? route.id : null;
      if (pid) openProcessModal(pid, true); else go('#/matrix');
    } else if (route.name !== 'process' && openProcessId) {
      // route changed away from process: close modal if still open
      var dlg = document.getElementById('process-dialog');
      if (dlg && dlg.open) { try { dlg.close(); } catch (e) {} }
      openProcessId = null;
    }

    if (route.name === 'flashcards' && route.params.get('card')) {
      var cid = route.params.get('card');
      if (cardById[cid]) {
        flashFilter = 'all'; flashTag = 'all'; flashFlipped = false;
        buildFlashQueue();
        var ci = flashQueue.indexOf(cid);
        if (ci >= 0) flashIndex = ci;
        try { history.replaceState(null, '', '#/flashcards'); } catch (e) {}
        view.innerHTML = viewFlashcards({ params: new URLSearchParams('') });
      }
    }
  }

  function renderSidebar(route) {
    var m = mastery();
    var due = dueCount();
    var wrong = wrongIds().length;
    var routeKey = route.name === 'process' ? 'matrix' : route.name === 'article' ? 'library' : route.name;

    document.getElementById('sb-progress').innerHTML =
      '<div class="sb-progress">' +
        '<div class="sb-progress__row"><span class="sb-progress__label">تسلط کلی</span><span class="sb-progress__value">' + pct(m.overall) + '</span></div>' +
        '<div class="sb-progress__bar"><div class="sb-progress__fill" style="inline-size:' + clamp(m.overall, 0, 100) + '%"></div></div>' +
        '<p class="sb-progress__hint">' + faInt(m.learned) + ' از ۴۰ فرآیند · ' + faInt(m.box4) + ' کارت در جعبهٔ ۴/۵</p>' +
      '</div>';

    var items = [
      { key: 'dashboard', href: '#/dashboard', ico: '🏠', label: 'داشبورد' },
      { key: 'matrix', href: '#/matrix', ico: '🧮', label: 'ماتریس ۴۰ فرآیند', count: faInt(m.learned) + '/۴۰' },
      { key: 'principles', href: '#/principles', ico: '🧭', label: '۶ اصل کلیدی', count: '۶' },
      { key: 'changes', href: '#/changes', ico: '🔀', label: 'تغییرات ۶ ← ۷ ← ۸' },
      { key: 'flashcards', href: '#/flashcards', ico: '🗂', label: 'فلش‌کارت‌ها', count: faInt(due), hot: due > 0 },
      { key: 'quiz', href: '#/quiz', ico: '📝', label: 'آزمون', count: state.quiz.bestPct !== null ? pct(state.quiz.bestPct) : '' },
      { key: 'mistakes', href: '#/mistakes', ico: '⚠️', label: 'بانک غلط‌ها', count: faInt(wrong), hot: wrong > 0 },
      { key: 'bookmarks', href: '#/bookmarks', ico: '⭐', label: 'نشان‌شده‌ها', count: faInt(bookmarkCount()) },
      { key: 'quickstart', href: '#/quickstart', ico: '⏱', label: 'جلسهٔ ۱۰ دقیقه‌ای' },
      { key: 'handbook', href: '#/handbook', ico: '🖨', label: 'کتاب راهنمای چاپی' }
    ];
    document.getElementById('sb-nav').innerHTML = items.map(function (it) {
      var active = routeKey === it.key;
      return '<a class="sb-link" href="' + it.href + '"' + (active ? ' aria-current="page"' : '') + '>' +
        '<span class="sb-ico" aria-hidden="true">' + it.ico + '</span>' +
        '<span class="sb-label">' + esc(it.label) + '</span>' +
        (it.count !== undefined && it.count !== '' ? '<span class="sb-count' + (it.hot ? ' sb-count--hot' : '') + '">' + esc(it.count) + '</span>' : '') +
        '</a>';
    }).join('');

    document.getElementById('sb-articles').innerHTML =
      '<a class="sb-article" href="#/library"' + (routeKey === 'library' ? ' aria-current="page"' : '') + '><span aria-hidden="true">🔎</span> جست‌وجوی آفلاین</a>' +
      DATA.articles.map(function (a) {
        return '<a class="sb-article" href="#/article/' + esc(a.id) + '"' + (route.name === 'article' && route.id === a.id ? ' aria-current="page"' : '') + '><span aria-hidden="true">' + a.icon + '</span> ' + esc(a.title) + '</a>';
      }).join('');
  }

  function updateTopbar() {
    document.getElementById('tb-streak').textContent = '🔥 ' + faInt(calcStreak());
    document.getElementById('tb-due').textContent = '🗂 ' + faInt(dueCount());
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.getElementById('tb-theme').textContent = dark ? '☀️' : '🌙';
    var mode = U.theme.get();
    document.querySelectorAll('#theme-switch [data-theme-mode]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-theme-mode') === mode));
    });
  }

  function renderShortcutBar(route) {
    var items = [];
    if (route.name === 'flashcards') items = [['Space', 'برگرداندن کارت'], ['1–4', 'امتیاز'], ['→', 'کارت بعد'], ['←', 'کارت قبل'], ['L', 'پوسته'], ['Esc', 'بستن']];
    else if (route.name === 'quiz') items = [['1–4', 'انتخاب گزینه'], ['Enter', 'پرسش بعد'], ['L', 'پوسته'], ['Esc', 'بستن']];
    else items = [['1', 'داشبورد'], ['2', 'ماتریس'], ['3', 'اصول'], ['4', 'تغییرات'], ['L', 'پوسته'], ['Esc', 'بستن']];
    var bar = document.getElementById('shortcut-bar');
    bar.innerHTML = items.map(function (it) { return '<span class="sc"><kbd>' + it[0] + '</kbd>' + it[1] + '</span>'; }).join('');
  }

  /* ------------------------------ داشبورد --------------------------------- */
  function statCard(label, value, unit, foot, icon, extraClass) {
    return '<div class="stat-card' + (extraClass ? ' ' + extraClass : '') + '">' +
      '<div class="stat-card__top"><span class="stat-card__label">' + esc(label) + '</span><span class="stat-card__icon" aria-hidden="true">' + icon + '</span></div>' +
      '<p class="stat-card__value">' + value + (unit ? ' <span class="stat-card__unit">' + esc(unit) + '</span>' : '') + '</p>' +
      (foot ? '<p class="stat-card__foot">' + foot + '</p>' : '') +
      '</div>';
  }

  function viewDashboard() {
    var m = mastery();
    var due = dueCount();
    var wrong = wrongIds().length;
    var streak = calcStreak();
    var r = 54, circ = 2 * Math.PI * r, off = circ * (1 - clamp(m.overall, 0, 100) / 100);

    // next process to learn
    var nextProc = DATA.processes.filter(function (p) { return !state.learned[p.id]; })[0];

    var todo = [];
    if (due > 0) todo.push('<a class="todo-item" href="#/flashcards"><span class="todo-item__ico" aria-hidden="true">🗂</span><span>مرور فلش‌کارت‌های سررسید</span><span class="todo-item__num">' + faInt(due) + '</span></a>');
    if (wrong > 0) todo.push('<a class="todo-item" href="#/mistakes"><span class="todo-item__ico" aria-hidden="true">⚠️</span><span>اصلاح غلط‌های آزمون</span><span class="todo-item__num">' + faInt(wrong) + '</span></a>');
    if (nextProc) todo.push('<a class="todo-item" href="#/process/' + nextProc.id + '"><span class="todo-item__ico" aria-hidden="true">🧩</span><span>فرآیند بعدی: ' + esc(nextProc.fa) + '</span><span class="todo-item__num">' + faInt(nextProc.num) + '</span></a>');
    todo.push('<a class="todo-item" href="#/quiz"><span class="todo-item__ico" aria-hidden="true">📝</span><span>آزمون ۱۰ پرسشی سریع</span><span class="todo-item__num">⏱</span></a>');
    if (!todo.length) todo.push('<a class="todo-item" href="#/matrix"><span class="todo-item__ico" aria-hidden="true">🎉</span><span>همه‌چیز به‌روز است — ماتریس را ببینید</span></a>');

    var roadmap = DATA.roadmap.map(function (st) {
      var done = stageDone(st);
      return '<div class="stage' + (done ? ' stage--done' : '') + '">' +
        '<div class="stage__top"><span class="stage__num">' + faInt(st.num) + '</span><span class="badge ' + (done ? 'badge--success' : 'badge--outline') + '">' + (done ? 'انجام شد' : 'در جریان') + '</span></div>' +
        '<h3 class="stage__title">' + esc(st.title) + '</h3>' +
        '<p class="stage__desc">' + esc(st.desc) + '</p>' +
        '<p class="stage__goal">هدف: ' + esc(st.goal) + ' · حدود ' + faInt(st.minutes) + ' دقیقه</p>' +
        '<div class="stage__meta"><a class="btn btn--secondary btn--sm" href="' + st.route + '">' + esc(st.cta) + '</a></div>' +
        '</div>';
    }).join('');

    return '' +
      '<section class="hero">' +
        '<p class="page-kicker">' + esc(DATA.meta.edition) + '</p>' +
        '<h1>راهنمای تعاملی آفلاین PMBOK® ویرایش هشتم</h1>' +
        '<p class="hero-sub">۶ اصل کلیدی، ۵ حوزهٔ تمرکز، ۷ حوزهٔ عملکرد و همهٔ ۴۰ فرآیند در یک ماتریس تعاملی؛ به‌همراه فلش‌کارت لایتنر، آزمون، بانک غلط‌ها، دانش‌نامه و نمای چاپ — ۱۰۰٪ آفلاین و بدون هیچ درخواست اینترنتی.</p>' +
        '<div class="hero-badges">' +
          '<span class="badge badge--accent">۶ اصل</span>' +
          '<span class="badge badge--accent">۵ حوزهٔ تمرکز</span>' +
          '<span class="badge badge--accent">۷ حوزهٔ عملکرد</span>' +
          '<span class="badge badge--accent">۴۰ فرآیند</span>' +
          '<span class="badge badge--outline">' + faInt(DATA.flashcards.length) + ' فلش‌کارت</span>' +
          '<span class="badge badge--outline">' + faInt(DATA.quiz.length) + ' پرسش</span>' +
        '</div>' +
        '<div class="hero-cta">' +
          '<button class="btn btn--primary btn--lg" type="button" data-action="quick-start">⏱ شروع سریع ۱۰ دقیقه‌ای</button>' +
          '<a class="btn btn--secondary btn--lg" href="#/matrix">🧮 ماتریس ۴۰ فرآیند</a>' +
          '<a class="btn btn--ghost btn--lg" href="#/principles">🧭 از صفر: ۶ اصل کلیدی</a>' +
        '</div>' +
        '<p class="hero-note">' + esc(DATA.meta.disclaimer) + '</p>' +
      '</section>' +

      '<div class="grid grid--4 block-gap">' +
        statCard('تسلط کلی', pct(m.overall), '', 'وزن‌دار: فرآیند ۴۵٪ · کارت ۳۰٪ · آزمون ۲۵٪', '🎯', 'stat-card--accent') +
        statCard('فرآیندهای آموخته‌شده', faInt(m.learned), 'از ۴۰', 'ماتریس ۷ × ۵', '🧩') +
        statCard('زنجیرهٔ مطالعه', faInt(streak), 'روز', streak > 0 ? 'امروز فعال بوده‌اید' : 'با یک مرور کوتاه شروع کنید', '🔥') +
        statCard('فلش‌کارت‌های سررسید', faInt(due), 'کارت', 'از ' + faInt(DATA.flashcards.length) + ' کارت', '🗂') +
      '</div>' +

      '<div class="grid grid--2 block-gap">' +
        '<section class="card">' +
          '<div class="card__header"><div><h2 class="card__title">نقشهٔ تسلط</h2><p class="card__desc">سه مؤلفهٔ تسلط و سهم هرکدام در نمرهٔ کلی</p></div></div>' +
          '<div class="mastery">' +
            '<div class="mastery__ring" role="img" aria-label="تسلط کلی ' + pct(m.overall) + '">' +
              '<svg viewBox="0 0 132 132"><circle class="ring-bg" cx="66" cy="66" r="' + r + '"></circle>' +
              '<circle class="ring-fg" cx="66" cy="66" r="' + r + '" stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"></circle></svg>' +
              '<div class="mastery__ring-label"><div><strong>' + pct(m.overall) + '</strong><span>تسلط کلی</span></div></div>' +
            '</div>' +
            '<div>' +
              '<div class="bar-row"><span class="bar-row__label">فرآیندهای آموخته‌شده</span><span class="bar-row__track"><span class="bar-row__fill" style="display:block;inline-size:' + clamp(m.procPct, 0, 100) + '%"></span></span><span class="bar-row__value">' + faInt(m.learned) + '/۴۰</span></div>' +
              '<div class="bar-row"><span class="bar-row__label">کارت‌های جعبهٔ ۴ و ۵</span><span class="bar-row__track"><span class="bar-row__fill bar-row__fill--2" style="display:block;inline-size:' + clamp(m.cardPct, 0, 100) + '%"></span></span><span class="bar-row__value">' + faInt(m.box4) + '/' + faInt(DATA.flashcards.length) + '</span></div>' +
              '<div class="bar-row"><span class="bar-row__label">بهترین نتیجهٔ آزمون</span><span class="bar-row__track"><span class="bar-row__fill bar-row__fill--3" style="display:block;inline-size:' + clamp(m.quizPct, 0, 100) + '%"></span></span><span class="bar-row__value">' + (state.quiz.bestPct !== null ? pct(state.quiz.bestPct) : '—') + '</span></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section class="card">' +
          '<div class="card__header"><div><h2 class="card__title">امروز چه کار کنم؟</h2><p class="card__desc">گام‌های بعدی پیشنهادی بر پایهٔ وضعیت شما</p></div></div>' +
          '<div class="todo-list">' + todo.join('') + '</div>' +
        '</section>' +
      '</div>' +

      '<section class="block-gap">' +
        '<div class="page-head" style="margin-block-end: var(--space-3)"><div><h2 class="section-title" style="margin:0">نقشهٔ راه از صفر تا تسلط</h2><p class="page-desc">شش ایستگاه؛ هر ایستگاه با یک معیار عینی «انجام شد» می‌شود.</p></div></div>' +
        '<div class="roadmap">' + roadmap + '</div>' +
      '</section>' +

      '<section class="card block-gap">' +
        '<div class="card__header"><div><h2 class="card__title">درباره و اعتبار</h2><p class="card__desc">منبع، مجوز و محدودیت‌ها</p></div></div>' +
        '<ul>' + DATA.sources.lines.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>' +
        '<p class="muted small" style="margin-block-start: var(--space-3)">فایل‌های صوتی/PDF اصلی در بستهٔ برنامه قرار ندارند؛ برنامه فقط شامل HTML/CSS/JS فارسی و فونت محلی است. <a href="https://mehdiaskari.ir" target="_blank" rel="noopener">mehdiaskari.ir</a></p>' +
      '</section>';
  }

  /* ------------------------------ ماتریس ---------------------------------- */
  function processChip(p, compact) {
    var learned = !!state.learned[p.id];
    return '<button type="button" class="p-chip' + (learned ? ' is-learned' : '') + '" data-action="open-process" data-id="' + p.id + '" data-domain="' + p.domain + '" aria-label="فرآیند ' + faInt(p.num) + ': ' + esc(p.fa) + '">' +
      '<span class="p-chip__num">' + faInt(p.num) + '</span>' +
      '<span class="p-chip__title">' + esc(p.fa) + '</span>' +
      (learned ? '<span class="p-chip__check" aria-label="آموخته‌شده">✓</span>' : '') +
      '</button>';
  }

  function viewMatrix() {
    var doms = matrixFilter.domain === 'all' ? DATA.domains : DATA.domains.filter(function (d) { return d.id === matrixFilter.domain; });
    var areas = matrixFilter.area === 'all' ? DATA.focusAreas : DATA.focusAreas.filter(function (a) { return a.id === matrixFilter.area; });
    var list = DATA.processes.filter(function (p) {
      if (matrixFilter.domain !== 'all' && p.domain !== matrixFilter.domain) return false;
      if (matrixFilter.area !== 'all' && p.area !== matrixFilter.area) return false;
      return true;
    });

    function cellProcesses(domId, areaId) {
      return list.filter(function (p) { return p.domain === domId && p.area === areaId; });
    }

    // Desktop grid
    var grid = '<div class="matrix__corner"><strong>حوزهٔ عملکرد / حوزهٔ تمرکز</strong><span>۷ حوزه × ۵ حوزه</span></div>' +
      areas.map(function (a) {
        return '<div class="matrix__area"><strong>' + esc(a.title) + '</strong><span>' + esc(a.en) + ' · ' + faInt(a.count) + ' فرآیند</span></div>';
      }).join('');
    doms.forEach(function (d) {
      var learnedAll = DATA.processes.filter(function (p) { return p.domain === d.id && state.learned[p.id]; }).length;
      grid += '<div class="matrix__domain" data-domain="' + d.id + '">' +
        '<span class="m-ico" aria-hidden="true">' + d.icon + '</span>' +
        '<div><strong>' + esc(d.title) + '</strong><span>' + esc(d.en) + ' · ' + faInt(d.count) + ' · ' + faInt(learnedAll) + ' آموخته</span></div>' +
        '</div>';
      areas.forEach(function (a) {
        var ps = cellProcesses(d.id, a.id);
        if (!ps.length) { grid += '<div class="matrix__cell matrix__cell--empty">—</div>'; return; }
        grid += '<div class="matrix__cell" data-domain="' + d.id + '"><span class="matrix__cell-n">' + faInt(ps.length) + ' فرآیند</span>' + ps.map(function (p) { return processChip(p); }).join('') + '</div>';
      });
    });

    // Mobile list
    var mobile = doms.map(function (d) {
      var ds = list.filter(function (p) { return p.domain === d.id; });
      if (!ds.length) return '';
      var groups = areas.map(function (a) {
        var ps = ds.filter(function (p) { return p.area === a.id; });
        if (!ps.length) return '';
        return '<div class="m-area-group"><p class="m-area-label">' + esc(a.title) + ' (' + faInt(ps.length) + ')</p><div class="m-list">' + ps.map(function (p) { return processChip(p, true); }).join('') + '</div></div>';
      }).join('');
      var learnedHere = ds.filter(function (p) { return state.learned[p.id]; }).length;
      return '<section class="m-domain-card" data-domain="' + d.id + '">' +
        '<div class="m-domain-head"><span aria-hidden="true">' + d.icon + '</span><strong>' + esc(d.title) + '</strong><span>' + faInt(learnedHere) + ' از ' + faInt(ds.length) + ' آموخته‌شده</span></div>' +
        groups + '</section>';
    }).join('');

    var domainChips = '<span class="filter-label">حوزهٔ عملکرد:</span>' +
      '<button type="button" class="filter-chip" data-action="filter-domain" data-domain="all" aria-pressed="' + (matrixFilter.domain === 'all') + '">همه</button>' +
      doms.map(function (d) {
        return '<button type="button" class="filter-chip" data-action="filter-domain" data-domain="' + d.id + '" data-dom="' + d.id + '" aria-pressed="' + (matrixFilter.domain === d.id) + '"><span class="dot"></span>' + esc(d.title) + '</button>';
      }).join('');
    // رنگ نقطهٔ هر تراشهٔ حوزهٔ عملکرد
    var areaChips = '<span class="filter-label" style="margin-inline-start:8px">حوزهٔ تمرکز:</span>' +
      '<button type="button" class="filter-chip" data-action="filter-area" data-area="all" aria-pressed="' + (matrixFilter.area === 'all') + '">همه</button>' +
      areas.map(function (a) {
        return '<button type="button" class="filter-chip" data-action="filter-area" data-area="' + a.id + '" aria-pressed="' + (matrixFilter.area === a.id) + '">' + esc(a.title) + ' <span class="muted">' + faInt(a.count) + '</span></button>';
      }).join('');

    var filterActive = matrixFilter.domain !== 'all' || matrixFilter.area !== 'all';
    var learnedInList = list.filter(function (p) { return state.learned[p.id]; }).length;

    return '' +
      '<div class="page-head">' +
        '<div><p class="page-kicker">۷ حوزهٔ عملکرد × ۵ حوزهٔ تمرکز</p><h1>ماتریس تعاملی ۴۰ فرآیند</h1>' +
        '<p class="page-desc">روی هر فرآیند بزنید تا کارت آموزشی آن باز شود: هدف، توضیح ساده، مثال ایرانی، ورودی‌ها، ابزارها، خروجی‌ها، چک‌لیست و نام آن در ویرایش ششم. فرآیندها را می‌توانید «آموخته‌شده» علامت بزنید.</p></div>' +
        '<div class="page-actions">' +
          (filterActive ? '<button class="btn btn--ghost btn--sm" type="button" data-action="clear-filters">پاک‌کردن فیلترها</button>' : '') +
          '<a class="btn btn--secondary btn--sm" href="#/principles">۶ اصل کلیدی</a>' +
        '</div>' +
      '</div>' +

      clusterMapHtml() +
      '<div class="matrix-filters" role="group" aria-label="فیلتر ماتریس">' + domainChips + areaChips + '</div>' +
      '<div class="matrix-meta">' +
        '<span class="badge badge--accent">نمایش ' + faInt(list.length) + ' از ۴۰ فرآیند</span>' +
        '<span class="badge badge--success">' + faInt(learnedInList) + ' آموخته‌شده در این نما</span>' +
        '<span class="badge badge--outline">' + (filterActive ? 'فیلتر فعال' : 'بدون فیلتر') + '</span>' +
      '</div>' +

      '<div class="matrix-scroll"><div class="matrix" role="table" aria-label="ماتریس ۴۰ فرآیند" style="grid-template-columns: 196px repeat(' + areas.length + ', minmax(0, 1fr))">' + grid + '</div></div>' +
      '<div class="matrix-mobile">' + (mobile || '<div class="empty"><h4 class="empty__title">فرآیندی با این فیلتر پیدا نشد</h4><p class="empty__text">فیلترها را پاک کنید.</p></div>') + '</div>' +

      '<div class="legend">' +
        '<span><span class="sw" style="background:var(--success-soft)"></span>آموخته‌شده</span>' +
        '<span><span class="sw" style="background:var(--surface)"></span>در انتظار یادگیری</span>' +
        '<span>راهنما: «پایش و کنترل» هم‌زمان با اجرا جریان دارد و حوزه‌های تمرکز مرحله‌های متوالی نیستند.</span>' +
      '</div>';
  }

  /* --------------------------- مودال فرآیند ------------------------------- */
  function processModalHtml(p) {
    var d = domainById[p.domain], a = areaById[p.area];
    var learned = !!state.learned[p.id];
    var bm = isBookmarked('process', p.id);
    function ul(arr) { return '<ul>' + arr.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }
    return '' +
      '<div class="modal__header">' +
        '<div>' +
          '<div class="process-modal__meta">' +
            '<span class="badge badge--accent" data-domain="' + p.domain + '">فرآیند ' + faInt(p.num) + '</span>' +
            '<span class="badge" style="background:var(--dom-soft);color:var(--dom)">' + d.icon + ' ' + esc(d.title) + '</span>' +
            '<span class="badge badge--outline">' + esc(a.title) + '</span>' +
            (learned ? '<span class="badge badge--success">✓ آموخته‌شده</span>' : '') +
          '</div>' +
          '<h2 class="modal__title" id="pm-title">' + esc(p.fa) + '</h2>' +
          '<span class="p-en">' + esc(p.en) + '</span>' +
          '<span class="p-was">جانشین در ویرایش ششم/هفتم: ' + esc(p.was) + '</span>' +
        '</div>' +
        '<button type="button" class="modal__close" data-action="close-modal" aria-label="بستن">✕</button>' +
      '</div>' +
      '<div class="modal__body">' +
        '<h4>هدف فرآیند</h4><p>' + esc(p.purpose) + '</p>' +
        '<h4>به زبان ساده</h4><p>' + esc(p.plain) + '</p>' +
        '<h4>مثال کاربردی</h4><p>' + esc(p.example) + '</p>' +
        processFlowHtml(p, d) +
        '<h4>چک‌لیست اجرایی</h4>' +
        '<ul class="p-checklist' + (learned ? ' is-learned' : '') + '">' + p.checklist.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' +
        '<div class="p-tip"><strong>نکتهٔ آزمون و کاربرد</strong>' + esc(p.tip) + '</div>' +
      '</div>' +
      '<div class="modal__footer">' +
        '<button type="button" class="btn btn--secondary bookmark-btn' + (bm ? ' is-on' : '') + '" data-action="bookmark" data-type="process" data-id="' + p.id + '" aria-pressed="' + bm + '">' + (bm ? '★ نشان‌شده' : '☆ نشان‌کردن') + '</button>' +
        '<button type="button" class="btn ' + (learned ? 'btn--secondary' : 'btn--primary') + '" data-action="toggle-learned" data-id="' + p.id + '">' + (learned ? 'برداشتن علامت آموخته‌شده' : 'علامت‌گذاری به‌عنوان آموخته‌شده') + '</button>' +
        '<button type="button" class="btn btn--ghost" data-action="close-modal">بستن</button>' +
      '</div>';
  }

  function openProcessModal(id, fromRoute) {
    var p = procById[id];
    if (!p) return;
    var root = document.getElementById('modal-root');
    var dlg = document.getElementById('process-dialog');
    if (!dlg) {
      root.innerHTML = '<dialog class="modal process-modal" id="process-dialog" aria-labelledby="pm-title"></dialog>';
      dlg = document.getElementById('process-dialog');
      dlg.addEventListener('close', function () {
        var was = openProcessId;
        openProcessId = null;
        if (currentRoute.name === 'process' && location.hash.indexOf('#/process/') === 0) {
          if (location.hash === '#/process/' + was) { go('#/matrix'); }
        }
      });
      dlg.addEventListener('click', function (ev) { if (ev.target === dlg) { try { dlg.close(); } catch (e) {} } });
    }
    dlg.innerHTML = processModalHtml(p);
    openProcessId = id;
    if (!dlg.open) { try { dlg.showModal(); } catch (e) { dlg.setAttribute('open', ''); } }
    if (!fromRoute && location.hash !== '#/process/' + id) {
      // push a route so back/Esc and deep links work; render() will call openProcessModal again harmlessly
      location.hash = '#/process/' + id;
    }
  }

  function refreshProcessModal() {
    var dlg = document.getElementById('process-dialog');
    if (dlg && dlg.open && openProcessId && procById[openProcessId]) dlg.innerHTML = processModalHtml(procById[openProcessId]);
  }
  function updateChips() {
    document.querySelectorAll('.p-chip[data-action="open-process"]').forEach(function (el) {
      var id = el.getAttribute('data-id');
      var learned = !!state.learned[id];
      el.classList.toggle('is-learned', learned);
      var check = el.querySelector('.p-chip__check');
      if (learned && !check) {
        var s = document.createElement('span'); s.className = 'p-chip__check'; s.setAttribute('aria-label', 'آموخته‌شده'); s.textContent = '✓'; el.appendChild(s);
      } else if (!learned && check) { check.parentNode.removeChild(check); }
    });
  }

  function openInfoModal(title, html) {
    var root = document.getElementById('modal-root');
    root.innerHTML = '<dialog class="modal" id="info-dialog" aria-labelledby="info-title">' +
      '<div class="modal__header"><div><h2 class="modal__title" id="info-title">' + esc(title) + '</h2></div>' +
      '<button type="button" class="modal__close" data-action="close-modal" aria-label="بستن">✕</button></div>' +
      '<div class="modal__body">' + html + '</div>' +
      '<div class="modal__footer"><button type="button" class="btn btn--secondary" data-action="close-modal">بستن</button></div></dialog>';
    var dlg = document.getElementById('info-dialog');
    dlg.addEventListener('close', function () { if (document.getElementById('modal-root').firstChild === dlg) document.getElementById('modal-root').innerHTML = ''; });
    dlg.showModal();
  }

  /* ------------------------------ اصول ------------------------------------ */
  function viewPrinciples(route) {
    var targetId = route.params ? route.params.get('id') : null;
    var cards = DATA.principles.map(function (p) {
      var bm = isBookmarked('principle', p.id);
      return '<article class="card principle-card' + (targetId === p.id ? ' is-target' : '') + '" id="' + p.id + '">' +
        '<div class="principle-head">' +
          '<span class="principle-ico" aria-hidden="true">' + p.icon + '</span>' +
          '<div style="flex:1;min-inline-size:0"><span class="badge badge--accent">اصل ' + faInt(p.num) + '</span>' +
          '<h3>' + esc(p.title) + '</h3><span class="p-en">' + esc(p.en) + '</span></div>' +
          '<button type="button" class="btn btn--ghost btn--sm bookmark-btn' + (bm ? ' is-on' : '') + '" data-action="bookmark" data-type="principle" data-id="' + p.id + '" aria-pressed="' + bm + '" aria-label="نشان‌کردن اصل">' + (bm ? '★' : '☆') + '</button>' +
        '</div>' +
        '<p class="p-summary">' + esc(p.summary) + '</p>' +
        '<div class="p-why"><strong>چرا مهم است؟</strong>' + esc(p.why) + '</div>' +
        '<div class="p-absence"><strong>نشانه‌ی نبودنش</strong>' + esc(p.absence) + '</div>' +
        ((p.keyIdeas && p.keyIdeas.length) ? '<ul class="p-ideas">' + p.keyIdeas.map(function (k) { return '<li>' + esc(k) + '</li>'; }).join('') + '</ul>' : '') +
        '<div class="p-tip"><strong>نکتهٔ عملی</strong>' + esc(p.tip) + '</div>' +
        '<div class="p-question"><strong>پرسش برای خودآزمایی</strong>' + esc(p.question) + '</div>' +
        '</article>';
    }).join('');

    var acronym = '<div class="acronym">' + DATA.acronym.items.map(function (it) {
      return '<span class="acronym__item"><span class="acronym__letter">' + it.letter + '</span><span><strong>' + esc(it.title) + '</strong> — ' + esc(it.fa) + '</span></span>';
    }).join('') + '</div>';

    return '' +
      '<div class="page-head">' +
        '<div><p class="page-kicker">«چرا» — ارزش‌ها و رفتارهای مورد انتظار</p><h1>۶ اصل کلیدی ویرایش هشتم</h1>' +
        '<p class="page-desc">اصول، چراییِ پشت هر تصمیم‌اند و در هر رویکردی (پیش‌بینانه، انطباقی، ترکیبی) کاربرد دارند. ویرایش هشتم ۱۲ اصل ویرایش هفتم را در ۶ اصل فشرده کرده و دو اصل تازه افزوده است.</p>' +
        '<p class="small muted" style="margin-block-start:8px">' + esc(DATA.acronym.label) + ':</p>' + acronym + '</div>' +
        '<div class="page-actions"><a class="btn btn--secondary btn--sm" href="#/changes">تغییرات ۶ ← ۷ ← ۸</a><a class="btn btn--secondary btn--sm" href="#/matrix">ماتریس ۴۰ فرآیند</a></div>' +
      '</div>' +
      principlesMapHtml(targetId) +
      '<div class="grid grid--2">' + cards + '</div>';
  }

  /* ------------------------------ تغییرات --------------------------------- */
  function viewChanges() {
    var rows = DATA.changes.map(function (c) {
      return '<tr>' +
        '<td data-label="موضوع" class="table__strong">' + esc(c.aspect) + '</td>' +
        '<td data-label="ویرایش ششم" class="col-6">' + esc(c.sixth) + '</td>' +
        '<td data-label="ویرایش هفتم" class="col-7">' + esc(c.seventh) + '</td>' +
        '<td data-label="ویرایش هشتم" class="col-8">' + esc(c.eighth) + '</td>' +
        '</tr>';
    }).join('');
    var summary = DATA.changesSummary.map(function (s) {
      return '<div class="card summary-card"><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></div>';
    }).join('');
    return '' +
      '<div class="page-head">' +
        '<div><p class="page-kicker">از ۴۹ فرآیند به ۴۰ فرآیند · از ۱۲ اصل به ۶ اصل · از ۸ حوزهٔ عملکرد به ۷ حوزهٔ عملکرد</p><h1>تغییرات ویرایش ۶ ← ۷ ← ۸</h1>' +
        '<p class="page-desc">' + esc(DATA.changesIntro) + '</p></div>' +
        '<div class="page-actions"><a class="btn btn--secondary btn--sm" href="#/principles">۶ اصل کلیدی</a><a class="btn btn--secondary btn--sm" href="#/handbook">نمای چاپ</a></div>' +
      '</div>' +
      '<section class="card evo-card" aria-labelledby="evo-title">' +
        '<div class="card__header"><div><h2 class="card__title" id="evo-title">پل تحول: ویرایش ۶ ← ۷ ← ۸</h2><p class="card__desc">سه نسل استاندارد در یک نگاه؛ از فرآیندمحوری تجویزی به اصول + حوزه‌های عملکرد + ۴۰ فرآیند غیرتجویزی.</p></div><span class="badge badge--accent">۲۰۱۷ ← ۲۰۲۵</span></div>' +
        '<div class="pmap-scroll">' + evolutionSvg() + '</div>' +
        '<p class="small muted evo-note" style="margin-block-start:10px">ویرایش ۷ (PMBOK 7، سال ۲۰۲۱) در متن اصلی خود فرآیندی ندارد و فقط <strong>۱۲ اصل</strong> و <strong>۸ حوزهٔ عملکرد</strong> را معرفی می‌کند؛ <strong>۴۹ فرآیند</strong> متعلق به راهنمای جداگانهٔ <span dir="ltr" style="white-space:nowrap">Process Groups: A Practice Guide</span> است، نه خودِ ویرایش ۷. ویرایش ۸ همین ۴۹ فرآیند را به ۴۰ فرآیند تکامل‌یافته کاهش داده است.</p>' +
      '</section>' +
      '<div class="grid grid--4 block-gap">' + summary + '</div>' +
      '<div class="table-wrap block-gap">' +
        '<table class="table table--stack table--changes">' +
          '<thead><tr><th scope="col">موضوع</th><th scope="col">ویرایش ششم (۲۰۱۷)</th><th scope="col">ویرایش هفتم (۲۰۲۱)</th><th scope="col">ویرایش هشتم (۲۰۲۵)</th></tr></thead>' +
          '<tbody>' + rows + '</tbody>' +
        '</table>' +
      '</div>' +
      '<div class="notice notice--accent block-gap"><span aria-hidden="true">ℹ️</span><div>ویرایش هشتم (ANSI/PMI 99-001-2025) در نوامبر ۲۰۲۵ منتشر شد و نگاه «۴۰ فرآیند تکامل‌یافتهٔ غیرتجویزی» را با اصول و حوزه‌های عملکرد ترکیب می‌کند. جزئیات بیشتر در دانش‌نامهٔ <a href="#/article/lifecycle">چرخهٔ عمر و رویکردها</a> و <a href="#/article/tailoring">متناسب‌سازی</a> آمده است.</div></div>';
  }

  /* ------------------------------ فلش‌کارت -------------------------------- */
  var LEITNER_LABEL = { 1: 'جعبهٔ ۱ — مرور ۱۰ دقیقه‌ای', 2: 'جعبهٔ ۲ — مرور روزانه', 3: 'جعبهٔ ۳ — مرور ۳ روزه', 4: 'جعبهٔ ۴ — مرور هفته‌ای', 5: 'جعبهٔ ۵ — مرور دو هفته‌ای' };

  function buildFlashQueue() {
    var list = DATA.flashcards.filter(function (c) {
      if (flashTag !== 'all' && c.tag !== flashTag) return false;
      if (flashFilter === 'due' && !isDue(c)) return false;
      return true;
    });
    flashQueue = list.map(function (c) { return c.id; });
    if (flashIndex >= flashQueue.length) flashIndex = 0;
    if (flashIndex < 0) flashIndex = 0;
  }

  function flashBoxCounts() {
    var boxes = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, new: 0 };
    DATA.flashcards.forEach(function (c) {
      var s = state.cards[c.id];
      if (!s) boxes.new++; else boxes[clamp(s.box || 1, 1, 5)]++;
    });
    return boxes;
  }

  function viewFlashcards(route) {
    buildFlashQueue();
    var boxes = flashBoxCounts();
    var due = dueCount();
    var currentId = flashQueue[flashIndex];
    var current = currentId ? cardById[currentId] : null;
    var st = current ? state.cards[current.id] : null;
    var box = st ? clamp(st.box || 1, 1, 5) : 1;

    var boxDots = '<div class="flash-card__box" title="جعبهٔ لایتنر">' + [1, 2, 3, 4, 5].map(function (b) { return '<span class="box-dot' + (b <= box ? ' is-on' : '') + '"></span>'; }).join('') + '<span class="small muted" style="margin-inline-start:4px">' + faInt(box) + '/۵</span></div>';

    var stage = '';
    if (!current) {
      stage = '<div class="empty">' +
        '<span class="empty__icon" aria-hidden="true">🗂</span>' +
        '<h4 class="empty__title">' + (flashFilter === 'due' ? 'همهٔ کارت‌های سررسید مرور شدند' : 'کارتی با این فیلتر پیدا نشد') + '</h4>' +
        '<p class="empty__text">' + (flashFilter === 'due' ? 'می‌توانید همهٔ کارت‌ها را مرور کنید یا تا سررسید بعدی صبر کنید.' : 'فیلتر دسته را عوض کنید.') + '</p>' +
        (flashFilter === 'due' ? '<button type="button" class="btn btn--primary" data-action="flash-filter" data-filter="all">مرور همهٔ کارت‌ها</button>' : '') +
        '</div>';
    } else {
      stage = '<div class="flash-stage">' +
        '<p class="flash-progress">کارت ' + faInt(flashIndex + 1) + ' از ' + faInt(flashQueue.length) + ' · سررسید کل: ' + faInt(due) + '</p>' +
        '<div class="flash-card' + (flashFlipped ? ' is-flipped' : '') + '" role="button" tabindex="0" data-action="flash-flip" aria-label="کارت فلش: برای دیدن پاسخ کلیک کنید">' +
          '<span class="badge badge--accent flash-card__tag">' + esc(current.tag) + '</span>' + boxDots +
          '<span class="flash-card__label">' + (flashFlipped ? 'پاسخ' : 'پرسش') + '</span>' +
          '<div class="flash-card__front">' + esc(current.front) + '</div>' +
          (flashFlipped ? '<div class="flash-card__sep"></div><div class="flash-card__back">' + esc(current.back) + '</div>' : '<p class="flash-card__hint">برای دیدن پاسخ کلیک کنید یا <kbd>Space</kbd> را بزنید</p>') +
        '</div>' +
        '<div class="rate-row">' +
          '<button type="button" class="rate-btn rate-btn--again" data-action="flash-rate" data-rate="again"' + (flashFlipped ? '' : ' disabled') + '><span>نمی‌دانم</span><kbd>1</kbd></button>' +
          '<button type="button" class="rate-btn rate-btn--hard" data-action="flash-rate" data-rate="hard"' + (flashFlipped ? '' : ' disabled') + '><span>سخت</span><kbd>2</kbd></button>' +
          '<button type="button" class="rate-btn rate-btn--good" data-action="flash-rate" data-rate="good"' + (flashFlipped ? '' : ' disabled') + '><span>خوب</span><kbd>3</kbd></button>' +
          '<button type="button" class="rate-btn rate-btn--easy" data-action="flash-rate" data-rate="easy"' + (flashFlipped ? '' : ' disabled') + '><span>آسان</span><kbd>4</kbd></button>' +
        '</div>' +
        '<div class="cluster">' +
          '<button type="button" class="btn btn--ghost btn--sm" data-action="flash-prev">← کارت قبل</button>' +
          '<button type="button" class="btn btn--ghost btn--sm" data-action="flash-next">کارت بعد →</button>' +
        '</div>' +
        '<p class="small muted">جعبهٔ فعلی: ' + esc(LEITNER_LABEL[box]) + (st ? ' · ' + faInt(st.seen || 0) + ' بار مرور شده' : ' · کارت تازه') + '</p>' +
        '</div>';
    }

    var tagOpts = '<option value="all"' + (flashTag === 'all' ? ' selected' : '') + '>همهٔ دسته‌ها</option>' +
      CARD_TAGS.map(function (t) { return '<option value="' + esc(t) + '"' + (flashTag === t ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('');

    return '' +
      '<div class="page-head">' +
        '<div><p class="page-kicker">مرور فاصله‌دار با جعبه‌های لایتنر (۱ تا ۵)</p><h1>فلش‌کارت‌ها</h1>' +
        '<p class="page-desc">کارت را برگردانید و صادقانه امتیاز بدهید: «نمی‌دانم» کارت را به جعبهٔ ۱ برمی‌گرداند؛ «خوب» و «آسان» آن را به جعبهٔ بالاتر می‌برند تا دیرتر تکرار شود. همهٔ وضعیت در همین مرورگر ذخیره می‌شود.</p></div>' +
        '<div class="page-actions"><span class="badge badge--accent">' + faInt(DATA.flashcards.length) + ' کارت</span><span class="badge badge--outline">' + faInt(due) + ' سررسید</span></div>' +
      '</div>' +

      '<div class="deck-stats">' +
        '<div class="deck-box deck-box--due"><strong>' + faInt(due) + '</strong><span>سررسید امروز</span></div>' +
        '<div class="deck-box"><strong>' + faInt(boxes.new) + '</strong><span>کارت تازه</span></div>' +
        [1, 2, 3, 4, 5].map(function (b) {
          return '<div class="deck-box"><strong>' + faInt(boxes[b]) + '</strong><span>جعبهٔ ' + faInt(b) + '</span></div>';
        }).join('') +
      '</div>' +

      '<div class="deck-controls">' +
        '<div class="segmented" role="group" aria-label="فیلتر کارت‌ها">' +
          '<button type="button" class="segmented__btn" data-action="flash-filter" data-filter="due" aria-pressed="' + (flashFilter === 'due') + '">فقط سررسید</button>' +
          '<button type="button" class="segmented__btn" data-action="flash-filter" data-filter="all" aria-pressed="' + (flashFilter === 'all') + '">همهٔ کارت‌ها</button>' +
        '</div>' +
        '<span class="select-wrap"><label class="sr-only" for="flash-tag">دسته‌بندی کارت</label><select id="flash-tag" class="select">' + tagOpts + '</select></span>' +
      '</div>' +
      stage;
  }

  function flipFlash() { flashFlipped = !flashFlipped; render(); }
  function nextFlash(step) {
    buildFlashQueue();
    if (!flashQueue.length) return;
    flashFlipped = false;
    flashIndex = (flashIndex + step + flashQueue.length) % flashQueue.length;
    render();
  }
  function rateFlash(rating) {
    if (!flashFlipped) return;
    buildFlashQueue();
    var id = flashQueue[flashIndex];
    if (!id) return;
    var prev = state.cards[id] || { box: 1, seen: 0 };
    var box = clamp(prev.box || 1, 1, 5);
    var now = Date.now();
    var newBox, due;
    if (rating === 'again') { newBox = 1; due = now + 5 * 60 * 1000; }
    else if (rating === 'hard') { newBox = box; due = now + Math.max(10 * 60 * 1000, Math.round(LEITNER[box] / 2)); }
    else if (rating === 'good') { newBox = Math.min(5, box + 1); due = now + LEITNER[newBox]; }
    else { newBox = Math.min(5, box + 2); due = now + LEITNER[newBox]; }
    state.cards[id] = { box: newBox, due: due, seen: (prev.seen || 0) + 1, last: now, lastRate: rating };
    touchActivity(1);
    if (qs.active) qs.cards++;
    save();
    flashFlipped = false;
    if (flashFilter === 'all') {
      buildFlashQueue();
      if (flashQueue.length) flashIndex = (flashIndex + 1) % flashQueue.length;
    }
    render();
  }

  /* ------------------------------ آزمون ----------------------------------- */
  function startQuiz(mode) {
    var ids;
    if (mode === 'mistakes') ids = shuffle(wrongIds());
    else if (mode === 'quick') ids = shuffle(DATA.quiz.map(function (q) { return q.id; })).slice(0, 10);
    else ids = shuffle(DATA.quiz.map(function (q) { return q.id; }));
    if (!ids.length) { U.toast('پرسشی برای این حالت ندارید؛ ابتدا آزمون بدهید.', { type: 'info' }); return; }
    quizSession = { mode: mode, ids: ids, idx: 0, answers: [], correct: 0, finished: false, startedAt: Date.now() };
    if (currentRoute.name !== 'quiz') go('#/quiz'); else render();
  }

  function answerQuiz(index) {
    if (!quizSession || quizSession.finished) return;
    if (quizSession.answers[quizSession.idx] !== undefined) return;
    var q = quizById[quizSession.ids[quizSession.idx]];
    quizSession.answers[quizSession.idx] = index;
    var ok = index === q.answer;
    if (ok) {
      quizSession.correct++;
      delete state.quiz.wrong[q.id];
    } else {
      var w = state.quiz.wrong[q.id] || { count: 0 };
      w.count = (w.count || 0) + 1; w.at = Date.now(); w.lastAns = index;
      state.quiz.wrong[q.id] = w;
    }
    state.quiz.seen[q.id] = (state.quiz.seen[q.id] || 0) + 1;
    if (qs.active) qs.quiz++;
    touchActivity(1);
    save();
    render();
  }

  function nextQuiz() {
    if (!quizSession || quizSession.finished) return;
    if (quizSession.answers[quizSession.idx] === undefined) return;
    if (quizSession.idx + 1 < quizSession.ids.length) { quizSession.idx++; render(); }
    else finishQuiz();
  }

  function finishQuiz() {
    quizSession.finished = true;
    var total = quizSession.ids.length;
    var pctVal = Math.round(quizSession.correct / total * 100);
    state.quiz.lastPct = pctVal;
    state.quiz.bestPct = Math.max(state.quiz.bestPct === null ? 0 : state.quiz.bestPct, pctVal);
    state.quiz.attempts.unshift({ at: Date.now(), total: total, correct: quizSession.correct, pct: pctVal, mode: quizSession.mode });
    state.quiz.attempts = state.quiz.attempts.slice(0, 25);
    touchActivity(1);
    save();
    render();
  }

  function quizMessage(p) {
    if (p >= 85) return 'تسلط عالی! آمادهٔ آزمون هستید؛ مرور کوتاه کافی است.';
    if (p >= 70) return 'خوب بود. چند نکته را مرور کنید و به ۸۵٪ برسانید.';
    if (p >= 50) return 'در حد متوسط. بانک غلط‌ها را مرور کنید و دوباره بیازمایید.';
    return 'نیاز به مرور بیشتر دارید: اصول و ماتریس ۴۰ فرآیند را دوباره ببینید.';
  }

  function viewQuiz() {
    if (!quizSession) return quizStartHtml();
    if (quizSession.finished) return quizResultHtml();
    return quizRunnerHtml();
  }

  function quizStartHtml() {
    var wrong = wrongIds().length;
    var attempts = state.quiz.attempts || [];
    var last = attempts[0];
    return '' +
      '<div class="page-head">' +
        '<div><p class="page-kicker">سنجش یادگیری با پاسخ‌های توضیحی گام‌به‌گام</p><h1>آزمون</h1>' +
        '<p class="page-desc">' + faInt(DATA.quiz.length) + ' پرسش چهارگزینه‌ای از اصول، حوزه‌ها، حوزه‌های عملکرد، ۴۰ فرآیند، تغییرات ویرایش‌ها، ابزارها و محاسبات. هر پاسخ با توضیح کامل می‌آید و پاسخ‌های نادرست به «بانک غلط‌ها» می‌روند.</p></div>' +
        '<div class="page-actions">' +
          (state.quiz.bestPct !== null ? '<span class="badge badge--success">بهترین نتیجه: ' + pct(state.quiz.bestPct) + '</span>' : '') +
          (last ? '<span class="badge badge--outline">آخرین آزمون: ' + pct(last.pct) + ' (' + faInt(last.correct) + ' از ' + faInt(last.total) + ')</span>' : '') +
        '</div>' +
      '</div>' +
      '<div class="mode-grid">' +
        '<div class="mode-card"><h3>📝 آزمون کامل</h3><p>هر ' + faInt(DATA.quiz.length) + ' پرسش، با ترتیب تصادفی. برای سنجش نهایی و شبیه‌سازی آزمون.</p>' +
          '<button type="button" class="btn btn--primary" data-action="quiz-start" data-mode="all">شروع آزمون کامل</button></div>' +
        '<div class="mode-card"><h3>⚡ آزمون سریع</h3><p>۱۰ پرسش تصادفی برای مرور روزانهٔ ۱۰ دقیقه‌ای؛ مناسب بین جلسه‌های کار.</p>' +
          '<button type="button" class="btn btn--primary" data-action="quiz-start" data-mode="quick">شروع آزمون سریع</button></div>' +
        '<div class="mode-card"><h3>⚠️ مرور بانک غلط‌ها</h3><p>' + (wrong ? faInt(wrong) + ' پرسش در بانک غلط‌های شماست. با پاسخ درست، پرسش از بانک بیرون می‌رود.' : 'بانک غلط‌ها خالی است — بعد از آزمون، پرسش‌های نادرست اینجا جمع می‌شوند.') + '</p>' +
          '<button type="button" class="btn btn--secondary" data-action="quiz-start" data-mode="mistakes"' + (wrong ? '' : ' disabled') + '>شروع مرور غلط‌ها</button></div>' +
      '</div>' +
      (attempts.length ? '<section class="card block-gap"><h2 class="card__title" style="margin-block-end: var(--space-3)">تاریخچهٔ آزمون‌ها</h2>' +
        '<div class="table-wrap"><table class="table table--stack"><thead><tr><th scope="col">زمان</th><th scope="col">حالت</th><th scope="col">درست</th><th scope="col">درصد</th></tr></thead><tbody>' +
        attempts.slice(0, 8).map(function (at) {
          var d = new Date(at.at);
          var modeFa = at.mode === 'quick' ? 'سریع' : at.mode === 'mistakes' ? 'بانک غلط‌ها' : 'کامل';
          return '<tr><td data-label="زمان">' + U.formatJalali(d, { style: 'long' }) + ' — ' + U.toPersianDigits(pad2(d.getHours()) + ':' + pad2(d.getMinutes())) + '</td><td data-label="حالت">' + modeFa + '</td><td data-label="درست">' + faInt(at.correct) + ' از ' + faInt(at.total) + '</td><td data-label="درصد" class="table__strong">' + pct(at.pct) + '</td></tr>';
        }).join('') + '</tbody></table></div></section>' : '');
  }

  function quizRunnerHtml() {
    var s = quizSession;
    var q = quizById[s.ids[s.idx]];
    var answered = s.answers[s.idx];
    var hasAns = answered !== undefined;
    var total = s.ids.length;
    var progress = Math.round(s.idx / total * 100);
    var modeFa = s.mode === 'quick' ? 'آزمون سریع' : s.mode === 'mistakes' ? 'مرور بانک غلط‌ها' : 'آزمون کامل';
    var opts = q.options.map(function (opt, i) {
      var cls = 'quiz-opt';
      if (hasAns) {
        if (i === q.answer) cls += ' is-correct';
        else if (i === answered) cls += ' is-wrong';
      }
      return '<button type="button" class="' + cls + '" data-action="quiz-answer" data-index="' + i + '"' + (hasAns ? ' disabled' : '') + '>' +
        '<span class="opt-key">' + faInt(i + 1) + '</span><span>' + esc(opt) + '</span></button>';
    }).join('');
    var ok = hasAns && answered === q.answer;
    var feedback = hasAns ? '<div class="quiz-feedback ' + (ok ? 'quiz-feedback--ok' : 'quiz-feedback--bad') + '">' +
      '<h4>' + (ok ? '✅ پاسخ درست' : '❌ پاسخ نادرست — پاسخ درست: «' + esc(q.options[q.answer]) + '»') + '</h4>' +
      '<p><strong>توضیح:</strong> ' + esc(q.explain) + '</p></div>' : '';
    var isLast = s.idx + 1 >= total;
    return '' +
      '<div class="quiz-shell">' +
        '<div class="quiz-top">' +
          '<span class="badge badge--accent">' + modeFa + '</span>' +
          '<span class="badge badge--outline">' + esc(q.topic) + '</span>' +
          '<span class="tnum">پرسش ' + faInt(s.idx + 1) + ' از ' + faInt(total) + ' · درست: ' + faInt(s.correct) + '</span>' +
          '<button type="button" class="btn btn--ghost btn--sm" data-action="quiz-quit">خروج از آزمون</button>' +
        '</div>' +
        '<div class="quiz-bar"><div class="quiz-bar__fill" style="inline-size:' + progress + '%"></div></div>' +
        '<h2 class="quiz-q">' + esc(q.q) + '</h2>' +
        '<div class="quiz-options" role="group" aria-label="گزینه‌ها">' + opts + '</div>' +
        feedback +
        '<div class="quiz-actions">' +
          '<span class="small muted">میان‌بر: کلیدهای <kbd>1</kbd> تا <kbd>4</kbd> برای انتخاب، <kbd>Enter</kbd> برای بعدی</span>' +
          '<button type="button" class="btn btn--primary" data-action="quiz-next"' + (hasAns ? '' : ' disabled') + '>' + (isLast ? 'پایان و دیدن کارنامه' : 'پرسش بعدی →') + '</button>' +
        '</div>' +
      '</div>';
  }

  function quizResultHtml() {
    var s = quizSession;
    var total = s.ids.length;
    var p = Math.round(s.correct / total * 100);
    var wrongList = [];
    s.ids.forEach(function (qid, i) { if (s.answers[i] !== undefined && s.answers[i] !== quizById[qid].answer) wrongList.push(qid); });
    var listHtml = wrongList.map(function (qid) {
      var q = quizById[qid];
      return '<div class="mistake-card"><h3>' + esc(q.q) + '</h3>' +
        '<p class="small muted">پاسخ درست: <strong>' + esc(q.options[q.answer]) + '</strong></p>' +
        '<div class="mistake-explain">' + esc(q.explain) + '</div></div>';
    }).join('');
    return '' +
      '<div class="quiz-shell">' +
        '<div class="card quiz-result">' +
          '<p class="page-kicker">کارنامهٔ آزمون</p>' +
          '<p class="quiz-result__pct">' + pct(p) + '</p>' +
          '<p class="quiz-result__score">' + faInt(s.correct) + ' پاسخ درست از ' + faInt(total) + ' پرسش</p>' +
          '<p class="quiz-result__msg">' + quizMessage(p) + '</p>' +
          '<div class="quiz-result__actions">' +
            '<button type="button" class="btn btn--primary" data-action="quiz-start" data-mode="' + esc(s.mode) + '">آزمون دوباره</button>' +
            (wrongIds().length ? '<button type="button" class="btn btn--secondary" data-action="quiz-start" data-mode="mistakes">مرور غلط‌ها (' + faInt(wrongIds().length) + ')</button>' : '') +
            '<button type="button" class="btn btn--ghost" data-action="quiz-quit">بازگشت به صفحهٔ آزمون</button>' +
          '</div>' +
        '</div>' +
        (wrongList.length ? '<section class="block-gap"><h2 class="section-title">پرسش‌های نادرست این آزمون</h2><div class="stack">' + listHtml + '</div></section>' : '') +
      '</div>';
  }

  /* ----------------------------- بانک غلط‌ها ------------------------------- */
  function viewMistakes() {
    var ids = wrongIds();
    if (!ids.length) {
      return '<div class="page-head"><div><p class="page-kicker">مرور هدفمند</p><h1>بانک غلط‌ها</h1><p class="page-desc">هر پرسشی که در آزمون نادرست پاسخ دهید اینجا می‌آید و با پاسخ درست بعدی از بانک بیرون می‌رود.</p></div></div>' +
        '<div class="empty"><span class="empty__icon" aria-hidden="true">🎉</span><h4 class="empty__title">بانک غلط‌ها خالی است</h4><p class="empty__text">یا آزمون نداده‌اید یا همهٔ پاسخ‌های نادرست را اصلاح کرده‌اید.</p>' +
        '<a class="btn btn--primary" href="#/quiz">شروع آزمون</a></div>';
    }
    var cards = ids.map(function (id) {
      var q = quizById[id];
      var w = state.quiz.wrong[id];
      var opts = q.options.map(function (o, i) {
        var cls = 'opt-line' + (i === q.answer ? ' is-correct' : '');
        return '<div class="' + cls + '">' + (i === q.answer ? '✓ ' : '• ') + esc(o) + (i === q.answer ? ' (پاسخ درست)' : '') + '</div>';
      }).join('');
      return '<div class="mistake-card">' +
        '<div class="mistake-meta"><span class="badge badge--accent">' + esc(q.topic) + '</span>' +
        '<span class="badge badge--danger">' + faInt(w.count || 1) + ' بار نادرست</span>' +
        (w.lastAns !== undefined ? '<span class="badge badge--outline">آخرین پاسخ شما: ' + esc(q.options[w.lastAns]) + '</span>' : '') + '</div>' +
        '<h3>' + esc(q.q) + '</h3>' +
        '<div style="margin-block-start:8px">' + opts + '</div>' +
        '<div class="mistake-explain">' + esc(q.explain) + '</div>' +
        '<div class="cluster" style="margin-block-start: var(--space-3)"><button type="button" class="btn btn--ghost btn--sm" data-action="mistake-remove" data-id="' + q.id + '">حذف از بانک (این را بلدم)</button></div>' +
        '</div>';
    }).join('');
    return '' +
      '<div class="page-head">' +
        '<div><p class="page-kicker">مرور هدفمند</p><h1>بانک غلط‌ها</h1><p class="page-desc">' + faInt(ids.length) + ' پرسش در بانک شماست. با «مرور غلط‌ها» پاسخ درست بدهید تا خودکار از بانک حذف شوند؛ یا در این صفحه توضیح هر پرسش را بخوانید.</p></div>' +
        '<div class="page-actions">' +
          '<button type="button" class="btn btn--primary" data-action="quiz-start" data-mode="mistakes">▶ شروع مرور غلط‌ها (' + faInt(ids.length) + ')</button>' +
          '<button type="button" class="btn btn--ghost btn--sm" data-action="mistakes-clear">پاک‌کردن همه</button>' +
        '</div>' +
      '</div>' +
      '<div class="stack">' + cards + '</div>';
  }

  /* ------------------------------ کتابخانه -------------------------------- */
  function resultItemHtml(it) {
    var href = '', extra = '';
    if (it.type === 'process') href = '#/process/' + it.id;
    else if (it.type === 'article') href = '#/article/' + it.id;
    else if (it.type === 'principle') href = '#/principles?id=' + it.id;
    else if (it.type === 'change') href = '#/changes';
    else if (it.type === 'card') href = '#/flashcards?card=' + it.id;
    var body = it.body || '';
    if (body.length > 190) body = body.slice(0, 190) + '…';
    if (it.type === 'quiz') {
      extra = '<button type="button" class="btn btn--secondary btn--sm" data-action="show-quiz-card" data-id="' + it.id + '">دیدن پرسش و پاسخ</button>';
    } else {
      extra = '<a class="btn btn--secondary btn--sm" href="' + href + '">باز کردن</a>';
    }
    return '<article class="result-item">' +
      '<span class="result-item__ico" aria-hidden="true">' + it.ico + '</span>' +
      '<div class="result-item__body"><span class="badge badge--accent">' + esc(it.badge) + '</span>' +
      '<h3>' + esc(it.title) + '</h3>' +
      '<p class="small muted">' + esc(it.sub || '') + '</p>' +
      '<p>' + esc(body) + '</p></div>' +
      '<div class="result-item__side">' + extra + '</div>' +
      '</article>';
  }

  function viewLibrary(route) {
    var q = route.params.get('q') || '';
    var results = q ? doSearch(q) : null;
    var resHtml = '';
    if (results) {
      resHtml = results.length
        ? '<p class="small muted" style="margin-block-end: var(--space-3)">' + faInt(results.length) + ' نتیجه برای «' + esc(q) + '»</p><div class="search-results" id="lib-results">' + results.slice(0, 80).map(resultItemHtml).join('') + '</div>'
        : '<div class="empty" id="lib-results"><span class="empty__icon" aria-hidden="true">🔎</span><h4 class="empty__title">نتیجه‌ای پیدا نشد</h4><p class="empty__text">عبارت دیگری را امتحان کنید؛ جست‌وجو در متن فرآیندها، اصول، دانش‌نامه، فلش‌کارت‌ها و پرسش‌ها انجام می‌شود.</p></div>';
    } else {
      resHtml = '<div id="lib-results"></div>';
    }
    var articles = '<div class="grid grid--2 block-gap">' + DATA.articles.map(function (a) {
      return '<a class="article-card" href="#/article/' + a.id + '">' +
        '<span class="article-card__ico" aria-hidden="true">' + a.icon + '</span>' +
        '<span class="badge badge--outline">' + esc(a.kicker) + ' · ' + esc(a.readTime) + '</span>' +
        '<h3>' + esc(a.title) + '</h3>' +
        '<p class="p-en small muted" style="direction:ltr;unicode-bidi:isolate;text-align:start">' + esc(a.en) + '</p>' +
        '<p>' + esc(a.summary) + '</p>' +
        '</a>';
    }).join('') + '</div>';
    return '' +
      '<div class="page-head">' +
        '<div><p class="page-kicker">جست‌وجوی فوری در همهٔ محتوا + دانش‌نامهٔ موضوعی</p><h1>کتابخانه و جست‌وجوی آفلاین</h1>' +
        '<p class="page-desc">جست‌وجو با نرمال‌سازی فارسی (ی/ک عربی، نیم‌فاصله، ارقام) انجام می‌شود و همه‌چیز روی همین دستگاه و بدون اینترنت است.</p></div>' +
      '</div>' +
      '<form class="search-box" role="search" data-form="library">' +
        '<label class="sr-only" for="lib-q">عبارت جست‌وجو</label>' +
        '<input id="lib-q" class="input" type="search" placeholder="مثلاً: اعتبارسنجی محدوده، CPI، لایتنر، متناسب‌سازی…" autocomplete="off" spellcheck="false" value="' + esc(q) + '">' +
        '<button class="btn btn--primary" type="submit">🔎 جست‌وجو</button>' +
      '</form>' +
      resHtml +
      (q ? '<div class="block-gap"><h2 class="section-title">دانش‌نامه</h2>' : '<h2 class="section-title">دانش‌نامهٔ موضوعی</h2>') +
      articles +
      '<div class="notice block-gap"><span aria-hidden="true">ℹ️</span><div>برای نشان‌کردن یک فرآیند یا اصل، دکمهٔ ☆ را در کارت آن بزنید؛ سپس در <a href="#/bookmarks">نشان‌شده‌ها</a> آن‌ها را ببینید.</div></div>';
  }

  function openQuizCardModal(qid) {
    var q = quizById[qid];
    if (!q) return;
    var html = '<p class="badge badge--accent">' + esc(q.topic) + '</p>' +
      '<p style="font-size:var(--fs-md);font-weight:var(--fw-bold);margin-block: var(--space-3)">' + esc(q.q) + '</p>' +
      '<div class="quiz-options">' + q.options.map(function (o, i) {
        return '<div class="quiz-opt' + (i === q.answer ? ' is-correct' : '') + '" style="cursor:default"><span class="opt-key">' + faInt(i + 1) + '</span><span>' + esc(o) + '</span></div>';
      }).join('') + '</div>' +
      '<div class="quiz-feedback quiz-feedback--ok" style="margin-block-start: var(--space-3)"><h4>توضیح پاسخ</h4><p>' + esc(q.explain) + '</p></div>';
    openInfoModal('پرسش آزمون', html);
  }

  /* ------------------------------ دانش‌نامه -------------------------------- */
  function renderArticleBody(a) {
    var html = '';
    a.sections.forEach(function (s) {
      html += '<section class="article-sec"><h2>' + esc(s.h) + '</h2>' + (s.p ? '<p>' + esc(s.p) + '</p>' : '');
      if (s.bullets && s.bullets.length) html += '<ul>' + s.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>';
      if (s.table) {
        html += '<div class="table-wrap" style="margin-block-start: var(--space-3)"><table><thead><tr>' + s.table.head.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
          s.table.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
      }
      html += '</section>';
    });
    if (a.keyTerms && a.keyTerms.length) {
      html += '<section class="article-sec"><h2>واژه‌نامهٔ کوتاه</h2><div class="terms-list">' + a.keyTerms.map(function (t) {
        return '<div class="term-item"><strong>' + esc(t.term) + '</strong><span>' + esc(t.def) + '</span></div>';
      }).join('') + '</div></section>';
    }
    return html;
  }

  function viewArticle(route) {
    var a = articleById[route.id];
    if (!a) return '<div class="empty"><h4 class="empty__title">مقاله پیدا نشد</h4><p class="empty__text">به کتابخانه برگردید.</p><a class="btn btn--primary" href="#/library">کتابخانه</a></div>';
    var bm = isBookmarked('article', a.id);
    return '' +
      '<article class="article">' +
        '<div class="page-actions" style="margin-block-end: var(--space-4)"><a class="btn btn--ghost btn--sm" href="#/library">→ کتابخانه</a></div>' +
        '<header class="article__head">' +
          '<span class="badge badge--accent">' + a.icon + ' ' + esc(a.kicker) + '</span>' +
          '<h1>' + esc(a.title) + '</h1>' +
          '<span class="p-en">' + esc(a.en) + '</span>' +
          '<p class="article__sum">' + esc(a.summary) + '</p>' +
          '<div class="cluster" style="margin-block-start: var(--space-3)">' +
            '<span class="badge badge--outline">⏱ ' + esc(a.readTime) + '</span>' +
            '<button type="button" class="btn btn--secondary btn--sm bookmark-btn' + (bm ? ' is-on' : '') + '" data-action="bookmark" data-type="article" data-id="' + a.id + '" aria-pressed="' + bm + '">' + (bm ? '★ نشان‌شده' : '☆ نشان‌کردن') + '</button>' +
          '</div>' +
        '</header>' +
        renderArticleBody(a) +
        '<div class="notice block-gap"><span aria-hidden="true">📎</span><div class="small">این خلاصه از بخش‌های MIT-لایسنس‌شدهٔ مخزن <bdi dir="ltr" class="ltr">PacktPublishing/PMP-Certification-Complete-PMBOK-8-Training-for-2026-Exam</bdi> استخراج و به فارسی تألیف شده است.</div></div>' +
      '</article>';
  }

  /* ------------------------------ نشان‌شده‌ها ------------------------------ */
  function viewBookmarks() {
    var keys = Object.keys(state.bookmarks);
    if (!keys.length) {
      return '<div class="page-head"><div><p class="page-kicker">فهرست شخصی شما</p><h1>نشان‌شده‌ها</h1><p class="page-desc">فرآیندها، اصول و مقاله‌هایی که با ☆ علامت زده‌اید اینجا جمع می‌شوند.</p></div></div>' +
        '<div class="empty"><span class="empty__icon" aria-hidden="true">⭐</span><h4 class="empty__title">هنوز چیزی نشان نکرده‌اید</h4><p class="empty__text">در کارت هر فرآیند، اصل یا دانش‌نامه دکمهٔ ☆ را بزنید.</p><a class="btn btn--primary" href="#/matrix">رفتن به ماتریس</a></div>';
    }
    var items = keys.map(function (k) {
      var b = state.bookmarks[k];
      var title = '', sub = '', href = '#/dashboard', ico = '⭐';
      if (b.type === 'process' && procById[b.id]) { var p = procById[b.id]; ico = '🧩'; title = faInt(p.num) + '. ' + p.fa; sub = p.en; href = '#/process/' + p.id; }
      else if (b.type === 'principle' && principleById[b.id]) { var pr = principleById[b.id]; ico = pr.icon; title = pr.title; sub = pr.en; href = '#/principles?id=' + pr.id; }
      else if (b.type === 'article' && articleById[b.id]) { var a = articleById[b.id]; ico = a.icon; title = a.title; sub = a.en; href = '#/article/' + a.id; }
      else return '';
      return '<article class="result-item">' +
        '<span class="result-item__ico" aria-hidden="true">' + ico + '</span>' +
        '<div class="result-item__body"><span class="badge badge--accent">' + esc(b.type === 'process' ? 'فرآیند' : b.type === 'principle' ? 'اصل' : 'دانش‌نامه') + '</span><h3>' + esc(title) + '</h3><p class="small muted">' + esc(sub) + '</p></div>' +
        '<div class="result-item__side"><a class="btn btn--secondary btn--sm" href="' + href + '">باز کردن</a>' +
        '<button type="button" class="btn btn--ghost btn--sm" data-action="remove-bookmark" data-key="' + esc(k) + '">حذف</button></div>' +
        '</article>';
    }).join('');
    return '' +
      '<div class="page-head"><div><p class="page-kicker">فهرست شخصی شما</p><h1>نشان‌شده‌ها</h1><p class="page-desc">' + faInt(keys.length) + ' مورد نشان‌شده است.</p></div></div>' +
      '<div class="stack">' + items + '</div>';
  }

  /* --------------------------- کتاب راهنمای چاپی --------------------------- */
  function viewHandbook() {
    var pr = DATA.principles.map(function (p) {
      return '<section class="hb-process"><h3>' + p.icon + ' اصل ' + faInt(p.num) + ': ' + esc(p.title) + ' <span class="hb-tag ltr">' + esc(p.en) + '</span></h3>' +
        '<p>' + esc(p.summary) + '</p>' +
        '<p><strong>چرا مهم است؟</strong> ' + esc(p.why) + '</p>' +
        '<p><strong>نشانه‌ی نبودنش:</strong> ' + esc(p.absence) + '</p>' +
        '<p><strong>نکتهٔ عملی:</strong> ' + esc(p.tip) + '</p>' +
        ((p.keyIdeas && p.keyIdeas.length) ? '<ul>' + p.keyIdeas.map(function (k) { return '<li>' + esc(k) + '</li>'; }).join('') + '</ul>' : '') +
        '</section>';
    }).join('');
    var fa = DATA.focusAreas.map(function (a) {
      return '<h4>' + esc(a.title) + ' <span class="hb-tag ltr">' + esc(a.en) + '</span> — ' + faInt(a.count) + ' فرآیند</h4>' +
        '<p>' + esc(a.summary) + '</p><p class="small muted">پرسش کلیدی: ' + esc(a.question) + ' · ' + esc(a.notPhase) + '</p>';
    }).join('');
    var domains = DATA.domains.map(function (d) {
      return '<h3>' + d.icon + ' ' + esc(d.title) + ' <span class="hb-tag ltr">' + esc(d.en) + '</span> — ' + faInt(d.count) + ' فرآیند</h3>' +
        '<p>' + esc(d.summary) + '</p>' +
        '<p class="small muted">' + esc(d.tagline) + ' · ' + esc(d.lookFor) + '</p>' +
        DATA.processes.filter(function (p) { return p.domain === d.id; }).map(function (p) {
          return '<section class="hb-process">' +
            '<h4>' + faInt(p.num) + '. ' + esc(p.fa) + ' <span class="hb-tag ltr">' + esc(p.en) + '</span> <span class="hb-tag">(' + esc(areaById[p.area].title) + ')</span></h4>' +
            '<p class="small muted">جانشین: ' + esc(p.was) + '</p>' +
            '<p><strong>هدف:</strong> ' + esc(p.purpose) + ' ' + esc(p.plain) + '</p>' +
            '<p><strong>ورودی‌ها:</strong> ' + esc(p.inputs.join('؛ ')) + ' · <strong>ابزارها:</strong> ' + esc(p.tools.join('؛ ')) + ' · <strong>خروجی‌ها:</strong> ' + esc(p.outputs.join('؛ ')) + '</p>' +
            '<p><strong>چک‌لیست:</strong> ' + esc(p.checklist.join(' • ')) + '</p>' +
            '<p class="small"><strong>نکته:</strong> ' + esc(p.tip) + '</p>' +
            '</section>';
        }).join('');
    }).join('');
    var chg = '<div class="table-wrap"><table><thead><tr><th>موضوع</th><th>ویرایش ششم</th><th>ویرایش هفتم</th><th>ویرایش هشتم</th></tr></thead><tbody>' +
      DATA.changes.map(function (c) { return '<tr><td><strong>' + esc(c.aspect) + '</strong></td><td>' + esc(c.sixth) + '</td><td>' + esc(c.seventh) + '</td><td>' + esc(c.eighth) + '</td></tr>'; }).join('') + '</tbody></table></div>';
    var arts = '<ul>' + DATA.articles.map(function (a) { return '<li><strong>' + esc(a.title) + '</strong> — ' + esc(a.summary) + '</li>'; }).join('') + '</ul>';

    return '' +
      '<div class="handbook" id="handbook">' +
        '<div class="page-actions no-print" style="margin-block-end: var(--space-4)">' +
          '<button type="button" class="btn btn--primary" data-action="do-print">🖨 چاپ یا ذخیرهٔ PDF</button>' +
          '<a class="btn btn--ghost btn--sm" href="#/dashboard">بازگشت به داشبورد</a>' +
        '</div>' +
        '<h1>راهنمای تعاملی آفلاین PMBOK® ویرایش هشتم — کتاب راهنما</h1>' +
        '<p class="hb-meta">' + esc(DATA.meta.edition) + ' · نسخهٔ ' + esc(DATA.meta.version) + ' · ' + esc(DATA.meta.year) + '</p>' +
        '<p class="hb-meta">' + esc(DATA.meta.disclaimer) + '</p>' +
        '<h2>فهرست مطالب</h2>' +
        '<ul><li>۱. شش اصل کلیدی</li><li>۲. پنج حوزهٔ تمرکز</li><li>۳. هفت حوزهٔ عملکرد و ۴۰ فرآیند</li><li>۴. تغییرات ویرایش ۶ ← ۷ ← ۸</li><li>۵. دانش‌نامه</li><li>۶. منابع و اعتبار</li></ul>' +
        '<h2>۱) شش اصل کلیدی (چرا)</h2>' + pr +
        '<h2>۲) پنج حوزهٔ تمرکز (کی — نه مرحله‌های متوالی)</h2>' + fa +
        '<h2>۳) هفت حوزهٔ عملکرد و ۴۰ فرآیند (چه و چگونه)</h2>' + domains +
        '<h2>۴) تغییرات ویرایش ۶ ← ۷ ← ۸</h2><p>' + esc(DATA.changesIntro) + '</p>' + chg +
        '<h2>۵) دانش‌نامه</h2>' + arts +
        '<h2>۶) منابع و اعتبار</h2><ul>' + DATA.sources.lines.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>' +
      '</div>';
  }

  /* --------------------------- جلسهٔ ۱۰ دقیقه‌ای --------------------------- */
  function qsStepDone() {
    return { cards: qs.cards >= 3, principle: qs.principle, quiz: qs.quiz >= 3, learned: qs.learned >= 1 };
  }
  function qsRemainingMs() { return qs.active ? Math.max(0, qs.endAt - Date.now()) : qs.remaining; }
  function fmtTimer(ms) {
    var s = Math.max(0, Math.ceil(ms / 1000));
    return U.toPersianDigits(pad2(Math.floor(s / 60)) + ':' + pad2(s % 60));
  }
  function startQsTimer() {
    if (qs.timer) clearInterval(qs.timer);
    qs.timer = setInterval(function () {
      var el = document.getElementById('qs-timer');
      if (!el) { clearInterval(qs.timer); qs.timer = null; return; }
      var ms = qsRemainingMs();
      el.textContent = fmtTimer(ms);
      if (qs.active && ms <= 0) {
        qs.active = false; qs.remaining = 0;
        clearInterval(qs.timer); qs.timer = null;
        U.toast('زمان جلسهٔ ۱۰ دقیقه‌ای تمام شد.', { type: 'info' });
        if (currentRoute.name === 'quickstart') render();
      }
    }, 500);
  }
  function qsStart() {
    if (qs.active) return;
    if (qs.remaining <= 0) qs.remaining = 600000;
    qs.endAt = Date.now() + qs.remaining;
    qs.active = true;
    qs.cards = 0; qs.quiz = 0; qs.learned = 0; qs.principle = false;
    state.quick.sessions = (state.quick.sessions || 0) + 1;
    state.quick.lastAt = Date.now(); save();
    startQsTimer();
    render();
  }
  function qsPause() {
    if (!qs.active) return;
    qs.remaining = qsRemainingMs();
    qs.active = false;
    if (qs.timer) { clearInterval(qs.timer); qs.timer = null; }
    render();
  }
  function qsReset() {
    qs.active = false; qs.remaining = 600000; qs.cards = 0; qs.quiz = 0; qs.learned = 0; qs.principle = false;
    if (qs.timer) { clearInterval(qs.timer); qs.timer = null; }
    render();
  }

  function viewQuickStart() {
    var done = qsStepDone();
    var steps = [
      { key: 'cards', ico: '🗂', title: 'مرور ۳ فلش‌کارت سررسید', desc: 'کارت‌ها را برگردانید و صادقانه امتیاز دهید.', href: '#/flashcards', state: faInt(Math.min(qs.cards, 3)) + ' از ۳' },
      { key: 'principle', ico: '🧭', title: 'خواندن یک اصل کلیدی', desc: 'صفحهٔ ۶ اصل را باز کنید و یک اصل را کامل بخوانید.', href: '#/principles', state: done.principle ? 'انجام شد' : 'باز نشده' },
      { key: 'quiz', ico: '📝', title: 'پاسخ به ۳ پرسش آزمون', desc: 'آزمون سریع ۱۰ پرسشی را شروع کنید؛ ۳ پاسخ کافی است.', href: '#/quiz', state: faInt(Math.min(qs.quiz, 3)) + ' از ۳' },
      { key: 'learned', ico: '🧩', title: 'علامت‌زدن یک فرآیند', desc: 'در ماتریس، یک فرآیند را باز و «آموخته‌شده» علامت بزنید.', href: '#/matrix', state: done.learned ? 'انجام شد' : 'انجام نشده' }
    ];
    var allDone = done.cards && done.principle && done.quiz && done.learned;
    return '' +
      '<div class="page-head"><div><p class="page-kicker">پیشنهاد ۱۰ دقیقه‌ای روزانه</p><h1>جلسهٔ ۱۰ دقیقه‌ای</h1>' +
      '<p class="page-desc">تایمر را شروع کنید و چهار گام کوتاه را پشت سر هم انجام دهید: مرور کارت، خواندن یک اصل، پاسخ به چند پرسش و علامت‌زدن یک فرآیند. وضعیت گام‌ها خودکار به‌روز می‌شود.</p></div></div>' +
      '<div class="grid grid--2">' +
        '<section class="card">' +
          '<p class="page-kicker">زمان باقی‌مانده</p>' +
          '<p class="qs-timer" id="qs-timer">' + fmtTimer(qsRemainingMs()) + '</p>' +
          '<div class="cluster" style="margin-block-start: var(--space-4)">' +
            (qs.active ? '<button type="button" class="btn btn--secondary" data-action="qs-pause">⏸ توقف موقت</button>' : '<button type="button" class="btn btn--primary btn--lg" data-action="qs-start">▶ شروع جلسه</button>') +
            '<button type="button" class="btn btn--ghost btn--sm" data-action="qs-reset">از نو</button>' +
          '</div>' +
          '<p class="small muted" style="margin-block-start: var(--space-3)">جلسه‌های انجام‌شده: ' + faInt(state.quick.sessions || 0) + (allDone ? ' · همهٔ گام‌های این جلسه کامل شد 🎉' : '') + '</p>' +
        '</section>' +
        '<section class="card"><h2 class="card__title" style="margin-block-end: var(--space-3)">گام‌های جلسه</h2>' +
          '<div class="qs-steps">' + steps.map(function (s) {
            return '<div class="qs-step' + (done[s.key] ? ' is-done' : '') + '"><span class="qs-step__mark">' + (done[s.key] ? '✓' : s.ico) + '</span>' +
              '<div class="qs-step__body"><strong>' + esc(s.title) + '</strong><span>' + esc(s.desc) + ' · ' + esc(s.state) + '</span></div>' +
              '<a class="btn btn--secondary btn--sm" href="' + s.href + '">رفتن</a></div>';
          }).join('') + '</div>' +
        '</section>' +
      '</div>';
  }

  /* ------------------------------ کنش‌ها ---------------------------------- */
  function toggleLearn(id) {
    if (!procById[id]) return;
    if (state.learned[id]) { delete state.learned[id]; U.toast('علامت «آموخته‌شده» برداشته شد.', { type: 'info' }); }
    else { state.learned[id] = Date.now(); touchActivity(1); if (qs.active) qs.learned++; U.toast('به‌عنوان آموخته‌شده علامت خورد.', { type: 'success' }); }
    save();
    updateChips();
    refreshProcessModal();
    renderSidebar(currentRoute);
    updateTopbar();
  }

  function toggleBookmark(type, id) {
    var key = bookmarkKey(type, id);
    if (state.bookmarks[key]) { delete state.bookmarks[key]; U.toast('از نشان‌شده‌ها حذف شد.', { type: 'info' }); }
    else { state.bookmarks[key] = { type: type, id: id, at: Date.now() }; U.toast('نشان شد؛ در «نشان‌شده‌ها» ببینید.', { type: 'success' }); }
    save();
    render();
  }

  document.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-action]') : null;
    if (!el) return;
    var action = el.getAttribute('data-action');

    if (action === 'open-sidebar') { document.getElementById('sidebar').classList.add('is-open'); document.getElementById('sidebar-overlay').classList.add('is-open'); return; }
    if (action === 'close-sidebar') { document.getElementById('sidebar').classList.remove('is-open'); document.getElementById('sidebar-overlay').classList.remove('is-open'); return; }
    if (action === 'toggle-theme') { U.theme.toggle(); updateTopbar(); return; }
    if (action === 'print-handbook') { go('#/handbook'); return; }
    if (action === 'quick-start') { go('#/quickstart'); return; }
    if (action === 'do-print') { window.print(); return; }
    if (action === 'close-modal') {
      var dlg = el.closest('dialog');
      if (dlg) { try { dlg.close(); } catch (e) { dlg.removeAttribute('open'); } }
      return;
    }
    if (action === 'open-process') { openProcessModal(el.getAttribute('data-id'), false); return; }
    if (action === 'toggle-learned') { toggleLearn(el.getAttribute('data-id')); return; }
    if (action === 'bookmark') { toggleBookmark(el.getAttribute('data-type'), el.getAttribute('data-id')); return; }
    if (action === 'remove-bookmark') { delete state.bookmarks[el.getAttribute('data-key')]; save(); render(); return; }
    if (action === 'heat-cell') {
      matrixFilter.domain = el.getAttribute('data-domain');
      matrixFilter.area = el.getAttribute('data-area');
      render();
      var target = (window.innerWidth <= 860) ? document.querySelector('.matrix-mobile') : document.querySelector('.matrix-scroll');
      if (target) { try { target.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { target.scrollIntoView(); } }
      return;
    }
    if (action === 'filter-domain') { matrixFilter.domain = el.getAttribute('data-domain'); render(); return; }
    if (action === 'filter-area') { matrixFilter.area = el.getAttribute('data-area'); render(); return; }
    if (action === 'clear-filters') { matrixFilter.domain = 'all'; matrixFilter.area = 'all'; render(); return; }

    if (action === 'flash-flip') { flipFlash(); return; }
    if (action === 'flash-rate') { rateFlash(el.getAttribute('data-rate')); return; }
    if (action === 'flash-next') { nextFlash(1); return; }
    if (action === 'flash-prev') { nextFlash(-1); return; }
    if (action === 'flash-filter') { flashFilter = el.getAttribute('data-filter'); flashIndex = 0; flashFlipped = false; render(); return; }

    if (action === 'quiz-start') { startQuiz(el.getAttribute('data-mode')); return; }
    if (action === 'quiz-answer') { answerQuiz(Number(el.getAttribute('data-index'))); return; }
    if (action === 'quiz-next') { nextQuiz(); return; }
    if (action === 'quiz-quit') { quizSession = null; render(); return; }

    if (action === 'mistake-remove') { delete state.quiz.wrong[el.getAttribute('data-id')]; save(); render(); return; }
    if (action === 'mistakes-clear') { state.quiz.wrong = {}; save(); render(); return; }

    if (action === 'show-quiz-card') { openQuizCardModal(el.getAttribute('data-id')); return; }

    if (action === 'qs-start') { qsStart(); return; }
    if (action === 'qs-pause') { qsPause(); return; }
    if (action === 'qs-reset') { qsReset(); return; }
  });

  document.addEventListener('change', function (ev) {
    if (ev.target && ev.target.id === 'flash-tag') {
      flashTag = ev.target.value; flashIndex = 0; flashFlipped = false; render();
    }
  });

  document.addEventListener('submit', function (ev) {
    var form = ev.target;
    if (form && form.getAttribute && form.getAttribute('data-form') === 'library') {
      ev.preventDefault();
      var input = document.getElementById('lib-q');
      var q = input ? input.value.trim() : '';
      go(q ? '#/library?q=' + encodeURIComponent(q) : '#/library');
    }
  });

  document.addEventListener('input', function (ev) {
    if (ev.target && ev.target.id === 'lib-q') {
      var q = ev.target.value.trim();
      var box = document.getElementById('lib-results');
      if (!box) return;
      if (!q) { box.innerHTML = ''; return; }
      var results = doSearch(q);
      box.innerHTML = results.length
        ? '<p class="small muted" style="margin-block-end: var(--space-3)">' + faInt(results.length) + ' نتیجه</p>' + results.slice(0, 80).map(resultItemHtml).join('')
        : '<div class="empty"><span class="empty__icon" aria-hidden="true">🔎</span><h4 class="empty__title">نتیجه‌ای پیدا نشد</h4><p class="empty__text">عبارت دیگری را امتحان کنید.</p></div>';
    }
  });

  // جست‌وجوی نوار کناری
  var sbSearch = document.getElementById('sb-search');
  if (sbSearch) {
    sbSearch.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        var q = sbSearch.value.trim();
        go(q ? '#/library?q=' + encodeURIComponent(q) : '#/library');
      }
    });
  }

  // کلیدهای میان‌بر
  document.addEventListener('keydown', function (ev) {
    var t = ev.target;
    var tag = t && t.tagName ? t.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || (t && t.isContentEditable)) {
      if (ev.key === 'Escape' && t && t.blur) t.blur();
      return;
    }
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;

    if (ev.key === 'Escape') {
      var openDlg = document.querySelector('dialog[open]');
      if (openDlg) { try { openDlg.close(); } catch (e) {} return; }
      var sb = document.getElementById('sidebar');
      if (sb.classList.contains('is-open')) { sb.classList.remove('is-open'); document.getElementById('sidebar-overlay').classList.remove('is-open'); }
      return;
    }
    if (document.querySelector('dialog[open]')) return;
    var k = ev.key;
    if (k === 'l' || k === 'L' || k === 'ل') { ev.preventDefault(); U.theme.toggle(); updateTopbar(); U.toast('پوسته عوض شد.', { type: 'info', duration: 1400 }); return; }

    var route = currentRoute;

    if (route.name === 'quiz' && quizSession && !quizSession.finished) {
      if (k >= '1' && k <= '4') { ev.preventDefault(); answerQuiz(Number(k) - 1); return; }
      if (k === 'Enter' || k === 'ArrowRight') { ev.preventDefault(); nextQuiz(); return; }
      return;
    }
    if (route.name === 'flashcards') {
      if (k === ' ' || k === 'Spacebar') { ev.preventDefault(); flipFlash(); return; }
      if (k >= '1' && k <= '4') { ev.preventDefault(); if (flashFlipped) rateFlash({ '1': 'again', '2': 'hard', '3': 'good', '4': 'easy' }[k]); return; }
      if (k === 'ArrowRight' || k === 'Enter') { ev.preventDefault(); nextFlash(1); return; }
      if (k === 'ArrowLeft') { ev.preventDefault(); nextFlash(-1); return; }
      return;
    }
    if (k === '1') { ev.preventDefault(); go('#/dashboard'); return; }
    if (k === '2') { ev.preventDefault(); go('#/matrix'); return; }
    if (k === '3') { ev.preventDefault(); go('#/principles'); return; }
    if (k === '4') { ev.preventDefault(); go('#/changes'); return; }
  });

  // دکمه‌های پوسته (سه‌حالته)
  document.querySelectorAll('#theme-switch [data-theme-mode]').forEach(function (b) {
    b.addEventListener('click', function () { U.theme.set(b.getAttribute('data-theme-mode')); updateTopbar(); });
  });
  U.theme.onChange(function () { updateTopbar(); });

  // شروع
  function scrollToRouteTarget() {
    var r = parseHash();
    var tgt = (r.name === 'principles' && r.params && r.params.get('id')) ? document.getElementById(r.params.get('id')) : null;
    if (tgt) { try { tgt.scrollIntoView({ block: 'start' }); } catch (e) { tgt.scrollIntoView(); } return true; }
    return false;
  }
  window.addEventListener('hashchange', function () {
    if (location.hash.indexOf('#/') !== 0) { history.replaceState(null, '', '#/dashboard'); }
    render();
    if (!scrollToRouteTarget()) window.scrollTo(0, 0);
  });

  if (!location.hash || location.hash === '#' || location.hash.indexOf('#/') !== 0) {
    try { history.replaceState(null, '', '#/dashboard'); } catch (e) { location.hash = '#/dashboard'; }
  }
  render();
  updateTopbar();
  scrollToRouteTarget();
})();

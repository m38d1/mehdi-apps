/* ==========================================================================
   mehdi-shell.js — پوستهٔ یکدست «مهدی‌اپس» برای هاب و هر ۳۲ اپ (بدون هیچ درخواست شبکه)
   --------------------------------------------------------------------------
   کارها:
     • نوار بالای یکدست: دکمهٔ «بازگشت به هاب»، آیکن + عنوان اپ، کلید زبان، کلید پوسته
     • استفادهٔ مجدد از همان کنترل‌های خود اپ (جابه‌جایی گره‌ها، نه ساختن دوباره) تا
       شنونده‌های موجود و ترجمه‌های هر اپ دست‌نخورده کار کنند
     • کلید پوسته و زبان مشترک بین هاب و همهٔ اپ‌ها: ui:theme / ui:lang
       (و آینه‌کردن کلیدهای قدیمی هر اپ تا هیچ اپی نشکند)
     • اپ‌هایی که هدر ندارند (مثل دخل‌وخرج) یا تک‌زبانه‌اند هم همان نوار را می‌گیرند
   ========================================================================== */
(function () {
  'use strict';
  var doc = document;
  var root = doc.documentElement;
  if (!root || window.__MEHDI_SHELL__) return;
  window.__MEHDI_SHELL__ = true;

  var LS = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  var pathMatch = (location.pathname || '').match(/\/apps\/([^\/]+)\//);
  var isHub = !pathMatch && !!(window.HUB_DATA || doc.getElementById('brandLink'));
  var slug = pathMatch ? pathMatch[1] : (isHub ? 'hub' : '');

  var LANGS = ['fa', 'en', 'ar', 'zh'];
  var FLAGS = { fa: '🇮🇷', en: '🇬🇧', ar: '🇸🇦', zh: '🇨🇳' };
  var LANG_ARIA = { fa: 'فارسی', en: 'English', ar: 'العربية', zh: '中文' };
  var LABELS = {
    fa: { hub: 'بازگشت به هاب', toDark: 'تغییر به حالت تاریک', toLight: 'تغییر به حالت روشن' },
    en: { hub: 'Back to hub', toDark: 'Switch to dark mode', toLight: 'Switch to light mode' },
    ar: { hub: 'العودة إلى مركز التطبيقات', toDark: 'التبديل إلى الوضع الداكن', toLight: 'التبديل إلى الوضع الفاتح' },
    zh: { hub: '返回应用中心', toDark: '切换到深色模式', toLight: '切换到浅色模式' }
  };
  var THEME_KEY = 'ui:theme';
  var THEME_MIRROR = ['panel_theme', 'arshad-it-offline:theme', 'pg_theme', 'st:theme'];
  var LANG_KEY = 'ui:lang';
  var LANG_MIRROR = ['hub_lang_v3', 'lang'];
  var CREATED_TITLES = { 'arshad-it-offline': 'ارشد IT آفلاین', 'pmbok8-offline': 'PMBOK ۸ آفلاین' };

  var LANG_SEL = '#langPill, .lang-pill, .lang-strip, #lang-switch, .lang-switch';
  var THEME_SEL = '#themeBtn, .theme-btn, #theme-toggle, #tb-theme, [data-action="toggle-theme"], [data-act="theme"]';
  var KEEP_SEL = 'nav, .site-nav, .search-bar, #search-bar, form';

  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function resolved() {
    var t = root.getAttribute('data-theme');
    if (t === 'dark' || t === 'light') return t;
    return (mq && mq.matches) ? 'dark' : 'light';
  }
  function applyAttr(t) {
    root.setAttribute('data-theme', t);
    try { root.style.colorScheme = t; } catch (e) {}
  }
  function langCode() {
    var dl = (root.getAttribute('data-lang') || '').toLowerCase();
    if (LANGS.indexOf(dl) >= 0) return dl;
    var l = (root.lang || '').toLowerCase();
    if (l.indexOf('zh') === 0) return 'zh';
    var c = l.slice(0, 2);
    return LANGS.indexOf(c) >= 0 ? c : 'fa';
  }
  function el(tag, cls) { var n = doc.createElement(tag); if (cls) n.className = cls; return n; }
  function detach(n) { if (n && n.parentNode) n.parentNode.removeChild(n); }

  /* ---------- وضعیت مشترک ---------- */
  var state = { backEl: null, themeBtn: null, shellLangBtns: null, modeBtns: null, titleEl: null, singleBadge: null, lastTheme: null, lastLang: null, canSyncLang: false };

  function metaTheme(t) {
    var m = doc.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', t === 'dark' ? '#0B0D10' : '#FAF9F6');
  }
  function syncTheme(t) {
    if (t !== 'light' && t !== 'dark') return;
    state.lastTheme = t;
    LS.set(THEME_KEY, t);
    for (var i = 0; i < THEME_MIRROR.length; i++) LS.set(THEME_MIRROR[i], t);
    metaTheme(t);
    updateLabels();
  }
  function syncLang(code) {
    if (LANGS.indexOf(code) < 0) return;
    state.lastLang = code;
    LS.set(LANG_KEY, code);
    for (var i = 0; i < LANG_MIRROR.length; i++) LS.set(LANG_MIRROR[i], code);
    updateLabels();
  }
  function updateLabels() {
    var code = langCode();
    var L = LABELS[code] || LABELS.fa;
    if (state.backEl) { state.backEl.setAttribute('aria-label', L.hub); state.backEl.setAttribute('title', L.hub); }
    if (state.singleBadge) {
      state.singleBadge.setAttribute('title', LANG_ARIA[code] || LANG_ARIA.fa);
      state.singleBadge.setAttribute('aria-label', (LANG_ARIA[code] || LANG_ARIA.fa));
    }
    var tb = state.themeBtn;
    if (tb && !tb.hasAttribute('data-thtoggle')) {
      var dark = resolved() === 'dark';
      var lab = dark ? L.toLight : L.toDark;
      tb.setAttribute('aria-label', lab);
      tb.setAttribute('title', lab);
      tb.setAttribute('aria-pressed', String(dark));
    }
    if (state.shellLangBtns) {
      for (var i = 0; i < state.shellLangBtns.length; i++) {
        var b = state.shellLangBtns[i];
        b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === code));
      }
    }
    if (state.titleEl) state.titleEl.textContent = appName();
  }
  function appName() {
    if (CREATED_TITLES[slug]) return CREATED_TITLES[slug];
    var t = (doc.title || '').trim();
    var parts = t.split(/\s+[—–|·]\s+|\s+-\s+/);
    var name = (parts[0] || t).trim();
    return name || slug || '';
  }

  /* ---------- ساخت نوار ---------- */
  function build() {
    root.setAttribute('data-mshell', isHub ? 'hub' : 'app');
    if (isHub) root.setAttribute('data-mshell-hub', '');
    else if (slug) root.setAttribute('data-mshell-slug', slug);

    var sharedTheme0 = LS.get(THEME_KEY);
    var initialThemeAttr = root.getAttribute('data-theme');
    var initialResolved = (initialThemeAttr === 'dark' || initialThemeAttr === 'light') ? initialThemeAttr : resolved();
    if (initialThemeAttr !== 'dark' && initialThemeAttr !== 'light') applyAttr(initialResolved);

    var header = null;
    if (isHub) {
      header = doc.querySelector('header.site-header') || doc.querySelector('header');
    } else {
      var hs = doc.querySelectorAll('header');
      for (var i = 0; i < hs.length; i++) {
        if (!hs[i].closest('.sheet, .sh, dialog, [role="dialog"], .backdrop, .ov')) { header = hs[i]; break; }
      }
    }
    var createdHeader = false;
    if (!header) {
      header = el('header', 'topbar');
      createdHeader = true;
      doc.body.insertBefore(header, doc.body.firstChild);
    }
    if (header.id) header.removeAttribute('id'); // id قدیمی ممکن است در CSS اپ نقش داشته باشد؛ نوار ما id جدا دارد
    header.classList.add('mshell-bar');
    if (header.parentElement === doc.body) header.classList.add('mshell-bar-body');

    /* یافتن اجزای موجود هدر (بدون ساختن دوباره) */
    var brand = header.querySelector('.brand');
    var langEl = header.querySelector(LANG_SEL);
    var modeEls = header.querySelectorAll('[data-theme-mode]');
    var modeBtns = null;
    var modeHost = null;
    if (modeEls.length) {
      modeBtns = Array.prototype.slice.call(modeEls);
      for (var mp = modeBtns[0].parentElement; mp && mp !== header; mp = mp.parentElement) {
        if (mp.id === 'theme-switch' || String(mp.className || '').indexOf('theme-switch') >= 0) { modeHost = mp; break; }
      }
      if (!modeHost) modeHost = modeBtns[0].parentElement;
      if (modeHost === header) modeHost = null;
    }
    if (langEl && brand && langEl.contains(brand)) langEl = null;
    var themeNative = null;
    if (!modeBtns) {
      var cands = header.querySelectorAll(THEME_SEL);
      for (var t = 0; t < cands.length; t++) {
        if (langEl && langEl.contains(cands[t])) continue;
        if (brand && brand.contains(cands[t])) continue;
        themeNative = cands[t];
        break;
      }
    }

    /* بلوک‌های نگه‌داشتنی (نوار جست‌وجو، لنگرها) */
    var keepBlocks = [];
    var keeps = header.querySelectorAll(KEEP_SEL);
    for (var k = 0; k < keeps.length; k++) {
      var kb = keeps[k];
      if ((brand && brand.contains(kb)) || (langEl && langEl.contains(kb))) continue;
      var nested = false;
      for (var q = 0; q < keepBlocks.length; q++) if (keepBlocks[q].contains(kb)) { nested = true; break; }
      if (!nested) keepBlocks.push(kb);
    }

    detach(brand); detach(langEl); detach(themeNative); detach(modeHost);
    for (var k2 = 0; k2 < keepBlocks.length; k2++) detach(keepBlocks[k2]);

    /* دکمه‌ها/پیوندهای دیگر هدر → کنش‌های اپ */
    var extras = [];
    var exCands = header.querySelectorAll('button, a[href], [role="button"], .chip');
    for (var e = 0; e < exCands.length; e++) {
      var node = exCands[e];
      if (node.hasAttribute('data-theme-mode')) continue;
      var inside = false;
      for (var x = 0; x < extras.length; x++) if (extras[x].contains(node)) { inside = true; break; }
      if (!inside) extras.push(node);
    }
    for (var e2 = 0; e2 < extras.length; e2++) detach(extras[e2]);

    /* هر چه مانده (عنوان صفحه، زیرعنوان‌ها، سوییچ سه‌حالتهٔ پوسته و …) در انبار مخفی می‌ماند */
    var stash = el('span', 'mshell-stash');
    stash.setAttribute('hidden', '');
    stash.setAttribute('aria-hidden', 'true');
    while (header.firstChild) stash.appendChild(header.firstChild);
    if (modeHost) stash.appendChild(modeHost);
    var stashUsed = stash.childNodes.length > 0;

    /* ردیف */
    var row = el('div');
    row.id = 'mshellRow';

    if (!isHub) {
      var back = el('a', 'mshell-back');
      back.href = '../../';
      back.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3.5" y="3.5" width="7.2" height="7.2" rx="2"/><rect x="13.3" y="3.5" width="7.2" height="7.2" rx="2"/><rect x="3.5" y="13.3" width="7.2" height="7.2" rx="2"/><rect x="13.3" y="13.3" width="7.2" height="7.2" rx="2"/></svg>';
      row.appendChild(back);
      state.backEl = back;
    }

    /* برند */
    if (!brand) {
      brand = el('div', 'brand');
      var title = el('h1', 'mshell-title');
      title.id = 'mshellTitle';
      brand.appendChild(title);
      state.titleEl = title;
      brand.appendChild(el('span', 'brand-text'));
      var bt = brand.querySelector('.brand-text');
      bt.appendChild(title);
      state.titleEl.textContent = appName();
    }
    if (!isHub && slug && !/^[a-z0-9-]+$/.test(slug)) slug = '';
    if (!isHub && slug && !brand.querySelector('.mshell-icon')) {
      var icon = doc.createElement('img');
      icon.className = 'mshell-icon';
      icon.alt = '';
      icon.width = 30;
      icon.height = 30;
      icon.setAttribute('aria-hidden', 'true');
      icon.setAttribute('decoding', 'async');
      icon.src = '../../assets/app-icons/' + slug + '.webp';
      brand.insertBefore(icon, brand.firstChild);
    }
    row.appendChild(brand);

    /* کنش‌ها */
    var actions = el('div', 'mshell-actions');
    for (var a = 0; a < extras.length; a++) {
      var ex = extras[a];
      ex.classList.add('mshell-extra');
      if (/(^|\s)chip(\s|-|$)/.test(ex.className || '')) ex.classList.add('mshell-chip');
      actions.appendChild(ex);
    }

    /* زبان */
    if (langEl) {
      langEl.classList.add('mshell-lang');
      normalizeLang(langEl);
      actions.appendChild(langEl);
    } else if (slug === 'expense-ledger-fa' || (createdHeader && !isHub)) {
      var pill = el('div', 'mshell-lang');
      pill.setAttribute('role', 'group');
      pill.setAttribute('aria-label', 'Language');
      state.shellLangBtns = [];
      for (var li = 0; li < LANGS.length; li++) {
        var code = LANGS[li];
        var b = el('button');
        b.type = 'button';
        b.setAttribute('data-lang', code);
        b.setAttribute('aria-pressed', code === langCode() ? 'true' : 'false');
        b.setAttribute('aria-label', LANG_ARIA[code]);
        b.innerHTML = '<span class="lang-flag" aria-hidden="true">' + FLAGS[code] + '</span><span class="lang-code">' + code.toUpperCase() + '</span>';
        pill.appendChild(b);
        state.shellLangBtns.push(b);
      }
      actions.appendChild(pill);
      if (slug === 'expense-ledger-fa') {
        pill.addEventListener('click', function (ev) {
          var btn = ev.target && ev.target.closest ? ev.target.closest('[data-lang]') : null;
          if (!btn) return;
          var c = btn.getAttribute('data-lang');
          // شنوندهٔ سراسری خود اپ (data-lang) کلیک را می‌گیرد؛ این فقط برای هم‌گام‌سازی تاخیری است
          setTimeout(function () { if (langCode() !== c) syncLang(langCode()); }, 30);
        });
      }
    } else {
      var single = el('span', 'mshell-lang mshell-lang-single');
      single.innerHTML = '<span class="lang-flag" aria-hidden="true">🇮🇷</span><span class="lang-code">FA</span>';
      state.singleBadge = single;
      actions.appendChild(single);
    }

    /* پوسته */
    if (themeNative) {
      themeNative.classList.add('mshell-theme');
      actions.appendChild(themeNative);
      state.themeBtn = themeNative;
      if (themeNative.hasAttribute('data-act')) {
        // اپ‌هایی که با delegation روی data-act کار می‌کنند (مثل فیلم و سریال)
      }
    } else if (modeBtns) {
      state.modeBtns = modeBtns;
      var tbtn = el('button', 'mshell-theme mshell-theme-proxy');
      tbtn.type = 'button';
      tbtn.addEventListener('click', function () {
        var target = resolved() === 'dark' ? 'light' : 'dark';
        var hit = null;
        for (var i = 0; i < state.modeBtns.length; i++) {
          if (state.modeBtns[i].getAttribute('data-theme-mode') === target) { hit = state.modeBtns[i]; break; }
        }
        if (hit) { hit.click(); } else { applyAttr(target); }
        setTimeout(function () { state.lastTheme = null; observeTheme(); }, 40);
      });
      actions.appendChild(tbtn);
      state.themeBtn = tbtn;
    } else {
      var sbtn = el('button', 'mshell-theme mshell-theme-synth');
      sbtn.type = 'button';
      if (slug === 'expense-ledger-fa') {
        sbtn.setAttribute('data-thtoggle', '1');
        sbtn.setAttribute('aria-label', 'تغییر حالت روشن/تیره');
      } else {
        sbtn.addEventListener('click', function () {
          var target = resolved() === 'dark' ? 'light' : 'dark';
          applyAttr(target);
          state.lastTheme = null;
          observeTheme();
        });
      }
      actions.appendChild(sbtn);
      state.themeBtn = sbtn;
    }

    /* لنگرهای بخش‌ها (مثل «جعبۀ نجات آفلاین») روی نمایشگر پهن داخل همان ردیف می‌نشینند */
    var extraRows = [];
    for (var k3 = 0; k3 < keepBlocks.length; k3++) {
      var bloc = keepBlocks[k3];
      var isNav = bloc.tagName === 'NAV' || bloc.classList.contains('site-nav');
      if (isNav) {
        bloc.classList.add('mshell-nav');
        row.appendChild(bloc);
      } else {
        var wrapEl = el('div', 'mshell-extra-row');
        wrapEl.appendChild(bloc);
        extraRows.push(wrapEl);
      }
    }

    row.appendChild(actions);
    header.appendChild(row);
    for (var k4 = 0; k4 < extraRows.length; k4++) header.appendChild(extraRows[k4]);
    if (stashUsed) header.appendChild(stash);

    /* ---- هم‌گام‌سازی اولیهٔ پوسته و زبان ---- */
    state.canSyncLang = !!(langEl || state.shellLangBtns);
    var sharedLang = LS.get(LANG_KEY);
    if (LANGS.indexOf(sharedLang) >= 0 && state.canSyncLang) {
      if (langCode() !== sharedLang && langEl) {
        var lb = langEl.querySelector('[data-lang="' + sharedLang + '"]');
        if (lb) { try { lb.click(); } catch (err) {} }
      } else if (langCode() !== sharedLang && state.shellLangBtns) {
        var sb = langEl ? null : state.shellLangBtns.filter(function (x) { return x.getAttribute('data-lang') === sharedLang; })[0];
        if (sb) { try { sb.click(); } catch (err2) {} }
      }
    }
    /* اپ‌های تک‌زبانه کلید زبان مشترک را دست نمی‌زنند (زبان کاربر در اپ‌های چندزبانه حفظ می‌شود) */
    if (state.canSyncLang) syncLang(langCode());

    /* ---- پوستهٔ مشترک: اگر مقدار مشترک با وضعیت فعلی اپ یکی نیست، با کنترل خود اپ اعمال شود ---- */
    if (sharedTheme0 === 'light' || sharedTheme0 === 'dark') {
      if (initialResolved !== sharedTheme0) {
        if (themeNative) {
          try { themeNative.click(); } catch (e3) {}
        } else if (modeBtns) {
          var hit2 = null;
          for (var i2 = 0; i2 < modeBtns.length; i2++) {
            if (modeBtns[i2].getAttribute('data-theme-mode') === sharedTheme0) { hit2 = modeBtns[i2]; break; }
          }
          if (hit2) { try { hit2.click(); } catch (e4) {} }
        }
        if (resolved() !== sharedTheme0) applyAttr(sharedTheme0);
      }
      syncTheme(resolved());
    } else {
      syncTheme(resolved());
    }
    updateLabels();

    /* اپ دخل‌وخرج: رندر مجدد تا عنوان/زبان/پوستهٔ تازه بیاید */
    if (slug === 'expense-ledger-fa' && typeof window.__i18nRefresh === 'function') {
      try { window.__i18nRefresh(); } catch (e5) {}
    }
  }

  /* ---------- نرمال‌سازی دکمه‌های زبان ---------- */
  function normalizeLang(langEl) {
    var btns = langEl.querySelectorAll('button, [data-lang]');
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      var code = (b.getAttribute('data-lang') || b.textContent || '').trim().toLowerCase();
      if (code.length > 2) code = code.slice(0, 2);
      if (LANGS.indexOf(code) < 0) continue;
      b.setAttribute('data-lang', code);
      if (!b.querySelector('.lang-flag')) {
        var f = el('span', 'lang-flag');
        f.setAttribute('aria-hidden', 'true');
        f.textContent = FLAGS[code];
        b.insertBefore(f, b.firstChild);
      }
      if (!b.querySelector('.lang-code')) {
        var kids = Array.prototype.slice.call(b.childNodes);
        for (var k = 0; k < kids.length; k++) {
          if (kids[k].nodeType === 3) b.removeChild(kids[k]);
        }
        var c = el('span', 'lang-code');
        c.textContent = code.toUpperCase();
        var flag = b.querySelector('.lang-flag');
        if (flag && flag.nextSibling) b.insertBefore(c, flag.nextSibling);
        else b.appendChild(c);
      }
    }
  }

  /* ---------- رصد تغییر زبان/پوسته و آینه‌کردن در کلیدهای مشترک ---------- */
  var mo = null;
  function observeTheme() {
    var t = root.getAttribute('data-theme');
    if (t === 'light' || t === 'dark') {
      if (t !== state.lastTheme) syncTheme(t);
    } else if (state.lastTheme) {
      // اپ attr را برداشت (حالت سیستم) → مقدار موثر را ثبت کن
      var eff = resolved();
      if (eff !== state.lastTheme) syncTheme(eff);
    }
    updateLabels();
  }
  function startObserver() {
    if (mo || typeof MutationObserver === 'undefined') return;
    mo = new MutationObserver(function (muts) {
      var touchedTheme = false, touchedLang = false;
      for (var i = 0; i < muts.length; i++) {
        var an = muts[i].attributeName;
        if (an === 'data-theme') touchedTheme = true;
        if (an === 'lang' || an === 'dir' || an === 'data-lang') touchedLang = true;
      }
      if (touchedTheme) observeTheme();
      if (touchedLang) {
        var c = langCode();
        if (c !== state.lastLang && state.canSyncLang) syncLang(c);
        if (state.titleEl) state.titleEl.textContent = appName();
        updateLabels();
      }
    });
    mo.observe(root, { attributes: true, attributeFilter: ['data-theme', 'lang', 'dir', 'data-lang'] });
  }

  function init() {
    try {
      build();
      startObserver();
    } catch (err) {
      /* پوسته هرگز نباید اپ را از کار بیندازد */
      if (window.console && console.warn) console.warn('[mehdi-shell]', err);
    }
  }

  /* مهم: اسکریپت defer دقیقاً پیش از DOMContentLoaded اجرا می‌شود، ولی اپ‌هایی که
     راه‌اندازی‌شان را به DOMContentLoaded سپرده‌اند هنوز init نشده‌اند. پس پوسته هم
     بعد از listenerهای خود اپ (روی DOMContentLoaded + یک tick) ساخته می‌شود تا
     زبان/پوستهٔ ذخیره‌شده را از خود اپ بخواند و هیچ کلیدی را بازنویسی نکند. */
  if (doc.readyState === 'complete') {
    setTimeout(init, 0);
  } else {
    doc.addEventListener('DOMContentLoaded', function () { setTimeout(init, 0); });
  }
})();

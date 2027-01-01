/* ==========================================================================
   hub.js — منطق هاب تصویری «مهدی‌اپس» (mehdi-apps-hub-v3-bento)
   --------------------------------------------------------------------------
   • بدون وابستگی و بدون ES module (سازگار با file://).
   • داده‌ها از data/apps.js (window.HUB_DATA) خوانده می‌شوند.
   • کاشی‌های تصویری Bento: آیکون WebP + هالهٔ رنگی [data-accent] + عنوان کوتاه.
   • چهار زبان FA | EN | AR | ZH (بدون پرچم) با کلید hub_lang_v3.
   • کلیدها: hub_pins_v2 (سنجاق‌ها) · hub_recent_v2 (اخیر) · panel_theme (پوسته).
   ========================================================================== */
(function () {
  'use strict';

  var DATA = window.HUB_DATA || {};
  var APPS = Array.isArray(DATA.apps) ? DATA.apps.slice() : [];
  var CATEGORIES = Array.isArray(DATA.categories) ? DATA.categories : [];
  var BASE_HREF = typeof DATA.baseHref === 'string' ? DATA.baseHref : './apps/';
  var ENTRY = typeof DATA.entry === 'string' ? DATA.entry : 'index.html';
  var SITE_URL = (DATA.site && DATA.site.url) || 'https://mehdiaskari.ir';
  var LANGS = Array.isArray(DATA.langs) && DATA.langs.length ? DATA.langs : [
    { id: 'fa', label: 'FA', dir: 'rtl', htmlLang: 'fa' },
    { id: 'en', label: 'EN', dir: 'ltr', htmlLang: 'en' },
    { id: 'ar', label: 'AR', dir: 'rtl', htmlLang: 'ar' },
    { id: 'zh', label: 'ZH', dir: 'ltr', htmlLang: 'zh-CN' }
  ];
  var LANGS_BY_ID = {};
  LANGS.forEach(function (l) { LANGS_BY_ID[l.id] = l; });

  var KEYS = { pins: 'hub_pins_v2', recent: 'hub_recent_v2', lang: 'hub_lang_v3' };
  var RECENT_MAX = 6;
  var ICON_BASE = './assets/app-icons/';

  var RU = window.RTLUtils || {};

  /* ---------- متن‌های چهارزبانهٔ رابط ---------- */
  var I18N = {
    fa: {
      docTitle: 'مهدی‌اپس — هاب تصویری اپ‌های آفلاین',
      metaDesc: 'هاب تصویری اپ‌های آفلاین مهدی عسکری: ۳۲ اپ در یک نگاه، جست‌وجوی فوری، چهار زبان و پوستهٔ روشن/تیره — کاملاً آفلاین.',
      skip: 'پرش به محتوای اصلی',
      brand: 'مهدی‌اپس',
      brandSub: '{n} اپ آفلاین',
      homeLabel: 'مهدی‌اپس — خانه',
      langLabel: 'زبان',
      themeLabel: 'پوسته',
      themeLight: 'روشن',
      themeDark: 'تیره',
      themeSystem: 'سیستم',
      heroTitle: '{n} اپ آفلاین',
      heroKicker: 'همه یک‌جا، بدون اینترنت',
      featuredTitle: 'منتخب',
      featuredAria: 'اپ‌های منتخب',
      searchPlaceholder: 'جست‌وجو…',
      searchLabel: 'جست‌وجو در اپ‌ها',
      clearSearch: 'پاک کردن جست‌وجو',
      pillsLabel: 'دسته‌بندی اپ‌ها',
      recent: 'اخیراً باز شده',
      recentClear: 'پاک کردن',
      appsTitleAll: 'همهٔ اپ‌ها',
      appsCount: '{n} اپ',
      noResult: 'بدون نتیجه',
      offline: 'آفلاین',
      pinnedTitle: 'سنجاق‌شده‌ها',
      pinAdd: 'سنجاق کردن {t}',
      pinRemove: 'برداشتن سنجاق {t}',
      pinAddToast: '«{t}» سنجاق شد.',
      pinRemoveToast: '«{t}» از سنجاق برداشته شد.',
      emptyPinTitle: 'هنوز اپی سنجاق نکرده‌ای',
      emptyPinText: 'با ستارهٔ گوشهٔ هر کاشی، اپ‌های پرکاربردت را اینجا نگه دار.',
      emptyShowAll: 'نمایش همهٔ اپ‌ها',
      emptySearchTitle: 'اپی پیدا نشد',
      emptySearchText: 'عبارت دیگری را امتحان کن؛ مثلاً «تقویم»، «PDF» یا «فاکتور».',
      emptySearchReset: 'پاک کردن جست‌وجو',
      emptyCatTitle: 'اپی در این دسته نیست',
      emptyCatText: 'دستهٔ دیگری را انتخاب کن.',
      footerNote: 'مهدی‌اپس · همهٔ اپ‌ها در یک صفحه، بدون اینترنت',
      openApp: 'باز کردن {t}',
      updTitle: 'به‌روزرسانی',
      updAuto: 'نسخهٔ تازهٔ هاب بارگذاری شد؛ صفحه تا لحظه‌ای دیگر تازه می‌شود…',
      updDirty: 'نسخهٔ تازه آماده است؛ بعد از ذخیرهٔ تغییرات صفحه را تازه کنید.',
      updNow: 'همین حالا به‌روزرسانی کن'
    },
    en: {
      docTitle: 'Mehdi Apps — Visual Offline App Hub',
      metaDesc: 'Visual hub of Mehdi Askari’s offline apps: 32 apps at a glance, instant search, four languages and light/dark themes — fully offline.',
      skip: 'Skip to main content',
      brand: 'Mehdi Apps',
      brandSub: '{n} offline apps',
      homeLabel: 'Mehdi Apps — Home',
      langLabel: 'Language',
      themeLabel: 'Theme',
      themeLight: 'Light',
      themeDark: 'Dark',
      themeSystem: 'System',
      heroTitle: '{n} offline apps',
      heroKicker: 'Every app in one place, no internet',
      featuredTitle: 'Featured',
      featuredAria: 'Featured apps',
      searchPlaceholder: 'Search apps…',
      searchLabel: 'Search apps',
      clearSearch: 'Clear search',
      pillsLabel: 'Filter apps by category',
      recent: 'Recently opened',
      recentClear: 'Clear',
      appsTitleAll: 'All apps',
      appsCount: '{n} apps',
      noResult: 'No results',
      offline: 'Offline',
      pinnedTitle: 'Pinned',
      pinAdd: 'Pin {t}',
      pinRemove: 'Unpin {t}',
      pinAddToast: '“{t}” pinned.',
      pinRemoveToast: '“{t}” unpinned.',
      emptyPinTitle: 'No pinned apps yet',
      emptyPinText: 'Tap the star on any tile to keep your favorites here.',
      emptyShowAll: 'Show all apps',
      emptySearchTitle: 'No app found',
      emptySearchText: 'Try another word, like “calendar”, “PDF” or “invoice”.',
      emptySearchReset: 'Clear search',
      emptyCatTitle: 'No apps in this category',
      emptyCatText: 'Pick another category.',
      footerNote: 'Mehdi Apps · every app on one page, offline',
      openApp: 'Open {t}',
      updTitle: 'Update',
      updAuto: 'A fresh version of the hub has loaded; the page refreshes in a moment…',
      updDirty: 'A fresh version is ready; reload the page after saving your changes.',
      updNow: 'Update now'
    },
    ar: {
      docTitle: 'تطبيقات مهدي — مركز التطبيقات المرئي دون اتصال',
      metaDesc: 'مركز مرئي لتطبيقات مهدي عسكري دون اتصال: ٣٢ تطبيقًا في لمحة، بحث فوري، أربع لغات ومظهر فاتح/داكن — دون اتصال بالكامل.',
      skip: 'تخطَّ إلى المحتوى الرئيسي',
      brand: 'تطبيقات مهدي',
      brandSub: '{n} تطبيق دون اتصال',
      homeLabel: 'تطبيقات مهدي — الرئيسية',
      langLabel: 'اللغة',
      themeLabel: 'المظهر',
      themeLight: 'فاتح',
      themeDark: 'داكن',
      themeSystem: 'النظام',
      heroTitle: '{n} تطبيق دون اتصال',
      heroKicker: 'كل التطبيقات في مكان واحد، دون إنترنت',
      featuredTitle: 'مختارات',
      featuredAria: 'التطبيقات المختارة',
      searchPlaceholder: 'ابحث في التطبيقات…',
      searchLabel: 'ابحث في التطبيقات',
      clearSearch: 'مسح البحث',
      pillsLabel: 'تصفية التطبيقات حسب الفئة',
      recent: 'فُتحت مؤخرًا',
      recentClear: 'مسح',
      appsTitleAll: 'كل التطبيقات',
      appsCount: '{n} تطبيق',
      noResult: 'لا نتائج',
      offline: 'دون اتصال',
      pinnedTitle: 'المثبتة',
      pinAdd: 'تثبيت {t}',
      pinRemove: 'إلغاء تثبيت {t}',
      pinAddToast: 'تم تثبيت «{t}».',
      pinRemoveToast: 'تم إلغاء تثبيت «{t}».',
      emptyPinTitle: 'لا توجد تطبيقات مثبتة بعد',
      emptyPinText: 'اضغط النجمة على أي بطاقة لتحتفظ بمفضلاتك هنا.',
      emptyShowAll: 'عرض كل التطبيقات',
      emptySearchTitle: 'لم يُعثر على تطبيق',
      emptySearchText: 'جرّب كلمة أخرى مثل «التقويم» أو «PDF» أو «الفاتورة».',
      emptySearchReset: 'مسح البحث',
      emptyCatTitle: 'لا توجد تطبيقات في هذه الفئة',
      emptyCatText: 'اختر فئة أخرى.',
      footerNote: 'تطبيقات مهدي · كل التطبيقات في صفحة واحدة، دون اتصال',
      openApp: 'فتح {t}',
      updTitle: 'تحديث',
      updAuto: 'تم تحميل نسخة جديدة من المركز؛ ستُحدَّث الصفحة بعد لحظات…',
      updDirty: 'النسخة الجديدة جاهزة؛ أعد تحميل الصفحة بعد حفظ تغييراتك.',
      updNow: 'حدِّث الآن'
    },
    zh: {
      docTitle: '迈赫迪应用 — 离线应用视觉中心',
      metaDesc: '迈赫迪·阿斯卡里离线应用的视觉中心：32 个应用一目了然，即时搜索，四种语言，浅色/深色主题——完全离线。',
      skip: '跳到主要内容',
      brand: '迈赫迪应用',
      brandSub: '{n} 个离线应用',
      homeLabel: '迈赫迪应用 — 首页',
      langLabel: '语言',
      themeLabel: '主题',
      themeLight: '浅色',
      themeDark: '深色',
      themeSystem: '系统',
      heroTitle: '{n} 个离线应用',
      heroKicker: '所有应用尽在一页，无需网络',
      featuredTitle: '精选',
      featuredAria: '精选应用',
      searchPlaceholder: '搜索应用…',
      searchLabel: '搜索应用',
      clearSearch: '清除搜索',
      pillsLabel: '按分类筛选应用',
      recent: '最近打开',
      recentClear: '清除',
      appsTitleAll: '全部应用',
      appsCount: '{n} 个应用',
      noResult: '无结果',
      offline: '离线',
      pinnedTitle: '已置顶',
      pinAdd: '置顶 {t}',
      pinRemove: '取消置顶 {t}',
      pinAddToast: '已置顶“{t}”。',
      pinRemoveToast: '已取消置顶“{t}”。',
      emptyPinTitle: '还没有置顶应用',
      emptyPinText: '点按任意卡片上的星标，把常用应用留在这里。',
      emptyShowAll: '显示全部应用',
      emptySearchTitle: '没有找到应用',
      emptySearchText: '换个词试试，例如“日历”“PDF”或“发票”。',
      emptySearchReset: '清除搜索',
      emptyCatTitle: '此分类下没有应用',
      emptyCatText: '请选择其他分类。',
      footerNote: '迈赫迪应用 · 所有应用尽在一页，离线可用',
      openApp: '打开 {t}',
      updTitle: '更新',
      updAuto: '已加载新版中心，页面即将刷新…',
      updDirty: '新版本已就绪；保存修改后请刷新页面。',
      updNow: '立即更新'
    }
  };

  /* ---------- آیکون‌های برداری کوچک رابط (بدون درخواست خارجی) ---------- */
  var STAR_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3.2l2.75 5.57 6.15.9-4.45 4.33 1.05 6.12L12 17.23 6.5 20.12l1.05-6.12L3.1 9.67l6.15-.9L12 3.2z"/></svg>';
  /* دادهٔ زندهٔ اختیاری: کاتالوگ /v1/catalog فقط برای نشان‌دادن اپ‌های دارای دادهٔ زنده */
  var dataLiveMap = null;

  var ARROW_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>';
  var SUN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
  var MOON_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
  var AUTO_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect width="18" height="12" x="3" y="4" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/></svg>';

  /* ---------- ابزارهای کوچک ---------- */
  var FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
  var AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';

  function formatNum(n, lang) {
    var s = String(n);
    if (lang === 'fa') return s.replace(/[0-9]/g, function (d) { return FA_DIGITS[+d]; });
    if (lang === 'ar') return s.replace(/[0-9]/g, function (d) { return AR_DIGITS[+d]; });
    return s;
  }

  function esc(s) {
    return String(s === null || s === undefined ? '' : s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  /* یکسان‌سازی متن برای جست‌وجو */
  function fold(input) {
    var s = String(input === null || input === undefined ? '' : input);
    if (typeof RU.normalizePersianText === 'function') s = RU.normalizePersianText(s);
    if (typeof RU.toLatinDigits === 'function') s = RU.toLatinDigits(s);
    s = s.toLowerCase();
    s = s.replace(/[\u200c\u200d\u200e\u200f\u202a-\u202e\u00ad]/g, ' ');
    s = s.replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627');
    s = s.replace(/\u0649/g, '\u06cc');
    s = s.replace(/\u0626/g, '\u06cc');
    s = s.replace(/\u0624/g, '\u0648');
    s = s.replace(/\u0629/g, '\u0647');
    s = s.replace(/\u0643/g, '\u06a9');
    s = s.replace(/[\u064b-\u0652\u0670]/g, '');
    s = s.replace(/[.,،؛;:!?؟()«»"'\[\]{}\-_/\\|+*=~`^%$#@&]/g, ' ');
    s = s.replace(/\s+/g, ' ').trim();
    return s;
  }

  /* ---------- ذخیره‌سازی محلی ---------- */
  var Store = {
    get: function (key, fallback) {
      try {
        var raw = window.localStorage.getItem(key);
        if (raw === null) return fallback;
        var val = JSON.parse(raw);
        return val === null || val === undefined ? fallback : val;
      } catch (e) {
        return fallback;
      }
    },
    set: function (key, value) {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (e) {
        return false;
      }
    },
    getRaw: function (key) {
      try { return window.localStorage.getItem(key); } catch (e) { return null; }
    },
    setRaw: function (key, value) {
      try { window.localStorage.setItem(key, value); return true; } catch (e) { return false; }
    }
  };

  /* ---------- ایندکس اپ‌ها ---------- */
  var BY_SLUG = {};
  var CATEGORY_BY_ID = {};

  CATEGORIES.forEach(function (c) {
    if (c && typeof c.id === 'string') CATEGORY_BY_ID[c.id] = c;
  });

  APPS.forEach(function (app, index) {
    if (!app || !app.slug) return;
    app._order = index;
    var kw = Array.isArray(app.keywords) ? app.keywords.join(' ') : (app.keywords || '');
    var shorts = app.short && typeof app.short === 'object' ? Object.keys(app.short).map(function (k) { return app.short[k]; }).join(' ') : '';
    app._hay = fold([shorts, app.title, app.desc, kw, app.slug, String(app.slug).replace(/-/g, ' ')].join(' '));
    BY_SLUG[app.slug] = app;
  });

  APPS = APPS.filter(function (a) { return a && a.slug; });

  function loadList(key, limit) {
    var raw = Store.get(key, []);
    if (!Array.isArray(raw)) return [];
    var out = [];
    for (var i = 0; i < raw.length; i++) {
      var s = raw[i];
      if (typeof s !== 'string') continue;
      if (!BY_SLUG[s]) continue;
      if (out.indexOf(s) !== -1) continue;
      out.push(s);
    }
    if (limit && out.length > limit) out = out.slice(0, limit);
    return out;
  }

  var savedLang = Store.getRaw(KEYS.lang);
  if (savedLang && savedLang.charAt(0) === '"') { try { savedLang = JSON.parse(savedLang); } catch (e) { /* خام */ } }
  if (!savedLang || !LANGS_BY_ID[savedLang]) savedLang = (DATA.defaultLang && LANGS_BY_ID[DATA.defaultLang]) ? DATA.defaultLang : 'fa';

  var state = {
    lang: savedLang,
    query: '',
    cat: 'all',
    pins: loadList(KEYS.pins, 0),
    recent: loadList(KEYS.recent, RECENT_MAX)
  };

  function savePins() { Store.set(KEYS.pins, state.pins); }
  function saveRecent() { Store.set(KEYS.recent, state.recent); }

  function t(key, vars) {
    var dict = I18N[state.lang] || I18N.fa;
    var s = dict[key];
    if (s === undefined) s = I18N.fa[key] !== undefined ? I18N.fa[key] : key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.split('{' + k + '}').join(String(vars[k]));
      });
    }
    return s;
  }

  function num(n) { return formatNum(n, state.lang); }

  function shortOf(app) {
    if (app.short && typeof app.short === 'object') {
      return app.short[state.lang] || app.short.fa || app.title || app.slug;
    }
    return app.title || app.slug;
  }

  function categoryLabel(cat) {
    if (!cat) return '';
    if (typeof cat.label === 'string') return cat.label;
    if (cat.label && typeof cat.label === 'object') return cat.label[state.lang] || cat.label.fa || cat.id;
    return cat.id;
  }

  /* ---------- عناصر صفحه ---------- */
  var els = {
    search: document.getElementById('search'),
    searchClear: document.getElementById('searchClear'),
    pills: document.getElementById('pills'),
    grid: document.getElementById('grid'),
    empty: document.getElementById('empty'),
    emptyTitle: document.getElementById('emptyTitle'),
    emptyText: document.getElementById('emptyText'),
    emptyReset: document.getElementById('emptyReset'),
    appsTitle: document.getElementById('appsTitle'),
    resultCount: document.getElementById('resultCount'),
    featuredSection: document.getElementById('featuredSection'),
    featured: document.getElementById('featured'),
    featuredTitleEl: document.getElementById('featuredTitle'),
    recentSection: document.getElementById('recentSection'),
    recentRow: document.getElementById('recentRow'),
    recentClear: document.getElementById('recentClear'),
    brandSub: document.getElementById('brandSub'),
    brandLink: document.getElementById('brandLink'),
    heroTitle: document.getElementById('heroTitle'),
    themeMeta: document.querySelector('meta[name="theme-color"]'),
    descMeta: document.querySelector('meta[name="description"]'),
    langSwitch: document.getElementById('lang-switch'),
    themeSwitch: document.getElementById('theme-switch')
  };

  /* ---------- رندر ---------- */
  function hrefFor(app) {
    if (typeof app.href === 'string' && app.href) return app.href;
    return BASE_HREF + app.slug + '/' + ENTRY;
  }

  function iconPath(app) {
    return ICON_BASE + app.slug + '.webp';
  }

  function tooltipFor(app) {
    if (state.lang === 'fa') return app.title + ' — ' + app.desc;
    return shortOf(app) + ' — ' + app.title;
  }

  function countInCategory(catId) {
    if (catId === 'all') return APPS.length;
    if (catId === 'pinned') return state.pins.length;
    var n = 0;
    APPS.forEach(function (a) { if (a.category === catId) n++; });
    return n;
  }

  function visibleApps() {
    var q = fold(state.query);
    var tokens = q ? q.split(' ') : [];
    var list = APPS.filter(function (app) {
      if (state.cat === 'pinned') {
        if (state.pins.indexOf(app.slug) === -1) return false;
      } else if (state.cat !== 'all' && app.category !== state.cat) {
        return false;
      }
      for (var i = 0; i < tokens.length; i++) {
        if (app._hay.indexOf(tokens[i]) === -1) return false;
      }
      return true;
    });

    var pinOrder = {};
    state.pins.forEach(function (slug, i) { pinOrder[slug] = i; });

    list.sort(function (a, b) {
      var pa = Object.prototype.hasOwnProperty.call(pinOrder, a.slug);
      var pb = Object.prototype.hasOwnProperty.call(pinOrder, b.slug);
      if (pa && pb) return pinOrder[a.slug] - pinOrder[b.slug];
      if (pa) return -1;
      if (pb) return 1;
      return a._order - b._order;
    });

    return list;
  }

  function featuredApps() {
    var slugs = Array.isArray(DATA.featured) ? DATA.featured : [];
    return slugs.map(function (s) { return BY_SLUG[s]; }).filter(Boolean);
  }

  function featureCardHtml(app, index) {
    var title = shortOf(app);
    var lead = index === 0 ? ' feature-card--lead' : '';
    return '<a class="feature-card' + lead + '" href="' + esc(hrefFor(app)) + '" data-launch="' + esc(app.slug) + '" data-slug="' + esc(app.slug) + '" data-accent="' + esc(app.accent || 'tools') + '" aria-label="' + esc(t('openApp', { t: title })) + '" title="' + esc(tooltipFor(app)) + '">' +
      '<span class="feature-card__aura" aria-hidden="true"></span>' +
      '<span class="feature-card__icon" aria-hidden="true"><img src="' + esc(iconPath(app)) + '" width="96" height="96" alt="" decoding="async"></span>' +
      '<span class="feature-card__body">' +
        '<span class="feature-card__title">' + esc(title) + '</span>' +
        '<span class="feature-card__meta"><span class="feature-card__badge">' + esc(t('offline')) + '</span></span>' +
      '</span>' +
      '<span class="feature-card__arrow icon--directional" aria-hidden="true">' + ARROW_SVG + '</span>' +
    '</a>';
  }

  function renderFeatured() {
    if (!els.featured || !els.featuredSection) return;
    var items = featuredApps();
    if (!items.length) { els.featuredSection.hidden = true; return; }
    var html = '';
    for (var i = 0; i < items.length; i++) html += featureCardHtml(items[i], i);
    els.featured.innerHTML = html;
  }

  function buildPills() {
    var html = '';
    CATEGORIES.forEach(function (c) {
      var label = categoryLabel(c);
      var count = countInCategory(c.id);
      html += '<button type="button" class="pill" data-cat="' + esc(c.id) + '" aria-pressed="' + (state.cat === c.id ? 'true' : 'false') + '" aria-label="' + esc(label + ' · ' + t('appsCount', { n: num(count) })) + '">' +
        esc(label) +
      '</button>';
    });
    els.pills.innerHTML = html;
    schedulePillsFade();
  }

  function updatePills() {
    var btns = els.pills.querySelectorAll('.pill');
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute('data-cat') === state.cat;
      btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    syncPillsFade();
  }

  /* ماسک محوشدگی لبهٔ قرص‌ها: فقط لبه‌ای که محتوایش پنهان است محو می‌شود */
  function syncPillsFade() {
    var el = els.pills;
    if (!el) return;
    var kids = el.querySelectorAll('.pill');
    if (!kids.length) { el.classList.remove('is-fade-left', 'is-fade-right'); return; }
    var c = el.getBoundingClientRect();
    if (c.width <= 0) { el.classList.remove('is-fade-left', 'is-fade-right'); return; }
    var minLeft = Infinity, maxRight = -Infinity;
    for (var i = 0; i < kids.length; i++) {
      var b = kids[i].getBoundingClientRect();
      if (b.width <= 0) continue;
      if (b.left < minLeft) minLeft = b.left;
      if (b.right > maxRight) maxRight = b.right;
    }
    var hiddenLeft = minLeft < c.left - 2;
    var hiddenRight = maxRight > c.right + 2;
    el.classList.toggle('is-fade-left', hiddenLeft);
    el.classList.toggle('is-fade-right', hiddenRight);
  }
  function schedulePillsFade() {
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(syncPillsFade);
    else syncPillsFade();
  }

  function focusActivePill() {
    var btn = els.pills.querySelector('.pill[aria-pressed="true"]');
    if (btn) {
      try { btn.focus({ preventScroll: true }); } catch (e) { btn.focus(); }
    }
  }

  function pinLabel(app, pinned) {
    return t(pinned ? 'pinRemove' : 'pinAdd', { t: shortOf(app) });
  }

  function tileHtml(app) {
    var pinned = state.pins.indexOf(app.slug) !== -1;
    var href = hrefFor(app);
    var title = shortOf(app);
    var accent = app.accent || 'tools';
    return '<article class="app-tile" data-slug="' + esc(app.slug) + '" data-cat="' + esc(app.category) + '" data-accent="' + esc(accent) + '"' + (pinned ? ' data-pinned="true"' : '') + '>' +
      '<a class="app-tile__link" href="' + esc(href) + '" data-launch="' + esc(app.slug) + '" aria-label="' + esc(t('openApp', { t: title })) + '" title="' + esc(tooltipFor(app)) + '">' +
        '<span class="app-tile__aura" aria-hidden="true"></span>' +
        '<span class="app-tile__icon" aria-hidden="true"><img src="' + esc(iconPath(app)) + '" width="64" height="64" loading="lazy" decoding="async" alt=""></span>' +
        '<span class="app-tile__title">' + esc(title) + '</span>' +
        '<span class="app-tile__foot">' +
          '<span class="app-tile__badge">' + esc(t('offline')) + '</span>' +
          '<span class="app-tile__arrow icon--directional" aria-hidden="true">' + ARROW_SVG + '</span>' +
        '</span>' +
      '</a>' +
      '<button type="button" class="app-tile__pin" data-pin="' + esc(app.slug) + '" aria-pressed="' + (pinned ? 'true' : 'false') + '" aria-label="' + esc(pinLabel(app, pinned)) + '" title="' + esc(pinLabel(app, pinned)) + '">' + STAR_SVG + '</button>' +
    '</article>';
  }

  function setEmptyCopy() {
    var q = state.query.trim();
    if (state.cat === 'pinned' && state.pins.length === 0 && !q) {
      els.emptyTitle.textContent = t('emptyPinTitle');
      els.emptyText.textContent = t('emptyPinText');
      els.emptyReset.textContent = t('emptyShowAll');
    } else if (q) {
      els.emptyTitle.textContent = t('emptySearchTitle');
      els.emptyText.textContent = t('emptySearchText');
      els.emptyReset.textContent = t('emptySearchReset');
    } else {
      els.emptyTitle.textContent = t('emptyCatTitle');
      els.emptyText.textContent = t('emptyCatText');
      els.emptyReset.textContent = t('emptyShowAll');
    }
  }

  function renderGrid(focusPinSlug) {
    var list = visibleApps();
    var has = list.length > 0;
    var html = '';
    for (var i = 0; i < list.length; i++) html += tileHtml(list[i]);
    els.grid.innerHTML = html;
    els.grid.hidden = !has;
    els.empty.hidden = has;

    var heading = t('appsTitleAll');
    if (state.cat === 'pinned') heading = t('pinnedTitle');
    else if (state.cat !== 'all' && CATEGORY_BY_ID[state.cat]) heading = categoryLabel(CATEGORY_BY_ID[state.cat]);
    els.appsTitle.textContent = heading;
    els.resultCount.textContent = has ? t('appsCount', { n: num(list.length) }) : t('noResult');

    if (!has) setEmptyCopy();
    decorateDataLive();

    if (focusPinSlug) {
      var btn = els.grid.querySelector('.app-tile__pin[data-pin="' + focusPinSlug + '"]');
      if (btn) btn.focus();
      else focusActivePill();
    }
  }

  function recentChipHtml(app) {
    return '<a class="recent-chip" href="' + esc(hrefFor(app)) + '" data-launch="' + esc(app.slug) + '" data-slug="' + esc(app.slug) + '" data-accent="' + esc(app.accent || 'tools') + '">' +
      '<span class="recent-chip__icon" aria-hidden="true"><img src="' + esc(iconPath(app)) + '" width="28" height="28" alt="" decoding="async"></span>' +
      '<span class="recent-chip__title">' + esc(shortOf(app)) + '</span>' +
      '</a>';
  }

  function renderRecent() {
    var items = [];
    state.recent.forEach(function (slug) {
      if (BY_SLUG[slug]) items.push(BY_SLUG[slug]);
    });
    if (!items.length) {
      els.recentRow.innerHTML = '';
      els.recentSection.hidden = true;
      return;
    }
    var html = '';
    for (var i = 0; i < items.length; i++) html += recentChipHtml(items[i]);
    els.recentRow.innerHTML = html;
    els.recentSection.hidden = false;
  }

  function syncSearchUI() {
    els.searchClear.hidden = els.search.value.length === 0;
  }

  function syncFeaturedVisibility() {
    if (!els.featuredSection) return;
    var clean = !state.query.trim() && state.cat === 'all';
    els.featuredSection.hidden = !clean;
  }

  /* ---------- کنش‌ها ---------- */
  function recordRecent(slug) {
    if (!BY_SLUG[slug]) return;
    var next = [slug];
    for (var i = 0; i < state.recent.length && next.length < RECENT_MAX; i++) {
      if (state.recent[i] !== slug) next.push(state.recent[i]);
    }
    state.recent = next;
    saveRecent();
  }

  function applyPinState(slug, pinned) {
    var card = els.grid.querySelector('.app-tile[data-slug="' + slug + '"]');
    if (!card) return false;
    var app = BY_SLUG[slug];
    var btn = card.querySelector('.app-tile__pin');
    if (btn) {
      btn.setAttribute('aria-pressed', pinned ? 'true' : 'false');
      btn.setAttribute('aria-label', pinLabel(app, pinned));
      btn.title = pinLabel(app, pinned);
    }
    if (pinned) card.setAttribute('data-pinned', 'true');
    else card.removeAttribute('data-pinned');
    return true;
  }

  function togglePin(slug) {
    var app = BY_SLUG[slug];
    if (!app) return;
    var idx = state.pins.indexOf(slug);
    var added = idx === -1;
    if (added) state.pins.push(slug);
    else state.pins.splice(idx, 1);
    savePins();
    buildPills();
    updatePills();

    if (state.cat === 'pinned' && !added) {
      renderGrid();
      focusActivePill();
    } else {
      applyPinState(slug, added);
    }

    if (typeof RU.toast === 'function') {
      if (added) {
        RU.toast(t('pinAddToast', { t: shortOf(app) }), { type: 'success', duration: 1800 });
      } else {
        RU.toast(t('pinRemoveToast', { t: shortOf(app) }), { type: 'info', duration: 1500 });
      }
    }
  }

  function setCategory(id) {
    if (id !== 'all' && id !== 'pinned' && !CATEGORY_BY_ID[id]) id = 'all';
    if (state.cat === id) {
      focusActivePill();
      return;
    }
    state.cat = id;
    updatePills();
    syncFeaturedVisibility();
    renderGrid();
    focusActivePill();
  }

  function clearSearch(refocus) {
    els.search.value = '';
    state.query = '';
    syncSearchUI();
    syncFeaturedVisibility();
    renderGrid();
    if (refocus) els.search.focus();
  }

  /* ---------- زبان ---------- */
  function applyLang(lang) {
    if (!LANGS_BY_ID[lang]) lang = 'fa';
    state.lang = lang;
    var L = LANGS_BY_ID[lang];
    document.documentElement.lang = L.htmlLang || lang;
    document.documentElement.setAttribute('dir', L.dir || 'rtl');
    document.documentElement.setAttribute('data-lang', lang);
    Store.setRaw(KEYS.lang, lang);

    document.title = t('docTitle');
    if (els.descMeta) els.descMeta.setAttribute('content', t('metaDesc'));

    var i18nNodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < i18nNodes.length; i++) {
      var key = i18nNodes[i].getAttribute('data-i18n');
      if (key === 'heroTitle') continue; /* با عدد جای‌گذاری می‌شود */
      i18nNodes[i].textContent = t(key);
    }
    var phNodes = document.querySelectorAll('[data-i18n-placeholder]');
    for (var p = 0; p < phNodes.length; p++) {
      phNodes[p].setAttribute('placeholder', t(phNodes[p].getAttribute('data-i18n-placeholder')));
    }
    var ariaNodes = document.querySelectorAll('[data-i18n-aria]');
    for (var a = 0; a < ariaNodes.length; a++) {
      var ak = ariaNodes[a].getAttribute('data-i18n-aria');
      ariaNodes[a].setAttribute('aria-label', t(ak));
      ariaNodes[a].setAttribute('title', t(ak));
    }

    /* سرصفحه */
    if (els.brandLink) els.brandLink.setAttribute('aria-label', t('homeLabel'));
    if (els.brandSub) els.brandSub.textContent = t('brandSub', { n: num(APPS.length) });
    if (els.heroTitle) els.heroTitle.textContent = t('heroTitle', { n: num(APPS.length) });
    if (els.featuredTitleEl) els.featuredTitleEl.textContent = t('featuredTitle');
    if (els.featured) els.featured.setAttribute('aria-label', t('featuredAria'));

    /* زبان‌ها */
    if (els.langSwitch) {
      var lb = els.langSwitch.querySelectorAll('[data-lang]');
      for (var l = 0; l < lb.length; l++) {
        lb[l].setAttribute('aria-pressed', lb[l].getAttribute('data-lang') === lang ? 'true' : 'false');
      }
    }

    /* نشان‌های پوسته */
    if (els.themeSwitch) {
      var map = { light: 'themeLight', dark: 'themeDark', system: 'themeSystem' };
      var tb = els.themeSwitch.querySelectorAll('[data-theme-mode]');
      for (var b = 0; b < tb.length; b++) {
        var k = map[tb[b].getAttribute('data-theme-mode')];
        if (k) { tb[b].setAttribute('aria-label', t(k)); tb[b].title = t(k); }
      }
    }

    buildPills();
    updatePills();
    renderFeatured();
    renderRecent();
    syncFeaturedVisibility();
    renderGrid();
    syncSearchUI();
  }

  /* ---------- پوسته ---------- */
  function themeMeta(theme) {
    if (els.themeMeta) els.themeMeta.setAttribute('content', theme === 'dark' ? '#0B0D10' : '#FAF9F6');
  }

  function withViewTransition(fn) {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce && typeof document.startViewTransition === 'function') {
      try {
        document.startViewTransition(function () { fn(); });
        return;
      } catch (e) { /* افتادن به حالت معمولی */ }
    }
    fn();
  }

  function setupTheme() {
    var btns = [].slice.call(document.querySelectorAll('#theme-switch [data-theme-mode]'));
    if (!btns.length) return;

    function sync(mode) {
      btns.forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-theme-mode') === mode ? 'true' : 'false');
      });
    }

    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var mode = b.getAttribute('data-theme-mode');
        if (RU.theme && typeof RU.theme.set === 'function') {
          withViewTransition(function () { RU.theme.set(mode); });
        }
      });
    });

    if (RU.theme && typeof RU.theme.onChange === 'function') {
      RU.theme.onChange(function (e) { sync(e.mode); themeMeta(e.theme); });
      sync(RU.theme.get());
      themeMeta(RU.theme.resolved());
    } else {
      sync('system');
    }
  }

  function setupLang() {
    if (!els.langSwitch) return;
    var btns = els.langSwitch.querySelectorAll('[data-lang]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        var lang = this.getAttribute('data-lang');
        if (lang === state.lang) return;
        var run = function () { applyLang(lang); };
        if (typeof document.startViewTransition === 'function' && RU.theme && RU.theme.resolved) {
          var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          if (!reduce) {
            try { document.startViewTransition(run); return; } catch (e) { /* معمولی */ }
          }
        }
        run();
      });
    }
  }

  /* ---------- PWA: همیشه تازه روی بازگشت + به‌روزرسانی بدون از دست‌رفتن ورودی ---------- */
  function hasUnsavedInput() {
    var fields = document.querySelectorAll('input, textarea, select');
    for (var i = 0; i < fields.length; i += 1) {
      var el = fields[i];
      if (el.type === 'hidden' || el.disabled || el.readOnly) continue;
      if (el.type === 'checkbox' || el.type === 'radio') {
        if (el.checked !== el.defaultChecked) return true;
      } else if (el.tagName === 'SELECT') {
        var options = el.options || [];
        for (var j = 0; j < options.length; j += 1) {
          if (options[j].selected !== options[j].defaultSelected) return true;
        }
      } else if (el.value && el.value !== el.defaultValue) {
        return true;
      }
    }
    return false;
  }

  function handleUpdateAvailable() {
    var dirty = hasUnsavedInput();
    var toastApi = RU.toast;

    if (!dirty) {
      if (typeof toastApi === 'function') {
        toastApi(t('updAuto'), { type: 'info', title: t('updTitle'), duration: 1800 });
      }
      window.setTimeout(function () { window.location.reload(); }, 1200);
      return;
    }

    if (typeof toastApi !== 'function') return;
    var to = toastApi(t('updDirty'), { type: 'info', title: t('updTitle'), duration: 0 });
    if (!to || !to.el) return;
    var body = to.el.querySelector('.toast__body');
    if (!body) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'toast__action';
    btn.textContent = t('updNow');
    btn.addEventListener('click', function () { window.location.reload(); });
    body.appendChild(btn);
  }

  function setupPWA() {
    if (!('serviceWorker' in navigator)) return;
    if (!/^https?:$/.test(location.protocol)) return; /* روی file:// ثبت SW ممکن نیست */

    var hadController = !!navigator.serviceWorker.controller;
    var refreshing = false;

    function askUpdate(reg) {
      if (reg && typeof reg.update === 'function') {
        try { reg.update().catch(function () {}); } catch (e) { /* بی‌صدا */ }
      }
    }

    function register() {
      navigator.serviceWorker.register('./sw.js', { scope: './' })
        .then(function (reg) {
          askUpdate(reg);
          if (reg.waiting && navigator.serviceWorker.controller) {
            try { reg.waiting.postMessage('SKIP_WAITING'); } catch (e) { /* بی‌صدا */ }
          }
          reg.addEventListener('updatefound', function () {
            var installing = reg.installing;
            if (!installing) return;
            installing.addEventListener('statechange', function () {
              if (installing.state === 'installed' && navigator.serviceWorker.controller) {
                try { installing.postMessage('SKIP_WAITING'); } catch (e) { /* بی‌صدا */ }
              }
            });
          });
        })
        .catch(function () { /* بی‌صدا */ });
    }

    function checkOnReturn() {
      navigator.serviceWorker.getRegistration().then(function (reg) {
        if (reg) askUpdate(reg);
        else register();
      }).catch(function () { register(); });
    }

    if (document.readyState === 'complete') register();
    else window.addEventListener('load', register);

    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') checkOnReturn();
    });
    window.addEventListener('online', checkOnReturn);

    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (!hadController) { hadController = true; return; }
      if (refreshing) return;
      refreshing = true;
      handleUpdateAvailable();
    });
  }

  /* ---------- رویدادها ---------- */
  function bindEvents() {
    els.search.addEventListener('input', function () {
      state.query = els.search.value;
      syncSearchUI();
      syncFeaturedVisibility();
      renderGrid();
    });

    els.searchClear.addEventListener('click', function () {
      clearSearch(true);
    });

    els.pills.addEventListener('click', function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest('.pill[data-cat]') : null;
      if (btn) setCategory(btn.getAttribute('data-cat'));
    });

    els.pills.addEventListener('scroll', schedulePillsFade, { passive: true });
    window.addEventListener('resize', schedulePillsFade);
    window.addEventListener('load', schedulePillsFade);
    if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === 'function') {
      document.fonts.ready.then(schedulePillsFade).catch(function () {});
    }

    if (els.featured) {
      els.featured.addEventListener('click', function (ev) {
        var link = ev.target && ev.target.closest ? ev.target.closest('a[data-launch]') : null;
        if (link) recordRecent(link.getAttribute('data-launch'));
      });
    }

    els.grid.addEventListener('click', function (ev) {
      var pinBtn = ev.target && ev.target.closest ? ev.target.closest('.app-tile__pin[data-pin]') : null;
      if (pinBtn) {
        togglePin(pinBtn.getAttribute('data-pin'));
        return;
      }
      var link = ev.target && ev.target.closest ? ev.target.closest('a[data-launch]') : null;
      if (link) recordRecent(link.getAttribute('data-launch'));
    });

    els.grid.addEventListener('auxclick', function (ev) {
      if (ev.button !== 1) return;
      var link = ev.target && ev.target.closest ? ev.target.closest('a[data-launch]') : null;
      if (link) recordRecent(link.getAttribute('data-launch'));
    });

    els.recentRow.addEventListener('click', function (ev) {
      var link = ev.target && ev.target.closest ? ev.target.closest('a[data-launch]') : null;
      if (link) recordRecent(link.getAttribute('data-launch'));
    });

    els.recentRow.addEventListener('auxclick', function (ev) {
      if (ev.button !== 1) return;
      var link = ev.target && ev.target.closest ? ev.target.closest('a[data-launch]') : null;
      if (link) recordRecent(link.getAttribute('data-launch'));
    });

    els.recentClear.addEventListener('click', function () {
      state.recent = [];
      saveRecent();
      renderRecent();
      els.search.focus();
    });

    els.emptyReset.addEventListener('click', function () {
      els.search.value = '';
      state.query = '';
      syncSearchUI();
      state.cat = 'all';
      updatePills();
      syncFeaturedVisibility();
      renderGrid();
      focusActivePill();
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.defaultPrevented || ev.ctrlKey || ev.metaKey || ev.altKey) return;
      var tg = ev.target || {};
      var tag = String(tg.tagName || '').toLowerCase();
      var typing = tag === 'input' || tag === 'textarea' || tag === 'select' || tg.isContentEditable === true;

      if (ev.key === '/' && !typing) {
        ev.preventDefault();
        els.search.focus();
        els.search.select();
      } else if ((ev.key === 'Escape' || ev.key === 'Esc') && document.activeElement === els.search && els.search.value) {
        ev.preventDefault();
        clearSearch(true);
      }
    });

    window.addEventListener('pageshow', function (ev) {
      if (ev.persisted) {
        state.recent = loadList(KEYS.recent, RECENT_MAX);
        renderRecent();
      }
    });
  }

  /* ---------- دادهٔ زندهٔ اختیاری (data.mehdiaskari.ir/v1/catalog) ---------- */
  function decorateDataLive() {
    if (!dataLiveMap) return;
    var tiles = document.querySelectorAll('#grid .app-tile[data-slug]');
    for (var i = 0; i < tiles.length; i++) {
      var slug = tiles[i].getAttribute('data-slug');
      if (slug && dataLiveMap[slug]) tiles[i].setAttribute('data-hub-live', 'true');
    }
  }

  function setupDataHub() {
    try {
      var DH = window.MehdiDataHub;
      if (!DH || typeof DH.getJSON !== 'function') return;
      setTimeout(function () {
        DH.getJSON('/v1/catalog', { timeoutMs: 6000 }).then(function (payload) {
          if (!payload || payload.ok !== true || payload.sample === true) return;
          var apps = (payload.data && payload.data.apps) || [];
          var map = {};
          var n = 0;
          for (var i = 0; i < apps.length; i++) {
            var a = apps[i];
            if (a && a.slug && Object.prototype.toString.call(a.dataEndpoints) === '[object Array]' && a.dataEndpoints.length) {
              map[a.slug] = a.dataEndpoints.slice();
              n += 1;
            }
          }
          if (!n) return;
          dataLiveMap = map;
          document.documentElement.setAttribute('data-hub-catalog', 'live');
          decorateDataLive();
        }, function () { /* آفلاین/خطا: هیچ تغییری در هاب داده نمی‌شود */ });
      }, 900);
    } catch (e) { /* هرگز رندر هاب را نمی‌شکند */ }
  }

  /* ---------- راه‌اندازی ---------- */
  function init() {
    var footerLink = document.querySelector('.site-footer__link');
    if (footerLink && SITE_URL) footerLink.setAttribute('href', SITE_URL);

    bindEvents();
    setupTheme();
    setupLang();
    setupPWA();
    applyLang(state.lang);
    syncFeaturedVisibility();
    setupDataHub();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

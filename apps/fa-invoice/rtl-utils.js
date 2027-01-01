/*!
 * rtl-utils.js — ابزارهای جاوااسکریپت سیستم طراحی مینیمال فارسی
 * Persian/RTL Design System · zero-dependency helpers (ES2017, browser <script>, file:// safe)
 *
 * API (window.RTLUtils):
 *   toLatinDigits(value)                    -> "123"
 *   toPersianDigits(value)                  -> "۱۲۳"
 *   formatFaNumber(value, options)          -> Intl.NumberFormat('fa-IR')
 *   formatFaYear(value, options)            -> سال بدون جداکننده ("۲۰۲۶")
 *   normalizePersianText(value)             -> ي/ك عربی -> ی/ک، نیم‌فاصله، ارقام فارسی
 *   toJalali(dateOrGy, gm, gd)              -> { jy, jm, jd }
 *   toGregorian(jy, jm, jd | {jy,jm,jd})    -> Date (نیمه‌شب محلی)
 *   formatJalali(dateOrJalali, options)     -> "۱۴۰۵/۱۰/۱۰" یا "۱۰ دی ۱۴۰۵"
 *   formatGregorianFa(date, options)        -> "۲۰۲۶/۱۲/۳۱" یا "۳۱ دسامبر ۲۰۲۶"
 *   theme.init() / .get() / .set(mode) / .resolved() / .toggle() / .onChange(fn)
 *                                          -> localStorage "panel_theme" = light|dark|system
 *   toast(message, options)  (+ .success/.error/.warning/.info)  -> پیام شناور
 *   copyText(text, options)                 -> Promise<boolean> با فالبک execCommand
 */
(function (global) {
  'use strict';

  /* ==========================================================================
     ارقام
     ========================================================================== */
  var FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
  var AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';

  /** ارقام فارسی/عربی را به لاتین تبدیل می‌کند. toLatinDigits('۱۲٣') -> '123' */
  function toLatinDigits(value) {
    if (value === null || value === undefined) return '';
    return String(value).replace(/[۰-۹٠-٩]/g, function (ch) {
      var i = FA_DIGITS.indexOf(ch);
      if (i !== -1) return String(i);
      return String(AR_DIGITS.indexOf(ch));
    });
  }

  /** ارقام لاتین/عربی را به فارسی تبدیل می‌کند. toPersianDigits('1404') -> '۱۴۰۴' */
  function toPersianDigits(value) {
    if (value === null || value === undefined) return '';
    return String(value).replace(/[0-9٠-٩]/g, function (ch) {
      if (ch >= '0' && ch <= '9') return FA_DIGITS.charAt(ch.charCodeAt(0) - 48);
      return FA_DIGITS.charAt(AR_DIGITS.indexOf(ch));
    });
  }

  function parseNumberInput(value) {
    if (typeof value === 'number') return value;
    if (value === null || value === undefined) return NaN;
    var s = toLatinDigits(String(value))
      .replace(/[٬,\s]/g, '')
      .replace(/٫/g, '.');
    if (s === '') return NaN;
    return Number(s);
  }

  /* ==========================================================================
     قالب‌بندی اعداد فارسی
     ========================================================================== */
  /**
   * formatFaNumber(1245000) -> "۱٬۲۴۵٬۰۰۰"
   * options همان گزینه‌های Intl.NumberFormat است، مثلاً { maximumFractionDigits: 0 }
   * یا { style: 'currency', currency: 'IRR' }.
   */
  function formatFaNumber(value, options) {
    var n = parseNumberInput(value);
    if (!isFinite(n)) return '';
    var opts = Object.assign({}, options || {});
    try {
      return new Intl.NumberFormat('fa-IR', opts).format(n);
    } catch (e) {
      return fallbackFormatNumber(n, opts);
    }
  }

  function fallbackFormatNumber(n, opts) {
    var negative = n < 0;
    var abs = Math.abs(n);
    var maxFrac = typeof opts.maximumFractionDigits === 'number' ? opts.maximumFractionDigits : 3;
    var minFrac = typeof opts.minimumFractionDigits === 'number' ? opts.minimumFractionDigits : 0;
    var fixed = abs.toFixed(maxFrac);
    var parts = fixed.split('.');
    var intPart = parts[0];
    var fracPart = parts[1] || '';
    while (fracPart.length > minFrac && fracPart.charAt(fracPart.length - 1) === '0') {
      fracPart = fracPart.slice(0, -1);
    }
    if (opts.useGrouping !== false) {
      intPart = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '٬');
    }
    var out = intPart + (fracPart ? '٫' + fracPart : '');
    return toPersianDigits((negative ? '−' : '') + out);
  }

  /**
   * سال فارسی بدون جداکنندهٔ هزارگان (برای سال ۲۰۲۶ نباید «۲٬۰۲۶» شود).
   * formatFaYear(2026) -> "۲۰۲۶"
   * formatFaYear(new Date(2026, 11, 31)) -> "۱۴۰۵" (سال جلالی؛ با {jalali:false} میلادی)
   */
  function formatFaYear(value, options) {
    var opts = options || {};
    var year;
    if (Object.prototype.toString.call(value) === '[object Date]') {
      year = opts.jalali === false ? value.getFullYear() : toJalali(value).jy;
    } else {
      year = Math.trunc(parseNumberInput(value));
    }
    if (!isFinite(year)) return '';
    try {
      return new Intl.NumberFormat('fa-IR', { useGrouping: false, maximumFractionDigits: 0 }).format(year);
    } catch (e) {
      return toPersianDigits(String(year));
    }
  }

  /* ==========================================================================
     نرمال‌سازی متن فارسی
     ========================================================================== */
  var ZWNJ = '\u200C';

  /**
   * ی/ي و ک/ك عربی را به فارسی تبدیل می‌کند، ارقام عربی را فارسی می‌کند،
   * فاصله‌های دور نیم‌فاصله را جمع می‌کند و «می / نمی» جدا را با نیم‌فاصله می‌چسباند.
   * normalizePersianText('مي خواهم كتاب‌ها را بخوانم') -> 'می‌خواهم کتاب‌ها را بخوانم'
   */
  function normalizePersianText(value) {
    if (value === null || value === undefined) return '';
    var s = String(value);

    // حروف عربی -> فارسی
    s = s.replace(/[\u064A\u0649\u06D0]/g, 'ی');   // ي ى ې -> ی
    s = s.replace(/\u0643/g, 'ک');                 // ك -> ک
    s = s.replace(/\u0629/g, 'ه');                 // ة -> ه
    s = s.replace(/\u0640/g, '');                  // کشیدگی (tatweel) حذف

    // ارقام عربی‌هندی -> فارسی
    s = s.replace(/[٠-٩]/g, function (ch) {
      return FA_DIGITS.charAt(AR_DIGITS.indexOf(ch));
    });

    // نیم‌فاصله: فاصله‌های اطراف حذف، چند نیم‌فاصلهٔ پشت‌سرهم یکی شود
    s = s.replace(/[ \t\u00A0]*\u200C[ \t\u00A0]*/g, ZWNJ);
    s = s.replace(/\u200C+/g, ZWNJ);

    // «می » و «نمی » جدا -> با نیم‌فاصله بچسبند
    s = s.replace(/(^|[\s\u200C])(ن?می)[ \t]+(?=[\u0600-\u06FF])/g, '$1$2' + ZWNJ);

    // فاصله‌های اضافه
    s = s.replace(/[ \t\u00A0]+/g, ' ');
    s = s.replace(/ *\n */g, '\n').replace(/\n{3,}/g, '\n\n');

    return s.trim();
  }

  /* ==========================================================================
     تبدیل تاریخ میلادی <-> جلالی (الگوریتم استاندارد jalaali، بدون وابستگی)
     ========================================================================== */
  var JALALI_BREAKS = [-61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097, 2192, 2262, 2324, 2394, 2456, 3178];
  var JALALI_MONTHS = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
  var GREGORIAN_MONTHS_FA = ['ژانویه', 'فوریه', 'مارس', 'آوریل', 'مه', 'ژوئن', 'ژوئیه', 'اوت', 'سپتامبر', 'اکتبر', 'نوامبر', 'دسامبر'];

  function jdiv(a, b) { return ~~(a / b); }
  function jmod(a, b) { return a - ~~(a / b) * b; }

  function jalCal(jy, withoutLeap) {
    var bl = JALALI_BREAKS.length;
    var gy = jy + 621;
    var leapJ = -14;
    var jp = JALALI_BREAKS[0];
    var jm;
    var jump = 0;
    var leap = -1;
    var leapG;
    var march;
    var n;
    var i;
    if (jy < jp || jy >= JALALI_BREAKS[bl - 1]) {
      throw new RangeError('سال جلالی نامعتبر است: ' + jy);
    }
    for (i = 1; i < bl; i += 1) {
      jm = JALALI_BREAKS[i];
      jump = jm - jp;
      if (jy < jm) break;
      leapJ = leapJ + jdiv(jump, 33) * 8 + jdiv(jmod(jump, 33), 4);
      jp = jm;
    }
    n = jy - jp;
    leapJ = leapJ + jdiv(n, 33) * 8 + jdiv(jmod(n, 33) + 3, 4);
    if (jmod(jump, 33) === 4 && jump - n === 4) leapJ += 1;
    leapG = jdiv(gy, 4) - jdiv((jdiv(gy, 100) + 1) * 3, 4) - 150;
    march = 20 + leapJ - leapG;
    if (!withoutLeap) {
      if (jump - n < 6) n = n - jump + jdiv(jump + 4, 33) * 33;
      leap = jmod(jmod(n + 1, 33) - 1, 4);
      if (leap === -1) leap = 4;
    }
    return { leap: leap, gy: gy, march: march };
  }

  function g2d(gy, gm, gd) {
    var d = jdiv((gy + jdiv(gm - 8, 6) + 100100) * 1461, 4) +
      jdiv(153 * jmod(gm + 9, 12) + 2, 5) + gd - 34840408;
    d = d - jdiv(jdiv(gy + 100100 + jdiv(gm - 8, 6), 100) * 3, 4) + 752;
    return d;
  }

  function d2g(jdn) {
    var j = 4 * jdn + 139361631;
    j = j + jdiv(jdiv(4 * jdn + 183187720, 146097) * 3, 4) * 4 - 3908;
    var i = jdiv(jmod(j, 1461), 4) * 5 + 308;
    var gd = jdiv(jmod(i, 153), 5) + 1;
    var gm = jmod(jdiv(i, 153), 12) + 1;
    var gy = jdiv(j, 1461) - 100100 + jdiv(8 - gm, 6);
    return { gy: gy, gm: gm, gd: gd };
  }

  function j2d(jy, jm, jd) {
    var r = jalCal(jy, true);
    return g2d(r.gy, 3, r.march) + (jm - 1) * 31 - jdiv(jm, 7) * (jm - 7) + jd - 1;
  }

  function d2j(jdn) {
    var gy = d2g(jdn).gy;
    var jy = gy - 621;
    var r = jalCal(jy, false);
    var jdn1f = g2d(gy, 3, r.march);
    var k = jdn - jdn1f;
    var jm;
    var jd;
    if (k >= 0) {
      if (k <= 185) {
        jm = 1 + jdiv(k, 31);
        jd = jmod(k, 31) + 1;
        return { jy: jy, jm: jm, jd: jd };
      }
      k -= 186;
    } else {
      jy -= 1;
      k += 179;
      if (r.leap === 1) k += 1;
    }
    jm = 7 + jdiv(k, 30);
    jd = jmod(k, 30) + 1;
    return { jy: jy, jm: jm, jd: jd };
  }

  function pad2(n) {
    return (n < 10 ? '0' : '') + n;
  }

  /**
   * toJalali(new Date(2026, 11, 31)) -> { jy: 1405, jm: 10, jd: 10 }
   * toJalali(2026, 12, 31) هم پذیرفته می‌شود.
   */
  function toJalali(input, month, day) {
    var gy;
    var gm;
    var gd;
    if (Object.prototype.toString.call(input) === '[object Date]') {
      if (isNaN(input.getTime())) return null;
      gy = input.getFullYear();
      gm = input.getMonth() + 1;
      gd = input.getDate();
    } else if (Array.isArray(input)) {
      gy = Number(input[0]);
      gm = Number(input[1]);
      gd = Number(input[2]);
    } else {
      gy = Number(input);
      gm = Number(month);
      gd = Number(day);
    }
    var j = d2j(g2d(gy, gm, gd));
    return { jy: j.jy, jm: j.jm, jd: j.jd };
  }

  /**
   * toGregorian(1405, 10, 10) یا toGregorian({ jy: 1405, jm: 10, jd: 10 })
   * -> Date در نیمه‌شب محلی
   */
  function toGregorian(jy, jm, jd) {
    if (jy && typeof jy === 'object') {
      jd = jy.jd;
      jm = jy.jm;
      jy = jy.jy;
    }
    var g = d2g(j2d(Number(jy), Number(jm), Number(jd)));
    return new Date(g.gy, g.gm - 1, g.gd);
  }

  /**
   * formatJalali(dateOrJalali, { style: 'numeric' | 'long', separator: '/', year: true })
   * numeric -> "۱۴۰۵/۱۰/۱۰"   long -> "۱۰ دی ۱۴۰۵"
   */
  function formatJalali(input, options) {
    var opts = options || {};
    var j = input && typeof input === 'object' && typeof input.jy === 'number' ? input : toJalali(input);
    if (!j) return '';
    if (opts.style === 'long') {
      var out = String(j.jd) + ' ' + JALALI_MONTHS[j.jm - 1];
      if (opts.year !== false) out += ' ' + String(j.jy);
      return toPersianDigits(out);
    }
    var sep = opts.separator || '/';
    var parts = [];
    if (opts.year !== false) parts.push(String(j.jy));
    parts.push(pad2(j.jm));
    parts.push(pad2(j.jd));
    return toPersianDigits(parts.join(sep));
  }

  /**
   * formatGregorianFa(new Date(2026, 11, 31)) -> "۲۰۲۶/۱۲/۳۱"
   * با { style: 'long' } -> "۳۱ دسامبر ۲۰۲۶"
   */
  function formatGregorianFa(input, options) {
    var opts = options || {};
    var d = Object.prototype.toString.call(input) === '[object Date]' ? input : new Date(input);
    if (isNaN(d.getTime())) return '';
    var y = d.getFullYear();
    var m = d.getMonth() + 1;
    var day = d.getDate();
    if (opts.style === 'long') {
      var out = String(day) + ' ' + GREGORIAN_MONTHS_FA[m - 1];
      if (opts.year !== false) out += ' ' + String(y);
      return toPersianDigits(out);
    }
    var sep = opts.separator || '/';
    return toPersianDigits(String(y) + sep + pad2(m) + sep + pad2(day));
  }

  /* ==========================================================================
     مدیریت پوسته (Theme) — کلید localStorage: panel_theme
     ========================================================================== */
  var THEME_KEY = 'panel_theme';
  var THEME_MODES = ['light', 'dark', 'system'];
  var themeState = { mode: 'system', listeners: [], mql: null };

  function storageGet(key) {
    try { return global.localStorage.getItem(key); } catch (e) { return null; }
  }

  function storageSet(key, value) {
    try { global.localStorage.setItem(key, value); return true; } catch (e) { return false; }
  }

  function prefersDark() {
    return !!(global.matchMedia && global.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  function resolveTheme(mode) {
    if (mode === 'dark') return 'dark';
    if (mode === 'light') return 'light';
    return prefersDark() ? 'dark' : 'light';
  }

  function applyTheme(mode, persist) {
    if (THEME_MODES.indexOf(mode) === -1) mode = 'system';
    themeState.mode = mode;
    var resolved = resolveTheme(mode);
    var root = global.document && global.document.documentElement;
    if (root) {
      root.setAttribute('data-theme', resolved);
      root.style.colorScheme = resolved;
    }
    if (persist) storageSet(THEME_KEY, mode);
    var evt = { mode: mode, theme: resolved, persisted: !!persist };
    themeState.listeners.slice().forEach(function (fn) {
      try { fn(evt); } catch (e) { /* شنوندهٔ خراب نباید جریان را متوقف کند */ }
    });
    return resolved;
  }

  function bindSystemListener() {
    if (themeState.mql || !global.matchMedia) return;
    themeState.mql = global.matchMedia('(prefers-color-scheme: dark)');
    var handler = function () {
      if (themeState.mode === 'system') applyTheme('system', false);
    };
    if (themeState.mql.addEventListener) themeState.mql.addEventListener('change', handler);
    else if (themeState.mql.addListener) themeState.mql.addListener(handler);
  }

  var theme = {
    KEY: THEME_KEY,
    MODES: THEME_MODES.slice(),
    /** خواندن مقدار ذخیره‌شده (یا defaultMode) و اعمال فوری روی <html> */
    init: function (options) {
      var opts = options || {};
      var stored = storageGet(THEME_KEY);
      var mode = stored && THEME_MODES.indexOf(stored) !== -1 ? stored : (opts.defaultMode || 'system');
      bindSystemListener();
      return applyTheme(mode, false);
    },
    /** مقدار انتخاب‌شده: light | dark | system */
    get: function () { return themeState.mode; },
    /** پوستهٔ واقعیِ اعمال‌شده: light | dark */
    resolved: function () { return resolveTheme(themeState.mode); },
    /** تغییر و ذخیره در localStorage (panel_theme) */
    set: function (mode) { return applyTheme(mode, true); },
    /** جابه‌جایی روشن/تیره بر اساس پوستهٔ فعلی و ذخیره */
    toggle: function () {
      return applyTheme(resolveTheme(themeState.mode) === 'dark' ? 'light' : 'dark', true);
    },
    /** شنوندهٔ تغییر: fn({ mode, theme, persisted }) -> تابع لغو اشتراک برمی‌گرداند */
    onChange: function (fn) {
      if (typeof fn !== 'function') return function () { };
      themeState.listeners.push(fn);
      return function () {
        var i = themeState.listeners.indexOf(fn);
        if (i !== -1) themeState.listeners.splice(i, 1);
      };
    }
  };

  /* ==========================================================================
     توست (Toast)
     ========================================================================== */
  var ICON_PATHS = {
    success: '<circle cx="12" cy="12" r="9"/><path d="m8.3 12.4 2.6 2.6 4.8-5.4"/>',
    error: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
    warning: '<path d="M12 4 2.8 19.5h18.4L12 4Z"/><path d="M12 10v4.5M12 17.2v.1"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.1"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>'
  };

  function makeSvg(name, className) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', className || 'icon');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.innerHTML = ICON_PATHS[name] || ICON_PATHS.info;
    return svg;
  }

  function getToastRegion() {
    var region = document.querySelector('.toast-region');
    if (!region) {
      region = document.createElement('div');
      region.className = 'toast-region';
      region.setAttribute('role', 'status');
      region.setAttribute('aria-live', 'polite');
      region.setAttribute('aria-relevant', 'additions');
      document.body.appendChild(region);
    }
    return region;
  }

  /**
   * toast('ذخیره شد', { type: 'success', title: 'انجام شد', duration: 3200 })
   * type: success | error | warning | info  ·  duration: 0 یعنی بدون بسته‌شدن خودکار
   */
  function toast(message, options) {
    var opts = options || {};
    var type = opts.type || 'info';
    if (['success', 'error', 'warning', 'info'].indexOf(type) === -1) type = 'info';
    if (typeof document === 'undefined' || !document.body) return null;

    var region = getToastRegion();
    while (region.children.length >= 4) region.removeChild(region.firstChild);

    var el = document.createElement('div');
    el.className = 'toast toast--' + type;
    el.setAttribute('role', type === 'error' ? 'alert' : 'status');
    el.appendChild(makeSvg(type, 'toast__icon icon'));

    var body = document.createElement('div');
    body.className = 'toast__body';
    if (opts.title) {
      var title = document.createElement('span');
      title.className = 'toast__title';
      title.textContent = String(opts.title);
      body.appendChild(title);
    }
    var msg = document.createElement('span');
    msg.className = 'toast__message';
    msg.textContent = message === null || message === undefined ? '' : String(message);
    body.appendChild(msg);
    el.appendChild(body);

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'toast__close';
    closeBtn.setAttribute('aria-label', 'بستن پیام');
    closeBtn.appendChild(makeSvg('close', 'icon'));
    el.appendChild(closeBtn);

    var timer = null;
    var removed = false;
    function dismiss() {
      if (removed) return;
      removed = true;
      if (timer) clearTimeout(timer);
      el.classList.add('toast--leaving');
      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 180);
    }

    closeBtn.addEventListener('click', dismiss);

    region.appendChild(el);

    var duration = typeof opts.duration === 'number' ? opts.duration : 3200;
    if (duration > 0) timer = setTimeout(dismiss, duration);

    return { el: el, dismiss: dismiss, type: type };
  }

  toast.success = function (message, options) {
    return toast(message, Object.assign({ type: 'success' }, options || {}));
  };
  toast.error = function (message, options) {
    return toast(message, Object.assign({ type: 'error' }, options || {}));
  };
  toast.warning = function (message, options) {
    return toast(message, Object.assign({ type: 'warning' }, options || {}));
  };
  toast.info = function (message, options) {
    return toast(message, Object.assign({ type: 'info' }, options || {}));
  };

  /* ==========================================================================
     کپی در کلیپ‌بورد با فالبک
     ========================================================================== */
  function legacyCopy(text) {
    if (typeof document === 'undefined' || !document.body) return false;
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.setAttribute('aria-hidden', 'true');
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.left = '-9999px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    var active = document.activeElement;
    ta.select();
    try { ta.setSelectionRange(0, ta.value.length); } catch (e) { /* بعضی مرورگرها */ }
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    if (active && typeof active.focus === 'function') {
      try { active.focus(); } catch (e) { /* بی‌اهمیت */ }
    }
    return ok;
  }

  /**
   * copyText('INV-2026-0042') -> Promise<boolean>
   * options: { toast: true, successMessage: 'در کلیپ‌بورد کپی شد', errorMessage, duration }
   */
  function copyText(text, options) {
    var opts = options || {};
    var str = text === null || text === undefined ? '' : String(text);

    function notify(ok) {
      if (opts.toast !== false) {
        if (ok) {
          toast(opts.successMessage || 'در کلیپ‌بورد کپی شد', {
            type: 'success',
            duration: typeof opts.duration === 'number' ? opts.duration : 2400
          });
        } else {
          toast(opts.errorMessage || 'کپی خودکار ممکن نشد؛ متن را دستی انتخاب و کپی کنید.', { type: 'error' });
        }
      }
      return ok;
    }

    if (global.navigator && navigator.clipboard &&
      typeof navigator.clipboard.writeText === 'function' && global.isSecureContext) {
      return navigator.clipboard.writeText(str).then(
        function () { return notify(true); },
        function () { return notify(legacyCopy(str)); }
      );
    }
    return Promise.resolve(notify(legacyCopy(str)));
  }

  /* ==========================================================================
     مقداردهی اولیهٔ پوسته به‌محض بارگذاری اسکریپت (برای جلوگیری از پرش رنگ)
     ========================================================================== */
  if (global.document && global.document.documentElement) {
    theme.init();
  }

  var RTLUtils = {
    version: '1.0.0',
    toLatinDigits: toLatinDigits,
    toPersianDigits: toPersianDigits,
    formatFaNumber: formatFaNumber,
    formatFaYear: formatFaYear,
    normalizePersianText: normalizePersianText,
    toJalali: toJalali,
    toGregorian: toGregorian,
    formatJalali: formatJalali,
    formatGregorianFa: formatGregorianFa,
    theme: theme,
    toast: toast,
    copyText: copyText,
    JALALI_MONTHS: JALALI_MONTHS.slice()
  };

  global.RTLUtils = RTLUtils;
  if (typeof module !== 'undefined' && module.exports) module.exports = RTLUtils;
})(typeof window !== 'undefined' ? window : this);

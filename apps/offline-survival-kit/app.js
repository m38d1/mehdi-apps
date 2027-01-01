/*!
 * app.js — جعبۀ نجات آفلاین (offline-survival-kit)
 * داشبورد آمادگی برای قطعی اینترنت · ۱۰۰٪ آفلاین، سازگار با file://
 * وابستگی: rtl-utils.js (window.RTLUtils)
 */
(function () {
  'use strict';

  var U = window.RTLUtils;
  var NS = 'http://www.w3.org/2000/svg';
  var STORAGE_KEY = 'offline-survival-kit:v1';
  var EXPORT_APP_ID = 'offline-survival-kit';

  /* ==========================================================================
     دادهٔ پیش‌فرض — فقط نمونهٔ خنثی و قابل ویرایش (هیچ رمز یا IP واقعی نیست)
     ========================================================================== */
  var DEFAULT_CHECKLIST = [
    { id: 'c-backup', text: 'پشتیبان محلی از فایل‌ها و مدارک مهم گرفته‌ام.', done: false },
    { id: 'c-apps', text: 'اپ‌های آفلاین ضروری را نصب و یک‌بار باز کرده‌ام.', done: false },
    { id: 'c-router', text: 'تنظیمات روتر/مودم را خروجی (بکاپ) گرفته‌ام.', done: false },
    { id: 'c-notes', text: 'یادداشت اضطراری و شماره‌های مهم را چاپ کرده‌ام.', done: false },
    { id: 'c-power', text: 'پاوربانک و چراغ‌قوه را کامل شارژ کرده‌ام.', done: false }
  ];

  var DEFAULT_SERVICES = [
    { id: 's-router', name: 'روتر OpenWrt', url: 'http://192.168.1.1', note: 'ورود به LuCI برای مدیریت روتر و DHCP.' },
    { id: 's-nas', name: 'NAS / فایل‌سرور', url: 'http://192.168.1.10', note: 'فایل‌های مشترک شبکهٔ خانگی (نمونه؛ نشانی خودت را بگذار).' },
    { id: 's-dns', name: 'DNS محلی', url: 'http://192.168.1.2', note: 'AdGuard Home یا DNS محلی (نمونه).' },
    { id: 's-apps', name: 'آفلاین اپ‌ها', url: 'http://192.168.1.20', note: 'میزبان اپ‌های آفلاین در شبکهٔ محلی (نمونه).' }
  ];

  var APP_DEFS = [
    { id: 'arshad-it-offline', emoji: '📚', name: 'معلم آفلاین ارشد IT', desc: 'دورهٔ ۱۸ هفته‌ای کنکور ارشد IT (کد ۱۲۷۶) — کاملاً آفلاین.', path: '../arshad-it-offline/index.html' },
    { id: 'unit-calc', emoji: '🧮', name: 'ماشین‌حساب و تبدیل واحد', desc: 'محاسبه‌گر با تاریخچه و تبدیل واحدهای اندازه‌گیری.', path: '../unit-calc/index.html' },
    { id: 'triple-calendar', emoji: '📅', name: 'تقویم سه‌گانه', desc: 'تقویم شمسی، میلادی و قمری با تبدیل تاریخ.', path: '../triple-calendar/index.html' },
    { id: 'doc-reminders', emoji: '🗂️', name: 'یادآور مدارک و گارانتی', desc: 'پیگیری تاریخ انقضای مدارک، بیمه و گارانتی.', path: '../doc-reminders/index.html' },
    { id: 'everyday-toolbox', emoji: '🧰', name: 'جعبه‌ابزار روزمره', desc: 'سازندهٔ QR، رمز قوی، ساعت جهانی و دنگ‌شمار.', path: '../everyday-toolbox/index.html' },
    { id: 'pdf-toolkit', emoji: '📄', name: 'جعبه‌ابزار PDF', desc: 'تبدیل تصویر به PDF، ادغام و استخراج صفحه — در مرورگر.', path: '../pdf-toolkit/index.html' },
    { id: 'fa-invoice', emoji: '🧾', name: 'فاکتور فارسی', desc: 'صدور و چاپ فاکتور فارسی ساده و آفلاین.', path: '../fa-invoice/index.html' }
  ];

  /* ==========================================================================
     راهنمای بحران — سه تب
     ========================================================================== */
  var PLAYBOOK = [
    {
      id: 'first',
      label: '۵ دقیقهٔ اول',
      title: '۵ دقیقهٔ اول بعد از قطعی',
      desc: 'قبل از هر کاری سریع مشخص کن مشکل از کجاست: دستگاه خودت، شبکهٔ خانگی، یا سرویس‌دهندهٔ اینترنت.',
      steps: [
        {
          title: 'چراغ‌های مودم / ONT را نگاه کن',
          text: 'چراغ Power باید روشن باشد. اگر چراغ LOS یا Alarm قرمز یا چشمک‌زن است، فیبر از سمت سرویس‌دهنده قطع شده و کاری از سمت تو ساخته نیست؛ مودم را ۳۰ ثانیه خاموش و روشن کن و اگر درست نشد با پشتیبانی تماس بگیر.'
        },
        {
          title: 'به پنل مودم سر بزن',
          text: 'با گوشی یا لپ‌تاپ به صفحهٔ مدیریت مودم برو و وضعیت اتصال WAN (PPPoE یا DHCP) را ببین.',
          cmds: ['http://192.168.1.1'],
          printLabel: 'پنل مودم'
        },
        {
          title: 'اتصال به گیت‌وی را تست کن',
          text: 'اگر این دستور جواب نداد، مشکل در شبکهٔ محلی است: کابل، وای‌فای یا خود مودم. در ویندوز به‌جای c- از n استفاده کن: ping -n 4 192.168.1.1',
          cmds: ['ping -c 4 192.168.1.1'],
          printLabel: 'پینگ گیت‌وی'
        },
        {
          title: 'خروجی به اینترنت را تست کن',
          text: 'اگر گیت‌وی جواب داد ولی این آدرس نه، مشکل از سرویس‌دهنده یا مسیر بالادست است.',
          cmds: ['ping -c 4 1.1.1.1'],
          printLabel: 'پینگ اینترنت'
        },
        {
          title: 'DNS را جدا بررسی کن',
          text: 'اگر IP جواب داد ولی نام دامنه باز نشد، DNS مشکل دارد؛ نشانی DNS محلی را در تنظیمات شبکه بگذار یا از DNS همان مودم استفاده کن.',
          cmds: ['nslookup example.com'],
          printLabel: 'تست DNS'
        },
        {
          title: 'مسیر را ردیابی کن',
          text: 'ببین بسته‌ها کجا گم می‌شوند؛ اگر از گیت‌وی رد شد و در اینترنت متوقف شد، مشکل بیرون از خانه است. دستور اول برای لینوکس/مک و دستور دوم برای ویندوز است.',
          cmds: ['traceroute 1.1.1.1', 'tracert 1.1.1.1'],
          printLabel: 'ردیابی مسیر'
        }
      ],
      table: {
        title: 'نتیجه‌گیری سریع',
        head: ['نشانه', 'یعنی چه؟'],
        rows: [
          ['پینگ گیت‌وی ناموفق', 'مشکل شبکهٔ محلی: کابل، وای‌فای یا مودم.'],
          ['گیت‌وی موفق، پینگ 1.1.1.1 ناموفق', 'مشکل از سرویس‌دهندهٔ اینترنت یا فیبر.'],
          ['IP موفق، نام دامنه ناموفق', 'مشکل DNS؛ DNS محلی را فعال کن.'],
          ['همه موفق ولی مرورگر باز نمی‌کند', 'پراکسی، فیلترشکن یا تنظیمات مرورگر را بررسی کن.']
        ]
      }
    },
    {
      id: 'openwrt',
      label: 'چک‌لیست OpenWrt',
      title: 'چک‌لیست ایمن OpenWrt',
      desc: 'برای وقتی که روتر OpenWrt داری و می‌خواهی بدون اینترنت شبکهٔ خانه را سالم نگه داری و در صورت خرابی سریع برگردی.',
      warning: {
        type: 'warning',
        text: 'قاعدهٔ طلایی: قبل از هر تغییر بکاپ بگیر و نسخهٔ بکاپ را بیرون از روتر نگه دار. بازگردانی بکاپ امن‌تر از فلش دوباره است.'
      },
      steps: [
        {
          title: 'اول بکاپ تنظیمات بگیر',
          text: 'قبل از هر تغییر، فایل پشتیبان کامل تنظیمات را روی روتر بساز.',
          cmds: ['sysupgrade -b /tmp/backup.tar.gz'],
          printLabel: 'بکاپ تنظیمات'
        },
        {
          title: 'بکاپ را روی کامپیوترت کپی کن',
          text: 'تا وقتی کامپیوتر به روتر وصل است این فایل را جایی بیرون از روتر نگه دار.',
          cmds: ['scp root@192.168.1.1:/tmp/backup.tar.gz .'],
          printLabel: 'کپی بکاپ'
        },
        {
          title: 'دسترسی محلی LuCI را باز کن',
          text: 'بدون اینترنت هم پنل مدیریت روی شبکهٔ محلی کار می‌کند.',
          cmds: ['http://192.168.1.1/cgi-bin/luci'],
          printLabel: 'پنل LuCI'
        },
        {
          title: 'وضعیت اتصال WAN را ببین',
          text: 'اگر وضعیت up نبود، یعنی لینک سرویس‌دهنده برقرار نیست.',
          cmds: ['ifstatus wan'],
          printLabel: 'وضعیت WAN'
        },
        {
          title: 'اجاره‌های DHCP را ببین',
          text: 'دستگاه‌های شبکه را بشناس و برای دستگاه‌های مهم در DHCP آدرس ثابت تعریف کن تا بعد از قطعی هم قابل پیدا کردن باشند.',
          cmds: ['cat /tmp/dhcp.leases'],
          printLabel: 'اجاره‌های DHCP'
        },
        {
          title: 'لاگ را بررسی کن',
          text: 'آخرین رویدادهای سیستم را بخوان تا علت قطعی مشخص شود.',
          cmds: ['logread | tail -n 50'],
          printLabel: 'لاگ سیستم'
        },
        {
          title: 'شبکه را بی‌خطر ری‌استارت کن',
          text: 'بعد از تغییر تنظیمات، سرویس شبکه را دوباره بارگذاری کن.',
          cmds: ['/etc/init.d/network restart'],
          printLabel: 'ری‌استارت شبکه'
        },
        {
          title: 'در صورت خرابی، بکاپ را برگردان',
          text: 'اگر تنظیمات خراب شد، همان فایل بکاپ را روی روتر بازگردان.',
          cmds: ['sysupgrade -r /tmp/backup.tar.gz'],
          printLabel: 'بازگردانی بکاپ'
        }
      ]
    },
    {
      id: 'offline',
      label: 'ارتباط آفلاین',
      title: 'ارتباط و اشتراک فایل بدون اینترنت',
      desc: 'وقتی اینترنت نیست هم می‌شود فایل جابه‌جا کرد، باتری را نگه داشت و با دیگران در تماس ماند.',
      steps: [
        {
          title: 'فایل را در شبکهٔ محلی جابه‌جا کن',
          text: 'در پوشهٔ مورد نظر روی کامپیوتر این سرور ساده را اجرا کن و از گوشی یا دستگاه دیگر با آدرس http://192.168.1.20:8000 بازش کن. IP خودت را با ipconfig (ویندوز) یا ip addr ببین.',
          cmds: ['python3 -m http.server 8000'],
          printLabel: 'سرور فایل LAN'
        },
        {
          title: 'گوشی به گوشی بدون اینترنت',
          text: 'با Quick Share، Nearby Share یا Wi-Fi Direct فایل را مستقیم بین دو گوشی بفرست؛ یا با کابل OTG از اشتراک فایل USB استفاده کن.'
        },
        {
          title: 'باتری را نگه دار',
          text: 'روشنایی صفحه را کم کن، حالت ذخیرهٔ باتری را روشن کن، همگام‌سازی خودکار پس‌زمینه را خاموش کن و وای‌فای را فقط وقتی لازم داری روشن بگذار. پاوربانک را برای گوشی و چراغ‌قوه نگه دار.'
        },
        {
          title: 'ساعت دستگاه‌ها را هماهنگ کن',
          text: 'گوشی معمولاً ساعت را از شبکهٔ GSM می‌گیرد؛ در ویندوز ساعت را با این دستور همگام کن و ساعت بقیهٔ دستگاه‌ها را دستی تنظیم کن.',
          cmds: ['w32tm /resync'],
          printLabel: 'همگام‌سازی ساعت'
        },
        {
          title: 'در تماس بمان',
          text: 'شبکهٔ تماس و پیامک GSM معمولاً جدا از اینترنت کار می‌کند: پیامک بفرست، شماره‌های مهم را روی کاغذ داشته باش و رادیو FM گوشی را برای اخبار روشن کن.'
        }
      ]
    }
  ];

  /* ==========================================================================
     ابزارهای کوچک DOM
     ========================================================================== */
  function $(id) { return document.getElementById(id); }

  function h(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }

  function bdi(text, cls) {
    var b = document.createElement('bdi');
    if (cls) b.className = cls;
    b.setAttribute('dir', 'ltr');
    b.textContent = text;
    return b;
  }

  function icon(name, extra) {
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'icon' + (extra ? ' ' + extra : ''));
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var use = document.createElementNS(NS, 'use');
    use.setAttribute('href', '#i-' + name);
    svg.appendChild(use);
    return svg;
  }

  function makeId(prefix) {
    return prefix + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function toFa(n) { return U.toPersianDigits(n); }

  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }

  /* ==========================================================================
     وضعیت و ذخیره‌سازی
     ========================================================================== */
  function defaultState() {
    var apps = {};
    APP_DEFS.forEach(function (a) { apps[a.id] = a.path; });
    return {
      version: 1,
      checklist: clone(DEFAULT_CHECKLIST),
      services: clone(DEFAULT_SERVICES),
      apps: apps
    };
  }

  function normalizeUrl(raw) {
    var s = U.toLatinDigits(String(raw === null || raw === undefined ? '' : raw)).trim();
    if (!s || s.length > 300 || /\s/.test(s)) return null;
    if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(s)) {
      if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(s) && !/^\d/.test(s)) return null; // طرح‌های ناشناخته مثل javascript:
      s = 'http://' + s;
    }
    var parsed;
    try { parsed = new URL(s); } catch (e) { return null; }
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    if (!parsed.hostname) return null;
    return s;
  }

  function validateImport(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      return { ok: false, error: 'ساختار فایل پشتیبان معتبر نیست.' };
    }
    if (raw.app !== undefined && raw.app !== EXPORT_APP_ID) {
      return { ok: false, error: 'این فایل مربوط به جعبۀ نجات آفلاین نیست.' };
    }
    if (!Array.isArray(raw.checklist) && !Array.isArray(raw.services) && !raw.apps) {
      return { ok: false, error: 'فایل پشتیبان هیچ داده‌ای برای بازیابی ندارد.' };
    }

    var out = defaultState();

    if (raw.checklist !== undefined) {
      if (!Array.isArray(raw.checklist) || raw.checklist.length > 100) {
        return { ok: false, error: 'فهرست چک‌لیست در فایل پشتیبان معتبر نیست.' };
      }
      var seen = {};
      var list = [];
      for (var i = 0; i < raw.checklist.length; i++) {
        var it = raw.checklist[i];
        if (!it || typeof it !== 'object' || typeof it.text !== 'string') {
          return { ok: false, error: 'یکی از موردهای چک‌لیست در فایل پشتیبان معتبر نیست.' };
        }
        var text = String(it.text).trim().slice(0, 120);
        if (!text) return { ok: false, error: 'متن یکی از موردهای چک‌لیست خالی است.' };
        var id = (typeof it.id === 'string' && /^[a-z0-9-]{1,40}$/i.test(it.id)) ? it.id : makeId('c');
        while (seen[id]) id = makeId('c');
        seen[id] = true;
        list.push({ id: id, text: text, done: !!it.done, custom: !!it.custom });
      }
      out.checklist = list;
    }

    if (raw.services !== undefined) {
      if (!Array.isArray(raw.services) || raw.services.length > 100) {
        return { ok: false, error: 'فهرست سرویس‌ها در فایل پشتیبان معتبر نیست.' };
      }
      var svcs = [];
      for (var j = 0; j < raw.services.length; j++) {
        var sv = raw.services[j];
        if (!sv || typeof sv !== 'object' || typeof sv.name !== 'string' || typeof sv.url !== 'string') {
          return { ok: false, error: 'یکی از سرویس‌های فایل پشتیبان معتبر نیست.' };
        }
        var name = String(sv.name).trim().slice(0, 60);
        var url = normalizeUrl(sv.url);
        if (!name || !url) {
          return { ok: false, error: 'نام یا نشانی یکی از سرویس‌های فایل پشتیبان معتبر نیست.' };
        }
        var note = (typeof sv.note === 'string' ? String(sv.note).trim().slice(0, 160) : '');
        svcs.push({ id: makeId('s'), name: name, url: url, note: note });
      }
      out.services = svcs;
    }

    if (raw.apps !== undefined) {
      if (!raw.apps || typeof raw.apps !== 'object' || Array.isArray(raw.apps)) {
        return { ok: false, error: 'بخش مسیر اپ‌ها در فایل پشتیبان معتبر نیست.' };
      }
      APP_DEFS.forEach(function (a) {
        var val = raw.apps[a.id];
        if (typeof val === 'string') {
          var p = val.trim().slice(0, 300);
          if (p) out.apps[a.id] = p;
        }
      });
    }

    return { ok: true, state: out };
  }

  function loadState() {
    var base = defaultState();
    var raw;
    try {
      raw = window.localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return base;
    }
    if (!raw) return base;
    var parsed;
    try { parsed = JSON.parse(raw); } catch (e) { return base; }
    var res = validateImport(parsed);
    if (!res.ok) return base;
    return res.state;
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      U.toast.warning('ذخیره‌سازی در این مرورگر ممکن نشد؛ تغییرات فقط تا پایان این نشست می‌مانند.');
    }
  }

  var state = loadState();

  /* ==========================================================================
     رندر: امتیاز و چک‌لیست
     ========================================================================== */
  function renderScore() {
    var total = state.checklist.length;
    var done = 0;
    state.checklist.forEach(function (it) { if (it.done) done += 1; });
    var pct = total ? Math.round((done / total) * 100) : 0;

    $('scoreValue').textContent = toFa(pct);
    $('scoreBar').style.inlineSize = pct + '%';
    var prog = $('scoreProgress');
    prog.setAttribute('aria-valuenow', String(pct));
    prog.setAttribute('aria-valuetext', toFa(pct) + '٪');
    $('scoreSummary').textContent = toFa(done) + ' از ' + toFa(total) + ' مورد انجام شده';

    var badge = $('scoreBadge');
    var txt = $('scoreBadgeText');
    badge.classList.remove('badge--success', 'badge--warning', 'badge--accent');
    if (pct === 100) {
      badge.classList.add('badge--success');
      txt.textContent = 'آمادهٔ کامل';
    } else if (pct >= 50) {
      badge.classList.add('badge--accent');
      txt.textContent = 'نسبتاً آماده';
    } else {
      badge.classList.add('badge--warning');
      txt.textContent = 'نیازمند اقدام';
    }
  }

  function renderChecklist() {
    var list = $('checklist');
    list.textContent = '';
    state.checklist.forEach(function (item) {
      var li = h('li', 'check-item' + (item.done ? ' is-done' : ''));
      li.dataset.id = item.id;

      var label = h('label', 'check-item__main');
      label.setAttribute('for', 'chk-' + item.id);
      var cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.id = 'chk-' + item.id;
      cb.checked = !!item.done;
      cb.addEventListener('change', function () {
        item.done = cb.checked;
        li.classList.toggle('is-done', item.done);
        saveState();
        renderScore();
        renderPrintSheet();
      });
      label.appendChild(cb);
      label.appendChild(h('span', 'check-item__text', item.text));
      li.appendChild(label);

      if (item.custom) {
        var rm = h('button', 'check-item__remove');
        rm.type = 'button';
        rm.setAttribute('aria-label', 'حذف مورد: ' + item.text);
        rm.title = 'حذف مورد';
        rm.appendChild(icon('x'));
        rm.addEventListener('click', function () {
          state.checklist = state.checklist.filter(function (x) { return x.id !== item.id; });
          saveState();
          renderChecklist();
          renderScore();
          renderPrintSheet();
          U.toast.info('مورد دلخواه حذف شد.');
        });
        li.appendChild(rm);
      }

      list.appendChild(li);
    });
  }

  /* ==========================================================================
     رندر: سرویس‌ها
     ========================================================================== */
  function renderServices() {
    var grid = $('servicesGrid');
    grid.textContent = '';
    var empty = state.services.length === 0;
    $('servicesEmpty').hidden = !empty;
    grid.hidden = empty;

    state.services.forEach(function (svc) {
      var card = h('article', 'card svc-card');
      card.dataset.id = svc.id;

      var head = h('div', 'svc-card__head');
      var ic = h('span', 'svc-card__icon');
      ic.setAttribute('aria-hidden', 'true');
      ic.appendChild(icon('globe'));
      var heading = h('div', 'svc-card__heading');
      heading.appendChild(h('h3', 'svc-card__title', svc.name));
      heading.appendChild(bdi(svc.url, 'svc-card__url'));
      head.appendChild(ic);
      head.appendChild(heading);
      card.appendChild(head);

      if (svc.note) card.appendChild(h('p', 'svc-card__note', svc.note));

      var actions = h('div', 'svc-card__actions');

      var copyBtn = h('button', 'btn btn--secondary btn--sm js-copy-url');
      copyBtn.type = 'button';
      copyBtn.setAttribute('aria-label', 'کپی نشانی ' + svc.name);
      copyBtn.appendChild(icon('copy'));
      copyBtn.appendChild(h('span', '', 'کپی'));
      copyBtn.addEventListener('click', function () {
        U.copyText(svc.url, { successMessage: 'نشانی کپی شد.' });
      });
      actions.appendChild(copyBtn);

      var open = h('a', 'btn btn--ghost btn--sm js-open');
      open.href = svc.url;
      open.target = '_blank';
      open.rel = 'noopener noreferrer';
      open.setAttribute('aria-label', 'باز کردن ' + svc.name);
      open.appendChild(icon('open'));
      open.appendChild(h('span', '', 'باز کردن'));
      actions.appendChild(open);

      var editBtn = h('button', 'btn btn--ghost btn--sm btn--icon js-edit');
      editBtn.type = 'button';
      editBtn.title = 'ویرایش';
      editBtn.setAttribute('aria-label', 'ویرایش ' + svc.name);
      editBtn.appendChild(icon('edit'));
      editBtn.addEventListener('click', function () { openServiceDialog(svc); });
      actions.appendChild(editBtn);

      var delBtn = h('button', 'btn btn--ghost btn--sm btn--icon js-del');
      delBtn.type = 'button';
      delBtn.title = 'حذف';
      delBtn.setAttribute('aria-label', 'حذف ' + svc.name);
      delBtn.appendChild(icon('trash'));
      delBtn.addEventListener('click', function () { askDeleteService(svc); });
      actions.appendChild(delBtn);

      card.appendChild(actions);
      grid.appendChild(card);
    });
  }

  /* ==========================================================================
     دیالوگ سرویس
     ========================================================================== */
  var editingServiceId = null;

  function setError(input, errEl, show) {
    errEl.hidden = !show;
    if (show) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  }

  function openServiceDialog(svc) {
    editingServiceId = svc ? svc.id : null;
    $('serviceDialogTitle').textContent = svc ? 'ویرایش سرویس' : 'افزودن سرویس';
    $('serviceDialogDesc').textContent = svc ? 'نشانی یا نام این سرویس را اصلاح کن.' : 'نشانی محلی سرویس را وارد کن.';
    $('svcName').value = svc ? svc.name : '';
    $('svcUrl').value = svc ? svc.url : '';
    $('svcNote').value = svc ? (svc.note || '') : '';
    setError($('svcName'), $('svcNameErr'), false);
    setError($('svcUrl'), $('svcUrlErr'), false);
    var dlg = $('serviceDialog');
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else dlg.setAttribute('open', '');
    $('svcName').focus();
  }

  $('serviceForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var nameInput = $('svcName');
    var urlInput = $('svcUrl');
    var name = U.normalizePersianText(nameInput.value || '').trim().slice(0, 60);
    var url = normalizeUrl(urlInput.value);
    var note = U.normalizePersianText($('svcNote').value || '').trim().slice(0, 160);

    var bad = false;
    if (!name) { setError(nameInput, $('svcNameErr'), true); bad = true; }
    else setError(nameInput, $('svcNameErr'), false);
    if (!url) { setError(urlInput, $('svcUrlErr'), true); bad = true; }
    else setError(urlInput, $('svcUrlErr'), false);
    if (bad) {
      (name ? urlInput : nameInput).focus();
      return;
    }

    if (editingServiceId) {
      for (var i = 0; i < state.services.length; i++) {
        if (state.services[i].id === editingServiceId) {
          state.services[i].name = name;
          state.services[i].url = url;
          state.services[i].note = note;
        }
      }
      U.toast.success('سرویس ویرایش شد.', { title: 'ذخیره شد' });
    } else {
      state.services.push({ id: makeId('s'), name: name, url: url, note: note });
      U.toast.success('سرویس جدید اضافه شد.', { title: 'ذخیره شد' });
    }
    saveState();
    renderServices();
    renderPrintSheet();
    closeDialog($('serviceDialog'));
  });

  function askDeleteService(svc) {
    openConfirm({
      title: 'حذف سرویس',
      desc: svc.name,
      text: 'این سرویس از فهرست شبکهٔ محلی حذف می‌شود. این کار قابل بازگشت نیست (مگر اینکه از پشتیبان JSON بازیابی کنی).',
      confirmLabel: 'حذف',
      onConfirm: function () {
        state.services = state.services.filter(function (x) { return x.id !== svc.id; });
        saveState();
        renderServices();
        renderPrintSheet();
        U.toast.info('سرویس حذف شد.');
      }
    });
  }

  /* ==========================================================================
     دیالوگ تأیید
     ========================================================================== */
  var confirmAction = null;

  function openConfirm(opts) {
    $('confirmTitle').textContent = opts.title || 'تأیید';
    $('confirmDesc').textContent = opts.desc || '';
    $('confirmText').textContent = opts.text || '';
    var ok = $('confirmOkBtn');
    ok.textContent = opts.confirmLabel || 'تأیید';
    ok.className = 'btn ' + (opts.danger === false ? 'btn--primary' : 'btn--danger');
    confirmAction = opts.onConfirm || null;
    var dlg = $('confirmDialog');
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else dlg.setAttribute('open', '');
    ok.focus();
  }

  $('confirmOkBtn').addEventListener('click', function () {
    var fn = confirmAction;
    confirmAction = null;
    closeDialog($('confirmDialog'));
    if (typeof fn === 'function') fn();
  });

  function closeDialog(dlg) {
    if (!dlg) return;
    if (dlg.open && typeof dlg.close === 'function') dlg.close();
    else dlg.removeAttribute('open');
  }

  /* بستن دیالوگ‌ها: دکمه‌های data-close و کلیک روی پس‌زمینه */
  document.querySelectorAll('dialog.modal').forEach(function (dlg) {
    dlg.querySelectorAll('[data-close]').forEach(function (btn) {
      btn.addEventListener('click', function () { closeDialog(dlg); });
    });
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg) closeDialog(dlg);
    });
  });

  /* ==========================================================================
     چک‌لیست: افزودن مورد
     ========================================================================== */
  $('addChecklistForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var input = $('newCheckText');
    var text = U.normalizePersianText(input.value || '').trim().slice(0, 90);
    if (!text) {
      U.toast.warning('متن مورد جدید را بنویس.');
      input.focus();
      return;
    }
    var dup = state.checklist.some(function (it) { return it.text === text; });
    if (dup) {
      U.toast.info('این مورد از قبل در چک‌لیست هست.');
      input.focus();
      return;
    }
    state.checklist.push({ id: makeId('c'), text: text, done: false, custom: true });
    saveState();
    input.value = '';
    renderChecklist();
    renderScore();
    renderPrintSheet();
    U.toast.success('مورد به چک‌لیست اضافه شد.');
    input.focus();
  });

  /* ==========================================================================
     خروجی / بازیابی / بازنشانی
     ========================================================================== */
  $('exportBtn').addEventListener('click', function () {
    var data = {
      app: EXPORT_APP_ID,
      version: 1,
      exportedAt: new Date().toISOString(),
      checklist: state.checklist,
      services: state.services,
      apps: state.apps
    };
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'offline-survival-kit-backup.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    U.toast.success('فایل پشتیبان ساخته شد.', { title: 'خروجی JSON' });
  });

  $('importBtn').addEventListener('click', function () {
    $('importFile').click();
  });

  $('importFile').addEventListener('change', function () {
    var input = $('importFile');
    var file = input.files && input.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      var parsed;
      try {
        parsed = JSON.parse(String(reader.result));
      } catch (err) {
        U.toast.error('فایل JSON معتبر نیست.');
        input.value = '';
        return;
      }
      var res = validateImport(parsed);
      if (!res.ok) {
        U.toast.error(res.error);
        input.value = '';
        return;
      }
      state = res.state;
      saveState();
      renderAll();
      input.value = '';
      U.toast.success('پشتیبان با موفقیت بازیابی شد.', { title: 'بازیابی' });
    };
    reader.onerror = function () {
      U.toast.error('خواندن فایل ممکن نشد.');
      input.value = '';
    };
    reader.readAsText(file);
  });

  $('resetAllBtn').addEventListener('click', function () {
    openConfirm({
      title: 'بازنشانی به پیش‌فرض',
      desc: 'همهٔ چک‌لیست، سرویس‌ها و مسیر اپ‌ها',
      text: 'همهٔ تغییرات چک‌لیست، سرویس‌های محلی و مسیر اپ‌ها به حالت پیش‌فرض برمی‌گردد. پوستهٔ نمایش تغییر نمی‌کند.',
      confirmLabel: 'بازنشانی',
      onConfirm: function () {
        state = defaultState();
        saveState();
        renderAll();
        U.toast.success('همه‌چیز به پیش‌فرض بازنشانی شد.');
      }
    });
  });

  /* ==========================================================================
     اپ‌های آفلاین
     ========================================================================== */
  function renderApps() {
    var grid = $('appsGrid');
    grid.textContent = '';
    APP_DEFS.forEach(function (def) {
      var path = state.apps[def.id] || def.path;
      var card = h('article', 'card app-card');
      card.dataset.id = def.id;

      var head = h('div', 'app-card__head');
      var ic = h('span', 'app-card__icon', def.emoji);
      ic.setAttribute('aria-hidden', 'true');
      head.appendChild(ic);
      head.appendChild(h('h3', 'app-card__title', def.name));
      card.appendChild(head);
      card.appendChild(h('p', 'app-card__desc', def.desc));
      card.appendChild(bdi(path, 'app-card__path'));

      var actions = h('div', 'app-card__actions');
      var open = h('a', 'btn btn--primary btn--sm js-open');
      open.href = path;
      open.setAttribute('aria-label', 'باز کردن ' + def.name);
      open.appendChild(icon('open'));
      open.appendChild(h('span', '', 'باز کردن'));
      actions.appendChild(open);

      var copyBtn = h('button', 'btn btn--secondary btn--sm js-copy-path');
      copyBtn.type = 'button';
      copyBtn.setAttribute('aria-label', 'کپی مسیر ' + def.name);
      copyBtn.appendChild(icon('copy'));
      copyBtn.appendChild(h('span', '', 'کپی مسیر'));
      copyBtn.addEventListener('click', function () {
        U.copyText(path, { successMessage: 'مسیر کپی شد.' });
      });
      actions.appendChild(copyBtn);

      card.appendChild(actions);
      grid.appendChild(card);
    });
  }

  function renderAppsForm() {
    var rows = $('appsFormRows');
    rows.textContent = '';
    APP_DEFS.forEach(function (def) {
      var row = h('div', 'field app-path-row');
      var label = h('label', 'label', def.name);
      label.setAttribute('for', 'app-path-' + def.id);
      var input = document.createElement('input');
      input.className = 'input input--ltr';
      input.id = 'app-path-' + def.id;
      input.type = 'text';
      input.maxLength = 300;
      input.autocomplete = 'off';
      input.spellcheck = false;
      input.dataset.appId = def.id;
      input.value = state.apps[def.id] || def.path;
      row.appendChild(label);
      row.appendChild(input);
      rows.appendChild(row);
    });
  }

  $('editAppsBtn').addEventListener('click', function () {
    renderAppsForm();
    var dlg = $('appsDialog');
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else dlg.setAttribute('open', '');
    var first = dlg.querySelector('input[data-app-id]');
    if (first) first.focus();
  });

  $('appsResetBtn').addEventListener('click', function () {
    APP_DEFS.forEach(function (def) {
      var input = $('app-path-' + def.id);
      if (input) input.value = def.path;
    });
    U.toast.info('مسیرهای پیش‌فرض در فرم گذاشته شد؛ برای اعمال، «ذخیره» را بزن.');
  });

  $('appsForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var next; // فقط اگر همه معتبر بودند اعمال می‌شود
    var values = {};
    for (var i = 0; i < APP_DEFS.length; i++) {
      var def = APP_DEFS[i];
      var input = $('app-path-' + def.id);
      var val = String(input.value || '').trim().slice(0, 300);
      if (!val) {
        U.toast.error('مسیر «' + def.name + '» خالی است.');
        input.focus();
        return;
      }
      values[def.id] = val;
    }
    next = values;
    APP_DEFS.forEach(function (def) { state.apps[def.id] = next[def.id]; });
    saveState();
    renderApps();
    renderPrintSheet();
    closeDialog($('appsDialog'));
    U.toast.success('مسیر اپ‌های آفلاین ذخیره شد.');
  });

  /* ==========================================================================
     راهنمای بحران (تب‌ها)
     ========================================================================== */
  function makeCmdRow(cmd) {
    var row = h('div', 'cmd-row');
    var code = h('code', 'cmd');
    code.appendChild(bdi(cmd));
    row.appendChild(code);
    var btn = h('button', 'btn btn--secondary btn--sm cmd-copy');
    btn.type = 'button';
    btn.setAttribute('data-copy', cmd);
    btn.setAttribute('aria-label', 'کپی دستور ' + cmd);
    btn.appendChild(icon('copy'));
    btn.appendChild(h('span', '', 'کپی'));
    row.appendChild(btn);
    return row;
  }

  function renderPlaybook() {
    var tablist = $('playbookTablist');
    var panels = $('playbookPanels');
    tablist.textContent = '';
    panels.textContent = '';

    PLAYBOOK.forEach(function (def, idx) {
      var tab = h('button', 'tab', def.label);
      tab.type = 'button';
      tab.id = 'pb-tab-' + def.id;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', 'pb-panel-' + def.id);
      tab.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
      tab.setAttribute('tabindex', idx === 0 ? '0' : '-1');
      tablist.appendChild(tab);

      var panel = h('div', 'tab-panel');
      panel.id = 'pb-panel-' + def.id;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      panel.tabIndex = 0;
      if (idx !== 0) panel.hidden = true;

      panel.appendChild(h('h3', 'tab-panel__title', def.title));
      panel.appendChild(h('p', 'playbook-desc', def.desc));

      if (def.warning) {
        var callout = h('div', 'callout playbook-warning');
        callout.appendChild(icon('warn'));
        callout.appendChild(h('span', '', def.warning.text));
        panel.appendChild(callout);
      }

      var ol = h('ol', 'steps');
      def.steps.forEach(function (step, i) {
        var li = h('li', 'step');
        li.appendChild(h('span', 'step__num tnum', toFa(i + 1)));
        var body = h('div', 'step__body');
        body.appendChild(h('h4', 'step__title', step.title));
        body.appendChild(h('p', 'step__text', step.text));
        if (step.cmds && step.cmds.length) {
          var list = h('div', 'cmd-list');
          step.cmds.forEach(function (cmd) { list.appendChild(makeCmdRow(cmd)); });
          body.appendChild(list);
        }
        li.appendChild(body);
        ol.appendChild(li);
      });
      panel.appendChild(ol);

      if (def.table) {
        panel.appendChild(h('h4', 'diag-title', def.table.title));
        var wrap = h('div', 'table-wrap diag-table');
        var table = h('table', 'table table--stack');
        var thead = h('thead');
        var htr = h('tr');
        def.table.head.forEach(function (txt) {
          var th = h('th', '', txt);
          th.setAttribute('scope', 'col');
          htr.appendChild(th);
        });
        thead.appendChild(htr);
        table.appendChild(thead);
        var tbody = h('tbody');
        def.table.rows.forEach(function (row) {
          var tr = h('tr');
          var td1 = h('td');
          td1.dataset.label = def.table.head[0];
          var strong = h('span', 'table__strong', row[0]);
          td1.appendChild(strong);
          var td2 = h('td', '', row[1]);
          td2.dataset.label = def.table.head[1];
          tr.appendChild(td1);
          tr.appendChild(td2);
          tbody.appendChild(tr);
        });
        table.appendChild(tbody);
        wrap.appendChild(table);
        panel.appendChild(wrap);
      }

      panels.appendChild(panel);
    });

    setupTabs($('playbookTabs'));
  }

  function setupTabs(root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;

    function selectTab(tab, focus) {
      tabs.forEach(function (t) {
        var selected = t === tab;
        t.setAttribute('aria-selected', String(selected));
        t.setAttribute('tabindex', selected ? '0' : '-1');
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !selected;
      });
      if (focus) tab.focus();
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () { selectTab(tab, false); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        var rtl = getComputedStyle(tab).direction === 'rtl';
        if (e.key === 'ArrowLeft') next = rtl ? index + 1 : index - 1;
        else if (e.key === 'ArrowRight') next = rtl ? index - 1 : index + 1;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next === null) return;
        e.preventDefault();
        next = (next + tabs.length) % tabs.length;
        selectTab(tabs[next], true);
      });
    });
  }

  /* کپی با یک کلیک برای همهٔ دکمه‌های data-copy (رویداد واگذارشده) */
  document.addEventListener('click', function (e) {
    var target = e.target;
    var btn = target && target.closest ? target.closest('[data-copy]') : null;
    if (!btn) return;
    U.copyText(btn.getAttribute('data-copy'), { successMessage: 'دستور کپی شد.' });
  });

  /* ==========================================================================
     برگهٔ اضطراری چاپی
     ========================================================================== */
  function renderPrintSheet() {
    var sheet = $('printSheet');
    sheet.textContent = '';

    var head = h('div', 'ps-head');
    var headText = h('div');
    headText.appendChild(h('p', 'ps-title', 'برگهٔ اضطراری — جعبۀ نجات آفلاین'));
    headText.appendChild(h('p', 'ps-sub', 'راهنمای سریع قطعی اینترنت · ۱۰۰٪ آفلاین'));
    head.appendChild(headText);
    head.appendChild(h('p', 'ps-date', 'امروز: ' + U.formatJalali(new Date(), { style: 'long' })));
    sheet.appendChild(head);

    var grid = h('div', 'ps-grid');

    /* آمادگی */
    var total = state.checklist.length;
    var done = 0;
    state.checklist.forEach(function (it) { if (it.done) done += 1; });
    var box1 = h('section', 'ps-box');
    box1.appendChild(h('h2', '', 'آمادگی: ' + toFa(done) + ' از ' + toFa(total) + ' (' + toFa(total ? Math.round(done / total * 100) : 0) + '٪)'));
    var ul1 = h('ul', 'ps-list');
    state.checklist.forEach(function (item) {
      var li = h('li');
      li.appendChild(h('span', 'ps-mark' + (item.done ? ' ps-mark--done' : ''), item.done ? '✓' : ''));
      li.appendChild(h('span', '', item.text));
      ul1.appendChild(li);
    });
    box1.appendChild(ul1);
    grid.appendChild(box1);

    /* سرویس‌های محلی */
    var box2 = h('section', 'ps-box');
    box2.appendChild(h('h2', '', 'سرویس‌های محلی'));
    if (state.services.length) {
      var tbl = h('table', 'ps-table');
      var thead = h('thead');
      var htr = h('tr');
      htr.appendChild(h('th', '', 'سرویس'));
      htr.appendChild(h('th', '', 'نشانی'));
      thead.appendChild(htr);
      tbl.appendChild(thead);
      var tbody = h('tbody');
      state.services.forEach(function (svc) {
        var tr = h('tr');
        tr.appendChild(h('td', 'ps-name', svc.name));
        var td = h('td');
        td.appendChild(bdi(svc.url, 'ps-url'));
        tr.appendChild(td);
        tbody.appendChild(tr);
      });
      tbl.appendChild(tbody);
      box2.appendChild(tbl);
    } else {
      box2.appendChild(h('p', '', 'سرویسی ثبت نشده است.'));
    }
    grid.appendChild(box2);

    /* اپ‌های آفلاین */
    var box3 = h('section', 'ps-box');
    box3.appendChild(h('h2', '', 'اپ‌های آفلاین'));
    var ul3 = h('ul', 'ps-list');
    APP_DEFS.forEach(function (def) {
      var li = h('li');
      var pair = h('span', 'ps-pair');
      pair.appendChild(h('span', 'ps-name', def.name + ':'));
      pair.appendChild(bdi(state.apps[def.id] || def.path, 'ps-url'));
      li.appendChild(pair);
      ul3.appendChild(li);
    });
    box3.appendChild(ul3);
    grid.appendChild(box3);

    /* دستورهای سریع */
    var box4 = h('section', 'ps-box ps-box--wide');
    box4.appendChild(h('h2', '', 'دستورهای سریع (یک‌کلیک کپی در نسخهٔ صفحه)'));
    var ul4 = h('ul', 'ps-cmds');
    PLAYBOOK.forEach(function (tabDef) {
      tabDef.steps.forEach(function (step) {
        if (!step.cmds) return;
        step.cmds.forEach(function (cmd) {
          var li = h('li');
          li.appendChild(h('span', 'ps-cmd-label', (step.printLabel || step.title) + ':'));
          li.appendChild(bdi(cmd, 'ps-url'));
          ul4.appendChild(li);
        });
      });
    });
    box4.appendChild(ul4);
    grid.appendChild(box4);

    sheet.appendChild(grid);

    var foot = h('div', 'ps-foot');
    foot.appendChild(h('span', '', 'جعبۀ نجات آفلاین · ۱۰۰٪ آفلاین · بدون درخواست خارجی'));
    var fspan = h('span');
    fspan.appendChild(bdi('mehdiaskari.ir', 'ps-url'));
    foot.appendChild(fspan);
    sheet.appendChild(foot);
  }

  /* ==========================================================================
     پوسته (روشن / تیره / سیستم)
     ========================================================================== */
  function syncThemeUi(mode) {
    document.querySelectorAll('#theme-switch [data-theme-mode]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.themeMode === mode));
    });
    var dark = U.theme.resolved() === 'dark';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0A0E16' : '#F5F6F8');
  }

  document.querySelectorAll('#theme-switch [data-theme-mode]').forEach(function (b) {
    b.addEventListener('click', function () { U.theme.set(b.dataset.themeMode); });
  });
  U.theme.onChange(function (e) { syncThemeUi(e.mode); });
  syncThemeUi(U.theme.get());

  /* ==========================================================================
     چاپ
     ========================================================================== */
  $('printBtn').addEventListener('click', function () {
    renderPrintSheet();
    window.print();
  });
  window.addEventListener('beforeprint', renderPrintSheet);

  /* ==========================================================================
     راه‌اندازی
     ========================================================================== */
  function renderAll() {
    renderChecklist();
    renderScore();
    renderServices();
    renderApps();
    renderPrintSheet();
  }

  $('todayLabel').textContent = 'امروز: ' + U.formatJalali(new Date(), { style: 'long' });

  $('addServiceBtn').addEventListener('click', function () { openServiceDialog(null); });
  $('servicesEmptyAddBtn').addEventListener('click', function () { openServiceDialog(null); });

  renderPlaybook();
  renderAll();

  /* ثبت Service Worker فقط روی http/https (در file:// همه‌چیز بدون آن کار می‌کند) */
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () { /* در محیط بدون HTTPS نادیده */ });
    });
  }
})();

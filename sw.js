/*
 * Service Worker — مهدی‌اپس · هاب تصویری آفلاین (mehdi-apps-hub-v3-bento · sw v3.1)
 * Offline-first app shell + always-fresh-on-open strategy for a static, dependency-free PWA.
 *
 * • همهٔ مسیرها نسبی ("./") هستند؛ هم در ریشهٔ یک زیرمسیر (مثل GitHub Pages)
 *   کار می‌کند و هم اگر همین پوشه در ریشهٔ یک ریپوی مستقل قرار بگیرد.
 * • فقط فایل‌های خود هاب (پوسته، داده، فونت، آیکون، تصاویر) کش می‌شوند؛ مسیر ./apps/
 *   دست‌نخورده می‌ماند تا Service Worker هر اپ خودش آن را سرو کند.
 *
 * راهبرد کش (نسخهٔ ۳):
 *   ۱) HTML / JS / CSS / JSON و داده‌ها → network-first با مهلت ۳ ثانیه:
 *      وقتی کاربر آنلاین وارد شود یا به اپ برگردد، همیشه نسخهٔ تازهٔ کد و داده
 *      از شبکه می‌آید و در کش نوشته می‌شود؛ اگر شبکه کند/قطع بود، در ≤۳ ثانیه
 *      از کش پاسخ داده می‌شود (آفلاینِ واقعی).
 *   ۲) دارایی‌های تغییرناپذیر (فونت، آیکون، تصویر WebP، SVG، صدا، ویدیو) → cache-first.
 *   ۳) ناوبری (navigation) → network-first، با پشتوانهٔ کش و در نهایت index.html.
 *   ۴) نصب: self.skipWaiting() · فعال‌سازی: حذف کش قدیمی + self.clients.claim()
 *      تا نسخهٔ تازه فوراً کنترل را بگیرد و رویداد controllerchange در صفحه
 *      بتواند به‌روزرسانی را اعلام کند.
 *
 * برای انتشار تغییرات، VERSION را بالا ببرید تا کش قدیمی خودکار حذف شود.
 */
'use strict';

const SLUG = 'hub';
const VERSION = 'v3.3';
const CACHE_PREFIX = 'mehdi-apps-' + SLUG + '-';
const CACHE_NAME = CACHE_PREFIX + VERSION;
const SCOPE = new URL(self.registration.scope);
const NETWORK_TIMEOUT_MS = 3000;

/* پوستهٔ کامل هاب: صفحه، استایل‌ها، اسکریپت‌ها، داده، manifest، آیکون‌ها، فونت‌ها و کاشی‌ها */
const PRECACHE = [
  './',
  './index.html',
  './manifest.json',
  './tokens.css',
  './components.css',
  './hub.css',
  './rtl-utils.js',
  './assets/mehdi-shell.css',
  './assets/mehdi-shell.js',
  './assets/datahub-optional.js',
  './hub.js',
  './data/apps.js',
  './fonts/Vazirmatn-Regular.ttf',
  './fonts/Vazirmatn-Bold.ttf',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './assets/app-icons/arshad-it-offline.webp',
  './assets/app-icons/arshad-1277-offline.webp',
  './assets/app-icons/book-tracker-fa.webp',
  './assets/app-icons/car-log-fa.webp',
  './assets/app-icons/chat-topics-fa.webp',
  './assets/app-icons/currency-gold-fa.webp',
  './assets/app-icons/daily-habits-fa.webp',
  './assets/app-icons/doc-reminders.webp',
  './assets/app-icons/doc-scanner-fa.webp',
  './assets/app-icons/everyday-toolbox.webp',
  './assets/app-icons/expense-ledger-fa.webp',
  './assets/app-icons/fa-invoice.webp',
  './assets/app-icons/football-predict-fa.webp',
  './assets/app-icons/iran-internet-fa.webp',
  './assets/app-icons/learn-english-fa.webp',
  './assets/app-icons/learn-excel-fa.webp',
  './assets/app-icons/learn-network-fa.webp',
  './assets/app-icons/learn-ppt-fa.webp',
  './assets/app-icons/learn-python-fa.webp',
  './assets/app-icons/learn-word-fa.webp',
  './assets/app-icons/meal-plan-fa.webp',
  './assets/app-icons/movies-list-fa.webp',
  './assets/app-icons/music-board-fa.webp',
  './assets/app-icons/offline-survival-kit.webp',
  './assets/app-icons/party-games-fa.webp',
  './assets/app-icons/pdf-toolkit.webp',
  './assets/app-icons/pmbok8-offline.webp',
  './assets/app-icons/polls-fa.webp',
  './assets/app-icons/pomodoro-fa.webp',
  './assets/app-icons/study-score-fa.webp',
  './assets/app-icons/triple-calendar.webp',
  './assets/app-icons/unit-calc.webp',
  './assets/app-icons/workout-log-fa.webp'
];

const SHELL_PATHS = new Set(PRECACHE.map(function (p) { return new URL(p, SCOPE).pathname; }));
const INDEX_PATH = new URL('./index.html', SCOPE).pathname;
const ROOT_PATH = SCOPE.pathname;
const APPS_PREFIX = new URL('./apps/', SCOPE).pathname;

/* دارایی‌های تغییرناپذیر → cache-first (فونت، آیکون، تصویر، صدا، ویدیو) */
const IMMUTABLE_PREFIXES = [
  new URL('./fonts/', SCOPE).pathname,
  new URL('./icons/', SCOPE).pathname,
  new URL('./assets/', SCOPE).pathname
];
const IMMUTABLE_EXT = /\.(?:ttf|otf|woff2?|png|jpe?g|webp|avif|gif|ico|svg|mp3|wav|ogg|m4a|flac|mp4|webm)$/i;

function isImmutable(pathname) {
  if (IMMUTABLE_EXT.test(pathname)) return true;
  for (let i = 0; i < IMMUTABLE_PREFIXES.length; i += 1) {
    if (pathname.indexOf(IMMUTABLE_PREFIXES[i]) === 0) return true;
  }
  return false;
}

/* ---------- install: پیش‌کش کل پوسته + شروع فوری نسخهٔ تازه ---------- */
self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) { return cache.addAll(PRECACHE); })
      .then(function () { return self.skipWaiting(); })
  );
});

/* ---------- activate: حذف نسخه‌های قدیمی (از جمله کش v2) و گرفتن فوری کنترل ---------- */
self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.filter(function (key) {
          return key.indexOf(CACHE_PREFIX) === 0 && key !== CACHE_NAME;
        }).map(function (key) { return caches.delete(key); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

/* ---------- ابزارها ---------- */
function putInCache(request, response) {
  if (!response || response.status !== 200 || response.type === 'opaque') return;
  const copy = response.clone();
  caches.open(CACHE_NAME).then(function (cache) { cache.put(request, copy); }).catch(function () {});
}

/* شبکه با مهلت ~3 ثانیه؛ در صورت تأخیر، درخواست لغو و از کش پاسخ داده می‌شود */
function fetchWithTimeout(request, ms) {
  return new Promise(function (resolve, reject) {
    let settled = false;
    let controller = null;
    let timer = null;

    function done(fn, value) {
      if (settled) return;
      settled = true;
      if (timer) clearTimeout(timer);
      fn(value);
    }

    try {
      controller = new AbortController();
    } catch (e) {
      controller = null;
    }

    timer = setTimeout(function () {
      try { if (controller) controller.abort(); } catch (e) { /* بی‌صدا */ }
      done(reject, new Error('network-timeout'));
    }, ms);

    let pending;
    try {
      pending = controller ? fetch(request, { signal: controller.signal }) : fetch(request);
    } catch (err) {
      done(reject, err);
      return;
    }

    pending.then(function (response) {
      done(resolve, response);
    }, function (err) {
      done(reject, err);
    });
  });
}

function offlineFallback(request) {
  return caches.match(request, { ignoreSearch: true }).then(function (cached) {
    if (cached) return cached;
    if (request.mode === 'navigate') return caches.match(INDEX_PATH);
    return new Response('', { status: 503, statusText: 'Offline' });
  });
}

/* network-first: HTML، JS، CSS و JSON/داده‌ها → تازه از شبکه، وگرنه کش */
function networkFirst(request) {
  return fetchWithTimeout(request, NETWORK_TIMEOUT_MS)
    .then(function (response) {
      if (response && response.status === 200) putInCache(request, response.clone());
      return response;
    })
    .catch(function () {
      return offlineFallback(request);
    });
}

/* cache-first: فونت، آیکون، تصویر، صدا و ویدیو */
function cacheFirst(request) {
  return caches.match(request, { ignoreSearch: true }).then(function (cached) {
    if (cached) return cached;
    return fetch(request)
      .then(function (response) {
        if (response && response.status === 200) putInCache(request, response.clone());
        return response;
      })
      .catch(function () {
        return new Response('', { status: 503, statusText: 'Offline' });
      });
  });
}

/* ---------- fetch ---------- */
self.addEventListener('fetch', function (event) {
  const request = event.request;
  if (request.method !== 'GET') return;

  let url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;           /* درخواست خارجی هرگز گرفته نمی‌شود */
  if (url.pathname.indexOf(ROOT_PATH) !== 0) return;         /* بیرون از scope هاب */
  if (url.pathname.indexOf(APPS_PREFIX) === 0) return;       /* اپ‌ها: Service Worker خودشان */

  if (isImmutable(url.pathname)) {
    event.respondWith(cacheFirst(request));
    return;
  }

  /* ناوبری و همهٔ فایل‌های کد/داده: همیشه اول شبکه، با fallback سریع به کش */
  event.respondWith(networkFirst(request));
});

/* ---------- پیام‌ها: فعال‌سازی دستی نسخهٔ جدید ---------- */
self.addEventListener('message', function (event) {
  if (event && event.data === 'SKIP_WAITING') self.skipWaiting();
});

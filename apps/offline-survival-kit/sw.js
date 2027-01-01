/*
 * Service Worker — offline-survival-kit (جعبۀ نجات آفلاین)
 * ----------------------------------------------------------------------------
 * کش آفلاین‌محور برای یک PWA ایستا و بدون وابستگی.
 * همهٔ مسیرها نسبی‌اند ("./") تا همین پوشه هم در ریشهٔ دامنه کار کند و هم
 * زیر یک زیرمسیر مثل GitHub Pages /apps/offline-survival-kit/.
 *
 * نکته: وقتی index.html مستقیم از دیسک باز شود (file://) صفحه این ورکر را ثبت
 * نمی‌کند؛ در آن حالت هم همه‌چیز کار می‌کند چون هیچ دادهٔ شبکه‌ای نداریم.
 */
'use strict';

var SLUG = 'offline-survival-kit';
var VERSION = 'v1.1.0';
var CACHE_PREFIX = SLUG + '-';
var CACHE_NAME = CACHE_PREFIX + VERSION;
var SCOPE = new URL(self.registration.scope);

/* پوستهٔ کامل اپ: صفحه، استایل‌ها، اسکریپت‌ها، فونت محلی و آیکون‌ها */
var PRECACHE = [
  './',
  './index.html',
  './app.css',
  './app.js',
  './tokens.css',
  './components.css',
  './rtl-utils.js',
  './manifest.json',
  './fonts/Vazirmatn-Regular.ttf',
  './fonts/Vazirmatn-Bold.ttf',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

var SHELL_PATHS = new Set(PRECACHE.map(function (p) { return new URL(p, SCOPE).pathname; }));
const SHARED_FILES = [
  "../../assets/mehdi-shell.css",
  "../../assets/mehdi-shell.js",
  "../../assets/app-icons/offline-survival-kit.webp"
];
SHARED_FILES.forEach(function (p) { SHELL_PATHS.add(new URL(p, SCOPE).pathname); });

/* ---------- نصب: پیش‌کش کردن کل پوسته ---------- */
self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) { return cache.addAll(PRECACHE.concat(SHARED_FILES)); })
      .then(function () { return self.skipWaiting(); })
  );
});

/* ---------- فعال‌سازی: حذف نسخه‌های قدیمی ---------- */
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

/* ---------- واکشی: اول کش، بعد شبکه ---------- */
function isShellPath(pathname) {
  return pathname === SCOPE.pathname || SHELL_PATHS.has(pathname);
}

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;

  var url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (url.pathname.indexOf(SCOPE.pathname) !== 0 && !SHELL_PATHS.has(url.pathname)) return;

  event.respondWith(respond(request, url));
});

function respond(request, url) {
  var isNavigation = request.mode === 'navigate' || request.destination === 'document';
  var indexKey = new URL('./index.html', SCOPE).href;
  var cacheKey = isNavigation ? indexKey : request;

  return caches.open(CACHE_NAME).then(function (cache) {
    var lookup = isNavigation
      ? cache.match(indexKey).then(function (hit) { return hit || cache.match(SCOPE.href); })
      : cache.match(request, { ignoreSearch: true });

    return lookup.then(function (hit) {
      if (hit) return hit;

      return fetch(request).then(function (response) {
        if (response && response.ok && response.type === 'basic' && (isShellPath(url.pathname) || isNavigation)) {
          var copy = response.clone();
          cache.put(cacheKey, copy).catch(function () { /* نادیده */ });
        }
        return response;
      }).catch(function () {
        if (isNavigation) {
          return cache.match(indexKey).then(function (fallback) {
            return fallback || new Response('آفلاین: صفحه در کش نیست.', {
              status: 503,
              headers: { 'Content-Type': 'text/plain; charset=utf-8' }
            });
          });
        }
        return new Response('', { status: 504, statusText: 'Offline' });
      });
    });
  });
}

/*
 * Service Worker — arshad-1277-offline
 * «معلم آفلاین ارشد کامپیوتر (کد ۱۲۷۷)»
 * ----------------------------------------------------------------------------
 * Offline-first caching for a static, dependency-free PWA.
 * Every app path is relative ("./") so the same folder works both at the root
 * of a domain AND under a subpath such as GitHub Pages /apps/arshad-1277-offline/.
 *
 * Shared hub shell files (../../assets/mehdi-shell.*) are cached best-effort:
 * when the app is hosted standalone they don't exist and install still succeeds.
 *
 * NOTE: when index.html is opened directly from disk (file://) the page skips
 * registering this worker; everything still works because the app loads data
 * via plain <script> tags (data/content.js, data/knowledge.js).
 */
'use strict';

var SLUG = 'arshad-1277-offline';
var VERSION = 'v1.0.0';
var CACHE_PREFIX = SLUG + '-';
var CACHE_NAME = CACHE_PREFIX + VERSION;
var SCOPE = new URL(self.registration.scope);

/* Complete app shell: page, styles, scripts, data, icons and local fonts. */
var PRECACHE = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './data/content.js',
  './data/knowledge.js',
  './fonts/Vazirmatn-Regular.ttf',
  './fonts/Vazirmatn-Bold.ttf',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

/* Optional shared shell of the mehdi-apps hub (present only in /apps/<slug>/ layout). */
var OPTIONAL_SHARED = [
  '../../assets/mehdi-shell.css',
  '../../assets/mehdi-shell.js'
];

var SHELL_PATHS = new Set(PRECACHE.map(function (p) { return new URL(p, SCOPE).pathname; }));
OPTIONAL_SHARED.forEach(function (p) { SHELL_PATHS.add(new URL(p, SCOPE).pathname); });

/* ---------- install: precache the app shell; shared shell is best-effort ---------- */
self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      var core = cache.addAll(PRECACHE);
      var shared = Promise.all(OPTIONAL_SHARED.map(function (p) {
        return cache.add(p).catch(function () { /* not in standalone layout */ });
      }));
      return Promise.all([core, shared]);
    }).then(function () { return self.skipWaiting(); })
  );
});

/* ---------- activate: drop old versions, take control ---------- */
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

/* ---------- fetch: network-first, cache fallback ---------- */
function isShellPath(pathname) {
  return pathname === SCOPE.pathname || SHELL_PATHS.has(pathname);
}

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;                 // never intercept writes

  var url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;      // cross-origin: leave to the network
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (url.pathname.indexOf(SCOPE.pathname) !== 0) return; // outside our scope

  event.respondWith(respond(request, url));
});

function respond(request, url) {
  var isNavigation = request.mode === 'navigate' || request.destination === 'document';
  var indexKey = new URL('./index.html', SCOPE).href;
  var cacheKey = isNavigation ? indexKey : request;

  return caches.open(CACHE_NAME).then(function (cache) {
    function fromCache() {
      var lookup = isNavigation
        ? cache.match(indexKey).then(function (hit) { return hit || cache.match(SCOPE.href); })
        : cache.match(request, { ignoreSearch: true });
      return lookup.then(function (hit) {
        if (hit) return hit;
        if (isNavigation) return cache.match(indexKey);
        return new Response('', { status: 504, statusText: 'Offline' });
      });
    }

    // Network-first: fresh files when online, cached shell when offline.
    return fetch(request).then(function (response) {
      if (response && response.ok && response.type === 'basic' && (isShellPath(url.pathname) || isNavigation)) {
        var copy = response.clone();
        cache.put(cacheKey, copy).catch(function () { /* ignore quota errors */ });
      }
      return response;
    }).catch(function () {
      return fromCache();
    });
  });
}

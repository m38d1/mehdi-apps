/*
 * Service Worker — fa-invoice (فاکتور آفلاین فارسی) — v2
 * Offline-first cache for a static, dependency-free PWA.
 * Strategy: network-first with cache fallback (fresh files when online, full
 * app when offline). All paths are relative ("./") so the folder works at a
 * domain root or any subpath. When index.html is opened from disk (file://),
 * app.js skips registration and the app still works fully because every asset
 * is local and loaded with relative URLs.
 */
'use strict';

var SLUG = 'fa-invoice';
var VERSION = 'v2.1';
var CACHE_PREFIX = SLUG + '-';
var CACHE_NAME = CACHE_PREFIX + VERSION;
var SCOPE = new URL(self.registration.scope);

var PRECACHE = [
  './',
  './index.html',
  './tokens.css',
  './components.css',
  './styles.css',
  './rtl-utils.js',
  './persian-number-words.js',
  './app.js',
  './manifest.json',
  './fonts/Vazirmatn-Regular.ttf',
  './fonts/Vazirmatn-Bold.ttf',
  './icons/favicon-32.png',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];

var SHELL_PATHS = new Set(PRECACHE.map(function (p) { return new URL(p, SCOPE).pathname; }));
const SHARED_FILES = [
  "../../assets/mehdi-shell.css",
  "../../assets/mehdi-shell.js",
  "../../assets/app-icons/fa-invoice.webp"
];
SHARED_FILES.forEach(function (p) { SHELL_PATHS.add(new URL(p, SCOPE).pathname); });

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) { return cache.addAll(PRECACHE.concat(SHARED_FILES)); })
      .then(function () { return self.skipWaiting(); })
  );
});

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

function isShellPath(pathname) {
  return pathname === SCOPE.pathname || SHELL_PATHS.has(pathname);
}

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;

  var url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;         // cross-origin: let the network handle it (the app makes none)
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (url.pathname.indexOf(SCOPE.pathname) !== 0 && !SHELL_PATHS.has(url.pathname)) return;

  event.respondWith(respond(request, url));
});

function offlineFallback(isNavigation, indexKey) {
  if (isNavigation) {
    return caches.open(CACHE_NAME).then(function (cache) {
      return cache.match(indexKey).then(function (hit) {
        if (hit) return hit;
        return cache.match('./').then(function (rootHit) {
          if (rootHit) return rootHit;
          return new Response(
            '<!doctype html><meta charset="utf-8"><title>Offline</title><p>Offline</p>',
            { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
          );
        });
      });
    });
  }
  return Promise.resolve(new Response('Offline', {
    status: 503, statusText: 'Offline',
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  }));
}

function respond(request, url) {
  var isNavigation = request.mode === 'navigate' || request.destination === 'document';
  var indexKey = new URL('./index.html', SCOPE).href;
  var cacheKey = isNavigation ? indexKey : request;

  // Network-first: show live files when online, keep the cache fresh.
  return fetch(request).then(function (response) {
    if (response && response.ok && (response.type === 'basic' || response.type === 'default')) {
      var copy = response.clone();
      caches.open(CACHE_NAME).then(function (cache) {
        return cache.put(cacheKey, copy);
      }).catch(function () {});
    }
    return response;
  }).catch(function () {
    // Offline (or network failure): serve the cached shell / asset.
    return caches.open(CACHE_NAME).then(function (cache) {
      var lookup = isNavigation
        ? cache.match(indexKey)
        : cache.match(request, { ignoreSearch: true });
      return lookup.then(function (cached) {
        if (cached) return cached;
        return offlineFallback(isNavigation, indexKey);
      });
    });
  });
}

/*
 * Service Worker — دخل‌وخرج ماهانه (expense-ledger-fa) — v5.2
 * Offline-first app-shell caching for a static, dependency-free PWA.
 * Strategy: network-first with cache fallback (fresh files when online, full
 * app when offline). Every path below is relative ("./"), so the exact same
 * file works both under https://m38d1.github.io/mehdi-apps/apps/expense-ledger-fa/
 * and when this folder is deployed standalone at the root of its own repository.
 */
'use strict';

const SLUG = 'expense-ledger-fa';
const IS_HUB = false;
const VERSION = 'v5.3';
const CACHE_PREFIX = 'mehdi-apps-' + SLUG + '-';
const CACHE_NAME = CACHE_PREFIX + VERSION;
const SCOPE = new URL(self.registration.scope);

/* Complete app shell: page, manifest, icons, local fonts and bundled assets. */
const PRECACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./fonts/Vazirmatn-Bold.ttf",
  "./fonts/Vazirmatn-Regular.ttf",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png"
];

const SHELL_PATHS = new Set(PRECACHE.map(function (p) { return new URL(p, SCOPE).pathname; }));
const SHARED_FILES = [
  "../../assets/mehdi-shell.css",
  "../../assets/mehdi-shell.js",
  "../../assets/app-icons/expense-ledger-fa.webp"
];
SHARED_FILES.forEach(function (p) { SHELL_PATHS.add(new URL(p, SCOPE).pathname); });

/* ---------- install: precache the whole shell ---------- */
self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) { return cache.addAll(PRECACHE.concat(SHARED_FILES)); })
      .then(function () { return self.skipWaiting(); })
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
  const request = event.request;
  if (request.method !== 'GET') return;                 // never intercept writes

  let url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;      // cross-origin: leave to the network
  if (url.pathname.indexOf(SCOPE.pathname) !== 0 && !SHELL_PATHS.has(url.pathname)) return; // outside our scope

  // The hub shares its origin with the 22 mini-apps; leave /apps/* to their own SWs.
  if (IS_HUB && !isShellPath(url.pathname)) return;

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
  const isNavigation = request.mode === 'navigate' || request.destination === 'document';
  const indexKey = new URL('./index.html', SCOPE).href;
  const cacheKey = isNavigation ? indexKey : request;

  // Network-first: always try the live file so updates show up immediately.
  return fetch(request).then(function (response) {
    if (response && response.ok && (response.type === 'basic' || response.type === 'default')) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(function (cache) {
        return cache.put(cacheKey, copy);
      }).catch(function () {});
    }
    return response;
  }).catch(function () {
    // Offline (or network failure): serve the cached app shell / asset.
    return caches.open(CACHE_NAME).then(function (cache) {
      const lookup = isNavigation
        ? cache.match(indexKey)
        : cache.match(request, { ignoreSearch: true });
      return lookup.then(function (cached) {
        if (cached) return cached;
        return offlineFallback(isNavigation, indexKey);
      });
    });
  });
}

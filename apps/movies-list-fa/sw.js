/*
 * Service Worker — فیلم و سریال v3.2 (movies-list-fa)
 * Strategy:
 *   · HTML / JS / CSS / data / manifest → network-first with a 3s timeout,
 *     falling back to the cache when offline or slow.
 *   · fonts / icons / covers / images   → cache-first (instant offline).
 * Paths are strictly relative ("./") so the same file works under
 * https://m38d1.github.io/mehdi-apps/apps/movies-list-fa/ , a standalone
 * repo root, and local previews.
 */
'use strict';

const SLUG = 'movies-list-fa';
const IS_HUB = false;
const VERSION = 'v3.3';
const NETWORK_TIMEOUT_MS = 3000;
const CACHE_PREFIX = 'mehdi-apps-' + SLUG + '-';
const CACHE_NAME = CACHE_PREFIX + VERSION;
const SCOPE = new URL(self.registration.scope);

const PRECACHE = [
  './',
  './index.html',
  './styles.css',
  './data.js',
  './tmdb-optional.js',
  './app.js',
  './manifest.json',
  './assets/backdrops/a8.jpg',
  './icons/icon.svg',
  './covers/m_aot.jpg',
  './covers/m_brkbd.jpg',
  './covers/m_dark.jpg',
  './covers/m_dune2.jpg',
  './covers/m_gdfth.jpg',
  './covers/m_incpt.jpg',
  './covers/m_office.jpg',
  './covers/m_pitt.jpg',
  './covers/m_prste.jpg',
  './covers/m_sevrn.jpg',
  './covers/m_shshk.jpg',
  './covers/m_spvrs.jpg',
  './fonts/Vazirmatn-Bold.ttf',
  './fonts/Vazirmatn-Regular.ttf',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];
const SHARED_FILES = [
  "../../assets/mehdi-shell.css",
  "../../assets/mehdi-shell.js",
  "../../assets/app-icons/movies-list-fa.webp"
];
const SHELL_SET = new Set(SHARED_FILES.map(function (p) { return new URL(p, SCOPE).pathname; }));

const NETWORK_FIRST_EXT = /\.(?:html?|js|mjs|css|json|webmanifest)$/i;
const INDEX_URL = new URL('./index.html', SCOPE).href;

function isNetworkFirst(request, url) {
  if (request.mode === 'navigate' || request.destination === 'document') return true;
  const dest = request.destination;
  if (dest === 'script' || dest === 'style' || dest === 'worker' || dest === 'sharedworker') return true;
  if (url.pathname === SCOPE.pathname || url.pathname === new URL('./', SCOPE).pathname) return true;
  return NETWORK_FIRST_EXT.test(url.pathname);
}

/* ---------- install: precache the complete shell ---------- */
self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) { return cache.addAll(PRECACHE.concat(SHARED_FILES)); })
      .then(function () { return self.skipWaiting(); })
  );
});

/* ---------- activate: drop older versions and take control ---------- */
self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (key) {
          if (key.indexOf(CACHE_PREFIX) === 0 && key !== CACHE_NAME) return caches.delete(key);
          return null;
        }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

/* ---------- helpers ---------- */
function offlineResponse(request) {
  if (request.mode === 'navigate' || request.destination === 'document') {
    return caches.open(CACHE_NAME).then(function (cache) {
      return cache.match(INDEX_URL).then(function (hit) {
        if (hit) return hit;
        return cache.match('./').then(function (rootHit) {
          if (rootHit) return rootHit;
          return new Response(
            '<!doctype html><meta charset="utf-8"><title>Offline</title><p>Offline — open the app once while online to cache it.</p>',
            { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
          );
        });
      });
    });
  }
  return Promise.resolve(new Response('Offline', {
    status: 503,
    statusText: 'Offline',
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  }));
}

function cachePut(cache, key, response) {
  if (response && response.ok && (response.type === 'basic' || response.type === 'default')) {
    cache.put(key, response.clone()).catch(function () {});
  }
  return response;
}

function cacheLookup(cache, request) {
  return cache.match(request, { ignoreSearch: true }).then(function (hit) {
    if (hit) return hit;
    if (request.mode === 'navigate' || request.destination === 'document') {
      return cache.match(INDEX_URL, { ignoreSearch: true }).then(function (indexHit) {
        return indexHit || cache.match('./');
      });
    }
    return null;
  });
}

/* ---------- network-first with 3s timeout ---------- */
function networkFirst(request, cache) {
  let settled = false;
  const fetchPromise = fetch(request).then(function (response) {
    settled = true;
    return cachePut(cache, request.mode === 'navigate' ? INDEX_URL : request, response);
  });

  const timeoutPromise = new Promise(function (resolve) {
    setTimeout(function () { if (!settled) resolve({ __timeout: true }); }, NETWORK_TIMEOUT_MS);
  });

  return Promise.race([
    fetchPromise.catch(function (err) { return { __error: err }; }),
    timeoutPromise
  ]).then(function (result) {
    if (result && (result.__timeout || result.__error)) {
      return cacheLookup(cache, request).then(function (cached) {
        if (cached) return cached;
        if (result.__error) return offlineResponse(request);
        return fetchPromise.catch(function () { return offlineResponse(request); });
      });
    }
    return result;
  });
}

/* ---------- cache-first (fonts / icons / covers / images) ---------- */
function cacheFirst(request, cache) {
  return cache.match(request, { ignoreSearch: true }).then(function (hit) {
    if (hit) return hit;
    return fetch(request).then(function (response) {
      return cachePut(cache, request, response);
    }).catch(function () {
      return offlineResponse(request);
    });
  });
}

/* ---------- fetch routing ---------- */
self.addEventListener('fetch', function (event) {
  const request = event.request;
  if (request.method !== 'GET') return;

  let url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;      // leave TMDB / external links to the network
  if (url.pathname.indexOf(SCOPE.pathname) !== 0 && !SHELL_SET.has(url.pathname)) return; // outside our scope (shared shell assets allowed)
  if (IS_HUB && url.pathname !== new URL('./', SCOPE).pathname && !PRECACHE.some(function (p) {
    try { return new URL(p, SCOPE).pathname === url.pathname; } catch (e) { return false; }
  })) return;

  event.respondWith(
    caches.open(CACHE_NAME).then(function (cache) {
      if (isNetworkFirst(request, url)) return networkFirst(request, cache);
      return cacheFirst(request, cache);
    })
  );
});

self.addEventListener('message', function (event) {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

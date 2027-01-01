/*
 * Service Worker — بازی‌های دورهمی (party-games-fa) · v2 «کارت‌های تصویری»
 * Strategy: NETWORK-FIRST for every same-origin GET request, with the
 * precached app shell as offline fallback (navigation falls back to
 * ./index.html). Every path is relative ("./"), so the same file works both
 * under https://m38d1.github.io/mehdi-apps/apps/party-games-fa/ and when this
 * folder is deployed standalone at the root of its own repository.
 */
'use strict';

const SLUG = 'party-games-fa';
const VERSION = 'v2.1';
const CACHE_PREFIX = 'mehdi-apps-' + SLUG + '-';
const CACHE_NAME = CACHE_PREFIX + VERSION;
const SCOPE = new URL(self.registration.scope);

/* Complete app shell: page, manifest, local fonts and icons. */
const PRECACHE = [
  './',
  './index.html',
  "./datahub-optional.js",
  './manifest.json',
  './fonts/Vazirmatn-Regular.ttf',
  './fonts/Vazirmatn-Bold.ttf',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

const SHELL_PATHS = new Set(PRECACHE.map(function (p) { return new URL(p, SCOPE).pathname; }));
const SHARED_FILES = [
  "../../assets/mehdi-shell.css",
  "../../assets/mehdi-shell.js",
  "../../assets/app-icons/party-games-fa.webp",
  "../../assets/datahub-optional.js"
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

function putInCache(request, response) {
  if (!response || !response.ok || response.type === 'opaque') return;
  const copy = response.clone();
  caches.open(CACHE_NAME)
    .then(function (cache) { return cache.put(request, copy); })
    .catch(function () { /* storage full / private mode — keep going */ });
}

function offlineFallback(request) {
  return caches.match(request, { ignoreSearch: true })
    .then(function (hit) {
      if (hit) return hit;
      if (request.mode === 'navigate') {
        return caches.match('./index.html').then(function (shell) {
          if (shell) return shell;
          return caches.match('./');
        });
      }
      return undefined;
    })
    .then(function (hit) {
      if (hit) return hit;
      return new Response('آفلاین — این فایل هنوز ذخیره نشده است.', {
        status: 503,
        statusText: 'Offline',
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    });
}

self.addEventListener('fetch', function (event) {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== SCOPE.origin) return; /* never touch third-party requests */

  /* Network-first: always try the fresh copy; cache what came back. */
  event.respondWith(
    fetch(request, { cache: 'no-cache' })
      .then(function (response) {
        if (response && response.ok) putInCache(request, response);
        return response;
      })
      .catch(function () {
        return offlineFallback(request);
      })
  );
});

/* Optional manual update hook: page can post { type: 'SKIP_WAITING' }. */
self.addEventListener('message', function (event) {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

/* Expose shell info for diagnostics (read by QA only). */
self.SHELL_INFO = { slug: SLUG, version: VERSION, cache: CACHE_NAME, shell: Array.from(SHELL_PATHS) };

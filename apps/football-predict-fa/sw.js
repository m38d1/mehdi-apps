/*
 * Service Worker — پیش‌بینی فوتبال (football-predict-fa)
 * Offline-first app-shell caching for a static, dependency-free PWA.
 *
 * Every path below is relative ("./"), so the exact same file works both under
 * https://m38d1.github.io/mehdi-apps/apps/football-predict-fa/ and when this folder is
 * deployed standalone at the root of its own repository.
 */
'use strict';

const SLUG = 'football-predict-fa';
const IS_HUB = false;
const VERSION = 'v1.1';
const CACHE_PREFIX = 'mehdi-apps-' + SLUG + '-';
const CACHE_NAME = CACHE_PREFIX + VERSION;
const SCOPE = new URL(self.registration.scope);

/* Complete app shell: page, manifest, icons, local fonts and bundled assets. */
const PRECACHE = [
  "./",
  "./index.html",
  "./datahub-optional.js",
  "./manifest.json",
  "./assets/backdrops/i2.jpg",
  "./assets/pictures/soccer-ball.svg",
  "./fonts/Vazirmatn-Bold.ttf",
  "./fonts/Vazirmatn-Regular.ttf",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./logos/arsenal.png",
  "./logos/atletico.png",
  "./logos/barcelona.png",
  "./logos/bologna.png",
  "./logos/brighton.png",
  "./logos/chelsea.png",
  "./logos/coventry.png",
  "./logos/espanyol.png",
  "./logos/getafe.png",
  "./logos/inter.png",
  "./logos/ipswich.png",
  "./logos/juventus.png",
  "./logos/lazio.png",
  "./logos/liverpool.png",
  "./logos/man-city.png",
  "./logos/man-utd.png",
  "./logos/newcastle.png",
  "./logos/rayo.png",
  "./logos/real-madrid.png",
  "./logos/tottenham.png"
];

const SHELL_PATHS = new Set(PRECACHE.map(function (p) { return new URL(p, SCOPE).pathname; }));
const SHARED_FILES = [
  "../../assets/mehdi-shell.css",
  "../../assets/mehdi-shell.js",
  "../../assets/app-icons/football-predict-fa.webp",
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

/* ---------- fetch: cache-first, network fallback ---------- */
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

function respond(request, url) {
  const isNavigation = request.mode === 'navigate' || request.destination === 'document';
  const indexKey = new URL('./index.html', SCOPE).href;
  const cacheKey = isNavigation ? indexKey : request;

  return caches.open(CACHE_NAME).then(function (cache) {
    const lookup = isNavigation
      ? cache.match(indexKey).then(function (hit) { return hit || cache.match('./'); })
      : cache.match(request, { ignoreSearch: true });

    return lookup.then(function (cached) {
      if (cached) return cached;                          // cache-first
      return fetch(request).then(function (response) {
        if (response && response.ok && (response.type === 'basic' || response.type === 'default')) {
          const copy = response.clone();
          cache.put(cacheKey, copy).catch(function () {});
        }
        return response;
      }).catch(function () {
        if (isNavigation) {
          return cache.match(indexKey).then(function (hit) {
            if (hit) return hit;
            return new Response(
              '<!doctype html><meta charset="utf-8"><title>Offline</title><p>Offline</p>',
              { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
            );
          });
        }
        return new Response('Offline', {
          status: 503, statusText: 'Offline',
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      });
    });
  });
}

/*!
 * mehdi-apps — client-fallback.js (v1.0.0)
 * ---------------------------------------------------------------------------
 * Tiny, dependency-free helper that lets a mehdi-apps PWA read live data from
 * the Cloudflare Worker API (see src/index.js in this folder) and still work
 * 100% offline:
 *
 *   1. Fetch JSON from  <apiBase>/api/<endpoint>
 *   2. Save the last *live* (non-sample) payload in localStorage
 *   3. When the network is down (or the Worker is unreachable) return the saved
 *      payload, marked `stale: true` / `source: "local-cache"`
 *   4. If there is no saved payload either, return an optional app-bundled
 *      fallback, marked `sample: true` / `source: "local-fallback"`
 *
 * Sample/fallback payloads served by the Worker (X-Cache: FALLBACK, payload
 * .sample === true) are passed through with `sample: true` and are NEVER saved
 * as if they were live data.
 *
 * Usage inside a mini-app page:
 *
 *   <script src="client-fallback.js"></script>
 *   <script>
 *     var live = LiveDataFallback.create({
 *       apiBase: 'https://mehdi-apps-data-api.your-subdomain.workers.dev',
 *       appId: 'currency-gold',        // localStorage key namespace
 *       maxAgeMs: 10 * 60 * 1000       // optional: reuse a fresh local copy without hitting the network
 *     });
 *
 *     live.get('rates').then(function (res) {
 *       if (!res.ok) { renderOfflineEmptyState(); return; }
 *       if (res.sample) showBadge('Sample data — not live');
 *       render(res.data, res.savedAt, res.source);
 *     });
 *   </script>
 *
 * Endpoints: 'rates' | 'football' | 'internet-packages' | 'all' | 'health'
 * Result:    { ok, endpoint, data, payload, source, sample, stale, cacheHeader,
 *              savedAt, ageSeconds }
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.LiveDataFallback = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const NS = 'mehdi-apps:live:v1:';
  const DEFAULT_TIMEOUT_MS = 8000;
  const DEFAULT_MAX_AGE_MS = 10 * 60 * 1000;

  function storageKey(appId, endpoint) {
    return NS + appId + ':' + endpoint;
  }

  function readLocal(appId, endpoint) {
    try {
      const raw = localStorage.getItem(storageKey(appId, endpoint));
      if (!raw) return null;
      const rec = JSON.parse(raw);
      if (!rec || typeof rec.savedAt !== 'number' || !rec.payload) return null;
      return rec;
    } catch (e) {
      return null;
    }
  }

  function writeLocal(appId, endpoint, payload) {
    try {
      localStorage.setItem(storageKey(appId, endpoint), JSON.stringify({
        savedAt: Date.now(),
        payload: payload
      }));
      return true;
    } catch (e) {
      return false;
    }
  }

  function clearLocal(appId, endpoint) {
    try {
      if (endpoint) localStorage.removeItem(storageKey(appId, endpoint));
      else {
        const keys = [];
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k.indexOf(NS + appId + ':') === 0) keys.push(k);
        }
        keys.forEach(function (k) { localStorage.removeItem(k); });
      }
    } catch (e) { /* ignore */ }
  }

  function fetchWithTimeout(url, timeoutMs) {
    if (typeof AbortController === 'undefined') {
      return fetch(url, { headers: { Accept: 'application/json' } });
    }
    const controller = new AbortController();
    const timer = setTimeout(function () { controller.abort(); }, timeoutMs);
    return fetch(url, {
      headers: { Accept: 'application/json' },
      signal: controller.signal
    }).then(function (res) {
      clearTimeout(timer);
      return res;
    }, function (err) {
      clearTimeout(timer);
      throw err;
    });
  }

  /** True when the payload is sample/fallback data rather than live data. */
  function isSamplePayload(endpoint, payload, cacheHeader) {
    if (cacheHeader === 'FALLBACK') return true;
    if (!payload) return false;
    if (payload.sample === true) return true;
    if (payload.source === 'sample-fallback') return true;
    if (endpoint === 'all') {
      if (payload.cache && payload.cache.overall === 'FALLBACK') return true;
      if (payload.cache && payload.cache.sections) {
        const sections = payload.cache.sections;
        return Object.keys(sections).some(function (k) { return sections[k] && sections[k].sample === true; });
      }
    }
    return false;
  }

  function unwrapData(endpoint, payload) {
    if (!payload) return null;
    if (endpoint === 'all') return payload.results || null;
    if (payload.data !== undefined) return payload.data;
    return payload;
  }

  function makeResult(endpoint, payload, opts) {
    const o = opts || {};
    const data = unwrapData(endpoint, payload);
    let savedAt = o.savedAt || null;
    if (!savedAt && payload && payload.fetchedAt) savedAt = payload.fetchedAt;
    let ageSeconds = o.ageSeconds;
    if (ageSeconds === undefined || ageSeconds === null) {
      const t = savedAt ? Date.parse(savedAt) : NaN;
      ageSeconds = isFinite(t) ? Math.max(0, Math.floor((Date.now() - t) / 1000)) : null;
    }
    return {
      ok: !!payload,
      endpoint: endpoint,
      data: data,
      payload: payload || null,
      source: o.source || 'network',
      sample: o.sample === true,
      stale: o.stale === true,
      cacheHeader: o.cacheHeader || null,
      savedAt: savedAt,
      ageSeconds: ageSeconds
    };
  }

  function create(options) {
    const opts = options || {};
    const apiBase = String(opts.apiBase || '').replace(/\/+$/, '');
    const appId = String(opts.appId || 'app');
    const timeoutMs = opts.timeoutMs || DEFAULT_TIMEOUT_MS;
    const maxAgeMs = opts.maxAgeMs === undefined ? DEFAULT_MAX_AGE_MS : opts.maxAgeMs;
    const preferCacheFirst = opts.preferCacheFirst === true;
    const bundledFallback = opts.fallback || {};   // optional: { rates: {...}, football: {...} }
    const fetchImpl = opts.fetch || null;

    function isOnline() {
      if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;
      return true;
    }

    function fromLocal(endpoint, rec, stale) {
      return makeResult(endpoint, rec.payload, {
        source: 'local-cache',
        sample: isSamplePayload(endpoint, rec.payload, null),
        stale: stale === true,
        cacheHeader: null,
        savedAt: new Date(rec.savedAt).toISOString(),
        ageSeconds: Math.max(0, Math.floor((Date.now() - rec.savedAt) / 1000))
      });
    }

    function fromBundled(endpoint) {
      const fb = bundledFallback[endpoint];
      if (!fb) return null;
      const payload = fb.data !== undefined ? fb : { ok: true, endpoint: endpoint, source: 'local-fallback', sample: true, fetchedAt: null, data: fb };
      return makeResult(endpoint, payload, {
        source: 'local-fallback',
        sample: true,
        stale: true,
        cacheHeader: null,
        savedAt: null,
        ageSeconds: null
      });
    }

    function get(endpoint, callOptions) {
      const ep = String(endpoint || 'rates').replace(/^\/+/, '');
      const co = callOptions || {};
      const rec = readLocal(appId, ep);
      const fresh = rec && (Date.now() - rec.savedAt) < maxAgeMs;

      if (rec && fresh && preferCacheFirst && !co.force) {
        return Promise.resolve(fromLocal(ep, rec, false));
      }

      if (!apiBase || !isOnline()) {
        if (rec) return Promise.resolve(fromLocal(ep, rec, !fresh));
        const fb = fromBundled(ep);
        if (fb) return Promise.resolve(fb);
        return Promise.resolve(makeResult(ep, null, { source: 'none' }));
      }

      const doFetch = fetchImpl || fetch;
      const url = apiBase + '/api/' + ep;
      return Promise.resolve()
        .then(function () {
          if (typeof AbortController === 'undefined' || fetchImpl) {
            return doFetch(url, { headers: { Accept: 'application/json' } });
          }
          return fetchWithTimeout(url, timeoutMs);
        })
        .then(function (res) {
          if (!res || !res.ok) throw new Error('HTTP ' + (res ? res.status : 'error'));
          const cacheHeader = res.headers && res.headers.get ? res.headers.get('X-Cache') : null;
          return res.json().then(function (payload) {
            const sample = isSamplePayload(ep, payload, cacheHeader);
            if (!sample && payload) writeLocal(appId, ep, payload);
            return makeResult(ep, payload, {
              source: 'network',
              sample: sample,
              stale: cacheHeader === 'STALE',
              cacheHeader: cacheHeader,
              savedAt: payload && payload.fetchedAt ? payload.fetchedAt : null
            });
          });
        })
        .catch(function () {
          // Network failed: fall back to the last live payload saved locally.
          if (rec) return fromLocal(ep, rec, true);
          const fb = fromBundled(ep);
          if (fb) return fb;
          return makeResult(ep, null, { source: 'none' });
        });
    }

    return {
      get: get,
      getAll: function (callOptions) { return get('all', callOptions); },
      health: function () { return get('health'); },
      /** Last saved (live) timestamp for an endpoint, or null. */
      lastSavedAt: function (endpoint) {
        const rec = readLocal(appId, endpoint || 'rates');
        return rec ? new Date(rec.savedAt).toISOString() : null;
      },
      clearCache: function (endpoint) { clearLocal(appId, endpoint); },
      apiBase: apiBase,
      appId: appId
    };
  }

  return {
    version: '1.0.0',
    create: create,
    isSamplePayload: isSamplePayload
  };
});

/**
 * mehdi-apps live-data caching API — Cloudflare Worker (ES module, zero deps)
 * ---------------------------------------------------------------------------
 * A tiny, dependency-free caching proxy that the mehdi-apps PWAs can call to get
 * live data (currency & gold rates, football fixtures, internet data packages)
 * while staying 100% usable offline.
 *
 * Routes (all GET, all JSON, all CORS enabled):
 *   GET /api/health             service status + which upstreams are configured
 *   GET /api/rates              currency & gold rates
 *   GET /api/football           football fixtures / matches
 *   GET /api/internet-packages  mobile / TD-LTE / ADSL data packages
 *   GET /api/all                combined summary of the three data routes
 *
 * Caching: two layers, both optional and best-effort.
 *   1. Optional KV namespace (binding CACHE_KV): durable, shared across edge
 *      locations. Used when the binding exists in wrangler.toml.
 *   2. Cloudflare Cache API (caches.default): per data-centre, always available.
 *
 * Freshness (per endpoint, configurable through wrangler [vars]):
 *   age <  TTL                     -> served from cache,       X-Cache: HIT
 *   TTL <= age < TTL + STALE       -> served stale immediately, X-Cache: STALE
 *                                     and refreshed in the background
 *                                     (stale-while-revalidate via ctx.waitUntil)
 *   no cache, upstream works       -> fetched now,            X-Cache: MISS
 *   upstream failed / not configured:
 *       expired cached copy exists -> served as stale,        X-Cache: STALE
 *       nothing cached             -> bundled sample JSON,    X-Cache: FALLBACK
 *                                     (payload.sample === true, payload.source
 *                                      === "sample-fallback", never presented
 *                                      as live data)
 *
 * The upstream JSON is wrapped in a common envelope so clients always see the
 * same shape:
 *   { ok, endpoint, source: "upstream"|"sample-fallback", sample: boolean,
 *     fetchedAt: ISO-8601, data: <upstream JSON or sample data> }
 */

import fallbackRates from '../data/fallback-rates.json';
import fallbackFootball from '../data/fallback-football.json';
import fallbackPackages from '../data/fallback-internet-packages.json';

const SERVICE = 'mehdi-apps-data-api';
const VERSION = '1.0.0';
const CACHE_SCHEMA = 'v1';
const KV_PREFIX = 'api:cache:' + CACHE_SCHEMA + ':';
const JSON_CT = 'application/json; charset=utf-8';
const UPSTREAM_TIMEOUT_MS = 8000;

const SOURCES = {
  rates: {
    label: 'Currency & gold rates',
    urlEnv: 'UPSTREAM_RATES_URL',
    tokenEnv: 'RATES_AUTH_TOKEN',
    headerEnv: 'RATES_AUTH_HEADER',
    ttlEnv: 'TTL_RATES',
    staleEnv: 'STALE_RATES',
    ttlDefault: 300,
    staleDefault: 86400,
    fallback: fallbackRates,
  },
  football: {
    label: 'Football fixtures',
    urlEnv: 'UPSTREAM_FOOTBALL_URL',
    tokenEnv: 'FOOTBALL_AUTH_TOKEN',
    headerEnv: 'FOOTBALL_AUTH_HEADER',
    ttlEnv: 'TTL_FOOTBALL',
    staleEnv: 'STALE_FOOTBALL',
    ttlDefault: 600,
    staleDefault: 86400,
    fallback: fallbackFootball,
  },
  'internet-packages': {
    label: 'Internet data packages',
    urlEnv: 'UPSTREAM_PACKAGES_URL',
    tokenEnv: 'PACKAGES_AUTH_TOKEN',
    headerEnv: 'PACKAGES_AUTH_HEADER',
    ttlEnv: 'TTL_PACKAGES',
    staleEnv: 'STALE_PACKAGES',
    ttlDefault: 3600,
    staleDefault: 604800,
    fallback: fallbackPackages,
  },
};

const DATA_KEYS = ['rates', 'football', 'internet-packages'];
const ROUTES = ['/api/health', '/api/rates', '/api/football', '/api/internet-packages', '/api/all'];
const KNOWN = { health: true, rates: true, football: true, 'internet-packages': true, all: true };

/** In-flight refreshes, keyed by endpoint (dedupes concurrent upstream calls). */
const inflight = new Map();

/* -------------------------------------------------------------------------- */
/* Configuration helpers                                                      */
/* -------------------------------------------------------------------------- */

function intEnv(env, name, fallback) {
  const raw = env && env[name] !== undefined && env[name] !== null ? String(env[name]).trim() : '';
  const n = parseInt(raw, 10);
  return isFinite(n) && n >= 0 ? n : fallback;
}

function sourceConfig(key, env) {
  const src = SOURCES[key];
  const url = env && env[src.urlEnv] ? String(env[src.urlEnv]).trim() : '';
  const token = env && env[src.tokenEnv] ? String(env[src.tokenEnv]).trim() : '';
  const header = env && env[src.headerEnv] ? String(env[src.headerEnv]).trim() : 'Authorization';
  return {
    key: key,
    ttl: intEnv(env, src.ttlEnv, src.ttlDefault),
    stale: intEnv(env, src.staleEnv, src.staleDefault),
    url: url,
    token: token,
    header: header,
    fallback: src.fallback,
  };
}

/* -------------------------------------------------------------------------- */
/* CORS + response helpers                                                    */
/* -------------------------------------------------------------------------- */

function resolveAllowedOrigin(request, env) {
  const raw = env && env.CORS_ALLOWED_ORIGINS ? String(env.CORS_ALLOWED_ORIGINS) : '*';
  const list = raw.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
  const reqOrigin = request.headers.get('Origin') || '';
  if (!list.length || list.indexOf('*') !== -1) return { origin: '*', vary: false };
  if (reqOrigin && list.indexOf(reqOrigin) !== -1) return { origin: reqOrigin, vary: true };
  // Not on the list: answer with the first allowed origin; the browser will block it.
  return { origin: list[0], vary: true };
}

function baseHeaders(request, env) {
  const c = resolveAllowedOrigin(request, env);
  const headers = {
    'Access-Control-Allow-Origin': c.origin,
    'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'X-Content-Type-Options': 'nosniff',
  };
  if (c.vary) headers['Vary'] = 'Origin';
  return headers;
}

function jsonResponse(body, status, extraHeaders, request, env) {
  const headers = Object.assign(baseHeaders(request, env), { 'Content-Type': JSON_CT }, extraHeaders || {});
  return new Response(JSON.stringify(body), { status: status || 200, headers: headers });
}

/** Headers describing how fresh a data response is. */
function cacheHeaders(state, storedAt, age, cfg, layer, reason) {
  const h = {
    'X-Cache': state,
    'X-Cache-Layer': layer || 'none',
    'X-Cache-TTL': String(cfg.ttl),
    'X-Cache-Stale-Window': String(cfg.stale),
    'X-Data-Sample': state === 'FALLBACK' ? 'true' : 'false',
  };
  if (storedAt) h['X-Cached-At'] = new Date(storedAt).toISOString();
  if (age !== null && age !== undefined) h['X-Cache-Age'] = String(age);
  if (reason) h['X-Fallback-Reason'] = reason;
  if (state === 'HIT' || state === 'MISS') {
    h['Cache-Control'] = 'public, max-age=' + Math.max(0, cfg.ttl - (age || 0));
  } else if (state === 'STALE') {
    h['Cache-Control'] = 'public, max-age=30';
  } else {
    // Never let a browser or proxy cache sample/fallback data as if it were live.
    h['Cache-Control'] = 'no-store';
  }
  return h;
}

/* -------------------------------------------------------------------------- */
/* Cache layer (KV + Cache API)                                               */
/* -------------------------------------------------------------------------- */

function cacheKey(origin, key) {
  return new Request(origin + '/__cache/' + CACHE_SCHEMA + '/' + key, { method: 'GET' });
}

function hasKv(env) {
  return !!(env && env.CACHE_KV && typeof env.CACHE_KV.get === 'function' && typeof env.CACHE_KV.put === 'function');
}

function hasCacheApi() {
  return typeof caches !== 'undefined' && !!caches.default;
}

async function readCache(key, env, origin) {
  // 1) KV (durable, shared across edge locations) — best effort.
  if (hasKv(env)) {
    try {
      const rec = await env.CACHE_KV.get(KV_PREFIX + key, { type: 'json' });
      if (rec && typeof rec.storedAt === 'number' && rec.payload && rec.payload.data !== undefined) {
        return { storedAt: rec.storedAt, payload: rec.payload, layer: 'kv' };
      }
    } catch (e) { /* ignore KV errors and fall through to the Cache API */ }
  }
  // 2) Cache API (per data centre) — best effort.
  if (hasCacheApi()) {
    try {
      const hit = await caches.default.match(cacheKey(origin, key));
      if (hit) {
        const storedAt = Number(hit.headers.get('X-Stored-At') || 0);
        const payload = await hit.json();
        if (storedAt > 0 && payload && payload.data !== undefined) {
          return { storedAt: storedAt, payload: payload, layer: 'cache-api' };
        }
      }
    } catch (e) { /* ignore Cache API errors */ }
  }
  return null;
}

async function writeCache(key, cfg, env, origin, payload, storedAt) {
  const keepSeconds = Math.max(60, cfg.ttl + cfg.stale);
  if (hasKv(env)) {
    try {
      await env.CACHE_KV.put(
        KV_PREFIX + key,
        JSON.stringify({ storedAt: storedAt, payload: payload }),
        { expirationTtl: keepSeconds }
      );
    } catch (e) { /* ignore KV errors */ }
  }
  if (hasCacheApi()) {
    try {
      const stored = new Response(JSON.stringify(payload), {
        headers: {
          'Content-Type': JSON_CT,
          'X-Stored-At': String(storedAt),
          'Cache-Control': 'max-age=' + keepSeconds,
        },
      });
      await caches.default.put(cacheKey(origin, key), stored);
    } catch (e) { /* ignore Cache API errors */ }
  }
}

/* -------------------------------------------------------------------------- */
/* Upstream fetch                                                             */
/* -------------------------------------------------------------------------- */

async function fetchUpstream(key, cfg) {
  const src = SOURCES[key];
  if (!cfg.url) {
    const err = new Error('Upstream URL is not configured (' + src.urlEnv + ')');
    err.code = 'UPSTREAM_NOT_CONFIGURED';
    throw err;
  }
  let parsed;
  try {
    parsed = new URL(cfg.url);
  } catch (e) {
    const err = new Error('Upstream URL is not a valid URL (' + src.urlEnv + ')');
    err.code = 'UPSTREAM_URL_INVALID';
    throw err;
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    const err = new Error('Upstream URL must use http(s)');
    err.code = 'UPSTREAM_URL_INVALID';
    throw err;
  }

  const headers = { 'Accept': 'application/json', 'User-Agent': 'mehdi-apps-data-proxy/1.0' };
  if (cfg.token) headers[cfg.header] = cfg.token;

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(function () { controller.abort(); }, UPSTREAM_TIMEOUT_MS) : null;

  try {
    const res = await fetch(cfg.url, {
      method: 'GET',
      headers: headers,
      signal: controller ? controller.signal : undefined,
    });
    if (!res.ok) {
      const err = new Error('Upstream responded HTTP ' + res.status);
      err.code = 'UPSTREAM_HTTP_ERROR';
      throw err;
    }
    let data;
    try {
      data = await res.json();
    } catch (e) {
      const err = new Error('Upstream returned invalid JSON');
      err.code = 'UPSTREAM_BAD_JSON';
      throw err;
    }
    return {
      ok: true,
      endpoint: key,
      source: 'upstream',
      sample: false,
      fetchedAt: new Date().toISOString(),
      data: data,
    };
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/**
 * Fetch the upstream, wrap it, store it in cache. Concurrent calls for the same
 * endpoint share one in-flight promise (avoids an upstream stampede).
 */
function refreshAndStore(key, cfg, env, origin) {
  if (inflight.has(key)) return inflight.get(key);
  const p = fetchUpstream(key, cfg).then(function (payload) {
    const storedAt = Date.now();
    return writeCache(key, cfg, env, origin, payload, storedAt).then(function () {
      return { storedAt: storedAt, payload: payload };
    });
  });
  inflight.set(key, p);
  p.then(function () { inflight.delete(key); }, function () { inflight.delete(key); });
  return p;
}

/* -------------------------------------------------------------------------- */
/* Endpoint resolution with cache policy                                      */
/* -------------------------------------------------------------------------- */

/**
 * Resolve one data endpoint. Returns
 *   { state: 'HIT'|'MISS'|'STALE'|'FALLBACK', status, age, storedAt, layer,
 *     payload, headers }
 */
async function getEndpoint(key, baseUrl, env, ctx) {
  const cfg = sourceConfig(key, env);
  const origin = baseUrl.origin;
  const cached = await readCache(key, env, origin);
  const now = Date.now();

  if (cached) {
    const age = Math.max(0, Math.floor((now - cached.storedAt) / 1000));
    if (age < cfg.ttl) {
      return {
        state: 'HIT',
        status: 200,
        age: age,
        storedAt: cached.storedAt,
        layer: cached.layer,
        payload: cached.payload,
        headers: cacheHeaders('HIT', cached.storedAt, age, cfg, cached.layer, null),
      };
    }
    if (age < cfg.ttl + cfg.stale) {
      // Stale-while-revalidate: answer immediately, refresh in the background.
      try {
        const refresh = refreshAndStore(key, cfg, env, origin);
        const swallow = function () { return null; };
        if (ctx && typeof ctx.waitUntil === 'function') ctx.waitUntil(refresh.then(swallow, swallow));
      } catch (e) { /* background refresh is best effort */ }
      return {
        state: 'STALE',
        status: 200,
        age: age,
        storedAt: cached.storedAt,
        layer: cached.layer,
        payload: cached.payload,
        headers: cacheHeaders('STALE', cached.storedAt, age, cfg, cached.layer, null),
      };
    }
  }

  // Cache miss (or entry older than TTL + stale window): try the upstream now.
  try {
    const fresh = await refreshAndStore(key, cfg, env, origin);
    return {
      state: 'MISS',
      status: 200,
      age: 0,
      storedAt: fresh.storedAt,
      layer: 'fresh',
      payload: fresh.payload,
      headers: cacheHeaders('MISS', fresh.storedAt, 0, cfg, 'fresh', null),
    };
  } catch (err) {
    const reason = err && err.code ? err.code : 'UPSTREAM_ERROR';
    if (cached) {
      // Upstream failed but an expired last-known-good copy exists: serve it stale.
      const age = Math.max(0, Math.floor((now - cached.storedAt) / 1000));
      return {
        state: 'STALE',
        status: 200,
        age: age,
        storedAt: cached.storedAt,
        layer: cached.layer,
        payload: cached.payload,
        headers: cacheHeaders('STALE', cached.storedAt, age, cfg, cached.layer, reason),
      };
    }
    // Nothing cached: serve the bundled sample fallback, clearly marked sample: true.
    return {
      state: 'FALLBACK',
      status: 200,
      age: null,
      storedAt: null,
      layer: 'fallback',
      payload: cfg.fallback,
      headers: cacheHeaders('FALLBACK', null, null, cfg, 'fallback', reason),
    };
  }
}

/* -------------------------------------------------------------------------- */
/* Route handlers                                                             */
/* -------------------------------------------------------------------------- */

function handleHealth(request, env) {
  const upstreamConfigured = {};
  const ttlSeconds = {};
  const staleWindowSeconds = {};
  DATA_KEYS.forEach(function (key) {
    const cfg = sourceConfig(key, env);
    upstreamConfigured[key] = !!cfg.url;
    ttlSeconds[key] = cfg.ttl;
    staleWindowSeconds[key] = cfg.stale;
  });
  return jsonResponse({
    ok: true,
    service: SERVICE,
    version: VERSION,
    time: new Date().toISOString(),
    endpoints: ROUTES,
    upstreamConfigured: upstreamConfigured,
    cache: { kvBound: hasKv(env), cacheApi: hasCacheApi() },
    ttlSeconds: ttlSeconds,
    staleWindowSeconds: staleWindowSeconds,
  }, 200, { 'Cache-Control': 'no-store' }, request, env);
}

function combineStates(states) {
  const order = ['FALLBACK', 'STALE', 'MISS', 'HIT'];
  for (let i = 0; i < order.length; i++) {
    if (states.indexOf(order[i]) !== -1) return order[i];
  }
  return 'MISS';
}

async function handleAll(request, baseUrl, env, ctx) {
  const settled = await Promise.all(DATA_KEYS.map(function (key) {
    return getEndpoint(key, baseUrl, env, ctx);
  }));
  const results = {};
  const sections = {};
  const states = [];
  DATA_KEYS.forEach(function (key, i) {
    const r = settled[i];
    results[key] = r.payload;
    sections[key] = {
      cache: r.state,
      ageSeconds: r.age,
      cachedAt: r.storedAt ? new Date(r.storedAt).toISOString() : null,
      sample: !!(r.payload && r.payload.sample),
    };
    states.push(r.state);
  });
  const overall = combineStates(states);
  const body = {
    ok: true,
    endpoint: 'all',
    source: overall === 'FALLBACK' ? 'mixed' : 'upstream',
    generatedAt: new Date().toISOString(),
    cache: { overall: overall, sections: sections },
    results: results,
  };
  return jsonResponse(body, 200, {
    'X-Cache': overall,
    'X-Data-Sample': overall === 'FALLBACK' ? 'true' : (states.indexOf('FALLBACK') !== -1 ? 'partial' : 'false'),
    'Cache-Control': 'no-store',
  }, request, env);
}

/* -------------------------------------------------------------------------- */
/* Worker entry point                                                         */
/* -------------------------------------------------------------------------- */

export default {
  async fetch(request, env, ctx) {
    const bindings = env || {};
    try {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: baseHeaders(request, bindings) });
      }

      let baseUrl;
      try {
        baseUrl = new URL(request.url);
      } catch (e) {
        return jsonResponse({ ok: false, error: 'bad_request' }, 400, {}, request, bindings);
      }

      let pathname = baseUrl.pathname.replace(/\/+$/, '');
      if (pathname === '') pathname = '/';

      if (request.method !== 'GET' && request.method !== 'HEAD') {
        return jsonResponse(
          { ok: false, error: 'method_not_allowed', message: 'Only GET (and OPTIONS for CORS) are supported.' },
          405,
          { 'Allow': 'GET, HEAD, OPTIONS' },
          request, bindings
        );
      }

      if (pathname === '/api/health') {
        return handleHealth(request, bindings);
      }

      const key = pathname.indexOf('/api/') === 0 ? pathname.slice('/api/'.length) : '';
      if (key === 'all') {
        return await handleAll(request, baseUrl, bindings, ctx);
      }
      if (key && Object.prototype.hasOwnProperty.call(SOURCES, key)) {
        const result = await getEndpoint(key, baseUrl, bindings, ctx);
        return jsonResponse(result.payload, result.status, result.headers, request, bindings);
      }

      return jsonResponse({
        ok: false,
        error: 'not_found',
        message: 'Unknown endpoint: ' + pathname,
        endpoints: ROUTES,
      }, 404, {}, request, bindings);
    } catch (err) {
      const message = err && err.message ? String(err.message).slice(0, 200) : 'Unexpected error';
      return jsonResponse({ ok: false, error: 'internal_error', message: message }, 500, {}, request, bindings);
    }
  },
};

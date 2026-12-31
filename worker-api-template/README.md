# mehdi-apps live-data caching API — Cloudflare Worker template

A small, **zero-dependency Cloudflare Worker (ES module)** that sits between the offline
`mehdi-apps` PWAs and live data sources (currency & gold rates, football fixtures, Iranian
internet data packages). It caches upstream responses at the edge and always answers with a
well-formed JSON envelope — even when the upstream is down or not configured yet (it then
returns bundled **sample** data, clearly marked `"sample": true`, never pretending to be live).

```
┌──────────────┐   GET /api/rates   ┌────────────────────┐   fetch (8s timeout)   ┌──────────────┐
│ mehdi-apps   │ ─────────────────▶ │  Cloudflare Worker │ ─────────────────────▶ │  Upstream    │
│ PWA (offline)│ ◀───────────────── │  cache + fallback  │ ◀───────────────────── │  JSON API    │
└──────────────┘  X-Cache: HIT/…    └────────────────────┘                        └──────────────┘
      │ localStorage last-known-good (client-fallback.js)
      ▼ when offline
```

## Folder layout

```
cloudflare-worker-api/
├── wrangler.toml                        # Worker config: vars, optional KV binding
├── src/
│   └── index.js                         # The Worker (routes, cache policy, CORS, fallback)
├── client-fallback.js                   # Drop-in browser helper for mini-apps (localStorage offline fallback)
├── data/
│   ├── fallback-rates.json              # SAMPLE payload (marked sample: true) — matches Worker response schema
│   ├── fallback-football.json           # SAMPLE payload
│   └── fallback-internet-packages.json  # SAMPLE payload
└── README.md
```

## Quick start

```bash
# 1. Install Wrangler (or just use `npx wrangler …`)
npm install -g wrangler

# 2. Log in to your Cloudflare account
wrangler login

# 3. (optional) preview locally on http://localhost:8787
wrangler dev

# 4. deploy
wrangler deploy
```

After deploying, the Worker is reachable at
`https://<name>.<your-subdomain>.workers.dev` (the template uses `name = "mehdi-apps-data-api"`).

```bash
curl -s https://mehdi-apps-data-api.<your-subdomain>.workers.dev/api/health | jq
curl -si https://mehdi-apps-data-api.<your-subdomain>.workers.dev/api/rates | head -20
```

## Routes

| Route | Method | Description |
|---|---|---|
| `/api/health` | GET | Service status: version, time, configured upstreams, TTLs, KV/Cache API availability. `Cache-Control: no-store`. |
| `/api/rates` | GET | Currency & gold rates. |
| `/api/football` | GET | Football fixtures / matches. |
| `/api/internet-packages` | GET | Mobile / TD-LTE / ADSL data packages. |
| `/api/all` | GET | Combined summary of the three data routes (each section carries its own cache state). |

Unknown paths return `404` with the list of valid endpoints; non-`GET` methods return `405`;
`OPTIONS` returns `204` with CORS headers.

### Response envelope (identical for every data route)

```json
{
  "ok": true,
  "endpoint": "rates",
  "source": "upstream",
  "sample": false,
  "fetchedAt": "2026-01-01T12:00:00.000Z",
  "data": { "...": "whatever the upstream returned (or the sample data)" }
}
```

* `source` is `"upstream"` for live data and `"sample-fallback"` for the bundled sample JSON.
* `sample: true` **always** means "this is not live data". The bundled `data/fallback-*.json`
  files use exactly this envelope so the schema is the same whether live or fallback.

`/api/all` returns:

```json
{
  "ok": true,
  "endpoint": "all",
  "source": "mixed",
  "generatedAt": "2026-01-01T12:00:05.000Z",
  "cache": {
    "overall": "HIT",
    "sections": {
      "rates": { "cache": "HIT", "ageSeconds": 42, "cachedAt": "…", "sample": false },
      "football": { "cache": "MISS", "ageSeconds": 0, "cachedAt": "…", "sample": false },
      "internet-packages": { "cache": "FALLBACK", "ageSeconds": null, "cachedAt": null, "sample": true }
    }
  },
  "results": { "rates": { …envelope… }, "football": { …envelope… }, "internet-packages": { …envelope… } }
}
```

## Caching behaviour (`X-Cache` header)

Every data response carries `X-Cache`, plus `X-Cache-Layer` (`kv` | `cache-api` | `fresh` |
`fallback`), `X-Cache-TTL`, `X-Cache-Stale-Window`, `X-Cached-At`, `X-Cache-Age`,
`X-Data-Sample` and, when relevant, `X-Fallback-Reason`.

| `X-Cache` | When | Body | Browser caching |
|---|---|---|---|
| `HIT` | Cached copy is younger than `TTL_*` | Cached live payload | `max-age=<remaining TTL>` |
| `MISS` | No usable cached copy; upstream fetched successfully | Fresh live payload | `max-age=<TTL_*>` |
| `STALE` | Cached copy is between `TTL_*` and `TTL_* + STALE_*` (served immediately, refreshed in the background via `ctx.waitUntil` — stale-while-revalidate), **or** upstream failed and an expired live copy exists | Last-known-good live payload | `max-age=30` |
| `FALLBACK` | Upstream failed **and** nothing is cached, or the upstream URL is not configured | Bundled **sample** JSON (`sample: true`) | `no-store` |

Cache storage:

1. **KV (optional, durable, cross-colo)** — used when a KV namespace is bound as `CACHE_KV`.
   Keys look like `api:cache:v1:rates`, with `expirationTtl = TTL + STALE`.
2. **Cloudflare Cache API (`caches.default`)** — always available, per data-centre. Used as a
   second layer and as the sole layer when KV is not bound.

Concurrent refreshes for the same endpoint share a single in-flight upstream request, so a
burst of clients does not stampede the upstream.

## Configuration

All settings live in `wrangler.toml` under `[vars]`; secrets should be set with
`wrangler secret put <NAME>`.

| Variable | Default | Purpose |
|---|---|---|
| `CORS_ALLOWED_ORIGINS` | `*` (template sets `https://m38d1.github.io, http://localhost:8000, http://127.0.0.1:8000`) | Comma-separated list of allowed browser origins, or `*`. When a list is used, the request's `Origin` is echoed if allowed, otherwise the first entry is returned (the browser blocks the mismatch) and `Vary: Origin` is added. |
| `UPSTREAM_RATES_URL` | empty | HTTPS JSON endpoint for currency/gold rates. Empty ⇒ `/api/rates` serves the sample fallback (`X-Cache: FALLBACK`). |
| `UPSTREAM_FOOTBALL_URL` | empty | HTTPS JSON endpoint for football fixtures. |
| `UPSTREAM_PACKAGES_URL` | empty | HTTPS JSON endpoint for internet packages. |
| `RATES_AUTH_TOKEN` / `FOOTBALL_AUTH_TOKEN` / `PACKAGES_AUTH_TOKEN` | unset | Optional upstream credential, sent with the matching request header. **Set as secrets, not in `wrangler.toml`.** |
| `RATES_AUTH_HEADER` / `FOOTBALL_AUTH_HEADER` / `PACKAGES_AUTH_HEADER` | `Authorization` | Header used to send the token (e.g. set to `X-API-Key` for key-based APIs). |
| `TTL_RATES` | `300` | Fresh-for seconds for `/api/rates`. |
| `TTL_FOOTBALL` | `600` | Fresh-for seconds for `/api/football`. |
| `TTL_PACKAGES` | `3600` | Fresh-for seconds for `/api/internet-packages`. |
| `STALE_RATES` | `86400` | Extra seconds a stale rates payload may still be served while revalidating. |
| `STALE_FOOTBALL` | `86400` | Same, football. |
| `STALE_PACKAGES` | `604800` | Same, internet packages. |

### Connecting real upstreams

1. Put the upstream JSON URLs in `wrangler.toml` → `[vars]`.
2. If the upstream needs a key: `wrangler secret put RATES_AUTH_TOKEN` (and set
   `RATES_AUTH_HEADER = "X-API-Key"` if it is not an `Authorization` header).
3. The Worker wraps whatever JSON the upstream returns into the common envelope's `data`
   field. If you want to normalise/validate the upstream shape, edit `fetchUpstream()` in
   `src/index.js`.
4. Deploy again (`wrangler deploy`) and check `GET /api/health` → `upstreamConfigured`.

### Optional KV cache (durable across edge locations)

```bash
wrangler kv namespace create MEHDI_APPS_CACHE
# paste the printed id into wrangler.toml and uncomment:
# [[kv_namespaces]]
# binding = "CACHE_KV"
# id = "…"
```

Without a KV binding the Worker still caches through the Cache API (per data centre).

### Custom domain

Uncomment the `routes = [...]` block in `wrangler.toml` and set your domain, then update the
`apiBase` in the mini-app helper.

## Using it from the mini-apps (offline-friendly client helper)

Copy `client-fallback.js` next to the mini-app page (or inline it) and call it like this:

```html
<script src="client-fallback.js"></script>
<script>
  var live = LiveDataFallback.create({
    apiBase: 'https://mehdi-apps-data-api.<your-subdomain>.workers.dev',
    appId: 'currency-gold',     // localStorage namespace
    maxAgeMs: 10 * 60 * 1000    // reuse a fresh local copy without hitting the network (optional)
  });

  live.get('rates').then(function (res) {
    if (!res.ok) { renderEmptyState(); return; }        // offline and nothing saved yet
    if (res.sample) showBadge('نمونه — داده زنده نیست'); // sample/fallback data: label it clearly
    render(res.data, res.savedAt, res.source);
  });
</script>
```

What the helper does:

* Fetches `<apiBase>/api/<endpoint>` (`rates`, `football`, `internet-packages`, `all`, `health`).
* Saves every **live** response in `localStorage` under `mehdi-apps:live:v1:<appId>:<endpoint>`.
* **Never** saves sample/fallback responses (`X-Cache: FALLBACK` or `payload.sample === true`)
  as if they were live data.
* If the network fails or the browser is offline, returns the last saved live payload with
  `source: "local-cache"`, `stale: true` and its `savedAt` / `ageSeconds`.
* If nothing is saved either, returns an optional app-bundled fallback passed as
  `create({ fallback: { rates: {…} } })` with `source: "local-fallback"`, `sample: true` —
  or `{ ok: false }`.
* Result shape: `{ ok, endpoint, data, payload, source, sample, stale, cacheHeader, savedAt, ageSeconds }`.

The mini-app Service Workers only cache same-origin requests, so cross-origin API calls are
left to the network; `client-fallback.js` is what makes those calls survive going offline.

## Security & CORS notes

* **CORS**: the Worker answers `OPTIONS` preflights and sends `Access-Control-Allow-Origin`
  on every response. The template restricts origins to `https://m38d1.github.io` and local dev
  ports; tighten `CORS_ALLOWED_ORIGINS` to the exact pages that should call the API.
* **Secrets**: keep upstream tokens in `wrangler secret put …` (encrypted Worker secrets) —
  never in `wrangler.toml`, never in the client helper, never in the PWA pages.
* **No user-controlled upstream URLs**: upstream addresses come only from Worker env vars and
  are validated to be `http(s)`, so the routes cannot be used as an open proxy / SSRF vector.
* **Timeouts**: upstream requests abort after 8 seconds (`UPSTREAM_TIMEOUT_MS` in
  `src/index.js`) so a slow upstream never hangs a client.
* **No response echoing of upstream errors**: clients only get a short `X-Fallback-Reason`
  code (`UPSTREAM_NOT_CONFIGURED`, `UPSTREAM_HTTP_ERROR`, `UPSTREAM_BAD_JSON`,
  `UPSTREAM_URL_INVALID`, `UPSTREAM_ERROR`), never the upstream body or headers.
* **Abuse**: this Worker is read-only and cheap, but for public traffic add a Cloudflare Rate
  Limiting rule on `/api/*` in the dashboard if needed. Requests are only `GET`/`HEAD`/`OPTIONS`.
* **Fallback honesty**: sample JSON is always marked `"sample": true`,
  `"source": "sample-fallback"`, carries a `notice` field and `Cache-Control: no-store`.
* **Privacy**: the Worker stores no user data — only upstream payloads in KV/Cache API.

## Caveats

* The bundled `data/fallback-*.json` values are **illustrative samples**, not real prices or
  fixtures.
* Upstream URL placeholders are empty by design — until you set them the API answers with
  sample fallback (`X-Cache: FALLBACK`) so the mini-apps can still be wired end-to-end.
* Value shapes inside `data` are whatever the upstream returns; adjust the sample files (and
  your UI) to match the real source once chosen.

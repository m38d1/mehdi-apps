/* ==========================================================================
   mehdi-sync.js — همگام‌سازی اختیاری بدون سرور (WebDAV شخصی + فایل دستی)
   --------------------------------------------------------------------------
   • کاملاً opt-in و به‌صورت پیش‌فرض خاموش (enabled: false). هیچ درخواست شبکه‌ای
     تا وقتی کاربر خودش آدرس/نام کاربری/رمز WebDAV خود را وارد نکند ارسال نمی‌شود.
   • هیچ اعتبارنامه/کلید/توکنی در کد یا APK ذخیره نشده است.
   • WebDAV: یک snapshot واحد JSON با GET/PUT و کنترل تعارض مبتنی بر ETag و
     updatedAt (سازگار با Nextcloud، ownCloud یا هر WebDAV شخصی).
   • خروجی/ورودی فایل دستی برای Google Drive appDataFolder یا «اشتراک فایل»
     (بدون OAuth و بدون سرور واسط) — راهنما: store-kit/SYNC_GUIDE_FA.md
   • بدون وابستگی خارجی؛ فقط fetch و MehdiStore (اختیاری).

   نمونهٔ استفاده:
     const sync = MehdiSync.createClient({
       enabled: false, // پیش‌فرض؛ کاربر بعداً configure می‌کند
       endpoint: '',   // مثل https://cloud.example.com/remote.php/dav/files/USER/
       username: '', password: '',
       remotePath: 'mehdi-apps/expense-ledger-fa/snapshot.json',
       store: MehdiStore,
       policy: 'manual' // 'manual' | 'newer-wins' | 'local-wins' | 'remote-wins'
     });
     const res = await sync.sync(); // {status:'disabled'|'noop'|'pushed'|'pulled'|'conflict'|'error', ...}
   ========================================================================== */
(function (global) {
  'use strict';

  var VERSION = '1.0.0';
  var FORMAT_SYNC = 'mehdi-sync/v1';
  var STATE_KEY = 'sync:state';

  // ------------------------------------------------------------------------
  // توابع خالص (قابل تست بدون شبکه)
  // ------------------------------------------------------------------------
  function canonicalize(value) {
    if (value === null || typeof value !== 'object') return JSON.stringify(value);
    if (Array.isArray(value)) return '[' + value.map(canonicalize).join(',') + ']';
    var keys = Object.keys(value).sort();
    return '{' + keys.map(function (k) { return JSON.stringify(k) + ':' + canonicalize(value[k]); }).join(',') + '}';
  }

  /** حذف فیلدهای فرّار و کلیدهای داخلی sync از payload قبل از مقایسه/ارسال */
  function sanitizePayload(payload) {
    if (!payload || typeof payload !== 'object') return payload;
    var out = {};
    Object.keys(payload).forEach(function (k) { out[k] = payload[k]; });
    delete out.exportedAt;
    if (out.kv && typeof out.kv === 'object') {
      var kv = {};
      Object.keys(out.kv).forEach(function (k) {
        if (k.indexOf('sync:') === 0) return;
        kv[k] = out.kv[k];
      });
      out.kv = kv;
    }
    return out;
  }

  /** هش پایدار FNV-1a 32-bit (hex) برای تشخیص تغییر payload */
  function hashString(str) {
    var h = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
    }
    return ('00000000' + h.toString(16)).slice(-8);
  }

  function hashPayload(payload) {
    return hashString(canonicalize(sanitizePayload(payload)));
  }

  function isValidSnapshot(s) {
    return !!(s && typeof s === 'object' && s.format === FORMAT_SYNC && typeof s.updatedAt === 'string' && s.payload && typeof s.payload === 'object');
  }

  function payloadEqual(a, b) {
    var ca = canonicalize(sanitizePayload(a && a.payload !== undefined ? a.payload : a));
    var cb = canonicalize(sanitizePayload(b && b.payload !== undefined ? b.payload : b));
    return ca === cb;
  }

  function normalizePolicy(p) {
    return ['manual', 'newer-wins', 'local-wins', 'remote-wins'].indexOf(p) >= 0 ? p : 'manual';
  }

  /**
   * تصمیم همگام‌سازی خالص (pure) — بدون I/O.
   * ورودی:
   *   local: { format, updatedAt, rev, payload } یا null
   *   remote: همان یا null
   *   remoteEtag: رشته یا null
   *   state: { baseEtag, baseUpdatedAt, lastPayloadHash, localRev, localUpdatedAt } یا null
   *   policy: 'manual' | 'newer-wins' | 'local-wins' | 'remote-wins'
   * خروجی: { action: 'noop'|'push'|'pull'|'conflict', reason, ... }
   */
  function decideSync(input) {
    input = input || {};
    var local = input.local || null;
    var remote = input.remote || null;
    var remoteEtag = input.remoteEtag || null;
    var state = input.state || {};
    var policy = normalizePolicy(input.policy);

    if (!local && !remote) return { action: 'noop', reason: 'both-empty' };
    if (!remote) return { action: 'push', reason: 'remote-missing', ifNoneMatch: true };
    if (!local) return { action: 'pull', reason: 'local-missing' };

    if (payloadEqual(local, remote)) {
      return { action: 'noop', reason: 'payload-identical', adoptRemote: true };
    }

    var baseUpdatedAt = state.baseUpdatedAt || null;
    var baseEtag = state.baseEtag || null;
    var hasBase = !!(baseUpdatedAt || baseEtag);

    var localChanged = hasBase
      ? ((state.localRev != null && local.rev != null) ? local.rev !== state.localRev : local.updatedAt !== baseUpdatedAt)
      : true;
    var remoteChanged = hasBase
      ? (baseEtag ? remoteEtag !== baseEtag : remote.updatedAt !== baseUpdatedAt)
      : true;

    // اگر state داریم ولی payload محلی از آخرین همگام‌سازی تغییر نکرده،
    // فارغ از برچسب زمانی، محلی «تغییرنکرده» است.
    if (hasBase && state.lastPayloadHash) {
      var localHash = hashPayload(local.payload);
      localChanged = localHash !== state.lastPayloadHash;
    }

    if (!localChanged && !remoteChanged) {
      // محتوای محلی و راه دور فرق دارد ولی هیچ‌کدام نسبت به base تغییر نکرده‌اند (نادر)
      return resolveConflict('no-base', local, remote, policy);
    }
    if (!localChanged && remoteChanged) {
      return { action: 'pull', reason: 'remote-changed', remoteEtag: remoteEtag };
    }
    if (localChanged && !remoteChanged) {
      return { action: 'push', reason: 'local-changed', ifMatch: remoteEtag };
    }
    // هر دو تغییر کرده‌اند
    return resolveConflict(hasBase ? 'both-changed' : 'no-base', local, remote, policy, remoteEtag);
  }

  function resolveConflict(reason, local, remote, policy, remoteEtag) {
    var localTime = Date.parse(local.updatedAt) || 0;
    var remoteTime = Date.parse(remote.updatedAt) || 0;
    var localNewer = localTime > remoteTime;
    var remoteNewer = remoteTime > localTime;
    var info = {
      reason: reason,
      localUpdatedAt: local.updatedAt,
      remoteUpdatedAt: remote.updatedAt,
      localNewer: localNewer,
      remoteNewer: remoteNewer,
      tie: localTime === remoteTime
    };
    if (policy === 'local-wins') return Object.assign({ action: 'push', reason: reason + ':local-wins', ifMatch: remoteEtag || undefined, forced: true }, info);
    if (policy === 'remote-wins') return Object.assign({ action: 'pull', reason: reason + ':remote-wins', remoteEtag: remoteEtag || undefined, forced: true }, info);
    if (policy === 'newer-wins') {
      if (remoteNewer) return Object.assign({ action: 'pull', reason: reason + ':newer-wins-remote', remoteEtag: remoteEtag || undefined }, info);
      if (localNewer) return Object.assign({ action: 'push', reason: reason + ':newer-wins-local', ifMatch: remoteEtag || undefined }, info);
    }
    return Object.assign({ action: 'conflict', conflict: true }, info);
  }

  // ------------------------------------------------------------------------
  // ابزار پایه
  // ------------------------------------------------------------------------
  function utf8ToBase64(str) {
    try {
      if (typeof Buffer !== 'undefined') return Buffer.from(str, 'utf8').toString('base64');
    } catch (e) {}
    try { return global.btoa(unescape(encodeURIComponent(str))); } catch (e) { return ''; }
  }

  function encodePath(path) {
    return String(path || '').split('/').filter(function (s) { return s.length > 0; }).map(encodeURIComponent).join('/');
  }

  function buildUrl(endpoint, remotePath) {
    var base = String(endpoint || '').trim();
    if (!base) return '';
    if (base.indexOf('http://') !== 0 && base.indexOf('https://') !== 0) throw new Error('آدرس WebDAV باید با https:// (یا http://) شروع شود.');
    var hasPathPlaceholder = /\{path\}/.test(base);
    if (hasPathPlaceholder) return base.replace('{path}', encodePath(remotePath));
    if (/\.json(\?|$)/i.test(base)) return base; // آدرس مستقیم فایل snapshot
    return base.replace(/\/+$/, '') + '/' + encodePath(remotePath);
  }

  function stripEtag(etag) {
    if (!etag) return null;
    var s = String(etag).trim();
    if (s.indexOf('W/') === 0) s = s.slice(2).trim();
    return s.replace(/^"|"$/g, '') || null;
  }

  function normalizeEtag(etag) {
    // برای مقایسهٔ دقیق: مقدار کامل هدر (با نقل‌قول) را نگه می‌داریم
    if (!etag) return null;
    return String(etag).trim();
  }

  function randomId() {
    try {
      if (global.crypto && typeof global.crypto.randomUUID === 'function') return global.crypto.randomUUID();
    } catch (e) {}
    return 'dev-' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  }

  // ------------------------------------------------------------------------
  // کلاینت WebDAV / فایل دستی
  // ------------------------------------------------------------------------
  function createClient(userOptions) {
    var options = Object.assign({
      enabled: false,
      endpoint: '',
      username: '',
      password: '',
      remotePath: 'mehdi-apps/snapshot.json',
      appId: (global.MEHDI_APP && global.MEHDI_APP.appId) || '',
      slug: (global.MEHDI_APP && global.MEHDI_APP.slug) || '',
      policy: 'manual',
      store: null,
      fetchImpl: null,
      timeoutMs: 15000,
      now: function () { return new Date().toISOString(); },
      deviceId: null,
      debug: false
    }, userOptions || {});

    var memoryState = null;
    var lastDecision = null;

    function getFetch() {
      if (options.fetchImpl) return options.fetchImpl;
      if (typeof global.fetch === 'function') return global.fetch.bind(global);
      throw new Error('fetch در دسترس نیست.');
    }

    function storeObj() { return options.store || global.MehdiStore || null; }

    function log() {
      if (options.debug && typeof console !== 'undefined') {
        try { console.log.apply(console, ['[MehdiSync]'].concat(Array.prototype.slice.call(arguments))); } catch (e) {}
      }
    }

    function loadState() {
      var st = storeObj();
      if (st && typeof st.get === 'function') {
        return Promise.resolve(st.get(STATE_KEY, null)).then(function (s) { return s || {}; }).catch(function () { return memoryState || {}; });
      }
      return Promise.resolve(memoryState || {});
    }

    function saveState(state) {
      memoryState = state;
      var st = storeObj();
      if (st && typeof st.set === 'function') return Promise.resolve(st.set(STATE_KEY, state)).catch(function () {});
      return Promise.resolve();
    }

    function readLocalPayload() {
      var st = storeObj();
      if (st && typeof st.exportSnapshot === 'function') return Promise.resolve(st.exportSnapshot());
      return Promise.resolve(null);
    }

    function applyRemotePayload(payload) {
      var st = storeObj();
      if (st && typeof st.importSnapshot === 'function') {
        return Promise.resolve(st.importSnapshot(payload, { mode: 'replace' })).then(function () { return true; });
      }
      if (typeof options.applyRemoteSnapshot === 'function') {
        return Promise.resolve(options.applyRemoteSnapshot(payload)).then(function () { return true; });
      }
      throw new Error('گیرندهٔ داده (store یا applyRemoteSnapshot) تعریف نشده است.');
    }

    function baseSnapshot() {
      return {
        format: FORMAT_SYNC,
        version: VERSION,
        appId: options.appId || null,
        slug: options.slug || null,
        deviceId: getDeviceId(),
        updatedAt: options.now(),
        payload: null
      };
    }

    function getDeviceId() {
      if (options.deviceId) return options.deviceId;
      options.deviceId = randomId();
      return options.deviceId;
    }

    /** خواندن snapshot راه دور: {snapshot|null, etag|null, status} */
    function fetchRemote(url, headers) {
      var fetchFn = getFetch();
      return fetchFn(url, { method: 'GET', headers: Object.assign({ 'Accept': 'application/json' }, headers) })
        .then(function (res) {
          if (res.status === 404) return { snapshot: null, etag: null, status: 404 };
          if (res.status === 401 || res.status === 403) throw new Error('احراز هویت WebDAV ناموفق بود (' + res.status + ').');
          if (!res.ok) throw new Error('GET راه دور ناموفق بود: HTTP ' + res.status);
          var etag = normalizeEtag(res.headers && res.headers.get ? res.headers.get('ETag') : null);
          return res.text().then(function (text) {
            var snap = null;
            try { snap = JSON.parse(text); } catch (e) { throw new Error('فایل راه دور JSON معتبر نیست.'); }
            if (!isValidSnapshot(snap)) throw new Error('ساختار snapshot راه دور معتبر نیست.');
            return { snapshot: snap, etag: etag, status: res.status };
          });
        });
    }

    function putRemote(url, snapshot, headers, precondition) {
      var fetchFn = getFetch();
      var h = Object.assign({
        'Content-Type': 'application/json; charset=utf-8',
        'Accept': 'application/json'
      }, headers || {});
      if (precondition && precondition.ifMatch) h['If-Match'] = precondition.ifMatch;
      else if (precondition && precondition.ifNoneMatch) h['If-None-Match'] = '*';
      var body = JSON.stringify(snapshot);
      return fetchFn(url, { method: 'PUT', headers: h, body: body }).then(function (res) {
        if (res.status === 412 || res.status === 409) return { ok: false, preconditionFailed: true, status: res.status, etag: null };
        if (res.status === 401 || res.status === 403) throw new Error('احراز هویت WebDAV ناموفق بود (' + res.status + ').');
        if (!res.ok && res.status !== 201 && res.status !== 204 && res.status !== 200) throw new Error('PUT راه دور ناموفق بود: HTTP ' + res.status);
        var etag = normalizeEtag(res.headers && res.headers.get ? res.headers.get('ETag') : null);
        return { ok: true, preconditionFailed: false, status: res.status, etag: etag };
      });
    }

    function buildAuthHeaders() {
      var headers = {};
      if (options.username || options.password) {
        headers['Authorization'] = 'Basic ' + utf8ToBase64((options.username || '') + ':' + (options.password || ''));
      }
      return headers;
    }

    function isConfigured() {
      return !!(options.enabled && options.endpoint && (options.username || options.password) && (options.remotePath || /\{path\}|\.json/i.test(options.endpoint)));
    }

    function createLocalSnapshot(payload, prevState) {
      var snap = baseSnapshot();
      snap.payload = sanitizePayload(payload);
      var hash = hashPayload(payload);
      var changed = !prevState || hash !== prevState.lastPayloadHash;
      if (changed) {
        snap.updatedAt = options.now();
        snap.rev = (prevState && prevState.localRev ? prevState.localRev : 0) + 1;
        snap._changed = true;
      } else {
        snap.updatedAt = prevState.localUpdatedAt || prevState.baseUpdatedAt || snap.updatedAt;
        snap.rev = prevState.localRev || 1;
        snap._changed = false;
      }
      return snap;
    }

    function stripInternal(snap) {
      var out = Object.assign({}, snap);
      delete out._changed;
      return out;
    }

    function applyPullState(remote, remoteEtag, prevState) {
      var hash = hashPayload(remote.payload);
      return {
        baseEtag: remoteEtag || null,
        baseUpdatedAt: remote.updatedAt || null,
        lastPayloadHash: hash,
        localRev: prevState && prevState.localRev ? prevState.localRev : 1,
        localUpdatedAt: remote.updatedAt || options.now(),
        lastSyncAt: options.now(),
        deviceId: getDeviceId(),
        remoteUpdatedAt: remote.updatedAt || null
      };
    }

    function applyPushState(localSnap, newEtag, prevState, hash) {
      return {
        baseEtag: newEtag || null,
        baseUpdatedAt: localSnap.updatedAt,
        lastPayloadHash: hash || hashPayload(localSnap.payload),
        localRev: localSnap.rev || ((prevState && prevState.localRev) || 0) + 1,
        localUpdatedAt: localSnap.updatedAt,
        lastSyncAt: options.now(),
        deviceId: getDeviceId(),
        remoteUpdatedAt: localSnap.updatedAt
      };
    }

    /**
     * همگام‌سازی کامل. هرگز throw نمی‌کند؛ همیشه {status, ...} برمی‌گرداند.
     * status: 'disabled' | 'not-configured' | 'noop' | 'pushed' | 'pulled' | 'conflict' | 'error'
     */
    function sync() {
      if (!options.enabled) return Promise.resolve({ status: 'disabled', reason: 'opt-in-disabled-by-default' });
      if (!isConfigured()) return Promise.resolve({ status: 'not-configured', reason: 'endpoint/username/password لازم است' });
      var url;
      try { url = buildUrl(options.endpoint, options.remotePath); } catch (e) { return Promise.resolve({ status: 'error', error: e.message }); }
      var auth = buildAuthHeaders();
      var prevState, localSnap, localHash, remoteInfo;

      return loadState().then(function (st) {
        prevState = st || {};
        return readLocalPayload();
      }).then(function (payload) {
        if (!payload || payload.format !== 'mehdi-store/v1') throw new Error('دادهٔ محلی برای همگام‌سازی در دسترس نیست (MehdiStore لازم است).');
        localHash = hashPayload(payload);
        localSnap = createLocalSnapshot(payload, prevState);
        return fetchRemote(url, auth);
      }).then(function (ri) {
        remoteInfo = ri;
        var decision = decideSync({
          local: localSnap,
          remote: ri.snapshot,
          remoteEtag: ri.etag,
          state: prevState,
          policy: options.policy
        });
        lastDecision = decision;
        log('decision', decision);
        if (decision.action === 'noop') {
          var st = prevState;
          if (ri.snapshot) st = applyPullState(ri.snapshot, ri.etag, prevState);
          else st = applyPushState(localSnap, null, prevState, localHash);
          return saveState(st).then(function () { return { status: 'noop', reason: decision.reason, updatedAt: ri.snapshot ? ri.snapshot.updatedAt : localSnap.updatedAt }; });
        }
        if (decision.action === 'pull') {
          return applyRemotePayload(ri.snapshot.payload).then(function () {
            return saveState(applyPullState(ri.snapshot, ri.etag, prevState));
          }).then(function () { return { status: 'pulled', updatedAt: ri.snapshot.updatedAt, etag: ri.etag }; });
        }
        if (decision.action === 'push') {
          var snapToPush = stripInternal(localSnap);
          var precondition = decision.ifMatch ? { ifMatch: decision.ifMatch } : (ri.snapshot ? { ifMatch: ri.etag } : { ifNoneMatch: true });
          return putRemote(url, snapToPush, auth, precondition).then(function (pr) {
            if (pr.preconditionFailed) {
              return { status: 'conflict', reason: 'precondition-failed', localUpdatedAt: localSnap.updatedAt, remoteUpdatedAt: ri.snapshot ? ri.snapshot.updatedAt : null };
            }
            return saveState(applyPushState(localSnap, pr.etag || ri.etag || null, prevState, localHash)).then(function () {
              return { status: 'pushed', updatedAt: localSnap.updatedAt, etag: pr.etag || null };
            });
          });
        }
        // conflict
        return {
          status: 'conflict',
          reason: decision.reason || 'both-changed',
          localUpdatedAt: localSnap.updatedAt,
          remoteUpdatedAt: ri.snapshot ? ri.snapshot.updatedAt : null,
          localNewer: !!decision.localNewer,
          remoteNewer: !!decision.remoteNewer,
          tie: !!decision.tie
        };
      }).catch(function (err) {
        return { status: 'error', error: (err && err.message) || String(err) };
      });
    }

    /** حل دستی تعارض: 'keep-local' (ارسال نسخهٔ محلی) یا 'keep-remote' (جایگزینی با راه دور) */
    function resolveConflict(choice) {
      if (!options.enabled || !isConfigured()) return Promise.resolve({ status: 'not-configured' });
      var url;
      try { url = buildUrl(options.endpoint, options.remotePath); } catch (e) { return Promise.resolve({ status: 'error', error: e.message }); }
      var auth = buildAuthHeaders();
      return Promise.all([loadState(), readLocalPayload()]).then(function (r) {
        var prevState = r[0] || {}, payload = r[1];
        return fetchRemote(url, auth).then(function (ri) {
          if (choice === 'keep-remote') {
            if (!ri.snapshot) return { status: 'error', error: 'نسخهٔ راه دور وجود ندارد.' };
            return applyRemotePayload(ri.snapshot.payload).then(function () {
              return saveState(applyPullState(ri.snapshot, ri.etag, prevState));
            }).then(function () { return { status: 'pulled', resolved: 'keep-remote', updatedAt: ri.snapshot.updatedAt }; });
          }
          // keep-local: با If-Match روی نسخهٔ فعلی راه دور (یا If-None-Match اگر خالی بود)
          var localSnap = createLocalSnapshot(payload, prevState);
          localSnap.updatedAt = options.now();
          localSnap.rev = (prevState.localRev || 0) + 1;
          var precondition = ri.snapshot ? { ifMatch: ri.etag } : { ifNoneMatch: true };
          return putRemote(url, stripInternal(localSnap), auth, precondition).then(function (pr) {
            if (pr.preconditionFailed) return { status: 'conflict', reason: 'precondition-failed' };
            return saveState(applyPushState(localSnap, pr.etag || ri.etag || null, prevState)).then(function () {
              return { status: 'pushed', resolved: 'keep-local', updatedAt: localSnap.updatedAt };
            });
          });
        });
      }).catch(function (err) { return { status: 'error', error: (err && err.message) || String(err) }; });
    }

    // ----------------------------------------------------------------------
    // فایل دستی: Google Drive appDataFolder / اشتراک‌گذاری فایل (بدون OAuth)
    // ----------------------------------------------------------------------
    /** خروجی متنی snapshot محلی برای ذخیره در هر جایی (فایل اشتراکی، Drive و…) */
    function exportSnapshotText() {
      return readLocalPayload().then(function (payload) {
        if (!payload) throw new Error('دادهٔ محلی در دسترس نیست.');
        return loadState().then(function (prevState) {
          var snap = createLocalSnapshot(payload, prevState || {});
          snap.deviceId = getDeviceId();
          return JSON.stringify(stripInternal(snap), null, 2);
        });
      });
    }

    /**
     * ورود snapshot از فایل دستی. اگر local تغییر کرده باشد و force نباشد، conflict برمی‌گرداند.
     * خروجی: {status:'imported'|'conflict'|'error', ...}
     */
    function importSnapshotText(text, importOptions) {
      importOptions = importOptions || {};
      var snap;
      try { snap = typeof text === 'string' ? JSON.parse(text) : text; } catch (e) { return Promise.resolve({ status: 'error', error: 'فایل JSON معتبر نیست.' }); }
      if (!isValidSnapshot(snap)) return Promise.resolve({ status: 'error', error: 'ساختار snapshot معتبر نیست.' });
      return Promise.all([loadState(), readLocalPayload()]).then(function (r) {
        var prevState = r[0] || {}, payload = r[1];
        var localSnap = payload ? createLocalSnapshot(payload, prevState) : null;
        var localChanged = localSnap ? localSnap._changed : false;
        var same = localSnap ? payloadEqual(localSnap, snap) : false;
        if (same) return { status: 'noop', reason: 'payload-identical' };
        if (localChanged && !importOptions.force) {
          return { status: 'conflict', reason: 'local-changed', localUpdatedAt: localSnap.updatedAt, remoteUpdatedAt: snap.updatedAt, remoteNewer: (Date.parse(snap.updatedAt) || 0) > (Date.parse(localSnap.updatedAt) || 0) };
        }
        return applyRemotePayload(snap.payload).then(function () {
          return saveState(applyPullState(snap, null, prevState));
        }).then(function () { return { status: 'imported', updatedAt: snap.updatedAt }; });
      }).catch(function (err) { return { status: 'error', error: (err && err.message) || String(err) }; });
    }

    function configure(next) {
      next = next || {};
      // رمز فقط در حافظهٔ همین نمونه می‌ماند و در هیچ فایلی نوشته نمی‌شود
      ['enabled', 'endpoint', 'username', 'password', 'remotePath', 'policy', 'timeoutMs'].forEach(function (k) {
        if (Object.prototype.hasOwnProperty.call(next, k)) options[k] = next[k];
      });
      if (next.policy) options.policy = normalizePolicy(next.policy);
      return api;
    }

    function disable() { options.enabled = false; return api; }

    function getStatus() {
      return {
        enabled: !!options.enabled,
        configured: isConfigured(),
        endpoint: options.endpoint || null,
        remotePath: options.remotePath || null,
        username: options.username || null,
        policy: normalizePolicy(options.policy),
        hasPassword: !!options.password,
        lastDecision: lastDecision,
        deviceId: getDeviceId()
      };
    }

    var api = {
      version: VERSION,
      sync: sync,
      resolveConflict: resolveConflict,
      exportSnapshotText: exportSnapshotText,
      importSnapshotText: importSnapshotText,
      configure: configure,
      disable: disable,
      getStatus: getStatus,
      _options: options
    };
    return api;
  }

  var MehdiSync = {
    version: VERSION,
    format: FORMAT_SYNC,
    createClient: createClient,
    core: {
      decideSync: decideSync,
      isValidSnapshot: isValidSnapshot,
      payloadEqual: payloadEqual,
      canonicalize: canonicalize,
      sanitizePayload: sanitizePayload,
      hashPayload: hashPayload,
      normalizePolicy: normalizePolicy,
      buildUrl: buildUrl,
      stripEtag: stripEtag
    }
  };

  global.MehdiSync = MehdiSync;
  if (typeof module !== 'undefined' && module.exports) module.exports = MehdiSync;
})(typeof window !== 'undefined' ? window : globalThis);

/*!
 * widget-bridge.js — پل ویجت‌های صفحهٔ خانهٔ اندروید برای مینی‌اپ‌های mehdi-apps
 * -----------------------------------------------------------------------------
 * نسخه: 1.0.0 · بدون هیچ وابستگی خارجی · سازگار با ES5 (WebView قدیمی و file://)
 *
 * کارها:
 *   ۱) MehdiWidgetBridge.push(slug, payload)
 *        آخرین snapshot را به حافظهٔ نیتیو ویجت می‌فرستد (پلاگین Capacitor به نام
 *        «MehdiWidgets» → SharedPreferences «mehdi_widgets» → کلید «snap:<slug>»)
 *        و ویجت‌های همان اپ را تازه می‌کند.
 *        در مرورگر معمولی/PWA (نبود Capacitor) هرگز خطا نمی‌دهد: فقط snapshot را در
 *        localStorage («mehdi:widget:<slug>») نگه می‌دارد و رویداد «mehdi:widget-push»
 *        را می‌فرستد و {ok:false, mode:'fallback', reason:'native-unavailable'} برمی‌گرداند.
 *   ۲) MehdiWidgetBridge.bind(slug, provider, { intervalMs })
 *        provider را دوره‌ای (پیش‌فرض هر ۱۵ ثانیه)، هنگام مخفی شدن اپ (visibilitychange)
 *        و pagehide صدا می‌زند و اگر خروجی عوض شده بود push می‌کند.
 *   ۳) MehdiWidgetBridge.onAction([slug,] handler)
 *        دکمه‌های deep-link ویجت (مثل «+ ثبت هزینه») با آدرس
 *        «<appId>://widget/<action>» اپ را باز می‌کنند؛ این‌جا رویداد
 *        «mehdi:widget-action» با detail = { slug, action } پخش می‌شود.
 *   ۴) MehdiWidgetBridge.lastSnapshot(slug) / simulateAction(action)
 *        برای دیباگ و تست در مرورگر.
 *
 * قرارداد payload هر ویجت در WIDGETS_README.md آمده است؛ این پل هیچ داده‌ای را
 * تغییر نمی‌دهد و فقط JSON را همان‌طور که می‌گیرد منتقل می‌کند.
 */
(function (global) {
  'use strict';

  if (global.MehdiWidgetBridge && global.MehdiWidgetBridge.version) return;

  var VERSION = '1.0.0';
  var STORE_PREFIX = 'mehdi:widget:';
  var EVENT_ACTION = 'mehdi:widget-action';
  var EVENT_PUSH = 'mehdi:widget-push';
  var PLUGIN_NAME = 'MehdiWidgets';

  var memory = {};      // slug -> { slug, payload, savedAt }
  var listeners = [];   // { slug: string|null, fn: function }
  var pendingActions = []; // actionهای deep-link که پیش از ثبت شنونده رسیده‌اند (cold start)
  var appWired = false;
  var pluginCache = null;

  /* ------------------------------------------------------------------ utils */
  function capacitor() {
    try {
      return (global.Capacitor && typeof global.Capacitor === 'object') ? global.Capacitor : null;
    } catch (e) { return null; }
  }

  function appMeta() {
    try { return (global.MEHDI_APP && typeof global.MEHDI_APP === 'object') ? global.MEHDI_APP : {}; }
    catch (e) { return {}; }
  }

  function isNative() {
    var c = capacitor();
    if (!c) return false;
    try {
      if (typeof c.isNativePlatform === 'function') return !!c.isNativePlatform();
      if (typeof c.getPlatform === 'function') return c.getPlatform() !== 'web';
    } catch (e) { /* ignore */ }
    return false;
  }

  function nativePlugin() {
    if (pluginCache) return pluginCache;
    var c = capacitor();
    if (!c) return null;
    try {
      if (c.Plugins && c.Plugins[PLUGIN_NAME]) { pluginCache = c.Plugins[PLUGIN_NAME]; return pluginCache; }
      if (typeof c.registerPlugin === 'function') { pluginCache = c.registerPlugin(PLUGIN_NAME); return pluginCache; }
    } catch (e) { /* ignore */ }
    return null;
  }

  function storage() {
    try { return global.localStorage || null; } catch (e) { return null; }
  }

  function clone(value) {
    try { return JSON.parse(JSON.stringify(value)); } catch (e) { return null; }
  }

  function remember(slug, payload) {
    var entry = { slug: slug, payload: clone(payload), savedAt: new Date().toISOString() };
    memory[slug] = entry;
    var ls = storage();
    if (ls) {
      try { ls.setItem(STORE_PREFIX + slug, JSON.stringify(entry)); } catch (e) { /* حافظهٔ پر */ }
    }
    return entry;
  }

  function emit(name, detail) {
    if (typeof global.dispatchEvent === 'function' && typeof global.CustomEvent === 'function') {
      try { global.dispatchEvent(new global.CustomEvent(name, { detail: detail })); } catch (e) { /* ignore */ }
    } else if (typeof global.dispatchEvent === 'function') {
      try {
        var ev = global.document.createEvent('CustomEvent');
        ev.initCustomEvent(name, false, false, detail);
        global.dispatchEvent(ev);
      } catch (e2) { /* ignore */ }
    }
  }

  /* ------------------------------------------------------------------- push */
  function push(slug, payload) {
    slug = String(slug == null ? '' : slug).trim();
    if (!slug) return Promise.resolve({ ok: false, mode: 'fallback', reason: 'missing-slug' });

    var data = (payload && typeof payload === 'object') ? clone(payload) : null;
    if (!data) return Promise.resolve({ ok: false, mode: 'fallback', reason: 'payload-not-serializable' });

    var entry = remember(slug, data);
    var plugin = isNative() ? nativePlugin() : null;
    if (plugin && typeof plugin.push === 'function') {
      try {
        return Promise.resolve(plugin.push({ slug: slug, payload: data })).then(function (res) {
          return {
            ok: true,
            mode: 'native',
            refreshed: (res && typeof res.refreshed === 'number') ? res.refreshed : 0,
            savedAt: entry.savedAt
          };
        }, function (err) {
          return { ok: false, mode: 'fallback', reason: 'native-error', error: String((err && err.message) || err) };
        });
      } catch (e) {
        return Promise.resolve({ ok: false, mode: 'fallback', reason: 'native-error', error: String((e && e.message) || e) });
      }
    }

    emit(EVENT_PUSH, entry);
    return Promise.resolve({ ok: false, mode: 'fallback', reason: 'native-unavailable', savedAt: entry.savedAt });
  }

  function lastSnapshot(slug) {
    slug = String(slug == null ? '' : slug).trim();
    if (memory[slug]) return memory[slug];
    var ls = storage();
    if (ls) {
      try {
        var raw = ls.getItem(STORE_PREFIX + slug);
        if (raw) {
          var parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') { memory[slug] = parsed; return parsed; }
        }
      } catch (e) { /* ignore */ }
    }
    return null;
  }

  /* ------------------------------------------------------------------- bind */
  function bind(slug, provider, options) {
    slug = String(slug == null ? '' : slug).trim();
    if (!slug || typeof provider !== 'function') return { flush: function () { return Promise.resolve(null); }, stop: function () {} };

    var opts = options || {};
    var intervalMs = (typeof opts.intervalMs === 'number') ? opts.intervalMs : 15000;
    var timer = null;
    var stopped = false;
    var lastJson = null;

    function fresh() {
      var out;
      try { out = provider(); } catch (e) { return null; }
      if (!out || typeof out !== 'object') return null;
      var json;
      try { json = JSON.stringify(out); } catch (e2) { return null; }
      if (json === lastJson) return null;
      lastJson = json;
      return out;
    }

    function flush(force) {
      if (stopped) return Promise.resolve(null);
      if (force) lastJson = null;
      var data = fresh();
      if (!data) return Promise.resolve(null);
      return push(slug, data);
    }

    function onVisibility() {
      var doc = global.document;
      if (doc && doc.visibilityState === 'hidden') flush(true); else flush(false);
    }

    function onPageHide() { flush(true); }

    flush(true);
    if (intervalMs > 0) timer = global.setInterval(function () { flush(false); }, intervalMs);
    if (typeof global.addEventListener === 'function') {
      global.addEventListener('visibilitychange', onVisibility);
      global.addEventListener('pagehide', onPageHide);
    }

    return {
      slug: slug,
      /** فرستادن فوری snapshot فعلی (حتی اگر با قبلی یکی باشد). */
      flush: function () { return flush(true); },
      /** فرستادن فقط اگر snapshot از آخرین ارسال تغییر کرده باشد. */
      sync: function () { return flush(false); },
      stop: function () {
        stopped = true;
        if (timer) { global.clearInterval(timer); timer = null; }
        if (typeof global.removeEventListener === 'function') {
          global.removeEventListener('visibilitychange', onVisibility);
          global.removeEventListener('pagehide', onPageHide);
        }
      }
    };
  }

  /* -------------------------------------------------------------- deep link */
  /**
   * آدرس «ir.mehdiaskari.<slug>://widget/<action>» → { slug, action }
   * اگر appId اپ در MEHDI_APP باشد، اسکیم باید با آن یکی باشد؛ در غیر این صورت null.
   */
  function parseWidgetUrl(url) {
    if (!url || typeof url !== 'string') return null;
    var m = /^([a-z][a-z0-9+.\-]*):\/\/widget\/?([^?#]*)/i.exec(url.trim());
    if (!m) return null;
    var meta = appMeta();
    var appId = String(meta.appId || '');
    if (appId && m[1].toLowerCase() !== appId.toLowerCase()) return null;
    var action = String(m[2] || '').replace(/^\/+|\/+$/g, '');
    return { slug: String(meta.slug || ''), action: action || 'open' };
  }

  function dispatchAction(detail) {
    if (!detail || !detail.action) return;
    emit(EVENT_ACTION, detail);
    if (!listeners.length) {
      // شاید اپ تازه باز شده و هنوز شنوندهٔ خود را ثبت نکرده؛ برای ثبت بعدی نگه می‌داریم.
      if (pendingActions.length < 8) pendingActions.push(detail);
      return;
    }
    deliver(detail);
  }

  function deliver(detail) {
    for (var i = 0; i < listeners.length; i++) {
      var entry = listeners[i];
      if (!entry) continue;
      if (entry.slug && detail.slug && entry.slug !== detail.slug) continue;
      try { entry.fn(detail); } catch (e) { /* هر شنونده مستقل است */ }
    }
  }

  function wireAppLinks() {
    if (appWired) return;
    var c = capacitor();
    var App = c && c.Plugins ? c.Plugins.App : null;
    if (!App) return;
    appWired = true;
    try {
      if (typeof App.addListener === 'function') {
        App.addListener('appUrlOpen', function (ev) {
          var hit = parseWidgetUrl(ev && ev.url);
          if (hit) dispatchAction(hit);
        });
      }
      if (typeof App.getLaunchUrl === 'function') {
        Promise.resolve(App.getLaunchUrl()).then(function (res) {
          var hit = parseWidgetUrl(res && res.url);
          if (hit) dispatchAction(hit);
        }, function () { /* اپ از لانچر معمولی باز شده */ });
      }
    } catch (e) { appWired = false; }
  }

  /**
   * onAction(handler) یا onAction(slug, handler)
   * handler با { slug, action } صدا زده می‌شود؛ خروجی: تابع لغو اشتراک.
   */
  function onAction(slugOrHandler, maybeHandler) {
    var slug = null;
    var handler = slugOrHandler;
    if (typeof slugOrHandler !== 'function') {
      slug = slugOrHandler ? String(slugOrHandler) : null;
      handler = maybeHandler;
    }
    if (typeof handler !== 'function') return function () {};
    wireAppLinks();
    var entry = { slug: slug, fn: handler };
    listeners.push(entry);
    if (pendingActions.length) {
      var queued = pendingActions.slice();
      pendingActions.length = 0;
      for (var q = 0; q < queued.length; q++) {
        var action = queued[q];
        var matched = false;
        for (var j = 0; j < listeners.length; j++) {
          var lst = listeners[j];
          if (!lst.slug || !action.slug || lst.slug === action.slug) { matched = true; break; }
        }
        if (matched) deliver(action);
        else if (pendingActions.length < 8) pendingActions.push(action);
      }
    }
    return function () {
      var i = listeners.indexOf(entry);
      if (i >= 0) listeners.splice(i, 1);
    };
  }

  /** دیباگ/تست: همان کاری که لمس دکمهٔ ویجت می‌کند. */
  function simulateAction(action) {
    dispatchAction({ slug: String(appMeta().slug || ''), action: String(action || 'open') });
  }

  var api = {
    version: VERSION,
    isNative: isNative,
    push: push,
    bind: bind,
    onAction: onAction,
    lastSnapshot: lastSnapshot,
    parseWidgetUrl: parseWidgetUrl,
    simulateAction: simulateAction,
    _wireAppLinks: wireAppLinks
  };

  global.MehdiWidgetBridge = api;

  // اگر در Capacitor هستیم و App plugin آماده است، از همان ابتدا گوش به لینک‌ها بدهیم.
  try { if (isNative()) wireAppLinks(); } catch (e) { /* ignore */ }
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));

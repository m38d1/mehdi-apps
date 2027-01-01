/* offline-audit: optional-network — shared transport for the public data hub (data.mehdiaskari.ir); never called on boot/blocking path, every caller is an app-specific *-optional.js helper wrapped in try/catch + timeouts and the app stays fully usable offline */
/*
 * datahub-optional.js — تنها پل شبکه‌ای «دادهٔ زندهٔ اختیاری» در کل مهدی‌اپس
 * --------------------------------------------------------------------------
 * · فقط GET عمومی و بدون کلید به https://data.mehdiaskari.ir (CORS باز برای m38d1.github.io)
 * · هیچ‌جا در بارگذاری اولیه/رندر آفلاین صدا زده نمی‌شود؛ فقط اپ‌هایی که endpoint
 *   هم‌نام دارند (نرخ ارز، فوتبال، بازی‌های دورهمی، کاتالوگ هاب) بعد از اولین رنگ‌آمیزی
 *   و به‌صورت غیرمسدودکننده از آن استفاده می‌کنند.
 * · هر خطای شبکه/تایم‌اوت بی‌صدا به گردن گرفته می‌شود؛ دادهٔ داخلی اپ دست‌نخورده می‌ماند.
 * · پاسخ‌های sample:true هرگز جای دادهٔ واقعی کاربر را نمی‌گیرند (بررسی در خود اپ‌ها).
 */
(function (global) {
  'use strict';
  var BASE = 'https://data.mehdiaskari.ir';

  function abortAfter(ms) {
    try {
      if (typeof AbortController === 'function') {
        var ctrl = new AbortController();
        var t = setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, ms);
        return { signal: ctrl.signal, clear: function () { clearTimeout(t); } };
      }
    } catch (e) {}
    return { signal: undefined, clear: function () {} };
  }

  function getJSON(path, opts) {
    if (typeof fetch !== 'function') return Promise.reject(new Error('no-fetch'));
    var url = /^https?:\/\//i.test(path) ? path : BASE + (String(path).charAt(0) === '/' ? path : '/' + path);
    var timeout = (opts && opts.timeoutMs) || 6000;
    var gate = abortAfter(timeout);
    var p;
    try {
      p = fetch(url, {
        method: 'GET',
        mode: 'cors',
        cache: 'no-store',
        credentials: 'omit',
        redirect: 'follow',
        headers: { 'Accept': 'application/json' },
        signal: gate.signal
      });
    } catch (e) {
      gate.clear();
      return Promise.reject(e);
    }
    return p.then(function (res) {
      gate.clear();
      if (!res || !res.ok) throw new Error('http-' + (res && res.status));
      return res.json();
    }, function (err) { gate.clear(); throw err; });
  }

  global.MehdiDataHub = {
    base: BASE,
    getJSON: getJSON,
    /* دسترسی امن به localStorage با try/catch */
    store: {
      get: function (k, fallback) { try { var v = localStorage.getItem(k); return v == null ? fallback : JSON.parse(v); } catch (e) { return fallback; } },
      set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
    }
  };
})(window);

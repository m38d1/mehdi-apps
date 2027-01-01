/* offline-audit: optional-network — optional live rates from data.mehdiaskari.ir/v1/rates after first paint; sample responses never overwrite real data, failures stay silent and the app remains fully usable offline */
/*
 * datahub-optional.js — اتصال پیش‌فرض و اختیاری «حسابگر ارز و طلا» به مرکز دادهٔ مهدی‌اپس
 * ---------------------------------------------------------------------------------------
 * · GET https://data.mehdiaskari.ir/v1/rates (عمومی، بدون کلید) — فقط بعد از اولین رنگ‌آمیزی
 * · اگر اپ هیچ نرخی ندارد و پاسخ sample:true باشد، همان نرخ‌های نمونه با برچسب روشن
 *   «نمونهٔ آفلاین — نرخ زنده نیست» نشانده می‌شوند تا صفحه خالی نماند (فریب‌دهنده نیست).
 * · اگر اپ از قبل نرخ دارد (کاربر یا دادهٔ زندهٔ قبلی)، پاسخ sample هرگز بازنویسی نمی‌کند.
 * · پاسخ زنده (sample:false) نرخ‌های ساختهٔ همین ماژول (r_*) را تازه می‌کند و به سایر
 *   ورودی‌های کاربر دست نمی‌زند. خطا/آفلاین: بی‌صدا؛ همه‌چیز آفلاین کار می‌کند.
 */
(function () {
  'use strict';
  var DH = window.MehdiDataHub;
  if (!DH || typeof DH.getJSON !== 'function') return;

  var RATE_P = 'rate:';
  var META_KEY = 'meta:rates';
  var TS_KEY = 'ms:datahub:rates:ts';
  var CACHE_KEY = 'ms:datahub:rates:payload';
  var THROTTLE_MS = 5 * 60 * 1000;

  var LABELS = {
    sample: ['نمونهٔ آفلاین — نرخ زنده نیست', 'Offline sample — not live rates', 'عيّنة دون اتصال — ليست أسعاراً حيّة', '离线示例 — 非实时汇率'],
    live: ['نرخ زنده', 'Live rates', 'أسعار حيّة', '实时汇率']
  };
  function langIdx() {
    var l = '';
    try { l = String(document.documentElement.lang || localStorage.getItem('ui:lang') || 'fa').toLowerCase(); } catch (e) {}
    if (l.indexOf('zh') === 0) return 3;
    l = l.slice(0, 2);
    return l === 'en' ? 1 : l === 'ar' ? 2 : 0;
  }
  function label(kind) { var i = langIdx(); return LABELS[kind][i] || LABELS[kind][0]; }
  function num(v) { v = Number(v); return isFinite(v) ? v : 0; }
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }

  function rateKeys() {
    var out = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf(RATE_P) === 0) out.push(k);
      }
    } catch (e) {}
    return out;
  }

  /* /v1/rates → آیتم‌های rate:* با همان ساختار داخلی اپ (id, name, price, chgPct, order) */
  function buildRates(data) {
    var fx = data.fx || {}, gold = data.gold || {}, crypto = data.crypto || {};
    var usdT = num(fx.usdToman) || (num(fx.usdIrr) ? num(fx.usdIrr) / 10 : 0);
    var list = [];
    function add(id, name, price, chg) {
      price = Number(price);
      if (!(price > 0) || !isFinite(price)) return;
      var c = Number(chg);
      list.push({ id: id, name: name, price: Math.round(price), chgPct: isFinite(c) ? Math.round(c * 100) / 100 : 0, order: list.length + 1 });
    }
    if (usdT > 0) add('r_usd', 'دلار آمریکا', usdT);
    if (usdT > 0) add('r_eur', 'یورو', usdT * num(fx.eurUsd));
    if (usdT > 0) add('r_aed', 'درهم امارات', usdT * num(fx.aedUsd));
    if (num(gold.gram18kIrr) > 0) add('r_g18', 'طلای ۱۸ عیار (گرم)', num(gold.gram18kIrr) / 10);
    if (num(gold.mesghalIrr) > 0) add('r_mesghal', 'مثقال طلا', num(gold.mesghalIrr) / 10);
    if (usdT > 0 && crypto.BTC) add('r_btc', 'بیت‌کوین (BTC)', usdT * num(crypto.BTC.usd), crypto.BTC.change24h);
    if (usdT > 0 && crypto.ETH) add('r_eth', 'اتریوم (ETH)', usdT * num(crypto.ETH.usd), crypto.ETH.change24h);
    if (usdT > 0 && crypto.SOL) add('r_sol', 'سولانا (Solana)', usdT * num(crypto.SOL.usd), crypto.SOL.change24h);
    return list;
  }

  function applyPayload(payload) {
    if (!payload || payload.ok !== true || !payload.data) return false;
    var rates = buildRates(payload.data);
    if (!rates.length) return false;
    var sample = payload.sample === true;
    var existingKeys = rateKeys();
    /* دادهٔ نمونه هرگز روی نرخ‌های موجود (کاربر/زندهٔ قبلی) نمی‌نشیند */
    if (sample && existingKeys.length > 0) return false;

    for (var i = 0; i < rates.length; i++) {
      var r = rates[i];
      var item = { id: r.id, name: r.name, price: r.price, chgPct: r.chgPct, order: r.order };
      if (sample) item.sample = true;
      try { localStorage.setItem(RATE_P + r.id, JSON.stringify(item)); } catch (e) {}
    }
    var meta = { id: 'rates', label: label(sample ? 'sample' : 'live'), unit: 'تومان', ts: payload.updatedAt || new Date().toISOString(), sample: sample };
    try { localStorage.setItem(META_KEY, JSON.stringify(meta)); } catch (e) {}
    try { if (typeof window.__i18nRefresh === 'function') window.__i18nRefresh(); } catch (e) {}
    return true;
  }

  function run() {
    try {
      /* گرم‌کردن از آخرین پاسخ موفق (فقط اگر getUserData هنوز چیزی ندارد؛ applyPayload خودش مراقب است) */
      var cached = DH.store.get(CACHE_KEY, null);
      if (cached && cached.payload) applyPayload(cached.payload);
      var last = 0;
      try { last = Number(localStorage.getItem(TS_KEY) || 0); } catch (e) {}
      if (Date.now() - last < THROTTLE_MS) return;
      DH.getJSON('/v1/rates', { timeoutMs: 6000 }).then(function (payload) {
        try { localStorage.setItem(TS_KEY, String(Date.now())); } catch (e) {}
        if (payload && payload.ok === true) DH.store.set(CACHE_KEY, { payload: payload });
        applyPayload(payload);
      }, function () { /* آفلاین یا خطا — دادهٔ داخلی دست‌نخورده */ });
    } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(run, 300); });
  else setTimeout(run, 300);
})();

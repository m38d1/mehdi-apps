/* offline-audit: optional-network — optional extra game packs from data.mehdiaskari.ir/v1/games after first paint (cached locally); failures stay silent and the app remains fully usable offline */
/*
 * datahub-optional.js — اتصال پیش‌فرض و اختیاری «بازی‌های دورهمی» به مرکز دادهٔ مهدی‌اپس
 * ----------------------------------------------------------------------------------------
 * · GET https://data.mehdiaskari.ir/v1/games (عمومی، بدون کلید) — بعد از اولین رنگ‌آمیزی
 * · فقط افزودنی است: مکان‌های تازهٔ جاسوس (spyfallLocations) و کلمه‌های تازهٔ پانتومیم
 *   (wordPacks) به بانک‌های داخلی اضافه می‌شوند؛ هیچ‌چیز حذف یا بازنویسی نمی‌شود.
 * · پاسخ موفق در localStorage کش می‌شود تا در بازدیدهای بعدی (حتی آفلاین) همان
 *   محتوای افزوده موجود باشد؛ هر ۷ روز یک‌بار تازه‌سازی بی‌صدا انجام می‌شود.
 * · خطا/آفلاین: بی‌صدا؛ بانک‌های داخلی اپ دست‌نخورده کار می‌کنند.
 */
(function () {
  'use strict';
  var DH = window.MehdiDataHub;
  if (!DH || typeof DH.getJSON !== 'function') return;

  var CACHE_KEY = 'ms:datahub:games:v1';
  var FRESH_MS = 6 * 3600 * 1000;     /* اگر کش تازه‌تر از این است، درخواست شبکه لازم نیست */
  var STALE_MS = 7 * 24 * 3600 * 1000; /* کش قدیمی‌تر از این دیگر استفاده نمی‌شود */

  function applyPayload(payload) {
    if (!payload || payload.ok !== true || !payload.data) return 0;
    var hook = window.PartyGamesData;
    if (!hook) return 0;
    var d = payload.data;
    var locs = [];
    (d.spyfallLocations || []).forEach(function (s) { if (s && s.title) locs.push(String(s.title)); });
    var words = [];
    (d.wordPacks || []).forEach(function (p) {
      if (!p || !p.words) return;
      for (var i = 0; i < p.words.length; i++) if (p.words[i]) words.push(String(p.words[i]));
    });
    var a = 0, b = 0;
    try { a = hook.addLocations(locs) || 0; } catch (e) {}
    try { b = hook.addPantoWords(words) || 0; } catch (e) {}
    return a + b;
  }

  function run() {
    try {
      var cached = DH.store.get(CACHE_KEY, null);
      var now = Date.now();
      if (cached && cached.payload && cached.ts && (now - cached.ts) < STALE_MS) {
        applyPayload(cached.payload);
        if ((now - cached.ts) < FRESH_MS) return;
      }
      DH.getJSON('/v1/games', { timeoutMs: 7000 }).then(function (payload) {
        if (!payload || payload.ok !== true || !payload.data) return;
        DH.store.set(CACHE_KEY, { ts: Date.now(), payload: payload });
        applyPayload(payload);
      }, function () { /* آفلاین/خطا — بانک داخلی دست‌نخورده */ });
    } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(run, 400); });
  else setTimeout(run, 400);
})();

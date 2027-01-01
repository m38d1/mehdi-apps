/* ==========================================================================
   back-handler.js — مدیریت دکمهٔ بازگشت اندروید در WebView کپسیتور
   --------------------------------------------------------------------------
   جایگزین رفتار پیش‌فرض (که اپ را می‌بندد) می‌شود تا «بازگشت» داخل خود اپ
   ناوبری کند: بستن دیالوگ/مودال، بازگشت در تاریخچه، رویداد سفارشی، و در نهایت
   به‌جای خروج، اپ را در پس‌زمینه کوچک می‌کند (App.minimizeApp).

   قرارداد برای اپ‌ها (همه اختیاری‌اند):
   ۱) دیالوگ‌های بومی <dialog open> خودکار بسته می‌شوند.
   ۲) رویداد Cancelable:
        window.addEventListener('mehdi:back', (e) => { if (myModalOpen) { e.preventDefault(); closeModal(); } });
      یا با کمک:
        MehdiBack.onBack(() => { if (myModalOpen) { closeModal(); return true; } });
   ۳) کلیک روی آخرین عنصر نمایان با ویژگی data-mehdi-back (مثلاً دکمهٔ بستن مودال).
   ۴) اگر history.length > 1 بود: history.back() (برای اپ‌های مبتنی بر hash یا صفحه‌های دوم).
   ۵) وگرنه App.minimizeApp() — اپ بسته نمی‌شود، به پس‌زمینه می‌رود.

   همچنین در پوستهٔ نیتیو، Service Workerهای مزاحم را unregister می‌کند تا
   نسخهٔ کش‌شدهٔ قدیمی بعد از آپدیت APK سرو نشود (دارایی‌ها داخل خود APK هستند).
   ========================================================================== */
(function () {
  'use strict';
  if (window.__MEHDI_BACK_HANDLER__) return;
  window.__MEHDI_BACK_HANDLER__ = true;

  var isNative = !!(window.MEHDI_APP && window.MEHDI_APP.native) || /^https?:\/\/localhost(:\d+)?$/.test(location.origin) && !!window.Capacitor;

  function getAppPlugin() {
    try {
      return (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App) || null;
    } catch (e) { return null; }
  }

  function isVisible(el) {
    if (!el || !el.getClientRects || !el.getClientRects().length) return false;
    var cs = getComputedStyle(el);
    return cs.visibility !== 'hidden' && cs.display !== 'none' && el.getAttribute('aria-hidden') !== 'true';
  }

  function closeTopDialog() {
    var dialogs = Array.prototype.slice.call(document.querySelectorAll('dialog[open]'));
    for (var i = dialogs.length - 1; i >= 0; i--) {
      var d = dialogs[i];
      if (!isVisible(d)) continue;
      try {
        if (typeof d.close === 'function') d.close('back');
        else d.removeAttribute('open');
        try { d.dispatchEvent(new Event('close')); } catch (e) {}
        return true;
      } catch (e) { /* ادامه */ }
    }
    return false;
  }

  function clickBackTarget() {
    var els = Array.prototype.slice.call(document.querySelectorAll('[data-mehdi-back]'));
    for (var i = els.length - 1; i >= 0; i--) {
      var el = els[i];
      if (!isVisible(el)) continue;
      if (el.disabled) continue;
      try { el.click(); return true; } catch (e) { /* ادامه */ }
    }
    return false;
  }

  function dispatchBack() {
    var handled = false;
    try {
      var ev = new CustomEvent('mehdi:back', { cancelable: true, bubbles: false, detail: { source: 'hardware-back' } });
      if (window.dispatchEvent(ev) === false || ev.defaultPrevented) handled = true;
    } catch (e) { /* CustomEvent همیشه در WebView هست */ }
    if (handled) return true;
    // برخی اپ‌ها با listener روی Escape مودال خود را می‌بندند
    try {
      var kev = new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, which: 27, bubbles: true, cancelable: true });
      var target = document.activeElement && document.activeElement !== document.body ? document.activeElement : document;
      if (target.dispatchEvent(kev) === false || kev.defaultPrevented) handled = true;
    } catch (e) { /* بی‌خطر */ }
    return handled;
  }

  function historyHasBack() {
    try {
      if (history.length > 1) return true;
      if (location.hash && location.hash.length > 1) return true;
    } catch (e) {}
    return false;
  }

  function handleBack(ev) {
    if (ev && typeof ev.preventDefault === 'function') ev.preventDefault();
    if (closeTopDialog()) return true;
    if (dispatchBack()) return true;
    if (clickBackTarget()) return true;
    if (historyHasBack()) {
      try { history.back(); return true; } catch (e) {}
    }
    var App = getAppPlugin();
    if (App && typeof App.minimizeApp === 'function') {
      try {
        var p = App.minimizeApp();
        if (p && typeof p.catch === 'function') p.catch(function () {});
      } catch (e) {}
    }
    return false;
  }

  function onBack(fn) {
    if (typeof fn !== 'function') return function () {};
    function listener(e) {
      try {
        var r = fn(e);
        if (r === true && e && typeof e.preventDefault === 'function') e.preventDefault();
      } catch (err) {
        // خطای اپ نباید دکمهٔ بازگشت را از کار بیندازد
        if (window.console && console.error) console.error('[MehdiBack]', err);
      }
    }
    window.addEventListener('mehdi:back', listener);
    return function () { window.removeEventListener('mehdi:back', listener); };
  }

  window.MehdiBack = { handleBack: handleBack, onBack: onBack };

  // ثبت listener نیتیو Capacitor (دکمهٔ بازگشت اندروید)
  function registerNative() {
    var App = getAppPlugin();
    if (App && typeof App.addListener === 'function') {
      try {
        var res = App.addListener('backButton', function () { handleBack(); });
        if (res && typeof res.catch === 'function') res.catch(function () {});
        return true;
      } catch (e) { return false; }
    }
    return false;
  }
  if (!registerNative()) {
    // ممکن است پلاگین کمی بعد از بارگذاری اسکریپت آماده شود
    var tries = 0;
    var timer = setInterval(function () {
      if (registerNative() || ++tries > 20) clearInterval(timer);
    }, 150);
  }

  // در پوستهٔ نیتیو، Service Worker را غیرفعال کن (دارایی‌ها از داخل APK می‌آیند)
  try {
    if (isNative && navigator.serviceWorker && typeof navigator.serviceWorker.getRegistrations === 'function') {
      navigator.serviceWorker.getRegistrations().then(function (regs) {
        regs.forEach(function (r) { try { r.unregister(); } catch (e) {} });
      }).catch(function () {});
    }
  } catch (e) {}
})();

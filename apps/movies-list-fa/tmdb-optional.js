/* offline-audit: optional-network — user-triggered TMDB/Worker connector only; never called on boot, the app stays fully usable without it */
/*
 * tmdb-optional.js — ماژول اختیاریِ «کشف آنلاین» برای فیلم و سریال (movies-list-fa)
 * ---------------------------------------------------------------------------------
 * این تنها فایلی در کل اپ است که به شبکه دسترسی دارد و آن هم فقط با درخواست صریح کاربر:
 *   · در بارگذاری اولیه / اجرای آفلاین هیچ تابعی از این فایل صدا زده نمی‌شود؛
 *     صفر درخواست شبکه تا وقتی کاربر خودش کلید رایگان TMDB یا آدرس پروکسی
 *     Cloudflare Worker خودش را در «آمار و تنظیمات» وارد نکند و دکمهٔ جست‌وجو/ذخیره را نزند.
 *   · هیچ کلید یا توکنی داخل فایل نیست؛ مقدار فقط در localStorage همان مرورگر می‌ماند.
 *   · مسیر اپ ۱۰۰٪ آفلاین است: بدون این فایل هم همه‌چیز (کتابخانه، کشف آفلاین، آمار) کار می‌کند.
 *
 * چرا جدا شد؟ برای اینکه کد شبکه از app.js آفلاین جدا و قابل‌ممیزی باشد؛
 * scripts/offline-audit.mjs این فایل را به‌خاطر سرآیند بالا به‌عنوان «کمکی اختیاریِ شبکه»
 * فقط یادداشت می‌کند (نه هشدار)، و همچنان هر فایل دیگری با fetch/XHR را هشدار می‌دهد.
 */
(function (global) {
  "use strict";

  /* GET یک JSON از TMDB یا پروکسی Worker — فقط از مسیر کاربر (جست‌وجو/آزمون اتصال/افزودن) صدا زده می‌شود. */
  function getJSON(url, headers) {
    return fetch(url, { method: "GET", headers: headers || {}, cache: "no-store" }).then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    });
  }

  global.MoviesOnlineTransport = {
    /* هر درخواست شبکه‌ای اپ فقط از همین در استفاده می‌کند */
    getJSON: getJSON
  };
})(window);

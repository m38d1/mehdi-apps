/*!
 * widget-adapter — تقویم سه‌گانه (triple-calendar)
 * -----------------------------------------------------------------------------
 * تاریخ‌ها (شمسی/میلادی/قمری) را خود ویجتِ نیتیو محاسبه می‌کند؛ این adapter فقط دو
 * مقدار اختیاری را از اپ می‌فرستد:
 *   hijriOffset → همان «تنظیم قمری» اپ (localStorage: tcal:hijriOffset، بین ۲− و ۲+)
 *   eventText   → یادداشت «رویداد بعدی» اگر اپ آن را در کلید tcal:event گذاشته باشد
 *                 (اختیاری؛ نبودش یعنی جعبهٔ رویداد پنهان می‌شود)
 *
 * قرارداد ویجت: { v, updatedAt, hijriOffset, eventText }
 */
(function () {
  'use strict';
  if (typeof window === 'undefined' || window.__MEHDI_WIDGET_ADAPTER_CALENDAR__) return;
  window.__MEHDI_WIDGET_ADAPTER_CALENDAR__ = true;

  var B = window.MehdiWidgetBridge;
  if (!B) return;

  var SLUG = 'triple-calendar';

  function buildSnapshot() {
    var offset = 0;
    var eventText = '';
    try {
      var raw = localStorage.getItem('tcal:hijriOffset');
      var v = parseInt(raw, 10);
      if (v >= -2 && v <= 2) offset = v;
    } catch (e) { /* پیش‌فرض ۰ */ }
    try {
      eventText = String(localStorage.getItem('tcal:event') || '').trim().slice(0, 80);
    } catch (e2) { /* رویدادی ثبت نشده */ }

    return {
      v: 1,
      updatedAt: new Date().toISOString(),
      hijriOffset: offset,
      eventText: eventText
    };
  }

  B.bind(SLUG, buildSnapshot, { intervalMs: 60000 });
})();

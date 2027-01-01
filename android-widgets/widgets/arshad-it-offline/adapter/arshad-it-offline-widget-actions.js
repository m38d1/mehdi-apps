/*!
 * widget-actions — معلم آفلاین ارشد IT (arshad-it-offline)
 * دکمهٔ «شروع ۱۰ دقیقه‌ای» در ویجت، اپ را با آدرس «ir.mehdiaskari.arshaditoffline://widget/quick»
 * باز می‌کند؛ این‌جا به مسیر «شروع سریع ۱۰ دقیقه‌ای» (#/quick) می‌رویم و دکمهٔ شروع آن را
 * (اگر دیده شد) یک‌بار کلیک می‌کنیم تا جلسه واقعاً آغاز شود؛ اگر دکمه نبود، خود صفحه باز است.
 */
(function () {
  'use strict';
  if (typeof window === 'undefined' || window.__MEHDI_WIDGET_ACTIONS_ARSHAD__) return;
  window.__MEHDI_WIDGET_ACTIONS_ARSHAD__ = true;

  var B = window.MehdiWidgetBridge;
  if (!B || !B.onAction) return;

  B.onAction('arshad-it-offline', function (detail) {
    if (!detail || detail.action !== 'quick') return;
    try {
      if (location.hash !== '#/quick') location.hash = '#/quick';
      setTimeout(function () {
        var btn = document.querySelector('[data-action="quick-start"]');
        if (btn && typeof btn.click === 'function') btn.click();
      }, 180);
    } catch (e) { /* ignore */ }
  });
})();

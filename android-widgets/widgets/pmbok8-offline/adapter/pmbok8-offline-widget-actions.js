/*!
 * widget-actions — راهنمای PMBOK ویرایش هشتم (pmbok8-offline)
 * دکمهٔ «ادامه مطالعه» در ویجت، اپ را با آدرس «ir.mehdiaskari.pmbok8offline://widget/continue»
 * باز می‌کند؛ این‌جا به مسیر «جلسهٔ ۱۰ دقیقه‌ای» (#/quickstart) می‌رویم — همان مسیر مطالعهٔ
 * پیشنهادی روزانهٔ اپ. اگر کاربر بخواهد به داشبورد برود، فقط مقدار hash را عوض کنید.
 */
(function () {
  'use strict';
  if (typeof window === 'undefined' || window.__MEHDI_WIDGET_ACTIONS_PMBOK__) return;
  window.__MEHDI_WIDGET_ACTIONS_PMBOK__ = true;

  var B = window.MehdiWidgetBridge;
  if (!B || !B.onAction) return;

  B.onAction('pmbok8-offline', function (detail) {
    if (!detail || detail.action !== 'continue') return;
    try {
      if (location.hash !== '#/quickstart') location.hash = '#/quickstart';
    } catch (e) { /* ignore */ }
  });
})();

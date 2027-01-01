/*!
 * widget-actions — دخل‌وخرج ماهانه (expense-ledger-fa)
 * دکمهٔ «+ ثبت هزینه» در ویجت، اپ را با آدرس «ir.mehdiaskari.expenseledgerfa://widget/add»
 * باز می‌کند؛ این‌جا همان دکمهٔ «+» خود اپ (باز کردن برگهٔ «تراکنش جدید») کلیک می‌شود.
 */
(function () {
  'use strict';
  if (typeof window === 'undefined' || window.__MEHDI_WIDGET_ACTIONS_EXPENSE__) return;
  window.__MEHDI_WIDGET_ACTIONS_EXPENSE__ = true;

  var B = window.MehdiWidgetBridge;
  if (!B || !B.onAction) return;

  B.onAction('expense-ledger-fa', function (detail) {
    if (!detail || detail.action !== 'add') return;
    var btn = document.getElementById('plus') || document.querySelector('[aria-label="تراکنش جدید"]');
    if (btn && typeof btn.click === 'function') btn.click();
  });
})();

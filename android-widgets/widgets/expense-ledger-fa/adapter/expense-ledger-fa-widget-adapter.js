/*!
 * widget-adapter — دخل‌وخرج ماهانه (expense-ledger-fa)
 * -----------------------------------------------------------------------------
 * snapshot ویجت را از همان localStorage که خود اپ می‌نویسد می‌سازد:
 *   tx:<id>  → { id, type: 'out'|'in'|'tf', amount, cat, acc, date: 'YYYY-MM-DD', note }
 *   bud:<id> → { id: <categoryId>, cap }
 *   cat:<id> → { id, side: 'out'|'in', ... }   (اختیاری — دسته‌های پیش‌فرض در کد اپ‌اند)
 *
 * خروجی (قرارداد ویجت):
 *   { v, updatedAt, todayDate, todayAmount, monthLabel, hasBudget,
 *     remainingAmount, budgetPercent, overBudget }
 *
 * محاسبه‌ها دقیقاً مثل صفحهٔ خانهٔ اپ است: ماه = ماه شمسی جاری،
 * بودجهٔ ماه = جمع cap دسته‌های خرجی، باقی‌مانده = بودجه − جمع خرج‌های همان ماه شمسی.
 */
(function () {
  'use strict';
  if (typeof window === 'undefined' || window.__MEHDI_WIDGET_ADAPTER_EXPENSE__) return;
  window.__MEHDI_WIDGET_ADAPTER_EXPENSE__ = true;

  var B = window.MehdiWidgetBridge;
  if (!B) return;

  var SLUG = 'expense-ledger-fa';
  var TX = 'tx:';
  var BUD = 'bud:';
  var CAT = 'cat:';
  var JALALI_MONTHS = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
  var FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';

  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function faDigits(s) {
    return String(s == null ? '' : s).replace(/[0-9]/g, function (d) { return FA_DIGITS[+d]; });
  }
  function faNum(n) {
    var v = Math.round(Number(n) || 0);
    try {
      if (typeof Intl !== 'undefined' && Intl.NumberFormat) return new Intl.NumberFormat('fa-IR').format(v);
    } catch (e) { /* fallback پایین */ }
    var neg = v < 0; v = Math.abs(v);
    var s = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '٬');
    return (neg ? '−' : '') + faDigits(s);
  }
  function todayIso() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  /* میلادی → شمسی — همان تابع g2j خود اپ (بدون وابستگی) */
  function g2j(gy, gm, gd) {
    var gdm = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
    var jy = gy <= 1600 ? 0 : 979;
    var y = gy <= 1600 ? gy - 621 : gy - 1600;
    var y2 = gm > 2 ? y + 1 : y;
    var days = 365 * y + Math.floor((y2 + 3) / 4) - Math.floor((y2 + 99) / 100) + Math.floor((y2 + 399) / 400) - 80 + gd + gdm[gm - 1];
    jy += 33 * Math.floor(days / 12053); days %= 12053;
    jy += 4 * Math.floor(days / 1461); days %= 1461;
    if (days > 365) { jy += Math.floor((days - 1) / 365); days = (days - 1) % 365; }
    var jm = days < 186 ? 1 + Math.floor(days / 31) : 7 + Math.floor((days - 186) / 30);
    var jd = 1 + (days < 186 ? days % 31 : (days - 186) % 30);
    return { y: jy, m: jm, d: jd };
  }

  function readPrefixed(prefix) {
    var out = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k.indexOf(prefix) !== 0) continue;
        var raw = localStorage.getItem(k);
        if (!raw) continue;
        try {
          var v = JSON.parse(raw);
          if (v && typeof v === 'object') out.push(v);
        } catch (e) { /* مقدار خراب → نادیده */ }
      }
    } catch (e) { /* localStorage در دسترس نیست */ }
    return out;
  }

  function buildSnapshot() {
    var today = todayIso();
    var p = today.split('-');
    var tp = g2j(+p[0], +p[1], +p[2]);

    var txs = readPrefixed(TX);
    var todayOut = 0;
    var monthOut = 0;
    for (var i = 0; i < txs.length; i++) {
      var x = txs[i];
      if (!x || x.type !== 'out') continue;
      var amount = Number(x.amount) || 0;
      var date = String(x.date || '');
      if (date === today) todayOut += amount;
      if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        var dp = date.split('-');
        var jp = g2j(+dp[0], +dp[1], +dp[2]);
        if (jp.y === tp.y && jp.m === tp.m) monthOut += amount;
      }
    }

    var cats = {};
    var catRows = readPrefixed(CAT);
    for (var c = 0; c < catRows.length; c++) { if (catRows[c].id) cats[catRows[c].id] = catRows[c]; }

    var budgets = readPrefixed(BUD);
    var totalBudget = 0;
    for (var b = 0; b < budgets.length; b++) {
      var bud = budgets[b];
      var cap = Number(bud && bud.cap) || 0;
      if (cap <= 0) continue;
      var cat = cats[bud.id];
      if (cat && cat.side && cat.side !== 'out') continue; // بودجهٔ دسته‌های درآمدی شمرده نمی‌شود
      totalBudget += cap;
    }

    var hasBudget = totalBudget > 0;
    var remaining = totalBudget - monthOut;
    var percent = hasBudget ? Math.round((monthOut / totalBudget) * 100) : 0;

    return {
      v: 1,
      updatedAt: new Date().toISOString(),
      todayDate: today,
      todayAmount: faNum(todayOut),
      monthLabel: JALALI_MONTHS[tp.m - 1] + ' ' + faDigits(tp.y),
      hasBudget: hasBudget,
      remainingAmount: hasBudget ? faNum(Math.abs(remaining)) : '—',
      budgetPercent: percent,
      overBudget: hasBudget && remaining < 0
    };
  }

  B.bind(SLUG, buildSnapshot, { intervalMs: 15000 });
})();

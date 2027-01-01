/*!
 * widget-adapter — راهنمای PMBOK ویرایش هشتم (pmbok8-offline)
 * -----------------------------------------------------------------------------
 * snapshot را از همان داده‌هایی می‌سازد که خود اپ استفاده می‌کند:
 *   localStorage['pmbok8-offline:v1'] → { learned:{procId:...}, cards:{cardId:{box,due,...}},
 *                                          quiz:{bestPct,...}, activity:{'YYYY-MM-DD':n}, ... }
 *   window.PMBOK8 → { processes:[40], flashcards:[…] }
 * فرمول «تسلط کلی» دقیقاً همان mastery() اپ است:
 *   overall = round(0.45 × فرآیندهای خوانده‌شده/۴۰ + 0.30 × کارت‌های جعبهٔ ۴و۵/کل کارت‌ها + 0.25 × بهترین درصد آزمون)
 * زنجیره = روزهای پیوستهٔ دارای فعالیت در activity (اگر امروز فعالیتی نیست، از دیروز شمرده می‌شود).
 *
 * قرارداد ویجت: { v, updatedAt, percent, learned, total, streak }
 */
(function () {
  'use strict';
  if (typeof window === 'undefined' || window.__MEHDI_WIDGET_ADAPTER_PMBOK__) return;
  window.__MEHDI_WIDGET_ADAPTER_PMBOK__ = true;

  var B = window.MehdiWidgetBridge;
  if (!B) return;

  var SLUG = 'pmbok8-offline';
  var KEY = 'pmbok8-offline:v1';

  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function dateKey(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }

  function readState() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      return (parsed && typeof parsed === 'object') ? parsed : {};
    } catch (e) { return {}; }
  }

  function buildSnapshot() {
    var state = readState();
    var data = window.PMBOK8 || {};
    var processes = Array.isArray(data.processes) ? data.processes : [];
    var cards = Array.isArray(data.flashcards) ? data.flashcards : [];
    var learnedMap = state.learned || {};
    var cardState = state.cards || {};

    var learned = 0;
    if (processes.length) {
      for (var i = 0; i < processes.length; i++) { if (learnedMap[processes[i].id]) learned++; }
    } else {
      learned = Object.keys(learnedMap).length;
    }
    var total = processes.length || 40;

    var box4 = 0;
    for (var c = 0; c < cards.length; c++) {
      var st = cardState[cards[c].id];
      if (st && Number(st.box) >= 4) box4++;
    }

    var best = 0;
    if (state.quiz && state.quiz.bestPct != null && isFinite(Number(state.quiz.bestPct))) best = Number(state.quiz.bestPct);

    var procPct = total ? (learned / total) * 100 : 0;
    var cardPct = cards.length ? (box4 / cards.length) * 100 : 0;
    var overall = Math.round(0.45 * procPct + 0.30 * cardPct + 0.25 * best);

    var activity = state.activity || {};
    var d = new Date();
    if (!activity[dateKey(d)]) d.setDate(d.getDate() - 1);
    var streak = 0;
    var guard = 0;
    while (activity[dateKey(d)] && guard < 400) {
      streak++;
      d.setDate(d.getDate() - 1);
      guard++;
    }

    return {
      v: 1,
      updatedAt: new Date().toISOString(),
      percent: Math.max(0, Math.min(100, overall)),
      learned: learned,
      total: total,
      streak: streak
    };
  }

  B.bind(SLUG, buildSnapshot, { intervalMs: 15000 });
})();

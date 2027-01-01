/*!
 * widget-adapter — معلم آفلاین ارشد IT (arshad-it-offline)
 * -----------------------------------------------------------------------------
 * snapshot را از همان داده‌هایی می‌سازد که خود اپ استفاده می‌کند:
 *   localStorage['arshad-it-offline:progress:v1'] → { lessons:{ lessonId:{ cards:{ '0':{box,due} } } },
 *                                                       studyDays:{ 'YYYY-MM-DD': n }, ... }
 *   window.ARSHAD_IT_CONTENT → { lessons:[ { id, flashcards:[…] } ] }
 *
 * محاسبه‌ها دقیقاً مثل اپ:
 *   dueCards  = کارت‌های سررسید + کارت‌های جدیدِ ندیده (isCardDue: بدون وضعیت یا due <= امروز)
 *   weekDays  = روزهای دارای فعالیت در همین هفتهٔ ایرانی (شنبه تا جمعه) از studyDays؛ weekSpan = ۷
 *   streakDays = روزهای پیوستهٔ مطالعه (اگر امروز فعالیتی نیست، از دیروز)
 *
 * قرارداد ویجت: { v, updatedAt, dueCards, totalCards, weekDays, weekSpan, weekPercent, streakDays }
 */
(function () {
  'use strict';
  if (typeof window === 'undefined' || window.__MEHDI_WIDGET_ADAPTER_ARSHAD__) return;
  window.__MEHDI_WIDGET_ADAPTER_ARSHAD__ = true;

  var B = window.MehdiWidgetBridge;
  if (!B) return;

  var SLUG = 'arshad-it-offline';
  var KEY = 'arshad-it-offline:progress:v1';

  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function isoFromDate(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function parseISO(iso) {
    var p = String(iso).split('-');
    return new Date(+p[0], +p[1] - 1, +p[2], 12, 0, 0, 0);
  }
  function addDaysISO(iso, days) {
    var d = parseISO(iso);
    d.setDate(d.getDate() + days);
    return isoFromDate(d);
  }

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
    var content = window.ARSHAD_IT_CONTENT || {};
    var lessons = Array.isArray(content.lessons) ? content.lessons : [];
    var today = isoFromDate(new Date());
    var lessonState = state.lessons || {};

    var totalCards = 0;
    var due = 0;
    for (var i = 0; i < lessons.length; i++) {
      var lesson = lessons[i];
      var cards = Array.isArray(lesson.flashcards) ? lesson.flashcards : [];
      totalCards += cards.length;
      var ls = lessonState[lesson.id];
      var cs = (ls && ls.cards) || {};
      for (var k = 0; k < cards.length; k++) {
        var c = cs[String(k)];
        if (!c || !c.due) due++;                       // کارت جدید
        else if (String(c.due) <= today) due++;        // سررسیدشده
      }
    }

    // پیشرفت هفته: شنبه تا جمعهٔ همین هفته
    var now = new Date();
    var daysSinceSaturday = (now.getDay() + 1) % 7;  // Sat→0, Sun→1, …, Fri→6
    var weekStart = addDaysISO(today, -daysSinceSaturday);
    var days = state.studyDays || {};
    var weekSpan = 7;
    var weekDays = 0;
    for (var d = 0; d < weekSpan; d++) {
      if (days[addDaysISO(weekStart, d)] > 0) weekDays++;
    }

    // زنجیرهٔ مطالعه
    var iso = today;
    if (!(days[iso] > 0)) iso = addDaysISO(iso, -1);
    var streak = 0;
    var guard = 0;
    while (days[iso] > 0 && guard < 400) {
      streak++;
      iso = addDaysISO(iso, -1);
      guard++;
    }

    return {
      v: 1,
      updatedAt: new Date().toISOString(),
      dueCards: due,
      totalCards: totalCards,
      weekDays: weekDays,
      weekSpan: weekSpan,
      weekPercent: Math.round((weekDays / weekSpan) * 100),
      streakDays: streak
    };
  }

  B.bind(SLUG, buildSnapshot, { intervalMs: 15000 });
})();

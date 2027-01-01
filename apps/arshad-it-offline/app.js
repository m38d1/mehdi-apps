/* ============================================================================
 * arshad-it-offline — app.js
 * «معلم آفلاین ارشد IT (کد ۱۲۷۶)»
 * ----------------------------------------------------------------------------
 * ۱۰۰٪ آفلاین، بدون هیچ کتابخانهٔ بیرونی، سازگار با file:// و PWA.
 * معماری: یک IIFE ساده با چهار بخش:
 *   ۱) هسته (ابزارها، ذخیره‌سازی، محاسبهٔ تسلط/توالی/سررسید، لایتنر، جست‌وجو)
 *   ۲) نمایش (سازنده‌های HTML برای داشبورد، برنامه، درس، آزمون، کتابخانه…)
 *   ۳) رخدادها (مسیریابی هش، کلیک، کلیدهای میانبر، تایمر آزمون)
 *   ۴) راه‌اندازی (ثبت Service Worker فقط روی http/https، اعمال تم)
 * ========================================================================== */
(function () {
  'use strict';

  var win = (typeof window !== 'undefined') ? window : null;
  var CONTENT = (win && win.ARSHAD_IT_CONTENT) ? win.ARSHAD_IT_CONTENT : null;
  var KNOWLEDGE = (win && win.ARSHAD_IT_KNOWLEDGE) ? win.ARSHAD_IT_KNOWLEDGE : { articles: [] };

  var STORAGE_KEY = 'arshad-it-offline:progress:v1';
  var THEME_KEY = 'arshad-it-offline:theme';
  var DAY_MS = 86400000;
  var TIMER_SECONDS = 90;
  var BOX_INTERVAL = { 1: 1, 2: 2, 3: 4, 4: 8, 5: 16 };
  var FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
  var J_MONTHS = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
  var WEEKDAYS = ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه'];

  /* ==========================================================================
   * ۱) هسته — ابزارهای عمومی
   * ======================================================================== */

  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function inline(s) {
    return esc(s)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  function faNum(v) {
    return String(v).replace(/[0-9]/g, function (d) { return FA_DIGITS[+d]; })
      .replace(/\./g, '٫').replace(/-/g, '−');
  }

  function pctStr(v) {
    var r = Math.round(v * 10) / 10;
    return faNum(r) + '٪';
  }

  function signedPct(v) {
    var r = Math.round(v * 10) / 10;
    return (r > 0 ? '+' : '') + faNum(r) + '٪';
  }

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function debounce(fn, ms) {
    var id = null;
    return function () {
      var args = arguments, self = this;
      if (id) clearTimeout(id);
      id = setTimeout(function () { id = null; fn.apply(self, args); }, ms);
    };
  }

  function byId(id) {
    return (typeof document !== 'undefined') ? document.getElementById(id) : null;
  }

  /* ------------------------------- تاریخ‌ها ------------------------------- */

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function isoFromDate(d) {
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function todayISO() { return isoFromDate(new Date()); }

  function parseISO(iso) {
    var p = String(iso).split('-');
    return new Date(+p[0], +p[1] - 1, +p[2], 12, 0, 0, 0);
  }

  function addDaysISO(iso, days) {
    var d = parseISO(iso);
    d.setDate(d.getDate() + days);
    return isoFromDate(d);
  }

  function dayDiffISO(fromISO, toISO) {
    return Math.round((parseISO(toISO).getTime() - parseISO(fromISO).getTime()) / DAY_MS);
  }

  function weekdayName(iso) {
    return WEEKDAYS[parseISO(iso).getDay()];
  }

  /* تبدیل تاریخ میلادی به شمسی (الگوریتم استاندارد جلالی) */
  function toJalali(gy, gm, gd) {
    var g_d_m = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
    var jy = (gy <= 1600) ? 0 : 979;
    gy -= (gy <= 1600) ? 621 : 1600;
    var gy2 = (gm > 2) ? (gy + 1) : gy;
    var days = (365 * gy) + Math.floor((gy2 + 3) / 4) - Math.floor((gy2 + 99) / 100) +
      Math.floor((gy2 + 399) / 400) - 80 + gd + g_d_m[gm - 1];
    jy += 33 * Math.floor(days / 12053);
    days %= 12053;
    jy += 4 * Math.floor(days / 1461);
    days %= 1461;
    if (days > 365) {
      jy += Math.floor((days - 1) / 365);
      days = (days - 1) % 365;
    }
    var jm = (days < 186) ? 1 + Math.floor(days / 31) : 7 + Math.floor((days - 186) / 30);
    var jd = 1 + ((days < 186) ? (days % 31) : ((days - 186) % 30));
    return { jy: jy, jm: jm, jd: jd };
  }

  function jalaliParts(iso) {
    var d = parseISO(iso);
    return toJalali(d.getFullYear(), d.getMonth() + 1, d.getDate());
  }

  function jalaliFull(iso) {
    var j = jalaliParts(iso);
    return faNum(j.jd) + ' ' + J_MONTHS[j.jm - 1] + ' ' + faNum(j.jy);
  }

  function jalaliShort(iso) {
    var j = jalaliParts(iso);
    return faNum(j.jd) + ' ' + J_MONTHS[j.jm - 1];
  }

  /* --------------------------- نرمال‌سازی جست‌وجو -------------------------- */

  function normalizeFa(s) {
    return String(s === null || s === undefined ? '' : s).toLowerCase()
      .replace(/[يئ]/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/[ؤ]/g, 'و')
      .replace(/[\u064B-\u0652\u0640]/g, '')
      .replace(/[\u200c\u200d\u200e\u200f]/g, ' ')
      .replace(/[۰-۹]/g, function (d) { return String(FA_DIGITS.indexOf(d)); })
      .replace(/[٠-٩]/g, function (d) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); })
      .replace(/\s+/g, ' ').trim();
  }

  function escapeReg(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function truncate(s, n) {
    s = String(s);
    return (s.length > n) ? s.slice(0, n - 1) + '…' : s;
  }

  /* ==========================================================================
   * ۲) محتوای درسی — ایندکس‌های مشتق‌شده
   * ======================================================================== */

  var META = CONTENT ? CONTENT.meta : { startDate: '2027-01-02', totalWeeks: 18 };
  var SUBJECTS = CONTENT ? CONTENT.subjects.slice() : [];
  var LESSONS = CONTENT ? CONTENT.lessons.slice().sort(function (a, b) {
    if (a.week !== b.week) return a.week - b.week;
    return a.order - b.order;
  }) : [];
  var SUBJECT_BY_ID = {};
  var LESSON_BY_ID = {};
  var LESSONS_BY_SUBJECT = {};
  var LESSON_BY_WEEK_SUBJECT = {};
  var TOTAL_CARDS = 0;
  var TOTAL_QUESTIONS = 0;
  var TOTAL_LESSONS = LESSONS.length;

  SUBJECTS.forEach(function (s) { SUBJECT_BY_ID[s.id] = s; LESSONS_BY_SUBJECT[s.id] = []; });
  LESSONS.forEach(function (l) {
    LESSON_BY_ID[l.id] = l;
    if (LESSONS_BY_SUBJECT[l.subjectId]) LESSONS_BY_SUBJECT[l.subjectId].push(l);
    LESSON_BY_WEEK_SUBJECT[l.week + ':' + l.subjectId] = l;
      TOTAL_CARDS += (l.flashcards || []).length;
    TOTAL_QUESTIONS += (l.quiz || []).length;
  });

  var ARTICLES = (KNOWLEDGE && KNOWLEDGE.articles) ? KNOWLEDGE.articles.slice().sort(function (a, b) {
    return (a.order || 99) - (b.order || 99);
  }) : [];
  var ARTICLE_BY_ID = {};
  ARTICLES.forEach(function (a) { ARTICLE_BY_ID[a.id] = a; });

  function subjectColorVars(subj) {
    return '--c1:' + (subj ? subj.color : '#6d28d9') + ';--c2:' + (subj ? subj.color2 : '#db2777');
  }

  /* ==========================================================================
   * ۳) وضعیت برنامه (localStorage) — پیشرفت، فلش‌کارت‌ها، بانک غلط‌ها، نشان‌ها
   * ======================================================================== */

  var storageOK = true;
  var state = null;

  function defaultState() {
    return {
      version: 1,
      createdAt: new Date().toISOString(),
      settings: { timerOn: true },
      lessons: {},     /* lessonId -> { read, readAt, cards:{idx:{box,due,last,reviews}}, quiz:{best,attempts,history}, lastAttempt, weak } */
      mistakes: {},    /* "lessonId:qIdx" -> { lessonId, qIdx, misses, lastAt } */
      bookmarks: [],   /* ["lesson:ai-1", "summary:ai-1", "article:kb-msp"] */
      studyDays: {},   /* "YYYY-MM-DD" -> تعداد فعالیت */
      quizHistory: []  /* آخرین آزمون‌های کوتاه/بانک/سریع (حداکثر ۲۰) */
    };
  }

  function normalizeLessonState(ls) {
    ls = ls && typeof ls === 'object' ? ls : {};
    var q = ls.quiz && typeof ls.quiz === 'object' ? ls.quiz : {};
    var out = {
      read: !!ls.read,
      readAt: ls.readAt || null,
      cards: {},
      quiz: {
        best: (typeof q.best === 'number' && isFinite(q.best)) ? q.best : null,
        attempts: (typeof q.attempts === 'number') ? q.attempts : 0,
        history: Array.isArray(q.history) ? q.history.slice(0, 20) : []
      },
      lastAttempt: ls.lastAttempt || null,
      weak: Array.isArray(ls.weak) ? ls.weak.filter(function (n) { return typeof n === 'number'; }) : []
    };
    if (ls.cards && typeof ls.cards === 'object') {
      Object.keys(ls.cards).forEach(function (k) {
        var c = ls.cards[k];
        if (!c || typeof c !== 'object') return;
        var box = clamp(parseInt(c.box, 10) || 1, 1, 5);
        if (typeof c.due !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(c.due)) return;
        out.cards[k] = { box: box, due: c.due, last: c.last || null, reviews: parseInt(c.reviews, 10) || 0 };
      });
    }
    return out;
  }

  function mergeDefaults(obj) {
    var base = defaultState();
    if (!obj || typeof obj !== 'object') return base;
    if (obj.createdAt) base.createdAt = obj.createdAt;
    if (obj.settings && typeof obj.settings === 'object') {
      base.settings.timerOn = obj.settings.timerOn !== false;
    }
    if (obj.lessons && typeof obj.lessons === 'object') {
      Object.keys(obj.lessons).forEach(function (k) {
        if (LESSON_BY_ID[k]) base.lessons[k] = normalizeLessonState(obj.lessons[k]);
      });
    }
    if (obj.mistakes && typeof obj.mistakes === 'object') {
      Object.keys(obj.mistakes).forEach(function (k) {
        var m = obj.mistakes[k];
        if (!m) return;
        var lid = m.lessonId, qi = m.qIdx;
        var lesson = LESSON_BY_ID[lid];
        if (!lesson || !lesson.quiz || !lesson.quiz[qi]) return;
        base.mistakes[k] = {
          lessonId: lid, qIdx: qi,
          misses: Math.max(1, parseInt(m.misses, 10) || 1),
          lastAt: m.lastAt || null
        };
      });
    }
    if (Array.isArray(obj.bookmarks)) {
      obj.bookmarks.forEach(function (k) {
        if (typeof k !== 'string') return;
        var p = k.split(':');
        var ok = (p[0] === 'lesson' && LESSON_BY_ID[p[1]]) ||
          (p[0] === 'summary' && LESSON_BY_ID[p[1]]) ||
          (p[0] === 'article' && ARTICLE_BY_ID[p[1]]);
        if (ok && base.bookmarks.indexOf(k) === -1) base.bookmarks.push(k);
      });
    }
    if (obj.studyDays && typeof obj.studyDays === 'object') {
      Object.keys(obj.studyDays).forEach(function (k) {
        if (/^\d{4}-\d{2}-\d{2}$/.test(k)) base.studyDays[k] = Math.max(1, parseInt(obj.studyDays[k], 10) || 1);
      });
    }
    if (Array.isArray(obj.quizHistory)) base.quizHistory = obj.quizHistory.slice(0, 20);
    return base;
  }

  function loadState() {
    try {
      var raw = win.localStorage.getItem(STORAGE_KEY);
      if (raw) return mergeDefaults(JSON.parse(raw));
    } catch (e) { storageOK = false; }
    return defaultState();
  }

  function saveState() {
    try {
      win.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) { storageOK = false; }
  }

  function getLessonState(lessonId, create) {
    var ls = state.lessons[lessonId];
    if (!ls && create) {
      ls = normalizeLessonState({});
      state.lessons[lessonId] = ls;
    }
    return ls || null;
  }

  function markStudy() {
    var t = todayISO();
    state.studyDays[t] = (state.studyDays[t] || 0) + 1;
  }

  /* ------------------------------- توالی مطالعه ---------------------------- */

  function computeStreak() {
    var days = state.studyDays || {};
    var iso = todayISO();
    if (!days[iso]) {
      iso = addDaysISO(iso, -1);
      if (!days[iso]) return 0;
    }
    var count = 0;
    while (days[iso]) {
      count++;
      iso = addDaysISO(iso, -1);
    }
    return count;
  }

  /* --------------------------------- تسلط --------------------------------- */

  function cardState(lid, idx) {
    var ls = state.lessons[lid];
    if (!ls || !ls.cards) return null;
    return ls.cards[String(idx)] || null;
  }

  function cardValue(cs) { return cs ? cs.box / 5 : 0; }

  function lessonMastery(lesson) {
    var ls = state.lessons[lesson.id];
    var readPart = (ls && ls.read) ? 1 : 0;
    var cards = lesson.flashcards || [];
    var sum = 0;
    for (var i = 0; i < cards.length; i++) sum += cardValue(cardState(lesson.id, i));
    var cardPart = cards.length ? (sum / cards.length) : 0;
    var quizPart = (ls && ls.quiz && typeof ls.quiz.best === 'number') ? (ls.quiz.best / 100) : 0;
    return Math.round((readPart * 0.2 + cardPart * 0.4 + quizPart * 0.4) * 100);
  }

  function subjectMastery(subjectId) {
    var list = LESSONS_BY_SUBJECT[subjectId] || [];
    if (!list.length) return 0;
    var sum = 0;
    list.forEach(function (l) { sum += lessonMastery(l); });
    return Math.round(sum / list.length);
  }

  function overallMastery() {
    var totalW = 0, sum = 0;
    SUBJECTS.forEach(function (s) {
      sum += subjectMastery(s.id) * s.coefficient;
      totalW += s.coefficient;
    });
    return totalW ? Math.round(sum / totalW) : 0;
  }

  function lessonQuizAvg() {
    var vals = [];
    LESSONS.forEach(function (l) {
      var ls = state.lessons[l.id];
      if (ls && ls.quiz && typeof ls.quiz.best === 'number') vals.push(ls.quiz.best);
    });
    if (!vals.length) return null;
    var s = 0; vals.forEach(function (v) { s += v; });
    return Math.round(s / vals.length);
  }

  function cardsMasteredCount() {
    var n = 0;
    LESSONS.forEach(function (l) {
      (l.flashcards || []).forEach(function (c, i) {
        var cs = cardState(l.id, i);
        if (cs && cs.box >= 4) n++;
      });
    });
    return n;
  }

  /* -------------------------------- لایتنر -------------------------------- */

  function isCardDue(lid, idx) {
    var cs = cardState(lid, idx);
    if (!cs) return true; /* کارت جدید */
    return cs.due <= todayISO();
  }

  function cardsDueList(subjectId) {
    var out = [];
    LESSONS.forEach(function (l) {
      if (subjectId && l.subjectId !== subjectId) return;
      (l.flashcards || []).forEach(function (c, i) {
        if (isCardDue(l.id, i)) out.push({ l: l.id, i: i, cs: cardState(l.id, i) });
      });
    });
    return out;
  }

  function cardsDueCount() { return cardsDueList(null).length; }

  function nextDueDate() {
    var min = null;
    LESSONS.forEach(function (l) {
      (l.flashcards || []).forEach(function (c, i) {
        var cs = cardState(l.id, i);
        if (cs && (!min || cs.due < min)) min = cs.due;
      });
    });
    return min;
  }

  function rateCard(lid, idx, rating) {
    var ls = getLessonState(lid, true);
    var key = String(idx);
    var prev = ls.cards[key] || null;
    var box;
    if (rating === 'know') box = prev ? Math.min(5, prev.box + 1) : 2;
    else if (rating === 'review') box = prev ? Math.max(1, prev.box - 1) : 1;
    else box = 1; /* سخت بود */
    var today = todayISO();
    ls.cards[key] = {
      box: box,
      due: addDaysISO(today, BOX_INTERVAL[box]),
      last: today,
      reviews: (prev ? prev.reviews : 0) + 1
    };
    markStudy();
    saveState();
    return ls.cards[key];
  }

  /* ------------------------------ برنامهٔ ۱۸ هفته --------------------------- */

  function patternAt(dayIndex) {
    var pat = CONTENT ? CONTENT.weeklyPattern : [];
    var dow = (6 + dayIndex) % 7; /* ۰=شنبه ... ۶=جمعه */
    for (var i = 0; i < pat.length; i++) if (pat[i].day === dow) return pat[i];
    return { day: dow, dayFa: '', subjectId: null, kind: 'rest', note: '' };
  }

  function dateForSlot(week, dayIndex) {
    return addDaysISO(META.startDate, (week - 1) * 7 + dayIndex);
  }

  function slotFor(week, dayIndex) {
    var p = patternAt(dayIndex);
    var iso = dateForSlot(week, dayIndex);
    var lesson = (p.subjectId) ? (LESSON_BY_WEEK_SUBJECT[week + ':' + p.subjectId] || null) : null;
    return { week: week, dayIndex: dayIndex, date: iso, pattern: p, subjectId: p.subjectId, kind: p.kind, lesson: lesson };
  }

  function weekInfoForDate(iso) {
    var diff = dayDiffISO(META.startDate, iso);
    if (diff < 0) return null;
    var week = Math.floor(diff / 7) + 1;
    if (week > META.totalWeeks) return null;
    return { week: week, dayIndex: diff % 7 };
  }

  function isLessonDone(l) {
    if (!l) return false;
    var ls = state.lessons[l.id];
    return !!(ls && ls.read && ls.quiz && typeof ls.quiz.best === 'number');
  }

  function firstUndoneLesson() {
    for (var i = 0; i < LESSONS.length; i++) if (!isLessonDone(LESSONS[i])) return LESSONS[i];
    return null;
  }

  /* درس بعدی طبق تقویم ۱۸ هفته‌ای (شنبه ۱۲ دی ۱۴۰۵ = 2027-01-02) */
  function getNextScheduled(today) {
    today = today || todayISO();
    var startISO = META.startDate;
    var cur = (today < startISO) ? startISO : today;
    var diff = dayDiffISO(startISO, cur);
    var maxDays = META.totalWeeks * 7;
    for (var d = diff; d < maxDays; d++) {
      var week = Math.floor(d / 7) + 1;
      var di = d % 7;
      var slot = slotFor(week, di);
      if (!slot.subjectId) continue;
      if (slot.lesson) {
        if (!isLessonDone(slot.lesson)) return { slot: slot, lesson: slot.lesson, behind: false };
      } else {
        var undone = firstUndoneLesson();
        if (undone) return { slot: slot, lesson: undone, behind: true };
        return { slot: slot, lesson: null, placeholder: true };
      }
    }
    var undone2 = firstUndoneLesson();
    if (undone2) return { slot: null, lesson: undone2, behind: true };
    return { slot: null, lesson: null, allDone: true };
  }

  function getTodayPlan(today) {
    today = today || todayISO();
    if (today < META.startDate) return { status: 'before' };
    var wi = weekInfoForDate(today);
    if (!wi) return { status: 'after' };
    return { status: 'during', slot: slotFor(wi.week, wi.dayIndex), week: wi.week, dayIndex: wi.dayIndex };
  }

  /* ------------------------- بانک غلط‌ها و نشان‌ها -------------------------- */

  function mistakeKey(lid, qi) { return lid + ':' + qi; }

  function mistakeCount() { return Object.keys(state.mistakes || {}).length; }

  function mistakeList(subjectId) {
    var out = [];
    Object.keys(state.mistakes || {}).forEach(function (k) {
      var m = state.mistakes[k];
      var lesson = LESSON_BY_ID[m.lessonId];
      if (!lesson) return;
      if (subjectId && subjectId !== 'all' && lesson.subjectId !== subjectId) return;
      out.push({ key: k, lessonId: m.lessonId, qIdx: m.qIdx, misses: m.misses, lastAt: m.lastAt, lesson: lesson, question: lesson.quiz[m.qIdx] });
    });
    out.sort(function (a, b) {
      if (b.misses !== a.misses) return b.misses - a.misses;
      return (b.lastAt || '').localeCompare(a.lastAt || '');
    });
    return out;
  }

  function addMistake(lid, qi) {
    var k = mistakeKey(lid, qi);
    var m = state.mistakes[k] || { lessonId: lid, qIdx: qi, misses: 0, lastAt: null };
    m.misses += 1;
    m.lastAt = new Date().toISOString();
    state.mistakes[k] = m;
  }

  function clearMistake(lid, qi) {
    var k = mistakeKey(lid, qi);
    if (state.mistakes[k]) delete state.mistakes[k];
  }

  function isBookmarked(key) { return state.bookmarks.indexOf(key) !== -1; }

  function toggleBookmark(key) {
    var i = state.bookmarks.indexOf(key);
    if (i === -1) state.bookmarks.push(key); else state.bookmarks.splice(i, 1);
    saveState();
    return i === -1;
  }

  /* ==========================================================================
   * ۴) ایندکس جست‌وجوی آفلاین (کلاس + خلاصه + فلش‌کارت + سؤال + دانش‌نامه)
   * ======================================================================== */

  var searchIndex = null;

  function blockText(b) {
    if (!b) return '';
    var out = [];
    if (b.text) out.push(b.text);
    if (b.title) out.push(b.title);
    if (b.items) out.push(b.items.join(' '));
    if (b.head) out.push(b.head.join(' '));
    if (b.rows) b.rows.forEach(function (r) { out.push(r.join(' ')); });
    return out.join(' ');
  }

  var TYPE_LABEL = { lesson: 'درس', summary: 'خلاصهٔ یک‌دقیقه‌ای', flashcard: 'فلش‌کارت', question: 'سؤال آزمون', article: 'دانش‌نامه' };
  var TYPE_ICON = { lesson: '📖', summary: '✨', flashcard: '🃏', question: '📝', article: '🗂' };
  var TYPE_ORDER = { article: 0, lesson: 1, summary: 2, flashcard: 3, question: 4 };
  var TYPE_WEIGHT = { article: 5, lesson: 6, summary: 4, flashcard: 3, question: 2 };

  function buildSearchIndex() {
    if (searchIndex) return searchIndex;
    var idx = [];
    LESSONS.forEach(function (l) {
      var subj = SUBJECT_BY_ID[l.subjectId] || { title: '' };
      var parts = [l.title, l.subtitle].concat(l.objectives || []);
      (l.sections || []).forEach(function (b) { parts.push(blockText(b)); });
      (l.terms || []).forEach(function (t) { parts.push(t.fa + ' ' + t.en + ' ' + t.meaning); });
      idx.push({
        type: 'lesson', id: 'lesson:' + l.id, title: l.title,
        path: subj.title + ' • هفتهٔ ' + faNum(l.week),
        text: parts.join(' '), target: '#/lesson/' + l.id + '/teach'
      });
      var sumParts = (l.goldenPoints || []).slice();
      (l.terms || []).forEach(function (t) { sumParts.push(t.fa + ' (' + t.en + '): ' + t.meaning); });
      idx.push({
        type: 'summary', id: 'summary:' + l.id, title: 'خلاصه و نکات طلایی — ' + l.title,
        path: subj.title + ' • هفتهٔ ' + faNum(l.week),
        text: sumParts.join(' '), target: '#/lesson/' + l.id + '/summary'
      });
      (l.flashcards || []).forEach(function (c, i) {
        idx.push({
          type: 'flashcard', id: 'card:' + l.id + ':' + i, title: truncate(c.front, 110),
          path: subj.title + ' • فلش‌کارت ' + faNum(i + 1) + ' — ' + truncate(l.title, 40),
          text: c.front + ' ' + c.back, target: '#/lesson/' + l.id + '/cards'
        });
      });
      (l.quiz || []).forEach(function (q, i) {
        idx.push({
          type: 'question', id: 'q:' + l.id + ':' + i, title: truncate(q.q, 110),
          path: subj.title + ' • سؤال ' + faNum(i + 1) + ' — ' + truncate(l.title, 40),
          text: q.q + ' ' + q.options.join(' ') + ' ' + (q.explanation || ''), target: '#/lesson/' + l.id + '/quiz'
        });
      });
    });
    ARTICLES.forEach(function (a) {
      var parts = [a.title, a.titleFa || '', a.summary || '', (a.tags || []).join(' ')];
      (a.sections || []).forEach(function (s) {
        parts.push(s.title || '');
        (s.blocks || []).forEach(function (b) { parts.push(blockText(b)); });
      });
      idx.push({
        type: 'article', id: 'article:' + a.id,
        title: a.title + (a.titleFa ? ' — ' + a.titleFa : ''),
        path: 'دانش‌نامه‌های کاری و فنی' + (a.status === 'placeholder' ? ' • قالب آماده' : ''),
        text: parts.join(' '), target: '#/article/' + a.id
      });
    });
    idx.forEach(function (e) {
      e.plain = e.text.replace(/\s+/g, ' ').trim();
      e.plainNorm = normalizeFa(e.plain);
      e.titleNorm = normalizeFa(e.title);
    });
    searchIndex = idx;
    return idx;
  }

  function countOcc(hay, needle) {
    var n = 0, i = 0;
    while (true) {
      var p = hay.indexOf(needle, i);
      if (p === -1) break;
      n++; i = p + needle.length;
      if (n > 10) break;
    }
    return n;
  }

  function searchAll(query) {
    var q = normalizeFa(query);
    if (!q) return [];
    var tokens = q.split(' ').filter(function (t) { return t.length > 0; });
    if (!tokens.length) return [];
    var idx = buildSearchIndex();
    var results = [];
    idx.forEach(function (e) {
      var hay = e.titleNorm + ' ' + e.plainNorm;
      for (var i = 0; i < tokens.length; i++) if (hay.indexOf(tokens[i]) === -1) return;
      var score = TYPE_WEIGHT[e.type] || 0;
      tokens.forEach(function (t) {
        if (e.titleNorm.indexOf(t) === 0) score += 10;
        else if (e.titleNorm.indexOf(t) !== -1) score += 6;
      });
      score += Math.min(3, countOcc(hay, tokens[0]));
      results.push({ entry: e, score: score, tokens: tokens });
    });
    results.sort(function (a, b) { return b.score - a.score; });
    return results;
  }

  function makeSnippet(entry, tokens, maxLen) {
    var plain = entry.plain, norm = entry.plainNorm;
    var pos = -1;
    for (var i = 0; i < tokens.length && pos === -1; i++) pos = norm.indexOf(tokens[i]);
    if (pos === -1) pos = 0;
    var start = Math.max(0, pos - 45);
    var end = Math.min(plain.length, pos + (maxLen || 170));
    var slice = plain.slice(start, end);
    var html = esc(slice);
    tokens.forEach(function (t) {
      if (!t) return;
      var re = new RegExp(escapeReg(esc(t)), 'gi');
      html = html.replace(re, function (m) { return '<mark>' + m + '</mark>'; });
    });
    return (start > 0 ? '… ' : '') + html + (end < plain.length ? ' …' : '');
  }

  /* ==========================================================================
   * ۵) نمایش — ابزارهای مشترک HTML
   * ======================================================================== */

  function isReadMode() {
    return (typeof document !== 'undefined') && document.body.classList.contains('read-mode');
  }

  function barHtml(value, thin) {
    var v = clamp(Math.round(value), 0, 100);
    return '<div class="bar' + (thin ? ' thin' : '') + '" role="progressbar" aria-valuenow="' + v + '" aria-valuemin="0" aria-valuemax="100"><i style="width:' + v + '%"></i></div>';
  }

  function bookmarkBtn(key, label) {
    var on = isBookmarked(key);
    return '<button class="btn btn-sm bookmark-btn' + (on ? ' active' : '') + '" type="button" data-action="bookmark-toggle" data-key="' + esc(key) + '" aria-pressed="' + (on ? 'true' : 'false') + '" title="' + (on ? 'حذف از نشان‌شده‌ها' : 'افزودن به نشان‌شده‌ها') + '">' + (on ? '★' : '☆') + ' ' + esc(label) + '</button>';
  }

  /* ==========================================================================
   * ۵.۵) لایهٔ تصویری — دیاگرام‌های SVG درسی (نسخهٔ ۳)
   * --------------------------------------------------------------------------
   * همهٔ رنگ‌ها از متغیرهای CSS پوسته (--vz-*) می‌آیند تا هر دیاگرام در پوستهٔ
   * روشن (Swiss Paper) و تیره (Obsidian Calm) تیز و خوانا بماند. هیچ فایل یا
   * درخواست بیرونی در کار نیست؛ همه‌چیز SVG درون‌خطی است.
   * ======================================================================== */

  function vzBox(x, y, w, h, rx, colorVar, fillOp, strokeW) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" style="fill:var(' + colorVar + ');fill-opacity:' + fillOp + ';stroke:var(' + colorVar + ');stroke-width:' + (strokeW || 1.6) + '"></rect>';
  }

  function vzPanel(x, y, w, h, rx) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" style="fill:var(--vz-panel);fill-opacity:.62;stroke:var(--vz-border);stroke-width:1.4"></rect>';
  }

  function vzText(x, y, cls, txt, anchor, extra) {
    return '<text class="' + cls + '" x="' + x + '" y="' + y + '"' + (anchor ? ' text-anchor="' + anchor + '"' : '') + (extra ? ' ' + extra : '') + '>' + esc(txt) + '</text>';
  }

  function vzMarker(id, colorVar) {
    return '<marker id="' + id + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0 0 L10 5 L0 10 z" style="fill:var(' + colorVar + ')"></path></marker>';
  }

  function vzPolar(cx, cy, r, deg) {
    var a = deg * Math.PI / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  }

  function vzArc(cx, cy, r, a1, a2) {
    var p1 = vzPolar(cx, cy, r, a1), p2 = vzPolar(cx, cy, r, a2);
    var large = Math.abs(a2 - a1) > 180 ? 1 : 0;
    return 'M' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) + ' A' + r + ' ' + r + ' 0 ' + large + ' 1 ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1);
  }

  /* ---------- ۱) مقایسهٔ پشته‌ای OSI هفت‌لایه و TCP/IP چهارلایه ---------- */
  function osiTcpSvg() {
    var layers = [
      { n: 7, fa: 'کاربرد', en: 'Application', pdu: 'داده', g: 'indigo' },
      { n: 6, fa: 'نمایش', en: 'Presentation', pdu: 'داده', g: 'indigo' },
      { n: 5, fa: 'نشست', en: 'Session', pdu: 'داده', g: 'indigo' },
      { n: 4, fa: 'انتقال', en: 'Transport', pdu: 'سگمنت', g: 'emerald' },
      { n: 3, fa: 'شبکه', en: 'Network', pdu: 'بسته', g: 'amber' },
      { n: 2, fa: 'داده‌پیوند', en: 'Data Link', pdu: 'فریم', g: 'rose' },
      { n: 1, fa: 'فیزیکی', en: 'Physical', pdu: 'بیت', g: 'rose' }
    ];
    var y0 = 46, rh = 58, step = 64, osiX = 420, osiW = 310;
    var tcpX = 20, tcpW = 280;
    var tcp = [
      { y: 46, h: 186, g: 'indigo', lines: [
        { dy: -30, cls: 't-h', txt: 'لایهٔ کاربرد' },
        { dy: -8, cls: 't-en vz-opt', txt: 'Application', dir: true },
        { dy: 16, cls: 't-proto vz-opt', txt: 'HTTP · DNS · SMTP · FTP', dir: true },
        { dy: 42, cls: 't-c', txt: 'داده / پیام' }
      ], cy: 139 },
      { y: 238, h: 58, g: 'emerald', lines: [
        { dy: -3, cls: 't-h', txt: 'انتقال' },
        { dy: 15, cls: 't-en', txt: 'TCP · UDP', dir: true }
      ], cy: 267 },
      { y: 302, h: 58, g: 'amber', lines: [
        { dy: -3, cls: 't-h', txt: 'اینترنت' },
        { dy: 15, cls: 't-en', txt: 'IP · ICMP · ARP', dir: true }
      ], cy: 331 },
      { y: 366, h: 122, g: 'rose', lines: [
        { dy: -22, cls: 't-h', txt: 'دسترسی به شبکه' },
        { dy: 2, cls: 't-en vz-opt', txt: 'Network Access', dir: true },
        { dy: 24, cls: 't-proto vz-opt', txt: 'Ethernet · Wi-Fi', dir: true },
        { dy: 48, cls: 't-c', txt: 'فریم / بیت' }
      ], cy: 427 }
    ];
    var mapToTcp = [139, 139, 139, 267, 331, 427, 427];
    var out = vzText(575, 30, 't-h2', 'مدل OSI — ۷ لایه', 'middle') +
      vzText(160, 30, 't-h2', 'مدل TCP/IP — ۴ لایه', 'middle');
    tcp.forEach(function (b) {
      out += vzBox(tcpX, b.y, tcpW, b.h, 16, '--vz-' + b.g, 0.15, 2);
      var cy = b.y + b.h / 2;
      b.lines.forEach(function (l) {
        out += vzText(160, cy + l.dy, l.cls, l.txt, 'middle', l.dir ? 'direction="ltr"' : '');
      });
    });
    layers.forEach(function (L, i) {
      var cy = y0 + i * step + rh / 2;
      var tcy = mapToTcp[i];
      out += '<path d="M' + (osiX) + ' ' + cy + ' C ' + (osiX - 46) + ' ' + cy + ', ' + (tcpX + tcpW + 42) + ' ' + tcy + ', ' + (tcpX + tcpW) + ' ' + tcy + '" style="fill:none;stroke:var(--vz-' + L.g + ');stroke-width:2;stroke-opacity:.85"></path>';
      out += '<circle cx="' + osiX + '" cy="' + cy + '" r="3.5" style="fill:var(--vz-' + L.g + ')"></circle>';
      out += '<circle cx="' + (tcpX + tcpW) + '" cy="' + tcy + '" r="3.5" style="fill:var(--vz-' + L.g + ')"></circle>';
    });
    layers.forEach(function (L, i) {
      var y = y0 + i * step, cy = y + rh / 2;
      out += vzBox(osiX, y, osiW, rh, 12, '--vz-' + L.g, 0.14, 1.6);
      out += '<circle cx="704" cy="' + cy + '" r="19" style="fill:var(--vz-panel);stroke:var(--vz-' + L.g + ');stroke-width:2"></circle>';
      out += vzText(704, cy + 7, 't-num', faNum(L.n), 'middle');
      out += vzText(676, cy - 1, 't-h', L.fa, 'start');
      out += vzText(676, cy + 16, 't-en vz-opt', L.en, 'end', 'direction="ltr"');
      out += '<rect class="vz-opt" x="432" y="' + (cy - 13) + '" width="74" height="26" rx="13" style="fill:var(--vz-panel);fill-opacity:.8;stroke:var(--vz-border);stroke-width:1"></rect>';
      out += vzText(469, cy + 5, 't-c vz-opt', L.pdu, 'middle');
    });
    return '<svg class="viz-svg" viewBox="0 0 760 502" role="img" aria-label="نمودار مقایسهٔ هفت لایهٔ OSI و چهار لایهٔ TCP/IP">' + out + '</svg>';
  }

  /* ---------- ۲) پشتهٔ فشردهٔ TCP/IP برای دانش‌نامه‌ها ---------- */
  function tcpipSvg() {
    var rows = [
      { n: 4, fa: 'لایهٔ کاربرد', sub: 'Application · HTTP · DNS · SMTP', pdu: 'داده', g: 'indigo' },
      { n: 3, fa: 'انتقال', sub: 'Transport · TCP · UDP', pdu: 'سگمنت', g: 'emerald' },
      { n: 2, fa: 'اینترنت', sub: 'Internet · IP · ICMP · ARP', pdu: 'بسته', g: 'amber' },
      { n: 1, fa: 'دسترسی به شبکه', sub: 'Network Access · Ethernet · Wi-Fi', pdu: 'فریم/بیت', g: 'rose' }
    ];
    var out = '<defs>' + vzMarker('vz-tcp-arr', '--vz-indigo') + '</defs>';
    out += '<path d="M84 34 V270" style="fill:none;stroke:var(--vz-indigo);stroke-width:2.4;stroke-dasharray:4 5" marker-end="url(#vz-tcp-arr)"></path>';
    out += vzText(84, 296, 't-s', 'بسته‌بندی داده', 'middle');
    rows.forEach(function (r, i) {
      var y = 22 + i * 68, h = 58, cy = y + h / 2;
      out += vzBox(112, y, 476, h, 14, '--vz-' + r.g, 0.14, 1.8);
      out += '<circle cx="554" cy="' + cy + '" r="18" style="fill:var(--vz-panel);stroke:var(--vz-' + r.g + ');stroke-width:2"></circle>';
      out += vzText(554, cy + 7, 't-num', faNum(r.n), 'middle');
      out += vzText(526, cy - 2, 't-h', r.fa, 'start');
      out += vzText(526, cy + 16, 't-en', r.sub, 'end', 'direction="ltr"');
      out += '<rect x="124" y="' + (cy - 13) + '" width="82" height="26" rx="13" style="fill:var(--vz-panel);fill-opacity:.85;stroke:var(--vz-border);stroke-width:1"></rect>';
      out += vzText(165, cy + 5, 't-c', r.pdu, 'middle');
    });
    return '<svg class="viz-svg" viewBox="0 0 620 308" role="img" aria-label="نمودار چهار لایهٔ TCP/IP با پروتکل‌ها و واحد دادهٔ هر لایه">' + out + '</svg>';
  }

  /* ---------- ۳) کارت بصری پشته (LIFO) در برابر صف (FIFO) ---------- */
  function stackQueueSvg() {
    var out = '<defs>' + vzMarker('vz-sq-arr-i', '--vz-indigo') + vzMarker('vz-sq-arr-e', '--vz-emerald') + '</defs>';
    // پشته (راست)
    out += vzPanel(392, 8, 356, 314, 20);
    out += vzText(570, 40, 't-h', 'پشته (Stack)', 'middle');
    out += vzText(570, 62, 't-s', 'LIFO — آخرین ورودی، اولین خروجی', 'middle');
    out += vzText(570, 92, 't-s', 'ورود و خروج فقط از بالای پشته', 'middle');
    var stackVals = ['۴', '۳', '۲', '۱'];
    for (var i = 0; i < 4; i++) {
      var sy = 132 + i * 40;
      out += vzBox(520, sy, 100, 40, 8, '--vz-indigo', i === 0 ? 0.34 : 0.16, i === 0 ? 2.6 : 1.4);
      out += vzText(570, sy + 27, 't-num', stackVals[i], 'middle');
    }
    out += '<path d="M610 104 V130" style="fill:none;stroke:var(--vz-indigo);stroke-width:2.4" marker-end="url(#vz-sq-arr-i)"></path>';
    out += vzText(644, 122, 't-s', 'درج (push)', 'middle');
    out += '<path d="M530 130 V104" style="fill:none;stroke:var(--vz-indigo);stroke-width:2.4" marker-end="url(#vz-sq-arr-i)"></path>';
    out += vzText(492, 122, 't-s', 'حذف (pop)', 'middle');
    out += vzText(570, 310, 't-c', 'مثال: بازگشت (Undo) و پشتهٔ فراخوانی توابع', 'middle');
    // صف (چپ)
    out += vzPanel(12, 8, 356, 314, 20);
    out += vzText(190, 40, 't-h', 'صف (Queue)', 'middle');
    out += vzText(190, 62, 't-s', 'FIFO — اولین ورودی، اولین خروجی', 'middle');
    out += vzText(190, 92, 't-s', 'ورود از یک سر، خروج از سر دیگر', 'middle');
    var queueVals = ['۱', '۲', '۳', '۴'];
    for (var q = 0; q < 4; q++) {
      var qx = 74 + q * 56;
      out += vzBox(qx, 152, 56, 44, 8, '--vz-emerald', q === 0 ? 0.34 : 0.16, q === 0 ? 2.6 : 1.4);
      out += vzText(qx + 28, 181, 't-num', queueVals[q], 'middle');
    }
    out += '<path d="M352 174 H300" style="fill:none;stroke:var(--vz-emerald);stroke-width:2.4" marker-end="url(#vz-sq-arr-e)"></path>';
    out += vzText(316, 142, 't-s', 'ورود (enqueue)', 'middle');
    out += '<path d="M66 174 H34" style="fill:none;stroke:var(--vz-emerald);stroke-width:2.4" marker-end="url(#vz-sq-arr-e)"></path>';
    out += vzText(72, 142, 't-s', 'خروج (dequeue)', 'middle');
    out += vzText(190, 236, 't-s', 'خروج از سمت چپ و ورود از سمت راست', 'middle');
    out += vzText(190, 310, 't-c', 'مثال: صف چاپگر و صف پیام‌های سیستم', 'middle');
    return '<svg class="viz-svg" viewBox="0 0 760 330" role="img" aria-label="مقایسهٔ پشته با رفتار LIFO و صف با رفتار FIFO">' + out + '</svg>';
  }

  /* ---------- ۴) درخت جست‌وجوی دودویی و سه پیمایش ---------- */
  function bstSvg() {
    var nodes = { '8': [380, 44], '3': [230, 106], '10': [520, 106], '1': [150, 168], '6': [300, 168], '14': [560, 168], '4': [255, 230], '7': [345, 230], '13': [505, 230] };
    var edges = [['8', '3'], ['8', '10'], ['3', '1'], ['3', '6'], ['6', '4'], ['6', '7'], ['10', '14'], ['14', '13']];
    var out = '';
    edges.forEach(function (e) {
      var a = nodes[e[0]], b = nodes[e[1]];
      out += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" style="stroke:var(--vz-indigo);stroke-width:2.2;stroke-opacity:.45"></line>';
    });
    Object.keys(nodes).forEach(function (k) {
      var p = nodes[k];
      out += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="22" style="fill:var(--vz-panel);stroke:var(--vz-indigo);stroke-width:2.4"></circle>';
      out += vzText(p[0], p[1] + 7, 't-num', faNum(k), 'middle');
    });
    function seqRow(y, title, sub, nums, hi) {
      var s = vzText(744, y + 15, 't-h2', title, 'start');
      s += vzText(744, y + 32, 't-s', sub, 'start');
      nums.forEach(function (n, k) {
        var cx = 444 - k * 44;
        s += '<rect x="' + (cx - 20) + '" y="' + y + '" width="40" height="32" rx="9" style="fill:var(' + (hi ? '--vz-emerald' : '--vz-panel') + ');fill-opacity:' + (hi ? '.22' : '.7') + ';stroke:var(' + (hi ? '--vz-emerald' : '--vz-border') + ');stroke-width:' + (hi ? '2' : '1.4') + '"></rect>';
        s += vzText(cx, y + 22, 't-chip', faNum(n), 'middle');
      });
      return s;
    }
    out += seqRow(292, 'پیش‌ترتیب (Pre-order)', 'ریشه ← چپ ← راست', [8, 3, 1, 6, 4, 7, 10, 14, 13], false);
    out += seqRow(346, 'میان‌ترتیب (In-order)', 'چپ ← ریشه ← راست  ✓ خروجی مرتب', [1, 3, 4, 6, 7, 8, 10, 13, 14], true);
    out += seqRow(400, 'پس‌ترتیب (Post-order)', 'چپ ← راست ← ریشه', [1, 4, 7, 6, 3, 13, 14, 10, 8], false);
    return '<svg class="viz-svg" viewBox="0 0 760 448" role="img" aria-label="درخت جست‌وجوی دودویی با سه پیمایش پیش‌ترتیب، میان‌ترتیب و پس‌ترتیب">' + out + '</svg>';
  }

  /* ---------- ۵) چرخهٔ عمر نرم‌افزار: آبشاری در برابر چابک/اسکرام ---------- */
  function sdlcSvg() {
    var out = '<defs>' + vzMarker('vz-sdlc-arr-i', '--vz-indigo') + vzMarker('vz-sdlc-arr-e', '--vz-emerald') + vzMarker('vz-sdlc-arr-r', '--vz-rose') + '</defs>';
    // پنل اسکرام (چپ)
    out += vzPanel(8, 8, 372, 340, 20);
    out += vzText(194, 36, 't-h', 'چابک / اسکرام', 'middle');
    out += vzText(194, 56, 't-s', 'دوره‌های کوتاه با بازخورد پیوسته', 'middle');
    var cx = 194, cy = 204, r = 70;
    out += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" style="fill:none;stroke:var(--vz-border);stroke-width:1.6;stroke-dasharray:3 6"></circle>';
    [-45, 45, 135, 225].forEach(function (mid) {
      out += '<path d="' + vzArc(cx, cy, r, mid - 26, mid + 26) + '" style="fill:none;stroke:var(--vz-emerald);stroke-width:2.6" marker-end="url(#vz-sdlc-arr-e)"></path>';
    });
    var pills = [
      { x: cx, y: cy - r, t: 'برنامه‌ریزی' },
      { x: cx + r, y: cy, t: 'توسعه' },
      { x: cx, y: cy + r, t: 'بازبینی' },
      { x: cx - r, y: cy, t: 'بازنگری' }
    ];
    pills.forEach(function (p) {
      out += '<rect x="' + (p.x - 50) + '" y="' + (p.y - 16) + '" width="100" height="32" rx="16" style="fill:var(--vz-emerald);fill-opacity:.18;stroke:var(--vz-emerald);stroke-width:2"></rect>';
      out += vzText(p.x, p.y + 5, 't-chip', p.t, 'middle');
    });
    out += vzText(194, 316, 't-c', 'هر اسپرینت: ۱ تا ۴ هفته · خروجی = افزایش قابل‌ارائه', 'middle');
    out += vzText(194, 336, 't-c', 'بک‌لاگ محصول → دموی پایان اسپرینت → بازنگری', 'middle');

    // پنل آبشاری (راست)
    out += vzPanel(392, 8, 356, 340, 20);
    out += vzText(570, 36, 't-h', 'آبشاری (Waterfall)', 'middle');
    out += vzText(570, 56, 't-s', 'مرحله‌به‌مرحله — بازگشت به عقب گران است', 'middle');
    var steps = ['نیازمندی‌ها', 'طراحی', 'پیاده‌سازی', 'آزمون', 'نگهداری'];
    var ops = [0.34, 0.28, 0.23, 0.18, 0.13];
    steps.forEach(function (name, k) {
      var x = 630 - k * 30, y = 76 + k * 52;
      out += vzBox(x, y, 106, 40, 10, '--vz-indigo', ops[k], 1.8);
      out += vzText(x + 53, y + 26, 't-chip', name, 'middle');
      if (k < 4) {
        out += '<path d="M' + (x + 20) + ' ' + (y + 43) + ' L' + (x - 8) + ' ' + (y + 51) + '" style="fill:none;stroke:var(--vz-indigo);stroke-width:2.2" marker-end="url(#vz-sdlc-arr-i)"></path>';
      }
    });
    out += '<path d="M536 250 C 482 246, 484 152, 588 150" style="fill:none;stroke:var(--vz-rose);stroke-width:2.2;stroke-dasharray:5 5" marker-end="url(#vz-sdlc-arr-r)"></path>';
    out += vzText(448, 196, 't-s', 'بازگشت', 'middle');
    out += vzText(448, 214, 't-s', 'پرهزینه', 'middle');
    return '<svg class="viz-svg" viewBox="0 0 760 360" role="img" aria-label="نمودار مقایسهٔ مدل آبشاری با چرخهٔ اسکرام در اسکرام/چابک">' + out + '</svg>';
  }

  /* ---------- پوشش شکل‌ها و اتصالشان به درس‌ها و دانش‌نامه‌ها ---------- */
  var VIZ = {
    osi: {
      icon: '🗺️',
      title: 'هفت لایهٔ OSI در برابر چهار لایهٔ TCP/IP',
      sub: 'هر رنگ یک خانوادهٔ لایه است؛ خط‌ها نشان می‌دهند هر لایهٔ OSI در کدام لایهٔ TCP/IP جای می‌گیرد. بیت‌ها از پایین (فیزیکی) به بالا (کاربرد) می‌روند و در مسیر، واحد داده‌شان عوض می‌شود.',
      svg: osiTcpSvg,
      legend: '<span class="viz-leg"><i style="background:var(--vz-indigo)"></i>لایه‌های ۷ تا ۵ OSI ↔ لایهٔ کاربرد</span>' +
        '<span class="viz-leg"><i style="background:var(--vz-emerald)"></i>انتقال ↔ Transport</span>' +
        '<span class="viz-leg"><i style="background:var(--vz-amber)"></i>شبکه ↔ Internet</span>' +
        '<span class="viz-leg"><i style="background:var(--vz-rose)"></i>داده‌پیوند و فیزیکی ↔ دسترسی به شبکه</span>'
    },
    tcpip: {
      icon: '📦',
      title: 'پشتهٔ چهارلایهٔ TCP/IP و بسته‌بندی داده',
      sub: 'داده از لایهٔ کاربرد شروع می‌کند و در هر لایه، سرآیند (Header) لایهٔ خودش را می‌گیرد تا در نهایت به بیت‌های روی سیم تبدیل شود.',
      svg: tcpipSvg,
      legend: '<span class="viz-leg"><i style="background:var(--vz-indigo)"></i>کاربرد: HTTP · DNS · SMTP</span>' +
        '<span class="viz-leg"><i style="background:var(--vz-emerald)"></i>انتقال: TCP · UDP</span>' +
        '<span class="viz-leg"><i style="background:var(--vz-amber)"></i>اینترنت: IP · ICMP</span>' +
        '<span class="viz-leg"><i style="background:var(--vz-rose)"></i>دسترسی به شبکه: Ethernet · Wi-Fi</span>'
    },
    stackqueue: {
      icon: '🥞',
      title: 'پشته (LIFO) در برابر صف (FIFO)',
      sub: 'پشته مثل انبوهی از بشقاب‌هاست: فقط از بالا می‌گذاری و از بالا برمی‌داری. صف مثل صف نانوایی است: از ته صف وارد می‌شوی و از جلوی صف خارج می‌شوی.',
      svg: stackQueueSvg,
      legend: '<span class="viz-leg"><i style="background:var(--vz-indigo)"></i>پشته: push و pop از یک سر (بالا)</span>' +
        '<span class="viz-leg"><i style="background:var(--vz-emerald)"></i>صف: enqueue از یک سر، dequeue از سر دیگر</span>'
    },
    bst: {
      icon: '🌳',
      title: 'درخت جست‌وجوی دودویی (BST) و سه پیمایش',
      sub: 'در BST هر گرهٔ چپ از ریشه کوچک‌تر و هر گرهٔ راست بزرگ‌تر است؛ به همین دلیل پیمایش میان‌ترتیب همیشه خروجی مرتب می‌دهد.',
      svg: bstSvg,
      legend: '<span class="viz-leg"><i style="background:var(--vz-emerald)"></i>میان‌ترتیب (In-order) روی BST = خروجی مرتب</span>' +
        '<span class="viz-leg"><i style="background:var(--vz-indigo)"></i>پیش‌ترتیب: ریشه، چپ، راست · پس‌ترتیب: چپ، راست، ریشه</span>'
    },
    sdlc: {
      icon: '🛠️',
      title: 'چرخهٔ عمر نرم‌افزار: آبشاری در برابر چابک/اسکرام',
      sub: 'آبشاری مراحل را پشت سر هم می‌چیند و برگشت به عقب گران است؛ اسکرام کار را در اسپرینت‌های کوتاه تکرار می‌کند تا بازخورد سریع بگیرد.',
      svg: sdlcSvg,
      legend: '<span class="viz-leg"><i style="background:var(--vz-indigo)"></i>آبشاری: نیازمندی ← طراحی ← پیاده‌سازی ← آزمون ← نگهداری</span>' +
        '<span class="viz-leg"><i style="background:var(--vz-emerald)"></i>اسکرام: برنامه‌ریزی ← توسعه ← بازبینی ← بازنگری</span>'
    }
  };

  var LESSON_VIZ = {
    'net-1': ['osi'],
    'net-4': ['tcpip'],
    'dsa-1': ['stackqueue'],
    'dsa-4': ['bst'],
    'db-1': ['sdlc']
  };
  var ARTICLE_VIZ = {
    'kb-windows11': { '6': ['osi'] },
    'kb-openwrt': { '4': ['tcpip'] }
  };

  function vizFigureHtml(key) {
    var v = VIZ[key];
    if (!v) return '';
    return '<figure class="viz-fig" data-viz="' + key + '">' +
      '<figcaption class="viz-cap"><span class="viz-kicker">' + v.icon + ' نمودار بصری</span>' +
      '<strong class="viz-title">' + v.title + '</strong>' +
      '<span class="viz-sub">' + v.sub + '</span></figcaption>' +
      '<div class="viz-canvas">' + v.svg() + '</div>' +
      (v.legend ? '<div class="viz-legend">' + v.legend + '</div>' : '') +
      '</figure>';
  }
  function lessonVizHtml(lessonId) {
    return (LESSON_VIZ[lessonId] || []).map(vizFigureHtml).join('');
  }
  function articleVizHtml(articleId, sectionIdx) {
    var m = ARTICLE_VIZ[articleId];
    return (m && m[String(sectionIdx)]) ? m[String(sectionIdx)].map(vizFigureHtml).join('') : '';
  }

  /* ---------- چرخهٔ پنج‌مرحله‌ای یادگیری روی داشبورد (حلقه + گام‌ها) ---------- */
  function learningCycleHtml(lesson, overall) {
    if (!lesson) return '';
    var ls = state.lessons[lesson.id] || null;
    var cardsN = ls && ls.cards ? Object.keys(ls.cards).length : 0;
    var quizDone = !!(ls && ls.quiz && typeof ls.quiz.best === 'number');
    var weakN = ls && ls.weak ? ls.weak.length : 0;
    var read = !!(ls && ls.read);
    var done = [read, read, read && cardsN > 0, quizDone, quizDone && weakN === 0];
    var cur = -1;
    for (var i = 0; i < 5; i++) { if (!done[i]) { cur = i; break; } }
    var keys = ['teach', 'summary', 'cards', 'quiz', 'review'];
    var labels = ['آموزش از صفر', 'خلاصه و نکات طلایی', 'مرور هوشمند (لایتنر)', 'آزمون مرحله‌ای', 'مرور دوبارهٔ جواب‌ها'];
    var cx = 120, cy = 120, r = 84;
    var svg = '<svg class="cycle-svg" viewBox="0 0 240 240" role="img" aria-label="حلقهٔ چرخهٔ پنج‌مرحله‌ای یادگیری؛ تسلط کلی ' + pctStr(overall) + '؛ ' + (cur >= 0 ? ('مرحلهٔ فعلی گام ' + faNum(cur + 1)) : 'همهٔ گام‌ها انجام شده') + '">';
    for (var k = 0; k < 5; k++) {
      var st = done[k] ? 'done' : (k === cur ? 'current' : 'todo');
      svg += '<path class="cyc-arc cyc-arc--' + st + '" d="' + vzArc(cx, cy, r, -90 - 32 + k * 72, -90 - 32 + k * 72 + 64) + '"></path>';
      var np = vzPolar(cx, cy, r, -90 + k * 72);
      svg += '<circle class="cyc-node cyc-node--' + st + '" cx="' + np[0].toFixed(1) + '" cy="' + np[1].toFixed(1) + '" r="15"></circle>';
      svg += '<text class="cyc-node-t cyc-node-t--' + st + '" x="' + np[0].toFixed(1) + '" y="' + (np[1] + 5).toFixed(1) + '" text-anchor="middle">' + (done[k] ? '✓' : faNum(k + 1)) + '</text>';
    }
    svg += '<text class="cyc-center-v" x="120" y="118" text-anchor="middle">' + pctStr(overall) + '</text>';
    svg += '<text class="cyc-center-l" x="120" y="138" text-anchor="middle">تسلط کلی</text>';
    svg += '</svg>';

    var stepsHtml = '<ol class="cycle-steps">' + labels.map(function (lbl, idx) {
      var cls = done[idx] ? 'is-done' : (idx === cur ? 'is-current' : 'is-todo');
      var stTxt = done[idx] ? 'انجام شد' : (idx === cur ? 'مرحلهٔ فعلی — از اینجا ادامه بده' : 'بعدی');
      return '<li><a class="cyc-step ' + cls + '" href="#/lesson/' + lesson.id + '/' + keys[idx] + '">' +
        '<span class="cyc-step-num" aria-hidden="true">' + (done[idx] ? '✓' : faNum(idx + 1)) + '</span>' +
        '<span class="cyc-step-body"><strong>' + labels[idx] + '</strong><small>' + stTxt + '</small></span>' +
        '<span class="cyc-step-go" aria-hidden="true">←</span></a></li>';
    }).join('') + '</ol>';

    return '<section class="cycle-card" aria-labelledby="cycle-title">' +
      '<div class="cycle-ring-wrap">' + svg + '</div>' +
      '<div class="cycle-body">' +
        '<div class="cycle-head">' +
          '<span class="cycle-kicker">چرخهٔ ۵ مرحله‌ای یادگیری</span>' +
          '<h2 class="cycle-title" id="cycle-title">درس بعدی: ' + esc(lesson.title) + '</h2>' +
          '<p class="cycle-sub">هر درس را از همین پنج مرحله رد کن؛ وضعیت هر گام خودکار ذخیره می‌شود و حلقه پیشرفتت را نشان می‌دهد.</p>' +
        '</div>' +
        stepsHtml +
      '</div>' +
    '</section>';
  }

  function renderBlocks(blocks) {
    var out = '';
    (blocks || []).forEach(function (b) {
      if (!b) return;
      switch (b.type) {
        case 'h':
          out += '<h3 class="block-h">' + inline(b.text) + '</h3>';
          break;
        case 'p':
          out += '<p class="block-p">' + inline(b.text) + '</p>';
          break;
        case 'list':
          out += '<ul class="block-list">' + (b.items || []).map(function (it) { return '<li>' + inline(it) + '</li>'; }).join('') + '</ul>';
          break;
        case 'steps':
          out += '<ol class="block-steps">' + (b.items || []).map(function (it) { return '<li>' + inline(it) + '</li>'; }).join('') + '</ol>';
          break;
        case 'analogy':
          out += '<div class="block-analogy"><div class="block-label">💡 ' + esc(b.title || 'مثال روزمره') + '</div><div>' + inline(b.text) + '</div></div>';
          break;
        case 'tip':
          out += '<div class="block-tip"><div class="block-label">✨ ' + esc(b.title || 'نکتهٔ طلایی') + '</div><div>' + inline(b.text) + '</div></div>';
          break;
        case 'note':
          out += '<div class="block-note">📌 ' + inline(b.text) + '</div>';
          break;
        case 'code':
          out += '<pre class="block-code" dir="ltr">' + esc(b.text) + '</pre>';
          break;
        case 'table':
          out += '<div class="block-table-wrap"><table class="block-table"><thead><tr>' +
            (b.head || []).map(function (h) { return '<th>' + inline(h) + '</th>'; }).join('') +
            '</tr></thead><tbody>' +
            (b.rows || []).map(function (r) {
              return '<tr>' + r.map(function (c) { return '<td>' + inline(c) + '</td>'; }).join('') + '</tr>';
            }).join('') +
            '</tbody></table></div>';
          break;
        default:
          if (b.text) out += '<p class="block-p">' + inline(b.text) + '</p>';
      }
    });
    return out;
  }

  function termsHtml(terms) {
    if (!terms || !terms.length) return '';
    return '<div class="terms-section"><div class="terms-title">📚 واژه‌نامهٔ کلیدی (فارسی + انگلیسی)</div><div class="terms-grid">' +
      terms.map(function (t) {
        return '<div class="term-card"><span class="term-fa">' + esc(t.fa) + '</span><span class="term-en">' + esc(t.en) + '</span><span class="term-mean">' + inline(t.meaning) + '</span></div>';
      }).join('') + '</div></div>';
  }

  function notFoundView(msg) {
    return '<div class="card flash-empty"><div class="fe-emoji">🧭</div><h2>' + esc(msg || 'این صفحه پیدا نشد') + '</h2><p style="color:var(--muted)">ممکن است آدرس عوض شده باشد. به داشبورد برگرد و از آنجا ادامه بده.</p><div class="step-actions" style="justify-content:center"><a class="btn btn-primary" href="#/">بازگشت به داشبورد</a></div></div>';
  }

  /* ==========================================================================
   * ۶) نوار کناری و نوار بالا
   * ======================================================================== */

  function updateSidebar(route) {
    var overall = overallMastery();
    var streak = computeStreak();
    var due = cardsDueCount();
    var today = todayISO();

    var sbP = byId('sb-progress');
    if (sbP) {
      sbP.innerHTML = '<div class="sb-card">' +
        '<div class="progress-line"><span class="big">' + faNum(overall) + '٪</span><span class="lbl">تسلط کلی (وزن‌دار با ضریب درس‌ها)</span></div>' +
        barHtml(overall) +
        '<div class="chip-row">' +
        '<span class="chip warn" title="روزهای پیوستهٔ مطالعه">🔥 ' + faNum(streak) + ' روز پیوسته</span>' +
        '<a class="chip" href="#/review" style="text-decoration:none" title="کارت‌های سررسید لایتنر">🗂 ' + faNum(due) + ' کارت سررسید</a>' +
        '</div></div>';
    }

    var sbN = byId('sb-next');
    if (sbN) sbN.innerHTML = sbNextHtml();

    var sbS = byId('sb-subjects');
    if (sbS) {
      var h = '<h2 class="sb-heading"><span aria-hidden="true">🎓</span> ۶ درس ارشد IT</h2>';
      SUBJECTS.forEach(function (s) {
        var m = subjectMastery(s.id);
        var active = (route && route.name === 'subject' && route.subjectId === s.id) ||
          (route && route.name === 'lesson' && LESSON_BY_ID[route.lessonId] && LESSON_BY_ID[route.lessonId].subjectId === s.id);
        h += '<a class="sb-subject' + (active ? ' active' : '') + '" style="' + subjectColorVars(s) + '" href="#/subject/' + s.id + '">' +
          '<span class="ico" style="background: color-mix(in srgb, var(--c1) 16%, transparent)">' + s.icon + '</span>' +
          '<span class="name">' + esc(s.title) + '</span>' +
          '<span class="pct">' + faNum(m) + '٪</span>' +
          barHtml(m, true) +
          '</a>';
      });
      sbS.innerHTML = h;
    }

    var sbPlan = byId('sb-plan');
    if (sbPlan) {
      var wi = weekInfoForDate(today);
      var curWeek = wi ? wi.week : (today < META.startDate ? 0 : META.totalWeeks + 1);
      var line;
      if (curWeek === 0) line = 'شروع از ' + jalaliFull(META.startDate);
      else if (curWeek > META.totalWeeks) line = 'دورهٔ ۱۸ هفته‌ای تمام شد';
      else line = 'هفتهٔ ' + faNum(curWeek) + ' از ' + faNum(META.totalWeeks);
      var pct = clamp(Math.round((curWeek / META.totalWeeks) * 100), 0, 100);
      sbPlan.innerHTML = '<div class="sb-card">' +
        '<div class="sb-heading" style="margin-bottom:6px">🗓 برنامهٔ ۱۸ هفته‌ای</div>' +
        '<div style="font-size:.84rem;font-weight:700;margin-bottom:6px">' + line + '</div>' +
        barHtml(pct, true) +
        '<div class="sb-next-meta" style="margin-top:6px"><span class="chip good">محتوای آماده: هفتهٔ ۱ تا ۶</span><span class="chip muted">۷ تا ۱۸ به‌زودی</span></div>' +
        '<a class="btn btn-sm btn-block" style="margin-top:8px" href="#/plan">مشاهدهٔ تقویم کامل</a>' +
        '</div>';
    }

    var sbT = byId('sb-tools');
    if (sbT) {
      var dark = (document.documentElement.getAttribute('data-theme') === 'dark');
      sbT.innerHTML = '<div class="sb-tools-row">' +
        '<button class="btn btn-sm" type="button" data-action="toggle-theme">' + (dark ? '☀️ تم روشن' : '🌙 تم تاریک') + '</button>' +
        '<button class="btn btn-sm" type="button" data-action="export-progress">⬇️ پشتیبان</button>' +
        '<button class="btn btn-sm" type="button" data-action="import-progress">⬆️ بازیابی</button>' +
        '<button class="btn btn-sm btn-bad" type="button" data-action="reset-progress">♻️ بازنشانی</button>' +
        '</div>' +
        '<input type="file" id="import-file" accept="application/json,.json" hidden>';
    }

    var mc = byId('sb-mistakes-count');
    if (mc) { mc.textContent = faNum(mistakeCount()); mc.classList.toggle('alert', mistakeCount() > 0); }
    var bc = byId('sb-bookmarks-count');
    if (bc) bc.textContent = faNum(state.bookmarks.length);
    var rm = byId('sb-readmode-btn');
    if (rm) rm.classList.toggle('active', isReadMode());

    /* لینک فعال کتابخانه */
    var links = document.querySelectorAll ? document.querySelectorAll('.sb-lib-link[href]') : [];
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute('href');
      var active = false;
      if (route && route.name === 'library' && href === '#/library/' + route.tab) active = true;
      if (route && route.name === 'mistakes' && href === '#/mistakes') active = true;
      links[i].classList.toggle('active', active);
    }
  }

  function sbNextHtml() {
    var nx = getNextScheduled();
    var html = '';
    if (nx.lesson && !nx.placeholder) {
      var subj = SUBJECT_BY_ID[nx.lesson.subjectId];
      html += '<div class="sb-card sb-next-card">' +
        '<div class="sb-next-label">👉 درس بعدی طبق برنامه' + (nx.behind ? ' <span class="chip warn">جامانده</span>' : '') + '</div>' +
        '<div class="sb-next-title">' + esc(nx.lesson.title) + '</div>' +
        '<div class="sb-next-meta">' +
        '<span class="chip" style="background: color-mix(in srgb, ' + (subj ? subj.color : '#6d28d9') + ' 16%, transparent)">' + (subj ? subj.icon + ' ' + esc(subj.title) : '') + '</span>' +
        '<span>هفتهٔ ' + faNum(nx.lesson.week) + '</span>' +
        (nx.slot ? '<span>' + jalaliShort(nx.slot.date) + '</span>' : '') +
        '</div>' +
        '<a class="btn btn-primary btn-sm btn-block" href="#/lesson/' + nx.lesson.id + '/teach">شروع درس</a>' +
        '<button class="btn btn-warn btn-sm btn-block" type="button" data-action="quick-start">⚡ شروع سریع ۱۰ دقیقه‌ای</button>' +
        '</div>';
    } else if (nx.placeholder && nx.slot) {
      var ps = SUBJECT_BY_ID[nx.slot.subjectId];
      html += '<div class="sb-card sb-next-card">' +
        '<div class="sb-next-label">👉 طبق برنامه: هفتهٔ ' + faNum(nx.slot.week) + '</div>' +
        '<div class="sb-next-title">' + (ps ? ps.icon + ' ' + esc(ps.title) : '') + '</div>' +
        '<div class="sb-next-meta"><span class="chip warn">به‌زودی — محتوای این هفته اضافه می‌شود</span><span>' + jalaliShort(nx.slot.date) + '</span></div>' +
        '<button class="btn btn-warn btn-sm btn-block" type="button" data-action="quick-start">⚡ شروع سریع ۱۰ دقیقه‌ای</button>' +
        '</div>';
    } else {
      html += '<div class="sb-card sb-next-card">' +
        '<div class="sb-next-label">🎉 تبریک!</div>' +
        '<div class="sb-next-title">همهٔ درس‌های آماده را تمام کرده‌ای</div>' +
        '<div class="sb-next-meta"><span class="chip good">سراغ بانک غلط‌ها و مرور لایتنر برو</span></div>' +
        '<button class="btn btn-warn btn-sm btn-block" type="button" data-action="quick-start">⚡ شروع سریع ۱۰ دقیقه‌ای</button>' +
        '</div>';
    }
    return html;
  }

  function updateTopbar(title) {
    var t = byId('tb-title'); if (t) t.textContent = title || '';
    var st = byId('tb-streak'); if (st) st.textContent = '🔥 ' + faNum(computeStreak());
    var du = byId('tb-due'); if (du) du.textContent = '🗂 ' + faNum(cardsDueCount());
    var th = byId('tb-theme'); if (th) th.textContent = (document.documentElement.getAttribute('data-theme') === 'dark') ? '☀️' : '🌙';
    var rd = byId('tb-read'); if (rd) rd.classList.toggle('active', isReadMode());
  }

  function updateShortcutBar() {
    var bar = byId('shortcut-bar'); if (!bar) return;
    var html;
    if (ui.quizVisible) {
      html = '<span class="sc-item"><kbd>1</kbd>–<kbd>4</kbd> انتخاب گزینه</span>' +
        '<span class="sc-item"><kbd>Enter</kbd> / <kbd>→</kbd> سؤال بعدی</span>' +
        '<span class="sc-item"><kbd>←</kbd> سؤال قبلی</span>' +
        '<span class="sc-item"><kbd>L</kbd> تم روشن/تاریک</span>';
    } else if (ui.flashVisible) {
      html = '<span class="sc-item"><kbd>Space</kbd> برگرداندن کارت</span>' +
        '<span class="sc-item"><kbd>1</kbd> بلدم</span>' +
        '<span class="sc-item"><kbd>2</kbd> مرور لازم داره</span>' +
        '<span class="sc-item"><kbd>3</kbd> سخت بود</span>' +
        '<span class="sc-item"><kbd>Enter</kbd> / <kbd>→</kbd> کارت بعدی</span>' +
        '<span class="sc-item"><kbd>L</kbd> تم</span>';
    } else {
      html = '<span class="sc-item"><kbd>L</kbd> تغییر تم روشن/تاریک</span>' +
        '<span class="sc-item">در آزمون: <kbd>1</kbd>–<kbd>4</kbd> گزینه، <kbd>Enter</kbd>/<kbd>→</kbd> بعدی</span>' +
        '<span class="sc-item">در فلش‌کارت: <kbd>Space</kbd> برگرداندن</span>';
    }
    bar.innerHTML = html;
  }

  function updateReaderBar() {
    var bar = byId('reader-bar'); if (!bar) return;
    if (!isReadMode()) { bar.hidden = true; bar.innerHTML = ''; return; }
    bar.hidden = false;
    bar.innerHTML = '<span style="font-weight:700;font-size:.82rem;padding:0 6px">📖 نمای مطالعه</span>' +
      '<button class="btn btn-sm" type="button" data-action="print-page">🖨 چاپ / PDF</button>' +
      '<button class="btn btn-sm btn-primary" type="button" data-action="exit-read-mode">✕ خروج (Esc)</button>';
  }

  /* ==========================================================================
   * ۷) داشبورد
   * ======================================================================== */

  function todayPlanHtml(tp) {
    var html = '<div class="section-head" style="margin-bottom:2px"><h2 class="section-title">📌 برنامهٔ امروز</h2></div>';
    if (tp.status === 'before') {
      var first = LESSONS[0];
      html += '<div class="today-day">📅 هنوز شروع نشده</div>' +
        '<div class="today-title">دوره از شنبه ' + jalaliFull(META.startDate) + ' رسماً شروع می‌شود</div>' +
        '<p class="today-note">ولی می‌توانی همین حالا درس اول را شروع کنی تا جلو بیفتی.</p>' +
        '<div class="step-actions"><a class="btn btn-primary" href="#/lesson/' + first.id + '/teach">شروع درس اول: ' + esc(first.title) + '</a></div>';
      return html;
    }
    if (tp.status === 'after') {
      html += '<div class="today-day">📅 دورهٔ ۱۸ هفته‌ای تمام شده</div>' +
        '<div class="today-title">وقت مرور و جمع‌بندی است</div>' +
        '<p class="today-note">بانک غلط‌ها را تمرین کن، کارت‌های سررسید لایتنر را مرور کن و درس‌های جامانده را تمام کن.</p>' +
        '<div class="step-actions"><a class="btn btn-primary" href="#/mistakes">⚠️ بانک غلط‌های من</a><a class="btn" href="#/review">🗂 مرور لایتنر</a></div>';
      return html;
    }
    var slot = tp.slot;
    var subj = slot.subjectId ? SUBJECT_BY_ID[slot.subjectId] : null;
    html += '<div class="today-day">📅 ' + esc(slot.pattern.dayFa) + ' ' + jalaliFull(slot.date) + ' • هفتهٔ ' + faNum(slot.week) + ' از ' + faNum(META.totalWeeks) + '</div>';
    if (slot.kind === 'rest') {
      html += '<div class="today-title">☕ چهارشنبه — روز استراحت، جبران یا مرور</div>' +
        '<p class="today-note">' + esc(slot.pattern.note || '') + '</p>' +
        '<div class="step-actions"><a class="btn" href="#/review">🗂 مرور کارت‌های سررسید</a><a class="btn" href="#/mistakes">⚠️ بانک غلط‌ها</a></div>';
    } else if (slot.lesson) {
      html += '<div class="today-title">' + (subj ? subj.icon + ' ' : '') + esc(slot.lesson.title) + '</div>' +
        '<p class="today-note">' + (subj ? esc(subj.title) + ' • ' : '') + 'هفتهٔ ' + faNum(slot.lesson.week) + (slot.kind === 'review' ? ' • جمعه = زبان + مرور هفتگی' : '') + '</p>' +
        '<div class="step-actions"><a class="btn btn-primary" href="#/lesson/' + slot.lesson.id + '/teach">' + (isLessonDone(slot.lesson) ? 'مرور دوبارهٔ درس' : 'شروع درس امروز') + '</a><a class="btn" href="#/lesson/' + slot.lesson.id + '/quiz">📝 آزمون مرحله‌ای</a></div>';
    } else {
      html += '<div class="today-title">' + (subj ? subj.icon + ' ' + esc(subj.title) : '') + ' — هفتهٔ ' + faNum(slot.week) + '</div>' +
        '<p class="today-note">محتوای این هفته به‌زودی از فایل data/content.js اضافه می‌شود. تا آن موقع درس‌های جامانده یا مرور لایتنر را انجام بده.</p>' +
        '<div class="step-actions"><a class="btn" href="#/review">🗂 مرور لایتنر</a><a class="btn" href="#/plan">🗓 تقویم کامل</a></div>';
    }
    return html;
  }

  function progressSummaryHtml() {
    var avg = lessonQuizAvg();
    var mastered = cardsMasteredCount();
    var recent = (state.quizHistory || []).slice(0, 4);
    var html = '<div class="section-head" style="margin-bottom:6px"><h2 class="section-title">🧭 خلاصهٔ پیشرفت</h2></div>' +
      '<div class="chip-row" style="margin-bottom:10px">' +
      '<span class="chip good">🃏 کارت‌های تسلط‌یافته (جعبهٔ ۴ و ۵): ' + faNum(mastered) + ' از ' + faNum(TOTAL_CARDS) + '</span>' +
      '<span class="chip">📝 میانگین بهترین درصد خام آزمون‌ها: ' + (avg === null ? '—' : pctStr(avg)) + '</span>' +
      '</div>' +
      '<ul class="block-list" style="font-size:.86rem">' +
      '<li><a href="#/mistakes">بانک غلط‌های من</a>: ' + faNum(mistakeCount()) + ' سؤال برای تمرین</li>' +
      '<li><a href="#/library/bookmarks">نشان‌شده‌ها</a>: ' + faNum(state.bookmarks.length) + ' مورد</li>' +
      '<li><a href="#/review">مرور هوشمند امروز</a>: ' + faNum(cardsDueCount()) + ' کارت سررسید یا جدید</li>' +
      '<li><a href="#/library/search">جست‌وجوی آفلاین کتابخانه</a> در همهٔ درس‌ها، خلاصه‌ها، فلش‌کارت‌ها و دانش‌نامه‌ها</li>' +
      '</ul>' +
      (recent.length ? '<div style="margin-top:10px"><div style="font-size:.8rem;font-weight:700;color:var(--muted);margin-bottom:4px">🧪 آخرین آزمون‌های کوتاه (شروع سریع و بانک غلط‌ها)</div>' + recent.map(function (h) {
        return '<div class="chip-row" style="margin-top:3px"><span class="chip muted">' + esc(h.kindLabel || 'آزمون') + (h.day ? ' • ' + jalaliShort(h.day) : '') + '</span>' +
          '<span class="chip good">خام: ' + pctStr(h.rawPct) + '</span>' +
          '<span class="chip">سنجش با نمرهٔ منفی: ' + signedPct(h.negPct) + '</span>' +
          '<span class="chip muted">' + faNum(h.correct) + ' درست، ' + faNum(h.wrong) + ' غلط، ' + faNum(h.blank) + ' بی‌پاسخ</span></div>';
      }).join('') + '</div>' : '') +
      '<div class="block-note" style="margin-top:10px">⌨️ کلیدهای میانبر: <kbd>1</kbd>–<kbd>4</kbd> انتخاب گزینه در آزمون، <kbd>Enter</kbd> یا <kbd>→</kbd> مورد بعدی، <kbd>Space</kbd> برگرداندن فلش‌کارت، <kbd>L</kbd> تغییر تم روشن/تاریک.</div>';
    return html;
  }

  function dashboardView() {
    var today = todayISO();
    var overall = overallMastery();
    var streak = computeStreak();
    var due = cardsDueCount();
    var readCount = 0;
    LESSONS.forEach(function (l) { var ls = state.lessons[l.id]; if (ls && ls.read) readCount++; });
    var nx = getNextScheduled(today);
    var tp = getTodayPlan(today);
    var wi = weekInfoForDate(today);

    var html = '';
    html += '<section class="hero card">';
    html += '<div class="hero-date">📅 امروز: ' + esc(weekdayName(today)) + ' ' + jalaliFull(today) + (wi ? ' • هفتهٔ ' + faNum(wi.week) + ' از ' + faNum(META.totalWeeks) : '') + '</div>';
    html += '<h1 class="hero-title">از صفر شروع کن، <span class="grad">قدم‌به‌قدم تا کنکور ارشد IT (کد ۱۲۷۶)</span></h1>';
    var cycleLesson = firstUndoneLesson() || LESSONS[LESSONS.length - 1];
    html += learningCycleHtml(cycleLesson, overall);
    html += '<div class="hero-actions">';
    if (nx.lesson) {
      var subj = SUBJECT_BY_ID[nx.lesson.subjectId];
      html += '<a class="btn btn-primary btn-lg hero-cta" href="#/lesson/' + nx.lesson.id + '/teach"><span>▶ ' + (nx.behind ? 'ادامهٔ درس جامانده: ' + esc(nx.lesson.title) : 'درس بعدی: ' + esc(nx.lesson.title)) + '</span><small>' + (subj ? subj.icon + ' ' + esc(subj.title) + ' • ' : '') + 'هفتهٔ ' + faNum(nx.lesson.week) + (nx.slot ? ' • ' + jalaliShort(nx.slot.date) : '') + '</small></a>';
    } else if (nx.placeholder && nx.slot) {
      var ps = SUBJECT_BY_ID[nx.slot.subjectId];
      html += '<a class="btn btn-primary btn-lg hero-cta" href="#/plan"><span>🗓 هفتهٔ ' + faNum(nx.slot.week) + ' — ' + esc(ps ? ps.title : '') + '</span><small>محتوای این هفته به‌زودی اضافه می‌شود • ' + jalaliShort(nx.slot.date) + '</small></a>';
    } else {
      html += '<a class="btn btn-primary btn-lg hero-cta" href="#/mistakes"><span>🎉 همهٔ درس‌های آماده را تمام کردی</span><small>سراغ بانک غلط‌ها و مرور لایتنر برو</small></a>';
    }
    html += '<button class="quick-start-btn" type="button" data-action="quick-start">⚡ <span>شروع سریع ۱۰ دقیقه‌ای<small>۵ فلش‌کارت + ۵ سؤال — برای روزهای خسته و پرمشغله؛ توالی مطالعه حفظ می‌شود</small></span></button>';
    html += '</div></section>';

    html += '<div class="stat-grid">' +
      '<div class="stat-card card"><span class="stat-ico">🎯</span><span class="stat-val">' + faNum(overall) + '٪</span><span class="stat-lbl">تسلط کلی (وزن‌دار با ضریب درس‌ها)</span>' + barHtml(overall) + '</div>' +
      '<div class="stat-card card"><span class="stat-ico">🔥</span><span class="stat-val">' + faNum(streak) + ' روز</span><span class="stat-lbl">توالی مطالعهٔ پیوسته</span></div>' +
      '<div class="stat-card card"><span class="stat-ico">🗂</span><span class="stat-val">' + faNum(due) + '</span><span class="stat-lbl">کارت سررسید/جدید لایتنر از ' + faNum(TOTAL_CARDS) + ' کارت — <a href="#/review">مرور</a></span></div>' +
      '<div class="stat-card card"><span class="stat-ico">📖</span><span class="stat-val">' + faNum(readCount) + ' / ' + faNum(TOTAL_LESSONS) + '</span><span class="stat-lbl">درس خوانده‌شده</span>' + barHtml(TOTAL_LESSONS ? readCount / TOTAL_LESSONS * 100 : 0) + '</div>' +
      '</div>';

    html += '<section class="section"><div class="section-head"><h2 class="section-title">📊 تسلط بر درس‌ها</h2><span class="section-sub">ضریب هر درس در محاسبهٔ تسلط کلی لحاظ می‌شود</span></div><div class="subject-grid">';
    SUBJECTS.forEach(function (s) {
      var m = subjectMastery(s.id);
      var list = LESSONS_BY_SUBJECT[s.id] || [];
      var done = 0;
      list.forEach(function (l) { if (isLessonDone(l)) done++; });
      html += '<a class="subject-card card" style="' + subjectColorVars(s) + '" href="#/subject/' + s.id + '">' +
        '<div class="sc-top"><span class="sc-ico">' + s.icon + '</span><div><div class="sc-name">' + esc(s.title) + '</div><div class="sc-meta">ضریب ' + faNum(s.coefficient) + ' • ' + esc(s.dayFa) + ' • ' + faNum(done) + ' از ' + faNum(list.length) + ' درس تمام</div></div><span class="sc-pct">' + faNum(m) + '٪</span></div>' +
        barHtml(m) +
        '<div class="sc-tag">' + esc(s.tagline) + '</div>' +
        '</a>';
    });
    html += '</div></section>';

    html += '<section class="section two-col">' +
      '<div class="card today-card">' + todayPlanHtml(tp) + '</div>' +
      '<div class="card">' + progressSummaryHtml() + '</div>' +
      '</section>';
    return html;
  }

  /* ==========================================================================
   * ۸) برنامهٔ ۱۸ هفته‌ای
   * ======================================================================== */

  function planView() {
    var today = todayISO();
    var wi = weekInfoForDate(today);
    var curWeek = wi ? wi.week : (today < META.startDate ? 0 : META.totalWeeks + 1);
    var html = '';
    html += '<header class="card" style="padding:22px 26px;border-radius:28px">' +
      '<h1 style="font-size:1.4rem">🗓 برنامهٔ ۱۸ هفته‌ای</h1>' +
      '<p style="color:var(--muted);font-size:.9rem;margin-top:4px">شروع: شنبه ' + jalaliFull(META.startDate) + ' — هر هفته ۶ روز درس (شنبه تا سه‌شنبه، پنجشنبه و جمعه) و چهارشنبه روز استراحت/جبران است. محتوای هفته‌های ۱ تا ۶ آماده است؛ هفته‌های ۷ تا ۱۸ به‌زودی به فایل data/content.js اضافه می‌شوند.</p>' +
      '<div class="chip-row"><span class="chip good">✅ محتوای آماده: هفتهٔ ۱ تا ۶</span><span class="chip muted">⏳ هفتهٔ ۷ تا ۱۸: به‌زودی</span></div>' +
      '</header>';
    for (var w = 1; w <= META.totalWeeks; w++) {
      var start = dateForSlot(w, 0), end = dateForSlot(w, 6);
      var cls = (w === curWeek) ? ' current' : ((curWeek && w < curWeek) ? ' past' : '');
      var badge = (w === curWeek) ? '<span class="chip">📍 هفتهٔ جاری</span>' : (w <= 3 ? '<span class="chip good">محتوای آماده</span>' : '<span class="chip muted">به‌زودی</span>');
      html += '<div class="plan-week card' + cls + '">' +
        '<div class="plan-week-head"><span class="plan-week-num">هفتهٔ ' + faNum(w) + '</span><span class="plan-week-range">' + jalaliShort(start) + ' تا ' + jalaliShort(end) + '</span>' + badge + '</div>' +
        '<div class="plan-days">';
      for (var d = 0; d < 7; d++) {
        var slot = slotFor(w, d);
        var p = slot.pattern;
        var subj = slot.subjectId ? SUBJECT_BY_ID[slot.subjectId] : null;
        var dayCls = 'day-pill' + (slot.date === today ? ' today' : '');
        var dayHead = '<span class="dp-day"><span>' + esc(p.dayFa) + '</span><span class="dp-date">' + faNum(jalaliParts(slot.date).jd) + '</span></span>';
        if (slot.kind === 'rest') {
          html += '<div class="' + dayCls + ' rest">' + dayHead + '<span class="dp-subject">☕ استراحت</span><span class="dp-title">جبران عقب‌افتادگی یا مرور</span></div>';
        } else if (slot.lesson) {
          var done = isLessonDone(slot.lesson);
          html += '<a class="' + dayCls + (done ? ' done' : '') + '" style="' + subjectColorVars(subj) + '" href="#/lesson/' + slot.lesson.id + '/teach">' + dayHead +
            '<span class="dp-subject" style="color:' + subj.color + '"><span class="dp-dot" style="background:' + subj.color + '"></span>' + esc(subj.title) + '</span>' +
            '<span class="dp-title">' + esc(slot.lesson.title) + '</span></a>';
        } else {
          html += '<div class="' + dayCls + ' placeholder">' + dayHead +
            '<span class="dp-subject" style="color:' + (subj ? subj.color : '') + '"><span class="dp-dot" style="background:' + (subj ? subj.color : '#999') + '"></span>' + (subj ? esc(subj.title) : '') + '</span>' +
            '<span class="dp-title">به‌زودی…</span></div>';
        }
      }
      html += '</div></div>';
    }
    return html;
  }

  /* ==========================================================================
   * ۹) صفحهٔ درس (۵ مرحله)
   * ======================================================================== */

  function renderStepper(lesson, step, ls) {
    var steps = [
      { key: 'teach', n: 1, label: 'آموزش از صفر' },
      { key: 'summary', n: 2, label: 'خلاصه و نکات طلایی' },
      { key: 'cards', n: 3, label: 'مرور هوشمند (لایتنر)' },
      { key: 'quiz', n: 4, label: 'آزمون مرحله‌ای' },
      { key: 'review', n: 5, label: 'مرور دوبارهٔ جواب‌ها' }
    ];
    var out = '<nav class="stepper" aria-label="مرحله‌های یادگیری">';
    steps.forEach(function (st) {
      var check = '';
      if (st.key === 'teach' && ls && ls.read) check = '<span class="step-check">✓</span>';
      if (st.key === 'review' && ls && ls.weak && ls.weak.length) check = '<span class="step-check" style="color:var(--bad)">' + faNum(ls.weak.length) + '</span>';
      if (st.key === 'quiz' && ls && ls.quiz && typeof ls.quiz.best === 'number') check = '<span class="step-check">' + faNum(ls.quiz.best) + '٪</span>';
      out += '<a class="step-link' + (st.key === step ? ' active' : '') + '" href="#/lesson/' + lesson.id + '/' + st.key + '"' + (st.key === step ? ' aria-current="step"' : '') + '>' +
        '<span class="step-num">' + faNum(st.n) + '</span><span>' + st.label + '</span>' + check + '</a>';
    });
    out += '</nav>';
    return out;
  }

  function stepTeachHtml(lesson, ls) {
    var read = !!(ls && ls.read);
    var html = '<section class="step-card card">' +
      '<div class="step-head"><span class="step-kicker">مرحلهٔ ۱ از ۵</span><h2 class="step-title">آموزش از صفر</h2></div>' +
      '<p class="step-desc">این درس بدون هیچ پیش‌نیاز و بدون ریاضی نوشته شده؛ آرام بخوان و از مثال‌های روزمره لذت ببر.</p>';
    if (lesson.objectives && lesson.objectives.length) {
      html += '<div class="objectives"><h3>🎯 پس از این درس می‌توانی…</h3><ul>' + lesson.objectives.map(function (o) { return '<li>' + inline(o) + '</li>'; }).join('') + '</ul></div>';
    }
    html += lessonVizHtml(lesson.id);
    html += '<div class="lesson-body">' + renderBlocks(lesson.sections) + '</div>';
    html += termsHtml(lesson.terms);
    html += '<div class="step-actions">' +
      '<button class="btn ' + (read ? 'btn-good' : 'btn-primary') + '" type="button" data-action="mark-read" data-lesson="' + lesson.id + '" data-value="' + (read ? '0' : '1') + '">' + (read ? '✓ این درس را خواندم (لغو علامت)' : '✓ این درس را خواندم') + '</button>' +
      '<a class="btn btn-primary" href="#/lesson/' + lesson.id + '/summary">مرحلهٔ بعد: خلاصه و نکات طلایی ←</a>' +
      '<a class="btn" href="#/lesson/' + lesson.id + '/cards">🃏 مرور هوشمند</a>' +
      '</div></section>';
    return html;
  }

  function stepSummaryHtml(lesson) {
    var html = '<section class="step-card card">' +
      '<div class="step-head"><span class="step-kicker">مرحلهٔ ۲ از ۵</span><h2 class="step-title">خلاصه و نکات طلایی</h2></div>' +
      '<p class="step-desc">این خلاصه برای «مرور یک‌دقیقه‌ای پیش از آزمون» طراحی شده؛ همهٔ نکتارهای امتحانی در چند خط.</p>' +
      '<div class="golden-card"><h3>✨ نکات طلایی این درس</h3><ul class="golden-list">' +
      (lesson.goldenPoints || []).map(function (g) { return '<li>' + inline(g) + '</li>'; }).join('') +
      '</ul></div>';
    html += termsHtml(lesson.terms);
    html += '<div class="step-actions">' +
      '<a class="btn btn-primary" href="#/lesson/' + lesson.id + '/cards">مرحلهٔ بعد: مرور هوشمند (فلش‌کارت) ←</a>' +
      '<a class="btn" href="#/lesson/' + lesson.id + '/teach">← بازگشت به آموزش</a>' +
      '<a class="btn" href="#/lesson/' + lesson.id + '/quiz">📝 رفتن به آزمون مرحله‌ای</a>' +
      '</div></section>';
    return html;
  }

  function stepCardsHtml(lesson) {
    ensureFlashForRoute(currentRoute);
    var html = '<section class="step-card card">' +
      '<div class="step-head"><span class="step-kicker">مرحلهٔ ۳ از ۵</span><h2 class="step-title">مرور هوشمند — جعبهٔ لایتنر</h2></div>' +
      '<p class="step-desc">کارت را بخوان، جواب را در ذهنت بگو، با <kbd>Space</kbd> برگردان و صادقانه ارزیابی کن: «بلدم»، «مرور لازم داره» یا «سخت بود». زمان مرور بعدی خودکار تنظیم می‌شود (جعبه‌های ۱ تا ۵).</p>' +
      flashRunnerHtml() +
      '</section>';
    return html;
  }

  function stepQuizHtml(lesson, ls) {
    if (ui.quiz && ui.quiz.context === 'lesson:' + lesson.id) {
      return '<section class="step-card card">' +
        '<div class="step-head"><span class="step-kicker">مرحلهٔ ۴ از ۵</span><h2 class="step-title">آزمون مرحله‌ای</h2></div>' +
        quizShellHtml() + '</section>';
    }
    var weakCount = (ls && ls.weak) ? ls.weak.length : 0;
    var timerOn = state.settings.timerOn !== false;
    var html = '<section class="step-card card">' +
      '<div class="step-head"><span class="step-kicker">مرحلهٔ ۴ از ۵</span><h2 class="step-title">آزمون مرحله‌ای</h2></div>' +
      '<p class="step-desc">' + faNum(lesson.quiz.length) + ' سؤال چهارگزینه‌ای، مفهومی و بدون ریاضی. بعد از تحویل، هم <strong>درصد خام</strong> و هم <strong>درصد واقعی سنجش با نمرهٔ منفی</strong> را می‌بینی.</p>' +
      '<div class="card" style="border-radius:20px;display:flex;flex-direction:column;gap:12px;align-items:flex-start;background:var(--grad-soft)">' +
      '<label class="toggle-line"><input type="checkbox" id="quiz-timer-toggle"' + (timerOn ? ' checked' : '') + '> ⏱ زمان‌سنج: ۹۰ ثانیه برای هر سؤال (اختیاری)</label>' +
      '<div class="step-actions" style="margin-top:0">' +
      '<button class="btn btn-primary btn-lg" type="button" data-action="quiz-start" data-lesson="' + lesson.id + '" data-mode="full">شروع آزمون (' + faNum(lesson.quiz.length) + ' سؤال)</button>' +
      (weakCount ? '<button class="btn btn-warn" type="button" data-action="quiz-start" data-lesson="' + lesson.id + '" data-mode="weak">🔁 تمرین دوبارهٔ موارد ضعیف (' + faNum(weakCount) + ' سؤال)</button>' : '') +
      '</div></div>' +
      '<p class="step-desc" style="margin-top:12px">راهنمای کلیدها: <kbd>1</kbd> تا <kbd>4</kbd> انتخاب گزینه، <kbd>Enter</kbd> یا <kbd>→</kbd> سؤال بعدی. با دکمهٔ «تحویل آزمون» نتیجه ثبت می‌شود و به مرحلهٔ ۵ می‌روی.</p>' +
      '</section>';
    return html;
  }

  function stepReviewHtml(lesson, ls) {
    var html = '<section class="step-card card">' +
      '<div class="step-head"><span class="step-kicker">مرحلهٔ ۵ از ۵</span><h2 class="step-title">مرور دوبارهٔ جواب‌ها</h2></div>' +
      '<p class="step-desc">جواب‌های غلط و بی‌پاسخ با توضیح گام‌به‌گام اینجا می‌آیند تا مطلب کامل جا بیفتد؛ با یک کلیک فقط همان موارد را دوباره تمرین کن.</p>';
    if (!ls || !ls.lastAttempt) {
      html += '<div class="flash-empty"><div class="fe-emoji">📝</div><h3>هنوز آزمونی برای این درس ندادی</h3>' +
        '<p style="font-size:.86rem;color:var(--muted)">اول آزمون مرحله‌ای را بده؛ بعد جواب‌های غلط و بی‌پاسخ را همین‌جا با هم مرور می‌کنیم.</p>' +
        '<div class="step-actions" style="justify-content:center"><a class="btn btn-primary" href="#/lesson/' + lesson.id + '/quiz">رفتن به آزمون مرحله‌ای ←</a></div></div></section>';
      return html;
    }
    var res = ls.lastAttempt;
    var weakRefs = (res.items || []).filter(function (it) { return !it.isCorrect; });
    html += resultPanelHtml(res, {
      title: (res.kindLabel || 'نتیجهٔ آزمون') + (res.day ? ' — ' + jalaliShort(res.day) : ''),
      showAll: true
    });
    html += '<div class="step-actions">';
    if (weakRefs.length) {
      html += '<button class="btn btn-warn btn-lg" type="button" data-action="quiz-start" data-lesson="' + lesson.id + '" data-mode="weak">🔁 تمرین دوباره روی موارد ضعیف (' + faNum(weakRefs.length) + ' سؤال)</button>';
    }
    html += '<button class="btn" type="button" data-action="quiz-start" data-lesson="' + lesson.id + '" data-mode="full">آزمون کامل دوباره</button>' +
      '<a class="btn" href="#/lesson/' + lesson.id + '/cards">مرور فلش‌کارت‌ها</a>' +
      '</div>';
    if (ls.quiz && ls.quiz.history && ls.quiz.history.length > 1) {
      html += '<details class="more-questions"><summary>تاریخچهٔ آزمون‌های این درس (' + faNum(ls.quiz.history.length) + ')</summary><div class="review-list">' +
        ls.quiz.history.map(function (h) {
          return '<div class="review-item correct"><div class="ri-head"><span class="chip">' + esc(h.kindLabel || 'آزمون') + '</span>' +
            '<span class="chip good">درصد خام: ' + pctStr(h.rawPct) + '</span>' +
            '<span class="chip">درصد واقعی سنجش: ' + signedPct(h.negPct) + '</span>' +
            (h.day ? '<span>' + jalaliShort(h.day) + '</span>' : '') + '</div>' +
            '<div class="ri-q" style="font-weight:400;font-size:.86rem">درست: ' + faNum(h.correct) + ' • غلط: ' + faNum(h.wrong) + ' • بی‌پاسخ: ' + faNum(h.blank) + ' از ' + faNum(h.total) + ' سؤال</div></div>';
        }).join('') + '</div></details>';
    }
    html += '</section>';
    return html;
  }

  function lessonView(route) {
    var lesson = LESSON_BY_ID[route.lessonId];
    if (!lesson) return notFoundView('این درس پیدا نشد');
    var step = (['teach', 'summary', 'cards', 'quiz', 'review'].indexOf(route.step) !== -1) ? route.step : 'teach';
    var ls = getLessonState(lesson.id, false) || {};
    var subj = SUBJECT_BY_ID[lesson.subjectId];

    var html = '<div class="breadcrumbs"><a href="#/">داشبورد</a><span>›</span><a href="#/subject/' + subj.id + '">' + esc(subj.title) + '</a><span>›</span><span>هفتهٔ ' + faNum(lesson.week) + '</span></div>';

    html += '<header class="lesson-head card" style="' + subjectColorVars(subj) + '">' +
      '<div class="lesson-head-top"><h1 class="lesson-head-title">' + esc(lesson.title) + '</h1>' +
      '<div class="lesson-bookmark-row">' + bookmarkBtn('lesson:' + lesson.id, 'نشان کردن درس') + bookmarkBtn('summary:' + lesson.id, 'نشان کردن خلاصه') + '</div></div>' +
      '<p class="lesson-head-sub">' + inline(lesson.subtitle) + '</p>' +
      '<div class="lesson-meta-row">' +
      '<span class="chip" style="background: color-mix(in srgb, ' + subj.color + ' 16%, transparent)">' + subj.icon + ' ' + esc(subj.title) + '</span>' +
      '<span class="chip">هفتهٔ ' + faNum(lesson.week) + '</span>' +
      '<span class="chip">⏱ ~' + faNum(lesson.minutes) + ' دقیقه</span>' +
      '<span class="chip">🃏 ' + faNum(lesson.flashcards.length) + ' فلش‌کارت</span>' +
      '<span class="chip">📝 ' + faNum(lesson.quiz.length) + ' سؤال</span>' +
      (ls.read ? '<span class="chip good">✓ خوانده‌شده</span>' : '') +
      (ls.quiz && typeof ls.quiz.best === 'number' ? '<span class="chip good">بهترین آزمون: ' + faNum(ls.quiz.best) + '٪</span>' : '') +
      '</div>' +
      renderStepper(lesson, step, ls) +
      '</header>';

    if (step === 'teach') html += stepTeachHtml(lesson, ls);
    else if (step === 'summary') html += stepSummaryHtml(lesson);
    else if (step === 'cards') html += stepCardsHtml(lesson);
    else if (step === 'quiz') html += stepQuizHtml(lesson, ls);
    else html += stepReviewHtml(lesson, ls);

    return html;
  }

  /* ==========================================================================
   * ۱۰) فلش‌کارت‌ها (لایتنر)
   * ======================================================================== */

  function flashRunnerHtml() {
    var f = ui.flash;
    if (!f) return '<div class="flash-empty"><div class="fe-emoji">🃏</div><h3>کارتی برای مرور نیست</h3></div>';
    if (f.done) return flashDoneHtml();
    var item = f.queue[f.pos];
    var lesson = LESSON_BY_ID[item.l];
    var card = lesson.flashcards[item.i];
    var cs = cardState(item.l, item.i);
    var subj = SUBJECT_BY_ID[lesson.subjectId];
    var total = f.queue.length;
    var boxLabel = cs ? ('جعبهٔ ' + faNum(cs.box) + ' • مرور بعدی: ' + jalaliShort(cs.due)) : 'کارت جدید';

    var html = '<div class="flash-wrap">';
    html += '<div class="flash-top"><div class="flash-progress"><span class="flash-count">کارت ' + faNum(f.pos + 1) + ' از ' + faNum(total) + '</span>' + barHtml(Math.round(f.pos / total * 100)) + '</div>' +
      (f.source === 'review' && subj ? '<span class="flash-count">' + subj.icon + ' ' + esc(subj.title) + '</span>' : '') + '</div>';
    html += '<div class="flash-card' + (f.flipped ? ' flipped' : '') + '" data-action="flash-flip" role="button" tabindex="0" aria-label="برگرداندن فلش‌کارت">' +
      '<span class="flash-face-tag">' + (f.flipped ? 'پشت کارت' : 'روی کارت') + '</span>' +
      '<span class="flash-box-tag">' + boxLabel + '</span>' +
      '<div class="flash-lesson-tag">' + (subj ? subj.icon + ' ' : '') + esc(subj ? subj.title : '') + ' — ' + esc(lesson.title) + '</div>' +
      '<div class="flash-text">' + inline(f.flipped ? card.back : card.front) + '</div>' +
      '<div class="flash-hint">' + (f.flipped ? 'چقدر بلد بودی؟ صادقانه ارزیابی کن تا زمان مرور بعدی تنظیم شود.' : 'اول خودت جواب بده، بعد کارت را برگردان.') + ' <kbd>Space</kbd></div>' +
      '</div>';
    if (f.flipped) {
      html += '<div class="flash-rating">' +
        '<button class="rate-btn know" type="button" data-action="flash-rate" data-rating="know">بلدم <small>یک جعبه جلوتر (کلید ۱)</small></button>' +
        '<button class="rate-btn review" type="button" data-action="flash-rate" data-rating="review">مرور لازم داره <small>یک جعبه عقب (کلید ۲)</small></button>' +
        '<button class="rate-btn hard" type="button" data-action="flash-rate" data-rating="hard">سخت بود <small>برگشت به جعبهٔ ۱ (کلید ۳)</small></button>' +
        '</div>';
    } else {
      html += '<div class="flash-rating"><button class="btn btn-primary btn-lg" type="button" data-action="flash-flip">برگرداندن کارت <kbd>Space</kbd></button></div>';
    }
    html += '<div style="text-align:center"><button class="btn btn-sm" type="button" data-action="flash-next">رد شدن و کارت بعدی ←</button></div>';
    html += '</div>';
    return html;
  }

  function flashDoneHtml() {
    var f = ui.flash;
    var html = '<div class="flash-empty"><div class="fe-emoji">' + (f.empty ? '☕' : '🎉') + '</div>';
    if (f.source === 'lesson') {
      html += '<h3>مرور کارت‌های این درس تمام شد!</h3>' +
        '<p style="color:var(--muted);font-size:.86rem">حالا نوبت آزمون مرحله‌ای است تا یادت محکم شود.</p>' +
        '<div class="step-actions" style="justify-content:center">' +
        '<a class="btn btn-primary" href="#/lesson/' + f.lessonId + '/quiz">مرحلهٔ بعد: آزمون مرحله‌ای ←</a>' +
        '<a class="btn" href="#/lesson/' + f.lessonId + '/summary">بازگشت به خلاصه</a>' +
        '<button class="btn btn-sm" type="button" data-action="flash-restart" data-lesson="' + f.lessonId + '">🔁 مرور دوبارهٔ کارت‌های این درس</button>' +
        '</div>';
    } else if (f.source === 'review') {
      var nd = nextDueDate();
      html += '<h3>' + (f.empty ? 'امروز کارت سررسیدی نداری' : 'مرور کارت‌های سررسید تمام شد!') + '</h3>' +
        '<p style="color:var(--muted);font-size:.86rem">' + (nd ? 'کارت‌های بعدی سررسید: ' + jalaliShort(nd) : 'هنوز کارتی مرور نشده است.') + '</p>' +
        '<div class="step-actions" style="justify-content:center"><a class="btn btn-primary" href="#/">بازگشت به داشبورد</a><a class="btn" href="#/mistakes">⚠️ بانک غلط‌های من</a></div>';
    } else if (f.source === 'quick') {
      html += '<h3>فلش‌کارت‌های سریع تمام شد!</h3>' +
        '<p style="color:var(--muted);font-size:.86rem">حالا نوبت ۵ سؤال کوتاه است تا این ۱۰ دقیقه کامل شود.</p>' +
        '<div class="step-actions" style="justify-content:center"><button class="btn btn-primary btn-lg" type="button" data-action="quick-to-quiz">رفتن به ۵ سؤال کوتاه ←</button></div>';
    }
    html += '</div>';
    return html;
  }

  /* ==========================================================================
   * ۱۱) آزمون، نتیجه و مرور جواب‌ها
   * ======================================================================== */

  function quizShellHtml() {
    var q = ui.quiz;
    var total = q.refs.length;
    var i = q.idx;
    var ref = q.refs[i];
    var lesson = LESSON_BY_ID[ref.l];
    var question = lesson.quiz[ref.q];
    var chosen = q.answers[i];
    var subj = SUBJECT_BY_ID[lesson.subjectId];
    var html = '<div class="quiz-shell">';

    html += '<div class="quiz-topline">' +
      '<div class="quiz-progress"><span class="flash-count">سؤال ' + faNum(i + 1) + ' از ' + faNum(total) + '</span>' + barHtml(Math.round(i / total * 100)) + '</div>' +
      (q.timerOn ? '<span class="timer-chip' + (q.timeLeft <= 15 && chosen === null ? ' low' : '') + '" id="quiz-timer">' + (chosen === null ? '⏱ ' + faNum(Math.max(0, q.timeLeft)) + ' ثانیه' : '✓ پاسخ ثبت شد') + '</span>' : '') +
      '<button class="btn btn-sm btn-primary" type="button" data-action="quiz-submit">تحویل آزمون</button>' +
      '</div>';

    html += '<div class="quiz-nav-chips" role="group" aria-label="شمارهٔ سؤال‌ها">';
    for (var k = 0; k < total; k++) {
      html += '<button class="q-chip' + (k === i ? ' current' : '') + (q.answers[k] !== null ? ' answered' : '') + '" type="button" data-action="quiz-jump" data-idx="' + k + '" aria-label="سؤال ' + faNum(k + 1) + '">' + faNum(k + 1) + '</button>';
    }
    html += '</div>';

    html += '<div class="quiz-question-card card">';
    if (q.showLesson) html += '<div class="quiz-lesson-chip">' + (subj ? subj.icon + ' ' + esc(subj.title) : '') + ' — ' + esc(lesson.title) + '</div>';
    html += '<div class="quiz-q">' + inline(question.q) + '</div>';
    html += '<div class="q-options" role="radiogroup" aria-label="گزینه‌ها">';
    question.options.forEach(function (opt, oi) {
      html += '<button class="q-option' + (chosen === oi ? ' selected' : '') + '" type="button" role="radio" aria-checked="' + (chosen === oi ? 'true' : 'false') + '" data-action="quiz-select" data-opt="' + oi + '"><span class="opt-key">' + faNum(oi + 1) + '</span><span>' + inline(opt) + '</span></button>';
    });
    html += '</div>';

    html += '<div class="quiz-actions">' +
      '<div class="qa-group">' + (i > 0 ? '<button class="btn btn-sm" type="button" data-action="quiz-prev">→ سؤال قبلی</button>' : '') + '</div>' +
      '<div class="qa-group"><span style="font-size:.74rem;color:var(--muted)">کلیدهای <kbd>1</kbd>–<kbd>4</kbd> و <kbd>Enter</kbd></span>' +
      (i < total - 1 ? '<button class="btn btn-primary" type="button" data-action="quiz-next">سؤال بعدی ←</button>' : '<button class="btn btn-primary" type="button" data-action="quiz-submit">پایان و تحویل آزمون ✓</button>') +
      '</div></div></div></div>';

    return html;
  }

  function reviewItemHtml(it) {
    var lesson = LESSON_BY_ID[it.l];
    var q = lesson.quiz[it.q];
    var subj = SUBJECT_BY_ID[lesson.subjectId];
    var statusCls = it.isCorrect ? 'correct' : (it.isBlank ? 'unanswered' : 'wrong');
    var badge = it.isCorrect ? '<span class="chip good">✓ درست</span>' : (it.isBlank ? '<span class="chip warn">— بی‌پاسخ</span>' : '<span class="chip bad">✗ غلط</span>');
    var html = '<div class="review-item ' + statusCls + '">';
    html += '<div class="ri-head">' + badge +
      '<span class="chip muted">' + (subj ? subj.icon + ' ' + esc(subj.title) : '') + '</span>' +
      '<span>' + esc(truncate(lesson.title, 44)) + '</span>' +
      '<span>سؤال ' + faNum(it.q + 1) + '</span></div>';
    html += '<div class="ri-q">' + inline(q.q) + '</div>';
    if (!it.isCorrect) {
      if (it.isBlank) html += '<div class="answer-row your-blank"><b>پاسخ تو:</b><span>بی‌پاسخ (جواب ندادی یا زمان تمام شد)</span></div>';
      else html += '<div class="answer-row your-wrong"><b>پاسخ تو:</b><span>' + inline(q.options[it.chosen]) + '</span></div>';
    }
    html += '<div class="answer-row right-answer"><b>پاسخ درست:</b><span>' + inline(q.options[q.answer]) + '</span></div>';
    html += '<div class="explanation"><b>توضیح ساده: </b>' + inline(q.explanation) + '</div>';
    html += '</div>';
    return html;
  }

  function resultPanelHtml(res, opts) {
    opts = opts || {};
    var html = '';
    html += '<div class="result-grid">' +
      '<div class="pct-card raw"><span class="pct-label">درصد خام (Raw)</span><span class="pct-val">' + pctStr(res.rawPct) + '</span><span class="pct-sub">' + faNum(res.correct) + ' درست از ' + faNum(res.total) + ' سؤال — پاسخ درست ÷ کل سؤال‌ها × ۱۰۰</span></div>' +
      '<div class="pct-card neg"><span class="pct-label">درصد واقعی سنجش با نمرهٔ منفی</span><span class="pct-val">' + signedPct(res.negPct) + '</span><span class="pct-sub">فرمول سنجش: (۳×درست − غلط) ÷ (۳×کل) × ۱۰۰</span></div>' +
      '</div>';
    html += '<div class="neg-hint">💡 <strong>فرق این دو عدد را ببین:</strong> در کنکور هر پاسخ درست ۳ امتیاز مثبت و هر پاسخ غلط ۱ امتیاز منفی دارد و سؤال بی‌پاسخ نه پاداش دارد نه جریمه. پس هر غلط، یک‌سوم ارزش یک درست را از بین می‌برد؛ وقتی مطمئن نیستی، نزده گذاشتن بهتر از حدس کورکورانه است! به همین دلیل درصد واقعی سنجش همیشه کمتر یا مساوی درصد خام است (و اگر غلط‌ها از سه برابر درست‌ها بیشتر شوند، حتی منفی می‌شود).</div>';
    html += '<div class="score-row"><span class="chip good">✓ درست: ' + faNum(res.correct) + '</span><span class="chip bad">✗ غلط: ' + faNum(res.wrong) + '</span><span class="chip warn">— بی‌پاسخ: ' + faNum(res.blank) + '</span>' +
      (res.kindLabel ? '<span class="chip muted">' + esc(res.kindLabel) + '</span>' : '') + '</div>';

    var wrongItems = (res.items || []).filter(function (it) { return !it.isCorrect; });
    if (opts.title) html += '<h3 style="font-size:1rem;margin:6px 0 10px">' + esc(opts.title) + '</h3>';
    if (!wrongItems.length) {
      html += '<div class="flash-empty" style="padding:18px 10px"><div class="fe-emoji">🏆</div><h3>همه را درست زدی! فوق‌العاده بود.</h3><p style="font-size:.84rem;color:var(--muted)">هیچ غلط یا بی‌پاسخی نداری. اگر دوست داری یک بار دیگر آزمون بده تا یادت عمیق‌تر شود.</p></div>';
    } else {
      html += '<div class="review-list">' + wrongItems.map(reviewItemHtml).join('') + '</div>';
    }
    if (opts.showAll) {
      html += '<details class="more-questions"><summary>نمایش همهٔ سؤال‌ها و پاسخ‌های این آزمون (' + faNum(res.total) + ' سؤال)</summary><div class="review-list">' + (res.items || []).map(reviewItemHtml).join('') + '</div></details>';
    }
    return html;
  }

  /* ==========================================================================
   * ۱۲) مرور لایتنر، بانک غلط‌ها، شروع سریع
   * ======================================================================== */

  function reviewView(route) {
    var subjectId = (route.subjectId && SUBJECT_BY_ID[route.subjectId]) ? route.subjectId : null;
    var subj = subjectId ? SUBJECT_BY_ID[subjectId] : null;
    ensureFlashForRoute(route);
    var due = cardsDueCount();
    var html = '<div class="breadcrumbs"><a href="#/">داشبورد</a><span>›</span><span>مرور هوشمند</span></div>';
    html += '<header class="card" style="padding:22px 26px;border-radius:28px">' +
      '<h1 style="font-size:1.4rem">🗂 مرور هوشمند امروز — لایتنر</h1>' +
      '<p style="color:var(--muted);font-size:.9rem;margin-top:4px">همهٔ کارت‌های سررسید (و کارت‌های جدید) از تمام درس‌ها' + (subj ? ' فقط از درس «' + esc(subj.title) + '»' : '') + ' اینجا مرور می‌شوند: کارت را با <kbd>Space</kbd> برگردان و با کلیدهای <kbd>1</kbd>، <kbd>2</kbd>، <kbd>3</kbd> یا دکمه‌ها ارزیابی کن.</p>' +
      '<div class="chip-row"><span class="chip' + (due ? '' : ' good') + '">🗂 کل کارت‌های سررسید/جدید: ' + faNum(due) + '</span>' +
      (subj ? '<a class="chip muted" href="#/review">نمایش همهٔ درس‌ها</a>' : '') + '</div></header>';
    html += '<section class="step-card card">' + flashRunnerHtml() + '</section>';
    return html;
  }

  function mistakeItemHtml(m) {
    var lesson = m.lesson;
    var q = m.question;
    var subj = SUBJECT_BY_ID[lesson.subjectId];
    return '<div class="mistake-item">' +
      '<div class="mi-top"><span class="chip muted">' + (subj ? subj.icon + ' ' + esc(subj.title) : '') + '</span>' +
      '<span class="chip muted">' + esc(truncate(lesson.title, 44)) + '</span>' +
      '<span class="chip miss-pill">✗ ' + faNum(m.misses) + ' بار غلط</span>' +
      '<span>سؤال ' + faNum(m.qIdx + 1) + '</span></div>' +
      '<div class="mi-q">' + inline(q.q) + '</div>' +
      '<div class="answer-row right-answer"><b>پاسخ درست:</b><span>' + inline(q.options[q.answer]) + '</span></div>' +
      '<div class="explanation"><b>توضیح ساده: </b>' + inline(q.explanation) + '</div>' +
      '<div class="mi-actions">' +
      '<button class="btn btn-sm btn-warn" type="button" data-action="mistakes-practice-one" data-key="' + esc(m.key) + '">🔁 تمرین همین سؤال</button>' +
      '<a class="btn btn-sm" href="#/lesson/' + lesson.id + '/teach">مرور درس</a>' +
      '<button class="btn btn-sm btn-bad" type="button" data-action="mistake-remove" data-key="' + esc(m.key) + '">حذف از بانک</button>' +
      '</div></div>';
  }

  function mistakesView(route) {
    var filter = route.subjectId || 'all';
    if (filter !== 'all' && !SUBJECT_BY_ID[filter]) filter = 'all';
    var html = '<div class="breadcrumbs"><a href="#/">داشبورد</a><span>›</span><span>بانک غلط‌های من</span></div>';

    if (ui.quiz && ui.quiz.context === 'mistakes') {
      html += '<header class="card" style="padding:18px 22px;border-radius:24px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">' +
        '<h1 style="font-size:1.15rem">⚠️ تمرین از بانک غلط‌ها (' + faNum(ui.quiz.refs.length) + ' سؤال)</h1>' +
        '<button class="btn btn-sm" type="button" data-action="mistakes-exit">✕ بازگشت به بانک غلط‌ها</button></header>' +
        '<section class="step-card card">' + quizShellHtml() + '</section>';
      return html;
    }

    html += '<header class="card" style="padding:22px 26px;border-radius:28px">' +
      '<h1 style="font-size:1.4rem">⚠️ بانک غلط‌های من</h1>' +
      '<p style="color:var(--muted);font-size:.9rem;margin-top:4px">هر سؤالی که در هر آزمونی غلط بزنی یا بی‌پاسخ بگذاری، خودکار اینجا جمع می‌شود. با تمرین دوباره، وقتی درست جواب بدهی از بانک پاک می‌شود. تعداد غلط‌شدن هر سؤال هم ثبت می‌شود تا بدانی کدام مفهوم را باید بیشتر بخوانی.</p>' +
      '</header>';

    if (ui.mistakesLastResult) {
      var lr = ui.mistakesLastResult;
      var lrWrong = (lr.items || []).filter(function (it) { return !it.isCorrect; });
      html += '<section class="step-card card" style="margin-top:14px">' +
        '<div class="step-head"><span class="step-kicker">نتیجهٔ تمرین</span><h2 class="step-title">نتیجهٔ تمرین از بانک غلط‌ها</h2></div>' +
        resultPanelHtml(lr, { title: 'مرور غلط‌ها و بی‌پاسخ‌های همین تمرین' }) +
        '<div class="step-actions">' +
        (lrWrong.length ? '<button class="btn btn-warn" type="button" data-action="mistakes-practice-last">🔁 تمرین دوباره از غلط‌های همین تمرین (' + faNum(lrWrong.length) + ')</button>' : '') +
        '<button class="btn" type="button" data-action="dismiss-mistakes-result">بستن نتیجه</button>' +
        '</div></section>';
    }

    var list = mistakeList(filter);
    html += '<div class="filter-chips" style="margin-top:14px">' +
      '<a class="filter-chip' + (filter === 'all' ? ' active' : '') + '" href="#/mistakes">همه (' + faNum(mistakeCount()) + ')</a>';
    SUBJECTS.forEach(function (s) {
      var c = mistakeList(s.id).length;
      html += '<a class="filter-chip' + (filter === s.id ? ' active' : '') + '" href="#/mistakes/' + s.id + '">' + s.icon + ' ' + esc(s.title) + ' (' + faNum(c) + ')</a>';
    });
    html += '</div>';

    if (!list.length) {
      html += '<div class="card flash-empty"><div class="fe-emoji">🎉</div><h3>در این بخش غلطی ثبت نشده است</h3>' +
        '<p style="font-size:.86rem;color:var(--muted)">هر وقت در آزمون مرحله‌ای یا شروع سریع اشتباه کردی، سؤالش خودکار همین‌جا ظاهر می‌شود.</p>' +
        '<div class="step-actions" style="justify-content:center"><a class="btn btn-primary" href="#/">بازگشت به داشبورد</a></div></div>';
      return html;
    }

    html += '<div class="step-actions" style="margin:0 0 14px">' +
      '<button class="btn btn-primary btn-lg" type="button" data-action="mistakes-practice" data-subject="' + esc(filter) + '">🔁 تمرین از ' + (filter === 'all' ? 'همهٔ ' : 'غلط‌های ') + 'این بخش (' + faNum(list.length) + ' سؤال)</button>' +
      '<button class="btn btn-sm btn-bad" type="button" data-action="mistakes-clear-all">پاک کردن همهٔ بانک</button>' +
      '</div>';

    html += '<div class="review-list">' + list.map(mistakeItemHtml).join('') + '</div>';
    return html;
  }

  function quickView() {
    var html = '<div class="breadcrumbs"><a href="#/">داشبورد</a><span>›</span><span>شروع سریع ۱۰ دقیقه‌ای</span></div>';
    html += '<header class="card" style="padding:22px 26px;border-radius:28px;background:var(--grad-soft)">' +
      '<h1 style="font-size:1.35rem">⚡ شروع سریع ۱۰ دقیقه‌ای</h1>' +
      '<p style="color:var(--muted);font-size:.9rem;margin-top:4px">برای روزهای خسته یا پرمشغله: ۵ فلش‌کارت سررسید + ۵ سؤال کوتاه از درس‌ها. همین چند دقیقه هم توالی مطالعه‌ات را حفظ می‌کند و هم مرور مفیدی است.</p></header>';

    if (ui.quiz && ui.quiz.context === 'quick') {
      html += '<section class="step-card card"><div class="step-head"><span class="step-kicker">مرحلهٔ ۲ از ۲</span><h2 class="step-title">۵ سؤال کوتاه</h2></div>' + quizShellHtml() + '</section>';
      return html;
    }
    if (ui.quick && ui.quick.stage === 'result' && ui.quick.result) {
      var r = ui.quick.result;
      var rw = (r.items || []).filter(function (it) { return !it.isCorrect; });
      html += '<section class="step-card card"><div class="step-head"><span class="step-kicker">پایان شروع سریع</span><h2 class="step-title">نتیجهٔ ۵ سؤال کوتاه</h2></div>' +
        resultPanelHtml(r, { title: 'مرور جواب‌های نادرست' }) +
        '<div class="step-actions">' +
        (rw.length ? '<button class="btn btn-warn" type="button" data-action="quick-retry-wrong">🔁 تمرین دوبارهٔ غلط‌های همین آزمون (' + faNum(rw.length) + ')</button>' : '') +
        '<a class="btn btn-primary" href="#/">بازگشت به داشبورد</a>' +
        '<button class="btn" type="button" data-action="quick-start">⚡ یک شروع سریع دیگر</button>' +
        '<a class="btn" href="#/mistakes">⚠️ بانک غلط‌های من</a>' +
        '</div></section>';
      return html;
    }
    if (ui.quick && ui.quick.stage === 'quiz-intro') {
      html += '<section class="step-card card flash-empty"><div class="fe-emoji">📝</div><h3>۵ فلش‌کارت تمام شد ✅</h3>' +
        '<p style="font-size:.86rem;color:var(--muted)">حالا ۵ سؤال کوتاه چهارگزینه‌ای (از درس‌ها و غلط‌های اخیر) تا این ۱۰ دقیقه کامل شود.</p>' +
        '<div class="step-actions" style="justify-content:center"><button class="btn btn-primary btn-lg" type="button" data-action="quick-to-quiz">شروع ۵ سؤال کوتاه ←</button></div></section>';
      return html;
    }
    if (ui.quick && ui.quick.stage === 'quiz-intro-pending') {
      /* placeholder never used */
    }
    ensureFlashForRoute(currentRoute);
    html += '<section class="step-card card"><div class="step-head"><span class="step-kicker">مرحلهٔ ۱ از ۲</span><h2 class="step-title">۵ فلش‌کارت سررسید</h2></div>' + flashRunnerHtml() + '</section>';
    return html;
  }

  /* ==========================================================================
   * ۱۳) کتابخانه، دانش‌نامه‌ها و جست‌وجو
   * ======================================================================== */

  function libraryTabsHtml(tab) {
    var tabs = [
      { key: 'search', label: '🔎 جست‌وجوی آفلاین', href: '#/library/search' },
      { key: 'lessons', label: '📖 ۶ درس ارشد IT', href: '#/library/lessons' },
      { key: 'articles', label: '🗂 دانش‌نامه‌های کاری و فنی', href: '#/library/articles' },
      { key: 'bookmarks', label: '⭐ نشان‌شده‌ها (' + faNum(state.bookmarks.length) + ')', href: '#/library/bookmarks' }
    ];
    return '<nav class="lib-tabs" aria-label="بخش‌های کتابخانه">' +
      tabs.map(function (t) {
        return '<a class="lib-tab' + (t.key === tab ? ' active' : '') + '" href="' + t.href + '">' + t.label + '</a>';
      }).join('') + '</nav>';
  }

  function libraryView(route) {
    var tab = route.tab || 'search';
    if (['search', 'lessons', 'articles', 'bookmarks'].indexOf(tab) === -1) tab = 'search';
    var html = '<header class="card" style="padding:22px 26px;border-radius:28px">' +
      '<h1 style="font-size:1.4rem">📚 کتابخانه و دانش‌نامه‌ها</h1>' +
      '<p style="color:var(--muted);font-size:.9rem;margin-top:4px">جست‌وجوی فوری و آفلاین در همهٔ درس‌ها، خلاصه‌ها، فلش‌کارت‌ها، سؤال‌های آزمون و دانش‌نامه‌های کاری؛ همه‌چیز روی همین دستگاه و بدون اینترنت.</p></header>';
    html += libraryTabsHtml(tab);

    if (tab === 'search') {
      html += '<div class="search-box"><input id="lib-search-input" class="search-input" type="search" placeholder="مثلاً: پشته، DNS، هرزنامه، ماسک زیرشبکه، MSP…" autocomplete="off" spellcheck="false" value="' + esc(ui.searchQuery || '') + '"></div><div id="search-results"></div>';
    } else if (tab === 'lessons') {
      html += '<div class="folder-grid">';
      SUBJECTS.forEach(function (s) {
        var list = LESSONS_BY_SUBJECT[s.id] || [];
        html += '<div class="folder-card card" style="' + subjectColorVars(s) + '">' +
          '<h3><span>' + s.icon + '</span> ' + esc(s.title) + ' <span class="chip muted">ضریب ' + faNum(s.coefficient) + ' • ' + esc(s.dayFa) + '</span></h3>' +
          '<div class="fc-list">' +
          list.map(function (l) {
            return '<a class="fc-link" href="#/lesson/' + l.id + '/teach">🗓 هفتهٔ ' + faNum(l.week) + ' — ' + esc(l.title) + (isLessonDone(l) ? ' ✓' : '') + '</a>';
          }).join('') +
          '</div>' +
          '<div class="fc-list" style="margin-top:8px"><a class="fc-link" href="#/subject/' + s.id + '">مشاهدهٔ صفحهٔ درس و مرور ←</a></div>' +
          '</div>';
      });
      html += '<div class="folder-card card"><h3><span>🗂</span> دانش‌نامه‌های کاری و فنی</h3><div class="fc-list">' +
        ARTICLES.map(function (a) { return '<a class="fc-link" href="#/article/' + a.id + '">' + (a.icon || '📄') + ' ' + esc(a.title) + (a.status === 'placeholder' ? ' <span class="badge-placeholder">قالب آماده</span>' : '') + '</a>'; }).join('') +
        '</div></div>';
      html += '</div>';
    } else if (tab === 'articles') {
      html += '<div class="kb-grid">' + ARTICLES.map(function (a) {
        return '<a class="kb-card card" href="#/article/' + a.id + '">' +
          '<div class="kb-top"><span class="kb-ico">' + (a.icon || '📄') + '</span><div><div class="kb-title">' + esc(a.title) + '</div><div class="kb-sub">' + esc(a.titleFa || '') + '</div></div>' +
          '<span class="' + (a.status === 'placeholder' ? 'badge-placeholder' : 'badge-ready') + '" style="margin-inline-start:auto">' + (a.status === 'placeholder' ? 'قالب آماده' : 'کامل') + '</span></div>' +
          '<div class="kb-sum">' + esc(a.summary || '') + '</div>' +
          '<div class="kb-tags">' + (a.tags || []).slice(0, 5).map(function (t) { return '<span class="chip muted">' + esc(t) + '</span>'; }).join('') + '</div>' +
          '</a>';
      }).join('') + '</div>';
      if (ARTICLES.some(function (a) { return a.status === 'placeholder'; })) {
        html += '<div class="block-note" style="margin-top:14px">🧩 بعضی دانش‌نامه‌ها هنوز «قالب آماده» هستند و متن کامل‌شان در فایل <code>data/knowledge.js</code> جای‌گذاری می‌شود؛ راهنمای گام‌به‌گام در <code>CONTENT_SCHEMA.md</code> آمده است.</div>';
      } else {
        html += '<div class="block-note" style="margin-top:14px">📚 هر پنج دانش‌نامه (MSP، Excel، Windows 11، macOS، OpenWrt) کامل و آفلاین در دسترس‌اند؛ برای جست‌وجو در متن آن‌ها از «جست‌وجوی آفلاین» استفاده کن.</div>';
      }
    } else {
      html += bookmarksListHtml();
    }
    return html;
  }

  function resolveBookmark(key) {
    var p = key.split(':');
    var type = p[0], id = p.slice(1).join(':');
    if (type === 'lesson' && LESSON_BY_ID[id]) {
      var l = LESSON_BY_ID[id];
      return { title: '📖 درس: ' + l.title, href: '#/lesson/' + id + '/teach', typeLabel: 'درس' };
    }
    if (type === 'summary' && LESSON_BY_ID[id]) {
      var l2 = LESSON_BY_ID[id];
      return { title: '✨ خلاصهٔ یک‌دقیقه‌ای: ' + l2.title, href: '#/lesson/' + id + '/summary', typeLabel: 'خلاصه' };
    }
    if (type === 'article' && ARTICLE_BY_ID[id]) {
      var a = ARTICLE_BY_ID[id];
      return { title: (a.icon || '🗂') + ' دانش‌نامه: ' + a.title, href: '#/article/' + id, typeLabel: 'دانش‌نامه' };
    }
    return null;
  }

  function bookmarksListHtml() {
    if (!state.bookmarks.length) {
      return '<div class="card flash-empty"><div class="fe-emoji">⭐</div><h3>هنوز چیزی نشان نکرده‌ای</h3>' +
        '<p style="font-size:.86rem;color:var(--muted)">داخل هر درس دکمهٔ «نشان کردن درس» و «نشان کردن خلاصه» را بزن، یا در صفحهٔ هر دانش‌نامه آن را نشان کن تا همیشه اینجا در دسترست باشد.</p></div>';
    }
    var html = '<div class="bookmark-list">';
    state.bookmarks.forEach(function (key) {
      var b = resolveBookmark(key);
      if (!b) return;
      html += '<div class="bookmark-row"><span class="chip muted">' + esc(b.typeLabel) + '</span>' +
        '<span class="br-title"><a href="' + b.href + '">' + esc(b.title) + '</a></span>' +
        '<a class="btn btn-sm btn-soft" href="' + b.href + '">باز کردن</a>' +
        '<button class="btn btn-sm btn-bad" type="button" data-action="bookmark-remove" data-key="' + esc(key) + '">حذف</button></div>';
    });
    html += '</div>';
    return html;
  }

  function articleView(route) {
    var a = ARTICLE_BY_ID[route.articleId];
    if (!a) return notFoundView('این دانش‌نامه پیدا نشد');
    var html = '<div class="breadcrumbs"><a href="#/">داشبورد</a><span>›</span><a href="#/library/articles">کتابخانه و دانش‌نامه‌ها</a><span>›</span><span>' + esc(a.title) + '</span></div>';
    html += '<header class="article-head card">' +
      '<div class="ah-top"><span class="ah-ico">' + (a.icon || '📄') + '</span>' +
      '<div><h1>' + esc(a.title) + '</h1><div class="ah-fa">' + esc(a.titleFa || '') + '</div></div>' +
      '<span class="' + (a.status === 'placeholder' ? 'badge-placeholder' : 'badge-ready') + '">' + (a.status === 'placeholder' ? '🧩 قالب آماده — متن کامل هنوز جای‌گذاری نشده' : '✅ کامل') + '</span>' +
      '<div style="margin-inline-start:auto">' + bookmarkBtn('article:' + a.id, 'نشان کردن دانش‌نامه') + '</div></div>' +
      '<p>' + inline(a.summary || '') + '</p>' +
      '<div class="kb-tags">' + (a.tags || []).map(function (t) { return '<span class="chip muted">' + esc(t) + '</span>'; }).join('') + '</div>' +
      (a.updated ? '<div class="chip-row"><span class="chip">به‌روزرسانی: <bdi dir="ltr">' + esc(a.updated) + '</bdi></span>' + (a.author ? '<span class="chip muted">نویسنده: ' + esc(a.author) + '</span>' : '') + '</div>' : '') +
      (a.status === 'placeholder' ? '<div class="block-note" style="margin-top:6px">✍️ این صفحه یک قالب آماده است تا ساختار دانش‌نامه آماده باشد. برای جای‌گذاری متن کامل: فایل <code>data/knowledge.js</code> را باز کن، کلید <code>' + esc(a.id) + '</code> را پیدا کن، <code>status</code> را به <code>ready</code> تغییر بده و بخش‌های <code>sections</code> را با محتوای خودت پر کن. راهنمای دقیق در <code>CONTENT_SCHEMA.md</code> آمده است.</div>' : '') +
      '</header>';
    (a.sections || []).forEach(function (s, si) {
      html += '<section class="article-section card"><h2>' + esc(s.title || '') + '</h2><div class="lesson-body">' + renderBlocks(s.blocks) + '</div>' + articleVizHtml(a.id, si) + '</section>';
    });
    return html;
  }

  function renderSearchResultsHtml() {
    var q = (ui.searchQuery || '').trim();
    if (!q) {
      return '<div class="card search-empty">🔎 چیزی بنویس تا در همهٔ درس‌ها، خلاصه‌ها، فلش‌کارت‌ها، سؤال‌ها و دانش‌نامه‌ها بگردم. جست‌وجو کاملاً آفلاین و روی همین دستگاه انجام می‌شود.</div>';
    }
    var results = searchAll(q);
    if (!results.length) {
      return '<div class="card search-empty">چیزی برای «' + esc(q) + '» پیدا نشد. املا را بررسی کن یا یک کلمهٔ کوتاه‌تر بنویس.</div>';
    }
    var counts = { article: 0, lesson: 0, summary: 0, flashcard: 0, question: 0 };
    results.forEach(function (r) { counts[r.entry.type]++; });
    var html = '<div class="search-meta"><span class="chip">🔎 ' + faNum(results.length) + ' نتیجه برای «' + esc(q) + '»</span>' +
      '<span class="chip muted">📖 ' + faNum(counts.lesson) + ' درس</span>' +
      '<span class="chip muted">✨ ' + faNum(counts.summary) + ' خلاصه</span>' +
      '<span class="chip muted">🃏 ' + faNum(counts.flashcard) + ' فلش‌کارت</span>' +
      '<span class="chip muted">📝 ' + faNum(counts.question) + ' سؤال</span>' +
      '<span class="chip muted">🗂 ' + faNum(counts.article) + ' دانش‌نامه</span></div>';

    var order = ['article', 'lesson', 'summary', 'flashcard', 'question'];
    var maxPerType = { article: 8, lesson: 8, summary: 8, flashcard: 14, question: 14 };
    order.forEach(function (type) {
      var list = results.filter(function (r) { return r.entry.type === type; }).slice(0, maxPerType[type]);
      if (!list.length) return;
      html += '<div class="search-group"><h3>' + TYPE_ICON[type] + ' ' + TYPE_LABEL[type] + '‌ها (' + faNum(results.filter(function (r) { return r.entry.type === type; }).length) + ')</h3>';
      list.forEach(function (r) {
        html += '<a class="search-result" href="' + r.entry.target + '">' +
          '<div class="sr-title">' + (r.entry.type === 'article' ? '' : TYPE_ICON[type] + ' ') + esc(r.entry.title) + '</div>' +
          '<div class="sr-snip">' + makeSnippet(r.entry, r.tokens) + '</div>' +
          '<div class="sr-path">' + esc(r.entry.path) + '</div></a>';
      });
      html += '</div>';
    });
    return html;
  }

  /* ==========================================================================
   * ۱۴) نمای مطالعه و چاپ
   * ======================================================================== */

  function readerDocHtml(lesson) {
    var subj = SUBJECT_BY_ID[lesson.subjectId];
    var html = '<article class="reader-doc card" style="padding:30px 34px;border-radius:28px">' +
      '<div class="rd-kicker">📖 نمای مطالعه و چاپ • ' + (subj ? subj.icon + ' ' + esc(subj.title) : '') + ' • هفتهٔ ' + faNum(lesson.week) + ' • ~' + faNum(lesson.minutes) + ' دقیقه</div>' +
      '<h1>' + esc(lesson.title) + '</h1>' +
      '<p style="color:var(--muted)">' + inline(lesson.subtitle) + '</p>' +
      '<div class="rd-meta"><span class="chip">🃏 ' + faNum(lesson.flashcards.length) + ' فلش‌کارت</span><span class="chip">📝 ' + faNum(lesson.quiz.length) + ' سؤال</span><span class="chip muted">برای چاپ یا PDF دکمهٔ بالای صفحه را بزن (Ctrl+P هم کار می‌کند)</span></div>';

    if (lesson.objectives && lesson.objectives.length) {
      html += '<div class="objectives"><h3>🎯 اهداف درس</h3><ul>' + lesson.objectives.map(function (o) { return '<li>' + inline(o) + '</li>'; }).join('') + '</ul></div>';
    }
    html += lessonVizHtml(lesson.id);
    html += '<h2 class="rd-h2">📘 آموزش از صفر</h2>';
    html += '<div class="lesson-body">' + renderBlocks(lesson.sections) + '</div>';
    html += termsHtml(lesson.terms);
    html += '<h2 class="rd-h2">✨ خلاصه و نکات طلایی</h2>';
    html += '<div class="golden-card"><ul class="golden-list">' + (lesson.goldenPoints || []).map(function (g) { return '<li>' + inline(g) + '</li>'; }).join('') + '</ul></div>';
    html += '<h2 class="rd-h2">🃏 فلش‌کارت‌ها (پرسش و پاسخ)</h2><div class="rd-flash-list">' +
      (lesson.flashcards || []).map(function (c) { return '<div class="rd-flash-item"><b>' + inline(c.front) + '</b><span>' + inline(c.back) + '</span></div>'; }).join('') + '</div>';
    html += '<h2 class="rd-h2">📝 سؤال‌های آزمون مرحله‌ای با پاسخ</h2>';
    (lesson.quiz || []).forEach(function (q, i) {
      html += '<div class="rd-qa"><div style="font-weight:700">' + faNum(i + 1) + '. ' + inline(q.q) + '</div>' +
        q.options.map(function (o, oi) {
          return '<div class="rd-opt' + (oi === q.answer ? ' right' : '') + '">' + faNum(oi + 1) + ') ' + inline(o) + (oi === q.answer ? ' ✓' : '') + '</div>';
        }).join('') +
        '<div class="explanation" style="margin-top:6px"><b>توضیح: </b>' + inline(q.explanation) + '</div></div>';
    });
    html += '</article>';
    return html;
  }

  /* ==========================================================================
   * ۱۵) وضعیت موقت رابط (سشن آزمون، فلش‌کارت، مودال، جست‌وجو) و مسیریابی
   * ======================================================================== */

  var ui = {
    quiz: null,
    flash: null,
    quick: null,
    lastResult: null,
    mistakesLastResult: null,
    searchQuery: '',
    modal: null,
    quizVisible: false,
    flashVisible: false
  };
  var currentRoute = null;

  function parseHash() {
    var h = (win && win.location ? win.location.hash : '') || '';
    h = h.replace(/^#\/?/, '');
    var parts = h.split('/').filter(function (p) { return p.length > 0; });
    if (!parts.length) return { name: 'home' };
    var p0 = parts[0];
    if (p0 === 'plan') return { name: 'plan' };
    if (p0 === 'subject') return { name: 'subject', subjectId: parts[1] || '' };
    if (p0 === 'lesson') return { name: 'lesson', lessonId: parts[1] || '', step: parts[2] || 'teach' };
    if (p0 === 'review') return { name: 'review', subjectId: parts[1] || null };
    if (p0 === 'quick') return { name: 'quick' };
    if (p0 === 'mistakes') return { name: 'mistakes', subjectId: parts[1] || 'all' };
    if (p0 === 'library') return { name: 'library', tab: parts[1] || 'search' };
    if (p0 === 'article') return { name: 'article', articleId: parts[1] || '' };
    return { name: 'home' };
  }

  function quizContextFor(route) {
    if (!route) return null;
    if (route.name === 'lesson') return 'lesson:' + route.lessonId;
    if (route.name === 'quick') return 'quick';
    if (route.name === 'mistakes') return 'mistakes';
    return null;
  }

  function flashContextFor(route) {
    if (!route) return null;
    if (route.name === 'lesson') return 'lesson:' + route.lessonId;
    if (route.name === 'review') return 'review:' + ((route.subjectId && SUBJECT_BY_ID[route.subjectId]) ? route.subjectId : 'all');
    if (route.name === 'quick') return 'quick';
    return null;
  }

  /* ----------------------- صف کارت‌ها برای مرور --------------------------- */

  function buildLessonCardQueue(lesson) {
    var today = todayISO();
    var arr = [];
    (lesson.flashcards || []).forEach(function (c, i) {
      var cs = cardState(lesson.id, i);
      var kind = !cs ? 1 : (cs.due <= today ? 0 : 2);
      arr.push({ l: lesson.id, i: i, kind: kind, due: cs ? cs.due : '' });
    });
    arr.sort(function (a, b) {
      if (a.kind !== b.kind) return a.kind - b.kind;
      if (a.kind !== 1 && a.due !== b.due) return a.due < b.due ? -1 : 1;
      return a.i - b.i;
    });
    return arr.map(function (x) { return { l: x.l, i: x.i }; });
  }

  function buildDueCardQueue(subjectId) {
    var due = cardsDueList(subjectId);
    due.sort(function (a, b) {
      var ad = a.cs ? 0 : 1, bd = b.cs ? 0 : 1;
      if (ad !== bd) return ad - bd;
      if (a.cs && b.cs && a.cs.due !== b.cs.due) return a.cs.due < b.cs.due ? -1 : 1;
      if (a.l !== b.l) return a.l < b.l ? -1 : 1;
      return a.i - b.i;
    });
    return due.map(function (x) { return { l: x.l, i: x.i }; });
  }

  function buildQuickCardQueue() {
    var today = todayISO();
    var all = [];
    LESSONS.forEach(function (l) {
      (l.flashcards || []).forEach(function (c, i) {
        var cs = cardState(l.id, i);
        var rank = !cs ? 1 : (cs.due <= today ? 0 : 2);
        all.push({ l: l.id, i: i, rank: rank, due: cs ? cs.due : '', rnd: Math.random() });
      });
    });
    all.sort(function (a, b) {
      if (a.rank !== b.rank) return a.rank - b.rank;
      if (a.rank === 2 && a.due !== b.due) return a.due < b.due ? -1 : 1;
      return a.rnd - b.rnd;
    });
    return all.slice(0, 5).map(function (x) { return { l: x.l, i: x.i }; });
  }

  function quickLessonScore(l) {
    var mCount = 0;
    Object.keys(state.mistakes || {}).forEach(function (k) { if (k.indexOf(l.id + ':') === 0) mCount++; });
    var ls = state.lessons[l.id];
    var quizzed = !!(ls && ls.quiz && typeof ls.quiz.best === 'number');
    return mCount * 40 + (quizzed ? 0 : 50) + (100 - lessonMastery(l));
  }

  function buildQuickQuizRefs() {
    var lessons = LESSONS.slice().sort(function (a, b) {
      var sa = quickLessonScore(a) + Math.random() * 25;
      var sb = quickLessonScore(b) + Math.random() * 25;
      return sb - sa;
    });
    var refs = [];
    var used = {};
    lessons.forEach(function (l) {
      if (refs.length >= 5) return;
      if (!l.quiz || !l.quiz.length) return;
      var mistakesHere = [];
      l.quiz.forEach(function (q, qi) { if (state.mistakes[mistakeKey(l.id, qi)]) mistakesHere.push(qi); });
      var qi = mistakesHere.length ? mistakesHere[Math.floor(Math.random() * mistakesHere.length)] : Math.floor(Math.random() * l.quiz.length);
      var key = l.id + ':' + qi;
      if (used[key]) return;
      used[key] = 1;
      refs.push({ l: l.id, q: qi });
    });
    if (refs.length < 5) {
      var pool = [];
      LESSONS.forEach(function (l) {
        (l.quiz || []).forEach(function (q, qi) { var k = l.id + ':' + qi; if (!used[k]) pool.push({ l: l.id, q: qi }); });
      });
      while (refs.length < 5 && pool.length) {
        var idx = Math.floor(Math.random() * pool.length);
        refs.push(pool.splice(idx, 1)[0]);
      }
    }
    for (var i = refs.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = refs[i]; refs[i] = refs[j]; refs[j] = tmp;
    }
    return refs;
  }

  function ensureFlashForRoute(route) {
    var ctx = flashContextFor(route);
    if (!ctx || !route) return;
    if (route.name === 'lesson') {
      var lesson = LESSON_BY_ID[route.lessonId];
      if (!lesson) return;
      if (ui.flash && ui.flash.context === ctx) return;
      ui.flash = { context: ctx, source: 'lesson', lessonId: lesson.id, queue: buildLessonCardQueue(lesson), pos: 0, flipped: false, done: false, empty: false };
    } else if (route.name === 'review') {
      if (ui.flash && ui.flash.context === ctx) return;
      var sid = (route.subjectId && SUBJECT_BY_ID[route.subjectId]) ? route.subjectId : null;
      var q = buildDueCardQueue(sid);
      ui.flash = { context: ctx, source: 'review', subjectId: sid, queue: q, pos: 0, flipped: false, done: q.length === 0, empty: q.length === 0 };
    } else if (route.name === 'quick') {
      if (!ui.quick) ui.quick = { stage: 'cards', result: null };
      if (ui.quick.stage === 'cards' && (!ui.flash || ui.flash.context !== ctx)) {
        var q2 = buildQuickCardQueue();
        if (q2.length) {
          ui.flash = { context: ctx, source: 'quick', queue: q2, pos: 0, flipped: false, done: false, empty: false };
        } else {
          ui.quick.stage = 'quiz-intro';
          ui.flash = null;
        }
      }
    }
  }

  /* ==========================================================================
   * ۱۶) صفحهٔ موضوع (درس) — درس‌های هر موضوع
   * ======================================================================== */

  function subjectView(route) {
    var s = SUBJECT_BY_ID[route.subjectId];
    if (!s) return notFoundView('این درس پیدا نشد');
    var list = LESSONS_BY_SUBJECT[s.id] || [];
    var m = subjectMastery(s.id);
    var html = '<div class="breadcrumbs"><a href="#/">داشبورد</a><span>›</span><span>' + esc(s.title) + '</span></div>';
    html += '<header class="subject-hero card" style="' + subjectColorVars(s) + '">' +
      '<div class="subject-hero-top"><span class="sh-ico">' + s.icon + '</span><div><h1>' + esc(s.title) + '</h1><div class="sh-en">' + esc(s.en) + '</div></div>' +
      '<div style="margin-inline-start:auto;display:flex;flex-wrap:wrap;gap:6px"><span class="chip">ضریب ' + faNum(s.coefficient) + '</span><span class="chip">' + esc(s.dayFa) + '</span><span class="chip good">تسلط: ' + faNum(m) + '٪</span></div></div>' +
      '<p>' + esc(s.description) + '</p>' +
      '<div class="sh-progress">' + barHtml(m) + '<span style="font-size:.8rem;color:var(--muted)">' + faNum(m) + '٪</span></div>' +
      '</header>';

    html += '<section class="section"><div class="section-head"><h2 class="section-title">📚 درس‌های این موضوع (هفته‌های ۱ تا ۶)</h2><span class="section-sub">' + faNum(list.length) + ' درس آماده</span></div><div class="lesson-list">';
    list.forEach(function (l) {
      var ls = state.lessons[l.id];
      var best = (ls && ls.quiz && typeof ls.quiz.best === 'number') ? faNum(ls.quiz.best) + '٪' : '—';
      var reviewed = 0;
      (l.flashcards || []).forEach(function (c, i) { if (cardState(l.id, i)) reviewed++; });
      var lm = lessonMastery(l);
      html += '<a class="lesson-card card" href="#/lesson/' + l.id + '/teach">' +
        '<span class="lesson-num" title="هفته">' + faNum(l.week) + '</span>' +
        '<div><div class="lc-title">' + esc(l.title) + '</div><div class="lc-sub">' + inline(l.subtitle) + '</div>' +
        '<div class="lc-chips">' +
        '<span class="chip">⏱ ~' + faNum(l.minutes) + ' دقیقه</span>' +
        (ls && ls.read ? '<span class="chip good">✓ خوانده‌شده</span>' : '<span class="chip muted">خوانده‌نشده</span>') +
        '<span class="chip">🃏 ' + faNum(reviewed) + ' از ' + faNum((l.flashcards || []).length) + ' کارت مرور شده</span>' +
        '<span class="chip">📝 بهترین آزمون: ' + best + '</span>' +
        '<span class="chip">🎯 تسلط: ' + faNum(lm) + '٪</span>' +
        '</div></div>' +
        '<span class="lc-go">‹</span></a>';
    });
    html += '</div></section>';

    html += '<section class="section step-actions">' +
      '<a class="btn btn-primary" href="#/review/' + s.id + '">🗂 مرور کارت‌های سررسید این درس</a>' +
      '<a class="btn" href="#/mistakes/' + s.id + '">⚠️ بانک غلط‌های این درس</a>' +
      '<a class="btn" href="#/library/lessons">📚 همهٔ درس‌ها</a>' +
      '</section>';
    return html;
  }

  /* ==========================================================================
   * ۱۷) رندر اصلی
   * ======================================================================== */

  function lessonReaderView(route) {
    var lesson = LESSON_BY_ID[route.lessonId];
    if (!lesson) return notFoundView('این درس پیدا نشد');
    return readerDocHtml(lesson);
  }

  function render(scrollTop) {
    if (typeof document === 'undefined' || !CONTENT) return;
    var route = parseHash();
    var prev = currentRoute;
    currentRoute = route;

    /* پاک کردن وضعیت‌های موقت متعلق به مسیر قبلی */
    var qctx = quizContextFor(route);
    if (ui.quiz && ui.quiz.context !== qctx) { stopQuizTimer(); ui.quiz = null; }
    var fctx = flashContextFor(route);
    if (ui.flash && ui.flash.context !== fctx) ui.flash = null;
    if (route.name !== 'quick' && prev && prev.name === 'quick' && ui.quick) ui.quick = null;
    if (route.name !== 'mistakes' && prev && prev.name === 'mistakes') ui.mistakesLastResult = null;

    var html = '', title = '';
    var readMode = isReadMode();
    try {
      switch (route.name) {
        case 'home':
          html = dashboardView(); title = 'داشبورد'; break;
        case 'plan':
          html = planView(); title = 'برنامهٔ ۱۸ هفته‌ای'; break;
        case 'subject': {
          var ss = SUBJECT_BY_ID[route.subjectId];
          title = ss ? ss.title : 'درس'; html = subjectView(route); break;
        }
        case 'lesson': {
          var ll = LESSON_BY_ID[route.lessonId];
          title = ll ? ll.title : 'درس';
          html = readMode ? lessonReaderView(route) : lessonView(route);
          break;
        }
        case 'review':
          html = reviewView(route); title = 'مرور هوشمند امروز'; break;
        case 'quick':
          html = quickView(); title = 'شروع سریع ۱۰ دقیقه‌ای'; break;
        case 'mistakes':
          html = mistakesView(route); title = 'بانک غلط‌های من'; break;
        case 'library':
          html = libraryView(route); title = 'کتابخانه و دانش‌نامه‌ها'; break;
        case 'article': {
          var aa = ARTICLE_BY_ID[route.articleId];
          title = aa ? aa.title : 'دانش‌نامه'; html = articleView(route); break;
        }
        default:
          html = dashboardView(); title = 'داشبورد';
      }
    } catch (err) {
      html = '<div class="card"><h2>خطایی رخ داد</h2><p style="color:var(--bad)">' + esc(err && err.message ? err.message : String(err)) + '</p><div class="step-actions"><a class="btn btn-primary" href="#/">بازگشت به داشبورد</a></div></div>';
    }

    var view = byId('view');
    if (view) view.innerHTML = html;

    ui.quizVisible = !!(!readMode && ui.quiz && qctx === ui.quiz.context && (
      (route.name === 'lesson' && route.step === 'quiz') ||
      route.name === 'quick' ||
      route.name === 'mistakes'
    ));
    ui.flashVisible = !!(!readMode && ui.flash && !ui.flash.done && fctx === ui.flash.context && (
      (route.name === 'lesson' && route.step === 'cards') ||
      route.name === 'review' ||
      route.name === 'quick'
    ));

    /* جست‌وجوی کتابخانه */
    if (route.name === 'library' && route.tab === 'search') {
      var inp = byId('lib-search-input');
      if (inp && inp.value !== (ui.searchQuery || '')) inp.value = ui.searchQuery || '';
      var sr = byId('search-results');
      if (sr) sr.innerHTML = renderSearchResultsHtml();
    }

    updateSidebar(route);
    updateTopbar(title);
    updateShortcutBar();
    updateReaderBar();

    /* تایمر آزمون */
    if (ui.quizVisible && ui.quiz) {
      if (ui.quiz.answers[ui.quiz.idx] === null) startQuizTimer();
      else stopQuizTimer();
    } else {
      stopQuizTimer();
    }

    if (scrollTop && win && typeof win.scrollTo === 'function') {
      try { win.scrollTo(0, 0); } catch (e) { /* ignore */ }
    }
  }

  /* ==========================================================================
   * ۱۸) آزمون — شروع، پاسخ، تحویل، ثبت نتیجه، بانک غلط‌ها
   * ======================================================================== */

  function stopQuizTimer() {
    if (ui.quiz && ui.quiz.timerId) {
      clearInterval(ui.quiz.timerId);
      ui.quiz.timerId = null;
    }
  }

  function updateTimerChip() {
    var q = ui.quiz;
    var chip = byId('quiz-timer');
    if (!chip || !q) return;
    if (q.answers[q.idx] !== null) {
      chip.textContent = '✓ پاسخ ثبت شد';
      chip.classList.remove('low');
      return;
    }
    chip.textContent = '⏱ ' + faNum(Math.max(0, q.timeLeft)) + ' ثانیه';
    chip.classList.toggle('low', q.timeLeft <= 15);
  }

  function startQuizTimer() {
    var q = ui.quiz;
    if (!q || q.submitted || !q.timerOn) return;
    if (q.timerId) { clearInterval(q.timerId); q.timerId = null; }
    if (q.answers[q.idx] !== null) { updateTimerChip(); return; }
    if (q.timerQuestion !== q.idx) { q.timerQuestion = q.idx; q.timeLeft = TIMER_SECONDS; }
    updateTimerChip();
    q.timerId = setInterval(function () {
      var qq = ui.quiz;
      if (!qq || qq.submitted || qq.answers[qq.idx] !== null) { stopQuizTimer(); return; }
      qq.timeLeft -= 1;
      updateTimerChip();
      if (qq.timeLeft <= 0) {
        stopQuizTimer();
        if (qq.idx < qq.refs.length - 1) {
          qq.idx += 1;
          qq.timerQuestion = -1;
          render(false);
          toast('⏱ زمان این سؤال تمام شد؛ بی‌پاسخ ماند.');
        } else {
          toast('⏱ زمان سؤال آخر تمام شد.');
          askSubmit(true);
        }
      }
    }, 1000);
  }

  function startQuiz(opts) {
    var refs = opts.refs || [];
    if (!refs.length) { toast('سؤالی برای تمرین پیدا نشد.'); return; }
    stopQuizTimer();
    var timerOn = (opts.timerOn !== undefined) ? !!opts.timerOn : (state.settings.timerOn !== false);
    ui.quiz = {
      context: opts.context,
      kind: opts.kind,
      lessonId: opts.lessonId || null,
      refs: refs,
      answers: refs.map(function () { return null; }),
      idx: 0,
      timerOn: timerOn,
      timeLeft: TIMER_SECONDS,
      timerQuestion: -1,
      timerId: null,
      submitted: false,
      startedAt: Date.now(),
      showLesson: opts.showLesson !== false && refs.length > 1,
      label: opts.label || ''
    };
    if (opts.targetHash && win.location.hash !== opts.targetHash) {
      win.location.hash = opts.targetHash;
    } else {
      render(false);
    }
  }

  function quizSelect(optIdx) {
    var q = ui.quiz;
    if (!q || q.submitted) return;
    if (optIdx < 0 || optIdx > 3) return;
    q.answers[q.idx] = optIdx;
    stopQuizTimer();
    render(false);
  }

  function quizGoto(i) {
    var q = ui.quiz;
    if (!q || q.submitted) return;
    if (i < 0 || i >= q.refs.length) return;
    if (i !== q.idx) {
      q.idx = i;
      q.timerQuestion = -1;
      q.timeLeft = TIMER_SECONDS;
    }
    render(false);
  }

  function quizNext() {
    var q = ui.quiz;
    if (!q || q.submitted) return;
    if (q.idx < q.refs.length - 1) {
      q.idx += 1;
      q.timerQuestion = -1;
      q.timeLeft = TIMER_SECONDS;
      render(false);
    } else {
      askSubmit();
    }
  }

  function quizPrev() {
    var q = ui.quiz;
    if (!q || q.submitted) return;
    if (q.idx > 0) {
      q.idx -= 1;
      q.timerQuestion = -1;
      q.timeLeft = TIMER_SECONDS;
      render(false);
    }
  }

  function askSubmit() {
    var q = ui.quiz;
    if (!q || q.submitted) return;
    var blank = 0;
    q.answers.forEach(function (a) { if (a === null) blank++; });
    var body = blank > 0
      ? '<p>هنوز <strong>' + faNum(blank) + ' سؤال</strong> بی‌پاسخ داری. سؤال بی‌پاسخ غلط حساب نمی‌شود، ولی درصد خام و درصد واقعی‌ات را پایین می‌آورد. باز هم تحویل بدهی؟</p>'
      : '<p>همهٔ سؤال‌ها پاسخ داده شده‌اند. آزمون را تحویل بدهیم و نتیجه را ببینیم؟</p>';
    openModal({
      title: 'تحویل آزمون',
      body: body,
      actions: [
        { label: 'بله، تحویل بده', cls: 'btn-primary', fn: function () { closeModal(); submitQuiz(); } },
        { label: 'برگردم به سؤال‌ها', cls: '', fn: function () { closeModal(); } }
      ]
    });
  }

  function submitQuiz() {
    var q = ui.quiz;
    if (!q || q.submitted) return;
    q.submitted = true;
    stopQuizTimer();
    var items = [];
    var correct = 0, wrong = 0, blank = 0;
    q.refs.forEach(function (ref, i) {
      var lesson = LESSON_BY_ID[ref.l];
      var question = lesson.quiz[ref.q];
      var chosen = q.answers[i];
      var isBlank = (chosen === null);
      var isCorrect = !isBlank && chosen === question.answer;
      if (isCorrect) correct++;
      else if (isBlank) blank++;
      else wrong++;
      items.push({ l: ref.l, q: ref.q, chosen: chosen, isCorrect: isCorrect, isBlank: isBlank });
    });
    var total = q.refs.length;
    var rawPct = total ? (correct / total) * 100 : 0;
    var negPct = total ? ((3 * correct - wrong) / (3 * total)) * 100 : 0;
    var kindLabels = {
      'lesson-full': 'آزمون کامل درس',
      'lesson-weak': 'تمرین دوبارهٔ موارد ضعیف',
      'mistakes': 'تمرین از بانک غلط‌ها',
      'quick': 'شروع سریع ۱۰ دقیقه‌ای'
    };
    var result = {
      kind: q.kind,
      kindLabel: kindLabels[q.kind] || 'آزمون',
      lessonId: q.lessonId,
      refs: q.refs.slice(),
      answers: q.answers.slice(),
      items: items,
      total: total, correct: correct, wrong: wrong, blank: blank,
      rawPct: Math.round(rawPct * 10) / 10,
      negPct: Math.round(negPct * 10) / 10,
      at: new Date().toISOString(),
      day: todayISO()
    };
    recordResult(result);
    var kind = q.kind;
    var lid = q.lessonId;
    ui.quiz = null;
    ui.lastResult = result;

    if (kind === 'lesson-full' || kind === 'lesson-weak') {
      var target = '#/lesson/' + lid + '/review';
      if (win.location.hash !== target) win.location.hash = target;
      else render(true);
    } else if (kind === 'quick') {
      if (ui.quick) { ui.quick.stage = 'result'; ui.quick.result = result; }
      else ui.quick = { stage: 'result', result: result };
      if (win.location.hash !== '#/quick') win.location.hash = '#/quick';
      else render(true);
    } else {
      ui.mistakesLastResult = result;
      render(true);
    }
  }

  function recordResult(res) {
    /* بانک غلط‌ها: پاسخ درست → پاک شدن؛ غلط یا بی‌پاسخ → افزودن/به‌روزرسانی */
    res.items.forEach(function (it) {
      if (it.isCorrect) clearMistake(it.l, it.q);
      else addMistake(it.l, it.q);
    });
    var histEntry = {
      at: res.at, day: res.day, kindLabel: res.kindLabel,
      correct: res.correct, wrong: res.wrong, blank: res.blank, total: res.total,
      rawPct: res.rawPct, negPct: res.negPct
    };

    if ((res.kind === 'lesson-full' || res.kind === 'lesson-weak') && res.lessonId) {
      var ls = getLessonState(res.lessonId, true);
      if (res.kind === 'lesson-full') {
        var raw = Math.round(res.rawPct);
        if (ls.quiz.best === null || raw > ls.quiz.best) ls.quiz.best = raw;
        ls.weak = res.items.filter(function (it) { return !it.isCorrect; }).map(function (it) { return it.q; });
      } else {
        var remaining = res.items.filter(function (it) { return !it.isCorrect; }).map(function (it) { return it.q; });
        var tried = {};
        res.items.forEach(function (it) { tried[it.q] = 1; });
        var kept = (ls.weak || []).filter(function (qi) { return !tried[qi]; });
        var merged = kept.concat(remaining);
        merged.sort(function (a, b) { return a - b; });
        ls.weak = merged;
      }
      ls.quiz.attempts = (ls.quiz.attempts || 0) + 1;
      ls.quiz.history.unshift(histEntry);
      if (ls.quiz.history.length > 20) ls.quiz.history.length = 20;
      ls.lastAttempt = res;
    } else if (res.kind === 'quick' || res.kind === 'mistakes') {
      state.quizHistory.unshift(histEntry);
      if (state.quizHistory.length > 20) state.quizHistory.length = 20;
    }
    markStudy();
    saveState();
  }

  /* ==========================================================================
   * ۱۹) فلش‌کارت‌ها (لایتنر)
   * ======================================================================== */

  function flashFlip() {
    var f = ui.flash;
    if (!f || f.done) return;
    f.flipped = !f.flipped;
    render(false);
  }

  function flashRate(rating) {
    var f = ui.flash;
    if (!f || f.done || !f.flipped) return;
    var item = f.queue[f.pos];
    rateCard(item.l, item.i, rating);
    f.pos += 1;
    f.flipped = false;
    if (f.pos >= f.queue.length) {
      f.done = true;
      if (f.source === 'quick' && ui.quick) ui.quick.stage = 'quiz-intro';
    }
    render(false);
  }

  function flashNext() {
    var f = ui.flash;
    if (!f || f.done) return;
    f.pos += 1;
    f.flipped = false;
    if (f.pos >= f.queue.length) {
      f.done = true;
      if (f.source === 'quick' && ui.quick) ui.quick.stage = 'quiz-intro';
    }
    render(false);
  }

  function flashNextKey() {
    var f = ui.flash;
    if (!f || f.done) return;
    if (!f.flipped) flashFlip(); else flashNext();
  }

  /* ==========================================================================
   * ۲۰) شروع سریع، بانک غلط‌ها
   * ======================================================================== */

  function startQuick() {
    stopQuizTimer();
    ui.quiz = null;
    ui.flash = null;
    ui.quick = null;
    if (win.location.hash === '#/quick') render(true);
    else win.location.hash = '#/quick';
  }

  function quickToQuiz() {
    if (!ui.quick) ui.quick = { stage: 'quiz-intro', result: null };
    var refs = buildQuickQuizRefs();
    ui.quick.stage = 'quiz';
    startQuiz({
      context: 'quick', kind: 'quick', refs: refs,
      timerOn: state.settings.timerOn !== false, showLesson: true,
      targetHash: '#/quick', label: 'شروع سریع ۱۰ دقیقه‌ای'
    });
  }

  function practiceMistakes(subjectId) {
    var list = mistakeList(subjectId || 'all');
    if (!list.length) { toast('غلطی برای تمرین نیست.'); return; }
    var refs = list.map(function (m) { return { l: m.lessonId, q: m.qIdx }; });
    startQuiz({ context: 'mistakes', kind: 'mistakes', refs: refs, timerOn: state.settings.timerOn !== false, showLesson: true });
  }

  function practiceMistakesOne(key) {
    var m = state.mistakes[key];
    if (!m) return;
    startQuiz({ context: 'mistakes', kind: 'mistakes', refs: [{ l: m.lessonId, q: m.qIdx }], timerOn: false, showLesson: false });
  }

  /* ==========================================================================
   * ۲۱) مودال، اعلان (Toast)، تم، نمای مطالعه
   * ======================================================================== */

  function openModal(opts) {
    ui.modal = opts || null;
    renderModal();
  }

  function closeModal() {
    ui.modal = null;
    renderModal();
  }

  function renderModal() {
    var root = byId('modal-root');
    if (!root) return;
    if (!ui.modal) { root.innerHTML = ''; return; }
    var m = ui.modal;
    root.innerHTML = '<div class="modal-backdrop" data-action="modal-backdrop">' +
      '<div class="modal" role="dialog" aria-modal="true" aria-label="' + esc(m.title || '') + '">' +
      '<h2>' + esc(m.title || '') + '</h2>' +
      '<div>' + (m.body || '') + '</div>' +
      '<div class="modal-actions">' +
      (m.actions || []).map(function (a, i) {
        return '<button class="btn ' + (a.cls || '') + '" type="button" data-action="modal-action" data-idx="' + i + '">' + esc(a.label) + '</button>';
      }).join('') +
      '</div></div></div>';
  }

  var toastTimer = null;
  function toast(msg) {
    var t = byId('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2400);
  }

  function toggleTheme() {
    var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    var next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { win.localStorage.setItem(THEME_KEY, next); } catch (e) { /* ignore */ }
    refreshThemeButtons();
    toast(next === 'dark' ? 'تم تاریک فعال شد 🌙' : 'تم روشن فعال شد ☀️');
  }

  function refreshThemeButtons() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    var th = byId('tb-theme');
    if (th) th.textContent = dark ? '☀️' : '🌙';
    var sbBtn = (typeof document.querySelector === 'function') ? document.querySelector('#sb-tools [data-action="toggle-theme"]') : null;
    if (sbBtn) sbBtn.textContent = dark ? '☀️ تم روشن' : '🌙 تم تاریک';
  }

  function toggleReadMode(force) {
    var on = (force === undefined) ? !isReadMode() : !!force;
    document.body.classList.toggle('read-mode', on);
    document.body.classList.remove('sidebar-open');
    updateReaderBar();
    render(true);
  }

  /* ==========================================================================
   * ۲۲) پشتیبان‌گیری، بازیابی و بازنشانی
   * ======================================================================== */

  function exportProgress() {
    try {
      var data = { app: 'arshad-it-offline', version: 1, exportedAt: new Date().toISOString(), progress: state };
      var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'arshad-it-progress-' + todayISO() + '.json';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () {
        try { document.body.removeChild(a); URL.revokeObjectURL(url); } catch (e) { /* ignore */ }
      }, 120);
      toast('پشتیبان پیشرفت آماده شد ⬇️');
    } catch (e) {
      toast('ساخت فایل پشتیبان ممکن نشد.');
    }
  }

  function handleImportFile(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(String(reader.result));
        var prog = (parsed && parsed.progress) ? parsed.progress : parsed;
        if (!prog || typeof prog !== 'object' || !prog.lessons) throw new Error('bad file');
        var merged = mergeDefaults(prog);
        var nLessons = Object.keys(merged.lessons).length;
        openModal({
          title: 'بازیابی پیشرفت از فایل پشتیبان',
          body: '<p>این فایل شامل پیشرفت <strong>' + faNum(nLessons) + ' درس</strong>، <strong>' + faNum(Object.keys(merged.mistakes).length) + ' غلط</strong> در بانک غلط‌ها و <strong>' + faNum(merged.bookmarks.length) + ' مورد نشان‌شده</strong> است. با تأیید، پیشرفت فعلی با این فایل جایگزین می‌شود.</p>',
          actions: [
            {
              label: 'بله، بازیابی کن', cls: 'btn-primary', fn: function () {
                closeModal();
                state = merged;
                saveState();
                ui.quiz = null; ui.flash = null; ui.quick = null; ui.mistakesLastResult = null;
                render(true);
                toast('پیشرفت با موفقیت بازیابی شد ✅');
              }
            },
            { label: 'انصراف', cls: '', fn: function () { closeModal(); } }
          ]
        });
      } catch (e) {
        toast('این فایل پشتیبان معتبر نیست.');
      }
    };
    reader.onerror = function () { toast('خواندن فایل ممکن نشد.'); };
    reader.readAsText(file);
  }

  function askReset() {
    openModal({
      title: 'بازنشانی همهٔ پیشرفت',
      body: '<p>همهٔ پیشرفت (درس‌های خوانده‌شده، جعبه‌های لایتنر، نمرهٔ آزمون‌ها، بانک غلط‌ها و نشان‌شده‌ها) پاک می‌شود و این کار برگشت‌ناپذیر است. اگر می‌خواهی، اول «⬇️ پشتیبان» بگیر.</p>',
      actions: [
        {
          label: 'بله، همه را پاک کن', cls: 'btn-bad', fn: function () {
            closeModal();
            state = defaultState();
            saveState();
            ui.quiz = null; ui.flash = null; ui.quick = null; ui.mistakesLastResult = null;
            render(true);
            toast('همهٔ پیشرفت بازنشانی شد.');
          }
        },
        { label: 'انصراف', cls: '', fn: function () { closeModal(); } }
      ]
    });
  }

  function setLessonRead(lid, val) {
    if (!LESSON_BY_ID[lid]) return;
    var ls = getLessonState(lid, true);
    ls.read = !!val;
    ls.readAt = val ? new Date().toISOString() : null;
    if (val) { markStudy(); toast('درس را خواندی؛ عالیه! 🎉'); }
    else toast('علامت خوانده‌شده برداشته شد.');
    saveState();
    render(false);
  }

  /* ==========================================================================
   * ۲۳) رخدادها — کلیک، تغییر، ورودی و کلیدهای میانبر
   * ======================================================================== */

  function findActionEl(target) {
    var node = target;
    while (node && node !== document) {
      if (node.getAttribute && node.getAttribute('data-action')) return node;
      node = node.parentNode;
    }
    return null;
  }

  function onClick(e) {
    var t = e.target;
    var actionEl = findActionEl(t);
    if (actionEl) {
      var action = actionEl.getAttribute('data-action');
      var handled = handleAction(action, actionEl, e);
      if (handled && e.preventDefault) e.preventDefault();
    }
    /* بستن منوی موبایل پس از کلیک روی لینک‌های داخل نوار کناری */
    if (t && t.closest) {
      var a = t.closest('a[href^="#"]');
      if (a && a.closest && a.closest('#sidebar') && document.body.classList.contains('sidebar-open')) {
        document.body.classList.remove('sidebar-open');
      }
    }
  }

  function handleAction(action, el, e) {
    switch (action) {
      case 'toggle-theme': toggleTheme(); return true;
      case 'toggle-read-mode': toggleReadMode(); return true;
      case 'exit-read-mode': toggleReadMode(false); return true;
      case 'print-page': if (win && typeof win.print === 'function') win.print(); return true;
      case 'open-sidebar': document.body.classList.add('sidebar-open'); return true;
      case 'close-sidebar': document.body.classList.remove('sidebar-open'); return true;
      case 'export-progress': exportProgress(); return true;
      case 'import-progress': {
        var fi = byId('import-file');
        if (fi) fi.click();
        return true;
      }
      case 'reset-progress': askReset(); return true;
      case 'modal-backdrop':
        if (e && e.target === el) closeModal();
        return true;
      case 'modal-action': {
        var idx = parseInt(el.getAttribute('data-idx'), 10);
        var m = ui.modal;
        if (m && m.actions && m.actions[idx]) m.actions[idx].fn();
        return true;
      }
      case 'bookmark-toggle': {
        var key = el.getAttribute('data-key');
        var added = toggleBookmark(key);
        toast(added ? '⭐ به نشان‌شده‌ها اضافه شد.' : 'از نشان‌شده‌ها حذف شد.');
        render(false);
        return true;
      }
      case 'bookmark-remove': {
        var k2 = el.getAttribute('data-key');
        toggleBookmark(k2);
        toast('از نشان‌شده‌ها حذف شد.');
        render(false);
        return true;
      }
      case 'mark-read': {
        setLessonRead(el.getAttribute('data-lesson'), el.getAttribute('data-value') === '1');
        return true;
      }
      case 'quiz-start': {
        var lid = el.getAttribute('data-lesson');
        var mode = el.getAttribute('data-mode') || 'full';
        var lesson = LESSON_BY_ID[lid];
        if (!lesson) return true;
        if (mode === 'weak') {
          var ls = getLessonState(lid, false);
          var weak = (ls && ls.weak) ? ls.weak.slice() : [];
          if (!weak.length) { toast('مورد ضعیفی برای تمرین نیست؛ آزمون کامل را شروع کن.'); return true; }
          startQuiz({
            context: 'lesson:' + lid, kind: 'lesson-weak', lessonId: lid,
            refs: weak.map(function (qi) { return { l: lid, q: qi }; }),
            showLesson: false, targetHash: '#/lesson/' + lid + '/quiz', label: 'تمرین دوبارهٔ موارد ضعیف'
          });
        } else {
          startQuiz({
            context: 'lesson:' + lid, kind: 'lesson-full', lessonId: lid,
            refs: (lesson.quiz || []).map(function (q, qi) { return { l: lid, q: qi }; }),
            showLesson: false, targetHash: '#/lesson/' + lid + '/quiz', label: 'آزمون کامل درس'
          });
        }
        return true;
      }
      case 'quiz-select': quizSelect(parseInt(el.getAttribute('data-opt'), 10)); return true;
      case 'quiz-next': quizNext(); return true;
      case 'quiz-prev': quizPrev(); return true;
      case 'quiz-jump': quizGoto(parseInt(el.getAttribute('data-idx'), 10)); return true;
      case 'quiz-submit': askSubmit(); return true;
      case 'flash-flip': flashFlip(); return true;
      case 'flash-rate': flashRate(el.getAttribute('data-rating')); return true;
      case 'flash-next': flashNext(); return true;
      case 'flash-restart': {
        var lid3 = el.getAttribute('data-lesson');
        var l3 = LESSON_BY_ID[lid3];
        if (!l3) return true;
        ui.flash = { context: 'lesson:' + lid3, source: 'lesson', lessonId: lid3, queue: buildLessonCardQueue(l3), pos: 0, flipped: false, done: false, empty: false };
        render(false);
        return true;
      }
      case 'quick-start': startQuick(); return true;
      case 'quick-to-quiz': quickToQuiz(); return true;
      case 'quick-retry-wrong': {
        var qr = ui.quick && ui.quick.result;
        if (!qr) return true;
        var wrefs = qr.items.filter(function (it) { return !it.isCorrect; }).map(function (it) { return { l: it.l, q: it.q }; });
        if (!wrefs.length) return true;
        startQuiz({ context: 'quick', kind: 'quick', refs: wrefs, timerOn: state.settings.timerOn !== false, showLesson: true, targetHash: '#/quick' });
        return true;
      }
      case 'mistakes-practice': practiceMistakes(el.getAttribute('data-subject') || 'all'); return true;
      case 'mistakes-practice-one': practiceMistakesOne(el.getAttribute('data-key')); return true;
      case 'mistakes-practice-last': {
        var mr = ui.mistakesLastResult;
        if (!mr) return true;
        var mrefs = mr.items.filter(function (it) { return !it.isCorrect; }).map(function (it) { return { l: it.l, q: it.q }; });
        if (!mrefs.length) return true;
        startQuiz({ context: 'mistakes', kind: 'mistakes', refs: mrefs, timerOn: state.settings.timerOn !== false, showLesson: true });
        return true;
      }
      case 'dismiss-mistakes-result': ui.mistakesLastResult = null; render(false); return true;
      case 'mistakes-exit': stopQuizTimer(); ui.quiz = null; render(false); return true;
      case 'mistake-remove': {
        var key3 = el.getAttribute('data-key');
        if (state.mistakes[key3]) {
          delete state.mistakes[key3];
          saveState();
          toast('از بانک غلط‌ها حذف شد.');
        }
        render(false);
        return true;
      }
      case 'mistakes-clear-all': {
        openModal({
          title: 'پاک کردن بانک غلط‌ها',
          body: '<p>همهٔ سؤال‌های بانک غلط پاک شوند؟ هر وقت دوباره در آزمون اشتباه کنی، خودکار برمی‌گردند.</p>',
          actions: [
            {
              label: 'بله، پاک کن', cls: 'btn-bad', fn: function () {
                closeModal();
                state.mistakes = {};
                ui.mistakesLastResult = null;
                saveState();
                render(false);
                toast('بانک غلط‌ها خالی شد.');
              }
            },
            { label: 'انصراف', cls: '', fn: function () { closeModal(); } }
          ]
        });
        return true;
      }
      default:
        return false;
    }
  }

  function onChange(e) {
    var t = e.target;
    if (!t || !t.id) return;
    if (t.id === 'import-file') {
      if (t.files && t.files[0]) handleImportFile(t.files[0]);
      t.value = '';
    } else if (t.id === 'quiz-timer-toggle') {
      state.settings.timerOn = !!t.checked;
      saveState();
      toast(t.checked ? '⏱ زمان‌سنج روشن شد (۹۰ ثانیه برای هر سؤال).' : 'زمان‌سنج خاموش شد.');
    }
  }

  var debouncedSearch = debounce(function (val) {
    ui.searchQuery = val;
    if (currentRoute && currentRoute.name === 'library' && currentRoute.tab === 'search') {
      var inp = byId('lib-search-input');
      if (inp && typeof document.activeElement !== 'undefined' && document.activeElement !== inp && inp.value !== val) inp.value = val;
      var sr = byId('search-results');
      if (sr) sr.innerHTML = renderSearchResultsHtml();
    }
  }, 140);

  function onInput(e) {
    var t = e.target;
    if (!t || !t.id) return;
    if (t.id === 'sb-search') {
      ui.searchQuery = t.value;
      if (!(currentRoute && currentRoute.name === 'library' && currentRoute.tab === 'search')) {
        if (win.location.hash !== '#/library/search') win.location.hash = '#/library/search';
        else render(false);
      }
      debouncedSearch(t.value);
    } else if (t.id === 'lib-search-input') {
      ui.searchQuery = t.value;
      debouncedSearch(t.value);
    }
  }

  function digitToNum(k) {
    if (!k || k.length !== 1) return 0;
    if (k >= '1' && k <= '4') return k.charCodeAt(0) - 48;
    var p = FA_DIGITS.indexOf(k);
    if (p >= 1 && p <= 4) return p;
    var a = '٠١٢٣٤٥٦٧٨٩'.indexOf(k);
    if (a >= 1 && a <= 4) return a;
    return 0;
  }

  function onKeydown(e) {
    var t = e.target;
    var tag = (t && t.tagName) ? String(t.tagName).toUpperCase() : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) {
      if (e.key === 'Escape' && ui.modal) closeModal();
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var key = e.key;
    if (key === 'l' || key === 'L' || key === 'ل') { e.preventDefault(); toggleTheme(); return; }
    if (key === 'Escape') {
      if (ui.modal) { closeModal(); return; }
      if (isReadMode()) { toggleReadMode(false); return; }
      if (document.body.classList.contains('sidebar-open')) { document.body.classList.remove('sidebar-open'); return; }
      return;
    }
    if (ui.modal) return;
    if (isReadMode()) return;

    var interactive = (tag === 'BUTTON' || tag === 'A' || tag === 'SUMMARY');
    if (interactive && (key === 'Enter' || key === ' ' || key === 'Spacebar')) return;

    var num = digitToNum(key);
    if (ui.quizVisible && ui.quiz && !ui.quiz.submitted) {
      if (num >= 1 && num <= 4) { e.preventDefault(); quizSelect(num - 1); return; }
      if (key === 'Enter' || key === 'ArrowRight') { e.preventDefault(); quizNext(); return; }
      if (key === 'ArrowLeft') { e.preventDefault(); quizPrev(); return; }
      return;
    }
    if (ui.flashVisible && ui.flash && !ui.flash.done) {
      if (key === ' ' || key === 'Spacebar' || e.code === 'Space') { e.preventDefault(); flashFlip(); return; }
      if (ui.flash.flipped) {
        if (num === 1) { e.preventDefault(); flashRate('know'); return; }
        if (num === 2) { e.preventDefault(); flashRate('review'); return; }
        if (num === 3) { e.preventDefault(); flashRate('hard'); return; }
      }
      if (key === 'Enter' || key === 'ArrowRight') { e.preventDefault(); flashNextKey(); return; }
    }
  }

  function onRouteChange() {
    if (typeof document !== 'undefined' && document.body) document.body.classList.remove('sidebar-open');
    render(true);
  }

  /* ==========================================================================
   * ۲۴) راه‌اندازی
   * ======================================================================== */

  function init() {
    state = loadState();
    document.addEventListener('click', onClick);
    document.addEventListener('change', onChange);
    document.addEventListener('input', onInput);
    document.addEventListener('keydown', onKeydown);
    win.addEventListener('hashchange', onRouteChange);

    /* Service Worker فقط روی http/https ثبت می‌شود؛ روی file:// بی‌صدا رد می‌شود */
    if ('serviceWorker' in navigator && (win.location.protocol === 'http:' || win.location.protocol === 'https:')) {
      win.addEventListener('load', function () {
        try {
          navigator.serviceWorker.register('./sw.js').catch(function () { /* silent */ });
        } catch (e) { /* silent */ }
      });
    }

    if (!CONTENT) {
      var v = byId('view');
      if (v) v.innerHTML = notFoundView('دادهٔ درسی بارگذاری نشد');
      return;
    }
    refreshThemeButtons();
    render(true);
  }

  /* ابزارهای آزمون/دیباگ (برای بررسی سریع در کنسول مرورگر یا تست خودکار) */
  if (win) {
    win.ARSHAD_IT_DEBUG = {
      parseHash: parseHash,
      toJalali: toJalali,
      jalaliFull: jalaliFull,
      todayISO: todayISO,
      addDaysISO: addDaysISO,
      slotFor: slotFor,
      weekInfoForDate: weekInfoForDate,
      getNextScheduled: getNextScheduled,
      getTodayPlan: getTodayPlan,
      normalizeFa: normalizeFa,
      searchAll: searchAll,
      buildSearchIndex: buildSearchIndex,
      computeStreak: computeStreak,
      lessonMastery: lessonMastery,
      subjectMastery: subjectMastery,
      overallMastery: overallMastery,
      rateCard: rateCard,
      cardsDueCount: cardsDueCount,
      cardsDueList: cardsDueList,
      mistakeList: mistakeList,
      mistakeCount: mistakeCount,
      mergeDefaults: mergeDefaults,
      defaultState: defaultState,
      buildLessonCardQueue: buildLessonCardQueue,
      buildDueCardQueue: buildDueCardQueue,
      buildQuickCardQueue: buildQuickCardQueue,
      buildQuickQuizRefs: buildQuickQuizRefs,
      recordResult: recordResult,
      setState: function (s) { state = s; },
      getState: function () { return state; },
      getUI: function () { return ui; },
      render: render,
      startQuiz: startQuiz,
      submitQuiz: submitQuiz,
      quizSelect: quizSelect,
      quizNext: quizNext,
      flashFlip: flashFlip,
      flashRate: flashRate,
      flashNext: flashNext
    };
  }

  if (typeof document === 'undefined') return; /* محیط تست غیر DOM (مثل QuickJS) */
  init();
})();

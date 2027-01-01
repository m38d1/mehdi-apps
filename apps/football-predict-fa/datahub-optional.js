/* offline-audit: optional-network — optional fixtures from data.mehdiaskari.ir/v1/football after first paint; sample responses never overwrite user matches, failures stay silent and the app remains fully usable offline */
/*
 * datahub-optional.js — اتصال پیش‌فرض و اختیاری «پیش‌بینی فوتبال» به مرکز دادهٔ مهدی‌اپس
 * -----------------------------------------------------------------------------------------
 * · GET https://data.mehdiaskari.ir/v1/football (عمومی، بدون کلید) — بعد از اولین رنگ‌آمیزی
 * · پاسخ زنده (sample:false): بازی‌های تازه اضافه/به‌روز می‌شوند، ولی پیش‌بینی، رأی و
 *   نظرسنجی خود کاربر روی همان بازی‌ها حفظ می‌شود؛ بازی‌های دستی کاربر دست‌نخورده‌اند.
 * · پاسخ نمونه (sample:true): فقط وقتی اپ هیچ بازی‌ای ندارد، با برچسب روشن
 *   «نمونهٔ آفلاین — برنامهٔ واقعی بازی‌ها نیست» نشانده می‌شود (صفحه خالی نماند).
 * · هر خطا/آفلاین بی‌صدا نادیده گرفته می‌شود؛ همه‌چیز آفلاین کار می‌کند.
 */
(function () {
  'use strict';
  var DH = window.MehdiDataHub;
  if (!DH || typeof DH.getJSON !== 'function') return;

  var P = 'match:';
  var META_KEY = 'meta:fixtures';
  var TS_KEY = 'ms:datahub:football:ts';
  var CACHE_KEY = 'ms:datahub:football:payload';
  var THROTTLE_MS = 10 * 60 * 1000;

  var LABELS = {
    sample: ['نمونهٔ آفلاین — برنامهٔ واقعی بازی‌ها نیست', 'Offline sample — not the real fixture list', 'عيّنة دون اتصال — ليست جدول المباريات الحقيقي', '离线示例 — 非真实赛程'],
    live: ['برنامهٔ زنده', 'Live fixtures', 'جدول المباريات الحيّ', '实时赛程']
  };
  function langIdx() {
    var l = '';
    try { l = String(document.documentElement.lang || localStorage.getItem('ui:lang') || 'fa').toLowerCase(); } catch (e) {}
    if (l.indexOf('zh') === 0) return 3;
    l = l.slice(0, 2);
    return l === 'en' ? 1 : l === 'ar' ? 2 : 0;
  }
  function label(kind) { var i = langIdx(); return LABELS[kind][i] || LABELS[kind][0]; }
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }

  function matchKeys() {
    var out = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf(P) === 0) out.push(k);
      }
    } catch (e) {}
    return out;
  }
  function readMatch(id) {
    try { var raw = localStorage.getItem(P + id); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
  }
  function saveMatch(item) {
    try { localStorage.setItem(P + item.id, JSON.stringify(item)); return true; } catch (e) { return false; }
  }

  /* kickoff ISO (UTC) → تاریخ/ساعت محلی تهران (UTC+3:30، بدون ساعت تابستانی) */
  function tehranWhen(iso) {
    var ms = Date.parse(String(iso || ''));
    if (!isFinite(ms)) return null;
    var d = new Date(ms + 3.5 * 3600 * 1000);
    if (!isFinite(d.getTime())) return null;
    return {
      date: d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate()),
      time: pad2(d.getUTCHours()) + ':' + pad2(d.getUTCMinutes())
    };
  }
  function safeId(raw, fallback) {
    var s = String(raw == null ? '' : raw).replace(/[^a-zA-Z0-9_-]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
    if (!s) s = String(fallback || 'x');
    return 'hub-' + s.slice(0, 60);
  }
  function isFinishedStatus(s) { return /^(ft|aet|pen|finished|ended|full[- ]?time)$/i.test(String(s || '').trim()); }

  function buildIncoming(list) {
    var out = [];
    (list || []).forEach(function (f, idx) {
      if (!f || !f.home || !f.away) return;
      var when = tehranWhen(f.kickoff || f.date || f.startTime);
      if (!when) return;
      var fin = isFinishedStatus(f.status);
      var hs = f.homeScore != null ? f.homeScore : (f.score && f.score.home != null ? f.score.home : (f.goalsHome != null ? f.goalsHome : null));
      var as = f.awayScore != null ? f.awayScore : (f.score && f.score.away != null ? f.score.away : (f.goalsAway != null ? f.goalsAway : null));
      out.push({
        id: safeId(f.id, 'fixture-' + idx + '-' + f.home + '-' + f.away + '-' + when.date),
        league: String(f.league || '').trim(),
        home: String(f.home).trim(),
        away: String(f.away).trim(),
        date: when.date,
        time: when.time,
        status: fin ? 'finished' : 'upcoming',
        homeScore: fin && isFinite(Number(hs)) && hs !== null && hs !== '' ? Math.max(0, Math.round(Number(hs))) : null,
        awayScore: fin && isFinite(Number(as)) && as !== null && as !== '' ? Math.max(0, Math.round(Number(as))) : null
      });
    });
    return out;
  }

  function applyPayload(payload, opts) {
    if (!payload || payload.ok !== true || !payload.data) return false;
    var list = buildIncoming(payload.data.fixtures || []);
    if (!list.length) return false;
    var sample = payload.sample === true;
    var existingKeys = matchKeys();
    var quiet = !!(opts && opts.quiet);

    /* دادهٔ نمونه روی اپِ دارای بازی (کاربر/زنده) نمی‌نشیند */
    if (sample && existingKeys.length > 0) return false;

    /* حداکثر ترتیب فعلی */
    var maxOrder = 0;
    for (var k = 0; k < existingKeys.length; k++) {
      var it = readMatch(existingKeys[k].slice(P.length));
      if (it && Number(it.order) > maxOrder) maxOrder = Number(it.order);
    }

    var changed = false;
    for (var i = 0; i < list.length; i++) {
      var inc = list[i];
      var prev = readMatch(inc.id);
      var next;
      if (prev) {
        /* ادغام: دادهٔ تازه + حفظ پیش‌بینی/رأی/نظرسنجی کاربر */
        next = {};
        for (var pk in prev) { if (Object.prototype.hasOwnProperty.call(prev, pk)) next[pk] = prev[pk]; }
        next.league = inc.league || prev.league || '';
        next.home = inc.home;
        next.away = inc.away;
        next.date = inc.date;
        next.time = inc.time;
        next.status = inc.status;
        next.homeScore = inc.homeScore != null ? inc.homeScore : (prev.status === 'finished' ? prev.homeScore : null);
        next.awayScore = inc.awayScore != null ? inc.awayScore : (prev.status === 'finished' ? prev.awayScore : null);
        next.src = 'datahub';
        if (sample) next.sample = true;
        else { try { delete next.sample; } catch (e) { next.sample = undefined; } }
        delete next._key;
      } else {
        maxOrder += 1;
        next = {
          id: inc.id, order: maxOrder, league: inc.league, home: inc.home, away: inc.away,
          date: inc.date, time: inc.time, status: inc.status,
          homeScore: inc.homeScore, awayScore: inc.awayScore,
          predHome: null, predAway: null, poll: { home: 0, draw: 0, away: 0 }, voted: null, src: 'datahub'
        };
        if (sample) next.sample = true;
      }
      saveMatch(next);
      changed = true;
    }

    var count = existingKeys.length + list.filter(function (x) { return !readMatch(x.id); }).length;
    var meta = { id: 'fixtures', label: label(sample ? 'sample' : 'live'), ts: payload.updatedAt || new Date().toISOString(), sample: sample, count: matchKeys().length };
    try { localStorage.setItem(META_KEY, JSON.stringify(meta)); } catch (e) {}
    if (changed && !quiet) { try { if (typeof window.__i18nRefresh === 'function') window.__i18nRefresh(); } catch (e) {} }
    return changed;
  }

  function run() {
    try {
      var cached = DH.store.get(CACHE_KEY, null);
      if (cached && cached.payload) applyPayload(cached.payload, { quiet: true });
      var last = 0;
      try { last = Number(localStorage.getItem(TS_KEY) || 0); } catch (e) {}
      if (Date.now() - last < THROTTLE_MS) return;
      DH.getJSON('/v1/football', { timeoutMs: 7000 }).then(function (payload) {
        try { localStorage.setItem(TS_KEY, String(Date.now())); } catch (e) {}
        if (payload && payload.ok === true) DH.store.set(CACHE_KEY, { payload: payload });
        applyPayload(payload);
      }, function () { /* آفلاین/خطا — بی‌صدا */ });
    } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(run, 350); });
  else setTimeout(run, 350);
})();

/*!
 * templates/movies-list-fa.js — کارت استوری «فیلم و سریال · واچ‌لیست»
 * Accent: Play violet #9333EA · داده‌های نمونه کاملاً خیالی‌اند.
 */
(function () {
  'use strict';
  var SC = window.ShareCard;
  if (!SC) throw new Error('share-card.js must load before templates/movies-list-fa.js');

  var PALETTE = {
    light: {
      accent: '#9333EA', accentText: '#7E22CE', accentInk: '#FFFFFF',
      soft: 'rgba(147,51,234,0.10)', lineAccent: 'rgba(147,51,234,0.28)',
      glow: 'rgba(147,51,234,0.15)', glowMid: 'rgba(147,51,234,0.045)', glow2: 'rgba(244,63,94,0.08)',
      ring: 'rgba(147,51,234,0.15)', ring2: 'rgba(20,22,27,0.05)'
    },
    dark: {
      accent: '#C084FC', accentText: '#D8B4FE', accentInk: '#2E1065',
      soft: 'rgba(192,132,252,0.16)', lineAccent: 'rgba(192,132,252,0.30)',
      glow: 'rgba(192,132,252,0.22)', glowMid: 'rgba(192,132,252,0.06)', glow2: 'rgba(251,113,133,0.09)',
      ring: 'rgba(192,132,252,0.16)', ring2: 'rgba(255,255,255,0.05)'
    }
  };

  var SAMPLE = {
    year: '۱۴۰۴',
    titles: 84,
    movies: 52,
    series: 32,
    episodes: 186,
    hours: 214,
    avgRating: 7.9,
    genres: [
      { name: 'علمی-تخیلی', pct: 34 },
      { name: 'درام', pct: 26 },
      { name: 'جنایی', pct: 18 },
      { name: 'کمدی', pct: 12 }
    ],
    best: [
      { title: 'مدار نهم', meta: 'علمی-تخیلی · سریال', rating: 9.4 },
      { title: 'تابستان بی‌پایان', meta: 'درام · فیلم', rating: 9.1 },
      { title: 'سکوت پرنده', meta: 'جنایی · مینی‌سریال', rating: 8.8 }
    ]
  };

  var FIELDS = [
    { key: 'year', label: 'سال (متن)', type: 'text' },
    { key: 'titles', label: 'تعداد فیلم و سریال', type: 'number', min: 0, max: 9999 },
    { key: 'movies', label: 'فیلم', type: 'number', min: 0, max: 9999 },
    { key: 'series', label: 'سریال', type: 'number', min: 0, max: 9999 },
    { key: 'episodes', label: 'قسمت', type: 'number', min: 0, max: 99999 },
    { key: 'hours', label: 'ساعت تماشا', type: 'number', min: 0, max: 99999 },
    { key: 'avgRating', label: 'میانگین امتیاز (از ۱۰)', type: 'number', min: 0, max: 10, step: 0.1 }
  ];

  function normalize(raw) {
    raw = raw || {};
    var genres = SAMPLE.genres;
    if (Array.isArray(raw.genres)) {
      var gs = [];
      raw.genres.forEach(function (g) {
        if (!g || gs.length >= 4) return;
        var nm = String(g.name == null ? '' : g.name).trim().slice(0, 30);
        var pc = Math.round(SC.clamp(SC.parseNum(g.pct, 0), 0, 100));
        if (nm && pc > 0) gs.push({ name: nm, pct: pc });
      });
      if (gs.length) genres = gs;
    }
    var best = SAMPLE.best;
    if (Array.isArray(raw.best)) {
      var bs = [];
      raw.best.forEach(function (b) {
        if (!b || bs.length >= 3) return;
        var title = String(b.title == null ? '' : b.title).trim().slice(0, 40);
        if (!title) return;
        bs.push({
          title: title,
          meta: String(b.meta == null ? '' : b.meta).trim().slice(0, 46),
          rating: SC.clamp(SC.parseNum(b.rating, 0), 0, 10)
        });
      });
      if (bs.length) best = bs;
    }
    return {
      year: raw.year != null && String(raw.year).trim() ? String(raw.year).trim().slice(0, 16) : SAMPLE.year,
      titles: Math.round(SC.clamp(SC.parseNum(raw.titles, SAMPLE.titles), 0, 9999)),
      movies: Math.round(SC.clamp(SC.parseNum(raw.movies, SAMPLE.movies), 0, 9999)),
      series: Math.round(SC.clamp(SC.parseNum(raw.series, SAMPLE.series), 0, 9999)),
      episodes: Math.round(SC.clamp(SC.parseNum(raw.episodes, SAMPLE.episodes), 0, 99999)),
      hours: Math.round(SC.clamp(SC.parseNum(raw.hours, SAMPLE.hours), 0, 99999)),
      avgRating: SC.clamp(SC.parseNum(raw.avgRating, SAMPLE.avgRating), 0, 10),
      genres: genres,
      best: best
    };
  }

  function build(data) {
    var d = normalize(data);
    var fa = SC.faInt;
    var subParts = [fa(d.movies) + ' فیلم', fa(d.series) + ' سریال'];
    if (d.episodes > 0) subParts.push(fa(d.episodes) + ' قسمت');
    var ratingTxt = SC.faDec(d.avgRating, 1);
    return {
      pill: 'کارنامهٔ ' + d.year,
      footerLeft: 'کارت استوری · ۱۰۸۰×۱۹۲۰',
      hero: {
        kind: 'stat',
        label: 'امسال دیدم',
        value: fa(d.titles),
        unit: 'فیلم و سریال',
        sub: subParts.join(' · '),
        footer: [
          { value: fa(d.hours), label: 'ساعت تماشا', accent: true },
          { value: ratingTxt, label: 'میانگین امتیاز از ۱۰' }
        ]
      },
      blocks: [
        {
          type: 'bars',
          title: 'برترین ژانرها',
          note: 'سهم از زمان تماشا',
          items: d.genres.map(function (g) {
            return { label: g.name, value: SC.faPct(g.pct), pct: g.pct };
          })
        },
        {
          type: 'rows',
          title: 'بهترین‌های سال',
          note: 'امتیاز من',
          items: d.best.map(function (b, i) {
            return { badge: fa(i + 1), label: b.title, sub: b.meta, value: SC.faDec(b.rating, 1) };
          })
        }
      ]
    };
  }

  SC.registerTemplate({
    id: 'movies-list-fa',
    appName: 'فیلم و سریال',
    tagline: 'واچ‌لیست آفلاین · امضای بنفش Play',
    shareText: 'کارنامهٔ سینمایی امسال من',
    accent: '#9333EA',
    icon: {
      stops: ['#9333EA', '#7828BC', '#581C87'],
      glyphs: [
        { type: 'rect', x: 28, y: 34, w: 44, h: 38, rx: 5 },
        { type: 'path', d: 'M 28 45 H 72' },
        { type: 'path', d: 'M 37 45 L 47 34' },
        { type: 'path', d: 'M 52 45 L 62 34' },
        { type: 'path', d: 'M 46 52.5 L 57.5 58.5 L 46 64.5 Z' }
      ]
    },
    palette: PALETTE,
    sample: SAMPLE,
    fields: FIELDS,
    normalize: normalize,
    build: build
  });
})();

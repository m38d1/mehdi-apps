/*!
 * templates/pmbok8-offline.js — کارت استوری «راهنمای PMBOK ویرایش هشتم»
 * Accent: Indigo #4F46E5 · داده‌های نمونه کاملاً خیالی‌اند.
 */
(function () {
  'use strict';
  var SC = window.ShareCard;
  if (!SC) throw new Error('share-card.js must load before templates/pmbok8-offline.js');

  var PALETTE = {
    light: {
      accent: '#4F46E5', accentText: '#4338CA', accentInk: '#FFFFFF',
      soft: 'rgba(79,70,229,0.10)', lineAccent: 'rgba(79,70,229,0.28)',
      glow: 'rgba(79,70,229,0.14)', glowMid: 'rgba(79,70,229,0.045)', glow2: 'rgba(14,165,233,0.07)',
      ring: 'rgba(79,70,229,0.15)', ring2: 'rgba(20,22,27,0.05)'
    },
    dark: {
      accent: '#818CF8', accentText: '#A5B4FC', accentInk: '#1E1B4B',
      soft: 'rgba(129,140,248,0.16)', lineAccent: 'rgba(129,140,248,0.30)',
      glow: 'rgba(129,140,248,0.22)', glowMid: 'rgba(129,140,248,0.06)', glow2: 'rgba(56,189,248,0.09)',
      ring: 'rgba(129,140,248,0.16)', ring2: 'rgba(255,255,255,0.05)'
    }
  };

  var SAMPLE = {
    processes: 31,
    processesTotal: 40,
    bestQuiz: 82,
    streakDays: 12,
    cardsMastered: 44,
    cardsTotal: 68
  };

  var FIELDS = [
    { key: 'processes', label: 'فرآیندهای یادگرفته‌شده (از ۴۰)', type: 'number', min: 0, max: 40 },
    { key: 'bestQuiz', label: 'بهترین نتیجهٔ آزمون (٪)', type: 'number', min: 0, max: 100 },
    { key: 'streakDays', label: 'روزهای پیاپی مطالعه', type: 'number', min: 0, max: 999 },
    { key: 'cardsMastered', label: 'فلش‌کارت تسلط‌یافته (از ۶۸)', type: 'number', min: 0, max: 68 }
  ];

  function normalize(raw) {
    raw = raw || {};
    return {
      processes: Math.round(SC.clamp(SC.parseNum(raw.processes, SAMPLE.processes), 0, SAMPLE.processesTotal)),
      processesTotal: SAMPLE.processesTotal,
      bestQuiz: Math.round(SC.clamp(SC.parseNum(raw.bestQuiz, SAMPLE.bestQuiz), 0, 100)),
      streakDays: Math.round(SC.clamp(SC.parseNum(raw.streakDays, SAMPLE.streakDays), 0, 9999)),
      cardsMastered: Math.round(SC.clamp(SC.parseNum(raw.cardsMastered, SAMPLE.cardsMastered), 0, SAMPLE.cardsTotal)),
      cardsTotal: SAMPLE.cardsTotal
    };
  }

  function build(data) {
    var d = normalize(data);
    var fa = SC.faInt;
    var procPct = d.processes / d.processesTotal * 100;
    var cardPct = d.cardsMastered / d.cardsTotal * 100;
    // same weights the app uses for "تسلط کلی"
    var overall = Math.round(0.45 * procPct + 0.30 * cardPct + 0.25 * d.bestQuiz);
    return {
      pill: 'ویرایش هشتم',
      eyebrow: 'کارنامهٔ مطالعه',
      title: 'تسلط من بر PMBOK ۸',
      footerLeft: 'کارت استوری · ۱۰۸۰×۱۹۲۰',
      hero: {
        kind: 'ring',
        pct: overall,
        centerValue: SC.faPct(overall),
        centerLabel: 'تسلط کلی',
        side: {
          overline: 'فرآیندهای یادگرفته‌شده',
          value: fa(d.processes),
          unit: 'از ' + fa(d.processesTotal) + ' فرآیند',
          caption: SC.faPct(procPct, 1) + ' از فرآیندها را پوشش داده‌ام',
          barPct: procPct
        }
      },
      blocks: [
        {
          type: 'stats',
          items: [
            { label: 'بهترین نتیجهٔ آزمون', value: SC.faPct(d.bestQuiz), sub: 'از ۶۳ پرسش' },
            { label: 'روزهای پیاپی مطالعه', value: fa(d.streakDays) + ' روز', sub: 'زنجیرهٔ فعال' },
            { label: 'کارت‌های تسلط‌یافته', value: fa(d.cardsMastered) + ' از ' + fa(d.cardsTotal), sub: 'جعبهٔ ۴ و ۵ لایتنر' }
          ]
        },
        {
          type: 'bars',
          title: 'اجزای تسلط کلی',
          note: 'وزن ۴۵ · ۳۰ · ۲۵',
          items: [
            { label: 'فرآیندهای یادگرفته‌شده', value: SC.faPct(procPct), pct: procPct },
            { label: 'فلش‌کارت‌های تسلط‌یافته', value: SC.faPct(cardPct), pct: cardPct },
            { label: 'بهترین نتیجهٔ آزمون', value: SC.faPct(d.bestQuiz), pct: d.bestQuiz }
          ]
        },
        { type: 'chips', items: ['۴۰ فرآیند', '۷ دامنه', '۵ حوزهٔ تمرکز', '۶ اصل'] }
      ]
    };
  }

  SC.registerTemplate({
    id: 'pmbok8-offline',
    appName: 'راهنمای PMBOK ۸',
    tagline: 'دفترچهٔ تعاملی آفلاین · ویرایش هشتم',
    shareText: 'کارنامهٔ مطالعهٔ PMBOK ویرایش هشتم',
    accent: '#4F46E5',
    icon: {
      stops: ['#4F46E5', '#413BB7', '#312E81'],
      glyphs: [
        { type: 'path', d: 'M 50 30 L 69.5 39 L 50 48 L 30.5 39 Z' },
        { type: 'path', d: 'M 30.5 48.5 L 50 57.5 L 69.5 48.5' },
        { type: 'path', d: 'M 30.5 58 L 50 67 L 69.5 58' }
      ]
    },
    palette: PALETTE,
    sample: SAMPLE,
    fields: FIELDS,
    normalize: normalize,
    build: build
  });
})();

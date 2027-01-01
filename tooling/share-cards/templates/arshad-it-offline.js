/*!
 * templates/arshad-it-offline.js — کارت استوری «معلم آفلاین ارشد IT (کد ۱۲۷۶)»
 * Accent: Indigo #4F46E5 · داده‌های نمونه کاملاً خیالی‌اند.
 */
(function () {
  'use strict';
  var SC = window.ShareCard;
  if (!SC) throw new Error('share-card.js must load before templates/arshad-it-offline.js');

  var PALETTE = {
    light: {
      accent: '#4F46E5', accentText: '#4338CA', accentInk: '#FFFFFF',
      soft: 'rgba(79,70,229,0.10)', lineAccent: 'rgba(79,70,229,0.28)',
      glow: 'rgba(79,70,229,0.14)', glowMid: 'rgba(79,70,229,0.045)', glow2: 'rgba(20,184,166,0.08)',
      ring: 'rgba(79,70,229,0.15)', ring2: 'rgba(20,22,27,0.05)'
    },
    dark: {
      accent: '#818CF8', accentText: '#A5B4FC', accentInk: '#1E1B4B',
      soft: 'rgba(129,140,248,0.16)', lineAccent: 'rgba(129,140,248,0.30)',
      glow: 'rgba(129,140,248,0.22)', glowMid: 'rgba(129,140,248,0.06)', glow2: 'rgba(45,212,191,0.10)',
      ring: 'rgba(129,140,248,0.16)', ring2: 'rgba(255,255,255,0.05)'
    }
  };

  var SAMPLE = {
    streakDays: 15,
    mastery: 42,
    cardsMastered: 87,
    cardsTotal: 216,
    cardsDue: 12,
    lessonsRead: 24,
    lessonsTotal: 36,
    subjects: [
      { name: 'هوش مصنوعی', pct: 54 },
      { name: 'سیستم‌عامل', pct: 47 },
      { name: 'شبکه‌های کامپیوتری', pct: 38 },
      { name: 'پایگاه‌داده و برنامه‌نویسی', pct: 31 }
    ]
  };

  var FIELDS = [
    { key: 'streakDays', label: 'روزهای توالی مطالعه', type: 'number', min: 0, max: 999 },
    { key: 'mastery', label: 'درصد تسلط وزن‌دار (٪)', type: 'number', min: 0, max: 100 },
    { key: 'cardsMastered', label: 'کارت لایتنر مسلط‌شده (از ۲۱۶)', type: 'number', min: 0, max: 216 },
    { key: 'cardsDue', label: 'کارت سررسید امروز', type: 'number', min: 0, max: 216 },
    { key: 'lessonsRead', label: 'درس خوانده‌شده (از ۳۶)', type: 'number', min: 0, max: 36 }
  ];

  function normalize(raw) {
    raw = raw || {};
    var subjects = SAMPLE.subjects;
    if (Array.isArray(raw.subjects)) {
      var ss = [];
      raw.subjects.forEach(function (s) {
        if (!s || ss.length >= 4) return;
        var nm = String(s.name == null ? '' : s.name).trim().slice(0, 40);
        var pc = Math.round(SC.clamp(SC.parseNum(s.pct, 0), 0, 100));
        if (nm) ss.push({ name: nm, pct: pc });
      });
      if (ss.length) subjects = ss;
    }
    return {
      streakDays: Math.round(SC.clamp(SC.parseNum(raw.streakDays, SAMPLE.streakDays), 0, 9999)),
      mastery: Math.round(SC.clamp(SC.parseNum(raw.mastery, SAMPLE.mastery), 0, 100)),
      cardsMastered: Math.round(SC.clamp(SC.parseNum(raw.cardsMastered, SAMPLE.cardsMastered), 0, 9999)),
      cardsTotal: SAMPLE.cardsTotal,
      cardsDue: Math.round(SC.clamp(SC.parseNum(raw.cardsDue, SAMPLE.cardsDue), 0, 9999)),
      lessonsRead: Math.round(SC.clamp(SC.parseNum(raw.lessonsRead, SAMPLE.lessonsRead), 0, SAMPLE.lessonsTotal)),
      lessonsTotal: SAMPLE.lessonsTotal,
      subjects: subjects
    };
  }

  function build(data) {
    var d = normalize(data);
    var fa = SC.faInt;
    var lessonsPct = d.lessonsTotal ? d.lessonsRead / d.lessonsTotal * 100 : 0;
    return {
      pill: 'پیشرفت مطالعه',
      eyebrow: 'کارنامهٔ پیشرفت',
      title: 'مسیر من تا ارشد IT',
      footerLeft: 'کارت استوری · ۱۰۸۰×۱۹۲۰',
      hero: {
        kind: 'ring',
        pct: d.mastery,
        centerValue: SC.faPct(d.mastery),
        centerLabel: 'تسلط وزن‌دار',
        side: {
          overline: 'توالی مطالعه',
          value: fa(d.streakDays),
          unit: 'روز پیوسته',
          caption: 'بهترین زنجیره‌ات را حفظ کن'
        }
      },
      blocks: [
        {
          type: 'stats',
          items: [
            { label: 'کارت لایتنر تسلط‌یافته', value: fa(d.cardsMastered) + ' از ' + fa(d.cardsTotal), sub: 'جعبهٔ ۴ و ۵' },
            { label: 'کارت برای مرور امروز', value: fa(d.cardsDue) + ' کارت', sub: 'سررسید لایتنر' },
            { label: 'درس‌های خوانده‌شده', value: fa(d.lessonsRead) + ' از ' + fa(d.lessonsTotal), sub: SC.faPct(lessonsPct) + ' از ۳۶ درس‌نامه' }
          ]
        },
        {
          type: 'bars',
          title: 'تسلط بر درس‌ها',
          note: 'وزن‌دار با ضریب درس',
          items: d.subjects.map(function (s) {
            return { label: s.name, value: SC.faPct(s.pct), pct: s.pct };
          })
        },
        { type: 'chips', items: ['۶ درس', '۳۶ درس‌نامه', '۲۱۶ فلش‌کارت'] }
      ]
    };
  }

  SC.registerTemplate({
    id: 'arshad-it-offline',
    appName: 'معلم آفلاین ارشد IT',
    tagline: 'کنکور ارشد کد ۱۲۷۶ · آفلاین',
    shareText: 'کارنامهٔ مطالعهٔ من برای ارشد IT (کد ۱۲۷۶)',
    accent: '#4F46E5',
    icon: {
      stops: ['#4F46E5', '#413BB7', '#312E81'],
      glyphs: [
        { type: 'path', d: 'M 50 33 L 71 42 L 50 51 L 29 42 Z' },
        { type: 'path', d: 'M 37 47.5 V 56.5 C 37 60.5 42.8 63.5 50 63.5 C 57.2 63.5 63 60.5 63 56.5 V 47.5' },
        { type: 'path', d: 'M 62 44.5 V 54.5' },
        { type: 'circle', cx: 62, cy: 56.7, r: 1.7, fill: true }
      ]
    },
    palette: PALETTE,
    sample: SAMPLE,
    fields: FIELDS,
    normalize: normalize,
    build: build
  });
})();

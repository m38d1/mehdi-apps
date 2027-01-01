/*!
 * templates/expense-ledger-fa.js — کارت استوری «دخل‌وخرج ماهانه»
 * Accent: Cobalt #2563EB + Emerald #059669 · حالت خصوصی: فقط درصد، بدون مبلغ.
 * داده‌های نمونه کاملاً خیالی‌اند.
 */
(function () {
  'use strict';
  var SC = window.ShareCard;
  if (!SC) throw new Error('share-card.js must load before templates/expense-ledger-fa.js');

  var PALETTE = {
    light: {
      accent: '#2563EB', accentText: '#1D4ED8', accentInk: '#FFFFFF',
      soft: 'rgba(37,99,235,0.09)', lineAccent: 'rgba(37,99,235,0.26)',
      glow: 'rgba(37,99,235,0.13)', glowMid: 'rgba(37,99,235,0.04)', glow2: 'rgba(5,150,105,0.09)',
      ring: 'rgba(37,99,235,0.14)', ring2: 'rgba(20,22,27,0.05)',
      good: '#047857', bad: '#BE123C',
      cat: ['#2563EB', '#059669', '#D97706', '#E11D48', '#94A3B8']
    },
    dark: {
      accent: '#60A5FA', accentText: '#93C5FD', accentInk: '#0B1F3A',
      soft: 'rgba(96,165,250,0.15)', lineAccent: 'rgba(96,165,250,0.30)',
      glow: 'rgba(96,165,250,0.20)', glowMid: 'rgba(96,165,250,0.05)', glow2: 'rgba(16,185,129,0.12)',
      ring: 'rgba(96,165,250,0.16)', ring2: 'rgba(255,255,255,0.05)',
      good: '#34D399', bad: '#FB7185',
      cat: ['#60A5FA', '#10B981', '#F59E0B', '#FB7185', '#94A3B8']
    }
  };

  var SAMPLE = {
    month: 'دی ۱۴۰۴',
    income: 148500000,
    expense: 112300000,
    prevRate: 21.2,
    goal: 20,
    topCategory: 'خوراک و خانه',
    topPct: 37,
    others: [
      { name: 'حمل‌ونقل', pct: 19 },
      { name: 'خرید و پوشاک', pct: 15 },
      { name: 'قبض‌ها و شارژ', pct: 11 }
    ]
  };

  var FIELDS = [
    { key: 'month', label: 'ماه (متن)', type: 'text' },
    { key: 'income', label: 'درآمد ماه (تومان)', type: 'number', min: 0, max: 999999999999 },
    { key: 'expense', label: 'هزینهٔ ماه (تومان)', type: 'number', min: 0, max: 999999999999 },
    { key: 'topCategory', label: 'بیشترین دستهٔ هزینه', type: 'text' },
    { key: 'topPct', label: 'سهم بیشترین دسته (٪)', type: 'number', min: 5, max: 95 }
  ];

  function normalize(raw) {
    raw = raw || {};
    var income = Math.round(SC.clamp(SC.parseNum(raw.income, SAMPLE.income), 0, 999999999999));
    var expense = Math.round(SC.clamp(SC.parseNum(raw.expense, SAMPLE.expense), 0, 999999999999));
    var topPct = Math.round(SC.clamp(SC.parseNum(raw.topPct, SAMPLE.topPct), 5, 95));
    // optional real categories (top 3 after the leading one); default = fictional sample
    var othersSrc = SAMPLE.others;
    if (Array.isArray(raw.others)) {
      var os = [];
      raw.others.forEach(function (o) {
        if (!o || os.length >= 3) return;
        var nm = String(o.name == null ? '' : o.name).trim().slice(0, 24);
        var pc = Math.round(SC.clamp(SC.parseNum(o.pct, 0), 1, 60));
        if (nm && pc > 0) os.push({ name: nm, pct: pc });
      });
      if (os.length) othersSrc = os;
    }
    var othersSum = 0;
    othersSrc.forEach(function (o) { othersSum += o.pct; });
    var rest = Math.max(0, 100 - topPct - othersSum);
    var cats = [{ name: raw.topCategory != null && String(raw.topCategory).trim() ? String(raw.topCategory).trim().slice(0, 24) : SAMPLE.topCategory, pct: topPct }];
    othersSrc.forEach(function (o) { cats.push({ name: o.name, pct: o.pct }); });
    cats.push({ name: 'سایر', pct: rest });
    // drop zero "other" slice if topPct fills everything
    var cats2 = cats.filter(function (c) { return c.pct > 0; });
    return {
      month: raw.month != null && String(raw.month).trim() ? String(raw.month).trim().slice(0, 20) : SAMPLE.month,
      income: income,
      expense: expense,
      prevRate: SC.clamp(SC.parseNum(raw.prevRate, SAMPLE.prevRate), -100, 100),
      goal: SC.clamp(SC.parseNum(raw.goal, SAMPLE.goal), 1, 80),
      topPct: topPct,
      categories: cats2
    };
  }

  function build(data, ctx) {
    ctx = ctx || {};
    var d = normalize(data);
    var privacy = !!ctx.privacy;
    var pal = ctx.pal || (PALETTE[ctx.theme || 'light'] || PALETTE.light);
    var light = (ctx.theme || 'light') !== 'dark';
    var colors = pal.cat || PALETTE.light.cat;
    var fa = SC.faInt;
    var MASK = '•••••• تومان';

    var rate = d.income > 0 ? ((d.income - d.expense) / d.income) * 100 : 0;
    var rateRounded = Math.round(rate);
    var savings = d.income - d.expense;
    var delta = Math.round((rate - d.prevRate) * 10) / 10;
    var deltaText;
    if (Math.abs(delta) < 0.05) deltaText = 'مثل ماه قبل';
    else if (delta > 0) deltaText = SC.faDec(Math.abs(delta), 1) + ' واحد بهتر از ماه قبل';
    else deltaText = SC.faDec(Math.abs(delta), 1) + ' واحد بدتر از ماه قبل';

    var cats = d.categories.map(function (c, i) {
      var amount = Math.round(d.expense * c.pct / 100);
      return {
        name: c.name,
        pct: c.pct,
        color: colors[i % colors.length],
        amount: amount,
        amountText: privacy ? MASK : fa(amount) + ' تومان'
      };
    });
    var top = cats[0];
    var topAmount = top.amount;

    var goal = d.goal;
    var goalPct = goal > 0 ? (rate / goal) * 100 : 0;
    var goalClamped = SC.clamp(goalPct, 0, 999);

    return {
      pill: d.month,
      privacyNote: privacy ? 'حالت خصوصی · فقط درصد' : null,
      footerLeft: 'کارت استوری · ۱۰۸۰×۱۹۲۰',
      hero: {
        kind: 'donut',
        centerValue: SC.faPct(rateRounded),
        centerSub: 'نرخ پس‌انداز',
        slices: cats.map(function (c) { return { pct: c.pct, color: c.color }; }),
        side: {
          overline: 'بیشترین دستهٔ هزینه',
          title: top.name,
          bigText: SC.faPct(Math.round(top.pct)),
          bigColor: top.color,
          caption: 'از کل هزینه‌های ماه',
          amountText: privacy ? MASK : fa(topAmount) + ' تومان',
          amountMuted: privacy,
          deltaText: deltaText,
          deltaTone: delta < -0.05 ? 'neg' : 'pos'
        }
      },
      blocks: [
        {
          type: 'legend',
          title: 'هزینه به تفکیک دسته',
          note: privacy ? 'فقط درصد' : null,
          items: cats.map(function (c) {
            return { label: c.name, pct: c.pct, color: c.color, amountText: c.amountText };
          })
        },
        {
          type: 'summary',
          rows: [
            {
              label: 'درآمد ماه',
              value: privacy ? MASK : fa(d.income) + ' تومان',
              muted: privacy,
              dot: pal.good || '#059669'
            },
            {
              label: 'هزینهٔ ماه',
              value: privacy ? MASK : fa(d.expense) + ' تومان',
              muted: privacy,
              dot: pal.bad || '#E11D48'
            },
            {
              label: 'پس‌انداز ماه',
              value: privacy ? MASK : fa(savings) + ' تومان',
              muted: privacy,
              dot: top.color,
              tone: !privacy && savings < 0 ? 'bad' : undefined
            }
          ],
          goal: {
            label: 'هدف پس‌انداز ' + SC.faPct(goal, 0),
            value: rate <= 0 ? 'هنوز شروع نشده' : SC.faPct(Math.min(999, Math.round(goalPct))) + ' از هدف',
            pct: SC.clamp(goalPct, 0, 100),
            tone: rate <= 0 ? 'bad' : goalPct >= 100 ? 'good' : 'neutral'
          }
        }
      ]
    };
  }

  SC.registerTemplate({
    id: 'expense-ledger-fa',
    appName: 'دخل‌وخرج ماهانه',
    tagline: 'دفتر مالی آفلاین · کوبالت و زمرد',
    shareText: 'خلاصهٔ مالی این ماه من',
    accent: '#2563EB',
    icon: {
      stops: ['#059669', '#057D59', '#065F46'],
      glyphs: [
        { type: 'path', d: 'M 34.5 34 H 61.5 A 6.5 6.5 0 0 1 68 40.5 V 43 A 4 4 0 0 1 72 47 V 53 A 4 4 0 0 1 68 57 V 59.5 A 6.5 6.5 0 0 1 61.5 66 H 34.5 A 6.5 6.5 0 0 1 28 59.5 V 40.5 A 6.5 6.5 0 0 1 34.5 34 Z' },
        { type: 'circle', cx: 66, cy: 50, r: 2.1, fill: true }
      ]
    },
    palette: PALETTE,
    sample: SAMPLE,
    fields: FIELDS,
    normalize: normalize,
    build: build
  });
})();

/*!
 * share-card.js — mehdi-apps Story Share Card engine
 * 1080×1920 PNG · zero dependencies · 100% offline · Persian RTL
 * https://mehdiaskari.ir
 *
 * Usage:
 *   await ShareCard.render(canvas, { template: 'movies-list-fa', theme: 'dark', data: {...} });
 *   ShareCard.download({ template: 'movies-list-fa', theme: 'light' });   // 1-line button
 *   ShareCard.share({ template: 'expense-ledger-fa', theme: 'dark', privacy: true });
 *
 * Themes: 'light' = Swiss Paper · 'dark' = Obsidian Calm
 * Templates live in ./templates/<slug>.js and call ShareCard.registerTemplate({...}).
 */
(function (global) {
  'use strict';

  var VERSION = '1.0.0';
  var W = 1080, H = 1920;
  var M = 84;                 // side margin
  var CW = W - M * 2;         // 912 content width
  var HEADER_TOP = 168;
  var FLOW_TOP = 326;
  var FLOW_BOTTOM = 1708;
  var FOOTER_RULE_Y = 1756;
  var FOOTER_BASE = 1812;

  var FONT_NAME = 'VazirmatnStory';
  var FONT_FAMILY = '"' + FONT_NAME + '","Vazirmatn","Segoe UI",Tahoma,sans-serif';

  var SCRIPT_BASE = (function () {
    try {
      var cs = document.currentScript;
      if (cs && cs.src) return cs.src.replace(/[^\/]*$/, '');
    } catch (e) {}
    return './';
  })();

  /* ------------------------------------------------------------------ *
   *  Theme tokens (Swiss Paper / Obsidian Calm)
   * ------------------------------------------------------------------ */
  var THEMES = {
    light: {
      name: 'light', light: true,
      bg: '#F6F4EE', ink: '#14161B', muted: '#5A6270', faint: '#8A9099',
      hairline: 'rgba(20,22,27,0.09)', line: 'rgba(20,22,27,0.13)',
      surface: '#FFFFFF', surfaceBorder: 'rgba(20,22,27,0.085)',
      tile: '#FFFFFF', tileBorder: 'rgba(20,22,27,0.085)',
      track: 'rgba(20,22,27,0.075)',
      shadow: 'rgba(20,22,27,0.10)', shadowBlur: 44, shadowY: 16,
      grid: 'rgba(20,22,27,0.05)',
      good: '#047857', bad: '#BE123C',
      accent: '#4F46E5', accentText: '#4338CA', accentInk: '#FFFFFF',
      soft: 'rgba(79,70,229,0.10)', lineAccent: 'rgba(79,70,229,0.26)',
      glow: 'rgba(79,70,229,0.13)', glowMid: 'rgba(79,70,229,0.04)', glow2: 'rgba(14,165,233,0.07)',
      ring: 'rgba(20,22,27,0.08)', ring2: 'rgba(20,22,27,0.045)'
    },
    dark: {
      name: 'dark', light: false,
      bg: '#0B0E13', ink: '#F3F5F8', muted: '#A2ABBA', faint: '#6F7987',
      hairline: 'rgba(255,255,255,0.085)', line: 'rgba(255,255,255,0.11)',
      surface: '#12161C', surfaceBorder: 'rgba(255,255,255,0.085)',
      tile: '#12161C', tileBorder: 'rgba(255,255,255,0.085)',
      track: 'rgba(255,255,255,0.08)',
      shadow: 'rgba(0,0,0,0.50)', shadowBlur: 54, shadowY: 20,
      grid: 'rgba(255,255,255,0.05)',
      good: '#34D399', bad: '#FB7185',
      accent: '#818CF8', accentText: '#A5B4FC', accentInk: '#1E1B4B',
      soft: 'rgba(129,140,248,0.16)', lineAccent: 'rgba(129,140,248,0.30)',
      glow: 'rgba(129,140,248,0.20)', glowMid: 'rgba(129,140,248,0.05)', glow2: 'rgba(56,189,248,0.09)',
      ring: 'rgba(255,255,255,0.09)', ring2: 'rgba(255,255,255,0.05)'
    }
  };

  /* ------------------------------------------------------------------ *
   *  Number + Persian text utilities
   * ------------------------------------------------------------------ */
  var FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  var AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

  function toLatinDigits(s) {
    s = String(s == null ? '' : s);
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var c = s.charAt(i);
      var fa = FA_DIGITS.indexOf(c);
      var ar = AR_DIGITS.indexOf(c);
      out += fa >= 0 ? String(fa) : ar >= 0 ? String(ar) : c;
    }
    return out;
  }

  function parseNum(v, fallback) {
    var fb = fallback == null ? 0 : fallback;
    if (typeof v === 'number') return isFinite(v) ? v : fb;
    if (v == null) return fb;
    var s = toLatinDigits(String(v));
    s = s.replace(/[٬,،\s]/g, '').replace(/٫/g, '.').replace(/−/g, '-');
    s = s.replace(/[^0-9.\-]/g, '');
    if (s === '' || s === '-' || s === '.' || s === '-.') return fb;
    var n = parseFloat(s);
    return isFinite(n) ? n : fb;
  }

  function faNum(n, digits) {
    n = Number(n);
    if (!isFinite(n)) n = 0;
    var d = digits == null ? 0 : digits;
    try {
      return new Intl.NumberFormat('fa-IR', { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);
    } catch (e) {
      var neg = n < 0;
      var abs = Math.abs(n).toFixed(d);
      var parts = abs.split('.');
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '٬');
      var out = parts.join('٫');
      out = out.replace(/[0-9]/g, function (c) { return FA_DIGITS[+c]; });
      return (neg ? '−' : '') + out;
    }
  }
  function faInt(n) { return faNum(Math.round(Number(n) || 0), 0); }
  function faDec(n, d) { return faNum(n, d == null ? 1 : d); }
  function faPct(n, d) { return faNum(n, d == null ? 0 : d) + '٪'; }

  function faMoney(n) {
    n = Number(n) || 0;
    if (Math.abs(n) >= 1000000) {
      // compact for very large numbers in tight spots
      return faNum(Math.round(n / 100000) / 10, 1) + ' میلیون';
    }
    return faNum(Math.round(n), 0);
  }

  function clamp(n, lo, hi) { n = Number(n); if (!isFinite(n)) n = lo; return Math.max(lo, Math.min(hi, n)); }

  /* ------------------------------------------------------------------ *
   *  Fonts (offline Vazirmatn, loaded from ./fonts next to share-card.js)
   * ------------------------------------------------------------------ */
  var fontsPromise = null;
  var fontsInjected = false;

  function injectFontFaces() {
    if (fontsInjected) return;
    fontsInjected = true;
    try {
      var style = document.createElement('style');
      style.setAttribute('data-share-card-fonts', '');
      var regular = new URL('fonts/Vazirmatn-Regular.ttf', SCRIPT_BASE).href;
      var bold = new URL('fonts/Vazirmatn-Bold.ttf', SCRIPT_BASE).href;
      style.textContent =
        '@font-face{font-family:"' + FONT_NAME + '";src:url("' + regular + '") format("truetype");font-weight:400;font-style:normal;font-display:block;}' +
        '@font-face{font-family:"' + FONT_NAME + '";src:url("' + bold + '") format("truetype");font-weight:700;font-style:normal;font-display:block;}';
      document.head.appendChild(style);
    } catch (e) { /* keep fallback stack */ }
  }

  function fontsAvailable() {
    try {
      if (!document.fonts || !document.fonts.check) return false;
      return document.fonts.check('400 20px "' + FONT_NAME + '"') && document.fonts.check('700 20px "' + FONT_NAME + '"');
    } catch (e) { return false; }
  }

  function ensureFonts() {
    if (fontsPromise) return fontsPromise;
    injectFontFaces();
    fontsPromise = new Promise(function (resolve) {
      function done() { resolve(fontsAvailable()); }
      try {
        if (document.fonts && document.fonts.load) {
          Promise.all([
            document.fonts.load('400 40px "' + FONT_NAME + '"', 'سلام ۱۴۰۴ Aa1'),
            document.fonts.load('700 40px "' + FONT_NAME + '"', 'سلام ۱۴۰۴ Aa1')
          ]).then(function () { return document.fonts.ready; }).then(done, done);
        } else {
          setTimeout(done, 60);
        }
      } catch (e) { done(); }
      setTimeout(done, 3500); // safety net if font loading stalls
    });
    return fontsPromise;
  }

  /* ------------------------------------------------------------------ *
   *  Templates registry
   * ------------------------------------------------------------------ */
  var templates = {};
  function registerTemplate(tpl) {
    if (!tpl || !tpl.id) throw new Error('ShareCard: template needs an id');
    templates[tpl.id] = tpl;
    return tpl;
  }
  function getTemplate(id) {
    if (typeof id === 'object' && id && id.build) return id;
    var t = templates[id];
    if (!t) throw new Error('ShareCard: unknown template "' + id + '"');
    return t;
  }
  function templateList() {
    return Object.keys(templates).map(function (k) { return templates[k]; });
  }

  /* ------------------------------------------------------------------ *
   *  Painter + text helpers
   * ------------------------------------------------------------------ */
  function makeP(ctx, tpl, themeName, k, privacy) {
    var base = THEMES[themeName] || THEMES.light;
    var pal = {};
    for (var a in base) pal[a] = base[a];
    var tp = (tpl.palette && (tpl.palette[themeName] || tpl.palette.light)) || {};
    for (var b in tp) pal[b] = tp[b];
    if (!pal.line) pal.line = pal.lineAccent || base.line;
    return { ctx: ctx, tpl: tpl, pal: pal, k: k, privacy: !!privacy, R: { warnings: [] } };
  }

  function setFont(P, weight, size, dir) {
    P.ctx.font = weight + ' ' + size.toFixed(2) + 'px ' + FONT_FAMILY;
    P.ctx.direction = dir || 'rtl';
  }

  function textW(P, text, weight, size, dir) {
    setFont(P, weight, size, dir);
    return P.ctx.measureText(String(text == null ? '' : text)).width;
  }

  function fitSize(P, text, weight, size, maxW, dir, minRatio) {
    if (!maxW || maxW <= 0) return size;
    var w = textW(P, text, weight, size, dir);
    if (w <= maxW) return size;
    var min = Math.max(8, size * (minRatio == null ? 0.6 : minRatio));
    var s = Math.max(min, size * maxW / w);
    var guard = 0;
    while (s > min && textW(P, text, weight, s, dir) > maxW && guard++ < 80) s -= 0.5;
    return s;
  }

  /* o: { weight, size (design px, scaled by P.k), color, dir, align, maxWidth, minRatio, baseline } */
  function drawText(P, text, x, y, o) {
    o = o || {};
    text = text == null ? '' : String(text);
    if (!text) return 0;
    var weight = o.weight || 400;
    var dir = o.dir || 'rtl';
    var align = o.align || (dir === 'rtl' ? 'right' : 'left');
    var size = (o.size || 32) * P.k;
    var maxW = o.maxWidth || 0;
    if (maxW > 0) size = fitSize(P, text, weight, size, maxW, dir, o.minRatio == null ? 0.6 : o.minRatio);
    setFont(P, weight, size, dir);
    var w = P.ctx.measureText(text).width;
    if (maxW > 0 && w > maxW + 0.75) {
      P.R.warnings.push({ type: 'text-overflow', text: text, need: Math.round(w), max: Math.round(maxW) });
    }
    P.ctx.textAlign = align;
    P.ctx.textBaseline = o.baseline || 'alphabetic';
    P.ctx.fillStyle = o.color || P.pal.ink;
    P.ctx.fillText(text, x, y);
    return size / P.k;
  }

  function wrapAll(P, text, weight, size, maxW, dir) {
    var words = String(text == null ? '' : text).split(/\s+/).filter(function (w) { return w.length > 0; });
    var lines = [], cur = '';
    for (var i = 0; i < words.length; i++) {
      var test = cur ? cur + ' ' + words[i] : words[i];
      if (textW(P, test, weight, size, dir) <= maxW || !cur) cur = test;
      else { lines.push(cur); cur = words[i]; }
    }
    if (cur) lines.push(cur);
    return lines.length ? lines : [''];
  }

  function truncateToWidth(P, text, weight, size, maxW, dir) {
    var s = String(text);
    if (textW(P, s, weight, size, dir) <= maxW) return s;
    var ell = '…';
    while (s.length > 1 && textW(P, s + ell, weight, size, dir) > maxW) s = s.slice(0, -1);
    return s.replace(/\s+$/, '') + ell;
  }

  function limitLines(P, text, weight, size, maxW, maxLines, dir) {
    var all = wrapAll(P, text, weight, size, maxW, dir);
    if (all.length <= maxLines) return all;
    var kept = all.slice(0, maxLines);
    var rest = all.slice(maxLines).join(' ');
    kept[maxLines - 1] = truncateToWidth(P, kept[maxLines - 1] + ' ' + rest, weight, size, maxW, dir);
    return kept;
  }

  /* ------------------------------------------------------------------ *
   *  Canvas primitives
   * ------------------------------------------------------------------ */
  function rr(ctx, x, y, w, h, r) {
    r = Math.min(r == null ? 0 : r, Math.abs(w) / 2, Math.abs(h) / 2);
    if (r < 0) r = 0;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function zeroAlpha(color) {
    if (!color) return 'rgba(0,0,0,0)';
    if (color.indexOf('rgba(') === 0) return color.replace(/,\s*[\d.]+\)\s*$/, ',0)');
    if (color.indexOf('rgb(') === 0) return color.replace(/^rgb\(/, 'rgba(').replace(/\)$/, ',0)');
    if (color.charAt(0) === '#') return 'rgba(0,0,0,0)';
    return color;
  }

  function panel(P, x, y, w, h, o) {
    o = o || {};
    var ctx = P.ctx;
    var r = o.radius == null ? 36 : o.radius;
    ctx.save();
    if (o.shadow !== false) {
      ctx.shadowColor = P.pal.shadow;
      ctx.shadowBlur = P.pal.shadowBlur;
      ctx.shadowOffsetY = P.pal.shadowY;
    }
    rr(ctx, x, y, w, h, r);
    ctx.fillStyle = o.fill || P.pal.surface;
    ctx.fill();
    ctx.restore();

    if (o.tint) {
      ctx.save();
      rr(ctx, x, y, w, h, r);
      ctx.clip();
      var g = ctx.createLinearGradient(x + w, y, x + w * 0.28, y + h);
      g.addColorStop(0, P.pal.soft);
      g.addColorStop(0.55, zeroAlpha(P.pal.soft));
      g.addColorStop(1, zeroAlpha(P.pal.soft));
      ctx.fillStyle = g;
      ctx.fillRect(x, y, w, h);
      ctx.restore();
    }

    ctx.save();
    rr(ctx, x, y, w, h, r);
    ctx.strokeStyle = o.border || P.pal.surfaceBorder;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  function hairline(P, x, y, w, color) {
    var ctx = P.ctx;
    ctx.save();
    ctx.strokeStyle = color || P.pal.hairline;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y);
    ctx.stroke();
    ctx.restore();
  }

  /* ------------------------------------------------------------------ *
   *  Background, app icon badge, header, footer
   * ------------------------------------------------------------------ */
  function drawBackground(P) {
    var ctx = P.ctx, pal = P.pal;
    ctx.save();
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, W, H);

    // masked geometric grid (top-right radial fade) — offscreen, no external files
    try {
      var g = document.createElement('canvas');
      g.width = W; g.height = H;
      var gc = g.getContext('2d');
      gc.strokeStyle = pal.grid;
      gc.lineWidth = 1.5;
      var step = 72;
      for (var gx = step; gx < W; gx += step) {
        gc.beginPath(); gc.moveTo(gx + 0.5, 0); gc.lineTo(gx + 0.5, H); gc.stroke();
      }
      for (var gy = step; gy < H; gy += step) {
        gc.beginPath(); gc.moveTo(0, gy + 0.5); gc.lineTo(W, gy + 0.5); gc.stroke();
      }
      var mask = gc.createRadialGradient(920, 220, 40, 920, 220, 900);
      mask.addColorStop(0, 'rgba(0,0,0,1)');
      mask.addColorStop(0.5, 'rgba(0,0,0,0.55)');
      mask.addColorStop(1, 'rgba(0,0,0,0)');
      gc.globalCompositeOperation = 'destination-in';
      gc.fillStyle = mask;
      gc.fillRect(0, 0, W, H);
      ctx.drawImage(g, 0, 0);
    } catch (e) { /* grid is decorative */ }

    // top-right accent glow
    var rg = ctx.createRadialGradient(980, 190, 0, 980, 190, 860);
    rg.addColorStop(0, pal.glow || 'rgba(0,0,0,0)');
    rg.addColorStop(0.5, pal.glowMid || zeroAlpha(pal.glow));
    rg.addColorStop(1, zeroAlpha(pal.glow));
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, W, H);

    // bottom-left secondary glow
    var rg2 = ctx.createRadialGradient(40, 1840, 0, 40, 1840, 660);
    rg2.addColorStop(0, pal.glow2 || 'rgba(0,0,0,0)');
    rg2.addColorStop(1, zeroAlpha(pal.glow2));
    ctx.fillStyle = rg2;
    ctx.fillRect(0, 0, W, H);

    // geometric rings behind the header (top-right)
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = pal.ring || 'rgba(0,0,0,0.06)';
    ctx.beginPath(); ctx.arc(1016, 140, 408, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = pal.ring2 || 'rgba(0,0,0,0.04)';
    ctx.beginPath(); ctx.arc(1016, 140, 552, 0, Math.PI * 2); ctx.stroke();

    // small angular corner detail, bottom-left
    ctx.strokeStyle = pal.hairline;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 1568); ctx.lineTo(268, 1920); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 1664); ctx.lineTo(178, 1920); ctx.stroke();

    ctx.restore();
  }

  function drawAppBadge(P, x, y, size, tpl) {
    var ctx = P.ctx;
    var icon = tpl.icon || {};
    var r = size * 0.23;
    var stops = icon.stops || ['#4F46E5', '#413BB7', '#312E81'];

    ctx.save();
    ctx.shadowColor = P.pal.light ? 'rgba(20,22,27,0.22)' : 'rgba(0,0,0,0.55)';
    ctx.shadowBlur = size * 0.28;
    ctx.shadowOffsetY = size * 0.12;
    var g = ctx.createLinearGradient(x + size * 0.2, y + size * 0.04, x + size * 0.82, y + size * 0.98);
    g.addColorStop(0, stops[0]);
    g.addColorStop(0.5, stops[1] || stops[0]);
    g.addColorStop(1, stops[2] || stops[1] || stops[0]);
    rr(ctx, x, y, size, size, r);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.restore();

    ctx.save();
    rr(ctx, x, y, size, size, r);
    ctx.clip();
    var rg = ctx.createRadialGradient(x + size * 0.3, y + size * 0.18, 0, x + size * 0.3, y + size * 0.18, size * 0.74);
    rg.addColorStop(0, 'rgba(255,255,255,0.16)');
    rg.addColorStop(0.55, 'rgba(255,255,255,0.03)');
    rg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(x, y, size, size);
    ctx.restore();

    ctx.save();
    rr(ctx, x + size * 0.0065, y + size * 0.0065, size - size * 0.013, size - size * 0.013, r);
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = Math.max(1.5, size * 0.011);
    ctx.stroke();
    ctx.restore();

    // glyph (same 100×100 geometry as the app's sleek icon.svg)
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size / 100, size / 100);
    ctx.strokeStyle = '#FFFFFF';
    ctx.fillStyle = '#FFFFFF';
    ctx.lineWidth = 1.85;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    (icon.glyphs || []).forEach(function (op) {
      try {
        if (op.type === 'path') {
          if (typeof Path2D === 'function') ctx.stroke(new Path2D(op.d));
        } else if (op.type === 'rect') {
          rr(ctx, op.x, op.y, op.w, op.h, op.rx || 0);
          ctx.stroke();
        } else if (op.type === 'circle') {
          ctx.beginPath();
          ctx.arc(op.cx, op.cy, op.r, 0, Math.PI * 2);
          if (op.fill) ctx.fill(); else ctx.stroke();
        }
      } catch (e) { /* glyph is decorative */ }
    });
    ctx.restore();
  }

  function pillMetrics(P, text, o) {
    o = o || {};
    var k = P.k;
    var size = (o.size || 28) * k;
    var weight = o.weight || 700;
    var padX = o.padX == null ? size * 0.95 : o.padX;
    var dot = o.dot !== false;
    var dotD = size * 0.34;
    var dotGap = size * 0.3;
    var extra = dot ? dotD + dotGap : 0;
    var maxW = o.maxWidth || 440 * k;
    var tw = textW(P, text, weight, size, 'rtl');
    var w = tw + padX * 2 + extra;
    if (w > maxW) {
      size = fitSize(P, text, weight, size, maxW - padX * 2 - extra, 'rtl', 0.68);
      tw = textW(P, text, weight, size, 'rtl');
      w = tw + padX * 2 + extra;
    }
    return { w: w, h: o.h || size * 2.02, size: size, padX: padX, dotD: dotD, dotGap: dotGap, dot: dot };
  }

  function drawPill(P, x, y, text, o) {
    o = o || {};
    var ctx = P.ctx;
    var m = pillMetrics(P, text, o);
    var weight = o.weight || 700;
    ctx.save();
    rr(ctx, x, y, m.w, m.h, m.h / 2);
    ctx.fillStyle = o.neutral ? P.pal.tile : P.pal.soft;
    ctx.fill();
    ctx.strokeStyle = o.neutral ? P.pal.hairline : (P.pal.lineAccent || P.pal.line);
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
    if (m.dot) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(x + m.w - m.padX - m.dotD / 2, y + m.h / 2, m.dotD / 2, 0, Math.PI * 2);
      ctx.fillStyle = o.neutral ? P.pal.muted : P.pal.accent;
      ctx.fill();
      ctx.restore();
    }
    var textRight = x + m.w - m.padX - (m.dot ? m.dotD + m.dotGap : 0);
    drawText(P, text, textRight, y + m.h / 2 + m.size * 0.335, {
      weight: weight, size: m.size / P.k,
      color: o.neutral ? P.pal.muted : P.pal.accentText, dir: 'rtl'
    });
    return m;
  }

  function drawHeader(P, spec, tpl) {
    var x0 = M, x1 = W - M, y0 = HEADER_TOP;
    var iconSize = 116;
    var ix = x1 - iconSize;
    drawAppBadge(P, ix, y0, iconSize, tpl);

    var pillW = 0;
    if (spec.pill) {
      var pm = pillMetrics(P, spec.pill, { size: 28, maxWidth: 400 * P.k });
      pillW = pm.w;
      drawPill(P, x0, y0 + 8, spec.pill, { size: 28, maxWidth: 400 * P.k });
    }
    if (spec.privacyNote) {
      drawPill(P, x0, y0 + 8 + 68, spec.privacyNote, { size: 23, neutral: true, dot: false, maxWidth: 400 * P.k, h: 50 * P.k });
    }

    var nameRight = ix - 30;
    var nameMax = Math.max(200, nameRight - (x0 + pillW + 30));
    drawText(P, tpl.appName || '', nameRight, y0 + 52, { weight: 700, size: 44, color: P.pal.ink, maxWidth: nameMax, minRatio: 0.7 });
    drawText(P, tpl.tagline || '', nameRight, y0 + 98, { weight: 400, size: 27, color: P.pal.muted, maxWidth: nameMax, minRatio: 0.78 });
  }

  function drawFooter(P, spec) {
    var ctx = P.ctx;
    hairline(P, M, FOOTER_RULE_Y, CW);
    var base = FOOTER_BASE;
    var dom = 'mehdiaskari.ir';
    var domSize = 30 * P.k;
    var domW = textW(P, dom, 700, domSize, 'ltr');
    drawText(P, dom, W - M - 28, base, { weight: 700, size: 30, color: P.pal.ink, dir: 'ltr', align: 'right', minRatio: 0.9 });
    ctx.save();
    ctx.translate(W - M - 5, base - domSize * 0.34);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = P.pal.accent;
    rr(ctx, -6, -6, 12, 12, 2.5);
    ctx.fill();
    ctx.restore();
    var noteMax = W - M - 250 - (M + domW + 30);
    drawText(P, spec.footerLeft || 'کارت استوری · ۱۰۸۰×۱۹۲۰', M, base, { weight: 400, size: 24, color: P.pal.faint, dir: 'rtl', align: 'left', maxWidth: noteMax, minRatio: 0.75 });
  }

  /* ------------------------------------------------------------------ *
   *  Flow blocks
   * ------------------------------------------------------------------ */
  function blockTitle(P, spec, x, y, w) {
    var k = P.k, yy = y;
    if (spec.eyebrow) {
      drawText(P, spec.eyebrow, x + w, yy + 32 * k, { weight: 700, size: 32, color: P.pal.accentText, maxWidth: w, minRatio: 0.78 });
      yy += 46 * k;
    }
    if (spec.title) {
      var size = 80 * k;
      var all = wrapAll(P, spec.title, 700, size, w, 'rtl');
      var guard = 0;
      while (all.length > 2 && size > 54 * k && guard++ < 40) {
        size -= 2;
        all = wrapAll(P, spec.title, 700, size, w, 'rtl');
      }
      var lines = limitLines(P, spec.title, 700, size, w, 2, 'rtl');
      var lh = Math.round(size * 1.22);
      for (var i = 0; i < lines.length; i++) {
        drawText(P, lines[i], x + w, yy + size * 0.9, { weight: 700, size: size / k, color: P.pal.ink, maxWidth: w });
        yy += lh;
      }
      if (spec.subtitle) {
        yy += 4 * k;
        drawText(P, spec.subtitle, x + w, yy + 30 * k, { weight: 400, size: 31, color: P.pal.muted, maxWidth: w, minRatio: 0.78 });
        yy += 44 * k;
      }
      yy += 6 * k;
    }
    return yy - y;
  }

  function sectionTitle(P, x, y, w, title, note) {
    var ctx = P.ctx, k = P.k;
    rr(ctx, x + w - 8 * k, y + 2 * k, 8 * k, 30 * k, 4 * k);
    ctx.fillStyle = P.pal.accent;
    ctx.fill();
    drawText(P, title, x + w - 24 * k, y + 30 * k, { weight: 700, size: 32, color: P.pal.ink, maxWidth: w - 190 * k, minRatio: 0.76 });
    if (note) drawText(P, note, x, y + 30 * k, { weight: 400, size: 24, color: P.pal.muted, dir: 'rtl', align: 'left', maxWidth: 170 * k, minRatio: 0.8 });
    return 44 * k;
  }

  function blockStats(P, block, x, y, w) {
    var k = P.k;
    var items = block.items || [];
    var n = items.length;
    if (!n) return 0;
    var gap = 20 * k;
    var tw = (w - gap * (n - 1)) / n;
    var th = 164 * k;
    for (var i = 0; i < n; i++) {
      var it = items[i];
      var tx = x + w - (i + 1) * tw - i * gap; // RTL: first tile on the right
      panel(P, tx, y, tw, th, { radius: 30 * k, fill: P.pal.tile, border: P.pal.tileBorder, shadow: false });
      var pad = 24 * k;
      drawText(P, it.label, tx + tw - pad, y + 46 * k, { weight: 400, size: 24, color: P.pal.muted, maxWidth: tw - pad * 2, minRatio: 0.78 });
      drawText(P, it.value, tx + tw - pad, y + 112 * k, { weight: 700, size: 54, color: it.color || P.pal.ink, maxWidth: tw - pad * 2, minRatio: 0.5 });
      if (it.sub) drawText(P, it.sub, tx + tw - pad, y + 145 * k, { weight: 400, size: 21, color: it.subColor || P.pal.faint, maxWidth: tw - pad * 2, minRatio: 0.78 });
    }
    return th;
  }

  function blockBars(P, block, x, y, w) {
    var ctx = P.ctx, k = P.k, yy = y;
    if (block.title) {
      sectionTitle(P, x, yy, w, block.title, block.note);
      yy += 54 * k;
    }
    var items = block.items || [];
    var rowH = 78 * k;
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var pct = clamp(parseNum(it.pct, 0), 0, 100);
      drawText(P, it.label, x + w, yy + 31 * k, { weight: 700, size: 31, color: P.pal.ink, maxWidth: w - 150 * k, minRatio: 0.76 });
      drawText(P, it.value != null ? it.value : faPct(pct), x, yy + 31 * k, { weight: 700, size: 32, color: it.valueColor || P.pal.accentText, dir: 'rtl', align: 'left', maxWidth: 130 * k });
      var by = yy + 49 * k, bh = 12 * k;
      rr(ctx, x, by, w, bh, bh / 2);
      ctx.fillStyle = P.pal.track;
      ctx.fill();
      if (pct > 0) {
        var fw = Math.max(bh, w * pct / 100);
        rr(ctx, x, by, fw, bh, bh / 2);
        ctx.fillStyle = it.color || P.pal.accent;
        ctx.fill();
      }
      yy += rowH;
    }
    return yy - y;
  }

  function blockRows(P, block, x, y, w) {
    var ctx = P.ctx, k = P.k, yy = y;
    if (block.title) {
      sectionTitle(P, x, yy, w, block.title, block.note);
      yy += 58 * k;
    }
    var items = block.items || [];
    var rowH = 92 * k;
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (i > 0) hairline(P, x, yy, w);
      var badgeD = 54 * k;
      if (it.badge) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(x + w - badgeD / 2, yy + rowH / 2, badgeD / 2, 0, Math.PI * 2);
        ctx.fillStyle = P.pal.soft;
        ctx.fill();
        ctx.strokeStyle = P.pal.lineAccent || P.pal.line;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
        drawText(P, it.badge, x + w - badgeD / 2, yy + rowH / 2 + 8.5 * k, { weight: 700, size: 24, color: P.pal.accentText, align: 'center', dir: 'rtl' });
      }
      var textRight = x + w - (it.badge ? badgeD + 22 * k : 0);
      var maxTextW = w - 190 * k - (it.badge ? badgeD + 22 * k : 0);
      drawText(P, it.label, textRight, yy + 42 * k, { weight: 700, size: 36, color: P.pal.ink, maxWidth: maxTextW, minRatio: 0.72 });
      if (it.sub) drawText(P, it.sub, textRight, yy + 76 * k, { weight: 400, size: 25, color: P.pal.muted, maxWidth: maxTextW, minRatio: 0.78 });
      drawText(P, it.value, x, yy + 48 * k, { weight: 700, size: 38, color: it.valueColor || P.pal.accentText, dir: 'rtl', align: 'left', maxWidth: 170 * k });
      yy += rowH;
    }
    return yy - y;
  }

  function blockLegend(P, block, x, y, w) {
    var ctx = P.ctx, k = P.k, yy = y;
    if (block.title) {
      sectionTitle(P, x, yy, w, block.title, block.note);
      yy += 56 * k;
    }
    var items = block.items || [];
    var rowH = 78 * k;
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var pct = clamp(parseNum(it.pct, 0), 0, 100);
      ctx.save();
      ctx.beginPath();
      ctx.arc(x + w - 11 * k, yy + 24 * k, 11 * k, 0, Math.PI * 2);
      ctx.fillStyle = it.color || P.pal.accent;
      ctx.fill();
      ctx.restore();
      drawText(P, it.label, x + w - 38 * k, yy + 34 * k, { weight: 700, size: 31, color: P.pal.ink, maxWidth: w - 390 * k, minRatio: 0.74 });
      var pctText = it.pctText || faPct(Math.round(pct));
      drawText(P, pctText, x, yy + 34 * k, { weight: 700, size: 31, color: P.pal.ink, dir: 'rtl', align: 'left' });
      if (it.amountText) {
        var pw = textW(P, pctText, 700, 31 * k, 'rtl');
        drawText(P, it.amountText, x + pw + 16 * k, yy + 33 * k, { weight: 400, size: 25, color: P.pal.muted, dir: 'rtl', align: 'left', maxWidth: 290 * k, minRatio: 0.66 });
      }
      var by = yy + 52 * k, bh = 10 * k;
      rr(ctx, x, by, w, bh, bh / 2);
      ctx.fillStyle = P.pal.track;
      ctx.fill();
      if (pct > 0) {
        rr(ctx, x, by, Math.max(bh, w * pct / 100), bh, bh / 2);
        ctx.fillStyle = it.color || P.pal.accent;
        ctx.fill();
      }
      yy += rowH;
    }
    return yy - y;
  }

  function blockSummary(P, block, x, y, w) {
    var ctx = P.ctx, k = P.k;
    var pad = 36 * k;
    var rowH = 62 * k;
    var rows = block.rows || [];
    var goal = block.goal || null;
    var goalH = goal ? (22 + 2 + 24 + 34 + 14 + 12) * k : 0;
    var h = pad * 2 + rows.length * rowH + goalH;
    panel(P, x, y, w, h, { radius: 34 * k, shadow: true });
    var right = x + w - pad, left = x + pad;
    var yy = y + pad;
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      ctx.save();
      ctx.beginPath();
      ctx.arc(right - 7 * k, yy + 26 * k, 7 * k, 0, Math.PI * 2);
      ctx.fillStyle = r.dot || P.pal.accent;
      ctx.fill();
      ctx.restore();
      drawText(P, r.label, right - 26 * k, yy + 36 * k, { weight: 400, size: 30, color: P.pal.muted, maxWidth: (w - pad * 2) * 0.42, minRatio: 0.8 });
      drawText(P, r.value, left, yy + 36 * k, { weight: 700, size: 38, color: r.muted ? P.pal.muted : (r.tone === 'good' ? P.pal.good : r.tone === 'bad' ? P.pal.bad : P.pal.ink), dir: 'rtl', align: 'left', maxWidth: (w - pad * 2) * 0.54, minRatio: 0.6 });
      yy += rowH;
    }
    if (goal) {
      yy += 22 * k;
      hairline(P, left, yy, w - pad * 2);
      yy += 2 * k + 24 * k;
      drawText(P, goal.label || '', right, yy + 24 * k, { weight: 400, size: 26, color: P.pal.muted, maxWidth: (w - pad * 2) * 0.5, minRatio: 0.8 });
      drawText(P, goal.value || '', left, yy + 24 * k, { weight: 700, size: 27, color: goal.tone === 'bad' ? P.pal.bad : goal.tone === 'neutral' ? P.pal.ink : P.pal.good, dir: 'rtl', align: 'left', maxWidth: (w - pad * 2) * 0.45, minRatio: 0.8 });
      yy += 34 * k + 12 * k;
      var gp = clamp(parseNum(goal.pct, 0), 0, 100);
      var gcol = goal.tone === 'bad' ? P.pal.bad : goal.tone === 'neutral' ? P.pal.accent : P.pal.good;
      rr(ctx, left, yy, w - pad * 2, 12 * k, 6 * k);
      ctx.fillStyle = P.pal.track;
      ctx.fill();
      if (gp > 0) {
        rr(ctx, left, yy, Math.max(12 * k, (w - pad * 2) * gp / 100), 12 * k, 6 * k);
        ctx.fillStyle = gcol;
        ctx.fill();
      }
    }
    return h;
  }

  function blockChips(P, block, x, y, w) {
    var ctx = P.ctx, k = P.k;
    var items = block.items || [];
    if (!items.length) return 0;
    var size = 24 * k, h = 46 * k, pad = 22 * k, gap = 12 * k;
    var cx = x + w, rowY = y, rows = 1;
    for (var i = 0; i < items.length; i++) {
      var text = String(items[i]);
      var tw = textW(P, text, 700, size, 'rtl');
      var pw = tw + pad * 2;
      if (cx - pw < x - 0.5 && cx < x + w - 0.5) {
        cx = x + w;
        rowY += h + gap;
        rows++;
      }
      var px = cx - pw;
      ctx.save();
      rr(ctx, px, rowY, pw, h, h / 2);
      ctx.fillStyle = P.pal.tile;
      ctx.fill();
      ctx.strokeStyle = P.pal.hairline;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
      drawText(P, text, px + pw - pad, rowY + h / 2 + 8 * k, { weight: 700, size: 24, color: P.pal.muted, maxWidth: pw - pad * 2, minRatio: 0.8 });
      cx = px - gap;
    }
    return rows * h + (rows - 1) * gap;
  }

  /* ------------------------------------------------------------------ *
   *  Hero variants
   * ------------------------------------------------------------------ */
  function heroStat(P, hero, x, y, w) {
    var ctx = P.ctx, k = P.k, pad = 46 * k;
    var innerW = w - pad * 2;
    var numSize = 206 * k;
    var footVal = 78 * k;
    var h = pad + 42 * k + numSize * 0.98 + 8 * k + 46 * k + 26 * k + 2 + 28 * k + (34 * k + footVal * 0.95) + pad;
    panel(P, x, y, w, h, { tint: true });

    var right = x + w - pad, left = x + pad;
    var yy = y + pad;
    drawText(P, hero.label || '', right, yy + 32 * k, { weight: 400, size: 32, color: P.pal.muted, maxWidth: innerW * 0.72, minRatio: 0.8 });
    yy += 42 * k;

    var numBase = yy + numSize * 0.8;
    var unitText = hero.unit || '';
    var unitSize = 42 * k;
    var unitW = unitText ? textW(P, unitText, 400, unitSize, 'rtl') : 0;
    var maxNumW = innerW - (unitW ? unitW + 28 * k : 0);
    var numText = String(hero.value);
    var fitNum = fitSize(P, numText, 700, numSize, maxNumW, 'rtl', 0.42);
    var numW = textW(P, numText, 700, fitNum, 'rtl');
    drawText(P, numText, right, numBase, { weight: 700, size: fitNum / k, color: P.pal.ink });
    if (unitText) {
      drawText(P, unitText, right - numW - 24 * k, numBase - 10 * k, { weight: 400, size: 42, color: P.pal.muted, maxWidth: unitW + 20 * k, minRatio: 0.78 });
    }
    yy += numSize * 0.98 + 8 * k;
    if (hero.sub) drawText(P, hero.sub, right, yy + 32 * k, { weight: 400, size: 31, color: P.pal.muted, maxWidth: innerW, minRatio: 0.76 });
    yy += 46 * k + 26 * k;
    hairline(P, left, yy, innerW);
    yy += 28 * k;

    var items = hero.footer || [];
    var n = items.length || 1;
    var colW = innerW / n;
    for (var i = 0; i < n; i++) {
      var it = items[i] || {};
      var colRight = right - i * colW;
      drawText(P, it.label || '', colRight, yy + 28 * k, { weight: 400, size: 27, color: P.pal.muted, maxWidth: colW - 30 * k, minRatio: 0.8 });
      drawText(P, it.value != null ? String(it.value) : '', colRight, yy + 28 * k + footVal * 0.82 + 12 * k, { weight: 700, size: 78, color: it.accent ? P.pal.accentText : P.pal.ink, maxWidth: colW - 30 * k, minRatio: 0.55 });
      if (i > 0) {
        ctx.save();
        ctx.strokeStyle = P.pal.hairline;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(colRight + 24 * k, yy + 2 * k);
        ctx.lineTo(colRight + 24 * k, yy + 36 * k + footVal * 0.9);
        ctx.stroke();
        ctx.restore();
      }
    }
    return h;
  }

  function heroRing(P, hero, x, y, w) {
    var ctx = P.ctx, k = P.k, pad = 46 * k;
    var d = 360 * k, thick = 36 * k;
    var h = d + pad * 2;
    panel(P, x, y, w, h, { tint: true });
    var cx = x + w - pad - d / 2, cy = y + pad + d / 2;
    var r = d / 2 - thick / 2;
    var pct = clamp(parseNum(hero.pct, 0), 0, 100);

    ctx.save();
    ctx.lineWidth = thick;
    ctx.lineCap = 'round';
    ctx.strokeStyle = P.pal.track;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    if (pct > 0) {
      ctx.strokeStyle = hero.color || P.pal.accent;
      ctx.beginPath();
      ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pct / 100);
      ctx.stroke();
    }
    ctx.restore();

    drawText(P, hero.centerValue != null ? String(hero.centerValue) : faPct(pct), cx, cy + 14 * k, {
      weight: 700, size: 92, color: P.pal.ink, align: 'center', dir: 'rtl',
      maxWidth: d - thick * 2 - 16 * k, minRatio: 0.55
    });
    drawText(P, hero.centerLabel || '', cx, cy + 60 * k, {
      weight: 400, size: 27, color: P.pal.muted, align: 'center', dir: 'rtl',
      maxWidth: d - thick * 2 - 4 * k, minRatio: 0.74
    });

    var side = hero.side || {};
    var sideW = w - pad * 2 - d - 46 * k;
    var sRight = x + pad + sideW;
    var sLeft = x + pad;
    var bigSize = 128 * k;
    var unitSize = 38 * k;
    var hasBar = side.barPct != null;
    var contentH = (side.overline ? 38 * k + 6 * k : 0) + bigSize * 0.98 + 12 * k + (side.caption ? 36 * k : 0) + (hasBar ? 18 * k + 14 * k : 0);
    var sy = y + pad + (d - contentH) / 2;

    if (side.overline) {
      drawText(P, side.overline, sRight, sy + 28 * k, { weight: 400, size: 28, color: P.pal.muted, maxWidth: sideW, minRatio: 0.78 });
      sy += 38 * k + 6 * k;
    }
    var bigBase = sy + bigSize * 0.8;
    var bigText = String(side.value != null ? side.value : '');
    var unitText = side.unit || '';
    var unitW = unitText ? textW(P, unitText, 400, unitSize, 'rtl') : 0;
    var maxBigW = sideW - (unitW ? unitW + 18 * k : 0);
    var fitBig = fitSize(P, bigText, 700, bigSize, maxBigW, 'rtl', 0.46);
    var bigW = textW(P, bigText, 700, fitBig, 'rtl');
    drawText(P, bigText, sRight, bigBase, { weight: 700, size: fitBig / k, color: P.pal.ink });
    if (unitText) {
      drawText(P, unitText, sRight - bigW - 16 * k, bigBase - 8 * k, { weight: 400, size: 38, color: P.pal.muted, maxWidth: unitW + 18 * k, minRatio: 0.76 });
    }
    sy += bigSize * 0.98 + 12 * k;
    if (side.caption) {
      drawText(P, side.caption, sRight, sy + 26 * k, { weight: 400, size: 26, color: P.pal.muted, maxWidth: sideW, minRatio: 0.76 });
      sy += 36 * k;
    }
    if (hasBar) {
      sy += 18 * k;
      var bp = clamp(parseNum(side.barPct, 0), 0, 100);
      rr(ctx, sLeft, sy, sideW, 14 * k, 7 * k);
      ctx.fillStyle = P.pal.track;
      ctx.fill();
      if (bp > 0) {
        rr(ctx, sLeft, sy, Math.max(14 * k, sideW * bp / 100), 14 * k, 7 * k);
        ctx.fillStyle = side.barColor || P.pal.accent;
        ctx.fill();
      }
    }
    return h;
  }

  function heroDonut(P, hero, x, y, w) {
    var ctx = P.ctx, k = P.k, pad = 46 * k;
    var d = 360 * k, thick = 54 * k;
    var h = d + pad * 2;
    panel(P, x, y, w, h, { tint: true });
    var cx = x + w - pad - d / 2, cy = y + pad + d / 2;
    var r = d / 2 - thick / 2;

    ctx.save();
    ctx.lineWidth = thick;
    ctx.strokeStyle = P.pal.track;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    var slices = hero.slices || [];
    var total = 0;
    slices.forEach(function (sl) { total += Math.max(0, parseNum(sl.pct, 0)); });
    if (total <= 0) total = 100;
    var gap = slices.length > 1 ? 0.022 : 0;
    var start = -Math.PI / 2;
    var acc = 0;
    var TWO_PI = Math.PI * 2;
    for (var i = 0; i < slices.length; i++) {
      var sl = slices[i];
      var frac = Math.max(0, parseNum(sl.pct, 0)) / total;
      var a0 = start + acc * TWO_PI;
      var a1 = a0 + frac * TWO_PI;
      acc += frac;
      if (a1 - a0 > gap * 2.4) { a0 += gap / 2; a1 -= gap / 2; }
      ctx.save();
      ctx.lineWidth = thick;
      ctx.strokeStyle = sl.color || P.pal.accent;
      ctx.lineCap = 'butt';
      ctx.beginPath();
      ctx.arc(cx, cy, r, a0, a1);
      ctx.stroke();
      ctx.restore();
    }

    drawText(P, hero.centerValue != null ? String(hero.centerValue) : '', cx, cy + 12 * k, {
      weight: 700, size: 88, color: P.pal.ink, align: 'center', dir: 'rtl',
      maxWidth: d - thick * 2 - 10 * k, minRatio: 0.55
    });
    drawText(P, hero.centerSub || '', cx, cy + 56 * k, {
      weight: 400, size: 26, color: P.pal.muted, align: 'center', dir: 'rtl',
      maxWidth: d - thick * 2 - 2 * k, minRatio: 0.72
    });

    var side = hero.side || {};
    var sideW = w - pad * 2 - d - 46 * k;
    var sRight = x + pad + sideW;
    var titleSize = 50 * k, bigSize = 86 * k;
    var ch = 38 * k + 10 * k + titleSize * 1.15 + 10 * k + bigSize * 0.98 + 10 * k + 34 * k +
      (side.amountText ? 16 * k + 40 * k : 0) + (side.deltaText ? 14 * k + 32 * k : 0);
    var sy = y + pad + (d - ch) / 2;

    if (side.overline) {
      drawText(P, side.overline, sRight, sy + 28 * k, { weight: 400, size: 28, color: P.pal.muted, maxWidth: sideW, minRatio: 0.78 });
    }
    sy += 38 * k + 10 * k;
    var fitTitle = fitSize(P, side.title || '', 700, titleSize, sideW, 'rtl', 0.62);
    drawText(P, side.title || '', sRight, sy + fitTitle * 0.9, { weight: 700, size: fitTitle / k, color: P.pal.ink });
    sy += titleSize * 1.15 + 10 * k;
    drawText(P, side.bigText || '', sRight, sy + bigSize * 0.82, { weight: 700, size: 86, color: side.bigColor || P.pal.accentText, maxWidth: sideW * 0.75, minRatio: 0.55 });
    sy += bigSize * 0.98 + 10 * k;
    if (side.caption) {
      drawText(P, side.caption, sRight, sy + 27 * k, { weight: 400, size: 26, color: P.pal.muted, maxWidth: sideW, minRatio: 0.78 });
    }
    sy += 34 * k;
    if (side.amountText) {
      sy += 16 * k;
      drawText(P, side.amountText, sRight, sy + 28 * k, { weight: 700, size: 31, color: side.amountMuted ? P.pal.muted : P.pal.ink, maxWidth: sideW, minRatio: 0.64 });
      sy += 40 * k;
    }
    if (side.deltaText) {
      sy += 14 * k;
      drawText(P, side.deltaText, sRight, sy + 22 * k, { weight: 700, size: 24, color: side.deltaTone === 'neg' ? P.pal.bad : P.pal.good, maxWidth: sideW, minRatio: 0.72 });
    }
    return h;
  }

  /* ------------------------------------------------------------------ *
   *  Flow assembly + card painter
   * ------------------------------------------------------------------ */
  function buildFlow(spec) {
    var list = [];
    if (spec.eyebrow || spec.title) {
      list.push({ type: 'title', draw: function (P, x, y, w) { return blockTitle(P, spec, x, y, w); } });
    }
    if (spec.hero) {
      list.push({ type: 'hero', draw: function (P, x, y, w) {
        if (spec.hero.kind === 'ring') return heroRing(P, spec.hero, x, y, w);
        if (spec.hero.kind === 'donut') return heroDonut(P, spec.hero, x, y, w);
        return heroStat(P, spec.hero, x, y, w);
      } });
    }
    (spec.blocks || []).forEach(function (b) {
      if (!b) return;
      if (b.type === 'stats') list.push({ type: 'stats', draw: function (P, x, y, w) { return blockStats(P, b, x, y, w); } });
      else if (b.type === 'bars') list.push({ type: 'bars', draw: function (P, x, y, w) { return blockBars(P, b, x, y, w); } });
      else if (b.type === 'rows') list.push({ type: 'rows', draw: function (P, x, y, w) { return blockRows(P, b, x, y, w); } });
      else if (b.type === 'legend') list.push({ type: 'legend', draw: function (P, x, y, w) { return blockLegend(P, b, x, y, w); } });
      else if (b.type === 'summary') list.push({ type: 'summary', draw: function (P, x, y, w) { return blockSummary(P, b, x, y, w); } });
      else if (b.type === 'chips') list.push({ type: 'chips', draw: function (P, x, y, w) { return blockChips(P, b, x, y, w); } });
    });
    if (spec.chips && spec.chips.length) {
      list.push({ type: 'chips', draw: function (P, x, y, w) { return blockChips(P, { items: spec.chips }, x, y, w); } });
    }
    return list;
  }

  function drawCard(ctx, tpl, themeName, data, privacy, k) {
    var P = makeP(ctx, tpl, themeName, k, privacy);
    var spec = tpl.build(data, { privacy: !!privacy, theme: themeName, tpl: tpl, pal: P.pal });
    ctx.save();
    ctx.clearRect(0, 0, W, H);
    drawBackground(P);
    drawHeader(P, spec, tpl);
    drawFooter(P, spec);

    var flow = buildFlow(spec);
    var scratch = document.createElement('canvas');
    scratch.width = W;
    scratch.height = H;
    var mctx = scratch.getContext('2d');
    var MP = makeP(mctx, tpl, themeName, k, privacy);
    var heights = [];
    var total = 0;
    for (var i = 0; i < flow.length; i++) {
      var mh = flow[i].draw(MP, M, 0, CW);
      heights.push(mh);
      total += mh;
    }
    var baseGap = 28 * k;
    total += baseGap * Math.max(0, flow.length - 1);
    var avail = FLOW_BOTTOM - FLOW_TOP;
    var gap = baseGap;
    if (total <= avail && flow.length > 1) {
      gap = baseGap + Math.min((avail - total) / (flow.length - 1), 34 * k);
    }

    var yy = FLOW_TOP;
    var blocks = [];
    for (var j = 0; j < flow.length; j++) {
      var h = flow[j].draw(P, M, yy, CW);
      blocks.push({ type: flow[j].type, top: Math.round(yy), bottom: Math.round(yy + h) });
      yy += h + gap;
    }
    var bottom = yy - gap;
    ctx.restore();
    return { blocks: blocks, bottom: bottom, total: total, gap: gap, warnings: P.R.warnings.slice() };
  }

  /* ------------------------------------------------------------------ *
   *  Public render / export / share / download
   * ------------------------------------------------------------------ */
  var lastMetrics = null;
  var SCALE_STEPS = [1, 0.97, 0.94, 0.91, 0.88, 0.85, 0.82, 0.79, 0.76];

  function render(canvas, opts) {
    opts = opts || {};
    var tpl = getTemplate(opts.template || opts.tpl);
    var themeName = opts.theme === 'dark' ? 'dark' : 'light';
    return ensureFonts().then(function (fontOK) {
      canvas.width = W;
      canvas.height = H;
      var ctx = canvas.getContext('2d');
      var res = null, usedK = 1;
      for (var i = 0; i < SCALE_STEPS.length; i++) {
        usedK = SCALE_STEPS[i];
        res = drawCard(ctx, tpl, themeName, opts.data || {}, !!opts.privacy, usedK);
        if (res.bottom <= FLOW_BOTTOM + 1) break;
      }
      var metrics = {
        version: VERSION, width: W, height: H,
        template: tpl.id, theme: themeName, privacy: !!opts.privacy,
        fontLoaded: !!fontOK, k: usedK,
        flowTop: FLOW_TOP, flowBottom: FLOW_BOTTOM,
        bottom: Math.round(res.bottom), overflow: res.bottom > FLOW_BOTTOM + 1,
        gap: Math.round(res.gap), blocks: res.blocks, warnings: res.warnings.slice()
      };
      if (metrics.overflow) metrics.warnings.push({ type: 'flow-overflow', bottom: metrics.bottom, max: FLOW_BOTTOM });
      lastMetrics = metrics;
      return metrics;
    });
  }

  function dataURLToBlob(dataURL) {
    var parts = dataURL.split(',');
    var bin = atob(parts[1]);
    var arr = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: 'image/png' });
  }

  function toBlob(canvas) {
    return new Promise(function (resolve) {
      if (canvas.toBlob) {
        canvas.toBlob(function (b) {
          if (b) resolve(b);
          else resolve(dataURLToBlob(canvas.toDataURL('image/png')));
        }, 'image/png');
      } else {
        resolve(dataURLToBlob(canvas.toDataURL('image/png')));
      }
    });
  }

  function fileNameFor(tpl, themeName, privacy) {
    var id = (tpl && tpl.id) || 'card';
    return id + '-' + themeName + (privacy ? '-privacy' : '') + '.png';
  }

  function exportPNG(opts) {
    opts = opts || {};
    var tpl = getTemplate(opts.template || opts.tpl);
    var canvas = opts.canvas || document.createElement('canvas');
    return render(canvas, opts).then(function (metrics) {
      return toBlob(canvas).then(function (blob) {
        return { blob: blob, canvas: canvas, metrics: metrics, template: tpl };
      });
    });
  }

  function downloadBlob(blob, name) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.rel = 'noopener';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      try { document.body.removeChild(a); } catch (e) {}
      try { URL.revokeObjectURL(url); } catch (e2) {}
    }, 1500);
  }

  function download(opts) {
    opts = opts || {};
    return exportPNG(opts).then(function (res) {
      var name = opts.fileName || fileNameFor(res.template, res.metrics.theme, !!opts.privacy);
      downloadBlob(res.blob, name);
      return { method: 'download', fileName: name, blob: res.blob, metrics: res.metrics };
    });
  }

  function share(opts) {
    opts = opts || {};
    return exportPNG(opts).then(function (res) {
      var tpl = res.template;
      var name = opts.fileName || fileNameFor(tpl, res.metrics.theme, !!opts.privacy);
      var file = null;
      try { file = new File([res.blob], name, { type: 'image/png' }); } catch (e) { file = null; }
      var title = opts.title || ((tpl.appName || tpl.id) + ' · کارت استوری');
      var text = opts.text != null ? opts.text : (tpl.shareText || '');
      if (file && navigator.share && navigator.canShare) {
        var can = false;
        try { can = navigator.canShare({ files: [file] }); } catch (e2) { can = false; }
        if (can) {
          return navigator.share({ files: [file], title: title, text: text }).then(function () {
            return { method: 'share', shared: true, fileName: name, metrics: res.metrics };
          }).catch(function (err) {
            if (err && err.name === 'AbortError') {
              return { method: 'share', shared: false, aborted: true, fileName: name, metrics: res.metrics };
            }
            downloadBlob(res.blob, name);
            return { method: 'download', shared: false, fallback: true, fileName: name, metrics: res.metrics };
          });
        }
      }
      downloadBlob(res.blob, name);
      return { method: 'download', shared: false, fileName: name, metrics: res.metrics };
    });
  }

  /* ------------------------------------------------------------------ *
   *  Export
   * ------------------------------------------------------------------ */
  var SC = {
    version: VERSION,
    WIDTH: W, HEIGHT: H,
    THEMES: THEMES,
    templates: templates,
    registerTemplate: registerTemplate,
    getTemplate: getTemplate,
    templateList: templateList,
    render: render,
    exportPNG: exportPNG,
    download: download,
    share: share,
    ensureFonts: ensureFonts,
    fontsAvailable: fontsAvailable,
    getMetrics: function () { return lastMetrics; },
    faNum: faNum, faInt: faInt, faDec: faDec, faPct: faPct, faMoney: faMoney,
    parseNum: parseNum, toLatinDigits: toLatinDigits, clamp: clamp
  };

  global.ShareCard = SC;
})(typeof window !== 'undefined' ? window : this);

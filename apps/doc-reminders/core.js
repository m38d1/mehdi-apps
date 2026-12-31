/* Mehdi Apps — shared offline core (language FA/EN/AR/ZH, theme, toast, helpers, SW registration).
   No external requests. Works both under /apps/<slug>/ and as a standalone GitHub Pages site. */
(function (global) {
  "use strict";

  var LANG_LIST = ["fa", "en", "ar", "zh"];
  var LANG = "fa";
  var LANG_IDX = 0;
  var onChangeLang = null;

  var THEME_LAB = {
    toLight: ["تغییر به حالت روشن", "Switch to light mode", "التبديل إلى الوضع الفاتح", "切换到浅色模式"],
    toDark: ["تغییر به حالت تاریک", "Switch to dark mode", "التبديل إلى الوضع الداكن", "切换到深色模式"]
  };

  var FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
  var AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";

  function dict() { return global.I18N_DICT || {}; }

  function t(key, vars) {
    var row = dict()[key];
    var s;
    if (row == null) s = key;
    else if (Object.prototype.toString.call(row) === "[object Array]") s = row[LANG_IDX] != null ? row[LANG_IDX] : row[0];
    else s = row;
    if (vars) {
      s = String(s).replace(/\{(\w+)\}/g, function (m, k) {
        return vars[k] != null ? String(vars[k]) : m;
      });
    }
    return s;
  }

  function getLang() { return LANG; }
  function getLangIdx() { return LANG_IDX; }
  function getLangCode() { return LANG; }

  function localizeDigits(str) {
    var s = String(str == null ? "" : str);
    if (LANG === "fa") return s.replace(/\d/g, function (d) { return FA_DIGITS[+d]; });
    if (LANG === "ar") return s.replace(/\d/g, function (d) { return AR_DIGITS[+d]; });
    return s;
  }

  function delocalizeDigits(str) {
    var s = String(str == null ? "" : str);
    return s.replace(/[۰-۹]/g, function (d) { return String(FA_DIGITS.indexOf(d)); })
      .replace(/[٠-٩]/g, function (d) { return String(AR_DIGITS.indexOf(d)); });
  }

  function parseNumLocal(str) {
    var s = delocalizeDigits(str).replace(/[,\u066C\u060C\s]/g, "").replace(/[\u066B]/g, ".");
    if (s === "" || s === "-" || s === ".") return NaN;
    var n = Number(s);
    return isFinite(n) ? n : NaN;
  }

  /* Format a number for display in the active language: fixed decimals, grouped thousands, localized digits. */
  function fmtNum(n, decimals, trim) {
    if (typeof n !== "number" || !isFinite(n)) return "—";
    var d = decimals == null ? 2 : decimals;
    var neg = n < 0;
    var fixed = Math.abs(n).toFixed(d);
    if (trim !== false && fixed.indexOf(".") >= 0) fixed = fixed.replace(/0+$/, "").replace(/\.$/, "");
    if (fixed === "" || fixed === "-") fixed = "0";
    var parts = fixed.split(".");
    var sep = LANG === "fa" || LANG === "ar" ? "\u066C" : ",";
    var dec = LANG === "fa" || LANG === "ar" ? "\u066B" : ".";
    var ip = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, sep);
    var out = parts.length > 1 ? ip + dec + parts[1] : ip;
    return (neg ? (LANG === "fa" || LANG === "ar" ? "\u2212" : "-") : "") + localizeDigits(out);
  }

  function applyStaticTexts(root) {
    var scope = root || document;
    scope.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    scope.querySelectorAll("[data-i18n-ph]").forEach(function (el) { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph"))); });
    scope.querySelectorAll("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
    scope.querySelectorAll("[data-i18n-title]").forEach(function (el) { el.setAttribute("title", t(el.getAttribute("data-i18n-title"))); });
  }

  function paintThemeBtn() {
    var root = document.documentElement;
    var btn = document.getElementById("themeBtn");
    if (!btn) return;
    var dark = root.getAttribute("data-theme") === "dark";
    btn.textContent = dark ? "☀️" : "🌙";
    var lab = (dark ? THEME_LAB.toLight : THEME_LAB.toDark)[LANG_IDX] || THEME_LAB.toDark[0];
    btn.setAttribute("aria-label", lab);
    btn.setAttribute("title", lab);
    btn.setAttribute("aria-pressed", String(dark));
  }

  function applyLang(l, persist) {
    if (LANG_LIST.indexOf(l) < 0) l = "fa";
    LANG = l;
    LANG_IDX = LANG_LIST.indexOf(l);
    if (persist) { try { localStorage.setItem("ui:lang", l); } catch (e) {} }
    var root = document.documentElement;
    root.lang = l;
    root.dir = (l === "fa" || l === "ar") ? "rtl" : "ltr";
    document.title = t("appTitle");
    document.querySelectorAll("#langPill [data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === l));
    });
    applyStaticTexts(document);
    paintThemeBtn();
    if (typeof onChangeLang === "function") onChangeLang(l);
  }

  function initLang(fn) {
    onChangeLang = fn || null;
    var saved = null;
    try { saved = localStorage.getItem("ui:lang"); } catch (e) {}
    if (LANG_LIST.indexOf(saved) < 0) saved = "fa";
    document.querySelectorAll("#langPill [data-lang]").forEach(function (b) {
      b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang"), true); });
    });
    applyLang(saved, false);
  }

  function initTheme() {
    var root = document.documentElement;
    var btn = document.getElementById("themeBtn");
    function set(t, persist) {
      t = t === "dark" ? "dark" : "light";
      root.setAttribute("data-theme", t);
      root.style.colorScheme = t;
      if (persist) { try { localStorage.setItem("ui:theme", t); } catch (e) {} }
      paintThemeBtn();
    }
    if (btn) {
      btn.addEventListener("click", function () {
        set(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
      });
    }
    window.addEventListener("storage", function (e) {
      if (e.key === "ui:theme" && (e.newValue === "dark" || e.newValue === "light")) set(e.newValue, false);
      if (e.key === "ui:lang" && LANG_LIST.indexOf(e.newValue) >= 0) applyLang(e.newValue, false);
    });
    paintThemeBtn();
  }

  var toastTimer = null;
  function toast(msg) {
    var el = document.getElementById("toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 1900);
  }

  function copyText(text) {
    var s = String(text == null ? "" : text);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(s).then(function () { return true; }, function () { return legacyCopy(s); });
    }
    return Promise.resolve(legacyCopy(s));
  }
  function legacyCopy(s) {
    try {
      var ta = document.createElement("textarea");
      ta.value = s;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return !!ok;
    } catch (e) { return false; }
  }

  function downloadBlob(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      try { document.body.removeChild(a); } catch (e) {}
      URL.revokeObjectURL(url);
    }, 1500);
  }

  function storeGet(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (raw == null) return fallback;
      return JSON.parse(raw);
    } catch (e) { return fallback; }
  }
  function storeSet(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
  }

  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  function initSW() {
    if (!("serviceWorker" in navigator)) return;
    window.addEventListener("load", function () {
      try {
        navigator.serviceWorker.register("./sw.js").catch(function () {});
      } catch (e) {}
    });
  }

  global.MA = {
    LANG_LIST: LANG_LIST,
    t: t,
    getLang: getLang,
    getLangIdx: getLangIdx,
    localizeDigits: localizeDigits,
    delocalizeDigits: delocalizeDigits,
    parseNumLocal: parseNumLocal,
    fmtNum: fmtNum,
    applyStaticTexts: applyStaticTexts,
    applyLang: applyLang,
    initLang: initLang,
    initTheme: initTheme,
    toast: toast,
    copyText: copyText,
    downloadBlob: downloadBlob,
    storeGet: storeGet,
    storeSet: storeSet,
    pad2: pad2,
    initSW: initSW
  };
  global.t = t;

  initSW();
})(window);

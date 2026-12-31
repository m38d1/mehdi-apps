(function () {
  "use strict";

  var I18N_DICT = {
    appTitle: ["تقویم سه‌گانه و تبدیل تاریخ", "Triple Calendar & Date Converter", "التقويم الثلاثي ومحوّل التواريخ", "三历日历与日期换算"],
    appSub: ["شمسی · میلادی · قمری — آفلاین", "Jalali · Gregorian · Hijri — offline", "شمسی · ميلادي · هجري — دون إنترنت", "波斯历 · 公历 · 伊斯兰历 — 离线"],
    madeBy: ["توسعه داده شده توسط مهدی عسکری · @m38d1", "Developed by Mehdi Askari · @m38d1", "تم التطوير بواسطة مهدي عسكري · @m38d1", "由 Mehdi Askari 开发 · @m38d1"],
    tabCalendar: ["تقویم", "Calendar", "التقويم", "日历"],
    tabConvert: ["تبدیل تاریخ", "Convert", "تحويل التاريخ", "日期换算"],
    tabTools: ["اختلاف و سن", "Diff & Age", "الفرق والعمر", "间隔与年龄"],

    todayLabel: ["امروز", "Today", "اليوم", "今天"],
    calJalali: ["شمسی", "Jalali", "شمسي", "波斯历"],
    calGregorian: ["میلادی", "Gregorian", "ميلادي", "公历"],
    calHijri: ["قمری", "Hijri", "هجري", "伊斯兰历"],
    prevMonth: ["ماه قبل", "Previous month", "الشهر السابق", "上个月"],
    nextMonth: ["ماه بعد", "Next month", "الشهر التالي", "下个月"],
    todayBtn: ["امروز", "Today", "اليوم", "今天"],
    selectedTitle: ["تاریخ انتخاب‌شده", "Selected date", "التاريخ المحدد", "所选日期"],
    copyDates: ["کپی تاریخ‌ها", "Copy dates", "نسخ التواريخ", "复制日期"],
    copied: ["کپی شد", "Copied", "تم النسخ", "已复制"],
    hijriAdjust: ["تنظیم تاریخ قمری", "Hijri adjustment", "ضبط التاريخ الهجري", "伊斯兰历调整"],
    hijriNote: ["تاریخ قمری بر پایهٔ تقویم حسابی (جدولی) است و ممکن است با رویت محلی یک روز اختلاف داشته باشد؛ با این دکمه‌ها تنظیمش کن.", "Hijri dates use the arithmetic (tabular) Islamic calendar and may differ by a day from local moon sighting — adjust here.", "التاريخ الهجري مبني على التقويم الحسابي (الجدولي) وقد يختلف يومًا عن الرؤية المحلية — اضبطه من هنا.", "伊斯兰历采用算术（表格）历法，可能与当地观月相差一天，可在此调整。"],
    convertTitle: ["تبدیل تاریخ بین سه تقویم", "Convert between the three calendars", "تحويل التاريخ بين التقاويم الثلاثة", "三种历法互相换算"],
    convertHint: ["هر کدام از تاریخ‌ها را عوض کنی، دو تقویم دیگر بلافاصله به‌روز می‌شوند.", "Change any date and the other two calendars update instantly.", "غيّر أي تاريخ وستتحدث التقاويم الأخرى فورًا.", "修改任一日期，其余两种历法立即更新。"],
    diffTitle: ["اختلاف دو تاریخ", "Difference between two dates", "الفرق بين تاريخين", "两个日期的间隔"],
    diffFrom: ["از تاریخ", "From date", "من تاريخ", "起始日期"],
    diffTo: ["تا تاریخ", "To date", "إلى تاريخ", "结束日期"],
    diffSwap: ["جابه‌جایی دو تاریخ", "Swap the two dates", "تبديل التاريخين", "交换两个日期"],
    ageTitle: ["محاسبهٔ سن", "Age calculator", "حاسبة العمر", "年龄计算"],
    birthDate: ["تاریخ تولد", "Date of birth", "تاريخ الميلاد", "出生日期"],
    asOfDate: ["تا تاریخ", "As of date", "حتّى تاريخ", "截至日期"],
    totalDaysLbl: ["کل روزها", "Total days", "إجمالي الأيام", "总天数"],
    totalHoursLbl: ["کل ساعت‌ها", "Total hours", "إجمالي الساعات", "总小时数"],

    dateFull: ["{w} {d} {m} {y}", "{w}, {m} {d}, {y}", "{w} {d} {m} {y}", "{y}年{m}{d}日 {w}"],
    monthTitle: ["{m} {y}", "{m} {y}", "{m} {y}", "{y}年{m}"],
    todayRel: ["امروز", "Today", "اليوم", "今天"],
    daysLeft: ["{n} روز مانده", "in {n} days", "بعد {n} يومًا", "{n} 天后"],
    daysAgo: ["{n} روز پیش", "{n} days ago", "قبل {n} يومًا", "{n} 天前"],
    dayCount: ["{n} روز", "{n} days", "{n} يومًا", "{n} 天"],
    diffBreak: ["{y} سال، {m} ماه و {d} روز", "{y} years, {m} months, {d} days", "{y} سنة، {m} شهرًا، {d} يومًا", "{y} 年 {m} 个月 {d} 天"],
    diffExtra: ["برابر با {w} هفته و {d} روز · {h} ساعت", "= {w} weeks and {d} days · {h} hours", "يساوي {w} أسبوعًا و{d} يومًا · {h} ساعة", "合 {w} 周 {d} 天 · {h} 小时"],
    diffSame: ["دو تاریخ یکسان است", "The two dates are the same", "التاريخان متطابقان", "两个日期相同"],
    ageFmt: ["{y} سال، {m} ماه و {d} روز", "{y} years, {m} months, {d} days", "{y} سنة، {m} شهرًا، {d} يومًا", "{y} 岁 {m} 个月 {d} 天"],
    ageTooEarly: ["تاریخ تولد بعد از تاریخ محاسبه است", "The birth date is after the reference date", "تاريخ الميلاد بعد من تاريخ الحساب", "出生日期晚于计算日期"],
    ageTotalLine: ["از تولد تا این تاریخ: {d} روز", "Total: {d} days", "الإجمالي: {d} يومًا", "共计 {d} 天"],
    nextBirthday: ["تولد بعدی: {date} · {n} روز دیگر", "Next birthday: {date} · in {n} days", "عيد الميلاد القادم: {date} · بعد {n} يومًا", "下一个生日：{date} · 还有 {n} 天"],
    birthdayToday: ["امروز تولد است! 🎉", "Happy birthday! 🎉", "اليوم عيد الميلاد! 🎉", "今天生日！🎉"]
  };
  window.I18N_DICT = I18N_DICT;

  var MA = window.MA;
  var t = window.t;

  /* ================= Month names [fa, en, ar, zh] ================= */
  var MONTHS = {
    jalali: [
      ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور", "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"],
      ["Farvardin", "Ordibehesht", "Khordad", "Tir", "Mordad", "Shahrivar", "Mehr", "Aban", "Azar", "Dey", "Bahman", "Esfand"],
      ["فروَرْدين", "أرديبهشت", "خُرداد", "تير", "مُرداد", "شهريور", "مهر", "آبان", "آذر", "دي", "بهمن", "إسفند"],
      ["法尔瓦丁", "奥尔迪贝赫什特", "霍尔达德", "提尔", "莫尔达德", "沙赫里瓦尔", "梅赫尔", "阿班", "阿扎尔", "戴伊", "巴赫曼", "埃斯凡德"]
    ],
    gregorian: [
      ["ژانویه", "فوریه", "مارس", "آوریل", "مه", "ژوئن", "ژوئیه", "اوت", "سپتامبر", "اکتبر", "نوامبر", "دسامبر"],
      ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      ["يناير", "فبراير", "مارس", "إبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"],
      ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"]
    ],
    hijri: [
      ["محرم", "صفر", "ربیع‌الاول", "ربیع‌الثانی", "جمادی‌الاول", "جمادی‌الثانی", "رجب", "شعبان", "رمضان", "شوال", "ذی‌القعده", "ذی‌الحجه"],
      ["Muharram", "Safar", "Rabi al-Awwal", "Rabi al-Thani", "Jumada al-Ula", "Jumada al-Akhirah", "Rajab", "Sha'ban", "Ramadan", "Shawwal", "Dhu al-Qi'dah", "Dhu al-Hijjah"],
      ["محرم", "صفر", "ربيع الأول", "ربيع الآخر", "جمادى الأولى", "جمادى الآخرة", "رجب", "شعبان", "رمضان", "شوال", "ذو القعدة", "ذو الحجة"],
      ["穆哈兰姆月", "萨法尔月", "赖比尔·敖外鲁月", "赖比尔·阿色尼月", "主马达·敖外鲁月", "主马达·阿色尼月", "莱哲卜月", "舍尔邦月", "赖买丹月", "闪瓦鲁月", "都尔喀尔德月", "都尔黑哲月"]
    ]
  };

  /* ================= Pure-JS calendar math (no dependencies) ================= */

  // Jalaali-js algorithm (Borkowski) — verified against known anchor dates & roundtrips.
  var BREAKS = [-61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097, 2192, 2262, 2324, 2394, 2456, 3178];
  function div(a, b) { return Math.trunc(a / b); }
  function mod(a, b) { return a - div(a, b) * b; }

  function jalCal(jy) {
    var bl = BREAKS.length, gy = jy + 621, leapJ = -14, jp = BREAKS[0];
    var jm, jump, n, i;
    if (jy < jp || jy >= BREAKS[bl - 1]) throw new Error("Invalid Jalaali year " + jy);
    for (i = 1; i < bl; i += 1) {
      jm = BREAKS[i];
      jump = jm - jp;
      if (jy < jm) break;
      leapJ = leapJ + div(jump, 33) * 8 + div(mod(jump, 33), 4);
      jp = jm;
    }
    n = jy - jp;
    leapJ = leapJ + div(n, 33) * 8 + div(mod(n, 33) + 3, 4);
    if (mod(jump, 33) === 4 && jump - n === 4) leapJ += 1;
    var leapG = div(gy, 4) - div((div(gy, 100) + 1) * 3, 4) - 150;
    var march = 20 + leapJ - leapG;
    if (jump - n < 6) n = n - jump + div(jump + 4, 33) * 33;
    var leap = mod(mod(n + 1, 33) - 1, 4);
    if (leap === -1) leap = 4;
    return { leap: leap, gy: gy, march: march };
  }
  function g2d(gy, gm, gd) {
    var d = div((gy + div(gm - 8, 6) + 100100) * 1461, 4) + div(153 * mod(gm + 9, 12) + 2, 5) + gd - 34840408;
    d = d - div(div(gy + 100100 + div(gm - 8, 6), 100) * 3, 4) + 752;
    return d;
  }
  function d2g(jdn) {
    var j = 4 * jdn + 139361631;
    j = j + div(div(4 * jdn + 183187720, 146097) * 3, 4) * 4 - 3908;
    var i = div(mod(j, 1461), 4) * 5 + 308;
    var gd = div(mod(i, 153), 5) + 1;
    var gm = mod(div(i, 153), 12) + 1;
    var gy = div(j, 1461) - 100100 + div(8 - gm, 6);
    return { y: gy, m: gm, d: gd };
  }
  function j2d(jy, jm, jd) {
    var r = jalCal(jy);
    return g2d(r.gy, 3, r.march) + (jm - 1) * 31 - div(jm, 7) * (jm - 7) + jd - 1;
  }
  function d2j(jdn) {
    var gy = d2g(jdn).y, jy = gy - 621, r = jalCal(jy);
    var jdn1f = g2d(gy, 3, r.march), k = jdn - jdn1f;
    if (k >= 0) {
      if (k <= 185) return { y: jy, m: 1 + div(k, 31), d: mod(k, 31) + 1 };
      k -= 186;
    } else {
      jy -= 1;
      k += 179;
      if (r.leap === 1) k += 1;
    }
    return { y: jy, m: 7 + div(k, 30), d: mod(k, 30) + 1 };
  }
  function isLeapJalali(jy) { return jalCal(jy).leap === 0; }
  function jalaliMonthLength(jy, jm) {
    if (jm <= 6) return 31;
    if (jm <= 11) return 30;
    return isLeapJalali(jy) ? 30 : 29;
  }

  // Tabular Islamic calendar (Kuwaiti algorithm) — arithmetic, may differ ±1 day from sighting.
  function jdToHijri(jd) {
    var l = jd - 1948440 + 10632;
    var n = Math.floor((l - 1) / 10631);
    l = l - 10631 * n + 354;
    var j = Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) + Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
    l = l - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
    var m = Math.floor((24 * l) / 709);
    var d = l - Math.floor((709 * m) / 24);
    var y = 30 * n + j - 30;
    return { y: y, m: m, d: d };
  }
  function hijriToJd(y, m, d) {
    return d - 1 + Math.ceil(29.5 * (m - 1)) + (y - 1) * 354 + Math.floor((3 + 11 * y) / 30) + 1948440;
  }
  function hijriMonthLength(y, m) {
    var ny = y, nm = m + 1;
    if (nm > 12) { nm = 1; ny = y + 1; }
    return hijriToJd(ny, nm, 1) - hijriToJd(y, m, 1);
  }

  /* ================= Unified calendar API ================= */
  var state = {
    todayJDN: 0,
    tab: "calendar",
    primary: "jalali",
    viewY: 1405,
    viewM: 10,
    selectedJDN: 0,
    convJDN: 0,
    hijriOffset: 0,
    diffCal: "jalali",
    diffFrom: 0,
    diffTo: 0,
    ageCal: "jalali",
    ageBirthJDN: 0,
    ageAsOfJDN: 0
  };

  function toJDN(cal, y, m, d) {
    if (cal === "gregorian") return g2d(y, m, d);
    if (cal === "jalali") return j2d(y, m, d);
    return hijriToJd(y, m, d) - state.hijriOffset;
  }
  function fromJDN(cal, jdn) {
    if (cal === "gregorian") return d2g(jdn);
    if (cal === "jalali") return d2j(jdn);
    return jdToHijri(jdn + state.hijriOffset);
  }
  function monthLength(cal, y, m) {
    if (cal === "jalali") return jalaliMonthLength(y, m);
    if (cal === "gregorian") {
      var ny = y, nm = m + 1;
      if (nm > 12) { nm = 1; ny = y + 1; }
      return g2d(ny, nm, 1) - g2d(y, m, 1);
    }
    return hijriMonthLength(y, m);
  }
  function monthName(cal, m) { return MONTHS[cal][MA.getLangIdx()][m - 1]; }
  function calLabel(cal) { return t(cal === "jalali" ? "calJalali" : cal === "gregorian" ? "calGregorian" : "calHijri"); }

  function fmtInt(n) { return MA.fmtNum(n, 0); }
  function fmt2(n) { return MA.localizeDigits(String(n)); }

  var LOCALES = { fa: "fa-IR", en: "en-US", ar: "ar-EG", zh: "zh-CN" };
  var WEEK_FALLBACK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  function weekdayName(jdn, style) {
    try {
      var g = d2g(jdn);
      var dt = new Date(Date.UTC(g.y, g.m - 1, g.d));
      return new Intl.DateTimeFormat(LOCALES[MA.getLang()] || "en-US", { weekday: style || "long", timeZone: "UTC" }).format(dt);
    } catch (e) {
      return WEEK_FALLBACK[((jdn % 7) + 7) % 7];
    }
  }
  function weekdayShortByIndex(idx) { // idx: 0=Mon .. 6=Sun
    return weekdayName(g2d(2024, 1, 1) + idx, "short");
  }

  function formatFull(cal, jdn) {
    var ymd = fromJDN(cal, jdn);
    return t("dateFull", {
      w: weekdayName(jdn, "long"),
      d: fmt2(ymd.d),
      m: monthName(cal, ymd.m),
      y: fmt2(ymd.y)
    });
  }
  function formatNumDate(cal, jdn) {
    var ymd = fromJDN(cal, jdn);
    return fmt2(ymd.y) + "/" + fmt2(ymd.m) + "/" + fmt2(ymd.d);
  }
  function relText(jdn) {
    var delta = jdn - state.todayJDN;
    if (delta === 0) return t("todayRel");
    if (delta > 0) return t("daysLeft", { n: fmtInt(delta) });
    return t("daysAgo", { n: fmtInt(-delta) });
  }
  function relBadgeClass(jdn) {
    var delta = jdn - state.todayJDN;
    if (delta === 0) return "badge green";
    return delta > 0 ? "badge blue" : "badge muted";
  }

  function diffInCal(cal, a, b) {
    // a, b: {y,m,d} with a <= b
    var y = b.y - a.y, m = b.m - a.m, d = b.d - a.d;
    if (d < 0) {
      m -= 1;
      var py = b.y, pm = b.m - 1;
      if (pm < 1) { pm = 12; py -= 1; }
      d += monthLength(cal, py, pm);
    }
    if (m < 0) { m += 12; y -= 1; }
    return { y: y, m: m, d: d };
  }

  /* ================= Picker component ================= */
  var YEAR_RANGES = { jalali: [1300, 1500], gregorian: [1921, 2121], hijri: [1300, 1550] };

  function addOpt(sel, value, label) {
    var o = document.createElement("option");
    o.value = value;
    o.textContent = label;
    sel.appendChild(o);
  }

  function makePicker(host, cal, jdn, onChange) {
    if (!host) return;
    host.textContent = "";
    host.className = "picker";
    var ymd = fromJDN(cal, jdn);
    var range = YEAR_RANGES[cal];
    var ySel = document.createElement("select");
    ySel.className = "input py";
    ySel.setAttribute("aria-label", "year");
    for (var y = range[0]; y <= range[1]; y++) addOpt(ySel, String(y), fmt2(y));
    var mSel = document.createElement("select");
    mSel.className = "input pm";
    mSel.setAttribute("aria-label", "month");
    for (var m = 1; m <= 12; m++) addOpt(mSel, String(m), monthName(cal, m));
    var dSel = document.createElement("select");
    dSel.className = "input pd";
    dSel.setAttribute("aria-label", "day");

    ySel.value = String(ymd.y);
    mSel.value = String(ymd.m);

    function fillDays(selDay) {
      var yy = parseInt(ySel.value, 10), mm = parseInt(mSel.value, 10);
      var ml = monthLength(cal, yy, mm);
      var cur = selDay != null ? Math.min(selDay, ml) : Math.min(parseInt(dSel.value, 10) || 1, ml);
      dSel.textContent = "";
      for (var d = 1; d <= ml; d++) addOpt(dSel, String(d), fmt2(d));
      dSel.value = String(cur);
    }
    fillDays(ymd.d);

    function fire() { onChange(toJDN(cal, parseInt(ySel.value, 10), parseInt(mSel.value, 10), parseInt(dSel.value, 10))); }
    ySel.addEventListener("change", function () { fillDays(); fire(); });
    mSel.addEventListener("change", function () { fillDays(); fire(); });
    dSel.addEventListener("change", fire);
    host.appendChild(ySel);
    host.appendChild(mSel);
    host.appendChild(dSel);
  }

  function weekStartIndex() {
    var lang = MA.getLang();
    if (lang === "fa" || lang === "ar") return 5; // Saturday
    if (lang === "zh") return 0; // Monday
    return 6; // Sunday
  }

  /* ================= Render: calendar tab ================= */
  function renderCalendar() {
    var primary = state.primary;

    // Hero (today)
    document.getElementById("heroJalali").textContent = formatFull("jalali", state.todayJDN);
    document.getElementById("heroGreg").textContent = formatFull("gregorian", state.todayJDN);
    document.getElementById("heroHijri").textContent = formatFull("hijri", state.todayJDN);

    // Primary chips
    document.querySelectorAll("#primaryChips [data-cal]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-cal") === primary));
    });

    // Title
    document.getElementById("calTitle").textContent = t("monthTitle", { m: monthName(primary, state.viewM), y: fmt2(state.viewY) });

    // Weekday header
    var wdBox = document.getElementById("calWeekdays");
    wdBox.textContent = "";
    var ws = weekStartIndex();
    var lang = MA.getLang();
    var weekend = (lang === "fa" || lang === "ar") ? [4] : [5, 6]; // Friday vs Sat/Sun
    for (var i = 0; i < 7; i++) {
      var idx = (ws + i) % 7;
      var sp = document.createElement("span");
      sp.className = "cal-wd" + (weekend.indexOf(idx) >= 0 ? " weekend" : "");
      sp.textContent = weekdayShortByIndex(idx);
      wdBox.appendChild(sp);
    }

    // Grid
    var grid = document.getElementById("calGrid");
    grid.textContent = "";
    var firstJDN;
    try { firstJDN = toJDN(primary, state.viewY, state.viewM, 1); }
    catch (e) { firstJDN = state.todayJDN; }
    var wdFirst = ((firstJDN % 7) + 7) % 7;
    var lead = (wdFirst - ws + 7) % 7;
    var dim = monthLength(primary, state.viewY, state.viewM);
    var total = Math.ceil((lead + dim) / 7) * 7;

    for (var c = 0; c < total; c++) {
      if (c < lead || c >= lead + dim) {
        var blank = document.createElement("div");
        blank.className = "cal-empty";
        grid.appendChild(blank);
        continue;
      }
      (function (dayNum, jdn) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cal-day";
        btn.setAttribute("data-jdn", String(jdn));
        if (jdn === state.todayJDN) btn.className += " today";
        if (jdn === state.selectedJDN) btn.className += " sel";
        if (((jdn % 7) + 7) % 7 === 4) btn.className += " friday";
        btn.setAttribute("aria-label", formatFull(primary, jdn));
        var num = document.createElement("span");
        num.className = "d-num";
        num.textContent = fmt2(dayNum);
        var sub = document.createElement("span");
        sub.className = "d-sub";
        if (primary === "jalali") {
          var g = fromJDN("gregorian", jdn);
          sub.textContent = fmt2(g.m) + "/" + fmt2(g.d);
        } else {
          var j = fromJDN("jalali", jdn);
          sub.textContent = fmt2(j.m) + "/" + fmt2(j.d);
        }
        btn.appendChild(num);
        btn.appendChild(sub);
        btn.addEventListener("click", function () {
          state.selectedJDN = jdn;
          renderCalendar();
        });
        grid.appendChild(btn);
      })(c - lead + 1, toJDNSafe(primary, state.viewY, state.viewM, c - lead + 1));
    }

    // Detail card
    var sel = state.selectedJDN;
    document.getElementById("detailJ").textContent = formatFull("jalali", sel);
    document.getElementById("detailG").textContent = formatFull("gregorian", sel);
    document.getElementById("detailH").textContent = formatFull("hijri", sel);
    var rel = document.getElementById("detailRel");
    rel.className = relBadgeClass(sel);
    rel.textContent = relText(sel);

    // Hijri offset value
    document.getElementById("hijriVal").textContent = (state.hijriOffset > 0 ? "+" : state.hijriOffset < 0 ? "−" : "") + fmt2(Math.abs(state.hijriOffset));
  }

  function toJDNSafe(cal, y, m, d) {
    try { return toJDN(cal, y, m, d); } catch (e) { return state.todayJDN; }
  }

  /* ================= Render: convert tab ================= */
  function renderConvert() {
    var jdn = state.convJDN;
    makePicker(document.getElementById("convPickJ"), "jalali", jdn, function (v) { state.convJDN = v; renderConvert(); });
    makePicker(document.getElementById("convPickG"), "gregorian", jdn, function (v) { state.convJDN = v; renderConvert(); });
    makePicker(document.getElementById("convPickH"), "hijri", jdn, function (v) { state.convJDN = v; renderConvert(); });
    document.getElementById("convWeekday").textContent = weekdayName(jdn, "long");
    document.getElementById("convRel").textContent = relText(jdn);
  }

  /* ================= Render: tools tab ================= */
  function renderTools() {
    // --- difference ---
    document.querySelectorAll("#diffCalSeg [data-cal]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-cal") === state.diffCal));
    });
    makePicker(document.getElementById("diffPickFrom"), state.diffCal, state.diffFrom, function (v) { state.diffFrom = v; renderTools(); });
    makePicker(document.getElementById("diffPickTo"), state.diffCal, state.diffTo, function (v) { state.diffTo = v; renderTools(); });

    var a = Math.min(state.diffFrom, state.diffTo);
    var b = Math.max(state.diffFrom, state.diffTo);
    var days = b - a;
    document.getElementById("diffDays").textContent = t("dayCount", { n: fmtInt(days) });
    if (days === 0) {
      document.getElementById("diffBreak").textContent = t("diffSame");
      document.getElementById("diffExtra").textContent = "";
    } else {
      var ya = fromJDN(state.diffCal, a), yb = fromJDN(state.diffCal, b);
      var bd = diffInCal(state.diffCal, ya, yb);
      document.getElementById("diffBreak").textContent = t("diffBreak", { y: fmtInt(bd.y), m: fmtInt(bd.m), d: fmtInt(bd.d) });
      document.getElementById("diffExtra").textContent = t("diffExtra", {
        w: fmtInt(Math.floor(days / 7)), d: fmtInt(days % 7), h: fmtInt(days * 24)
      });
    }

    // --- age ---
    document.querySelectorAll("#ageCalSeg [data-cal]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-cal") === state.ageCal));
    });
    makePicker(document.getElementById("agePickBirth"), state.ageCal, state.ageBirthJDN, function (v) { state.ageBirthJDN = v; renderTools(); });
    makePicker(document.getElementById("agePickAsOf"), state.ageCal, state.ageAsOfJDN, function (v) { state.ageAsOfJDN = v; renderTools(); });

    var birth = state.ageBirthJDN, asOf = state.ageAsOfJDN;
    if (birth > asOf) {
      document.getElementById("ageBig").textContent = t("ageTooEarly");
      document.getElementById("ageBreak").textContent = "";
      document.getElementById("ageDays").textContent = "—";
      document.getElementById("ageHours").textContent = "—";
      document.getElementById("ageNext").textContent = "";
      return;
    }
    var bY = fromJDN(state.ageCal, birth), aY = fromJDN(state.ageCal, asOf);
    var ad = diffInCal(state.ageCal, bY, aY);
    document.getElementById("ageBig").textContent = t("ageFmt", { y: fmtInt(ad.y), m: fmtInt(ad.m), d: fmtInt(ad.d) });
    var totalDays = asOf - birth;
    document.getElementById("ageBreak").textContent = t("ageTotalLine", { d: fmtInt(totalDays) });
    document.getElementById("ageDays").textContent = fmtInt(totalDays);
    document.getElementById("ageHours").textContent = fmtInt(totalDays * 24);
    var cand = nextBirthdayJDN(state.ageCal, bY, aY);
    var nDays = cand - asOf;
    document.getElementById("ageNext").textContent = nDays === 0 ? t("birthdayToday") : t("nextBirthday", { date: formatFull(state.ageCal, cand), n: fmtInt(nDays) });
  }

  function nextBirthdayJDN(cal, birthYMD, asOfYMD) {
    function make(yy) {
      var ml = monthLength(cal, yy, birthYMD.m);
      return toJDN(cal, yy, birthYMD.m, Math.min(birthYMD.d, ml));
    }
    var cand = make(asOfYMD.y);
    if (cand < state.ageAsOfJDN) cand = make(asOfYMD.y + 1);
    return cand;
  }

  function renderAll() {
    renderCalendar();
    renderConvert();
    renderTools();
  }

  /* ================= Tabs & events ================= */
  function setTab(tab) {
    state.tab = tab;
    document.querySelectorAll("#mainTabs [data-tab]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-tab") === tab));
    });
    document.getElementById("panelCalendar").hidden = tab !== "calendar";
    document.getElementById("panelConvert").hidden = tab !== "convert";
    document.getElementById("panelTools").hidden = tab !== "tools";
  }

  function shiftMonth(delta) {
    var idx = state.viewY * 12 + (state.viewM - 1) + delta;
    var ny = Math.floor(idx / 12);
    var nm = idx - ny * 12 + 1;
    var range = YEAR_RANGES[state.primary];
    if (ny < range[0] || ny > range[1]) return;
    state.viewY = ny;
    state.viewM = nm;
    renderCalendar();
  }

  function resetToToday() {
    state.selectedJDN = state.todayJDN;
    var ymd = fromJDN(state.primary, state.todayJDN);
    state.viewY = ymd.y;
    state.viewM = ymd.m;
    renderCalendar();
  }

  function setPrimary(cal) {
    state.primary = cal;
    var ymd = fromJDN(cal, state.selectedJDN);
    state.viewY = ymd.y;
    state.viewM = ymd.m;
    try { localStorage.setItem("tcal:primary", cal); } catch (e) {}
    renderCalendar();
  }

  function setHijriOffset(delta) {
    var v = state.hijriOffset + delta;
    if (v < -2) v = -2;
    if (v > 2) v = 2;
    state.hijriOffset = v;
    try { localStorage.setItem("tcal:hijriOffset", String(v)); } catch (e) {}
    renderAll();
  }

  function init() {
    var now = new Date();
    state.todayJDN = g2d(now.getFullYear(), now.getMonth() + 1, now.getDate());
    state.selectedJDN = state.todayJDN;
    state.convJDN = state.todayJDN;
    state.diffFrom = state.todayJDN;
    state.diffTo = state.todayJDN;
    state.ageAsOfJDN = state.todayJDN;
    try {
      var p = localStorage.getItem("tcal:primary");
      if (p === "jalali" || p === "gregorian" || p === "hijri") state.primary = p;
      var ho = parseInt(localStorage.getItem("tcal:hijriOffset"), 10);
      if (ho >= -2 && ho <= 2) state.hijriOffset = ho;
    } catch (e) {}
    // default birth: 30 years before today in the primary calendar
    var tY = fromJDN(state.primary, state.todayJDN);
    state.ageCal = state.primary;
    var by = tY.y - 30;
    var bd = Math.min(tY.d, monthLength(state.primary, by, tY.m));
    state.ageBirthJDN = toJDN(state.primary, by, tY.m, bd);
    state.diffCal = state.primary;

    var vy = fromJDN(state.primary, state.todayJDN);
    state.viewY = vy.y;
    state.viewM = vy.m;

    document.querySelectorAll("#mainTabs [data-tab]").forEach(function (b) {
      b.addEventListener("click", function () { setTab(b.getAttribute("data-tab")); });
    });
    document.querySelectorAll("#primaryChips [data-cal]").forEach(function (b) {
      b.addEventListener("click", function () { setPrimary(b.getAttribute("data-cal")); });
    });
    document.getElementById("prevBtn").addEventListener("click", function () { shiftMonth(-1); });
    document.getElementById("nextBtn").addEventListener("click", function () { shiftMonth(1); });
    document.getElementById("todayBtn").addEventListener("click", resetToToday);
    document.getElementById("hijriMinus").addEventListener("click", function () { setHijriOffset(-1); });
    document.getElementById("hijriPlus").addEventListener("click", function () { setHijriOffset(1); });
    document.getElementById("copyDatesBtn").addEventListener("click", function () {
      var sel = state.selectedJDN;
      var txt = calLabel("jalali") + ": " + formatFull("jalali", sel) + "\n" +
        calLabel("gregorian") + ": " + formatFull("gregorian", sel) + "\n" +
        calLabel("hijri") + ": " + formatFull("hijri", sel);
      MA.copyText(txt).then(function (ok) { if (ok) MA.toast(t("copied")); });
    });

    document.getElementById("convTodayBtn").addEventListener("click", function () {
      state.convJDN = state.todayJDN;
      renderConvert();
    });

    document.querySelectorAll("#diffCalSeg [data-cal]").forEach(function (b) {
      b.addEventListener("click", function () { state.diffCal = b.getAttribute("data-cal"); renderTools(); });
    });
    document.getElementById("diffSwapBtn").addEventListener("click", function () {
      var tmp = state.diffFrom;
      state.diffFrom = state.diffTo;
      state.diffTo = tmp;
      renderTools();
    });
    document.querySelectorAll("#ageCalSeg [data-cal]").forEach(function (b) {
      b.addEventListener("click", function () { state.ageCal = b.getAttribute("data-cal"); renderTools(); });
    });

    MA.initTheme();
    MA.initLang(function () { renderAll(); });
    setTab(state.tab);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

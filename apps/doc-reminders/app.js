(function () {
  "use strict";

  var I18N_DICT = {
    appTitle: ["یادآور مدارک و گارانتی", "Document & Warranty Reminders", "مذكّر المستندات والضمان", "证件与保修到期提醒"],
    appSub: ["انقضای مدارک، بیمه، گارانتی و اشتراک‌ها — آفلاین", "Expiry dates for documents, insurance, warranties & subscriptions — offline", "تواريخ انتهاء المستندات والتأمين والضمان والاشتراكات — دون إنترنت", "证件、保险、保修与订阅到期提醒 — 离线可用"],
    madeBy: ["توسعه داده شده توسط مهدی عسکری · @m38d1", "Developed by Mehdi Askari · @m38d1", "تم التطوير بواسطة مهدي عسكري · @m38d1", "由 Mehdi Askari 开发 · @m38d1"],

    addBtn: ["افزودن مدرک", "Add document", "إضافة مستند", "添加证件"],
    heroTitle: ["نزدیک‌ترین انقضا", "Next expiry", "أقرب انتهاء", "最近到期"],
    heroEmpty: ["هنوز مدرکی اضافه نکردی", "No documents yet", "لم تضف مستندات بعد", "还没有添加证件"],
    heroAllExpired: ["همهٔ مدارک منقضی شده‌اند", "All documents have expired", "جميع المستندات منتهية", "所有证件都已过期"],
    heroDaysLeft: ["{n} روز مانده", "{n} days left", "باقٍ {n} يومًا", "还剩 {n} 天"],
    heroExpiredSub: ["{n} مدرک منقضی‌شده داری", "You have {n} expired documents", "لديك {n} مستندًا منتهيًا", "你有 {n} 个已过期证件"],
    statActive: ["فعال", "Active", "نشط", "有效"],
    statSoon: ["نزدیک انقضا", "Expiring soon", "قريب الانتهاء", "即将到期"],
    statExpired: ["منقضی", "Expired", "منتهي", "已过期"],

    searchPh: ["جست‌وجو در عنوان یا یادداشت…", "Search title or notes…", "ابحث في العنوان أو الملاحظات…", "搜索标题或备注…"],
    searchAria: ["جست‌وجو", "Search", "بحث", "搜索"],
    catAll: ["همه", "All", "الكل", "全部"],
    catPassport: ["گذرنامه", "Passport", "جواز السفر", "护照"],
    catIdcard: ["کارت ملی / شناسنامه", "ID card", "الهوية / شهادة الميلاد", "身份证"],
    catInsurance: ["بیمه‌نامه", "Insurance", "التأمين", "保险"],
    catCar: ["کارت خودرو", "Car registration", "رخصة السيارة", "车辆登记证"],
    catWarranty: ["گارانتی", "Warranty", "الضمان", "保修"],
    catSubscription: ["اشتراک", "Subscription", "الاشتراك", "订阅"],
    catCustom: ["سایر", "Other", "أخرى", "其他"],
    statusAll: ["همه", "All", "الكل", "全部"],
    statusActive: ["فعال", "Active", "نشط", "有效"],
    statusSoon: ["نزدیک انقضا", "Expiring soon", "قريب الانتهاء", "即将到期"],
    statusExpired: ["منقضی", "Expired", "منتهي", "已过期"],
    sortLabel: ["مرتب‌سازی", "Sort", "الترتيب", "排序"],
    sortExpiry: ["نزدیک‌ترین انقضا", "Nearest expiry", "الأقرب انتهاءً", "最近到期"],
    sortNewest: ["جدیدترین", "Newest", "الأحدث", "最新添加"],
    sortTitle: ["عنوان (الفبا)", "Title (A–Z)", "العنوان (أبجدي)", "标题（字母）"],
    copySummary: ["کپی خلاصه", "Copy summary", "نسخ الملخص", "复制摘要"],
    exportBtn: ["خروجی JSON", "Export JSON", "تصدير JSON", "导出 JSON"],
    importBtn: ["ورود از JSON", "Import JSON", "استيراد JSON", "导入 JSON"],
    copied: ["کپی شد", "Copied", "تم النسخ", "已复制"],

    expiresLabel: ["انقضا", "Expires", "الانتهاء", "到期"],
    issuedLabel: ["صدور", "Issued", "الإصدار", "签发"],
    daysLeftBadge: ["{n} روز مانده", "{n} days left", "باقٍ {n} يومًا", "还剩 {n} 天"],
    dayShort: ["روز", "days", "يومًا", "天"],
    expiresToday: ["امروز منقضی می‌شود", "Expires today", "ينتهي اليوم", "今天到期"],
    expiredAgo: ["{n} روز پیش منقضی شد", "Expired {n} days ago", "انتهى قبل {n} يومًا", "已过期 {n} 天"],
    editAria: ["ویرایش", "Edit", "تعديل", "编辑"],

    listEmpty: ["مدرکی با این فیلترها پیدا نشد.", "No documents match these filters.", "لا مستندات تطابق هذه الفلاتر.", "没有符合筛选条件的证件。"],
    listEmptyAll: ["هنوز مدرکی نداری؛ اولین مدرک را اضافه کن.", "No documents yet — add your first one.", "لم تضف مستندات بعد — أضف الأول الآن.", "还没有证件，添加第一个吧。"],
    addFirst: ["افزودن اولین مدرک", "Add first document", "إضافة أول مستند", "添加第一个证件"],

    formAdd: ["افزودن مدرک", "Add document", "إضافة مستند", "添加证件"],
    formEdit: ["ویرایش مدرک", "Edit document", "تعديل المستند", "编辑证件"],
    fTitle: ["عنوان", "Title", "العنوان", "标题"],
    fTitlePh: ["مثلاً گذرنامه", "e.g. Passport", "مثلًا جواز السفر", "例如：护照"],
    fCategory: ["دسته‌بندی", "Category", "الفئة", "分类"],
    fIssue: ["تاریخ صدور (اختیاری)", "Issue date (optional)", "تاريخ الإصدار (اختياري)", "签发日期（可选）"],
    fExpiry: ["تاریخ انقضا", "Expiry date", "تاريخ الانتهاء", "到期日期"],
    fLead: ["یادآوری چند روز قبل", "Remind me (days before)", "التذكير قبل (أيام)", "提前提醒天数"],
    fNotes: ["یادداشت", "Notes", "ملاحظات", "备注"],
    fNotesPh: ["شماره، محل نگهداری، جزئیات…", "Number, where it's kept, details…", "الرقم، مكان الحفظ، التفاصيل…", "编号、存放位置、详情…"],
    shamsiEq: ["معادل شمسی: {d}", "Jalali equivalent: {d}", "المقابل الشمسي: {d}", "波斯历对应：{d}"],
    save: ["ذخیره", "Save", "حفظ", "保存"],
    cancel: ["انصراف", "Cancel", "إلغاء", "取消"],
    delete: ["حذف", "Delete", "حذف", "删除"],
    errTitle: ["عنوان را وارد کن", "Enter a title", "أدخل العنوان", "请输入标题"],
    errExpiry: ["تاریخ انقضا را وارد کن", "Enter an expiry date", "أدخل تاريخ الانتهاء", "请输入到期日期"],
    errDate: ["تاریخ معتبر نیست", "Invalid date", "تاريخ غير صالح", "日期无效"],
    saved: ["ذخیره شد", "Saved", "تم الحفظ", "已保存"],
    deleted: ["حذف شد", "Deleted", "تم الحذف", "已删除"],

    confirmDelTitle: ["این مدرک حذف شود؟", "Delete this document?", "حذف هذا المستند؟", "删除这个证件？"],
    confirmDelBody: ["«{t}» برای همیشه حذف می‌شود.", "“{t}” will be removed for good.", "سيُحذف «{t}» نهائيًا.", "“{t}” 将被永久删除。"],
    confirmDelYes: ["حذف شود", "Delete", "حذف", "删除"],
    confirmCancel: ["انصراف", "Cancel", "إلغاء", "取消"],
    importTitle: ["ورود از فایل پشتیبان", "Import backup", "استيراد نسخة احتياطية", "导入备份"],
    importBody: ["{n} مدرک پیدا شد. به لیست فعلی اضافه شود؟", "{n} documents found. Add them to your current list?", "وُجد {n} مستندًا. هل تُضاف إلى القائمة الحالية؟", "发现 {n} 个证件，添加到当前列表吗？"],
    importYes: ["افزودن", "Add", "إضافة", "添加"],
    importInvalid: ["فایل پشتیبان معتبر نیست", "Invalid backup file", "ملف النسخة الاحتياطية غير صالح", "备份文件无效"],
    imported: ["{n} مدرک اضافه شد", "{n} documents added", "أُضيف {n} مستندًا", "已添加 {n} 个证件"],
    exported: ["فایل پشتیبان ذخیره شد", "Backup file saved", "تم حفظ ملف النسخة الاحتياطية", "备份文件已保存"],
    summaryHeader: ["خلاصهٔ مدارک ({n})", "Documents summary ({n})", "ملخص المستندات ({n})", "证件摘要（{n}）"],
    summaryLine: ["• {t} — {d} — {s}", "• {t} — {d} — {s}", "• {t} — {d} — {s}", "• {t} — {d} — {s}"],
    noDocsSummary: ["مدرکی برای خلاصه کردن نیست", "No documents to summarize", "لا مستندات لتلخيصها", "没有可汇总的证件"]
  };
  window.I18N_DICT = I18N_DICT;

  var MA = window.MA;
  var t = window.t;
  var STORE_KEY = "docrem:items";

  var CATS = [
    { id: "passport", key: "catPassport", emoji: "🛂" },
    { id: "idcard", key: "catIdcard", emoji: "🪪" },
    { id: "insurance", key: "catInsurance", emoji: "🛡️" },
    { id: "car", key: "catCar", emoji: "🚗" },
    { id: "warranty", key: "catWarranty", emoji: "🧾" },
    { id: "subscription", key: "catSubscription", emoji: "🔄" },
    { id: "custom", key: "catCustom", emoji: "📌" }
  ];
  var STATUSES = ["all", "active", "soon", "expired"];

  function catById(id) { for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i]; return null; }

  /* ---------- Compact Gregorian → Jalali (same verified algorithm as triple-calendar) ---------- */
  var BREAKS = [-61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097, 2192, 2262, 2324, 2394, 2456, 3178];
  function div(a, b) { return Math.trunc(a / b); }
  function mod(a, b) { return a - div(a, b) * b; }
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
  function jalCal(jy) {
    var bl = BREAKS.length, gy = jy + 621, leapJ = -14, jp = BREAKS[0];
    var jm, jump, n, i;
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

  /* ---------- Date helpers (ISO "YYYY-MM-DD", local) ---------- */
  function isoToYMD(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ""));
    if (!m) return null;
    var y = +m[1], mo = +m[2], d = +m[3];
    if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
    var dt = new Date(Date.UTC(y, mo - 1, d));
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
    return { y: y, m: mo, d: d };
  }
  function ymdToISO(y, m, d) { return y + "-" + MA.pad2(m) + "-" + MA.pad2(d); }
  function nowLocalISO() {
    var n = new Date();
    return ymdToISO(n.getFullYear(), n.getMonth() + 1, n.getDate());
  }
  function isoToUTCms(iso) {
    var y = isoToYMD(iso);
    if (!y) return NaN;
    return Date.UTC(y.y, y.m - 1, y.d);
  }
  function daysBetweenISO(a, b) { return Math.round((isoToUTCms(b) - isoToUTCms(a)) / 86400000); }
  function daysFromToday(iso) { return daysBetweenISO(nowLocalISO(), iso); }
  function isoToJalaliStr(iso) {
    var y = isoToYMD(iso);
    if (!y) return "";
    var j = d2j(g2d(y.y, y.m, y.d));
    return MA.localizeDigits(j.y + "/" + MA.pad2(j.m) + "/" + MA.pad2(j.d));
  }
  function fmtInt(n) { return MA.fmtNum(n, 0); }

  function dateLabel(iso) {
    var lang = MA.getLang();
    var greg = MA.localizeDigits(String(iso).replace(/-/g, "/"));
    var jal = isoToJalaliStr(iso);
    if (lang === "fa" || lang === "ar") return jal + " · " + greg;
    return greg + " · " + jal;
  }

  /* ---------- State ---------- */
  var state = {
    items: [],
    search: "",
    cat: "all",
    status: "all",
    sort: "expiry",
    editingId: null,
    formCat: "passport",
    confirmCb: null
  };

  function uid() { return "d" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }

  function normalizeItem(raw) {
    if (!raw || typeof raw !== "object") return null;
    var title = String(raw.title || "").trim();
    var expiry = String(raw.expiryDate || "").trim();
    if (!title || !isoToYMD(expiry)) return null;
    var cat = catById(raw.category) ? raw.category : "custom";
    var issue = (typeof raw.issueDate === "string" && isoToYMD(raw.issueDate)) ? raw.issueDate : "";
    var lead = parseInt(raw.leadDays, 10);
    if (isNaN(lead) || lead < 0) lead = 30;
    if (lead > 365) lead = 365;
    return {
      id: (typeof raw.id === "string" && raw.id) ? raw.id : uid(),
      title: title.slice(0, 90),
      category: cat,
      issueDate: issue,
      expiryDate: expiry,
      leadDays: lead,
      notes: typeof raw.notes === "string" ? raw.notes.slice(0, 600) : "",
      createdAt: typeof raw.createdAt === "number" ? raw.createdAt : Date.now()
    };
  }

  function loadItems() {
    var raw = MA.storeGet(STORE_KEY, []);
    if (Object.prototype.toString.call(raw) !== "[object Array]") raw = [];
    state.items = [];
    raw.forEach(function (r) { var n = normalizeItem(r); if (n) state.items.push(n); });
  }
  function saveItems() { MA.storeSet(STORE_KEY, state.items); }

  function statusInfo(item) {
    var days = daysFromToday(item.expiryDate);
    var lead = typeof item.leadDays === "number" && item.leadDays >= 0 ? item.leadDays : 30;
    var st;
    if (days < 0) st = "expired";
    else if (days <= lead) st = "soon";
    else st = "active";
    return { days: days, status: st };
  }
  function badgeFor(info) {
    var d = info.days;
    if (info.status === "expired") return { cls: "badge red", text: t("expiredAgo", { n: fmtInt(-d) }) };
    if (d === 0) return { cls: "badge amber", text: t("expiresToday") };
    return { cls: info.status === "soon" ? "badge amber" : "badge green", text: t("daysLeftBadge", { n: fmtInt(d) }) };
  }

  /* ---------- Rendering ---------- */
  function setText(id, txt) {
    var el = document.getElementById(id);
    if (el) el.textContent = txt;
  }

  function renderHero() {
    var counts = { active: 0, soon: 0, expired: 0 };
    var infos = state.items.map(function (it) { return { it: it, info: statusInfo(it) }; });
    infos.forEach(function (x) { counts[x.info.status]++; });
    setText("statActive", fmtInt(counts.active));
    setText("statSoon", fmtInt(counts.soon));
    setText("statExpired", fmtInt(counts.expired));

    var big = document.getElementById("heroBig");
    var sub = document.getElementById("heroSub");
    if (!state.items.length) {
      big.textContent = t("heroEmpty");
      sub.textContent = "";
      return;
    }
    var upcoming = infos.filter(function (x) { return x.info.status !== "expired"; })
      .sort(function (a, b) { return a.info.days - b.info.days; });
    if (upcoming.length) {
      var n = upcoming[0];
      big.textContent = n.info.days === 0 ? t("expiresToday") : t("heroDaysLeft", { n: fmtInt(n.info.days) });
      sub.textContent = n.it.title + " · " + dateLabel(n.it.expiryDate);
    } else {
      big.textContent = t("heroAllExpired");
      sub.textContent = t("heroExpiredSub", { n: fmtInt(state.items.length) });
    }
  }

  function countsByCat() {
    var map = { all: state.items.length };
    state.items.forEach(function (it) { map[it.category] = (map[it.category] || 0) + 1; });
    return map;
  }
  function countsByStatus() {
    var map = { all: state.items.length, active: 0, soon: 0, expired: 0 };
    state.items.forEach(function (it) { map[statusInfo(it).status]++; });
    return map;
  }

  function renderChips() {
    var catBox = document.getElementById("catChips");
    catBox.textContent = "";
    var cCounts = countsByCat();
    var catDefs = [{ id: "all", key: "catAll" }].concat(CATS);
    catDefs.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.setAttribute("data-cat", c.id);
      b.setAttribute("aria-pressed", String(state.cat === c.id));
      var lab = document.createElement("span");
      lab.textContent = t(c.key);
      var cnt = document.createElement("span");
      cnt.className = "cnt";
      cnt.textContent = fmtInt(cCounts[c.id] || 0);
      b.appendChild(lab);
      b.appendChild(cnt);
      b.addEventListener("click", function () { state.cat = c.id; renderChips(); renderList(); });
      catBox.appendChild(b);
    });

    var stBox = document.getElementById("statusChips");
    stBox.textContent = "";
    var sCounts = countsByStatus();
    var stKeys = { all: "statusAll", active: "statusActive", soon: "statusSoon", expired: "statusExpired" };
    STATUSES.forEach(function (st) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.setAttribute("data-status", st);
      b.setAttribute("aria-pressed", String(state.status === st));
      var lab = document.createElement("span");
      lab.textContent = t(stKeys[st]);
      var cnt = document.createElement("span");
      cnt.className = "cnt";
      cnt.textContent = fmtInt(sCounts[st] || 0);
      b.appendChild(lab);
      b.appendChild(cnt);
      b.addEventListener("click", function () { state.status = st; renderChips(); renderList(); });
      stBox.appendChild(b);
    });
  }

  function filteredItems() {
    var q = state.search.trim().toLowerCase();
    var list = state.items.filter(function (it) {
      if (state.cat !== "all" && it.category !== state.cat) return false;
      if (state.status !== "all" && statusInfo(it).status !== state.status) return false;
      if (q) {
        var cat = catById(it.category);
        var hay = (it.title + " " + (it.notes || "") + " " + (cat ? t(cat.key) : "") + " " + it.expiryDate).toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    });
    list.sort(function (a, b) {
      if (state.sort === "newest") return (b.createdAt || 0) - (a.createdAt || 0);
      if (state.sort === "title") return String(a.title).localeCompare(String(b.title), MA.getLang());
      if (a.expiryDate < b.expiryDate) return -1;
      if (a.expiryDate > b.expiryDate) return 1;
      return 0;
    });
    return list;
  }

  function makeDocCard(item) {
    var info = statusInfo(item);
    var badge = badgeFor(info);
    var cat = catById(item.category) || CATS[CATS.length - 1];

    var card = document.createElement("button");
    card.type = "button";
    card.className = "doc-card";
    card.setAttribute("data-id", item.id);

    var main = document.createElement("div");
    main.className = "doc-main";

    var top = document.createElement("div");
    top.className = "doc-top";
    var emo = document.createElement("span");
    emo.className = "doc-emoji";
    emo.setAttribute("aria-hidden", "true");
    emo.textContent = cat.emoji;
    var title = document.createElement("h3");
    title.className = "doc-title";
    title.textContent = item.title;
    top.appendChild(emo);
    top.appendChild(title);
    main.appendChild(top);

    var meta = document.createElement("div");
    meta.className = "doc-meta";
    var r1 = document.createElement("div");
    r1.className = "dm-row";
    var k1 = document.createElement("span");
    k1.className = "dm-k";
    k1.textContent = t("expiresLabel") + ":";
    var v1 = document.createElement("span");
    v1.className = "dm-v";
    v1.textContent = dateLabel(item.expiryDate);
    r1.appendChild(k1);
    r1.appendChild(v1);
    meta.appendChild(r1);
    if (item.issueDate) {
      var r2 = document.createElement("div");
      r2.className = "dm-row";
      var k2 = document.createElement("span");
      k2.className = "dm-k";
      k2.textContent = t("issuedLabel") + ":";
      var v2 = document.createElement("span");
      v2.className = "dm-v";
      v2.textContent = dateLabel(item.issueDate);
      r2.appendChild(k2);
      r2.appendChild(v2);
      meta.appendChild(r2);
    }
    main.appendChild(meta);

    if (item.notes) {
      var notes = document.createElement("div");
      notes.className = "doc-notes";
      notes.textContent = item.notes;
      main.appendChild(notes);
    }

    if (item.issueDate && isoToYMD(item.issueDate)) {
      var total = daysBetweenISO(item.issueDate, item.expiryDate);
      if (total > 0) {
        var elapsed = daysBetweenISO(item.issueDate, nowLocalISO());
        var pct = Math.max(0, Math.min(100, Math.round(elapsed / total * 100)));
        var prog = document.createElement("div");
        prog.className = "doc-progress" + (info.status === "expired" ? " red" : info.status === "soon" ? " amber" : "");
        var bar = document.createElement("span");
        bar.style.width = pct + "%";
        prog.appendChild(bar);
        main.appendChild(prog);
      }
    }

    var side = document.createElement("div");
    side.className = "doc-side";
    var bdg = document.createElement("span");
    bdg.className = badge.cls;
    bdg.textContent = badge.text;
    var hint = document.createElement("span");
    hint.className = "doc-edit-hint";
    hint.innerHTML = '<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4z"/></svg>';
    var hintTxt = document.createElement("span");
    hintTxt.textContent = t("editAria");
    hint.appendChild(hintTxt);
    side.appendChild(bdg);
    side.appendChild(hint);

    card.appendChild(main);
    card.appendChild(side);
    card.addEventListener("click", function () { openSheet(item); });
    return card;
  }

  function renderList() {
    var box = document.getElementById("docList");
    box.textContent = "";
    var list = filteredItems();
    if (!list.length) {
      var em = document.createElement("div");
      em.className = "empty-block";
      if (!state.items.length) {
        var p = document.createElement("p");
        p.textContent = t("listEmptyAll");
        var add = document.createElement("button");
        add.type = "button";
        add.className = "btn key";
        add.id = "emptyAddBtn";
        add.textContent = t("addFirst");
        add.addEventListener("click", function () { openSheet(null); });
        em.appendChild(p);
        em.appendChild(add);
      } else {
        em.textContent = t("listEmpty");
      }
      box.appendChild(em);
      return;
    }
    list.forEach(function (it) { box.appendChild(makeDocCard(it)); });
  }

  function renderAll() {
    renderHero();
    renderChips();
    renderList();
  }

  /* ---------- Sheet: add / edit ---------- */
  function showFormErr(msg) {
    var el = document.getElementById("formErr");
    el.textContent = msg;
    el.hidden = false;
  }
  function hideFormErr() {
    var el = document.getElementById("formErr");
    el.hidden = true;
    el.textContent = "";
  }

  function renderFormCatGrid() {
    var box = document.getElementById("fCatGrid");
    box.textContent = "";
    CATS.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "cat-pick";
      b.setAttribute("data-fcat", c.id);
      b.setAttribute("aria-pressed", String(state.formCat === c.id));
      var e = document.createElement("span");
      e.className = "emoji";
      e.setAttribute("aria-hidden", "true");
      e.textContent = c.emoji;
      var l = document.createElement("span");
      l.textContent = t(c.key);
      b.appendChild(e);
      b.appendChild(l);
      b.addEventListener("click", function () { state.formCat = c.id; renderFormCatGrid(); });
      box.appendChild(b);
    });
  }

  function renderLeadChips() {
    var box = document.getElementById("fLeadChips");
    box.textContent = "";
    var cur = parseInt(MA.delocalizeDigits(document.getElementById("fLead").value || "0"), 10);
    [7, 15, 30, 60, 90].forEach(function (n) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.setAttribute("data-lead", String(n));
      b.setAttribute("aria-pressed", String(cur === n));
      b.textContent = fmtInt(n) + " " + t("dayShort");
      b.addEventListener("click", function () {
        document.getElementById("fLead").value = String(n);
        renderLeadChips();
      });
      box.appendChild(b);
    });
  }

  function updateShamsiHint() {
    var v = document.getElementById("fExpiry").value;
    var el = document.getElementById("fShamsiHint");
    if (v && isoToYMD(v)) el.textContent = t("shamsiEq", { d: isoToJalaliStr(v) });
    else el.textContent = "";
  }

  function openSheet(item) {
    state.editingId = item ? item.id : null;
    document.getElementById("sheetTitle").textContent = item ? t("formEdit") : t("formAdd");
    document.getElementById("fDelete").hidden = !item;
    hideFormErr();
    document.getElementById("fTitle").value = item ? item.title : "";
    document.getElementById("fIssue").value = item && item.issueDate ? item.issueDate : "";
    document.getElementById("fExpiry").value = item ? item.expiryDate : "";
    document.getElementById("fLead").value = String(item ? item.leadDays : 30);
    document.getElementById("fNotes").value = item ? (item.notes || "") : "";
    state.formCat = item ? item.category : "passport";
    renderFormCatGrid();
    renderLeadChips();
    updateShamsiHint();
    document.getElementById("sheetBackdrop").hidden = false;
  }
  function closeSheet() {
    document.getElementById("sheetBackdrop").hidden = true;
    state.editingId = null;
  }

  function saveForm() {
    var titleEl = document.getElementById("fTitle");
    var title = titleEl.value.trim();
    var expiry = document.getElementById("fExpiry").value;
    var issue = document.getElementById("fIssue").value;
    var leadRaw = MA.delocalizeDigits(document.getElementById("fLead").value || "0");
    var lead = parseInt(leadRaw, 10);
    if (isNaN(lead) || lead < 0) lead = 0;
    if (lead > 365) lead = 365;

    if (!title) { showFormErr(t("errTitle")); try { titleEl.focus(); } catch (e) {} return; }
    if (!expiry || !isoToYMD(expiry)) { showFormErr(t("errExpiry")); return; }
    if (issue && !isoToYMD(issue)) { showFormErr(t("errDate")); return; }

    var notes = document.getElementById("fNotes").value.trim();
    if (state.editingId) {
      var it = null;
      for (var i = 0; i < state.items.length; i++) if (state.items[i].id === state.editingId) it = state.items[i];
      if (it) {
        it.title = title.slice(0, 90);
        it.category = state.formCat;
        it.issueDate = issue || "";
        it.expiryDate = expiry;
        it.leadDays = lead;
        it.notes = notes.slice(0, 600);
      }
    } else {
      state.items.push({
        id: uid(), title: title.slice(0, 90), category: state.formCat,
        issueDate: issue || "", expiryDate: expiry, leadDays: lead,
        notes: notes.slice(0, 600), createdAt: Date.now()
      });
    }
    saveItems();
    closeSheet();
    renderAll();
    MA.toast(t("saved"));
  }

  /* ---------- Confirm sheet ---------- */
  function openConfirm(title, body, yesLabel, cb) {
    document.getElementById("confirmTitle").textContent = title;
    document.getElementById("confirmBody").textContent = body;
    document.getElementById("confirmYes").textContent = yesLabel;
    state.confirmCb = cb;
    document.getElementById("confirmBackdrop").hidden = false;
  }
  function closeConfirm() {
    document.getElementById("confirmBackdrop").hidden = true;
    state.confirmCb = null;
  }

  /* ---------- Export / Import / Summary ---------- */
  function exportJSON() {
    var payload = { app: "doc-reminders", version: 1, exportedAt: new Date().toISOString(), items: state.items };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    var n = new Date();
    var fn = "doc-reminders-backup-" + n.getFullYear() + "-" + MA.pad2(n.getMonth() + 1) + "-" + MA.pad2(n.getDate()) + ".json";
    MA.downloadBlob(blob, fn);
    MA.toast(t("exported"));
  }

  function importText(text) {
    var data;
    try { data = JSON.parse(text); } catch (e) { MA.toast(t("importInvalid")); return; }
    var arr = Object.prototype.toString.call(data) === "[object Array]" ? data : (data && Object.prototype.toString.call(data.items) === "[object Array]" ? data.items : null);
    if (!arr) { MA.toast(t("importInvalid")); return; }
    var clean = [];
    arr.forEach(function (raw) {
      var n = normalizeItem(raw);
      if (n) { n.id = uid(); clean.push(n); }
    });
    if (!clean.length) { MA.toast(t("importInvalid")); return; }
    openConfirm(t("importTitle"), t("importBody", { n: fmtInt(clean.length) }), t("importYes"), function () {
      state.items = state.items.concat(clean);
      saveItems();
      renderAll();
      MA.toast(t("imported", { n: fmtInt(clean.length) }));
    });
  }

  function copySummary() {
    if (!state.items.length) { MA.toast(t("noDocsSummary")); return; }
    var list = state.items.slice().sort(function (a, b) { return a.expiryDate < b.expiryDate ? -1 : a.expiryDate > b.expiryDate ? 1 : 0; });
    var lines = [t("summaryHeader", { n: fmtInt(list.length) })];
    list.forEach(function (it) {
      var info = statusInfo(it);
      var b = badgeFor(info);
      lines.push(t("summaryLine", { t: it.title, d: dateLabel(it.expiryDate), s: b.text }));
    });
    MA.copyText(lines.join("\n")).then(function (ok) { if (ok) MA.toast(t("copied")); });
  }

  /* ---------- Wiring ---------- */
  function init() {
    loadItems();

    document.getElementById("addBtn").addEventListener("click", function () { openSheet(null); });
    document.getElementById("searchInput").addEventListener("input", function (e) {
      state.search = e.target.value || "";
      renderList();
    });
    document.getElementById("sortSelect").addEventListener("change", function (e) {
      state.sort = e.target.value;
      renderList();
    });
    document.getElementById("copySummaryBtn").addEventListener("click", copySummary);
    document.getElementById("exportBtn").addEventListener("click", exportJSON);
    document.getElementById("importBtn").addEventListener("click", function () {
      document.getElementById("importFile").click();
    });
    document.getElementById("importFile").addEventListener("change", function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var input = e.target;
      if (typeof file.text === "function") {
        file.text().then(function (txt) { importText(txt); input.value = ""; }, function () { input.value = ""; });
      } else {
        var fr = new FileReader();
        fr.onload = function () { importText(String(fr.result)); input.value = ""; };
        fr.onerror = function () { input.value = ""; };
        fr.readAsText(file);
      }
    });

    document.getElementById("docForm").addEventListener("submit", function (e) { e.preventDefault(); saveForm(); });
    document.getElementById("fCancel").addEventListener("click", closeSheet);
    document.getElementById("fExpiry").addEventListener("change", updateShamsiHint);
    document.getElementById("fExpiry").addEventListener("input", updateShamsiHint);
    document.getElementById("fLead").addEventListener("input", renderLeadChips);
    document.getElementById("fTitle").addEventListener("input", hideFormErr);
    document.getElementById("fExpiry").addEventListener("input", hideFormErr);
    document.getElementById("fDelete").addEventListener("click", function () {
      var id = state.editingId;
      var it = null;
      for (var i = 0; i < state.items.length; i++) if (state.items[i].id === id) it = state.items[i];
      if (!it) return;
      openConfirm(t("confirmDelTitle"), t("confirmDelBody", { t: it.title }), t("confirmDelYes"), function () {
        state.items = state.items.filter(function (x) { return x.id !== id; });
        saveItems();
        closeSheet();
        renderAll();
        MA.toast(t("deleted"));
      });
    });

    document.getElementById("confirmYes").addEventListener("click", function () {
      var cb = state.confirmCb;
      closeConfirm();
      if (typeof cb === "function") cb();
    });
    document.getElementById("confirmNo").addEventListener("click", closeConfirm);

    document.getElementById("sheetBackdrop").addEventListener("click", function (e) {
      if (e.target === this) closeSheet();
    });
    document.getElementById("confirmBackdrop").addEventListener("click", function (e) {
      if (e.target === this) closeConfirm();
    });

    MA.initTheme();
    MA.initLang(function () {
      renderAll();
      if (!document.getElementById("sheetBackdrop").hidden) {
        renderFormCatGrid();
        renderLeadChips();
        updateShamsiHint();
        document.getElementById("sheetTitle").textContent = state.editingId ? t("formEdit") : t("formAdd");
      }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

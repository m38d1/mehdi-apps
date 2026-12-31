(function () {
  "use strict";

  var I18N_DICT = {
    appTitle: ["جعبه‌ابزار روزمره", "Everyday Toolbox", "صندوق الأدوات اليومية", "日常工具箱"],
    appSub: ["QR · رمز عبور · ساعت جهانی · دنگ‌شمار — آفلاین", "QR · Password · World clock · Bill split — offline", "QR · كلمة المرور · الساعة العالمية · تقسيم الفاتورة — دون إنترنت", "二维码 · 密码 · 世界时钟 · 分摊账单 — 离线"],
    madeBy: ["توسعه داده شده توسط مهدی عسکری · @m38d1", "Developed by Mehdi Askari · @m38d1", "تم التطوير بواسطة مهدي عسكري · @m38d1", "由 Mehdi Askari 开发 · @m38d1"],
    tabQr: ["QR", "QR", "QR", "二维码"],
    tabPwd: ["رمز عبور", "Password", "كلمة المرور", "密码"],
    tabClock: ["ساعت جهانی", "World Clock", "الساعة العالمية", "世界时钟"],
    tabBill: ["دنگ‌شمار", "Bill Split", "تقسيم الفاتورة", "分摊账单"],
    copied: ["کپی شد", "Copied", "تم النسخ", "已复制"],
    delete: ["حذف", "Delete", "حذف", "删除"],

    /* QR */
    qrModeText: ["متن / لینک", "Text / URL", "نص / رابط", "文本 / 网址"],
    qrModeWifi: ["وای‌فای", "Wi-Fi", "واي فاي", "Wi-Fi"],
    qrTextLabel: ["متن یا لینک", "Text or link", "النص أو الرابط", "文本或链接"],
    qrTextPh: ["example.com", "example.com", "example.com", "example.com"],
    wifiSsid: ["نام وای‌فای (SSID)", "Wi-Fi name (SSID)", "اسم شبكة الواي فاي (SSID)", "Wi-Fi 名称（SSID）"],
    wifiSsidPh: ["MyHomeWiFi", "MyHomeWiFi", "MyHomeWiFi", "MyHomeWiFi"],
    wifiPass: ["رمز وای‌فای", "Wi-Fi password", "كلمة سر الواي فاي", "Wi-Fi 密码"],
    wifiEnc: ["رمزنگاری", "Encryption", "التشفير", "加密方式"],
    wifiEncWpa: ["WPA/WPA2", "WPA/WPA2", "WPA/WPA2", "WPA/WPA2"],
    wifiEncWep: ["WEP", "WEP", "WEP", "WEP"],
    wifiEncNone: ["بدون رمز (باز)", "No password (open)", "بدون كلمة سر (مفتوحة)", "无密码（开放）"],
    wifiHidden: ["شبکهٔ مخفی است", "Hidden network", "الشبكة مخفية", "隐藏网络"],
    qrEccLabel: ["سطح تصحیح خطا", "Error correction", "مستوى تصحيح الخطأ", "纠错级别"],
    qrInfoLabel: ["حجم کد", "Code size", "حجم الرمز", "码大小"],
    qrInfo: ["نسخه {v} · سطح {ecc} · {n} بایت", "Version {v} · level {ecc} · {n} bytes", "الإصدار {v} · المستوى {ecc} · {n} بايت", "版本 {v} · 级别 {ecc} · {n} 字节"],
    qrTooLong: ["متن برای QR طولانی است (حداکثر {n} بایت با سطح {ecc})", "Text is too long for a QR code (max {n} bytes at level {ecc})", "النص طويل جدًا لرمز QR (الحد الأقصى {n} بايت بالمستوى {ecc})", "文本过长，无法生成二维码（{ecc} 级最多 {n} 字节）"],
    qrEmpty: ["متن یا لینک را وارد کن", "Enter a text or link", "أدخل نصًا أو رابطًا", "请输入文本或链接"],
    qrNeedsSsid: ["نام وای‌فای (SSID) را وارد کن", "Enter the Wi-Fi name (SSID)", "أدخل اسم شبكة الواي فاي (SSID)", "请输入 Wi-Fi 名称（SSID）"],
    qrPng: ["دانلود PNG", "Download PNG", "تنزيل PNG", "下载 PNG"],
    qrSvg: ["دانلود SVG", "Download SVG", "تنزيل SVG", "下载 SVG"],
    qrHint: ["کد QR کاملاً در مرورگر خودت و بدون اینترنت ساخته می‌شود؛ هیچ داده‌ای جایی ارسال نمی‌شود.", "The QR code is generated entirely in your browser, offline — no data leaves your device.", "يُولَّد رمز QR بالكامل في متصفحك دون إنترنت — لا تُرسل أي بيانات.", "二维码完全在浏览器中离线生成，数据不会离开你的设备。"],
    qrDownloaded: ["فایل QR ذخیره شد", "QR file saved", "تم حفظ ملف QR", "二维码文件已保存"],
    qrCanvasAria: ["کد QR", "QR code", "رمز QR", "二维码"],

    /* Password */
    pwdLength: ["طول رمز", "Password length", "طول كلمة المرور", "密码长度"],
    pwdUpper: ["حروف بزرگ A-Z", "Uppercase A-Z", "أحرف كبيرة A-Z", "大写字母 A-Z"],
    pwdLower: ["حروف کوچک a-z", "Lowercase a-z", "أحرف صغيرة a-z", "小写字母 a-z"],
    pwdDigits: ["اعداد 0-9", "Digits 0-9", "أرقام 0-9", "数字 0-9"],
    pwdSymbols: ["نمادها (!@#$…)", "Symbols (!@#$…)", "رموز (!@#$…)", "符号（!@#$…）"],
    pwdNoAmb: ["بدون کاراکترهای مشابه (0/O، 1/l/I)", "Exclude look-alikes (0/O, 1/l/I)", "استبعاد الأحرف المتشابهة (0/O، 1/l/I)", "排除易混字符（0/O、1/l/I）"],
    pwdGenerate: ["تولید رمز جدید", "Generate new password", "توليد كلمة مرور جديدة", "生成新密码"],
    pwdCopy: ["کپی رمز", "Copy password", "نسخ كلمة المرور", "复制密码"],
    pwdCopied: ["رمز کپی شد", "Password copied", "تم نسخ كلمة المرور", "密码已复制"],
    pwdHistoryTitle: ["تاریخچهٔ این نشست", "Session history", "سجل الجلسة", "本次会话历史"],
    pwdHistoryNote: ["تاریخچه فقط تا بسته‌شدن صفحه می‌ماند و ذخیره نمی‌شود.", "History stays only until this page closes and is never saved.", "يبقى السجل حتى إغلاق الصفحة فقط ولا يُحفظ.", "历史记录仅在页面关闭前保留，不会被保存。"],
    pwdHistoryEmpty: ["هنوز رمزی تولید نکردی. دکمهٔ «تولید رمز جدید» را بزن.", "No passwords yet — tap “Generate new password”.", "لم تولّد كلمات مرور بعد — اضغط «توليد كلمة مرور جديدة».", "还没有生成密码，点击“生成新密码”试试。"],
    pwdClearHist: ["پاک کردن", "Clear", "مسح", "清空"],
    pwdNeedSet: ["حداقل یک نوع کاراکتر را فعال کن", "Enable at least one character type", "فعّل نوعًا واحدًا على الأقل من الأحرف", "请至少启用一种字符类型"],
    pwdBits: ["{n} بیت آنتروپی", "{n} bits of entropy", "{n} بت من الإنتروبيا", "{n} 位熵"],
    strWeak: ["ضعیف", "Weak", "ضعيفة", "弱"],
    strFair: ["متوسط", "Fair", "مقبولة", "一般"],
    strGood: ["خوب", "Good", "جيدة", "良好"],
    strStrong: ["قوی", "Strong", "قوية", "强"],
    strExcellent: ["بسیار قوی", "Excellent", "قوية جدًا", "非常强"],
    pwdSavedNote: ["رمز فعلی در حافظهٔ مرورگر ذخیره نمی‌شود.", "The current password is not stored in browser storage.", "لا تُحفظ كلمة المرور الحالية في تخزين المتصفح.", "当前密码不会保存在浏览器存储中。"],

    /* World clock */
    clockAdd: ["افزودن شهر", "Add city", "إضافة مدينة", "添加城市"],
    clockAddTitle: ["انتخاب شهر", "Choose a city", "اختر مدينة", "选择城市"],
    clockSearchPh: ["جست‌وجوی شهر…", "Search city…", "ابحث عن مدينة…", "搜索城市…"],
    clockAllAdded: ["همهٔ شهرها اضافه شده‌اند", "All cities are already added", "جميع المدن مضافة بالفعل", "所有城市都已添加"],
    listNoCity: ["شهری با این نام پیدا نشد", "No city matches that name", "لا مدينة بهذا الاسم", "没有匹配的城市"],
    clockEmpty: ["هنوز شهری اضافه نکردی؛ از «افزودن شهر» شروع کن.", "No cities yet — use “Add city” to start.", "لم تضف مدنًا بعد — استخدم «إضافة مدينة».", "还没有添加城市，点击“添加城市”开始。"],
    clockRemove: ["حذف شهر", "Remove city", "حذف المدينة", "移除城市"],
    clockSame: ["هم‌زمان با ساعت شما", "Same as your time", "نفس وقتك", "与你的时间相同"],
    clockAhead: ["{d} جلوتر از ساعت شما", "{d} ahead of your time", "{d} متقدم على وقتك", "比你的时间早 {d}"],
    clockBehind: ["{d} عقب‌تر از ساعت شما", "{d} behind your time", "{d} متأخر عن وقتك", "比你的时间晚 {d}"],
    clockLocal: ["شهر شما", "Your city", "مدينتك", "你的城市"],
    clockRemoved: ["شهر حذف شد", "City removed", "تم حذف المدينة", "已移除城市"],
    cityTehran: ["تهران", "Tehran", "طهران", "德黑兰"],
    cityDubai: ["دبی", "Dubai", "دبي", "迪拜"],
    cityIstanbul: ["استانبول", "Istanbul", "إسطنبول", "伊斯坦布尔"],
    cityLondon: ["لندن", "London", "لندن", "伦敦"],
    cityNewYork: ["نیویورک", "New York", "نيويورك", "纽约"],
    cityTokyo: ["توکیو", "Tokyo", "طوكيو", "东京"],
    cityBeijing: ["پکن", "Beijing", "بكين", "北京"],
    cityParis: ["پاریس", "Paris", "باريس", "巴黎"],
    cityLosAngeles: ["لس‌آنجلس", "Los Angeles", "لوس أنجلوس", "洛杉矶"],
    cityBerlin: ["برلین", "Berlin", "برلين", "柏林"],
    cityMoscow: ["مسکو", "Moscow", "موسكو", "莫斯科"],
    citySydney: ["سیدنی", "Sydney", "سيدني", "悉尼"],
    cityToronto: ["تورنتو", "Toronto", "تورونتو", "多伦多"],
    cityBaghdad: ["بغداد", "Baghdad", "بغداد", "巴格达"],
    cityDoha: ["دوحه", "Doha", "الدوحة", "多哈"],
    cityRiyadh: ["ریاض", "Riyadh", "الرياض", "利雅得"],
    cityKolkata: ["کلکته", "Kolkata", "كولكاتا", "加尔各答"],
    citySingapore: ["سنگاپور", "Singapore", "سنغافورة", "新加坡"],
    citySeoul: ["سئول", "Seoul", "سيول", "首尔"],
    cityVienna: ["وین", "Vienna", "فيينا", "维也纳"],
    cityBaku: ["باکو", "Baku", "باكو", "巴库"],
    cityMumbai: ["بمبئی", "Mumbai", "مومباي", "孟买"],

    /* Bill splitter */
    billEqual: ["تقسیم مساوی", "Equal split", "تقسيم بالتساوي", "平均分摊"],
    billItemized: ["آیتمی", "By item", "حسب العناصر", "按项目"],
    billCurrency: ["واحد پول", "Currency", "العملة", "货币"],
    billAmount: ["مبلغ کل", "Total amount", "المبلغ الإجمالي", "总金额"],
    billPct: ["درصد سرویس / مالیات", "Service / tax %", "نسبة الخدمة / الضريبة", "服务费 / 税 %"],
    billPeople: ["تعداد نفرات", "Number of people", "عدد الأشخاص", "人数"],
    billGrand: ["جمع کل با درصد", "Total incl. %", "الإجمالي مع النسبة", "含百分比总计"],
    billEach: ["سهم هر نفر", "Share per person", "نصيب كل شخص", "每人分摊"],
    billItems: ["آیتم‌ها", "Items", "العناصر", "项目"],
    billAddItem: ["افزودن آیتم", "Add item", "إضافة عنصر", "添加项目"],
    billItemName: ["نام آیتم", "Item name", "اسم العنصر", "项目名称"],
    billItemPrice: ["مبلغ", "Price", "السعر", "金额"],
    billSharers: ["بین چه کسانی تقسیم شود؟", "Shared by:", "يُقسّم بين:", "分摊给："],
    billBase: ["سهم پایه", "Base share", "النصيب الأساسي", "基础份额"],
    billAdj: ["تعدیل", "Adjust", "تعديل", "调整"],
    billPersonN: ["نفر {n}", "Person {n}", "الشخص {n}", "第 {n} 人"],
    billPersonName: ["نام نفر {n}", "Name of person {n}", "اسم الشخص {n}", "第 {n} 人的名字"],
    billCopy: ["کپی خلاصه", "Copy summary", "نسخ الملخص", "复制摘要"],
    billSummaryHead: ["دنگ‌شمار", "Bill split", "تقسيم الفاتورة", "账单分摊"],
    billSummaryGrand: ["جمع کل: {x}", "Total: {x}", "الإجمالي: {x}", "总计：{x}"],
    billSummaryLine: ["{name}: {x}", "{name}: {x}", "{name}: {x}", "{name}：{x}"],
    curToman: ["تومان", "Toman", "تومان", "托曼"],
    curRial: ["ریال", "Rial", "ريال", "里亚尔"],
    curUsd: ["دلار", "USD", "دولار", "美元"],
    curEur: ["یورو", "EUR", "يورو", "欧元"],
    curAed: ["درهم", "AED", "درهم", "迪拉姆"],
    curTry: ["لیر", "TRY", "ليرة", "里拉"],
    curCny: ["یوان", "CNY", "يوان", "人民币"]
  };
  window.I18N_DICT = I18N_DICT;

  var MA = window.MA;
  var t = window.t;
  function fmtInt(n) { return MA.fmtNum(n, 0); }
  function setTextById(id, txt) { var el = document.getElementById(id); if (el) el.textContent = txt; }
  function setTextSel(sel, txt) { var el = document.querySelector(sel); if (el) el.textContent = txt; }

  /* =====================================================================
     QR Code Generator
     ===================================================================== */
  var qrState = { mode: "text", ecc: "M", last: null };

  function wifiEscape(s) { return String(s).replace(/([\\;,:"])/g, "\\$1"); }

  function qrPayload() {
    if (qrState.mode === "wifi") {
      var ssid = document.getElementById("wifiSsid").value.trim();
      if (!ssid) return { error: "qrNeedsSsid" };
      var enc = document.getElementById("wifiEnc").value;
      var pass = document.getElementById("wifiPass").value;
      var hidden = document.getElementById("wifiHidden").checked;
      var out = "WIFI:T:" + enc + ";S:" + wifiEscape(ssid) + ";";
      if (enc !== "nopass") out += "P:" + wifiEscape(pass) + ";";
      if (hidden) out += "H:true;";
      out += ";";
      return { text: out };
    }
    var txt = document.getElementById("qrText").value;
    if (!txt.trim()) return { error: "qrEmpty" };
    return { text: txt };
  }

  function drawQrToCanvas(res) {
    var canvas = document.getElementById("qrCanvas");
    var n = res.size, q = 4, total = n + q * 2;
    var scale = Math.max(4, Math.floor(512 / total));
    var px = total * scale;
    if (canvas.width !== px) canvas.width = px;
    if (canvas.height !== px) canvas.height = px;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, px, px);
    ctx.fillStyle = "#000000";
    for (var y = 0; y < n; y++) {
      var row = res.modules[y];
      var x = 0;
      while (x < n) {
        if (!row[x]) { x++; continue; }
        var start = x;
        while (x < n && row[x]) x++;
        ctx.fillRect((start + q) * scale, (y + q) * scale, (x - start) * scale, scale);
      }
    }
  }

  function buildQrSvg(res) {
    var n = res.size, q = 4, N = n + q * 2;
    var d = "";
    for (var y = 0; y < n; y++) {
      var row = res.modules[y];
      var x = 0;
      while (x < n) {
        if (!row[x]) { x++; continue; }
        var start = x;
        while (x < n && row[x]) x++;
        d += "M" + (start + q) + "," + (y + q) + "h" + (x - start) + "v1h-" + (x - start) + "z";
      }
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + N + " " + N + '" width="1024" height="1024" shape-rendering="crispEdges">' +
      '<rect width="' + N + '" height="' + N + '" fill="#FFFFFF"/>' +
      '<path d="' + d + '" fill="#000000"/></svg>\n';
  }

  function updateQr() {
    var errEl = document.getElementById("qrErr");
    var emptyMsg = document.getElementById("qrEmptyMsg");
    var canvas = document.getElementById("qrCanvas");
    var info = document.getElementById("qrInfo");
    if (!errEl) return;
    errEl.hidden = true;
    errEl.textContent = "";
    var p = qrPayload();
    if (p.error) {
      qrState.last = null;
      canvas.hidden = true;
      emptyMsg.hidden = false;
      emptyMsg.textContent = t(p.error);
      info.textContent = "—";
      return;
    }
    var res;
    try {
      res = window.QRGen.encode(p.text, qrState.ecc);
    } catch (e) {
      qrState.last = null;
      canvas.hidden = true;
      emptyMsg.hidden = false;
      emptyMsg.textContent = "⚠️";
      errEl.hidden = false;
      errEl.textContent = t("qrTooLong", { n: fmtInt(e.maxBytes || 0), ecc: qrState.ecc });
      info.textContent = "—";
      return;
    }
    qrState.last = res;
    emptyMsg.hidden = true;
    canvas.hidden = false;
    drawQrToCanvas(res);
    info.textContent = t("qrInfo", { v: fmtInt(res.version), ecc: res.ecc, n: fmtInt(res.bytes) });
  }

  function downloadQrPng() {
    if (!qrState.last) { MA.toast(t(qrPayload().error || "qrEmpty")); return; }
    var canvas = document.getElementById("qrCanvas");
    if (typeof canvas.toBlob === "function") {
      canvas.toBlob(function (blob) {
        if (blob) { MA.downloadBlob(blob, "qr-code.png"); MA.toast(t("qrDownloaded")); }
      }, "image/png");
    } else {
      var a = document.createElement("a");
      a.href = canvas.toDataURL("image/png");
      a.download = "qr-code.png";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      MA.toast(t("qrDownloaded"));
    }
  }

  function downloadQrSvg() {
    if (!qrState.last) { MA.toast(t(qrPayload().error || "qrEmpty")); return; }
    var svg = buildQrSvg(qrState.last);
    MA.downloadBlob(new Blob([svg], { type: "image/svg+xml" }), "qr-code.svg");
    MA.toast(t("qrDownloaded"));
  }

  function setQrMode(mode) {
    qrState.mode = mode;
    document.querySelectorAll("#qrModeSeg [data-qrmode]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-qrmode") === mode));
    });
    document.getElementById("qrTextBlock").hidden = mode !== "text";
    document.getElementById("qrWifiBlock").hidden = mode !== "wifi";
    updateQr();
  }

  /* =====================================================================
     Password Generator
     ===================================================================== */
  var PWD_SETS = {
    upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lower: "abcdefghijklmnopqrstuvwxyz",
    digits: "0123456789",
    symbols: "!@#$%^&*()-_=+[]{}:;,.?/~"
  };
  var AMBIG = "0O1lI";
  var pwdState = { len: 16, upper: true, lower: true, digits: true, symbols: true, noAmb: false, current: "", bits: 0, history: [] };

  function randInt(max) {
    if (window.crypto && window.crypto.getRandomValues) {
      var arr = new Uint32Array(1);
      var limit = Math.floor(4294967296 / max) * max;
      for (var tries = 0; tries < 100; tries++) {
        window.crypto.getRandomValues(arr);
        if (arr[0] < limit) return arr[0] % max;
      }
    }
    return Math.floor(Math.random() * max);
  }
  function filterAmbiguous(s) {
    if (!pwdState.noAmb) return s;
    var out = "";
    for (var i = 0; i < s.length; i++) if (AMBIG.indexOf(s.charAt(i)) < 0) out += s.charAt(i);
    return out;
  }

  function generatePassword(addToHistory) {
    var groups = [];
    if (pwdState.upper) groups.push(filterAmbiguous(PWD_SETS.upper));
    if (pwdState.lower) groups.push(filterAmbiguous(PWD_SETS.lower));
    if (pwdState.digits) groups.push(filterAmbiguous(PWD_SETS.digits));
    if (pwdState.symbols) groups.push(filterAmbiguous(PWD_SETS.symbols));
    groups = groups.filter(function (g) { return g.length > 0; });
    var errEl = document.getElementById("pwdErr");
    if (!groups.length) {
      errEl.hidden = false;
      errEl.textContent = t("pwdNeedSet");
      return;
    }
    errEl.hidden = true;
    errEl.textContent = "";
    var pool = groups.join("");
    var len = pwdState.len;
    var chars = [];
    groups.forEach(function (g) { if (chars.length < len) chars.push(g.charAt(randInt(g.length))); });
    while (chars.length < len) chars.push(pool.charAt(randInt(pool.length)));
    for (var i = chars.length - 1; i > 0; i--) {
      var j = randInt(i + 1);
      var tmp = chars[i]; chars[i] = chars[j]; chars[j] = tmp;
    }
    pwdState.current = chars.join("");
    pwdState.bits = len * Math.log2(pool.length);
    if (addToHistory) {
      pwdState.history.unshift({ pwd: pwdState.current, bits: pwdState.bits });
      if (pwdState.history.length > 6) pwdState.history.length = 6;
      renderPwdHistory();
    }
    renderPwdCurrent();
  }

  function strengthInfo(bits) {
    if (bits < 40) return { cls: "badge red", key: "strWeak", color: "var(--red)", pct: Math.max(8, Math.round(bits / 40 * 25)) };
    if (bits < 60) return { cls: "badge amber", key: "strFair", color: "var(--amber)", pct: 42 };
    if (bits < 80) return { cls: "badge blue", key: "strGood", color: "var(--blue)", pct: 62 };
    if (bits < 110) return { cls: "badge green", key: "strStrong", color: "var(--green)", pct: 82 };
    return { cls: "badge green", key: "strExcellent", color: "var(--green)", pct: 100 };
  }

  function renderPwdCurrent() {
    var valEl = document.getElementById("pwdValue");
    if (!valEl) return;
    valEl.textContent = pwdState.current || "…";
    var s = strengthInfo(pwdState.bits);
    var badge = document.getElementById("pwdStrength");
    badge.className = s.cls;
    badge.textContent = t(s.key);
    var bar = document.getElementById("pwdBar");
    bar.style.width = s.pct + "%";
    bar.style.background = s.color;
    setTextById("pwdBits", t("pwdBits", { n: fmtInt(Math.round(pwdState.bits)) }));
    setTextById("pwdLenVal", fmtInt(pwdState.len));
  }

  function renderPwdHistory() {
    var box = document.getElementById("pwdHistory");
    if (!box) return;
    box.textContent = "";
    if (!pwdState.history.length) {
      var em = document.createElement("div");
      em.className = "empty";
      em.textContent = t("pwdHistoryEmpty");
      box.appendChild(em);
      return;
    }
    pwdState.history.forEach(function (item, idx) {
      var row = document.createElement("div");
      row.className = "hist-pwd-row";
      var val = document.createElement("span");
      val.className = "hp-val";
      val.textContent = item.pwd;
      var meta = document.createElement("span");
      meta.className = "hp-meta";
      meta.textContent = t("pwdBits", { n: fmtInt(Math.round(item.bits)) });
      var cp = document.createElement("button");
      cp.type = "button";
      cp.className = "mini-btn";
      cp.setAttribute("aria-label", t("pwdCopy"));
      cp.innerHTML = '<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>';
      cp.addEventListener("click", function () {
        MA.copyText(item.pwd).then(function (ok) { if (ok) MA.toast(t("pwdCopied")); });
      });
      row.appendChild(val);
      row.appendChild(meta);
      row.appendChild(cp);
      box.appendChild(row);
    });
  }

  function copyCurrentPassword() {
    if (!pwdState.current) return;
    MA.copyText(pwdState.current).then(function (ok) { if (ok) MA.toast(t("pwdCopied")); });
  }

  function renderPwdTool() {
    document.getElementById("pwdLen").value = String(pwdState.len);
    document.getElementById("pwdUpper").checked = pwdState.upper;
    document.getElementById("pwdLower").checked = pwdState.lower;
    document.getElementById("pwdDigits").checked = pwdState.digits;
    document.getElementById("pwdSymbols").checked = pwdState.symbols;
    document.getElementById("pwdNoAmb").checked = pwdState.noAmb;
    renderPwdCurrent();
    renderPwdHistory();
    if (!pwdState.current) generatePassword(false);
  }

  /* =====================================================================
     World Clock
     ===================================================================== */
  var CITIES = [
    { id: "tehran", tz: "Asia/Tehran", key: "cityTehran", n: ["تهران", "Tehran", "طهران", "德黑兰"] },
    { id: "dubai", tz: "Asia/Dubai", key: "cityDubai", n: ["دبی", "Dubai", "دبي", "迪拜"] },
    { id: "istanbul", tz: "Europe/Istanbul", key: "cityIstanbul", n: ["استانبول", "Istanbul", "إسطنبول", "伊斯坦布尔"] },
    { id: "london", tz: "Europe/London", key: "cityLondon", n: ["لندن", "London", "لندن", "伦敦"] },
    { id: "newyork", tz: "America/New_York", key: "cityNewYork", n: ["نیویورک", "New York", "نيويورك", "纽约"] },
    { id: "tokyo", tz: "Asia/Tokyo", key: "cityTokyo", n: ["توکیو", "Tokyo", "طوكيو", "东京"] },
    { id: "beijing", tz: "Asia/Shanghai", key: "cityBeijing", n: ["پکن", "Beijing", "بكين", "北京"] },
    { id: "paris", tz: "Europe/Paris", key: "cityParis", n: ["پاریس", "Paris", "باريس", "巴黎"] },
    { id: "losangeles", tz: "America/Los_Angeles", key: "cityLosAngeles", n: ["لس‌آنجلس", "Los Angeles", "لوس أنجلوس", "洛杉矶"] },
    { id: "berlin", tz: "Europe/Berlin", key: "cityBerlin", n: ["برلین", "Berlin", "برلين", "柏林"] },
    { id: "moscow", tz: "Europe/Moscow", key: "cityMoscow", n: ["مسکو", "Moscow", "موسكو", "莫斯科"] },
    { id: "sydney", tz: "Australia/Sydney", key: "citySydney", n: ["سیدنی", "Sydney", "سيدني", "悉尼"] },
    { id: "toronto", tz: "America/Toronto", key: "cityToronto", n: ["تورنتو", "Toronto", "تورونتو", "多伦多"] },
    { id: "baghdad", tz: "Asia/Baghdad", key: "cityBaghdad", n: ["بغداد", "Baghdad", "بغداد", "巴格达"] },
    { id: "doha", tz: "Asia/Qatar", key: "cityDoha", n: ["دوحه", "Doha", "الدوحة", "多哈"] },
    { id: "riyadh", tz: "Asia/Riyadh", key: "cityRiyadh", n: ["ریاض", "Riyadh", "الرياض", "利雅得"] },
    { id: "kolkata", tz: "Asia/Kolkata", key: "cityKolkata", n: ["کلکته", "Kolkata", "كولكاتا", "加尔各答"] },
    { id: "singapore", tz: "Asia/Singapore", key: "citySingapore", n: ["سنگاپور", "Singapore", "سنغافورة", "新加坡"] },
    { id: "seoul", tz: "Asia/Seoul", key: "citySeoul", n: ["سئول", "Seoul", "سيول", "首尔"] },
    { id: "vienna", tz: "Europe/Vienna", key: "cityVienna", n: ["وین", "Vienna", "فيينا", "维也纳"] },
    { id: "baku", tz: "Asia/Baku", key: "cityBaku", n: ["باکو", "Baku", "باكو", "巴库"] },
    { id: "mumbai", tz: "Asia/Kolkata", key: "cityMumbai", n: ["بمبئی", "Mumbai", "مومباي", "孟买"] }
  ];
  var CLOCK_KEY = "toolbox:cities";
  var DEFAULT_CITIES = ["tehran", "dubai", "istanbul", "london", "newyork", "tokyo", "beijing", "paris"];
  var clockState = { cities: DEFAULT_CITIES.slice() };

  function cityById(id) { for (var i = 0; i < CITIES.length; i++) if (CITIES[i].id === id) return CITIES[i]; return null; }
  function clockLocale() { return { fa: "fa-IR", en: "en-GB", ar: "ar-EG", zh: "zh-CN" }[MA.getLang()] || "en-GB"; }
  var fmtCache = {};
  function getFmt(kind, tz) {
    var key = kind + "|" + tz + "|" + MA.getLang();
    if (!fmtCache[key]) {
      try {
        if (kind === "time") fmtCache[key] = new Intl.DateTimeFormat(clockLocale(), { timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" });
        else fmtCache[key] = new Intl.DateTimeFormat(clockLocale(), { timeZone: tz, weekday: "long", day: "numeric", month: "long" });
      } catch (e) { fmtCache[key] = null; }
    }
    return fmtCache[key];
  }
  function clockTime(tz) {
    var f = getFmt("time", tz);
    try { return f ? f.format(new Date()) : "--:--:--"; } catch (e) { return "--:--:--"; }
  }
  function clockDate(tz) {
    var f = getFmt("date", tz);
    try { return f ? f.format(new Date()) : ""; } catch (e) { return ""; }
  }
  function tzOffsetParts(tz, date) {
    try {
      var dtf = new Intl.DateTimeFormat("en-US", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" });
      var p = {};
      dtf.formatToParts(date).forEach(function (x) { if (x.type !== "literal") p[x.type] = parseInt(x.value, 10); });
      var asUTC = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
      if (p.hour === 24) asUTC += 86400000;
      var d = Math.floor(date.getTime() / 1000) * 1000;
      return Math.round((asUTC - d) / 60000);
    } catch (e) { return 0; }
  }
  function tzOffsetMinutes(tz, date) {
    try {
      var dtf = new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "shortOffset" });
      var parts = dtf.formatToParts(date);
      for (var i = 0; i < parts.length; i++) {
        if (parts[i].type === "timeZoneName") {
          var m = /GMT([+\u2212-])?(\d{1,2})(?::(\d{2}))?/.exec(parts[i].value);
          if (!m) return 0;
          var mins = (+m[2]) * 60 + (m[3] ? +m[3] : 0);
          return (m[1] === "-" || m[1] === "\u2212") ? -mins : mins;
        }
      }
    } catch (e) {}
    return tzOffsetParts(tz, date);
  }
  function fmtDur(mins) {
    var h = Math.floor(mins / 60), mm = mins % 60;
    return MA.localizeDigits(h + ":" + MA.pad2(mm));
  }
  function clockDiffText(tz) {
    var now = new Date();
    var diff = tzOffsetMinutes(tz, now) - (-now.getTimezoneOffset());
    if (diff === 0) return t("clockSame");
    return diff > 0 ? t("clockAhead", { d: fmtDur(diff) }) : t("clockBehind", { d: fmtDur(-diff) });
  }

  function loadClock() {
    var saved = MA.storeGet(CLOCK_KEY, null);
    if (Object.prototype.toString.call(saved) === "[object Array]") {
      var clean = [];
      saved.forEach(function (id) { if (cityById(id) && clean.indexOf(id) < 0) clean.push(id); });
      clockState.cities = clean;
    }
  }
  function saveClock() { MA.storeSet(CLOCK_KEY, clockState.cities); }

  function renderClocks() {
    var box = document.getElementById("clockList");
    if (!box) return;
    box.textContent = "";
    if (!clockState.cities.length) {
      var em = document.createElement("div");
      em.className = "empty";
      em.textContent = t("clockEmpty");
      box.appendChild(em);
      return;
    }
    var localTz = "";
    try { localTz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
    clockState.cities.forEach(function (id) {
      var c = cityById(id);
      if (!c) return;
      var card = document.createElement("div");
      card.className = "clock-card";
      card.setAttribute("data-city", id);
      var info = document.createElement("div");
      info.className = "clock-info";
      var city = document.createElement("div");
      city.className = "clock-city";
      var nameSpan = document.createElement("span");
      nameSpan.textContent = c.n[MA.getLangIdx()];
      city.appendChild(nameSpan);
      if (localTz && c.tz === localTz) {
        var lb = document.createElement("span");
        lb.className = "badge teal";
        lb.textContent = t("clockLocal");
        city.appendChild(lb);
      }
      var date = document.createElement("div");
      date.className = "clock-date";
      date.setAttribute("data-clock-date", id);
      date.textContent = clockDate(c.tz);
      var diff = document.createElement("div");
      diff.className = "clock-diff";
      diff.setAttribute("data-clock-diff", id);
      diff.textContent = clockDiffText(c.tz);
      info.appendChild(city);
      info.appendChild(date);
      info.appendChild(diff);
      var right = document.createElement("div");
      right.className = "clock-right";
      var time = document.createElement("div");
      time.className = "clock-time";
      time.setAttribute("data-clock-time", id);
      time.textContent = clockTime(c.tz);
      var rm = document.createElement("button");
      rm.type = "button";
      rm.className = "clock-remove";
      rm.setAttribute("data-remove", id);
      rm.setAttribute("aria-label", t("clockRemove") + " " + c.n[MA.getLangIdx()]);
      rm.innerHTML = '<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
      rm.addEventListener("click", function () { removeCity(id); });
      right.appendChild(time);
      right.appendChild(rm);
      card.appendChild(info);
      card.appendChild(right);
      box.appendChild(card);
    });
    tickClocks();
  }

  function tickClocks() {
    clockState.cities.forEach(function (id) {
      var c = cityById(id);
      if (!c) return;
      var te = document.querySelector('[data-clock-time="' + id + '"]');
      var de = document.querySelector('[data-clock-date="' + id + '"]');
      var fe = document.querySelector('[data-clock-diff="' + id + '"]');
      if (te) te.textContent = clockTime(c.tz);
      if (de) de.textContent = clockDate(c.tz);
      if (fe) fe.textContent = clockDiffText(c.tz);
    });
  }

  function addCity(id) {
    if (!cityById(id) || clockState.cities.indexOf(id) >= 0) return;
    clockState.cities.push(id);
    saveClock();
    renderClocks();
    closeCitySheet();
  }
  function removeCity(id) {
    clockState.cities = clockState.cities.filter(function (x) { return x !== id; });
    saveClock();
    renderClocks();
    MA.toast(t("clockRemoved"));
  }

  function renderCityList() {
    var box = document.getElementById("cityList");
    if (!box) return;
    var q = (document.getElementById("citySearch").value || "").trim().toLowerCase();
    box.textContent = "";
    var avail = CITIES.filter(function (c) { return clockState.cities.indexOf(c.id) < 0; });
    var shown = avail.filter(function (c) {
      if (!q) return true;
      return c.n[MA.getLangIdx()].toLowerCase().indexOf(q) >= 0 || c.id.indexOf(q) >= 0 || c.tz.toLowerCase().indexOf(q) >= 0;
    });
    if (!avail.length) {
      var em = document.createElement("div");
      em.className = "city-empty";
      em.textContent = t("clockAllAdded");
      box.appendChild(em);
      return;
    }
    if (!shown.length) {
      var em2 = document.createElement("div");
      em2.className = "city-empty";
      em2.textContent = t("listNoCity");
      box.appendChild(em2);
      return;
    }
    shown.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "city-opt";
      b.setAttribute("data-city-add", c.id);
      var nm = document.createElement("span");
      nm.textContent = c.n[MA.getLangIdx()];
      var tz = document.createElement("span");
      tz.className = "tz";
      tz.textContent = c.tz;
      b.appendChild(nm);
      b.appendChild(tz);
      b.addEventListener("click", function () { addCity(c.id); });
      box.appendChild(b);
    });
  }
  function openCitySheet() {
    document.getElementById("citySearch").value = "";
    renderCityList();
    document.getElementById("cityBackdrop").hidden = false;
  }
  function closeCitySheet() { document.getElementById("cityBackdrop").hidden = true; }

  /* =====================================================================
     Bill Splitter
     ===================================================================== */
  var CURRENCIES = [
    { id: "toman", key: "curToman" }, { id: "rial", key: "curRial" }, { id: "usd", key: "curUsd" },
    { id: "eur", key: "curEur" }, { id: "aed", key: "curAed" }, { id: "try", key: "curTry" }, { id: "cny", key: "curCny" }
  ];
  var BILL_KEY = "toolbox:bill";
  var billState = { bill: null, last: null };

  function defaultBill() {
    return { currency: "toman", amount: "", pct: "", mode: "equal", people: [{ name: "", adj: "" }, { name: "", adj: "" }], items: [] };
  }
  function normalizeBill(raw) {
    var out = defaultBill();
    if (!raw || typeof raw !== "object") return out;
    if (CURRENCIES.some(function (c) { return c.id === raw.currency; })) out.currency = raw.currency;
    if (typeof raw.amount === "string") out.amount = raw.amount;
    if (typeof raw.pct === "string") out.pct = raw.pct;
    if (raw.mode === "itemized") out.mode = "itemized";
    if (Object.prototype.toString.call(raw.people) === "[object Array]" && raw.people.length) {
      out.people = raw.people.slice(0, 24).map(function (p) {
        return { name: String((p && p.name) || "").slice(0, 24), adj: String((p && p.adj) || "").slice(0, 16) };
      });
    }
    if (Object.prototype.toString.call(raw.items) === "[object Array]") {
      out.items = raw.items.slice(0, 60).map(function (it) {
        it = it || {};
        var shared = out.people.map(function (_, i) {
          return Object.prototype.toString.call(it.shared) === "[object Array]" ? !!it.shared[i] : true;
        });
        return { name: String(it.name || "").slice(0, 40), price: String(it.price || ""), shared: shared };
      });
    }
    return out;
  }
  function loadBill() {
    billState.bill = normalizeBill(MA.storeGet(BILL_KEY, null));
  }
  function saveBill() { MA.storeSet(BILL_KEY, billState.bill); }
  function parseNum(s) {
    var n = MA.parseNumLocal(s == null ? "" : s);
    return isNaN(n) ? 0 : n;
  }
  function money(v) { return MA.fmtNum(v, 2); }
  function curLabel() {
    var c = billState.bill.currency;
    for (var i = 0; i < CURRENCIES.length; i++) if (CURRENCIES[i].id === c) return t(CURRENCIES[i].key);
    return "";
  }
  function personLabel(i) {
    var p = billState.bill.people[i];
    var nm = p && p.name ? p.name.trim() : "";
    return nm || t("billPersonN", { n: fmtInt(i + 1) });
  }

  function ensurePeople(n) {
    var b = billState.bill;
    while (b.people.length < n) b.people.push({ name: "", adj: "" });
    if (b.people.length > n) b.people.length = n;
    b.items.forEach(function (it) {
      while (it.shared.length < n) it.shared.push(true);
      if (it.shared.length > n) it.shared.length = n;
    });
  }
  function ensureItems() {
    var b = billState.bill;
    if (b.mode !== "itemized") return;
    if (!b.items.length) {
      b.items.push({ name: "", price: "", shared: b.people.map(function () { return true; }) });
    }
  }

  function renderBillItems() {
    var box = document.getElementById("billItems");
    if (!box) return;
    box.textContent = "";
    billState.bill.items.forEach(function (it, idx) {
      var row = document.createElement("div");
      row.className = "bill-item";
      var top = document.createElement("div");
      top.className = "bill-item-top";
      var name = document.createElement("input");
      name.className = "input item-name";
      name.type = "text";
      name.maxLength = 40;
      name.placeholder = t("billItemName");
      name.value = it.name;
      name.setAttribute("data-iname", String(idx));
      name.addEventListener("input", function () { it.name = name.value; saveBill(); });
      var price = document.createElement("input");
      price.className = "input item-price";
      price.type = "text";
      price.inputMode = "decimal";
      price.placeholder = t("billItemPrice");
      price.value = it.price;
      price.dir = "ltr";
      price.setAttribute("data-iprice", String(idx));
      price.addEventListener("input", function () { it.price = price.value; calcBill(); saveBill(); });
      var del = document.createElement("button");
      del.type = "button";
      del.className = "mini-btn item-del";
      del.textContent = "×";
      del.setAttribute("data-idel", String(idx));
      del.setAttribute("aria-label", t("delete"));
      del.addEventListener("click", function () {
        billState.bill.items.splice(idx, 1);
        if (!billState.bill.items.length) ensureItems();
        renderBill();
        saveBill();
      });
      top.appendChild(name);
      top.appendChild(price);
      top.appendChild(del);

      var lbl = document.createElement("span");
      lbl.className = "sharers-label";
      lbl.textContent = t("billSharers");
      var chips = document.createElement("div");
      chips.className = "chips item-sharers";
      billState.bill.people.forEach(function (p, pi) {
        var chip = document.createElement("button");
        chip.type = "button";
        chip.className = "chip";
        chip.setAttribute("aria-pressed", String(!!it.shared[pi]));
        chip.setAttribute("data-ishare", String(idx) + ":" + String(pi));
        chip.textContent = personLabel(pi);
        chip.addEventListener("click", function () {
          it.shared[pi] = !it.shared[pi];
          chip.setAttribute("aria-pressed", String(it.shared[pi]));
          calcBill();
          saveBill();
        });
        chips.appendChild(chip);
      });
      row.appendChild(top);
      row.appendChild(lbl);
      row.appendChild(chips);
      box.appendChild(row);
    });
  }

  function renderBillPeople() {
    var box = document.getElementById("billPeopleResults");
    if (!box) return;
    box.textContent = "";
    billState.bill.people.forEach(function (p, i) {
      var row = document.createElement("div");
      row.className = "person-row";
      var top = document.createElement("div");
      top.className = "pr-top";
      var name = document.createElement("input");
      name.className = "input pr-name-input";
      name.type = "text";
      name.maxLength = 24;
      name.placeholder = t("billPersonN", { n: fmtInt(i + 1) });
      name.value = p.name;
      name.setAttribute("data-pname", String(i));
      name.setAttribute("aria-label", t("billPersonName", { n: fmtInt(i + 1) }));
      name.addEventListener("input", function () { p.name = name.value; updateSharerLabels(); calcBill(); saveBill(); });
      var fin = document.createElement("span");
      fin.className = "pr-final";
      fin.setAttribute("data-final", String(i));
      fin.textContent = "…";
      top.appendChild(name);
      top.appendChild(fin);

      var sub = document.createElement("div");
      sub.className = "pr-sub";
      var baseWrap = document.createElement("span");
      baseWrap.textContent = t("billBase") + ": ";
      var baseVal = document.createElement("b");
      baseVal.setAttribute("data-base", String(i));
      baseVal.textContent = "…";
      baseWrap.appendChild(baseVal);
      var adjWrap = document.createElement("span");
      adjWrap.className = "pr-adj-wrap";
      var adjLbl = document.createElement("span");
      adjLbl.textContent = t("billAdj") + " ±";
      var adj = document.createElement("input");
      adj.className = "input pr-adj-input";
      adj.type = "text";
      adj.inputMode = "decimal";
      adj.placeholder = "0";
      adj.value = p.adj;
      adj.dir = "ltr";
      adj.setAttribute("data-padj", String(i));
      adj.setAttribute("aria-label", t("billAdj") + " " + t("billPersonN", { n: fmtInt(i + 1) }));
      adj.addEventListener("input", function () { p.adj = adj.value; calcBill(); saveBill(); });
      adjWrap.appendChild(adjLbl);
      adjWrap.appendChild(adj);
      sub.appendChild(baseWrap);
      sub.appendChild(adjWrap);
      row.appendChild(top);
      row.appendChild(sub);
      box.appendChild(row);
    });
  }

  function updateSharerLabels() {
    if (billState.bill.mode !== "itemized") return;
    billState.bill.items.forEach(function (it, idx) {
      billState.bill.people.forEach(function (p, pi) {
        var chip = document.querySelector('[data-ishare="' + idx + ':' + pi + '"]');
        if (chip) chip.textContent = personLabel(pi);
      });
    });
  }

  function calcBill() {
    var b = billState.bill;
    var n = b.people.length;
    var pct = parseNum(b.pct);
    var factor = 1 + pct / 100;
    var bases = [];
    for (var i = 0; i < n; i++) bases.push(0);
    var totalBefore = 0;
    if (b.mode === "equal") {
      totalBefore = parseNum(b.amount);
      var equalEach = n ? totalBefore / n : 0;
      for (var q = 0; q < n; q++) bases[q] = equalEach;
    } else {
      b.items.forEach(function (it) {
        var price = parseNum(it.price);
        totalBefore += price;
        var sharers = [];
        for (var j = 0; j < n; j++) if (it.shared[j]) sharers.push(j);
        if (!sharers.length) for (var j2 = 0; j2 < n; j2++) sharers.push(j2);
        var part = price / sharers.length;
        sharers.forEach(function (k) { bases[k] += part; });
      });
    }
    var grand = 0;
    for (var k = 0; k < n; k++) { bases[k] = bases[k] * factor; grand += bases[k]; }
    var finals = [];
    var adjTotal = 0;
    for (var k2 = 0; k2 < n; k2++) {
      var adj = parseNum(b.people[k2].adj);
      adjTotal += adj;
      var fin = bases[k2] + adj;
      finals.push(fin);
      setTextSel('[data-base="' + k2 + '"]', money(bases[k2]));
      setTextSel('[data-final="' + k2 + '"]', money(fin));
    }
    setTextById("billGrand", money(grand) + " " + curLabel());
    var eachRow = document.getElementById("billEachRow");
    var eachEl = document.getElementById("billEach");
    if (b.mode === "equal") {
      eachRow.hidden = false;
      eachEl.textContent = money(n ? grand / n : 0) + " " + curLabel();
    } else {
      eachRow.hidden = true;
    }
    billState.last = { totalBefore: totalBefore, pct: pct, grand: grand, adjTotal: adjTotal, bases: bases.slice(), finals: finals };
  }

  function renderBill() {
    var b = billState.bill;
    document.querySelectorAll("#billModeSeg [data-bmode]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-bmode") === b.mode));
    });
    var curSel = document.getElementById("billCurrency");
    curSel.textContent = "";
    CURRENCIES.forEach(function (c) {
      var o = document.createElement("option");
      o.value = c.id;
      o.textContent = t(c.key);
      curSel.appendChild(o);
    });
    curSel.value = b.currency;
    document.getElementById("billAmountField").hidden = b.mode === "itemized";
    document.getElementById("billAmount").value = b.amount;
    document.getElementById("billPct").value = b.pct;
    setTextById("billPeopleVal", fmtInt(b.people.length));
    document.getElementById("billItemsCard").hidden = b.mode !== "itemized";
    if (b.mode === "itemized") renderBillItems();
    renderBillPeople();
    calcBill();
  }

  function copyBillSummary() {
    calcBill();
    var b = billState.bill;
    var cur = curLabel();
    var lines = [t("billSummaryHead"), t("billSummaryGrand", { x: money(billState.last.grand) + " " + cur })];
    b.people.forEach(function (p, i) {
      lines.push(t("billSummaryLine", { name: personLabel(i), x: money(billState.last.finals[i]) + " " + cur }));
    });
    MA.copyText(lines.join("\n")).then(function (ok) { if (ok) MA.toast(t("copied")); });
  }

  /* =====================================================================
     Tabs & init
     ===================================================================== */
  var activeTab = "qr";
  function setTab(tab) {
    activeTab = tab;
    document.querySelectorAll("#mainTabs [data-tab]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-tab") === tab));
    });
    ["qr", "pwd", "clock", "bill"].forEach(function (id) {
      var p = document.getElementById("panel" + id.charAt(0).toUpperCase() + id.slice(1));
      if (p) p.hidden = id !== tab;
    });
    try { localStorage.setItem("toolbox:tab", tab); } catch (e) {}
    if (tab === "clock") tickClocks();
  }

  function renderAll() {
    updateQr();
    renderPwdTool();
    renderClocks();
    renderBill();
  }

  function init() {
    loadClock();
    loadBill();
    ensureItems();

    // Tabs
    document.querySelectorAll("#mainTabs [data-tab]").forEach(function (b) {
      b.addEventListener("click", function () { setTab(b.getAttribute("data-tab")); });
    });
    try { var st = localStorage.getItem("toolbox:tab"); if (st === "pwd" || st === "clock" || st === "bill" || st === "qr") activeTab = st; } catch (e) {}

    // QR events
    document.querySelectorAll("#qrModeSeg [data-qrmode]").forEach(function (b) {
      b.addEventListener("click", function () { setQrMode(b.getAttribute("data-qrmode")); });
    });
    document.getElementById("qrText").addEventListener("input", updateQr);
    document.getElementById("wifiSsid").addEventListener("input", updateQr);
    document.getElementById("wifiPass").addEventListener("input", updateQr);
    document.getElementById("wifiEnc").addEventListener("change", updateQr);
    document.getElementById("wifiHidden").addEventListener("change", updateQr);
    document.getElementById("qrEcc").addEventListener("change", function (e) { qrState.ecc = e.target.value; updateQr(); });
    document.getElementById("qrPngBtn").addEventListener("click", downloadQrPng);
    document.getElementById("qrSvgBtn").addEventListener("click", downloadQrSvg);

    // Password events
    document.getElementById("pwdLen").addEventListener("input", function (e) {
      pwdState.len = Math.max(6, Math.min(64, parseInt(e.target.value, 10) || 16));
      generatePassword(false);
    });
    function bindPwdToggle(id, prop) {
      document.getElementById(id).addEventListener("change", function (e) {
        pwdState[prop] = e.target.checked;
        generatePassword(false);
      });
    }
    bindPwdToggle("pwdUpper", "upper");
    bindPwdToggle("pwdLower", "lower");
    bindPwdToggle("pwdDigits", "digits");
    bindPwdToggle("pwdSymbols", "symbols");
    bindPwdToggle("pwdNoAmb", "noAmb");
    document.getElementById("pwdGenBtn").addEventListener("click", function () { generatePassword(true); });
    document.getElementById("pwdCopyBtn").addEventListener("click", copyCurrentPassword);
    document.getElementById("pwdCopyBtn2").addEventListener("click", copyCurrentPassword);
    document.getElementById("pwdHistClear").addEventListener("click", function () { pwdState.history = []; renderPwdHistory(); });

    // Clock events
    document.getElementById("cityAddBtn").addEventListener("click", openCitySheet);
    document.getElementById("citySearch").addEventListener("input", renderCityList);
    document.getElementById("cityBackdrop").addEventListener("click", function (e) { if (e.target === this) closeCitySheet(); });

    // Bill events
    document.querySelectorAll("#billModeSeg [data-bmode]").forEach(function (b) {
      b.addEventListener("click", function () {
        billState.bill.mode = b.getAttribute("data-bmode");
        ensureItems();
        renderBill();
        saveBill();
      });
    });
    document.getElementById("billCurrency").addEventListener("change", function (e) { billState.bill.currency = e.target.value; calcBill(); saveBill(); });
    document.getElementById("billAmount").addEventListener("input", function (e) { billState.bill.amount = e.target.value; calcBill(); saveBill(); });
    document.getElementById("billPct").addEventListener("input", function (e) { billState.bill.pct = e.target.value; calcBill(); saveBill(); });
    document.getElementById("billMinus").addEventListener("click", function () {
      var n = billState.bill.people.length;
      if (n <= 1) return;
      ensurePeople(n - 1);
      renderBill(); saveBill();
    });
    document.getElementById("billPlus").addEventListener("click", function () {
      var n = billState.bill.people.length;
      if (n >= 24) return;
      ensurePeople(n + 1);
      renderBill(); saveBill();
    });
    document.getElementById("billAddItem").addEventListener("click", function () {
      billState.bill.items.push({ name: "", price: "", shared: billState.bill.people.map(function () { return true; }) });
      renderBill(); saveBill();
    });
    document.getElementById("billCopyBtn").addEventListener("click", copyBillSummary);

    // Live clocks
    setInterval(function () { if (activeTab === "clock") tickClocks(); }, 1000);

    MA.initTheme();
    MA.initLang(function () { renderAll(); });
    setQrMode(qrState.mode);
    setTab(activeTab);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

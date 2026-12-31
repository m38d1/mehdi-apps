(function () {
  "use strict";

  var I18N_DICT = {
    appTitle: ["ماشین‌حساب و تبدیل واحد", "Unit Calc & Converter", "الحاسبة ومحوّل الوحدات", "计算器与单位换算"],
    appSub: ["حساب سریع و تبدیل واحدها، آفلاین", "Quick math & unit conversion, offline", "حساب سريع وتحويل الوحدات، دون إنترنت", "快速计算与单位换算，离线可用"],
    madeBy: ["توسعه داده شده توسط مهدی عسکری · @m38d1", "Developed by Mehdi Askari · @m38d1", "تم التطوير بواسطة مهدي عسكري · @m38d1", "由 Mehdi Askari 开发 · @m38d1"],
    tabCalc: ["ماشین‌حساب", "Calculator", "الحاسبة", "计算器"],
    tabUnits: ["تبدیل واحد", "Unit Converter", "تحويل الوحدات", "单位换算"],
    keyOpen: ["پرانتز باز", "Open parenthesis", "قوس فتح", "左括号"],
    keyClose: ["پرانتز بسته", "Close parenthesis", "قوس إغلاق", "右括号"],
    keySqrt: ["جذر", "Square root", "جذر تربيعي", "平方根"],
    keySquare: ["توان دو", "Square", "التربيع", "平方"],
    keyClear: ["پاک کردن", "Clear", "مسح", "清除"],
    keyBack: ["حذف آخرین رقم", "Backspace", "حذف", "退格"],
    keyPercent: ["درصد", "Percent", "نسبة مئوية", "百分比"],
    keyDivide: ["تقسیم", "Divide", "قسمة", "除"],
    keyMultiply: ["ضرب", "Multiply", "ضرب", "乘"],
    keyMinus: ["منها", "Minus", "طرح", "减"],
    keyPlus: ["جمع", "Plus", "جمع", "加"],
    keySign: ["تغییر علامت", "Toggle sign", "تغيير الإشارة", "正负号"],
    keyDecimal: ["اعشار", "Decimal point", "الفاصلة العشرية", "小数点"],
    keyEquals: ["مساوی", "Equals", "يساوي", "等于"],
    historyTitle: ["تاریخچه", "History", "السجل", "历史记录"],
    clearHistory: ["پاک کردن تاریخچه", "Clear history", "مسح السجل", "清空历史"],
    historyEmpty: ["هنوز محاسبه‌ای انجام نشده. اولین عبارتت را حساب کن!", "No calculations yet. Try your first expression!", "لا توجد عمليات بعد. جرّب أول تعبير لك!", "还没有计算记录，试试第一条算式吧！"],
    historyTapHint: ["برای استفادهٔ دوباره روی هر مورد بزن", "Tap an item to reuse its result", "المس أي عنصر لإعادة استخدام النتيجة", "点按条目可复用结果"],
    delAria: ["حذف", "Delete", "حذف", "删除"],
    calcInvalid: ["عبارت نامعتبر است", "Invalid expression", "تعبير غير صالح", "表达式无效"],
    copied: ["کپی شد", "Copied", "تم النسخ", "已复制"],
    calcHint: ["نتیجه به‌صورت زنده محاسبه می‌شود", "The result updates live", "تتحدث النتيجة مباشرة", "结果实时计算"],
    fromLabel: ["از", "From", "من", "从"],
    toLabel: ["به", "To", "إلى", "到"],
    swapAria: ["جابه‌جایی واحدها", "Swap units", "تبديل الوحدتين", "交换单位"],
    valueAria: ["مقدار", "Value", "القيمة", "数值"],
    resultAria: ["نتیجه", "Result", "النتيجة", "结果"],
    copy: ["کپی", "Copy", "نسخ", "复制"],
    convHint: ["مقدار را در هر کدام از خانه‌ها وارد کن؛ طرف دیگر بلافاصله محاسبه می‌شود.", "Type a value in either box — the other side updates instantly.", "أدخل القيمة في أي مربع وسيتحدّث الجانب الآخر فورًا.", "在任意一栏输入数值，另一栏即时换算。"],
    unitOne: ["1 {a} = {b} {c}", "1 {a} = {b} {c}", "1 {a} = {b} {c}", "1 {a} = {b} {c}"],
    catLength: ["طول", "Length", "الطول", "长度"],
    catMass: ["وزن و جرم", "Mass & Weight", "الكتلة والوزن", "重量与质量"],
    catTemp: ["دما", "Temperature", "درجة الحرارة", "温度"],
    catArea: ["مساحت", "Area", "المساحة", "面积"],
    catVolume: ["حجم", "Volume", "الحجم", "体积"],
    catSpeed: ["سرعت", "Speed", "السرعة", "速度"],
    catData: ["حافظهٔ داده", "Data storage", "مساحة البيانات", "数据存储"],
    catTime: ["زمان", "Time", "الزمن", "时间"]
  };
  window.I18N_DICT = I18N_DICT;

  var MA = window.MA;
  var t = window.t;

  /* ================= Units ================= */
  function U(id, f, names, sym) { return { id: id, f: f, n: names, s: sym }; }

  var CATEGORIES = [
    {
      id: "length", key: "catLength", defaults: ["m", "ft"], units: [
        U("mm", 0.001, ["میلی‌متر", "Millimeter", "مليمتر", "毫米"], "mm"),
        U("cm", 0.01, ["سانتی‌متر", "Centimeter", "سنتيمتر", "厘米"], "cm"),
        U("m", 1, ["متر", "Meter", "متر", "米"], "m"),
        U("km", 1000, ["کیلومتر", "Kilometer", "كيلومتر", "千米"], "km"),
        U("in", 0.0254, ["اینچ", "Inch", "بوصة", "英寸"], "in"),
        U("ft", 0.3048, ["فوت", "Foot", "قدم", "英尺"], "ft"),
        U("yd", 0.9144, ["یارد", "Yard", "يارد", "码"], "yd"),
        U("mi", 1609.344, ["مایل", "Mile", "ميل", "英里"], "mi"),
        U("nmi", 1852, ["مایل دریایی", "Nautical mile", "ميل بحري", "海里"], "nmi"),
        U("farsakh", 6240, ["فرسنگ", "Farsakh", "فرسخ", "法尔萨赫"], "farsakh")
      ]
    },
    {
      id: "mass", key: "catMass", defaults: ["kg", "lb"], units: [
        U("mg", 0.001, ["میلی‌گرم", "Milligram", "مليغرام", "毫克"], "mg"),
        U("g", 1, ["گرم", "Gram", "غرام", "克"], "g"),
        U("kg", 1000, ["کیلوگرم", "Kilogram", "كيلوغرام", "千克"], "kg"),
        U("ton", 1000000, ["تن", "Metric ton", "طن", "吨"], "t"),
        U("oz", 28.349523125, ["اونس", "Ounce", "أونصة", "盎司"], "oz"),
        U("lb", 453.59237, ["پوند", "Pound", "رطل", "磅"], "lb"),
        U("mesghal", 4.6083, ["مثقال", "Mesghal (Persian)", "مثقال (فارسي)", "米斯卡尔（波斯）"], "mesghal"),
        U("sot", 0.1920125, ["سوت", "Sot (1/24 mesghal)", "سوت (1/24 مثقال)", "索特（1/24米斯卡尔）"], "sot")
      ]
    },
    {
      id: "temp", key: "catTemp", defaults: ["c", "f"], units: [
        { id: "c", n: ["سلسیوس", "Celsius", "مئوية", "摄氏度"], s: "°C", toBase: function (v) { return v; }, fromBase: function (v) { return v; } },
        { id: "f", n: ["فارنهایت", "Fahrenheit", "فهرنهايت", "华氏度"], s: "°F", toBase: function (v) { return (v - 32) * 5 / 9; }, fromBase: function (v) { return v * 9 / 5 + 32; } },
        { id: "k", n: ["کلوین", "Kelvin", "كلفن", "开尔文"], s: "K", toBase: function (v) { return v - 273.15; }, fromBase: function (v) { return v + 273.15; } }
      ]
    },
    {
      id: "area", key: "catArea", defaults: ["m2", "ft2"], units: [
        U("mm2", 0.000001, ["میلی‌متر مربع", "Square millimeter", "مليمتر مربع", "平方毫米"], "mm²"),
        U("cm2", 0.0001, ["سانتی‌متر مربع", "Square centimeter", "سنتيمتر مربع", "平方厘米"], "cm²"),
        U("m2", 1, ["متر مربع", "Square meter", "متر مربع", "平方米"], "m²"),
        U("km2", 1000000, ["کیلومتر مربع", "Square kilometer", "كيلومتر مربع", "平方千米"], "km²"),
        U("ha", 10000, ["هکتار", "Hectare", "هكتار", "公顷"], "ha"),
        U("ft2", 0.09290304, ["فوت مربع", "Square foot", "قدم مربع", "平方英尺"], "ft²"),
        U("yd2", 0.83612736, ["یارد مربع", "Square yard", "يارد مربع", "平方码"], "yd²"),
        U("acre", 4046.8564224, ["جریب", "Acre", "فدان", "英亩"], "acre"),
        U("mi2", 2589988.110336, ["مایل مربع", "Square mile", "ميل مربع", "平方英里"], "mi²")
      ]
    },
    {
      id: "volume", key: "catVolume", defaults: ["l", "galus"], units: [
        U("ml", 0.001, ["میلی‌لیتر", "Milliliter", "مليلتر", "毫升"], "mL"),
        U("l", 1, ["لیتر", "Liter", "لتر", "升"], "L"),
        U("m3", 1000, ["متر مکعب", "Cubic meter", "متر مكعب", "立方米"], "m³"),
        U("cm3", 0.001, ["سانتی‌متر مکعب", "Cubic centimeter", "سنتيمتر مكعب", "立方厘米"], "cm³"),
        U("tsp", 0.00492892159375, ["قاشق چای‌خوری", "Teaspoon", "ملعقة صغيرة", "茶匙"], "tsp"),
        U("tbsp", 0.01478676478125, ["قاشق غذاخوری", "Tablespoon", "ملعقة كبيرة", "汤匙"], "tbsp"),
        U("floz", 0.0295735295625, ["اونس مایع", "Fluid ounce (US)", "أونصة سائلة", "液量盎司"], "fl oz"),
        U("cup", 0.2365882365, ["پیمانه", "Cup (US)", "كوب", "杯"], "cup"),
        U("pint", 0.473176473, ["پاینت", "Pint (US)", "باينت", "品脱"], "pt"),
        U("galus", 3.785411784, ["گالن آمریکا", "Gallon (US)", "غالون أمريكي", "加仑（美）"], "gal"),
        U("galu", 4.54609, ["گالن انگلیس", "Gallon (UK)", "غالون بريطاني", "加仑（英）"], "gal UK")
      ]
    },
    {
      id: "speed", key: "catSpeed", defaults: ["kmh", "mph"], units: [
        U("mps", 1, ["متر بر ثانیه", "Meter per second", "متر في الثانية", "米/秒"], "m/s"),
        U("kmh", 1 / 3.6, ["کیلومتر بر ساعت", "Kilometer per hour", "كيلومتر في الساعة", "千米/时"], "km/h"),
        U("mph", 0.44704, ["مایل بر ساعت", "Mile per hour", "ميل في الساعة", "英里/时"], "mph"),
        U("knot", 0.5144444444444445, ["گره دریایی", "Knot", "عقدة", "节"], "kn"),
        U("fps", 0.3048, ["فوت بر ثانیه", "Foot per second", "قدم في الثانية", "英尺/秒"], "ft/s"),
        U("mach", 340.29, ["ماخ", "Mach", "ماخ", "马赫"], "Mach")
      ]
    },
    {
      id: "data", key: "catData", defaults: ["mb", "gb"], units: [
        U("bit", 0.125, ["بیت", "Bit", "بت", "比特"], "bit"),
        U("byte", 1, ["بایت", "Byte", "بايت", "字节"], "B"),
        U("kb", 1024, ["کیلوبایت", "Kilobyte", "كيلوبايت", "千字节"], "KB"),
        U("mb", 1048576, ["مگابایت", "Megabyte", "ميجابايت", "兆字节"], "MB"),
        U("gb", 1073741824, ["گیگابایت", "Gigabyte", "جيجابايت", "吉字节"], "GB"),
        U("tb", 1099511627776, ["ترابایت", "Terabyte", "تيرابايت", "太字节"], "TB"),
        U("pb", 1125899906842624, ["پتابایت", "Petabyte", "بيتابايت", "拍字节"], "PB")
      ]
    },
    {
      id: "time", key: "catTime", defaults: ["h", "min"], units: [
        U("tms", 0.001, ["میلی‌ثانیه", "Millisecond", "ميلي ثانية", "毫秒"], "ms"),
        U("ts", 1, ["ثانیه", "Second", "ثانية", "秒"], "s"),
        U("tmin", 60, ["دقیقه", "Minute", "دقيقة", "分钟"], "min"),
        U("th", 3600, ["ساعت", "Hour", "ساعة", "小时"], "h"),
        U("tday", 86400, ["روز", "Day", "يوم", "天"], "day"),
        U("tweek", 604800, ["هفته", "Week", "أسبوع", "周"], "week"),
        U("tmonth", 2629800, ["ماه", "Month", "شهر", "月"], "month"),
        U("tyear", 31557600, ["سال", "Year", "سنة", "年"], "year")
      ]
    }
  ];

  function catById(id) { for (var i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].id === id) return CATEGORIES[i]; return null; }
  function unitById(cat, id) { for (var i = 0; i < cat.units.length; i++) if (cat.units[i].id === id) return cat.units[i]; return null; }
  function toBase(u, v) { return u.toBase ? u.toBase(v) : v * u.f; }
  function fromBase(u, v) { return u.fromBase ? u.fromBase(v) : v / u.f; }

  /* ================= Calculator ================= */
  var calc = { expr: "", resultShown: false, lastResult: null };
  var history = [];

  function rawNum(v) {
    if (!isFinite(v)) return "0";
    return String(Number(v.toPrecision(12)));
  }

  function fmtCalc(v) {
    if (typeof v !== "number" || !isFinite(v)) return "—";
    if (Math.abs(v) < 1e-12) v = 0;
    var abs = Math.abs(v);
    var lang = MA.getLang();
    var sep = (lang === "fa" || lang === "ar") ? "\u066C" : ",";
    var dec = (lang === "fa" || lang === "ar") ? "\u066B" : ".";
    if (abs >= 1e12 || (abs > 0 && abs < 1e-9)) {
      var es = expDisplay(v).replace(/\./g, dec);
      return MA.localizeDigits(es);
    }
    var rounded = Number(v.toPrecision(12));
    var s = String(rounded);
    var neg = s.charAt(0) === "-";
    if (neg) s = s.slice(1);
    var parts = s.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, sep);
    var out = parts.length > 1 ? parts[0] + dec + parts[1] : parts[0];
    return (neg ? "−" : "") + MA.localizeDigits(out);
  }

  function expDisplay(v) {
    var parts = v.toExponential(6).split("e");
    var mant = parts[0].replace(/\.?0+$/, "");
    var ex = parts[1];
    var sign = ex.charAt(0) === "-" ? "−" : "";
    var digits = ex.replace(/^[+-]/, "").replace(/^0+/, "") || "0";
    return (mant.charAt(0) === "-" ? "−" + mant.slice(1) : mant) + "×10^" + sign + digits;
  }

  function displayExpr(src) {
    var s = src
      .replace(/sqrt\(/g, "√(")
      .replace(/\*/g, "×")
      .replace(/\//g, "÷")
      .replace(/-/g, "−")
      .replace(/\^2/g, "²")
      .replace(/\^/g, "^");
    var lang = MA.getLang();
    s = s.replace(/\./g, (lang === "fa" || lang === "ar") ? "\u066B" : ".");
    return MA.localizeDigits(s);
  }

  /* Safe recursive-descent evaluator: + − * / ^, parentheses, sqrt(), postfix %, unary minus. */
  function evalExpr(src) {
    var s = String(src);
    var i = 0, n = s.length;
    function skip() { while (i < n && s.charAt(i) === " ") i++; }
    function parseAddSub() {
      var left = parseMulDiv();
      if (!left) return null;
      for (;;) {
        skip();
        var c = s.charAt(i);
        if (c === "+" || c === "-") {
          i++;
          var right = parseMulDiv();
          if (!right) return null;
          var rv = (right.pctBase != null && left.pctBase == null) ? left.v * (right.pctBase / 100) : right.v;
          left = { v: c === "+" ? left.v + rv : left.v - rv, pctBase: null };
        } else break;
      }
      return left;
    }
    function parseMulDiv() {
      var left = parseUnary();
      if (!left) return null;
      for (;;) {
        skip();
        var c = s.charAt(i);
        if (c === "*" || c === "/") {
          i++;
          var right = parseUnary();
          if (!right) return null;
          if (c === "*") left = { v: left.v * right.v, pctBase: null };
          else { if (right.v === 0) return null; left = { v: left.v / right.v, pctBase: null }; }
        } else break;
      }
      return left;
    }
    function parseUnary() {
      skip();
      var c = s.charAt(i);
      if (c === "-") { i++; var u = parseUnary(); if (!u) return null; return { v: -u.v, pctBase: null }; }
      if (c === "+") { i++; return parseUnary(); }
      return parsePower();
    }
    function parsePower() {
      var base = parsePostfix();
      if (!base) return null;
      skip();
      if (s.charAt(i) === "^") {
        i++;
        var exp = parseUnary();
        if (!exp) return null;
        var v = Math.pow(base.v, exp.v);
        if (!isFinite(v)) return null;
        return { v: v, pctBase: null };
      }
      return base;
    }
    function parsePostfix() {
      var atom = parseAtom();
      if (!atom) return null;
      skip();
      if (s.charAt(i) === "%") { i++; return { v: atom.v / 100, pctBase: atom.v }; }
      return atom;
    }
    function parseAtom() {
      skip();
      if (i >= n) return null;
      var c = s.charAt(i);
      if (c === "(") {
        i++;
        var e = parseAddSub();
        if (!e) return null;
        skip();
        if (s.charAt(i) !== ")") return null;
        i++;
        return { v: e.v, pctBase: null };
      }
      if (s.substr(i, 5) === "sqrt(") {
        i += 5;
        var e2 = parseAddSub();
        if (!e2) return null;
        skip();
        if (s.charAt(i) !== ")") return null;
        i++;
        if (e2.v < 0) return null;
        return { v: Math.sqrt(e2.v), pctBase: null };
      }
      var m = /^(\d+(\.\d*)?|\.\d+)/.exec(s.slice(i));
      if (m) { i += m[0].length; return { v: parseFloat(m[0]), pctBase: null }; }
      return null;
    }
    var res = parseAddSub();
    if (!res) return null;
    skip();
    if (i !== n) return null;
    if (!isFinite(res.v)) return null;
    return res.v;
  }

  function countChar(s, c) {
    var k = 0;
    for (var i = 0; i < s.length; i++) if (s.charAt(i) === c) k++;
    return k;
  }

  var invalidTimer = null;
  function flashInvalid() {
    var valEl = document.getElementById("calcValue");
    valEl.textContent = t("calcInvalid");
    valEl.className = "calc-value err";
    if (invalidTimer) clearTimeout(invalidTimer);
    invalidTimer = setTimeout(function () { invalidTimer = null; renderCalc(); }, 1100);
  }

  function renderCalc() {
    var exprEl = document.getElementById("calcExpr");
    var valEl = document.getElementById("calcValue");
    if (!exprEl || !valEl) return;
    if (calc.resultShown) {
      exprEl.textContent = displayExpr(calc.expr) + " =";
      valEl.textContent = fmtCalc(calc.lastResult);
      valEl.className = "calc-value";
    } else if (calc.expr === "") {
      exprEl.textContent = "0";
      valEl.textContent = "0";
      valEl.className = "calc-value";
    } else {
      exprEl.textContent = displayExpr(calc.expr);
      var v = evalExpr(calc.expr);
      valEl.textContent = v == null ? "…" : fmtCalc(v);
      valEl.className = "calc-value preview";
    }
    exprEl.scrollLeft = exprEl.scrollWidth;
    valEl.scrollLeft = valEl.scrollWidth;
  }

  function toggleSign() {
    if (calc.resultShown) {
      calc.expr = rawNum(-calc.lastResult);
      calc.resultShown = false;
      return;
    }
    var e = calc.expr;
    if (e === "") { calc.expr = "-"; return; }
    if (/[0-9.)%]$/.test(e)) {
      var i = e.length - 1, depth = 0;
      while (i >= 0) {
        var ch = e.charAt(i);
        if (ch === ")") depth++;
        else if (ch === "(") { if (depth === 0) break; depth--; }
        else if (depth === 0 && "+-*/^".indexOf(ch) >= 0) {
          if (ch === "-" && (i === 0 || "+-*/^(".indexOf(e.charAt(i - 1)) >= 0)) { i--; continue; }
          break;
        }
        i--;
      }
      var start = i + 1;
      if (e.charAt(start) === "-") e = e.slice(0, start) + e.slice(start + 1);
      else e = e.slice(0, start) + "-" + e.slice(start);
      calc.expr = e;
    } else if (/[+\-*/^(]$/.test(e)) {
      if (e.slice(-1) === "-") calc.expr = e.slice(0, -1);
      else calc.expr = e + "-";
    }
  }

  function press(k) {
    if (k === "C") {
      calc.expr = ""; calc.resultShown = false; calc.lastResult = null;
      renderCalc(); return;
    }
    if (k === "BS") {
      if (calc.resultShown) { calc.resultShown = false; calc.expr = ""; calc.lastResult = null; }
      else if (calc.expr.slice(-5) === "sqrt(") calc.expr = calc.expr.slice(0, -5);
      else calc.expr = calc.expr.slice(0, -1);
      renderCalc(); return;
    }
    if (k === "=") {
      if (calc.resultShown || !calc.expr) return;
      var v = evalExpr(calc.expr);
      if (v == null) { flashInvalid(); return; }
      calc.lastResult = v;
      calc.resultShown = true;
      addHistory(calc.expr, v);
      renderCalc(); return;
    }
    if (k === "NEG") { toggleSign(); renderCalc(); return; }
    if (k === "(" || k === "sqrt(") {
      if (calc.resultShown) { calc.expr = k; calc.resultShown = false; }
      else if (/[0-9.)%]$/.test(calc.expr)) calc.expr += "*" + k;
      else calc.expr += k;
      renderCalc(); return;
    }
    if (k === "^2") {
      if (calc.resultShown) { calc.expr = rawNum(calc.lastResult) + "^2"; calc.resultShown = false; }
      else if (/[0-9.)%]$/.test(calc.expr)) calc.expr += "^2";
      renderCalc(); return;
    }
    if (k === "%") {
      if (calc.resultShown) { calc.expr = rawNum(calc.lastResult) + "%"; calc.resultShown = false; }
      else if (/[0-9.)%]$/.test(calc.expr)) calc.expr += "%";
      renderCalc(); return;
    }
    if (k === ")") {
      if (calc.resultShown) return;
      var open = countChar(calc.expr, "(") - countChar(calc.expr, ")");
      if (open > 0 && /[0-9.)%]$/.test(calc.expr)) calc.expr += ")";
      renderCalc(); return;
    }
    if ("+-*/^".indexOf(k) >= 0 && k !== "") {
      if (calc.resultShown) {
        calc.expr = rawNum(calc.lastResult) + k; calc.resultShown = false;
        renderCalc(); return;
      }
      if (calc.expr === "") { if (k === "-") calc.expr = "-"; renderCalc(); return; }
      var last = calc.expr.slice(-1);
      if (last === "(") { if (k === "-") calc.expr += "-"; renderCalc(); return; }
      if (/[+\-*/^]/.test(last)) {
        if (k === "-" && last !== "-") calc.expr += "-";
        else calc.expr = calc.expr.slice(0, -1) + k;
      } else {
        calc.expr += k;
      }
      renderCalc(); return;
    }
    if (k === ".") {
      if (calc.resultShown) { calc.expr = "0."; calc.resultShown = false; renderCalc(); return; }
      var m = /([0-9.]+)$/.exec(calc.expr);
      if (m && m[1].indexOf(".") >= 0) return;
      if (!m || /[+\-*/^(]$/.test(calc.expr)) calc.expr += "0.";
      else calc.expr += ".";
      renderCalc(); return;
    }
    if (/^[0-9]$/.test(k)) {
      if (calc.resultShown) { calc.expr = k; calc.resultShown = false; }
      else if (/[.)%]$/.test(calc.expr)) calc.expr += "*" + k;
      else calc.expr += k;
      renderCalc(); return;
    }
  }

  /* ----- History ----- */
  var HIST_KEY = "unitcalc:history";

  function loadHistory() {
    var h = MA.storeGet(HIST_KEY, []);
    return Object.prototype.toString.call(h) === "[object Array]" ? h : [];
  }
  function saveHistory() { MA.storeSet(HIST_KEY, history); }

  function addHistory(expr, result) {
    history.unshift({ e: expr, r: result, ts: Date.now() });
    if (history.length > 40) history.length = 40;
    saveHistory();
    renderHistory();
  }

  function renderHistory() {
    var box = document.getElementById("historyList");
    if (!box) return;
    box.textContent = "";
    if (!history.length) {
      var em = document.createElement("div");
      em.className = "empty";
      em.textContent = t("historyEmpty");
      box.appendChild(em);
      return;
    }
    var tip = document.createElement("p");
    tip.className = "hint";
    tip.style.margin = "0 2px 2px";
    tip.textContent = t("historyTapHint");
    box.appendChild(tip);
    history.forEach(function (item, idx) {
      var row = document.createElement("div");
      row.className = "hist-item";
      var main = document.createElement("button");
      main.type = "button";
      main.className = "hist-main";
      var he = document.createElement("span");
      he.className = "he";
      he.textContent = displayExpr(item.e) + " =";
      var hr = document.createElement("span");
      hr.className = "hr";
      hr.textContent = fmtCalc(item.r);
      main.appendChild(he);
      main.appendChild(hr);
      main.addEventListener("click", function () {
        calc.expr = rawNum(item.r);
        calc.resultShown = false;
        calc.lastResult = null;
        renderCalc();
      });
      var del = document.createElement("button");
      del.type = "button";
      del.className = "hist-del";
      del.setAttribute("aria-label", t("delAria"));
      del.innerHTML = '<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
      del.addEventListener("click", function () {
        history.splice(idx, 1);
        saveHistory();
        renderHistory();
      });
      row.appendChild(main);
      row.appendChild(del);
      box.appendChild(row);
    });
  }

  /* ================= Converter ================= */
  var CONV_KEY = "unitcalc:conv";
  var conv = { cat: "length", pairs: {}, fromText: "1", toText: "", lastEdited: "from" };

  function loadConv() {
    var saved = MA.storeGet(CONV_KEY, null);
    if (saved && typeof saved === "object") {
      if (saved.cat && catById(saved.cat)) conv.cat = saved.cat;
      if (saved.pairs && typeof saved.pairs === "object") conv.pairs = saved.pairs;
      if (typeof saved.fromText === "string") conv.fromText = saved.fromText;
      if (typeof saved.toText === "string") conv.toText = saved.toText;
      if (saved.lastEdited === "to") conv.lastEdited = "to";
    }
    CATEGORIES.forEach(function (c) {
      var p = conv.pairs[c.id];
      if (!p || !unitById(c, p[0]) || !unitById(c, p[1])) conv.pairs[c.id] = c.defaults.slice();
    });
  }
  function saveConv() {
    MA.storeSet(CONV_KEY, { cat: conv.cat, pairs: conv.pairs, fromText: conv.fromText, toText: conv.toText, lastEdited: conv.lastEdited });
  }

  function fmtInput(v) {
    if (typeof v !== "number" || !isFinite(v)) return "";
    var abs = Math.abs(v);
    var lang = MA.getLang();
    var dec = (lang === "fa" || lang === "ar") ? "\u066B" : ".";
    var s;
    if (abs !== 0 && (abs >= 1e15 || abs < 1e-9)) {
      s = expDisplay(v);
    } else {
      s = String(Number(v.toPrecision(10)));
      if (s.indexOf("e") >= 0) s = v.toFixed(10).replace(/\.?0+$/, "");
    }
    s = s.replace(/\./g, dec);
    return MA.localizeDigits(s);
  }

  function fillSelects() {
    var cat = catById(conv.cat);
    var pair = conv.pairs[cat.id];
    var fromSel = document.getElementById("unitFrom");
    var toSel = document.getElementById("unitTo");
    [fromSel, toSel].forEach(function (sel) { sel.textContent = ""; });
    cat.units.forEach(function (u) {
      var label = u.n[MA.getLangIdx()] + " (" + u.s + ")";
      var o1 = document.createElement("option");
      o1.value = u.id; o1.textContent = label;
      var o2 = document.createElement("option");
      o2.value = u.id; o2.textContent = label;
      fromSel.appendChild(o1);
      toSel.appendChild(o2);
    });
    fromSel.value = pair[0];
    toSel.value = pair[1];
  }

  function convertFrom() {
    var cat = catById(conv.cat);
    var fromSel = document.getElementById("unitFrom");
    var toSel = document.getElementById("unitTo");
    var fromU = unitById(cat, fromSel.value);
    var toU = unitById(cat, toSel.value);
    var raw = document.getElementById("valFrom").value;
    conv.fromText = raw;
    var n = MA.parseNumLocal(raw);
    var outEl = document.getElementById("valTo");
    if (isNaN(n)) { outEl.value = ""; conv.toText = ""; updateConvLine(); return; }
    var res = fromBase(toU, toBase(fromU, n));
    var s = fmtInput(res);
    outEl.value = s;
    conv.toText = s;
    conv.lastEdited = "from";
    updateConvLine();
    saveConv();
  }

  function convertTo() {
    var cat = catById(conv.cat);
    var fromSel = document.getElementById("unitFrom");
    var toSel = document.getElementById("unitTo");
    var fromU = unitById(cat, fromSel.value);
    var toU = unitById(cat, toSel.value);
    var raw = document.getElementById("valTo").value;
    conv.toText = raw;
    var n = MA.parseNumLocal(raw);
    var outEl = document.getElementById("valFrom");
    if (isNaN(n)) { outEl.value = ""; conv.fromText = ""; updateConvLine(); return; }
    var res = fromBase(fromU, toBase(toU, n));
    var s = fmtInput(res);
    outEl.value = s;
    conv.fromText = s;
    conv.lastEdited = "to";
    updateConvLine();
    saveConv();
  }

  function updateConvLine() {
    var cat = catById(conv.cat);
    var fromU = unitById(cat, document.getElementById("unitFrom").value);
    var toU = unitById(cat, document.getElementById("unitTo").value);
    var line = document.getElementById("convLine");
    if (!fromU || !toU || !line) return;
    var one = fromBase(toU, toBase(fromU, 1));
    line.textContent = t("unitOne", {
      a: fromU.n[MA.getLangIdx()] + " (" + fromU.s + ")",
      b: fmtCalc(one),
      c: toU.n[MA.getLangIdx()] + " (" + toU.s + ")"
    });
  }

  function renderCats() {
    var box = document.getElementById("catChips");
    if (!box) return;
    box.textContent = "";
    CATEGORIES.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-pressed", String(c.id === conv.cat));
      b.setAttribute("data-cat", c.id);
      b.textContent = t(c.key);
      b.addEventListener("click", function () {
        conv.cat = c.id;
        conv.fromText = "1";
        conv.toText = "";
        conv.lastEdited = "from";
        document.getElementById("valFrom").value = "1";
        renderCats();
        fillSelects();
        convertFrom();
        saveConv();
      });
      box.appendChild(b);
    });
  }

  function renderConverter() {
    renderCats();
    fillSelects();
    document.getElementById("valFrom").value = conv.fromText;
    document.getElementById("valTo").value = conv.toText;
    if (conv.lastEdited === "to" && conv.toText !== "") convertTo();
    else convertFrom();
  }

  function swapUnits() {
    var fromSel = document.getElementById("unitFrom");
    var toSel = document.getElementById("unitTo");
    var a = fromSel.value, b = toSel.value;
    fromSel.value = b; toSel.value = a;
    conv.pairs[conv.cat] = [fromSel.value, toSel.value];
    var fEl = document.getElementById("valFrom");
    var tEl = document.getElementById("valTo");
    var tmp = fEl.value;
    fEl.value = tEl.value;
    tEl.value = tmp;
    conv.fromText = fEl.value;
    conv.toText = tEl.value;
    convertFrom();
    saveConv();
  }

  /* ================= Wiring ================= */
  var activeTab = "calc";

  function setTab(tab) {
    activeTab = tab;
    document.querySelectorAll("#mainTabs [data-tab]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-tab") === tab));
    });
    document.getElementById("panelCalc").hidden = tab !== "calc";
    document.getElementById("panelUnits").hidden = tab !== "units";
    try { localStorage.setItem("unitcalc:tab", tab); } catch (e) {}
  }

  function renderAll() {
    renderCalc();
    renderHistory();
    renderConverter();
  }

  function init() {
    loadHistory();
    loadConv();
    try { var savedTab = localStorage.getItem("unitcalc:tab"); if (savedTab === "units") activeTab = "units"; } catch (e) {}

    document.getElementById("calcKeys").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-k]");
      if (!btn) return;
      press(btn.getAttribute("data-k"));
    });

    document.getElementById("clearHistoryBtn").addEventListener("click", function () {
      history = [];
      saveHistory();
      renderHistory();
    });

    document.querySelectorAll("#mainTabs [data-tab]").forEach(function (b) {
      b.addEventListener("click", function () { setTab(b.getAttribute("data-tab")); });
    });

    document.getElementById("unitFrom").addEventListener("change", function () {
      conv.pairs[conv.cat] = [document.getElementById("unitFrom").value, document.getElementById("unitTo").value];
      convertFrom();
    });
    document.getElementById("unitTo").addEventListener("change", function () {
      conv.pairs[conv.cat] = [document.getElementById("unitFrom").value, document.getElementById("unitTo").value];
      convertFrom();
    });
    document.getElementById("valFrom").addEventListener("input", convertFrom);
    document.getElementById("valTo").addEventListener("input", convertTo);
    document.getElementById("swapBtn").addEventListener("click", swapUnits);
    document.getElementById("copyConvBtn").addEventListener("click", function () {
      var v = MA.parseNumLocal(document.getElementById("valTo").value);
      var text = isNaN(v) ? document.getElementById("valTo").value : rawNum(v);
      MA.copyText(text).then(function (ok) { if (ok) MA.toast(t("copied")); });
    });

    document.addEventListener("keydown", function (e) {
      if (activeTab !== "calc") return;
      var tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var k = e.key;
      var map = { "Enter": "=", "=": "=", "Backspace": "BS", "Escape": "C", "Delete": "C", "x": "*", "X": "*", "÷": "/", "×": "*", "−": "-" };
      if (map[k] != null) { e.preventDefault(); press(map[k]); return; }
      if (/^[0-9+\-*/().%^]$/.test(k)) { e.preventDefault(); press(k); return; }
      if (k === "r" || k === "R") { e.preventDefault(); press("sqrt("); return; }
    });

    MA.initTheme();
    MA.initLang(function () { renderAll(); });
    setTab(activeTab);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

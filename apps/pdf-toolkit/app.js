(function () {
  "use strict";

  var I18N_DICT = {
    appTitle: ["جعبه‌ابزار PDF", "Offline PDF Toolkit", "صندوق أدوات PDF", "PDF 工具箱"],
    appSub: ["تصاویر به PDF، ادغام و استخراج صفحات — آفلاین", "Images to PDF, merge & extract pages — offline", "تحويل الصور إلى PDF ودمج واستخراج الصفحات — دون إنترنت", "图片转 PDF、合并与提取页面 — 离线可用"],
    madeBy: ["توسعه داده شده توسط مهدی عسکری · @m38d1", "Developed by Mehdi Askari · @m38d1", "تم التطوير بواسطة مهدي عسكري · @m38d1", "由 Mehdi Askari 开发 · @m38d1"],
    heroTitle: ["PDF ساز و ویرایشگر آفلاین", "Offline PDF maker & editor", "منشئ ومحرّر PDF دون إنترنت", "离线 PDF 制作与编辑"],
    heroSub: ["فایل‌ها از مرورگر خودت خارج نمی‌شوند.", "Your files never leave your browser.", "ملفاتك لا تغادر متصفحك أبدًا.", "文件不会离开你的浏览器。"],
    tabImages: ["تصاویر به PDF", "Images to PDF", "صور إلى PDF", "图片转 PDF"],
    tabMerge: ["ادغام PDF", "Merge PDF", "دمج PDF", "合并 PDF"],
    tabSplit: ["جدا کردن صفحات", "Split pages", "فصل الصفحات", "拆分页面"],

    pickImages: ["انتخاب تصاویر", "Choose images", "اختر الصور", "选择图片"],
    pickImagesHint: ["JPG، PNG یا WebP — می‌توانی چند فایل را یک‌جا انتخاب کنی یا اینجا رها کنی.", "JPG, PNG or WebP — pick several at once or drop them here.", "JPG أو PNG أو WebP — اختر عدة ملفات دفعة واحدة أو أفلتها هنا.", "JPG、PNG 或 WebP——可一次选择多个文件或拖放到这里。"],
    imagesEmpty: ["هنوز تصویری انتخاب نشده.", "No images selected yet.", "لم تُختر صور بعد.", "尚未选择图片。"],
    imgSkipped: ["{n} فایل نامعتبر رد شد", "{n} file(s) were skipped as invalid", "تم تخطي {n} ملفًا غير صالح", "已跳过 {n} 个无效文件"],
    imgTooMany: ["حداکثر {n} تصویر می‌توانی اضافه کنی", "You can add at most {n} images", "يمكنك إضافة {n} صورة كحد أقصى", "最多可添加 {n} 张图片"],
    pageSize: ["اندازهٔ صفحه", "Page size", "حجم الصفحة", "页面尺寸"],
    sizeA4: ["A4", "A4", "A4", "A4"],
    sizeLetter: ["Letter", "Letter", "Letter", "Letter"],
    sizeFit: ["هم‌اندازهٔ تصویر", "Fit to image", "بحجم الصورة", "与图片同尺寸"],
    orientation: ["جهت صفحه", "Orientation", "اتجاه الصفحة", "页面方向"],
    orientAuto: ["خودکار", "Auto", "تلقائي", "自动"],
    orientPortrait: ["عمودی", "Portrait", "عمودي", "纵向"],
    orientLandscape: ["افقی", "Landscape", "أفقي", "横向"],
    margin: ["حاشیه", "Margin", "الهامش", "页边距"],
    marginNone: ["بدون حاشیه", "None", "بدون", "无"],
    marginSmall: ["کم", "Small", "صغير", "小"],
    marginMedium: ["متوسط", "Medium", "متوسط", "中"],
    marginLarge: ["زیاد", "Large", "كبير", "大"],
    makePdf: ["ساخت PDF", "Make PDF", "إنشاء PDF", "生成 PDF"],
    processing: ["در حال پردازش… {a} از {b}", "Processing… {a} of {b}", "جارٍ المعالجة… {a} من {b}", "正在处理… {a}/{b}"],
    pdfReady: ["PDF آماده شد", "PDF is ready", "ملف PDF جاهز", "PDF 已生成"],
    pdfReadyInfo: ["{n} صفحه · {s} کیلوبایت", "{n} pages · {s} KB", "{n} صفحة · {s} كيلوبايت", "{n} 页 · {s} KB"],
    imgErrGeneric: ["ساخت PDF از تصاویر ممکن نشد؛ شاید یکی از فایل‌ها معتبر نباشد", "Could not build the PDF — one of the images may be invalid", "تعذّر إنشاء PDF — ربما إحدى الصور غير صالحة", "无法生成 PDF——可能有图片无效"],
    moveUp: ["بالا", "Move up", "أعلى", "上移"],
    moveDown: ["پایین", "Move down", "أسفل", "下移"],
    remove: ["حذف", "Remove", "إزالة", "移除"],

    pickPdfs: ["افزودن فایل‌های PDF", "Add PDF files", "إضافة ملفات PDF", "添加 PDF 文件"],
    pickPdfsHint: ["چند PDF را پشت سر هم ادغام کن (حداکثر ۳۰ فایل).", "Merge several PDFs in order (up to 30 files).", "ادمج عدة ملفات PDF بالترتيب (حتى 30 ملفًا).", "按顺序合并多个 PDF（最多 30 个文件）。"],
    pdfsEmpty: ["هنوز فایلی اضافه نشده.", "No files added yet.", "لم تُضف ملفات بعد.", "尚未添加文件。"],
    pagesN: ["{n} صفحه", "{n} pages", "{n} صفحة", "{n} 页"],
    pdfReading: ["در حال خواندن…", "Reading…", "جارٍ القراءة…", "正在读取…"],
    mergeBtn: ["ادغام و دانلود PDF", "Merge & download PDF", "دمج وتنزيل PDF", "合并并下载 PDF"],
    mergeReady: ["PDF ادغام‌شده آماده شد", "Merged PDF is ready", "ملف PDF المدمج جاهز", "合并后的 PDF 已生成"],
    mergeInfo: ["{n} صفحه از {f} فایل ادغام شد", "{n} pages merged from {f} file(s)", "دُمجت {n} صفحة من {f} ملفات", "已合并 {f} 个文件，共 {n} 页"],
    mergeNeedOne: ["حداقل یک فایل PDF اضافه کن", "Add at least one PDF file", "أضف ملف PDF واحدًا على الأقل", "请至少添加一个 PDF 文件"],
    mergeFileErr: ["فایل «{name}»: {msg}", "File “{name}”: {msg}", "الملف «{name}»: {msg}", "文件“{name}”：{msg}"],
    tooManyPdfs: ["حداکثر {n} فایل PDF می‌توانی اضافه کنی", "You can add at most {n} PDF files", "يمكنك إضافة {n} ملف PDF كحد أقصى", "最多可添加 {n} 个 PDF 文件"],
    fileTooBig: ["فایل «{name}» بزرگ‌تر از حد مجاز (۱۰۰ مگابایت) است", "“{name}” is larger than the 100 MB limit", "«{name}» أكبر من الحد (100 ميغابايت)", "“{name}” 超过 100 MB 限制"],

    splitPick: ["انتخاب فایل PDF", "Choose a PDF file", "اختر ملف PDF", "选择 PDF 文件"],
    splitPagesInfo: ["{n} صفحه", "{n} pages", "{n} صفحة", "{n} 页"],
    rangeLabel: ["شماره صفحات برای استخراج", "Pages to extract", "الصفحات المطلوب استخراجها", "要提取的页码"],
    rangePh: ["مثلاً 1-3, 5, 7-9", "e.g. 1-3, 5, 7-9", "مثلًا 1-3, 5, 7-9", "例如 1-3, 5, 7-9"],
    rangeAll: ["همه", "All", "الكل", "全部"],
    rangeFirstHalf: ["نیمهٔ اول", "First half", "النصف الأول", "前半部分"],
    rangeSecondHalf: ["نیمهٔ دوم", "Second half", "النصف الثاني", "后半部分"],
    rangeOdd: ["صفحات فرد", "Odd pages", "الصفحات الفردية", "奇数页"],
    rangeEven: ["صفحات زوج", "Even pages", "الصفحات الزوجية", "偶数页"],
    extractBtn: ["استخراج و دانلود PDF", "Extract & download PDF", "استخراج وتنزيل PDF", "提取并下载 PDF"],
    extractReady: ["PDF استخراج‌شده آماده شد", "Extracted PDF is ready", "ملف PDF المستخرج جاهز", "提取的 PDF 已生成"],
    extractInfo: ["{n} صفحه استخراج شد · {s} کیلوبایت", "{n} pages extracted · {s} KB", "استُخرجت {n} صفحة · {s} كيلوبايت", "已提取 {n} 页 · {s} KB"],
    rangeInvalid: ["شماره صفحهٔ معتبر وارد کن (مثلاً 1-3, 5)", "Enter valid page numbers (e.g. 1-3, 5)", "أدخل أرقام صفحات صالحة (مثلًا 1-3, 5)", "请输入有效的页码（如 1-3, 5）"],
    selectedPages: ["صفحات انتخاب‌شده ({n}): {list}", "Selected pages ({n}): {list}", "الصفحات المحددة ({n}): {list}", "已选页面（{n}）：{list}"],
    selectedNone: ["شماره صفحه‌ای انتخاب نشده", "No pages selected", "لم تُحدد صفحات", "未选择页面"],
    splitNeedFile: ["اول یک فایل PDF انتخاب کن", "Choose a PDF file first", "اختر ملف PDF أولًا", "请先选择 PDF 文件"],

    errEncrypted: ["این PDF رمزگذاری شده است و در این ابزار پشتیبانی نمی‌شود. ابتدا در برنامهٔ دیگری رمز آن را بردار.", "This PDF is encrypted and is not supported here. Remove its password in another app first.", "ملف PDF هذا مشفّر ولا يدعمه هذا البرنامج. أزل كلمة المرور في تطبيق آخر أولًا.", "此 PDF 已加密，本工具不支持。请先在别的软件中移除密码。"],
    errNoPages: ["صفحه‌ای در این PDF پیدا نشد.", "No pages were found in this PDF.", "لم يُعثر على صفحات في ملف PDF هذا.", "此 PDF 中未找到页面。"],
    errUnsupported: ["ساختار یا فشرده‌سازی این PDF پشتیبانی نمی‌شود.", "The structure or compression of this PDF is not supported.", "بنية هذا الملف أو ضغطه غير مدعوم.", "此 PDF 的结构或压缩方式不受支持。"],
    errNeedsDecompress: ["این مرورگر از باز کردن PDFهای فشرده پشتیبانی نمی‌کند. با مرورگر جدیدتر امتحان کن.", "This browser can't decompress modern PDFs. Try a newer browser.", "هذا المتصفح لا يدعم فك ضغط ملفات PDF الحديثة. جرّب متصفحًا أحدث.", "此浏览器无法解压现代 PDF，请使用较新的浏览器。"],
    errInvalid: ["فایل PDF معتبر نیست یا خراب است.", "The file is not a valid PDF or is corrupted.", "الملف ليس PDF صالحًا أو تالفًا.", "文件不是有效的 PDF 或已损坏。"],
    errGeneric: ["خطایی در پردازش PDF رخ داد.", "Something went wrong while processing the PDF.", "حدث خطأ أثناء معالجة PDF.", "处理 PDF 时出错。"],
    limitNote: ["PDFهای ادغام‌شده و استخراج‌شده در مرورگر خودت ساخته می‌شوند و هیچ‌جا آپلود نمی‌شوند. PDFهای رمزگذاری‌شده و برخی فایل‌های خیلی خاص با پیام خطا رد می‌شوند.", "Merged and extracted PDFs are built in your browser and are never uploaded. Encrypted PDFs and some unusual files are rejected with a clear message.", "تُبنى ملفات PDF المدمجة والمستخرجة في متصفحك ولا تُرفع أبدًا. تُرفض الملفات المشفّرة وبعض الملفات غير المعتادة برسالة واضحة.", "合并与提取的 PDF 都在你的浏览器中生成，绝不上传。加密 PDF 和部分特殊文件会被拒绝并显示明确提示。"]
  };
  window.I18N_DICT = I18N_DICT;

  var MA = window.MA;
  var t = window.t;
  var PDF = window.PDFToolkit;

  function $(s) { return document.querySelector(s); }
  function fmtInt(n) { return MA.fmtNum(n, 0); }
  function fmtKB(bytes) { return MA.fmtNum(bytes / 1024, bytes > 102400 ? 0 : 1); }
  function stamp() {
    var d = new Date();
    return d.getFullYear() + MA.pad2(d.getMonth() + 1) + MA.pad2(d.getDate()) + "-" + MA.pad2(d.getHours()) + MA.pad2(d.getMinutes());
  }
  function uid() { return "x" + Math.random().toString(36).slice(2, 9); }
  function tick() { return new Promise(function (r) { setTimeout(r, 20); }); }

  function pdfErrKey(code) {
    if (code === "ENCRYPTED") return "errEncrypted";
    if (code === "NO_PAGES") return "errNoPages";
    if (code === "UNSUPPORTED") return "errUnsupported";
    if (code === "NEEDS_DECOMPRESS") return "errNeedsDecompress";
    if (code === "RANGE") return "rangeInvalid";
    if (code === "INVALID") return "errInvalid";
    return "errGeneric";
  }
  function pdfErrText(e) { return t(pdfErrKey(e && e.code)); }

  function readFileBuffer(file) {
    if (typeof file.arrayBuffer === "function") return file.arrayBuffer();
    return new Promise(function (resolve, reject) {
      var fr = new FileReader();
      fr.onload = function () { resolve(fr.result); };
      fr.onerror = function () { reject(new Error("read")); };
      fr.readAsArrayBuffer(file);
    });
  }
  function fileBytes(file) {
    return readFileBuffer(file).then(function (buf) { return new Uint8Array(buf); });
  }

  /* =====================================================================
     UI message state (kept so language switches re-render messages)
     ===================================================================== */
  var ui = { imgErr: null, mergeErr: null, splitErr: null, imgResult: null, mergeResult: null, splitResult: null, progress: null };

  function renderMessages() {
    var ie = $("#imgErr");
    if (ui.imgErr) { ie.textContent = t(ui.imgErr.key, ui.imgErr.vars || {}); ie.hidden = false; } else { ie.hidden = true; ie.textContent = ""; }
    var me = $("#mergeErr");
    if (ui.mergeErr) {
      me.textContent = ui.mergeErr.name ? t("mergeFileErr", { name: ui.mergeErr.name, msg: t(pdfErrKey(ui.mergeErr.code)) }) : t(pdfErrKey(ui.mergeErr.code));
      me.hidden = false;
    } else { me.hidden = true; me.textContent = ""; }
    var se = $("#splitErr");
    if (ui.splitErr) {
      se.textContent = ui.splitErr.name ? t("mergeFileErr", { name: ui.splitErr.name, msg: t(pdfErrKey(ui.splitErr.code)) }) : t(pdfErrKey(ui.splitErr.code));
      se.hidden = false;
    } else { se.hidden = true; se.textContent = ""; }

    var ir = $("#imgResult");
    ir.hidden = !ui.imgResult;
    if (ui.imgResult) ir.textContent = t("pdfReadyInfo", { n: fmtInt(ui.imgResult.n), s: ui.imgResult.s });
    var mr = $("#mergeResult");
    mr.hidden = !ui.mergeResult;
    if (ui.mergeResult) mr.textContent = t("mergeInfo", { n: fmtInt(ui.mergeResult.n), f: fmtInt(ui.mergeResult.f) });
    var sr = $("#splitResult");
    sr.hidden = !ui.splitResult;
    if (ui.splitResult) sr.textContent = t("extractInfo", { n: fmtInt(ui.splitResult.n), s: ui.splitResult.s });

    var pg = $("#imgProgress");
    if (ui.progress) { pg.textContent = t("processing", { a: fmtInt(ui.progress.a), b: fmtInt(ui.progress.b) }); pg.hidden = false; } else { pg.hidden = true; pg.textContent = ""; }
  }
  function setBusy(sel, busy) {
    var b = $(sel);
    if (!b) return;
    b.disabled = !!busy;
    b.style.opacity = busy ? "0.6" : "";
  }

  /* =====================================================================
     Images → PDF
     ===================================================================== */
  var IMG_MAX = 40;
  var imgState = { items: [], busy: false };

  function loadImageUrl(file) {
    return new Promise(function (resolve, reject) {
      var url;
      try { url = URL.createObjectURL(file); } catch (e) { reject(e); return; }
      var img = new Image();
      img.onload = function () {
        resolve({ url: url, width: img.naturalWidth || img.width || 1, height: img.naturalHeight || img.height || 1, img: img });
      };
      img.onerror = function () {
        try { URL.revokeObjectURL(url); } catch (e) {}
        reject(new Error("bad image"));
      };
      img.src = url;
    });
  }

  async function imageFileToJpeg(file, maxDim) {
    var loaded = await loadImageUrl(file);
    var img = loaded.img;
    var w = loaded.width, h = loaded.height;
    var scale = Math.min(1, (maxDim || 2200) / Math.max(w, h));
    var cw = Math.max(1, Math.round(w * scale)), ch = Math.max(1, Math.round(h * scale));
    var canvas = document.createElement("canvas");
    canvas.width = cw;
    canvas.height = ch;
    var ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("no canvas");
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(img, 0, 0, cw, ch);
    try { URL.revokeObjectURL(loaded.url); } catch (e) {}
    var blob = await new Promise(function (resolve, reject) {
      if (typeof canvas.toBlob === "function") {
        canvas.toBlob(function (b) { if (b) resolve(b); else reject(new Error("toBlob")); }, "image/jpeg", 0.86);
      } else {
        reject(new Error("toBlob unsupported"));
      }
    });
    var buf = await blob.arrayBuffer();
    return { bytes: new Uint8Array(buf), width: cw, height: ch };
  }

  function mkRowBtn(label, aria, cb, disabled, cls) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "row-btn" + (cls ? " " + cls : "");
    b.textContent = label;
    b.setAttribute("aria-label", aria);
    if (disabled) b.disabled = true;
    b.addEventListener("click", cb);
    return b;
  }

  function renderImgList() {
    var box = $("#imgList");
    if (!box) return;
    box.textContent = "";
    if (!imgState.items.length) {
      var em = document.createElement("div");
      em.className = "empty";
      em.textContent = t("imagesEmpty");
      box.appendChild(em);
      return;
    }
    imgState.items.forEach(function (it, idx) {
      var row = document.createElement("div");
      row.className = "img-row";
      row.setAttribute("data-img-id", it.id);
      var th = document.createElement("img");
      th.className = "img-thumb";
      th.alt = "";
      th.src = it.url;
      var info = document.createElement("div");
      info.className = "img-info";
      var nm = document.createElement("div");
      nm.className = "img-name";
      nm.textContent = it.name;
      var meta = document.createElement("div");
      meta.className = "img-meta";
      meta.textContent = fmtInt(it.width) + "×" + fmtInt(it.height) + " · " + fmtKB(it.size) + " KB";
      info.appendChild(nm);
      info.appendChild(meta);
      var btns = document.createElement("div");
      btns.className = "row-btns";
      btns.appendChild(mkRowBtn("↑", t("moveUp"), function () { moveImg(idx, -1); }, idx === 0, "up"));
      btns.appendChild(mkRowBtn("↓", t("moveDown"), function () { moveImg(idx, 1); }, idx === imgState.items.length - 1, "down"));
      btns.appendChild(mkRowBtn("✕", t("remove"), function () { removeImg(it.id); }, false, "rm"));
      row.appendChild(th);
      row.appendChild(info);
      row.appendChild(btns);
      box.appendChild(row);
    });
  }

  function moveImg(idx, delta) {
    var j = idx + delta;
    if (j < 0 || j >= imgState.items.length) return;
    var tmp = imgState.items[idx];
    imgState.items[idx] = imgState.items[j];
    imgState.items[j] = tmp;
    renderImgList();
  }
  function removeImg(id) {
    for (var i = 0; i < imgState.items.length; i++) {
      if (imgState.items[i].id === id) {
        try { URL.revokeObjectURL(imgState.items[i].url); } catch (e) {}
        imgState.items.splice(i, 1);
        break;
      }
    }
    renderImgList();
  }

  async function addImages(files) {
    ui.imgErr = null;
    ui.imgResult = null;
    renderMessages();
    var list = Array.prototype.slice.call(files || []);
    var skipped = 0, tooMany = false;
    for (var i = 0; i < list.length; i++) {
      var file = list[i];
      if (imgState.items.length >= IMG_MAX) { tooMany = true; break; }
      var isImg = (file.type && file.type.indexOf("image/") === 0) || /\.(jpe?g|png|webp|gif|bmp)$/i.test(file.name || "");
      if (!isImg) { skipped++; continue; }
      try {
        var loaded = await loadImageUrl(file);
        imgState.items.push({
          id: uid(), file: file, name: file.name || ("image-" + (i + 1)), size: file.size || 0,
          url: loaded.url, width: loaded.width, height: loaded.height
        });
      } catch (e) { skipped++; }
    }
    if (tooMany) MA.toast(t("imgTooMany", { n: fmtInt(IMG_MAX) }));
    else if (skipped) MA.toast(t("imgSkipped", { n: fmtInt(skipped) }));
    renderImgList();
  }

  async function makeImagesPdf() {
    if (imgState.busy) return;
    ui.imgErr = null;
    ui.imgResult = null;
    if (!imgState.items.length) { ui.imgErr = { key: "imagesEmpty" }; renderMessages(); return; }
    imgState.busy = true;
    setBusy("#imgMakeBtn", true);
    try {
      var jpegs = [];
      var items = imgState.items.slice();
      for (var i = 0; i < items.length; i++) {
        ui.progress = { a: i + 1, b: items.length };
        renderMessages();
        await tick();
        var jpg = await imageFileToJpeg(items[i].file, 2200);
        jpegs.push({ bytes: jpg.bytes, width: jpg.width, height: jpg.height });
      }
      ui.progress = null;
      var opts = {
        pageSize: $("#imgPageSize").value,
        orientation: $("#imgOrient").value,
        margin: Number($("#imgMargin").value)
      };
      var bytes = PDF.imagesToPdf(jpegs, opts);
      MA.downloadBlob(new Blob([bytes], { type: "application/pdf" }), "images-" + stamp() + ".pdf");
      ui.imgResult = { n: jpegs.length, s: fmtKB(bytes.length) };
      renderMessages();
      MA.toast(t("pdfReady"));
    } catch (e) {
      ui.progress = null;
      ui.imgErr = { key: "imgErrGeneric" };
      renderMessages();
    } finally {
      imgState.busy = false;
      setBusy("#imgMakeBtn", false);
    }
  }

  /* =====================================================================
     Merge PDFs
     ===================================================================== */
  var MERGE_MAX = 30, MAX_FILE = 100 * 1024 * 1024;
  var mergeState = { items: [], busy: false };

  function renderMergeList() {
    var box = $("#mergeList");
    if (!box) return;
    box.textContent = "";
    if (!mergeState.items.length) {
      var em = document.createElement("div");
      em.className = "empty";
      em.textContent = t("pdfsEmpty");
      box.appendChild(em);
      return;
    }
    mergeState.items.forEach(function (it, idx) {
      var row = document.createElement("div");
      row.className = "pdf-row";
      row.setAttribute("data-pdf-id", it.id);
      var num = document.createElement("span");
      num.className = "pdf-num";
      num.textContent = fmtInt(idx + 1);
      var info = document.createElement("div");
      info.className = "pdf-info";
      var nm = document.createElement("div");
      nm.className = "pdf-name";
      nm.textContent = it.name;
      var meta = document.createElement("div");
      meta.className = "pdf-meta";
      if (it.loading) {
        meta.textContent = t("pdfReading");
      } else if (it.error) {
        meta.className = "pdf-meta err-txt";
        meta.textContent = t(pdfErrKey(it.error));
      } else {
        meta.textContent = t("pagesN", { n: fmtInt(it.pageCount) }) + " · " + fmtKB(it.size) + " KB";
      }
      info.appendChild(nm);
      info.appendChild(meta);
      var btns = document.createElement("div");
      btns.className = "row-btns";
      btns.appendChild(mkRowBtn("↑", t("moveUp"), function () { movePdf(idx, -1); }, idx === 0, "up"));
      btns.appendChild(mkRowBtn("↓", t("moveDown"), function () { movePdf(idx, 1); }, idx === mergeState.items.length - 1, "down"));
      btns.appendChild(mkRowBtn("✕", t("remove"), function () { removePdf(it.id); }, false, "rm"));
      row.appendChild(num);
      row.appendChild(info);
      row.appendChild(btns);
      box.appendChild(row);
    });
  }
  function movePdf(idx, delta) {
    var j = idx + delta;
    if (j < 0 || j >= mergeState.items.length) return;
    var tmp = mergeState.items[idx];
    mergeState.items[idx] = mergeState.items[j];
    mergeState.items[j] = tmp;
    renderMergeList();
  }
  function removePdf(id) {
    mergeState.items = mergeState.items.filter(function (x) { return x.id !== id; });
    ui.mergeErr = null;
    ui.mergeResult = null;
    renderMergeList();
    renderMessages();
  }

  async function addPdfs(files) {
    ui.mergeErr = null;
    ui.mergeResult = null;
    renderMessages();
    var list = Array.prototype.slice.call(files || []);
    var tooMany = false;
    for (var i = 0; i < list.length; i++) {
      var file = list[i];
      if (mergeState.items.length >= MERGE_MAX) { tooMany = true; break; }
      if (file.size > MAX_FILE) { MA.toast(t("fileTooBig", { name: file.name || "" })); continue; }
      var isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name || "");
      if (!isPdf && file.type) continue;
      var item = { id: uid(), name: file.name || ("file-" + (i + 1)), size: file.size || 0, bytes: null, pageCount: null, error: null, loading: true };
      mergeState.items.push(item);
      renderMergeList();
      try {
        var bytes = await fileBytes(file);
        item.bytes = bytes;
        var n = await PDF.pdfPageCount(bytes, item.name);
        item.pageCount = n;
      } catch (e) {
        item.error = (e && e.code) ? e.code : "INVALID";
      }
      item.loading = false;
      renderMergeList();
    }
    if (tooMany) MA.toast(t("tooManyPdfs", { n: fmtInt(MERGE_MAX) }));
  }

  async function mergeNow() {
    if (mergeState.busy) return;
    ui.mergeErr = null;
    ui.mergeResult = null;
    renderMessages();
    var items = mergeState.items;
    if (!items.length) { MA.toast(t("mergeNeedOne")); return; }
    if (items.some(function (it) { return it.loading; })) { MA.toast(t("pdfReading")); return; }
    for (var i = 0; i < items.length; i++) {
      if (items[i].error) {
        ui.mergeErr = { name: items[i].name, code: items[i].error };
        renderMessages();
        return;
      }
    }
    mergeState.busy = true;
    setBusy("#mergeBtn", true);
    try {
      var files = items.map(function (it) { return { name: it.name, bytes: it.bytes }; });
      var out = await PDF.mergePdfs(files);
      MA.downloadBlob(new Blob([out.bytes], { type: "application/pdf" }), "merged-" + stamp() + ".pdf");
      ui.mergeResult = { n: out.pageCount, f: items.length };
      renderMessages();
      MA.toast(t("mergeReady"));
    } catch (e) {
      var code = (e && e.code) ? e.code : "INVALID";
      ui.mergeErr = { name: "", code: code };
      renderMessages();
    } finally {
      mergeState.busy = false;
      setBusy("#mergeBtn", false);
    }
  }

  /* =====================================================================
     Split / Extract pages
     ===================================================================== */
  var splitState = { item: null, busy: false };

  function buildQuickChips(n) {
    var box = $("#splitQuick");
    if (!box) return;
    box.textContent = "";
    var half = Math.ceil(n / 2);
    var odd = [], even = [];
    for (var i = 1; i <= n; i++) { if (i % 2) odd.push(i); else even.push(i); }
    var defs = [
      { key: "rangeAll", range: n > 1 ? "1-" + n : "1" },
      { key: "rangeFirstHalf", range: n > 1 ? "1-" + half : "1" },
      { key: "rangeSecondHalf", range: half + 1 <= n ? (half + 1) + "-" + n : String(n) },
      { key: "rangeOdd", range: odd.join(",") },
      { key: "rangeEven", range: even.length ? even.join(",") : "1" }
    ];
    defs.forEach(function (d) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = t(d.key);
      b.setAttribute("data-range", d.range);
      b.addEventListener("click", function () {
        $("#splitRange").value = d.range;
        renderSplitPreview();
      });
      box.appendChild(b);
    });
  }

  function renderSplitPreview() {
    var it = splitState.item;
    var pv = $("#splitPreview");
    if (!it || !pv) return;
    var pages = PDF.parsePageRanges($("#splitRange").value, it.pageCount);
    if (!pages.length) { pv.textContent = t("selectedNone"); return; }
    var shown = pages.slice(0, 24).map(function (p) { return MA.localizeDigits(String(p)); }).join(", ");
    if (pages.length > 24) shown += " …";
    pv.textContent = t("selectedPages", { n: fmtInt(pages.length), list: shown });
  }

  function renderSplitChrome() {
    var it = splitState.item;
    if (!it) { $("#splitInfo").hidden = true; return; }
    $("#splitInfo").hidden = false;
    $("#splitName").textContent = it.name;
    $("#splitMeta").textContent = t("splitPagesInfo", { n: fmtInt(it.pageCount) }) + " · " + fmtKB(it.bytes.length) + " KB";
    buildQuickChips(it.pageCount);
    renderSplitPreview();
  }

  async function chooseSplitFile(files) {
    ui.splitErr = null;
    ui.splitResult = null;
    $("#splitInfo").hidden = true;
    renderMessages();
    var file = files && files[0];
    if (!file) return;
    if (file.size > MAX_FILE) { MA.toast(t("fileTooBig", { name: file.name || "" })); return; }
    try {
      var bytes = await fileBytes(file);
      var n = await PDF.pdfPageCount(bytes, file.name || "");
      splitState.item = { name: file.name || "document.pdf", bytes: bytes, pageCount: n };
      $("#splitRange").value = n > 1 ? "1-" + n : "1";
      renderSplitChrome();
    } catch (e) {
      splitState.item = null;
      ui.splitErr = { name: file.name || "", code: (e && e.code) ? e.code : "INVALID" };
      renderMessages();
    }
  }

  async function extractNow() {
    if (splitState.busy) return;
    var it = splitState.item;
    ui.splitErr = null;
    ui.splitResult = null;
    if (!it) { MA.toast(t("splitNeedFile")); return; }
    var pages = PDF.parsePageRanges($("#splitRange").value, it.pageCount);
    if (!pages.length) { ui.splitErr = { name: "", code: "RANGE" }; renderMessages(); return; }
    renderMessages();
    splitState.busy = true;
    setBusy("#splitBtn", true);
    try {
      var out = await PDF.extractPages(it.bytes, pages, it.name);
      MA.downloadBlob(new Blob([out.bytes], { type: "application/pdf" }), "extracted-" + stamp() + ".pdf");
      ui.splitResult = { n: out.pageCount, s: fmtKB(out.bytes.length) };
      renderMessages();
      MA.toast(t("extractReady"));
    } catch (e) {
      ui.splitErr = { name: it.name, code: (e && e.code) ? e.code : "GENERIC" };
      if (!e || !e.code) ui.splitErr.code = "GENERIC";
      renderMessages();
    } finally {
      splitState.busy = false;
      setBusy("#splitBtn", false);
    }
  }

  /* =====================================================================
     Tabs & init
     ===================================================================== */
  var activeTab = "images";
  function setTab(tab) {
    activeTab = tab;
    document.querySelectorAll("#mainTabs [data-tab]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-tab") === tab));
    });
    ["images", "merge", "split"].forEach(function (id) {
      var p = document.getElementById("panel" + id.charAt(0).toUpperCase() + id.slice(1));
      if (p) p.hidden = id !== tab;
    });
    try { localStorage.setItem("pdftk:tab", tab); } catch (e) {}
  }

  function renderAll() {
    renderImgList();
    renderMergeList();
    renderSplitChrome();
    renderMessages();
  }

  function init() {
    document.querySelectorAll("#mainTabs [data-tab]").forEach(function (b) {
      b.addEventListener("click", function () { setTab(b.getAttribute("data-tab")); });
    });
    try { var st = localStorage.getItem("pdftk:tab"); if (st === "images" || st === "merge" || st === "split") activeTab = st; } catch (e) {}

    // Images tab
    $("#imgPickBtn").addEventListener("click", function () { $("#imgInput").click(); });
    $("#imgInput").addEventListener("change", function (e) {
      var input = e.target;
      var files = input.files;
      addImages(files).then(function () { try { input.value = ""; } catch (err) {} });
    });
    $("#imgMakeBtn").addEventListener("click", makeImagesPdf);
    // Drag & drop on the images panel
    var imgPanel = $("#panelImages");
    ["dragover", "drop"].forEach(function (ev) {
      imgPanel.addEventListener(ev, function (e) { e.preventDefault(); });
    });
    imgPanel.addEventListener("drop", function (e) {
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) addImages(e.dataTransfer.files);
    });

    // Merge tab
    $("#mergePickBtn").addEventListener("click", function () { $("#mergeInput").click(); });
    $("#mergeInput").addEventListener("change", function (e) {
      var input = e.target;
      var files = input.files;
      addPdfs(files).then(function () { try { input.value = ""; } catch (err) {} });
    });
    $("#mergeBtn").addEventListener("click", mergeNow);

    // Split tab
    $("#splitPickBtn").addEventListener("click", function () { $("#splitInput").click(); });
    $("#splitInput").addEventListener("change", function (e) {
      var input = e.target;
      var files = input.files;
      chooseSplitFile(files).then(function () { try { input.value = ""; } catch (err) {} });
    });
    $("#splitRange").addEventListener("input", renderSplitPreview);
    $("#splitBtn").addEventListener("click", extractNow);

    MA.initTheme();
    MA.initLang(function () { renderAll(); });
    setTab(activeTab);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

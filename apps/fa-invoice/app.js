/*!
 * فاکتور آفلاین فارسی — app.js
 * 100% offline Persian invoice / proforma generator.
 * No dependencies beyond the local design-system files; file:// safe.
 */
(function () {
  'use strict';

  var RTL = window.RTLUtils;
  var WORDS = window.PersianNumberWords;
  if (!RTL || !WORDS) return;

  var DRAFTS_KEY = 'fa_invoice_drafts_v1';
  var SELLER_KEY = 'fa_invoice_seller_v1';
  var TYPE_LABELS = { invoice: 'فاکتور فروش', proforma: 'پیش‌فاکتور' };
  var DEFAULT_NUMBERS = { invoice: 'INV-1001', proforma: 'PRF-1001' };
  var DEFAULT_PAYMENT_BASE = 'https://my.itha.ir/pay';
  var LOGO_DATA_RE = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=\s]+$/;

  var state = {
    doc: null,
    drafts: [],
    currentDraftId: null,
    dirty: false,
    profile: null,
    confirmAction: null
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function makeId(prefix) {
    var rand;
    try {
      if (window.crypto && typeof window.crypto.randomUUID === 'function') {
        rand = window.crypto.randomUUID();
      }
    } catch (e) { /* fall through */ }
    if (!rand) {
      rand = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
    }
    return (prefix || 'id') + '-' + rand;
  }

  function pad2(n) {
    return (n < 10 ? '0' : '') + n;
  }

  function faNumber(value, maxFractionDigits, useGrouping) {
    var n = Number(value);
    if (!isFinite(n)) n = 0;
    var opts = {
      maximumFractionDigits: typeof maxFractionDigits === 'number' ? maxFractionDigits : 0
    };
    if (useGrouping === false) opts.useGrouping = false;
    return RTL.formatFaNumber(n, opts);
  }

  function faMoney(value) {
    return faNumber(value, 0);
  }

  function faIndex(value) {
    return faNumber(value, 0, false);
  }

  function parseNumber(value) {
    if (value === null || value === undefined) return 0;
    var s = RTL.toLatinDigits(String(value))
      .replace(/[٬,\s\u00A0]/g, '')
      .replace(/٫/g, '.')
      .replace(/[−–—]/g, '-')
      .trim();
    if (!s) return 0;
    var n = Number(s);
    return isFinite(n) ? n : 0;
  }

  function nonNegative(value) {
    var n = Number(value);
    return isFinite(n) && n > 0 ? n : 0;
  }

  function roundMoney(value) {
    return Math.round(nonNegative(value));
  }

  function inputNumber(value, maxFractionDigits) {
    var n = Number(value);
    if (!isFinite(n)) n = 0;
    var digits = typeof maxFractionDigits === 'number' ? maxFractionDigits : 3;
    var factor = Math.pow(10, digits);
    return String(Math.round(n * factor) / factor);
  }

  /* ------------------------------------------------------------------------
     تاریخ جلالی (رشته‌های استاندارد ذخیره‌سازی: YYYY/MM/DD با ارقام لاتین)
     ------------------------------------------------------------------------ */
  function jalaliCanonicalFromDate(date) {
    var j = RTL.toJalali(date);
    if (!j) return '';
    return j.jy + '/' + pad2(j.jm) + '/' + pad2(j.jd);
  }

  function jalaliDefault(daysFromToday) {
    var now = new Date();
    var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + (daysFromToday || 0));
    return jalaliCanonicalFromDate(d);
  }

  function parseJalaliDate(value) {
    var s = RTL.toLatinDigits(String(value === null || value === undefined ? '' : value))
      .trim()
      .replace(/[.\-]/g, '/');
    var m = /^(\d{4})\/(\d{1,2})\/(\d{1,2})$/.exec(s);
    if (!m) return '';
    var jy = Number(m[1]);
    var jm = Number(m[2]);
    var jd = Number(m[3]);
    if (jy < 1200 || jy > 1600 || jm < 1 || jm > 12 || jd < 1 || jd > 31) return '';
    return jy + '/' + pad2(jm) + '/' + pad2(jd);
  }

  function displayJalali(value) {
    if (!value) return '—';
    var s = RTL.toLatinDigits(String(value)).trim().replace(/[.\-]/g, '/');
    return s ? RTL.toPersianDigits(s) : '—';
  }

  function normalizeDateStored(value) {
    if (typeof value !== 'string') return '';
    var canonical = parseJalaliDate(value);
    if (canonical) return canonical;
    return RTL.toLatinDigits(value).trim().replace(/[.\-]/g, '/');
  }

  function normalizeIso(value) {
    if (typeof value === 'string') {
      var t = new Date(value).getTime();
      if (isFinite(t)) return new Date(t).toISOString();
    }
    return new Date().toISOString();
  }

  function formatSavedAt(iso) {
    var d = new Date(iso);
    if (!isFinite(d.getTime())) return '—';
    var j = RTL.toJalali(d);
    return RTL.formatJalali(j, { style: 'long' }) + '، ' + RTL.toPersianDigits(pad2(d.getHours()) + ':' + pad2(d.getMinutes()));
  }

  /* ------------------------------------------------------------------------
     مدل داده و نرمال‌سازی (ورودی پشتیبان ممکن است ناقص یا ناسالم باشد)
     ------------------------------------------------------------------------ */
  function sanitizeLogo(value) {
    var s = typeof value === 'string' ? value : '';
    return LOGO_DATA_RE.test(s) ? s : '';
  }

  function emptyParty() {
    return { name: '', phone: '', email: '', address: '', nationalId: '', logo: '' };
  }

  function makeItem() {
    return { id: makeId('it'), description: '', quantity: 1, unit: '', unitPrice: 0, discount: 0 };
  }

  function normalizeParty(raw) {
    var src = raw && typeof raw === 'object' ? raw : {};
    function str(v) { return v === null || v === undefined ? '' : String(v); }
    return {
      name: str(src.name),
      phone: str(src.phone),
      email: str(src.email),
      address: str(src.address),
      nationalId: str(src.nationalId),
      logo: sanitizeLogo(src.logo)
    };
  }

  function normalizeItem(raw) {
    var src = raw && typeof raw === 'object' ? raw : {};
    return {
      id: src.id ? String(src.id) : makeId('it'),
      description: src.description === null || src.description === undefined ? '' : String(src.description),
      quantity: nonNegative(parseNumber(src.quantity)),
      unit: src.unit === null || src.unit === undefined ? '' : String(src.unit),
      unitPrice: nonNegative(parseNumber(src.unitPrice)),
      discount: nonNegative(parseNumber(src.discount))
    };
  }

  function normalizeDoc(raw) {
    var src = raw && typeof raw === 'object' ? raw : {};
    var gd = src.globalDiscount && typeof src.globalDiscount === 'object' ? src.globalDiscount : {};
    var pl = src.paymentLink && typeof src.paymentLink === 'object' ? src.paymentLink : {};
    var seller = normalizeParty(src.seller);
    var buyer = normalizeParty(src.buyer);
    buyer.logo = '';

    var items = [];
    if (Array.isArray(src.items)) {
      items = src.items.map(normalizeItem);
    }
    if (!items.length) items = [makeItem()];

    var type = src.type === 'proforma' ? 'proforma' : 'invoice';
    var gdMode = gd.mode === 'percent' ? 'percent' : 'amount';
    var gdValue = nonNegative(parseNumber(gd.value));
    var taxEnabled = src.taxEnabled === undefined ? true : !!src.taxEnabled;
    var taxRate = src.taxRate === undefined ? 10 : Math.min(100, nonNegative(parseNumber(src.taxRate)));
    var baseUrl = typeof pl.baseUrl === 'string' ? pl.baseUrl : DEFAULT_PAYMENT_BASE;

    return {
      schemaVersion: 1,
      type: type,
      number: src.number === null || src.number === undefined ? '' : String(src.number),
      issueDate: normalizeDateStored(src.issueDate),
      dueDate: normalizeDateStored(src.dueDate),
      seller: seller,
      buyer: buyer,
      items: items,
      globalDiscount: { mode: gdMode, value: gdValue },
      taxEnabled: taxEnabled,
      taxRate: taxRate,
      notes: src.notes === null || src.notes === undefined ? '' : String(src.notes),
      settled: !!src.settled,
      paymentLink: {
        enabled: !!pl.enabled,
        baseUrl: baseUrl
      }
    };
  }

  function createBlankDoc(useProfile) {
    var seller = emptyParty();
    if (useProfile && state.profile) seller = clone(state.profile);
    var doc = normalizeDoc({
      type: 'invoice',
      number: DEFAULT_NUMBERS.invoice,
      issueDate: jalaliDefault(0),
      dueDate: jalaliDefault(7),
      seller: seller,
      buyer: emptyParty(),
      items: [makeItem()],
      globalDiscount: { mode: 'amount', value: 0 },
      taxEnabled: true,
      taxRate: 10,
      notes: '',
      settled: false,
      paymentLink: { enabled: false, baseUrl: DEFAULT_PAYMENT_BASE }
    });
    doc.seller.logo = sanitizeLogo(doc.seller.logo);
    return doc;
  }

  /* ------------------------------------------------------------------------
     مبالغ
     ------------------------------------------------------------------------ */
  function calculateTotals(doc) {
    var items = doc && Array.isArray(doc.items) ? doc.items : [];
    var rows = items.map(function (item) {
      var quantity = nonNegative(parseNumber(item.quantity));
      var unitPrice = nonNegative(parseNumber(item.unitPrice));
      var gross = roundMoney(quantity * unitPrice);
      var discount = Math.min(roundMoney(parseNumber(item.discount)), gross);
      return {
        quantity: quantity,
        unitPrice: unitPrice,
        discount: discount,
        gross: gross,
        total: gross - discount
      };
    });

    var subtotal = rows.reduce(function (sum, row) { return sum + row.total; }, 0);

    var gd = doc && doc.globalDiscount ? doc.globalDiscount : {};
    var gdMode = gd.mode === 'percent' ? 'percent' : 'amount';
    var gdValue = nonNegative(parseNumber(gd.value));
    var globalDiscount = 0;
    if (gdMode === 'percent') {
      var pct = Math.min(gdValue, 100);
      globalDiscount = Math.min(subtotal, Math.round(subtotal * pct / 100));
    } else {
      globalDiscount = Math.min(subtotal, roundMoney(gdValue));
    }

    var taxable = Math.max(0, subtotal - globalDiscount);
    var taxEnabled = !!(doc && doc.taxEnabled);
    var taxRate = Math.min(100, nonNegative(parseNumber(doc ? doc.taxRate : 0)));
    var taxAmount = taxEnabled ? Math.round(taxable * taxRate / 100) : 0;
    var total = taxable + taxAmount;

    return {
      rows: rows,
      subtotal: subtotal,
      globalDiscountMode: gdMode,
      globalDiscountValue: gdValue,
      globalDiscount: globalDiscount,
      taxable: taxable,
      taxEnabled: taxEnabled,
      taxRate: taxRate,
      taxAmount: taxAmount,
      total: total,
      rial: total * 10
    };
  }

  function getPaymentInfo(doc, totals) {
    var pl = doc && doc.paymentLink ? doc.paymentLink : {};
    var enabled = !!pl.enabled;
    var base = typeof pl.baseUrl === 'string' ? pl.baseUrl.trim() : '';
    var info = { enabled: enabled, valid: false, url: '', error: false };

    if (!enabled) return info;

    if (!base) {
      info.error = true;
      return info;
    }

    var u;
    try {
      u = new URL(base);
    } catch (e) {
      info.error = true;
      return info;
    }
    if (u.protocol !== 'http:' && u.protocol !== 'https:') {
      info.error = true;
      return info;
    }

    var number = String(doc.number || '').trim();
    var typeLabel = TYPE_LABELS[doc.type] || TYPE_LABELS.invoice;
    var description = 'پرداخت ' + typeLabel + (number ? ' ' + number : '');

    if (number) u.searchParams.set('order', number);
    else u.searchParams.delete('order');
    u.searchParams.set('amount', String(Math.round(nonNegative(totals.total))));
    u.searchParams.set('desc', description);

    info.valid = true;
    info.url = u.toString();
    return info;
  }

  /* ------------------------------------------------------------------------
     حافظهٔ محلی: پیش‌نویس‌ها و پروفایل فروشنده
     ------------------------------------------------------------------------ */
  function loadDrafts() {
    var raw;
    try {
      raw = JSON.parse(localStorage.getItem(DRAFTS_KEY) || '[]');
    } catch (e) {
      return [];
    }
    if (!Array.isArray(raw)) return [];

    var usedIds = {};
    var out = [];
    raw.forEach(function (rec) {
      if (!rec || typeof rec !== 'object' || !rec.data || typeof rec.data !== 'object') return;
      var id = rec.id ? String(rec.id) : makeId('draft');
      while (usedIds[id]) id = makeId('draft');
      usedIds[id] = true;
      out.push({ id: id, savedAt: normalizeIso(rec.savedAt), data: normalizeDoc(rec.data) });
    });
    return out;
  }

  function writeDrafts(nextDrafts) {
    try {
      localStorage.setItem(DRAFTS_KEY, JSON.stringify(nextDrafts));
      return true;
    } catch (e) {
      RTL.toast.error('ذخیره‌سازی در حافظهٔ مرورگر ممکن نشد؛ فضای خالی مرورگر یا حجم لوگو را بررسی کنید.');
      return false;
    }
  }

  function loadSellerProfile() {
    try {
      var raw = JSON.parse(localStorage.getItem(SELLER_KEY) || 'null');
      if (!raw || typeof raw !== 'object') return null;
      return normalizeParty(raw);
    } catch (e) {
      return null;
    }
  }

  function updateDraftCounts() {
    var el = byId('drafts-count');
    if (el) el.textContent = faIndex(state.drafts.length);
  }

  /* ------------------------------------------------------------------------
     وضعیت ذخیره و به‌روزرسانی‌های مشترک
     ------------------------------------------------------------------------ */
  function setSaveState(kind) {
    var el = byId('save-state');
    if (!el) return;
    el.classList.toggle('save-state--saved', kind === 'saved');
    el.classList.toggle('save-state--dirty', kind === 'dirty');
    if (kind === 'saved') el.textContent = 'ذخیره شد';
    else if (kind === 'dirty') el.textContent = 'تغییرات ذخیره‌نشده';
    else el.textContent = 'ذخیره‌نشده';
  }

  function markDirty() {
    if (!state.dirty) {
      state.dirty = true;
      setSaveState('dirty');
    }
  }

  function refreshAll() {
    updatePaymentUI();
    renderPreview();
  }

  /* ------------------------------------------------------------------------
     فرم: همگام‌سازی از سند به ورودی‌ها
     ------------------------------------------------------------------------ */
  function clearDateError(input) {
    input.removeAttribute('aria-invalid');
    var err = byId(input.id + '-error');
    if (err) err.hidden = true;
  }

  function showDateError(input) {
    input.setAttribute('aria-invalid', 'true');
    var err = byId(input.id + '-error');
    if (err) err.hidden = false;
  }

  function syncPartyInputs(role) {
    var keys = [['name', 'name'], ['phone', 'phone'], ['email', 'email'], ['address', 'address'], ['nationalId', 'national-id']];
    keys.forEach(function (pair) {
      var el = byId(role + '-' + pair[1]);
      if (el) el.value = state.doc[role][pair[0]] || '';
    });
  }

  function syncSellerInputs() {
    syncPartyInputs('seller');
    renderLogoEditor();
  }

  function syncDocTypeButtons() {
    document.querySelectorAll('[data-doc-type]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-doc-type') === state.doc.type));
    });
  }

  function syncDiscountButtons() {
    var mode = state.doc.globalDiscount.mode;
    document.querySelectorAll('[data-discount-mode]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-discount-mode') === mode));
    });
    byId('discount-suffix').textContent = mode === 'percent' ? '٪' : 'تومان';
  }

  function syncFormFromDoc() {
    var d = state.doc;

    byId('doc-number').value = d.number || '';
    byId('issue-date').value = d.issueDate ? RTL.toPersianDigits(d.issueDate) : '';
    byId('due-date').value = d.dueDate ? RTL.toPersianDigits(d.dueDate) : '';
    clearDateError(byId('issue-date'));
    clearDateError(byId('due-date'));

    syncPartyInputs('seller');
    syncPartyInputs('buyer');
    renderLogoEditor();

    byId('global-discount').value = inputNumber(d.globalDiscount.value, 2);
    syncDiscountButtons();

    byId('tax-enabled').checked = !!d.taxEnabled;
    byId('tax-rate').value = inputNumber(d.taxRate, 2);
    byId('tax-rate').disabled = !d.taxEnabled;

    byId('payment-enabled').checked = !!d.paymentLink.enabled;
    byId('payment-base-url').value = d.paymentLink.baseUrl || '';
    byId('payment-details').open = !!d.paymentLink.enabled;

    byId('notes').value = d.notes || '';
    byId('settled-enabled').checked = !!d.settled;

    syncDocTypeButtons();
    updateProfileUI();
    renderItems();
    refreshAll();
  }

  /* ------------------------------------------------------------------------
     لوگو
     ------------------------------------------------------------------------ */
  function renderLogoEditor() {
    var logo = sanitizeLogo(state.doc.seller.logo);
    var thumb = byId('logo-thumb');
    var img = byId('logo-thumb-img');
    if (logo) {
      if (img.getAttribute('src') !== logo) img.setAttribute('src', logo);
      thumb.hidden = false;
    } else {
      img.removeAttribute('src');
      thumb.hidden = true;
    }
    byId('logo-remove-btn').hidden = !logo;
    byId('logo-upload-label').textContent = logo ? 'تغییر لوگو' : 'افزودن لوگو';
  }

  function resizeLogoFile(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onerror = function () { reject(new Error('read')); };
      reader.onload = function () {
        var img = new Image();
        img.onerror = function () { reject(new Error('image')); };
        img.onload = function () {
          try {
            var w = img.naturalWidth || img.width;
            var h = img.naturalHeight || img.height;
            if (!w || !h || w * h > 40000000) {
              reject(new Error('dimensions'));
              return;
            }
            var maxW = 360;
            var maxH = 180;
            var ratio = Math.min(1, maxW / w, maxH / h);
            var cw = Math.max(1, Math.round(w * ratio));
            var ch = Math.max(1, Math.round(h * ratio));
            var canvas = document.createElement('canvas');
            canvas.width = cw;
            canvas.height = ch;
            var ctx = canvas.getContext('2d');
            if (!ctx) {
              reject(new Error('canvas'));
              return;
            }
            ctx.drawImage(img, 0, 0, cw, ch);
            var outType = file.type === 'image/jpeg' ? 'image/jpeg' : 'image/png';
            var out = outType === 'image/jpeg' ? canvas.toDataURL('image/jpeg', 0.86) : canvas.toDataURL('image/png');
            if (!sanitizeLogo(out)) {
              reject(new Error('encode'));
              return;
            }
            resolve(out);
          } catch (err) {
            reject(err);
          }
        };
        img.setAttribute('src', String(reader.result || ''));
      };
      reader.readAsDataURL(file);
    });
  }

  function onLogoSelected(file) {
    if (!file) return;
    var allowed = ['image/png', 'image/jpeg', 'image/webp'];
    if (allowed.indexOf(file.type) === -1) {
      RTL.toast.error('فقط تصویر PNG، JPG یا WebP پذیرفته می‌شود.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      RTL.toast.error('حجم لوگو نباید بیشتر از ۲ مگابایت باشد.');
      return;
    }
    resizeLogoFile(file).then(function (dataUrl) {
      state.doc.seller.logo = dataUrl;
      renderLogoEditor();
      markDirty();
      refreshAll();
      RTL.toast.success('لوگو بارگذاری شد.');
    }, function () {
      RTL.toast.error('خواندن یا تبدیل فایل لوگو ممکن نشد؛ تصویر دیگری را امتحان کنید.');
    });
  }

  /* ------------------------------------------------------------------------
     پروفایل فروشنده
     ------------------------------------------------------------------------ */
  function updateProfileUI() {
    var has = !!(state.profile && (state.profile.name || state.profile.phone || state.profile.email || state.profile.address || state.profile.nationalId || state.profile.logo));
    byId('seller-profile-restore').hidden = !has;
    byId('seller-profile-save-label').textContent = has ? 'به‌روزرسانی پروفایل فروشنده' : 'ذخیرهٔ پروفایل فروشنده';
  }

  function saveSellerProfile() {
    var profile = normalizeParty(state.doc.seller);
    try {
      localStorage.setItem(SELLER_KEY, JSON.stringify(profile));
    } catch (e) {
      RTL.toast.error('ذخیرهٔ پروفایل فروشنده ممکن نشد؛ فضای مرورگر را بررسی کنید.');
      return;
    }
    state.profile = profile;
    updateProfileUI();
    RTL.toast.success('پروفایل فروشنده برای استفادهٔ مجدد ذخیره شد.');
  }

  function restoreSellerProfile() {
    if (!state.profile) return;
    state.doc.seller = normalizeParty(clone(state.profile));
    syncSellerInputs();
    markDirty();
    refreshAll();
    RTL.toast.success('پروفایل فروشنده بازیابی شد.');
  }

  /* ------------------------------------------------------------------------
     اقلام: رندر، افزودن، حذف و جابه‌جایی
     ------------------------------------------------------------------------ */
  function displayItemValue(field, value) {
    if (field === 'quantity') return inputNumber(value, 3);
    if (field === 'unitPrice' || field === 'discount') return inputNumber(value, 2);
    return value === null || value === undefined ? '' : String(value);
  }

  function renderItems() {
    var list = byId('items-list');
    var template = byId('item-template');
    if (!list || !template) return;
    list.replaceChildren();

    var fieldKeys = {
      description: 'desc',
      quantity: 'qty',
      unit: 'unit',
      unitPrice: 'price',
      discount: 'discount'
    };

    state.doc.items.forEach(function (item, idx) {
      var row = template.content.firstElementChild.cloneNode(true);
      row.setAttribute('data-index', String(idx));

      row.querySelector('[data-row-label]').textContent = 'ردیف ' + faIndex(idx + 1);

      Object.keys(fieldKeys).forEach(function (field) {
        var key = fieldKeys[field];
        var input = row.querySelector('[data-item-field="' + field + '"]');
        var label = row.querySelector('label[for="item-0-' + key + '"]');
        if (label) label.setAttribute('for', 'item-' + idx + '-' + key);
        if (input) {
          input.id = 'item-' + idx + '-' + key;
          input.value = displayItemValue(field, item[field]);
        }
      });

      var rowNo = faIndex(idx + 1);
      var up = row.querySelector('[data-item-action="up"]');
      var down = row.querySelector('[data-item-action="down"]');
      var remove = row.querySelector('[data-item-action="remove"]');
      up.setAttribute('aria-label', 'انتقال ردیف ' + rowNo + ' به بالا');
      down.setAttribute('aria-label', 'انتقال ردیف ' + rowNo + ' به پایین');
      remove.setAttribute('aria-label', 'حذف ردیف ' + rowNo);
      up.disabled = idx === 0;
      down.disabled = idx === state.doc.items.length - 1;

      list.appendChild(row);
    });
  }

  function addItem() {
    state.doc.items.push(makeItem());
    renderItems();
    markDirty();
    refreshAll();
    var row = byId('items-list').lastElementChild;
    if (row) {
      var input = row.querySelector('[data-item-field="description"]');
      if (input) input.focus();
    }
  }

  function moveItem(index, direction) {
    var target = index + direction;
    if (target < 0 || target >= state.doc.items.length) return;
    var items = state.doc.items;
    var moved = items[index];
    items[index] = items[target];
    items[target] = moved;
    renderItems();
    markDirty();
    refreshAll();

    // Keep keyboard focus on the moved row so repeated reordering stays ergonomic.
    var movedRow = byId('items-list').children[target];
    if (movedRow) {
      var sameDir = movedRow.querySelector('[data-item-action="' + (direction === -1 ? 'up' : 'down') + '"]');
      var otherDir = movedRow.querySelector('[data-item-action="' + (direction === -1 ? 'down' : 'up') + '"]');
      if (sameDir && !sameDir.disabled) sameDir.focus();
      else if (otherDir && !otherDir.disabled) otherDir.focus();
    }
  }

  function removeItem(index) {
    if (state.doc.items.length <= 1) {
      RTL.toast.warning('دست‌کم یک ردیف باید در سند باقی بماند.');
      return;
    }
    state.doc.items.splice(index, 1);
    renderItems();
    markDirty();
    refreshAll();
  }

  /* ------------------------------------------------------------------------
     رندر پیش‌نمایش سند
     ------------------------------------------------------------------------ */
  function setText(id, text) {
    var el = byId(id);
    if (el) el.textContent = text === null || text === undefined ? '' : String(text);
  }

  function setLine(id, text) {
    var el = byId(id);
    if (!el) return;
    el.hidden = !text;
    var valueEl = byId(id.replace('-line', ''));
    if (valueEl) valueEl.textContent = text;
  }

  function renderPartyPreview(prefix, party) {
    var p = party || {};
    var name = String(p.name || '').trim();
    var phone = String(p.phone || '').trim();
    var email = String(p.email || '').trim();
    var address = String(p.address || '').trim();
    var nid = String(p.nationalId || '').trim();
    var any = !!(name || phone || email || address || nid);

    var nameEl = byId('inv-' + prefix + '-party-name');
    var fallback = prefix === 'seller' ? 'نام فروشنده' : 'نام خریدار';
    if (nameEl) {
      nameEl.hidden = !any;
      nameEl.textContent = name || fallback;
      nameEl.classList.toggle('is-placeholder', !name);
    }

    setLine('inv-' + prefix + '-address-line', address);
    setLine('inv-' + prefix + '-phone-line', phone);
    setLine('inv-' + prefix + '-email-line', email);
    setLine('inv-' + prefix + '-id-line', nid);

    var empty = byId('inv-' + prefix + '-empty');
    if (empty) empty.hidden = any;
  }

  function renderSellerHeader(party) {
    var p = party || {};
    var name = String(p.name || '').trim();
    var phone = String(p.phone || '').trim();
    var email = String(p.email || '').trim();

    var nameEl = byId('inv-seller-name');
    nameEl.textContent = name || 'نام فروشنده';
    nameEl.classList.toggle('is-placeholder', !name);

    var contact = byId('inv-seller-contact');
    var cPhone = byId('inv-seller-contact-phone');
    var cEmail = byId('inv-seller-contact-email');
    var dot = byId('inv-seller-contact-dot');

    cPhone.textContent = phone;
    cPhone.hidden = !phone;
    cEmail.textContent = email;
    cEmail.hidden = !email;
    dot.hidden = !(phone && email);
    contact.hidden = !(phone || email);
  }

  function renderPreviewLogo() {
    var logo = sanitizeLogo(state.doc.seller.logo);
    var box = byId('inv-logo');
    var img = byId('inv-logo-img');
    if (logo) {
      if (img.getAttribute('src') !== logo) img.setAttribute('src', logo);
      box.hidden = false;
    } else {
      img.removeAttribute('src');
      box.hidden = true;
    }
  }

  function appendNumericCell(tr, label, text, extraClass) {
    var td = document.createElement('td');
    td.className = 'inv-td-num' + (extraClass ? ' ' + extraClass : '');
    td.setAttribute('data-label', label);
    var bdi = document.createElement('bdi');
    bdi.setAttribute('dir', 'ltr');
    bdi.textContent = text;
    td.appendChild(bdi);
    tr.appendChild(td);
    return td;
  }

  function renderItemsPreview(totals) {
    var tbody = byId('inv-items-body');
    if (!tbody) return;
    tbody.replaceChildren();

    state.doc.items.forEach(function (item, idx) {
      var row = totals.rows[idx] || { quantity: 0, unitPrice: 0, discount: 0, total: 0 };
      var tr = document.createElement('tr');

      var indexCell = document.createElement('td');
      indexCell.className = 'inv-td-index';
      indexCell.setAttribute('data-label', 'ردیف');
      indexCell.textContent = faIndex(idx + 1);
      tr.appendChild(indexCell);

      var descCell = document.createElement('td');
      descCell.className = 'inv-td-desc';
      descCell.setAttribute('data-label', 'شرح کالا یا خدمت');
      descCell.textContent = String(item.description || '').trim() || '—';
      tr.appendChild(descCell);

      appendNumericCell(tr, 'تعداد', faNumber(row.quantity, 3));

      var unitCell = document.createElement('td');
      unitCell.setAttribute('data-label', 'واحد');
      unitCell.textContent = String(item.unit || '').trim() || '—';
      tr.appendChild(unitCell);

      appendNumericCell(tr, 'قیمت واحد (تومان)', faNumber(row.unitPrice, 2));
      appendNumericCell(tr, 'تخفیف (تومان)', faNumber(row.discount, 0));
      appendNumericCell(tr, 'مبلغ (تومان)', faNumber(row.total, 0), 'inv-td-total');

      tbody.appendChild(tr);
    });
  }

  function renderPreview() {
    var doc = state.doc;
    var totals = calculateTotals(doc);
    var typeLabel = TYPE_LABELS[doc.type] || TYPE_LABELS.invoice;
    var number = String(doc.number || '').trim();

    document.title = number
      ? typeLabel + ' ' + number + ' | فاکتور آفلاین فارسی'
      : 'فاکتور آفلاین فارسی — فاکتور و پیش‌فاکتور';

    setText('inv-type-title', typeLabel);
    setText('inv-number', number || '—');
    setText('inv-issue-date', displayJalali(doc.issueDate));
    setText('inv-due-date', displayJalali(doc.dueDate));

    renderSellerHeader(doc.seller);
    renderPartyPreview('seller', doc.seller);
    renderPartyPreview('buyer', doc.buyer);
    renderPreviewLogo();
    renderItemsPreview(totals);

    // جمع‌های داخل فرم اقلام
    document.querySelectorAll('.item-row').forEach(function (rowEl) {
      var idx = Number(rowEl.getAttribute('data-index'));
      var target = rowEl.querySelector('[data-row-total]');
      var row = totals.rows[idx];
      if (target) target.textContent = row ? faMoney(row.total) : '۰';
    });

    setText('inv-subtotal', faMoney(totals.subtotal));

    var gdRow = byId('inv-global-discount-row');
    gdRow.hidden = totals.globalDiscount <= 0;
    setText('inv-global-discount', totals.globalDiscount > 0 ? '− ' + faMoney(totals.globalDiscount) : '۰');

    var taxRow = byId('inv-tax-row');
    taxRow.hidden = !totals.taxEnabled;
    setText('inv-tax-label', 'مالیات بر ارزش افزوده (' + faNumber(totals.taxRate, 2) + '٪)');
    setText('inv-tax-amount', faMoney(totals.taxAmount));

    setText('inv-total-toman', faMoney(totals.total));
    setText('inv-total-rial', faMoney(totals.rial));
    setText('inv-words', WORDS.toCurrencyWords(totals.total, 'تومان'));

    var notes = String(doc.notes || '').trim();
    byId('inv-notes-wrap').hidden = !notes;
    setText('inv-notes-text', notes);

    var payInfo = getPaymentInfo(doc, totals);
    var payBox = byId('inv-payment');
    var payLink = byId('inv-payment-link');
    if (payInfo.enabled && payInfo.valid) {
      payBox.hidden = false;
      payLink.setAttribute('href', payInfo.url);
      setText('inv-payment-url', payInfo.url);
    } else {
      payBox.hidden = true;
      payLink.setAttribute('href', '#');
      setText('inv-payment-url', '');
    }

    // مهرهای وضعیت (رسمی / پیش‌فاکتور / تسویه‌شده) و کارت‌های خلاصه
    var typeStamp = doc.type === 'proforma' ? 'پیش‌فاکتور' : 'رسمی';
    var settled = !!doc.settled;
    setText('stamp-type', typeStamp);
    setText('inv-stamp-type', typeStamp);
    byId('stamp-paid').hidden = !settled;
    byId('inv-stamp-paid').hidden = !settled;

    setText('sum-subtotal', faMoney(totals.subtotal));
    setText('sum-discount', totals.globalDiscount > 0 ? '− ' + faMoney(totals.globalDiscount) : faMoney(0));
    setText('sum-tax', totals.taxEnabled ? faMoney(totals.taxAmount) : '—');
    setText('sum-total', faMoney(totals.total));

    renderMiniPaper(doc, totals, typeLabel);
  }

  /* ------------------------------------------------------------------------
     پیش‌نمایش مینیاتوری A4 (پیش‌نویس واقعی سند، هم‌گام با تایپ)
     ------------------------------------------------------------------------ */
  function sizeMiniPaper() {
    var frame = byId('mini-paper-frame');
    var scaler = byId('mini-paper-scaler');
    if (!frame || !scaler) return;
    var w = frame.clientWidth;
    if (!w) return;
    scaler.style.transform = 'scale(' + (w / 794) + ')';
  }

  function miniEscape(v) {
    return String(v === null || v === undefined ? '' : v).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function renderMiniPaper(doc, totals, typeLabel) {
    var scaler = byId('mini-paper-scaler');
    if (!scaler) return;

    var seller = String(doc.seller.name || '').trim();
    var buyer = String(doc.buyer.name || '').trim();
    var number = String(doc.number || '').trim();
    var logo = sanitizeLogo(doc.seller.logo);
    var contact = [String(doc.seller.phone || '').trim(), String(doc.seller.email || '').trim()].filter(Boolean).join(' · ');
    var rows = doc.items.slice(0, 4);
    var restCount = doc.items.length - rows.length;
    var typeStamp = doc.type === 'proforma' ? 'پیش‌فاکتور' : 'رسمی';
    var stampHtml = doc.settled
      ? '<div class="mp-stamp mp-stamp--paid">تسویه‌شده</div>'
      : '<div class="mp-stamp mp-stamp--type">' + typeStamp + '</div>';

    var rowsHtml = rows.map(function (item, idx) {
      var row = totals.rows[idx] || { quantity: 0, unitPrice: 0, total: 0 };
      return '<div class="mp-tr">' +
        '<span class="mp-num">' + faIndex(idx + 1) + '</span>' +
        '<span>' + miniEscape(String(item.description || '').trim() || '—') + '</span>' +
        '<span class="mp-num">' + faNumber(row.quantity, 3) + '</span>' +
        '<span class="mp-num">' + faMoney(row.unitPrice) + '</span>' +
        '<span class="mp-num">' + faMoney(row.total) + '</span>' +
        '</div>';
    }).join('');
    if (restCount > 0) {
      rowsHtml += '<div class="mp-more">… و ' + faIndex(restCount) + ' ردیف دیگر</div>';
    }

    scaler.innerHTML =
      '<div class="mp-doc">' +
        '<div class="mp-head">' +
          '<div class="mp-issuer">' +
            (logo ? '<span class="mp-logo"><img alt="" src="' + logo + '"></span>' : '') +
            '<div><b>' + miniEscape(seller || 'نام فروشنده') + '</b>' +
              (contact ? '<small>' + miniEscape(contact) + '</small>' : '') +
            '</div>' +
          '</div>' +
          '<div class="mp-title"><strong>' + miniEscape(typeLabel) + '</strong>' +
            '<span>' + miniEscape(number || '—') + '</span>' +
            '<em>' + miniEscape(displayJalali(doc.issueDate)) + '</em>' +
          '</div>' +
        '</div>' +
        '<div class="mp-rule"></div>' +
        '<div class="mp-parties">' +
          '<div class="mp-party"><small>فروشنده</small><b>' + miniEscape(seller || '—') + '</b></div>' +
          '<div class="mp-party"><small>خریدار</small><b>' + miniEscape(buyer || '—') + '</b></div>' +
        '</div>' +
        '<div class="mp-table">' +
          '<div class="mp-tr mp-thead"><span class="mp-num">#</span><span>شرح کالا یا خدمت</span>' +
            '<span class="mp-num">تعداد</span><span class="mp-num">قیمت واحد</span><span class="mp-num">مبلغ</span></div>' +
          rowsHtml +
        '</div>' +
        '<div class="mp-total"><div><small>مبلغ قابل پرداخت</small>' +
          '<b>' + faMoney(totals.total) + '<i>تومان</i></b></div>' +
          '<small>معادل ' + faMoney(totals.rial) + ' ریال</small>' +
        '</div>' +
        '<div class="mp-foot"><div class="mp-sign"><span>مهر و امضای فروشنده</span><span>مهر و امضای خریدار</span></div>' +
          stampHtml + '</div>' +
      '</div>';

    sizeMiniPaper();
  }

  function updatePaymentUI() {
    var totals = calculateTotals(state.doc);
    var info = getPaymentInfo(state.doc, totals);
    var badge = byId('payment-status-badge');
    var error = byId('payment-url-error');
    var baseInput = byId('payment-base-url');
    var box = byId('pay-link-box');
    var preview = byId('pay-link-preview');
    var copyBtn = byId('copy-payment-link');

    badge.classList.remove('badge--outline', 'badge--success', 'badge--danger');
    if (!info.enabled) {
      badge.classList.add('badge--outline');
      badge.textContent = 'غیرفعال';
    } else if (!info.valid) {
      badge.classList.add('badge--danger');
      badge.textContent = 'نامعتبر';
    } else {
      badge.classList.add('badge--success');
      badge.textContent = 'فعال';
    }

    var invalid = info.enabled && !info.valid;
    error.hidden = !invalid;
    if (invalid) baseInput.setAttribute('aria-invalid', 'true');
    else baseInput.removeAttribute('aria-invalid');

    box.hidden = !(info.enabled && info.valid);
    preview.textContent = info.enabled && info.valid ? info.url : '';
    copyBtn.disabled = !(info.enabled && info.valid);
  }

  /* ------------------------------------------------------------------------
     عملیات پیش‌نویس‌ها
     ------------------------------------------------------------------------ */
  function findDraft(id) {
    for (var i = 0; i < state.drafts.length; i += 1) {
      if (state.drafts[i].id === id) return state.drafts[i];
    }
    return null;
  }

  function makeTrashButton(ariaLabel) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn--ghost btn--sm btn--icon draft-delete';
    btn.setAttribute('data-draft-action', 'delete');
    btn.setAttribute('aria-label', ariaLabel);
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'icon');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.8');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    var path = document.createElementNS(ns, 'path');
    path.setAttribute('d', 'M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13M10 11v5.5M14 11v5.5');
    svg.appendChild(path);
    btn.appendChild(svg);
    return btn;
  }

  function renderDrafts() {
    var list = byId('drafts-list');
    var empty = byId('drafts-empty');
    if (!list || !empty) return;
    list.replaceChildren();

    var sorted = state.drafts.slice().sort(function (a, b) {
      return new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime();
    });

    empty.hidden = sorted.length > 0;
    list.hidden = sorted.length === 0;

    sorted.forEach(function (rec) {
      var doc = rec.data;
      var totals = calculateTotals(doc);
      var number = String(doc.number || '').trim();

      var li = document.createElement('li');
      li.className = 'draft-item';

      var main = document.createElement('div');
      main.className = 'draft-item__main';

      var top = document.createElement('div');
      top.className = 'draft-item__top';

      var badge = document.createElement('span');
      badge.className = 'badge badge--accent';
      badge.textContent = TYPE_LABELS[doc.type] || TYPE_LABELS.invoice;

      var title = document.createElement('strong');
      title.className = 'draft-item__title';
      var bdi = document.createElement('bdi');
      bdi.setAttribute('dir', 'ltr');
      bdi.textContent = number || 'بدون شماره';
      title.appendChild(bdi);

      top.appendChild(badge);
      top.appendChild(title);
      main.appendChild(top);

      var buyerName = String(doc.buyer.name || '').trim() || 'بدون خریدار';
      var sellerName = String(doc.seller.name || '').trim();
      var meta = document.createElement('p');
      meta.className = 'draft-item__meta';
      meta.textContent = buyerName + (sellerName ? ' · فروشنده: ' + sellerName : '') + ' · ' + faMoney(totals.total) + ' تومان';
      main.appendChild(meta);

      var sub = document.createElement('p');
      sub.className = 'draft-item__sub';
      sub.textContent = 'ذخیره: ' + formatSavedAt(rec.savedAt);
      main.appendChild(sub);

      var actions = document.createElement('div');
      actions.className = 'draft-item__actions';

      var loadBtn = document.createElement('button');
      loadBtn.type = 'button';
      loadBtn.className = 'btn btn--secondary btn--sm';
      loadBtn.setAttribute('data-draft-action', 'load');
      loadBtn.setAttribute('data-draft-id', rec.id);
      loadBtn.textContent = 'بازکردن';

      var dupBtn = document.createElement('button');
      dupBtn.type = 'button';
      dupBtn.className = 'btn btn--ghost btn--sm';
      dupBtn.setAttribute('data-draft-action', 'duplicate');
      dupBtn.setAttribute('data-draft-id', rec.id);
      dupBtn.textContent = 'تکثیر';

      var delBtn = makeTrashButton('حذف پیش‌نویس ' + (number || 'بدون شماره'));
      delBtn.setAttribute('data-draft-id', rec.id);

      actions.appendChild(loadBtn);
      actions.appendChild(dupBtn);
      actions.appendChild(delBtn);

      li.appendChild(main);
      li.appendChild(actions);
      list.appendChild(li);
    });
  }

  function closeDialog(dialog) {
    if (dialog && dialog.open) dialog.close();
  }

  function openConfirm(options) {
    var opts = options || {};
    byId('confirm-title').textContent = opts.title || 'تأیید';
    byId('confirm-message').textContent = opts.message || '';
    var ok = byId('confirm-ok');
    ok.textContent = opts.confirmLabel || 'تأیید';
    ok.className = 'btn ' + (opts.danger === false ? 'btn--primary' : 'btn--danger');
    state.confirmAction = typeof opts.onConfirm === 'function' ? opts.onConfirm : null;
    var dialog = byId('confirm-dialog');
    if (!dialog.open) dialog.showModal();
  }

  function saveCurrentDraft() {
    var now = new Date().toISOString();
    var id = state.currentDraftId || makeId('draft');
    var data = clone(state.doc);
    data.schemaVersion = 1;

    var next = state.drafts.slice();
    var found = -1;
    for (var i = 0; i < next.length; i += 1) {
      if (next[i].id === id) { found = i; break; }
    }
    var record = { id: id, savedAt: now, data: data };
    if (found >= 0) next[found] = record;
    else next.unshift(record);

    if (!writeDrafts(next)) return;

    state.drafts = next;
    state.currentDraftId = id;
    state.dirty = false;
    setSaveState('saved');
    updateDraftCounts();
    renderDrafts();
    RTL.toast.success(found >= 0 ? 'پیش‌نویس به‌روزرسانی شد.' : 'پیش‌نویس ذخیره شد.');
  }

  function applyDraft(rec) {
    state.doc = normalizeDoc(clone(rec.data));
    state.currentDraftId = rec.id;
    state.dirty = false;
    syncFormFromDoc();
    setSaveState('saved');
    closeDialog(byId('drafts-dialog'));
    RTL.toast.success('پیش‌نویس باز شد.');
  }

  function requestLoadDraft(rec) {
    if (!rec) return;
    if (state.dirty) {
      openConfirm({
        title: 'بارگذاری پیش‌نویس؟',
        message: 'تغییرات ذخیره‌نشدهٔ سند فعلی از بین می‌رود. ادامه می‌دهید؟',
        confirmLabel: 'بارگذاری',
        danger: false,
        onConfirm: function () { applyDraft(rec); }
      });
    } else {
      applyDraft(rec);
    }
  }

  function makeCopyNumber(original) {
    var base = String(original || '').trim();
    var existing = {};
    state.drafts.forEach(function (rec) {
      existing[String(rec.data.number || '').trim()] = true;
    });
    if (!base) return 'COPY';
    var candidate = base + '-COPY';
    var n = 2;
    while (existing[candidate]) {
      candidate = base + '-COPY-' + n;
      n += 1;
    }
    return candidate;
  }

  function duplicateDraft(rec) {
    if (!rec) return;
    var data = normalizeDoc(clone(rec.data));
    data.number = makeCopyNumber(data.number);
    var copy = { id: makeId('draft'), savedAt: new Date().toISOString(), data: data };
    var next = state.drafts.concat([copy]);
    if (!writeDrafts(next)) return;
    state.drafts = next;
    updateDraftCounts();
    renderDrafts();
    RTL.toast.success('پیش‌نویس تکثیر شد.');
  }

  function deleteDraft(id) {
    var next = state.drafts.filter(function (rec) { return rec.id !== id; });
    if (next.length === state.drafts.length) return;
    if (!writeDrafts(next)) return;
    state.drafts = next;
    if (state.currentDraftId === id) {
      state.currentDraftId = null;
      state.dirty = true;
      setSaveState('dirty');
    }
    updateDraftCounts();
    renderDrafts();
    RTL.toast.success('پیش‌نویس حذف شد.');
  }

  function requestDeleteDraft(rec) {
    if (!rec) return;
    openConfirm({
      title: 'حذف پیش‌نویس؟',
      message: 'این پیش‌نویس برای همیشه از حافظهٔ همین مرورگر حذف می‌شود و قابل بازگشت نیست.',
      confirmLabel: 'حذف',
      danger: true,
      onConfirm: function () { deleteDraft(rec.id); }
    });
  }

  function requestNewDoc() {
    var perform = function () {
      state.doc = createBlankDoc(true);
      state.currentDraftId = null;
      state.dirty = false;
      syncFormFromDoc();
      setSaveState('unsaved');
      closeDialog(byId('drafts-dialog'));
      RTL.toast.info('سند جدید آماده شد.');
    };
    if (state.dirty) {
      openConfirm({
        title: 'ساخت سند جدید؟',
        message: 'تغییرات ذخیره‌نشدهٔ سند فعلی از بین می‌رود. ادامه می‌دهید؟',
        confirmLabel: 'سند جدید',
        danger: false,
        onConfirm: perform
      });
    } else {
      perform();
    }
  }

  function openDraftsDialog() {
    renderDrafts();
    var dialog = byId('drafts-dialog');
    if (!dialog.open) dialog.showModal();
  }

  function exportBackup() {
    if (!state.drafts.length) {
      RTL.toast.info('هنوز پیش‌نویسی برای خروجی گرفتن وجود ندارد.');
      return;
    }
    var payload = {
      format: 'fa-invoice-backup',
      version: 1,
      app: 'fa-invoice',
      exportedAt: new Date().toISOString(),
      drafts: state.drafts
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = 'fa-invoice-backup-' + jalaliDefault(0).replace(/\//g, '-') + '.json';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    RTL.toast.success('فایل پشتیبان JSON آماده شد.');
  }

  function importBackupText(text) {
    var parsed;
    try {
      parsed = JSON.parse(String(text || ''));
    } catch (e) {
      RTL.toast.error('فایل پشتیبان معتبر نیست.');
      return;
    }

    var incoming = null;
    if (Array.isArray(parsed)) incoming = parsed;
    else if (parsed && typeof parsed === 'object' && Array.isArray(parsed.drafts)) incoming = parsed.drafts;

    if (!incoming) {
      RTL.toast.error('فایل پشتیبان معتبر نیست.');
      return;
    }

    var next = state.drafts.slice();
    var usedIds = {};
    next.forEach(function (rec) { usedIds[rec.id] = true; });

    var added = 0;
    incoming.forEach(function (raw) {
      if (!raw || typeof raw !== 'object') return;
      var dataRaw = null;
      if (raw.data && typeof raw.data === 'object') {
        dataRaw = raw.data;
      } else if (raw.items || raw.seller || raw.buyer || raw.number) {
        dataRaw = raw;
      }
      if (!dataRaw) return;

      var id = raw.id ? String(raw.id) : makeId('draft');
      while (usedIds[id]) id = makeId('draft');
      usedIds[id] = true;

      next.push({
        id: id,
        savedAt: normalizeIso(raw.savedAt),
        data: normalizeDoc(dataRaw)
      });
      added += 1;
    });

    if (!added) {
      RTL.toast.error('هیچ پیش‌نویس معتبری در فایل پیدا نشد.');
      return;
    }
    if (!writeDrafts(next)) return;

    state.drafts = next;
    updateDraftCounts();
    renderDrafts();
    RTL.toast.success(faIndex(added) + ' پیش‌نویس وارد شد.');
  }

  function onImportFile(file) {
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      RTL.toast.error('حجم فایل پشتیبان بیش از حد مجاز است.');
      return;
    }
    var reader = new FileReader();
    reader.onerror = function () { RTL.toast.error('خواندن فایل پشتیبان ممکن نشد.'); };
    reader.onload = function () { importBackupText(String(reader.result || '')); };
    reader.readAsText(file);
  }

  /* ------------------------------------------------------------------------
     اتصال رویدادها
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // تبدیل نوع سند
    document.querySelectorAll('[data-doc-type]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mode = btn.getAttribute('data-doc-type');
        if (!TYPE_LABELS[mode] || state.doc.type === mode) return;
        var previous = state.doc.type;
        state.doc.type = mode;
        if (String(state.doc.number || '').trim() === DEFAULT_NUMBERS[previous]) {
          state.doc.number = DEFAULT_NUMBERS[mode];
          byId('doc-number').value = state.doc.number;
        }
        syncDocTypeButtons();
        markDirty();
        refreshAll();
      });
    });

    // شماره سند
    byId('doc-number').addEventListener('input', function (e) {
      state.doc.number = e.target.value;
      markDirty();
      refreshAll();
    });

    // تاریخ‌ها
    [['issue-date', 'issueDate'], ['due-date', 'dueDate']].forEach(function (pair) {
      var input = byId(pair[0]);
      var key = pair[1];
      input.addEventListener('input', function () {
        var canonical = parseJalaliDate(input.value);
        state.doc[key] = canonical || RTL.toLatinDigits(input.value).trim().replace(/[.\-]/g, '/');
        clearDateError(input);
        markDirty();
        refreshAll();
      });
      input.addEventListener('blur', function () {
        var raw = input.value.trim();
        if (!raw) {
          state.doc[key] = '';
          clearDateError(input);
          refreshAll();
          return;
        }
        var canonical = parseJalaliDate(raw);
        if (canonical) {
          state.doc[key] = canonical;
          input.value = RTL.toPersianDigits(canonical);
          clearDateError(input);
          refreshAll();
        } else {
          showDateError(input);
        }
      });
    });

    // فیلدهای متنی متصل به مدل
    document.querySelectorAll('[data-bind]').forEach(function (el) {
      el.addEventListener('input', function () {
        var path = el.getAttribute('data-bind');
        if (path === 'notes') {
          state.doc.notes = el.value;
        } else {
          var parts = path.split('.');
          if (parts.length === 2 && state.doc[parts[0]]) state.doc[parts[0]][parts[1]] = el.value;
        }
        markDirty();
        refreshAll();
      });
    });

    // نوع تخفیف
    document.querySelectorAll('[data-discount-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mode = btn.getAttribute('data-discount-mode');
        if (mode !== 'percent' && mode !== 'amount') return;
        if (state.doc.globalDiscount.mode === mode) return;

        var totals = calculateTotals(state.doc);
        var current = nonNegative(parseNumber(state.doc.globalDiscount.value));
        var converted = 0;
        if (totals.subtotal > 0) {
          if (mode === 'percent') {
            converted = Math.round((Math.min(current, totals.subtotal) / totals.subtotal) * 100 * 100) / 100;
          } else {
            converted = Math.round(totals.subtotal * Math.min(current, 100) / 100);
          }
        }
        state.doc.globalDiscount.mode = mode;
        state.doc.globalDiscount.value = converted;
        byId('global-discount').value = inputNumber(converted, 2);
        syncDiscountButtons();
        markDirty();
        refreshAll();
      });
    });

    // تخفیف کلی
    var discountInput = byId('global-discount');
    discountInput.addEventListener('input', function () {
      state.doc.globalDiscount.value = nonNegative(parseNumber(discountInput.value));
      markDirty();
      refreshAll();
    });
    discountInput.addEventListener('blur', function () {
      var value = nonNegative(parseNumber(discountInput.value));
      if (state.doc.globalDiscount.mode === 'percent') value = Math.min(value, 100);
      state.doc.globalDiscount.value = value;
      discountInput.value = inputNumber(value, 2);
      refreshAll();
    });

    // مالیات
    var taxEnabled = byId('tax-enabled');
    var taxRate = byId('tax-rate');
    taxEnabled.addEventListener('change', function () {
      state.doc.taxEnabled = !!taxEnabled.checked;
      taxRate.disabled = !state.doc.taxEnabled;
      markDirty();
      refreshAll();
    });
    taxRate.addEventListener('input', function () {
      state.doc.taxRate = nonNegative(parseNumber(taxRate.value));
      markDirty();
      refreshAll();
    });
    taxRate.addEventListener('blur', function () {
      var value = Math.min(100, nonNegative(parseNumber(taxRate.value)));
      state.doc.taxRate = value;
      taxRate.value = inputNumber(value, 2);
      refreshAll();
    });

    // لینک پرداخت
    byId('payment-enabled').addEventListener('change', function (e) {
      state.doc.paymentLink.enabled = !!e.target.checked;
      markDirty();
      refreshAll();
    });
    byId('payment-base-url').addEventListener('input', function (e) {
      state.doc.paymentLink.baseUrl = e.target.value;
      markDirty();
      refreshAll();
    });
    byId('copy-payment-link').addEventListener('click', function () {
      var info = getPaymentInfo(state.doc, calculateTotals(state.doc));
      if (!info.enabled || !info.valid || !info.url) {
        RTL.toast.warning('ابتدا لینک پرداخت را فعال و آدرس پایه را درست وارد کنید.');
        return;
      }
      RTL.copyText(info.url, {
        successMessage: 'پیوند پرداخت کپی شد.',
        errorMessage: 'کپی خودکار ممکن نشد؛ پیوند را دستی انتخاب و کپی کنید.'
      });
    });

    // اقلام: ورودی‌ها و دکمه‌ها (event delegation)
    var itemsList = byId('items-list');
    itemsList.addEventListener('input', function (e) {
      var field = e.target.getAttribute && e.target.getAttribute('data-item-field');
      var rowEl = e.target.closest ? e.target.closest('.item-row') : null;
      if (!field || !rowEl) return;
      var idx = Number(rowEl.getAttribute('data-index'));
      var item = state.doc.items[idx];
      if (!item) return;

      if (field === 'description' || field === 'unit') {
        item[field] = e.target.value;
      } else if (field === 'quantity' || field === 'unitPrice' || field === 'discount') {
        item[field] = nonNegative(parseNumber(e.target.value));
      } else {
        return;
      }
      markDirty();
      refreshAll();
    });
    itemsList.addEventListener('focusout', function (e) {
      var field = e.target.getAttribute && e.target.getAttribute('data-item-field');
      if (!field || field === 'description' || field === 'unit') return;
      var rowEl = e.target.closest ? e.target.closest('.item-row') : null;
      if (!rowEl) return;
      var idx = Number(rowEl.getAttribute('data-index'));
      var item = state.doc.items[idx];
      if (!item) return;
      e.target.value = displayItemValue(field, item[field]);
    });
    itemsList.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-item-action]') : null;
      if (!btn) return;
      var rowEl = btn.closest('.item-row');
      if (!rowEl) return;
      var idx = Number(rowEl.getAttribute('data-index'));
      var action = btn.getAttribute('data-item-action');
      if (action === 'up') moveItem(idx, -1);
      else if (action === 'down') moveItem(idx, 1);
      else if (action === 'remove') removeItem(idx);
    });
    byId('add-item-btn').addEventListener('click', addItem);

    // لوگو
    byId('logo-upload-btn').addEventListener('click', function () {
      byId('seller-logo-input').click();
    });
    byId('seller-logo-input').addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      e.target.value = '';
      onLogoSelected(file);
    });
    byId('logo-remove-btn').addEventListener('click', function () {
      state.doc.seller.logo = '';
      renderLogoEditor();
      markDirty();
      refreshAll();
      RTL.toast.info('لوگو حذف شد.');
    });

    // پروفایل فروشنده
    byId('seller-profile-save').addEventListener('click', saveSellerProfile);
    byId('seller-profile-restore').addEventListener('click', restoreSellerProfile);

    // سربرگ
    byId('save-btn').addEventListener('click', saveCurrentDraft);
    byId('drafts-btn').addEventListener('click', openDraftsDialog);
    byId('print-btn').addEventListener('click', function () { window.print(); });

    // گفتگوی پیش‌نویس‌ها
    byId('drafts-list').addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-draft-action]') : null;
      if (!btn) return;
      var rec = findDraft(btn.getAttribute('data-draft-id'));
      if (!rec) return;
      var action = btn.getAttribute('data-draft-action');
      if (action === 'load') requestLoadDraft(rec);
      else if (action === 'duplicate') duplicateDraft(rec);
      else if (action === 'delete') requestDeleteDraft(rec);
    });
    byId('export-btn').addEventListener('click', exportBackup);
    byId('import-btn').addEventListener('click', function () {
      byId('import-file').click();
    });
    byId('import-file').addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      e.target.value = '';
      onImportFile(file);
    });
    byId('new-doc-btn').addEventListener('click', requestNewDoc);

    // بستن عمومی گفتگوها
    document.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-close-dialog]') : null;
      if (!btn) return;
      var dialog = btn.closest('dialog');
      if (dialog) closeDialog(dialog);
    });
    byId('confirm-dialog').addEventListener('close', function () {
      state.confirmAction = null;
    });
    byId('confirm-ok').addEventListener('click', function () {
      var action = state.confirmAction;
      state.confirmAction = null;
      closeDialog(byId('confirm-dialog'));
      if (typeof action === 'function') action();
    });

    // وضعیت تسویه (مهر «تسویه‌شده»)
    byId('settled-enabled').addEventListener('change', function (e) {
      state.doc.settled = !!e.target.checked;
      markDirty();
      refreshAll();
    });

    // پوسته
    document.querySelectorAll('#theme-switch [data-theme-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        RTL.theme.set(btn.getAttribute('data-theme-mode'));
      });
    });
    syncThemeButtons(RTL.theme.get());
    RTL.theme.onChange(function (evt) {
      syncThemeButtons(evt.mode);
    });

    // مقیاس‌بندی برگهٔ مینیاتوری با تغییر اندازهٔ صفحه
    window.addEventListener('resize', sizeMiniPaper);
    if (typeof ResizeObserver === 'function') {
      var miniFrame = byId('mini-paper-frame');
      if (miniFrame) new ResizeObserver(sizeMiniPaper).observe(miniFrame);
    }
  }

  function syncThemeButtons(mode) {
    document.querySelectorAll('#theme-switch [data-theme-mode]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-theme-mode') === mode));
    });
  }

  /* ------------------------------------------------------------------------
     راه‌اندازی
     ------------------------------------------------------------------------ */
  function init() {
    state.drafts = loadDrafts();
    state.profile = loadSellerProfile();
    state.doc = createBlankDoc(true);
    state.currentDraftId = null;
    state.dirty = false;

    bindEvents();
    syncFormFromDoc();
    updateDraftCounts();
    setSaveState('unsaved');

    if ('serviceWorker' in navigator && /^https?:$/.test(window.location.protocol)) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('./sw.js').catch(function () { /* offline/file use still fine */ });
      });
    }
  }

  // API کوچک برای آزمون‌های محاسباتی (بدون اثر جانبی)
  window.FAInvoice = {
    calculateTotals: calculateTotals,
    getPaymentInfo: getPaymentInfo,
    parseNumber: parseNumber
  };

  init();
})();

/* Mehdi Apps — Offline PDF Toolkit engine (pure JavaScript, no external libraries).
   - imagesToPdf: builds a valid multi-page PDF from JPEG images (DCTDecode).
   - mergePdfs / extractPages: parses PDF object trees (classic xref tables and
     PDF 1.5+ xref streams with object streams via DecompressionStream), copies page
     objects and their referenced resources as-is, and writes a clean new PDF.
   Limitations (honest): encrypted PDFs are rejected with code ENCRYPTED; PDFs using
   filters other than FlateDecode in their object streams / xref streams (e.g. LZW,
   ASCII85 in the cross-reference machinery) are rejected with UNSUPPORTED; browsers
   without DecompressionStream reject compressed PDFs with NEEDS_DECOMPRESS. */
(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.PDFToolkit = api;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this), function () {
  "use strict";

  function PDFError(code, detail) {
    var e = Error.call(this, code + (detail ? ": " + detail : ""));
    this.name = "PDFError";
    this.code = code;
    this.detail = detail || "";
    this.message = e.message;
  }
  PDFError.prototype = Object.create(Error.prototype);
  PDFError.prototype.constructor = PDFError;

  /* ================= Byte helpers ================= */
  function ByteWriter() { this.chunks = []; this.len = 0; }
  ByteWriter.prototype.writeStr = function (s) {
    var a = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i) & 0xFF;
    this.chunks.push(a);
    this.len += a.length;
  };
  ByteWriter.prototype.writeBytes = function (u8) { this.chunks.push(u8); this.len += u8.length; };
  ByteWriter.prototype.toUint8 = function () {
    var out = new Uint8Array(this.len), pos = 0;
    for (var i = 0; i < this.chunks.length; i++) { out.set(this.chunks[i], pos); pos += this.chunks[i].length; }
    return out;
  };

  function binStr(u8, start, end) {
    var s = "";
    for (var i = start; i < end; i++) s += String.fromCharCode(u8[i]);
    return s;
  }
  function isWs(b) { return b === 0 || b === 9 || b === 10 || b === 12 || b === 13 || b === 32; }
  function isDelim(b) { return b === 40 || b === 41 || b === 60 || b === 62 || b === 91 || b === 93 || b === 123 || b === 125 || b === 47 || b === 37; }
  function skipWs(d, p, end) {
    while (p < end) {
      var b = d[p];
      if (isWs(b)) { p++; continue; }
      if (b === 37) { while (p < end && d[p] !== 10 && d[p] !== 13) p++; continue; }
      break;
    }
    return p;
  }
  function tryReadUInt(d, p, end) {
    var q = p;
    while (q < end && d[q] >= 48 && d[q] <= 57) q++;
    if (q === p) return null;
    return { val: parseInt(binStr(d, p, q), 10), end: q };
  }
  function indexOfStr(d, str, from) {
    var first = str.charCodeAt(0);
    for (var i = from; i <= d.length - str.length; i++) {
      if (d[i] !== first) continue;
      var ok = true;
      for (var j = 1; j < str.length; j++) if (d[i + j] !== str.charCodeAt(j)) { ok = false; break; }
      if (ok) return i;
    }
    return -1;
  }

  /* ================= PDF object parser ================= */
  function parseName(d, p, end) {
    p++;
    var name = "";
    while (p < end) {
      var b = d[p];
      if (isWs(b) || isDelim(b)) break;
      if (b === 35 && p + 2 < end) {
        var h = parseInt(binStr(d, p + 1, p + 3), 16);
        if (!isNaN(h)) { name += String.fromCharCode(h); p += 3; continue; }
      }
      name += String.fromCharCode(b);
      p++;
    }
    return { node: { t: "name", v: name }, pos: p };
  }
  function parseLiteralString(d, p, end) {
    var start = p;
    p++;
    var depth = 1;
    while (p < end && depth > 0) {
      var b = d[p];
      if (b === 92) { p += 2; continue; }
      if (b === 40) depth++;
      else if (b === 41) { depth--; if (depth === 0) { p++; break; } }
      p++;
    }
    return { node: { t: "raw", v: binStr(d, start, Math.min(p, end)) }, pos: p };
  }
  function parseHexString(d, p, end) {
    var start = p;
    p++;
    while (p < end && d[p] !== 62) p++;
    if (p < end) p++;
    return { node: { t: "raw", v: binStr(d, start, p) }, pos: p };
  }
  function parseNumberOrRef(d, p, end) {
    var start = p;
    if (d[p] === 43 || d[p] === 45) p++;
    while (p < end && ((d[p] >= 48 && d[p] <= 57) || d[p] === 46)) p++;
    var txt = binStr(d, start, p);
    var isInt = /^[+-]?\d+$/.test(txt);
    var val = parseFloat(txt);
    if (isInt) {
      var q = skipWs(d, p, end);
      var second = tryReadUInt(d, q, end);
      if (second) {
        var q2 = skipWs(d, second.end, end);
        if (q2 < end && d[q2] === 82) { // 'R'
          var after = q2 + 1;
          if (after >= end || isWs(d[after]) || isDelim(d[after])) {
            return { node: { t: "ref", num: val, gen: second.val }, pos: after };
          }
        }
      }
    }
    return { node: { t: "num", v: val }, pos: p };
  }
  function parseDict(d, p, end, depth) {
    p += 2;
    var entries = [];
    for (;;) {
      p = skipWs(d, p, end);
      if (p >= end) break;
      if (d[p] === 62 && p + 1 < end && d[p + 1] === 62) { p += 2; break; }
      if (d[p] !== 47) {
        var skipRes = parseValue(d, p, end, depth + 1);
        if (skipRes.pos === p) p++; else p = skipRes.pos;
        continue;
      }
      var kn = parseName(d, p, end);
      p = kn.pos;
      var vr = parseValue(d, p, end, depth + 1);
      p = vr.pos;
      entries.push({ k: kn.node.v, v: vr.node });
    }
    return { node: { t: "dict", v: entries }, pos: p };
  }
  function parseArray(d, p, end, depth) {
    p++;
    var items = [];
    for (;;) {
      p = skipWs(d, p, end);
      if (p >= end) break;
      if (d[p] === 93) { p++; break; }
      var r = parseValue(d, p, end, depth + 1);
      if (r.pos === p) p++; else p = r.pos;
      items.push(r.node);
    }
    return { node: { t: "arr", v: items }, pos: p };
  }
  function parseValue(d, p, end, depth) {
    if (depth > 200) throw new PDFError("UNSUPPORTED", "nesting");
    p = skipWs(d, p, end);
    if (p >= end) return { node: null, pos: p };
    var b = d[p];
    if (b === 47) return parseName(d, p, end);
    if (b === 40) return parseLiteralString(d, p, end);
    if (b === 60) {
      if (p + 1 < end && d[p + 1] === 60) return parseDict(d, p, end, depth);
      return parseHexString(d, p, end);
    }
    if (b === 91) return parseArray(d, p, end, depth);
    if (b === 43 || b === 45 || b === 46 || (b >= 48 && b <= 57)) return parseNumberOrRef(d, p, end);
    var start = p;
    while (p < end && !isWs(d[p]) && !isDelim(d[p])) p++;
    if (p === start) p++;
    var w = binStr(d, start, p);
    if (w === "true") return { node: { t: "bool", v: true }, pos: p };
    if (w === "false") return { node: { t: "bool", v: false }, pos: p };
    if (w === "null") return { node: { t: "null" }, pos: p };
    return { node: { t: "kw", v: w }, pos: p };
  }
  function dictGet(dict, key) {
    if (!dict || dict.t !== "dict") return null;
    for (var i = 0; i < dict.v.length; i++) if (dict.v[i].k === key) return dict.v[i].v;
    return null;
  }
  function dictSet(dict, key, node) {
    for (var i = 0; i < dict.v.length; i++) if (dict.v[i].k === key) { dict.v[i].v = node; return; }
    dict.v.push({ k: key, v: node });
  }
  function dictDel(dict, key) {
    if (!dict || dict.t !== "dict") return;
    dict.v = dict.v.filter(function (e) { return e.k !== key; });
  }
  function nameVal(node) { return node && node.t === "name" ? node.v : null; }
  function numVal(node) { return node && node.t === "num" ? node.v : null; }

  /* ================= Decompression + predictors ================= */
  async function inflateTry(format, data) {
    var ds = new DecompressionStream(format);
    var writer = ds.writable.getWriter();
    var writeDone = writer.write(data).then(function () { return writer.close(); }, function () { return null; });
    var reader = ds.readable.getReader();
    var chunks = [];
    var total = 0;
    for (;;) {
      var r = await reader.read();
      if (r.done) break;
      chunks.push(r.value);
      total += r.value.length;
    }
    await writeDone;
    var out = new Uint8Array(total), pos = 0;
    for (var i = 0; i < chunks.length; i++) { out.set(chunks[i], pos); pos += chunks[i].length; }
    return out;
  }
  async function inflateBytes(data) {
    if (typeof DecompressionStream === "undefined") throw new PDFError("NEEDS_DECOMPRESS");
    try {
      return await inflateTry("deflate", data);
    } catch (e) {
      try {
        return await inflateTry("deflate-raw", data);
      } catch (e2) {
        throw new PDFError("UNSUPPORTED", "inflate failed");
      }
    }
  }
  function paeth(a, b, c) {
    var p = a + b - c;
    var pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
    if (pa <= pb && pa <= pc) return a;
    if (pb <= pc) return b;
    return c;
  }
  function applyPredictor(data, parmsNode) {
    if (!parmsNode || parmsNode.t !== "dict") return data;
    var predictor = numVal(dictGet(parmsNode, "Predictor")) || 1;
    if (predictor <= 1) return data;
    if (predictor === 2) throw new PDFError("UNSUPPORTED", "TIFF predictor");
    if (predictor < 10) return data;
    var colors = numVal(dictGet(parmsNode, "Colors")) || 1;
    var bpc = numVal(dictGet(parmsNode, "BitsPerComponent")) || 8;
    var columns = numVal(dictGet(parmsNode, "Columns")) || 1;
    var bpp = Math.max(1, Math.ceil(colors * bpc / 8));
    var rowLen = Math.ceil(columns * colors * bpc / 8);
    if (rowLen <= 0) return data;
    var rows = Math.floor(data.length / (rowLen + 1));
    var out = new Uint8Array(rows * rowLen);
    var prev = new Uint8Array(rowLen);
    for (var r = 0; r < rows; r++) {
      var base = r * (rowLen + 1);
      var ft = data[base];
      var cur = out.subarray(r * rowLen, (r + 1) * rowLen);
      for (var x = 0; x < rowLen; x++) {
        var rawv = data[base + 1 + x];
        var left = x >= bpp ? cur[x - bpp] : 0;
        var up = prev[x];
        var upLeft = x >= bpp ? prev[x - bpp] : 0;
        var val;
        if (ft === 0) val = rawv;
        else if (ft === 1) val = (rawv + left) & 255;
        else if (ft === 2) val = (rawv + up) & 255;
        else if (ft === 3) val = (rawv + ((left + up) >> 1)) & 255;
        else if (ft === 4) val = (rawv + paeth(left, up, upLeft)) & 255;
        else val = rawv;
        cur[x] = val;
      }
      prev = cur;
    }
    return out;
  }
  function readBE(bytes, pos, len) {
    var v = 0;
    for (var i = 0; i < len; i++) v = v * 256 + bytes[pos + i];
    return v;
  }

  /* ================= PDF document reader ================= */
  function PdfDoc(bytes, name) {
    this.bytes = bytes;
    this.name = name || "";
    this.xref = new Map();
    this.trailer = null;
    this.encrypted = false;
    this.cache = new Map();
    this.loading = new Set();
    this.pages = null;
    this.pageByNum = new Map();
    this.dropNums = new Set();
    this.rootRef = null;
    this.lastXrefError = null;
  }

  PdfDoc.prototype.decodeStream = async function (obj) {
    var dict = obj.value;
    var raw = obj.stream || new Uint8Array(0);
    var filterNode = dictGet(dict, "Filter");
    var filters = [];
    if (filterNode) {
      if (filterNode.t === "name") filters = [filterNode.v];
      else if (filterNode.t === "arr") filters = filterNode.v.map(function (n) { return nameVal(n); }).filter(Boolean);
    }
    var parmsNode = dictGet(dict, "DecodeParms");
    if (parmsNode && parmsNode.t === "ref") {
      var po = await this.getObject(parmsNode.num);
      parmsNode = po ? po.value : null;
    }
    var data = raw;
    for (var i = 0; i < filters.length; i++) {
      var f = filters[i];
      if (f === "FlateDecode" || f === "Fl") {
        data = await inflateBytes(data);
        var pn = parmsNode;
        if (pn && pn.t === "arr") pn = pn.v[i] || null;
        data = applyPredictor(data, pn);
      } else {
        throw new PDFError("UNSUPPORTED", "filter " + f);
      }
    }
    return data;
  };

  PdfDoc.prototype.parseIndirectAt = async function (offset) {
    var d = this.bytes, end = d.length;
    if (offset < 0 || offset >= end) return null;
    var p = skipWs(d, offset, end);
    var n1 = tryReadUInt(d, p, end);
    if (!n1) return null;
    p = skipWs(d, n1.end, end);
    var n2 = tryReadUInt(d, p, end);
    if (!n2) return null;
    p = skipWs(d, n2.end, end);
    if (binStr(d, p, Math.min(p + 3, end)) !== "obj") return null;
    p += 3;
    var res = parseValue(d, p, end, 0);
    var value = res.node;
    p = skipWs(d, res.pos, end);
    var stream = null;
    if (binStr(d, p, Math.min(p + 6, end)) === "stream") {
      p += 6;
      if (d[p] === 13) { p++; if (d[p] === 10) p++; }
      else if (d[p] === 10) p++;
      var dataStart = p;
      var lenNode = value && value.t === "dict" ? dictGet(value, "Length") : null;
      var len = null;
      if (lenNode && lenNode.t === "num") len = lenNode.v;
      else if (lenNode && lenNode.t === "ref") {
        var lo = await this.getObject(lenNode.num);
        if (lo && lo.value && lo.value.t === "num") len = lo.value.v;
      }
      var dataEnd = dataStart + (len || 0);
      if (len == null || dataEnd > end || dataEnd < dataStart) {
        var esIdx = indexOfStr(d, "endstream", dataStart);
        dataEnd = esIdx >= 0 ? esIdx : end;
        if (dataEnd > dataStart && d[dataEnd - 1] === 10) dataEnd--;
        if (dataEnd > dataStart && d[dataEnd - 1] === 13) dataEnd--;
      }
      stream = d.subarray(dataStart, Math.min(dataEnd, end));
    }
    return { num: n1.val, gen: n2.val, value: value, stream: stream };
  };

  PdfDoc.prototype.getFromObjStm = async function (stmNum, wantNum) {
    var stmObj = await this.getObject(stmNum);
    if (!stmObj || !stmObj.stream) return null;
    var data = await this.decodeStream(stmObj);
    var n = numVal(dictGet(stmObj.value, "N")) || 0;
    var first = numVal(dictGet(stmObj.value, "First")) || 0;
    var header = binStr(data, 0, Math.min(first, data.length));
    var parts = header.replace(/^\s+|\s+$/g, "").split(/\s+/);
    var found = -1;
    for (var i = 0; i + 1 < parts.length && i / 2 < n; i += 2) {
      if (parseInt(parts[i], 10) === wantNum) { found = parseInt(parts[i + 1], 10); break; }
    }
    if (found < 0) return null;
    var abs = first + found;
    var res = parseValue(data, abs, data.length, 0);
    return { num: wantNum, gen: 0, value: res.node, stream: null };
  };

  PdfDoc.prototype.getObject = async function (num) {
    if (this.cache.has(num)) return this.cache.get(num);
    if (this.loading.has(num)) return null;
    this.loading.add(num);
    var obj = null;
    try {
      var entry = this.xref.get(num);
      if (entry) {
        if (entry.type === 0) obj = null;
        else if (entry.type === 1) obj = await this.parseIndirectAt(entry.offset);
        else if (entry.type === 2) obj = await this.getFromObjStm(entry.stm, num);
      }
    } catch (e) {
      if (e instanceof PDFError && (e.code === "NEEDS_DECOMPRESS")) throw e;
      obj = null;
    } finally {
      this.loading.delete(num);
    }
    this.cache.set(num, obj);
    return obj;
  };

  PdfDoc.prototype.decodeXrefStream = async function (obj) {
    var dict = obj.value;
    var wNode = dictGet(dict, "W");
    if (!wNode || wNode.t !== "arr" || wNode.v.length < 3) throw new PDFError("UNSUPPORTED", "xref W");
    var w = wNode.v.map(function (n) { return numVal(n) || 0; });
    var size = numVal(dictGet(dict, "Size")) || 0;
    var indexNode = dictGet(dict, "Index");
    var index = [];
    if (indexNode && indexNode.t === "arr") {
      for (var i = 0; i + 1 < indexNode.v.length; i += 2) index.push([numVal(indexNode.v[i]) || 0, numVal(indexNode.v[i + 1]) || 0]);
    } else {
      index = [[0, size]];
    }
    var raw = await this.decodeStream(obj);
    var entrySize = w[0] + w[1] + w[2];
    if (entrySize <= 0) throw new PDFError("UNSUPPORTED", "xref entry size");
    var p = 0;
    var entries = new Map();
    for (var k = 0; k < index.length; k++) {
      var start = index[k][0], count = index[k][1];
      for (var j = 0; j < count; j++) {
        if (p + entrySize > raw.length) break;
        var f1 = w[0] ? readBE(raw, p, w[0]) : 1;
        p += w[0];
        var f2 = w[1] ? readBE(raw, p, w[1]) : 0;
        p += w[1];
        var f3 = w[2] ? readBE(raw, p, w[2]) : 0;
        p += w[2];
        var objNum = start + j;
        if (entries.has(objNum)) continue;
        if (f1 === 0) entries.set(objNum, { type: 0 });
        else if (f1 === 1) entries.set(objNum, { type: 1, offset: f2 });
        else if (f1 === 2) entries.set(objNum, { type: 2, stm: f2, idx: f3 });
      }
    }
    return entries;
  };

  PdfDoc.prototype.parseXrefAt = async function (off) {
    var d = this.bytes, end = d.length;
    if (off < 0 || off >= end) return null;
    var p = skipWs(d, off, end);
    if (binStr(d, p, Math.min(p + 4, end)) === "xref") {
      p += 4;
      var entries = new Map();
      for (;;) {
        p = skipWs(d, p, end);
        if (binStr(d, p, Math.min(p + 7, end)) === "trailer") { p += 7; break; }
        var a = tryReadUInt(d, p, end);
        if (!a) return null;
        p = skipWs(d, a.end, end);
        var b = tryReadUInt(d, p, end);
        if (!b) return null;
        p = skipWs(d, b.end, end);
        var start = a.val, count = b.val;
        for (var i = 0; i < count; i++) {
          p = skipWs(d, p, end);
          var o = tryReadUInt(d, p, end);
          if (!o) return null;
          p = o.end;
          p = skipWs(d, p, end);
          var g = tryReadUInt(d, p, end);
          if (!g) return null;
          p = g.end;
          p = skipWs(d, p, end);
          var kind = d[p];
          p++;
          if (kind === 110) { // 'n'
            if (!entries.has(start + i)) entries.set(start + i, { type: 1, offset: o.val });
          } else if (kind === 102) { // 'f'
            if (!entries.has(start + i)) entries.set(start + i, { type: 0 });
          }
        }
      }
      var tr = parseValue(d, p, end, 0);
      if (!tr.node || tr.node.t !== "dict") return null;
      return { entries: entries, trailer: tr.node };
    }
    var obj = await this.parseIndirectAt(off);
    if (!obj || !obj.value || obj.value.t !== "dict") return null;
    if (nameVal(dictGet(obj.value, "Type")) !== "XRef") return null;
    var xentries = await this.decodeXrefStream(obj);
    return { entries: xentries, trailer: obj.value };
  };

  PdfDoc.prototype.loadXrefChain = async function (offset) {
    var seen = {};
    var pending = [offset];
    var guard = 0;
    while (pending.length && guard++ < 100) {
      var off = pending.shift();
      if (seen[off] || off < 0 || off >= this.bytes.length) continue;
      seen[off] = true;
      var info = await this.parseXrefAt(off);
      if (!info) break;
      var self = this;
      info.entries.forEach(function (val, key) { if (!self.xref.has(key)) self.xref.set(key, val); });
      if (info.trailer) {
        if (dictGet(info.trailer, "Encrypt")) this.encrypted = true;
        if (!this.trailer) this.trailer = info.trailer;
        var prev = dictGet(info.trailer, "Prev");
        if (prev && prev.t === "num") pending.push(prev.v);
        var xstm = dictGet(info.trailer, "XRefStm");
        if (xstm && xstm.t === "num") pending.push(xstm.v);
      }
    }
  };

  PdfDoc.prototype.scanObjects = function () {
    var d = this.bytes;
    var s = binStr(d, 0, d.length);
    var re = /(\d+)\s+(\d+)\s+obj\b/g;
    var m;
    var entries = new Map();
    while ((m = re.exec(s)) !== null) {
      var num = parseInt(m[1], 10);
      if (!entries.has(num)) {
        var start = m.index + m[0].indexOf(m[1]);
        entries.set(num, { type: 1, offset: start });
      }
    }
    this.xref = entries;
    var tIdx = s.lastIndexOf("trailer");
    if (tIdx >= 0) {
      try {
        var tr = parseValue(d, tIdx + 7, d.length, 0);
        if (tr.node && tr.node.t === "dict") this.trailer = tr.node;
      } catch (e) {}
    }
    if (this.trailer && dictGet(this.trailer, "Encrypt")) this.encrypted = true;
  };

  PdfDoc.prototype.findCatalogRef = async function () {
    var nums = Array.from(this.xref.keys());
    for (var i = 0; i < nums.length && i < 6000; i++) {
      var num = nums[i];
      var entry = this.xref.get(num);
      if (!entry || entry.type === 0) continue;
      var obj;
      try { obj = await this.getObject(num); } catch (e) { continue; }
      if (obj && obj.value && obj.value.t === "dict" && nameVal(dictGet(obj.value, "Type")) === "Catalog") {
        return { t: "ref", num: num, gen: 0 };
      }
    }
    return null;
  };

  PdfDoc.prototype.init = async function () {
    var head = binStr(this.bytes, 0, Math.min(1024, this.bytes.length));
    if (head.indexOf("%PDF-") < 0) throw new PDFError("INVALID", "header");
    var tailStart = Math.max(0, this.bytes.length - 8192);
    var tail = binStr(this.bytes, tailStart, this.bytes.length);
    var ok = false;
    var idx = tail.lastIndexOf("startxref");
    if (idx >= 0) {
      var m = /startxref\s+(\d+)/.exec(tail.slice(idx));
      if (m) {
        try {
          await this.loadXrefChain(parseInt(m[1], 10));
          ok = this.trailer !== null && this.xref.size > 0;
        } catch (e) {
          if (e instanceof PDFError && e.code === "NEEDS_DECOMPRESS") throw e;
          this.lastXrefError = e;
          ok = false;
        }
      }
    }
    if (this.encrypted) throw new PDFError("ENCRYPTED");
    if (!ok) {
      this.scanObjects();
      if (this.encrypted) throw new PDFError("ENCRYPTED");
      this.cache = new Map();
      this.loading = new Set();
    }
    var rootRef = this.trailer ? dictGet(this.trailer, "Root") : null;
    if (!rootRef || rootRef.t !== "ref") rootRef = await this.findCatalogRef();
    if (!rootRef) {
      if (this.lastXrefError instanceof PDFError) throw this.lastXrefError;
      throw new PDFError("INVALID", "catalog");
    }
    this.rootRef = rootRef;
  };

  PdfDoc.prototype.getPages = async function () {
    if (this.pages) return this.pages;
    var root = await this.getObject(this.rootRef.num);
    if (!root || !root.value || root.value.t !== "dict") throw new PDFError("INVALID", "root");
    var pagesNode = dictGet(root.value, "Pages");
    if (!pagesNode || pagesNode.t !== "ref") throw new PDFError("INVALID", "pages");
    var pages = [];
    var visited = new Set();
    var self = this;
    var drop = new Set();
    drop.add(this.rootRef.num);
    async function walk(ref, inherited, depth) {
      if (depth > 200 || pages.length > 5000) return;
      if (!ref || ref.t !== "ref") return;
      if (visited.has(ref.num)) return;
      visited.add(ref.num);
      var obj = await self.getObject(ref.num);
      if (!obj || !obj.value || obj.value.t !== "dict") return;
      var dict = obj.value;
      var type = nameVal(dictGet(dict, "Type"));
      var inh = {};
      ["Resources", "MediaBox", "CropBox", "Rotate"].forEach(function (k) {
        var v = dictGet(dict, k);
        inh[k] = v ? v : inherited[k];
      });
      var kids = dictGet(dict, "Kids");
      var isPagesNode = type === "Pages" || (type !== "Page" && kids && kids.t === "arr");
      if (isPagesNode) {
        drop.add(ref.num);
        if (kids && kids.t === "arr") {
          for (var i = 0; i < kids.v.length; i++) await walk(kids.v[i], inh, depth + 1);
        }
      } else {
        pages.push({ doc: self, objNum: ref.num, dict: dict, inherited: inh });
      }
    }
    await walk(pagesNode, {}, 0);
    if (!pages.length) throw new PDFError("NO_PAGES");
    this.pages = pages;
    this.dropNums = drop;
    this.pageByNum = new Map();
    for (var i = 0; i < pages.length; i++) {
      if (!this.pageByNum.has(pages[i].objNum)) this.pageByNum.set(pages[i].objNum, { index: i, page: pages[i] });
    }
    return pages;
  };

  /* ================= Output builder ================= */
  function escName(name) {
    var out = "/";
    for (var i = 0; i < name.length; i++) {
      var c = name.charCodeAt(i) & 0xFF;
      if (c < 33 || c > 126 || c === 35 || c === 37 || c === 40 || c === 41 || c === 60 || c === 62 || c === 91 || c === 93 || c === 123 || c === 125 || c === 47) {
        out += "#" + (c < 16 ? "0" : "") + c.toString(16).toUpperCase();
      } else {
        out += String.fromCharCode(c);
      }
    }
    return out;
  }
  function numToStr(v) {
    if (!isFinite(v)) return "0";
    if (Math.abs(v) < 1e-9) return "0";
    if (Math.floor(v) === v && Math.abs(v) < 1e15) return String(v);
    return String(Math.round(v * 1e6) / 1e6);
  }
  function serialize(node) {
    if (!node) return "null";
    switch (node.t) {
      case "null": return "null";
      case "bool": return node.v ? "true" : "false";
      case "num": return numToStr(node.v);
      case "name": return escName(node.v);
      case "raw": return node.v;
      case "ref": return (node.num != null && node.num > 0) ? (node.num + " 0 R") : "null";
      case "arr": return "[" + node.v.map(serialize).join(" ") + "]";
      case "dict":
        return "<<" + node.v.map(function (e) { return escName(e.k) + " " + serialize(e.v); }).join(" ") + ">>";
      default: return "null";
    }
  }

  function cloneNode(node, doc, importer, docIndex) {
    if (!node) return { t: "null" };
    switch (node.t) {
      case "ref": {
        var isPage = doc.pageByNum.has(node.num);
        if (isPage) {
          var mapped = importer.pageMaps[docIndex].get(node.num);
          return mapped != null ? { t: "ref", num: mapped, gen: 0 } : { t: "null" };
        }
        if (doc.dropNums.has(node.num)) return { t: "null" };
        var newNum = importer.register(docIndex, node.num);
        return newNum == null ? { t: "null" } : { t: "ref", num: newNum, gen: 0 };
      }
      case "dict": {
        var entries = [];
        for (var i = 0; i < node.v.length; i++) {
          var e = node.v[i];
          if (e.k === "P" && e.v && e.v.t === "ref" && doc.pageByNum.has(e.v.num)) continue;
          entries.push({ k: e.k, v: cloneNode(e.v, doc, importer, docIndex) });
        }
        return { t: "dict", v: entries };
      }
      case "arr":
        return { t: "arr", v: node.v.map(function (x) { return cloneNode(x, doc, importer, docIndex); }) };
      case "num": return { t: "num", v: node.v };
      case "name": return { t: "name", v: node.v };
      case "raw": return { t: "raw", v: node.v };
      case "bool": return { t: "bool", v: node.v };
      default: return { t: "null" };
    }
  }

  function Importer(docs) {
    this.docs = docs;
    this.pageMaps = docs.map(function () { return new Map(); });
    this.objMap = new Map();
    this.nextNum = 3;
    this.objects = new Map();
    this.queue = [];
  }
  Importer.prototype.register = function (docIndex, origNum) {
    var key = docIndex + ":" + origNum;
    if (this.objMap.has(key)) return this.objMap.get(key);
    var newNum = this.nextNum++;
    this.objMap.set(key, newNum);
    this.queue.push({ di: docIndex, origNum: origNum, newNum: newNum });
    return newNum;
  };
  Importer.prototype.run = async function () {
    while (this.queue.length) {
      var item = this.queue.shift();
      var doc = this.docs[item.di];
      var obj = null;
      try { obj = await doc.getObject(item.origNum); } catch (e) { obj = null; }
      if (!obj || !obj.value) {
        this.objects.set(item.newNum, { value: { t: "null" }, stream: null });
        continue;
      }
      var cloned = cloneNode(obj.value, doc, this, item.di);
      this.objects.set(item.newNum, { value: cloned, stream: obj.stream ? obj.stream : null });
    }
  };

  function writePdf(objects, maxNum) {
    var w = new ByteWriter();
    w.writeStr("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
    var offsets = new Array(maxNum + 1);
    for (var n = 1; n <= maxNum; n++) {
      var obj = objects.get(n);
      offsets[n] = w.len;
      w.writeStr(n + " 0 obj\n");
      if (!obj) { w.writeStr("null\nendobj\n"); continue; }
      if (obj.stream != null) {
        var dict = obj.value;
        dictDel(dict, "Length");
        dictSet(dict, "Length", { t: "num", v: obj.stream.length });
        w.writeStr(serialize(dict) + "\nstream\n");
        w.writeBytes(obj.stream);
        w.writeStr("\nendstream\nendobj\n");
      } else {
        w.writeStr(serialize(obj.value) + "\nendobj\n");
      }
    }
    var xrefPos = w.len;
    var xref = "xref\n0 " + (maxNum + 1) + "\n0000000000 65535 f \n";
    for (var i = 1; i <= maxNum; i++) {
      var off = String(offsets[i] != null ? offsets[i] : 0);
      while (off.length < 10) off = "0" + off;
      xref += off + " 00000 n \n";
    }
    xref += "trailer\n<< /Size " + (maxNum + 1) + " /Root 1 0 R >>\nstartxref\n" + xrefPos + "\n%%EOF\n";
    w.writeStr(xref);
    return w.toUint8();
  }

  async function buildOutput(docSpecs) {
    // docSpecs: [{ doc, pageIndexes: [0-based in output order] }]
    var docs = docSpecs.map(function (s) { return s.doc; });
    var im = new Importer(docs);
    var pageEntries = [];
    for (var di = 0; di < docSpecs.length; di++) {
      var doc = docSpecs[di].doc;
      var pages = await doc.getPages();
      var idxs = docSpecs[di].pageIndexes;
      for (var k = 0; k < idxs.length; k++) {
        var page = pages[idxs[k]];
        if (!page) continue;
        var newNum = im.nextNum++;
        im.pageMaps[di].set(page.objNum, newNum);
        pageEntries.push({ di: di, newNum: newNum, page: page });
      }
    }
    if (!pageEntries.length) throw new PDFError("NO_PAGES");
    var keep = ["Contents", "Resources", "MediaBox", "CropBox", "BleedBox", "TrimBox", "ArtBox", "Rotate", "Group", "UserUnit", "Annots"];
    for (var t = 0; t < pageEntries.length; t++) {
      var spec = pageEntries[t];
      var doc2 = docs[spec.di];
      var srcDict = spec.page.dict;
      var newDict = { t: "dict", v: [] };
      for (var a = 0; a < keep.length; a++) {
        var key = keep[a];
        var v = dictGet(srcDict, key);
        if (v) newDict.v.push({ k: key, v: cloneNode(v, doc2, im, spec.di) });
      }
      var inhKeys = ["Resources", "MediaBox", "CropBox", "Rotate"];
      for (var b = 0; b < inhKeys.length; b++) {
        var ik = inhKeys[b];
        if (!dictGet(newDict, ik) && spec.page.inherited[ik]) {
          newDict.v.push({ k: ik, v: cloneNode(spec.page.inherited[ik], doc2, im, spec.di) });
        }
      }
      newDict.v.push({ k: "Type", v: { t: "name", v: "Page" } });
      newDict.v.push({ k: "Parent", v: { t: "ref", num: 2, gen: 0 } });
      im.objects.set(spec.newNum, { value: newDict, stream: null });
    }
    await im.run();
    var maxNum = im.nextNum - 1;
    im.objects.set(1, {
      value: { t: "dict", v: [{ k: "Type", v: { t: "name", v: "Catalog" } }, { k: "Pages", v: { t: "ref", num: 2, gen: 0 } }] },
      stream: null
    });
    var kids = pageEntries.map(function (p) { return { t: "ref", num: p.newNum, gen: 0 }; });
    im.objects.set(2, {
      value: {
        t: "dict", v: [
          { k: "Type", v: { t: "name", v: "Pages" } },
          { k: "Kids", v: { t: "arr", v: kids } },
          { k: "Count", v: { t: "num", v: kids.length } }
        ]
      },
      stream: null
    });
    return { bytes: writePdf(im.objects, maxNum), pageCount: pageEntries.length };
  }

  /* ================= Public API ================= */
  async function loadPdf(bytes, name) {
    if (!(bytes instanceof Uint8Array)) bytes = new Uint8Array(bytes);
    var doc = new PdfDoc(bytes, name);
    await doc.init();
    return doc;
  }
  async function pdfPageCount(bytes, name) {
    var doc = await loadPdf(bytes, name);
    var pages = await doc.getPages();
    return pages.length;
  }
  async function mergePdfs(files) {
    // files: [{name, bytes}]
    if (!files || !files.length) throw new PDFError("NO_PAGES");
    var specs = [];
    for (var i = 0; i < files.length; i++) {
      var doc = await loadPdf(files[i].bytes, files[i].name || ("file" + i));
      var pages = await doc.getPages();
      var idxs = [];
      for (var j = 0; j < pages.length; j++) idxs.push(j);
      specs.push({ doc: doc, pageIndexes: idxs });
    }
    return await buildOutput(specs);
  }
  async function extractPages(bytes, pageNumbers, name) {
    var doc = await loadPdf(bytes, name || "");
    var pages = await doc.getPages();
    var idxs = [];
    for (var i = 0; i < pageNumbers.length; i++) {
      var n = pageNumbers[i];
      if (n >= 1 && n <= pages.length) idxs.push(n - 1);
    }
    if (!idxs.length) throw new PDFError("NO_PAGES");
    return await buildOutput([{ doc: doc, pageIndexes: idxs }]);
  }
  function parsePageRanges(str, total) {
    var s = String(str == null ? "" : str);
    var fa = "۰۱۲۳۴۵۶۷۸۹", ar = "٠١٢٣٤٥٦٧٨٩";
    s = s.replace(/[۰-۹]/g, function (c) { return String(fa.indexOf(c)); })
      .replace(/[٠-٩]/g, function (c) { return String(ar.indexOf(c)); })
      .replace(/[،؛]/g, ",")
      .replace(/[\u2013\u2014\u2212]/g, "-")
      .replace(/[\u066C]/g, ",");
    var parts = s.split(/[,\s]+/);
    var out = [];
    var seen = {};
    for (var p = 0; p < parts.length; p++) {
      var tok = parts[p];
      if (!tok) continue;
      var m = /^(\d+)\s*-\s*(\d+)$/.exec(tok);
      if (m) {
        var a = parseInt(m[1], 10), b = parseInt(m[2], 10);
        if (a > b) { var tmp = a; a = b; b = tmp; }
        a = Math.max(1, a);
        b = Math.min(total, b);
        for (var i = a; i <= b; i++) if (!seen[i]) { seen[i] = true; out.push(i); }
      } else if (/^\d+$/.test(tok)) {
        var n = parseInt(tok, 10);
        if (n >= 1 && n <= total && !seen[n]) { seen[n] = true; out.push(n); }
      }
    }
    return out;
  }

  /* ================= Images → PDF ================= */
  function imagesToPdf(images, opts) {
    opts = opts || {};
    var pageSize = opts.pageSize || "a4";
    var orient = opts.orientation || "auto";
    var margin = opts.margin != null ? Number(opts.margin) : 24;
    if (!images || !images.length) throw new PDFError("NO_PAGES");
    var n = images.length;
    var totalObjs = 2 + n * 3;
    var w = new ByteWriter();
    w.writeStr("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
    var offsets = new Array(totalObjs + 1);
    function beginObj(num) { offsets[num] = w.len; w.writeStr(num + " 0 obj\n"); }
    function endObj() { w.writeStr("endobj\n"); }
    function fmt(x) { return String(Math.round(x * 100) / 100); }

    function pageDims(img) {
      var iw = Math.max(1, img.width), ih = Math.max(1, img.height);
      if (pageSize === "a4" || pageSize === "letter") {
        var pw = pageSize === "a4" ? 595.28 : 612;
        var ph = pageSize === "a4" ? 841.89 : 792;
        var longS = Math.max(pw, ph), shortS = Math.min(pw, ph);
        var landscape = orient === "landscape" || (orient === "auto" && iw > ih);
        return landscape ? { w: longS, h: shortS } : { w: shortS, h: longS };
      }
      var sc = Math.min(0.75, 1200 / Math.max(iw, ih));
      var sw = iw * sc, sh = ih * sc;
      if (orient === "portrait") return { w: Math.min(sw, sh), h: Math.max(sw, sh) };
      if (orient === "landscape") return { w: Math.max(sw, sh), h: Math.min(sw, sh) };
      return { w: sw, h: sh };
    }

    beginObj(1);
    w.writeStr("<< /Type /Catalog /Pages 2 0 R >>\n");
    endObj();

    var kids = [];
    for (var i = 0; i < n; i++) {
      var img = images[i];
      var pageNum = 3 + i * 3, contentNum = pageNum + 1, imgNum = pageNum + 2;
      kids.push(pageNum + " 0 R");
      var pd = pageDims(img);
      var mW = pageSize === "fit" ? 0 : margin;
      var availW = Math.max(1, pd.w - 2 * mW), availH = Math.max(1, pd.h - 2 * mW);
      var scale = Math.min(availW / img.width, availH / img.height);
      var dw = img.width * scale, dh = img.height * scale;
      var x = (pd.w - dw) / 2, y = (pd.h - dh) / 2;
      var content = "q " + fmt(dw) + " 0 0 " + fmt(dh) + " " + fmt(x) + " " + fmt(y) + " cm /Im0 Do Q\n";
      beginObj(pageNum);
      w.writeStr("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + fmt(pd.w) + " " + fmt(pd.h) + "] /Resources << /XObject << /Im0 " + imgNum + " 0 R >> /ProcSet [/PDF /ImageC] >> /Contents " + contentNum + " 0 R >>\n");
      endObj();
      beginObj(contentNum);
      w.writeStr("<< /Length " + content.length + " >>\nstream\n" + content + "endstream\n");
      endObj();
      beginObj(imgNum);
      w.writeStr("<< /Type /XObject /Subtype /Image /Width " + img.width + " /Height " + img.height + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + img.bytes.length + " >>\nstream\n");
      w.writeBytes(img.bytes);
      w.writeStr("\nendstream\n");
      endObj();
    }
    beginObj(2);
    w.writeStr("<< /Type /Pages /Kids [" + kids.join(" ") + "] /Count " + n + " >>\n");
    endObj();

    var xrefPos = w.len;
    var xref = "xref\n0 " + (totalObjs + 1) + "\n0000000000 65535 f \n";
    for (var k = 1; k <= totalObjs; k++) {
      var off = String(offsets[k]);
      while (off.length < 10) off = "0" + off;
      xref += off + " 00000 n \n";
    }
    xref += "trailer\n<< /Size " + (totalObjs + 1) + " /Root 1 0 R >>\nstartxref\n" + xrefPos + "\n%%EOF\n";
    w.writeStr(xref);
    return w.toUint8();
  }

  return {
    PDFError: PDFError,
    loadPdf: loadPdf,
    pdfPageCount: pdfPageCount,
    mergePdfs: mergePdfs,
    extractPages: extractPages,
    parsePageRanges: parsePageRanges,
    imagesToPdf: imagesToPdf
  };
});

/* Pure-JS offline QR Code encoder (byte mode, versions 1–40, ECC L/M/Q/H).
   No external libraries or network requests. Based on the ISO/IEC 18004 QR specification
   (Reed–Solomon over GF(256), function patterns, masking and penalty scoring). */
(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.QRGen = api;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this), function () {
  "use strict";

  // Indexed by ECC ordinal: 0=L, 1=M, 2=Q, 3=H.  Index 0 of each row is unused (versions start at 1).
  var ECC_CODEWORDS_PER_BLOCK = [
    [0, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
    [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
    [0, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
    [0, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
  ];
  var NUM_ERROR_CORRECTION_BLOCKS = [
    [0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
    [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
    [0, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
    [0, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
  ];
  var ECC_ORDINAL = { L: 0, M: 1, Q: 2, H: 3 };
  var ECC_FORMAT_BITS = [1, 0, 3, 2]; // L=01, M=00, Q=11, H=10

  function toUtf8(text) {
    var s = String(text == null ? "" : text);
    if (typeof TextEncoder !== "undefined") return Array.prototype.slice.call(new TextEncoder().encode(s));
    var out = [];
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      if (c < 0x80) out.push(c);
      else if (c < 0x800) { out.push(0xC0 | (c >> 6), 0x80 | (c & 63)); }
      else if (c >= 0xD800 && c <= 0xDBFF && i + 1 < s.length) {
        var c2 = s.charCodeAt(++i);
        var cp = 0x10000 + ((c & 0x3FF) << 10) + (c2 & 0x3FF);
        out.push(0xF0 | (cp >> 18), 0x80 | ((cp >> 12) & 63), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63));
      } else { out.push(0xE0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63)); }
    }
    return out;
  }

  function getBit(x, i) { return (x >>> i) & 1; }

  function getNumRawDataModules(ver) {
    var result = (16 * ver + 128) * ver + 64;
    if (ver >= 2) {
      var numAlign = Math.floor(ver / 7) + 2;
      result -= (25 * numAlign - 10) * numAlign - 55;
      if (ver >= 7) result -= 36;
    }
    return result;
  }
  function getNumDataCodewords(ver, ecl) {
    return Math.floor(getNumRawDataModules(ver) / 8) - ECC_CODEWORDS_PER_BLOCK[ecl][ver] * NUM_ERROR_CORRECTION_BLOCKS[ecl][ver];
  }

  /* ---------- Reed–Solomon over GF(256) with polynomial 0x11D ---------- */
  function gfMultiply(x, y) {
    var z = 0;
    for (var i = 7; i >= 0; i--) {
      z = (z << 1) ^ ((z >>> 7) * 0x11D);
      z ^= ((y >>> i) & 1) * x;
    }
    return z;
  }
  function rsDivisor(degree) {
    var result = [];
    for (var i = 0; i < degree - 1; i++) result.push(0);
    result.push(1);
    var root = 1;
    for (var k = 0; k < degree; k++) {
      for (var j = 0; j < result.length; j++) {
        result[j] = gfMultiply(result[j], root);
        if (j + 1 < result.length) result[j] ^= result[j + 1];
      }
      root = gfMultiply(root, 0x02);
    }
    return result;
  }
  function rsRemainder(data, divisor) {
    var result = divisor.map(function () { return 0; });
    for (var i = 0; i < data.length; i++) {
      var factor = data[i] ^ result.shift();
      result.push(0);
      for (var j = 0; j < divisor.length; j++) result[j] ^= gfMultiply(divisor[j], factor);
    }
    return result;
  }

  function encode(text, eccName) {
    var ecl = ECC_ORDINAL[eccName] != null ? ECC_ORDINAL[eccName] : 1;
    var data = toUtf8(text);

    // Choose the smallest version that fits (byte mode).
    var version = -1, capacityBits = 0;
    for (var v = 1; v <= 40; v++) {
      var ccBits = v <= 9 ? 8 : 16;
      var needed = 4 + ccBits + data.length * 8;
      var cap = getNumDataCodewords(v, ecl) * 8;
      if (data.length < (1 << ccBits) && needed <= cap) { version = v; capacityBits = cap; break; }
    }
    if (version < 0) {
      var maxV = 40, maxBytes = Math.floor((getNumDataCodewords(maxV, ecl) * 8 - 4 - 16) / 8);
      var err = new Error("Too long");
      err.code = "TOO_LONG";
      err.maxBytes = maxBytes;
      throw err;
    }

    // Build the data bit stream.
    var bits = [];
    function appendBits(val, len) { for (var i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); }
    appendBits(4, 4); // byte mode
    appendBits(data.length, version <= 9 ? 8 : 16);
    for (var i = 0; i < data.length; i++) appendBits(data[i], 8);
    // Terminator (up to 4 zero bits)
    for (var t = 0; t < 4 && bits.length < capacityBits; t++) bits.push(0);
    // Pad to a multiple of 8
    while (bits.length % 8 !== 0) bits.push(0);
    // Pad bytes 0xEC, 0x11 alternating
    var padFill = 0xEC;
    while (bits.length < capacityBits) {
      appendBits(padFill, 8);
      padFill ^= 0xEC ^ 0x11;
    }

    var dataCodewords = [];
    for (var bi = 0; bi < bits.length; bi += 8) {
      var b = 0;
      for (var k = 0; k < 8; k++) b = (b << 1) | bits[bi + k];
      dataCodewords.push(b);
    }

    var codewords = addEccAndInterleave(dataCodewords, version, ecl);

    // Build the symbol.
    var size = version * 4 + 17;
    var modules = [], isFunction = [];
    for (var y = 0; y < size; y++) {
      var row = [], frow = [];
      for (var x = 0; x < size; x++) { row.push(0); frow.push(false); }
      modules.push(row);
      isFunction.push(frow);
    }

    function setFunc(x, y, dark) {
      if (x < 0 || y < 0 || x >= size || y >= size) return;
      modules[y][x] = dark ? 1 : 0;
      isFunction[y][x] = true;
    }

    drawFunctionPatterns(modules, isFunction, size, version, setFunc);
    drawCodewords(codewords, modules, isFunction, size);

    // Choose the mask with the lowest penalty.
    var bestMask = 0, bestPenalty = Infinity;
    for (var m = 0; m < 8; m++) {
      applyMask(modules, isFunction, size, m);
      drawFormatBits(setFunc, size, ecl, m);
      var pen = getPenaltyScore(modules, size);
      if (pen < bestPenalty) { bestPenalty = pen; bestMask = m; }
      applyMask(modules, isFunction, size, m); // undo (XOR)
    }
    applyMask(modules, isFunction, size, bestMask);
    drawFormatBits(setFunc, size, ecl, bestMask);

    return {
      size: size,
      modules: modules,
      version: version,
      ecc: ["L", "M", "Q", "H"][ecl],
      mask: bestMask,
      bytes: data.length,
      capacityBytes: Math.floor((getNumDataCodewords(version, ecl) * 8 - 4 - (version <= 9 ? 8 : 16)) / 8)
    };
  }

  function addEccAndInterleave(data, version, ecl) {
    var numBlocks = NUM_ERROR_CORRECTION_BLOCKS[ecl][version];
    var blockEccLen = ECC_CODEWORDS_PER_BLOCK[ecl][version];
    var rawCodewords = Math.floor(getNumRawDataModules(version) / 8);
    var numShortBlocks = numBlocks - rawCodewords % numBlocks;
    var shortBlockLen = Math.floor(rawCodewords / numBlocks);
    var divisor = rsDivisor(blockEccLen);

    var blocks = [];
    for (var i = 0, k = 0; i < numBlocks; i++) {
      var datLen = shortBlockLen - blockEccLen + (i < numShortBlocks ? 0 : 1);
      var dat = data.slice(k, k + datLen);
      k += datLen;
      var ecc = rsRemainder(dat, divisor);
      if (i < numShortBlocks) dat.push(0); // placeholder so all blocks have equal length for interleaving
      blocks.push(dat.concat(ecc));
    }

    var result = [];
    for (var j = 0; j < blocks[0].length; j++) {
      for (var b = 0; b < blocks.length; b++) {
        // skip placeholder byte in short blocks
        if (j !== shortBlockLen - blockEccLen || b >= numShortBlocks) {
          if (j < blocks[b].length) result.push(blocks[b][j]);
        }
      }
    }
    return result;
  }

  function drawFunctionPatterns(modules, isFunction, size, version, setFunc) {
    // Timing patterns
    for (var i = 0; i < size; i++) {
      setFunc(6, i, i % 2 === 0);
      setFunc(i, 6, i % 2 === 0);
    }
    // Finder patterns (with separators)
    function finder(cx, cy) {
      for (var dy = -4; dy <= 4; dy++) {
        for (var dx = -4; dx <= 4; dx++) {
          var dist = Math.max(Math.abs(dx), Math.abs(dy));
          setFunc(cx + dx, cy + dy, dist !== 2 && dist !== 4);
        }
      }
    }
    finder(3, 3);
    finder(size - 4, 3);
    finder(3, size - 4);

    // Alignment patterns
    var alignPos = getAlignmentPatternPositions(version);
    var na = alignPos.length;
    for (var ai = 0; ai < na; ai++) {
      for (var aj = 0; aj < na; aj++) {
        if ((ai === 0 && aj === 0) || (ai === 0 && aj === na - 1) || (ai === na - 1 && aj === 0)) continue;
        var cx = alignPos[ai], cy = alignPos[aj];
        for (var dy = -2; dy <= 2; dy++) {
          for (var dx = -2; dx <= 2; dx++) {
            setFunc(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
          }
        }
      }
    }

    // Format info with a dummy mask (overwritten later)
    drawFormatBits(setFunc, size, 0, 0);

    // Version information
    if (version >= 7) {
      var rem = version;
      for (var j = 0; j < 12; j++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1F25);
      var bits = (version << 12) | rem;
      for (var vi = 0; vi < 18; vi++) {
        var bit = getBit(bits, vi);
        var a = size - 11 + vi % 3;
        var b = Math.floor(vi / 3);
        setFunc(a, b, bit);
        setFunc(b, a, bit);
      }
    }
    // Dark module
    setFunc(8, size - 8, true);
  }

  function getAlignmentPatternPositions(version) {
    if (version === 1) return [];
    var numAlign = Math.floor(version / 7) + 2;
    var step = version === 32 ? 26 : Math.ceil((version * 4 + 4) / (numAlign * 2 - 2)) * 2;
    var result = [6];
    for (var pos = version * 4 + 10; result.length < numAlign; pos -= step) result.splice(1, 0, pos);
    return result;
  }

  function drawFormatBits(setFunc, size, ecl, mask) {
    var data = (ECC_FORMAT_BITS[ecl] << 3) | mask;
    var rem = data;
    for (var i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    var bits = ((data << 10) | rem) ^ 0x5412;
    // First copy
    for (var k = 0; k <= 5; k++) setFunc(8, k, getBit(bits, k));
    setFunc(8, 7, getBit(bits, 6));
    setFunc(8, 8, getBit(bits, 7));
    setFunc(7, 8, getBit(bits, 8));
    for (var m = 9; m < 15; m++) setFunc(14 - m, 8, getBit(bits, m));
    // Second copy
    for (var n = 0; n < 8; n++) setFunc(size - 1 - n, 8, getBit(bits, n));
    for (var p = 8; p < 15; p++) setFunc(8, size - 15 + p, getBit(bits, p));
    setFunc(8, size - 8, true);
  }

  function drawCodewords(codewords, modules, isFunction, size) {
    var i = 0; // bit index
    var totalBits = codewords.length * 8;
    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < size; vert++) {
        for (var j = 0; j < 2; j++) {
          var x = right - j;
          var upward = ((right + 1) & 2) === 0;
          var y = upward ? size - 1 - vert : vert;
          if (!isFunction[y][x] && i < totalBits) {
            modules[y][x] = getBit(codewords[i >>> 3], 7 - (i & 7));
            i++;
          }
        }
      }
    }
  }

  function applyMask(modules, isFunction, size, mask) {
    for (var y = 0; y < size; y++) {
      for (var x = 0; x < size; x++) {
        if (isFunction[y][x]) continue;
        var invert;
        switch (mask) {
          case 0: invert = (x + y) % 2 === 0; break;
          case 1: invert = y % 2 === 0; break;
          case 2: invert = x % 3 === 0; break;
          case 3: invert = (x + y) % 3 === 0; break;
          case 4: invert = (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; break;
          case 5: invert = (x * y) % 2 + (x * y) % 3 === 0; break;
          case 6: invert = ((x * y) % 2 + (x * y) % 3) % 2 === 0; break;
          case 7: invert = ((x + y) % 2 + (x * y) % 3) % 2 === 0; break;
          default: invert = false;
        }
        if (invert) modules[y][x] ^= 1;
      }
    }
  }

  function getPenaltyScore(modules, size) {
    var result = 0;
    var y, x;
    // Rule 1: runs of 5+ same-colored modules in rows/columns
    for (y = 0; y < size; y++) {
      var runColor = modules[y][0], runLen = 1;
      for (x = 1; x < size; x++) {
        if (modules[y][x] === runColor) { runLen++; if (runLen === 5) result += 3; else if (runLen > 5) result += 1; }
        else { runColor = modules[y][x]; runLen = 1; }
      }
      runColor = modules[0][y]; runLen = 1;
      for (x = 1; x < size; x++) {
        if (modules[x][y] === runColor) { runLen++; if (runLen === 5) result += 3; else if (runLen > 5) result += 1; }
        else { runColor = modules[x][y]; runLen = 1; }
      }
    }
    // Rule 2: 2x2 blocks of the same color
    for (y = 0; y < size - 1; y++) {
      for (x = 0; x < size - 1; x++) {
        var c = modules[y][x];
        if (c === modules[y][x + 1] && c === modules[y + 1][x] && c === modules[y + 1][x + 1]) result += 3;
      }
    }
    // Rule 3: finder-like patterns 1011101 with 4 light modules on either side
    var pat1 = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0];
    var pat2 = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];
    function match(arr, pos, pat) {
      for (var i = 0; i < 11; i++) if (arr[pos + i] !== pat[i]) return false;
      return true;
    }
    for (y = 0; y < size; y++) {
      var row = modules[y];
      var col = [];
      for (x = 0; x < size; x++) col.push(modules[x][y]);
      for (x = 0; x + 11 <= size; x++) {
        if (match(row, x, pat1) || match(row, x, pat2)) result += 40;
        if (match(col, x, pat1) || match(col, x, pat2)) result += 40;
      }
    }
    // Rule 4: balance of dark/light
    var dark = 0;
    for (y = 0; y < size; y++) for (x = 0; x < size; x++) dark += modules[y][x];
    var total = size * size;
    var k = Math.floor(Math.abs(dark * 20 - total * 10) / total);
    result += k * 10;
    return result;
  }

  return {
    encode: encode,
    toUtf8: toUtf8,
    maxBytes: function (eccName) {
      var ecl = ECC_ORDINAL[eccName] != null ? ECC_ORDINAL[eccName] : 1;
      return Math.floor((getNumDataCodewords(40, ecl) * 8 - 4 - 16) / 8);
    }
  };
});

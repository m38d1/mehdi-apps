/**
 * png.mjs — رمزگذار/رمزگشای PNG بدون هیچ وابستگی خارجی (فقط zlib داخلی Node)
 * برای ساخت آیکون‌های adaptive و تصاویر splash از روی پک آیکون sleek.
 *
 * پشتیبانی: PNG هشت‌بیتی، غیرمندرج (non-interlaced)، رنگ‌های خاکستری/RGB/پالت/RGBA.
 * خروجی همیشه RGBA هشت‌بیتی است.
 */
import zlib from 'node:zlib';

const SIG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function paeth(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  if (pb <= pc) return b;
  return c;
}

export function readPNGHeader(buffer) {
  if (buffer.length < 24 || !buffer.subarray(0, 8).equals(SIG)) throw new Error('فایل PNG معتبر نیست (امضای اشتباه).');
  let off = 8;
  const len = buffer.readUInt32BE(off); const type = buffer.toString('ascii', off + 4, off + 8);
  if (type !== 'IHDR' || len !== 13) throw new Error('PNG: تکهٔ IHDR پیدا نشد.');
  return {
    width: buffer.readUInt32BE(off + 8),
    height: buffer.readUInt32BE(off + 12),
    bitDepth: buffer[off + 16],
    colorType: buffer[off + 17],
    interlace: buffer[off + 20],
  };
}

/** خواندن PNG به RGBA هشت‌بیتی */
export function readPNG(buffer) {
  const hdr = readPNGHeader(buffer);
  if (hdr.bitDepth !== 8) throw new Error(`PNG: فقط bitDepth=8 پشتیبانی می‌شود (این فایل ${hdr.bitDepth} است).`);
  if (hdr.interlace !== 0) throw new Error('PNG: PNGهای interlaced پشتیبانی نمی‌شوند.');
  const channels = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[hdr.colorType];
  if (!channels) throw new Error(`PNG: colorType ${hdr.colorType} پشتیبانی نمی‌شود.`);

  let palette = null, trns = null;
  const idat = [];
  let off = 8;
  while (off + 8 <= buffer.length) {
    const len = buffer.readUInt32BE(off);
    const type = buffer.toString('ascii', off + 4, off + 8);
    const data = buffer.subarray(off + 8, off + 8 + len);
    if (type === 'IDAT') idat.push(data);
    else if (type === 'PLTE') palette = Buffer.from(data);
    else if (type === 'tRNS') trns = Buffer.from(data);
    else if (type === 'IEND') break;
    off += 12 + len;
  }
  if (!idat.length) throw new Error('PNG: دادهٔ تصویری (IDAT) ندارد.');
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const { width: w, height: h } = hdr;
  const bpp = channels;
  const stride = w * bpp;
  if (raw.length < (stride + 1) * h) throw new Error('PNG: طول دادهٔ خام کافی نیست.');
  const out = Buffer.alloc(w * h * 4, 255);
  const prev = Buffer.alloc(stride);
  const cur = Buffer.alloc(stride);
  let p = 0;
  for (let y = 0; y < h; y++) {
    const filter = raw[p++];
    raw.copy(cur, 0, p, p + stride); p += stride;
    for (let i = 0; i < stride; i++) {
      const a = i >= bpp ? cur[i - bpp] : 0;
      const b = prev[i];
      const c = i >= bpp ? prev[i - bpp] : 0;
      let v = cur[i];
      if (filter === 1) v = (v + a) & 0xff;
      else if (filter === 2) v = (v + b) & 0xff;
      else if (filter === 3) v = (v + ((a + b) >> 1)) & 0xff;
      else if (filter === 4) v = (v + paeth(a, b, c)) & 0xff;
      else if (filter !== 0) throw new Error(`PNG: فیلتر ناشناخته ${filter}.`);
      cur[i] = v;
    }
    for (let x = 0; x < w; x++) {
      const o = (y * w + x) * 4;
      const s = x * bpp;
      if (hdr.colorType === 6) { out[o] = cur[s]; out[o + 1] = cur[s + 1]; out[o + 2] = cur[s + 2]; out[o + 3] = cur[s + 3]; }
      else if (hdr.colorType === 2) { out[o] = cur[s]; out[o + 1] = cur[s + 1]; out[o + 2] = cur[s + 2]; out[o + 3] = 255; }
      else if (hdr.colorType === 0) { out[o] = out[o + 1] = out[o + 2] = cur[s]; out[o + 3] = 255; }
      else if (hdr.colorType === 4) { out[o] = out[o + 1] = out[o + 2] = cur[s]; out[o + 3] = cur[s + 1]; }
      else if (hdr.colorType === 3) {
        const idx = cur[s];
        out[o] = palette ? palette[idx * 3] : 0;
        out[o + 1] = palette ? palette[idx * 3 + 1] : 0;
        out[o + 2] = palette ? palette[idx * 3 + 2] : 0;
        out[o + 3] = trns && idx < trns.length ? trns[idx] : 255;
      }
    }
    cur.copy(prev);
  }
  return { width: w, height: h, data: out };
}

function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([len, body, crc]);
}

/** نوشتن RGBA هشت‌بیتی به PNG (فیلتر ۰ برای سادگی و سازگاری کامل) */
export function writePNG({ width, height, data }) {
  if (data.length !== width * height * 4) throw new Error('writePNG: طول داده با ابعاد هم‌خوانی ندارد.');
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0;
    data.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([SIG, chunk('IHDR', ihdr), chunk('IDAT', idat), chunk('IEND', Buffer.alloc(0))]);
}

export function createSolid(width, height, rgba = [0, 0, 0, 255]) {
  const data = Buffer.alloc(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    data[i * 4] = rgba[0]; data[i * 4 + 1] = rgba[1]; data[i * 4 + 2] = rgba[2]; data[i * 4 + 3] = rgba[3];
  }
  return { width, height, data };
}

/** تبدیل رنگ hex (#RRGGBB یا #RRGGBBAA) به [r,g,b,a] */
export function hexToRgba(hex, alpha = 255) {
  let h = String(hex || '').trim().replace(/^#/, '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  if (!/^[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/.test(h)) throw new Error(`رنگ hex نامعتبر: ${hex}`);
  const a = h.length === 8 ? parseInt(h.slice(6, 8), 16) : alpha;
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), a];
}

/** ریسمپل area-average (برای کوچک‌سازی باکیفیت) و nearest برای بزرگ‌نمایی */
export function resize(img, dw, dh) {
  const { width: sw, height: sh, data } = img;
  if (dw === sw && dh === sh) return { width: sw, height: sh, data: Buffer.from(data) };
  const out = Buffer.alloc(dw * dh * 4);
  if (dw <= sw && dh <= sh) {
    // میانگین وزنی مساحت هر پیکسل مقصد روی پیکسل‌های مبدأ
    const xScale = sw / dw, yScale = sh / dh;
    for (let y = 0; y < dh; y++) {
      const sy0 = y * yScale, sy1 = (y + 1) * yScale;
      for (let x = 0; x < dw; x++) {
        const sx0 = x * xScale, sx1 = (x + 1) * xScale;
        let r = 0, g = 0, b = 0, a = 0, wsum = 0;
        for (let sy = Math.floor(sy0); sy < Math.min(sh, Math.ceil(sy1)); sy++) {
          const wy = Math.min(sy + 1, sy1) - Math.max(sy, sy0);
          if (wy <= 0) continue;
          for (let sx = Math.floor(sx0); sx < Math.min(sw, Math.ceil(sx1)); sx++) {
            const wx = Math.min(sx + 1, sx1) - Math.max(sx, sx0);
            if (wx <= 0) continue;
            const w = wx * wy;
            const si = (sy * sw + sx) * 4;
            const pa = data[si + 3] / 255;
            r += data[si] * pa * w; g += data[si + 1] * pa * w; b += data[si + 2] * pa * w;
            a += pa * w; wsum += w;
          }
        }
        const oi = (y * dw + x) * 4;
        if (wsum > 0 && a > 0) {
          out[oi] = Math.min(255, Math.round(r / a));
          out[oi + 1] = Math.min(255, Math.round(g / a));
          out[oi + 2] = Math.min(255, Math.round(b / a));
          out[oi + 3] = Math.min(255, Math.round((a / wsum) * 255));
        }
      }
    }
    return { width: dw, height: dh, data: out };
  }
  // بزرگ‌نمایی: درون‌یابی نزدیک‌ترین همسایه (مصرف: آیکون splash)
  for (let y = 0; y < dh; y++) {
    const sy = Math.min(sh - 1, Math.floor((y + 0.5) * sh / dh));
    for (let x = 0; x < dw; x++) {
      const sx = Math.min(sw - 1, Math.floor((x + 0.5) * sw / dw));
      const si = (sy * sw + sx) * 4, oi = (y * dw + x) * 4;
      out[oi] = data[si]; out[oi + 1] = data[si + 1]; out[oi + 2] = data[si + 2]; out[oi + 3] = data[si + 3];
    }
  }
  return { width: dw, height: dh, data: out };
}

/** چسباندن (alpha-over) تصویر src روی dst در مکان (dx,dy) با ابعاد dw×dh */
export function blit(dst, src, dx, dy, dw, dh) {
  const s = (dw === src.width && dh === src.height) ? src : resize(src, dw, dh);
  for (let y = 0; y < dh; y++) {
    const ty = dy + y;
    if (ty < 0 || ty >= dst.height) continue;
    for (let x = 0; x < dw; x++) {
      const tx = dx + x;
      if (tx < 0 || tx >= dst.width) continue;
      const si = (y * dw + x) * 4, di = (ty * dst.width + tx) * 4;
      const sa = s.data[si + 3] / 255;
      if (sa <= 0) continue;
      if (sa >= 1) {
        dst.data[di] = s.data[si]; dst.data[di + 1] = s.data[si + 1]; dst.data[di + 2] = s.data[si + 2]; dst.data[di + 3] = 255;
      } else {
        const da = dst.data[di + 3] / 255;
        const outA = sa + da * (1 - sa);
        dst.data[di] = Math.round((s.data[si] * sa + dst.data[di] * da * (1 - sa)) / outA);
        dst.data[di + 1] = Math.round((s.data[si + 1] * sa + dst.data[di + 1] * da * (1 - sa)) / outA);
        dst.data[di + 2] = Math.round((s.data[si + 2] * sa + dst.data[di + 2] * da * (1 - sa)) / outA);
        dst.data[di + 3] = Math.round(outA * 255);
      }
    }
  }
  return dst;
}

/** اعمال ماسک دایره‌ای (ضدلبه ساده ۱px) روی تصویر مربعی */
export function applyCircleMask(img, inset = 0) {
  const { width: w, height: h, data } = img;
  const cx = (w - 1) / 2, cy = (h - 1) / 2;
  const r = Math.min(w, h) / 2 - inset;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const d = Math.hypot(x - cx, y - cy);
      const edge = Math.max(0, Math.min(1, r - d + 0.5));
      const i = (y * w + x) * 4;
      data[i + 3] = Math.round(data[i + 3] * edge);
    }
  }
  return img;
}

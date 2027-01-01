#!/usr/bin/env node
/**
 * prepare-app.mjs — آماده‌سازی یک اپ mehdi-apps برای بسته‌بندی اندروید (Capacitor)
 * --------------------------------------------------------------------------
 * خروجی: build/<slug>/ شامل پروژهٔ وب www/، پیکربندی Capacitor، و overlay اندروید
 * (منیفست با مجوزهای صفر، strings/colors/styles، آیکون‌های adaptive و splash).
 *
 * استفاده:
 *   node scripts/prepare-app.mjs --slug expense-ledger-fa
 *   node scripts/prepare-app.mjs --slug movies-list-fa --apps-root ../apps
 *   node scripts/prepare-app.mjs --list
 *
 * مسیرهای پیش‌فرض:
 *   apps:   ../apps  (یعنی factory داخل ریپوی mehdi-apps در پوشهٔ apk-factory باشد)
 *   icons:  ../mehdi-apps-sleek-icons  (در نبودش، از apps/<slug>/icons استفاده می‌شود)
 *
 * گزینه‌ها:
 *   --slug <slug>        اسلاگ اپ از apps-config.json (الزامی جز --list)
 *   --apps-root <dir>    ریشهٔ پوشهٔ apps (پوشه‌هایی مثل apps/<slug>/index.html)
 *   --icons-root <dir>   ریشهٔ پک آیکون sleek (شامل apps/<slug>/icon-512.png)
 *   --out-dir <dir>      پوشهٔ خروجی (پیش‌فرض: <factory>/build/<slug>)
 *   --with-internet      افزودن مجوز INTERNET (برای اپ‌هایی که شبکه لازم دارند)
 *   --list               نمایش فهرست اسلاگ‌ها
 *
 * هیچ وابستگی npm ندارد — فقط Node 20+ و zlib داخلی.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readPNG, writePNG, readPNGHeader, createSolid, hexToRgba, resize, blit, applyCircleMask } from './lib/png.mjs';

const __filename = fileURLToPath(import.meta.url);
const SCRIPT_DIR = path.dirname(__filename);
const FACTORY_ROOT = path.resolve(SCRIPT_DIR, '..');

const C = {
  ok: '\x1b[32m', err: '\x1b[31m', warn: '\x1b[33m', dim: '\x1b[2m', bold: '\x1b[1m', reset: '\x1b[0m',
};
const log = (...a) => console.log(...a);
const warn = (...a) => console.warn(C.warn + '⚠️ ' + C.reset + a.join(' '));

function fail(msg) {
  console.error(C.err + '❌ ' + msg + C.reset);
  process.exit(1);
}

function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--list' || a === '--help' || a === '-h' || a === '--with-internet' || a === '--allow-network') {
      args[a.replace(/^--/, '')] = true;
    } else if (a.startsWith('--')) {
      const key = a.slice(2);
      const val = argv[i + 1];
      if (val === undefined || val.startsWith('--')) fail(`گزینهٔ ${a} مقدار لازم دارد.`);
      args[key] = val; i++;
    } else args._.push(a);
  }
  return args;
}

function loadConfig() {
  const p = path.join(FACTORY_ROOT, 'apps-config.json');
  if (!fs.existsSync(p)) fail(`apps-config.json پیدا نشد: ${p}`);
  let cfg;
  try { cfg = JSON.parse(fs.readFileSync(p, 'utf8')); } catch (e) { fail(`apps-config.json معتبر نیست: ${e.message}`); }
  if (!Array.isArray(cfg.apps) || !cfg.apps.length) fail('apps-config.json هیچ اپی در apps ندارد.');
  const seen = new Set();
  for (const app of cfg.apps) {
    for (const req of ['slug', 'appId', 'appNameFa', 'appNameEn', 'versionName', 'versionCode', 'category', 'accentHex', 'splashBgLight', 'splashBgDark']) {
      if (app[req] === undefined || app[req] === null || app[req] === '') fail(`اپ ${app.slug || '؟'} فیلد ${req} را ندارد.`);
    }
    if (!/^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/.test(app.appId)) fail(`appId نامعتبر: ${app.appId}`);
    if (!/^#[0-9a-fA-F]{6}$/.test(app.accentHex)) fail(`accentHex نامعتبر برای ${app.slug}: ${app.accentHex}`);
    if (seen.has(app.slug)) fail(`اسلاگ تکراری: ${app.slug}`);
    seen.add(app.slug);
  }
  return cfg;
}

function findAppsRoot(cliVal) {
  const cands = [];
  if (cliVal) cands.push(path.resolve(process.cwd(), cliVal));
  cands.push(path.resolve(FACTORY_ROOT, '..', 'apps'));
  cands.push(path.resolve(FACTORY_ROOT, 'apps'));
  if (process.env.MEHDI_APPS_ROOT) cands.push(path.resolve(process.env.MEHDI_APPS_ROOT));
  for (const c of cands) {
    try { if (fs.existsSync(c) && fs.statSync(c).isDirectory()) return c; } catch (e) { /* بعدی */ }
  }
  return null;
}

function findIconSource(slug, appDir, cliIconsRoot) {
  const cands = [];
  const add = (root) => {
    if (!root) return;
    cands.push(path.join(root, 'apps', slug));
    cands.push(path.join(root, slug));
  };
  if (cliIconsRoot) add(path.resolve(process.cwd(), cliIconsRoot));
  if (process.env.MEHDI_ICONS_ROOT) add(path.resolve(process.env.MEHDI_ICONS_ROOT));
  add(path.resolve(FACTORY_ROOT, '..', 'mehdi-apps-sleek-icons'));
  add(path.resolve(FACTORY_ROOT, 'mehdi-apps-sleek-icons'));
  add(path.resolve(FACTORY_ROOT, '..', 'assets', 'icons'));
  // fallback: آیکون‌های خود اپ
  cands.push(appDir);
  const hasIcon = (dir) => {
    try { return ['icon-512.png', 'icons/icon-512.png', 'icon-maskable-512.png', 'icons/icon-maskable-512.png'].some((f) => fs.existsSync(path.join(dir, f))); } catch (e) { return false; }
  };
  for (const c of cands) {
    if (hasIcon(c)) {
      const find = (...names) => names.map((n) => path.join(c, n)).find((p) => fs.existsSync(p)) || null;
      return {
        dir: c,
        maskable: find('icon-maskable-512.png', 'icons/icon-maskable-512.png', 'icon-512.png', 'icons/icon-512.png'),
        tile: find('icon-512.png', 'icons/icon-512.png', 'icon-maskable-512.png', 'icons/icon-maskable-512.png', 'apple-touch-icon.png'),
        icon192: find('icon-192.png', 'icons/icon-192.png'),
        apple: find('apple-touch-icon.png', 'icons/apple-touch-icon.png'),
        svg: find('icon.svg', 'icons/icon.svg'),
        maskableFile: find('icon-maskable-512.png', 'icons/icon-maskable-512.png'),
      };
    }
  }
  return null;
}

const COPY_EXCLUDE_DIRS = new Set(['.git', 'node_modules', '.github', '.vscode', '.idea', '__native']);
const COPY_EXCLUDE_FILES = new Set(['sw.js', 'README.md', 'CONTENT_SCHEMA.md', 'CHANGELOG.md', 'ICONS_README.md', 'package.json', 'package-lock.json']);

function copyDirFiltered(srcDir, dstDir, stats) {
  fs.mkdirSync(dstDir, { recursive: true });
  for (const ent of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const s = path.join(srcDir, ent.name);
    const d = path.join(dstDir, ent.name);
    if (ent.isDirectory()) {
      if (COPY_EXCLUDE_DIRS.has(ent.name)) { stats.skipped.push(ent.name + '/'); continue; }
      copyDirFiltered(s, d, stats);
    } else if (ent.isFile()) {
      if (COPY_EXCLUDE_FILES.has(ent.name) || ent.name.endsWith('.md')) { stats.skipped.push(ent.name); continue; }
      fs.copyFileSync(s, d);
      stats.copied++;
    }
  }
}

function copyDirAll(srcDir, dstDir, count) {
  fs.mkdirSync(dstDir, { recursive: true });
  for (const ent of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const s = path.join(srcDir, ent.name);
    const d = path.join(dstDir, ent.name);
    if (ent.isDirectory()) copyDirAll(s, d, count);
    else if (ent.isFile()) { fs.copyFileSync(s, d); count.n++; }
  }
}

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out); else if (ent.isFile()) out.push(p);
  }
  return out;
}

function xmlEscape(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

function renderTemplate(text, map) {
  return text.replace(/\{\{([A-Z0-9_]+)\}\}/g, (m, k) => {
    if (map[k] === undefined) throw new Error(`جای‌نگهدار {{${k}}} مقدار ندارد.`);
    return String(map[k]);
  });
}

function readTemplate(rel) {
  const p = path.join(FACTORY_ROOT, 'template', rel);
  if (!fs.existsSync(p)) throw new Error(`قالب پیدا نشد: template/${rel}`);
  return fs.readFileSync(p, 'utf8');
}

// ---------------------------------------------------------------------------
// تزریق پوستهٔ نیتیو در index.html
// ---------------------------------------------------------------------------
const NATIVE_MARK = 'data-mehdi-native';

function ensureViewportCover(html) {
  let changed = false;
  const metaRe = /<meta\b[^>]*>/gi;
  let found = false;
  const out = html.replace(metaRe, (tag) => {
    if (!/\bname\s*=\s*["']viewport["']/i.test(tag)) return tag;
    found = true;
    const contentRe = /\bcontent\s*=\s*(["'])([\s\S]*?)\1/i;
    const m = tag.match(contentRe);
    if (!m) return tag;
    let content = m[2];
    if (!/viewport-fit\s*=\s*cover/i.test(content)) {
      content = content.replace(/^\s+|\s+$/g, '') + ', viewport-fit=cover';
      changed = true;
      return tag.replace(contentRe, `content="${content}"`);
    }
    return tag;
  });
  if (found) return { html: out, changed };
  // اگر meta viewport نبود، یکی اضافه کن
  const injected = '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n';
  const headOpen = out.search(/<head\b[^>]*>/i);
  if (headOpen >= 0) {
    const idx = out.indexOf('>', headOpen) + 1;
    return { html: out.slice(0, idx) + '\n' + injected + out.slice(idx), changed: true };
  }
  return { html: injected + out, changed: true };
}

function injectNativeShell(html) {
  if (html.includes(NATIVE_MARK)) return { html, injected: false };
  const block = `
  <!-- mehdi-apps native shell (auto-injected by prepare-app.mjs — دست نزنید) -->
  <link rel="stylesheet" href="./__native/safe-area.css" ${NATIVE_MARK}="css">
  <script src="./__native/app-meta.js" ${NATIVE_MARK}="meta"></script>
  <script src="./__native/mehdi-store.js" defer ${NATIVE_MARK}="store"></script>
  <script src="./__native/mehdi-sync.js" defer ${NATIVE_MARK}="sync"></script>
  <script src="./__native/back-handler.js" defer ${NATIVE_MARK}="back"></script>
`;
  const idx = html.search(/<\/head\s*>/i);
  if (idx < 0) return { html: block + html, injected: true };
  return { html: html.slice(0, idx) + block + html.slice(idx), injected: true };
}

function detectSafeAuto(wwwDir) {
  // اگر اپ خودش env(safe-area-inset-*) را به کار برده، padding خودکار ندهیم
  const files = walk(wwwDir).filter((f) => /\.(html?|css|js)$/i.test(f) && f.split(path.sep).indexOf('__native') < 0);
  for (const f of files) {
    let txt = '';
    try { txt = fs.readFileSync(f, 'utf8'); } catch (e) { continue; }
    if (txt.includes('safe-area-inset')) return false;
  }
  return true;
}

// ---------------------------------------------------------------------------
// اعتبارسنجی مسیرهای محلی (zero broken local paths)
// ---------------------------------------------------------------------------
const SKIP_REF_RE = /^(?:[a-z][a-z0-9+.-]*:|#|\/\/)/i;

function checkRef(wwwDir, fromFile, rawRef) {
  const ref = String(rawRef || '').trim();
  if (!ref) return null;
  if (SKIP_REF_RE.test(ref)) {
    if (/^https?:/i.test(ref)) return { external: true, ref };
    return null;
  }
  let clean = ref.split('#')[0].split('?')[0];
  if (!clean) return null;
  try { clean = decodeURIComponent(clean); } catch (e) { /* همان */ }
  clean = clean.replace(/\\/g, '/');
  let target;
  if (clean.startsWith('/')) target = path.join(wwwDir, clean.slice(1));
  else target = path.resolve(path.dirname(fromFile), clean);
  const rel = path.relative(wwwDir, target);
  if (rel.startsWith('..') || path.isAbsolute(rel)) return { error: `مسیر خارج از www: ${ref}`, ref };
  try {
    const st = fs.statSync(target);
    if (st.isDirectory()) {
      if (fs.existsSync(path.join(target, 'index.html'))) return { ok: true };
      return { error: `پوشه بدون index.html: ${ref}`, ref };
    }
    return { ok: true };
  } catch (e) {
    return { error: `فایل پیدا نشد: ${ref}`, ref };
  }
}

function validateLocalPaths(wwwDir) {
  const result = { htmlFiles: 0, cssFiles: 0, jsFiles: 0, refsChecked: 0, externalRefs: 0, missing: [], manifestChecked: false };
  const files = walk(wwwDir);
  const attrRe = /\b(?:src|href|poster|data-src|data-href)\s*=\s*(["'])([^"']+)\1/gi;
  const srcsetRe = /\bsrcset\s*=\s*(["'])([^"']+)\1/gi;
  const urlRe = /url\(\s*(["']?)([^"')]+)\1\s*\)/gi;

  function scan(file, regexes, isHtml) {
    let text;
    try { text = fs.readFileSync(file, 'utf8'); } catch (e) { return; }
    if (isHtml) {
      // کد جاوااسکریپت درون <script> را از اسکن مسیر حذف کن (مثلاً URL.createObjectURL(new Blob(...)))
      text = text.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, '');
    }
    const refs = [];
    for (const re of regexes) {
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(text))) {
        const val = m[2] !== undefined ? m[2] : m[1];
        if (re === srcsetRe) {
          val.split(',').forEach((part) => refs.push(part.trim().split(/\s+/)[0]));
        } else refs.push(val);
      }
    }
    for (const ref of refs) {
      const r = checkRef(wwwDir, file, ref);
      if (!r) continue;
      if (r.external) { result.externalRefs++; continue; }
      result.refsChecked++;
      if (r.error) result.missing.push({ file: path.relative(wwwDir, file), ref, error: r.error });
    }
  }

  for (const f of files) {
    const ext = path.extname(f).toLowerCase();
    const rel = path.relative(wwwDir, f);
    if (ext === '.html' || ext === '.htm') { result.htmlFiles++; scan(f, [attrRe, srcsetRe, urlRe], true); }
    else if (ext === '.css') { result.cssFiles++; scan(f, [urlRe], false); }
    else if (ext === '.js') { result.jsFiles++; }
  }

  // manifest.json (اگر بود): آیکون‌ها باید موجود باشند
  const manifestPath = path.join(wwwDir, 'manifest.json');
  if (fs.existsSync(manifestPath)) {
    result.manifestChecked = true;
    try {
      const mf = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
      const icons = Array.isArray(mf.icons) ? mf.icons : [];
      for (const ic of icons) {
        const r = checkRef(wwwDir, manifestPath, ic && ic.src);
        if (r && r.error) { result.refsChecked++; result.missing.push({ file: 'manifest.json', ref: ic.src, error: r.error }); }
      }
    } catch (e) {
      result.missing.push({ file: 'manifest.json', ref: '-', error: `JSON نامعتبر: ${e.message}` });
    }
  }
  return result;
}

// ---------------------------------------------------------------------------
// ساخت آیکون‌های اندروید و splash (بدون وابستگی خارجی)
// ---------------------------------------------------------------------------
function loadPng(file) {
  const buf = fs.readFileSync(file);
  const hdr = readPNGHeader(buf);
  if (hdr.width !== hdr.height) warn(`آیکون مربع نیست (${hdr.width}×${hdr.height}): ${file}`);
  return readPNG(buf);
}

function generateAndroidImages(iconSrc, app, ww, resRoot) {
  const maskable = loadPng(iconSrc.maskable);
  const tile = loadPng(iconSrc.tile);
  const out = { densities: {}, splashFiles: 0, icons: 0 };

  const densities = [
    ['mdpi', 48, 108], ['hdpi', 72, 162], ['xhdpi', 96, 216], ['xxhdpi', 144, 324], ['xxxhdpi', 192, 432],
  ];
  for (const [name, legacySize, fgSize] of densities) {
    const dir = path.join(resRoot, `mipmap-${name}`);
    fs.mkdirSync(dir, { recursive: true });

    // آیکون کلاسیک (گوشه‌های گرد شفاف از خود پک sleek)
    fs.writeFileSync(path.join(dir, 'ic_launcher.png'), writePNG(resize(tile, legacySize, legacySize)));

    // آیکون گرد: نسخهٔ تمام‌قد maskable با ماسک دایره‌ای
    const roundImg = applyCircleMask(resize(maskable, legacySize, legacySize));
    fs.writeFileSync(path.join(dir, 'ic_launcher_round.png'), writePNG(roundImg));

    // لایهٔ foreground برای adaptive icon: کاشی گرادیان در ۷۰٪ بوم ۱۰۸dp (داخل ناحیهٔ امن ۶۶dp)
    const fg = createSolid(fgSize, fgSize, [0, 0, 0, 0]);
    const tileDraw = Math.round(fgSize * 0.70);
    const off = Math.round((fgSize - tileDraw) / 2);
    const scaled = resize(maskable, tileDraw, tileDraw);
    blit(fg, scaled, off, off, tileDraw, tileDraw);
    fs.writeFileSync(path.join(dir, 'ic_launcher_foreground.png'), writePNG(fg));
    out.icons += 3;
    out.densities[name] = { legacy: legacySize, foreground: fgSize };
  }

  // splash: روشن + شبانه؛ ۱۱ اندازه (drawable + port + land)
  const splashSpecs = [
    { dir: 'drawable', w: 480, h: 320 },
    { dir: 'drawable-port-mdpi', w: 320, h: 480 }, { dir: 'drawable-port-hdpi', w: 480, h: 800 },
    { dir: 'drawable-port-xhdpi', w: 720, h: 1280 }, { dir: 'drawable-port-xxhdpi', w: 960, h: 1600 },
    { dir: 'drawable-port-xxxhdpi', w: 1280, h: 1920 },
    { dir: 'drawable-land-mdpi', w: 480, h: 320 }, { dir: 'drawable-land-hdpi', w: 800, h: 480 },
    { dir: 'drawable-land-xhdpi', w: 1280, h: 720 }, { dir: 'drawable-land-xxhdpi', w: 1600, h: 960 },
    { dir: 'drawable-land-xxxhdpi', w: 1920, h: 1280 },
  ];
  const light = hexToRgba(app.splashBgLight);
  const dark = hexToRgba(app.splashBgDark);
  for (const spec of splashSpecs) {
    for (const mode of ['light', 'dark']) {
      const bg = mode === 'light' ? light : dark;
      const canvas = createSolid(spec.w, spec.h, bg);
      const minSide = Math.min(spec.w, spec.h);
      const iconDraw = Math.max(64, Math.round(minSide * (spec.w >= spec.h ? 0.22 : 0.28)));
      const icon = resize(tile, iconDraw, iconDraw);
      blit(canvas, icon, Math.round((spec.w - iconDraw) / 2), Math.round((spec.h - iconDraw) / 2), iconDraw, iconDraw);
      // ترتیب صحیح دانسیه‌های اندروید: drawable-port-night-xhdpi (جهت → شب → چگالی)
      var dirName = spec.dir;
      if (mode === 'dark') dirName = spec.dir === 'drawable' ? 'drawable-night' : spec.dir.replace(/^drawable-(port|land)-/, 'drawable-$1-night-');
      const dir = path.join(resRoot, dirName);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'splash.png'), writePNG(canvas));
      out.splashFiles++;
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// main
// ---------------------------------------------------------------------------
function main() {
  const args = parseArgs(process.argv.slice(2));
  const cfg = loadConfig();

  if (args.help) {
    log('استفاده: node scripts/prepare-app.mjs --slug <slug> [--apps-root <dir>] [--icons-root <dir>] [--out-dir <dir>] [--with-internet]');
    log('        node scripts/prepare-app.mjs --list');
    return;
  }
  if (args.list) {
    log(`فهرست ${cfg.apps.length} اپ در apps-config.json:`);
    for (const a of cfg.apps) log(`  ${a.storeReady ? '★' : ' '} ${a.slug.padEnd(24)} ${a.category.padEnd(7)} ${a.appId}  —  ${a.appNameFa}`);
    return;
  }
  const slug = args.slug;
  if (!slug) fail('اسلاگ را با --slug بدهید. فهرست: node scripts/prepare-app.mjs --list');
  const app = cfg.apps.find((a) => a.slug === slug);
  if (!app) {
    const near = cfg.apps.map((a) => a.slug).filter((s) => s.includes(slug.slice(0, 5))).slice(0, 5);
    fail(`اسلاگ «${slug}» در apps-config.json نیست.${near.length ? ' نزدیک‌ها: ' + near.join(', ') : ''} (فهرست: --list)`);
  }

  const appsRoot = findAppsRoot(args['apps-root']);
  if (!appsRoot) fail('پوشهٔ apps پیدا نشد. factory را کنار پوشهٔ apps بگذارید یا --apps-root بدهید.');
  const appDir = path.join(appsRoot, slug);
  if (!fs.existsSync(path.join(appDir, 'index.html'))) {
    fail(`اپ «${slug}» در ${appDir} پیدا نشد (index.html لازم است). اگر فایل ZIP اپ را گرفته‌اید، آن را در apps/${slug}/ باز کنید.`);
  }

  const iconSrc = findIconSource(slug, appDir, args['icons-root']);
  if (!iconSrc) fail(`آیکون sleek برای «${slug}» پیدا نشد (نه در mehdi-apps-sleek-icons/apps/${slug} و نه در ${appDir}/icons).`);

  const outDir = args['out-dir'] ? path.resolve(process.cwd(), args['out-dir']) : path.join(FACTORY_ROOT, 'build', slug);
  // پاک‌سازی خروجی قبلی
  if (fs.existsSync(outDir)) fs.rmSync(outDir, { recursive: true, force: true });
  const wwwDir = path.join(outDir, 'www');
  const nativeDir = path.join(wwwDir, '__native');
  const overlayDir = path.join(outDir, 'android-overlay');
  const resRoot = path.join(overlayDir, 'app', 'src', 'main', 'res');
  fs.mkdirSync(nativeDir, { recursive: true });
  fs.mkdirSync(path.join(overlayDir, 'app', 'src', 'main'), { recursive: true });
  fs.mkdirSync(resRoot, { recursive: true });

  log(`${C.bold}📦 آماده‌سازی ${slug}${C.reset} (${app.appNameFa})`);

  // ۱) کپی فایل‌های وب اپ
  const copyStats = { copied: 0, skipped: [] };
  copyDirFiltered(appDir, wwwDir, copyStats);

  // ۲) آیکون‌های وب sleek را روی www/icons اعمال کن (تازه‌ترین پک)
  let webIconsCopied = 0;
  const webIconFiles = ['icon.svg', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];
  const webIconDir = path.join(wwwDir, 'icons');
  for (const f of webIconFiles) {
    const srcFile = path.join(iconSrc.dir, f);
    if (fs.existsSync(srcFile)) {
      fs.mkdirSync(webIconDir, { recursive: true });
      fs.copyFileSync(srcFile, path.join(webIconDir, f));
      webIconsCopied++;
    }
  }

  // ۳) پوستهٔ نیتیو: safe-area, back-handler, storage, sync
  for (const [srcRel, dstName] of [
    ['www/safe-area.css', 'safe-area.css'],
    ['www/back-handler.js', 'back-handler.js'],
    ['storage/mehdi-store.js', 'mehdi-store.js'],
    ['storage/mehdi-sync.js', 'mehdi-sync.js'],
  ]) {
    fs.copyFileSync(path.join(FACTORY_ROOT, 'template', srcRel), path.join(nativeDir, dstName));
  }

  // ۴) پچ index.html
  const indexPath = path.join(wwwDir, 'index.html');
  let html = fs.readFileSync(indexPath, 'utf8');
  const vp = ensureViewportCover(html);
  html = vp.html;
  const safeAuto = detectSafeAuto(wwwDir);
  const native = injectNativeShell(html);
  html = native.html;
  fs.writeFileSync(indexPath, html, 'utf8');

  // app-meta.js
  const networkAccess = !!(app.networkAccess || args['with-internet'] || args['allow-network']);
  const meta = {
    slug: app.slug,
    appId: app.appId,
    appNameFa: app.appNameFa,
    appNameEn: app.appNameEn,
    versionName: app.versionName,
    versionCode: app.versionCode,
    category: app.category,
    accentHex: app.accentHex,
    native: true,
    offline: !networkAccess,
    networkAccess,
    autoSafeArea: safeAuto,
    generatedAt: new Date().toISOString(),
  };
  fs.writeFileSync(path.join(nativeDir, 'app-meta.js'),
    '/* auto-generated by prepare-app.mjs */\n(function(){window.MEHDI_APP=' + JSON.stringify(meta) + ';if(window.MEHDI_APP.autoSafeArea){try{document.documentElement.setAttribute("data-mehdi-safe-auto","1");}catch(e){}}})();\n', 'utf8');

  // ۵) اعتبارسنجی مسیرهای محلی
  const validation = validateLocalPaths(wwwDir);
  if (validation.missing.length) {
    const lines = validation.missing.slice(0, 12).map((m) => `  - ${m.file} → ${m.ref} (${m.error})`);
    fail(`اعتبارسنجی مسیرهای محلی ناموفق بود؛ ${validation.missing.length} ارجاع خراب:\n${lines.join('\n')}${validation.missing.length > 12 ? '\n  …' : ''}`);
  }

  // ۶) آیکون‌ها و splash اندروید
  const imgStats = generateAndroidImages(iconSrc, app, wwwDir, resRoot);

  // ۷) فایل‌های Android overlay
  const tplMap = {
    SLUG: app.slug,
    APP_ID: app.appId,
    APP_NAME_FA: app.appNameFa,
    APP_NAME_FA_XML: xmlEscape(app.appNameFa),
    APP_NAME_FA_JSON: JSON.stringify(app.appNameFa).slice(1, -1),
    APP_NAME_EN: app.appNameEn,
    VERSION_NAME: app.versionName,
    VERSION_CODE: String(app.versionCode),
    CATEGORY: app.category,
    ACCENT_HEX: app.accentHex,
    ACCENT_DARK_HEX: app.accentDarkHex || app.accentHex,
    SPLASH_BG_LIGHT: app.splashBgLight,
    SPLASH_BG_DARK: app.splashBgDark,
    CAP_CORE: cfg.android.capacitor.core,
    CAP_ANDROID: cfg.android.capacitor.android,
    CAP_CLI: cfg.android.capacitor.cli,
    CAP_APP: cfg.android.capacitor.app,
    CAP_SPLASH: cfg.android.capacitor.splashScreen,
    MIN_SDK: String(app.minSdk || cfg.android.minSdk || 24),
    TARGET_SDK: String(app.targetSdk || cfg.android.targetSdk || 35),
    COMPILE_SDK: String(app.compileSdk || cfg.android.compileSdk || 36),
  };

  const permissionsBlock = networkAccess
    ? `    <!-- مجوز INTERNET فقط چون networkAccess=true است (مثلاً همگام‌سازی WebDAV شخصی) -->\n    <uses-permission android:name="android.permission.INTERNET" />\n`
    : `    <!-- بدون هیچ مجوز اضافه‌ای: INTERNET / مکان / دوربین / حافظه درخواست نمی‌شود — اپ ۱۰۰٪ آفلاین است -->\n`;
  tplMap.PERMISSIONS_BLOCK = permissionsBlock;

  const writeOut = (rel, content) => {
    const p = path.join(overlayDir, rel);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, content, 'utf8');
  };
  writeOut('app/src/main/AndroidManifest.xml', renderTemplate(readTemplate('android/AndroidManifest.xml.tmpl'), tplMap));
  writeOut('app/src/main/res/values/strings.xml', renderTemplate(readTemplate('android/strings.xml.tmpl'), tplMap));
  writeOut('app/src/main/res/values/colors.xml', renderTemplate(readTemplate('android/colors.xml.tmpl'), tplMap));
  writeOut('app/src/main/res/values-night/colors.xml', renderTemplate(readTemplate('android/colors-night.xml.tmpl'), tplMap));
  writeOut('app/src/main/res/values/styles.xml', renderTemplate(readTemplate('android/styles.xml.tmpl'), tplMap));
  writeOut('app/src/main/res/values/ic_launcher_background.xml', renderTemplate(readTemplate('android/ic_launcher_background.xml.tmpl'), tplMap));
  writeOut('app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml', readTemplate('android/mipmap-anydpi-v26/ic_launcher.xml'));
  writeOut('app/src/main/res/mipmap-anydpi-v26/ic_launcher_round.xml', readTemplate('android/mipmap-anydpi-v26/ic_launcher_round.xml'));
  writeOut('gradle.properties.extra', renderTemplate(readTemplate('android/gradle.properties.extra'), tplMap));
  writeOut('variables.gradle', readTemplate('android/variables.gradle'));

  // فایل‌های ریشهٔ پروژهٔ Capacitor
  fs.writeFileSync(path.join(outDir, 'package.json'), renderTemplate(readTemplate('package.json.tmpl'), tplMap), 'utf8');
  fs.writeFileSync(path.join(outDir, 'capacitor.config.json'), renderTemplate(readTemplate('capacitor.config.json.tmpl'), tplMap), 'utf8');

  // ۸) build-info.json
  const info = {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    slug: app.slug,
    appId: app.appId,
    appNameFa: app.appNameFa,
    appNameEn: app.appNameEn,
    versionName: app.versionName,
    versionCode: app.versionCode,
    category: app.category,
    accentHex: app.accentHex,
    accentDarkHex: app.accentDarkHex || app.accentHex,
    splashBgLight: app.splashBgLight,
    splashBgDark: app.splashBgDark,
    storeReady: !!app.storeReady,
    networkAccess,
    offline: !networkAccess,
    permissions: networkAccess ? ['android.permission.INTERNET'] : [],
    android: {
      minSdk: cfg.android.minSdk, targetSdk: cfg.android.targetSdk, compileSdk: cfg.android.compileSdk,
      allowBackup: true,
      capacitor: cfg.android.capacitor,
    },
    source: {
      appDir: path.relative(FACTORY_ROOT, appDir) || appDir,
      iconDir: path.relative(FACTORY_ROOT, iconSrc.dir) || iconSrc.dir,
    },
    www: {
      filesCopied: copyStats.copied,
      skipped: copyStats.skipped,
      webIconsCopied,
      viewportPatched: vp.changed,
      nativeShellInjected: native.injected,
      safeAreaAuto: safeAuto,
      storageModules: ['__native/mehdi-store.js', '__native/mehdi-sync.js'],
    },
    validation: {
      htmlFiles: validation.htmlFiles,
      cssFiles: validation.cssFiles,
      jsFiles: validation.jsFiles,
      refsChecked: validation.refsChecked,
      externalRefs: validation.externalRefs,
      missing: validation.missing.length,
      manifestChecked: validation.manifestChecked,
    },
    androidImages: {
      iconDensities: imgStats.icons,
      splashFiles: imgStats.splashFiles,
      densities: imgStats.densities,
    },
    scripts: {
      prepare: 'scripts/prepare-app.mjs',
      buildAndroid: 'scripts/build-android.mjs',
    },
  };
  fs.writeFileSync(path.join(outDir, 'build-info.json'), JSON.stringify(info, null, 2), 'utf8');

  log(`${C.ok}✅ آماده شد:${C.reset} ${C.bold}${slug}${C.reset} → ${path.relative(process.cwd(), outDir) || '.'}/`);
  log(`   appId: ${app.appId} | نسخه: ${app.versionName} (${app.versionCode}) | دسته: ${app.category}`);
  log(`   وب: ${copyStats.copied} فایل کپی شد | آیکون وب: ${webIconCopiedMsg(webIconsCopied)} | viewport-fit پچ شد: ${vp.changed ? 'بله' : 'خیر (از قبل داشت)'}`);
  log(`   آیکون اندروید: ${imgStats.icons} فایل (adaptive + legacy + round) | splash: ${imgStats.splashFiles} فایل (روشن+تیره)`);
  log(`   اعتبارسنجی مسیرها: ${validation.refsChecked} ارجاع محلی سالم، ${validation.missing.length} گمشده | ارجاع خارجی: ${validation.externalRefs}`);
  log(`   safe-area خودکار: ${safeAuto ? 'فعال (اپ خودش env ندارد)' : 'غیرفعال (اپ خودش safe-area دارد)'} | back-handler + store + sync تزریق شد`);
  log(`   مجوزها: ${networkAccess ? 'INTERNET (شبکه فعال)' : 'هیچ‌کدام — ۱۰۰٪ آفلاین'}`);
  if (copyStats.skipped.includes('sw.js')) log(`${C.dim}   sw.js کنار گذاشته شد (کش Service Worker در APK لازم نیست).${C.reset}`);

  // خروجی ماشینی برای گیت‌هاب اکشنز
  if (process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `slug=${app.slug}\napp_id=${app.appId}\nbuild_dir=${outDir}\n`);
  }
}

function webIconCopiedMsg(n) { return n ? `${n} فایل` : 'نداشت (از قبل موجود)'; }

try {
  main();
} catch (e) {
  fail(e && e.stack ? e.stack : String(e));
}

#!/usr/bin/env node
/**
 * validate-factory.mjs — بررسی سلامت کارخانه: JSONها، قالب‌ها، فهرست ۳۱ اپ و نبودِ راز هاردکدشده
 * استفاده: node scripts/validate-factory.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SCRIPT_DIR, '..');
const errors = [];
const warnings = [];
const ok = [];

function check(cond, msg) { if (cond) ok.push(msg); else errors.push(msg); }
function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', 'build', '.git'].includes(ent.name)) continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out); else if (ent.isFile()) out.push(p);
  }
  return out;
}

// ۱) apps-config.json
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'apps-config.json'), 'utf8'));
check(cfg.apps.length === 31, `apps-config: ${cfg.apps.length} اپ (انتظار ۳۱)`);
const slugs = new Set(), ids = new Set();
const cats = new Set(Object.keys(cfg.palette || {}));
const palette = { finance: '#059669', life: '#D97706', learn: '#4F46E5', tools: '#2563EB', health: '#0D9488', play: '#9333EA' };
for (const a of cfg.apps) {
  for (const f of ['slug', 'appId', 'appNameFa', 'appNameEn', 'versionName', 'versionCode', 'category', 'accentHex', 'splashBgLight', 'splashBgDark']) {
    if (a[f] === undefined || a[f] === null || a[f] === '') errors.push(`apps-config: ${a.slug || '?'} فیلد ${f} ندارد`);
  }
  if (slugs.has(a.slug)) errors.push(`اسلاگ تکراری: ${a.slug}`); slugs.add(a.slug);
  if (ids.has(a.appId)) errors.push(`appId تکراری: ${a.appId}`); ids.add(a.appId);
  if (a.appId !== 'ir.mehdiaskari.' + a.slug.replace(/-/g, '')) errors.push(`appId با اسلاگ هم‌خوان نیست: ${a.slug} → ${a.appId}`);
  if (!/^#[0-9a-fA-F]{6}$/.test(a.accentHex) || !/^#[0-9a-fA-F]{6}$/.test(a.splashBgLight) || !/^#[0-9a-fA-F]{6}$/.test(a.splashBgDark)) errors.push(`رنگ نامعتبر: ${a.slug}`);
  if (!cats.has(a.category)) errors.push(`دستهٔ نامعتبر: ${a.slug} → ${a.category}`);
  else if (a.accentHex.toLowerCase() !== palette[a.category].toLowerCase()) errors.push(`accentHex با پالت دسته هم‌خوان نیست: ${a.slug}`);
}
check(cats.size === 6, 'palette: ۶ دسته');
const top6 = cfg.apps.filter((a) => a.storeReady).map((a) => a.slug);
check(top6.length === 6, `storeReady: ۶ اپ (${top6.join(', ')})`);

// ۲) store-listings-top6.json
const listingsPath = path.join(ROOT, 'store-kit', 'store-listings-top6.json');
if (fs.existsSync(listingsPath)) {
  const listings = JSON.parse(fs.readFileSync(listingsPath, 'utf8'));
  check(Array.isArray(listings.listings) && listings.listings.length === 6, `store-listings: ${listings.listings ? listings.listings.length : 0} آگهی (انتظار ۶)`);
  for (const l of listings.listings || []) {
    if (!top6.includes(l.slug)) errors.push(`store-listings: اسلاگ ${l.slug} در top6 نیست`);
    if (!l.titleFa || [...l.titleFa].length > 30) errors.push(`store-listings: عنوان ${l.slug} خالی یا بیش از ۳۰ نویسه`);
    if (!l.shortDescriptionFa || [...l.shortDescriptionFa].length > 80) errors.push(`store-listings: توضیح کوتاه ${l.slug} بیش از ۸۰ نویسه (${[...(l.shortDescriptionFa || '')].length})`);
    if (!l.fullDescriptionFa || l.fullDescriptionFa.length < 300) errors.push(`store-listings: توضیح کامل ${l.slug} کوتاه است`);
  }
  ok.push('store-listings: ۶ آگهی با طول‌های مجاز');
} else errors.push('store-kit/store-listings-top6.json وجود ندارد');

// ۳) فایل‌های ضروری
const required = [
  'README.md', 'apps-config.json', 'package.json',
  'scripts/prepare-app.mjs', 'scripts/build-android.mjs', 'scripts/plan-slugs.mjs', 'scripts/lib/png.mjs',
  'scripts/make-keystore.sh', 'scripts/install-into-repo.sh',
  'template/package.json.tmpl', 'template/capacitor.config.json.tmpl',
  'template/www/safe-area.css', 'template/www/back-handler.js',
  'template/storage/mehdi-store.js', 'template/storage/mehdi-sync.js', 'template/storage/README.md',
  'template/android/AndroidManifest.xml.tmpl', 'template/android/strings.xml.tmpl',
  'template/android/colors.xml.tmpl', 'template/android/colors-night.xml.tmpl',
  'template/android/styles.xml.tmpl', 'template/android/ic_launcher_background.xml.tmpl',
  'template/android/variables.gradle', 'template/android/gradle.properties.extra',
  'template/android/mipmap-anydpi-v26/ic_launcher.xml', 'template/android/mipmap-anydpi-v26/ic_launcher_round.xml',
  'store-kit/BAZAAR_MYKET_GUIDE.md', 'store-kit/SYNC_GUIDE_FA.md',
  'store-kit/privacy-policy-fa.html', '.github/workflows/build-standalone-apk.yml',
  'tests/sync.test.mjs', 'tests/store.playwright.py', 'tests/store-test.html',
];
for (const rel of required) {
  if (!fs.existsSync(path.join(ROOT, rel))) errors.push(`فایل ضروری نیست: ${rel}`);
}
if (!errors.length) ok.push(`${required.length} فایل ضروری موجود است`);

// ۴) جای‌نگهدارهای قالب‌ها
const allowedKeys = new Set(['SLUG', 'APP_ID', 'APP_NAME_FA', 'APP_NAME_FA_XML', 'APP_NAME_FA_JSON', 'APP_NAME_EN', 'VERSION_NAME', 'VERSION_CODE', 'CATEGORY', 'ACCENT_HEX', 'ACCENT_DARK_HEX', 'SPLASH_BG_LIGHT', 'SPLASH_BG_DARK', 'CAP_CORE', 'CAP_ANDROID', 'CAP_CLI', 'CAP_APP', 'CAP_SPLASH', 'MIN_SDK', 'TARGET_SDK', 'COMPILE_SDK', 'PERMISSIONS_BLOCK']);
for (const f of walk(path.join(ROOT, 'template'))) {
  if (!f.endsWith('.tmpl') && !f.endsWith('.extra')) continue;
  const text = fs.readFileSync(f, 'utf8');
  const keys = [...text.matchAll(/\{\{([A-Z0-9_]+)\}\}/g)].map((m) => m[1]);
  for (const k of keys) if (!allowedKeys.has(k)) errors.push(`قالب ${path.relative(ROOT, f)} جای‌نگهدار ناشناس {{${k}}} دارد`);
}
ok.push('قالب‌ها: همهٔ جای‌نگهدارها شناخته‌شده‌اند');

// ۵) اپ‌های واجب در فایل‌های ساخته‌شده
const manifestTpl = fs.readFileSync(path.join(ROOT, 'template/android/AndroidManifest.xml.tmpl'), 'utf8');
check(manifestTpl.includes('android:allowBackup="true"'), 'منیفست: allowBackup="true"');
check(!/android\.permission\.(CAMERA|LOCATION|READ_EXTERNAL|WRITE_EXTERNAL|READ_CONTACTS|RECORD_AUDIO)/.test(manifestTpl), 'منیفست: هیچ مجوز اضافه‌ای ندارد');

// ۶) اسکن راز هاردکدشده
const secretPatterns = [
  { name: 'private key', re: /-----BEGIN (?:RSA |EC |DSA |OPENSSH )?PRIVATE KEY-----/ },
  { name: 'AWS key', re: /AKIA[0-9A-Z]{16}/ },
  { name: 'GitHub token', re: /gh[pousr]_[A-Za-z0-9]{20,}/ },
  { name: 'Google API key', re: /AIza[0-9A-Za-z_-]{35}/ },
  { name: 'Slack token', re: /xox[abprs]-[A-Za-z0-9-]{10,}/ },
  { name: 'JKS base64', re: /[A-Za-z0-9+/]{60,}={0,2}/ },
];
let scanned = 0;
for (const f of walk(ROOT)) {
  const rel = path.relative(ROOT, f);
  if (/\.(png|jpg|jpeg|ico|zip|keystore|jks)$/i.test(f)) continue;
  const text = fs.readFileSync(f, 'utf8');
  scanned++;
  for (const p of secretPatterns) {
    if (p.name === 'JKS base64') {
      // فقط رشته‌های length>400 که شبیه base64 خالص هستند (متن‌های عادی با فاصله/خط‌دار رد می‌شوند)
      const m = text.match(/[A-Za-z0-9+/]{400,}={0,2}/g);
      if (m) errors.push(`راز احتمالی (${p.name}) در ${rel}`);
    } else if (p.re.test(text)) errors.push(`راز احتمالی (${p.name}) در ${rel}`);
  }
}
ok.push(`اسکن راز: ${scanned} فایل متنی پاک بود`);
check(!fs.existsSync(path.join(ROOT, 'build')), 'پوشهٔ build در بستهٔ کارخانه نیست');

// خروجی
console.log('—— validate-factory ——');
for (const s of ok) console.log('  ✅ ' + s);
for (const w of warnings) console.log('  ⚠️  ' + w);
if (errors.length) {
  for (const e of errors) console.error('  ❌ ' + e);
  process.exit(1);
}
console.log(`\n✅ همهٔ ${ok.length} بررسی موفق بود.`);

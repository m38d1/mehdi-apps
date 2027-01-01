#!/usr/bin/env node
/**
 * install-widget.mjs — نصب ویجت صفحهٔ خانه در یک بیلد آمادهٔ کارخانهٔ APK (mehdi-apps-apk-factory)
 * -------------------------------------------------------------------------------------------
 * این اسکریپت صفر-وابستگی، پس از `prepare-app.mjs`، فایل‌های ویجت را در overlay همان اپ می‌گذارد:
 *   build/<slug>/android-overlay/app/src/main/java/<appId path>/…   (Kotlin/Java)
 *   build/<slug>/android-overlay/app/src/main/res/…                 (layout/xml/drawable/values)
 *   build/<slug>/android-overlay/app/src/main/AndroidManifest.xml   (+ بلوک <receiver>ها)
 *   build/<slug>/www/__native/widget-bridge.js                      (پل JS)
 *   build/<slug>/www/__native/widget-adapter.js                     (snapshot اپ)
 *   build/<slug>/www/__native/widget-actions.js                     (واکنش به deep-linkها)
 *   build/<slug>/www/index.html                                     (+ سه <script defer>)
 *
 * استفاده:
 *   node tools/install-widget.mjs --slug expense-ledger-fa --factory ../apk-factory --apps-root ../apps
 *   node tools/install-widget.mjs --slug pmbok8-offline --factory ../apk-factory --skip-prepare
 *
 * گزینه‌ها: --slug (الزامی) · --factory · --apps-root · --icons-root · --out-dir · --with-internet · --skip-prepare
 * پیش‌نیاز گام بعدی (Gradle): فعال بودن پلاگین Kotlin در android/app/build.gradle — بخش «Kotlin» در
 * WIDGETS_README.md را ببینید. این اسکریپت Gradle اجرا نمی‌کند و APK نمی‌سازد.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const KIT_ROOT = path.resolve(SCRIPT_DIR, '..');

function fail(msg) { console.error('❌ ' + msg); process.exit(1); }
function log(msg) { console.log(msg); }

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) continue;
    const key = a.slice(2);
    if (['skip-prepare', 'with-internet', 'help'].includes(key)) { args[key] = true; continue; }
    const val = argv[i + 1];
    if (val === undefined || val.startsWith('--')) fail(`گزینهٔ --${key} مقدار لازم دارد.`);
    args[key] = val; i++;
  }
  return args;
}

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  let n = 0;
  for (const ent of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, ent.name), d = path.join(dst, ent.name);
    if (ent.isDirectory()) n += copyDir(s, d);
    else if (ent.isFile()) { fs.copyFileSync(s, d); n++; }
  }
  return n;
}

function writeReplaced(srcFile, dstFile, appId) {
  fs.mkdirSync(path.dirname(dstFile), { recursive: true });
  const text = fs.readFileSync(srcFile, 'utf8').replace(/\{\{APP_ID\}\}/g, appId);
  fs.writeFileSync(dstFile, text, 'utf8');
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    log('استفاده: node tools/install-widget.mjs --slug <slug> --factory <apk-factory> [--apps-root <apps>] [--skip-prepare]');
    return;
  }
  const slug = args.slug;
  if (!slug) fail('اسلاگ اپ را با --slug بدهید. اسلاگ‌های پشتیبانی‌شده: ' +
    fs.readdirSync(path.join(KIT_ROOT, 'widgets')).filter((s) => fs.existsSync(path.join(KIT_ROOT, 'widgets', s, 'WidgetProvider.kt'))).join(', '));

  const widgetDir = path.join(KIT_ROOT, 'widgets', slug);
  if (!fs.existsSync(path.join(widgetDir, 'WidgetProvider.kt'))) fail(`ویجت «${slug}» در بسته نیست: ${widgetDir}`);

  const factory = path.resolve(args.factory || process.env.MEHDI_APK_FACTORY || path.join(KIT_ROOT, '..', 'apk-factory'));
  if (!fs.existsSync(path.join(factory, 'apps-config.json'))) fail(`کارخانه پیدا نشد (apps-config.json در ${factory}). مسیر را با --factory بدهید.`);

  const cfg = JSON.parse(fs.readFileSync(path.join(factory, 'apps-config.json'), 'utf8'));
  const app = (cfg.apps || []).find((a) => a.slug === slug);
  if (!app) fail(`اسلاگ «${slug}» در apps-config.json کارخانه نیست.`);
  const appId = app.appId;

  // ۱) آماده‌سازی بیلد با prepare-app.mjs خود کارخانه
  if (!args['skip-prepare']) {
    const prepare = path.join(factory, 'scripts', 'prepare-app.mjs');
    if (!fs.existsSync(prepare)) fail(`prepare-app.mjs پیدا نشد: ${prepare}`);
    const prepArgs = [prepare, '--slug', slug];
    if (args['apps-root']) prepArgs.push('--apps-root', args['apps-root']);
    if (args['icons-root']) prepArgs.push('--icons-root', args['icons-root']);
    if (args['out-dir']) prepArgs.push('--out-dir', args['out-dir']);
    if (args['with-internet']) prepArgs.push('--with-internet');
    log('▶ prepare-app.mjs …');
    const res = spawnSync(process.execPath, prepArgs, { stdio: 'inherit' });
    if (res.status !== 0) fail('prepare-app.mjs ناموفق بود.');
  }

  const buildDir = path.resolve(args['out-dir'] || path.join(factory, 'build', slug));
  const overlay = path.join(buildDir, 'android-overlay');
  const www = path.join(buildDir, 'www');
  if (!fs.existsSync(path.join(overlay, 'app', 'src', 'main')) || !fs.existsSync(www)) {
    fail(`بیلد آمادهٔ «${slug}» پیدا نشد در ${buildDir}. اول prepare-app را اجرا کنید (یا --skip-prepare را برندارید).`);
  }

  const mainDir = path.join(overlay, 'app', 'src', 'main');
  const pkgDir = path.join(mainDir, 'java', ...appId.split('.'));
  const nativeDir = path.join(www, '__native');
  fs.mkdirSync(nativeDir, { recursive: true });

  // ۲) Kotlin/Java نیتیو
  writeReplaced(path.join(KIT_ROOT, 'bridge', 'MehdiWidgetsPlugin.kt'), path.join(pkgDir, 'MehdiWidgetsPlugin.kt'), appId);
  writeReplaced(path.join(KIT_ROOT, 'bridge', 'MainActivity.java'), path.join(pkgDir, 'MainActivity.java'), appId);
  for (const name of ['WidgetProvider.kt', 'WidgetStore.kt']) {
    writeReplaced(path.join(widgetDir, name), path.join(pkgDir, 'widgets', name), appId);
  }

  // ۳) منابع XML
  const resCount = copyDir(path.join(widgetDir, 'res'), path.join(mainDir, 'res'));

  // ۴) AndroidManifest.xml → افزودن <receiver>ها
  const manifestPath = path.join(mainDir, 'AndroidManifest.xml');
  let manifest = fs.readFileSync(manifestPath, 'utf8');
  if (manifest.includes('ir.mehdiaskari.widget.slug')) {
    log('   AndroidManifest: بلوک receiver از قبل هست — رد شد.');
  } else {
    let block = fs.readFileSync(path.join(widgetDir, 'manifest-receivers.xml'), 'utf8')
      .replace(/<\?xml[^>]*\?>\s*/g, '')
      .split('\n')
      .filter((line) => !line.trim().startsWith('<!-- mehdi-widget-receivers'))
      .join('\n')
      .replace(/<widget-receivers[^>]*>\s*/g, '')
      .replace(/<\/widget-receivers>\s*/g, '')
      .replace(/\{\{APP_ID\}\}/g, appId)
      .trimEnd();
    block = block.split('\n').map((line) => (line.trim() ? '        ' + line : line)).join('\n');
    if (!manifest.includes('</application>')) fail('در AndroidManifest.xml تگ </application> پیدا نشد.');
    manifest = manifest.replace('</application>', block + '\n    </application>');
    fs.writeFileSync(manifestPath, manifest, 'utf8');
    log('   AndroidManifest: receiverها اضافه شدند.');
  }

  // ۵) پل JS + adapter + actions در www/__native
  fs.copyFileSync(path.join(KIT_ROOT, 'bridge', 'widget-bridge.js'), path.join(nativeDir, 'widget-bridge.js'));
  const webFiles = [['widget-bridge.js']];
  for (const [srcName, dstName] of [
    [`${slug}-widget-adapter.js`, 'widget-adapter.js'],
    [`${slug}-widget-actions.js`, 'widget-actions.js']
  ]) {
    const src = path.join(widgetDir, 'adapter', srcName);
    if (fs.existsSync(src)) { fs.copyFileSync(src, path.join(nativeDir, dstName)); webFiles.push([dstName]); }
  }

  // ۶) تزریق اسکریپت‌ها در www/index.html (پیش از </head>)
  const indexPath = path.join(www, 'index.html');
  let html = fs.readFileSync(indexPath, 'utf8');
  if (html.includes('./__native/widget-bridge.js')) {
    log('   index.html: اسکریپت‌های ویجت از قبل هست — رد شد.');
  } else {
    const tags = webFiles.map(([f]) => `  <script src="./__native/${f}" defer data-mehdi-widget="1"></script>`).join('\n');
    const block = `\n  <!-- mehdi android widgets (auto-injected by install-widget.mjs) -->\n${tags}\n`;
    const headClose = html.search(/<\/head\s*>/i);
    if (headClose < 0) fail('در index.html تگ </head> پیدا نشد.');
    html = html.slice(0, headClose) + block + html.slice(headClose);
    fs.writeFileSync(indexPath, html, 'utf8');
    log('   index.html: اسکریپت‌های ویجت اضافه شدند.');
  }

  log('');
  log(`✅ ویجت «${slug}» روی بیلد نصب شد (appId: ${appId})`);
  log(`   overlay: ${path.relative(process.cwd(), overlay) || overlay}`);
  log(`   منابع XML: ${resCount} فایل · کد نیتیو: ${pkgDir}`);
  log('   گام بعدی (پس از فعال کردن پلاگین Kotlin در android/app/build.gradle):');
  log(`     node ${path.join(factory, 'scripts', 'build-android.mjs')} --slug ${slug} --build-type debug`);
  log('   ⚠️ اگر دوباره prepare-app.mjs را اجرا کنید overlay از نو ساخته می‌شود؛ این اسکریپت را دوباره اجرا کنید.');
}

main();

#!/usr/bin/env node
/**
 * build-android.mjs — ساخت APK از خروجی prepare-app.mjs
 * --------------------------------------------------------------------------
 * مراحل:
 *   1) npm install در build/<slug>
 *   2) npx cap add android (یک‌بار) + کپی overlay اندروید (منیفست/آیکون/splash/تم)
 *   3) پچ versionName/versionCode + متغیرهای SDK از gradle.properties
 *   4) npx cap sync android
 *   5) امضا: debug → debug keystore خودکار؛ release → فقط با GitHub Secrets
 *      (ANDROID_KEYSTORE_BASE64, ANDROID_KEYSTORE_PASSWORD, ANDROID_KEY_ALIAS, ANDROID_KEY_PASSWORD)
 *      اگر Secrets کامل نباشند، با هشدار به debug APK قابل نصب fallback می‌شود.
 *   6) خروجی dist/<slug>-<version>-<kind>.apk + .sha256 + .meta.json
 *
 * استفاده:
 *   node scripts/build-android.mjs --slug expense-ledger-fa --build-type release
 *   node scripts/build-android.mjs --slug expense-ledger-fa --build-type debug --stage prepare
 *
 * هیچ کلید/رمز/گواهی‌ای در این فایل یا مخزن نیست.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const FACTORY_ROOT = path.resolve(SCRIPT_DIR, '..');

const C = { ok: '\x1b[32m', err: '\x1b[31m', warn: '\x1b[33m', dim: '\x1b[2m', bold: '\x1b[1m', reset: '\x1b[0m' };
const log = (...a) => console.log(...a);
const warn = (...a) => console.warn(C.warn + '⚠️ ' + C.reset + a.join(' '));

class BuildError extends Error {}

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) continue;
    const key = a.slice(2);
    if (['skip-install', 'help'].includes(key)) { args[key] = true; continue; }
    const val = argv[i + 1];
    if (val === undefined || val.startsWith('--')) throw new BuildError(`گزینهٔ ${a} مقدار لازم دارد.`);
    args[key] = val; i++;
  }
  return args;
}

function run(cmd, argv, opts = {}) {
  const res = spawnSync(cmd, argv, { stdio: 'inherit', ...opts });
  if (res.error) throw new BuildError(`اجرای «${cmd} ${argv.join(' ')}» ناموفق: ${res.error.message}`);
  if (res.status !== 0) throw new BuildError(`دستور «${cmd} ${argv.join(' ')}» با کد ${res.status} خارج شد.`);
  return res;
}

function copyOverlay(srcDir, dstDir, counter = { n: 0 }) {
  fs.mkdirSync(dstDir, { recursive: true });
  for (const ent of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const s = path.join(srcDir, ent.name), d = path.join(dstDir, ent.name);
    if (ent.isDirectory()) copyOverlay(s, d, counter);
    else if (ent.isFile()) { fs.copyFileSync(s, d); counter.n++; }
  }
  return counter.n;
}

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out); else if (ent.isFile()) out.push(p);
  }
  return out;
}

function propEscape(v) {
  return String(v).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/\r/g, '');
}

function decodeSecretsToFile(secrets, destFile) {
  fs.mkdirSync(path.dirname(destFile), { recursive: true, mode: 0o700 });
  let b64 = String(secrets.ANDROID_KEYSTORE_BASE64 || '').replace(/\s+/g, '');
  if (!b64) throw new BuildError('ANDROID_KEYSTORE_BASE64 خالی است.');
  // پشتیبانی از base64 با یا بدون data URL
  if (b64.startsWith('data:')) b64 = b64.split(',').pop();
  const buf = Buffer.from(b64, 'base64');
  if (buf.length < 100) {
    throw new BuildError('ANDROID_KEYSTORE_BASE64 قابل بازگشایی نیست یا فایل خیلی کوچک است.');
  }
  if (buf[0] !== 0xfe || buf[1] !== 0xed) {
    // JKS با magic FEEDFEED شروع می‌شود؛ PKCS12 با 3082 (ASN.1 DER)
    log('   فایل keystore از نوع PKCS12 است (یا JKS کلاسیک نیست) — مشکلی نیست.');
  }
  fs.writeFileSync(destFile, buf, { mode: 0o600 });
  try { fs.chmodSync(destFile, 0o600); } catch (e) {}
  return buf.length;
}

function appendGradleExtras(gradlePropsPath, extrasText) {
  let props = fs.readFileSync(gradlePropsPath, 'utf8');
  if (!extrasText.endsWith('\n')) extrasText += '\n';
  const kept = props.split('\n').filter((l) =>
    !/^\s*mehdiApp\./.test(l) &&
    !l.startsWith('# --- mehdi-apps-apk-factory') &&
    !l.startsWith('# برای تغییر SDK') &&
    !/^# برای تغییر SDK/.test(l)
  ).join('\n');
  fs.writeFileSync(gradlePropsPath, kept.replace(/\n+$/, '\n') + '\n' + extrasText, 'utf8');
}

function patchAppBuildGradle(filePath, info) {
  let g = fs.readFileSync(filePath, 'utf8');
  const before = g;

  // applicationId / namespace
  const idMatch = g.match(/applicationId\s+["']([^"']+)["']/);
  if (!idMatch) throw new BuildError('applicationId در app/build.gradle پیدا نشد (ساختار قالب Capacitor تغییر کرده است).');
  if (idMatch[1] !== info.appId) {
    g = g.replace(/applicationId\s+["'][^"']+["']/, `applicationId "${info.appId}"`);
    log(`   applicationId از ${idMatch[1]} به ${info.appId} اصلاح شد.`);
  }
  const nsMatch = g.match(/namespace\s+["']([^"']+)["']/);
  if (nsMatch && nsMatch[1] !== info.appId) {
    warn(`namespace (${nsMatch[1]}) با appId (${info.appId}) فرق دارد؛ معمولاً cap add آن را یکی می‌سازد.`);
  }

  // versionCode / versionName
  if (!/versionCode\s+\d+/.test(g)) throw new BuildError('versionCode در app/build.gradle پیدا نشد.');
  g = g.replace(/versionCode\s+\d+/, `versionCode ${Number(info.versionCode)}`);
  if (!/versionName\s+["'][^"']*["']/.test(g)) throw new BuildError('versionName در app/build.gradle پیدا نشد.');
  g = g.replace(/versionName\s+["'][^"']*["']/, `versionName "${info.versionName}"`);

  if (g === before) log('   app/build.gradle: نسخه و applicationId از قبل درست بود.');
  fs.writeFileSync(filePath, g, 'utf8');
}

function addSigningConfig(filePath) {
  let g = fs.readFileSync(filePath, 'utf8');
  if (g.includes('mehdi-signing-start')) return false;

  const header = `// mehdi-signing-start (auto-generated by build-android.mjs — keystore.properties در گیت نیست)\ndef mehdiKeystoreFile = rootProject.file('keystore.properties')\ndef mehdiKeystore = new Properties()\nif (mehdiKeystoreFile.exists()) { mehdiKeystore.load(new FileInputStream(mehdiKeystoreFile)) }\n// mehdi-signing-end\n\n`;
  // درج پس از apply plugin
  const applyIdx = g.indexOf('apply plugin');
  if (applyIdx >= 0) {
    const lineEnd = g.indexOf('\n', applyIdx);
    g = g.slice(0, lineEnd + 1) + header + g.slice(lineEnd + 1);
  } else g = header + g;

  // signingConfigs داخل بلوک android {
  const androidIdx = g.search(/\bandroid\s*\{/);
  if (androidIdx < 0) throw new BuildError('بلوک android در app/build.gradle پیدا نشد.');
  const openIdx = g.indexOf('{', androidIdx);
  const signingBlock = `\n    signingConfigs {\n        release {\n            if (mehdiKeystoreFile.exists()) {\n                storeFile file(mehdiKeystore['storeFile'])\n                storePassword mehdiKeystore['storePassword']\n                keyAlias mehdiKeystore['keyAlias']\n                keyPassword mehdiKeystore['keyPassword']\n            }\n        }\n    }\n`;
  g = g.slice(0, openIdx + 1) + signingBlock + g.slice(openIdx + 1);

  // buildTypes.release → signingConfig
  const releaseRe = /(buildTypes\s*\{[\s\S]*?release\s*\{)/;
  if (!releaseRe.test(g)) throw new BuildError('بلوک buildTypes.release در app/build.gradle پیدا نشد.');
  g = g.replace(releaseRe, `$1\n            if (mehdiKeystoreFile.exists()) { signingConfig signingConfigs.release }`);

  fs.writeFileSync(filePath, g, 'utf8');
  return true;
}

function findApk(androidDir, effectiveBuild) {
  const base = path.join(androidDir, 'app', 'build', 'outputs', 'apk');
  const preferred = effectiveBuild === 'release'
    ? [path.join(base, 'release', 'app-release.apk'), path.join(base, 'release', 'app-release-unsigned.apk')]
    : [path.join(base, 'debug', 'app-debug.apk')];
  for (const p of preferred) if (fs.existsSync(p)) return p;
  const all = walk(base).filter((f) => f.toLowerCase().endsWith('.apk'));
  if (all.length) return all.sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)[0];
  return null;
}

function findApksigner() {
  if (process.env.APKSIGNER && fs.existsSync(process.env.APKSIGNER)) return process.env.APKSIGNER;
  const homes = [process.env.ANDROID_HOME, process.env.ANDROID_SDK_ROOT].filter(Boolean);
  for (const h of homes) {
    const bt = path.join(h, 'build-tools');
    if (fs.existsSync(bt)) {
      const vers = fs.readdirSync(bt).sort().reverse();
      for (const v of vers) {
        for (const name of ['apksigner', 'apksigner.bat']) {
          const p = path.join(bt, v, name);
          if (fs.existsSync(p)) return p;
        }
      }
    }
  }
  return null;
}

function sha256File(file) {
  return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
}

function gitMeta() {
  const out = {};
  try { out.sha = process.env.GITHUB_SHA || null; } catch (e) {}
  return out;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) { log('استفاده: node scripts/build-android.mjs --slug <slug> [--build-type debug|release] [--stage all|prepare] [--skip-install]'); return; }
  const slug = args.slug;
  if (!slug) throw new BuildError('--slug لازم است.');
  const requestedType = (args['build-type'] || 'debug').toLowerCase();
  if (!['debug', 'release'].includes(requestedType)) throw new BuildError('--build-type باید debug یا release باشد.');
  const stage = (args.stage || 'all').toLowerCase();
  if (!['all', 'prepare'].includes(stage)) throw new BuildError('--stage باید all یا prepare باشد.');

  const buildDir = path.resolve(args['build-dir'] || path.join(FACTORY_ROOT, 'build', slug));
  const infoPath = path.join(buildDir, 'build-info.json');
  if (!fs.existsSync(infoPath)) throw new BuildError(`build-info.json پیدا نشد در ${buildDir}. اول prepare-app.mjs را اجرا کنید.`);
  const info = JSON.parse(fs.readFileSync(infoPath, 'utf8'));
  if (info.slug !== slug) throw new BuildError(`build-info.json مربوط به ${info.slug} است نه ${slug}.`);

  const androidDir = path.join(buildDir, 'android');
  const overlayDir = path.join(buildDir, 'android-overlay');
  log(`${C.bold}🔨 ساخت ${slug}${C.reset} — نوع درخواستی: ${requestedType} | مرحله: ${stage}`);

  // ---------- مرحلهٔ آماده‌سازی پروژهٔ Capacitor ----------
  if (stage === 'prepare' || stage === 'all') {
    const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';
    if (!args['skip-install'] && !fs.existsSync(path.join(buildDir, 'node_modules'))) {
      log('📥 npm install ...');
      run(npmCmd, ['install', '--no-audit', '--no-fund', '--loglevel=error'], { cwd: buildDir });
    } else log('   npm install رد شد (node_modules موجود است یا --skip-install).');

    const capBin = path.join(buildDir, 'node_modules', '.bin', process.platform === 'win32' ? 'cap.cmd' : 'cap');
    if (!fs.existsSync(androidDir)) {
      log('🤖 npx cap add android ...');
      run(capBin, ['add', 'android'], { cwd: buildDir });
    } else log('   پوشهٔ android از قبل وجود دارد؛ cap add رد شد.');

    if (!fs.existsSync(path.join(androidDir, 'app', 'build.gradle'))) throw new BuildError('پروژهٔ اندروید ساخته نشد (app/build.gradle پیدا نشد).');

    // overlay: منیفست، strings، colors، styles، آیکون‌ها و splash
    const copied = copyOverlay(overlayDir, androidDir);
    log(`   overlay اندروید اعمال شد (${copied} فایل).`);

    // پاک‌سازی آیکون‌های پیش‌فرض Capacitor که جایش را آیکون‌های sleek گرفته‌اند
    for (const rel of ['app/src/main/res/drawable-v24/ic_launcher_foreground.xml', 'app/src/main/res/drawable/ic_launcher_background.xml']) {
      const p = path.join(androidDir, rel);
      if (fs.existsSync(p)) fs.unlinkSync(p);
    }

    // gradle.properties: افزودن/به‌روزرسانی mehdiApp.minSdk/targetSdk/compileSdk
    appendGradleExtras(path.join(androidDir, 'gradle.properties'), fs.readFileSync(path.join(overlayDir, 'gradle.properties.extra'), 'utf8'));
    fs.copyFileSync(path.join(overlayDir, 'variables.gradle'), path.join(androidDir, 'variables.gradle'));

    // app/build.gradle: نسخه و applicationId
    patchAppBuildGradle(path.join(androidDir, 'app', 'build.gradle'), info);

    log('🔄 npx cap sync android ...');
    run(capBin, ['sync', 'android'], { cwd: buildDir });

    // اطمینان دوباره که sync چیزی از overlay را برنگردانده باشد
    if (!fs.existsSync(path.join(androidDir, 'app', 'src', 'main', 'res', 'values', 'strings.xml')) ||
        !fs.readFileSync(path.join(androidDir, 'app', 'src', 'main', 'res', 'values', 'strings.xml'), 'utf8').includes(info.appId)) {
      throw new BuildError('strings.xml پس از cap sync نامعتبر شد.');
    }
    log(`${C.ok}✅ پروژهٔ اندروید آماده است:${C.reset} ${path.relative(process.cwd(), androidDir)}`);
  }

  if (stage === 'prepare') {
    log('⏸️  توقف در مرحلهٔ prepare (بدون Gradle). برای ساخت کامل: --stage all');
    return;
  }

  // ---------- مرحلهٔ بیلد Gradle + امضا ----------
  if (!fs.existsSync(path.join(androidDir, 'app', 'build.gradle'))) throw new BuildError('پروژهٔ اندروید آماده نیست؛ ابتدا --stage prepare یا prepare-app را اجرا کنید.');

  const signingDir = path.join(buildDir, '.signing');
  const keystorePropsPath = path.join(androidDir, 'keystore.properties');
  let effectiveBuild = requestedType;
  let signingStatus;
  let signingWarning = null;
  let secretsUsed = false;

  try {
    if (requestedType === 'release') {
      const names = ['ANDROID_KEYSTORE_BASE64', 'ANDROID_KEYSTORE_PASSWORD', 'ANDROID_KEY_ALIAS', 'ANDROID_KEY_PASSWORD'];
      const missing = names.filter((n) => !process.env[n] || !String(process.env[n]).trim());
      if (missing.length === 0) {
        const keystorePath = path.join(signingDir, 'release.keystore');
        decodeSecretsToFile(process.env, keystorePath);
        const props = [
          `storeFile=${propEscape(keystorePath.replace(/\\/g, '/'))}`,
          `storePassword=${propEscape(process.env.ANDROID_KEYSTORE_PASSWORD)}`,
          `keyAlias=${propEscape(process.env.ANDROID_KEY_ALIAS)}`,
          `keyPassword=${propEscape(process.env.ANDROID_KEY_PASSWORD)}`,
        ].join('\n') + '\n';
        fs.writeFileSync(keystorePropsPath, props, { mode: 0o600 });
        try { fs.chmodSync(keystorePropsPath, 0o600); } catch (e) {}
        const patched = addSigningConfig(path.join(androidDir, 'app', 'build.gradle'));
        secretsUsed = true;
        signingStatus = 'release-signed';
        log(`🔐 امضای release با Secrets گیت‌هاب فعال شد${patched ? '' : ' (پچ از قبل موجود بود)'} — هیچ رمزی چاپ نمی‌شود.`);
      } else {
        effectiveBuild = 'debug';
        signingStatus = missing.length === names.length ? 'debug-fallback-no-secrets' : 'debug-fallback-incomplete-secrets';
        signingWarning = `برای بیلد release، Secrets زیر تنظیم نیستند: ${missing.join(', ')}. به‌جای release امضاینشده، یک APK دیباگ قابل نصب ساخته می‌شود. راهنما: store-kit/BAZAAR_MYKET_GUIDE.md`;
        warn(signingWarning);
        if (fs.existsSync(keystorePropsPath)) fs.unlinkSync(keystorePropsPath);
      }
    } else {
      signingStatus = 'debug-autosigned';
    }

    const gradlew = path.join(androidDir, process.platform === 'win32' ? 'gradlew.bat' : 'gradlew');
    if (!fs.existsSync(gradlew)) throw new BuildError('gradlew در پروژهٔ اندروید پیدا نشد.');
    try { fs.chmodSync(gradlew, 0o755); } catch (e) {}
    const task = effectiveBuild === 'release' ? 'assembleRelease' : 'assembleDebug';
    log(`🏗️  اجرای ./gradlew ${task} ...`);
    run(gradlew, [task, '--no-daemon', '--stacktrace'], {
      cwd: androidDir,
      env: { ...process.env, ANDROID_HOME: process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT || '' },
    });

    const apkSrc = findApk(androidDir, effectiveBuild);
    if (!apkSrc) throw new BuildError(`APK خروجی پیدا نشد در ${path.join(androidDir, 'app', 'build', 'outputs', 'apk')}`);
    const buf = fs.readFileSync(apkSrc);
    if (buf.length < 4 || buf[0] !== 0x50 || buf[1] !== 0x4b) throw new BuildError('فایل خروجی APK معتبر به نظر نمی‌رسد (ZIP نیست).');
    if (effectiveBuild === 'release' && apkSrc.endsWith('-unsigned.apk')) throw new BuildError('خروجی release امضا نشده است؛ تنظیمات امضا اعمال نشد.');

    // تأیید امضا در صورت وجود apksigner
    let apkVerify = { checked: false };
    if (effectiveBuild === 'release') {
      const signer = findApksigner();
      if (signer) {
        const vr = spawnSync(signer, ['verify', '--print-certs', apkSrc], { encoding: 'utf8' });
        apkVerify = { checked: true, ok: vr.status === 0, tool: signer, output: (vr.stdout || vr.stderr || '').trim().split('\n').slice(0, 8) };
        if (vr.status !== 0) throw new BuildError('apksigner verify ناموفق: ' + (vr.stderr || vr.stdout || '').slice(0, 400));
        log('   ✅ apksigner verify موفق بود.');
      } else warn('apksigner در PATH نبود؛ تأیید امضا انجام نشد (Gradle build موفق بود).');
    }

    const kindLabel = effectiveBuild === 'release' ? 'release' : (signingStatus.includes('fallback') ? 'debug-fallback' : 'debug');
    const apkName = `${slug}-${info.versionName}-${kindLabel}.apk`;
    const distDir = path.join(buildDir, 'dist');
    fs.rmSync(distDir, { recursive: true, force: true });
    fs.mkdirSync(distDir, { recursive: true });
    const apkDst = path.join(distDir, apkName);
    fs.copyFileSync(apkSrc, apkDst);
    const hash = sha256File(apkDst);
    fs.writeFileSync(path.join(distDir, apkName.replace(/\.apk$/, '.sha256')), `${hash}  ${apkName}\n`, 'utf8');

    const meta = {
      slug,
      appId: info.appId,
      appNameFa: info.appNameFa,
      appNameEn: info.appNameEn,
      versionName: info.versionName,
      versionCode: info.versionCode,
      requestedBuildType: requestedType,
      effectiveBuildType: effectiveBuild,
      signing: signingStatus,
      signingWarning,
      apkName,
      apkSha256: hash,
      apkSizeBytes: buf.length,
      apkSizeMB: Number((buf.length / 1048576).toFixed(2)),
      permissions: info.permissions,
      offline: info.offline,
      networkAccess: info.networkAccess,
      android: info.android,
      apksignerVerify: apkVerify,
      builtAt: new Date().toISOString(),
      runner: { repository: process.env.GITHUB_REPOSITORY || null, runId: process.env.GITHUB_RUN_ID || null, ...gitMeta() },
    };
    fs.writeFileSync(path.join(distDir, apkName.replace(/\.apk$/, '.meta.json')), JSON.stringify(meta, null, 2), 'utf8');
    fs.writeFileSync(path.join(distDir, apkName.replace(/\.apk$/, '.build-info.txt')),
      [
        `app: ${info.appNameFa} (${slug})`,
        `appId: ${info.appId}`,
        `versionName: ${info.versionName} | versionCode: ${info.versionCode}`,
        `requested: ${requestedType} | effective: ${effectiveBuild}`,
        `signing: ${signingStatus}`,
        signingWarning ? `WARNING: ${signingWarning}` : '',
        `apk: ${apkName}`,
        `size: ${meta.apkSizeMB} MB (${buf.length} bytes)`,
        `sha256: ${hash}`,
        `permissions: ${info.permissions.length ? info.permissions.join(', ') : 'none (100% offline)'}`,
        `built: ${meta.builtAt}`,
        '',
      ].filter(Boolean).join('\n'), 'utf8');

    log(`${C.ok}🎉 APK ساخته شد:${C.reset} ${apkDst}`);
    log(`   ${apkName} — ${meta.apkSizeMB} MB | امضا: ${signingStatus} | SHA-256: ${hash}`);
    if (signingWarning) log(`${C.warn}   ⚠️ ${signingWarning}${C.reset}`);

    if (process.env.GITHUB_OUTPUT) {
      fs.appendFileSync(process.env.GITHUB_OUTPUT, [
        `apk_path=${apkDst}`,
        `apk_name=${apkName}`,
        `apk_sha256=${hash}`,
        `effective_build=${effectiveBuild}`,
        `signing=${signingStatus}`,
        `version_name=${info.versionName}`,
        `app_id=${info.appId}`,
        '',
      ].join('\n'));
    }
  } finally {
    // پاک‌سازی فایل‌های حساس روی رانر
    if (fs.existsSync(keystorePropsPath)) { try { fs.unlinkSync(keystorePropsPath); } catch (e) {} }
    if (fs.existsSync(signingDir)) { try { fs.rmSync(signingDir, { recursive: true, force: true }); } catch (e) {} }
    if (secretsUsed) log('🧹 فایل keystore موقت و keystore.properties پاک شدند.');
  }
}

try {
  main();
} catch (e) {
  console.error(C.err + '❌ ' + (e && e.message ? e.message : String(e)) + C.reset);
  if (e && e.message && !(e instanceof BuildError)) console.error(e.stack);
  process.exit(1);
}

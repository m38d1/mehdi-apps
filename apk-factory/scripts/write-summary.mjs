#!/usr/bin/env node
/**
 * write-summary.mjs — نوشتن خلاصهٔ بیلد در GitHub Step Summary
 * استفاده: node scripts/write-summary.mjs <distDir> <slug> <requestedType> <jobStatus>
 */
import fs from 'node:fs';
import path from 'node:path';

const [, , distDir, slug, requestedType, jobStatus = 'unknown'] = process.argv;
let md = `## 📦 APK — \`${slug}\` (${requestedType})\n\n`;
let meta = null;
try {
  const f = fs.readdirSync(distDir).find((n) => n.endsWith('.meta.json'));
  if (f) meta = JSON.parse(fs.readFileSync(path.join(distDir, f), 'utf8'));
} catch (e) { /* بدون متا */ }

if (meta) {
  md += `| مورد | مقدار |\n|---|---|\n`;
  md += `| نام اپ | ${meta.appNameFa} (${meta.appNameEn}) |\n`;
  md += `| appId | \`${meta.appId}\` |\n`;
  md += `| نسخه | ${meta.versionName} (versionCode ${meta.versionCode}) |\n`;
  md += `| نوع بیلد | درخواستی: ${meta.requestedBuildType} → مؤثر: **${meta.effectiveBuildType}** |\n`;
  md += `| امضا | **${meta.signing}** |\n`;
  md += `| APK | \`${meta.apkName}\` (${meta.apkSizeMB} MB) |\n`;
  md += `| SHA-256 | \`${meta.apkSha256}\` |\n`;
  md += `| مجوزها | ${meta.permissions.length ? meta.permissions.join(', ') : 'هیچ‌کدام — ۱۰۰٪ آفلاین'} |\n`;
  md += `| Android SDK | minSdk ${meta.android.minSdk} / targetSdk ${meta.android.targetSdk} / compileSdk ${meta.android.compileSdk} |\n`;
  if (meta.signingWarning) md += `\n> ⚠️ **هشدار امضا:** ${meta.signingWarning}\n`;
  if (meta.apksignerVerify && meta.apksignerVerify.checked) md += `\n> ✅ تأیید امضا با apksigner: ${meta.apksignerVerify.ok ? 'موفق' : 'ناموفق'}\n`;
  md += `\nAPK از بخش **Artifacts** همین اجرا قابل دانلود است (نام: \`apk-${slug}-${requestedType}\`).\n`;
} else {
  md += jobStatus === 'success'
    ? `ℹ️ فایل خروجی متادیتا پیدا نشد.\n`
    : `❌ بیلد ناموفق بود (وضعیت: ${jobStatus}). لاگ مرحلهٔ «Build APK» را ببینید.\n`;
}
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md + '\n');
else console.log(md);

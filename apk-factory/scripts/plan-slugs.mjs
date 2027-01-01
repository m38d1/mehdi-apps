#!/usr/bin/env node
/**
 * plan-slugs.mjs — تبدیل ورودی workflow (یک اسلاگ یا batch-top6) به آرایهٔ JSON برای matrix
 * استفاده: node scripts/plan-slugs.mjs --slug expense-ledger-fa [--github-output]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const FACTORY_ROOT = path.resolve(SCRIPT_DIR, '..');

const args = process.argv.slice(2);
const get = (name) => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : undefined; };
const slug = get('slug');
const cfg = JSON.parse(fs.readFileSync(path.join(FACTORY_ROOT, 'apps-config.json'), 'utf8'));
const all = cfg.apps.map((a) => a.slug);

let out;
if (!slug) { console.error('❌ --slug لازم است (اسلاگ، batch-top6 یا all)'); process.exit(1); }
else if (slug === 'batch-top6') {
  out = cfg.apps.filter((a) => a.storeReady).sort((a, b) => (a.publishOrder || 99) - (b.publishOrder || 99)).map((a) => a.slug).slice(0, 6);
  if (out.length !== 6) { console.error('❌ اپ‌های storeReady کمتر از ۶ تا هستند.'); process.exit(1); }
} else if (slug === 'batch-all') out = all;
else if (all.includes(slug)) out = [slug];
else { console.error(`❌ اسلاگ «${slug}» در apps-config.json نیست.`); process.exit(1); }

const json = JSON.stringify(out);
if (args.includes('--github-output') && process.env.GITHUB_OUTPUT) {
  fs.appendFileSync(process.env.GITHUB_OUTPUT, `slugs=${json}\ncount=${out.length}\n`);
} else console.log(json);

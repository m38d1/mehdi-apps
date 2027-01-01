#!/usr/bin/env node
/**
 * offline-audit.mjs — zero-dependency offline-first audit for m38d1/mehdi-apps
 * -----------------------------------------------------------------------------
 * Runs on Node 20+ with no `npm install` and no network access.
 *
 * What it checks for the hub (repo root) and every app under `apps/<slug>/`:
 *   1. Required PWA files exist: index.html, manifest.json, sw.js.
 *   2. Every manifest.json parses as JSON and carries name/short_name/start_url/icons.
 *   3. Strictly relative `./` paths: manifest start_url/scope/id/icons, HTML
 *      src/href/url(), and string literals inside sw.js never start with `/`
 *      or point at another origin (so apps work under /mehdi-apps/apps/<slug>/
 *      and as standalone repos).
 *   4. Zero external requests inside offline apps: no http(s):// or `//` in
 *      HTML src/href/poster/srcset or url(), no external @import, no external
 *      <script src>, no external importScripts()/`.src =`/injected <script>.
 *      The only external <a href> allowed is the linked footer site
 *      (mehdiaskari.ir); other external anchors are reported as warnings.
 *   5. Every sw.js passes `node --check`, has no quoted external OR
 *      root-absolute URLs, and every `./…` entry in its precache list
 *      (ASSETS / PRECACHE / CORE_ASSETS / SHELL_ASSETS / FILES) exists on disk.
 *   6. Every icon file referenced by a manifest exists and is non-empty.
 *   7. index.html has a doctype, `<html lang="fa" … dir="rtl">`, charset and
 *      viewport meta tags, and every local href/src/url resolves to a real file.
 *   8. All other JavaScript files parse (vm.Script, or ESM syntax check) and do
 *      not hard-code external script/CSS tags; fetch/XMLHttpRequest usage is
 *      flagged as a warning for manual review. A reviewed, user-triggered
 *      network helper may be recorded as a *note* instead of a warning only
 *      when the file is named `*-optional.js` and its very first line is a
 *      block comment declaring `offline-audit: optional-network — <reason>`
 *      (the reason must be substantive). Everything else still warns.
 *   9. Hub catalog (data/apps.js): loads in a sandbox, every entry points to a
 *      real apps/<slug>/index.html, no duplicate slugs, valid categories, no
 *      `soon: true` left on an app whose folder already exists, and no app
 *      folder silently missing from the catalog.
 *  10. The optional Cloudflare Worker template (`worker-api-template/` or
 *      `cloudflare-worker-api/`) is syntax-checked (ES modules allowed) and
 *      its JSON payloads parse; it is server-side and exempt from offline rules.
 *
 * Usage:
 *   node scripts/offline-audit.mjs              # audit repo root (script's parent)
 *   node scripts/offline-audit.mjs --root DIR   # audit another checkout
 *   node scripts/offline-audit.mjs --json       # machine-readable report
 *   node scripts/offline-audit.mjs --quiet      # only units with findings
 *
 * Exit code: 0 when there are no errors (warnings allowed), 1 otherwise.
 * In GitHub Actions the script also emits ::error / ::warning annotations.
 */

import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));

const OPTIONS = { root: resolve(SCRIPT_DIR, '..'), json: false, quiet: false };
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i += 1) {
  const arg = argv[i];
  if (arg === '--root' && argv[i + 1]) { OPTIONS.root = resolve(argv[i + 1]); i += 1; }
  else if (arg === '--json') OPTIONS.json = true;
  else if (arg === '--quiet' || arg === '-q') OPTIONS.quiet = true;
  else if (arg === '--help' || arg === '-h') {
    console.log('Usage: node scripts/offline-audit.mjs [--root <dir>] [--json] [--quiet]');
    process.exit(0);
  } else if (!arg.startsWith('--')) { OPTIONS.root = resolve(arg); }
}

const ROOT = OPTIONS.root;
const ALLOWED_ANCHOR_HOSTS = ['mehdiaskari.ir', 'www.mehdiaskari.ir'];
const PRECACHE_NAMES = ['ASSETS', 'PRECACHE', 'CORE_ASSETS', 'SHELL_ASSETS', 'FILES', 'STATIC_FILES', 'PRECACHE_ASSETS'];
const SKIP_WALK_DIRS = new Set(['node_modules', '.git', '.github']);
const WORKER_DIRS = ['worker-api-template', 'cloudflare-worker-api'];
const IS_GH_ACTIONS = process.env.GITHUB_ACTIONS === 'true';
const USE_COLOR = process.stdout.isTTY && !process.env.NO_COLOR;

/* ---------- output plumbing ---------- */

const units = []; // { area, kind, files, errors:[], warnings:[], notes:[] }
let current = null;

function startUnit(area, kind, files) {
  current = { area, kind, files, errors: [], warnings: [], notes: [] };
  units.push(current);
  return current;
}
function ghEscape(text) {
  return String(text).replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A');
}
function ghAnnotate(level, relFile, message) {
  if (!IS_GH_ACTIONS) return;
  console.log(`::${level} file=${ghEscape(relFile)},line=1::${ghEscape(message)}`);
}
function addFinding(level, file, message) {
  if (!current) throw new Error('internal: no active unit');
  const rel = !file ? current.area : (isAbsolute(file) ? relPath(file) : toPosix(String(file)));
  if (level === 'error') {
    current.errors.push({ file: rel, message });
    ghAnnotate('error', rel, message);
  } else if (level === 'warning') {
    current.warnings.push({ file: rel, message });
    ghAnnotate('warning', rel, message);
  } else {
    current.notes.push({ file: rel, message });
  }
}
const fail = (file, message) => addFinding('error', file, message);
const warn = (file, message) => addFinding('warning', file, message);
const note = (file, message) => addFinding('note', file, message);

/* ---------- path & text helpers ---------- */

function toPosix(p) { return p.split(sep).join('/'); }
function relPath(abs) { return toPosix(relative(ROOT, abs)) || '.'; }
function readText(abs) { return readFileSync(abs, 'utf8'); }
function isFile(abs) { try { return statSync(abs).isFile(); } catch (e) { return false; } }
function isDir(abs) { try { return statSync(abs).isDirectory(); } catch (e) { return false; } }
function listDirs(abs) {
  try {
    return readdirSync(abs).filter((name) => !SKIP_WALK_DIRS.has(name) && isDir(join(abs, name))).sort();
  } catch (e) { return []; }
}
function listFilesRecursive(dir) {
  const out = [];
  (function walk(d) {
    for (const name of readdirSync(d).sort()) {
      if (SKIP_WALK_DIRS.has(name)) continue;
      const abs = join(d, name);
      if (isDir(abs)) walk(abs);
      else if (isFile(abs)) out.push(abs);
    }
  })(dir);
  return out;
}
function isExternalUrl(v) { return /^(?:https?:)?\/\//i.test(String(v).trim()); }
function isRootAbsolute(v) { return /^\/(?!\/)/.test(String(v).trim()); }
function isIgnorableRef(v) {
  return !v || /^(#|data:|blob:|mailto:|tel:|javascript:)/i.test(v) || v.includes('${') || v.includes('{{');
}
function stripQueryHash(v) { return String(v).split('#')[0].split('?')[0]; }
function safeDecode(v) { try { return decodeURIComponent(v); } catch (e) { return v; } }

function stripCssComments(css) { return css.replace(/\/\*[\s\S]*?\*\//g, ''); }

/** Remove // and /* *\/ comments while keeping string/template literals intact. */
function stripJsComments(src) {
  let out = '';
  let i = 0;
  let quote = '';
  while (i < src.length) {
    const ch = src[i];
    const next = src[i + 1];
    if (quote) {
      out += ch;
      if (ch === '\\') { out += next === undefined ? '' : next; i += 2; continue; }
      if (ch === quote) quote = '';
      i += 1;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') { quote = ch; out += ch; i += 1; continue; }
    if (ch === '/' && next === '/') {
      while (i < src.length && src[i] !== '\n') i += 1;
      continue;
    }
    if (ch === '/' && next === '*') {
      i += 2;
      while (i < src.length && !(src[i] === '*' && src[i + 1] === '/')) i += 1;
      i += 2;
      out += ' ';
      continue;
    }
    out += ch;
    i += 1;
  }
  return out;
}

/** Keep tags but drop comment, script and style bodies — attributes stay inspectable. */
function stripHtmlBodies(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/(<script\b[^>]*>)[\s\S]*?(<\/script>)/gi, '$1$2')
    .replace(/(<style\b[^>]*>)[\s\S]*?(<\/style>)/gi, '$1$2');
}
function extractBlocks(html, tag) {
  const re = new RegExp(`<${tag}\\b([^>]*)>([\\s\\S]*?)<\\/${tag}>`, 'gi');
  const out = [];
  let m;
  while ((m = re.exec(html))) out.push({ attrs: parseAttrs(m[1]), body: m[2] });
  return out;
}
function parseAttrs(text) {
  const attrs = {};
  const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g;
  let m;
  while ((m = re.exec(text))) {
    attrs[m[1].toLowerCase()] = m[2] !== undefined ? m[2] : (m[3] !== undefined ? m[3] : m[4]);
  }
  return attrs;
}
function firstLine(text) {
  const lines = String(text || '').split('\n').map((l) => l.trim()).filter(Boolean);
  const errLine = lines.find((l) => /^(?:SyntaxError|ReferenceError|TypeError|RangeError)\b/.test(l));
  return errLine || lines[0] || '';
}

/* ---------- JS syntax ---------- */
function checkClassicSyntaxWithNode(abs) {
  const r = spawnSync(process.execPath, ['--check', abs], { encoding: 'utf8' });
  if (r.status === 0) return { ok: true };
  const msg = firstLine(r.stderr).replace(process.cwd() + '/', '');
  return { ok: false, message: msg || 'node --check failed' };
}
function checkJsSyntax(abs) {
  const code = readText(abs);
  const looksEsm = abs.endsWith('.mjs') ||
    /^\s*(?:export\s+(?:default|const|let|var|function|class|async|\{|\*)|import\s+[\w*{'"])/m.test(code);
  if (looksEsm) {
    const r = spawnSync(process.execPath, ['--input-type=module', '--check'], { input: code, encoding: 'utf8' });
    if (r.status === 0) return { ok: true };
    return { ok: false, message: firstLine(r.stderr) || 'ES module syntax check failed' };
  }
  try {
    new vm.Script(code, { filename: abs });
    return { ok: true };
  } catch (err) {
    return { ok: false, message: err && err.message ? err.message : String(err) };
  }
}

/* ---------- manifest.json ---------- */
function auditManifest(unitDir) {
  const file = join(unitDir, 'manifest.json');
  if (!isFile(file)) { fail(file, 'manifest.json is missing'); return; }
  let data;
  try {
    data = JSON.parse(readText(file));
  } catch (err) {
    fail(file, `manifest.json is not valid JSON: ${err.message}`);
    return;
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    fail(file, 'manifest.json must contain a JSON object');
    return;
  }
  for (const key of ['name', 'short_name', 'start_url', 'icons']) {
    if (data[key] === undefined || data[key] === null || data[key] === '') {
      fail(file, `manifest.json is missing required field "${key}"`);
    }
  }
  if (!data.display) warn(file, 'manifest.json has no "display" field (add "standalone" for an installed PWA look)');

  for (const key of ['start_url', 'scope', 'id']) {
    const value = data[key];
    if (value === undefined) continue;
    if (typeof value !== 'string') { fail(file, `manifest "${key}" must be a string`); continue; }
    if (isExternalUrl(value)) fail(file, `manifest "${key}" is an external URL: ${value}`);
    else if (isRootAbsolute(value)) fail(file, `manifest "${key}" is root-absolute (breaks sub-path hosting): ${value}`);
    else if (!(value === './' || value.startsWith('./'))) {
      if (key === 'start_url') fail(file, `manifest "start_url" must be strictly relative with "./": ${value}`);
      else warn(file, `manifest "${key}" should start with "./" for strict relative paths: ${value}`);
    }
  }
  if (typeof data.lang === 'string' && !/^fa\b/i.test(data.lang)) {
    warn(file, `manifest "lang" is "${data.lang}" (expected "fa" for Persian/RTL apps)`);
  }
  if (typeof data.dir === 'string' && data.dir.toLowerCase() !== 'rtl') {
    warn(file, `manifest "dir" is "${data.dir}" (expected "rtl")`);
  }

  // No external URL anywhere in the manifest (walk every string value).
  (function walk(value, path) {
    if (typeof value === 'string') {
      if (isExternalUrl(value) || /https?:\/\//i.test(value)) {
        fail(file, `manifest contains an external URL at ${path || 'root'}: ${value}`);
      }
    } else if (Array.isArray(value)) {
      value.forEach((item, idx) => walk(item, `${path}[${idx}]`));
    } else if (value && typeof value === 'object') {
      for (const k of Object.keys(value)) walk(value[k], path ? `${path}.${k}` : k);
    }
  })(data, '');

  if (Array.isArray(data.icons) && data.icons.length > 0) {
    let has512 = false;
    const reportedMissing = new Set();
    data.icons.forEach((icon, idx) => {
      if (!icon || typeof icon !== 'object') { fail(file, `icons[${idx}] must be an object`); return; }
      const src = icon.src;
      if (typeof src !== 'string' || src.trim() === '') {
        fail(file, `icons[${idx}] has no "src"`);
        return;
      }
      if (String(icon.sizes || '').includes('512')) has512 = true;
      if (/^data:/i.test(src)) return;
      if (isExternalUrl(src)) { fail(file, `icons[${idx}].src is external: ${src}`); return; }
      if (isRootAbsolute(src)) { fail(file, `icons[${idx}].src is root-absolute: ${src}`); return; }
      if (!src.startsWith('./')) warn(file, `icons[${idx}].src should start with "./": ${src}`);
      const target = join(unitDir, safeDecode(stripQueryHash(src)));
      if (!isFile(target)) {
        if (!reportedMissing.has(src)) {
          reportedMissing.add(src);
          fail(file, `icon file referenced by manifest does not exist: ${src}`);
        }
      }
      else if (statSync(target).size === 0) fail(file, `icon file is empty: ${src}`);
      else if (!/\.(png|svg|jpe?g|webp|ico)$/i.test(src)) warn(file, `icons[${idx}].src has an unusual image extension: ${src}`);
    });
    if (data.icons.length > 0 && !has512) warn(file, 'manifest has no 512px icon (needed for installability)');
  } else if (data.icons !== undefined) {
    fail(file, 'manifest "icons" must be a non-empty array');
  }
}

/* ---------- CSS (url / @import / braces) ---------- */
function auditCssText(cssText, cssFile, baseDir) {
  const clean = stripCssComments(cssText);
  let depth = 0;
  for (let i = 0; i < clean.length; i += 1) {
    if (clean[i] === '{') depth += 1;
    else if (clean[i] === '}') {
      depth -= 1;
      if (depth < 0) { fail(cssFile, 'unbalanced "}" in CSS'); return; }
    }
  }
  if (depth !== 0) fail(cssFile, `unbalanced braces in CSS (${depth} unclosed)`);

  for (const m of clean.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*?))\s*\)/gi)) {
    const raw = (m[1] !== undefined ? m[1] : (m[2] !== undefined ? m[2] : m[3]) || '').trim();
    if (!raw || raw.startsWith('data:') || raw.startsWith('#')) continue;
    if (isExternalUrl(raw)) { fail(cssFile, `external url() in CSS: ${raw}`); continue; }
    if (raw.startsWith('//')) { fail(cssFile, `protocol-relative url() in CSS: ${raw}`); continue; }
    if (isRootAbsolute(raw)) { fail(cssFile, `root-absolute url() in CSS: ${raw}`); continue; }
    const target = join(baseDir, safeDecode(stripQueryHash(raw)));
    if (!isFile(target)) fail(cssFile, `CSS url() target does not exist: ${raw}`);
  }
  for (const m of clean.matchAll(/@import\s+(?:url\(\s*)?(?:"([^"]*)"|'([^']*)'|([^;\s)]+))/gi)) {
    const raw = (m[1] !== undefined ? m[1] : (m[2] !== undefined ? m[2] : m[3]) || '').trim();
    if (!raw) continue;
    if (isExternalUrl(raw)) { fail(cssFile, `external @import in CSS: ${raw}`); continue; }
    if (isRootAbsolute(raw)) { fail(cssFile, `root-absolute @import in CSS: ${raw}`); continue; }
    const target = join(baseDir, safeDecode(stripQueryHash(raw)));
    if (!isFile(target)) fail(cssFile, `@import target does not exist: ${raw}`);
  }
}

/* ---------- sw.js ---------- */
function auditServiceWorker(unitDir) {
  const file = join(unitDir, 'sw.js');
  if (!isFile(file)) { fail(file, 'sw.js is missing'); return; }
  const syntax = checkClassicSyntaxWithNode(file);
  if (!syntax.ok) { fail(file, `sw.js fails "node --check": ${syntax.message}`); return; }

  const code = stripJsComments(readText(file));
  for (const m of code.matchAll(/(['"`])((?:https?:)?\/\/[^'"`]+)\1/g)) {
    fail(file, `sw.js contains an external URL: ${m[2]}`);
  }
  for (const m of code.matchAll(/(['"`])(\/(?!\/)[^'"`]*)\1/g)) {
    fail(file, `sw.js contains a root-absolute path (breaks sub-path hosting): ${m[2]}`);
  }

  let foundArray = false;
  const arrayRe = new RegExp(`(?:const|let|var)\\s+(?:${PRECACHE_NAMES.join('|')})\\s*=\\s*\\[([\\s\\S]*?)\\]\\s*;`, 'g');
  for (const m of code.matchAll(arrayRe)) {
    foundArray = true;
    for (const sm of m[1].matchAll(/(['"`])([^'"`]+)\1/g)) {
      const entry = sm[2];
      if (!entry.startsWith('./')) {
        if (!isExternalUrl(entry) && !entry.startsWith('//')) {
          warn(file, `precache entry is not "./" relative: ${entry}`);
        }
        continue;
      }
      const clean = safeDecode(stripQueryHash(entry));
      if (clean === './' || clean === '') continue;
      const target = join(unitDir, clean);
      if (!isFile(target) && !isDir(target)) fail(file, `precache asset listed in sw.js does not exist: ${entry}`);
    }
  }
  if (!foundArray) warn(file, 'sw.js has no static precache array (ASSETS / PRECACHE / …) — nothing was verified');
}

/* ---------- HTML ---------- */
function checkLocalReference(unitDir, file, tag, attr, rawValue) {
  const value = String(rawValue || '').trim();
  if (isIgnorableRef(value)) return;
  const isAnchor = tag === 'a' && attr === 'href';
  if (isExternalUrl(value)) {
    if (isAnchor) {
      const host = value.replace(/^(?:https?:)?\/\//i, '').split(/[/:?#]/)[0].toLowerCase();
      if (!ALLOWED_ANCHOR_HOSTS.includes(host)) warn(file, `external link <a href>: ${value}`);
    } else {
      fail(file, `external resource <${tag} ${attr}="${value}"> inside an offline app`);
    }
    return;
  }
  if (value.startsWith('//')) { fail(file, `protocol-relative resource <${tag} ${attr}="${value}">`); return; }
  if (isRootAbsolute(value)) {
    if (isAnchor) warn(file, `root-absolute link <a href="${value}"> breaks sub-path hosting`);
    else fail(file, `root-absolute resource <${tag} ${attr}="${value}"> breaks sub-path hosting`);
    return;
  }
  let targetValue = value;
  if (attr === 'srcset') targetValue = value.split(',')[0].trim().split(/\s+/)[0];
  const cleaned = safeDecode(stripQueryHash(targetValue));
  if (!cleaned) return;
  const target = join(unitDir, cleaned);
  if (!isFile(target) && !isDir(target)) {
    fail(file, `local ${attr} target does not exist: <${tag} ${attr}="${value}">`);
  }
}

function auditHtml(unitDir) {
  const file = join(unitDir, 'index.html');
  if (!isFile(file)) { fail(file, 'index.html is missing'); return; }
  const html = readText(file);

  if (!/^\s*<!doctype html>/i.test(html)) fail(file, 'index.html must start with <!doctype html>');
  const htmlTag = html.match(/<html\b[^>]*>/i);
  if (!htmlTag) {
    fail(file, 'index.html has no <html> tag');
  } else {
    const attrs = parseAttrs(htmlTag[0].slice(5, -1));
    if (attrs.lang === undefined || attrs.lang.trim() === '') fail(file, '<html> is missing the lang attribute (expected lang="fa")');
    else if (!/^fa\b/i.test(attrs.lang.trim())) warn(file, `<html lang="${attrs.lang}"> — expected "fa" for Persian apps`);
    if (attrs.dir === undefined || attrs.dir.trim() === '') fail(file, '<html> is missing dir="rtl"');
    else if (attrs.dir.trim().toLowerCase() !== 'rtl') fail(file, `<html dir="${attrs.dir}"> — offline Persian apps must declare dir="rtl"`);
  }
  if (!/<meta\s+charset\s*=\s*["']?utf-8["']?/i.test(html)) fail(file, 'missing <meta charset="utf-8">');
  if (!/<meta\s+name\s*=\s*["']viewport["']/i.test(html)) warn(file, 'missing <meta name="viewport">');
  if (!/<title>\s*[^<\s][\s\S]*?<\/title>/i.test(html)) warn(file, 'missing or empty <title>');

  // Resource and link attributes (with <script>/<style> bodies removed).
  const stripped = stripHtmlBodies(html);
  for (const tagMatch of stripped.matchAll(/<([a-zA-Z][\w:-]*)\b([^>]*)>/g)) {
    const tag = tagMatch[1].toLowerCase();
    const attrs = parseAttrs(tagMatch[2]);
    for (const attr of ['src', 'href', 'poster', 'srcset']) {
      if (attrs[attr] === undefined) continue;
      if (tag === 'link' || tag === 'script' || tag === 'img' || tag === 'source' || tag === 'iframe' ||
          tag === 'video' || tag === 'audio' || tag === 'embed' || tag === 'track' || tag === 'input' || tag === 'a' || tag === 'area') {
        checkLocalReference(unitDir, file, tag, attr, attrs[attr]);
      }
    }
    if (attrs.poster !== undefined) checkLocalReference(unitDir, file, tag, 'poster', attrs.poster);
    if (attrs.srcset !== undefined && tag !== 'a') checkLocalReference(unitDir, file, tag, 'srcset', attrs.srcset);
    if (attrs.style && /url\(\s*["']?\s*(?:https?:)?\/\//i.test(attrs.style)) {
      fail(file, `inline style attribute has an external url(): ${attrs.style.slice(0, 80)}`);
    }
    if (tag === 'iframe' && attrs.srcdoc === undefined && !attrs.src) warn(file, 'iframe without src');
  }

  // Inline <style> blocks.
  extractBlocks(html, 'style').forEach((block, idx) => {
    auditCssText(block.body, `${relPath(file)} <style #${idx + 1}>`, unitDir);
  });

  // Service worker registration inside inline scripts.
  for (const block of extractBlocks(html, 'script')) {
    if (block.attrs.src) continue;
    checkServiceWorkerRegistration(block.body, file);
  }
}

function checkServiceWorkerRegistration(code, file) {
  const clean = stripJsComments(code);
  for (const m of clean.matchAll(/serviceWorker\s*\.\s*register\s*\(\s*(['"`])([^'"`]+)\1/g)) {
    const target = m[2].trim();
    if (isExternalUrl(target)) fail(file, `service worker registered from another origin: ${target}`);
    else if (isRootAbsolute(target)) fail(file, `service worker registered with a root-absolute path: ${target}`);
    else if (!(target === './sw.js' || target === 'sw.js')) warn(file, `unexpected service worker path (expected ./sw.js): ${target}`);
  }
}

/* ---------- other JS files ---------- */
function auditAppJs(unitDir) {
  const files = listFilesRecursive(unitDir).filter((f) => /\.(?:js|mjs)$/i.test(f) && !f.endsWith(`${sep}sw.js`) && f !== join(unitDir, 'sw.js'));
  for (const file of files) {
    if (file.endsWith('offline-audit.mjs')) continue;
    const syntax = checkJsSyntax(file);
    if (!syntax.ok) { fail(file, `JavaScript syntax error: ${syntax.message}`); continue; }
    if (file.endsWith('.mjs')) continue;
    const clean = stripJsComments(readText(file));
    for (const m of clean.matchAll(/importScripts\s*\(\s*(['"`])((?:https?:)?\/\/[^'"`]+)\1/g)) {
      fail(file, `importScripts() loads an external script: ${m[2]}`);
    }
    for (const m of clean.matchAll(/\.\s*src\s*=\s*(['"`])((?:https?:)?\/\/[^'"`]+)\1/g)) {
      fail(file, `script sets .src to an external URL: ${m[2]}`);
    }
    for (const m of clean.matchAll(/<script\b[^>]*\bsrc\s*=\s*["']((?:https?:)?\/\/[^"']+)["']/gi)) {
      fail(file, `injects an external <script src>: ${m[1]}`);
    }
    for (const m of clean.matchAll(/<link\b[^>]*\bhref\s*=\s*["']((?:https?:)?\/\/[^"']+)["']/gi)) {
      fail(file, `injects an external <link href>: ${m[1]}`);
    }
    if (/\bfetch\s*\(/.test(clean) || /\bXMLHttpRequest\b/.test(clean)) {
      const base = file.split(sep).pop();
      const directive = /^\s*\/\*\s*offline-audit:\s*optional-network\s*[—:-]\s*([^\n]+?)\s*\*\//.exec(readText(file));
      const reason = directive ? directive[1].replace(/\*\//g, '').trim() : '';
      if (/-optional\.js$/i.test(base) && reason.length >= 12) {
        note(file, `optional network helper (declared on line 1): ${reason}`);
      } else {
        warn(file, 'uses fetch/XMLHttpRequest — confirm it is optional and the app stays fully usable offline');
      }
    }
    checkServiceWorkerRegistration(clean, file);
  }
}

/* ---------- hub catalog: data/apps.js ---------- */
function auditHubCatalog() {
  const dataFile = join(ROOT, 'data', 'apps.js');
  if (!isFile(dataFile)) {
    warn(dataFile, 'data/apps.js not found — hub catalog check skipped');
    return;
  }
  let data;
  try {
    const sandbox = { window: {} };
    vm.runInNewContext(readText(dataFile), sandbox, { timeout: 3000, filename: dataFile });
    data = sandbox.window && sandbox.window.HUB_DATA;
  } catch (err) {
    fail(dataFile, `data/apps.js could not be evaluated: ${err.message}`);
    return;
  }
  if (!data || typeof data !== 'object') { fail(dataFile, 'data/apps.js did not define window.HUB_DATA'); return; }
  if (!Array.isArray(data.apps) || data.apps.length === 0) { fail(dataFile, 'HUB_DATA.apps must be a non-empty array'); return; }

  const categoryIds = new Set((Array.isArray(data.categories) ? data.categories : []).map((c) => c && c.id).filter(Boolean));
  const baseHref = typeof data.baseHref === 'string' ? data.baseHref : './apps/';
  const entry = typeof data.entry === 'string' ? data.entry : 'index.html';
  if (!baseHref.endsWith('/')) warn(dataFile, `HUB_DATA.baseHref should end with "/": ${baseHref}`);
  if (isExternalUrl(baseHref) || isRootAbsolute(baseHref)) fail(dataFile, `HUB_DATA.baseHref must be relative: ${baseHref}`);

  const seen = new Set();
  const cataloguedSlugs = new Set();
  data.apps.forEach((app, idx) => {
    if (!app || typeof app !== 'object') { fail(dataFile, `apps[${idx}] must be an object`); return; }
    const slug = app.slug;
    const label = slug || `apps[${idx}]`;
    if (typeof slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      fail(dataFile, `apps[${idx}] has an invalid slug: ${JSON.stringify(slug)}`);
      return;
    }
    if (seen.has(slug)) fail(dataFile, `duplicate slug in catalog: ${slug}`);
    seen.add(slug);
    cataloguedSlugs.add(slug);
    for (const key of ['title', 'desc', 'category']) {
      if (typeof app[key] !== 'string' || app[key].trim() === '') fail(dataFile, `catalog entry "${slug}" is missing "${key}"`);
    }
    if (app.category && categoryIds.size > 0 && !categoryIds.has(app.category)) {
      fail(dataFile, `catalog entry "${slug}" uses unknown category "${app.category}"`);
    }
    let href = app.href;
    if (href === undefined) {
      if (isExternalUrl(baseHref) || isRootAbsolute(baseHref)) return;
      href = `${baseHref}${slug}/${entry}`;
    }
    if (isExternalUrl(href)) { warn(dataFile, `catalog entry "${slug}" links to an external URL: ${href}`); return; }
    if (isRootAbsolute(href)) { fail(dataFile, `catalog entry "${slug}" has a root-absolute href: ${href}`); return; }
    const target = join(ROOT, safeDecode(stripQueryHash(href)));
    if (!isFile(target)) {
      if (app.soon === true) warn(dataFile, `catalog entry "${slug}" is marked soon: true and its app folder is not in the repo yet (${href})`);
      else fail(dataFile, `catalog entry "${label}" points to a missing app: ${href}`);
    } else if (app.soon === true) {
      warn(dataFile, `catalog entry "${slug}" has soon: true but apps/${slug}/ already exists — remove the flag after merging`);
    }
  });

  // App folders that exist but are missing from the catalog.
  const appsDir = join(ROOT, 'apps');
  for (const slug of listDirs(appsDir)) {
    if (!cataloguedSlugs.has(slug) && isFile(join(appsDir, slug, 'index.html'))) {
      warn(dataFile, `apps/${slug}/ exists but is not listed in data/apps.js (and will not appear on the hub)`);
    }
  }
  note(dataFile, `hub catalog: ${data.apps.length} apps · ${categoryIds.size} categories`);
}

/* ---------- optional Cloudflare Worker template (server-side) ---------- */
function auditWorkerTemplate() {
  const dir = WORKER_DIRS.map((d) => join(ROOT, d)).find((d) => isDir(d));
  if (!dir) return;
  const area = `${relPath(dir)}`;
  const unit = startUnit(area, 'worker', 0);
  const files = listFilesRecursive(dir);
  unit.files = files.length;
  if (!isFile(join(dir, 'wrangler.toml'))) warn(join(dir, 'wrangler.toml'), 'wrangler.toml not found in the Worker template');
  for (const file of files) {
    if (/\.(?:js|mjs)$/i.test(file)) {
      const syntax = checkJsSyntax(file);
      if (!syntax.ok) fail(file, `JavaScript syntax error: ${syntax.message}`);
    } else if (file.endsWith('.json')) {
      try { JSON.parse(readText(file)); }
      catch (err) { fail(file, `invalid JSON: ${err.message}`); }
    }
  }
  note(dir, 'server-side template — offline-app rules intentionally not applied');
}

/* ---------- one app / the hub ---------- */
function auditApp(slug) {
  const unitDir = join(ROOT, 'apps', slug);
  const unit = startUnit(`apps/${slug}`, 'app', 0);
  const files = listFilesRecursive(unitDir);
  unit.files = files.length;

  // Each of these reports its own "missing" error when the file is absent.
  auditManifest(unitDir);
  auditHtml(unitDir);
  auditServiceWorker(unitDir);
  auditAppJs(unitDir);

  // Stylesheets referenced by the app (all local .css files inside the app folder).
  for (const file of files) {
    if (/\.css$/i.test(file)) auditCssText(readText(file), file, dirname(file));
  }
  // Every app should bundle its own offline font (Vazirmatn).
  if (!files.some((f) => /Vazirmatn-Regular\.ttf$/i.test(f))) {
    warn(join(unitDir, 'fonts'), 'no bundled Vazirmatn-Regular.ttf font found — the app may fall back to system fonts');
  }
}

function auditHub() {
  const unit = startUnit('.', 'hub', 0);
  const rootFiles = readdirSync(ROOT).map((n) => join(ROOT, n)).filter((p) => isFile(p));
  unit.files = rootFiles.length;

  if (!existsSync(join(ROOT, '.nojekyll'))) warn(join(ROOT, '.nojekyll'), '.nojekyll is missing — GitHub Pages may run Jekyll and skip some files');
  // auditManifest / auditHtml / auditServiceWorker each report their own "missing" error.
  auditManifest(ROOT);
  auditHtml(ROOT);
  auditServiceWorker(ROOT);

  // Root stylesheets and browser scripts (top level only; apps/ and worker are handled separately).
  for (const file of rootFiles) {
    if (/\.css$/i.test(file)) auditCssText(readText(file), file, ROOT);
  }
  for (const file of rootFiles) {
    if (!/\.(?:js|mjs)$/i.test(file)) continue;
    if (file === join(ROOT, 'sw.js')) continue;
    const syntax = checkJsSyntax(file);
    if (!syntax.ok) fail(file, `JavaScript syntax error: ${syntax.message}`);
  }
  const dataDir = join(ROOT, 'data');
  if (isDir(dataDir)) {
    for (const file of listFilesRecursive(dataDir)) {
      if (!/\.(?:js|mjs)$/i.test(file)) continue;
      const syntax = checkJsSyntax(file);
      if (!syntax.ok) fail(file, `JavaScript syntax error: ${syntax.message}`);
      else if (!/\.mjs$/i.test(file)) {
        const clean = stripJsComments(readText(file));
        for (const m of clean.matchAll(/\.\s*src\s*=\s*(['"`])((?:https?:)?\/\/[^'"`]+)\1/g)) {
          fail(file, `script sets .src to an external URL: ${m[2]}`);
        }
      }
    }
  }
  auditHubCatalog();
}

/* ==========================================================================
   Run
   ========================================================================== */
startUnit('', 'run', 0); // placeholder so findings before any unit have a home
units.pop();

if (!isDir(ROOT)) {
  console.error(`offline-audit: root directory not found: ${ROOT}`);
  process.exit(2);
}

const appsRoot = join(ROOT, 'apps');
const appSlugs = isDir(appsRoot) ? listDirs(appsRoot).filter((slug) => isFile(join(appsRoot, slug, 'index.html')) || isFile(join(appsRoot, slug, 'manifest.json'))) : [];

auditHub();
for (const slug of appSlugs) auditApp(slug);
auditWorkerTemplate();

/* ---------- report ---------- */
const allErrors = units.reduce((n, u) => n + u.errors.length, 0);
const allWarnings = units.reduce((n, u) => n + u.warnings.length, 0);
const allNotes = units.reduce((n, u) => n + u.notes.length, 0);

if (OPTIONS.json) {
  console.log(JSON.stringify({
    root: ROOT,
    node: process.version,
    apps: appSlugs.length,
    errors: allErrors,
    warnings: allWarnings,
    ok: allErrors === 0,
    units: units.map((u) => ({
      area: u.area, kind: u.kind, files: u.files,
      errors: u.errors, warnings: u.warnings, notes: u.notes
    }))
  }, null, 2));
  process.exit(allErrors === 0 ? 0 : 1);
}

const c = {
  reset: USE_COLOR ? '\x1b[0m' : '',
  bold: USE_COLOR ? '\x1b[1m' : '',
  dim: USE_COLOR ? '\x1b[2m' : '',
  red: USE_COLOR ? '\x1b[31m' : '',
  green: USE_COLOR ? '\x1b[32m' : '',
  yellow: USE_COLOR ? '\x1b[33m' : '',
  cyan: USE_COLOR ? '\x1b[36m' : ''
};

console.log(`${c.bold}mehdi-apps · offline audit${c.reset} ${c.dim}(Node ${process.version}, zero dependencies)${c.reset}`);
console.log(`${c.dim}root: ${ROOT}${c.reset}\n`);

const padWidth = Math.max(...units.map((u) => u.area.length), 10);
for (const u of units) {
  const hasErr = u.errors.length > 0;
  const hasWarn = u.warnings.length > 0;
  if (OPTIONS.quiet && !hasErr && !hasWarn) continue;
  const status = hasErr ? `${c.red}✗${c.reset}` : (hasWarn ? `${c.yellow}!${c.reset}` : `${c.green}✓${c.reset}`);
  const counts = [];
  if (hasErr) counts.push(`${c.red}${u.errors.length} error${u.errors.length === 1 ? '' : 's'}${c.reset}`);
  if (hasWarn) counts.push(`${c.yellow}${u.warnings.length} warning${u.warnings.length === 1 ? '' : 's'}${c.reset}`);
  const label = u.kind === 'hub' ? `${u.area} ${c.dim}(hub)${c.reset}` : u.area;
  const pad = ' '.repeat(Math.max(0, padWidth - u.area.length));
  console.log(`${status} ${label}${pad}  ${c.dim}${u.kind === 'worker' ? u.files + ' files' : u.files + ' files'}${c.reset}${counts.length ? '  ' + counts.join(' · ') : ''}`);
  for (const e of u.errors) console.log(`    ${c.red}✗ ${e.file}${c.reset}: ${e.message}`);
  for (const w of u.warnings) console.log(`    ${c.yellow}⚠ ${w.file}${c.reset}: ${w.message}`);
}

if (allNotes > 0 && !OPTIONS.quiet) {
  const notes = units.flatMap((u) => u.notes);
  if (notes.length > 0) {
    console.log(`\n${c.dim}Notes${c.reset}`);
    for (const n of notes) console.log(`  · ${n.file}: ${n.message}`);
  }
}

console.log(`\n${c.bold}Summary${c.reset}: ${units.length} units audited · ${appSlugs.length} apps · ` +
  `${allErrors === 0 ? c.green : c.red}${allErrors} error${allErrors === 1 ? '' : 's'}${c.reset} · ` +
  `${allWarnings === 0 ? c.green : c.yellow}${allWarnings} warning${allWarnings === 1 ? '' : 's'}${c.reset}`);
if (allErrors > 0) {
  console.log(`${c.red}${c.bold}FAIL${c.reset} — fix the errors above; warnings do not fail the build.`);
} else {
  console.log(`${c.green}${c.bold}PASS${c.reset} — every offline app is self-contained and sub-path safe.`);
}
process.exit(allErrors === 0 ? 0 : 1);

#!/usr/bin/env node
/**
 * sync.test.mjs — تست Node برای mehdi-sync.js
 *   • منطق خالص تصمیم تعارض (decideSync)
 *   • کلاینت WebDAV با سرور ساختگی حافظه‌ای (ETag / If-Match / If-None-Match / 412)
 *   • خروجی/ورودی فایل دستی
 * بدون هیچ اتصال شبکه‌ای واقعی، بدون وابستگی npm.
 *
 * اجرا: node tests/sync.test.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MOD_PATH = path.resolve(__dirname, '..', 'template', 'storage', 'mehdi-sync.js');

// بارگذاری UMD در یک sandbox (چون فایل .js داخل پکیج ESM است)
function loadSync() {
  const code = fs.readFileSync(MOD_PATH, 'utf8');
  const sandbox = { console, TextEncoder, TextDecoder, Buffer, URL, Date, JSON, Math, setTimeout, clearTimeout };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox, { filename: 'mehdi-sync.js' });
  return sandbox.MehdiSync;
}

const MehdiSync = loadSync();
const { decideSync, hashPayload, payloadEqual, buildUrl, sanitizePayload } = MehdiSync.core;

let passed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log('  ✅ ' + name); }
  catch (e) { console.error('  ❌ ' + name + '\n     ' + (e && e.stack || e)); process.exitCode = 1; }
}
async function testAsync(name, fn) {
  try { await fn(); passed++; console.log('  ✅ ' + name); }
  catch (e) { console.error('  ❌ ' + name + '\n     ' + (e && e.stack || e)); process.exitCode = 1; }
}

const iso = (s) => new Date(s).toISOString();
let clock = Date.parse('2027-01-01T10:00:00Z');
const tick = () => new Date(clock += 60000).toISOString();

function makeSnap(payload, updatedAt, rev = 1) {
  return { format: 'mehdi-sync/v1', version: '1.0.0', appId: 'ir.mehdiaskari.demo', slug: 'demo', deviceId: 'dev-a', rev, updatedAt, payload };
}

// ---------------------------------------------------------------------------
console.log('\n—— منطق خالص decideSync ——');

test('buildUrl مسیر نسبی و آدرس مستقیم را درست می‌سازد', () => {
  assert.equal(buildUrl('https://cloud.example.com/remote.php/dav/files/USER/', 'mehdi-apps/expense-ledger-fa/snapshot.json'),
    'https://cloud.example.com/remote.php/dav/files/USER/mehdi-apps/expense-ledger-fa/snapshot.json');
  assert.equal(buildUrl('https://example.com/dav/snapshot.json', 'ignored.json'), 'https://example.com/dav/snapshot.json');
  assert.equal(buildUrl('https://example.com/dav/{path}', 'a b/c.json'), 'https://example.com/dav/a%20b/c.json');
  assert.throws(() => buildUrl('ftp://x', 'a'));
});

test('sanitizePayload فیلدهای فرّار و sync:* را حذف می‌کند', () => {
  const p = sanitizePayload({ format: 'mehdi-store/v1', exportedAt: 'x', kv: { a: 1, 'sync:state': { x: 1 } }, collections: {} });
  assert.equal(p.exportedAt, undefined);
  assert.deepEqual(Object.keys(p.kv), ['a']);
  assert.equal(hashPayload({ exportedAt: 't1', kv: { a: 1 }, format: 'mehdi-store/v1' }),
    hashPayload({ exportedAt: 't2', kv: { a: 1 }, format: 'mehdi-store/v1' }));
});

test('راه دور نیست → push با If-None-Match', () => {
  const d = decideSync({ local: makeSnap({ a: 1 }, iso('2027-01-01T10:00:00Z')), remote: null, remoteEtag: null, state: {} });
  assert.equal(d.action, 'push'); assert.equal(d.ifNoneMatch, true);
});

test('محتوای یکسان (با exportedAt متفاوت) → noop', () => {
  const p1 = { format: 'mehdi-store/v1', exportedAt: 't1', kv: { a: 1 } };
  const p2 = { format: 'mehdi-store/v1', exportedAt: 't2', kv: { a: 1 } };
  const d = decideSync({
    local: makeSnap(p1, iso('2027-01-01T10:00:00Z')), remote: makeSnap(p2, iso('2027-01-01T11:00:00Z')),
    remoteEtag: '"e1"', state: { baseEtag: '"e1"', lastPayloadHash: hashPayload(p1), localRev: 1 }
  });
  assert.equal(d.action, 'noop'); assert.equal(d.reason, 'payload-identical'); assert.equal(d.adoptRemote, true);
  assert.equal(payloadEqual(p1, p2), true);
});

test('فقط راه دور تغییر کرده → pull', () => {
  const oldP = { kv: { a: 1 } }, newP = { kv: { a: 2 } };
  const state = { baseEtag: '"e1"', baseUpdatedAt: iso('2027-01-01T10:00:00Z'), lastPayloadHash: hashPayload(oldP), localRev: 1 };
  const d = decideSync({
    local: makeSnap(oldP, iso('2027-01-01T10:00:00Z')),
    remote: makeSnap(newP, iso('2027-01-01T11:00:00Z')),
    remoteEtag: '"e2"', state, policy: 'manual'
  });
  assert.equal(d.action, 'pull'); assert.equal(d.reason, 'remote-changed');
});

test('فقط محلی تغییر کرده → push با If-Match برابر ETag فعلی', () => {
  const oldP = { kv: { a: 1 } }, newP = { kv: { a: 9 } };
  const state = { baseEtag: '"e1"', baseUpdatedAt: iso('2027-01-01T10:00:00Z'), lastPayloadHash: hashPayload(oldP), localRev: 1 };
  const d = decideSync({
    local: makeSnap(newP, iso('2027-01-01T10:05:00Z'), 2),
    remote: makeSnap(oldP, iso('2027-01-01T10:00:00Z')),
    remoteEtag: '"e1"', state, policy: 'manual'
  });
  assert.equal(d.action, 'push'); assert.equal(d.reason, 'local-changed'); assert.equal(d.ifMatch, '"e1"');
});

test('هر دو تغییر کرده‌اند (policy=manual) → conflict با تشخیص جدیدتر', () => {
  const baseP = { kv: { a: 1 } }, localP = { kv: { a: 2 } }, remoteP = { kv: { a: 3 } };
  const state = { baseEtag: '"e1"', baseUpdatedAt: iso('2027-01-01T10:00:00Z'), lastPayloadHash: hashPayload(baseP), localRev: 1 };
  const d = decideSync({
    local: makeSnap(localP, iso('2027-01-01T10:30:00Z'), 2),
    remote: makeSnap(remoteP, iso('2027-01-01T11:00:00Z')),
    remoteEtag: '"e2"', state, policy: 'manual'
  });
  assert.equal(d.action, 'conflict'); assert.equal(d.conflict, true);
  assert.equal(d.reason, 'both-changed'); assert.equal(d.remoteNewer, true); assert.equal(d.localNewer, false);
});

test('هر دو تغییر کرده‌اند (newer-wins / local-wins / remote-wins)', () => {
  const baseP = { kv: { a: 1 } }, localP = { kv: { a: 2 } }, remoteP = { kv: { a: 3 } };
  const state = { baseEtag: '"e1"', baseUpdatedAt: iso('2027-01-01T10:00:00Z'), lastPayloadHash: hashPayload(baseP), localRev: 1 };
  const base = {
    local: makeSnap(localP, iso('2027-01-01T12:00:00Z'), 2),
    remote: makeSnap(remoteP, iso('2027-01-01T11:00:00Z')),
    remoteEtag: '"e2"', state
  };
  assert.equal(decideSync({ ...base, policy: 'newer-wins' }).action, 'push'); // محلی جدیدتر
  assert.equal(decideSync({ ...base, policy: 'remote-wins' }).action, 'pull');
  assert.equal(decideSync({ ...base, policy: 'local-wins' }).action, 'push');
  const remoteNewer = { ...base, remote: makeSnap(remoteP, iso('2027-01-01T13:00:00Z')) };
  assert.equal(decideSync({ ...remoteNewer, policy: 'newer-wins' }).action, 'pull');
});

test('بدون base و با هر دو نسخهٔ متفاوت: manual → conflict، newer-wins بر اساس زمان', () => {
  const local = makeSnap({ kv: { a: 1 } }, iso('2027-01-01T10:00:00Z'));
  const remote = makeSnap({ kv: { a: 2 } }, iso('2027-01-01T11:00:00Z'));
  const d = decideSync({ local, remote, remoteEtag: '"r1"', state: {}, policy: 'manual' });
  assert.equal(d.action, 'conflict'); assert.equal(d.reason, 'no-base');
  assert.equal(decideSync({ local, remote, remoteEtag: '"r1"', state: {}, policy: 'newer-wins' }).action, 'pull');
  assert.equal(decideSync({ local, remote, remoteEtag: '"r1"', state: {}, policy: 'newer-wins' }).remoteNewer, true);
  assert.equal(decideSync({ local: remote, remote: local, remoteEtag: '"r1"', state: {}, policy: 'newer-wins' }).action, 'push');
});

// ---------------------------------------------------------------------------
// سرور WebDAV ساختگی
// ---------------------------------------------------------------------------
function makeWebDavMock() {
  const files = new Map();
  let seq = 0;
  const calls = [];
  let raceOnce = false; // اگر true، یک‌بار قبل از PUT فایل راه دور را عوض می‌کند → 412
  async function fetchImpl(url, opts = {}) {
    const method = (opts.method || 'GET').toUpperCase();
    const headers = opts.headers || {};
    calls.push({ method, url, headers: { ...headers }, body: opts.body });
    if (opts.body && String(opts.body).includes('sync:state')) {
      // نباید state داخلی همگام‌سازی در payload ارسالی برود
      throw new Error('sync:state leaked into payload');
    }
    await new Promise((r) => setTimeout(r, 1));
    if (method === 'GET') {
      const f = files.get(url);
      if (!f) return makeRes(404, null, {});
      return makeRes(200, f.body, { ETag: f.etag });
    }
    if (method === 'PUT') {
      if (raceOnce) {
        raceOnce = false;
        const f = files.get(url);
        if (f) files.set(url, { body: f.body, etag: `"e${++seq}"`, updatedAt: f.updatedAt });
      }
      const existing = files.get(url);
      const ifNone = headers['If-None-Match'];
      const ifMatch = headers['If-Match'];
      if (ifNone === '*' && existing) return makeRes(412, null, {});
      if (ifMatch && existing && ifMatch !== existing.etag) return makeRes(412, null, {});
      if (ifMatch && !existing) return makeRes(412, null, {});
      const etag = `"e${++seq}"`;
      files.set(url, { body: opts.body, etag, updatedAt: Date.now() });
      return makeRes(201, '', { ETag: etag });
    }
    return makeRes(405, '', {});
  }
  function makeRes(status, body, hdrs) {
    return {
      status, ok: status >= 200 && status < 300,
      headers: { get: (k) => { const key = Object.keys(hdrs).find((h) => h.toLowerCase() === k.toLowerCase()); return key ? hdrs[key] : null; } },
      text: async () => body || ''
    };
  }
  return { files, calls, fetchImpl, setRace: (v) => { raceOnce = v; } };
}

// انبار ساختگی با همان قرارداد MehdiStore
function makeFakeStore(initialKv = {}) {
  const state = { kv: { ...initialKv }, collections: { transactions: [{ id: 't1', title: 'نان', amount: 45000 }] } };
  return {
    state,
    async get(k, fb) { return k in state.kv ? state.kv[k] : fb; },
    async set(k, v) { state.kv[k] = v; return v; },
    async exportSnapshot() {
      return { format: 'mehdi-store/v1', version: '1.0.0', namespace: 'mehdi-app:demo', exportedAt: new Date().toISOString(), kv: JSON.parse(JSON.stringify(state.kv)), collections: JSON.parse(JSON.stringify(state.collections)) };
    },
    async importSnapshot(snap, opts) {
      state.kv = JSON.parse(JSON.stringify(snap.kv || {}));
      state.collections = JSON.parse(JSON.stringify(snap.collections || {}));
      return { kv: Object.keys(state.kv).length };
    }
  };
}

console.log('\n—— کلاینت WebDAV با سرور ساختگی ——');

await testAsync('پیش‌فرض خاموش است و هیچ درخواستی نمی‌فرستد', async () => {
  const dav = makeWebDavMock();
  const store = makeFakeStore({ ui: 'dark' });
  const client = MehdiSync.createClient({ store, fetchImpl: dav.fetchImpl, endpoint: 'https://dav.example.com/files/', username: 'u', password: 'p', remotePath: 'mehdi-apps/demo/snapshot.json' });
  const res = await client.sync();
  assert.equal(res.status, 'disabled');
  assert.equal(dav.calls.length, 0);
  assert.equal(client.getStatus().enabled, false);
});

await testAsync('اولین همگام‌سازی → push با If-None-Match: * و Basic Auth', async () => {
  const dav = makeWebDavMock();
  const store = makeFakeStore({ ui: 'dark', budget: '12000000' });
  const client = MehdiSync.createClient({ store, fetchImpl: dav.fetchImpl, endpoint: 'https://dav.example.com/files/', username: 'کاربر', password: 'app-pass', remotePath: 'mehdi-apps/demo/snapshot.json', now: tick });
  client.configure({ enabled: true });
  const res = await client.sync();
  assert.equal(res.status, 'pushed');
  const url = 'https://dav.example.com/files/mehdi-apps/demo/snapshot.json';
  const put = dav.calls.find((c) => c.method === 'PUT');
  assert.ok(put, 'PUT صدا زده شد');
  assert.equal(put.headers['If-None-Match'], '*');
  assert.ok(put.headers['Authorization'].startsWith('Basic '));
  assert.equal(Buffer.from(put.headers['Authorization'].slice(6), 'base64').toString('utf8'), 'کاربر:app-pass');
  assert.doesNotMatch(put.body, /sync:state/);
  const snap = JSON.parse(dav.files.get(url).body);
  assert.equal(snap.format, 'mehdi-sync/v1');
  assert.equal(snap.payload.kv.ui, 'dark');
  assert.equal(snap.payload.exportedAt, undefined);
  assert.equal(store.state.kv['sync:state'].baseEtag, dav.files.get(url).etag);
});

await testAsync('همگام‌سازی دوم بدون تغییر → noop (بدون PUT)', async () => {
  const dav = makeWebDavMock();
  const store = makeFakeStore({ ui: 'dark' });
  const client = MehdiSync.createClient({ store, fetchImpl: dav.fetchImpl, endpoint: 'https://dav.example.com/files/', username: 'u', password: 'p', remotePath: 'mehdi-apps/demo/snapshot.json', now: tick });
  client.configure({ enabled: true });
  assert.equal((await client.sync()).status, 'pushed');
  const putsBefore = dav.calls.filter((c) => c.method === 'PUT').length;
  const res2 = await client.sync();
  assert.equal(res2.status, 'noop');
  assert.equal(dav.calls.filter((c) => c.method === 'PUT').length, putsBefore);
});

await testAsync('تغییر فقط در راه دور → pulled و دادهٔ محلی جایگزین می‌شود', async () => {
  const dav = makeWebDavMock();
  const store = makeFakeStore({ ui: 'dark' });
  const client = MehdiSync.createClient({ store, fetchImpl: dav.fetchImpl, endpoint: 'https://dav.example.com/files/', username: 'u', password: 'p', remotePath: 'mehdi-apps/demo/snapshot.json', now: tick });
  client.configure({ enabled: true });
  await client.sync();
  const url = 'https://dav.example.com/files/mehdi-apps/demo/snapshot.json';
  // دستگاه دیگر نسخهٔ جدید را می‌نویسد
  const remoteSnap = makeSnap({ format: 'mehdi-store/v1', kv: { ui: 'light', note: 'from-other-device' }, collections: {} }, tick(), 2);
  dav.files.set(url, { body: JSON.stringify(remoteSnap), etag: '"ext-99"', updatedAt: Date.now() });
  const res = await client.sync();
  assert.equal(res.status, 'pulled');
  assert.equal(store.state.kv.ui, 'light');
  assert.equal(store.state.kv.note, 'from-other-device');
  assert.equal(store.state.kv['sync:state'].baseEtag, '"ext-99"');
  assert.equal(dav.calls.filter((c) => c.method === 'PUT').length, 1); // فقط push اول
});

await testAsync('تغییر فقط محلی بعد از pull → push با If-Match ETag جاری', async () => {
  const dav = makeWebDavMock();
  const store = makeFakeStore({ ui: 'dark' });
  const client = MehdiSync.createClient({ store, fetchImpl: dav.fetchImpl, endpoint: 'https://dav.example.com/files/', username: 'u', password: 'p', remotePath: 'mehdi-apps/demo/snapshot.json', now: tick });
  client.configure({ enabled: true });
  await client.sync();
  const url = 'https://dav.example.com/files/mehdi-apps/demo/snapshot.json';
  const etagBefore = dav.files.get(url).etag;
  store.state.kv.budget = '999';
  const res = await client.sync();
  assert.equal(res.status, 'pushed');
  const lastPut = dav.calls.filter((c) => c.method === 'PUT').pop();
  assert.equal(lastPut.headers['If-Match'], etagBefore);
  const sent = JSON.parse(lastPut.body);
  assert.equal(sent.payload.kv.budget, '999');
  assert.equal(sent.rev, 2);
  assert.notEqual(dav.files.get(url).etag, etagBefore);
});

await testAsync('تعارض واقعی: هر دو تغییر → conflict، سپس resolveConflict("keep-local")', async () => {
  const dav = makeWebDavMock();
  const store = makeFakeStore({ ui: 'dark' });
  const client = MehdiSync.createClient({ store, fetchImpl: dav.fetchImpl, endpoint: 'https://dav.example.com/files/', username: 'u', password: 'p', remotePath: 'mehdi-apps/demo/snapshot.json', now: tick });
  client.configure({ enabled: true });
  await client.sync();
  const url = 'https://dav.example.com/files/mehdi-apps/demo/snapshot.json';
  // محلی
  store.state.kv.localEdit = 'yes';
  // راه دور (دستگاه دیگر)
  const remoteSnap = makeSnap({ format: 'mehdi-store/v1', kv: { ui: 'light', remoteEdit: 'yes' }, collections: {} }, new Date(clock + 3600000).toISOString(), 2);
  dav.files.set(url, { body: JSON.stringify(remoteSnap), etag: '"ext-100"', updatedAt: Date.now() });
  const res = await client.sync();
  assert.equal(res.status, 'conflict');
  assert.equal(res.localUpdatedAt !== undefined, true);
  assert.equal(dav.files.get(url).etag, '"ext-100"'); // بدون بازنویسی کورکورانه
  // کاربر «نسخهٔ این دستگاه» را انتخاب می‌کند
  const resolved = await client.resolveConflict('keep-local');
  assert.equal(resolved.status, 'pushed');
  const sent = JSON.parse(dav.files.get(url).body);
  assert.equal(sent.payload.kv.localEdit, 'yes');
  assert.equal(sent.payload.kv.remoteEdit, undefined);
});

await testAsync('resolveConflict("keep-remote") نسخهٔ سرور را جای محلی می‌گذارد', async () => {
  const dav = makeWebDavMock();
  const store = makeFakeStore({ ui: 'dark' });
  const client = MehdiSync.createClient({ store, fetchImpl: dav.fetchImpl, endpoint: 'https://dav.example.com/files/', username: 'u', password: 'p', remotePath: 'mehdi-apps/demo/snapshot.json', now: tick });
  client.configure({ enabled: true });
  await client.sync();
  const url = 'https://dav.example.com/files/mehdi-apps/demo/snapshot.json';
  store.state.kv.localEdit = 'yes';
  const remoteSnap = makeSnap({ format: 'mehdi-store/v1', kv: { ui: 'light', remoteEdit: 'yes' }, collections: {} }, new Date(clock + 3600000).toISOString(), 2);
  dav.files.set(url, { body: JSON.stringify(remoteSnap), etag: '"ext-100"', updatedAt: Date.now() });
  assert.equal((await client.sync()).status, 'conflict');
  const resolved = await client.resolveConflict('keep-remote');
  assert.equal(resolved.status, 'pulled');
  assert.equal(store.state.kv.remoteEdit, 'yes');
  assert.equal(store.state.kv.localEdit, undefined);
});

await testAsync('سیاست newer-wins بدون مداخلهٔ دستی حل می‌کند', async () => {
  const dav = makeWebDavMock();
  const store = makeFakeStore({ ui: 'dark' });
  let t = Date.parse('2027-01-01T10:00:00Z');
  const client = MehdiSync.createClient({ store, fetchImpl: dav.fetchImpl, endpoint: 'https://dav.example.com/files/', username: 'u', password: 'p', remotePath: 'mehdi-apps/demo/snapshot.json', policy: 'newer-wins', now: () => new Date(t += 60000).toISOString() });
  client.configure({ enabled: true });
  await client.sync();
  const url = 'https://dav.example.com/files/mehdi-apps/demo/snapshot.json';
  store.state.kv.localEdit = 'yes'; // محلی الان (ساعت کلاینت جلوتر)
  const remoteSnap = makeSnap({ format: 'mehdi-store/v1', kv: { ui: 'light', remoteEdit: 'yes' }, collections: {} }, '2027-01-01T09:30:00Z', 2);
  dav.files.set(url, { body: JSON.stringify(remoteSnap), etag: '"ext-200"', updatedAt: Date.now() });
  const res = await client.sync();
  assert.equal(res.status, 'pushed'); // چون updatedAt محلی (ساعت همین دستگاه) تازه‌تر است
  assert.equal(JSON.parse(dav.files.get(url).body).payload.kv.localEdit, 'yes');
});

await testAsync('پاسخ 412 (تغییر هم‌زمان سرور بین GET و PUT) → conflict با دلیل precondition-failed', async () => {
  const dav = makeWebDavMock();
  const store = makeFakeStore({ ui: 'dark' });
  const client = MehdiSync.createClient({ store, fetchImpl: dav.fetchImpl, endpoint: 'https://dav.example.com/files/', username: 'u', password: 'p', remotePath: 'mehdi-apps/demo/snapshot.json', now: tick });
  client.configure({ enabled: true });
  await client.sync();
  store.state.kv.another = '1';
  dav.setRace(true); // قبل از PUT، ETag سرور عوض می‌شود
  const res = await client.sync();
  assert.equal(res.status, 'conflict');
  assert.equal(res.reason, 'precondition-failed');
});

await testAsync('خطای احراز هویت 401 → status=error بدون throw', async () => {
  const dav = makeWebDavMock();
  const origFetch = dav.fetchImpl;
  const store = makeFakeStore({ ui: 'dark' });
  const client = MehdiSync.createClient({
    store, fetchImpl: async (url, opts) => makeRes(401, '', {}),
    endpoint: 'https://dav.example.com/files/', username: 'u', password: 'wrong', remotePath: 'mehdi-apps/demo/snapshot.json', now: tick
  });
  client.configure({ enabled: true });
  const res = await client.sync();
  assert.equal(res.status, 'error');
  assert.match(res.error, /401|احراز هویت/);
  function makeRes(status, body, hdrs) { return { status, ok: false, headers: { get: () => null }, text: async () => '' }; }
});

await testAsync('فایل دستی: exportSnapshotText → importSnapshotText (تعارض و force)', async () => {
  const store = makeFakeStore({ ui: 'dark', budget: '500' });
  const client = MehdiSync.createClient({ store, now: tick });
  const text = await client.exportSnapshotText();
  const snap = JSON.parse(text);
  assert.equal(snap.format, 'mehdi-sync/v1');
  assert.equal(snap.payload.kv.budget, '500');
  assert.equal(snap.payload.kv['sync:state'], undefined);

  // بدون تغییر محلی → noop
  assert.equal((await client.importSnapshotText(text)).status, 'noop');

  // محلی تغییر کند → بدون force تعارض
  store.state.kv.budget = '800';
  const conflict = await client.importSnapshotText(text, { force: false });
  assert.equal(conflict.status, 'conflict');

  // با force اعمال شود
  const forced = await client.importSnapshotText(text, { force: true });
  assert.equal(forced.status, 'imported');
  assert.equal(store.state.kv.budget, '500');

  // JSON خراب
  assert.equal((await client.importSnapshotText('{nope')).status, 'error');
});

await testAsync('وضعیت sync در payload ارسالی به سرور درز نمی‌کند', async () => {
  const dav = makeWebDavMock();
  const store = makeFakeStore({ ui: 'dark' });
  const client = MehdiSync.createClient({ store, fetchImpl: dav.fetchImpl, endpoint: 'https://dav.example.com/files/', username: 'u', password: 'p', remotePath: 'mehdi-apps/demo/snapshot.json', now: tick });
  client.configure({ enabled: true });
  await client.sync();
  assert.ok(store.state.kv['sync:state'], 'state در store هست');
  const sent = JSON.parse(dav.files.values().next().value.body);
  assert.equal(sent.payload.kv['sync:state'], undefined);
});

console.log(`\n${process.exitCode ? '❌' : '✅'} ${passed} تست sync ${process.exitCode ? 'با خطا' : 'موفق'}.`);

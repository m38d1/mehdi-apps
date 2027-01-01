#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
store.playwright.py — تست Playwright Chromium برای template/storage/mehdi-store.js
 --------------------------------------------------------------------------
 • مهاجرت خودکار و یک‌بارهٔ localStorage → IndexedDB (مقادیر خام، بدون بازنویسی، تکرارنشدن)
 • CRUD کالکشن و key/value
 • exportSnapshot/importSnapshot
 • fallback به localStorage و به حافظهٔ موقت
 • fallback امن از SQLite stub به IndexedDB
 • بررسی نبود خطای JS در صفحه

 اجرا: python3 tests/store.playwright.py
 (نیازمند: پکیج playwright پایتون + Chromium نصب‌شده)
"""
import json
import os
import sys
import threading
import functools
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)

try:
    from playwright.sync_api import sync_playwright
except Exception as e:  # pragma: no cover
    print("❌ playwright پایتون در دسترس نیست:", e)
    sys.exit(2)

class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass

def start_server():
    handler = functools.partial(QuietHandler, directory=ROOT)
    srv = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    port = srv.server_address[1]
    t = threading.Thread(target=srv.serve_forever, daemon=True)
    t.start()
    return srv, port

passed = 0
failed = 0

def check(name, cond, detail=""):
    global passed, failed
    if cond:
        passed += 1
        print(f"  ✅ {name}")
    else:
        failed += 1
        print(f"  ❌ {name} — {detail}")

def main():
    srv, port = start_server()
    base = f"http://127.0.0.1:{port}"
    page_errors = []
    console_errors = []

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={"width": 390, "height": 844}, locale="fa-IR")
        page = context.new_page()
        page.on("pageerror", lambda err: page_errors.append(str(err)))
        page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)

        page.goto(base + "/tests/store-test.html", wait_until="load")
        check("صفحه و اسکریپت mehdi-store بارگذاری شد", page.evaluate("typeof window.MehdiStore === 'object' && typeof MehdiStore.createStore === 'function'"))

        # localStorage اولیه (شبیه اپ قدیمی)
        page.evaluate("""() => {
            localStorage.clear();
            localStorage.setItem('ui:theme', 'dark');
            localStorage.setItem('expense_budget', JSON.stringify({ month: 10, amount: 5000000 }));
            localStorage.setItem('mehdi:internal', 'must-be-skipped');
        }""")

        # ---------- ۱) مهاجرت خودکار یک‌باره ----------
        res = page.evaluate("""async () => {
            const dbName = 'mehdi-store-pw-' + Date.now();
            window.__dbName = dbName;
            const store = MehdiStore.createStore({ namespace: 'mehdi-app:test', dbName, autoMigrateFromLocalStorage: true });
            window.__store = store;
            await store.init();
            const theme = await store.get('ui:theme');
            const budget = await store.get('expense_budget');
            const internal = await store.get('mehdi:internal');
            const mig = store.migration;
            return { driver: store.driver, theme, budget, internal, mig };
        }""")
        check("درایور اصلی IndexedDB است", res["driver"] == "indexeddb", res["driver"])
        check("کلید ui:theme از localStorage مهاجرت کرد (مقدار خام)", res["theme"] == "dark", repr(res["theme"]))
        check("مقدار JSON به همان شکل رشته‌ای مهاجرت کرد", json.loads(res["budget"])["amount"] == 5000000, res["budget"])
        check("کلید داخلی mehdi:* مهاجرت نشد", res["internal"] is None, repr(res["internal"]))
        check("پرچم مهاجرت: done و migrated=2", res["mig"] and res["mig"].get("done") is True and res["mig"].get("migrated") == 2 and res["mig"].get("skipped") == 0, str(res["mig"]))

        # ---------- ۲) اجرای دوباره: مهاجرت تکرار نمی‌شود و مقدار IDB بازنویسی نمی‌شود ----------
        res2 = page.evaluate("""async () => {
            localStorage.setItem('ui:theme', 'light');       // تغییر بعدی در localStorage نباید IDB را عوض کند
            localStorage.setItem('after:key', 'new-value');   // کلید تازه بعد از مهاجرت
            const store2 = MehdiStore.createStore({ namespace: 'mehdi-app:test', dbName: window.__dbName, autoMigrateFromLocalStorage: true });
            await store2.init();
            const theme = await store2.get('ui:theme');
            const after = await store2.get('after:key');
            const mig2 = store2.migration;
            await store2.init();
            return { theme, after, mig2, driver: store2.driver };
        }""")
        check("اجرای دوم: alreadyDone=true و migrated=0", res2["mig2"] and res2["mig2"].get("alreadyDone") is True and res2["mig2"].get("migrated") == 0, str(res2["mig2"]))
        check("مقدار IDB بازنویسی نشد (theme هنوز dark)", res2["theme"] == "dark", repr(res2["theme"]))
        check("کلید تازه بعد از مهاجرت وارد نشد", res2["after"] is None, repr(res2["after"]))

        # ---------- ۳) key/value و کالکشن ----------
        res3 = page.evaluate("""async () => {
            const s = window.__store;
            await s.set('panel_theme', 'system');
            await s.set('nested', { a: [1, 2, 3], b: 'متن' });
            await s.set('to-remove', 1);
            await s.remove('to-remove');
            const keys = (await s.keys()).sort();
            const nested = await s.get('nested');
            const hasRemoved = await s.has('to-remove');
            const tx = s.collection('transactions');
            await tx.put({ id: 't1', title: 'نان', amount: 45000 });
            await tx.put('t2', { title: 'کرایه', amount: 900000 });
            await tx.bulkPut([{ id: 't3', title: 'میوه', amount: 120000 }, { id: 't4', title: 'بنزین', amount: 300000 }]);
            const list = await tx.list();
            const one = await tx.get('t2');
            await tx.remove('t4');
            const countAfterRemove = await tx.count();
            let putWithoutIdRejected = false;
            try { await tx.put({ title: 'بدون شناسه' }); } catch (e) { putWithoutIdRejected = true; }
            return { keys, nested, hasRemoved, listLen: list.length, one, countAfterRemove, putWithoutIdRejected, driver: s.driver };
        }""")
        check("set/get/remove/has کار می‌کند", res3["hasRemoved"] is False and res3["nested"]["b"] == "متن" and "panel_theme" in res3["keys"] and "ui:theme" in res3["keys"], str(res3["keys"]))
        check("collection put/list/bulkPut درست است", res3["listLen"] == 4 and res3["one"] and res3["one"]["title"] == "کرایه", str(res3["listLen"]))
        check("collection remove/count درست است", res3["countAfterRemove"] == 3, str(res3["countAfterRemove"]))
        check("put بدون id رد می‌شود", res3["putWithoutIdRejected"] is True)

        # ---------- ۴) snapshot ----------
        res4 = page.evaluate("""async () => {
            const s = window.__store;
            const snap = await s.exportSnapshot();
            const okShape = snap.format === 'mehdi-store/v1' && snap.kv && snap.collections;
            const txItems = snap.collections.transactions ? snap.collections.transactions.length : 0;
            // اعمال روی یک store دیگر (شبیه دستگاه دوم)
            const s2 = MehdiStore.createStore({ namespace: 'mehdi-app:test2', dbName: window.__dbName + '-2', autoMigrateFromLocalStorage: false });
            await s2.init();
            const stats = await s2.importSnapshot(snap, { mode: 'replace' });
            const theme = await s2.get('ui:theme');
            const tx2 = await s2.collection('transactions').list();
            // import با قالب خراب خطا می‌دهد
            let badRejected = false;
            try { await s2.importSnapshot({ nope: true }); } catch (e) { badRejected = true; }
            return { okShape, txItems, stats, theme, txLen: tx2.length, badRejected };
        }""")
        check("exportSnapshot ساختار mehdi-store/v1 دارد", res4["okShape"] and res4["txItems"] == 3, str(res4["txItems"]))
        check("importSnapshot روی store دیگر داده را برمی‌گرداند", res4["theme"] == "dark" and res4["txLen"] == 3 and res4["stats"]["kv"] >= 3, str(res4))
        check("importSnapshot قالب نامعتبر را رد می‌کند", res4["badRejected"] is True)

        # ---------- ۵) fallback به localStorage ----------
        res5 = page.evaluate("""async () => {
            const s = MehdiStore.createStore({ namespace: 'fallback-ns', driver: 'localstorage' });
            await s.init();
            await s.set('k', { v: 1, text: 'سلام' });
            const got = await s.get('k');
            const tx = s.collection('notes');
            await tx.put({ id: 'n1', body: 'یادداشت' });
            const list = await tx.list();
            const rawKeys = Object.keys(localStorage).filter(k => k.includes('fallback-ns'));
            const removed = await s.remove('k');
            const afterRemove = await s.get('k', 'default');
            return { driver: s.driver, got, listLen: list.length, rawKeys, afterRemove };
        }""")
        check("fallback به localStorage کار می‌کند", res5["driver"] == "localstorage" and res5["got"]["text"] == "سلام" and res5["listLen"] == 1, str(res5))
        check("کلیدهای fallback با namespace در localStorage ذخیره می‌شوند", len(res5["rawKeys"]) >= 2, str(res5["rawKeys"]))
        check("حذف در fallback درست است", res5["afterRemove"] == "default")

        # ---------- ۶) fallback حافظه ----------
        res6 = page.evaluate("""async () => {
            const s = MehdiStore.createStore({ namespace: 'mem-ns', driver: 'indexeddb', indexedDB: null, fallbackToLocalStorage: false });
            await s.init();
            await s.set('a', 5);
            return { driver: s.driver, a: await s.get('a'), reason: s.fallbackReason };
        }""")
        check("بدون IndexedDB و localStorage → حافظهٔ موقت", res6["driver"] == "memory" and res6["a"] == 5, str(res6))

        # ---------- ۷) SQLite stub → fallback امن به IndexedDB ----------
        res7 = page.evaluate("""async () => {
            const adapter = MehdiStore.sqlite.createAdapter({ dbName: 'x' });
            const s = MehdiStore.createStore({ namespace: 'sqlite-ns', driver: 'sqlite', adapter, dbName: 'mehdi-store-sqlite-' + Date.now(), autoMigrateFromLocalStorage: false });
            await s.init();
            await s.set('q', 'ok');
            return { driver: s.driver, q: await s.get('q'), reason: s.fallbackReason, stub: adapter.stub, available: adapter.available };
        }""")
        check("SQLite stub است و fallback به IndexedDB می‌دهد", res7["stub"] is True and res7["driver"] == "indexeddb" and res7["q"] == "ok" and "sqlite" in (res7["reason"] or ""), str(res7))

        # ---------- ۸) خطاهای صفحه ----------
        check("هیچ خطای JS در صفحه رخ نداد", len(page_errors) == 0, str(page_errors))
        check("هیچ خطای کنسول رخ نداد", len(console_errors) == 0, str(console_errors))

        browser.close()
    srv.shutdown()

    print(f"\n{'✅' if failed == 0 else '❌'} {passed} تست store {'موفق' if failed == 0 else 'و ' + str(failed) + ' ناموفق'}.")
    sys.exit(0 if failed == 0 else 1)

if __name__ == "__main__":
    main()

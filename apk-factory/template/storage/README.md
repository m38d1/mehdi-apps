# ماژول‌های ذخیره‌سازی و همگام‌سازی (`template/storage/`)

این دو فایل بدون هیچ وابستگی خارجی نوشته شده‌اند و `prepare-app.mjs` هنگام ساخت هر APK آن‌ها را به پوشهٔ `www/__native/` کپی و در `index.html` تزریق می‌کند:

- `mehdi-store.js` → `window.MehdiStore`
- `mehdi-sync.js` → `window.MehdiSync`

> هر دو در APKهای پیش‌فرض **کاملاً آفلاین** کار می‌کنند. `mehdi-sync.js` به‌صورت پیش‌فرض خاموش است و تا وقتی کاربر خودش آدرس WebDAV شخصی‌اش را وارد نکند هیچ درخواست شبکه‌ای نمی‌زند. برای استفاده از همگام‌سازی WebDAV، اپ باید با مجوز اینترنت ساخته شود (`networkAccess: true` در `apps-config.json` یا `--with-internet`).

---

## ۱) `mehdi-store.js` — ذخیره‌سازی آفلاین پایدار

### چرا؟
در WebView اندروید، `localStorage` در معرض پاک‌شدن هنگام کمبود حافظه/پاک‌سازی داده است و برای داده‌های ساختاریافته مناسب نیست. `MehdiStore` روی **IndexedDB** (پایدارتر، تراکنشی و با ظرفیت بالا) یک API سادهٔ key/value + collection می‌دهد:

- **مهاجرت خودکار و یک‌باره از localStorage:** در اولین `init`، همهٔ کلیدهای موجود localStorage (به‌جز کلیدهای داخلی `mehdi:` / `mehdi-store:` / `mehdi-app:`) به‌صورت خام (رشته، بدون parse) به IndexedDB منتقل می‌شوند تا داده‌های قبلی اپ از دست نرود. یک پرچم `meta\0lsMigration:v1` می‌گذارد که دوباره تکرار نشود؛ کلیدهای موجود در IndexedDB بازنویسی نمی‌شوند.
- **fallback امن:** اگر IndexedDB در دسترس نباشد (حالت ناشناس، WebView قدیمی، خطای باز شدن/مسدود بودن DB)، خودکار به localStorage و در نهایت به حافظهٔ موقت برمی‌گردد. `MehdiStore.driver` مقدار `'indexeddb' | 'localstorage' | 'memory'` را می‌دهد.
- **collection:** برای آرایه‌های رکورددار (مثل تراکنش‌ها، کتاب‌ها، تمرین‌ها).
- **snapshot:** خروجی/ورودی JSON برای پشتیبان‌گیری و همگام‌سازی.

### API

```js
// مقدار ساده (رشته/عدد/آبجکت — با structured clone ذخیره می‌شود)
await MehdiStore.set('budget', { month: 10, amount: 12000000 });
const budget = await MehdiStore.get('budget', null);
await MehdiStore.remove('budget');
await MehdiStore.has('budget');
await MehdiStore.keys('ui:');      // فهرست کلیدها (اختیاری با پیشوند)
await MehdiStore.clear();           // پاک‌کردن kv و collectionها (پرچم مهاجرت می‌ماند)

// کالکشن
const tx = MehdiStore.collection('transactions');
await tx.put({ id: 't1', title: 'نان', amount: 45000 }); // id داخل آیتم
await tx.put('t2', { title: 'کرایه' });                  // یا id جداگانه
await tx.get('t1');
await tx.list();          // همهٔ آیتم‌ها
await tx.remove('t1');
await tx.clear();
await tx.bulkPut([{ id: 't3', title: 'میوه' }]);
await tx.count();

// وضعیت
MehdiStore.driver;         // 'indexeddb' معمولاً
MehdiStore.migration;      // { done, migrated, skipped, at }
await MehdiStore.stats();  // { driver, kvKeys, collectionItems, collections }

// پشتیبان‌گیری / بازیابی
const snap = await MehdiStore.exportSnapshot(); // { format:'mehdi-store/v1', kv, collections, ... }
await MehdiStore.importSnapshot(snap, { mode: 'merge' }); // یا mode:'replace'
```

### نمونهٔ instance جدا / تنظیمات

```js
const store = MehdiStore.createStore({
  namespace: 'mehdi-app:expense-ledger-fa',   // پیش‌فرض از window.MEHDI_APP
  dbName: 'mehdi-store:expense-ledger-fa',
  driver: 'indexeddb',            // 'indexeddb' | 'localstorage' | 'memory' | 'sqlite'
  autoMigrateFromLocalStorage: true,
  migratePrefixes: null,          // مثلاً ['ui:', 'panel_', 'expense_']
  openTimeoutMs: 2500
});
await store.init();
```

### رفتار مهاجرت (دقیق)

1. اولین فراخوانی `MehdiStore.get/set/collection/...` یا `MehdiStore.init()` → باز شدن IndexedDB.
2. اگر پرچم `lsMigration:v1` نبود: همهٔ کلیدهای `localStorage` (با احترام به `migratePrefixes` و `migrateExcludePrefixes`) خوانده و به‌صورت **رشتهٔ خام** زیر کلید `kv:<همان نام>` ذخیره می‌شوند. مقادیر موجود در store بازنویسی نمی‌شوند (`skipped`).
3. پرچم در همان store نوشته می‌شود؛ اجرای بعدی `alreadyDone` برمی‌گردد و کاری نمی‌کند.
4. اگر مهاجرت وسط کار قطع شود، چون کلیدهای موجود skip می‌شوند، اجرای بعدی ادامه می‌دهد (idempotent).
5. `MehdiStore.migrateFromLocalStorage({ force: true, prefixes: ['…'] })` برای اجرای دستی مجدد.

> نکته: اپ‌های فعلی mehdi-apps هنوز مستقیم از `localStorage` استفاده می‌کنند (مثل `panel_theme` یا `hub_pins_v2`). این ماژول داده‌های آن‌ها را در دسترس `MehdiStore.get('panel_theme')` قرار می‌دهد؛ برای مهاجرت کامل یک اپ، کافی است خواندن/نوشتن‌های `localStorage` آن به `MehdiStore` تغییر کند (یا از snapshot استفاده شود).

### آداپتور اختیاری SQLite (stub) برای دیتاست‌های سنگین

`expense-ledger-fa` یا اپ‌هایی با هزاران رکورد می‌توانند در آینده به `@capacitor-community/sqlite` مهاجرت کنند. در حال حاضر `MehdiStore.sqlite.createAdapter()` یک **stub** مستندشده است:

```js
const adapter = MehdiStore.sqlite.createAdapter({ dbName: 'mehdi_store' });
adapter.available; // آیا پنجرهٔ CapacitorSQLite در WebView هست؟
const store = MehdiStore.createStore({ driver: 'sqlite', adapter });
// اگر پلاگین نصب نباشد یا stub باشد، خودکار با هشدار به IndexedDB برمی‌گردد.
```

برای فعال‌سازی واقعی (خارج از محدودهٔ این قالب پیش‌فرض):

1. `npm install @capacitor-community/sqlite@latest-8` و `npx cap sync android`
2. در `android/app/build.gradle` و `MainActivity` طبق مستندات رسمی پلاگین تنظیمات را اضافه کنید.
3. متدهای `getRaw/setRaw/deleteRaw/rawKeys` آداپتور را با جدول‌های `kv(key TEXT PRIMARY KEY, value TEXT)` و `col(name TEXT, id TEXT, value TEXT, PRIMARY KEY(name,id))` پیاده کنید (مقادیر JSON-رشته‌ای).
4. سپس `MehdiStore.createStore({ driver: 'sqlite' })` را استفاده کنید.

---

## ۲) `mehdi-sync.js` — همگام‌سازی اختیاری بدون سرور

- **پیش‌فرض خاموش** (`enabled: false`) — هیچ درخواست شبکه‌ای در استارت اپ انجام نمی‌شود.
- **هیچ اعتبارنامه‌ای در کد نیست.** آدرس/نام کاربری/رمز WebDAV را کاربر در همان دستگاه وارد می‌کند (رمز فقط در حافظهٔ نمونهٔ کلاینت می‌ماند و در هیچ فایلی ذخیره نمی‌شود).
- **WebDAV شخصی:** یک فایل JSON واحد (`mehdi-sync/v1`) با `GET`/`PUT`؛ سازگار با Nextcloud، ownCloud یا هر WebDAV شخصی.
- **کنترل تعارض:** بر اساس `ETag` (هدر `If-Match` / `If-None-Match: *`) و `updatedAt`؛ سیاست‌ها: `manual` (پیش‌فرض)، `newer-wins`، `local-wins`، `remote-wins`.
- **فایل دستی:** `exportSnapshotText()` / `importSnapshotText()` برای Google Drive appDataFolder یا ارسال فایل بین دستگاه‌ها (راهنما در `store-kit/SYNC_GUIDE_FA.md`).

```js
const sync = MehdiSync.createClient({
  enabled: false,             // پیش‌فرض؛ کاربر بعداً configure می‌کند
  endpoint: '',               // https://cloud.example.com/remote.php/dav/files/USER/
  username: '', password: '',
  remotePath: 'mehdi-apps/expense-ledger-fa/snapshot.json',
  policy: 'manual',
  store: MehdiStore
});

// فعال‌سازی صریح توسط کاربر:
sync.configure({ enabled: true, endpoint: 'https://…', username: '…', password: '…' });

const res = await sync.sync();
// res.status: 'disabled' | 'not-configured' | 'noop' | 'pushed' | 'pulled' | 'conflict' | 'error'
if (res.status === 'conflict') {
  // res.localUpdatedAt / res.remoteUpdatedAt / res.localNewer / res.remoteNewer
  await sync.resolveConflict('keep-local');  // یا 'keep-remote'
}

// فایل دستی (بدون OAuth):
const text = await sync.exportSnapshotText();
const r = await sync.importSnapshotText(text, { force: false });
```

### توابع خالص (برای تست و استفادهٔ پیشرفته)

`MehdiSync.core.decideSync({ local, remote, remoteEtag, state, policy })`، `payloadEqual`، `sanitizePayload`، `hashPayload`، `canonicalize`، `buildUrl`.

---

## تست‌ها

- `tests/sync.test.mjs` — تست Node برای منطق تعارض و کلاینت WebDAV با سرور ساختگی (ETag/If-Match/412).
- `tests/store.playwright.py` — تست Playwright Chromium برای مهاجرت یک‌بارهٔ localStorage، CRUD کالکشن و fallback به localStorage.

اجرا: `npm run test:sync` و `npm run test:store` از ریشهٔ کارخانه (یا `node tests/sync.test.mjs`).

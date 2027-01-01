# راهنمای همگام‌سازی اختیاری بدون سرور — WebDAV شخصی و فایل دستی (Google Drive)

این راهنما توضیح می‌دهد چطور کاربر می‌تواند **خودش و به‌صورت اختیاری** داده‌های یک اپ را بین گوشی‌ها/دستگاه‌ها همگام کند، بدون اینکه هیچ سرور واسط یا اکانت توسعه‌دهنده‌ای در میانه باشد.

> **اصول ثابت این طراحی:**
> 1. همگام‌سازی **پیش‌فرض خاموش** است (`enabled: false`) و تا وقتی کاربر خودش تنظیمش نکند هیچ درخواست شبکه‌ای انجام نمی‌شود.
> 2. **هیچ اعتبارنامه، توکن، کلید یا آدرس شخصی‌ای در کد/APK نیست.** نام کاربری و رمز را کاربر در دستگاه خودش وارد می‌کند و رمز فقط در حافظهٔ همان نمونهٔ کلاینت می‌ماند (روی دیسک ذخیره نمی‌شود، مگر خود کاربر در آینده بخواهد).
> 3. برای کافه‌بازار/مایکت، متن حریم خصوصی کاملاً پاک می‌ماند: **«هیچ داده‌ای به سرور توسعه‌دهنده ارسال نمی‌شود؛ داده‌ها فقط روی دستگاه کاربر یا سرور شخصی خود او ذخیره می‌شوند.»**
> 4. اپ‌های آفلاین مجوز اینترنت ندارند. **برای فعال‌شدن همگام‌سازی WebDAV، اپ باید با مجوز اینترنت ساخته شود** (`"networkAccess": true` در `apps-config.json` یا `node scripts/prepare-app.mjs --slug <slug> --with-internet`). اگر کاربر همگام‌سازی نمی‌خواهد، همان بیلد بدون مجوز اینترنت را نصب کند.

فایل ماژول: `template/storage/mehdi-sync.js` → در APK زیر `www/__native/mehdi-sync.js` قرار می‌گیرد و به‌صورت global `window.MehdiSync` در دسترس است. مستندات API در `template/storage/README.md`.

---

## ۱) WebDAV شخصی (Nextcloud، ownCloud یا هر WebDAV)

### الف) آماده‌سازی سمت سرور (یک‌بار)

- **Nextcloud:** وارد حساب شوید → **Settings → Security → App passwords** → یک «App password» بسازید (رمز اصلی حساب را در اپ وارد نکنید). آدرس WebDAV فایل‌های شما:
  `https://<nextcloud-host>/remote.php/dav/files/<USERNAME>/`
  یک پوشهٔ مثلاً `mehdi-apps/` بسازید (یا اجازه دهید کلاینت مسیر را با `MKCOL` بسازد — در نسخهٔ فعلی، پوشهٔ والد باید از قبل وجود داشته باشد؛ یک‌بار در Files بسازید).
- **ownCloud:** مسیر معمولاً `https://<host>/remote.php/dav/files/<USERNAME>/` و همان روش App password.
- **هر WebDAV دیگر:** آدرس پایهٔ پوشه را بدهید (مثلاً `https://example.com/dav/`).

### ب) تنظیم در اپ (سمت کاربر)

نمونهٔ اتصال در کد اپ (فقط وقتی کاربر از منوی «همگام‌سازی» فعال کند اجرا شود):

```js
const sync = MehdiSync.createClient({
  enabled: false, // پیش‌فرض خاموش
  endpoint: '',   // کاربر وارد می‌کند: https://cloud.example.com/remote.php/dav/files/USER/
  username: '',   // کاربر وارد می‌کند
  password: '',   // App password کاربر — فقط در حافظه
  remotePath: 'mehdi-apps/expense-ledger-fa/snapshot.json',
  policy: 'manual', // 'manual' | 'newer-wins' | 'local-wins' | 'remote-wins'
  store: MehdiStore
});

// وقتی کاربر روی «فعال‌کردن و همگام‌سازی» زد:
sync.configure({ enabled: true, endpoint, username, password });
const res = await sync.sync();

switch (res.status) {
  case 'disabled':        // همگام‌سازی خاموش است؛ کاری نکن
  case 'not-configured':  // آدرس/نام کاربری/رمز کامل نیست
  case 'noop':            // چیزی تغییر نکرده
  case 'pushed':          // نسخهٔ محلی به سرور کاربر رفت
  case 'pulled':          // نسخهٔ سرور کاربر جای محلی را گرفت
  case 'conflict':        // تعارض: از کاربر بپرس
    // res.localUpdatedAt / res.remoteUpdatedAt / res.localNewer / res.remoteNewer
    await sync.resolveConflict('keep-local'); // یا 'keep-remote'
  case 'error':           // res.error — به کاربر نشان بده (شبکه/رمز/دسترسی)
}

// خاموش‌کردن دوباره توسط کاربر:
sync.disable();
```

### ج) منطق تعارض (Conflict)

- هر همگام‌سازی موفق، `ETag` و زمان آخرین همگام‌سازی را در خود اپ ذخیره می‌کند (`sync:state`).
- ارسال نسخهٔ محلی با هدر **`If-Match: <ETag>`** انجام می‌شود (یا `If-None-Match: *` اگر فایل راه دور وجود ندارد). اگر کسی هم‌زمان روی سرور تغییر داده باشد، سرور **HTTP 412** می‌دهد و کلاینت به‌جای بازنویسی کورکورانه، `status: 'conflict'` برمی‌گرداند.
- در حالت پیش‌فرض (`policy: 'manual'`) هیچ‌چیز خودکار بازنویسی نمی‌شود؛ کاربر انتخاب می‌کند «نسخهٔ این دستگاه» یا «نسخهٔ سرور». سیاست‌های `newer-wins` / `local-wins` / `remote-wins` هم موجودند.
- محتوای snapshot قالب `mehdi-sync/v1` است: `{ format, appId, slug, rev, updatedAt, deviceId, payload }` که `payload` همان خروجی `MehdiStore.exportSnapshot()` است (kv + collectionها). کلیدهای داخلی `sync:*` و فیلد فرّار `exportedAt` از payload حذف می‌شوند.

### د) نکتهٔ CORS و WebView

اپ‌های کپسیتور محتوا را از `https://localhost` سرو می‌کنند؛ `fetch` زندهٔ WebView تابع CORS سرور مقصد است. اگر Nextcloud/ownCloud/سرور شما هدر CORS به `https://localhost` نمی‌دهد:

- راه اول: در تنظیمات سرور خودتان مبدأ `https://localhost` را مجاز کنید (چون سرور شخصی خود کاربر است، مشکلی ندارد).
- راه دوم: در `capacitor.config.json` پلاگین `CapacitorHttp` را فعال کنید تا fetchها از لایهٔ نیتیو عبور کنند (بدون CORS):
  ```json
  "plugins": { "CapacitorHttp": { "enabled": true } }
  ```
  (این گزینه در `template/capacitor.config.json.tmpl` به‌صورت پیش‌فرض فعال نیست؛ چون فقط اپ‌هایی که `networkAccess: true` دارند به آن نیاز پیدا می‌کنند. با فعال‌شدن آن همچنان بدون مجوز INTERNET هیچ درخواستی ممکن نیست.)
- راه سوم: کلاینت را با `fetchImpl` سفارشی (مثلاً یک پلاگین HTTP نیتیو) بسازید: `MehdiSync.createClient({ fetchImpl: myNativeFetch })`.

### هـ) نکات امنیتی

- از **App password** استفاده کنید نه رمز اصلی حساب.
- رمز را روی دیسک ذخیره نکنید (پیش‌فرض همین است). اگر اپ خواست «مرا به خاطر بسپار» اضافه کند، از `MehdiStore` با اطلاع صریح کاربر و امکان حذف استفاده کند.
- فایل snapshot روی سرور شخصی کاربر است؛ رمزنگاری سرتاسری سرور به عهدهٔ خود سرور (مثلاً Nextcloud E2EE) است.

---

## ۲) Google Drive appDataFolder / فایل دستی (بدون OAuth در اپ)

هدف: همگام‌سازی بدون هیچ سرور توسعه‌دهنده و بدون توکن هاردکدشده. دو روش عملی:

### روش الف) فایل دستی (پیشنهادی برای APKهای آفلاین — بدون هیچ کتابخانهٔ اضافه)

کلاینت دو متد دارد که فقط با `MehdiStore` کار می‌کنند:

```js
// خروجی: متن JSON از کل داده‌ها (قابل ذخیره/اشتراک‌گذاری به‌عنوان فایل)
const text = await sync.exportSnapshotText();

// ورودی: مثلاً از فایل انتخاب‌شده توسط کاربر
const res = await sync.importSnapshotText(text, { force: false });
// res.status: 'imported' | 'conflict' | 'noop' | 'error'
```

جریان کاربر:
1. «پشتیبان‌گیری فایل» → `exportSnapshotText()` → ذخیره به‌صورت فایل `expense-ledger-fa-backup.json` در Google Drive (از طریق سهم اشتراک‌گذاری اندروید یا پوشهٔ Download).
2. روی دستگاه دوم: فایل را باز/انتخاب کند → `importSnapshotText(text)`.
3. اگر از آخرین همگام‌سازی، دادهٔ محلی تغییر کرده باشد، بدون `force: true` نتیجه `conflict` است و کاربر باید تأیید کند.

برای اشتراک‌گذاری فایل از داخل WebView کپسیتور می‌توانید (اختیاری، خارج از این قالب) پلاگین `@capacitor/share` یا `@capacitor/filesystem` را اضافه کنید؛ خروجی متنی `exportSnapshotText()` مستقیماً به آن‌ها داده می‌شود. هیچ‌کدام از این‌ها به سرور توسعه‌دهنده وصل نیستند.

### روش ب) Google Drive appDataFolder (اختیاری، برای اپ‌هایی که کاربر OAuth خودش را می‌خواهد)

اگر بعداً خواستید همگام‌سازی «خودکار» با Google Drive اضافه کنید:

1. این کار به **OAuth 2.0 کاربر** نیاز دارد؛ بنابراین **Client ID/Secret در APK هاردکد نمی‌شود** (Google برای اپ‌های Android از «OAuth client ID» متصل به امضای APK استفاده می‌کند و برای جریان کاربر، PKCE کافی است). راهنمای hooks در `SYNC_GUIDE` همین است و پیاده‌سازی نیتیو آن به `@capacitor-community/google-drive` یا `@codetrix-studio/capacitor-google-auth` نیاز خواهد داشت که در این کارخانهٔ پیش‌فرض نصب نشده است.
2. دامنهٔ دسترسی فقط `drive.appdata` باشد (پوشهٔ مخفی appDataFolder مخصوص همین اپ؛ کاربر در Drive معمولی آن را نمی‌بیند).
3. توکن‌ها را فقط در حافظه یا `MehdiStore` نگه دارید و هیچ‌گاه در کد/ریپو نگذارید.
4. hookهای لازم در `mehdi-sync.js` این‌ها هستند: `exportSnapshotText()` برای گرفتن snapshot محلی و `importSnapshotText(text)` برای اعمال فایل دریافتی از Drive (با همان کنترل تعارض). فقط کافی است فایل `snapshot.json` را در `appDataFolder` با `files.create`/`files.update` بخوانید/بنویسید.

> برای بازبینی بازار/مایکت: اگر گزینهٔ Drive را اضافه کردید، در متن حریم خصوصی ذکر کنید «فقط در صورت فعال‌سازی توسط کاربر، داده به Google Drive خود کاربر منتقل می‌شود؛ توسعه‌دهنده دسترسی ندارد».

---

## ۳) تست‌های موجود

- سرور ساختگی WebDAV در `tests/sync.test.mjs` (ETag، `If-Match`/`If-None-Match`، پاسخ 412، تعارض دستی و سیاست‌های حل تعارض) — با `node tests/sync.test.mjs` اجرا می‌شود و هیچ اتصال شبکه‌ای واقعی ندارد.
- تست مهاجرت `MehdiStore` در `tests/store.playwright.py`.

## ۴) چک‌لیست حریم خصوصی

- [ ] `enabled: false` پیش‌فرض است و هیچ فراخوانی خودکار `sync()` در `DOMContentLoaded`/`setInterval` نیست.
- [ ] هیچ URL/نام کاربری/رمز/توکنی در کد یا `apps-config.json` نیست.
- [ ] نسخهٔ آفلاین پیش‌فرض اپ بدون مجوز اینترنت ساخته می‌شود (`networkAccess: false`).
- [ ] در متن فروشگاه و سیاست حریم خصوصی آمده: «هیچ داده‌ای به سرور توسعه‌دهنده ارسال نمی‌شود».
- [ ] در صورت فعال‌سازی WebDAV، کاربر باید خودش آدرس/رمز سرور شخصی‌اش را وارد کند (App password).

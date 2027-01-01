# راهنمای انتشار در کافه‌بازار و مایکت — کارخانهٔ APK مهدی‌اپس

این راهنما گام‌به‌گام از ساخت keystore و تنظیم GitHub Secrets تا آپلود APK در **کافه‌بازار (پیشخوان / Pishkhan)** و **مایکت (پنل توسعه‌دهنده)** را توضیح می‌دهد.

> خلاصهٔ معماری: هر اپ mehdi-apps یک APK مستقل کپسیتور با `applicationId = ir.mehdiaskari.<slug>` است. بیلد در GitHub Actions انجام می‌شود؛ هیچ کلید یا رمزی در کد نیست. APK خروجی به‌صورت Artifact دانلود می‌شود و شما آن را در پنل بازار/مایکت آپلود می‌کنید.

---

## ۰) پیش‌نیازها

- ریپوی `m38d1/mehdi-apps` با پوشهٔ `apps/<slug>/` (همان ساختار فعلی؛ هر اپ باید `index.html` داشته باشد).
- پک آیکون `mehdi-apps-sleek-icons/` در کنار پوشهٔ `apps/` (یا آیکون‌های خود اپ در `apps/<slug>/icons/` — کارخانه اول از پک sleek می‌خواند و اگر نبود از آیکون‌های خود اپ استفاده می‌کند).
- یک حساب **کافه‌بازار** (ثبت در `pishkhan.cafebazaar.ir`) و در صورت نیاز حساب **مایکت** (`developer.myket.ir/panel`).
- دسترسی به GitHub Actions همان ریپو (یا ریپوی جدا که اپ‌ها را دارد).
- روی کامپیوتر خودتان (اختیاری، برای تست محلی): Node 20+، JDK 21. برای ساخت کامل APK: Android SDK (platform 36 و build-tools 36.0.0). روی GitHub Actions همهٔ این‌ها خودکار نصب می‌شوند.

### قرار دادن کارخانه در ریپو

ساده‌ترین راه (اسکریپت نصب):

```bash
# از داخل پوشهٔ استخراج‌شدهٔ mehdi-apps-apk-factory
bash scripts/install-into-repo.sh /path/to/mehdi-apps
```

این اسکریپت پوشه را به `<repo>/apk-factory/` کپی می‌کند و workflow را در `<repo>/.github/workflows/build-standalone-apk.yml` می‌گذارد (GitHub فقط workflowهای ریشهٔ ریپو را اجرا می‌کند).

ساختار نهایی ریپو:

```
mehdi-apps/
├── apps/<slug>/...                 ← فایل‌های وب اپ‌ها
├── mehdi-apps-sleek-icons/         ← اختیاری (پک آیکون)
├── apk-factory/
│   ├── apps-config.json            ← فهرست ۳۱ اپ
│   ├── scripts/prepare-app.mjs
│   ├── scripts/build-android.mjs
│   ├── template/storage/           ← mehdi-store.js و mehdi-sync.js
│   └── store-kit/…
└── .github/workflows/build-standalone-apk.yml
```

---

## ۱) ساخت keystore (فقط یک‌بار برای همیشه)

هر اپ باید با **یک کلید ثابت** امضا شود. اگر کلید را عوض کنید، کاربران فعلی نمی‌توانند آپدیت بگیرند و بازار/مایکت آپدیت را رد می‌کند.

### روش الف) اسکریپت آماده (پیشنهادی)

```bash
bash apk-factory/scripts/make-keystore.sh --out mehdi-release.jks --alias mehdi-release
```

- رمز keystore را خودتان وارد می‌کنید (دیده نمی‌شود و ذخیره نمی‌شود).
- خروجی: `mehdi-release.jks` و `mehdi-release.jks.b64`.

### روش ب) دستی با `keytool`

```bash
keytool -genkeypair -v \
  -keystore mehdi-release.jks -storetype PKCS12 \
  -alias mehdi-release -keyalg RSA -keysize 4096 -validity 10000 \
  -dname "CN=Mehdi Askari, O=mehdiaskari.ir, C=IR"

# تبدیل به base64 تک‌خطی برای GitHub Secret (لینوکس)
base64 -w0 mehdi-release.jks > mehdi-release.jks.b64
# مک: base64 -i mehdi-release.jks | tr -d '\n' > mehdi-release.jks.b64
```

> می‌توانید برای همهٔ اپ‌ها از **یک keystore** استفاده کنید (applicationIdها متفاوت‌اند و تداخلی ندارند) یا برای هر اپ کلید جدا بسازید. یک کلید مشترک، مدیریت و پشتیبان‌گیری را ساده‌تر می‌کند.

### ⚠️ هشدارهای امنیتی (این چهار مورد را جدی بگیرید)

1. فایل `.jks` و `.b64` و رمزها را **هرگز** در گیت، تلگرام عمومی، یا داخل APK/ریپو نگذارید.
2. از فایل `.jks` **پشتیبان امن** (مثلاً یک فلش/رمزنگاری‌شده یا رمزگذار) بگیرید. گم‌شدن آن = عدم امکان آپدیت همان اپ برای همیشه.
3. رمزها را در مدیر رمز عبور نگه دارید.
4. اگر لو رفت، در اسرع وقت با پشتیبانی بازار/مایکت برای تعویض کلید (key reset) هماهنگ کنید.

---

## ۲) تنظیم GitHub Secrets

در GitHub → ریپو → **Settings → Secrets and variables → Actions → New repository secret** چهار Secret بسازید:

| نام Secret | مقدار |
|---|---|
| `ANDROID_KEYSTORE_BASE64` | محتوای کامل فایل `mehdi-release.jks.b64` (یک خط طولانی) |
| `ANDROID_KEYSTORE_PASSWORD` | رمز keystore |
| `ANDROID_KEY_ALIAS` | مثلاً `mehdi-release` |
| `ANDROID_KEY_PASSWORD` | رمز key (اگر در keytool جدا گذاشتید؛ در اسکریپت ما همان رمز keystore است) |

با GitHub CLI:

```bash
gh secret set ANDROID_KEYSTORE_BASE64 --repo <owner>/<repo> < mehdi-release.jks.b64
gh secret set ANDROID_KEYSTORE_PASSWORD --repo <owner>/<repo>
gh secret set ANDROID_KEY_ALIAS --repo <owner>/<repo> --body "mehdi-release"
gh secret set ANDROID_KEY_PASSWORD --repo <owner>/<repo>
```

**رفتار امن workflow:**

- اگر هر چهار Secret کامل باشند و `build_type = release` → APK با کلید شما امضا می‌شود (`signing: release-signed`).
- اگر Secrets تنظیم نشده باشند → workflow خطا نمی‌دهد؛ با هشدار واضح یک **APK دیباگ قابل نصب** می‌سازد (`debug-fallback`) تا بتوانید روی گوشی تست کنید. این نسخه را در بازار/مایکت آپلود نکنید (با کلید دیباگ امضا شده و بعداً با کلید اصلی آپدیت نمی‌خورد).
- اگر فقط بعضی Secrets باشند (ناقص) → باز هم fallback به debug با هشدار نام Secrets غایب.
- فایل keystore موقت روی رانر پس از بیلد پاک می‌شود و هیچ رمزی در لاگ چاپ نمی‌شود.

---

## ۳) اجرای بیلد در GitHub Actions

1. GitHub → تب **Actions** → workflow **Build standalone APK** → **Run workflow**.
2. ورودی‌ها:
   - `slug`: یکی از ۳۱ اسلاگ، یا `batch-top6` (شش اپ آمادهٔ انتشار: `expense-ledger-fa`، `movies-list-fa`، `pmbok8-offline`، `arshad-it-offline`، `fa-invoice`، `triple-calendar`).
   - `build_type`: `release` (برای انتشار) یا `debug` (برای تست).
3. بعد از پایان، در پایین همان اجرا → بخش **Artifacts** → دانلود `apk-<slug>-<build_type>`.

محتوای Artifact:

```
expense-ledger-fa-1.0.0-release.apk
expense-ledger-fa-1.0.0-release.sha256
expense-ledger-fa-1.0.0-release.meta.json
expense-ledger-fa-1.0.0-release.build-info.txt
build-info.json
```

نام فایل APK:

- امضای واقعی release → `<slug>-<versionName>-release.apk`
- debug → `<slug>-<versionName>-debug.apk`
- fallback بدون Secrets → `<slug>-<versionName>-debug-fallback.apk`

### تست محلی (اختیاری)

```bash
# داخل apk-factory/ (کنار پوشهٔ ../apps)
node scripts/prepare-app.mjs --slug expense-ledger-fa
node scripts/build-android.mjs --slug expense-ledger-fa --build-type release
# فقط تا مرحلهٔ آماده‌سازی پروژهٔ اندروید (بدون Gradle):
node scripts/build-android.mjs --slug expense-ledger-fa --build-type debug --stage prepare
```

### بررسی سلامت APK قبل از آپلود

```bash
sha256sum expense-ledger-fa-1.0.0-release.apk
# مقایسه با مقدار داخل فایل .sha256 / خلاصهٔ Actions

# تأیید امضا (اگر apksigner دارید):
apksigner verify --print-certs expense-ledger-fa-1.0.0-release.apk

# نصب آزمایشی روی گوشی/شبیه‌ساز:
adb install -r expense-ledger-fa-1.0.0-release.apk
```

چند مورد تست دستی روی گوشی: باز شدن بدون اینترنت، کش‌شدن اپ در پس‌زمینه و دکمهٔ بازگشت (نباید اپ را ببندد به‌جز در صفحهٔ اول که به پس‌زمینه می‌رود)، چرخش صفحه، تم تیره، ثبت یک داده و بستن/باز کردن اپ (داده باید بماند)، بررسی «برنامه‌ها → مجوزها» (برای اپ‌های آفلاین نباید مجوز اینترنتی باشد).

---

## ۴) انتشار در کافه‌بازار (پیشخوان / Pishkhan)

1. وارد **https://pishkhan.cafebazaar.ir** شوید و حساب توسعه‌دهنده بسازید/تکمیل کنید.
2. **برنامه‌ها → افزودن برنامه** (ساخت اپ جدید):
   - نام برنامه: از `store-listings-top6.json` (عنوان فارسی ≤۳۰ نویسه؛ مثلاً «دخل‌وخرج ماهانه»).
   - نام بسته (Package Name): **دقیقاً** `appId` از `apps-config.json`؛ مثلاً `ir.mehdiaskari.expenseledgerfa`. این مقدار پس از انتشار قابل تغییر نیست.
   - دسته‌بندی: از فیلد `storeCategories.bazaar` در آگهی‌ها (مثلاً «مالی»).
   - رده‌بندی سنی: والدین/همهٔ سنین (اپ‌های آموزشی/مالی/ابزارها بدون محتوای نامناسب).
3. فایل APK را در بخش **نسخه‌ها / آپلود فایل نصبی** بارگذاری کنید (نسخهٔ `release` امضاشده؛ نه debug).
4. صفحهٔ فروشگاه:
   - توضیح کوتاه و کامل فارسی را از `store-listings-top6.json` کپی کنید.
   - آیکون ۵۱۲×۵۱۲: `apps/<slug>/icons/icon-512.png` از پک sleek (همان آیکون داخل APK؛ برای وب‌سرویس بازار).
   - اسکرین‌شات‌ها: **حداقل ۲ تصویر 1080×1920** (نسبت ۹:۱۶) از اپ واقعی بگیرید؛ ایدهٔ هر صفحه در `screenshotIdeas` آمده است. (برای اپ‌های RTL، اسکرین‌شات را در حالت تیره و روشن بگیرید.)
5. **سیاست حریم خصوصی:** فایل `privacy-policy-fa.html` را روی GitHub Pages یا هر آدرس عمومی قرار دهید و لینکش را بدهید؛ یا متن آن را در توضیحات/فرم مربوطه بگذارید. نکتهٔ کلیدی که برای بازبینی بازار مهم است:
   > «هیچ داده‌ای به سرور توسعه‌دهنده ارسال نمی‌شود؛ تمام داده‌ها روی دستگاه کاربر می‌مانند و اپ مجوز اینترنت ندارد.»
6. **ذخیرهٔ پیش‌نویس → ارسال برای بررسی**. نتیجهٔ بررسی معمولاً چند ساعت تا چند روز کاری طول می‌کشد.

نکته‌های رد شدن رایج در بازار: آیکون/اسکرین‌شات ناسازگار با محتوای اپ، توضیحات کپی/گمراه‌کننده، مجوز اضافه (اپ آفلاین با مجوز اینترنت)، targetSdk کمتر از حد اعلامی، امضای debug.

## ۵) انتشار در مایکت (Developer Panel)

1. وارد **https://developer.myket.ir/panel** شوید (حساب توسعه‌دهندهٔ مایکت).
2. **برنامه‌ها → افزودن برنامه جدید**:
   - نام برنامه فارسی از `store-listings-top6.json`
   - نام بسته (package name) دقیقاً `appId`؛ مثلاً `ir.mehdiaskari.expenseledgerfa`
   - دسته‌بندی از `storeCategories.myket`
3. بخش **فایل نصبی** → آپلود نسخهٔ release امضاشده (مایکت نسخه و کد نسخه را از خود APK می‌خواند).
4. آیکون ۵۱۲×۵۱۲، حداقل ۲ اسکرین‌شات 1080×1920، توضیح کوتاه/کامل و کلمات کلیدی را از `store-listings-top6.json` وارد کنید.
5. **حریم خصوصی:** لینک سیاست حفظ حریم خصوصی را وارد کنید و جملهٔ «هیچ داده‌ای به سرور توسعه‌دهنده ارسال نمی‌شود» را در توضیحات تأکید کنید.
6. ارسال برای بررسی و انتشار.

> دسته‌بندی و اندازهٔ دقیق تصاویر ممکن است در پنل‌ها به‌روز شود؛ همیشه فهرست همان روز پنل را مبنا بگیرید.

---

## ۶) هدف SDK و ابزارها (مهم)

- پیش‌فرض این کارخانه: **`minSdk = 24`** (اندروید ۷) و **`targetSdk = 35`** و `compileSdk = 36`؛ مقادیر از `gradle.properties` پروژهٔ ساخته‌شده خوانده می‌شوند:
  ```properties
  mehdiApp.minSdk=24
  mehdiApp.targetSdk=35
  mehdiApp.compileSdk=36
  ```
- برای تغییر: در `apps-config.json` داخل اپ موردنظر فیلدهای `minSdk`/`targetSdk`/`compileSdk` را بگذارید (یا در `android-overlay/gradle.properties.extra` پس از `prepare-app` ویرایش کنید).
- **قبل از آپلود، آخرین الزام targetSdk کافه‌بازار و مایکت را بررسی کنید** (این قانون هر سال سخت‌تر می‌شود). Capacitor 8 تا `compileSdk 36` / `targetSdk 36` را پشتیبانی می‌کند؛ اگر بازار حداقل ۳۶ خواست، فقط `targetSdk` را ۳۶ کنید (و مطمئن شوید پلتفرم android-36 در workflow نصب می‌شود — همین الان نصب می‌شود).
- ابزارهای بیلد: **Node 22**، **JDK 21**، Android SDK 36، Capacitor 8.7.2. (نکته: Capacitor 8 برای `sourceCompatibility = Java 21` به JDK 21 نیاز دارد؛ JDK 17 برای این نسخه کافی نیست.)
- برای اپ‌هایی که عمداً شبکه لازم دارند (مثلاً همگام‌سازی WebDAV)، در `apps-config.json` فیلد `"networkAccess": true` را بگذارید یا prepare-app را با `--with-internet` اجرا کنید. در غیر این صورت **هیچ مجوزی** در AndroidManifest نیست.

---

## ۷) نسخه‌گذاری و آپدیت

- `versionName` (نمایشی مثل `1.0.0`) و `versionCode` (عدد صحیح افزایشی) در `apps-config.json` است.
- برای هر آپدیت جدید در بازار/مایکت **باید `versionCode` بزرگ‌تر شود** (مثلاً 1 → 2)؛ وگرنه پنل آپدیت را رد می‌کند.
- `appId` را هرگز عوض نکنید؛ همان شناسهٔ دائمی برنامه در فروشگاه است.
- امضای همهٔ نسخه‌ها باید با همان keystore اول باشد.

---

## ۸) ذخیره‌سازی آفلاین و همگام‌سازی اختیاری

کارخانه دو ماژول آماده را به همهٔ APKها تزریق می‌کند (`www/__native/mehdi-store.js` و `mehdi-sync.js`):

- **`MehdiStore` (IndexedDB):** داده‌ها پایدار روی دستگاه می‌مانند و با یک مهاجرت خودکار یک‌باره از `localStorage` قدیمی منتقل می‌شوند؛ اگر IndexedDB در دسترس نبود، fallback به `localStorage`. برای دیتاست‌های سنگین (مثل `expense-ledger-fa`) یک stub آداپتور SQLite هم مستند شده است (`template/storage/README.md`).
- **`MehdiSync` (WebDAV شخصی / فایل دستی):** **پیش‌فرض خاموش** است و هیچ اعتبارنامه‌ای در کد ندارد. اگر کاربر خودش آدرس WebDAV شخصی خود (Nextcloud/ownCloud/…) را وارد کند، فقط بین دستگاه او و سرور خودش همگام‌سازی می‌کند. راهنمای کامل: `SYNC_GUIDE_FA.md`.
- `android:allowBackup="true"` در منیفست تنظیم شده تا پشتیبان‌گیری سیستم‌عامل بتواند دادهٔ محلی را در حساب پشتیبان خود دستگاه نگه دارد.

**جملهٔ آماده برای فرم حریم خصوصی بازار/مایکت:**
> «هیچ داده‌ای به سرور توسعه‌دهنده ارسال نمی‌شود. تمام اطلاعات فقط روی دستگاه کاربر ذخیره می‌شود. اپ‌های این مجموعه مجوز اینترنت ندارند؛ در صورت فعال‌کردن اختیاری همگام‌سازی WebDAV توسط خود کاربر، تبادل داده تنها با سرور شخصی خود کاربر انجام می‌شود و توسعه‌دهنده به آن دسترسی ندارد.»

---

## ۹) عیب‌یابی رایج

| مشکل | علت / راه‌حل |
|---|---|
| `signing: debug-fallback` در خلاصهٔ Actions | Secrets کامل نیست؛ جدول بخش ۲ را چک کنید. |
| خطای Gradle `Failed to find target with hash string 'android-36'` | پلتفرم 36 نصب نشده؛ مرحلهٔ «Install Android platform 36» را ببینید یا compileSdk را 35 بگذارید. |
| `invalid source release: 21` | JDK 17 استفاده شده؛ JDK 21 لازم است (در workflow تنظیم شده). |
| `Version code 1 has already been used` در پنل | `versionCode` را در apps-config زیاد کنید. |
| «امضای APK با نسخهٔ قبلی نمی‌خواند» | با keystore دیگری امضا شده؛ همان keystore اول را در Secrets بگذارید. |
| `prepare-app: فایل پیدا نشد ...` | ارجاع محلی خراب در اپ؛ مسیر فایل موجود در `apps/<slug>/` را درست کنید. |
| APK نصب می‌شود ولی صفحهٔ سفید | WebView قدیمی یا خطای JS؛ `adb logcat | grep -i capacitor` را ببینید و اپ را در مرورگر Chromium هم تست کنید. اگر فقط در بیلد بدون مجوز اینترنت رخ داد، یک بیلد تازه با `networkAccess: true` بگیرید (برخی WebViewهای قدیمی برای بارگذاری `https://localhost` به این مجوز نیاز دارند). |
| بازار به‌خاطر مجوز اینترنت رد کرد | اپ آفلاین باید `networkAccess: false` باشد (پیش‌فرض) و منیفست بدون `INTERNET`. |
| `IndexedDB blocked` / داده پاک شد | `mehdi-store.js` خودکار به localStorage برمی‌گردد؛ `MehdiStore.driver` را در لاگ ببینید. |
| فایل keystore روی رانر نماند | عمدی است؛ پس از بیلد پاک می‌شود. نسخهٔ اصلی فقط روی سیستم/مدیر رمز شماست. |

---

## ۱۰) چک‌لیست انتشار هر اپ

- [ ] `appId` در `apps-config.json` درست و یکتا است.
- [ ] `versionCode` نسبت به نسخهٔ قبلی فروشگاه بزرگ‌تر است.
- [ ] بیلد `release` با وضعیت `signing: release-signed` و `apksigner verify` موفق.
- [ ] SHA-256 Artifact با فایل دانلودی مطابقت دارد.
- [ ] روی گوشی واقعی بدون اینترنت تست شد (باز/بستن، دکمهٔ بازگشت، تم تیره، ماندگاری داده).
- [ ] در تنظیمات اندروید، اپ هیچ مجوز اضافه‌ای ندارد.
- [ ] آیکون ۵۱۲×۵۱۲ و حداقل ۲ اسکرین‌شات 1080×1920 آماده است.
- [ ] متن آگهی از `store-listings-top6.json` و لینک سیاست حریم خصوصی (`privacy-policy-fa.html`) آماده است.
- [ ] آخرین حداقل targetSdk فروشگاه بررسی شد.

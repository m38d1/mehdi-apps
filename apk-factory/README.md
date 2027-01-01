# 📦 کارخانهٔ APK مستقل mehdi-apps (Capacitor 8 + کافه‌بازار/مایکت)

این پوشه یک **کارخانهٔ کامل و ۱۰۰٪ آفلاین** برای ساخت APK اندرویدی مستقل از هر یک از **۳۱ مینی‌اپ `mehdi-apps`** است. هر اپ با یک دستور یا یک اجرای GitHub Actions به APK قابل نصب و قابل انتشار در کافه‌بازار و مایکت تبدیل می‌شود؛ با `applicationId` یکتا (`ir.mehdiaskari.<slug>`) و **بدون هیچ کلید یا رمز هاردکدشده**.

- **اپ‌های آمادهٔ انتشار (top 6):** `expense-ledger-fa`، `movies-list-fa`، `pmbok8-offline`، `arshad-it-offline`، `fa-invoice`، `triple-calendar`
- **همهٔ ۳۱ اپ** در `apps-config.json` با نام فارسی/انگلیسی، دسته، رنگ مصوب، نسخه و appId آمده‌اند.

---

## ✨ چه چیزهایی داخل بسته است؟

| مسیر | توضیح |
|---|---|
| `apps-config.json` | فهرست کامل ۳۱ اپ + پالت ۶ دسته + نسخه‌های Capacitor و SDK |
| `scripts/prepare-app.mjs` | آماده‌سازی اپ: کپی `www`، تزریق پوستهٔ نیتیو، اعتبارسنجی مسیرهای محلی، ساخت آیکون adaptive و splash (بدون وابستگی npm) |
| `scripts/build-android.mjs` | `npm install` → `cap add android` → overlay اندروید → `cap sync` → Gradle → امضا → `dist/*.apk` + SHA-256 |
| `scripts/plan-slugs.mjs` | تبدیل ورودی workflow (یک اسلاگ / `batch-top6`) به matrix |
| `scripts/validate-factory.mjs` | بررسی سلامت JSONها، قالب‌ها، ۳۱ اپ، نبود راز هاردکدشده |
| `scripts/make-keystore.sh` | ساخت امن keystore با `keytool` (رمزها را خودتان وارد می‌کنید) |
| `scripts/install-into-repo.sh` | نصب یک‌مرحله‌ای کارخانه + workflow در ریپوی mehdi-apps |
| `template/` | قالب‌های Capacitor، اندروید (Manifest با مجوز صفر، strings/colors/styles، آیکون‌ها) و پوستهٔ وب |
| `template/storage/` | **`mehdi-store.js`** (IndexedDB پایدار + مهاجرت یک‌باره از localStorage + fallback + stub SQLite) و **`mehdi-sync.js`** (همگام‌سازی اختیاری WebDAV/فایل دستی) |
| `template/www/` | `back-handler.js` (دکمهٔ بازگشت اندروید) و `safe-area.css` (edge-to-edge) |
| `.github/workflows/build-standalone-apk.yml` | workflow دستی با انتخاب اپ/`batch-top6` و debug/release |
| `store-kit/` | راهنمای بازار/مایکت، متن آگهی ۶ اپ اول، `SYNC_GUIDE_FA.md`، صفحهٔ سیاست حریم خصوصی |
| `tests/` | تست Node برای `mehdi-sync.js` و تست Playwright برای `mehdi-store.js` |

---

## 🚀 نصب و اجرا در ۳ گام

### گام ۱ — قرار دادن کارخانه در ریپو

```bash
# از داخل پوشهٔ استخراج‌شده (mehdi-apps-apk-factory)
bash scripts/install-into-repo.sh /path/to/mehdi-apps
```

خروجی: `<repo>/apk-factory/` + `<repo>/.github/workflows/build-standalone-apk.yml`.
(اگر کارخانه را دستی هم بگذارید کار می‌کند: محتوای این پوشه در `apk-factory/` ریپو، و فایل workflow در `.github/workflows/` ریشهٔ ریپو.)

ساختار مورد انتظار:

```
mehdi-apps/
├── apps/<slug>/index.html ...        ← اپ‌های موجود (یا استخراج‌شده از ZIPها)
├── mehdi-apps-sleek-icons/           ← اختیاری؛ در نبودش از apps/<slug>/icons استفاده می‌شود
├── apk-factory/                      ← همین بسته
└── .github/workflows/build-standalone-apk.yml
```

### گام ۲ — ساخت keystore و تنظیم Secrets (برای release واقعی)

```bash
bash apk-factory/scripts/make-keystore.sh --out mehdi-release.jks --alias mehdi-release
```

چهار Secret در GitHub (Settings → Secrets → Actions):

- `ANDROID_KEYSTORE_BASE64` ← محتوای `mehdi-release.jks.b64`
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS` (مثلاً `mehdi-release`)
- `ANDROID_KEY_PASSWORD`

> ⚠️ از `.jks` پشتیبان امن بگیرید و هرگز آن را کامیت نکنید. جزئیات کامل: `store-kit/BAZAAR_MYKET_GUIDE.md`.

### گام ۳ — اجرای workflow

GitHub → **Actions** → **Build standalone APK** → **Run workflow** → انتخاب `slug` (یکی از ۳۱ اپ یا `batch-top6`) و `build_type` (`release` / `debug`) → دانلود Artifact:

```
apk-<slug>-<build_type>/
  <slug>-1.0.0-release.apk   (یا debug / debug-fallback)
  <slug>-1.0.0-release.sha256
  <slug>-1.0.0-release.meta.json
  <slug>-1.0.0-release.build-info.txt
  build-info.json
```

اگر Secrets کامل نباشند، workflow خطا نمی‌دهد: با هشدار واضح یک APK دیباگ قابل نصب (`debug-fallback`) می‌سازد. این نسخه برای تست است، نه آپلود در فروشگاه.

### اجرای محلی

```bash
cd apk-factory
node scripts/prepare-app.mjs --slug expense-ledger-fa      # یا --list برای فهرست
node scripts/build-android.mjs --slug expense-ledger-fa --build-type debug --stage prepare   # تا cap sync (بدون Gradle)
node scripts/build-android.mjs --slug expense-ledger-fa --build-type release               # بیلد کامل (نیازمند Android SDK + JDK 21)
```

گزینه‌های `prepare-app.mjs`: `--apps-root`، `--icons-root`، `--out-dir`، `--with-internet`، `--list`.

---

## 🧩 `apps-config.json` — مرجع فیلدها

```jsonc
{
  "slug": "expense-ledger-fa",              // نام پوشه در apps/ و نام فایل APK
  "appId": "ir.mehdiaskari.expenseledgerfa", // applicationId دائمی اندروید (ir.mehdiaskari.<slug بدون خط تیره>)
  "appNameFa": "دخل‌وخرج ماهانه",            // نام نمایشی روی لانچر و strings.xml
  "appNameEn": "Monthly Expense Ledger",
  "versionName": "1.0.0", "versionCode": 1,  // برای هر آپدیت versionCode را زیاد کنید
  "category": "finance",                     // finance | life | learn | tools | health | play
  "accentHex": "#059669", "accentDarkHex": "#065F46",
  "splashBgLight": "#F5F6F8", "splashBgDark": "#0B0D10",
  "networkAccess": false,                    // true → افزودن مجوز INTERNET (برای WebDAV اختیاری)
  "storeReady": true                         // شش اپ اول: آمادهٔ انتشار
}
```

**پالت ۶ دسته (مطابق پک آیکون sleek و Swiss Paper / Obsidian Calm):**

| دسته | رنگ روشن → تیره | اپ‌ها |
|---|---|---|
| `finance` | `#059669 → #065F46` | expense-ledger-fa, currency-gold-fa, fa-invoice |
| `life` | `#D97706 → #92400E` | car-log-fa, triple-calendar, doc-reminders |
| `learn` | `#4F46E5 → #312E81` | arshad-it-offline, pmbok8-offline, book-tracker-fa, ۶ آموزش، study-score-fa |
| `tools` | `#2563EB → #1E3A8A` | unit-calc, everyday-toolbox, pdf-toolkit, doc-scanner-fa, polls-fa, chat-topics-fa, offline-survival-kit, iran-internet-fa |
| `health` | `#0D9488 → #115E59` | daily-habits-fa, pomodoro-fa, meal-plan-fa, workout-log-fa |
| `play` | `#9333EA → #581C87` | movies-list-fa, music-board-fa, football-predict-fa |

### افزودن یک اپ جدید

۱) پوشهٔ اپ را در `apps/<slug>/` بگذارید (با `index.html`) و آیکون‌ها را در `mehdi-apps-sleek-icons/apps/<slug>/` یا `apps/<slug>/icons/`.
۲) یک آیتم در `apps-config.json` اضافه کنید (appId، نام‌ها، دسته، رنگ).
۳) `node scripts/validate-factory.mjs` و سپس `prepare-app` را اجرا کنید. گزینهٔ `slug` در workflow هم یک‌بار باید به فهرست `options` اضافه شود.

---

## 🤖 اندروید و Capacitor

- **Capacitor 8.7.2** (Runtime + CLI + `@capacitor/app` 8.1.3 + `@capacitor/splash-screen` 8.0.3)
- **SDK:** `minSdk = 24`، `targetSdk = 35`، `compileSdk = 36` — از `gradle.properties` خوانده می‌شوند (`mehdiApp.minSdk` / `mehdiApp.targetSdk` / `mehdiApp.compileSdk`). برای تغییر، در `apps-config.json` همان اپ فیلدهای `minSdk`/`targetSdk`/`compileSdk` را بگذارید. پیش از آپلود، آخرین حداقل targetSdk بازار/مایکت را بررسی کنید (Capacitor 8 تا 36 پشتیبانی می‌کند).
- **ابزارها:** Node 22 (الزام Capacitor 8)، JDK 21 (به‌دلیل `sourceCompatibility = Java 21` در کتابخانهٔ Capacitor 8؛ JDK 17 کافی نیست)، Android SDK platform 36 و build-tools 36.0.0.
- **مجوزها:** برای اپ‌های آفلاین (`networkAccess: false`) **هیچ `<uses-permission>`** در `AndroidManifest.xml` نیست — نه INTERNET، نه مکان/دوربین/حافظه. با `networkAccess: true` یا `--with-internet` فقط `INTERNET` اضافه می‌شود.
- **`android:allowBackup="true"`** طبق درخواست، تا پشتیبان‌گیری سیستم‌عامل دادهٔ محلی را در حساب پشتیبان دستگاه نگه دارد.
- **آیکون‌ها:** از پک sleek، `mipmap-*/ic_launcher.png`، `ic_launcher_round.png` (ماسک دایره‌ای) و `ic_launcher_foreground.png` (adaptive با کاشی ۷۰٪ داخل ناحیهٔ امن؛ پس‌زمینه = `accentHex`) در ۵ چگالی ساخته می‌شود. آیکون‌های وب sleek هم در `www/icons/` جایگزین می‌شوند.
- **Splash:** ۱۱ اندازه در `drawable*` روشن + ۱۱ نسخهٔ `drawable-*-night-*` تیره با مرکز آیکون اپ و رنگ‌های `splashBgLight`/`splashBgDark`.
- **تم:** `colors.xml` (colorPrimary/colorPrimaryDark/colorAccent/splashBackground)، `values-night/colors.xml`، `styles.xml` مطابق قالب Capacitor، `SystemBars.insetsHandling = "css"` و `viewport-fit=cover` برای edge-to-edge.

### پوستهٔ وب تزریق‌شده (`www/__native/`)

- **`safe-area.css`** — متغیرهای امن ترکیب `env(safe-area-inset-*)` و `--safe-area-inset-*` کپسیتور؛ برای اپ‌هایی که خودشان safe-area ندارند (`arshad-it-offline` و…) به‌طور خودکار `padding` امن روی body اعمال می‌شود (`data-mehdi-safe-auto="1"`).
- **`back-handler.js`** — دکمهٔ بازگشت اندروید اپ را نمی‌بندد: `<dialog open>` را می‌بندد، رویداد `mehdi:back` (cancelable) می‌فرستد، `[data-mehdi-back]` را کلیک می‌کند، `Escape` می‌فرستد، در صورت وجود تاریخچه `history.back()` می‌زند و در نهایت `App.minimizeApp()`. در پوستهٔ نیتیو Service Workerها را هم unregister می‌کند.
- **`mehdi-store.js`** — `MehdiStore`: IndexedDB key/value + collection، مهاجرت خودکار یک‌باره از `localStorage` (مقادیر خام، بدون بازنویسی، idempotent)، fallback به `localStorage` و سپس حافظهٔ موقت، `exportSnapshot/importSnapshot`، آداپتور SQLite (stub مستند). جزئیات: `template/storage/README.md`.
- **`mehdi-sync.js`** — `MehdiSync`: همگام‌سازی اختیاری WebDAV شخصی (GET/PUT یک snapshot با `If-Match`/`If-None-Match` و تشخیص تعارض ETag+updatedAt؛ سیاست‌های `manual`/`newer-wins`/`local-wins`/`remote-wins`) + خروجی/ورودی فایل دستی برای Drive/اشتراک‌گذاری. **پیش‌فرض خاموش، بدون هیچ اعتبارنامه‌ای در کد.** راهنما: `store-kit/SYNC_GUIDE_FA.md`.
- **`app-meta.js`** — `window.MEHDI_APP` (slug، appId، نسخه، دسته، offline/networkAccess، autoSafeArea).

---

## 🏪 کیت انتشار (`store-kit/`)

- **`BAZAAR_MYKET_GUIDE.md`** — از ساخت keystore و GitHub Secrets تا آپلود در پیشخوان بازار و پنل مایکت، نکات targetSdk/نسخه‌گذاری، ذخیره‌سازی/حریم خصوصی و عیب‌یابی.
- **`store-listings-top6.json`** — عنوان (≤۳۰ نویسه)، توضیح کوتاه (≤۸۰ نویسه)، توضیح کامل، کلمات کلیدی، دسته و ایدهٔ اسکرین‌شات برای ۶ اپ اول.
- **`privacy-policy-fa.html`** — صفحهٔ مستقل و مینیمال فارسی RTL (سبک Swiss Paper، بدون منبع خارجی، بدون اسکریپت) با جملهٔ کلیدی «هیچ داده‌ای به سرور توسعه‌دهنده ارسال نمی‌شود»؛ روی GitHub Pages بگذارید و لینک بدهید.
- **`SYNC_GUIDE_FA.md`** — راه‌اندازی WebDAV شخصی (Nextcloud/ownCloud)، نکتهٔ CORS/`CapacitorHttp`، روش فایل دستی و Google Drive appDataFolder.

---

## ✅ وضعیت تأیید (صادقانه، همین بسته)

**در این محیط (بدون Android SDK و JDK) چه چیزی واقعاً اجرا و تأیید شد:**

1. `node scripts/prepare-app.mjs --slug …` روی **هر شش اپ top6** از روی خروجی‌های واقعی `work/deliverables/` (expense-ledger-fa، movies-list-fa، pmbok8-offline، arshad-it-offline، fa-invoice، triple-calendar) + `mehdi-apps-sleek-icons.zip` اجرا شد: ۰ مسیر محلی خراب، ۱۵ PNG آیکون + ۲۲ PNG splash در هر بیلد، تزریق `__native` و `viewport-fit=cover`.
2. تست منفی: یک اپ نمونه با `missing.css`/`missing.png` عمداً با کد خروج ۱ و فهرست دقیق ارجاع‌های خراب رد شد.
3. **`cap add android` + overlay اندروید + `cap sync android`** برای `expense-ledger-fa` با Node 22 واقعاً اجرا شد؛ پروژهٔ اندروید با `applicationId = ir.mehdiaskari.expenseledgerfa`، `MainActivity` در پکیج درست، `versionCode 1`/`versionName "1.0.0"`، `strings.xml` فارسی، منیفست بدون مجوز، و دارایی‌های `assets/public/__native/*` ساخته شد. (خطای `os.userInfo` مربوط به نبود `/etc/passwd` در این کانتینر، فقط در `node_modules` همان بیلد موقت وصله شد؛ ربطی به کد کارخانه ندارد.)
4. منطق امضا: با Secrets ساختگی (فقط برای تست پچ) بلوک `signingConfigs.release` در `app/build.gradle` درست تزریق شد و در پایان `keystore.properties` و `.signing/` پاک شدند؛ در نبود Secrets، هشدار واضح و سوییچ به `assembleDebug` (fallback) مشاهده شد.
5. `node tests/sync.test.mjs` → **۲۱ تست موفق** (ETag/If-Match/If-None-Match/412، تعارض دستی، newer-wins/local-wins/remote-wins، فایل دستی، عدم درز `sync:state`).
6. `python3 tests/store.playwright.py` (Chromium) → **۲۳ تست موفق** (مهاجرت یک‌بارهٔ localStorage، عدم بازنویسی، CRUD، collection، snapshot، fallback localStorage/حافظه، fallback از SQLite stub، صفر خطای JS).
7. `store-kit/privacy-policy-fa.html` در Chromium: `dir=rtl`، بدون سرریز افقی در ۳۹۰px، ۹ بخش، بدون اسکریپت/منبع خارجی، صفر خطا/درخواست ناموفق، حالت تیرهٔ سالم.
8. YAML ورک‌فلو با PyYAML، همهٔ JSONها و XMLهای قالب/خروجی با ElementTree پارس شدند؛ `validate-factory.mjs` پاس شد؛ هیچ راز/کلید/توکنی در فایل‌ها نیست.

**چه چیزی در GitHub Actions کامپایل می‌شود (نه در این کانتینر):**

- کامپایل واقعی Gradle و ساخت فایل `.apk` امضاشده نیازمند Android SDK (platform 36 + build-tools 36.0.0) و JDK 21 است که در این محیط نصب نیستند؛ بنابراین **هیچ APK امضاشده‌ای در اینجا ساخته نشده** و این بسته ادعای آن را ندارد. پس از push به ریپو، workflow همین مراحل را روی `ubuntu-latest` با Node 22، JDK 21 و Android SDK انجام می‌دهد و APK + SHA-256 را به‌عنوان Artifact می‌دهد.
- `apksigner verify` هم در workflow (پس از نصب build-tools) روی APK release اجرا می‌شود.

**تفاوت عمدی با متن اولیهٔ سفارش:** سفارش JDK 17 را گفته بود، اما Capacitor 8 (که `minSdk 24` و `targetSdk 35` و Node 22 را می‌دهد) برای `sourceCompatibility = Java 21` به **JDK 21** نیاز دارد؛ بنابراین workflow JDK 21 نصب می‌کند. اگر حتماً JDK 17 لازم است باید به Capacitor 6/7 (با targetSdk پایین‌تر) برگشت که با الزام `targetSdk = 35` سفارش نمی‌خواند.

---

## 🧪 اجرای تست‌ها

```bash
cd apk-factory
node tests/sync.test.mjs                # بدون وابستگی، ۲۱ تست
python3 tests/store.playwright.py       # نیازمند playwright پایتون + Chromium
node scripts/validate-factory.mjs
```

---

## 🔐 امنیت

- هیچ keystore، رمز، توکن یا کلیدی در این بسته نیست (اسکن خودکار در `validate-factory.mjs`).
- رمزها فقط از طریق GitHub Secrets وارد می‌شوند؛ فایل keystore موقت روی رانر پس از بیلد پاک می‌شود.
- `.gitignore` فایل‌های `*.jks`، `*.keystore`، `*.b64`، `keystore.properties`، `.signing/`، `build/` را حذف می‌کند.
- `mehdi-sync.js` پیش‌فرض خاموش است، هیچ URL/رمز پیش‌فرضی ندارد و فقط به سرور شخصی خود کاربر وصل می‌شود.

## 📄 لایسنس

MIT — مهدی عسکری · https://mehdiaskari.ir

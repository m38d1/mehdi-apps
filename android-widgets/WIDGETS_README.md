# 📱 کیت ویجت‌های صفحهٔ خانهٔ اندروید — mehdi-apps

> قالب آمادهٔ ویجت اندرویدی برای **۴ اپ پرکاربرد** `m38d1/mehdi-apps`، هم‌راستا با زبان طراحی مصوب **Swiss Paper** (روشن) / **Obsidian Calm** (تیره) و لهجه‌های ۶ پالت `[data-accent]`؛ آمادهٔ انداختن در پروژه‌های Capacitor کارخانهٔ `mehdi-apps-apk-factory/`.
>
> خروجی بسته: `work/deliverables/mehdi-apps-android-widgets.zip`

---

## ۱. در یک نگاه

| اپ (slug) | appId | اندازه‌ها | اکسنت روشن → تیره | محتوای ویجت | دکمهٔ deep-link |
|---|---|---|---|---|---|
| `expense-ledger-fa` دخل‌وخرج ماهانه | `ir.mehdiaskari.expenseledgerfa` | ۲×۲ و ۴×۲ | Cobalt `#2563EB` → `#60A5FA` | خرج امروز + بودجهٔ باقی‌ماندهٔ ماه + نوار مصرف | `+ ثبت هزینه` → `…://widget/add` |
| `triple-calendar` تقویم سه‌گانه | `ir.mehdiaskari.triplecalendar` | ۲×۲ و ۴×۲ | Amber `#D97706` → `#FBBF24` | روز بزرگ شمسی + خط میلادی و قمری + یادداشت رویداد | — (لمس کارت = باز کردن اپ) |
| `pmbok8-offline` راهنمای PMBOK ۸ | `ir.mehdiaskari.pmbok8offline` | ۴×۲ | Indigo `#4F46E5` → `#818CF8` | تسلط کلی ٪ + فرآیندهای خوانده‌شده از ۴۰ + زنجیرهٔ روزها | `ادامه مطالعه` → `…://widget/continue` |
| `arshad-it-offline` معلم آفلاین ارشد IT | `ir.mehdiaskari.arshaditoffline` | ۴×۲ | Indigo `#4F46E5` → `#818CF8` | کارت‌های سررسید لایتنر + زنجیره + نوار پیشرفت هفته | `شروع ۱۰ دقیقه‌ای` → `…://widget/quick` |

- تاریخ‌های تقویم **نیتیو و داخل خود ویجت** محاسبه می‌شوند (شمسی: الگوریتم jalaali-js، قمری: حسابی/جدولی — دقیقاً همان خروجی اپ)؛ ویجت حتی وقتی اپ باز نشده باشد درست است.
- برای بقیهٔ ویجت‌ها، اپ snapshot سبک JSON را با `widget-bridge.js` می‌فرستد و ویجت آن را از `SharedPreferences` می‌خواند؛ **نبودِ داده همیشه به پیش‌فرض امن** («—»، «بدون بودجه»، ۰٪) می‌رسد، نه خطا.
- **هیچ دادهٔ واقعی کاربر یا رمزی در قالب‌ها هاردکد نشده است.** فقط مقدارهای نمایشی پیش‌نمایش‌ها (مثل «۱۲۵٬۰۰۰») ساختگی‌اند.

---

## ۲. پیش‌نمایش‌ها (`previews/`)

همه با HTML/Chromium در مقیاس **2x** (روی پس‌زمینهٔ شبیه صفحهٔ خانه) رندر شده‌اند و آینهٔ چیدمان XML هستند:

- `widgets-overview-poster.png` — پوستر مرور هر ۴ اپ در روشن و تیره (کپی: `work_widgets/widgets-overview-poster.png`)
- `expense-ledger-fa-small-light.png` / `-small-dark.png` / `-medium-light.png` / `-medium-dark.png`
- `triple-calendar-small-light.png` / `-small-dark.png` / `-medium-light.png` / `-medium-dark.png`
- `pmbok8-offline-medium-light.png` / `-medium-dark.png`
- `arshad-it-offline-medium-light.png` / `-medium-dark.png`
- `preview.html` + `fonts/Vazirmatn-*.ttf` — منبع پوستر (خودکفا و آفلاین)

> ⚠️ این‌ها ماکاپ HTML هستند، نه اسکرین‌شات از ویجت روی اندروید؛ چون JDK/Android SDK در محیط ساخت نبود و APKی ساخته نشد (بخش ۱۲).

---

## ۳. ساختار بسته

```
mehdi-apps-android-widgets/
├── WIDGETS_README.md               ← همین راهنما
├── bridge/
│   ├── widget-bridge.js            ← پل JS (صفر وابستگی؛ در PWA بدون خطا no-op)
│   ├── MehdiWidgetsPlugin.kt       ← پلاگین Capacitor («MehdiWidgets»: push/clear/get)
│   └── MainActivity.java           ← نسخهٔ جایگزین با registerPlugin(MehdiWidgetsPlugin.class)
├── tools/
│   └── install-widget.mjs          ← نصب یک‌دستوری روی بیلد آمادهٔ کارخانه (Node 20+)
├── widgets/<slug>/
│   ├── WidgetProvider.kt           ← AppWidgetProvider(ها) + (برای تقویم) ریاضی تقویم
│   ├── WidgetStore.kt              ← خواندن SharedPreferences + ارقام فارسی
│   ├── manifest-receivers.xml      ← بلوک <receiver>ها ({{APP_ID}} جای‌نگهدار است)
│   ├── adapter/<slug>-widget-adapter.js    ← ساخت snapshot از دادهٔ خود اپ
│   ├── adapter/<slug>-widget-actions.js    ← واکنش به دکمهٔ ویجت (deep-link)
│   └── res/
│       ├── layout/widget_<slug>_small|medium.xml      ← RemoteViews
│       ├── xml/widget_<slug>_small|medium_info.xml    ← AppWidgetProviderInfo
│       ├── drawable/widget_{bg,btn,badge,bar}_<slug>.xml
│       ├── values/widget_colors.xml  · values/widget_strings.xml
│       └── values-night/widget_colors.xml             ← پوستهٔ تیره
└── previews/ …
```

کلاس‌های Provider:

| اسلاگ | ۲×۲ | ۴×۲ |
|---|---|---|
| `expense-ledger-fa` | `ExpenseLedgerWidgetProvider` | `ExpenseLedgerWidgetWideProvider` |
| `triple-calendar` | `TripleCalendarWidgetProvider` | `TripleCalendarWidgetWideProvider` |
| `pmbok8-offline` | — | `PmbokWidgetProvider` |
| `arshad-it-offline` | — | `ArshadWidgetProvider` |

هر اندازه receiver جدا لازم دارد (اندروید برای هر receiver فقط یک `android.appwidget.provider` می‌پذیرد)؛ به همین دلیل برای اپ‌های دو‌اندازه دو کلاس (زیرکلاس یک Base مشترک در همان `WidgetProvider.kt`) و دو receiver داریم.

---

## ۴. زبان طراحی

| نقش | روشن (Swiss Paper) | تیره (Obsidian Calm) |
|---|---|---|
| سطح کارت `widget_surface` | `#FFFFFF` | `#12161C` |
| خط مویی `widget_stroke` | `#E8E5DE` | ۸٪ سفید (`#14FFFFFF`) |
| جوهر `widget_ink` | `#141413` | `#F2F4F7` |
| متن ثانویه `widget_ink_soft` | `#3F3F3A` | `#C7D0DC` |
| متن خاموش `widget_muted` | `#6B6B66` | `#8A94A6` |
| مسیر نوار `widget_track` | `#EAE7E0` | ۸٪ سفید |
| جداکننده `widget_divider` | `#ECE9E2` | ۶٪ سفید |
| خطر (بیش از بودجه) `widget_danger` | `#B42318` | `#FF8F87` |

لهجهٔ هر اپ (`widget_accent` / `widget_accent_text` / `widget_accent_soft` / `widget_on_accent`) از همان سیستم `[data-accent]`:

| اپ | اکسنت روشن | متن/نشان روشن | اکسنت تیره | متن/نشان تیره |
|---|---|---|---|---|
| `expense-ledger-fa` | `#2563EB` | `#1D4ED8` · soft `#E9EFFD` | `#60A5FA` | `#93C5FD` · soft `#1E2D40` |
| `triple-calendar` | `#D97706` | `#B45309` · soft `#FBF0E4` | `#FBBF24` | `#FCD34D` · soft `#37311D` |
| `pmbok8-offline` / `arshad-it-offline` | `#4F46E5` | `#4338CA` · soft `#EDEDFC` | `#818CF8` | `#A5B4FC` · soft `#252A41` |

- کارت‌ها: گوشهٔ **۲۴dp**، خط ۱dp، بدون سایهٔ سنگین؛ دکمهٔ کپسولی ۱۴dp؛ نشان مونوگرام ۷dp.
- فقط ویوهای مجاز `RemoteViews` به‌کار رفته: `LinearLayout`، `FrameLayout`، `TextView`، `ProgressBar`. همهٔ ریشه‌ها `android:layoutDirection="rtl"` دارند و از `marginStart/End` منطقی استفاده شده.
- همهٔ نام‌های منبع با `widget_` و شناسه‌ها با `wgt_` شروع می‌شوند تا با منابع موجود اپ تداخل نکنند؛ رنگ‌ها در `values/widget_colors.xml` جدا از `colors.xml` کارخانه‌اند.
- فونت: `sans-serif` سیستم (بدون دارایی اضافه). اگر Vazirmatn نیتیو خواستید: دو فایل TTF اپ را در `res/font/` بگذارید (فقط API ۲۶+ / `@font/vazirmatn`) و `android:fontFamily="sans-serif"` را عوض کنید — برای minSdk 24 عمداً از سیستم استفاده شده تا بیلد قطعی بماند.

---

## ۵. قرارداد داده (payload)

محل ذخیره: `SharedPreferences` با نام **`mehdi_widgets`**، کلید **`snap:<slug>`**، مقدار = یک شیء JSON. همهٔ فیلدها اختیاری‌اند؛ هر کدام نبود → مقدار پیش‌فرض امن.

### `expense-ledger-fa`
| فیلد | نوع | توضیح |
|---|---|---|
| `todayDate` | `"YYYY-MM-DD"` | تاریخ امروزِ لحظهٔ ساخت snapshot؛ اگر با امروز فرق کند، خرج امروز «—» نشان داده می‌شود |
| `todayAmount` | string | خرج امروزِ قالب‌بندی‌شده (مثل `۱۲۵٬۰۰۰`) |
| `monthLabel` | string | `دی ۱۴۰۵` |
| `hasBudget` | bool | بودجه‌ای برای دسته‌های خرجی تعریف شده؟ |
| `remainingAmount` | string | قدرمطلق باقی‌مانده (قالب‌بندی‌شده) |
| `budgetPercent` | int | درصد مصرف ماه (ممکن است > ۱۰۰ باشد؛ نوار تا ۱۰۰ کلیپ می‌شود) |
| `overBudget` | bool | باقی‌مانده منفی است؟ → برچسب «بیش از بودجه» و رنگ خطر |

### `triple-calendar`
| فیلد | نوع | توضیح |
|---|---|---|
| `hijriOffset` | int ‎−۲..+۲ | همان «تنظیم قمری» اپ (`tcal:hijriOffset`) |
| `eventText` | string | یادداشت «رویداد بعدی/مناسبت»؛ خالی → این خط `GONE` می‌شود |

### `pmbok8-offline`
| فیلد | نوع | توضیح |
|---|---|---|
| `percent` | int 0..100 | تسلط کلی (فرمول `mastery()` اپ: ۰٫۴۵ فرآیند + ۰٫۳۰ کارت جعبهٔ ۴/۵ + ۰٫۲۵ بهترین آزمون) |
| `learned` / `total` | int | فرآیندهای خوانده‌شده / کل (پیش‌فرض total = ۴۰) |
| `streak` | int | روزهای پیوستهٔ فعالیت |

### `arshad-it-offline`
| فیلد | نوع | توضیح |
|---|---|---|
| `dueCards` | int | کارت‌های سررسید + کارت‌های جدید ندیده (مثل `cardsDueCount()` اپ) |
| `weekDays` / `weekSpan` | int | روزهای فعال این هفتهٔ ایرانی (شنبه تا جمعه) / ۷ |
| `weekPercent` | int | درصد پیشرفت هفته |
| `streakDays` | int | روزهای پیوستهٔ مطالعه |

> در پوشهٔ `adapter/` هر ویجت، اسکریپت آماده‌ای هست که همین snapshot را از **همان localStorage و گلوبال‌های خود اپ** می‌سازد (کلیدها در بالای هر فایل مستند شده‌اند). اگر ساختار دادهٔ اپ عوض شد، فقط adapter را به‌روز کنید.

---

## ۶. پل جاوااسکریپت (`bridge/widget-bridge.js`)

بدون وابستگی، ES5، سازگار با `file://` و WebView قدیمی. در هر صفحه یک گلوبال می‌سازد: `window.MehdiWidgetBridge`.

| متد | کار |
|---|---|
| `push(slug, payload)` → Promise | `payload` را به پلاگین نیتیو می‌دهد (`MehdiWidgets.push`) و ویجت‌ها را تازه می‌کند. خروجی نیتیو: `{ok:true, mode:'native', refreshed:<n>}` |
| `bind(slug, provider, {intervalMs})` | `provider()` را در شروع، هر `intervalMs` (پیش‌فرض ۱۵٬۰۰۰)، هنگام مخفی شدن اپ (`visibilitychange`) و `pagehide` صدا می‌زند و فقط اگر خروجی عوض شده بود push می‌کند. خروجی: `{ flush(), sync(), stop() }` |
| `onAction([slug,] handler)` | شنوندهٔ دکمه‌های deep-link ویجت؛ `handler({slug, action})`. خروجی: تابع لغو اشتراک |
| `lastSnapshot(slug)` | آخرین snapshot (حافظه یا `localStorage: mehdi:widget:<slug>`) — دیباگ |
| `parseWidgetUrl(url)` | تجزیهٔ `ir.mehdiaskari.<x>://widget/<action>` (فقط اسکیم همین اپ) |
| `simulateAction(action)` | دیباگ: همان اثر لمس دکمهٔ ویجت |

**رفتار بدون Capacitor (PWA/مرورگر معمولی):** هیچ خطایی پرتاب نمی‌شود؛ `push` مقدار `{ok:false, mode:'fallback', reason:'native-unavailable'}` برمی‌گرداند، snapshot را در `localStorage` نگه می‌دارد و رویداد `mehdi:widget-push` را پخش می‌کند. اگر پلاگین نیتیو خطا بدهد: `reason:'native-error'`.

**رویدادها:** `mehdi:widget-push` (جزئیات: `{slug, payload, savedAt}`) و `mehdi:widget-action` (جزئیات: `{slug, action}`). اگر action پیش از ثبت شنونده برسد (cold start)، تا ثبت اولین شنونده بافر و بعد تحویل می‌شود.

### پلاگین Capacitor (`MehdiWidgetsPlugin.kt`)
- `push({slug, payload})` → نوشتن در `SharedPreferences` و ارسال broadcast صریح `ACTION_APPWIDGET_UPDATE` به receiver(های) همان slug (با خواندن متادیتای `ir.mehdiaskari.widget.slug` از منیفست؛ بدون کد اختصاصی هر اپ). خروجی: `{ok, refreshed, key}`.
- `clear({slug})` → حذف snapshot (ویجت به حالت پیش‌فرض امن برمی‌گردد).
- `get({slug})` → خواندن مقدار خام (دیباگ).
- ثبت: در `MainActivity.java` پیش از `super.onCreate` → `registerPlugin(MehdiWidgetsPlugin.class);`

### deep-link
`PendingIntent` دکمه‌ها `Intent(context, MainActivity::class.java)` با `ACTION_VIEW` و `data = "<appId>://widget/<action>"` است؛ Capacitor رویداد `appUrlOpen` (و برای cold start `App.getLaunchUrl()`) را می‌دهد و `widget-bridge.js` آن را به رویداد `mehdi:widget-action` تبدیل می‌کند. اسکیم باید در منیفست ثبت نشود چون Intent صریح است.

---

## ۷. نصب سریع در بیلد آماده (`tools/install-widget.mjs`)

برای بیلدی که `prepare-app.mjs` ساخته است (خروجی پیش‌فرض `apk-factory/build/<slug>/`):

```bash
# از ریشهٔ بستهٔ کیت (کنار apk-factory و apps):
node tools/install-widget.mjs --slug expense-ledger-fa \
  --factory ../apk-factory --apps-root ../apps --icons-root ../mehdi-apps-sleek-icons
```

اسکریپت (صفر وابستگی، Node 20+):
1. `scripts/prepare-app.mjs` کارخانه را اجرا می‌کند (مگر `--skip-prepare`).
2. `MehdiWidgetsPlugin.kt` و `MainActivity.java` و `widgets/<slug>/*.kt` را با جای‌گذاری `{{APP_ID}}` در `android-overlay/app/src/main/java/<appId>/…` می‌گذارد.
3. `widgets/<slug>/res/**` را در `android-overlay/app/src/main/res/` کپی می‌کند.
4. `<receiver>`ها را پیش از `</application>` به `android-overlay/app/src/main/AndroidManifest.xml` اضافه می‌کند (idempotent).
5. `widget-bridge.js`، `widget-adapter.js` و `widget-actions.js` را در `www/__native/` می‌گذارد و سه `<script defer>` را پیش از `</head>` به `www/index.html` تزریق می‌کند.
6. پیام بعدی: `node scripts/build-android.mjs --slug <slug> --build-type debug` — **پس از فعال بودن پلاگین Kotlin** (بخش ۸.۱).

> اگر دوباره `prepare-app.mjs` را اجرا کنید، پوشهٔ overlay از نو ساخته می‌شود؛ این اسکریپت را هم دوباره اجرا کنید (یا مسیر ۸ را برای ادغام دائمی در کارخانه به‌کار ببرید).

---

## ۸. ادغام دائمی در کارخانه (برای CI/GitHub Actions)

چون هر اجرای workflow از قالب‌های `template/` بیلد را از صفر می‌سازد، برای اینکه ویجت‌ها در APKهای CI هم باشند این ۵ ویرایش را در `apk-factory/` انجام دهید (فقط برای اسلاگ‌های دارای پوشهٔ widgets؛ بقیهٔ ۲۷ اپ دست‌نخورده می‌مانند):

### ۸.۱ فعال کردن Kotlin (لازم است، قالب Capacitor جاواست)
در `android/app/build.gradle` (خروجی `cap add`) این پلاگین لازم است. دو خط را در `apk-factory/scripts/build-android.mjs` و داخل تابع `patchAppBuildGradle` (بعد از جای‌گذاری نسخه) تزریق کنید:

```js
  // --- mehdi widgets: فعال‌سازی Kotlin برای WidgetProvider/پلاگین ---
  if (!g.includes("apply plugin: 'kotlin-android'")) {
    g = g.replace(/apply plugin: 'com\.android\.application'/, "apply plugin: 'com.android.application'\napply plugin: 'kotlin-android'");
  }
  if (!/kotlinOptions\s*\{/.test(g)) {
    g = g.replace(/android\s*\{/, "android {\n    kotlinOptions { jvmTarget = '21' }");
  }
```

و در همان فایل، پس از `cap add android` (قبل از `copyOverlay`)، کلاس‌پث Kotlin را به `android/build.gradle` اضافه کنید:

```js
  const rootGradlePath = path.join(androidDir, 'build.gradle');
  if (fs.existsSync(rootGradlePath)) {
    let rg = fs.readFileSync(rootGradlePath, 'utf8');
    if (!rg.includes('kotlin-gradle-plugin')) {
      rg = rg.replace(/dependencies\s*\{/, "dependencies {\n        classpath 'org.jetbrains.kotlin:kotlin-gradle-plugin:2.1.20'");
      fs.writeFileSync(rootGradlePath, rg, 'utf8');
    }
  }
```

> اگر قالب Capacitor 8 شما در `android/build.gradle` از سبک جدید `plugins { … }` استفاده می‌کند: به‌جای `classpath`، در همان بلوک `id 'org.jetbrains.kotlin.android' version '2.1.20' apply false` بگذارید و در `app/build.gradle` خط `id 'org.jetbrains.kotlin.android'` را به بلوک `plugins` اضافه کنید. نسخهٔ Kotlin در این محیط تست نشده (JDK نصب نیست)؛ ۲٫۱٫۲۰ با AGP 8.x سازگار است.

### ۸.۲ کپی فایل‌های ویجت در `prepare-app.mjs`
این مسیرها را در `apk-factory/template/` بسازید:

```
template/android/widgets/<slug>/      ← محتوای widgets/<slug>/ (res/ + *.kt + adapter/ + manifest-receivers.xml)
template/android/bridge/              ← bridge/MehdiWidgetsPlugin.kt و bridge/MainActivity.java
template/www/widgets/<slug>/          ← bridge/widget-bridge.js (با همین نام) + adapter/<slug>-widget-adapter.js (نام: widget-adapter.js)
                                         + adapter/<slug>-widget-actions.js (نام: widget-actions.js)
```

سپس در `scripts/prepare-app.mjs`، بلافاصله **پس از** `writeOut('variables.gradle', …)` این قطعه را اضافه کنید:

```js
  // --- mehdi android widgets ---
  const widgetDir = path.join(FACTORY_ROOT, 'template', 'android', 'widgets', app.slug);
  if (fs.existsSync(widgetDir)) {
    const widgetRes = path.join(widgetDir, 'res');
    if (fs.existsSync(widgetRes)) copyDirAll(widgetRes, path.join(resRoot), { n: 0 });

    const javaPkgDir = path.join(overlayDir, 'app', 'src', 'main', 'java', ...app.appId.split('.'));
    const ktOut = path.join(javaPkgDir, 'widgets');
    fs.mkdirSync(ktOut, { recursive: true });
    for (const f of walk(widgetDir).filter((x) => x.endsWith('.kt'))) {
      fs.writeFileSync(path.join(ktOut, path.basename(f)),
        fs.readFileSync(f, 'utf8').replace(/\{\{APP_ID\}\}/g, app.appId), 'utf8');
    }
    for (const name of ['MehdiWidgetsPlugin.kt', 'MainActivity.java']) {
      const src = path.join(FACTORY_ROOT, 'template', 'android', 'bridge', name);
      if (fs.existsSync(src)) fs.writeFileSync(path.join(javaPkgDir, name),
        fs.readFileSync(src, 'utf8').replace(/\{\{APP_ID\}\}/g, app.appId), 'utf8');
    }

    const mfPath = path.join(overlayDir, 'app', 'src', 'main', 'AndroidManifest.xml');
    const recFile = path.join(widgetDir, 'manifest-receivers.xml');
    if (fs.existsSync(recFile)) {
      let mf = fs.readFileSync(mfPath, 'utf8');
      if (!mf.includes('ir.mehdiaskari.widget.slug')) {
        const block = fs.readFileSync(recFile, 'utf8')
          .replace(/<\?xml[^>]*\?>\s*/g, '')
          .split('\n').filter((l) => !l.trim().startsWith('<!-- mehdi-widget-receivers')).join('\n')
          .replace(/<widget-receivers[^>]*>\s*/g, '').replace(/<\/widget-receivers>\s*/g, '')
          .replace(/\{\{APP_ID\}\}/g, app.appId).trimEnd()
          .split('\n').map((l) => (l.trim() ? '        ' + l : l)).join('\n');
        mf = mf.replace('</application>', block + '\n    </application>');
        fs.writeFileSync(mfPath, mf, 'utf8');
      }
    }
  }
```

### ۸.۳ تزریق اسکریپت‌های پل در `index.html` (فقط اپ‌های دارای ویجت)
در `scripts/prepare-app.mjs`، بین `html = native.html;` و `fs.writeFileSync(indexPath, html, 'utf8');` بگذارید:

```js
  // --- mehdi widgets: اسکریپت‌های پل (فقط اگر template/www/widgets/<slug> باشد) ---
  const wWeb = path.join(FACTORY_ROOT, 'template', 'www', 'widgets', app.slug);
  if (fs.existsSync(wWeb) && !html.includes('./__native/widget-bridge.js')) {
    const names = ['widget-bridge.js', 'widget-adapter.js', 'widget-actions.js']
      .filter((f) => fs.existsSync(path.join(wWeb, f)));
    for (const f of names) fs.copyFileSync(path.join(wWeb, f), path.join(nativeDir, f));
    const tags = names.map((f) => `  <script src="./__native/${f}" defer data-mehdi-widget="1"></script>`).join('\n');
    html = html.replace(/<\/head\s*>/i, `\n  <!-- mehdi android widgets -->\n${tags}\n</head>`);
  }
```

(اعتبارسنجی مسیرهای محلی `prepare-app` بعد از این مرحله اجرا می‌شود و فایل‌ها در `www/__native` هستند، پس ارجاعی گم نمی‌شود.)

### ۸.۴ `AndroidManifest.xml` — receiverها
اگر مسیر ۸.۲ را می‌روید، خودکار است. برای ادغام دستی: محتوای داخل `<widget-receivers>` در `widgets/<slug>/manifest-receivers.xml` را (بدون خودِ آن پوشش) پیش از `</application>` در `template/android/AndroidManifest.xml.tmpl` بگذارید و `{{APP_ID}}` را با appId اپ عوض کنید. هر receiver دارای:
```xml
<intent-filter><action android:name="android.appwidget.action.APPWIDGET_UPDATE" /></intent-filter>
<meta-data android:name="android.appwidget.provider" android:resource="@xml/widget_…_info" />
<meta-data android:name="ir.mehdiaskari.widget.slug" android:value="<slug>" />
```
است؛ متادیتای `slug` همان چیزی است که پلاگین با آن receiver را پیدا می‌کند.

### ۸.۵ `MainActivity` و پلاگین
`bridge/MainActivity.java` نسخهٔ جایگزین فایل تولیدشدهٔ `cap add` است (فقط یک خط `registerPlugin(MehdiWidgetsPlugin.class);` اضافه دارد). مسیر ۸.۲ آن را در overlay می‌گذارد و `build-android` (که overlay را بعد از `cap add` کپی می‌کند) فایل تولیدشده را با آن عوض می‌کند. نیازی به تغییر `capacitor.config.json` نیست.

**چک‌لیست بعد از ادغام:** یک بیلد `--stage prepare` بگیرید و مطمئن شوید `android/app/src/main/java/<appId>/widgets/WidgetProvider.kt` و `res/layout/widget_*` و receiverها در منیفست هستند؛ سپس `build-android.mjs --slug <slug> --build-type debug` روی ماشینی با JDK 21 + Android SDK 36.

---

## ۹. دکمه‌های deep-link

| اسلاگ | action | آدرس | کاری که اسکریپت actions انجام می‌دهد |
|---|---|---|---|
| `expense-ledger-fa` | `add` | `ir.mehdiaskari.expenseledgerfa://widget/add` | `#plus` (دکمهٔ + اپ) را کلیک می‌کند → برگهٔ «تراکنش جدید» |
| `pmbok8-offline` | `continue` | `ir.mehdiaskari.pmbok8offline://widget/continue` | `location.hash = '#/quickstart'` (جلسهٔ ۱۰ دقیقه‌ای روزانه) |
| `arshad-it-offline` | `quick` | `ir.mehdiaskari.arshaditoffline://widget/quick` | `#/quick` و پس از ۱۸۰ms کلیک روی `[data-action="quick-start"]` |
| `triple-calendar` | — | — | لمس کارت فقط اپ را باز می‌کند |

برای تغییر هدف، فقط `adapter/<slug>-widget-actions.js` را ویرایش کنید. اگر می‌خواهید اپ روی لمس کارت هم مسیر خاصی برود، کافی است در `WidgetProvider.kt` به‌جای `openIntent(context, null)` مثلاً `openIntent(context, "continue")` بگذارید.

---

## ۱۰. به‌روزرسانی و چرخهٔ عمر

- `updatePeriodMillis`: برای `expense-ledger-fa` و `triple-calendar` = **۱٬۸۰۰٬۰۰۰** (۳۰ دقیقه؛ کمترین مقدار مجاز اندروید) تا تاریخ/روز عوض شود؛ برای `pmbok8-offline` و `arshad-it-offline` = **۰** (فقط با push اپ یا افزودن ویجت به‌روز می‌شوند).
- پس از هر `push`، پلاگین broadcast صریح می‌فرستد و `onUpdate` ویجت‌های همان slug اجرا می‌شود (حتی اگر اپ بسته شده باشد).
- `onAppWidgetOptionsChanged` هم پیاده شده تا با تغییر اندازه، لایهٔ مناسب (۲×۲ یا ۴×۲) دوباره انتخاب شود (آستانه: عرض ≥ ۲۲۰dp).
- خرج «امروز» در ویجت دودمانی نیست: اگر snapshot دیروز هنوز برسد، `todayDate` با امروز مقایسه و «—» نشان داده می‌شود.
- `minSdk 24`، `targetSdk 35`، `compileSdk 36` (هم‌راستا با `apps-config.json`)؛ APIهای ۳۱+ (`previewLayout`، `targetCellWidth/Height`، `description`) فقط روی لانچرهای جدید اثر دارند و روی قدیمی‌ترها نادیده گرفته می‌شوند.

---

## ۱۱. عیب‌یابی

| نشانه | علت و راه‌حل |
|---|---|
| `MehdiWidgets` در JS نیست / `reason:'native-unavailable'` در اپ نیتیو | پلاگین ثبت نشده: `MainActivity.java` جایگزین در overlay هست؟ `registerPlugin(MehdiWidgetsPlugin.class)`؟ Kotlin در Gradle فعال است؟ |
| بیلد در `compileDebugKotlin` یا «Unresolved reference: R» | جای‌نگهدار `{{APP_ID}}` در فایل‌های `.kt` عوض نشده؛ از `install-widget.mjs` یا کد ۸.۲ استفاده کنید |
| ویجت در لیست ویجت‌ها نیست | receiverها در منیفست نیستند یا `@xml/widget_…_info` جا افتاده؛ `<meta-data android:name="android.appwidget.provider">` را چک کنید |
| ویجت «—» یا ۰ نشان می‌دهد | adapter اجرا نشده یا کلیدهای اپ عوض شده‌اند؛ `MehdiWidgetBridge.lastSnapshot('<slug>')` و `localStorage` اپ را در DevTools چک کنید |
| لمس دکمه فقط اپ را باز می‌کند ولی action اجرا نمی‌شود | `appUrlOpen` نمی‌رسد: مطمئن شوید `Intent` دکمه ACTION_VIEW + data دارد (در `WidgetProvider.kt` درست است)، اسکریپت `widget-actions.js` بار شده و اسکیم با `MEHDI_APP.appId` یکی است؛ در cold start هم بافر پل action را به اولین شنونده می‌دهد |
| نوار پیشرفت برعکس پر می‌شود | `android:gravity="start"` روی `<clip>` در `widget_bar_*.xml` را نگه دارید |
| متن‌ها فارسی ولی چپ‌چین | `android:layoutDirection="rtl"` روی ریشهٔ layout و `marginStart/End` (نه left/right) را حفظ کنید |

---

## ۱۲. چه چیزی واقعاً تأیید شد و چه چیزی نه

**تأیید شده در همین محیط:**
- ✅ اعتبار ساختاری همهٔ **۴۲ فایل XML** با `xml.etree.ElementTree` (صفر خطای parse)، و بررسی تعریف‌بودن همهٔ ارجاع‌های `@layout/@drawable/@color/@string/@xml` درون هر اپ (۱۵۹ ارجاع) و همهٔ `R.id/R.layout/R.string/R.color` در Kotlin (۵۷ ارجاع) — `work_widgets/validate_kit.py`
- ✅ فقط کلاس‌های مجاز `RemoteViews` در لایه‌ها؛ نبود دادهٔ دموی هاردکد در XML؛ ویژگی‌های لازم `AppWidgetProviderInfo`؛ `updatePeriodMillis` مجاز
- ✅ `node --check` روی همهٔ ۹ فایل JS/`.mjs`؛ **۱۱ تست Node** برای پل (fallback، dedupe، parseWidgetUrl، onAction، مسیر نیتیو شبیه‌سازی‌شده، افتادن به fallback با خطای پلاگین) و **۴ تست Chromium واقعی** (fallback + نیتیو ماک + appUrlOpen) — `work_widgets/tests/`
- ✅ **۹ تست Node** برای هر ۴ adapter با دادهٔ واقعی‌شکل روی تاریخ ۲۰۲۷-۰۱-۰۱ (خرج امروز/ماه شمسی/بودجه/بیش‌از‌بودجه/حالت خالی؛ درصد تسلط ۳۶٪ و زنجیرهٔ ۵؛ سررسید ۲۹ از ۳۰ و هفتهٔ شنبه–جمعه ۴ از ۷ = ۵۷٪)
- ✅ **هم‌ارزی ریاضی تقویم**: ترجمهٔ Kotlin (در `tests/test_calendar_math.py` خط‌به‌خط شبیه‌سازی شده) با توابع JS خود اپ `triple-calendar` روی **۳۰ تاریخ** (شامل ۱ ژانویه ۲۰۲۷ → شمسی ۱۴۰۵/۱۰/۱۱ و قمری ۱۴۴۸/۷/۲۲، سال‌های کبیسه و مرزهای نوروز) دقیقاً یکی است
- ✅ **اجرای واقعی نصب**: `tools/install-widget.mjs` روی کپی کارخانه (`prepare-app.mjs` واقعی) برای هر ۴ اسلاگ اجرا شد؛ overlay (Kotlin/Java + res + receiverها در منیفست + تزریق `index.html`) ساخته و بازبینی شد؛ اجرای دوباره idempotent است
- ✅ پیش‌نمایش‌ها با Chromium (2x) رندر و **بازرسی بصری** شدند؛ بازرسی خودکار DOM: صفر سرریز افقی/عمودی، صفر متن بریده‌ناشدهٔ ناخواسته، صفر بیرون‌زدگی از کارت

> جزئیات عددی و دستورهای بازتولید در `QA_REPORT.md` کنار همین فایل است. اسکریپت‌های بررسی در فضای کاری بیرون ZIP‌اند: `work_widgets/validate_kit.py` و `work_widgets/tests/`.

**تأیید نشده (صادقانه):**
- ❌ **کامپایل Kotlin/Java و ساخت APK**: JDK و Android SDK در این محیط نیستند؛ `WidgetProvider.kt`، `WidgetStore.kt`، `MehdiWidgetsPlugin.kt` و `MainActivity.java` فقط از نظر ساختار/ارجاعات بررسی شده‌اند، نه با `kotlinc`/Gradle. کد Kotlin عمداً ساده و بدون الگوهای پیشرفته نوشته شده تا ریسک کامپایل کم باشد، ولی **اولین بیلد واقعی روی ماشین با JDK 21 + Android SDK 36 باید انجام شود**.
- ❌ اجرای واقعی روی لانچر اندروید (اندازهٔ سلول‌ها، رفتار RTL پوستهٔ سازنده، `PendingIntent`، `appUrlOpen` روی دستگاه): فقط از طریق شبیه‌سازی JS و ماکاپ HTML بررسی شده است.
- ❌ نسخهٔ دقیق سازگاری Kotlin/AGP قالب Capacitor 8 (بخش ۸.۱) روی بیلد واقعی آزموده نشده است.
- ❌ ادغام CI (ویرایش‌های ۸.۱–۸.۳) روی `workflow` اجرا نشد؛ معادل محلی آن (۸.۲/۸.۳) با `install-widget.mjs` پوشش داده شد.

---

## ۱۳. منابع طراحی

- توکن‌های `Swiss Paper` / `Obsidian Calm`: `work/theme_v2/overlay/tokens.css` (طراحی v2)
- شش پالت `[data-accent]`: `work_accent_system/poster.html`
- اکسنت Cobalt و کارت‌های `expense-ledger-fa`: `work_ledger_v4/design.css`
- ریاضی تقویم و مدل دادهٔ اپ‌ها: `work/zip-cleanroom/repo/apps/{triple-calendar,pmbok8-offline,arshad-it-offline,expense-ledger-fa}`
- قالب کارخانه و Gradle: `mehdi-apps-apk-factory` (`scripts/prepare-app.mjs`، `scripts/build-android.mjs`، `template/android/*`)

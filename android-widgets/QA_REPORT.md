# QA_REPORT — کیت ویجت‌های اندرویدی mehdi-apps

تاریخ اجرا: ۲۰۲۷-۰۱-۰۱ (Asia/Tehran) · محیط: Node 20.18.1 · Python 3.12 · Chromium (Playwright headless)

> این گزارش فقط چیزهایی را می‌گوید که **واقعاً اجرا شد**. JDK و Android SDK در محیط نبودند؛
> بنابراین **هیچ APKی ساخته و هیچ Kotlin/Javaیی کامپایل نشده است**.

## ۱) اعتبارسنجی ساختاری — `work_widgets/validate_kit.py`

| بررسی | نتیجه |
|---|---|
| پارس همهٔ فایل‌های XML با `xml.etree.ElementTree` | ۴۲ فایل · ۰ خطا |
| ارجاع‌های منابع درون هر اپ (`@layout/@drawable/@color/@string/@xml`) | ۱۵۹ ارجاع · ۰ گمشده |
| ارجاع‌های `R.id/R.layout/R.string/R.color` در Kotlin | ۵۷ ارجاع · ۰ گمشده |
| کلاس‌های به‌کاررفته در layout | فقط `LinearLayout`، `FrameLayout`، `TextView`، `ProgressBar` |
| پیشوند نام منابع و شناسه‌ها | همه `widget_*` / `wgt_*` |
| ویژگی‌های لازم `appwidget-provider` (min/target cell، updatePeriod، preview/initialLayout، resizeMode، category) | همه دارای مقدار · `updatePeriodMillis` یا ۰ است یا ≥ ۱٬۸۰۰٬۰۰۰ |
| `layoutDirection="rtl"` روی ریشهٔ همهٔ layoutها | ✔ (۶ لایه) |
| دادهٔ نمایشی هاردکد در XML | ندارد |
| منبع/شناسهٔ بدون استفاده | ندارد (نوار/دکمه فقط برای اپ‌هایی که لازم دارند ساخته می‌شود) |

## ۲) پل جاوااسکریپت

- `node --check` روی ۹ فایل JS/`.mjs`: همه سالم.
- `work_widgets/tests/test_bridge_node.mjs` — **۱۱ بررسی موفق**:
  fallback بدون Capacitor (بدون throw، `mode:'fallback'`)، ذخیره در `localStorage` و `lastSnapshot`،
  `payload-not-serializable` برای مقدار غیر‌قابل‌سریال‌سازی (BigInt)، `bind()` فقط snapshot تغییریافته را می‌فرستد (`sync`) و `flush()` اجباری،
  `parseWidgetUrl` فقط اسکیم همین اپ، `onAction` با فیلتر slug و لغو اشتراک،
  مسیر نیتیو ماک (`MehdiWidgets.push`، `refreshed`)، `getLaunchUrl` + `appUrlOpen`،
  و افتادن به fallback وقتی پلاگین reject می‌کند.
- `work_widgets/tests/test_bridge_browser.py` — **۴ بررسی موفق در Chromium واقعی** (صفحهٔ `file://`):
  fallback + `CustomEvent`ها، `bind/sync`، `onAction/simulateAction`، و مسیر نیتیو ماک با `appUrlOpen`.

## ۳) Adapterها — `work_widgets/tests/test_adapters_node.mjs` (۹ بررسی موفق)

| اپ | سناریو | نتیجهٔ محاسبه |
|---|---|---|
| `expense-ledger-fa` | ۲ خرج امروز + ۱ خرج در دی + ۱ خرج در آذر + ۱ درآمد + ۱ انتقال؛ بودجهٔ ۵م+۳م | امروز `۱۲۵٬۰۰۰` · باقی‌مانده `۷٬۲۷۵٬۰۰۰` · ۹٪ · بدون بیش‌ازبودجه |
| `expense-ledger-fa` | بودجهٔ ۴۰۰٬۰۰۰+۱۰۰٬۰۰۰ با همان خرج‌ها | `overBudget=true` · باقی‌ماندهٔ مطلق `۲۲۵٬۰۰۰` · درصد خام ۱۴۵ |
| `expense-ledger-fa` | بدون بودجه و یک خرج امروز | `hasBudget=false` · `remainingAmount:"—"` · ۰٪ |
| `triple-calendar` | `tcal:hijriOffset=-1` و رویداد با فاصلهٔ اضافه | `hijriOffset:-1` · متن trimشده |
| `triple-calendar` | آفست نامعتبر `۹` | به ۰ برمی‌گردد · رویداد خالی |
| `pmbok8-offline` | ۱۳ فرآیند از ۴۰، ۶ کارت جعبهٔ ۴ از ۲۰، بهترین آزمون ۵۰٪، فعالیت ۵ روز پیوسته | `percent=36` · `learned=13` · `streak=5` |
| `pmbok8-offline` | storage خالی | ۰٪ · ۰ · ۴۰ · ۰ |
| `arshad-it-offline` | ۳ درس × ۱۰ کارت؛ ۲ کارت سررسید، ۱ کارت آینده؛ فعالیت در ۴ روز هفته | `dueCards=29` · `totalCards=30` · `weekDays=4/7` · `weekPercent=57` · `streakDays=3` |
| `arshad-it-offline` | پیشرفت خالی | همهٔ ۳۰ کارت سررسید · ۰٪ · زنجیره ۰ |

## ۴) ریاضی تقویم — `work_widgets/tests/test_calendar_math.py`

ترجمهٔ Kotlin به‌صورت خط‌به‌خط در پایتون (با همان معنای تقسیم صحیح) بازنویسی و با توابع JS خودِ اپ
`triple-calendar` (`g2d / d2g / d2j / jdToHijri`) روی **۳۰ تاریخ** مقایسه شد: **۱۰۰٪ یکسان** (JDN، میلادی، شمسی، قمری).
نمونه: `2027-01-01` → JDN یکسان، شمسی `1405/10/11`، قمری `1448/7/22`؛ `hijriOffset=+1` → `1448/7/23`.

## ۵) اجرای واقعی نصب — `tools/install-widget.mjs`

روی کپی کارخانه (`work_widgets/integration_test/apk-factory`) و اپ‌های `work/zip-cleanroom/repo/apps` برای هر ۴ اسلاگ:

| اسلاگ | `prepare-app.mjs` | overlay کپی‌شده | receiverها در منیفست | تزریق `index.html` | اجرای دوباره |
|---|---|---|---|---|---|
| `expense-ledger-fa` | ✔ | ۱۱ فایل res + ۴ فایل Kotlin/Java | ۲ receiver (۲×۲ و ۴×۲) | ۳ `<script defer>` | idempotent |
| `triple-calendar` | ✔ | ۹ فایل res + ۴ فایل | ۲ receiver | ۲ `<script>` (بدون actions) | idempotent |
| `pmbok8-offline` | ✔ | ۹ فایل res + ۴ فایل | ۱ receiver | ۳ `<script>` | — |
| `arshad-it-offline` | ✔ | ۹ فایل res + ۴ فایل | ۱ receiver | ۳ `<script>` | — |

- منیفست overlay هر ۴ با `ElementTree` دوباره پارس شد؛ متادیتای `android.appwidget.provider` هر receiver موجود است.
- هیچ `{{APP_ID}}` باقی‌مانده‌ای در فایل‌های نهایی overlay نیست.
- **آنچه اجرا نشد:** `build-android.mjs` (نیازمند `npm install`، `cap add android` و Gradle = شبکه + JDK 21 + Android SDK 36).

## ۶) پیش‌نمایش‌ها — `work_widgets/build_previews.py`

- ۱۲ تصویر 2x (چهار اپ × اندازه‌ها × روشن/تیره) + پوستر `1260×1353` CSS (2520×2706 پیکسل).
- بازرسی خودکار DOM: ۰ سرریز افقی، ۰ سرریز عمودی، ۰ متن بیرون‌زده از کارت، ۰ برش ناخواسته.
- بازرسی چشمی پوستر و نمونه‌های ۲×۲/۴×۲: تراز RTL، ارقام فارسی، نوار پیشرفت از راست، رنگ‌های هر دو پوسته درست.
- **آنچه نیست:** اسکرین‌شات از اندروید؛ ماکاپ HTML آینهٔ چیدمان XML است.

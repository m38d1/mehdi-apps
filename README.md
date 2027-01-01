<div align="center">

# مهدی‌اپس · Mehdi Apps

**۳۲ مینی‌اپ آفلاین در یک هاب تصویری «بنتو» — بدون سرور، بدون CDN، چهارزبانه**
*32 offline mini-apps in one visual Bento hub — no server, no CDN, 4 languages*

[![Offline Audit](../../actions/workflows/offline-audit.yml/badge.svg)](../../actions/workflows/offline-audit.yml)
[**بازکردن هاب · Open the hub**](https://m38d1.github.io/mehdi-apps/)
`PWA` · `Vanilla JS` · `Zero build` · `file:// ready`

</div>

> **وضعیت پس از اعمال بستهٔ `mehdi-apps-ready-to-push-v3` — ۱ ژانویه ۲۰۲۷**
>
> - ✅ **قبل از این بسته روی `main`: ۲۷ اپ** (کامیت `2b02359`) — ۲۲ اپ اولیه + ۵ اپ دستهٔ QA (`unit-calc`، `triple-calendar`، `doc-reminders`، `everyday-toolbox`، `pdf-toolkit`).
> - 📦 **بعد از این بسته: ۳۲ اپ در ۶ دسته + هاب تصویری «بنتو» v3** — پنج اپ تازه (`arshad-it-offline` v2، `pmbok8-offline`، `fa-invoice`، `offline-survival-kit` و `party-games-fa` v2 به‌عنوان اپ ۳۲ام) اضافه می‌شوند، `movies-list-fa` v3.2، `expense-ledger-fa` v5.2 و هاب v3.1 روی آن‌ها اعمال می‌شود. بستهٔ `ready-to-push-v3` جایگزین کامل `ready-to-push-v2` است و همین تفاوت‌ها را روی پایهٔ `main` می‌نشاند. جزئیات در `PUSH_GUIDE_V3.md`.
> - 🧹 **پچ ممیزی v3:** هاب Bento (ماسک محوشدگی لبهٔ قرص‌ها در موبایل، `sw.js v3.1`)، حسابداری v5.2 (حالت خالی زنده + «بارگذاری داده نمونه»، `sw.js v5.2`)، فیلم و سریال v3.2 (نوار فشردهٔ اجرای اول + جداسازی اتصال اختیاری TMDB در `tmdb-optional.js`، `sw.js v3.2`) و موزیک‌برد v1.1 (حذف کامل ۴۰۴ پیش‌نمایش‌ها، `sw.js v1.1`). ممیزی ایستا: **۰ خطا · ۰ هشدار**.

---

## 🇮🇷 فارسی

### ✨ چرا مهدی‌اپس؟

مهدی‌اپس یک صفحهٔ راه‌انداز شخصی است که همهٔ مینی‌اپ‌های روزمره را در یک هاب سبک جمع می‌کند. همه‌چیز **در مرورگر خودتان** اجرا می‌شود، داده‌ها فقط در `localStorage` همان دستگاه می‌مانند و هیچ‌کدام از اپ‌ها برای کار کردن به اینترنت نیاز ندارند.

- **مینیمال و حرفه‌ای:** هاب نسخهٔ ۳ (Bento Visual Grid) روی یک سیستم طراحی فارسی/RTL مشترک (توکن‌های روشن/تیره/سیستم، فونت آفلاین Vazirmatn) ساخته شده است.
- **۱۰۰٪ آفلاین:** صفر درخواست خارجی؛ نه CDN، نه `fetch()`، نه ES module. با باز کردن مستقیم `index.html` روی `file://` هم کار می‌کند.
- **PWA و قابل نصب:** هر اپ `manifest.json`، `sw.js`، آیکون‌ها و فونت محلی خودش را دارد؛ روی موبایل «افزودن به صفحهٔ اصلی» را بزنید.
- **مسیرهای نسبی `./`:** هر اپ هم زیر `apps/<slug>/` کار می‌کند و هم به‌عنوان ریپوی مستقل روی GitHub Pages.
- **چهارزبانه (FA / EN / AR / ZH):** اپ‌های جدید با نوار پرچم و چیدمان راست‌به‌چپ/چپ‌به‌راست خودکار؛ هاب هم چهارزبانه است (`FA | EN | AR | ZH`، پیش‌فرض فارسیِ راست‌به‌چپ).
- **کاملاً رایگان و بدون بیلد:** فقط HTML، CSS و جاوااسکریپت خالص — هیچ مرحلهٔ نصب یا ساختی وجود ندارد.

### 🚀 شروع سریع

```bash
git clone https://github.com/m38d1/mehdi-apps.git
cd mehdi-apps
# ساده‌ترین راه: index.html را مستقیم در مرورگر باز کنید (file:// هم کار می‌کند)
python3 -m http.server 8000     # یا یک سرور محلی؛ سپس http://localhost:8000
```

- **روی GitHub Pages:** فایل `.nojekyll` در ریشه هست؛ در **Settings → Pages** گزینهٔ *Deploy from a branch* را روی `main` / `root` بگذارید. سایت روی <https://m38d1.github.io/mehdi-apps/> منتشر می‌شود.
- **نصب روی گوشی:** صفحه را در مرورگر باز کنید و «افزودن به صفحهٔ اصلی» (Add to Home Screen) را بزنید. Service Worker فقط روی `https://` یا `localhost` ثبت می‌شود؛ روی `file://` همهٔ اپ‌ها بدون آن هم کامل کار می‌کنند.
- **فلش یا کامپیوتر بدون اینترنت:** کل پوشه را کپی کنید؛ فونت‌ها، آیکون‌ها و داده‌ها همراهش هستند.

### 🧱 معماری آفلاین‌محور

| اصل | قرارداد |
|---|---|
| **اپ خودبسنده** | هر اپ در `apps/<slug>/` با `index.html`، `manifest.json`، `sw.js`، `icons/`، `fonts/` و داده‌های درون‌خطی (`<script>`) |
| **مسیر کاملاً نسبی** | همهٔ `href`/`src`/`url()` و `start_url`/`scope`/`icons` با `./` شروع می‌شوند؛ هیچ مسیر مطلق از ریشه (`/…`) و هیچ نشانی خارجی‌ای در منابع نیست |
| **صفر درخواست خارجی** | بدون CDN، بدون فونت آنلاین، بدون `fetch()` یا `XMLHttpRequest` برای بارگذاری؛ آیکون‌ها SVG درون‌خطی |
| **فونت محلی** | **Vazirmatn** (SIL OFL 1.1) همراه هر اپ — بدون سرویس فونت آنلاین |
| **پوسته** | روشن / تیره / سیستم با کلید مشترک `panel_theme`؛ بدون پرش رنگ با اسکریپت بوت پیش از CSS |
| **چهار زبان** | اپ‌های جدید: `FA` · `EN` · `AR` · `ZH` با تغییر خودکار `dir`/`lang`؛ تاریخ جلالی و ارقام فارسی |
| **RTL درست** | خصوصیت‌های منطقی CSS، نیم‌فاصله (ZWNJ)، `<bdi dir="ltr">` برای کد/لینک/شماره، ارقام هم‌عرض |
| **داده روی دستگاه** | همه‌چیز در `localStorage` مرورگر شما؛ هیچ سرور یا حسابی در کار نیست |
| **Service Worker تمیز** | کش پوستهٔ هر اپ مستقل است؛ `sw.js` هاب مسیر `./apps/*` را هرگز نمی‌گیرد تا SW خود اپ‌ها کار کند |
| **قالب Worker اختیاری** | `worker-api-template/` فقط برای دادهٔ زندهٔ اختیاری است و fallback نمونهٔ آفلاین دارد |

**ساختار ریپو:**

```text
mehdi-apps/
├─ index.html · hub.css · hub.js        هاب تصویری «بنتو» (نسخهٔ ۳): کاشی‌های تصویری، جست‌وجو، دسته‌بندی، سنجاق، اخیر، چهار زبان، پوسته
├─ assets/app-icons/<slug>.webp          ۳۲ آیکون ۲۵۶×۲۵۶ کاشی‌های هاب
├─ data/apps.js                          تنها فایلی که برای افزودن/ویرایش اپ‌ها ویرایش می‌شود
├─ tokens.css · components.css · rtl-utils.js   کیت طراحی مشترک فارسی/RTL
├─ manifest.json · sw.js · icons/ · fonts/      PWA هاب و منابع محلی
├─ apps/<slug>/                          هر مینی‌اپ (index.html، manifest.json، sw.js، icons/، fonts/، …)
├─ worker-api-template/                  قالب Cloudflare Worker (کش لبه + fallback نمونه، اختیاری)
├─ scripts/offline-audit.mjs             اعتبارسنج آفلاین (Node 20، بدون وابستگی)
├─ .github/workflows/offline-audit.yml   اجرای خودکار اعتبارسنجی روی هر push و PR
├─ .nojekyll · README.md · CHANGELOG.md
```

### 📦 فهرست اپ‌ها — ۳۲ اپ در ۶ دسته

**راهنمای وضعیت:** ✅ زنده روی `main` (۲۷ اپ) · 🆕 تازه در بستهٔ `ready-to-push-v2` (۵ اپ). اپ‌ها به پوشهٔ خودشان لینک شده‌اند.

#### 💰 مالی و حساب · Finance (۴ اپ)

| اپ · App | Slug | چه می‌کند | وضعیت |
|---|---|---|---|
| [دخل‌وخرج ماهانه](apps/expense-ledger-fa/index.html) · Monthly Expense Ledger | `expense-ledger-fa` | ثبت درآمد و هزینه، بودجه‌بندی با نوارهای پیشرفت، نمودار دونات، حالت خالی زنده با «بارگذاری داده نمونه» و روند شش‌ماهه (v5.2) | ✅ زنده |
| [حسابگر ارز و طلا](apps/currency-gold-fa/index.html) · Currency & Gold Converter | `currency-gold-fa` | مبدل ارز، طلا، سکه و رمزارز با نرخ دلخواه و پیگیری سود | ✅ زنده |
| [سرویس و خرج ماشین](apps/car-log-fa/index.html) · Car Service & Cost Log | `car-log-fa` | کیلومترشمار، سرویس‌های دوره‌ای، مصرف سوخت و دفترچهٔ خرج | ✅ زنده |
| [فاکتور و پیش‌فاکتور](apps/fa-invoice/index.html) · Invoice & Proforma Maker | `fa-invoice` | فاکتور/پیش‌فاکتور فارسی با **پیش‌نمایش زندهٔ A4** و مهر، مبلغ به حروف، مالیات و تخفیف، پیش‌نویس، سازندهٔ لینک پرداخت و چاپ A4 (نسخهٔ تصویری v2) | 🆕 تازه در v2.0 |

#### 🗓️ زمان و برنامه · Time & Planning (۷ اپ)

| اپ · App | Slug | چه می‌کند | وضعیت |
|---|---|---|---|
| [تقویم سه‌گانه و تبدیل تاریخ](apps/triple-calendar/index.html) · Triple Calendar & Date Converter | `triple-calendar` | تقویم شمسی، میلادی و قمری با تبدیل تاریخ و محاسبهٔ سن | ✅ زنده |
| [یادآور مدارک و گارانتی](apps/doc-reminders/index.html) · Documents & Warranty Reminders | `doc-reminders` | شمارش معکوس انقضای مدارک، بیمه، گارانتی و اشتراک‌ها | ✅ زنده |
| [عادت‌ها و کارهای امروز](apps/daily-habits-fa/index.html) · Daily Habits & Today's Tasks | `daily-habits-fa` | عادت‌های روزانه و کارهای امروز با اولویت و نقشهٔ هفته | ✅ زنده |
| [تایمر تمرکز](apps/pomodoro-fa/index.html) · Focus Timer | `pomodoro-fa` | تایمر تمرکز و استراحت با ثبت جلسه‌ها و آمار هفتگی | ✅ زنده |
| [برنامه غذایی هفته](apps/meal-plan-fa/index.html) · Weekly Meal Plan | `meal-plan-fa` | برنامهٔ ۱۴ وعدهٔ هفته و لیست خرید خودکار | ✅ زنده |
| [لاگ تمرین و باشگاه](apps/workout-log-fa/index.html) · Workout & Gym Log | `workout-log-fa` | برنامهٔ تمرین شخصی، ثبت ست‌ها و رکوردها و نقشهٔ عضلات | ✅ زنده |
| [ردیاب کتاب و مطالعه](apps/book-tracker-fa/index.html) · Book & Reading Tracker | `book-tracker-fa` | پیشرفت کتاب‌های در حال خواندن، صفحات و قفسهٔ خوانده‌شده‌ها | ✅ زنده |

#### 🧰 ابزار و فایل · Tools & Files (۶ اپ)

| اپ · App | Slug | چه می‌کند | وضعیت |
|---|---|---|---|
| [ماشین‌حساب و تبدیل واحد](apps/unit-calc/index.html) · Calculator & Unit Converter | `unit-calc` | ماشین‌حساب با تاریخچه و تبدیل واحد طول، وزن، دما، حجم و داده | ✅ زنده |
| [جعبه‌ابزار روزمره](apps/everyday-toolbox/index.html) · Everyday Toolbox | `everyday-toolbox` | سازندهٔ QR، تولید رمز قوی، ساعت جهانی و دنگ‌شمار | ✅ زنده |
| [جعبه‌ابزار PDF](apps/pdf-toolkit/index.html) · PDF Toolkit | `pdf-toolkit` | تبدیل تصویر به PDF، ادغام و استخراج صفحات در مرورگر | ✅ زنده |
| [اسکنر اسناد و PDF](apps/doc-scanner-fa/index.html) · Document Scanner & PDF | `doc-scanner-fa` | اسکن تمیز اسناد با برش هوشمند و خروجی PDF چندصفحه‌ای | ✅ زنده |
| [نظرسنجی و رأی‌گیری](apps/polls-fa/index.html) · Polls & Voting | `polls-fa` | ساخت نظرسنجی، رأی‌گیری سریع و دیدن نتیجه به‌صورت نمودار | ✅ زنده |
| [موضوعات گفتگو](apps/chat-topics-fa/index.html) · Chat Topics | `chat-topics-fa` | موضوع‌های گفت‌وگو را دسته‌بندی، سنجاق و پیگیری کن | ✅ زنده |

#### 🎓 آموزش · Learning (۹ اپ)

| اپ · App | Slug | چه می‌کند | وضعیت |
|---|---|---|---|
| [معلم آفلاین ارشد IT (۱۲۷۶)](apps/arshad-it-offline/index.html) · Offline IT Master's Exam Tutor | `arshad-it-offline` | دورهٔ ۱۸ هفته‌ای کنکور ارشد IT از صفر، بدون ریاضی: ۳۶ درس (نسخهٔ ۲)، ۲۱۶ فلش‌کارت، ۱۸۰ تست و ۵ دانش‌نامهٔ کاری | 🆕 تازه در v2.0 (v2) |
| [دفترچهٔ تعاملی PMBOK ویرایش هشتم](apps/pmbok8-offline/index.html) · PMBOK 8th Edition Interactive Notebook | `pmbok8-offline` | ماتریس ۷×۵ هر ۴۰ فرآیند، ۶ اصل، مقایسهٔ ۶→۷→۸، ۶۸ فلش‌کارت لایتنر، ۶۳ تست و ۶ مقالهٔ دانش‌نامه | 🆕 تازه در v2.0 |
| [آموزش اکسل](apps/learn-excel-fa/index.html) · Learn Excel | `learn-excel-fa` | دورهٔ کاربردی اکسل در ۲۴ درس: فرمول، تابع و نمودار | ✅ زنده |
| [آموزش ورد](apps/learn-word-fa/index.html) · Learn Word | `learn-word-fa` | قالب‌بندی، استایل، فهرست خودکار و صفحه‌آرایی اسناد | ✅ زنده |
| [آموزش پاورپوینت](apps/learn-ppt-fa/index.html) · Learn PowerPoint | `learn-ppt-fa` | طراحی اسلاید، انیمیشن و ارائهٔ حرفه‌ای در ۲۴ درس | ✅ زنده |
| [آموزش پایتون](apps/learn-python-fa/index.html) · Learn Python | `learn-python-fa` | برنامه‌نویسی پایتون از متغیر و حلقه تا تابع و فایل | ✅ زنده |
| [آموزش شبکه](apps/learn-network-fa/index.html) · Learn Networking | `learn-network-fa` | از مدل OSI و TCP/IP تا آدرس‌دهی IP، DNS و امنیت شبکه | ✅ زنده |
| [آموزش زبان انگلیسی](apps/learn-english-fa/index.html) · Learn English | `learn-english-fa` | واژگان، گرامر و جمله‌های کاربردی انگلیسی با مثال روزمره | ✅ زنده |
| [درصدگیر و تراز آزمون](apps/study-score-fa/index.html) · Exam Score & Percent Calculator | `study-score-fa` | محاسبهٔ درصد وزنی هر درس با نمرهٔ منفی و تخمین تراز | ✅ زنده |

#### 🎬 رسانه و سرگرمی · Media & Fun (۴ اپ)

| اپ · App | Slug | چه می‌کند | وضعیت |
|---|---|---|---|
| [فیلم و سریال](apps/movies-list-fa/index.html) · Movies & Series Watchlist | `movies-list-fa` | لیست تماشای شخصی: در حال تماشا، صف تماشا و دیده‌شده‌ها — با ۴۵ پوستر SVG وسط‌چین و نوار فشردهٔ اجرای اول (v3.2) | ✅ زنده |
| [حال‌وهوای موزیک](apps/music-board-fa/index.html) · Music Mood Board | `music-board-fa` | پیشنهاد موسیقی بر اساس حال‌وهوا و پلی‌لیست شخصی آفلاین — ۴ ترک کامل آفلاین و ۱۲ لینک Apple Music (v1.1) | ✅ زنده |
| [پیش‌بینی فوتبال](apps/football-predict-fa/index.html) · Football Predictions | `football-predict-fa` | مسابقه‌های پیش‌رو، ثبت پیش‌بینی نتیجه و جدول امتیاز | ✅ زنده |
| [بازی‌های دورهمی](apps/party-games-fa/index.html) · Party Games Guide | `party-games-fa` | راهنمای تصویری ۶ بازی جمعی (مافیا، جاسوس، اسم‌فامیل، حکم، شلم، پانتومیم/UNO) با کارت‌های نقش سه‌بعدی و تایمر — **اپ ۳۲ام** (v2) | 🆕 تازه در v2.0 |

#### 📡 شبکه و آفلاین · Network & Offline (۲ اپ)

| اپ · App | Slug | چه می‌کند | وضعیت |
|---|---|---|---|
| [کیت بقای آفلاین](apps/offline-survival-kit/index.html) · Offline Survival Kit | `offline-survival-kit` | داشبورد آمادگی قطعی اینترنت: چک‌لیست، سرویس‌های شبکهٔ محلی، راهنمای OpenWrt، لانچر اپ‌های همراه، پشتیبان JSON و چاپ A4 | 🆕 تازه در v2.0 |
| [مقایسه بسته‌های اینترنت](apps/iran-internet-fa/index.html) · Iranian Internet Package Comparison | `iran-internet-fa` | مقایسهٔ بسته‌های موبایل، TD-LTE و ADSL بر اساس تومان بر گیگ | ✅ زنده |

<details>
<summary>جمع‌بندی کاتالوگ و نکتهٔ ادغام</summary>

| دسته | کل | ✅ زنده (قبل) | 🆕 تازه در v2.0 |
|---|---|---|---|
| مالی و حساب | ۴ | ۳ | ۱ |
| زمان و برنامه | ۷ | ۷ | ۰ |
| ابزار و فایل | ۶ | ۶ | ۰ |
| آموزش | ۹ | ۷ | ۲ |
| رسانه و سرگرمی | ۴ | ۳ | ۱ |
| شبکه و آفلاین | ۲ | ۱ | ۱ |
| **جمع** | **۳۲** | **۲۷** | **۵** |

- کاتالوگ `data/apps.js` در هاب نسخهٔ ۳ هر **۳۲ اپ** را با عنوان کوتاه چهارزبانه فهرست می‌کند و هیچ اپی `soon: true` ندارد (شمارنده‌ها، دسته‌ها و جست‌وجو همه از همین فایل خوانده می‌شوند).
- ترتیب نمایش در هاب از همان آرایهٔ `apps` می‌آید؛ برای افزودن اپ جدید، یک شیء به `data/apps.js` اضافه کنید، آیکون `assets/app-icons/<slug>.webp` را بسازید و پوشهٔ `apps/<slug>/` را با قرارداد بالا بسازید.

</details>

### 🎨 سیستم طراحی مشترک

هاب نسخهٔ ۳، `fa-invoice`، `offline-survival-kit` و `pmbok8-offline` روی یک کیت طراحی فارسی/RTL مشترک با مجوز MIT ساخته شده‌اند: `tokens.css` (۶۰ توکن معنایی یکسان در دو پوسته)، `components.css` (فقط خصوصیت‌های منطقی CSS)، `rtl-utils.js` (ارقام فارسی، `Intl.NumberFormat('fa-IR')`، نرمال‌سازی متن، تاریخ جلالی، پوسته، توست، کپی) و فونت آفلاین Vazirmatn. این کیت به‌زودی در ریپوی مستقل `m38d1/persian-minimal-rtl-ui` منتشر می‌شود؛ راهنمای پذیرش آن در اپ‌های قدیمی‌تر (`MIGRATION_MEHDI_APPS.md`) آمده است.

### ☁️ قالب Worker API (دادهٔ زندهٔ اختیاری)

`worker-api-template/` یک **Cloudflare Worker** بدون وابستگی (ES module) است که بین اپ‌های آفلاین و منابع دادهٔ زنده می‌نشیند و کش لبه + fallback همیشه‌سالم دارد:

| مسیر | خروجی |
|---|---|
| `GET /api/health` | وضعیت سرویس، منابع تنظیم‌شده، TTLها و در دسترس بودن KV / Cache API |
| `GET /api/rates` | نرخ ارز و طلا |
| `GET /api/football` | مسابقه‌های فوتبال |
| `GET /api/internet-packages` | بسته‌های اینترنت موبایل / TD-LTE / ADSL |
| `GET /api/all` | خلاصهٔ سه مسیر داده با وضعیت کش هر بخش |

- پاسخ‌ها همیشه یک پاکت JSON یکسان دارند (`ok`, `endpoint`, `source`, `sample`, `fetchedAt`, `data`) و هدرهای `X-Cache` (`HIT` / `MISS` / `STALE` / `FALLBACK`).
- کش: KV اختیاری (`CACHE_KV`) + Cache API کلودفلر؛ `STALE` با به‌روزرسانی پس‌زمینه.
- وقتی منبع بالا دسترسی ندارد یا تنظیم نشده، **دادهٔ نمونهٔ همراه** برگردانده می‌شود که همیشه `"sample": true` دارد (هرگز به‌جای دادهٔ زنده جا زده نمی‌شود).
- `client-fallback.js` برای اپ‌های آفلاین: آخرین دادهٔ خوب را در `localStorage` نگه می‌دارد و در قطعی اینترنت همان را نشان می‌دهد.
- متغیرهای `UPSTREAM_*` و اتصال KV جای‌نگهدارند و باید سمت صاحب ریپو پر شوند. **اپ‌های آفلاین بدون این Worker هم کامل کار می‌کنند.**

### ✅ CI و پایش آفلاین

```bash
node scripts/offline-audit.mjs               # بررسی کل ریپو (هاب + همهٔ apps/*)
node scripts/offline-audit.mjs --json        # خروجی ماشینی
node scripts/offline-audit.mjs --quiet       # فقط واحدهای دارای خطا/هشدار
```

گیت خودکار `.github/workflows/offline-audit.yml` روی هر `push` به `main` و هر `pull_request` با Node 20 و بدون `npm install` اجرا می‌شود. اسکریپت `scripts/offline-audit.mjs` (بدون وابستگی) این‌ها را می‌گیرد:

- نبود `index.html` / `manifest.json` / `sw.js` در هر اپ؛ JSON نامعتبر یا فیلدهای لازم ناقص در مانیفست‌ها.
- مسیرهای مطلق (`/…`) یا نشانی‌های خارجی در مانیفست، HTML (`src`/`href`/`poster`/`srcset`)، CSS (`url()`/`@import`) و `sw.js` — یعنی همان چیزهایی که در زیرمسیر `/mehdi-apps/apps/<slug>/` یا حالت آفلاین می‌شکنند.
- آیکون‌های معرفی‌شده در مانیفست و همهٔ ورودی‌های `PRECACHE`/`ASSETS` در `sw.js` باید واقعاً روی دیسک باشند.
- سینتکس همهٔ فایل‌های JS و `node --check` روی هر `sw.js`؛ و اینکه هر `index.html` `<!doctype html>`، `<html lang="fa" dir="rtl">`، `charset` و `viewport` داشته باشد.
- همهٔ ارجاع‌های محلی `href`/`src`/`url()` باید به فایل موجود برسند.
- کاتالوگ `data/apps.js`: بارگذاری در سندباکس، یکتا بودن slugها، دستهٔ معتبر، وجود `apps/<slug>/index.html` برای هر ورودی، نبودن `soon: true` روی اپی که پوشه‌اش موجود است، و اپ‌های فراموش‌شده در کاتالوگ.
- وجود `.nojekyll` و (در صورت وجود) سینتکس ماژول‌های `worker-api-template/`.

خطاها بیلد را قرمز می‌کنند؛ هشدارها (مثل `soon: true` جامانده، اپ خارج از کاتالوگ، یا استفادهٔ احتمالی از `fetch`) فقط گزارش می‌شوند.

خروجی روی درخت نهایی این بسته: `34 units audited · 32 apps · 0 errors · 0 warnings` — کد شبکهٔ اختیاری `movies-list-fa` در `tmdb-optional.js` جدا شده و با سرآیند `offline-audit: optional-network` فقط به‌عنوان یادداشت گزارش می‌شود (نه هشدار)؛ هر `fetch`/XHR دیگر همچنان هشدار می‌گیرد.

### 🗂 دارایی‌ها و ابزارهای مکمل مخزن

علاوه بر هاب و ۳۲ اپ، این پوشه‌ها هم در مخزن نگه‌داری می‌شوند — هیچ‌کدام در پیش‌کش `sw.js` هاب نیستند و بار صفحه را سنگین نمی‌کنند:

| مسیر | چیست |
|---|---|
| `assets/covers/` | ۷ کاور ۳بعدی مات (WebP ۱۲۸۰×۷۲۰ + PNG منبع ۱۳۴۴×۷۵۶) برای اپ‌های پرچم‌دار، همراه `assets/hero-card.css` و `assets/fonts/` — راهنما و دمو: `docs/covers/` |
| `assets/og/` | ۳۳ کاور Open Graph (۱۲۰۰×۶۳۰) هاب + همهٔ اپ‌ها؛ تگ‌های آمادهٔ هر صفحه در `docs/og/og-meta-snippets.json` |
| `assets/empty-states/` | ۶ تصویر SVG حالت خالی برای ۶ دسته + `empty-states.css` + دموی آفلاین |
| `tooling/share-cards/` | کیت ساخت کارت استوری ۱۰۸۰×۱۹۲۰ برای ۴ اپ (Canvas، ۱۰۰٪ آفلاین) — فقط پوستر نمای کلی در مخزن است، نه ۸ پیش‌نمایش تمام‌اندازه |
| `apk-factory/` | کارخانهٔ ساخت APK اندروید با Capacitor و GitHub Actions (بدون کلید امضا در مخزن) |
| `android-widgets/` | ویجت‌های صفحهٔ اصلی اندروید برای ۴ اپ (Kotlin + آداپتور JS + پیش‌نمایش) |
| `docs/` | راهنماها، دموها و متادیتای پک‌های بالا |

### 🤝 مشارکت و مجوز

- این مخزن مجموعهٔ شخصی **مهدی عسکری** ([mehdiaskari.ir](https://mehdiaskari.ir)) است؛ Issue و PR برای گزارش باگ یا پیشنهاد اصلاح خوش‌آمد است. برای اپ جدید، قرارداد آفلاین بالا و اجرای `node scripts/offline-audit.mjs` را رعایت کنید.
- این ریپو هنوز فایل مجوز (LICENSE) ندارد؛ استفادهٔ مجدد از محتوا و کد بدون اجازهٔ نویسنده مجاز نیست.
- کیت طراحی مشترک (`tokens.css`، `components.css`، `rtl-utils.js`) در مخزن `persian-minimal-rtl-ui` با مجوز **MIT** منتشر می‌شود.
- فونت **Vazirmatn** اثر صابر راستی‌کردار تحت مجوز **SIL Open Font License 1.1** است.
- «PMBOK» علامت تجاری PMI است؛ `pmbok8-offline` یادداشت مطالعهٔ شخصی بر پایهٔ ساختار عمومی ویرایش هشتم است و وابسته به PMI نیست.

**همراه‌ها:** صفحهٔ پرداخت مستقل `my-itha-pay` (لینک‌شونده از فاکتور) · کیت طراحی `persian-minimal-rtl-ui` · ۲۲ ریپوی مستقل مینی‌اپ‌های اولیه روی GitHub Pages · قالب `worker-api-template`.

---

## 🇬🇧 English

### Overview

**Mehdi Apps** is a personal launchpad that gathers all of Mehdi's small everyday tools into one minimal, dependency-free hub. Everything runs **in your browser**: data stays in that device's `localStorage`, and no app needs a network connection to work.

- **Minimal & professional** — Hub v3 (Bento Visual Grid) is built on a shared Persian/RTL design system (light/dark/system tokens, bundled offline Vazirmatn font).
- **100% offline** — zero external requests: no CDN, no `fetch()`, no ES modules; opening `index.html` over `file://` works.
- **Installable PWA** — every app ships its own `manifest.json`, `sw.js`, icons and local font; use *Add to Home Screen* on mobile.
- **Strictly relative `./` paths** — each app works under `apps/<slug>/` in this hub **and** as a standalone GitHub Pages repo.
- **Four languages** — new apps support `FA / EN / AR / ZH` with automatic RTL/LTR switching; the hub is four-language too (`FA | EN | AR | ZH`, Persian RTL by default).
- **Zero build** — plain HTML, CSS and vanilla JavaScript.

### Status today (1 January 2027)

| Category | Apps | Live on `main` before this bundle | New in v2.0 |
|---|---|---|---|
| Finance | 4 | 3 | 1 (`fa-invoice` visual v2) |
| Time & Planning | 7 | 7 | 0 |
| Tools & Files | 6 | 6 | 0 |
| Learning | 9 | 7 | 2 (`arshad-it-offline` v2, `pmbok8-offline`) |
| Media & Fun | 4 | 3 | 1 (`party-games-fa` v2) |
| Network & Offline | 2 | 1 | 1 (`offline-survival-kit`) |
| **Total** | **32** | **27** | **5** |

- **Live right now (commit `2b02359`):** the 22 original apps + the 5 QA-batch apps (`unit-calc`, `triple-calendar`, `doc-reminders`, `everyday-toolbox`, `pdf-toolkit`).
- **What `mehdi-apps-ready-to-push-v3.zip` adds** (supersedes `ready-to-push-v2.zip`; same overlay base `main@2b02359`): the Bento Visual Grid hub v3.1 (32 apps in its catalog, zero `soon: true`, 32 WebP tiles, `sw.js` v3.1), the five new apps above, `movies-list-fa` v3.2, `expense-ledger-fa` v5.2, `music-board-fa` v1.1, the visual upgrades of the other apps, the mobile CSS fixes for the QA batch, the offline-audit CI (0 errors · 0 warnings) and the refreshed docs. After merging: **32 apps in 6 categories**.
- The full bilingual catalog table lives in the Persian section above — each row carries both the Persian and English app name, the slug and its status.

### Quick start

```bash
git clone https://github.com/m38d1/mehdi-apps.git
cd mehdi-apps
# simplest: open index.html directly in a browser (file:// works)
python3 -m http.server 8000     # or serve locally at http://localhost:8000
```

- **GitHub Pages:** `.nojekyll` is included — *Settings → Pages → Deploy from a branch → `main` / root*; the site is published at <https://m38d1.github.io/mehdi-apps/>.
- **Install on a phone:** open the page and choose *Add to Home Screen*. Service workers register on `https://` or `localhost`; on `file://` every app still works without one.

### Offline-first architecture

| Rule | Contract |
|---|---|
| **Self-contained app** | Each app lives in `apps/<slug>/` with `index.html`, `manifest.json`, `sw.js`, `icons/`, `fonts/` and inline `<script>` data |
| **Relative paths only** | Every `href`/`src`/`url()` and every manifest `start_url`/`scope`/`icons` entry starts with `./`; no root-absolute (`/…`) or external resource URLs |
| **Zero external requests** | No CDN, no online fonts, no `fetch()`/`XMLHttpRequest` for loading; inline SVG icons |
| **Local font** | **Vazirmatn** (SIL OFL 1.1) bundled in every app |
| **Theme** | Light / dark / system via the shared `panel_theme` key and a pre-CSS boot script (no flash) |
| **Four languages** | New apps: `FA` · `EN` · `AR` · `ZH` with automatic `dir`/`lang`, Jalali dates and Persian numerals |
| **Correct RTL** | CSS logical properties, ZWNJ half-spaces, `<bdi dir="ltr">` for codes/links/numbers, tabular numerals |
| **Local-only data** | Everything stays in the browser's `localStorage`; no server, no account |
| **Clean service workers** | Each app caches its own shell; the hub's `sw.js` never intercepts `./apps/*`, leaving each app's own SW in control |
| **Optional live data** | `worker-api-template/` is an optional Cloudflare Worker with a sample-data fallback; apps work fully without it |

### App catalog

The catalog contains **32 apps in 6 categories**; the full table with descriptions and links is in the Persian section above. The hub's `data/apps.js` lists all 32 with four-language short titles and no `soon: true`; counts, categories and search are read from that single file. To add an app, create `apps/<slug>/` following the contract, add its `assets/app-icons/<slug>.webp` tile and one object to `data/apps.js`.

### Shared design system

Hub v3, `fa-invoice`, `offline-survival-kit` and `pmbok8-offline` share one MIT-licensed Persian/RTL kit: `tokens.css` (60 identical semantic tokens in both themes), `components.css` (logical properties only), `rtl-utils.js` (Persian digits, `Intl.NumberFormat('fa-IR')`, text normalization, Jalali dates, theme manager, toasts, clipboard) and the local Vazirmatn font. It is being published as the standalone repo `m38d1/persian-minimal-rtl-ui`.

### Worker API template (optional live data)

`worker-api-template/` is a zero-dependency **Cloudflare Worker** (ES module) that sits between the offline apps and live data sources, with edge caching and an always-healthy fallback: `GET /api/health`, `/api/rates`, `/api/football`, `/api/internet-packages` and `/api/all`. Responses share one JSON envelope and carry `X-Cache` (`HIT` / `MISS` / `STALE` / `FALLBACK`). When an upstream is down or not configured, bundled **sample** JSON marked `"sample": true` is returned — never presented as live data. `UPSTREAM_*` variables and the optional `CACHE_KV` binding are placeholders for the repo owner to fill in.

### CI & offline audit

```bash
node scripts/offline-audit.mjs          # audit hub + every apps/*
node scripts/offline-audit.mjs --json   # machine-readable report
node scripts/offline-audit.mjs --quiet  # only units with findings
```

`.github/workflows/offline-audit.yml` runs the same zero-dependency script on Node 20 for every push to `main` and every pull request. It validates manifests (JSON, required fields, relative `./` paths, existing icons), `sw.js` (`node --check`, no external/root-absolute URLs, every precache entry exists), HTML (`doctype`, `lang="fa"`, `dir="rtl"`, charset/viewport, all local references resolve), zero external resources, JS syntax, the `data/apps.js` catalog (unique slugs, valid categories, existing app folders, leftover `soon: true`, uncatalogued apps) and the optional Worker template. Errors fail the build; warnings (e.g. a leftover `soon: true`, an app missing from the catalog, or possible `fetch` use) are reported without failing it.

### 🗂 Companion assets & tooling

Next to the hub and its 32 apps the repo also keeps: `assets/covers/` (seven 3D hero covers — WebP 1280×720 plus PNG masters 1344×756 — with `assets/hero-card.css` and `assets/fonts/`; guide and demo in `docs/covers/`), `assets/og/` (33 Open Graph covers at 1200×630 for the hub and every app; ready-to-paste tags in `docs/og/og-meta-snippets.json`), `assets/empty-states/` (six empty-state SVGs for the six accent groups plus `empty-states.css` and an offline demo), `tooling/share-cards/` (offline 1080×1920 story-card kit for four apps; only the overview poster is committed), `apk-factory/` (Capacitor Android APK build factory for GitHub Actions — no signing keys in the repo) and `android-widgets/` (home-screen widgets for four apps — Kotlin, a JS adapter and previews). None of these are part of the hub service-worker precache.

### Contributing & license

- This is a personal repository by **Mehdi Askari** ([mehdiaskari.ir](https://mehdiaskari.ir)); issues and pull requests with bug reports or fixes are welcome. New apps must follow the offline contract and pass `node scripts/offline-audit.mjs`.
- The repository does not include a LICENSE file yet; please ask before reusing its content or code.
- The shared design kit (`tokens.css`, `components.css`, `rtl-utils.js`) is published under **MIT** in `persian-minimal-rtl-ui`; **Vazirmatn** is by Saber Rastikerdar under **SIL OFL 1.1**.
- “PMBOK” is a trademark of PMI; `pmbok8-offline` is personal study notes built on the public structure of the Eighth Edition and is not affiliated with PMI.

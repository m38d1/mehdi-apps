# مهدی‌اپس — ۲۷ اپ آفلاین در یک صفحه · Mehdi Apps

<p align="center">
  <b>۲۷ اپ · ۴ زبان (FA / EN / AR / ZH) · ۱۰۰٪ آفلاین · PWA قابل نصب</b><br>
  <b>27 apps · 4 languages (FA / EN / AR / ZH) · 100% offline · installable PWA</b>
</p>

## 🇮🇷 فارسی

صفحهٔ راه‌اندازی (**launchpad**) همهٔ ۲۷ اپلیکیشن آفلاین من در یک صفحه است. کافی است `index.html` را باز کنید؛
همهٔ اپ‌ها با مسیرهای نسبی (`./apps/<slug>/index.html`) از همین ریپو اجرا می‌شوند و هیچ‌کدام به اینترنت نیاز ندارند.

### ✨ امکانات
- **PWA قابل نصب و کاملاً آفلاین:** هاب و هر ۲۷ اپ دارای `manifest.json`، آیکون‌های ۱۹۲/۵۱۲/ماسک‌بل/اپل‌تاچ، `sw.js` (Service Worker با پیش‌کش کامل) و لایهٔ طراحی **iOS 27 Liquid Glass** هستند — از مرورگر «افزودن به صفحهٔ اصلی» را بزنید و بدون اینترنت اجرا کنید.
- **جست‌وجوی زنده** در نام و توضیح همهٔ اپ‌ها در چهار زبان (مثلاً `تمرین`، `workout`، `PDF`، `gold`)
- **فیلتر دسته‌بندی**: همه / آموزش / ابزار و بهره‌وری / مالی و روزمره / رسانه و سرگرمی
- **چهار زبان** با یک کلیک: `🇮🇷 FA` · `🇬🇧 EN` · `🇸🇦 AR` · `🇨🇳 ZH` همراه با چیدمان راست‌به‌چپ/چپ‌به‌راست
- **هدر شیشه‌ای چسبان** (glassmorphism) + کلید تم روشن/تاریک (ذخیره در `ui:theme`) + فونت آفلاین وزیرمتن
- کاملاً آفلاین، بدون فریم‌ورک، بدون CDN و بدون سرور — داده‌های هر اپ در `localStorage` مرورگر خودتان می‌ماند

### ▶️ اجرای آفلاین
1. ریپو را Clone کنید یا از GitHub دکمهٔ **Code → Download ZIP** را بزنید و فایل ZIP را از حالت فشرده خارج کنید.
2. فایل `index.html` را در هر مرورگری باز کنید — همهٔ ۲۷ اپ از همان‌جا قابل اجرا هستند.
3. (اختیاری) برای میزبانی محلی: `python3 -m http.server 8000` و سپس باز کردن `http://localhost:8000`.

می‌توانید این پوشه را روی فلش، موبایل یا هر کامپیوتر بدون اینترنت کپی کنید؛ همه‌چیز همراه آن است.

> 🌐 **سازگار با GitHub Pages:** فایل `.nojekyll` در ریشه قرار دارد تا GitHub Pages همهٔ فایل‌های همراه (فونت‌ها و پوشهٔ `apps/`) را بدون پردازش Jekyll مستقیم سرو کند. با فعال‌کردن Pages روی شاخهٔ `main`، همین صفحه از `https://m38d1.github.io/mehdi-apps/` هم در دسترس خواهد بود — هرچند برای اجرای آفلاین همان `index.html` محلی کافی است.

### 📦 فهرست ۲۷ اپ

### آموزش (7 اپ)
- **[آموزش اکسل](apps/learn-excel-fa/index.html)** — دورهٔ کوتاه و کاربردی اکسل در ۲۴ درس: فرمول‌ها، توابع، جدول محوری و نمودارها — آفلاین. · [ریپو](https://github.com/m38d1/learn-excel-fa)
- **[آموزش ورد](apps/learn-word-fa/index.html)** — قالب‌بندی، استایل، فهرست خودکار و صفحه‌آرایی حرفه‌ای اسناد در ۲۴ درس آفلاین. · [ریپو](https://github.com/m38d1/learn-word-fa)
- **[آموزش پاورپوینت](apps/learn-ppt-fa/index.html)** — طراحی اسلاید، انیمیشن، مستر و ارائهٔ حرفه‌ای در ۲۴ درس آفلاین. · [ریپو](https://github.com/m38d1/learn-ppt-fa)
- **[آموزش پایتون](apps/learn-python-fa/index.html)** — مبانی برنامه‌نویسی پایتون، از متغیر و حلقه تا تابع و فایل در ۲۴ درس. · [ریپو](https://github.com/m38d1/learn-python-fa)
- **[آموزش شبکه](apps/learn-network-fa/index.html)** — از مدل OSI و TCP/IP تا آدرس‌دهی IP، DNS و امنیت شبکه در ۲۴ درس آفلاین. · [ریپو](https://github.com/m38d1/learn-network-fa)
- **[آموزش زبان انگلیسی](apps/learn-english-fa/index.html)** — واژگان، گرامر و جمله‌های کاربردی انگلیسی در ۲۴ درس با مثال‌های روزمره. · [ریپو](https://github.com/m38d1/learn-english-fa)
- **[درصدگیر و تراز آزمون](apps/study-score-fa/index.html)** — محاسبهٔ درصد وزنی هر درس با نمرهٔ منفی، تخمین تراز و نمودار درصد درس‌ها. · [ریپو](https://github.com/m38d1/study-score-fa)

### ابزار و بهره‌وری (13 اپ)
- **[موضوعات گفتگو](apps/chat-topics-fa/index.html)** — موضوع‌های گفت‌وگو و یادداشت‌های ریز را دسته‌بندی کن، پین کن و وضعیت هر کدام را پیگیری کن. · [ریپو](https://github.com/m38d1/chat-topics-fa)
- **[اسکنر اسناد و PDF](apps/doc-scanner-fa/index.html)** — اسکن تمیز، برش هوشمند لبه‌ها و خروجی PDF چندصفحه‌ای — همه در مرورگر و آفلاین. · [ریپو](https://github.com/m38d1/doc-scanner-fa)
- **[مقایسه بسته‌های اینترنت](apps/iran-internet-fa/index.html)** — مقایسهٔ ۱۲ اپراتور و بسته‌های موبایل، TD-LTE و ADSL بر اساس تومان به ازای هر گیگ. · [ریپو](https://github.com/m38d1/iran-internet-fa)
- **[لاگ تمرین و باشگاه](apps/workout-log-fa/index.html)** — پرسشنامهٔ هوشمند و برنامهٔ تمرین شخصی، ثبت ست‌ها و رکوردها، نقشهٔ عضلات و ریکاوری. · [ریپو](https://github.com/m38d1/workout-log-fa)
- **[عادت‌ها و کارهای امروز](apps/daily-habits-fa/index.html)** — عادت‌های روزانه و کارهای امروز با اولویت، نقشهٔ هفته و قالب‌های آماده. · [ریپو](https://github.com/m38d1/daily-habits-fa)
- **[تایمر تمرکز](apps/pomodoro-fa/index.html)** — تایمر تمرکز، استراحت کوتاه و استراحت بلند با ثبت جلسه‌ها و آمار هفتگی. · [ریپو](https://github.com/m38d1/pomodoro-fa)
- **[ردیاب کتاب و مطالعه](apps/book-tracker-fa/index.html)** — پیشرفت کتاب‌های در حال خواندن، تعداد صفحه‌ها و میانگین مطالعه با قفسه‌های خوانده‌شده. · [ریپو](https://github.com/m38d1/book-tracker-fa)
- **[نظرسنجی و رأی‌گیری](apps/polls-fa/index.html)** — ساخت نظرسنجی، رأی‌گیری سریع و مشاهدهٔ نتایج به‌صورت نمودار — آفلاین. · [ریپو](https://github.com/m38d1/polls-fa)
- **[ماشین‌حساب و تبدیل واحد](apps/unit-calc/index.html)** — ماشین‌حساب با تاریخچه و تبدیل واحدهای طول، وزن، دما، مساحت، حجم، سرعت، داده و زمان — کاملاً آفلاین.
- **[تقویم سه‌گانه و تبدیل تاریخ](apps/triple-calendar/index.html)** — تقویم شمسی، میلادی و قمری با تبدیل تاریخ، اختلاف تاریخ و محاسبهٔ سن — کاملاً آفلاین.
- **[یادآور مدارک و گارانتی](apps/doc-reminders/index.html)** — مدارک، بیمه‌نامه، کارت خودرو، گارانتی و اشتراک‌ها را با شمارش معکوس انقضا یادآور شو — آفلاین.
- **[جعبه‌ابزار روزمره](apps/everyday-toolbox/index.html)** — سازندهٔ QR، تولید رمز قوی، ساعت جهانی و دنگ‌شمار — چهار ابزار کاربردی، کاملاً آفلاین.
- **[جعبه‌ابزار PDF](apps/pdf-toolkit/index.html)** — تبدیل تصاویر به PDF، ادغام و استخراج صفحات PDF — همه در مرورگر و کاملاً آفلاین، بدون ارسال فایل به سرور.

### مالی و روزمره (4 اپ)
- **[حسابگر ارز و طلا](apps/currency-gold-fa/index.html)** — مبدل ارز، طلا، سکه و رمزارز با نرخ دلخواه و پیگیری ارزش و سود دارایی‌ها. · [ریپو](https://github.com/m38d1/currency-gold-fa)
- **[دخل‌وخرج ماهانه](apps/expense-ledger-fa/index.html)** — ثبت درآمد و هزینه، بودجه، حساب‌ها، دسته‌بندی‌ها و نمودار روند شش‌ماهه. · [ریپو](https://github.com/m38d1/expense-ledger-fa)
- **[برنامه غذایی هفته](apps/meal-plan-fa/index.html)** — برنامهٔ ۱۴ وعدهٔ هفته، لیست خرید خودکار و تیک‌زدن اقلام. · [ریپو](https://github.com/m38d1/meal-plan-fa)
- **[سرویس و خرج ماشین](apps/car-log-fa/index.html)** — کیلومترشمار، سرویس‌های دوره‌ای، یادآورها، مصرف سوخت و دفترچهٔ خرج ماهانه. · [ریپو](https://github.com/m38d1/car-log-fa)

### رسانه و سرگرمی (3 اپ)
- **[فیلم و سریال](apps/movies-list-fa/index.html)** — لیست تماشای شخصی: در حال تماشا، صف تماشا و دیده‌شده با پوستر و اطلاعات هر اثر. · [ریپو](https://github.com/m38d1/movies-list-fa)
- **[حال‌وهوای موزیک](apps/music-board-fa/index.html)** — پیشنهاد موسیقی بر اساس حال‌وهوا، پلی‌لیست شخصی و پخش آفلاین — بدون اینترنت. · [ریپو](https://github.com/m38d1/music-board-fa)
- **[پیش‌بینی فوتبال](apps/football-predict-fa/index.html)** — لیگ‌های اروپایی، مسابقه‌های پیش‌رو، ثبت پیش‌بینی نتیجه و جدول امتیاز. · [ریپو](https://github.com/m38d1/football-predict-fa)

### 📲 نصب به‌عنوان PWA
روی GitHub Pages (`https://m38d1.github.io/mehdi-apps/`) یا هر میزبان HTTPS دیگر، هاب و هر اپ را می‌توانید در مرورگر باز کنید و از منوی مرورگر «Add to Home Screen / نصب برنامه» را بزنید. هر اپ Service Worker مستقل خودش را دارد (با پیش‌کش همهٔ فایل‌هایش) و هاب فقط پوستهٔ خودش را کش می‌کند و مسیر `apps/*` را به Service Worker همان اپ واگذار می‌کند. ثبت Service Worker روی `https://` یا `localhost` انجام می‌شود؛ باز کردن مستقیم `file://` مثل قبل بدون SW کار می‌کند.

### ☁️ قالب API ورکر (`worker-api-template/`)
پوشهٔ `worker-api-template/` یک قالب بدون وابستگی برای Cloudflare Worker است با مسیرهای `GET /api/health`، `/api/rates`، `/api/football`، `/api/internet-packages` و `/api/all`؛ کش لبه (Cache API + KV اختیاری)، TTL/Stale قابل تنظیم، CORS و پاسخ نمونهٔ آفلاین (fallback) با علامت `sample: true`. همهٔ آدرس‌های بالادست در `wrangler.toml` **جای‌نگهدار و خالی** هستند و هیچ کلید یا توکنی در ریپو نیست؛ برای راه‌اندازی، `wrangler.toml` را ویرایش و توکن‌ها را با `wrangler secret put` تنظیم کنید. جزئیات در `worker-api-template/README.md` آمده است.

## 🇬🇧 English

A single offline **launchpad** for all 27 of my mini-apps. Just open `index.html`: every app runs from
relative paths (`./apps/<slug>/index.html`) inside this repository, with no internet connection at all.

### ✨ Features
- **Installable, 100% offline PWAs:** the hub and all 27 apps ship a `manifest.json`, 192/512/maskable/apple-touch icons, a full-precache `sw.js` Service Worker and the **iOS 27 Liquid Glass** design layer — use your browser's “Add to Home Screen” and run without internet.
- **Live search** across app names and descriptions in four languages (try `workout`, `PDF`, `gold`, `تمرین`)
- **Category filters**: All / Learning / Tools & Productivity / Finance & Daily / Media & Fun
- **Four languages** in one click: `🇮🇷 FA` · `🇬🇧 EN` · `🇸🇦 AR` · `🇨🇳 ZH`, with automatic RTL/LTR layout
- **Sticky glassmorphism header**, manual light/dark toggle (saved in `ui:theme`) and the bundled Vazirmatn font
- 100% offline, no framework, no CDN, no server — each app keeps its data in your own browser's `localStorage`

### ▶️ Run offline
1. Clone this repository or click **Code → Download ZIP** on GitHub and extract it.
2. Open `index.html` in any browser — all 27 apps are reachable from there.
3. (Optional) Serve locally: `python3 -m http.server 8000`, then open `http://localhost:8000`.

Copy the folder to a USB drive, phone or any offline computer; everything is bundled.

> 🌐 **GitHub Pages ready:** A `.nojekyll` file at the repository root lets GitHub Pages serve all bundled files (fonts and the `apps/` folder) directly without Jekyll processing. Enabling Pages on the `main` branch makes this same page available at `https://m38d1.github.io/mehdi-apps/` — the local `index.html` remains the offline way to run everything.

### 📦 The 27 apps

### Learning (7 apps)
- **[Learn Excel](apps/learn-excel-fa/index.html)** — A practical 24-lesson Excel course: formulas, functions, pivot tables and charts — offline. · [repo](https://github.com/m38d1/learn-excel-fa)
- **[Learn Word](apps/learn-word-fa/index.html)** — Formatting, styles, automatic table of contents and professional document layout in 24 offline lessons. · [repo](https://github.com/m38d1/learn-word-fa)
- **[Learn PowerPoint](apps/learn-ppt-fa/index.html)** — Slide design, animation, slide masters and professional delivery in 24 offline lessons. · [repo](https://github.com/m38d1/learn-ppt-fa)
- **[Learn Python](apps/learn-python-fa/index.html)** — Python programming basics, from variables and loops to functions and files in 24 lessons. · [repo](https://github.com/m38d1/learn-python-fa)
- **[Learn Networking](apps/learn-network-fa/index.html)** — From OSI and TCP/IP models to IP addressing, DNS and network security in 24 offline lessons. · [repo](https://github.com/m38d1/learn-network-fa)
- **[Learn English](apps/learn-english-fa/index.html)** — English vocabulary, grammar and useful phrases in 24 lessons with everyday examples. · [repo](https://github.com/m38d1/learn-english-fa)
- **[Exam Score Calculator](apps/study-score-fa/index.html)** — Weighted percentage per subject with negative marking, estimated scaled score and subject chart. · [repo](https://github.com/m38d1/study-score-fa)

### Tools & Productivity (13 apps)
- **[Chat Topics](apps/chat-topics-fa/index.html)** — Organize conversation topics and notes, pin the important ones and track their status. · [repo](https://github.com/m38d1/chat-topics-fa)
- **[Document Scanner](apps/doc-scanner-fa/index.html)** — Clean scans, smart edge cropping and multi-page PDF export — all in your browser, offline. · [repo](https://github.com/m38d1/doc-scanner-fa)
- **[Iran Internet Plans](apps/iran-internet-fa/index.html)** — Compare 12 Iranian operators: mobile (4G/5G), TD-LTE and ADSL plans by price per gigabyte. · [repo](https://github.com/m38d1/iran-internet-fa)
- **[Gym & Workout Log](apps/workout-log-fa/index.html)** — Smart questionnaire and personalized program, set and record logging, muscle map and recovery. · [repo](https://github.com/m38d1/workout-log-fa)
- **[Daily Habits & Tasks](apps/daily-habits-fa/index.html)** — Daily habits and today's tasks with priorities, a weekly map and ready-made templates. · [repo](https://github.com/m38d1/daily-habits-fa)
- **[Focus Timer](apps/pomodoro-fa/index.html)** — Focus, short break and long break timers with session logging and weekly stats. · [repo](https://github.com/m38d1/pomodoro-fa)
- **[Book Reading Tracker](apps/book-tracker-fa/index.html)** — Track progress of books you are reading, pages read and average progress across shelves. · [repo](https://github.com/m38d1/book-tracker-fa)
- **[Polls & Voting](apps/polls-fa/index.html)** — Create polls, vote quickly and see live bar results — offline. · [repo](https://github.com/m38d1/polls-fa)
- **[Unit Calc & Converter](apps/unit-calc/index.html)** — Calculator with history and converters for length, weight, temperature, area, volume, speed, data and time — fully offline.
- **[Triple Calendar & Date Converter](apps/triple-calendar/index.html)** — Jalali, Gregorian and Hijri calendars with date conversion, date difference and age calculator — fully offline.
- **[Document & Warranty Reminders](apps/doc-reminders/index.html)** — Track ID cards, passports, insurance, car registration, warranties and subscriptions with expiry countdowns — offline.
- **[Everyday Toolbox](apps/everyday-toolbox/index.html)** — QR code generator, strong password generator, world clock and bill splitter — four handy tools, fully offline.
- **[Offline PDF Toolkit](apps/pdf-toolkit/index.html)** — Convert images to PDF, merge PDFs and extract pages — all in your browser, fully offline, no server uploads.

### Finance & Daily (4 apps)
- **[Currency & Gold Calculator](apps/currency-gold-fa/index.html)** — Convert currency, gold, coins and crypto with your own rates, and track portfolio value and profit. · [repo](https://github.com/m38d1/currency-gold-fa)
- **[Monthly Expense Ledger](apps/expense-ledger-fa/index.html)** — Record income and expenses, budgets, accounts, categories and a 6-month trend chart. · [repo](https://github.com/m38d1/expense-ledger-fa)
- **[Weekly Meal Plan](apps/meal-plan-fa/index.html)** — A 14-meal weekly plan, an automatic shopping list and tick-off items. · [repo](https://github.com/m38d1/meal-plan-fa)
- **[Car Service & Expense Log](apps/car-log-fa/index.html)** — Odometer, periodic services, reminders, fuel consumption and a monthly expense log. · [repo](https://github.com/m38d1/car-log-fa)

### Media & Fun (3 apps)
- **[Movies & Series](apps/movies-list-fa/index.html)** — Your personal watchlist: watching, queued and watched, with a poster and details for each title. · [repo](https://github.com/m38d1/movies-list-fa)
- **[Music Mood Board](apps/music-board-fa/index.html)** — Mood-based music suggestions, personal playlists and offline playback — no internet needed. · [repo](https://github.com/m38d1/music-board-fa)
- **[Football Predictions](apps/football-predict-fa/index.html)** — European leagues, upcoming fixtures, score predictions and a points table. · [repo](https://github.com/m38d1/football-predict-fa)

### 📲 Install as a PWA
On GitHub Pages (`https://m38d1.github.io/mehdi-apps/`) or any HTTPS host, open the hub or any app and choose “Add to Home Screen / Install app” in your browser menu. Every app has its own Service Worker that precaches its full shell; the hub caches only its own shell and leaves `apps/*` to each app's Service Worker. Service Worker registration requires `https://` or `localhost`; opening `index.html` directly via `file://` still works without a Service Worker.

### ☁️ Worker API template (`worker-api-template/`)
`worker-api-template/` is a zero-dependency Cloudflare Worker template exposing `GET /api/health`, `/api/rates`, `/api/football`, `/api/internet-packages` and `/api/all`, with edge caching (Cache API + optional KV), configurable TTL/stale windows, CORS and a bundled offline sample fallback marked `sample: true`. All upstream URLs in `wrangler.toml` are **empty placeholders** and no API keys or tokens are stored in this repository; edit `wrangler.toml` and set credentials with `wrangler secret put`. See `worker-api-template/README.md` for details.

---

<div align="center">

توسعه داده شده توسط [**مهدی عسکری**](https://mehdiaskari.ir) · [@m38d1](https://github.com/m38d1)

Developed by [**Mehdi Askari**](https://mehdiaskari.ir) · [@m38d1](https://github.com/m38d1)

</div>

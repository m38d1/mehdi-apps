# مهدی‌اپس — کاورهای Open Graph و GitHub Social Preview

> **جای فایل‌ها در مخزن:** تصویرهای `og/*.png` در `assets/og/` هستند (۳۲ کاور + `party-games-fa.png`)؛ این راهنما، `og-meta-snippets.json`، `og-meta-snippet-party-games-fa.json` و پوستر `og-overview-poster.png` در `docs/og/` نگه‌داری می‌شوند.

بستهٔ کامل **۳۲ کاور ۱۲۰۰×۶۳۰ PNG** برای هاب `mehdi-apps` و هر ۳۱ مینی‌اپ آفلاین آن: یک خانوادهٔ بصری یکدست (**Swiss Paper** برای اپ‌ها، **Obsidian Calm** برای هاب به‌عنوان کارت پرچمِ معکوس) با رنگ امضای هر دسته از حجم کلی فقط حدود ۱۰٪ صفحه را رنگ می‌زند و کنتراست متن‌ها در همهٔ کارت‌ها بالاتر از WCAG AA (۴.۵:۱) است.

- ۱۰۰٪ آفلاین: فونت **Vazirmatn** و آیکون‌های **sleek** در ساخت به‌کار رفته و داخل خودِ PNGها نشسته‌اند؛ هیچ CDN یا درخواست خارجی در ساخت استفاده نشده است.
- هر تصویر: **۱۲۰۰×۶۳۰ پیکسل**، PNG، نسبت ۱٫۹۱:۱ (اندازهٔ پیشنهادی Open Graph، Twitter `summary_large_image` و GitHub Social Preview).
- ساخت با Chromium (Playwright) در همین محیط؛ فایل‌های `work_og_images/build/` فقط ابزار بازتولید است و جزو بسته نیست.

## ۱) محتوای بسته

```
mehdi-apps-og-images/
├── og/
│   ├── hub.png                 کاور هاب (کارت معکوس تیره)
│   └── <slug>.png              ۳۱ کاور اپ‌ها
├── og-meta-snippets.json       تگ‌های آمادهٔ OG/Twitter برای هر ۳۲ صفحه
├── og-overview-poster.png      پوستر ۴×۸ برای دیدن همهٔ کارت‌ها یک‌جا
└── OG_README.md                همین راهنما
```

`og-overview-poster.png` را می‌توانید در README مخزن یا برای معرفی بسته هم استفاده کنید.

## ۲) نصب تصاویر در مخزن

الگوی آدرس در `og-meta-snippets.json` این است:

```
https://m38d1.github.io/mehdi-apps/assets/og/<slug>.png
```

پس فقط پوشهٔ `og/` را در ریشهٔ مخزن `mehdi-apps` به مسیر `assets/og/` کپی کنید:

```bash
# از کنار پوشهٔ استخراج‌شدهٔ mehdi-apps-og-images
cd mehdi-apps
mkdir -p assets/og
cp -f ../mehdi-apps-og-images/og/*.png assets/og/
ls assets/og | wc -l        # خروجی: 32
```

> اگر می‌خواهید تصاویر جای دیگری باشند، فقط `og:image` / `twitter:image` را در قطعه‌کدها با همان مسیر جدید هم‌راستا کنید.

## ۳) افزودن تگ‌ها به صفحه‌ها

فایل `og-meta-snippets.json` برای هر `slug` یک بلوک HTML کامل در کلید `html` دارد (۱۵ تگ: `og:title`، `og:description`، `og:url`، `og:image` + type/width/height/alt، `og:site_name`، `og:locale`، `og:type` و `twitter:*`). عین همان بلوک را داخل `<head>` صفحه بچسبانید:

| کجا | کدام بلوک |
|---|---|
| `index.html` ریشهٔ مخزن (هاب) | `items[].slug == "hub"` |
| `apps/<slug>/index.html` هر اپ | `items[].slug == "<slug>"` |

نکته‌ها:

- آدرس‌ها **مطلق** هستند. در اپ‌ها هم نباید نسبی باشند؛ چون صفحه‌های اپ زیر `apps/<slug>/` سرو می‌شوند و اسکرپرها هم آدرس مطلق را بهتر می‌فهمند.
- اگر اپ را در **ریپوی مستقل GitHub Pages** خودش هم منتشر می‌کنید، برای آن صفحه `og:url` را به آدرس همان ریپو و `og:image` را به آدرس تصویر موجود در همان ریپو تغییر دهید (مثلاً `<repo>/assets/og/<slug>.png`). بقیهٔ تگ‌ها بدون تغییر معتبرند.
- مقدار `og:image:alt` و `twitter:image:alt` از قبل پر شده (دسترس‌پذیری برای اسکرین‌ریدرها و پیش‌نمایش‌ها).
- ترتیب پیشنهادی در `<head>`: بعد از `<title>` و `<meta name="description">` و قبل از لینک‌های manifest/آیکون.

## ۴) GitHub Social Preview (تصویر پیش‌نمایش ریپو)

گیت‌هاب تصویر Social Preview را از تگ‌های صفحه نمی‌خواند و باید دستی آپلود شود:

1. در گیت‌هاب بروید به **مخزن `m38d1/mehdi-apps` → Settings → General**.
2. پایین صفحه به بخش **Social preview** بروید و **Edit** را بزنید.
3. فایل **`og/hub.png`** را از همین بسته آپلود کنید (۱۲۰۰×۶۳۰ و حدود ۲۵۰ تا ۲۸۰ کیلوبایت؛ سقف گیت‌هاب ۱ مگابایت است).
4. **Save** را بزنید. برای هر ریپوی مستقل اپ‌ها هم می‌توانید `og/<slug>.png` همان اپ را آپلود کنید.

## ۵) بازبینی پیش‌نمایش و کش

- پیش‌نمایش را در تلگرام (ارسال لینک با `?v=2`)، واتساپ، لینکدین یا **opengraph.xyz** ببینید.
- تلگرام/فیسبوک/لینکدین تصویر را **کش** می‌کنند؛ اگر بعد از تغییر تصویر، نسخهٔ قبلی را دیدید، چند دقیقه تا چند ساعت صبر کنید یا لینک را با پارامتر تازه (`?v=<عدد>`) تست کنید.
- چون فایل‌ها PNG با پسوند اصلی‌اند و محتوای باینری‌شان تغییر نمی‌کند، نیازی به تغییر نام فایل‌ها نیست.

## ۶) مشخصات طراحی

- **ابعاد:** ۱۲۰۰×۶۳۰، حاشیهٔ امن ≥ ۴۰ پیکسل از هر طرف؛ در برش‌های ۱٫۹۱:۱ چیزی از عنوان و دامنه حذف نمی‌شود.
- **چیدمان فارسی/RTL:** پنل آیکون در سمت چپ، ستون متن راست‌چین (برچسب دسته → خط تأکید → عنوان درشت Vazirmatn Bold → زیرعنوان یک‌خطی → خط جداکننده → `mehdiaskari.ir` و نشان `آفلاین · PWA`).
- **رنگ:** برای هر اپ دقیقاً `accentHex` تأییدشدهٔ همان اپ در `apps-config.json` به کار رفته (`finance #059669`، `life #D97706`، `learn #4F46E5`، `tools #2563EB`، `health #0D9488`، `play #9333EA`) و هاب `#2A3444`/ابسیدین.
- **آیکون‌ها:** همان آیکون‌های sleek (گوشه‌گرد ۲۳٪ با گرادیان مات) روی پنل تیره با هالهٔ ملایم رنگ دسته؛ برای هاب، پنل روشن کاغذی تا آیکون تیرهٔ هاب خوانا بماند.
- **کنتراست:** همهٔ متن‌ها ≥ ۴٫۵:۱ (WCAG AA) — بررسی عددی خودکار انجام شد.
- **بدون متن بریده‌شده:** اندازهٔ عنوان (۱ یا ۲ خط)، زیرعنوان (همیشه یک‌خطی) و برچسب انگلیسی زیر آیکون به‌صورت خودکار با اندازه‌گیری واقعی متن در Chromium تنظیم شده‌اند.

## ۷) فهرست ۳۲ کاور

| slug | نام فارسی | دسته | رنگ امضا | فایل |
|---|---|---|---|---|
| `hub` | مهدی‌اپس | هاب یکپارچه | `#2A3444` | `og/hub.png` |
| `expense-ledger-fa` | دخل‌وخرج ماهانه | مالی و حسابداری | `#059669` | `og/expense-ledger-fa.png` |
| `fa-invoice` | فاکتور و پیش‌فاکتور | مالی و حسابداری | `#059669` | `og/fa-invoice.png` |
| `currency-gold-fa` | حسابگر ارز و طلا | مالی و حسابداری | `#059669` | `og/currency-gold-fa.png` |
| `triple-calendar` | تقویم سه‌گانه و تبدیل تاریخ | زمان و زندگی | `#D97706` | `og/triple-calendar.png` |
| `car-log-fa` | سرویس و خرج ماشین | زمان و زندگی | `#D97706` | `og/car-log-fa.png` |
| `doc-reminders` | یادآور مدارک و گارانتی | زمان و زندگی | `#D97706` | `og/doc-reminders.png` |
| `pmbok8-offline` | راهنمای PMBOK ویرایش هشتم | آموزش و مطالعه | `#4F46E5` | `og/pmbok8-offline.png` |
| `arshad-it-offline` | معلم آفلاین ارشد IT (۱۲۷۶) | آموزش و مطالعه | `#4F46E5` | `og/arshad-it-offline.png` |
| `book-tracker-fa` | ردیاب کتاب و مطالعه | آموزش و مطالعه | `#4F46E5` | `og/book-tracker-fa.png` |
| `learn-excel-fa` | آموزش اکسل | آموزش و مطالعه | `#4F46E5` | `og/learn-excel-fa.png` |
| `learn-word-fa` | آموزش ورد | آموزش و مطالعه | `#4F46E5` | `og/learn-word-fa.png` |
| `learn-ppt-fa` | آموزش پاورپوینت | آموزش و مطالعه | `#4F46E5` | `og/learn-ppt-fa.png` |
| `learn-python-fa` | آموزش پایتون | آموزش و مطالعه | `#4F46E5` | `og/learn-python-fa.png` |
| `learn-network-fa` | آموزش شبکه | آموزش و مطالعه | `#4F46E5` | `og/learn-network-fa.png` |
| `learn-english-fa` | آموزش زبان انگلیسی | آموزش و مطالعه | `#4F46E5` | `og/learn-english-fa.png` |
| `study-score-fa` | درصدگیر و تراز آزمون | آموزش و مطالعه | `#4F46E5` | `og/study-score-fa.png` |
| `unit-calc` | ماشین‌حساب و تبدیل واحد | ابزار و فنی | `#2563EB` | `og/unit-calc.png` |
| `everyday-toolbox` | جعبه‌ابزار روزمره | ابزار و فنی | `#2563EB` | `og/everyday-toolbox.png` |
| `pdf-toolkit` | جعبه‌ابزار PDF | ابزار و فنی | `#2563EB` | `og/pdf-toolkit.png` |
| `doc-scanner-fa` | اسکنر اسناد و PDF | ابزار و فنی | `#2563EB` | `og/doc-scanner-fa.png` |
| `polls-fa` | نظرسنجی و رأی‌گیری | ابزار و فنی | `#2563EB` | `og/polls-fa.png` |
| `chat-topics-fa` | موضوعات گفتگو | ابزار و فنی | `#2563EB` | `og/chat-topics-fa.png` |
| `offline-survival-kit` | کیت بقای آفلاین | ابزار و فنی | `#2563EB` | `og/offline-survival-kit.png` |
| `iran-internet-fa` | مقایسه بسته‌های اینترنت | ابزار و فنی | `#2563EB` | `og/iran-internet-fa.png` |
| `daily-habits-fa` | عادت‌ها و کارهای امروز | سلامت و عادت | `#0D9488` | `og/daily-habits-fa.png` |
| `pomodoro-fa` | تایمر تمرکز | سلامت و عادت | `#0D9488` | `og/pomodoro-fa.png` |
| `meal-plan-fa` | برنامه غذایی هفته | سلامت و عادت | `#0D9488` | `og/meal-plan-fa.png` |
| `workout-log-fa` | لاگ تمرین و باشگاه | سلامت و عادت | `#0D9488` | `og/workout-log-fa.png` |
| `movies-list-fa` | فیلم و سریال | بازی و سرگرمی | `#9333EA` | `og/movies-list-fa.png` |
| `music-board-fa` | حال‌وهوای موزیک | بازی و سرگرمی | `#9333EA` | `og/music-board-fa.png` |
| `football-predict-fa` | پیش‌بینی فوتبال | بازی و سرگرمی | `#9333EA` | `og/football-predict-fa.png` |

## ۸) اگر خواستید چیزی را تغییر دهید

فایل‌های منبع بازتولید در `work_og_images/build/` هستند:

- `data.py` — فهرست اپ‌ها، زیرعنوان‌های یک‌خطی و نگاشت دسته‌ها (منبع واحد حقیقت)
- `card.css` — طراحی کارت‌ها و پوستر
- `build.py` — ساخت صفحه‌های HTML، `og-meta-snippets.json` و همین راهنما
- `render.py` — رندر ۳۲ کارت و پوستر با Playwright و بررسی‌های خودکار

پس از هر تغییر: `python3 build.py && python3 render.py` و دوباره بسته‌بندی ZIP.

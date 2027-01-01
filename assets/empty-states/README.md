# مهدی‌اپس — کاور OG اپ ۳۲ام + پک Empty States

> **جای فایل‌ها در مخزن:** SVGهای شش‌گانه در `assets/empty-states/svg/`، استایل و دمو و پوستر در همین `assets/empty-states/`، کاور `party-games-fa` در `assets/og/party-games-fa.png` و قطعه‌کد OG آن در `docs/og/og-meta-snippet-party-games-fa.json` است.

دو پک تصویری مکمل برای مخزن `mehdi-apps`:

- **A) کاور OG اپ `party-games-fa`** — یک کارت **۱۲۰۰×۶۳۰** با همان خانوادهٔ بصری `mehdi-apps-og-images.zip` (Swiss Paper + پنل تیرهٔ آیکون با هالهٔ بنفش `#9333EA`) به‌همراه قطعه‌کد آمادهٔ OG/Twitter.
- **B) پک Empty State** — ۶ تصویر خطی مینیمال **SVG ۲۴۰×۱۶۰** برای ۶ دسته، سازگار با هر دو پوستهٔ روشن (Swiss Paper) و تیره (Obsidian Calm) و همان ۶ پالت تأییدشدهٔ `[data-accent]`، به‌همراه CSS، دموی آفلاین و پوستر نمای کلی.

همه‌چیز ۱۰۰٪ آفلاین است: فونت Vazirmatn و همهٔ تصاویر داخل خود بسته‌اند و در رندر هیچ درخواست خارجی ثبت نشد.

---

## A) کاور OG — بازی‌های دورهمی (`party-games-fa`)

| قلم | مقدار |
|---|---|
| فایل تصویر | `og/party-games-fa.png` |
| ابعاد و فرمت | **۱۲۰۰×۶۳۰ پیکسل**، PNG، RGB، نسبت ۱٫۹۱:۱ |
| حجم | 266,092 بایت (259.9 KB) — زیر سقف ۳۰۰ کیلوبایت |
| طرح | عیناً همان قالب ۳۲ کارت قبلی: پنل تیرهٔ آیکون سمت چپ با هالهٔ بنفش، کاغذ `#F6F4EE`، برچسب «بازی و سرگرمی · MEHDI APPS»، خط تأکید، عنوان Vazirmatn Bold ۷۲px یک‌خطی، زیرعنوان ۲۵px، `mehdiaskari.ir` و نشان «آفلاین · PWA · بدون اینترنت» |
| آیکون | `icons/icon-512.png` نسخهٔ visual v2 از `party-games-fa-visual-v2.zip` (sleek، گوشه‌گرد ۲۳٪) |
| فونت‌ها | Vazirmatn Regular/Bold محلی (هر دو `loaded`) |
| متادیتا | `og-meta-snippet-party-games-fa.json` — **همان اسکیمای** `og-meta-snippets.json`: کلیدهای `items[]` یکسان و بلوک `html` با ۱۶ تگ `<meta>` (همان بلوکی که README پک قبلی «۱۵ تگی» می‌نامد: `og:type`، `og:site_name`، `og:locale`، `og:title`، `og:description`، `og:url`، `og:image` + type/width/height/alt، `twitter:card`، `twitter:title`، `twitter:description`، `twitter:image`، `twitter:image:alt`) |
| عنوان OG | `بازی‌های دورهمی — مهدی‌اپس` |
| توضیح OG | `راهنمای تصویری ۶ بازی جمعی با کارت‌های نقش سه‌بعدی، تایمر و امتیازشمار.` |

### نصب (۴ قدم)
1. تصویر را کنار بقیهٔ کاورها بگذارید:
   ```bash
   cp og/party-games-fa.png <repo>/assets/og/party-games-fa.png
   ```
2. بلوک `items[0].html` را از `og-meta-snippet-party-games-fa.json` در `<head>` فایل `apps/party-games-fa/index.html` بچسبانید — بعد از `<title>` و `<meta name="description">` و پیش از لینک‌های manifest/آیکون.
3. آدرس‌ها از قبل مطلق و درست‌اند: `og:url = https://m38d1.github.io/mehdi-apps/apps/party-games-fa/` و `og:image = https://m38d1.github.io/mehdi-apps/assets/og/party-games-fa.png`.
4. برای Social Preview ریپوی مستقل اپ، همین PNG را در GitHub → Settings → General → Social preview آپلود کنید.

> اگر تصویر را جای دیگری گذاشتید، فقط `og:image` / `twitter:image` را در همان بلوک با مسیر تازه هم‌راستا کنید.

---

## B) پک Empty State — ۶ دسته × روشن و تیره

| فایل SVG | پالت `[data-accent]` | اکسنت روشن | اکسنت تیره | کجا استفاده می‌شود |
|---|---|---|---|---|
| `empty-finance.svg` | `data-accent="finance"` — مالی و حسابداری | `#059669 + #2563EB` | `#34D399 + #93C5FD` | نبود تراکنش / قلم فاکتور |
| `empty-study.svg` | `data-accent="learn"` — آموزش و مطالعه | `#4F46E5` | `#A5B4FC` | بانک غلط‌های خالی / نبود نشان |
| `empty-media.svg` | `data-accent="play"` — بازی و سرگرمی | `#9333EA` | `#D8B4FE` | لیست تماشای خالی / جستجوی بی‌نتیجه |
| `empty-tools.svg` | `data-accent="tools"` — ابزار و فنی | `#2563EB` | `#93C5FD` | تاریخچهٔ خالی / نبود مورد سنجاق‌شده |
| `empty-health.svg` | `data-accent="health"` — سلامت و عادت | `#0D9488` | `#5EEAD4` | نبود تمرین یا عادت امروز |
| `empty-life.svg` | `data-accent="life"` — زمان و زندگی | `#D97706` | `#F6C57B` | نبود یادآور یا رویداد برای این روز |

- **ابعاد هر SVG:** `viewBox="0 0 240 160"` و `width="240" height="160"` (نسبت ۳:۲). در `.es-empty__art` عرض ۲۴۰px (ارتفاع خودکار ۱۶۰px) و در پوستر با عرض ۱۹۰px (۱۲۷px) نمایش داده شده است.
- **ساختار:** بدون `id`، بدون `<script>`، بدون `<style>` و بدون هیچ URL خارجی؛ فقط خطوط هندسی، `stroke-linecap="round"` و `fill`های نرم. رنگ‌ها از `var(--es-*)` با fallback روشن می‌آیند، پس هم inline در اپ و هم به‌تنهایی قابل استفاده‌اند.
- **پالت‌ها:** عیناً مقادیر تأییدشدهٔ `hub.css v3` برای ۶ دسته (`finance`/`life`/`learn`/`tools`/`health`/`play`)؛ مالی یک اکسنت دوم آبی برای اسکناس دارد (`#2563EB` روشن / `#93C5FD` تیره).

### فایل‌های همراه
| فایل | توضیح |
|---|---|
| `empty-states/empty-states.css` | توکن‌ها و کامپوننت: پوستهٔ روشن (Swiss Paper: `#FAF9F6` / `#FFFFFF` / `#141413`)، پوستهٔ تیره (Obsidian Calm: `#0B0D10` / `#12161C` / `#F2F4F7`)، انتخابگرهای `[data-theme="light"]`، `[data-theme="dark"]`، `[data-theme-preview]` و fallback `@media (prefers-color-scheme: dark)`؛ نگاشت `[data-accent]`؛ کلاس‌های `.es-empty`, `.es-empty__art`, `.es-empty__title`, `.es-empty__desc`, `.es-empty__action`, `.es-empty__action--quiet`, `.es-card`. همهٔ فاصله‌ها با خصوصیت‌های منطقی (RTL/LTR-safe). |
| `empty-states/empty-states-demo.html` | دموی مستقل و آفلاین: سوییچ روشن/تیره/سیستم (همان کلید `panel_theme` اپ‌ها) + ۶ کارت، هر کدام SVG + یک عنوان یک‌خطی + یک دکمهٔ اقدام. |
| `empty-states/empty-states-overview.png` | پوستر نمای کلی **1560×782** (153,710 بایت): دو پنل روشن و تیره کنار هم، هر پنل ۳×۲ کارت (۱۲ کارت در کل). |
| `empty-states/svg/*.svg` | همان ۶ فایل مستقل SVG. |
| `empty-states/fonts/*.ttf` | Vazirmatn محلی برای دمو/پوستر (فقط خانوادهٔ `"Vazirmatn ES"`؛ در اپ خودتان فونت خودش را دارد). |

### استفادهٔ سریع (Drop-in)
```html
<link rel="stylesheet" href="empty-states.css">

<div class="es-empty" data-accent="play">
  <!-- کل محتوای empty-media.svg را این‌جا inline کنید و class="es-empty__art" بدهید -->
  <svg class="es-empty__art" viewBox="0 0 240 160" …>…</svg>
  <h2 class="es-empty__title">لیست تماشا خالیه</h2>
  <p class="es-empty__desc">فیلم یا سریالی به صف اضافه کن.</p>
  <button type="button" class="es-empty__action">افزودن به لیست</button>
</div>
```
- **پوسته:** روی `<html data-theme="dark">` یا `light` بگذارید (یا مثل هاب با اسکریپت بوت از `panel_theme` حل کنید)؛ اگر `data-theme` نبود، ترجیح سیستم (`prefers-color-scheme`) اعمال می‌شود.
- **SVG باید inline باشد** تا متغیرهای CSS را از ظرف `[data-accent]` و پوسته ارث ببرد. اگر با `<img src="svg/…svg">` استفاده شود، فقط رنگ‌های fallback (پالت روشن) اعمال می‌شود.
- **دکمه:** کپسول اکسنت نرم (`--es-accent-soft` + `--es-accent-text` + حاشیهٔ `--es-accent-line`) که در هر ۱۲ حالت (۶ دسته × ۲ پوسته) کنتراست ≥ ۴٫۵:۱ دارد.
- **اندازه در موبایل:** `.es-empty__art` با `max-inline-size: 100%` جمع می‌شود؛ دمو در عرض ۳۹۰px بدون سرریز افقی تست شد.

---

## بررسی‌های انجام‌شده
- **رندر:** Chromium headless (Playwright) · `og/party-games-fa.png` با viewport 1200×630 و `device_scale_factor=1`؛ پوستر با ۱۵۶۰px عرض و اسکرین‌شات full-page؛ دمو در روشن، تیره و موبایل ۳۹۰px.
- **درخواست خارجی:** صفر (در رندر OG، دمو و پوستر با listener روی `request` بررسی شد).
- **OG:** ابعاد ۱۲۰۰×۶۳۰ ✓ · حجم 266,092 بایت < ۳۰۰ KB ✓ · فونت‌ها `Vazir 400/700 loaded` ✓ · آیکون ۵۱۲px load ✓ · `fitAll` بدون بریدگی: عنوان ۷۲px یک‌خطی، زیرعنوان ۲۵px، برچسب ۱۳px ✓.
- **SVGها:** XML معتبر، `viewBox="0 0 240 160"`، بدون `id`/`script`/`http`، دارای `role="img"` و `aria-label` فارسی ✓.
- **پوستر:** دو پنل با پس‌زمینهٔ `rgb(250,249,246)` (روشن) و `rgb(11,13,16)` (تیره) و ۱۲ کارت ✓.
- **کنتراست:** متن اصلی/متن کم‌رنگ و دکمهٔ اقدام در هر ۶ دسته و هر دو پوسته ≥ ۴٫۵:۱ (WCAG AA) ✓.
- **دمو:** ۶ کارت، عنوان‌ها همه یک‌خطی، دکمه‌ها ۳۹px، بدون سرریز افقی در ۱۲۴۰px و ۳۹۰px ✓.

---

## SHA-256 فایل‌های بسته

| فایل | حجم (بایت) | SHA-256 |
|---|---|---|
| `empty-states/empty-states-demo.html` | 15,545 | `523bcb9e2579187e0a417da9071c1e9fe1908c782ec5837ad174ce29992802a8` |
| `empty-states/empty-states-overview.png` | 153,710 | `1f594576be907ff3ea9bd88dfc47015a91df4e2113c0d31f9757630ff79399f5` |
| `empty-states/empty-states.css` | 10,560 | `4a06a909c0a570d5e3216389aba55955c7a9d427ec39c855713f5e502586f94b` |
| `empty-states/fonts/Vazirmatn-Bold.ttf` | 126,880 | `d6594b7993a655a5cb37330bf398aaf3d85d67ff062580cd7122a379d8613adc` |
| `empty-states/fonts/Vazirmatn-Regular.ttf` | 241,328 | `696249a2c74b39ffdef55de4df2809c5b639d3ff80d618d8160a095d2fd49dca` |
| `empty-states/svg/empty-finance.svg` | 2,004 | `75841d2b32ae9ccc17a09269a09e4aaddbfedd232dbec389cfbe4fdb109bf079` |
| `empty-states/svg/empty-health.svg` | 903 | `98ce8b217ad71798dfbdd571de4d73e260ad1cbb82ff59740439e4e5a0ff8a71` |
| `empty-states/svg/empty-life.svg` | 1,355 | `a57144a50bf536f4c1bf68984a95b7c28820142e313f43eb10280f109b6fd16e` |
| `empty-states/svg/empty-media.svg` | 1,650 | `8f7d4bae2188e62f65c811ead19ce15e624bc913e02db545df3864242bcd012c` |
| `empty-states/svg/empty-study.svg` | 1,598 | `5481f8205377aba8f4ca29d96cd0bd1dbd23e618cb6e4408d3cc6631e2fa89fb` |
| `empty-states/svg/empty-tools.svg` | 1,506 | `299407e06c880411f1809d20efd9fea18cb97e9b33f46601b6802d7f195c41ef` |
| `og-meta-snippet-party-games-fa.json` | 3,775 | `801d795e819f12abd0e34466f7ea88ec14840017886645314e496e625fba032f` |
| `og/party-games-fa.png` | 266,092 | `d668b1186be46a29b3a9bd19a95c0ea01168f48119a083b015edb2bd3258a0e0` |

> هش خودِ `README.md` (چون جدول داخلش است) در این جدول نیست. حجم ZIP و SHA-256 آن در گزارش تحویل آمده است.

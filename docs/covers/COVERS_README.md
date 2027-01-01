# پک کاورهای ۳بعدی مات — ۷ اپ اصلی mehdi-apps

> **جای فایل‌ها در مخزن `mehdi-apps`:** تصویرها در `assets/covers/` (هر دو فرمت)، استایل کارت در `assets/hero-card.css`، فونت‌ها در `assets/fonts/`، و همین راهنما + دمو + پوستر در `docs/covers/` هستند. در دمو، مسیر `hero-card.css` و `covers/*.webp` به‌صورت نسبی (`../../assets/...`) به‌روز شده تا از همین‌جا باز شود.

**سبک:** Editorial 3D Matte Hero Covers (Apple Arcade / MasterClass) — اشیای سرامیکی مات و شیشه‌ای فراستی در **نیمهٔ چپ** تصویر، فضای منفیِ خالیِ اُبسیدین `#0D1117` در **نیمهٔ راست** برای متن فارسی RTL. تصویرها **هیچ متن، عدد، لوگو یا واترمارکی ندارند**.

| قلم | مقدار |
|---|---|
| تعداد کاور | **۷** (۳ کاور تأییدشدهٔ قبلی + ۴ کاور جدید هم‌سبک) |
| فرمت‌ها | PNG منبع (1344×756) + WebP بهینه (1280×720) برای هر کاور |
| ابعاد PNG | **1344×756** (نسبت ۱۶:۹) |
| ابعاد WebP | **1280×720** · کیفیت ۸۲ · متد ۶ |
| حجم کل | PNG: **5.74 MB** · WebP: **113.8 KB** |
| فونت | Vazirmatn Regular/Bold محلی در `fonts/` (بدون CDN) |
| وابستگی بیرونی | **صفر** — کاملاً آفلاین و سازگار با `file://` |

## ۱) فایل‌ها

| فایل | توضیح |
|---|---|
| `covers/<slug>.png` | منبع با کیفیت بالا (1344×756) — برای OG، فروشگاه و آرشیو |
| `covers/<slug>.webp` | نسخهٔ سبک 1280×720 برای PWA/APK آفلاین (هر کدام ۱۲ تا ۲۶ کیلوبایت) |
| `hero-card.css` | کامپوننت کارت + گرادیان scrim برای دو تم Obsidian Calm (تیره) و Swiss Paper (روشن) |
| `hero-covers-demo.html` | دموی زندهٔ هر ۷ کارت با کلید تغییر تم (تیره/روشن) |
| `hero-covers-overview.png` | پیش‌نمایش عمودی هر ۷ کارت در قالب ۱۰۸۰px فارسی RTL (1620×3791 px، 3.20 MB) |
| `COVERS_README.md` | همین راهنما |

## ۲) کاورها

| اسلاگ | اپ | دسته | رنگ تأکید | PNG | WebP | SHA-256 (۱۶ رقم اول PNG) | SHA-256 (۱۶ رقم اول WebP) |
|---|---|---|---|---|---|---|---|
| `expense-ledger-fa` | دخل‌وخرج ماهانه | مالی و حسابداری | `#059669` + `#2563EB` | 1344×756 · 810.0 KB | 1280×720 · 12.8 KB | `b302fe2ff2f1f05f…` | `fe16699d778edba8…` |
| `movies-list-fa` | فیلم و سریال | رسانه و سرگرمی | `#9333EA` | 1344×756 · 913.2 KB | 1280×720 · 25.2 KB | `1f6dce6dd2ec1adb…` | `a7d93034cbc96ca0…` |
| `pmbok8-offline` | راهنمای PMBOK ویرایش هشتم | آموزش و مطالعه | `#4F46E5` | 1344×756 · 809.0 KB | 1280×720 · 16.5 KB | `86d8aaf75f6400a1…` | `139b464cfde391ce…` |
| `arshad-it-offline` | معلم آفلاین ارشد IT | آموزش و مطالعه | `#4F46E5` + `#22D3EE` | 1344×756 · 909.1 KB | 1280×720 · 21.0 KB | `339b5c57eb4d9c5f…` | `9105564a8c757fa2…` |
| `fa-invoice` | فاکتور و پیش‌فاکتور | مالی و حسابداری | `#059669` + `#2563EB` | 1344×756 · 802.1 KB | 1280×720 · 11.9 KB | `49d94742b86f03c3…` | `195c81828f104280…` |
| `triple-calendar` | تقویم سه‌گانه | زمان و برنامه | `#D97706` + `#B45309` | 1344×756 · 816.3 KB | 1280×720 · 14.4 KB | `248c27ed5b1cf5f5…` | `1a716397d1fa39b1…` |
| `party-games-fa` | بازی‌های دورهمی | بازی و سرگرمی | `#9333EA` + `#C084FC` | 1344×756 · 820.8 KB | 1280×720 · 12.1 KB | `c7637fe67e448b93…` | `5dd4ce91bd81b52a…` |

### منشأ کاورها
- **سه کاور تأییدشده** بدون بازتولید و بدون تغییر پیکسل کپی شده‌اند:
  - `expense-ledger-fa` ← `downloads/cover-sample-finance.png`
  - `movies-list-fa` ← `downloads/cover-sample-movies.png`
  - `pmbok8-offline` ← `downloads/cover-sample-pmbok.png`
- **چهار کاور جدید** با ابزار `images` و همان دستور زبان پرامپت ساخته شده‌اند (پرامپت‌ها در بخش ۶).

## ۳) اندازه‌ها و SHA-256 کامل

| فایل | SHA-256 | بایت |
|---|---|---|
| `covers/expense-ledger-fa.png` | `b302fe2ff2f1f05fa141cb724f9b01d079f4bf4b7062a3336d27fd71638b8e7f` | 829,475 |
| `covers/expense-ledger-fa.webp` | `fe16699d778edba825049d0fc7f6dbb1da8be88ca6a995f19537ebca96e7c22e` | 13,064 |
| `covers/movies-list-fa.png` | `1f6dce6dd2ec1adb1c5fec1c8d542b852cf966c7748664eca6670ee56e17323c` | 935,126 |
| `covers/movies-list-fa.webp` | `a7d93034cbc96ca0c3e871d972db023a62ddb7726320b33b77a86ab77baafe7f` | 25,852 |
| `covers/pmbok8-offline.png` | `86d8aaf75f6400a1eb8e692f978c69e7cd0ce2ee67186c3798098574ab4032da` | 828,375 |
| `covers/pmbok8-offline.webp` | `139b464cfde391ceae20ab79bdf0ed5d11d959a827fd4262cb95e5956ba9859a` | 16,864 |
| `covers/arshad-it-offline.png` | `339b5c57eb4d9c5fb712a82a5e60622a9cd3c03e9cbb425ac3241473a2ad9229` | 930,957 |
| `covers/arshad-it-offline.webp` | `9105564a8c757fa234582a9497c1a0249925db1633a13bfc117ff00213143568` | 21,490 |
| `covers/fa-invoice.png` | `49d94742b86f03c3e0e48adb83f4233e6bff27bef9cb907aeafc17fff3407c9a` | 821,305 |
| `covers/fa-invoice.webp` | `195c81828f104280d3a91121aa0cd020d4415a3f8f59a6ece3b8829163309c59` | 12,160 |
| `covers/triple-calendar.png` | `248c27ed5b1cf5f5f7441d2c98ef5ff39cd155495413d444d102f603d676fb3c` | 835,888 |
| `covers/triple-calendar.webp` | `1a716397d1fa39b14f7ddf7af9226773ef20e2bf2fe0ba3ee83ec5e0f4a9726c` | 14,718 |
| `covers/party-games-fa.png` | `c7637fe67e448b93d2dbd144b4ec6299c7c020afbdc9e46ea05e126192fa0443` | 840,540 |
| `covers/party-games-fa.webp` | `5dd4ce91bd81b52a58b777550749adbd066126bdcfe764960dc22ed754491f1c` | 12,428 |
| `hero-covers-overview.png` | `aa9b541f10597e6723a6f2d1dc2343221bb8ab717de8e5003d7b759bd3eb6b55` | 3,354,198 |
| `hero-card.css` | `667e4f6b639f79790bfde14242d5dcdc0589c28e299a1a7b79cfab0d5ae9c7b0` | 5,197 |
| `hero-covers-demo.html` | `805072134246fd69b76ee6ebb2c3cc09b3e3986d39b624709085af6f34c79bbb` | 8,063 |
| `fonts/Vazirmatn-Regular.ttf` | `696249a2c74b39ffdef55de4df2809c5b639d3ff80d618d8160a095d2fd49dca` | 241,328 |
| `fonts/Vazirmatn-Bold.ttf` | `d6594b7993a655a5cb37330bf398aaf3d85d67ff062580cd7122a379d8613adc` | 126,880 |

## ۴) استفادهٔ سریع (Drop-in)

۱. تصاویر را در مخزن کنار هم بگذارید (مثلاً `assets/covers/`):

```bash
mkdir -p <repo>/assets/covers
cp covers/*.webp <repo>/assets/covers/
cp covers/*.png  <repo>/assets/covers/   # اختیاری: فقط برای OG/فروشگاه
cp hero-card.css <repo>/assets/hero-card.css
cp -r fonts <repo>/assets/fonts
```

۲. در صفحهٔ هاب یا هر اپ، استایل و کارت را بگذارید (نمونهٔ هاب، فایل‌ها در `assets/`):

```html
<link rel="stylesheet" href="./assets/hero-card.css">

<article class="hero-card" style="--acc:#059669;--acc2:#2563EB">
  <img class="hero-card__bg" src="./assets/covers/expense-ledger-fa.webp"
       alt="دخل‌وخرج ماهانه" width="1280" height="720" loading="lazy" decoding="async">
  <div class="hero-card__scrim" aria-hidden="true"></div>
  <div class="hero-card__content">
    <span class="hero-card__pill">مالی و حسابداری</span>
    <h2 class="hero-card__title">دخل‌وخرج ماهانه</h2>
    <p class="hero-card__sub">موجودی، دونات رنگی و بودجه‌ی ماه — کاملاً آفلاین</p>
    <a class="hero-card__cta" href="./apps/expense-ledger-fa/">باز کردن دفتر <span aria-hidden="true">←</span></a>
  </div>
</article>
```

۳. **تم روشن (Swiss Paper):** کافی است روی `<html>` (یا روی والد کارت) بگذارید:

```html
<html lang="fa" dir="rtl" data-theme="light">
<!-- یا بدون تغییر html: <div class="theme-swiss-paper"> ... </div> -->
```

همین یک ویژگی، scrim، رنگ متن، پیل دسته‌بندی و دکمهٔ CTA را به کاغذ گرم `#F6F4EE` با متن `#12161F` تبدیل می‌کند. اگر می‌خواهید کارت با تم اپ هماهنگ شود، `data-theme` را از همان کلید `panel_theme` اپ ست کنید (`light` → Swiss Paper، `dark`/`system` → Obsidian Calm).

### متغیرهای CSS هر کارت
| متغیر | کاربرد |
|---|---|
| `--acc` | رنگ اصلی دسته (پیل، حاشیهٔ فوکوس) |
| `--acc2` | رنگ دوم اختیاری برای گرادیان پیل (مثلاً `#059669` + `#2563EB`) |
| `--hc-height` | ارتفاع کارت (پیش‌فرض `310px`) |
| `--hc-radius` | گردی گوشه‌ها (پیش‌فرض `28px`) |

### نکات RTL و موبایل
- گرادیان scrim با `90deg` فیزیکی نوشته شده تا سمت **راست** (جای متن فارسی) تیره/کاغذی شود؛ در حالت LTR هم قابل استفاده است.
- پیل‌ها `white-space: nowrap` دارند؛ عنوان‌ها تا عرض `64%` کارت جا می‌شوند.
- زیر `720px` کارت خودکار به چیدمان «تصویر ۱۶:۹ بالا، متن پایین» تغییر می‌کند و scrim حذف می‌شود.
- تصاویر با `width="1280" height="720"` و `loading="lazy"` آمده‌اند تا CLS صفر باشد و در PWA آفلاین بار اول کوچک بماند.

## ۵) نگاشت رنگ دسته‌ها
| دسته | رنگ اصلی | کاورها |
|---|---|---|
| مالی و حسابداری | Emerald `#059669` + Cobalt `#2563EB` | `expense-ledger-fa`، `fa-invoice` |
| رسانه و سرگرمی / بازی | Play Violet `#9333EA` (+ نقره‌ای گرم) | `movies-list-fa` (پیل: رسانه و سرگرمی)، `party-games-fa` (پیل: بازی و سرگرمی) |
| آموزش و مطالعه | Learning Indigo `#4F46E5` (+ سیان سرد) | `pmbok8-offline`، `arshad-it-offline` |
| زمان و برنامه | Life Amber `#D97706` + برنز گرم | `triple-calendar` |

## ۶) پرامپت‌های تولید (برای بازتولید یا کاور بعدی)
دستور زبان یکسان برای همه: *ultra-minimalist editorial 3D abstract background cover art, wide 16:9, objects on LEFT only, calm empty dark obsidian negative space `#0D1117` on RIGHT half reserved for text, diffused ambient studio lighting, subtle fine film grain, NO text/numbers/logos/icons/watermarks.*

- **`arshad-it-offline`** — `Ultra-minimalist editorial 3D abstract background cover art, wide 16:9 horizontal composition. On the LEFT side only: a cluster of stacked frosted translucent glass rounded squares and precision matte ceramic cubes arranged like neural network layers, with a sleek smooth matte ceramic curved optical ring arcing beside them. Deep indigo-violet ambient glow (#4F46E5) with a subtle cool cyan rim-light highlight catching the glass edges. The RIGHT half is completely empty calm dark obsidian matte negative space (#0D1117), gradient fading to near black, reserved for text. Diffused ambient studio lighting, soft long shadows, subtle fine film grain, premium Apple Arcade MasterClass aesthetic. ABSOLUTELY NO text, NO numbers, NO logos, NO icons, NO watermarks, NO letters.`
- **`fa-invoice`** — `Ultra-minimalist editorial 3D abstract background cover art, wide 16:9 horizontal composition. On the LEFT side only: a crisp smooth white matte ceramic folded A4 document sheet, gently curling and floating at an angle, next to a small minimalist frosted translucent glass prism seal resting on a slim horizontal matte slate bar. Ambient lighting: soft emerald green glow (#059669) from the upper left blending into deep cobalt blue (#2563EB) toward the right. The RIGHT half is completely empty calm dark obsidian matte negative space (#0D1117), gradient fading to near black, reserved for text. Diffused ambient studio lighting, soft shadows, subtle fine film grain, premium Apple Arcade MasterClass aesthetic. ABSOLUTELY NO text, NO numbers, NO logos, NO icons, NO watermarks, NO letters.`
- **`triple-calendar`** — `Ultra-minimalist editorial 3D abstract background cover art, wide 16:9 horizontal composition. On the LEFT side only: a trio of smooth overlapping matte ceramic crescent and circular ring dial shapes, like three abstract calendar dials in warm off-white ceramic, alongside a translucent amber-tinted frosted glass rounded tile. Warm amber glow (#D97706) with soft warm bronze ambient light from the upper left. The RIGHT half is completely empty calm dark obsidian matte negative space (#0D1117), gradient fading to near black, reserved for text. Diffused ambient studio lighting, soft long shadows, subtle fine film grain, premium Apple Arcade MasterClass aesthetic. ABSOLUTELY NO text, NO numbers, NO logos, NO icons, NO watermarks, NO letters, NO date grids.`
- **`party-games-fa`** — `Ultra-minimalist editorial 3D abstract background cover art, wide 16:9 horizontal composition. On the LEFT side only: a fanned stack of smooth blank white matte ceramic playing cards, completely blank with no markings, and a small translucent frosted glass rounded die cube hovering softly above them with completely blank faces and no pips. Playful violet ambient glow (#9333EA) with soft magenta and cool silver rim light. The RIGHT half is completely empty calm dark obsidian matte negative space (#0D1117), gradient fading to near black, reserved for text. Diffused ambient studio lighting, soft shadows, subtle fine film grain, premium Apple Arcade MasterClass aesthetic. ABSOLUTELY NO text, NO numbers, NO logos, NO icons, NO watermarks, NO letters, NO pips.`

## ۷) بررسی و تأیید
- هر ۴ تصویر جدید با `read_file` بازبینی شد: بدون متن/عدد/لوگو/واترمارک، نورپردازی استودیویی هم‌خانوادهٔ سه کاور تأییدشده، اشیا فقط در نیمهٔ چپ و نیمهٔ راست خالی. هر ۷ کاور PNG دقیقاً **1344×756** هستند.
- کیفیت WebP: **PSNR ۴۲٫۶ تا ۴۴٫۲ دسی‌بل** نسبت به PNG هم‌اندازه — با حجم فقط ۱۲ تا ۲۶ کیلوبایت برای هر کاور.
- `hero-covers-overview.png` با Playwright + Chromium رندر شد: **1620×3791** پیکسل (لِی‌اوت ۱۰۸۰px با deviceScaleFactor=۱٫۵)، همهٔ ۷ تصویر رندر شده، همهٔ عنوان‌ها و زیرعنوان‌ها یک‌خطی، بدون سرریز افقی و **بدون هیچ درخواست بیرونی** (فونت و تصاویر درون‌ریز).
- `hero-covers-demo.html` با `file://` تست شد: هر ۷ تصویر WebP بارگذاری شدند، Vazirmatn 400/700 هر دو `loaded`، کلید تم بین Obsidian Calm و Swiss Paper جابه‌جا می‌کند (پس‌زمینه `#F6F4EE`، متن `#12161F`)، در عرض ۳۹۰px هم بدون سرریز افقی است و کارت‌ها به چیدمان تصویر-بالا/متن-پایین می‌روند.
- صحت آرشیو ZIP با `python3 -m zipfile -t` بررسی شد.

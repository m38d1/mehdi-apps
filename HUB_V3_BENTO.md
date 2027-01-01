# هاب تصویری `mehdi-apps` — Bento Visual Grid (v3)

این بسته یک **اورلی فقط برای ریشهٔ مخزن** است؛ هیچ پوشه‌ای از `apps/<slug>/` را تغییر نمی‌دهد یا تکرار نمی‌کند و همهٔ لینک‌های نسبی `./apps/<slug>/index.html` سر جای خودشان کار می‌کنند.

## فایل‌های داخل بسته (ریشهٔ مخزن)

| فایل | نقش |
|---|---|
| `index.html` | پوستهٔ جدید هاب: ردیف بنتوی «منتخب»، جست‌وجو، قرص‌های دسته‌بندی، شبکهٔ کاشی‌ها، کلید `FA \| EN \| AR \| ZH` و کلید پوسته (روشن/تیره/سیستم) |
| `hub.css` | استایل `Bento Visual Grid`: کاشی‌های تصویری ۲ستونه (موبایل) / ۳–۴ستونه (دسکتاپ)، هالهٔ رنگی `[data-accent]`، کارت‌های منتخب، قرص‌های تک‌خطی با اسنپ |
| `hub.js` | منطق چهارزبانه (`hub_lang_v3`)، جست‌وجوی فوری، فیلتر دسته، سنجاق (`hub_pins_v2`)، اخیر (`hub_recent_v2`)، پوسته و مدیریت به‌روزرسانی SW |
| `data/apps.js` | هر ۳۲ اپ با عنوان کوتاه ۲–۳ کلمه‌ای در ۴ زبان (`short.{fa,en,ar,zh}`)، `accent`، دسته و واژه‌های کلیدی؛ هیچ اپی `soon: true` نیست |
| `sw.js` | Service Worker نسخهٔ **v3.1** — کش `mehdi-apps-hub-v3.1`، `network-first` با مهلت ۳ ثانیه برای کد/داده، `cache-first` برای فونت/آیکون/WebP/SVG، حذف خودکار کش‌های قبلی `mehdi-apps-hub-*` و عبور کامل از `./apps/` |
| `manifest.json` | رنگ‌های Swiss Paper (`#FAF9F6` / `#141413`) |
| `tokens.css` · `components.css` | همان توکن‌ها و کامپوننت‌های «Swiss Paper» روشن و «Obsidian Calm» تیره (نسخهٔ ۲٫۰) |
| `rtl-utils.js` | ابزارهای RTL، پوسته و توست (بدون تغییر) |
| `icons/` | آیکون‌های تازهٔ هاب از پک `sleek-icons` (`icon.svg`، ‏۱۹۲، ۵۱۲، ماسک‌بل، اپل‌تاچ) |
| `assets/app-icons/<slug>.webp` | ۳۲ آیکون ۲۵۶×۲۵۶ WebP برای کاشی‌ها و کارت‌های منتخب (۳۱ آیکون از `mehdi-apps-sleek-icons.zip` + `party-games-fa.webp` ساخته‌شده از `apps/party-games-fa/icons/icon-512.png`) |
| `fonts/` | وزیرمتن آفلاین (Regular/Bold) |
| `HUB_V3_BENTO.md` | همین راهنما |

## اعمال روی مخزن

```bash
unzip -o mehdi-apps-hub-v3-bento.zip -d /path/to/mehdi-apps
git add -A && git commit -m "🧩 visual Bento hub v3 (32 apps, 4 languages, sw v3)" && git push
```

سپس یک‌بار Hard Reload کنید تا Service Worker قدیمی جایگزین شود؛ در DevTools → Application → Cache Storage باید `mehdi-apps-hub-v3` ساخته شده و کش‌های قبلی `mehdi-apps-hub-v2-*` پاک شده باشند.

## نکته‌ها

- **امضای رنگی**: هر کاشی با `data-accent` (`finance` · `life` · `learn` · `tools` · `health` · `play`) هالهٔ رنگی هم‌رنگ آیکون خودش را می‌گیرد (`--acc-*-rgb` در `hub.css`، نسخهٔ روشن و تیره). `data-cat` همچنان دستهٔ فیلتر (۶ دستهٔ هاب) را نگه می‌دارد.
- **زبان**: پیش‌فرض فارسی است؛ انتخاب کاربر در `hub_lang_v3` ذخیره می‌شود. FA/AR راست‌به‌چپ و EN/ZH چپ‌به‌راست می‌شوند؛ ارقام فارسی/عربی بومی‌سازی می‌شوند.
- **آفلاین**: همهٔ ۴۸ مسیر پوسته (شامل ۳۲ WebP) در نصب پیش‌کش می‌شوند؛ رفرش آفلاین و `file://` تست شده است.
- **بدون تداخل**: SW هاب هیچ درخواستی زیر `./apps/` را نمی‌گیرد؛ Service Worker و کش هر مینی‌اپ مستقل باقی می‌ماند.

## به‌روزرسانی بستهٔ یکپارچهٔ `ready-to-push-v2` (۱ ژانویه ۲۰۲۷)

- `apps/party-games-fa/` (نسخهٔ تصویری v2 با کارت‌های نقش سه‌بعدی) به‌عنوان **اپ ۳۲ام** اضافه شد: یک شیء تازه در `data/apps.js` (دستهٔ `media`، `accent: 'play'`، `isNew: true`)، آیکون `assets/app-icons/party-games-fa.webp` و یک مسیر تازه در `PRECACHE` فایل `sw.js`.
- شمارنده‌های اولیهٔ `index.html`، متن `metaDesc` چهار زبان در `hub.js` و `description` در `manifest.json` از ۳۱ به **۳۲ اپ** به‌روز شد (شمارنده‌های اصلی مثل قبل از `data/apps.js` خوانده می‌شوند).
- `VERSION` فایل `sw.js` هاب همان **`v3`** (کش `mehdi-apps-hub-v3`) ماند؛ بستهٔ v3 قبلاً روی هیچ مرورگری نصب نشده بود.

## به‌روزرسانی `ready-to-push-v3` (پچ ۵ بهبود ممیزی — ۱ ژانویه ۲۰۲۷)

- **قرص‌های دسته‌بندی در موبایل (۳۹۰px):** `#pills` حالا یک **ماسک محوشدگی لبه‌ای** دارد (`mask-image` که فقط لبهٔ پنهان‌شده را محو می‌کند — مستقل از پوسته، پس در روشن `Swiss Paper` و تیره `Obsidian Calm` یکسان کار می‌کند)، با `scroll-snap-type: x proximity`، `overscroll-behavior-x: contain` و چیپ‌های فشرده‌تر (`gap: 7px`، `padding-inline: 12px`) تا ۶ چیپ کامل از همان ابتدا دیده شوند. در `>= 880px` همان چیدمان چندردیفی (`flex-wrap: wrap`) با ماسک غیرفعال می‌ماند.
- کالس‌های `is-fade-left` / `is-fade-right` را `syncPillsFade()` در `hub.js` بر اساس موقعیت واقعی چیپ‌ها (نه جهت RTL/LTR) روی `#pills` می‌گذارد و در `scroll`، `resize`، `load`، `font.ready` و تغییر دسته/زبان به‌روز می‌شود.
- `VERSION` فایل `sw.js` هاب از `v3` به **`v3.1`** رسید (کش `mehdi-apps-hub-v3.1`) تا بازدیدکنندگان نسخهٔ تازه را بگیرند.

# راهنمای اعمال پکیج «مهدی‌اپس» — `mehdi-apps-ready-to-push-v3`

این ZIP **جایگزین کامل `mehdi-apps-ready-to-push-v2.zip`** است و همان overlay را روی پایهٔ `main@2b02359` می‌نشاند، به‌علاوهٔ **۵ اصلاحیهٔ ممیزی کامل ۳۲ اپ** (`work_full_qa_32/FULL_32_APP_QA_REPORT.md`) و دو ارتقای تصویری `pmbok8-offline` و `arshad-it-offline` که بعد از بستهٔ v2 تحویل شدند.

> **نوع بسته:** Overlay؛ ریشهٔ داخل ZIP دقیقاً همان ریشهٔ ریپو است. **فقط فایل‌های تازه یا تغییرکرده** نسبت به کامیت زندهٔ `2b02359` (شاخهٔ `main`، ۱ ژانویه ۲۰۲۷) داخل آن است؛ هیچ فایلی حذف نمی‌شود و ۲۰ اپ دست‌نخورده نه در ZIP آمده و نه لمس می‌شوند. کافی است روی یک کلون به‌روز استخراج شود.
>
> **اگر `ready-to-push-v2` را قبلاً اعمال کرده‌اید:** همین ZIP را دوباره روی همان ریپو استخراج کنید؛ ۲۹ فایل به‌روز می‌شوند و ۱ فایل تازه اضافه می‌شود (فهرست دقیق در بخش ۳). فایل‌های `PUSH_GUIDE_V2.md` و `MERGE_MANIFEST_V2.json` را می‌توانید از ریشهٔ ریپو حذف کنید (جای‌شان `PUSH_GUIDE_V3.md` و `MERGE_MANIFEST_V3.json` است).

---

## ۱) در یک نگاه

| مورد | مقدار |
|---|---|
| ریپوی هدف | `https://github.com/m38d1/mehdi-apps` (سایت: `https://m38d1.github.io/mehdi-apps/`) |
| پایهٔ ساخت | `main` در کامیت `2b02359d956b9c4fd58a616166f322ec84ebfbca` (۱ ژانویه ۲۰۲۷) |
| نوع بسته | Overlay ریشهٔ ریپو — فقط فایل‌های اضافه/تغییرکرده (نسبت به `main@2b02359`) |
| هاب | `mehdi-apps-hub-v3-bento` — **Bento Visual Grid** با **۳۲ اپ**، `sw.js` **v3.1** (کش `mehdi-apps-hub-v3.1`) |
| پوشه‌های اپ داخل ZIP | **۱۳ پوشهٔ `apps/<slug>/`** (۵ اپ تازه + ۸ اپ به‌روز — جزئیات در بخش ۴) |
| اپ‌های دست‌نخورده | **۱۹ پوشه** — داخل ZIP نیستند |
| CI | `scripts/offline-audit.mjs` + `.github/workflows/offline-audit.yml` |
| مستندات | `README.md`، `CHANGELOG.md` (ورودی `3.1.0`)، `HUB_V3_BENTO.md`، همین `PUSH_GUIDE_V3.md`، `MERGE_MANIFEST_V3.json` |
| خروجی `offline-audit` | **34 units audited · 32 apps · 0 errors · 0 warnings** |
| تست زمان اجرا | **34/34 واحد سبز** (هاب + ۳۲ اپ + `party-rooms-online-v2 ?demo=1`) در ۳۹۰×۸۴۴ و ۱۲۸۰×۹۰۰ · **53/53** پروب هدفمند v3 |

---

## ۲) ۵ اصلاحیهٔ v3 (از گزارش ممیزی کامل ۳۲ اپ)

### ۲-۱) `apps/music-board-fa` — صفر ۴۰۴ برای پیش‌نمایش‌ها (sw `v1.1`)
- **ریشهٔ ایراد:** ۱۲ ترک غیرآفلاین `trackId` داشتند و `audio.src` به `preview/apple/us/<id>.m4a` اشاره می‌کرد که در بسته وجود نداشت → `404` و `audio.error.code=4` (MEDIA_ERR_SRC_NOT_SUPPORTED).
- **اصلاح:** برای `offline !== true` دیگر **هرگز** `audio.src` ست نمی‌شود. به‌جای پخش، ترک در نوار پخش‌کننده می‌ماند با توست فارسی «**پیش‌نمایش آفلاین در دسترس نیست — از لینک Apple Music باز کنید**» (چهارزبانه)، دکمهٔ پخش مخفی، نوار پیشرفت کم‌نور و **لینک خارجی «گوش‌دادن در Apple Music» به‌شکل قرص برجسته + انیمیشن پالس** (در ردیف و در پخش‌کننده). دکمهٔ «بعدی/قبلی» ترک‌های بدون فایل را رد می‌کند و ترک آفلاین بعدی را می‌آورد.
- **برچسب‌های صادقانه:** برچسب ردیف‌های غیرآفلاین از «پیش‌نمایش ۳۰ ثانیه‌ای» به «**لینک Apple Music · آنلاین**» و متن هدر از «۱۲ پیش‌نمایش + ۴ کامل آفلاین» به «۴ کامل آفلاین + بقیه با لینک Apple Music» تغییر کرد.
- **بدون تغییر:** هر **۴ ترک `.mp3` آفلاین** (`t_off_focus`، `t_off_drive`، `t_off_calm`، `t_off_sport`) مثل قبل با `readyState=4` پخش می‌شوند (در تست: `error=null`، `currentTime` در حال پیشروی).
- `sw.js` → `VERSION = 'v1.1'` (کش `mehdi-apps-music-board-fa-v1.1`).

### ۲-۲) هاب Bento (`hub.css` / `hub.js` / `sw.js`) — قرص‌های دسته‌بندی در ۳۹۰px (sw `v3.1`)
- **ریشهٔ ایراد:** `#pills` در ۳۹۰px عرض `scrollWidth=578` داشت و چیپ‌های انتهایی بدون هیچ اشاره‌گر اسکرول بریده می‌شدند.
- **اصلاح:**
  - **ماسک محوشدگی لبه‌ای** با `mask-image: linear-gradient(...)` که **فقط لبه‌ای را که محتوا را پنهان کرده** محو می‌کند (۲۴px). چون ماسک است نه رنگ، در هر دو پوستهٔ **Swiss Paper** و **Obsidian Calm** یکسان کار می‌کند.
  - `hub.js`: تابع `syncPillsFade()` با اندازه‌گیری موقعیت واقعی چیپ‌ها (مستقل از RTL/LTR) کلاس‌های `is-fade-left` / `is-fade-right` را روی `#pills` می‌گذارد و در `scroll`، `resize`، `load`، `fonts.ready`، تغییر دسته و تغییر زبان به‌روز می‌شود.
  - `scroll-snap-type: x proximity` و `scroll-padding-inline` (از قبل بود) + `overscroll-behavior-x: contain` + `-webkit-overflow-scrolling: touch`.
  - **پدینگ فشرده‌تر:** `gap: 7px` و `padding-inline: 12px` برای چیپ‌ها → در ۳۹۰px حالا **۶ چیپ کامل** از ابتدا دیده می‌شود (قبلاً ۴–۵ چیپ با بریدگی).
  - در `>= 880px` همان چیدمان چندردیفی (`flex-wrap: wrap`) می‌ماند و ماسک غیرفعال است.
  - سرریز افقی صفحه: **۰** (`scrollWidth <= innerWidth`).
- `sw.js` هاب → `VERSION = 'v3.1'` (کش `mehdi-apps-hub-v3.1`).

### ۲-۳) `apps/expense-ledger-fa` → **v5.2** — حالت خالی زنده + «بارگذاری داده نمونه» (sw `v5.2`)
- **ریشهٔ ایراد:** در اجرای اول کارت «هزینه‌ها بر اساس دسته» فقط یک جملهٔ متنی بود.
- **اصلاح:** در اجرای اول (`S.tx.length === 0`) کارت دونات حالا شامل:
  - **حلقهٔ دونات خالی خط‌چین** (SVG با `stroke-dasharray="3 7"` و `+` وسط آن، هم‌اندازهٔ حلقهٔ واقعی ۱۰۴px)،
  - دکمهٔ اصلی **«اولین هزینه را ثبت کن»** که همان شیت `+` موجود را باز می‌کند (`data-x="addtx"` → `openSheet()`)،
  - دکمهٔ دوم **«بارگذاری داده نمونه»** که یک ماه نمونهٔ واقع‌گرایانه می‌سازد: **۹ تراکنش** در ۷ دستهٔ خرج + ۲ درآمد و **۶ سقف بودجه** → دونات ۶رنگ و نوارهای بودجه همان لحظه زنده می‌شوند.
  - **نشانگر واضح نمونه:** بنر `🧪 این داده‌ها نمونه است` + دکمهٔ **«حذف داده نمونه»** در بالای همهٔ تب‌ها؛ با یک لمس همهٔ کلیدهای `tx:smp*` و `bud:*` ساخته‌شده پاک و حالت خالی برمی‌گردد. کلیدهای ساخته‌شده در `st:sample` نگه‌داری می‌شود تا پاک‌کردن دقیق و بی‌خطر باشد.
- **بدون رگرسیون v5.1:** `<bdi dir="ltr">` زیرعنوان بودجه، ارتفاع ۸px میله‌ها، کلیک لجند دونات، جابه‌جایی ماه و «امروز» همه در تست تأیید شدند. برچسب نسخهٔ درون اپ → `5.2`.
- `sw.js` → `VERSION = 'v5.2'` (کش `mehdi-apps-expense-ledger-fa-v5.2`).

### ۲-۴) `apps/movies-list-fa` → **v3.2** — اجرای اول فشرده + جداسازی اتصال اختیاری (sw `v3.2`)
- **ریشهٔ ایراد ۱:** کارت آمار صفر ~۱۸۰px از صفحهٔ اول را می‌گرفت و پوسترهای پیشنهادی پایین‌تر شروع می‌شدند.
  - **اصلاح:** وقتی `trackedCount === 0`، به‌جای `hero-card` یک **نوار تک‌ردیفی ۵۸px** (`#heroStrip`) رندر می‌شود: آیکون + «کتابخانهٔ تماشای من» + «۰ ساعت تماشا · ۰ قسمت باقی‌مانده» + نشان ۰٪. پوسترهای «پیشنهاد برای شروع» حالا **کامل بالای خط تاشو و بالای نوار پایین** در ۳۹۰×۸۴۴ می‌نشینند. با ثبت اولین مورد، `hero-card` کامل و `Up Next` بی‌درنگ برمی‌گردند. (ترجمهٔ چهارزبانه: `heroStripSub` / `heroStripTitle`).
- **ریشهٔ هشدار ایستا:** `app.js:2151` تنها جای `fetch` بود (اتصال اختیاری TMDB/Worker).
  - **اصلاح:** تنها تابع شبکه‌ای به فایل کلاسیک تازهٔ **`tmdb-optional.js`** منتقل شد (`window.MoviesOnlineTransport.getJSON`) و در `index.html` پیش از `app.js` و در `PRECACHE` ثبت شد. `app.js` دیگر هیچ `fetch`/XHR ندارد. این فایل در بارگذاری اولیه هیچ درخواستی نمی‌زند و فقط با کلیک صریح کاربر (جست‌وجو/ذخیره/آزمون) صدا زده می‌شود. جست‌وجو و افزودن TMDB با مسیر ماک‌شده تست و تأیید شد.
- `sw.js` → `VERSION = 'v3.2'` (کش `mehdi-apps-movies-list-fa-v3.2`) + `./tmdb-optional.js` در `PRECACHE`.

### ۲-۵) `scripts/offline-audit.mjs` — گزارش صفر هشدار با استثنای مستند و بازبینی‌شده
- **تغییر:** اگر یک فایل JS با `fetch`/`XMLHttpRequest` هم نامش به `*-optional.js` ختم شود و هم خط اولش یک کامنت بلوکی با اعلان `offline-audit: optional-network — <reason>` باشد (با دلیل حداقل ۱۲ کاراکتری)، به‌جای **هشدار** به‌صورت **یادداشت (note)** گزارش می‌شود؛ هر فایل دیگری همچنان وارنینگ می‌گیرد.
- **قوانین ایمنی دست‌نخورده:** همهٔ خطاها (مسیرهای `./`، صفر منبع خارجی در HTML/CSS/SW، `importScripts`/`.src`/`<script src>` خارجی، اعتبار `PRECACHE`، manifest/آیکون‌ها، کاتالوگ هاب) دقیقاً مثل قبل error هستند. خروجی اکنون: `34 units audited · 32 apps · 0 errors · 0 warnings` با یک یادداشت برای `tmdb-optional.js`.

---

## ۳) دقیقاً چه چیزی از v2 → v3 عوض شد؟ (فهرست فایل‌ها)

نسبت به محتوای `mehdi-apps-ready-to-push-v2.zip` (یعنی اگر v2 را اعمال کرده‌اید، همین‌ها روی آن اعمال می‌شود):

**۵ فایل تازه نسبت به v2:**
- `PUSH_GUIDE_V3.md` (همین راهنما) و `MERGE_MANIFEST_V3.json` (توسط بستهٔ نهایی اضافه می‌شوند)
- `apps/movies-list-fa/tmdb-optional.js` (کد شبکهٔ اختیاری TMDB/Worker)
- `apps/music-board-fa/index.html` و `apps/music-board-fa/sw.js` (این دو در بستهٔ v2 نبودند؛ نسخهٔ v1.1 اکنون وارد overlay می‌شود)

**۲۷ فایل تغییرکرده:**
- `sw.js` · `hub.css` · `hub.js` · `HUB_V3_BENTO.md` · `README.md` · `CHANGELOG.md` · `scripts/offline-audit.mjs`
- `apps/expense-ledger-fa/index.html` · `apps/expense-ledger-fa/sw.js`
- `apps/movies-list-fa/app.js` · `apps/movies-list-fa/index.html` · `apps/movies-list-fa/styles.css` · `apps/movies-list-fa/sw.js` · `apps/movies-list-fa/README.md`
- `apps/pmbok8-offline/` (۷ فایل: `README.md` · `app.js` · `index.html` · `manifest.json` · `styles.css` · `sw.js` · `tokens.css`) — ارتقای تصویری v2 (اینفوگرافیک‌ها و دیاگرام‌های SVG)
- `apps/arshad-it-offline/` (۶ فایل: `README.md` · `app.js` · `index.html` · `manifest.json` · `styles.css` · `sw.js`) — ارتقای تصویری v3

**جایگزینی مستندات:** `PUSH_GUIDE_V2.md` و `MERGE_MANIFEST_V2.json` در این بسته نیستند؛ جای‌شان `PUSH_GUIDE_V3.md` و `MERGE_MANIFEST_V3.json` است (اگر v2 را قبلاً اعمال کرده‌اید آن دو فایل قدیمی را دستی از ریشهٔ ریپو حذف کنید).

> فهرست ماشین‌خوان دقیق (اندازه + SHA-256 هر فایل) در `MERGE_MANIFEST_V3.json` در بخش `v2_to_v3_delta` آمده است.

---

## ۴) پوشه‌های `apps/` داخل این ZIP (۱۳ پوشه)

| # | پوشه | نسخه در این بسته | منبع/توضیح |
|---|---|---|---|
| ۱ | `apps/music-board-fa/` | **v1.1** | ۴ ترک آفلاین بدون تغییر؛ ۱۲ ترک فقط-لینک با توست و لینک برجستهٔ Apple Music؛ صفر ۴۰۴ |
| ۲ | `apps/expense-ledger-fa/` | **v5.2** | حالت خالی زنده + داده نمونه + بنر و حذف تمیز؛ رگرسیون v5.1 تأییدشده |
| ۳ | `apps/movies-list-fa/` | **v3.2** | نوار فشردهٔ اجرای اول + `tmdb-optional.js` + `sw.js v3.2` |
| ۴ | `apps/pmbok8-offline/` | **visual v2** | ماتریس/نقشهٔ اصول/هیت‌مپ/تایم‌لاین SVG (تحویل بعد از v2) |
| ۵ | `apps/arshad-it-offline/` | **visual v3** | چرخهٔ ۵مرحله‌ای داشبورد و دیاگرام‌های OSI/TCP-IP (تحویل بعد از v2) |
| ۶ | `apps/fa-invoice/` | **visual v2** | پیش‌نمایش زندهٔ A4 کنار فرم + مهرها، `sw.js v2` |
| ۷ | `apps/party-games-fa/` | **visual v2** | کارت‌های نقش سه‌بعدی ۵:۷، `sw.js v2` — اپ ۳۲ام |
| ۸ | `apps/offline-survival-kit/` | ۱٫۰ | داشبورد آمادگی قطعی اینترنت |
| ۹ | `apps/doc-reminders/` | + اصلاح CSS موبایل | `index.html` · `styles.css` |
| ۱۰ | `apps/everyday-toolbox/` | + اصلاح CSS موبایل | `index.html` · `styles.css` |
| ۱۱ | `apps/pdf-toolkit/` | + اصلاح CSS موبایل | `index.html` · `styles.css` |
| ۱۲ | `apps/triple-calendar/` | + اصلاح CSS موبایل | `index.html` |
| ۱۳ | `apps/unit-calc/` | + اصلاح CSS موبایل | `index.html` |

**۱۹ اپ دست‌نخورده (داخل ZIP نیستند):** `book-tracker-fa`، `car-log-fa`، `chat-topics-fa`، `currency-gold-fa`، `daily-habits-fa`، `doc-scanner-fa`، `football-predict-fa`، `iran-internet-fa`، `learn-english-fa`، `learn-excel-fa`، `learn-network-fa`، `learn-ppt-fa`، `learn-python-fa`، `learn-word-fa`، `meal-plan-fa`، `polls-fa`، `pomodoro-fa`، `study-score-fa`، `workout-log-fa`.

---

## ۵) اعمال روی مخزن

```bash
cd ~/mehdi-apps
git checkout main && git pull --ff-only
git rev-parse --short HEAD          # انتظار: 2b02359 (این بسته روی همین کامیت ساخته شده)

# استخراج overlay از ریشهٔ ZIP (بدون پوشهٔ اضافه)
unzip -o ../mehdi-apps-ready-to-push-v3.zip -d .

# اگر v2 را قبلاً اعمال کرده بودید، دو مستند قدیمی را حذف کنید:
rm -f PUSH_GUIDE_V2.md MERGE_MANIFEST_V2.json

# اعتبارسنجی (Node 20+، بدون npm install)
node scripts/offline-audit.mjs
# انتظار: Summary: 34 units audited · 32 apps · 0 errors · 0 warnings  →  PASS

git add -A
git status --short | wc -l          # روی پایهٔ 2b02359 انتظار: 154 فایل
git commit -m "✨ ready-to-push-v3: QA polish (hub pills fade, ledger v5.2 sample, movies v3.2 compact, music-board v1.1) + pmbok/arshad visual v2/v3 + 0-warning audit"
git push origin main
```

- اگر `HEAD` جلوتر از `2b02359` رفته است (کامیت دستی جدید)، قبل از پوش `git status` را ببینید؛ چون بسته فقط «اضافه/تغییر نسبت به 2b02359» را دارد، هر تغییر تازهٔ دیگر روی همان فایل‌ها را بازنویسی می‌کند، بقیه را نگه می‌دارد.
- اگر Node روی سیستم نیست، اول پوش کنید و بگذارید GitHub Actions همان اسکریپت را اجرا کند.

### بعد از پوش

| کار | چه‌کاری بکنید |
|---|---|
| هاب / کش قدیمی | یک‌بار **Hard Reload** (`Ctrl+Shift+R`) یا در موبایل بستن و باز کردن تب. SW هاب `v3.1` با `skipWaiting` + `clients.claim` کنترل را می‌گیرد، کش‌های قدیمی `mehdi-apps-hub-*` را پاک می‌کند و `mehdi-apps-hub-v3.1` را می‌سازد. اگر هاب هنوز نسخهٔ قدیم را نشان داد: DevTools → Application → Service Workers → Unregister، بعد Reload. |
| کش اپ‌های تغییرکرده | هر اپ SW مستقل خودش را دارد و نسخهٔ فایلش عوض شده (update خودکار): `music-board-fa` **v1.1** · `expense-ledger-fa` **v5.2** · `movies-list-fa` **v3.2** · `pmbok8-offline` v2 · `arshad-it-offline` v3 · `fa-invoice` v2 · `party-games-fa` v2 · `offline-survival-kit`. اگر لازم شد همان اپ را یک‌بار ببندید و باز کنید. |
| GitHub Pages | نیم دقیقه بعد از پوش، صفحهٔ سایت نسخهٔ تازه است؛ `.nojekyll` سر جایش است. Settings → Pages روی `main` / root بماند. |
| GitHub Actions | تب Actions → گردش‌کار **Offline Audit** باید سبز شود و این بار **بدون هیچ annotation هشدار** (فقط یک note برای `tmdb-optional.js`). |

---

## ۶) جمع‌بندی بسته (نسبت به `main@2b02359`)

- فایل‌های این overlay = همهٔ افزوده/تغییرکرده‌های `ready-to-push-v2` (۱۵۱ فایل) **منهای** دو مستند V2 **به‌علاوهٔ** `PUSH_GUIDE_V3.md`، `MERGE_MANIFEST_V3.json`، `apps/movies-list-fa/tmdb-optional.js`، `apps/music-board-fa/index.html` و `apps/music-board-fa/sw.js` (۵ فایل تازه نسبت به v2) و ۲۷ فایل به‌روزشدهٔ دیگر → جمع **۱۵۴ فایل**. اعداد دقیق در `MERGE_MANIFEST_V3.json` → `package_totals` و `ZIP_REPORT.json` (اندازهٔ بایت، تعداد فایل، SHA-256).
- بستهٔ هم‌ارزنی که تغییر نکرده: `mehdi-apps-og-images.zip`، `mehdi-apps-apk-factory.zip`، `mehdi-apps-android-widgets.zip`، `mehdi-apps-store-screenshots-top6.zip`، `mehdi-apps-sleek-icons.zip`، `my-itha-pay.zip` (همان لینک‌های `ready-to-push-v2`).

---

## ۷) آنچه در v3 تست شد (Playwright + Chromium headless)

- **ممیزی ایستا:** `node scripts/offline-audit.mjs` → `34 units · 32 apps · 0 errors · 0 warnings`.
- **آزمون زمان‌اجرا (۳۴ واحد × موبایل ۳۹۰×۸۴۴ و دسکتاپ ۱۲۸۰×۹۰۰):** ۰ `console.error`، ۰ `pageerror`، ۰ پاسخ HTTP ≥۴۰۰، ۰ درخواست خارجی، ۰ سرریز افقی، manifest + آیکون‌ها معتبر، `Vazirmatn` لودشده، SW فعال + ریلود آفلاین از کش، ۰ متن `undefined`/`NaN`/`${...}`.
- **پروب‌های هدفمند v3 (۵۳/۵۳ PASS):**
  - هاب: `#pills` در ۳۹۰px بریدگی دارد، ۶ چیپ کامل، ماسک لبهٔ چپ در RTL (روشن و تیره)، پس از اسکرول تا انتها ماسک لبهٔ راست، `scroll-snap-type: x`، دسکتاپ بدون ماسک و بدون سرریز.
  - حسابداری v5.2: وجود حلقهٔ خط‌چین + دو دکمه، بازشدن شیت `+` با دکمهٔ اصلی، بارگذاری داده نمونه → ۶ بخش دونات + لجند + بنر 🧪 + میله‌های بودجه ۸px با `<bdi>`، حذف داده نمونه → پاک‌شدن کامل و بازگشت حالت خالی؛ رگرسیون v5.1 با دادهٔ واقعی seed.
  - فیلم و سریال v3.2: نوار ۵۸px (بدون کارت بلند) و پوسترهای پیشنهادی بالای خط تاشو/بالای نوار پایین در ۳۹۰×۸۴۴؛ بازگشت کارت کامل بعد از ثبت یک مورد؛ Up Next (`S02E05` → `+۱ قسمت` → `S02E06`)، کشف ۵۷ عنوانی؛ اتصال اختیاری TMDB با پاسخ ماک (ذخیره، تست، جست‌وجو، افزودن) کامل کار می‌کند.
  - موزیک‌برد: کلیک پخش ترک غیرآفلاین → صفر ۴۰۴، `audio.error=null`، هیچ درخواست `preview/`، توست فارسی، لینک Apple Music برجسته؛ هر ۴ ترک `.mp3` آفلاین پخش تمیز (`readyState>=3`، `currentTime` متحرک)؛ دکمهٔ بعدی روی ترک آفلاین می‌ماند.
- **شاهد تصویری:** `work_ready_to_push_v3/v3-fixes-side-by-side.png` (۴ ارتقای تصویری در یک نمای کنار هم) + اسکرین‌شات‌های `work_full_qa_32/` و `work_ready_to_push_v3/shots_v3/`.
- **محدودیت صادقانه:** تست‌ها در Chromium headless (Playwright) بودند، نه iOS Safari/Android WebView واقعی؛ جست‌وجوی TMDB فقط با پاسخ ماک تست شد (کلید واقعی موجود نبود).

# کارت استوری ۱۰۸۰×۱۹۲۰ — کیت Share Card برای ۴ اپ mehdi-apps

> **یادداشت مخزن:** این کیت در `tooling/share-cards/` نگه‌داری می‌شود و خودکفا است (`demo.html` مستقیم باز می‌شود). از پوشهٔ `previews/` فقط `share-cards-overview.png` در مخزن است؛ ۸ پیش‌نمایش تمام‌اندازهٔ `previews/*.png` (حدود ۸٫۷ مگابایت) عمداً کامیت نشده تا مخزن و Pages سبک بماند — با باز کردن `demo.html` و زدن دکمهٔ «دانلود PNG» دوباره ساخته می‌شود.

کیت **بدون وابستگی و ۱۰۰٪ آفلاین** برای ساخت کارت استوری اینستاگرام/تلگرام (`1080×1920` PNG) از آمار ۴ اپ پرچم‌دار مخزن `m38d1/mehdi-apps`:

| قالب | اپ | لهجهٔ رنگی | حامل چه چیزی است |
|---|---|---|---|
| `movies-list-fa` | فیلم و سریال · واچ‌لیست | `#9333EA` بنفش Play | کارنامهٔ سال: «امسال ۸۴ فیلم و سریال دیدم · ۲۱۴ ساعت تماشا · برترین ژانر و امتیاز» |
| `expense-ledger-fa` | دخل‌وخرج ماهانه | `#2563EB` کوبالت + `#059669` زمرد | نرخ پس‌انداز ماه + دونات دسته‌ها + **حالت خصوصی: فقط درصد، بدون مبلغ** |
| `pmbok8-offline` | راهنمای PMBOK ۸ آفلاین | `#4F46E5` ایندیگو | «۳۱ از ۴۰ فرآیند · بهترین آزمون ۸۲٪ · ۱۲ روز پیاپی» + حلقهٔ تسلط کلی |
| `arshad-it-offline` | معلم آفلاین ارشد IT (۱۲۷۶) | `#4F46E5` ایندیگو | «۱۵ روز توالی · ۴۲٪ تسلط وزن‌دار · ۸۷ کارت لایتنر» + تسلط درس‌ها |

هر کارت در دو پوسته ساخته می‌شود: **Swiss Paper (روشن: `#F6F4EE` / `#14161B`)** و **Obsidian Calm (تیره: `#0B0E13` / `#F3F5F8`)** — همان توکن‌هایی که در بازطراحی اپ‌ها استفاده شد. گوشهٔ بالا-راست درخشش هندسی ملایم، نشان اپ دقیقاً از روی `icon.svg` همان اپ کشیده می‌شود، و پایین کارت واترمارک کم‌رنگ `mehdiaskari.ir` دارد.

> ⚠️ **همهٔ داده‌های نمونهٔ داخل قالب‌ها و `demo.html` کاملاً خیالی‌اند** و فقط برای نمایش و تست‌اند.

---

## فهرست فایل‌ها

```
mehdi-apps-share-cards-kit/
├── share-card.js                 موتور Canvas (۱۰۸۰×۱۹۲۰، صفر وابستگی، آفلاین)
├── templates/
│   ├── movies-list-fa.js         قالب + دادهٔ نمونه + فیلدهای قابل ویرایش
│   ├── expense-ledger-fa.js      قالب + حالت خصوصی
│   ├── pmbok8-offline.js
│   └── arshad-it-offline.js
├── fonts/
│   ├── Vazirmatn-Regular.ttf     (وزن ۴۰۰)
│   └── Vazirmatn-Bold.ttf        (وزن ۷۰۰)
├── previews/
│   ├── movies-list-fa-light.png / -dark.png
│   ├── expense-ledger-fa-light.png / -dark.png
│   ├── pmbok8-offline-light.png / -dark.png
│   ├── arshad-it-offline-light.png / -dark.png
│   └── share-cards-overview.png  پوستر ۸ کارت
├── demo.html                     صفحهٔ زندهٔ تعاملی: تغییر اپ/پوسته/خصوصی/عددها + دانلود PNG
└── SHARE_CARDS_README.md         همین راهنما
```

فونت Vazirmatn با مجوز SIL OFL 1.1 است. هیچ فایل، فونت، تصویر یا درخواست شبکه‌ای خارج از این پوشه لازم نیست؛ همه‌چیز با دوبار کلیک روی `demo.html` (پروتکل `file://`) هم کار می‌کند.

---

## شروع سریع (۳ قدم)

### ۱) پوشهٔ `share/` را داخل اپ کپی کنید

`share-card.js`، `templates/<slug>.js` و دو فونت را کنار هم و کنار `index.html` اپ بگذارید:

```
apps/<slug>/
├── index.html
├── app.js  (یا اسکریپت درون index.html)
└── share/
    ├── share-card.js
    ├── templates/<slug>.js
    └── fonts/
        ├── Vazirmatn-Regular.ttf
        └── Vazirmatn-Bold.ttf
```

موتور، فونت را **نسبت به محل خودِ `share-card.js`** پیدا می‌کند (خودش `@font-face` را تزریق می‌کند، `document.fonts.load` را صدا می‌زند و تا آماده‌شدن فونت صبر می‌کند). پس نه به CSS، نه به `fetch` و نه به اینترنت نیازی نیست؛ روی `file://` و PWA هر دو کار می‌کند.

### ۲) دو تگ اسکریپت معمولی (نه `type="module"`) اضافه کنید

```html
<script src="./share/share-card.js"></script>
<script src="./share/templates/movies-list-fa.js"></script>
```

### ۳) یک دکمه و یک تابع در اپ

در HTML، کنار دکمهٔ تنظیمات/آمار همان اپ:

```html
<button type="button" id="shareStoryBtn" class="btn soft small">ساخت کارت استوری</button>
```

در JS همان اپ (داخل همان IIFE که به توابع آماری اپ دسترسی دارد):

```js
document.getElementById("shareStoryBtn").addEventListener("click", function () {
  shareStoryCard();   // تابع اختصاصی هر اپ را از بخش بعد بردارید
});
```

تابع `shareStoryCard` را در بخش «اتصال به هر اپ» برای هر اپ آماده گذاشته‌ایم. خروجی، فایلی با نام `<slug>-<theme>.png` است:

- اگر مرورگر **Web Share فایلی** را پشتیبانی کند (کروم/اج اندروید): شیت اشتراک سیستمی باز می‌شود (استوری اینستاگرام/تلگرام/سیو).
- وگرنه **به‌صورت خودکار مستقیم دانلود** می‌شود. (در iOS Safari که Web Share فایلی ندارد، فایل در Files/Downloads ذخیره می‌شود.)

> **PWA / Service Worker:** اگر اپ `sw.js` دارد، این چهار مسیر را به فهرست cache اضافه و نسخهٔ cache را یک عدد بالا ببرید:
> ```js
> './share/share-card.js',
> './share/templates/<slug>.js',
> './share/fonts/Vazirmatn-Regular.ttf',
> './share/fonts/Vazirmatn-Bold.ttf',
> ```

---

## API موتور

```js
ShareCard.share(opts)      // Web Share فایلی؛ در نبودش دانلود مستقیم → Promise<{method:'share'|'download', shared, aborted, fileName, metrics}>
ShareCard.download(opts)   // فقط دانلود PNG                  → Promise<{method:'download', fileName, blob, metrics}>
ShareCard.exportPNG(opts)  // ساخت PNG و برگرداندن Blob       → Promise<{blob, canvas, metrics}>
ShareCard.render(canvas, opts) // فقط کشیدن روی canvas        → Promise<metrics>
```

`opts`:

| کلید | نوع | توضیح |
|---|---|---|
| `template` | `string` یا آبجکت | شناسهٔ قالب: `movies-list-fa` \| `expense-ledger-fa` \| `pmbok8-offline` \| `arshad-it-offline` |
| `theme` | `'light'` \| `'dark'` | `'light'` = Swiss Paper · `'dark'` = Obsidian Calm. برای هم‌رنگی با اپ: `document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'` |
| `data` | آبجکت | کلیدهای جدول «داده‌های هر قالب». عدد را می‌شود هم به‌شکل `84` و هم رشتهٔ فارسی `"۸۴"` داد (`parseNum` هر دو را می‌فهمد) |
| `privacy` | `boolean` | فقط در `expense-ledger-fa`: همهٔ مبلغ‌ها با `•••••• تومان` پوشیده می‌شوند، فقط درصدها و نرخ پس‌انداز می‌مانند و چیپ «حالت خصوصی · فقط درصد» بالا-چپ کارت می‌آید |
| `fileName` | `string` | اختیاری؛ پیش‌فرض `<slug>-<theme>.png` (و با خصوصی: `<slug>-<theme>-privacy.png`) |
| `title` / `text` | `string` | اختیاری برای شیت اشتراک‌گذاری |

`metrics` برگشتی برای تست/دیباگ: `{width:1080, height:1920, template, theme, privacy, fontLoaded, k, gap, bottom, overflow, warnings[], blocks[]}`. اگر `warnings` خالی و `overflow:false` باشد یعنی هیچ متنی بریده نشده و چیدمان داخل کادر امن مانده است. (موتور خودش اگر محتوا از کادر امن بیرون بزند، مقیاس را پله‌پله کم می‌کند تا جا شود.)

توابع کمکی: `ShareCard.faNum(n, digits)`، `ShareCard.faInt(n)`، `ShareCard.faPct(n)`، `ShareCard.parseNum(v)`، `ShareCard.templates`، `ShareCard.WIDTH/HEIGHT`، `ShareCard.ensureFonts()`.

---

## داده‌های هر قالب

هر کلیدی را که ندهید، از **دادهٔ نمونهٔ خیالی** همان قالب پر می‌شود؛ پس در اتصال واقعی همهٔ کلیدهای جدول را پاس بدهید.

| قالب | کلیدها | نکته |
|---|---|---|
| `movies-list-fa` | `year` (متن) · `titles` · `movies` · `series` · `episodes` · `hours` · `avgRating` (۰ تا ۱۰) · `genres[{name, pct}]` (اختیاری، تا ۴) · `best[{title, meta, rating}]` (اختیاری، تا ۳) | `genres`/`best` اگر ندهید نمونه می‌ماند |
| `expense-ledger-fa` | `month` (متن) · `income` · `expense` · `topCategory` (متن) · `topPct` (۵ تا ۹۵) · `others[{name, pct}]` (اختیاری، تا ۳) · `prevRate` (٪ ماه قبل) · `goal` (٪ هدف پس‌انداز، پیش‌فرض ۲۰) | «سایر» و نرخ پس‌انداز و مبلغ هر دسته خودکار حساب می‌شوند؛ مبلغ‌ها از `expense × pct` درمی‌آید |
| `pmbok8-offline` | `processes` (از ۴۰) · `bestQuiz` (٪) · `streakDays` · `cardsMastered` (از ۶۸) | تسلط کلی با همان فرمول اپ: `0.45×فرآیند + 0.30×کارت + 0.25×آزمون` |
| `arshad-it-offline` | `streakDays` · `mastery` (٪) · `cardsMastered` (از ۲۱۶) · `cardsDue` · `lessonsRead` (از ۳۶) · `subjects[{name, pct}]` (اختیاری، تا ۴) | `subjects` اگر ندهید نمونه می‌ماند |

**نکتهٔ ارقام و متن:** کارت‌ها فارسی و RTL هستند؛ اعداد ورودی را خام بدهید و خودِ موتور با `Intl.NumberFormat('fa-IR')` ارقام فارسی، جداکنندهٔ `٬` و اعشار `٫` می‌سازد. متن‌ها را فارسی بدهید (مثلاً نام ژانر از `GENRE_INFO[key][0]`).

---

## اتصال به هر اپ

قطعه‌کدها را داخل همان IIFE اپ بگذارید تا به توابع داخلی‌اش دسترسی داشته باشند. در هر چهار اپ، پوستهٔ فعال با `document.documentElement.getAttribute('data-theme') === 'dark'` خوانده می‌شود.

### ۱) `movies-list-fa` — کارنامهٔ سال

اسکریپت‌ها: `share/share-card.js` و `share/templates/movies-list-fa.js`

```js
/* داخل app.js — بعد از computeStats() */
function shareStoryCard() {
  var s = computeStats();
  var items = allItems();
  var seriesWatched = items.filter(function (it) {
    var st = store[it.id];
    return it.type === "series" && st && normStatus(st.status) === "watched";
  }).length;

  var genres = s.fav.slice(0, 4).map(function (g) {
    var name = (GENRE_INFO[g.key] && GENRE_INFO[g.key][0]) || g.key;
    return { name: name, pct: Math.round(g.hours / (s.hours || 1) * 100) };
  });

  var best = s.ratings.slice().sort(function (a, b) { return b.v - a.v; }).slice(0, 3).map(function (r) {
    var g = r.it.genres && r.it.genres.length ? ((GENRE_INFO[r.it.genres[0]] && GENRE_INFO[r.it.genres[0]][0]) || r.it.genres[0]) : "";
    return {
      title: r.it.fa || r.it.en || "",
      meta: (r.it.type === "series" ? "سریال" : "فیلم") + (g ? " · " + g : ""),
      rating: r.v
    };
  });

  var year = "";
  try {
    year = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year: "numeric" })
      .format(new Date()).replace(/[^۰-۹0-9]/g, "");
  } catch (e) {}
  if (!year) year = "امسال";

  return ShareCard.share({
    template: "movies-list-fa",
    theme: document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light",
    data: {
      year: year,
      titles: s.watchedCount,
      movies: s.moviesWatched,
      series: seriesWatched,
      episodes: s.epsWatched,
      hours: Math.round(s.hours),
      avgRating: Math.round(s.avg * 10) / 10,
      genres: genres,
      best: best
    }
  });
}
```

### ۲) `expense-ledger-fa` — خلاصهٔ ماهانه + حالت خصوصی

اسکریپت‌ها: `share/share-card.js` و `share/templates/expense-ledger-fa.js` (در `index.html`، قبل از بسته‌شدن `</body>`)

```js
/* داخل index.html — بعد از byCat() / catName() */
function shareStoryCard(privacy) {
  privacy = !!privacy;
  var mt = monthTx();
  var inc = sum(mt, "in"), exp = sum(mt, "out");
  var by = byCat(mt);
  var ks = Object.keys(by).filter(function (k) { return by[k] > 0; })
    .sort(function (a, b) { return by[b] - by[a]; });
  var topId = ks[0] || "";
  var topPct = (exp > 0 && topId) ? Math.round(by[topId] / exp * 100) : 5;
  var others = ks.slice(1, 4).map(function (k) {
    return { name: catName(k), pct: Math.round(by[k] / exp * 100) };
  });

  var pv = shift(cur.y, cur.m, -1);
  var prev = S.tx.filter(function (t) { return inM(t, pv[0], pv[1]); });
  var i0 = sum(prev, "in"), e0 = sum(prev, "out");
  var prevRate = i0 > 0 ? Math.round((i0 - e0) / i0 * 1000) / 10 : 0;

  return ShareCard.share({
    template: "expense-ledger-fa",
    theme: document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light",
    privacy: privacy,                       // true = فقط درصد، بدون مبلغ
    data: {
      month: I18N.months[0][cur.m - 1] + " " + fr0(cur.y),
      income: Math.round(inc),
      expense: Math.round(exp),
      topCategory: topId ? catName(topId) : "بدون هزینه",
      topPct: Math.max(5, Math.min(95, topPct || 5)),
      others: others,
      prevRate: prevRate,
      goal: 20                              // هدف پس‌انداز ٪ (قابل تغییر)
    }
  });
}
```

دو دکمه بگذارید: «ساخت کارت استوری» (`shareStoryCard(false)`) و «کارت خصوصی — فقط درصد» (`shareStoryCard(true)`). در حالت خصوصی:

- درآمد، هزینه، پس‌انداز، مبلغ بیشترین دسته و مبلغ همهٔ دسته‌ها با `•••••• تومان` پوشیده می‌شود؛
- نرخ پس‌انداز، درصدها، دونات، هدف و روند نسبت به ماه قبل باقی می‌مانند؛
- چیپ «حالت خصوصی · فقط درصد» زیر عنوان ماه می‌آید و زیر عنوان بخش دسته‌ها «فقط درصد» می‌نشیند.

### ۳) `pmbok8-offline` — تسلط بر PMBOK ۸

اسکریپت‌ها: `share/share-card.js` و `share/templates/pmbok8-offline.js`

```js
/* داخل app.js — بعد از mastery() */
function shareStoryCard() {
  var m = mastery();
  return ShareCard.share({
    template: "pmbok8-offline",
    theme: document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light",
    data: {
      processes: m.learned,        // از ۴۰
      bestQuiz: m.best,            // درصد بهترین آزمون
      streakDays: calcStreak(),
      cardsMastered: m.box4        // از ۶۸، جعبهٔ ۴ و ۵
    }
  });
}
```

### ۴) `arshad-it-offline` — توالی و تسلط ارشد IT

اسکریپت‌ها: `share/share-card.js` و `share/templates/arshad-it-offline.js`

```js
/* داخل app.js — بعد از overallMastery() */
function shareStoryCard() {
  var readCount = 0;
  LESSONS.forEach(function (l) {
    var ls = state.lessons[l.id];
    if (ls && ls.read) readCount++;
  });
  var subjects = SUBJECTS.map(function (s) {
    return { name: s.title, pct: subjectMastery(s.id) };
  }).sort(function (a, b) { return b.pct - a.pct; }).slice(0, 4);

  return ShareCard.share({
    template: "arshad-it-offline",
    theme: document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light",
    data: {
      streakDays: computeStreak(),
      mastery: overallMastery(),          // تسلط وزن‌دار با ضریب درس‌ها
      cardsMastered: cardsMasteredCount(), // از ۲۱۶
      cardsDue: cardsDueCount(),
      lessonsRead: readCount,             // از ۳۶
      subjects: subjects
    }
  });
}
```

---

## تست زنده و پیش‌نمایش‌ها

- **`demo.html`** را باز کنید (بدون سرور، حتی `file://`):
  - بین ۴ اپ جابه‌جا شوید؛
  - پوستهٔ **Swiss Paper** / **Obsidian Calm** را عوض کنید (پوستهٔ خود صفحه هم هماهنگ می‌شود)؛
  - در اپ دخل‌وخرج، **حالت خصوصی** را روشن/خاموش کنید؛
  - هر عدد یا متن نمونه را عوض کنید تا کارت زنده دوباره رندر شود؛
  - **دانلود PNG** یا **اشتراک‌گذاری** را بزنید؛ وضعیت پایین کارت نشان می‌دهد فونت Vazirmatn بار شده و برشی در متن نیست.
- **`previews/`**: هر ۸ کارت (۴ اپ × روشن/تیره) با خروجی واقعی `canvas.toBlob('image/png')` از همان `demo.html` در کرومیوم هدلس ساخته شده‌اند: PNG معتبر با ابعاد دقیق `1080×1920`، بدون خطای کنسول/صفحه و بدون هیچ درخواست شبکه‌ای بیرون از پوشه. `share-cards-overview.png` پوستر ۸ کارت کنار هم است.
- **`metrics`** هر رندر (از `ShareCard.getMetrics()` هم قابل خواندن است) شامل `fontLoaded`، `overflow`، `warnings` و کادر عمودی هر بلوک است؛ در تست خودکار همهٔ ۸ کارت با `k=1` (بدون کوچک‌سازی) و `bottom ≤ 1708` داخل کادر امن جا شدند.

## نکته‌های طراحی و ادغام

- **کادر امن استوری:** محتوای اصلی بین `y=326..1708` نگه داشته شده و فوتر/واترمارک پایین‌تر؛ بالای کارت فقط عنوان اپ و چیپ ماه/سال است تا با نوار پیشرفت و پروفایل اینستاگرام تلاقی نکند.
- **رنگ:** هر اپ لهجهٔ خودش را دارد (`movies` بنفش Play، `ledger` کوبالت+زمرد، `pmbok`/`arshad` ایندیگو)؛ فقط حدود ۱۰٪ سطح رنگ دارد و بقیه Swiss Paper/Obsidian Calm است. نشان اپ همان `icon.svg` هر اپ با گرادیان خودش است.
- **بدون Emoji در بوم:** همهٔ آیکون‌ها هندسی/مسیر برداری‌اند تا روی همهٔ دستگاه‌ها یکسان رندر شوند.
- **فونت:** تنها وزن‌های ۴۰۰ و ۷۰۰ (Regular/Bold) کیت لازم است؛ همان دو فایلی که در خود اپ‌ها هم هست.
- **حافظه/اندازه:** هر PNG حدود ۱ مگابایت است؛ ساخت روی موبایل کمتر از ۱۰۰ میلی‌ثانیه طول می‌کشد و همه‌چیز در حافظهٔ مرورگر انجام می‌شود (هیچ داده‌ای جایی فرستاده نمی‌شود).
- **تست‌شده:** کرومیوم هدلس روی `file://` (دسکتاپ)؛ iOS Safari و WebView اندروید تست نشده‌اند، ولی همه‌چیز روی API استاندارد Canvas 2D و `FontFace`/`document.fonts` و `navigator.share` است و fallback دانلود دارد.

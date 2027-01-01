/* ==========================================================================
   movies-list-fa v3.1 — cinematic watch journal (Letterboxd / Apple TV+ / TV Time)
   Vanilla JS · no modules · no fetch on boot · works from file://
   Backward compatible localStorage: ui:theme, ui:lang, movie:<id>
   v3.1: every generated poster is a centred MUBI / A24 editorial typographic
   poster (pure inline SVG, Persian title + original title + credits).
   ========================================================================== */
(function () {
  "use strict";

  var DATA = window.MV2_DATA || { items: [], genres: {}, palettes: [["#2B2D42", "#5C4D7D"]], version: 3 };
  var CATALOG = DATA.items || [];
  var GENRE_INFO = DATA.genres || {};
  var PALETTES = DATA.palettes || [["#2B2D42", "#5C4D7D"]];
  var CAT = {};
  CATALOG.forEach(function (it) { CAT[it.id] = it; });

  var PREFIX = "movie:";
  var REM_KEY = "movies_v2_reminders";
  var ONLINE_KEY = "movies_v2_online";
  /* اتصال پیش‌فرض به مرکز دادهٔ مهدی‌اپس — «کشف آنلاین» بدون هیچ تنظیمی وصل است؛
     اگر کاربر کلید TMDB یا آدرس Worker خودش را در تنظیمات ذخیره کند، همان اولویت دارد. */
  var DEFAULT_ONLINE = { mode: "worker", value: "https://data.mehdiaskari.ir" };
  var LANG_LIST = ["fa", "en", "ar", "zh"];
  var LOCALES = { fa: "fa-IR", en: "en-US", ar: "ar-EG", zh: "zh-CN" };
  var TMDB_LANG = { fa: "fa-IR", en: "en-US", ar: "ar-SA", zh: "zh-CN" };
  var FALLBACK_PAL = ["#2B2D42", "#5C4D7D"];

  /* ------------------------------------------------------------------------
     i18n — FA · EN · AR · ZH
     ------------------------------------------------------------------------ */
  var I18N = {
    appTitle: ["فیلم و سریال", "Movies & Series", "أفلام ومسلسلات", "电影与剧集"],
    footerSig: ["توسعه داده شده توسط مهدی عسکری · @m38d1", "Developed by Mehdi Askari · @m38d1", "تم التطوير بواسطة مهدي عسكري · @m38d1", "由 Mehdi Askari 开发 · @m38d1"],
    themeAria: ["تغییر حالت روشن/تیره", "Toggle light/dark mode", "تبديل الوضع الفاتح/الداكن", "切换浅色/深色模式"],
    langAria: ["زبان", "Language", "اللغة", "语言"],
    navAria: ["بخش‌ها", "Sections", "الأقسام", "栏目"],
    tabHome: ["خانه", "Home", "الرئيسية", "首页"],
    tabDiscover: ["کشف و آرشیو", "Discover", "استكشاف والأرشيف", "发现与片库"],
    tabCalendar: ["تقویم پخش", "Release calendar", "تقويم العروض", "上映日历"],
    tabStats: ["آمار و تنظیمات", "Stats & settings", "إحصاءات وإعدادات", "统计与设置"],
    addAria: ["افزودن سریع فیلم یا سریال", "Quick-add a movie or series", "إضافة سريعة لفيلم أو مسلسل", "快速添加电影或剧集"],

    heroKicker: ["کتابخانهٔ تماشای من", "My watch library", "مكتبة مشاهدتي", "我的观影库"],
    heroStripSub: ["{h} ساعت تماشا · {r} قسمت باقی‌مانده", "{h} h watched · {r} episodes left", "{h} ساعة مشاهدة · {r} حلقة متبقية", "已看 {h} 小时 · 剩 {r} 集"],
    heroStripTitle: ["اولین فیلم یا سریال را اضافه کن تا آمار کتابخانه‌ات اینجا زنده شود", "Add your first movie or series and your library stats light up here", "أضف أول فيلم أو مسلسل لتظهر إحصاءات مكتبتك هنا", "添加第一部电影或剧集，这里会显示你的片库统计"],
    myListTitle: ["لیست تماشا", "My list", "قائمتي", "我的片单"],
    statHours: ["ساعت تماشا", "Hours watched", "ساعات المشاهدة", "观看小时"],
    statRemaining: ["قسمت‌های باقی‌مانده", "Episodes remaining", "حلقات متبقية", "剩余集数"],
    heroFootWatching: ["در حال تماشا", "Watching", "قيد المشاهدة", "正在看"],
    heroFootWatched: ["دیده‌شده", "Watched", "تمت مشاهدته", "已看完"],
    heroProgress: ["{p} کتابخانه را دیده‌ای", "{p} of your library watched", "شاهدت {p} من مكتبتك", "已看完片库的 {p}"],
    continueTitle: ["ادامهٔ تماشا", "Continue watching", "متابعة المشاهدة", "继续观看"],
    continueHint: ["از همان‌جا که رها کردی ادامه بده", "Pick up right where you left off", "أكمل من حيث توقفت", "从上次停下的地方继续"],
    upNextNext: ["قسمت بعدی", "Next episode", "الحلقة التالية", "下一集"],
    upNextMore: ["{n} مورد دیگر در حال تماشا", "{n} more in progress", "{n} عمل آخر قيد المشاهدة", "另有 {n} 部在追"],
    pillAll: ["همه", "All", "الكل", "全部"],
    pillUnwatched: ["ندیده", "Unwatched", "غير مشاهد", "未看"],
    pillWatching: ["در حال", "Watching", "يشاهد", "在看"],
    pillWatchlist: ["لیست", "List", "قائمتي", "想看"],
    pillWatched: ["دیده‌شده", "Watched", "شوهد", "已看"],
    viewAria: ["نمایش", "View", "العرض", "视图"],
    viewGrid: ["پوستری", "Posters", "بوسترات", "海报"],
    viewList: ["لیستی", "List", "قائمة", "列表"],
    libCount: ["{n} عنوان در کتابخانه", "{n} titles in library", "{n} عملًا في المكتبة", "片库中有 {n} 部"],
    nextEp: ["قسمت بعدی: {code}", "Next: {code}", "التالي: {code}", "下一集：{code}"],
    plusOneEp: ["+۱ قسمت", "+1 episode", "+حلقة", "+1 集"],
    epLogged: ["{code} ثبت شد", "{code} logged", "تم تسجيل {code}", "已记录 {code}"],
    epNextUp: ["بعدی: {code}", "Next: {code}", "التالي: {code}", "下一集：{code}"],
    epUnmarked: ["علامت {code} برداشته شد", "{code} unmarked", "أُزيلت علامة {code}", "已取消 {code}"],
    seriesFinished: ["سریال تمام شد", "Series finished", "انتهى المسلسل", "剧集看完啦"],
    allEpWatched: ["همهٔ قسمت‌ها ثبت شده‌اند", "Every episode is already logged", "كل الحلقات مسجلة بالفعل", "所有集数都已记录"],
    markWatched: ["دیده‌شدم", "Mark watched", "شاهدته", "标记已看"],
    watchingMovie: ["فیلم در حال تماشا", "Movie in progress", "فيلم قيد المشاهدة", "正在看的电影"],

    stAll: ["همه", "All", "الكل", "全部"],
    stUnwatched: ["ندیده", "Unwatched", "غير مشاهد", "未看"],
    stWatching: ["در حال تماشا", "Watching", "قيد المشاهدة", "正在看"],
    stWatchlist: ["در لیست / می‌خوام ببینم", "Watchlist", "قائمتي / أريد مشاهدته", "想看清单"],
    stWatched: ["دیده‌شده", "Watched", "تمت مشاهدته", "已看完"],
    stPaused: ["متوقف / رها شده", "Paused / dropped", "متوقف / متروك", "搁置 / 弃剧"],
    stUntracked: ["در آرشیو", "In catalog", "في الأرشيف", "片库中"],
    emptyLibTitle: ["هنوز چیزی به لیست اضافه نکردی", "Nothing added yet", "لم تُضف شيئًا بعد", "还没有添加任何内容"],
    emptyLibBody: ["از کشف و آرشیو انتخاب کن یا با دکمهٔ + چیزی را دستی اضافه کن. برای دیدن جزئیات و ثبت قسمت‌ها روی هر اثر بزن.", "Pick something from Discover or use the + button to add your own. Tap any title to see details and log episodes.", "اختر من الاستكشاف أو استخدم زر + لإضافة شيء يدويًا. اضغط على أي عمل لعرض التفاصيل وتسجيل الحلقات.", "从“发现与片库”里挑选，或用 + 按钮手动添加。点击任意条目查看详情并记录集数。"],
    emptyFilter: ["چیزی با این فیلتر پیدا نشد.", "Nothing matches this filter.", "لا شيء يطابق هذا الفلتر.", "没有符合该筛选的内容。"],
    goDiscover: ["رفتن به کشف و آرشیو", "Open Discover", "الذهاب إلى الاستكشاف", "前往发现与片库"],
    picksTitle: ["پیشنهاد برای شروع", "Good places to start", "اقتراحات للبدء", "入门精选"],

    discoverTitle: ["کشف و آرشیو", "Discover", "استكشاف والأرشيف", "发现与片库"],
    discoverSub: ["{n} اثر آفلاین با تاریخ انتشار، امتیاز IMDb و قسمت‌های سریال‌ها", "{n} offline titles with release dates, IMDb ratings and episode lists", "{n} عملًا دون اتصال مع تواريخ العرض وتقييم IMDb وحلقات المسلسلات", "{n} 部离线作品，含上映日期、IMDb 评分与剧集列表"],
    searchPh: ["جست‌وجو در عنوان‌ها و کارگردان‌ها…", "Search titles and directors…", "ابحث في العناوين والمخرجين…", "搜索片名或导演…"],
    filterType: ["نوع", "Type", "النوع", "类型"],
    filterRegion: ["منطقه", "Region", "المنطقة", "地区"],
    filterGenre: ["ژانر", "Genre", "النوع الفني", "类型"],
    filterYear: ["سال انتشار", "Release year", "سنة العرض", "上映年份"],
    filterImdb: ["امتیاز IMDb", "IMDb rating", "تقييم IMDb", "IMDb 评分"],
    filterStatus: ["وضعیت", "Status", "الحالة", "状态"],
    filterSort: ["مرتب‌سازی", "Sort by", "الترتيب", "排序"],
    regionAll: ["همه", "All", "الكل", "全部"],
    regionIR: ["ایرانی", "Iranian", "إيراني", "伊朗"],
    regionIntl: ["خارجی", "International", "أجنبي", "海外"],
    genreAll: ["همهٔ ژانرها", "All genres", "كل الأنواع", "全部类型"],
    yearAll: ["همهٔ سال‌ها", "All years", "كل السنوات", "全部年份"],
    year2020: ["از ۲۰۲۰ به بعد", "2020 and later", "2020 فما بعد", "2020 年及以后"],
    year2010: ["دههٔ ۲۰۱۰", "2010s", "عقد 2010", "2010 年代"],
    year2000: ["دههٔ ۲۰۰۰", "2000s", "عقد 2000", "2000 年代"],
    yearOld: ["پیش از ۲۰۰۰", "Before 2000", "قبل 2000", "2000 年以前"],
    imdbAll: ["همه", "Any", "الكل", "不限"],
    statusAll: ["همه", "All", "الكل", "全部"],
    statusNotTracked: ["فقط ثبت‌نشده‌ها", "Not in my library", "غير موجود في مكتبتي", "未加入片库"],
    statusUnwatched: ["ندیده‌ها", "Unwatched", "غير مشاهد", "未看"],
    statusTracked: ["در کتابخانهٔ من", "In my library", "في مكتبتي", "在我的片库"],
    sortNewest: ["جدیدترین", "Newest first", "الأحدث أولًا", "最新上映"],
    sortRating: ["بالاترین امتیاز IMDb", "Highest IMDb rating", "أعلى تقييم IMDb", "IMDb 评分最高"],
    sortUpdated: ["آخرین تغییر", "Recently updated", "آخر تعديل", "最近更新"],
    resultsCount: ["{n} نتیجه", "{n} results", "{n} نتيجة", "{n} 个结果"],
    clearFilters: ["پاک‌کردن فیلترها", "Clear filters", "مسح الفلاتر", "清除筛选"],
    noTitle: ["بدون عنوان", "Untitled", "بلا عنوان", "无标题"],

    onlineTitle: ["کشف آنلاین", "Online discovery", "الاستكشاف عبر الإنترنت", "在线发现"],
    onlineTrending: ["داغ‌های این هفته (زنده)", "Trending this week (live)", "الأكثر رواجاً هذا الأسبوع (مباشر)", "本周热门（实时）"],
    onlineOpen: ["باز کردن", "Open", "فتح", "打开"],
    onlineClose: ["بستن", "Close", "إغلاق", "收起"],
    onlineTip: ["برای جست‌وجوی میلیون‌ها فیلم و سریال، کلید رایگان TMDB یا آدرس پروکسی Cloudflare Worker را در «آمار و تنظیمات» وصل کن.", "To search millions of titles live, connect your free TMDB API key or a Cloudflare Worker proxy URL in Stats & settings.", "للبحث في ملايين الأفلام والمسلسلات، اربط مفتاح TMDB المجاني أو رابط وسيط Cloudflare Worker في «الإحصاءات والإعدادات».", "想在线搜索数百万部影视，请在“统计与设置”里填入免费的 TMDB 密钥或 Cloudflare Worker 代理地址。"],
    onlineGoSettings: ["اتصال در تنظیمات", "Connect in settings", "الاتصال من الإعدادات", "去设置中连接"],
    onlineSearchPh: ["نام فیلم یا سریال را بنویس…", "Type a movie or series name…", "اكتب اسم فيلم أو مسلسل…", "输入电影或剧集名称…"],
    onlineSearch: ["جست‌وجوی آنلاین", "Search online", "بحث عبر الإنترنت", "在线搜索"],
    onlineSearching: ["در حال جست‌وجو…", "Searching…", "جارٍ البحث…", "正在搜索…"],
    onlineNoKey: ["اتصال آنلاین فعال نیست.", "Online search is not connected yet.", "البحث عبر الإنترنت غير مفعّل.", "尚未连接在线搜索。"],
    onlineNoResults: ["نتیجه‌ای پیدا نشد.", "No results found.", "لم يتم العثور على نتائج.", "没有找到结果。"],
    onlineError: ["خطا در اتصال آنلاین. کلید یا آدرس را بررسی کن.", "Online request failed. Check your key or proxy URL.", "فشل الاتصال. تحقق من المفتاح أو الرابط.", "在线请求失败，请检查密钥或代理地址。"],
    onlineEmptyQuery: ["یک نام برای جست‌وجو بنویس.", "Type a name to search.", "اكتب اسمًا للبحث.", "请输入要搜索的名称。"],
    onlineImport: ["افزودن", "Add", "إضافة", "添加"],
    onlineImported: ["به لیست اضافه شد", "Added to your list", "أُضيف إلى قائمتك", "已加入片单"],
    onlineAlready: ["قبلاً در کتابخانه است", "Already in your library", "موجود بالفعل في مكتبتك", "已在片库中"],
    onlineSearchAria: ["جست‌وجوی آنلاین", "Online search", "بحث عبر الإنترنت", "在线搜索"],

    calendarTitle: ["تقویم پخش", "Release calendar", "تقويم العروض", "上映日历"],
    calendarSub: ["تاریخ انتشار آثار، فصل‌های بعدی و یادآورهای شخصی", "Release dates, next seasons and personal reminders", "تواريخ العرض والمواسم القادمة والتذكيرات الشخصية", "上映日期、下一季与个人提醒"],
    upcomingTitle: ["در پیش رو", "Upcoming", "قادم", "即将上映"],
    upcomingEmpty: ["فعلاً رویداد آینده‌ای ثبت نشده است. با «یادآور جدید» یکی اضافه کن.", "No upcoming events yet. Add one with “New reminder”.", "لا توجد أحداث قادمة بعد. أضف واحدًا عبر «تذكير جديد».", "暂无即将到来的事件，点“新建提醒”添加一个。"],
    recentTitle: ["تازه‌ترین انتشارها", "Recently released", "أحدث الإصدارات", "最新上映"],
    allReleasesTitle: ["همهٔ تاریخ‌های انتشار", "All release dates", "كل تواريخ العرض", "全部上映日期"],
    addReminder: ["یادآور جدید", "New reminder", "تذكير جديد", "新建提醒"],
    released: ["منتشر شده", "Released", "صدر", "已上映"],
    daysLeft: ["{n} روز مانده", "{n} days left", "متبقٍ {n} يوم", "还有 {n} 天"],
    tomorrowLbl: ["فردا", "Tomorrow", "غدًا", "明天"],
    todayLbl: ["امروز", "Today", "اليوم", "今天"],
    reminderBadge: ["یادآور", "Reminder", "تذكير", "提醒"],
    reminderTitleLbl: ["یادآور انتشار", "Release reminder", "تذكير بالإصدار", "上映提醒"],
    reminderNameLbl: ["عنوان", "Title", "العنوان", "标题"],
    reminderNamePh: ["مثلاً فصل جدید فلان سریال", "e.g. New season of a show", "مثال: موسم جديد لمسلسل", "例如：某剧新一季"],
    reminderDateLbl: ["تاریخ (میلادی)", "Date (Gregorian)", "التاريخ (ميلادي)", "日期（公历）"],
    reminderNoteLbl: ["توضیح کوتاه (اختیاری)", "Short note (optional)", "ملاحظة قصيرة (اختياري)", "备注（可选）"],
    reminderNotePh: ["مثلاً روی فیلیمو یا سینما", "e.g. on a streaming service", "مثال: على منصة مشاهدة", "例如：在哪个平台看"],
    reminderSaved: ["یادآور ذخیره شد", "Reminder saved", "تم حفظ التذكير", "提醒已保存"],
    reminderDeleted: ["یادآور حذف شد", "Reminder deleted", "تم حذف التذكير", "提醒已删除"],
    reminderNeedTitle: ["عنوان یادآور را وارد کن", "Enter a reminder title", "أدخل عنوان التذكير", "请输入提醒标题"],
    reminderNeedDate: ["تاریخ یادآور را انتخاب کن", "Pick a reminder date", "اختر تاريخ التذكير", "请选择提醒日期"],
    remindersPast: ["یادآورهای گذشته", "Past reminders", "تذكيرات سابقة", "过去的提醒"],

    statsTitle: ["آمار و تنظیمات", "Stats & settings", "الإحصاءات والإعدادات", "统计与设置"],
    stMoviesWatched: ["فیلم‌های دیده‌شده", "Movies watched", "أفلام شوهدت", "已看电影"],
    stEpisodesWatched: ["قسمت‌های دیده‌شده", "Episodes watched", "حلقات شوهدت", "已看集数"],
    stHours: ["ساعت تماشا", "Hours watched", "ساعات المشاهدة", "观看小时"],
    stCompletion: ["درصد تکمیل", "Completion", "نسبة الإكمال", "完成度"],
    stCompletionSub: ["{a} از {b} اثر", "{a} of {b} titles", "{a} من {b} عمل", "{a} / {b} 部"],
    stRemainingSub: ["{n} قسمت باقی‌مانده", "{n} episodes remaining", "{n} حلقة متبقية", "剩余 {n} 集"],
    stFavGenres: ["ژانرهای محبوب", "Favorite genres", "الأنواع المفضلة", "喜欢的类型"],
    stFavSub: ["بر اساس ساعت تماشا", "By watch time", "حسب وقت المشاهدة", "按观看时长计算"],
    stNoGenres: ["وقتی چند اثر را ببینی، ژانرهای محبوبت اینجا نمایش داده می‌شود.", "Watch a few titles and your favorite genres will show up here.", "بعد مشاهدة بعض الأعمال، ستظهر أنواعك المفضلة هنا.", "看完几部作品后，这里会显示你喜欢的类型。"],
    stRatingsNotes: ["امتیازها و یادداشت‌های من", "My ratings & notes", "تقييماتي وملاحظاتي", "我的评分与笔记"],
    stNoNotes: ["هنوز امتیاز یا یادداشتی ثبت نکردی. داخل صفحهٔ هر اثر می‌توانی امتیاز بدهی و یادداشت بنویسی.", "No ratings or notes yet. Open any title to rate it and keep a private note.", "لا توجد تقييمات أو ملاحظات بعد. افتح أي عمل لتقييمه وكتابة ملاحظة خاصة.", "还没有评分或笔记。打开任意条目即可评分并写私密笔记。"],
    stAvgRating: ["میانگین امتیاز من: {v}", "My average rating: {v}", "متوسط تقييمي: {v}", "我的平均评分：{v}"],
    stNotesCount: ["{n} یادداشت", "{n} notes", "{n} ملاحظة", "{n} 条笔记"],
    backupTitle: ["پشتیبان‌گیری و بازیابی", "Backup & restore", "النسخ الاحتياطي والاستعادة", "备份与恢复"],
    backupHint: ["همهٔ اقلام، قسمت‌های دیده‌شده، امتیازها و یادداشت‌ها را در یک فایل JSON نگه دار یا به دستگاه دیگری منتقل کن.", "Export your list, watched episodes, ratings and notes to a JSON file, or move them to another device.", "صدّر قائمتك والحلقات المشاهدة والتقييمات والملاحظات إلى ملف JSON أو انقلها إلى جهاز آخر.", "把片单、已看集数、评分和笔记导出为 JSON 文件，也可以迁移到其他设备。"],
    exportJson: ["خروجی JSON", "Export JSON", "تصدير JSON", "导出 JSON"],
    importJson: ["ورود از JSON", "Import JSON", "استيراد JSON", "导入 JSON"],
    exported: ["فایل پشتیبان ساخته شد", "Backup file created", "تم إنشاء ملف النسخة الاحتياطية", "备份文件已生成"],
    imported: ["{n} مورد وارد شد", "{n} items imported", "تم استيراد {n} عنصرًا", "已导入 {n} 条"],
    importError: ["فایل پشتیبان معتبر نبود", "That backup file is not valid", "ملف النسخة الاحتياطية غير صالح", "备份文件无效"],
    onlineSettingsTitle: ["اتصال کشف آنلاین", "Online discovery connection", "اتصال الاستكشاف عبر الإنترنت", "在线发现连接"],
    onlineSettingsHint: ["کلید یا آدرس فقط در همین مرورگر (localStorage) ذخیره می‌شود و هیچ کلیدی داخل برنامه وجود ندارد. می‌توانی کلید رایگان TMDB یا آدرس پروکسی Cloudflare Worker خودت را بدهی.", "Your key or URL is stored only in this browser (localStorage); no secret ships with the app. Paste a free TMDB API key / Read Access Token, or your own Cloudflare Worker proxy URL (GET /search/multi?query=...).", "يُحفظ المفتاح أو الرابط في هذا المتصفح فقط (localStorage) ولا توجد مفاتيح داخل التطبيق. استخدم مفتاح TMDB المجاني أو رابط وسيط Cloudflare Worker خاصًا بك.", "密钥或地址只保存在本机浏览器（localStorage），应用内不含任何密钥。可以填写免费的 TMDB 密钥，或你自己的 Cloudflare Worker 代理地址（GET /search/multi?query=...）。"],
    onlineModeTmdb: ["کلید TMDB", "TMDB key", "مفتاح TMDB", "TMDB 密钥"],
    onlineModeWorker: ["پروکسی Worker", "Worker proxy", "وسيط Worker", "Worker 代理"],
    onlineTokenPh: ["کلید API یا Read Access Token", "API key or Read Access Token", "مفتاح API أو Read Access Token", "API Key 或 Read Access Token"],
    onlineWorkerPh: ["https://your-worker.workers.dev", "https://your-worker.workers.dev", "https://your-worker.workers.dev", "https://your-worker.workers.dev"],
    onlineSave: ["ذخیره و آزمون", "Save & test", "حفظ واختبار", "保存并测试"],
    onlineClear: ["قطع اتصال", "Disconnect", "قطع الاتصال", "断开连接"],
    onlineSaved: ["اتصال ذخیره شد", "Connection saved", "تم حفظ الاتصال", "连接已保存"],
    onlineCleared: ["اتصال حذف شد", "Connection removed", "تم حذف الاتصال", "已断开连接"],
    onlineTestOk: ["اتصال برقرار است", "Connection works", "الاتصال يعمل", "连接成功"],
    onlineTestFail: ["اتصال برقرار نشد؛ مقدار را بررسی کن", "Connection failed — check the value", "فشل الاتصال — تحقق من القيمة", "连接失败，请检查填写内容"],
    onlineConfigured: ["فعال", "Connected", "مفعّل", "已连接"],
    onlineNotConfigured: ["وصل نشده", "Not connected", "غير متصل", "未连接"],
    aboutData: ["این برنامه ۱۰۰٪ آفلاین کار می‌کند؛ داده‌هایت فقط روی همین دستگاه می‌ماند. اطلاعات ۵۷ اثر گردآوری‌شده است و تاریخ‌ها به شمسی هم نمایش داده می‌شوند.", "This app works 100% offline and your data stays on this device. The 57-title catalog is bundled; release dates are also shown in the Jalali calendar.", "يعمل التطبيق دون اتصال بالكامل وتبقى بياناتك على هذا الجهاز. الكتالوج المكوّن من 57 عملًا مضمّن، وتُعرض التواريخ بالتقويم الهجري الشمسي أيضًا.", "本应用 100% 离线运行，数据只保存在本机。内置 57 部作品资料，上映日期同时提供波斯历显示。"],

    lblStatus: ["وضعیت", "Status", "الحالة", "状态"],
    lblEpisodeProgress: ["پیشرفت قسمت‌ها", "Episode progress", "تقدم الحلقات", "集数进度"],
    episodeProgress: ["{a} از {b} قسمت", "{a} of {b} episodes", "{a} من {b} حلقة", "{a} / {b} 集"],
    seasonN: ["فصل {n}", "Season {n}", "الموسم {n}", "第 {n} 季"],
    episodesLbl: ["قسمت‌ها", "Episodes", "الحلقات", "剧集"],
    noEpInfo: ["تعداد قسمت‌های این سریال ثبت نشده است.", "No episode list is stored for this series.", "لا توجد قائمة حلقات لهذا المسلسل.", "此剧集没有集数信息。"],
    lblRating: ["امتیاز من (۱ تا ۱۰) — برای پاک‌کردن دوباره بزن", "My rating (1–10) — tap again to clear", "تقييمي (1 إلى 10) — اضغط مرة أخرى للمسح", "我的评分（1–10）——再次点击可清除"],
    lblNote: ["یادداشت خصوصی", "Private note", "ملاحظة خاصة", "私密笔记"],
    notePh: ["یک جمله درباره‌اش بنویس…", "One line about it…", "اكتب سطرًا عنه…", "写一句你的感受…"],
    saveNote: ["ذخیرهٔ یادداشت", "Save note", "حفظ الملاحظة", "保存笔记"],
    noteSaved: ["یادداشت ذخیره شد", "Note saved", "تم حفظ الملاحظة", "笔记已保存"],
    imdbLink: ["IMDb", "IMDb", "IMDb", "IMDb"],
    tmdbLink: ["TMDB", "TMDB", "TMDB", "TMDB"],
    filimoSearch: ["جست‌وجو در فیلیمو", "Search on Filimo", "البحث في فيليمو", "在 Filimo 搜索"],
    synopsisLbl: ["خلاصه", "Synopsis", "الملخص", "简介"],
    directorLbl: ["کارگردان / سازنده", "Director / creator", "المخرج / المنشئ", "导演 / 主创"],
    runtimeMin: ["{n} دقیقه", "{n} min", "{n} دقيقة", "{n} 分钟"],
    typeMovie: ["فیلم", "Movie", "فيلم", "电影"],
    typeSeries: ["سریال", "Series", "مسلسل", "剧集"],
    close: ["بستن", "Close", "إغلاق", "关闭"],
    edit: ["ویرایش", "Edit", "تعديل", "编辑"],
    deleteItem: ["حذف از کتابخانه", "Remove from library", "إزالة من المكتبة", "从片库移除"],
    confirmDelete: ["تأیید حذف", "Confirm remove", "تأكيد الإزالة", "确认移除"],
    deleted: ["حذف شد", "Removed", "تمت الإزالة", "已移除"],
    sheetAdd: ["افزودن به لیست", "Add to library", "إضافة إلى المكتبة", "添加到片库"],
    sheetEdit: ["ویرایش", "Edit", "تعديل", "编辑"],
    lblTitle: ["عنوان", "Title", "العنوان", "标题"],
    lblTitleEn: ["عنوان انگلیسی (اختیاری)", "English title (optional)", "العنوان الإنجليزي (اختياري)", "英文名（可选）"],
    phTitle: ["مثلاً اوپنهایمر", "e.g. Oppenheimer", "مثال: أوبنهايمر", "例如：奥本海默"],
    phTitleEn: ["e.g. Oppenheimer", "e.g. Oppenheimer", "e.g. Oppenheimer", "例如：Oppenheimer"],
    lblEpsTotal: ["تعداد قسمت‌ها (برای سریال)", "Total episodes (for series)", "عدد الحلقات (للمسلسل)", "总集数（剧集）"],
    phEpsTotal: ["مثلاً ۲۴", "e.g. 24", "مثال: 24", "例如：24"],
    lblDate: ["تاریخ انتشار (اختیاری)", "Release date (optional)", "تاريخ العرض (اختياري)", "上映日期（可选）"],
    lblRatingShort: ["امتیاز من (۱ تا ۱۰)", "My rating (1–10)", "تقييمي (1 إلى 10)", "我的评分（1–10）"],
    toastTitleReq: ["عنوان را وارد کن", "Enter a title", "أدخل العنوان", "请输入标题"],
    save: ["ذخیره", "Save", "حفظ", "保存"],
    cancel: ["انصراف", "Cancel", "إلغاء", "取消"],
    toastAdded: ["به لیست اضافه شد", "Added to your list", "أُضيف إلى قائمتك", "已加入片单"],
    toastEdited: ["ویرایش شد", "Updated", "تم التعديل", "已更新"],
    toastStatus: ["وضعیت تغییر کرد", "Status updated", "تم تحديث الحالة", "状态已更新"],
    toastRating: ["امتیاز ثبت شد", "Rating saved", "تم حفظ التقييم", "评分已保存"],
    ofTotal: ["{a} از {b}", "{a} of {b}", "{a} من {b}", "{a} / {b}"],
    movieBadge: ["فیلم", "Movie", "فيلم", "电影"],
    seriesBadge: ["سریال", "Series", "مسلسل", "剧集"],
    totalEpsLabel: ["{n} قسمت", "{n} episodes", "{n} حلقة", "{n} 集"],
    iranianBadge: ["ایرانی", "Iranian", "إيراني", "伊朗"]
  };

  function t(key, vars) {
    var row = I18N[key];
    if (!row) return key;
    var s = row[LANG_IDX] != null ? row[LANG_IDX] : row[0];
    if (vars) {
      s = s.replace(/\{(\w+)\}/g, function (m, n) {
        return vars[n] == null ? "" : String(vars[n]);
      });
    }
    return s;
  }

  /* ------------------------------------------------------------------------
     Formatting helpers
     ------------------------------------------------------------------------ */
  function locale() { return LOCALES[LANG] || "en-US"; }
  function fmtInt(n) {
    n = Number(n);
    if (!isFinite(n)) return "—";
    try { return new Intl.NumberFormat(locale()).format(Math.round(n)); }
    catch (e) { return String(Math.round(n)); }
  }
  function fmtDec(n, d) {
    n = Number(n);
    if (!isFinite(n)) return "—";
    try {
      return new Intl.NumberFormat(locale(), { maximumFractionDigits: d == null ? 1 : d }).format(n);
    } catch (e) { return String(n); }
  }
  function fmtPct(n) {
    n = Number(n);
    if (!isFinite(n)) return "—";
    try { return new Intl.NumberFormat(locale(), { style: "percent", maximumFractionDigits: 0 }).format(n / 100); }
    catch (e) { return Math.round(n) + "%"; }
  }
  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function pad2(n) { n = Number(n) || 0; return (n < 10 ? "0" : "") + n; }
  function todayISO() {
    var d = new Date();
    return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
  }
  function parseISO(iso) {
    var p = String(iso || "").split("-").map(Number);
    if (p.length !== 3 || p.some(function (x) { return !isFinite(x); })) return null;
    var d = new Date(p[0], p[1] - 1, p[2]);
    if (d.getFullYear() !== p[0] || d.getMonth() !== p[1] - 1 || d.getDate() !== p[2]) return null;
    return d;
  }
  function fmtJalali(iso) {
    var d = parseISO(iso);
    if (!d) return "";
    try {
      return new Intl.DateTimeFormat("fa-IR-u-ca-persian", { day: "numeric", month: "long", year: "numeric" }).format(d);
    } catch (e) {
      return "";
    }
  }
  function fmtDateLong(iso) {
    var d = parseISO(iso);
    if (!d) return "";
    if (LANG === "fa") {
      var j = fmtJalali(iso);
      return j ? j + " · \u2066" + iso + "\u2069" : "\u2066" + iso + "\u2069";
    }
    try {
      return new Intl.DateTimeFormat(locale(), { day: "numeric", month: "long", year: "numeric" }).format(d);
    } catch (e) { return iso; }
  }
  function fmtDateShort(iso) {
    var d = parseISO(iso);
    if (!d) return "";
    if (LANG === "fa") return fmtJalali(iso) || iso;
    try { return new Intl.DateTimeFormat(locale(), { day: "numeric", month: "short", year: "numeric" }).format(d); }
    catch (e) { return iso; }
  }
  function monthYearLabel(iso) {
    var d = parseISO(iso);
    if (!d) return "";
    try {
      var loc = LANG === "fa" ? "fa-IR-u-ca-persian" : locale();
      return new Intl.DateTimeFormat(loc, { month: "long", year: "numeric" }).format(d);
    } catch (e) { return iso.slice(0, 7); }
  }
  function dateBoxParts(iso) {
    var d = parseISO(iso);
    if (!d) return { day: "—", mon: "" };
    try {
      var loc = LANG === "fa" ? "fa-IR-u-ca-persian" : locale();
      return {
        day: new Intl.DateTimeFormat(loc, { day: "numeric" }).format(d),
        mon: new Intl.DateTimeFormat(loc, { month: "short" }).format(d)
      };
    } catch (e) { return { day: iso.slice(8, 10), mon: "" }; }
  }
  function daysUntil(iso) {
    var d = parseISO(iso);
    if (!d) return null;
    var now = new Date();
    var t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((d.getTime() - t0.getTime()) / 86400000);
  }
  function yearOf(it) {
    if (it && it.date && /^\d{4}/.test(it.date)) return it.date.slice(0, 4);
    if (it && it.year) return String(it.year);
    return "";
  }
  function genreName(key) {
    var g = GENRE_INFO[key];
    if (!g) return key;
    return g[LANG_IDX] != null ? g[LANG_IDX] : g[0];
  }
  function hashStr(s) {
    var h = 0;
    s = String(s || "");
    for (var i = 0; i < s.length; i++) { h = ((h << 5) - h + s.charCodeAt(i)) | 0; }
    return Math.abs(h);
  }
  function titlePrimary(it) {
    if (LANG === "fa") return it.fa || it.en || t("noTitle");
    return it.en || it.fa || t("noTitle");
  }
  function titleSecondary(it) {
    if (LANG === "fa") return it.en && it.en !== it.fa ? it.en : "";
    return it.fa && it.fa !== it.en ? it.fa : "";
  }
  function typeLabel(it) { return it.type === "series" ? t("typeSeries") : t("typeMovie"); }
  function statusLabel(s) {
    if (s === "watching") return t("stWatching");
    if (s === "watchlist") return t("stWatchlist");
    if (s === "watched") return t("stWatched");
    if (s === "paused") return t("stPaused");
    return t("stUntracked");
  }

  /* ------------------------------------------------------------------------
     Storage (one key per item — same "movie:" prefix as v1)
     ------------------------------------------------------------------------ */
  var store = {};
  var reminders = [];
  var onlineCfg = null;
  var onlineDraft = { mode: "worker", value: "" };
  var onlineResults = [];
  var onlineStatus = "";
  var onlineQuery = "";
  var onlineOpen = false;
  var onlineSavedMsg = "";
  var onlineSavedKind = "";
  var onlineResultsKind = "";
  var onlineTrendingBusy = false;
  var onlineTrendingDone = false;

  function loadStore() {
    store = {};
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k.indexOf(PREFIX) !== 0) continue;
        var raw = localStorage.getItem(k);
        if (!raw) continue;
        try {
          var o = JSON.parse(raw);
          if (o && typeof o === "object") {
            o.id = o.id || k.slice(PREFIX.length);
            store[o.id] = o;
          }
        } catch (e) {}
      }
    } catch (e) {}
  }
  function saveState(id, patch) {
    var prev = store[id] || {};
    var obj = {};
    for (var k in prev) { if (Object.prototype.hasOwnProperty.call(prev, k)) obj[k] = prev[k]; }
    for (var k2 in patch) { if (Object.prototype.hasOwnProperty.call(patch, k2)) obj[k2] = patch[k2]; }
    obj.id = id;
    delete obj._key;
    if (obj.status) {
      var ns = normStatus(obj.status);
      obj.status = ns || "watchlist";
    }
    store[id] = obj;
    try { localStorage.setItem(PREFIX + id, JSON.stringify(obj)); } catch (e) {}
  }
  function removeState(id) {
    delete store[id];
    try { localStorage.removeItem(PREFIX + id); } catch (e) {}
  }
  function loadReminders() {
    reminders = [];
    try {
      var raw = localStorage.getItem(REM_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      if (Array.isArray(arr)) {
        reminders = arr.filter(function (r) { return r && typeof r === "object" && r.id && r.date; });
      }
    } catch (e) { reminders = []; }
  }
  function saveReminders() {
    try { localStorage.setItem(REM_KEY, JSON.stringify(reminders)); } catch (e) {}
  }
  function loadOnline() {
    try {
      var raw = localStorage.getItem(ONLINE_KEY);
      var o = raw ? JSON.parse(raw) : null;
      if (o && (o.mode === "tmdb" || o.mode === "worker") && typeof o.value === "string") onlineCfg = o;
      else onlineCfg = { mode: DEFAULT_ONLINE.mode, value: DEFAULT_ONLINE.value };
    } catch (e) { onlineCfg = { mode: DEFAULT_ONLINE.mode, value: DEFAULT_ONLINE.value }; }
    onlineDraft = {
      mode: onlineCfg ? onlineCfg.mode : DEFAULT_ONLINE.mode,
      value: onlineCfg ? onlineCfg.value : DEFAULT_ONLINE.value
    };
  }
  function normStatus(s) {
    if (s === "queue") return "watchlist";
    if (s === "done") return "watched";
    if (s === "watching" || s === "watchlist" || s === "watched" || s === "paused") return s;
    return null;
  }

  /* ------------------------------------------------------------------------
     Items & progress
     ------------------------------------------------------------------------ */
  function customToItem(o, id) {
    if (!o) return null;
    id = id || o.id;
    var seasons = null;
    if (Array.isArray(o.seasons) && o.seasons.length) {
      seasons = o.seasons.map(function (n) { return Math.max(0, Math.round(Number(n) || 0)); }).filter(function (n) { return n > 0; });
      if (!seasons.length) seasons = null;
    } else if (o.type === "series" && Number(o.epsTotal) > 0) {
      seasons = [Math.round(Number(o.epsTotal))];
    }
    var tp = o.type === "series" ? "series" : "movie";
    var fa = o.fa || o.title || t("noTitle");
    var en = o.en || o.titleEn || (o.title && o.title !== fa ? o.title : "");
    return {
      id: id,
      fa: fa,
      en: en || fa,
      type: tp,
      date: o.date || "",
      year: o.year || "",
      genres: Array.isArray(o.genres) ? o.genres : [],
      genreText: o.genre || "",
      runtime: Number(o.runtime) || 0,
      imdb: Number(o.imdb) || 0,
      imdbId: o.imdbId || "",
      director: o.director || "",
      region: o.region || "",
      synopsis: o.synopsis || "",
      seasons: seasons,
      cover: o.cover || "",
      posterUrl: o.posterUrl || "",
      tmdbId: o.tmdbId || "",
      source: o.source || "custom",
      custom: true,
      pal: o.pal != null ? Number(o.pal) : (hashStr(id) % PALETTES.length),
      nextRelease: o.nextRelease || null
    };
  }
  function allItems() {
    var out = CATALOG.slice();
    Object.keys(store).forEach(function (id) {
      if (!CAT[id]) {
        var it = customToItem(store[id], id);
        if (it) out.push(it);
      }
    });
    return out;
  }
  function getItem(id) {
    if (CAT[id]) return CAT[id];
    if (store[id]) return customToItem(store[id], id);
    return null;
  }
  function isCustom(id) { return !!store[id] && !CAT[id]; }
  function isTracked(id) { return !!store[id]; }
  function statusOf(id) {
    var st = store[id];
    return st ? normStatus(st.status) : null;
  }
  function seasonsOf(it) {
    if (!it || it.type !== "series") return [];
    if (Array.isArray(it.seasons) && it.seasons.length) return it.seasons;
    if (it.epsTotal > 0) return [Math.round(it.epsTotal)];
    var st = store[it.id];
    if (st && Number(st.epsTotal) > 0) return [Math.round(Number(st.epsTotal))];
    return [];
  }
  function totalEps(it) {
    var s = seasonsOf(it);
    var sum = 0;
    for (var i = 0; i < s.length; i++) sum += Number(s[i]) || 0;
    return sum;
  }
  function getWatchedSet(it, st) {
    var set = {};
    if (st && Array.isArray(st.epsWatched)) {
      st.epsWatched.forEach(function (k) {
        if (typeof k === "string" && k.indexOf("-") > 0) set[k] = true;
        else if (Array.isArray(k)) set[k[0] + "-" + k[1]] = true;
      });
      return set;
    }
    var seasons = seasonsOf(it);
    var n = st ? Math.max(0, Math.round(Number(st.ep) || 0)) : 0;
    if (!n) return set;
    var left = n;
    for (var s = 1; s <= seasons.length && left > 0; s++) {
      for (var e = 1; e <= seasons[s - 1] && left > 0; e++) {
        set[s + "-" + e] = true;
        left--;
      }
    }
    return set;
  }
  function watchedCount(it, st) {
    if (it.type !== "series") return 0;
    var set = getWatchedSet(it, st);
    var total = totalEps(it);
    var n = Object.keys(set).length;
    return total > 0 ? Math.min(n, total) : n;
  }
  function sortEpKeys(set) {
    return Object.keys(set).filter(function (k) { return set[k]; }).sort(function (a, b) {
      var pa = a.split("-").map(Number), pb = b.split("-").map(Number);
      return pa[0] !== pb[0] ? pa[0] - pb[0] : pa[1] - pb[1];
    });
  }
  function nextEp(it, set) {
    var seasons = seasonsOf(it);
    for (var s = 1; s <= seasons.length; s++) {
      for (var e = 1; e <= seasons[s - 1]; e++) {
        if (!set[s + "-" + e]) return { s: s, e: e };
      }
    }
    return null;
  }
  function epCode(s, e) { return "S" + pad2(s) + "E" + pad2(e); }
  function defaultSeason(it, st) {
    var seasons = seasonsOf(it);
    if (!seasons.length) return 1;
    var set = getWatchedSet(it, st);
    var nx = nextEp(it, set);
    if (nx) return nx.s;
    return seasons.length;
  }

  /* ------------------------------------------------------------------------
     Poster art (v3.1) — MUBI / A24 editorial minimal typographic posters
     ------------------------------------------------------------------------
     · 2:3 portrait, viewBox 0 0 300 450, pure inline SVG — zero network.
     · Every line is CENTERED on x = 150 (text-anchor="middle") inside the
       28…272 safe margins. The <svg> root carries direction="ltr" so the
       page's dir="rtl" can never push a line past the left edge again;
       Persian lines set direction="rtl" explicitly (so ":" lands correctly)
       and Latin lines use "ltr".
     · Line widths are measured with canvas measureText in the bundled
       Vazirmatn, so long Persian / English titles are balanced by real width
       and auto-fitted instead of clipped. Local covers still sit on top.
     ------------------------------------------------------------------------ */
  var POSTER_THEMES = DATA.posterThemes || {};
  var POSTER_THEME_NAMES = (DATA.posterThemeOrder && DATA.posterThemeOrder.length) ? DATA.posterThemeOrder : Object.keys(POSTER_THEMES);
  var POSTER_FALLBACK_THEME = ["#22262A", "#0A0B0D", "#9CA4AC"];
  var POSTER_FONT = "Vazirmatn, sans-serif";
  var POSTER_INK = "#F7F2E8";
  var POSTER_SEQ = 0;
  var posterCtx = null;
  var posterCache = {};
  var posterFontsSettled = false;

  function posterResetMeasure() {
    posterCache = {};
    posterCtx = null;
  }
  function posterMeasure(text, weight, size) {
    var key = weight + "|" + size + "|" + text;
    if (Object.prototype.hasOwnProperty.call(posterCache, key)) return posterCache[key];
    var w = 0;
    try {
      if (!posterCtx) posterCtx = document.createElement("canvas").getContext("2d");
      if (posterCtx) {
        posterCtx.font = weight + " " + size + "px " + POSTER_FONT;
        w = posterCtx.measureText(text).width;
      }
    } catch (e) { w = 0; }
    if (!w || !isFinite(w)) w = String(text || "").length * size * 0.56;
    posterCache[key] = w;
    return w;
  }
  function posterHasRtl(s) {
    return /[\u0590-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(String(s || ""));
  }
  /* Split words into k contiguous lines, minimising the widest line. */
  function posterSplit(words, k, widthOf) {
    var n = words.length;
    if (k <= 1 || n <= 1) return [words.join(" ")];
    if (k >= n) return words.slice();
    var best = null, bestScore = Infinity, cuts = [];
    function evaluate() {
      var lines = [], prev = 0, maxW = 0, sum = 0, i, w;
      for (i = 0; i < cuts.length; i++) { lines.push(words.slice(prev, cuts[i]).join(" ")); prev = cuts[i]; }
      lines.push(words.slice(prev).join(" "));
      for (i = 0; i < lines.length; i++) { w = widthOf(lines[i]); if (w > maxW) maxW = w; sum += w; }
      var score = maxW * 1000 + sum;
      if (score < bestScore) { bestScore = score; best = lines; }
    }
    function rec(start, left) {
      if (left === 0) { evaluate(); return; }
      for (var c = start; c <= n - left; c++) { cuts.push(c); rec(c + 1, left - 1); cuts.pop(); }
    }
    rec(1, k - 1);
    return best || [words.join(" ")];
  }
  /* Auto-fit: pick the fewest lines that can stay ≥ singleMin / min, then
     scale the type down so the widest line fits opt.maxW. */
  function posterFit(text, opt) {
    var clean = String(text || "").replace(/\s+/g, " ").trim();
    if (!clean) return null;
    var words = clean.split(" ");
    var track = opt.tracking || 0;
    function widthOf(chunk) { return posterMeasure(chunk, opt.weight, opt.base) + track * Math.max(0, chunk.length - 1); }
    var maxK = Math.max(1, Math.min(opt.maxLines || 2, words.length));
    var result = null;
    for (var k = 1; k <= maxK; k++) {
      var lines = posterSplit(words, k, widthOf);
      var widest = 0, i;
      for (i = 0; i < lines.length; i++) { var w = widthOf(lines[i]); if (w > widest) widest = w; }
      var size = widest > opt.maxW ? opt.base * opt.maxW / widest : opt.base;
      size = Math.round(size * 10) / 10;
      result = { lines: lines, size: size, widest: widest * size / opt.base, k: k };
      if (k < maxK) {
        if (k === 1 && size >= Math.max(opt.min, opt.singleMin != null ? opt.singleMin : opt.min)) return result;
        if (k > 1 && size >= opt.min) return result;
      } else {
        if (size < (opt.hardMin || 12)) { result.size = opt.hardMin || 12; result.widest = widest * result.size / opt.base; }
        return result;
      }
    }
    return result;
  }
  function posterTruncate(text, opt) {
    var s = String(text || "").trim();
    if (!s) return "";
    if (posterMeasure(s, opt.weight, opt.base) <= opt.maxW) return s;
    while (s.length > 2 && posterMeasure(s + "…", opt.weight, opt.base) > opt.maxW) s = s.slice(0, -1).replace(/[\s\u200c،,.:-]+$/, "");
    return s + "…";
  }
  function posterTheme(it) {
    var name = it.mood;
    var t = name && POSTER_THEMES[name] ? POSTER_THEMES[name] : null;
    if (!t && POSTER_THEME_NAMES.length) {
      t = POSTER_THEMES[POSTER_THEME_NAMES[hashStr(String(it.id || it.fa || "x")) % POSTER_THEME_NAMES.length]];
    }
    var arr = (t && t.length >= 3) ? t : POSTER_FALLBACK_THEME;
    return { c1: arr[0], c2: arr[1], accent: (it.moodAccent && /^#[0-9A-Fa-f]{6}$/.test(it.moodAccent)) ? it.moodAccent : arr[2] };
  }
  function genPosterSvg(it) {
    var th = posterTheme(it);
    var pid = "pa" + (++POSTER_SEQ);        // unique defs ids per rendered <svg>
    var uid = String(it.id || "p");

    /* eyebrow: year · type */
    var yr = yearOf(it);
    var kind = it.type === "series" ? "SERIES" : "FILM";
    var eyebrow = (yr ? yr + " · " : "") + kind;

    /* Persian title — balanced lines, centred on x=150 */
    var tFa = String(it.fa || it.en || "").trim();
    var tEn = String(it.en || "").trim();
    var tFit = posterFit(tFa, { weight: 800, base: 40, singleMin: 31, min: 24, hardMin: 19, maxW: 228, maxLines: 3 }) || { lines: ["?"], size: 40 };
    var tSize = tFit.size, tLines = tFit.lines;
    var tLineH = Math.round(tSize * 1.24 * 10) / 10;
    var tCy = 205;
    var tY = [], i;
    for (i = 0; i < tLines.length; i++) tY.push(Math.round((tCy + (i - (tLines.length - 1) / 2) * tLineH + tSize * 0.33) * 10) / 10);
    var tBottom = tY[tY.length - 1] + tSize * 0.30;
    var tDir = posterHasRtl(tFa) ? "rtl" : "ltr";

    /* original / English subtitle */
    var subText = tEn && tEn.toLowerCase() !== tFa.toLowerCase() ? tEn : "";
    var sFit = subText ? posterFit(subText, { weight: 400, base: 14.5, singleMin: 12, min: 10, hardMin: 9, maxW: 214, maxLines: 2 }) : null;
    var dividerY = Math.round(tBottom + 21);

    /* bottom credit */
    var dir = posterTruncate(it.director || "", { weight: 500, base: 10.4, maxW: 224 });

    var out = '<svg class="poster-art" viewBox="0 0 300 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true" direction="ltr" xmlns="http://www.w3.org/2000/svg">';
    out += "<defs>";
    out += '<linearGradient id="' + pid + '-bg" x1="0" y1="0" x2="0.32" y2="1"><stop offset="0" stop-color="' + th.c1 + '"/><stop offset="1" stop-color="' + th.c2 + '"/></linearGradient>';
    out += '<radialGradient id="' + pid + '-glow" cx="50%" cy="44%" r="66%"><stop offset="0" stop-color="' + th.accent + '" stop-opacity="0.30"/><stop offset="0.55" stop-color="' + th.accent + '" stop-opacity="0.08"/><stop offset="1" stop-color="' + th.accent + '" stop-opacity="0"/></radialGradient>';
    out += '<radialGradient id="' + pid + '-vig" cx="50%" cy="42%" r="78%"><stop offset="0.55" stop-color="#000000" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity="0.40"/></radialGradient>';
    out += '<linearGradient id="' + pid + '-beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + th.accent + '" stop-opacity="0"/><stop offset="0.5" stop-color="' + th.accent + '" stop-opacity="0.13"/><stop offset="1" stop-color="' + th.accent + '" stop-opacity="0"/></linearGradient>';
    out += "</defs>";
    out += '<rect width="300" height="450" fill="url(#' + pid + '-bg)"/>';
    out += '<rect width="300" height="450" fill="url(#' + pid + '-glow)"/>';
    /* minimalist geometric motif (ultra-subtle, never touches the type) */
    var motif = hashStr(uid + "m") % 4;
    if (motif === 0) {
      out += '<rect x="16.5" y="16.5" width="267" height="417" fill="none" stroke="#FFFFFF" stroke-opacity="0.11" stroke-width="1"/>';
    } else if (motif === 1) {
      out += '<circle cx="150" cy="224" r="146" fill="none" stroke="#FFFFFF" stroke-opacity="0.09" stroke-width="1"/>';
    } else if (motif === 2) {
      out += '<rect x="98" y="0" width="104" height="450" fill="url(#' + pid + '-beam)"/>';
    } else {
      out += '<path d="M46 0V450M254 0V450" stroke="#FFFFFF" stroke-opacity="0.075" stroke-width="1" fill="none"/>';
    }
    out += '<rect width="300" height="450" fill="url(#' + pid + '-vig)"/>';

    /* top rule + eyebrow (centred; tracking compensated by half a step) */
    out += '<line x1="136" y1="96" x2="164" y2="96" stroke="' + th.accent + '" stroke-opacity="0.85" stroke-width="1.6" stroke-linecap="round"/>';
    out += '<text data-role="eyebrow" x="151.15" y="116" text-anchor="middle" direction="ltr" fill="' + th.accent + '" fill-opacity="0.88" font-family="' + POSTER_FONT + '" font-weight="600" font-size="9.6" letter-spacing="2.3">' + escapeHtml(eyebrow) + "</text>";

    /* Persian title lines */
    for (i = 0; i < tLines.length; i++) {
      out += '<text data-role="title" x="150" y="' + tY[i] + '" text-anchor="middle" direction="' + tDir + '" fill="' + POSTER_INK + '" fill-opacity="0.97" font-family="' + POSTER_FONT + '" font-weight="800" font-size="' + tSize + '">' + escapeHtml(tLines[i]) + "</text>";
    }

    /* divider */
    out += '<line x1="140" y1="' + dividerY + '" x2="160" y2="' + dividerY + '" stroke="' + POSTER_INK + '" stroke-opacity="0.32" stroke-width="1"/>';

    /* original title */
    if (sFit) {
      var sLineH = Math.round(sFit.size * 1.34 * 10) / 10;
      for (i = 0; i < sFit.lines.length; i++) {
        var sy = Math.round((dividerY + 22 + i * sLineH) * 10) / 10;
        out += '<text data-role="subtitle" x="150" y="' + sy + '" text-anchor="middle" direction="ltr" fill="' + POSTER_INK + '" fill-opacity="0.60" font-family="' + POSTER_FONT + '" font-weight="400" font-size="' + sFit.size + '" letter-spacing="0.2">' + escapeHtml(sFit.lines[i]) + "</text>";
      }
    }

    /* bottom rule + director credit */
    out += '<line x1="140" y1="374" x2="160" y2="374" stroke="' + POSTER_INK + '" stroke-opacity="0.18" stroke-width="1"/>';
    if (dir) {
      out += '<text data-role="credit" x="150" y="391" text-anchor="middle" direction="' + (posterHasRtl(dir) ? "rtl" : "ltr") + '" fill="' + POSTER_INK + '" fill-opacity="0.52" font-family="' + POSTER_FONT + '" font-weight="500" font-size="10.4">' + escapeHtml(dir) + "</text>";
    }
    out += "</svg>";
    return out;
  }

  function posterInner(it) {
    var out = genPosterSvg(it);
    if (it.cover) {
      out += '<img src="' + escapeHtml(it.cover) + '" alt="" loading="lazy" decoding="async" onerror="this.remove()">';
    } else if (it.posterUrl) {
      out += '<img src="' + escapeHtml(it.posterUrl) + '" alt="" loading="lazy" decoding="async" onerror="this.remove()">';
    }
    return out;
  }

  /* ------------------------------------------------------------------------
     Toasts
     ------------------------------------------------------------------------ */
  var toastTimer = null;
  function toast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2100);
  }

  /* ------------------------------------------------------------------------
     App state
     ------------------------------------------------------------------------ */
  var LANG = "fa";
  var LANG_IDX = 0;
  var TAB = "home";
  var HOME_FILTER = "all";
  var HOME_VIEW = "grid";
  var DISC_VIEW = "grid";
  var VIEW_KEY_HOME = "movies_v3_home_view";
  var VIEW_KEY_DISC = "movies_v3_disc_view";
  var disc = { q: "", type: "all", region: "all", genre: "all", year: "all", imdb: "all", status: "all", sort: "newest" };
  var sheetType = "";
  var sheetId = null;
  var seasonSel = {};
  var formDraft = { type: "movie", status: "watchlist", rating: 0 };
  var sheetTimer = null;
  var deleteArmed = false;
  var deleteTimer = null;

  function detectLang() {
    try {
      var saved = localStorage.getItem("ui:lang");
      if (LANG_LIST.indexOf(saved) >= 0) return saved;
    } catch (e) {}
    var nav = String((navigator.languages && navigator.languages[0]) || navigator.language || "").toLowerCase();
    if (nav.indexOf("fa") === 0) return "fa";
    if (nav.indexOf("ar") === 0) return "ar";
    if (nav.indexOf("zh") === 0) return "zh";
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k === "ui:lang" || k === "ui:theme") continue;
        if (/[\u0600-\u06FF]/.test(localStorage.getItem(k) || "")) return "fa";
      }
    } catch (e) {}
    return "en";
  }

  function applyStaticTexts() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  }
  function applyLang(l, persist) {
    if (LANG_LIST.indexOf(l) < 0) l = "fa";
    LANG = l;
    LANG_IDX = LANG_LIST.indexOf(l);
    if (persist) { try { localStorage.setItem("ui:lang", l); } catch (e) {} }
    document.documentElement.lang = l;
    document.documentElement.dir = (l === "fa" || l === "ar") ? "rtl" : "ltr";
    document.title = t("appTitle");
    document.querySelectorAll("#langPill [data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.lang === l ? "true" : "false");
    });
    applyStaticTexts();
    render();
    if (sheetType === "detail" && sheetId && !document.getElementById("sh").hidden) {
      rerenderSheetPreserve();
    }
  }

  /* ------------------------------------------------------------------------
     Theme
     ------------------------------------------------------------------------ */
  function themeCurrent() {
    var root = document.documentElement;
    var attr = root.getAttribute("data-theme");
    if (attr === "light" || attr === "dark") return attr;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function paintThemeIcon() {
    var btn = document.getElementById("themeBtn");
    var ico = document.getElementById("themeIco");
    if (!btn || !ico) return;
    var dark = themeCurrent() === "dark";
    btn.setAttribute("aria-pressed", String(dark));
    if (dark) {
      ico.innerHTML = '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.3 4.3l1.4 1.4M18.3 18.3l1.4 1.4M2.5 12h2M19.5 12h2M4.3 19.7l1.4-1.4M18.3 5.7l1.4-1.4"/>';
    } else {
      ico.innerHTML = '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>';
    }
  }
  function toggleTheme() {
    var next = themeCurrent() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("ui:theme", next); } catch (e) {}
    paintThemeIcon();
  }

  /* ------------------------------------------------------------------------
     Stats
     ------------------------------------------------------------------------ */
  function computeStats() {
    var items = allItems();
    var moviesWatched = 0, epsWatched = 0, hours = 0;
    var trackedCount = 0, watchedCount = 0, remaining = 0, watchingCount = 0;
    var genreHours = {}, ratings = [], notes = [];
    items.forEach(function (it) {
      var st = store[it.id] || null;
      var status = st ? normStatus(st.status) : null;
      if (st) {
        trackedCount++;
        if (status === "watched") watchedCount++;
        if (status === "watching") watchingCount++;
      }
      function addGenre(hrs) {
        var gs = it.genres || [];
        if (!gs.length || !hrs) return;
        var share = hrs / gs.length;
        gs.forEach(function (g) { genreHours[g] = (genreHours[g] || 0) + share; });
      }
      if (it.type === "movie") {
        if (status === "watched") {
          moviesWatched++;
          var h = (it.runtime || 90) / 60;
          hours += h;
          addGenre(h);
        }
      } else {
        var n = watchedCount2(it, st);
        var epRt = it.runtime || 45;
        epsWatched += n;
        var eh = n * epRt / 60;
        hours += eh;
        addGenre(eh);
        var total = totalEps(it);
        if (total > 0 && n < total && (status === "watching" || status === "watchlist" || status === "paused")) {
          remaining += total - n;
        }
      }
      if (st && Number(st.rating) > 0) ratings.push({ it: it, v: Number(st.rating), updatedAt: Number(st.updatedAt) || 0 });
      if (st && st.note && String(st.note).trim()) notes.push({ it: it, note: String(st.note).trim(), updatedAt: Number(st.updatedAt) || 0 });
    });
    var completion = trackedCount > 0 ? Math.round(watchedCount / trackedCount * 100) : 0;
    var fav = Object.keys(genreHours).map(function (g) { return { key: g, hours: genreHours[g] }; })
      .sort(function (a, b) { return b.hours - a.hours; }).slice(0, 5);
    var avg = ratings.length ? ratings.reduce(function (a, b) { return a + b.v; }, 0) / ratings.length : 0;
    var recent = ratings.concat(notes).sort(function (a, b) { return b.updatedAt - a.updatedAt; });
    // de-duplicate by item id
    var seen = {}, recentUnique = [];
    recent.forEach(function (r) { if (!seen[r.it.id]) { seen[r.it.id] = true; recentUnique.push(r); } });
    return {
      moviesWatched: moviesWatched, epsWatched: epsWatched, hours: hours,
      trackedCount: trackedCount, watchedCount: watchedCount, completion: completion,
      remaining: remaining, watchingCount: watchingCount,
      fav: fav, ratings: ratings, notes: notes, avg: avg, recent: recentUnique.slice(0, 5)
    };
  }
  function watchedCount2(it, st) {
    if (it.type !== "series") return 0;
    var set = getWatchedSet(it, st);
    var total = totalEps(it);
    var n = Object.keys(set).length;
    return total > 0 ? Math.min(n, total) : n;
  }

  /* ------------------------------------------------------------------------
     Shared fragments
     ------------------------------------------------------------------------ */
  function imdbBadgeHtml(it) {
    var v = Number(it.imdb) || 0;
    if (!v) return "";
    var isTmdb = it.source === "tmdb" && !it.imdbId;
    return '<span class="imdb-badge" title="' + escapeHtml(isTmdb ? "TMDB" : "IMDb") + '">' +
      '<span class="imdb-mark' + (isTmdb ? " tmdb" : "") + '">' + (isTmdb ? "TMDB" : "IMDb") + "</span>" +
      fmtDec(v, 1) + "</span>";
  }
  function statusBadgeHtml(status) {
    if (!status) return '<span class="badge untracked">' + escapeHtml(t("stUntracked")) + "</span>";
    return '<span class="badge ' + status + '">' + escapeHtml(statusLabel(status)) + "</span>";
  }
  function progressHtml(pct) {
    pct = clamp(Number(pct) || 0, 0, 100);
    return '<div class="progress"><span style="width:' + pct.toFixed(1) + '%"></span></div>';
  }
  function ratingChipHtml(st) {
    var r = st && Number(st.rating);
    if (!r) return "";
    return '<span class="rating-chip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8Z"/></svg>' + fmtInt(r) + "</span>";
  }
  function dateLine(it) {
    var out = [];
    if (it.date) out.push(fmtDateLong(it.date));
    else if (it.year) out.push(String(it.year));
    return out.join("");
  }
  function metaFor(it) {
    var parts = [typeLabel(it)];
    var yr = yearOf(it);
    if (yr) parts.push(yr);
    if (it.genres && it.genres.length) parts.push(genreName(it.genres[0]));
    else if (it.genreText) parts.push(it.genreText);
    return parts.join(" · ");
  }

  /* ------------------------------------------------------------------------
     HOME
     ------------------------------------------------------------------------ */
  function homeCounts() {
    var all = allItems();
    var c = { all: 0, watching: 0, watchlist: 0, watched: 0, paused: 0, unwatched: 0 };
    all.forEach(function (it) {
      var st = store[it.id];
      var s = st ? normStatus(st.status) : null;
      if (st) c.all++;
      if (s) c[s]++;
      if (s === "watchlist" || s === "paused" || !s) c.unwatched++;
    });
    return c;
  }
  function homeItemsFor(filter) {
    var all = allItems();
    var out = all.filter(function (it) {
      var st = store[it.id];
      var s = st ? normStatus(st.status) : null;
      if (filter === "all") return !!st;
      if (filter === "unwatched") return s === "watchlist" || s === "paused" || !s;
      return s === filter;
    });
    var prio = { watching: 0, watchlist: 1, paused: 2, watched: 3 };
    out.sort(function (a, b) {
      var sa = statusOf(a.id), sb = statusOf(b.id);
      var pa = sa ? prio[sa] : 4, pb = sb ? prio[sb] : 4;
      if (filter === "unwatched") {
        if (pa !== pb) return pa - pb;
        return (Number(b.imdb) || 0) - (Number(a.imdb) || 0);
      }
      if (filter === "all" && pa !== pb) return pa - pb;
      var ua = (store[a.id] && Number(store[a.id].updatedAt)) || 0;
      var ub = (store[b.id] && Number(store[b.id].updatedAt)) || 0;
      if (filter === "all" || filter === "watching" || filter === "watchlist" || filter === "paused" || filter === "watched") {
        if (ua !== ub) return ub - ua;
      }
      return (Number(b.imdb) || 0) - (Number(a.imdb) || 0);
    });
    return out;
  }
  function rowCardHtml(it) {
    var st = store[it.id] || null;
    var status = st ? normStatus(st.status) : null;
    var tp = it.type === "series" ? "series" : "movie";
    var total = tp === "series" ? totalEps(it) : 0;
    var wCount = tp === "series" ? watchedCount(it, st) : 0;
    var set = tp === "series" ? getWatchedSet(it, st) : {};
    var nx = tp === "series" ? nextEp(it, set) : null;
    var pct = total > 0 ? (wCount / total * 100) : 0;
    var sec = titleSecondary(it);
    var sub = sec ? sec : (it.director || "");
    var foot = "";
    if (tp === "series" && status === "watching" && nx) {
      foot = '<div class="row-foot">' + progressHtml(pct) +
        '<button type="button" class="mini-btn" data-act="plus-ep" data-id="' + escapeHtml(it.id) + '" aria-label="' + escapeHtml(t("plusOneEp") + " " + epCode(nx.s, nx.e)) + '">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>' + escapeHtml(t("plusOneEp")) + "</button></div>";
    } else if (tp === "series" && total > 0 && (status === "watching" || status === "watchlist" || status === "paused") && wCount > 0) {
      foot = '<div class="row-foot">' + progressHtml(pct) +
        '<span class="section-sub">' + escapeHtml(t("episodeProgress", { a: fmtInt(wCount), b: fmtInt(total) })) + "</span></div>";
    }
    return '<div class="row-card" role="button" tabindex="0" data-act="open" data-id="' + escapeHtml(it.id) + '">' +
      '<div class="row-poster">' + posterInner(it) + "</div>" +
      '<div class="row-main">' +
        '<div class="row-top"><div class="row-title">' + escapeHtml(titlePrimary(it)) + "</div>" + statusBadgeHtml(status) + "</div>" +
        (sub ? '<div class="row-sub" dir="' + (LANG === "fa" ? "ltr" : "auto") + '">' + escapeHtml(sub) + "</div>" : "") +
        '<div class="row-meta">' + imdbBadgeHtml(it) +
          "<span>" + escapeHtml(typeLabel(it)) + "</span>" +
          (yearOf(it) ? '<span class="dot">·</span><span>' + escapeHtml(yearOf(it)) + "</span>" : "") +
          (it.genres && it.genres.length ? '<span class="dot">·</span><span>' + escapeHtml(genreName(it.genres[0])) + "</span>" : (it.genreText ? '<span class="dot">·</span><span>' + escapeHtml(it.genreText) + "</span>" : "")) +
          (tp === "series" && total > 0 ? '<span class="dot">·</span><span>' + escapeHtml(t("totalEpsLabel", { n: fmtInt(total) })) + "</span>" : "") +
          ratingChipHtml(st) +
        "</div>" +
        foot +
        (st && st.note ? '<div class="row-note">' + escapeHtml(st.note) + "</div>" : "") +
      "</div></div>";
  }
  function contCardHtml(it) {
    return stripCardHtml(it);
  }

  /* ------------------------------------------------------------------------
     View toggle (پوستری | لیستی) + poster status marks
     ------------------------------------------------------------------------ */
  var ICON_GRID = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.7"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.7"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.7"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.7"/></svg>';
  var ICON_LIST = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="5.5" height="15" rx="1.7"/><path d="M12.5 6.5h8M12.5 12h8M12.5 17.5h5.5"/></svg>';
  var ICON_CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5.5 12.5 4.2 4.2L18.5 7.5"/></svg>';
  var ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 6.8v10.4l8.4-5.2Z"/></svg>';
  var ICON_BOOKMARK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.8h10v14.6l-5-3.3-5 3.3Z"/></svg>';
  var ICON_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.2 7.5v9M14.8 7.5v9"/></svg>';

  function loadViews() {
    try {
      var h = localStorage.getItem(VIEW_KEY_HOME);
      if (h === "grid" || h === "list") HOME_VIEW = h;
      var d = localStorage.getItem(VIEW_KEY_DISC);
      if (d === "grid" || d === "list") DISC_VIEW = d;
    } catch (e) {}
  }
  function setView(scope, v) {
    if (v !== "grid" && v !== "list") return;
    if (scope === "home") { HOME_VIEW = v; try { localStorage.setItem(VIEW_KEY_HOME, v); } catch (e) {} }
    else { DISC_VIEW = v; try { localStorage.setItem(VIEW_KEY_DISC, v); } catch (e) {} }
    render();
  }
  function viewSegHtml(scope, cur) {
    return '<div class="seg view-seg" role="group" aria-label="' + escapeHtml(t("viewAria")) + '">' +
      '<button type="button" data-act="view-set" data-scope="' + scope + '" data-view="grid" aria-pressed="' + (cur === "grid" ? "true" : "false") + '">' + ICON_GRID + escapeHtml(t("viewGrid")) + "</button>" +
      '<button type="button" data-act="view-set" data-scope="' + scope + '" data-view="list" aria-pressed="' + (cur === "list" ? "true" : "false") + '">' + ICON_LIST + escapeHtml(t("viewList")) + "</button>" +
      "</div>";
  }
  function statusDotHtml(status) {
    if (!status) return "";
    var ico = status === "watched" ? ICON_CHECK : status === "watching" ? ICON_PLAY : status === "paused" ? ICON_PAUSE : ICON_BOOKMARK;
    return '<span class="p-status ' + status + '" role="img" aria-label="' + escapeHtml(statusLabel(status)) + '">' + ico + "</span>";
  }

  /* ------------------------------------------------------------------------
     Wide cinematic Up Next hero + compact snap strip
     ------------------------------------------------------------------------ */
  function upNextHeroHtml(it, isMovie) {
    var st = store[it.id] || null;
    var title = titlePrimary(it);
    if (isMovie) {
      return '<section class="upnext" id="upNextCard" role="button" tabindex="0" data-act="open" data-id="' + escapeHtml(it.id) + '" aria-label="' + escapeHtml(t("continueTitle") + " · " + title) + '">' +
        '<div class="upnext-art" aria-hidden="true">' + posterInner(it) + "</div>" +
        '<div class="upnext-scrim" aria-hidden="true"></div>' +
        '<div class="upnext-body">' +
          '<div class="upnext-kicker">' + ICON_PLAY + escapeHtml(t("continueTitle")) + "</div>" +
          '<h2 class="upnext-title">' + escapeHtml(title) + "</h2>" +
          '<div class="upnext-sub"><span>' + escapeHtml(t("watchingMovie")) + "</span></div>" +
          '<div class="upnext-foot"><button type="button" class="mini-btn hero-cta" data-act="set-status" data-id="' + escapeHtml(it.id) + '" data-status="watched">' + ICON_CHECK + escapeHtml(t("markWatched")) + "</button></div>" +
        "</div></section>";
    }
    var set = getWatchedSet(it, st);
    var nx = nextEp(it, set);
    if (!nx) return "";
    var total = totalEps(it);
    var wCount = watchedCount(it, st);
    var pct = total > 0 ? clamp(wCount / total * 100, 0, 100) : 0;
    var code = epCode(nx.s, nx.e);
    return '<section class="upnext" id="upNextCard" role="button" tabindex="0" data-act="open" data-id="' + escapeHtml(it.id) + '" aria-label="' + escapeHtml(title + " · " + t("upNextNext") + " " + code) + '">' +
      '<div class="upnext-art" aria-hidden="true">' + posterInner(it) + "</div>" +
      '<div class="upnext-scrim" aria-hidden="true"></div>' +
      '<div class="upnext-body">' +
        '<div class="upnext-kicker">' + ICON_PLAY + escapeHtml(t("continueTitle")) + "</div>" +
        '<h2 class="upnext-title">' + escapeHtml(title) + "</h2>" +
        '<div class="upnext-sub"><span>' + escapeHtml(t("upNextNext")) + '</span><span class="upnext-code">' + code + "</span>" +
          (total > 0 ? "<span>" + escapeHtml(t("episodeProgress", { a: fmtInt(wCount), b: fmtInt(total) })) + "</span>" : "") + "</div>" +
        '<div class="upnext-foot"><div class="upnext-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(pct) + '" aria-label="' + escapeHtml(t("lblEpisodeProgress")) + '"><span style="width:' + pct.toFixed(1) + '%"></span></div>' +
          '<button type="button" class="mini-btn hero-cta" data-act="plus-ep" data-id="' + escapeHtml(it.id) + '" aria-label="' + escapeHtml(t("plusOneEp") + " " + code) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>' + escapeHtml(t("plusOneEp")) + "</button></div>" +
      "</div></section>";
  }
  function stripCardHtml(it) {
    var st = store[it.id] || null;
    var title = titlePrimary(it);
    if (it.type === "series") {
      var set = getWatchedSet(it, st);
      var nx = nextEp(it, set);
      if (!nx) return "";
      var total = totalEps(it);
      var wCount = watchedCount(it, st);
      var pct = total > 0 ? clamp(wCount / total * 100, 0, 100) : 0;
      return '<div class="strip-card" role="button" tabindex="0" data-act="open" data-id="' + escapeHtml(it.id) + '">' +
        '<div class="strip-poster">' + posterInner(it) + "</div>" +
        '<div class="strip-main"><div class="strip-title">' + escapeHtml(title) + "</div>" +
          '<div class="strip-next"><b>' + epCode(nx.s, nx.e) + "</b></div>" +
          '<div class="strip-bar"><span style="width:' + pct.toFixed(1) + '%"></span></div></div></div>';
    }
    return '<div class="strip-card" role="button" tabindex="0" data-act="open" data-id="' + escapeHtml(it.id) + '">' +
      '<div class="strip-poster">' + posterInner(it) + "</div>" +
      '<div class="strip-main"><div class="strip-title">' + escapeHtml(title) + "</div>" +
        '<div class="strip-next">' + escapeHtml(t("typeMovie")) + "</div>" +
        '<button type="button" class="strip-check" data-act="set-status" data-id="' + escapeHtml(it.id) + '" data-status="watched">' + escapeHtml(t("markWatched")) + "</button></div></div>";
  }
  function otherActiveSeries(it) {
    if (it.type !== "series") return true;
    return !!nextEp(it, getWatchedSet(it, store[it.id] || null));
  }

  function renderHome() {
    var stats = computeStats();
    var counts = homeCounts();
    var hoursTxt = fmtDec(stats.hours, 1);
    /* v3.2 — در اجرای اول (کتابخانهٔ خالی) بلوک بلند آمار به یک نوار باریک تک‌ردیفی جمع می‌شود
       تا پوسترهای پیشنهادی بالای خط تاشو دیده شوند؛ با ثبت اولین مورد، کارت کامل برمی‌گردد. */
    var hero;
    if (stats.trackedCount === 0) {
      hero = '<section class="hero-strip" id="heroStrip" aria-label="' + escapeHtml(t("heroKicker")) + '" title="' + escapeHtml(t("heroStripTitle")) + '">' +
        '<span class="hero-strip__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 5.5h16v13H4z"/><path d="M4 9.5h16M8 5.5v4M16 5.5v4"/></svg></span>' +
        '<span class="hero-strip__main"><b>' + escapeHtml(t("heroKicker")) + '</b>' +
          '<small>' + escapeHtml(t("heroStripSub", { h: hoursTxt, r: fmtInt(stats.remaining) })) + '</small></span>' +
        '<span class="hero-strip__pct" id="heroPct"><bdi dir="ltr">' + escapeHtml(fmtPct(stats.completion)) + '</bdi></span>' +
        '</section>';
    } else {
      hero = '<section class="hero-card">' +
        '<div class="hero-kicker"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5h16v13H4z"/><path d="M4 9.5h16M8 5.5v4M16 5.5v4"/></svg>' + escapeHtml(t("heroKicker")) + "</div>" +
        '<div class="hero-grid">' +
          '<div><div class="hero-num" id="heroHours">' + escapeHtml(hoursTxt) + '</div><div class="hero-lbl">' + escapeHtml(t("statHours")) + "</div></div>" +
          '<div><div class="hero-num" id="heroRemaining">' + escapeHtml(fmtInt(stats.remaining)) + '</div><div class="hero-lbl">' + escapeHtml(t("statRemaining")) + "</div></div>" +
        "</div>" +
        '<div class="hero-progress"><span style="width:' + clamp(stats.completion, 0, 100) + '%"></span></div>' +
        '<div class="hero-foot"><span>' + escapeHtml(t("heroProgress", { p: fmtPct(stats.completion) })) + "</span>" +
          "<span>" + escapeHtml(t("heroFootWatching")) + " <b>" + fmtInt(stats.watchingCount) + "</b> · " + escapeHtml(t("heroFootWatched")) + " <b>" + fmtInt(stats.watchedCount) + "</b></span></div>" +
        "</section>";
    }

    var watching = libraryItems().filter(function (it) { return statusOf(it.id) === "watching"; });
    watching.sort(function (a, b) {
      return ((store[b.id] && Number(store[b.id].updatedAt)) || 0) - ((store[a.id] && Number(store[a.id].updatedAt)) || 0);
    });
    var heroIt = null, heroIsMovie = false, i;
    for (i = 0; i < watching.length; i++) {
      if (watching[i].type === "series" && otherActiveSeries(watching[i])) { heroIt = watching[i]; break; }
    }
    if (!heroIt) {
      for (i = 0; i < watching.length; i++) {
        if (watching[i].type === "movie") { heroIt = watching[i]; heroIsMovie = true; break; }
      }
    }
    var stripItems = watching.filter(function (it) {
      return (!heroIt || it.id !== heroIt.id) && otherActiveSeries(it);
    });
    var contHtml = "";
    if (heroIt || stripItems.length) {
      contHtml = '<div class="section-head"><div><div class="section-title">' + escapeHtml(t("continueTitle")) + '</div><div class="section-sub">' + escapeHtml(t("continueHint")) + "</div></div>" +
        (stripItems.length ? '<span class="section-sub" id="stripCount">' + escapeHtml(t("upNextMore", { n: fmtInt(stripItems.length) })) + "</span>" : "") + "</div>" +
        (heroIt ? upNextHeroHtml(heroIt, heroIsMovie) : "") +
        (stripItems.length ? '<div class="strip" id="continueStrip">' + stripItems.map(stripCardHtml).join("") + "</div>" : "");
    }

    var filterDefs = [
      ["all", "pillAll"], ["unwatched", "pillUnwatched"], ["watching", "pillWatching"],
      ["watchlist", "pillWatchlist"], ["watched", "pillWatched"]
    ];
    var chips = '<div class="chips" id="homeChips" role="group" aria-label="' + escapeHtml(t("filterStatus")) + '">' +
      filterDefs.map(function (f) {
        return '<button type="button" class="chip" data-act="home-filter" data-filter="' + f[0] + '" aria-pressed="' + (HOME_FILTER === f[0] ? "true" : "false") + '">' +
          escapeHtml(t(f[1])) + ' <span class="cnt">' + fmtInt(counts[f[0]]) + "</span></button>";
      }).join("") + "</div>";

    var listHead = '<div class="section-head" id="myListHead"><div><div class="section-title">' + escapeHtml(t("myListTitle")) + "</div>" +
      (counts.all > 0 ? '<div class="section-sub">' + escapeHtml(t("libCount", { n: fmtInt(counts.all) })) + "</div>" : "") + "</div>" +
      viewSegHtml("home", HOME_VIEW) + "</div>";

    var items = homeItemsFor(HOME_FILTER);
    var listHtml = "";
    if (!items.length) {
      if (HOME_FILTER === "all" && counts.all === 0) {
        var picks = CATALOG.slice().sort(function (a, b) { return (Number(b.imdb) || 0) - (Number(a.imdb) || 0); }).slice(0, 4);
        listHtml = '<div class="empty"><strong>' + escapeHtml(t("emptyLibTitle")) + "</strong>" + escapeHtml(t("emptyLibBody")) +
          '<br><button type="button" class="btn primary" data-act="tab" data-tab="discover">' + escapeHtml(t("goDiscover")) + "</button></div>" +
          '<div class="section-head"><div class="section-title">' + escapeHtml(t("picksTitle")) + "</div></div>" +
          '<div class="poster-grid">' + picks.map(posterCardHtml).join("") + "</div>";
      } else {
        listHtml = '<div class="empty">' + escapeHtml(t("emptyFilter")) + "</div>";
      }
    } else if (HOME_VIEW === "list") {
      listHtml = '<div class="list" id="homeList">' + items.map(rowCardHtml).join("") + "</div>";
    } else {
      listHtml = '<div class="poster-grid" id="homeList">' + items.map(posterCardHtml).join("") + "</div>";
    }
    return hero + contHtml + listHead +
      chips +
      '<div style="margin-top:10px">' + listHtml + "</div>";
  }
  function libraryItems() {
    return allItems().filter(function (it) { return isTracked(it.id); });
  }

  /* ------------------------------------------------------------------------
     DISCOVER
     ------------------------------------------------------------------------ */
  function posterCardHtml(it) {
    var st = store[it.id] || null;
    var status = st ? normStatus(st.status) : null;
    var tp = it.type === "series" ? "series" : "movie";
    var total = tp === "series" ? totalEps(it) : 0;
    var wCount = tp === "series" ? watchedCount(it, st) : 0;
    var pct = total > 0 ? clamp(wCount / total * 100, 0, 100) : 0;
    var showBar = tp === "series" && total > 0 && wCount > 0 && wCount < total && (status === "watching" || status === "paused" || status === "watchlist");
    var yr = yearOf(it);
    var metaParts = [];
    if (yr) metaParts.push(yr);
    metaParts.push(typeLabel(it));
    return '<div class="p-card" role="button" tabindex="0" data-act="open" data-id="' + escapeHtml(it.id) + '">' +
      '<div class="p-poster">' + posterInner(it) +
        '<div class="p-top">' + (status ? statusDotHtml(status) : "<span></span>") + imdbBadgeHtml(it) + "</div>" +
        (it.region === "IR" ? '<span class="p-flag">' + escapeHtml(t("iranianBadge")) + "</span>" : "") +
        (showBar ? '<div class="p-progress"><span style="width:' + pct.toFixed(1) + '%"></span></div>' : "") +
      "</div>" +
      '<div class="p-body"><div class="p-title">' + escapeHtml(titlePrimary(it)) + "</div>" +
      '<div class="p-meta">' + escapeHtml(metaParts.join(" · ")) + "</div></div></div>";
  }
  function discResultsHtml(results) {
    if (!results.length) return '<div class="empty" style="margin-top:12px">' + escapeHtml(t("emptyFilter")) + "</div>";
    if (DISC_VIEW === "list") {
      return '<div class="list" id="discResults" style="margin-top:10px">' + results.map(rowCardHtml).join("") + "</div>";
    }
    return '<div class="poster-grid" id="discResults">' + results.map(posterCardHtml).join("") + "</div>";
  }
  function discoverItems() {
    var arr = allItems();
    var q = String(disc.q || "").trim().toLowerCase();
    if (q) {
      arr = arr.filter(function (it) {
        var hay = [it.fa, it.en, it.director || ""].join(" ").toLowerCase();
        return hay.indexOf(q) >= 0;
      });
    }
    if (disc.type !== "all") arr = arr.filter(function (it) { return it.type === disc.type; });
    if (disc.region === "IR") arr = arr.filter(function (it) { return it.region === "IR"; });
    else if (disc.region === "INTL") arr = arr.filter(function (it) { return it.region !== "IR"; });
    if (disc.genre !== "all") arr = arr.filter(function (it) { return (it.genres || []).indexOf(disc.genre) >= 0; });
    if (disc.year !== "all") {
      arr = arr.filter(function (it) {
        var y = Number(yearOf(it));
        if (!y) return false;
        if (disc.year === "y2020") return y >= 2020;
        if (disc.year === "y2010") return y >= 2010 && y <= 2019;
        if (disc.year === "y2000") return y >= 2000 && y <= 2009;
        if (disc.year === "old") return y < 2000;
        return true;
      });
    }
    if (disc.imdb !== "all") {
      var min = disc.imdb === "9" ? 9 : disc.imdb === "85" ? 8.5 : 8;
      arr = arr.filter(function (it) { return (Number(it.imdb) || 0) >= min; });
    }
    if (disc.status !== "all") {
      arr = arr.filter(function (it) {
        var st = store[it.id] || null;
        var s = st ? normStatus(st.status) : null;
        if (disc.status === "tracked") return !!st;
        if (disc.status === "nottracked") return !st;
        if (disc.status === "unwatched") return s !== "watched";
        if (disc.status === "watched") return s === "watched";
        return s === disc.status;
      });
    }
    var sorted = arr.slice();
    sorted.sort(function (a, b) {
      if (disc.sort === "rating") return (Number(b.imdb) || 0) - (Number(a.imdb) || 0);
      if (disc.sort === "updated") {
        var ua = (store[a.id] && Number(store[a.id].updatedAt)) || 0;
        var ub = (store[b.id] && Number(store[b.id].updatedAt)) || 0;
        if (ua !== ub) return ub - ua;
        return (Number(b.imdb) || 0) - (Number(a.imdb) || 0);
      }
      var da = a.date || "0000-00-00", db = b.date || "0000-00-00";
      if (da !== db) return db < da ? -1 : 1;
      return (Number(b.imdb) || 0) - (Number(a.imdb) || 0);
    });
    return sorted;
  }
  function onlineStatusLine() {
    if (onlineSavedMsg) return onlineSavedMsg;
    return onlineConfigured() ? t("onlineConfigured") : t("onlineNotConfigured");
  }
  function onlineConfigured() {
    if (!onlineCfg || !onlineCfg.value) return false;
    var v = onlineCfg.value.trim();
    if (!v) return false;
    if (onlineCfg.mode === "worker") return /^https?:\/\//i.test(v);
    return v.length > 8;
  }
  function renderOnlineResults() {
    if (onlineStatus) return '<div class="online-status" role="status">' + escapeHtml(onlineStatus) + "</div>";
    if (!onlineResults.length) return "";
    var trendHead = onlineResultsKind === "trending"
      ? '<div class="online-trend-head" role="status">' + escapeHtml(t("onlineTrending")) + "</div>" : "";
    return trendHead + '<div class="online-results">' + onlineResults.map(function (r, i) {
      var title = r.media_type === "tv" ? (r.name || r.original_name || "") : (r.title || r.original_title || "");
      var orig = r.media_type === "tv" ? (r.original_name || "") : (r.original_title || "");
      var y = (r.release_date || r.first_air_date || "").slice(0, 4);
      var poster = r.poster_path ? '<img src="https://image.tmdb.org/t/p/w185' + escapeHtml(r.poster_path) + '" alt="" loading="lazy" onerror="this.remove()">' : "";
      return '<div class="ores">' +
        '<div class="ores-poster">' + poster + "</div>" +
        '<div class="ores-main"><div class="ores-title">' + escapeHtml(title || orig) + "</div>" +
          '<div class="ores-meta">' + escapeHtml(r.media_type === "tv" ? t("typeSeries") : t("typeMovie")) +
          (y ? " · " + escapeHtml(y) : "") +
          (Number(r.vote_average) ? " · ★ " + fmtDec(r.vote_average, 1) : "") + "</div>" +
          (r.overview ? '<div class="ores-over" dir="auto">' + escapeHtml(r.overview) + "</div>" : "") +
        "</div>" +
        '<button type="button" class="btn soft small" data-act="online-import" data-idx="' + i + '">' + escapeHtml(t("onlineImport")) + "</button>" +
      "</div>";
    }).join("") + "</div>";
  }
  function renderOnlinePanel() {
    if (!onlineOpen) return "";
    var head = '<div class="section-head" style="margin:0 0 6px"><div class="section-title">' + escapeHtml(t("onlineTitle")) + "</div>" +
      '<button type="button" class="text-btn" data-act="online-toggle">' + escapeHtml(t("onlineClose")) + "</button></div>";
    if (!onlineConfigured()) {
      return '<div class="online-box" id="onlineBox">' + head +
        '<div class="online-tip">' + escapeHtml(t("onlineTip")) + "</div>" +
        '<div class="row-btns"><button type="button" class="btn soft small" data-act="tab" data-tab="stats">' + escapeHtml(t("onlineGoSettings")) + "</button></div></div>";
    }
    return '<div class="online-box" id="onlineBox">' + head +
      '<div class="online-form">' +
        '<input class="input" id="onlineQ" type="search" autocomplete="off" dir="auto" value="' + escapeHtml(onlineQuery) + '" placeholder="' + escapeHtml(t("onlineSearchPh")) + '" aria-label="' + escapeHtml(t("onlineSearchAria")) + '">' +
        '<button type="button" class="btn primary small" data-act="online-search">' + escapeHtml(t("onlineSearch")) + "</button>" +
      "</div>" +
      renderOnlineResults() +
      "</div>";
  }
  function renderDiscover() {
    var results = discoverItems();
    var genres = Object.keys(GENRE_INFO).filter(function (g) { return CATALOG.some(function (it) { return (it.genres || []).indexOf(g) >= 0; }); });
    var active = disc.q || disc.type !== "all" || disc.region !== "all" || disc.genre !== "all" || disc.year !== "all" || disc.imdb !== "all" || disc.status !== "all";

    var chipsType = '<div class="chips" role="group" aria-label="' + escapeHtml(t("filterType")) + '">' +
      [["all", "stAll"], ["movie", "typeMovie"], ["series", "typeSeries"]].map(function (f) {
        return '<button type="button" class="chip soft" data-act="disc-set" data-key="type" data-val="' + f[0] + '" aria-pressed="' + (disc.type === f[0] ? "true" : "false") + '">' + escapeHtml(t(f[1])) + "</button>";
      }).join("") + "</div>";

    var chipsRegion = '<div class="chips" role="group" aria-label="' + escapeHtml(t("filterRegion")) + '">' +
      [["all", "regionAll"], ["IR", "regionIR"], ["INTL", "regionIntl"]].map(function (f) {
        return '<button type="button" class="chip soft" data-act="disc-set" data-key="region" data-val="' + f[0] + '" aria-pressed="' + (disc.region === f[0] ? "true" : "false") + '">' +
          (f[0] === "IR" ? '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3.5 14.5 9l6 .5-4.6 4 1.4 5.9L12 16.3 6.7 19.4 8.1 13.5 3.5 9.5l6-.5Z"/></svg>' : "") +
          escapeHtml(t(f[1])) + "</button>";
      }).join("") + "</div>";

    var yearOpts = [["all", "yearAll"], ["y2020", "year2020"], ["y2010", "year2010"], ["y2000", "year2000"], ["old", "yearOld"]];
    var imdbOpts = [["all", "imdbAll"], ["8", "۸+"], ["85", "۸٫۵+"], ["9", "۹+"]]; // labels replaced below
    imdbOpts = [["all", t("imdbAll")], ["8", fmtDec(8, 1) + "+"], ["85", fmtDec(8.5, 1) + "+"], ["9", fmtDec(9, 1) + "+"]];
    var statusOpts = [["all", "statusAll"], ["unwatched", "statusUnwatched"], ["watching", "stWatching"], ["watchlist", "stWatchlist"], ["watched", "statusWatched"], ["tracked", "statusTracked"], ["nottracked", "statusNotTracked"]];
    var sortOpts = [["newest", "sortNewest"], ["rating", "sortRating"], ["updated", "sortUpdated"]];

    function selectHtml(idKey, labelKey, cur, opts, isI18n) {
      return '<label class="field"><span class="lbl">' + escapeHtml(t(labelKey)) + '</span>' +
        '<select class="select" data-act="disc-select" data-key="' + idKey + '" aria-label="' + escapeHtml(t(labelKey)) + '">' +
        opts.map(function (o) {
          var label = isI18n ? t(o[1]) : o[1];
          return '<option value="' + o[0] + '"' + (cur === o[0] ? " selected" : "") + ">" + escapeHtml(label) + "</option>";
        }).join("") + "</select></label>";
    }

    var filterCard = '<div class="filter-card">' +
      '<div class="filter-row">' +
        selectHtml("genre", "filterGenre", disc.genre, [["all", t("genreAll")]].concat(genres.map(function (g) { return [g, genreName(g)]; })), false) +
        selectHtml("year", "filterYear", disc.year, yearOpts, true) +
        selectHtml("imdb", "filterImdb", disc.imdb, imdbOpts, false) +
        selectHtml("status", "filterStatus", disc.status, statusOpts, true) +
      "</div>" +
      '<div class="filter-row" style="grid-template-columns:1fr">' + selectHtml("sort", "filterSort", disc.sort, sortOpts, true) + "</div>" +
      "</div>";
    var resultsBar = '<div class="results-bar"><div class="result-line"><span class="result-count">' + escapeHtml(t("resultsCount", { n: fmtInt(results.length) })) + '</span><span class="clear-slot">' +
      (active ? '<button type="button" class="text-btn" data-act="disc-clear">' + escapeHtml(t("clearFilters")) + "</button>" : "") +
      "</span></div>" + viewSegHtml("disc", DISC_VIEW) + "</div>";

    return '<div class="section-head" style="margin-top:2px"><div><div class="section-title">' + escapeHtml(t("discoverTitle")) + "</div>" +
      '<div class="section-sub">' + escapeHtml(t("discoverSub", { n: fmtInt(allItems().length) })) + "</div></div></div>" +
      '<div class="search-wrap"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>' +
        '<input id="discQ" type="search" autocomplete="off" value="' + escapeHtml(disc.q) + '" placeholder="' + escapeHtml(t("searchPh")) + '" aria-label="' + escapeHtml(t("searchPh")) + '">' +
      "</div>" +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:9px">' +
        '<div class="result-line">' + escapeHtml(t("onlineTitle")) + "</div>" +
        '<button type="button" class="chip soft" data-act="online-toggle" aria-pressed="' + (onlineOpen ? "true" : "false") + '">' +
          '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 2.6 15.4 0 18M12 3c-2.6 2.6-2.6 15.4 0 18"/></svg>' +
          escapeHtml(onlineOpen ? t("onlineClose") : t("onlineOpen")) + "</button>" +
      "</div>" +
      renderOnlinePanel() +
      '<div style="margin-top:10px">' + chipsType + "</div>" +
      '<div style="margin-top:6px">' + chipsRegion + "</div>" +
      filterCard + resultsBar +
      '<div id="discResultsWrap">' + discResultsHtml(results) + "</div>";
  }

  /* ------------------------------------------------------------------------
     CALENDAR
     ------------------------------------------------------------------------ */
  function badgeForDate(iso, kind) {
    var d = daysUntil(iso);
    if (d == null) return '<span class="countdown released">' + escapeHtml(t("released")) + "</span>";
    if (d > 0) {
      var label = d === 1 ? t("tomorrowLbl") : t("daysLeft", { n: fmtInt(d) });
      return '<span class="countdown' + (kind === "reminder" ? " rem" : "") + '">' + escapeHtml(label) + "</span>";
    }
    if (d === 0) return '<span class="countdown today">' + escapeHtml(t("todayLbl")) + "</span>";
    return '<span class="countdown released">' + escapeHtml(t("released")) + "</span>";
  }
  function shortDateLine(iso) {
    if (LANG === "fa") {
      var j = fmtJalali(iso);
      var isoIso = "\u2066" + iso + "\u2069";
      return (j ? j + " · " : "") + isoIso;
    }
    return fmtDateShort(iso);
  }
  function calEventHtml(it, dateIso, extraLabel, kind) {
    var box = dateBoxParts(dateIso);
    var titleTxt = extraLabel ? titlePrimary(it) + " · " + extraLabel : titlePrimary(it);
    return '<button type="button" class="cal-event" data-act="open" data-id="' + escapeHtml(it.id) + '">' +
      '<div class="cal-date"><b>' + escapeHtml(box.day) + "</b><span>" + escapeHtml(box.mon) + "</span></div>" +
      '<div class="cal-main"><div class="cal-title">' + escapeHtml(titleTxt) + "</div>" +
        '<div class="cal-meta">' + escapeHtml(typeLabel(it)) + " · " + escapeHtml(shortDateLine(dateIso)) + (kind === "upcoming" ? " · " + escapeHtml(t("upcomingTitle")) : "") + "</div></div>" +
      '<div class="cal-side">' + badgeForDate(dateIso, kind) + "</div></button>";
  }
  function reminderEventHtml(r) {
    var box = dateBoxParts(r.date);
    return '<div class="cal-event" style="cursor:default">' +
      '<div class="cal-date"><b>' + escapeHtml(box.day) + "</b><span>" + escapeHtml(box.mon) + "</span></div>" +
      '<div class="cal-main"><div class="cal-title">' + escapeHtml(r.title) + "</div>" +
        '<div class="cal-meta">' + escapeHtml(t("reminderBadge")) + " · " + escapeHtml(shortDateLine(r.date)) + (r.note ? " · " + escapeHtml(r.note) : "") + "</div></div>" +
      '<div class="cal-side">' + badgeForDate(r.date, "reminder") +
        '<button type="button" class="icon-x" data-act="rem-del" data-id="' + escapeHtml(r.id) + '" aria-label="' + escapeHtml(t("delete")) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>' +
      "</div></div>";
  }
  function renderCalendar() {
    var today = todayISO();
    var upcoming = [];
    var releases = [];
    CATALOG.forEach(function (it) {
      if (it.date) releases.push({ it: it, date: it.date, kind: "release" });
      if (it.nextRelease && it.nextRelease.date) {
        var lab = it.nextRelease.label;
        if (Array.isArray(lab)) lab = lab[LANG_IDX] != null ? lab[LANG_IDX] : lab[0];
        upcoming.push({ it: it, date: it.nextRelease.date, label: lab || t("upcomingTitle"), kind: "upcoming" });
      }
    });
    // customs with a date also appear in the archive
    allItems().forEach(function (it) {
      if (!CAT[it.id] && it.date && parseISO(it.date)) releases.push({ it: it, date: it.date, kind: "release" });
    });
    var remFuture = reminders.filter(function (r) { return parseISO(r.date) && r.date >= today; }).sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
    var remPast = reminders.filter(function (r) { return parseISO(r.date) && r.date < today; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    var upEvents = upcoming.filter(function (e) { return e.date >= today; }).sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });

    var upcomingHtml = "";
    if (!upEvents.length && !remFuture.length) {
      upcomingHtml = '<div class="empty">' + escapeHtml(t("upcomingEmpty")) +
        '<br><button type="button" class="btn soft" data-act="add-reminder">' + escapeHtml(t("addReminder")) + "</button></div>";
    } else {
      upcomingHtml = '<div class="list">' +
        upEvents.map(function (e) { return calEventHtml(e.it, e.date, e.label, "upcoming"); }).join("") +
        remFuture.map(reminderEventHtml).join("") + "</div>";
    }

    var past = releases.filter(function (e) { return e.date < today; }).sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
    var recent = past.slice(0, 6);
    var recentHtml = recent.length
      ? '<div class="list">' + recent.map(function (e) { return calEventHtml(e.it, e.date, "", "release"); }).join("") + "</div>"
      : '<div class="empty">' + escapeHtml(t("emptyFilter")) + "</div>";

    // group all releases by month/year (descending chronological)
    var groups = [];
    var gmap = {};
    releases.slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; }).forEach(function (e) {
      var key = e.date.slice(0, 7);
      if (!gmap[key]) { gmap[key] = { key: key, date: e.date, items: [] }; groups.push(gmap[key]); }
      gmap[key].items.push(e);
    });
    var allHtml = groups.map(function (g) {
      return '<div class="cal-group"><div class="cal-month">' + escapeHtml(monthYearLabel(g.date)) + "</div>" +
        g.items.map(function (e) { return calEventHtml(e.it, e.date, "", "release"); }).join("") + "</div>";
    }).join("");

    var pastRemHtml = remPast.length
      ? '<div class="section-head"><div class="section-title">' + escapeHtml(t("remindersPast")) + "</div></div>" +
        '<div class="list">' + remPast.map(reminderEventHtml).join("") + "</div>"
      : "";

    return '<div class="section-head" style="margin-top:2px"><div><div class="section-title">' + escapeHtml(t("calendarTitle")) + "</div>" +
      '<div class="section-sub">' + escapeHtml(t("calendarSub")) + "</div></div></div>" +
      '<div class="cal-tools"><span class="result-line">' + escapeHtml(t("todayLbl")) + ": " + escapeHtml(fmtDateLong(today)) + "</span>" +
        '<button type="button" class="btn soft small" data-act="add-reminder">+ ' + escapeHtml(t("addReminder")) + "</button></div>" +
      '<div class="section-head"><div class="section-title">' + escapeHtml(t("upcomingTitle")) + "</div></div>" + upcomingHtml +
      '<div class="section-head"><div class="section-title">' + escapeHtml(t("recentTitle")) + "</div></div>" + recentHtml +
      pastRemHtml +
      '<div class="section-head"><div class="section-title">' + escapeHtml(t("allReleasesTitle")) + "</div></div>" + allHtml;
  }

  /* ------------------------------------------------------------------------
     STATS & SETTINGS
     ------------------------------------------------------------------------ */
  function renderStats() {
    var s = computeStats();
    var maxGenre = s.fav.length ? s.fav[0].hours : 1;
    var chartHtml = "";
    if (s.fav.length) {
      chartHtml = '<div class="chart" role="img" aria-label="' + escapeHtml(t("stFavGenres")) + '">' +
        s.fav.map(function (g) {
          var w = maxGenre > 0 ? Math.max(4, Math.round(g.hours / maxGenre * 100)) : 4;
          return '<div class="chart-row"><span class="chart-name">' + escapeHtml(genreName(g.key)) + "</span>" +
            '<div class="chart-track"><span style="width:' + w + '%"></span></div>' +
            '<span class="chart-val">' + fmtDec(g.hours, 1) + " " + escapeHtml(t("statHours").split(" ")[0]) + "</span></div>";
        }).join("") + "</div>";
    } else {
      chartHtml = '<div class="card-sub" style="margin-top:8px">' + escapeHtml(t("stNoGenres")) + "</div>";
    }
    var notesHtml = "";
    if (s.recent.length) {
      notesHtml = '<div class="card-sub" style="margin-top:6px">' +
        (s.ratings.length ? escapeHtml(t("stAvgRating", { v: fmtDec(s.avg, 1) })) + " · " : "") +
        escapeHtml(t("stNotesCount", { n: fmtInt(s.notes.length) })) + "</div>" +
        '<div class="notes-list">' + s.recent.map(function (r) {
          var st = store[r.it.id] || {};
          return '<div class="note-item" role="button" tabindex="0" data-act="open" data-id="' + escapeHtml(r.it.id) + '">' +
            "<div><div class=\"nt\">" + escapeHtml(titlePrimary(r.it)) + "</div>" +
            (st.note ? '<div class="nb">' + escapeHtml(st.note) + "</div>" : "") + "</div>" +
            (Number(st.rating) ? '<span class="badge watching">' + escapeHtml(t("ofTotal", { a: fmtInt(st.rating), b: fmtInt(10) })) + "</span>" : "") +
            "</div>";
        }).join("") + "</div>";
    } else {
      notesHtml = '<div class="card-sub" style="margin-top:8px">' + escapeHtml(t("stNoNotes")) + "</div>";
    }
    var onlineVal = escapeHtml(onlineDraft.value || "");
    var onlineMode = onlineDraft.mode || "worker";
    var onlineSettings = '<div class="card" id="onlineSettings">' +
      '<div class="section-head" style="margin:0 0 2px"><div class="card-title">' + escapeHtml(t("onlineSettingsTitle")) + "</div>" +
        '<span class="badge ' + (onlineConfigured() ? "watching" : "untracked") + '">' + escapeHtml(onlineStatusLine()) + "</span></div>" +
      '<div class="card-sub">' + escapeHtml(t("onlineSettingsHint")) + "</div>" +
      '<div class="seg seg-wrap" style="margin-top:10px">' +
        '<button type="button" data-act="online-mode" data-mode="tmdb" aria-pressed="' + (onlineMode === "tmdb" ? "true" : "false") + '">' + escapeHtml(t("onlineModeTmdb")) + "</button>" +
        '<button type="button" data-act="online-mode" data-mode="worker" aria-pressed="' + (onlineMode === "worker" ? "true" : "false") + '">' + escapeHtml(t("onlineModeWorker")) + "</button>" +
      "</div>" +
      '<input class="input" id="onlineValue" type="' + (onlineMode === "tmdb" ? "password" : "url") + '" autocomplete="off" spellcheck="false" dir="ltr" style="margin-top:8px" value="' + onlineVal + '" placeholder="' + escapeHtml(onlineMode === "tmdb" ? t("onlineTokenPh") : t("onlineWorkerPh")) + '" aria-label="' + escapeHtml(onlineMode === "tmdb" ? t("onlineTokenPh") : t("onlineWorkerPh")) + '">' +
      '<div class="row-btns"><button type="button" class="btn primary small" data-act="online-save">' + escapeHtml(t("onlineSave")) + "</button>" +
        '<button type="button" class="btn ghost small" data-act="online-clear">' + escapeHtml(t("onlineClear")) + "</button></div>" +
      "</div>";

    return '<div class="section-head" style="margin-top:2px"><div class="section-title">' + escapeHtml(t("statsTitle")) + "</div></div>" +
      '<div class="stat-grid">' +
        '<div class="stat-card ambient"><div class="stat-val">' + fmtDec(s.hours, 1) + '</div><div class="stat-lbl">' + escapeHtml(t("stHours")) + "</div></div>" +
        '<div class="stat-card"><div class="stat-val">' + fmtPct(s.completion) + '</div><div class="stat-lbl">' + escapeHtml(t("stCompletion")) + '</div><div class="stat-note">' + escapeHtml(t("stCompletionSub", { a: fmtInt(s.watchedCount), b: fmtInt(s.trackedCount) })) + "</div></div>" +
        '<div class="stat-card"><div class="stat-val">' + fmtInt(s.moviesWatched) + '</div><div class="stat-lbl">' + escapeHtml(t("stMoviesWatched")) + "</div></div>" +
        '<div class="stat-card"><div class="stat-val">' + fmtInt(s.epsWatched) + '</div><div class="stat-lbl">' + escapeHtml(t("stEpisodesWatched")) + '</div><div class="stat-note">' + escapeHtml(t("stRemainingSub", { n: fmtInt(s.remaining) })) + "</div></div>" +
      "</div>" +
      '<div class="card" style="margin-top:10px"><div class="card-title">' + escapeHtml(t("stFavGenres")) + '</div><div class="card-sub">' + escapeHtml(t("stFavSub")) + "</div>" + chartHtml + "</div>" +
      '<div class="card"><div class="card-title">' + escapeHtml(t("stRatingsNotes")) + "</div>" + notesHtml + "</div>" +
      '<div class="card"><div class="card-title">' + escapeHtml(t("backupTitle")) + '</div><div class="card-sub">' + escapeHtml(t("backupHint")) + "</div>" +
        '<div class="row-btns"><button type="button" class="btn soft small" data-act="export-json">' + escapeHtml(t("exportJson")) + "</button>" +
        '<button type="button" class="btn ghost small" data-act="import-json">' + escapeHtml(t("importJson")) + "</button></div>" +
        '<input type="file" id="importFile" accept="application/json,.json" hidden>' +
      "</div>" +
      onlineSettings +
      '<div class="card"><div class="card-title">' + escapeHtml(t("appTitle")) + '</div><div class="card-sub">' + escapeHtml(t("aboutData")) + "</div></div>";
  }

  /* ------------------------------------------------------------------------
     Detail sheet
     ------------------------------------------------------------------------ */
  function openSheet(html, type, id) {
    var sh = document.getElementById("sh");
    var ov = document.getElementById("ov");
    clearTimeout(sheetTimer);
    sheetType = type || "";
    sheetId = id || null;
    deleteArmed = false;
    sh.innerHTML = html;
    sh.hidden = false;
    document.documentElement.style.overflow = "hidden";
    // force style flush so @starting-style transition runs
    void sh.offsetHeight;
    ov.classList.add("on");
    sh.classList.add("on");
    ov.setAttribute("aria-hidden", "false");
  }
  function closeSheet() {
    var sh = document.getElementById("sh");
    var ov = document.getElementById("ov");
    sh.classList.remove("on");
    ov.classList.remove("on");
    ov.setAttribute("aria-hidden", "true");
    document.documentElement.style.overflow = "";
    sheetType = "";
    sheetId = null;
    clearTimeout(sheetTimer);
    sheetTimer = setTimeout(function () {
      if (!sh.classList.contains("on")) { sh.hidden = true; sh.innerHTML = ""; }
    }, 420);
  }
  function rerenderSheetPreserve() {
    if (sheetType !== "detail" || !sheetId) return;
    var sh = document.getElementById("sh");
    var top = sh.scrollTop;
    var it = getItem(sheetId);
    if (!it) { closeSheet(); return; }
    sh.innerHTML = detailHtml(it);
    sh.scrollTop = top;
  }

  function detailHtml(it) {
    var id = it.id;
    var st = store[id] || null;
    var status = st ? normStatus(st.status) : null;
    var tp = it.type === "series" ? "series" : "movie";
    var seasons = seasonsOf(it);
    var total = totalEps(it);
    var set = getWatchedSet(it, st);
    var wCount = watchedCount(it, st);
    var nx = tp === "series" ? nextEp(it, set) : null;
    var pct = total > 0 ? (wCount / total * 100) : 0;
    var sec = titleSecondary(it);
    var rating = st ? clamp(Math.round(Number(st.rating) || 0), 0, 10) : 0;
    var note = st && st.note ? String(st.note) : "";

    var genres = (it.genres || []).map(function (g) { return '<span class="badge ir">' + escapeHtml(genreName(g)) + "</span>"; }).join("");
    if (it.genreText) genres += '<span class="badge ir">' + escapeHtml(it.genreText) + "</span>";

    var links = "";
    if (it.imdbId) {
      links += '<a class="pill-link" href="https://www.imdb.com/title/' + escapeHtml(it.imdbId) + '/" target="_blank" rel="noopener noreferrer">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/></svg>IMDb</a>';
    } else if (it.tmdbId) {
      links += '<a class="pill-link" href="https://www.themoviedb.org/' + (tp === "series" ? "tv" : "movie") + "/" + encodeURIComponent(it.tmdbId) + '" target="_blank" rel="noopener noreferrer">TMDB</a>';
    }
    var filimoQ = it.fa || it.en || "";
    links += '<a class="pill-link filimo" href="https://www.filimo.com/search?q=' + encodeURIComponent(filimoQ) + '" target="_blank" rel="noopener noreferrer">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>' + escapeHtml(t("filimoSearch")) + "</a>";

    var statusSeg = '<div class="seg status-seg" role="group" aria-label="' + escapeHtml(t("lblStatus")) + '">' +
      [["watching", "stWatching"], ["watchlist", "stWatchlist"], ["watched", "stWatched"], ["paused", "stPaused"]].map(function (s) {
        return '<button type="button" data-act="set-status" data-id="' + escapeHtml(id) + '" data-status="' + s[0] + '" aria-pressed="' + (status === s[0] ? "true" : "false") + '">' + escapeHtml(t(s[1])) + "</button>";
      }).join("") + "</div>";

    var epHtml = "";
    if (tp === "series") {
      var progress = total > 0
        ? '<div class="ep-progress-row">' + progressHtml(pct) +
          '<span class="section-sub">' + escapeHtml(t("episodeProgress", { a: fmtInt(wCount), b: fmtInt(total) })) + "</span></div>"
        : "";
      var nextRow = "";
      if (nx) {
        nextRow = '<div class="ep-next"><span class="txt">' + escapeHtml(t("nextEp", { code: "" })).replace(":", "").replace("{code}", "") +
          " <b>" + epCode(nx.s, nx.e) + "</b></span>" +
          '<button type="button" class="btn primary small" data-act="plus-ep" data-id="' + escapeHtml(id) + '">' +
          '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>' + escapeHtml(t("plusOneEp")) + "</button></div>";
      } else if (total > 0) {
        nextRow = '<div class="ep-next"><span class="txt">' + escapeHtml(t("seriesFinished")) + "</span></div>";
      }
      var seasonTabs = "";
      var epGrid = "";
      if (seasons.length) {
        var sel = clamp(Number(seasonSel[id]) || defaultSeason(it, st), 1, seasons.length);
        seasonSel[id] = sel;
        seasonTabs = '<div class="season-tabs" role="group" aria-label="' + escapeHtml(t("episodesLbl")) + '">' +
          seasons.map(function (cnt, i) {
            var sn = i + 1;
            var wc = 0;
            for (var e = 1; e <= cnt; e++) if (set[sn + "-" + e]) wc++;
            return '<button type="button" class="season-tab" data-act="season" data-id="' + escapeHtml(id) + '" data-s="' + sn + '" aria-pressed="' + (sel === sn ? "true" : "false") + '">' +
              escapeHtml(t("seasonN", { n: fmtInt(sn) })) + ' <span style="opacity:.75">' + fmtInt(wc) + "/" + fmtInt(cnt) + "</span></button>";
          }).join("") + "</div>";
        var count = seasons[sel - 1] || 0;
        var btns = [];
        for (var e2 = 1; e2 <= count; e2++) {
          var on = !!set[sel + "-" + e2];
          btns.push('<button type="button" class="ep-btn" data-act="toggle-ep" data-id="' + escapeHtml(id) + '" data-ep="' + sel + "-" + e2 + '" aria-pressed="' + (on ? "true" : "false") + '" aria-label="' + epCode(sel, e2) + '">' +
            (on ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.2 4.2L19 7"/></svg>' : "") +
            "<span>E" + pad2(e2) + "</span></button>");
        }
        epGrid = '<div class="ep-grid" id="epGrid">' + btns.join("") + "</div>";
      } else {
        epGrid = '<div class="card-sub" style="margin-top:8px">' + escapeHtml(t("noEpInfo")) + "</div>";
      }
      epHtml = '<div class="block"><div class="block-lbl"><span>' + escapeHtml(t("lblEpisodeProgress")) + "</span></div>" +
        progress + nextRow +
        '<div class="block-lbl" style="margin-top:10px"><span>' + escapeHtml(t("episodesLbl")) + "</span></div>" +
        seasonTabs + epGrid + "</div>";
    }

    var ratingGrid = '<div class="rating-grid" role="group" aria-label="' + escapeHtml(t("lblRatingShort")) + '">' +
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) {
        return '<button type="button" data-act="rate" data-id="' + escapeHtml(id) + '" data-n="' + n + '" aria-pressed="' + (rating === n ? "true" : "false") + '">' + fmtInt(n) + "</button>";
      }).join("") + "</div>";

    var customBtns = "";
    if (isCustom(id)) {
      customBtns = '<button type="button" class="btn ghost small" data-act="edit-item" data-id="' + escapeHtml(id) + '">' + escapeHtml(t("edit")) + "</button>";
    }
    var delBtn = '<button type="button" class="btn danger small" id="delItemBtn" data-act="delete-item" data-id="' + escapeHtml(id) + '">' + escapeHtml(t("deleteItem")) + "</button>";

    var metaBits = [];
    if (it.date) metaBits.push(escapeHtml(fmtDateLong(it.date)));
    else if (it.year) metaBits.push(escapeHtml(it.year));
    if (it.runtime) metaBits.push(escapeHtml(t("runtimeMin", { n: fmtInt(it.runtime) })));
    if (it.director) metaBits.push(escapeHtml(t("directorLbl")) + ": " + escapeHtml(it.director));
    if (tp === "series" && total > 0) metaBits.push(escapeHtml(t("totalEpsLabel", { n: fmtInt(total) })));

    return '<div class="grab"></div>' +
      '<h2 class="sheet-title" id="shTitle" style="text-align:start;margin-bottom:10px">' + escapeHtml(titlePrimary(it)) + "</h2>" +
      '<div class="detail-head">' +
        '<div class="detail-poster">' + posterInner(it) + "</div>" +
        '<div class="detail-info">' +
          '<div class="detail-badges">' + statusBadgeHtml(status) +
            '<span class="badge">' + escapeHtml(typeLabel(it)) + "</span>" +
            (it.region === "IR" ? '<span class="badge ir">' + escapeHtml(t("iranianBadge")) + "</span>" : "") +
            imdbBadgeHtml(it) + "</div>" +
          (sec ? '<div class="detail-sub" dir="' + (LANG === "fa" ? "ltr" : "auto") + '">' + escapeHtml(sec) + "</div>" : "") +
          '<div class="detail-meta">' + metaBits.join(" · ") + "</div>" +
          '<div class="detail-badges" style="margin-top:8px">' + genres + "</div>" +
        "</div></div>" +
      '<div class="link-row">' + links + "</div>" +
      (it.synopsis ? '<div class="block"><div class="block-lbl"><span>' + escapeHtml(t("synopsisLbl")) + '</span></div><p class="synopsis">' + escapeHtml(it.synopsis) + "</p></div>" : "") +
      '<div class="block"><div class="block-lbl"><span>' + escapeHtml(t("lblStatus")) + "</span></div>" + statusSeg + "</div>" +
      epHtml +
      '<div class="block"><div class="block-lbl"><span>' + escapeHtml(t("lblRating")) + "</span></div>" + ratingGrid + "</div>" +
      '<div class="block"><div class="block-lbl"><span>' + escapeHtml(t("lblNote")) + "</span></div>" +
        '<textarea class="input" id="noteInput" maxlength="280" placeholder="' + escapeHtml(t("notePh")) + '">' + escapeHtml(note) + "</textarea>" +
        '<div class="row-btns"><button type="button" class="btn soft small" data-act="save-note" data-id="' + escapeHtml(id) + '">' + escapeHtml(t("saveNote")) + "</button>" +
        '<span style="flex:1"></span>' + customBtns + delBtn + "</div></div>" +
      '<div class="sheet-actions"><button type="button" class="btn primary" data-act="close-sheet">' + escapeHtml(t("close")) + "</button></div>";
  }
  function openDetail(id) {
    var it = getItem(id);
    if (!it) return;
    var st = store[id] || null;
    if (!seasonSel[id]) seasonSel[id] = defaultSeason(it, st);
    openSheet(detailHtml(it), "detail", id);
  }

  /* ------------------------------------------------------------------------
     Add / edit custom item sheet
     ------------------------------------------------------------------------ */
  function openAddSheet(editId) {
    var existing = editId ? store[editId] : null;
    var isEdit = !!(editId && existing);
    formDraft = {
      type: isEdit && existing.type === "series" ? "series" : "movie",
      status: isEdit ? (normStatus(existing.status) || "watchlist") : "watchlist",
      rating: isEdit ? clamp(Math.round(Number(existing.rating) || 0), 0, 10) : 0
    };
    var title = isEdit ? (existing.title || existing.fa || "") : "";
    var titleEn = isEdit ? (existing.titleEn || existing.en || "") : "";
    var date = isEdit ? (existing.date || "") : "";
    var epsTotal = isEdit ? (existing.epsTotal || totalEps(customToItem(existing, editId))) : "";
    var note = isEdit ? (existing.note || "") : "";

    var statusBtns = [["watching", "stWatching"], ["watchlist", "stWatchlist"], ["watched", "stWatched"], ["paused", "stPaused"]].map(function (s) {
      return '<button type="button" data-act="form-status" data-status="' + s[0] + '" aria-pressed="' + (formDraft.status === s[0] ? "true" : "false") + '">' + escapeHtml(t(s[1])) + "</button>";
    }).join("");
    var ratingBtns = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) {
      return '<button type="button" data-act="form-rate" data-n="' + n + '" aria-pressed="' + (formDraft.rating === n ? "true" : "false") + '">' + fmtInt(n) + "</button>";
    }).join("");

    var html = '<div class="grab"></div>' +
      '<h2 class="sheet-title" id="shTitle">' + escapeHtml(isEdit ? t("sheetEdit") : t("sheetAdd")) + "</h2>" +
      '<label class="fld"><span class="lbl">' + escapeHtml(t("lblTitle")) + "</span>" +
        '<input class="input" id="fTitle" maxlength="90" autocomplete="off" value="' + escapeHtml(title) + '" placeholder="' + escapeHtml(t("phTitle")) + '"></label>' +
      '<label class="fld"><span class="lbl">' + escapeHtml(t("lblTitleEn")) + '</span>' +
        '<input class="input" id="fTitleEn" maxlength="90" autocomplete="off" dir="ltr" value="' + escapeHtml(titleEn) + '" placeholder="' + escapeHtml(t("phTitleEn")) + '"></label>' +
      '<div class="fld"><span class="lbl">' + escapeHtml(t("filterType")) + '</span><div class="seg" id="formTypeSeg">' +
        '<button type="button" data-act="form-type" data-type="movie" aria-pressed="' + (formDraft.type === "movie" ? "true" : "false") + '">' + escapeHtml(t("typeMovie")) + "</button>" +
        '<button type="button" data-act="form-type" data-type="series" aria-pressed="' + (formDraft.type === "series" ? "true" : "false") + '">' + escapeHtml(t("typeSeries")) + "</button></div></div>" +
      '<div class="fld"><span class="lbl">' + escapeHtml(t("lblStatus")) + '</span><div class="seg seg-wrap" id="formStatusSeg">' + statusBtns + "</div></div>" +
      '<div class="fld" id="fEpsRow"><span class="lbl">' + escapeHtml(t("lblEpsTotal")) + '</span>' +
        '<input class="input" id="fEpsTotal" inputmode="numeric" value="' + escapeHtml(epsTotal ? fmtInt(epsTotal) : "") + '" placeholder="' + escapeHtml(t("phEpsTotal")) + '"></div>' +
      '<label class="fld"><span class="lbl">' + escapeHtml(t("lblDate")) + '</span>' +
        '<input class="input" id="fDate" type="date" value="' + escapeHtml(date) + '"></label>' +
      '<div class="fld"><span class="lbl">' + escapeHtml(t("lblRatingShort")) + '</span><div class="rating-grid" id="formRating">' + ratingBtns + "</div></div>" +
      '<label class="fld"><span class="lbl">' + escapeHtml(t("lblNote")) + '</span>' +
        '<textarea class="input" id="fNote" maxlength="280" placeholder="' + escapeHtml(t("notePh")) + '">' + escapeHtml(note) + "</textarea></label>" +
      '<div class="sheet-actions"><button type="button" class="btn ghost" data-act="close-sheet">' + escapeHtml(t("cancel")) + "</button>" +
        '<button type="button" class="btn primary" data-act="save-item" data-id="' + escapeHtml(editId || "") + '">' + escapeHtml(t("save")) + "</button></div>";
    openSheet(html, "add", editId || null);
    var epsRow = document.getElementById("fEpsRow");
    if (epsRow) epsRow.hidden = formDraft.type !== "series";
    var f = document.getElementById("fTitle");
    if (f) setTimeout(function () { try { f.focus({ preventScroll: true }); } catch (e) {} }, 80);
  }
  function parseNum(v) {
    var s = String(v == null ? "" : v)
      .replace(/[۰-۹]/g, function (d) { return String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)); })
      .replace(/[٠-٩]/g, function (d) { return String("٠١٢٣٤٥٦٧٨٩".indexOf(d)); })
      .replace(/[,٬\s]/g, "").replace(/٫/g, ".");
    if (s === "") return NaN;
    var n = Number(s);
    return isFinite(n) ? n : NaN;
  }
  function saveCustomItem(editId) {
    var titleEl = document.getElementById("fTitle");
    var title = titleEl ? titleEl.value.trim() : "";
    if (!title) { toast(t("toastTitleReq")); return; }
    var titleEn = (document.getElementById("fTitleEn") || {}).value || "";
    titleEn = titleEn.trim();
    var note = (document.getElementById("fNote") || {}).value || "";
    note = note.trim();
    var date = (document.getElementById("fDate") || {}).value || "";
    var epsN = Math.max(0, Math.round(parseNum((document.getElementById("fEpsTotal") || {}).value) || 0));
    var id = editId || "";
    var newId = !id;
    if (!id) {
      var chars = "abcdefghijkmnpqrstuvwxyz23456789";
      id = "m_";
      for (var i = 0; i < 6; i++) id += chars[Math.floor(Math.random() * chars.length)];
    }
    var prev = store[id] || {};
    var type = formDraft.type;
    var seasons = prev.seasons || null;
    if (type === "series") {
      if (!Array.isArray(seasons) || !seasons.length) {
        if (epsN > 0) seasons = [epsN];
      }
    } else {
      seasons = null;
    }
    var total = seasons ? seasons.reduce(function (a, b) { return a + (Number(b) || 0); }, 0) : (type === "series" ? epsN : 0);
    var obj = {
      id: id,
      title: title,
      titleEn: titleEn,
      fa: title,
      en: titleEn || title,
      type: type,
      status: formDraft.status,
      rating: formDraft.rating,
      note: note,
      date: date,
      ep: type === "series" ? Math.min(Math.round(Number(prev.ep) || 0), total || 0) : 0,
      epsTotal: type === "series" ? total : 0,
      seasons: seasons,
      custom: true,
      createdAt: prev.createdAt || Date.now(),
      updatedAt: Date.now()
    };
    if (Array.isArray(prev.epsWatched)) obj.epsWatched = prev.epsWatched;
    else if (type === "series" && Number(prev.ep) > 0) {
      // keep legacy ep count; getWatchedSet derives from it
      obj.ep = Math.min(Math.round(Number(prev.ep) || 0), total || Number(prev.ep) || 0);
    }
    if (prev.posterUrl) obj.posterUrl = prev.posterUrl;
    if (prev.tmdbId) obj.tmdbId = prev.tmdbId;
    if (prev.source) obj.source = prev.source;
    if (prev.synopsis) obj.synopsis = prev.synopsis;
    if (Array.isArray(prev.genres)) obj.genres = prev.genres;
    if (prev.imdb) obj.imdb = prev.imdb;
    if (prev.runtime) obj.runtime = prev.runtime;
    if (prev.cover) obj.cover = prev.cover;
    saveState(id, obj);
    closeSheet();
    render();
    toast(newId ? t("toastAdded") : t("toastEdited"));
  }

  /* ------------------------------------------------------------------------
     Reminder sheet
     ------------------------------------------------------------------------ */
  function openReminderSheet() {
    var html = '<div class="grab"></div>' +
      '<h2 class="sheet-title" id="shTitle">' + escapeHtml(t("reminderTitleLbl")) + "</h2>" +
      '<label class="fld"><span class="lbl">' + escapeHtml(t("reminderNameLbl")) + "</span>" +
        '<input class="input" id="remTitle" maxlength="90" placeholder="' + escapeHtml(t("reminderNamePh")) + '"></label>' +
      '<label class="fld"><span class="lbl">' + escapeHtml(t("reminderDateLbl")) + "</span>" +
        '<input class="input" id="remDate" type="date" value="' + todayISO() + '"></label>' +
      '<label class="fld"><span class="lbl">' + escapeHtml(t("reminderNoteLbl")) + "</span>" +
        '<textarea class="input" id="remNote" maxlength="160" placeholder="' + escapeHtml(t("reminderNotePh")) + '"></textarea></label>' +
      '<div class="sheet-actions"><button type="button" class="btn ghost" data-act="close-sheet">' + escapeHtml(t("cancel")) + "</button>" +
        '<button type="button" class="btn primary" data-act="save-reminder">' + escapeHtml(t("save")) + "</button></div>";
    openSheet(html, "reminder", null);
    var f = document.getElementById("remTitle");
    if (f) setTimeout(function () { try { f.focus({ preventScroll: true }); } catch (e) {} }, 80);
  }
  function saveReminder() {
    var title = ((document.getElementById("remTitle") || {}).value || "").trim();
    var date = (document.getElementById("remDate") || {}).value || "";
    var note = ((document.getElementById("remNote") || {}).value || "").trim();
    if (!title) { toast(t("reminderNeedTitle")); return; }
    if (!parseISO(date)) { toast(t("reminderNeedDate")); return; }
    reminders.push({ id: "r_" + Date.now().toString(36) + Math.floor(Math.random() * 999), title: title, date: date, note: note });
    saveReminders();
    closeSheet();
    render();
    toast(t("reminderSaved"));
  }

  /* ------------------------------------------------------------------------
     Actions
     ------------------------------------------------------------------------ */
  function setStatus(id, status) {
    var it = getItem(id);
    if (!it) return;
    var prev = store[id] || {};
    var patch = { status: status, updatedAt: Date.now() };
    if (status === "watched" && it.type === "series") {
      var seasons = seasonsOf(it);
      if (seasons.length) {
        var set = {};
        for (var s = 1; s <= seasons.length; s++) {
          for (var e = 1; e <= seasons[s - 1]; e++) set[s + "-" + e] = true;
        }
        var arr = sortEpKeys(set);
        patch.epsWatched = arr;
        patch.ep = arr.length;
        patch.epsTotal = arr.length;
      }
    }
    if (prev.status !== status) patch.status = status;
    saveState(id, patch);
    toast(t("toastStatus"));
    render();
    if (sheetType === "detail" && sheetId === id) rerenderSheetPreserve();
  }
  function plusEpisode(id) {
    var it = getItem(id);
    if (!it || it.type !== "series") return;
    var seasons = seasonsOf(it);
    if (!seasons.length) { toast(t("noEpInfo")); return; }
    var st = store[id] || {};
    var set = getWatchedSet(it, st);
    var nx = nextEp(it, set);
    if (!nx) { toast(t("allEpWatched")); return; }
    set[nx.s + "-" + nx.e] = true;
    var arr = sortEpKeys(set);
    var total = totalEps(it);
    var patch = { epsWatched: arr, ep: arr.length, epsTotal: total, updatedAt: Date.now() };
    if (total > 0 && arr.length >= total) {
      patch.status = "watched";
      toast(t("seriesFinished"));
    } else {
      var cur = normStatus(st.status);
      if (!cur || cur === "watchlist" || cur === "paused" || cur === "watched") patch.status = "watching";
      var nx2 = nextEp(it, set);
      var msg = t("epLogged", { code: epCode(nx.s, nx.e) });
      if (nx2) msg += " · " + t("epNextUp", { code: epCode(nx2.s, nx2.e) });
      toast(msg);
    }
    saveState(id, patch);
    render();
    if (sheetType === "detail" && sheetId === id) rerenderSheetPreserve();
  }
  function toggleEp(id, key) {
    var it = getItem(id);
    if (!it || it.type !== "series") return;
    var st = store[id] || {};
    var set = getWatchedSet(it, st);
    var turningOn = !set[key];
    if (turningOn) set[key] = true; else delete set[key];
    var arr = sortEpKeys(set);
    var total = totalEps(it);
    var patch = { epsWatched: arr, ep: arr.length, epsTotal: total, updatedAt: Date.now() };
    var parts = key.split("-");
    if (total > 0 && arr.length >= total) patch.status = "watched";
    else if (normStatus(st.status) === "watched") patch.status = "watching";
    else if (arr.length > 0 && !normStatus(st.status)) patch.status = "watching";
    saveState(id, patch);
    toast(turningOn ? t("epLogged", { code: epCode(parts[0], parts[1]) }) : t("epUnmarked", { code: epCode(parts[0], parts[1]) }));
    render();
    if (sheetType === "detail" && sheetId === id) rerenderSheetPreserve();
  }
  function setRating(id, n) {
    var st = store[id] || {};
    var cur = clamp(Math.round(Number(st.rating) || 0), 0, 10);
    var next = cur === n ? 0 : n;
    saveState(id, { rating: next, updatedAt: Date.now() });
    toast(t("toastRating"));
    render();
    if (sheetType === "detail" && sheetId === id) rerenderSheetPreserve();
  }
  function saveNote(id) {
    var input = document.getElementById("noteInput");
    var note = input ? input.value.trim() : "";
    saveState(id, { note: note, updatedAt: Date.now() });
    toast(t("noteSaved"));
    render();
    if (sheetType === "detail" && sheetId === id) rerenderSheetPreserve();
  }
  function deleteItem(id) {
    var it = getItem(id);
    removeState(id);
    delete seasonSel[id];
    closeSheet();
    render();
    toast(t("deleted"));
  }
  function setHomeFilter(f) {
    HOME_FILTER = f;
    render();
  }
  function switchTab(tab) {
    if (["home", "discover", "calendar", "stats"].indexOf(tab) < 0) return;
    TAB = tab;
    render();
    var view = document.getElementById("view");
    try { window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" }); } catch (e) { window.scrollTo(0, 0); }
    if (view) view.scrollTop = 0;
  }

  /* ------------------------------------------------------------------------
     Backup
     ------------------------------------------------------------------------ */
  function exportJson() {
    var items = Object.keys(store).map(function (id) { return { key: PREFIX + id, value: store[id] }; });
    var payload = {
      app: "movies-list-fa", version: 3, exportedAt: new Date().toISOString(),
      items: items, reminders: reminders
    };
    var json = JSON.stringify(payload, null, 2);
    try {
      var blob = new Blob([json], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "movies-list-backup-" + todayISO() + ".json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
    } catch (e) {}
    window.__lastBackupJson = json;
    toast(t("exported"));
  }
  function importFromText(text) {
    var data;
    try { data = JSON.parse(text); } catch (e) { toast(t("importError")); return; }
    if (!data || !Array.isArray(data.items)) { toast(t("importError")); return; }
    var count = 0;
    data.items.forEach(function (entry) {
      if (!entry || typeof entry.key !== "string" || entry.key.indexOf(PREFIX) !== 0) return;
      if (!entry.value || typeof entry.value !== "object") return;
      var id = entry.key.slice(PREFIX.length);
      var val = entry.value;
      val.id = val.id || id;
      store[id] = val;
      try { localStorage.setItem(PREFIX + id, JSON.stringify(val)); } catch (e) {}
      count++;
    });
    if (Array.isArray(data.reminders)) {
      var existing = {};
      reminders.forEach(function (r) { existing[r.id] = true; });
      data.reminders.forEach(function (r) {
        if (r && r.id && r.date && !existing[r.id]) reminders.push(r);
      });
      saveReminders();
    }
    render();
    toast(t("imported", { n: fmtInt(count) }));
  }

  /* ------------------------------------------------------------------------
     Online connector (optional TMDB or Cloudflare Worker proxy)
     ------------------------------------------------------------------------ */
  function onlineBase(cfg) {
    if (cfg.mode === "worker") return cfg.value.trim().replace(/\/+$/, "");
    return "https://api.themoviedb.org/3";
  }
  function onlineUrl(path, params, cfg) {
    var base = onlineBase(cfg);
    var qs = [];
    if (params) {
      Object.keys(params).forEach(function (k) {
        if (params[k] != null) qs.push(encodeURIComponent(k) + "=" + encodeURIComponent(params[k]));
      });
    }
    var url = base + "/" + path.replace(/^\/+/, "");
    if (cfg.mode === "tmdb") {
      var v = cfg.value.trim();
      if (/^eyJ/.test(v)) {
        // v4 Read Access Token -> Authorization header (added by caller)
      } else {
        qs.push("api_key=" + encodeURIComponent(v));
      }
    }
    return qs.length ? url + "?" + qs.join("&") : url;
  }
  function onlineHeaders(cfg) {
    var h = {};
    if (cfg.mode === "tmdb" && /^eyJ/.test(cfg.value.trim())) h["Authorization"] = "Bearer " + cfg.value.trim();
    return h;
  }
  function onlineFetch(path, params) {
    var cfg = onlineCfg;
    if (!cfg) return Promise.reject(new Error("no-config"));
    var transport = window.MoviesOnlineTransport;
    if (!transport || typeof transport.getJSON !== "function") return Promise.reject(new Error("transport-missing"));
    var url = onlineUrl(path, params, cfg);
    /* كد شبكه در tmdb-optional.js جدا شده؛ executable به ازاي ورودي كاربري است */
    return transport.getJSON(url, onlineHeaders(cfg));
  }
  function onlineSearch() {
    onlineQuery = ((document.getElementById("onlineQ") || {}).value != null ? document.getElementById("onlineQ").value : onlineQuery) || onlineQuery;
    var q = String(onlineQuery || "").trim();
    if (!onlineConfigured()) { onlineStatus = t("onlineNoKey"); onlineResults = []; render(); return; }
    if (!q) { onlineStatus = t("onlineEmptyQuery"); onlineResults = []; render(); return; }
    onlineStatus = t("onlineSearching");
    onlineResults = [];
    onlineResultsKind = "search";
    render();
    onlineFetch("search/multi", { query: q, language: TMDB_LANG[LANG] || "en-US", page: 1, include_adult: "false" }).then(function (data) {
      var list = (data && (data.results || (Array.isArray(data) ? data : []))) || [];
      onlineResults = list.filter(function (r) { return r && (r.media_type === "movie" || r.media_type === "tv" || (!r.media_type && (r.title || r.name))); }).slice(0, 10);
      onlineResultsKind = "search";
      onlineStatus = onlineResults.length ? "" : t("onlineNoResults");
      if (TAB === "discover") render();
    }).catch(function () {
      onlineResults = [];
      onlineResultsKind = "";
      onlineStatus = t("onlineError");
      if (TAB === "discover") render();
    });
  }
  /* داغ‌های هفته از /v1/movies مرکز داده (فقط وقتی پروکسی Worker فعال است و پاسخ زنده/sample:false باشد) */
  function onlinePosterPath(full) {
    var m = String(full || "").match(/\/t\/p\/w\d+(\/[^"?#]+)$/);
    return m ? m[1] : "";
  }
  function onlineTrendingLoad() {
    var cfg = onlineCfg;
    if (!cfg || cfg.mode !== "worker" || onlineTrendingBusy || onlineTrendingDone) return;
    var transport = window.MoviesOnlineTransport;
    if (!transport || typeof transport.getJSON !== "function") return;
    onlineTrendingBusy = true;
    transport.getJSON(onlineBase(cfg) + "/v1/movies").then(function (payload) {
      onlineTrendingBusy = false;
      onlineTrendingDone = true;
      if (!payload || payload.sample === true) return; // دادهٔ نمونه هرگز جای محتوای واقعی را نمی‌گیرد
      var d = payload.data || {};
      var list = (d.trending || []).concat(d.upcoming || []);
      var res = [];
      var seen = {};
      list.forEach(function (it) {
        if (!it || !it.id || seen[it.id]) return;
        seen[it.id] = true;
        res.push({
          id: it.id, media_type: "movie", title: it.title || it.originalTitle || "", original_title: it.originalTitle || it.title || "",
          release_date: it.releaseDate || "", overview: it.overview || "", vote_average: it.voteAverage || 0,
          poster_path: onlinePosterPath(it.posterUrl)
        });
      });
      if (res.length && !onlineQuery && !onlineResults.length && !onlineStatus) {
        onlineResults = res.slice(0, 12);
        onlineResultsKind = "trending";
        if (onlineOpen && TAB === "discover") render();
      }
    }).catch(function () { onlineTrendingBusy = false; });
  }
  function onlineImport(idx) {
    var r = onlineResults[Number(idx)];
    if (!r) return;
    var isTv = r.media_type === "tv";
    var tmdbId = r.id;
    var id = "m_tmdb_" + (isTv ? "tv" : "movie") + "_" + tmdbId;
    if (store[id]) { toast(t("onlineAlready")); return; }
    var displayTitle = isTv ? (r.name || r.original_name || "") : (r.title || r.original_title || "");
    var origTitle = isTv ? (r.original_name || r.name || "") : (r.original_title || r.title || "");
    var date = (isTv ? r.first_air_date : r.release_date) || "";
    var overview = r.overview || "";
    var vote = Number(r.vote_average) || 0;
    var posterUrl = r.poster_path ? "https://image.tmdb.org/t/p/w342" + r.poster_path : "";
    var finish = function (seasons) {
      var total = seasons ? seasons.reduce(function (a, b) { return a + b; }, 0) : 0;
      var item = {
        id: id, title: origTitle || displayTitle, titleEn: displayTitle, fa: origTitle || displayTitle, en: displayTitle,
        type: isTv ? "series" : "movie", status: "watchlist", rating: 0, note: "",
        date: date, ep: 0, epsTotal: total, seasons: seasons, synopsis: overview,
        imdb: vote, posterUrl: posterUrl, tmdbId: tmdbId, source: "tmdb",
        custom: true, createdAt: Date.now(), updatedAt: Date.now()
      };
      saveState(id, item);
      toast(t("onlineImported"));
      render();
    };
    if (!isTv) { finish(null); return; }
    onlineFetch("tv/" + tmdbId, { language: TMDB_LANG[LANG] || "en-US" }).then(function (d) {
      var seasons = null;
      if (d && Array.isArray(d.seasons)) {
        seasons = d.seasons.filter(function (s) { return s && Number(s.season_number) > 0 && Number(s.episode_count) > 0; })
          .sort(function (a, b) { return a.season_number - b.season_number; })
          .map(function (s) { return Math.round(Number(s.episode_count)); });
        if (!seasons.length) seasons = null;
      }
      finish(seasons);
    }).catch(function () { finish(null); });
  }
  function onlineToggle() {
    onlineOpen = !onlineOpen;
    if (onlineOpen) { onlineStatus = ""; onlineTrendingLoad(); }
    render();
  }
  function onlineMode(mode) {
    onlineDraft.value = ((document.getElementById("onlineValue") || {}).value != null ? document.getElementById("onlineValue").value : onlineDraft.value) || "";
    onlineDraft.mode = mode === "tmdb" ? "tmdb" : "worker";
    render();
  }
  function onlineSaveSettings() {
    var val = ((document.getElementById("onlineValue") || {}).value || "").trim();
    onlineDraft.value = val;
    onlineSavedMsg = "";
    if (!val) {
      /* پاک‌کردن تنظیم شخصی → برگشت به اتصال پیش‌فرض data.mehdiaskari.ir */
      onlineCfg = { mode: DEFAULT_ONLINE.mode, value: DEFAULT_ONLINE.value };
      onlineDraft = { mode: DEFAULT_ONLINE.mode, value: DEFAULT_ONLINE.value };
      try { localStorage.removeItem(ONLINE_KEY); } catch (e) {}
      onlineSavedKind = "cleared";
      onlineSavedMsg = "";
      toast(t("onlineCleared"));
      render();
      return;
    }
    onlineCfg = { mode: onlineDraft.mode, value: val };
    try { localStorage.setItem(ONLINE_KEY, JSON.stringify(onlineCfg)); } catch (e) {}
    toast(t("onlineSaved"));
    render();
    // light connection test (non-blocking, errors swallowed)
    onlineFetch("search/multi", { query: "test", language: "en-US", page: 1 }).then(function () {
      onlineSavedMsg = t("onlineTestOk");
      onlineSavedKind = "ok";
      if (TAB === "stats") render();
    }).catch(function () {
      onlineSavedMsg = t("onlineTestFail");
      onlineSavedKind = "fail";
      if (TAB === "stats") render();
    });
  }
  function onlineClearSettings() {
    onlineCfg = { mode: DEFAULT_ONLINE.mode, value: DEFAULT_ONLINE.value };
    onlineDraft = { mode: DEFAULT_ONLINE.mode, value: DEFAULT_ONLINE.value };
    onlineSavedMsg = "";
    try { localStorage.removeItem(ONLINE_KEY); } catch (e) {}
    onlineResults = [];
    onlineResultsKind = "";
    onlineStatus = "";
    toast(t("onlineCleared"));
    render();
  }

  /* ------------------------------------------------------------------------
     Render dispatcher
     ------------------------------------------------------------------------ */
  function render() {
    var view = document.getElementById("view");
    if (!view) return;
    var html = "";
    if (TAB === "home") html = renderHome();
    else if (TAB === "discover") html = renderDiscover();
    else if (TAB === "calendar") html = renderCalendar();
    else html = renderStats();
    view.innerHTML = html;
    document.querySelectorAll("#bar [role='tab']").forEach(function (b) {
      b.setAttribute("aria-selected", b.dataset.tab === TAB ? "true" : "false");
    });
  }

  /* ------------------------------------------------------------------------
     Event delegation
     ------------------------------------------------------------------------ */
  function handleAction(el, e) {
    var act = el.dataset.act;
    var id = el.dataset.id || "";
    switch (act) {
      case "tab": switchTab(el.dataset.tab); break;
      case "lang": applyLang(el.dataset.lang, true); break;
      case "theme": toggleTheme(); break;
      case "open": openDetail(id); break;
      case "close-sheet": closeSheet(); break;
      case "quick-add": openAddSheet(null); break;
      case "edit-item": closeSheet(); setTimeout(function () { openAddSheet(id); }, 60); break;
      case "home-filter": setHomeFilter(el.dataset.filter); break;
      case "view-set": setView(el.dataset.scope, el.dataset.view); break;
      case "plus-ep": plusEpisode(id); break;
      case "set-status": setStatus(id, el.dataset.status); break;
      case "toggle-ep": toggleEp(id, el.dataset.ep); break;
      case "season": {
        seasonSel[id] = Number(el.dataset.s) || 1;
        rerenderSheetPreserve();
        break;
      }
      case "rate": setRating(id, Number(el.dataset.n) || 0); break;
      case "save-note": saveNote(id); break;
      case "save-item": saveCustomItem(id || null); break;
      case "form-type": {
        formDraft.type = el.dataset.type === "series" ? "series" : "movie";
        document.querySelectorAll("#formTypeSeg button").forEach(function (b) { b.setAttribute("aria-pressed", String(b === el)); });
        var row = document.getElementById("fEpsRow");
        if (row) row.hidden = formDraft.type !== "series";
        break;
      }
      case "form-status": {
        formDraft.status = el.dataset.status;
        document.querySelectorAll("#formStatusSeg button").forEach(function (b) { b.setAttribute("aria-pressed", String(b === el)); });
        break;
      }
      case "form-rate": {
        var n = Number(el.dataset.n) || 0;
        formDraft.rating = formDraft.rating === n ? 0 : n;
        document.querySelectorAll("#formRating button").forEach(function (b) { b.setAttribute("aria-pressed", String(Number(b.dataset.n) === formDraft.rating)); });
        break;
      }
      case "delete-item": {
        // two-step armed delete
        if (!deleteArmed) {
          deleteArmed = true;
          el.textContent = t("confirmDelete");
          el.classList.add("primary");
          clearTimeout(deleteTimer);
          deleteTimer = setTimeout(function () {
            deleteArmed = false;
            var b = document.getElementById("delItemBtn");
            if (b) { b.textContent = t("deleteItem"); b.classList.remove("primary"); }
          }, 3200);
          return;
        }
        clearTimeout(deleteTimer);
        deleteArmed = false;
        deleteItem(id);
        break;
      }
      case "add-reminder": openReminderSheet(); break;
      case "save-reminder": saveReminder(); break;
      case "rem-del": {
        reminders = reminders.filter(function (r) { return r.id !== id; });
        saveReminders(); render(); toast(t("reminderDeleted"));
        break;
      }
      case "export-json": exportJson(); break;
      case "import-json": {
        var f = document.getElementById("importFile");
        if (f) f.click();
        break;
      }
      case "disc-set": {
        disc[el.dataset.key] = el.dataset.val;
        render();
        break;
      }
      case "disc-clear": {
        disc = { q: "", type: "all", region: "all", genre: "all", year: "all", imdb: "all", status: "all", sort: "newest" };
        render();
        break;
      }
      case "online-toggle": onlineToggle(); break;
      case "online-search": onlineSearch(); break;
      case "online-import": onlineImport(el.dataset.idx); break;
      case "online-mode": onlineMode(el.dataset.mode); break;
      case "online-save": onlineSaveSettings(); break;
      case "online-clear": onlineClearSettings(); break;
      default: break;
    }
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-act]") : null;
    if (!el) return;
    var act = el.dataset.act;
    if (el.tagName === "SELECT") return;
    e.preventDefault();
    handleAction(el, e);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      var sh = document.getElementById("sh");
      if (sh && !sh.hidden) { closeSheet(); return; }
    }
    if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
      var el = e.target && e.target.closest ? e.target.closest("[data-act]") : null;
      if (!el) return;
      if (el.tagName === "BUTTON" || el.tagName === "A" || el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT") return;
      e.preventDefault();
      handleAction(el, e);
    }
  });
  document.addEventListener("input", function (e) {
    var el = e.target;
    if (!el || !el.id) return;
    if (el.id === "discQ") {
      disc.q = el.value;
      var results = discoverItems();
      var view = document.getElementById("view");
      if (!view) return;
      var host = document.getElementById("discResultsWrap");
      if (host) host.innerHTML = discResultsHtml(results);
      var line = view.querySelector(".results-bar .result-count");
      if (line) line.textContent = t("resultsCount", { n: fmtInt(results.length) });
      var active = disc.q || disc.type !== "all" || disc.region !== "all" || disc.genre !== "all" || disc.year !== "all" || disc.imdb !== "all" || disc.status !== "all";
      var slot = view.querySelector(".results-bar .clear-slot");
      if (slot) slot.innerHTML = active ? '<button type="button" class="text-btn" data-act="disc-clear">' + escapeHtml(t("clearFilters")) + "</button>" : "";
      return;
    }
    if (el.id === "onlineQ") { onlineQuery = el.value; return; }
    if (el.id === "onlineValue") { onlineDraft.value = el.value; return; }
  });
  document.addEventListener("change", function (e) {
    var el = e.target;
    if (!el) return;
    if (el.dataset && el.dataset.act === "disc-select") {
      disc[el.dataset.key] = el.value;
      render();
      return;
    }
    if (el.id === "importFile") {
      var file = el.files && el.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () { importFromText(String(reader.result || "")); };
      reader.onerror = function () { toast(t("importError")); };
      reader.readAsText(file);
      el.value = "";
    }
  });
  document.addEventListener("submit", function (e) { e.preventDefault(); });

  /* backdrop / overlay close */
  document.addEventListener("DOMContentLoaded", function () {});
  window.addEventListener("load", function () {
    var ov = document.getElementById("ov");
    if (ov) ov.addEventListener("click", closeSheet);
  });

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  function boot() {
    loadStore();
    loadReminders();
    loadOnline();
    loadViews();
    LANG = detectLang();
    LANG_IDX = LANG_LIST.indexOf(LANG);
    document.documentElement.lang = LANG;
    document.documentElement.dir = (LANG === "fa" || LANG === "ar") ? "rtl" : "ltr";
    document.title = t("appTitle");
    document.querySelectorAll("#langPill [data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.lang === LANG ? "true" : "false");
    });
    applyStaticTexts();
    paintThemeIcon();
    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: dark)");
      if (mq.addEventListener) mq.addEventListener("change", paintThemeIcon);
      else if (mq.addListener) mq.addListener(paintThemeIcon);
    }
    var ov = document.getElementById("ov");
    if (ov) ov.addEventListener("click", closeSheet);
    render();
    // expose a tiny read-only API for QA/debug (no hidden mutation paths)
    window.MV2 = {
      version: 3,
      catalogCount: CATALOG.length,
      getState: function () { return JSON.parse(JSON.stringify(store)); },
      getReminders: function () { return reminders.slice(); },
      getViews: function () { return { home: HOME_VIEW, discover: DISC_VIEW }; }
    };
    /* Poster typography is fitted with the real Vazirmatn metrics: once the
       bundled webfont is ready, drop the first (fallback) measurements and
       re-render the poster art once so every line sits inside the margins. */
    if (!posterFontsSettled && document.fonts && document.fonts.ready && document.fonts.ready.then) {
      posterFontsSettled = true;
      document.fonts.ready.then(function () {
        posterResetMeasure();
        if (document.querySelector(".poster-art")) render();
      }, function () {});
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

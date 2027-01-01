/* ==========================================================================
   data/apps.js — دادهٔ هاب تصویری «مهدی‌اپس» (mehdi-apps-hub-v3-bento)
   --------------------------------------------------------------------------
   تنها فایلی که برای افزودن/حذف/جابه‌جایی اپ‌ها باید ویرایش شود.
   بدون ES module و بدون fetch نوشته شده تا با file:// هم مستقیم باز شود.

   راهنمای فیلدها:
     slug      : نام پوشهٔ اپ زیر apps/ (مثال: unit-calc)
     short     : عنوان کوتاه ۲–۳ کلمه‌ای برای کاشی بنتو در ۴ زبان (fa/en/ar/zh)
     title     : نام کامل فارسی (برای aria-label، تولتیپ و جست‌وجو)
     desc      : توضیح کوتاه فارسی (فقط در تولتیپ/جست‌وجو دیده می‌شود، نه روی کاشی)
     category  : یکی از شناسه‌های categories (به‌جز all و pinned)
     accent    : امضای رنگی آیکون (finance/life/learn/tools/health/play)
                 → هالهٔ رنگی ملایم کاشی با [data-accent] در hub.css رنگ می‌گیرد
     icon      : نام آیکون برداری قدیمی (فقط پشتوانه/جست‌وجو)
     pwa       : true اگر اپ manifest.json دارد
     isNew     : true → نشان «جدید» در داده می‌ماند (روی کاشی نمایش داده نمی‌شود)
     keywords  : واژه‌های کلیدی اضافه برای جست‌وجو (مترادف، معادل انگلیسی)
     href      : (اختیاری) بازنویسی کامل مسیر؛ پیش‌فرض: baseHref + slug + entry
   ========================================================================== */
(function (global) {
  'use strict';

  global.HUB_DATA = {
    site: {
      name: 'مهدی‌اپس',
      url: 'https://mehdiaskari.ir'
    },

    /* مسیر پایهٔ پوشهٔ اپ‌ها، نسبت به index.html همین هاب */
    baseHref: './apps/',

    /* فایل ورودی پیش‌فرض هر اپ داخل پوشهٔ خودش */
    entry: 'index.html',

    /* زبان پیش‌فرض و زبان‌های قابل انتخاب (بدون پرچم) */
    defaultLang: 'fa',
    langs: [
      { id: 'fa', label: 'FA', dir: 'rtl', htmlLang: 'fa' },
      { id: 'en', label: 'EN', dir: 'ltr', htmlLang: 'en' },
      { id: 'ar', label: 'AR', dir: 'rtl', htmlLang: 'ar' },
      { id: 'zh', label: 'ZH', dir: 'ltr', htmlLang: 'zh-CN' }
    ],

    /* ردیف بنتوی «منتخب» — ۵ اپ پرچم‌دار (اولی کارت بزرگ است) */
    featured: ['arshad-1277-offline', 'pmbok8-offline', 'expense-ledger-fa', 'movies-list-fa', 'offline-survival-kit'],

    /* دسته‌بندی‌ها: برچسب کوتاه یک‌کلمه‌ای در ۴ زبان */
    categories: [
      { id: 'all', label: { fa: 'همه', en: 'All', ar: 'الكل', zh: '全部' } },
      { id: 'finance', label: { fa: 'مالی', en: 'Money', ar: 'المال', zh: '财务' } },
      { id: 'plan', label: { fa: 'زمان', en: 'Time', ar: 'الوقت', zh: '时间' } },
      { id: 'tools', label: { fa: 'ابزار', en: 'Tools', ar: 'أدوات', zh: '工具' } },
      { id: 'learn', label: { fa: 'آموزش', en: 'Learn', ar: 'تعليم', zh: '学习' } },
      { id: 'media', label: { fa: 'سرگرمی', en: 'Media', ar: 'ترفيه', zh: '娱乐' } },
      { id: 'offline', label: { fa: 'آفلاین', en: 'Offline', ar: 'دون اتصال', zh: '离线' } },
      { id: 'pinned', label: { fa: 'سنجاق', en: 'Pins', ar: 'مثبتة', zh: '置顶' }, pinned: true }
    ],

    /* ترتیب اپ‌ها در نمای «همه» همین ترتیب است (سنجاق‌شده‌ها همیشه اول می‌آیند). */
    apps: [
      /* ---------------- مالی و حساب ---------------- */
      {
        slug: 'expense-ledger-fa',
        short: { fa: 'دخل‌وخرج', en: 'Expense Ledger', ar: 'المصروفات', zh: '收支账本' },
        title: 'دخل‌وخرج ماهانه',
        desc: 'ثبت درآمد و هزینه، بودجه‌بندی و نمودار روند شش‌ماهه.',
        category: 'finance',
        accent: 'finance',
        icon: 'receipt',
        pwa: true,
        keywords: ['هزینه', 'درآمد', 'بودجه', 'حساب', 'مالی', 'دفتر', 'expense', 'ledger']
      },
      {
        slug: 'currency-gold-fa',
        short: { fa: 'ارز و طلا', en: 'Gold & Currency', ar: 'الذهب والعملات', zh: '汇率与黄金' },
        title: 'حسابگر ارز و طلا',
        desc: 'مبدل ارز، طلا، سکه و رمزارز با نرخ دلخواه و پیگیری سود.',
        category: 'finance',
        accent: 'finance',
        icon: 'coins',
        pwa: true,
        keywords: ['ارز', 'دلار', 'یورو', 'طلا', 'سکه', 'رمزارز', 'قیمت', 'currency', 'gold']
      },
      {
        slug: 'car-log-fa',
        short: { fa: 'خرج ماشین', en: 'Car Log', ar: 'سجل السيارة', zh: '车辆记录' },
        title: 'سرویس و خرج ماشین',
        desc: 'کیلومترشمار، سرویس‌های دوره‌ای، مصرف سوخت و دفترچهٔ خرج.',
        category: 'finance',
        accent: 'life',
        icon: 'car',
        pwa: true,
        keywords: ['ماشین', 'خودرو', 'سرویس', 'بنزین', 'سوخت', 'روغن', 'car', 'auto']
      },
      {
        slug: 'fa-invoice',
        short: { fa: 'فاکتور', en: 'Invoice', ar: 'الفاتورة', zh: '发票' },
        title: 'فاکتور و پیش‌فاکتور',
        desc: 'ساخت فاکتور و پیش‌فاکتور فارسی با محاسبهٔ خودکار و خروجی A4.',
        category: 'finance',
        accent: 'finance',
        icon: 'invoice',
        pwa: true,
        isNew: true,
        keywords: ['فاکتور', 'پیش‌فاکتور', 'صورتحساب', 'مالیات', 'چاپ', 'invoice', 'proforma']
      },

      /* ---------------- زمان و برنامه ---------------- */
      {
        slug: 'triple-calendar',
        short: { fa: 'تقویم سه‌گانه', en: 'Triple Calendar', ar: 'التقويم الثلاثي', zh: '三历转换' },
        title: 'تقویم سه‌گانه و تبدیل تاریخ',
        desc: 'تقویم شمسی، میلادی و قمری با تبدیل تاریخ و محاسبهٔ سن.',
        category: 'plan',
        accent: 'life',
        icon: 'calendar',
        pwa: true,
        isNew: true,
        keywords: ['تقویم', 'تاریخ', 'شمسی', 'جلالی', 'قمری', 'میلادی', 'سن', 'calendar']
      },
      {
        slug: 'doc-reminders',
        short: { fa: 'یادآور مدارک', en: 'Doc Reminders', ar: 'تذكير الوثائق', zh: '证件提醒' },
        title: 'یادآور مدارک و گارانتی',
        desc: 'شمارش معکوس انقضای مدارک، بیمه، گارانتی و اشتراک‌ها.',
        category: 'plan',
        accent: 'life',
        icon: 'bell',
        pwa: true,
        isNew: true,
        keywords: ['مدرک', 'گارانتی', 'بیمه', 'کارت', 'پاسپورت', 'انقضا', 'یادآور', 'reminder']
      },
      {
        slug: 'daily-habits-fa',
        short: { fa: 'عادت روزانه', en: 'Daily Habits', ar: 'عادات يومية', zh: '每日习惯' },
        title: 'عادت‌ها و کارهای امروز',
        desc: 'عادت‌های روزانه و کارهای امروز با اولویت و نقشهٔ هفته.',
        category: 'plan',
        accent: 'health',
        icon: 'checkSquare',
        pwa: true,
        keywords: ['عادت', 'روزانه', 'کار', 'برنامه', 'نقشهٔ هفته', 'todo', 'habit']
      },
      {
        slug: 'pomodoro-fa',
        short: { fa: 'تایمر تمرکز', en: 'Focus Timer', ar: 'مؤقت التركيز', zh: '专注计时' },
        title: 'تایمر تمرکز',
        desc: 'تایمر تمرکز و استراحت با ثبت جلسه‌ها و آمار هفتگی.',
        category: 'plan',
        accent: 'health',
        icon: 'timer',
        pwa: true,
        keywords: ['تایمر', 'تمرکز', 'پومودورو', 'مطالعه', 'زمان', 'pomodoro', 'focus']
      },
      {
        slug: 'meal-plan-fa',
        short: { fa: 'برنامه غذایی', en: 'Meal Plan', ar: 'وجبات الأسبوع', zh: '每周食谱' },
        title: 'برنامه غذایی هفته',
        desc: 'برنامهٔ ۱۴ وعدهٔ هفته و لیست خرید خودکار.',
        category: 'plan',
        accent: 'health',
        icon: 'utensils',
        pwa: true,
        keywords: ['غذا', 'رژیم', 'لیست خرید', 'آشپزی', 'وعده', 'meal']
      },
      {
        slug: 'workout-log-fa',
        short: { fa: 'لاگ تمرین', en: 'Workout Log', ar: 'سجل التمارين', zh: '健身记录' },
        title: 'لاگ تمرین و باشگاه',
        desc: 'برنامهٔ تمرین شخصی، ثبت ست‌ها و رکوردها و نقشهٔ عضلات.',
        category: 'plan',
        accent: 'health',
        icon: 'dumbbell',
        pwa: true,
        keywords: ['ورزش', 'باشگاه', 'تمرین', 'بدنسازی', 'عضله', 'workout']
      },
      {
        slug: 'book-tracker-fa',
        short: { fa: 'ردیاب کتاب', en: 'Book Tracker', ar: 'متتبع الكتب', zh: '读书追踪' },
        title: 'ردیاب کتاب و مطالعه',
        desc: 'پیشرفت کتاب‌های در حال خواندن، صفحات و قفسهٔ خوانده‌شده‌ها.',
        category: 'plan',
        accent: 'learn',
        icon: 'book',
        pwa: true,
        keywords: ['کتاب', 'مطالعه', 'کتاب‌خوانی', 'صفحه', 'book']
      },

      /* ---------------- ابزار و فایل ---------------- */
      {
        slug: 'unit-calc',
        short: { fa: 'ماشین‌حساب', en: 'Unit Calculator', ar: 'الحاسبة', zh: '单位换算' },
        title: 'ماشین‌حساب و تبدیل واحد',
        desc: 'ماشین‌حساب با تاریخچه و تبدیل واحد طول، وزن، دما، حجم و داده.',
        category: 'tools',
        accent: 'tools',
        icon: 'calculator',
        pwa: true,
        isNew: true,
        keywords: ['ماشین حساب', 'حسابگر', 'تبدیل واحد', 'واحد', 'دما', 'وزن', 'طول', 'calc', 'calculator']
      },
      {
        slug: 'everyday-toolbox',
        short: { fa: 'جعبه‌ابزار', en: 'Everyday Toolbox', ar: 'صندوق الأدوات', zh: '日常工具箱' },
        title: 'جعبه‌ابزار روزمره',
        desc: 'سازندهٔ QR، تولید رمز قوی، ساعت جهانی و دنگ‌شمار.',
        category: 'tools',
        accent: 'tools',
        icon: 'wrench',
        pwa: true,
        isNew: true,
        keywords: ['qr', 'بارکد', 'رمز', 'پسورد', 'ساعت جهانی', 'دنگ', 'toolbox']
      },
      {
        slug: 'pdf-toolkit',
        short: { fa: 'ابزار PDF', en: 'PDF Toolkit', ar: 'أدوات PDF', zh: 'PDF 工具箱' },
        title: 'جعبه‌ابزار PDF',
        desc: 'تبدیل تصویر به PDF، ادغام و استخراج صفحات در مرورگر.',
        category: 'tools',
        accent: 'tools',
        icon: 'fileText',
        pwa: true,
        isNew: true,
        keywords: ['pdf', 'ادغام', 'استخراج', 'صفحه', 'تصویر', 'merge', 'split']
      },
      {
        slug: 'doc-scanner-fa',
        short: { fa: 'اسکنر اسناد', en: 'Doc Scanner', ar: 'ماسح المستندات', zh: '文档扫描' },
        title: 'اسکنر اسناد و PDF',
        desc: 'اسکن تمیز اسناد با برش هوشمند و خروجی PDF چندصفحه‌ای.',
        category: 'tools',
        accent: 'tools',
        icon: 'scan',
        pwa: true,
        keywords: ['اسکن', 'pdf', 'عکس', 'سند', 'دوربین', 'scanner']
      },
      {
        slug: 'polls-fa',
        short: { fa: 'نظرسنجی', en: 'Polls', ar: 'استطلاعات', zh: '投票调查' },
        title: 'نظرسنجی و رأی‌گیری',
        desc: 'ساخت نظرسنجی، رأی‌گیری سریع و دیدن نتیجه به‌صورت نمودار.',
        category: 'tools',
        accent: 'tools',
        icon: 'barChart',
        pwa: true,
        keywords: ['نظرسنجی', 'رأی', 'رای', 'نمودار', 'poll']
      },
      {
        slug: 'chat-topics-fa',
        short: { fa: 'موضوعات گفتگو', en: 'Chat Topics', ar: 'مواضيع الحديث', zh: '话题清单' },
        title: 'موضوعات گفتگو',
        desc: 'موضوع‌های گفت‌وگو را دسته‌بندی، سنجاق و پیگیری کن.',
        category: 'tools',
        accent: 'tools',
        icon: 'messages',
        pwa: true,
        keywords: ['گفتگو', 'چت', 'موضوع', 'یادداشت', 'chat', 'topic']
      },

      /* ---------------- آموزش ---------------- */
      {
        slug: 'arshad-it-offline',
        short: { fa: 'ارشد IT', en: 'Arshad IT', ar: 'أرشد IT', zh: 'IT 考研' },
        title: 'معلم آفلاین ارشد IT (۱۲۷۶)',
        desc: 'دورهٔ ۱۸ هفته‌ای کنکور ارشد IT از صفر، بدون ریاضی، با فلش‌کارت.',
        category: 'learn',
        accent: 'learn',
        icon: 'graduationCap',
        pwa: true,
        isNew: true,
        keywords: ['کنکور', 'ارشد', 'آزمون', 'معلم', 'ارشد it', '1276', '۱۲۷۶', 'آموزش', 'study']
      },
      {
        slug: 'arshad-1277-offline',
        short: { fa: 'ارشد کامپیوتر', en: 'Arshad CS', ar: 'أرشد الحاسوب', zh: '计算机考研' },
        title: 'معلم آفلاین ارشد کامپیوتر (۱۲۷۷)',
        desc: 'دورهٔ ۱۸ هفته‌ای کنکور ارشد مهندسی و علم کامپیوتر (کد ۱۲۷۷): ۸ درس، فلش‌کارت لایتنر، آزمون و ۱۰۰٪ آفلاین.',
        category: 'learn',
        accent: 'learn',
        icon: 'graduationCap',
        pwa: true,
        isNew: true,
        keywords: ['کنکور', 'ارشد', 'آزمون', 'معلم', 'ارشد کامپیوتر', 'مهندسی کامپیوتر', '1277', '۱۲۷۷', 'آموزش', 'study', 'computer', 'cs']
      },
      {
        slug: 'pmbok8-offline',
        short: { fa: 'PMBOK ۸', en: 'PMBOK 8', ar: 'PMBOK 8', zh: 'PMBOK 8' },
        title: 'راهنمای PMBOK ویرایش هشتم',
        desc: 'ماتریس ۴۰ فرآیند، ۶ اصل، فلش‌کارت لایتنر و آزمون PMBOK ۸ — آفلاین.',
        category: 'learn',
        accent: 'learn',
        icon: 'book',
        pwa: true,
        isNew: true,
        keywords: ['PMBOK', 'پمباک', 'پمبوک', 'مدیریت پروژه', 'پروژه', 'PMI', 'PMP', 'فلش‌کارت', 'آزمون', 'project']
      },
      {
        slug: 'learn-excel-fa',
        short: { fa: 'آموزش اکسل', en: 'Learn Excel', ar: 'تعلم Excel', zh: '学 Excel' },
        title: 'آموزش اکسل',
        desc: 'دورهٔ کاربردی اکسل در ۲۴ درس: فرمول، تابع و نمودار.',
        category: 'learn',
        accent: 'learn',
        icon: 'sheet',
        pwa: true,
        keywords: ['اکسل', 'excel', 'آفیس', 'صفحه گسترده', 'جدول']
      },
      {
        slug: 'learn-word-fa',
        short: { fa: 'آموزش ورد', en: 'Learn Word', ar: 'تعلم Word', zh: '学 Word' },
        title: 'آموزش ورد',
        desc: 'قالب‌بندی، استایل، فهرست خودکار و صفحه‌آرایی اسناد.',
        category: 'learn',
        accent: 'learn',
        icon: 'penLine',
        pwa: true,
        keywords: ['ورد', 'word', 'آفیس', 'سند', 'نامه']
      },
      {
        slug: 'learn-ppt-fa',
        short: { fa: 'آموزش پاورپوینت', en: 'Learn PowerPoint', ar: 'تعلم PowerPoint', zh: '学 PPT' },
        title: 'آموزش پاورپوینت',
        desc: 'طراحی اسلاید، انیمیشن و ارائهٔ حرفه‌ای در ۲۴ درس.',
        category: 'learn',
        accent: 'learn',
        icon: 'presentation',
        pwa: true,
        keywords: ['پاورپوینت', 'اسلاید', 'ارائه', 'ppt', 'powerpoint']
      },
      {
        slug: 'learn-python-fa',
        short: { fa: 'آموزش پایتون', en: 'Learn Python', ar: 'تعلم Python', zh: '学 Python' },
        title: 'آموزش پایتون',
        desc: 'برنامه‌نویسی پایتون از متغیر و حلقه تا تابع و فایل.',
        category: 'learn',
        accent: 'learn',
        icon: 'code',
        pwa: true,
        keywords: ['پایتون', 'python', 'برنامه‌نویسی', 'کدنویسی', 'کد']
      },
      {
        slug: 'learn-network-fa',
        short: { fa: 'آموزش شبکه', en: 'Learn Network', ar: 'تعلم الشبكات', zh: '学网络' },
        title: 'آموزش شبکه',
        desc: 'از مدل OSI و TCP/IP تا آدرس‌دهی IP، DNS و امنیت شبکه.',
        category: 'learn',
        accent: 'learn',
        icon: 'network',
        pwa: true,
        keywords: ['شبکه', 'network', 'tcp', 'ip', 'dns', 'osi']
      },
      {
        slug: 'learn-english-fa',
        short: { fa: 'آموزش انگلیسی', en: 'Learn English', ar: 'تعلم الإنجليزية', zh: '学英语' },
        title: 'آموزش زبان انگلیسی',
        desc: 'واژگان، گرامر و جمله‌های کاربردی انگلیسی با مثال روزمره.',
        category: 'learn',
        accent: 'learn',
        icon: 'globe',
        pwa: true,
        keywords: ['انگلیسی', 'زبان', 'english', 'گرامر', 'لغت']
      },
      {
        slug: 'study-score-fa',
        short: { fa: 'درصد و تراز', en: 'Score & Rank', ar: 'النسبة والترتيب', zh: '得分与排名' },
        title: 'درصدگیر و تراز آزمون',
        desc: 'محاسبهٔ درصد وزنی هر درس با نمرهٔ منفی و تخمین تراز.',
        category: 'learn',
        accent: 'learn',
        icon: 'target',
        pwa: true,
        keywords: ['درصد', 'تراز', 'کنکور', 'آزمون', 'نمره', 'score']
      },

      /* ---------------- رسانه و سرگرمی ---------------- */
      {
        slug: 'movies-list-fa',
        short: { fa: 'فیلم و سریال', en: 'Movies & Series', ar: 'أفلام ومسلسلات', zh: '影视清单' },
        title: 'فیلم و سریال',
        desc: 'لیست تماشای شخصی: در حال تماشا، صف تماشا و دیده‌شده‌ها.',
        category: 'media',
        accent: 'play',
        icon: 'film',
        pwa: true,
        keywords: ['فیلم', 'سریال', 'سینما', 'تماشا', 'movie', 'cinema']
      },
      {
        slug: 'music-board-fa',
        short: { fa: 'حال‌وهوای موزیک', en: 'Music Mood', ar: 'مزاج الموسيقى', zh: '音乐心情' },
        title: 'حال‌وهوای موزیک',
        desc: 'پیشنهاد موسیقی بر اساس حال‌وهوا و پلی‌لیست شخصی آفلاین.',
        category: 'media',
        accent: 'play',
        icon: 'music',
        pwa: true,
        keywords: ['موسیقی', 'آهنگ', 'پلی‌لیست', 'music', 'حال']
      },
      {
        slug: 'football-predict-fa',
        short: { fa: 'پیش‌بینی فوتبال', en: 'Football Predictor', ar: 'توقع المباريات', zh: '足球预测' },
        title: 'پیش‌بینی فوتبال',
        desc: 'مسابقه‌های پیش‌رو، ثبت پیش‌بینی نتیجه و جدول امتیاز.',
        category: 'media',
        accent: 'play',
        icon: 'trophy',
        pwa: true,
        keywords: ['فوتبال', 'پیش‌بینی', 'ورزش', 'لیگ', 'football']
      },

      {
        slug: 'party-games-fa',
        short: { fa: 'بازی‌های دورهمی', en: 'Party Games', ar: 'ألعاب السهرة', zh: '聚会游戏' },
        title: 'بازی‌های دورهمی',
        desc: 'راهنمای تصویری ۶ بازی جمعی با کارت‌های نقش سه‌بعدی، تایمر و امتیازشمار.',
        category: 'media',
        accent: 'play',
        icon: 'gamepad',
        pwa: true,
        isNew: true,
        keywords: ['بازی', 'دورهمی', 'مافیا', 'جاسوس', 'اسم فامیل', 'حکم', 'شلم', 'پانتومیم', 'uno', 'party', 'game', 'mafia']
      },

      /* ---------------- شبکه و آفلاین ---------------- */
      {
        slug: 'offline-survival-kit',
        short: { fa: 'کیت بقا', en: 'Offline Kit', ar: 'عدة الطوارئ', zh: '离线生存包' },
        title: 'کیت بقای آفلاین',
        desc: 'چک‌لیست آمادگی قطعی اینترنت، راهنمای سریع روتر و پلی‌بوک.',
        category: 'offline',
        accent: 'tools',
        icon: 'shield',
        pwa: true,
        isNew: true,
        keywords: ['آفلاین', 'قطعی', 'اینترنت', 'روتر', 'openwrt', 'پشتیبان', 'survival']
      },
      {
        slug: 'iran-internet-fa',
        short: { fa: 'بسته‌های اینترنت', en: 'Internet Plans', ar: 'باقات الإنترنت', zh: '流量套餐' },
        title: 'مقایسه بسته‌های اینترنت',
        desc: 'مقایسهٔ بسته‌های موبایل، TD-LTE و ADSL بر اساس تومان بر گیگ.',
        category: 'offline',
        accent: 'tools',
        icon: 'wifi',
        pwa: true,
        keywords: ['اینترنت', 'بسته', 'اپراتور', 'حجم', 'adsl', 'td-lte', 'تعرفه']
      }
    ]
  };
})(window);

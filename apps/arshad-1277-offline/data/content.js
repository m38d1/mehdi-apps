/*
 * ============================================================================
 *  arshad-1277-offline — data/content.js
 *  «معلم آفلاین ارشد کامپیوتر (کد ۱۲۷۷)» — محتوای درسی کامل (۸ درس، ۱۸ هفته)
 * ----------------------------------------------------------------------------
 *  این فایل «دادهٔ خالص» است و با <script src="./data/content.js"> بارگذاری می‌شود
 *  تا هم روی وب (PWA) و هم با دوبار کلیک روی index.html (file://) کار کند.
 *  خروجی: window.ARSHAD_1277_CONTENT
 * ============================================================================
 */
(function (global) {
  'use strict';
  var CONTENT = {
  "meta": {
    "appTitle": "معلم آفلاین ارشد کامپیوتر (کد ۱۲۷۷)",
    "shortTitle": "ارشد ۱۲۷۷",
    "exam": "کنکور کارشناسی ارشد مهندسی و علم کامپیوتر — کد ۱۲۷۷",
    "tagline": "۸ درس (۷ درس تخصصی ضریب ۴ + زبان ضریب ۱)، ۱۸ هفته، ۱۴ ساعت در هفته، ۱۰۰٪ آفلاین",
    "version": "1.0.0",
    "updated": "1405-10-11",
    "startDate": "2027-01-02",
    "totalWeeks": 18,
    "hoursPerWeek": 14,
    "totalHours": 252,
    "examDates": "۱۶ و ۱۷ اردیبهشت ۱۴۰۶ (۶ و ۷ مه ۲۰۲۷)",
    "subjectsCount": 8,
    "excludedNote": "این برنامه فقط ۷ درس تخصصی ضریب ۴ و زبان ضریب ۱ را پوشش می‌دهد؛ بستهٔ ریاضیات (ضریب ۲ در دفترچه) به انتخاب شخصی مهدی در این برنامه نیست.",
    "plan": {
      "hoursPerWeek": 14,
      "totalHours": 252,
      "weeklyBudget": [
        {
          "dayFa": "شنبه تا سه‌شنبه",
          "time": "19:30–21:30",
          "minutes": 120,
          "note": "روزی ۲ ساعت × ۴ روز = ۸ ساعت"
        },
        {
          "dayFa": "چهارشنبه",
          "time": "—",
          "minutes": 0,
          "note": "استراحت / جبران سبک (۰ ساعت اجباری)"
        },
        {
          "dayFa": "پنج‌شنبه و جمعه",
          "time": "21:00–00:00",
          "minutes": 180,
          "note": "روزی ۳ ساعت × ۲ روز = ۶ ساعت"
        }
      ],
      "weeks": [
        {
          "week": 1,
          "start": "2027-01-02",
          "end": "2027-01-08",
          "theme": "شروع نرم: مبانی، منطق، معماری و داده‌ساختار",
          "goal": "چهار درس آشنایی را از صفر بخوان و با فلش‌کارت تثبیت کن; تست‌های هر درس را بزن و غلط‌ها را در بانک غلط ثبت کن.",
          "milestone": false,
          "final": false,
          "exam": false,
          "hours": 14,
          "days": [
            {
              "day": 0,
              "dayFa": "شنبه",
              "kind": "lesson",
              "subjectId": "prog",
              "lessonId": "prog-1",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه آموزش و خلاصه) + بلوک مرور/تست (۴۵ دقیقه فلش‌کارت و ۲–۳ تست)"
            },
            {
              "day": 1,
              "dayFa": "یکشنبه",
              "kind": "lesson",
              "subjectId": "logic",
              "lessonId": "logic-1",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 2,
              "dayFa": "دوشنبه",
              "kind": "lesson",
              "subjectId": "arch",
              "lessonId": "arch-1",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 3,
              "dayFa": "سه‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "مرور و تست هفته: کارت‌های سررسید لایتنر + آزمون چهار درس این هفته + تمرین از بانک غلط‌ها"
            },
            {
              "day": 4,
              "dayFa": "چهارشنبه",
              "kind": "rest",
              "subjectId": null,
              "lessonId": null,
              "minutes": 0,
              "plan": "استراحت، جبران عقب‌افتادگی یا مرور سبک (اجباری نیست)"
            },
            {
              "day": 5,
              "dayFa": "پنج‌شنبه",
              "kind": "lesson",
              "subjectId": "dsa",
              "lessonId": "dsa-1",
              "minutes": 180,
              "plan": "بلوک درس (۹۰ دقیقه) + کارگاه تست و مرور (۹۰ دقیقه تمرین و فلش‌کارت)"
            },
            {
              "day": 6,
              "dayFa": "جمعه",
              "kind": "english",
              "subjectId": "en",
              "lessonId": "en-1",
              "minutes": 180,
              "plan": "زبان انگلیسی: درس 1 (۹۰ دقیقه) + جمع‌بندی و آزمونک هفتگی (۹۰ دقیقه)"
            }
          ]
        },
        {
          "week": 2,
          "start": "2027-01-09",
          "end": "2027-01-15",
          "theme": "ماشین‌های متناهی و سیستم‌عامل و AI",
          "goal": "DFA، مفاهیم سیستم‌عامل و تعریف هوش مصنوعی را بفهم؛ زبان انگلیسی از درس ۱ شروع می‌شود.",
          "milestone": false,
          "final": false,
          "exam": false,
          "hours": 14,
          "days": [
            {
              "day": 0,
              "dayFa": "شنبه",
              "kind": "lesson",
              "subjectId": "toc",
              "lessonId": "toc-1",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 1,
              "dayFa": "یکشنبه",
              "kind": "lesson",
              "subjectId": "os",
              "lessonId": "os-1",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 2,
              "dayFa": "دوشنبه",
              "kind": "lesson",
              "subjectId": "ai",
              "lessonId": "ai-1",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 3,
              "dayFa": "سه‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "مرور و تست هفته: کارت‌های سررسید لایتنر + آزمون سه درس این هفته + تمرین از بانک غلط‌ها"
            },
            {
              "day": 4,
              "dayFa": "چهارشنبه",
              "kind": "rest",
              "subjectId": null,
              "lessonId": null,
              "minutes": 0,
              "plan": "استراحت، جبران عقب‌افتادگی یا مرور سبک (اجباری نیست)"
            },
            {
              "day": 5,
              "dayFa": "پنج‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 180,
              "plan": "کارگاه تست و مرور عمیق: تست‌های ترکیبی سه درس هفته + بازخوانی خلاصه‌های یک‌دقیقه‌ای + فلش‌کارت‌های ضعیف"
            },
            {
              "day": 6,
              "dayFa": "جمعه",
              "kind": "english",
              "subjectId": "en",
              "lessonId": "en-2",
              "minutes": 180,
              "plan": "زبان انگلیسی: درس 2 (۹۰ دقیقه) + جمع‌بندی و آزمونک هفتگی (۹۰ دقیقه)"
            }
          ]
        },
        {
          "week": 3,
          "start": "2027-01-16",
          "end": "2027-01-22",
          "theme": "جبر بول، الگوریتم و ISA",
          "goal": "قضیه‌های بول و دمورگان را مسلط شو؛ متغیر و عملگرهای C و مجموعه دستورات را تمرین کن.",
          "milestone": false,
          "final": false,
          "exam": false,
          "hours": 14,
          "days": [
            {
              "day": 0,
              "dayFa": "شنبه",
              "kind": "lesson",
              "subjectId": "prog",
              "lessonId": "prog-2",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه آموزش و خلاصه) + بلوک مرور/تست (۴۵ دقیقه فلش‌کارت و ۲–۳ تست)"
            },
            {
              "day": 1,
              "dayFa": "یکشنبه",
              "kind": "lesson",
              "subjectId": "logic",
              "lessonId": "logic-2",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 2,
              "dayFa": "دوشنبه",
              "kind": "lesson",
              "subjectId": "arch",
              "lessonId": "arch-2",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 3,
              "dayFa": "سه‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "مرور و تست هفته: کارت‌های سررسید لایتنر + آزمون چهار درس این هفته + تمرین از بانک غلط‌ها"
            },
            {
              "day": 4,
              "dayFa": "چهارشنبه",
              "kind": "rest",
              "subjectId": null,
              "lessonId": null,
              "minutes": 0,
              "plan": "استراحت، جبران عقب‌افتادگی یا مرور سبک (اجباری نیست)"
            },
            {
              "day": 5,
              "dayFa": "پنج‌شنبه",
              "kind": "lesson",
              "subjectId": "dsa",
              "lessonId": "dsa-2",
              "minutes": 180,
              "plan": "بلوک درس (۹۰ دقیقه) + کارگاه تست و مرور (۹۰ دقیقه تمرین و فلش‌کارت)"
            },
            {
              "day": 6,
              "dayFa": "جمعه",
              "kind": "english",
              "subjectId": "en",
              "lessonId": "en-3",
              "minutes": 180,
              "plan": "زبان انگلیسی: درس 3 (۹۰ دقیقه) + جمع‌بندی و آزمونک هفتگی (۹۰ دقیقه)"
            }
          ]
        },
        {
          "week": 4,
          "start": "2027-01-23",
          "end": "2027-01-29",
          "theme": "NFA، فرایند و یادگیری ماشین",
          "goal": "NFA را به DFA تبدیل کن؛ فرایند/نخ و مفاهیم یادگیری نظارت‌شده را با مثال یاد بگیر.",
          "milestone": false,
          "final": false,
          "exam": false,
          "hours": 14,
          "days": [
            {
              "day": 0,
              "dayFa": "شنبه",
              "kind": "lesson",
              "subjectId": "toc",
              "lessonId": "toc-2",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 1,
              "dayFa": "یکشنبه",
              "kind": "lesson",
              "subjectId": "os",
              "lessonId": "os-2",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 2,
              "dayFa": "دوشنبه",
              "kind": "lesson",
              "subjectId": "ai",
              "lessonId": "ai-2",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 3,
              "dayFa": "سه‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "مرور و تست هفته: کارت‌های سررسید لایتنر + آزمون سه درس این هفته + تمرین از بانک غلط‌ها"
            },
            {
              "day": 4,
              "dayFa": "چهارشنبه",
              "kind": "rest",
              "subjectId": null,
              "lessonId": null,
              "minutes": 0,
              "plan": "استراحت، جبران عقب‌افتادگی یا مرور سبک (اجباری نیست)"
            },
            {
              "day": 5,
              "dayFa": "پنج‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 180,
              "plan": "کارگاه تست و مرور عمیق: تست‌های ترکیبی سه درس هفته + بازخوانی خلاصه‌های یک‌دقیقه‌ای + فلش‌کارت‌های ضعیف"
            },
            {
              "day": 6,
              "dayFa": "جمعه",
              "kind": "english",
              "subjectId": "en",
              "lessonId": "en-4",
              "minutes": 180,
              "plan": "زبان انگلیسی: درس 4 (۹۰ دقیقه) + جمع‌بندی و آزمونک هفتگی (۹۰ دقیقه)"
            }
          ]
        },
        {
          "week": 5,
          "start": "2027-01-30",
          "end": "2027-02-05",
          "theme": "کارنو، حلقه‌ها و سازمان CPU",
          "goal": "نقشهٔ کارنو را با دست رسم کن؛ حلقه و ردیابی اجرا و اجزای CPU را تثبیت کن.",
          "milestone": false,
          "final": false,
          "exam": false,
          "hours": 14,
          "days": [
            {
              "day": 0,
              "dayFa": "شنبه",
              "kind": "lesson",
              "subjectId": "prog",
              "lessonId": "prog-3",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه آموزش و خلاصه) + بلوک مرور/تست (۴۵ دقیقه فلش‌کارت و ۲–۳ تست)"
            },
            {
              "day": 1,
              "dayFa": "یکشنبه",
              "kind": "lesson",
              "subjectId": "logic",
              "lessonId": "logic-3",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 2,
              "dayFa": "دوشنبه",
              "kind": "lesson",
              "subjectId": "arch",
              "lessonId": "arch-3",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 3,
              "dayFa": "سه‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "مرور و تست هفته: کارت‌های سررسید لایتنر + آزمون چهار درس این هفته + تمرین از بانک غلط‌ها"
            },
            {
              "day": 4,
              "dayFa": "چهارشنبه",
              "kind": "rest",
              "subjectId": null,
              "lessonId": null,
              "minutes": 0,
              "plan": "استراحت، جبران عقب‌افتادگی یا مرور سبک (اجباری نیست)"
            },
            {
              "day": 5,
              "dayFa": "پنج‌شنبه",
              "kind": "lesson",
              "subjectId": "dsa",
              "lessonId": "dsa-3",
              "minutes": 180,
              "plan": "بلوک درس (۹۰ دقیقه) + کارگاه تست و مرور (۹۰ دقیقه تمرین و فلش‌کارت)"
            },
            {
              "day": 6,
              "dayFa": "جمعه",
              "kind": "english",
              "subjectId": "en",
              "lessonId": "en-5",
              "minutes": 180,
              "plan": "زبان انگلیسی: درس 5 (۹۰ دقیقه) + جمع‌بندی و آزمونک هفتگی (۹۰ دقیقه)"
            }
          ]
        },
        {
          "week": 6,
          "start": "2027-02-06",
          "end": "2027-02-12",
          "theme": "⭐ هفتهٔ مرور و آزمون میاندوره ۱ (هفته‌های ۱ تا ۵)",
          "goal": "هیچ درس جدیدی نیست: آزمونک جامع بده، بانک غلط‌ها را تمرین کن و ضعف‌هایت را جبران کن.",
          "milestone": true,
          "final": false,
          "exam": false,
          "hours": 14,
          "days": [
            {
              "day": 0,
              "dayFa": "شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "آزمونک جامع (بخش اول): تست‌های ترکیبی چهار درس پایه — زمان‌بندی‌شده، بعد ثبت غلط‌ها در بانک غلط"
            },
            {
              "day": 1,
              "dayFa": "یکشنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "آزمونک جامع (بخش دوم): تست‌های ترکیبی سه درس دیگر + زبان — تحلیل خطا"
            },
            {
              "day": 2,
              "dayFa": "دوشنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "مرور بانک غلط‌ها و بازخوانی خلاصه‌های یک‌دقیقه‌ای درس‌های ضعیف"
            },
            {
              "day": 3,
              "dayFa": "سه‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "جبران عقب‌افتادگی: درس‌های ناتمام هفته‌های ۱ تا ۵ را تمام کن + فلش‌کارت لایتنر"
            },
            {
              "day": 4,
              "dayFa": "چهارشنبه",
              "kind": "rest",
              "subjectId": null,
              "lessonId": null,
              "minutes": 0,
              "plan": "استراحت کامل؛ اگر عقب‌افتادگی داری، یک ساعت جبران سبک"
            },
            {
              "day": 5,
              "dayFa": "پنج‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 180,
              "plan": "کارگاه رفع ضعف: تست‌های غلط را دوباره بزن + مرور عمیق دو فصل سخت (کارنو، پایپ‌لاین، لم تزریق، سمافور و …)"
            },
            {
              "day": 6,
              "dayFa": "جمعه",
              "kind": "english",
              "subjectId": "en",
              "lessonId": null,
              "minutes": 180,
              "plan": "زبان انگلیسی: مرور فلش‌کارت‌های en + تست کامل درس‌های ۱ تا ۶ + جمع‌بندی نیم‌دوره"
            }
          ]
        },
        {
          "week": 7,
          "start": "2027-02-13",
          "end": "2027-02-19",
          "theme": "توابع و بازگشت، مدارهای ترکیبی و پایپ‌لاین",
          "goal": "بازگشت را با پشتهٔ فراخوانی ردیابی کن؛ MUX و دیکدر و مخاطرات پایپ‌لاین را بفهم.",
          "milestone": false,
          "final": false,
          "exam": false,
          "hours": 14,
          "days": [
            {
              "day": 0,
              "dayFa": "شنبه",
              "kind": "lesson",
              "subjectId": "prog",
              "lessonId": "prog-4",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه آموزش و خلاصه) + بلوک مرور/تست (۴۵ دقیقه فلش‌کارت و ۲–۳ تست)"
            },
            {
              "day": 1,
              "dayFa": "یکشنبه",
              "kind": "lesson",
              "subjectId": "logic",
              "lessonId": "logic-4",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 2,
              "dayFa": "دوشنبه",
              "kind": "lesson",
              "subjectId": "arch",
              "lessonId": "arch-4",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 3,
              "dayFa": "سه‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "مرور و تست هفته: کارت‌های سررسید لایتنر + آزمون چهار درس این هفته + تمرین از بانک غلط‌ها"
            },
            {
              "day": 4,
              "dayFa": "چهارشنبه",
              "kind": "rest",
              "subjectId": null,
              "lessonId": null,
              "minutes": 0,
              "plan": "استراحت، جبران عقب‌افتادگی یا مرور سبک (اجباری نیست)"
            },
            {
              "day": 5,
              "dayFa": "پنج‌شنبه",
              "kind": "lesson",
              "subjectId": "dsa",
              "lessonId": "dsa-4",
              "minutes": 180,
              "plan": "بلوک درس (۹۰ دقیقه) + کارگاه تست و مرور (۹۰ دقیقه تمرین و فلش‌کارت)"
            },
            {
              "day": 6,
              "dayFa": "جمعه",
              "kind": "english",
              "subjectId": "en",
              "lessonId": null,
              "minutes": 180,
              "plan": "زبان انگلیسی: مرور فلش‌کارت‌ها و تست‌های درس‌های ۱ تا ۶ (۹۰ دقیقه) + جمع‌بندی و آزمونک هفتگی (۹۰ دقیقه)"
            }
          ]
        },
        {
          "week": 8,
          "start": "2027-02-20",
          "end": "2027-02-26",
          "theme": "عبارت منظم، زمان‌بندی CPU و جست‌وجو",
          "goal": "عبارت منظم بساز و بخوان؛ الگوریتم‌های زمان‌بندی CPU را حساب کن؛ A* و جست‌وجوی آگاهانه.",
          "milestone": false,
          "final": false,
          "exam": false,
          "hours": 14,
          "days": [
            {
              "day": 0,
              "dayFa": "شنبه",
              "kind": "lesson",
              "subjectId": "toc",
              "lessonId": "toc-3",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 1,
              "dayFa": "یکشنبه",
              "kind": "lesson",
              "subjectId": "os",
              "lessonId": "os-3",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 2,
              "dayFa": "دوشنبه",
              "kind": "lesson",
              "subjectId": "ai",
              "lessonId": "ai-3",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 3,
              "dayFa": "سه‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "مرور و تست هفته: کارت‌های سررسید لایتنر + آزمون سه درس این هفته + تمرین از بانک غلط‌ها"
            },
            {
              "day": 4,
              "dayFa": "چهارشنبه",
              "kind": "rest",
              "subjectId": null,
              "lessonId": null,
              "minutes": 0,
              "plan": "استراحت، جبران عقب‌افتادگی یا مرور سبک (اجباری نیست)"
            },
            {
              "day": 5,
              "dayFa": "پنج‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 180,
              "plan": "کارگاه تست و مرور عمیق: تست‌های ترکیبی سه درس هفته + بازخوانی خلاصه‌های یک‌دقیقه‌ای + فلش‌کارت‌های ضعیف"
            },
            {
              "day": 6,
              "dayFa": "جمعه",
              "kind": "english",
              "subjectId": "en",
              "lessonId": null,
              "minutes": 180,
              "plan": "زبان انگلیسی: مرور فلش‌کارت‌ها و تست‌های درس‌های ۱ تا ۶ (۹۰ دقیقه) + جمع‌بندی و آزمونک هفتگی (۹۰ دقیقه)"
            }
          ]
        },
        {
          "week": 9,
          "start": "2027-02-27",
          "end": "2027-03-05",
          "theme": "آرایه و اشاره‌گر، جمع‌کننده و حافظهٔ کش",
          "goal": "اشاره‌گر و آرایه را با کد تمرین کن؛ جمع‌کننده و مکمل ۲؛ نگاشت کش را حساب کن.",
          "milestone": false,
          "final": false,
          "exam": false,
          "hours": 14,
          "days": [
            {
              "day": 0,
              "dayFa": "شنبه",
              "kind": "lesson",
              "subjectId": "prog",
              "lessonId": "prog-5",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه آموزش و خلاصه) + بلوک مرور/تست (۴۵ دقیقه فلش‌کارت و ۲–۳ تست)"
            },
            {
              "day": 1,
              "dayFa": "یکشنبه",
              "kind": "lesson",
              "subjectId": "logic",
              "lessonId": "logic-5",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 2,
              "dayFa": "دوشنبه",
              "kind": "lesson",
              "subjectId": "arch",
              "lessonId": "arch-5",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 3,
              "dayFa": "سه‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "مرور و تست هفته: کارت‌های سررسید لایتنر + آزمون چهار درس این هفته + تمرین از بانک غلط‌ها"
            },
            {
              "day": 4,
              "dayFa": "چهارشنبه",
              "kind": "rest",
              "subjectId": null,
              "lessonId": null,
              "minutes": 0,
              "plan": "استراحت، جبران عقب‌افتادگی یا مرور سبک (اجباری نیست)"
            },
            {
              "day": 5,
              "dayFa": "پنج‌شنبه",
              "kind": "lesson",
              "subjectId": "dsa",
              "lessonId": "dsa-5",
              "minutes": 180,
              "plan": "بلوک درس (۹۰ دقیقه) + کارگاه تست و مرور (۹۰ دقیقه تمرین و فلش‌کارت)"
            },
            {
              "day": 6,
              "dayFa": "جمعه",
              "kind": "english",
              "subjectId": "en",
              "lessonId": null,
              "minutes": 180,
              "plan": "زبان انگلیسی: مرور فلش‌کارت‌ها و تست‌های درس‌های ۱ تا ۶ (۹۰ دقیقه) + جمع‌بندی و آزمونک هفتگی (۹۰ دقیقه)"
            }
          ]
        },
        {
          "week": 10,
          "start": "2027-03-06",
          "end": "2027-03-12",
          "theme": "لم تزریق، هم‌زمانی و شبکهٔ عصبی",
          "goal": "با لم تزریق غیرمنظم بودن را ثابت کن؛ سمافور و بن‌بست؛ پرسپترون و شبکهٔ عصبی.",
          "milestone": false,
          "final": false,
          "exam": false,
          "hours": 14,
          "days": [
            {
              "day": 0,
              "dayFa": "شنبه",
              "kind": "lesson",
              "subjectId": "toc",
              "lessonId": "toc-4",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 1,
              "dayFa": "یکشنبه",
              "kind": "lesson",
              "subjectId": "os",
              "lessonId": "os-4",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 2,
              "dayFa": "دوشنبه",
              "kind": "lesson",
              "subjectId": "ai",
              "lessonId": "ai-4",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 3,
              "dayFa": "سه‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "مرور و تست هفته: کارت‌های سررسید لایتنر + آزمون سه درس این هفته + تمرین از بانک غلط‌ها"
            },
            {
              "day": 4,
              "dayFa": "چهارشنبه",
              "kind": "rest",
              "subjectId": null,
              "lessonId": null,
              "minutes": 0,
              "plan": "استراحت، جبران عقب‌افتادگی یا مرور سبک (اجباری نیست)"
            },
            {
              "day": 5,
              "dayFa": "پنج‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 180,
              "plan": "کارگاه تست و مرور عمیق: تست‌های ترکیبی سه درس هفته + بازخوانی خلاصه‌های یک‌دقیقه‌ای + فلش‌کارت‌های ضعیف"
            },
            {
              "day": 6,
              "dayFa": "جمعه",
              "kind": "english",
              "subjectId": "en",
              "lessonId": null,
              "minutes": 180,
              "plan": "زبان انگلیسی: مرور فلش‌کارت‌ها و تست‌های درس‌های ۱ تا ۶ (۹۰ دقیقه) + جمع‌بندی و آزمونک هفتگی (۹۰ دقیقه)"
            }
          ]
        },
        {
          "week": 11,
          "start": "2027-03-13",
          "end": "2027-03-19",
          "theme": "حافظهٔ پویا و struct، فلیپ‌فلاپ و I/O",
          "goal": "malloc/free و struct و OOP؛ فلیپ‌فلاپ و شمارنده؛ DMA و فرمول‌های CPI/MIPS.",
          "milestone": false,
          "final": false,
          "exam": false,
          "hours": 14,
          "days": [
            {
              "day": 0,
              "dayFa": "شنبه",
              "kind": "lesson",
              "subjectId": "prog",
              "lessonId": "prog-6",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه آموزش و خلاصه) + بلوک مرور/تست (۴۵ دقیقه فلش‌کارت و ۲–۳ تست)"
            },
            {
              "day": 1,
              "dayFa": "یکشنبه",
              "kind": "lesson",
              "subjectId": "logic",
              "lessonId": "logic-6",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 2,
              "dayFa": "دوشنبه",
              "kind": "lesson",
              "subjectId": "arch",
              "lessonId": "arch-6",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 3,
              "dayFa": "سه‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "مرور و تست هفته: کارت‌های سررسید لایتنر + آزمون چهار درس این هفته + تمرین از بانک غلط‌ها"
            },
            {
              "day": 4,
              "dayFa": "چهارشنبه",
              "kind": "rest",
              "subjectId": null,
              "lessonId": null,
              "minutes": 0,
              "plan": "استراحت، جبران عقب‌افتادگی یا مرور سبک (اجباری نیست)"
            },
            {
              "day": 5,
              "dayFa": "پنج‌شنبه",
              "kind": "lesson",
              "subjectId": "dsa",
              "lessonId": "dsa-6",
              "minutes": 180,
              "plan": "بلوک درس (۹۰ دقیقه) + کارگاه تست و مرور (۹۰ دقیقه تمرین و فلش‌کارت)"
            },
            {
              "day": 6,
              "dayFa": "جمعه",
              "kind": "english",
              "subjectId": "en",
              "lessonId": null,
              "minutes": 180,
              "plan": "زبان انگلیسی: مرور فلش‌کارت‌ها و تست‌های درس‌های ۱ تا ۶ (۹۰ دقیقه) + جمع‌بندی و آزمونک هفتگی (۹۰ دقیقه)"
            }
          ]
        },
        {
          "week": 12,
          "start": "2027-03-20",
          "end": "2027-03-26",
          "theme": "⭐ هفتهٔ مرور و آزمون میاندوره ۲ (هفته‌های ۷ تا ۱۱)",
          "goal": "پوشش کامل مدار، معماری، داده‌ساختار و مبانی؛ آزمونک جامع و رفع ضعف‌ها.",
          "milestone": true,
          "final": false,
          "exam": false,
          "hours": 14,
          "days": [
            {
              "day": 0,
              "dayFa": "شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "آزمونک جامع (بخش اول): تست‌های ترکیبی چهار درس پایه — زمان‌بندی‌شده، بعد ثبت غلط‌ها در بانک غلط"
            },
            {
              "day": 1,
              "dayFa": "یکشنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "آزمونک جامع (بخش دوم): تست‌های ترکیبی سه درس دیگر + زبان — تحلیل خطا"
            },
            {
              "day": 2,
              "dayFa": "دوشنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "مرور بانک غلط‌ها و بازخوانی خلاصه‌های یک‌دقیقه‌ای درس‌های ضعیف"
            },
            {
              "day": 3,
              "dayFa": "سه‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "جبران عقب‌افتادگی: درس‌های ناتمام هفته‌های ۷ تا 11 را تمام کن + فلش‌کارت لایتنر"
            },
            {
              "day": 4,
              "dayFa": "چهارشنبه",
              "kind": "rest",
              "subjectId": null,
              "lessonId": null,
              "minutes": 0,
              "plan": "استراحت کامل؛ اگر عقب‌افتادگی داری، یک ساعت جبران سبک"
            },
            {
              "day": 5,
              "dayFa": "پنج‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 180,
              "plan": "کارگاه رفع ضعف: تست‌های غلط را دوباره بزن + مرور عمیق دو فصل سخت (کارنو، پایپ‌لاین، لم تزریق، سمافور و …)"
            },
            {
              "day": 6,
              "dayFa": "جمعه",
              "kind": "english",
              "subjectId": "en",
              "lessonId": null,
              "minutes": 180,
              "plan": "زبان انگلیسی: مرور فلش‌کارت‌های en + تست کامل درس‌های ۱ تا ۶ + جمع‌بندی نیم‌دوره"
            }
          ]
        },
        {
          "week": 13,
          "start": "2027-03-27",
          "end": "2027-04-02",
          "theme": "CFG و PDA، حافظهٔ مجازی و سیستم خبره",
          "goal": "گرامر مستقل از متن و ابهام؛ صفحه‌بندی و Page Fault؛ سیستم خبره و منطق.",
          "milestone": false,
          "final": false,
          "exam": false,
          "hours": 14,
          "days": [
            {
              "day": 0,
              "dayFa": "شنبه",
              "kind": "lesson",
              "subjectId": "toc",
              "lessonId": "toc-5",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 1,
              "dayFa": "یکشنبه",
              "kind": "lesson",
              "subjectId": "os",
              "lessonId": "os-5",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 2,
              "dayFa": "دوشنبه",
              "kind": "lesson",
              "subjectId": "ai",
              "lessonId": "ai-5",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 3,
              "dayFa": "سه‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "مرور و تست هفته: کارت‌های سررسید لایتنر + آزمون سه درس این هفته + تمرین از بانک غلط‌ها"
            },
            {
              "day": 4,
              "dayFa": "چهارشنبه",
              "kind": "rest",
              "subjectId": null,
              "lessonId": null,
              "minutes": 0,
              "plan": "استراحت، جبران عقب‌افتادگی یا مرور سبک (اجباری نیست)"
            },
            {
              "day": 5,
              "dayFa": "پنج‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 180,
              "plan": "کارگاه تست و مرور عمیق: تست‌های ترکیبی سه درس هفته + بازخوانی خلاصه‌های یک‌دقیقه‌ای + فلش‌کارت‌های ضعیف"
            },
            {
              "day": 6,
              "dayFa": "جمعه",
              "kind": "english",
              "subjectId": "en",
              "lessonId": null,
              "minutes": 180,
              "plan": "زبان انگلیسی: مرور فلش‌کارت‌ها و تست‌های درس‌های ۱ تا ۶ (۹۰ دقیقه) + جمع‌بندی و آزمونک هفتگی (۹۰ دقیقه)"
            }
          ]
        },
        {
          "week": 14,
          "start": "2027-04-03",
          "end": "2027-04-09",
          "theme": "ماشین تورینگ، سیستم فایل و NLP و پایان درس‌ها",
          "goal": "آخرین درس‌های تخصصی را تمام کن؛ تصمیم‌پذیری و P/NP؛ سیستم فایل و یادگیری تقویتی.",
          "milestone": false,
          "final": false,
          "exam": false,
          "hours": 14,
          "days": [
            {
              "day": 0,
              "dayFa": "شنبه",
              "kind": "lesson",
              "subjectId": "toc",
              "lessonId": "toc-6",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 1,
              "dayFa": "یکشنبه",
              "kind": "lesson",
              "subjectId": "os",
              "lessonId": "os-6",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 2,
              "dayFa": "دوشنبه",
              "kind": "lesson",
              "subjectId": "ai",
              "lessonId": "ai-6",
              "minutes": 120,
              "plan": "بلوک درس (۷۵ دقیقه) + بلوک مرور/تست (۴۵ دقیقه)"
            },
            {
              "day": 3,
              "dayFa": "سه‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "مرور و تست هفته: کارت‌های سررسید لایتنر + آزمون سه درس این هفته + تمرین از بانک غلط‌ها"
            },
            {
              "day": 4,
              "dayFa": "چهارشنبه",
              "kind": "rest",
              "subjectId": null,
              "lessonId": null,
              "minutes": 0,
              "plan": "استراحت، جبران عقب‌افتادگی یا مرور سبک (اجباری نیست)"
            },
            {
              "day": 5,
              "dayFa": "پنج‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 180,
              "plan": "کارگاه تست و مرور عمیق: تست‌های ترکیبی سه درس هفته + بازخوانی خلاصه‌های یک‌دقیقه‌ای + فلش‌کارت‌های ضعیف"
            },
            {
              "day": 6,
              "dayFa": "جمعه",
              "kind": "english",
              "subjectId": "en",
              "lessonId": null,
              "minutes": 180,
              "plan": "زبان انگلیسی: مرور فلش‌کارت‌ها و تست‌های درس‌های ۱ تا ۶ (۹۰ دقیقه) + جمع‌بندی و آزمونک هفتگی (۹۰ دقیقه)"
            }
          ]
        },
        {
          "week": 15,
          "start": "2027-04-10",
          "end": "2027-04-16",
          "theme": "🏁 جمع‌بندی و آزمون جامع شبیه‌ساز ۱",
          "goal": "شبیه‌سازی کامل بخش تخصصی با زمان‌بندی، تحلیل خطا و رفع ضعف‌های اصلی.",
          "milestone": false,
          "final": true,
          "exam": false,
          "hours": 14,
          "days": [
            {
              "day": 0,
              "dayFa": "شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "آزمون جامع شبیه‌ساز 1 (بخش اول تخصصی): مبانی و برنامه‌سازی، مدار منطقی، معماری — با زمان‌بندی واقعی"
            },
            {
              "day": 1,
              "dayFa": "یکشنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "آزمون جامع شبیه‌ساز 1 (بخش دوم تخصصی): داده‌ساختار و الگوریتم، نظریه زبان‌ها، سیستم‌عامل، هوش مصنوعی"
            },
            {
              "day": 2,
              "dayFa": "دوشنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "تحلیل آزمون 1: هر غلط را در بانک غلط ثبت کن و علت اشتباه (مفهوم، بی‌دقتی، زمان) را بنویس"
            },
            {
              "day": 3,
              "dayFa": "سه‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "مرور فلش‌کارت‌های جعبهٔ ۱ و ۲ (ضعیف‌ترین‌ها) + خلاصه‌های یک‌دقیقه‌ای درس‌های ضعیف"
            },
            {
              "day": 4,
              "dayFa": "چهارشنبه",
              "kind": "rest",
              "subjectId": null,
              "lessonId": null,
              "minutes": 0,
              "plan": "استراحت کامل؛ پیاده‌روی و خواب منظم"
            },
            {
              "day": 5,
              "dayFa": "پنج‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 180,
              "plan": "کارگاه رفع ضعف تخصصی: تست‌های پرغلط + مرور عمیق مباحث پرتکرار (کارنو، پایپ‌لاین، کش، سمافور، لم تزریق، A*)"
            },
            {
              "day": 6,
              "dayFa": "جمعه",
              "kind": "english",
              "subjectId": "en",
              "lessonId": null,
              "minutes": 180,
              "plan": "زبان انگلیسی: تست کامل ۲۵ سؤالی زبان + مرور واژگان و گرامر"
            }
          ]
        },
        {
          "week": 16,
          "start": "2027-04-17",
          "end": "2027-04-23",
          "theme": "🏁 آزمون جامع شبیه‌ساز ۲ و مرور هدفمند",
          "goal": "آزمون جامع دوم + مرور فلش‌کارت‌های جعبهٔ ۱ و ۲ و کتاب غلط‌ها.",
          "milestone": false,
          "final": true,
          "exam": false,
          "hours": 14,
          "days": [
            {
              "day": 0,
              "dayFa": "شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "آزمون جامع شبیه‌ساز 2 (بخش اول تخصصی): مبانی و برنامه‌سازی، مدار منطقی، معماری — با زمان‌بندی واقعی"
            },
            {
              "day": 1,
              "dayFa": "یکشنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "آزمون جامع شبیه‌ساز 2 (بخش دوم تخصصی): داده‌ساختار و الگوریتم، نظریه زبان‌ها، سیستم‌عامل، هوش مصنوعی"
            },
            {
              "day": 2,
              "dayFa": "دوشنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "تحلیل آزمون 2: هر غلط را در بانک غلط ثبت کن و علت اشتباه (مفهوم، بی‌دقتی، زمان) را بنویس"
            },
            {
              "day": 3,
              "dayFa": "سه‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "مرور فلش‌کارت‌های جعبهٔ ۱ و ۲ (ضعیف‌ترین‌ها) + خلاصه‌های یک‌دقیقه‌ای درس‌های ضعیف"
            },
            {
              "day": 4,
              "dayFa": "چهارشنبه",
              "kind": "rest",
              "subjectId": null,
              "lessonId": null,
              "minutes": 0,
              "plan": "استراحت کامل؛ پیاده‌روی و خواب منظم"
            },
            {
              "day": 5,
              "dayFa": "پنج‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 180,
              "plan": "کارگاه رفع ضعف تخصصی: تست‌های پرغلط + مرور عمیق مباحث پرتکرار (کارنو، پایپ‌لاین، کش، سمافور، لم تزریق، A*)"
            },
            {
              "day": 6,
              "dayFa": "جمعه",
              "kind": "english",
              "subjectId": "en",
              "lessonId": null,
              "minutes": 180,
              "plan": "زبان انگلیسی: تست کامل ۲۵ سؤالی زبان + مرور واژگان و گرامر"
            }
          ]
        },
        {
          "week": 17,
          "start": "2027-04-24",
          "end": "2027-04-30",
          "theme": "🏁 آزمون جامع شبیه‌ساز ۳ و جمع‌بندی نهایی",
          "goal": "آخرین شبیه‌سازی کامل تخصصی + زبان؛ مرور خلاصه‌های یک‌دقیقه‌ای همهٔ دروس.",
          "milestone": false,
          "final": true,
          "exam": false,
          "hours": 14,
          "days": [
            {
              "day": 0,
              "dayFa": "شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "آزمون جامع شبیه‌ساز 3 (بخش اول تخصصی): مبانی و برنامه‌سازی، مدار منطقی، معماری — با زمان‌بندی واقعی"
            },
            {
              "day": 1,
              "dayFa": "یکشنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "آزمون جامع شبیه‌ساز 3 (بخش دوم تخصصی): داده‌ساختار و الگوریتم، نظریه زبان‌ها، سیستم‌عامل، هوش مصنوعی"
            },
            {
              "day": 2,
              "dayFa": "دوشنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "تحلیل آزمون 3: هر غلط را در بانک غلط ثبت کن و علت اشتباه (مفهوم، بی‌دقتی، زمان) را بنویس"
            },
            {
              "day": 3,
              "dayFa": "سه‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "مرور فلش‌کارت‌های جعبهٔ ۱ و ۲ (ضعیف‌ترین‌ها) + خلاصه‌های یک‌دقیقه‌ای درس‌های ضعیف"
            },
            {
              "day": 4,
              "dayFa": "چهارشنبه",
              "kind": "rest",
              "subjectId": null,
              "lessonId": null,
              "minutes": 0,
              "plan": "استراحت کامل؛ پیاده‌روی و خواب منظم"
            },
            {
              "day": 5,
              "dayFa": "پنج‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 180,
              "plan": "کارگاه رفع ضعف تخصصی: تست‌های پرغلط + مرور عمیق مباحث پرتکرار (کارنو، پایپ‌لاین، کش، سمافور، لم تزریق، A*)"
            },
            {
              "day": 6,
              "dayFa": "جمعه",
              "kind": "english",
              "subjectId": "en",
              "lessonId": null,
              "minutes": 180,
              "plan": "زبان انگلیسی: تست کامل ۲۵ سؤالی زبان + مرور واژگان و گرامر"
            }
          ]
        },
        {
          "week": 18,
          "start": "2027-05-01",
          "end": "2027-05-07",
          "theme": "🎯 هفتهٔ آزمون — مرور سبک و آرامش",
          "goal": "۲۵۲ ساعت تمام است: فقط مرور سبک خلاصه‌ها و فلش‌کارت‌ها، خواب کافی و آرامش. ۱۶ و ۱۷ اردیبهشت ۱۴۰۶ روز آزمون است.",
          "milestone": false,
          "final": false,
          "exam": true,
          "hours": 14,
          "days": [
            {
              "day": 0,
              "dayFa": "شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "مرور سبک: خلاصه‌های یک‌دقیقه‌ای مدار منطقی و معماری کامپیوتر + فلش‌کارت‌های پرتکرار"
            },
            {
              "day": 1,
              "dayFa": "یکشنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "مرور سبک: خلاصه‌های مبانی برنامه‌سازی و داده‌ساختارها + فلش‌کارت‌ها"
            },
            {
              "day": 2,
              "dayFa": "دوشنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "بانک غلط‌ها: فقط تست‌های نشان‌دار را یک بار دیگر بزن؛ هیچ مطلب جدیدی نخوان"
            },
            {
              "day": 3,
              "dayFa": "سه‌شنبه",
              "kind": "review",
              "subjectId": null,
              "lessonId": null,
              "minutes": 120,
              "plan": "مرور نهایی زبان و واژگان + آماده‌سازی کارت ورود و لوازم آزمون"
            },
            {
              "day": 4,
              "dayFa": "چهارشنبه",
              "kind": "rest",
              "subjectId": null,
              "lessonId": null,
              "minutes": 0,
              "plan": "استراحت کامل و خواب زودهنگام؛ ۱۵ اردیبهشت ۱۴۰۶ پایان دورهٔ ۱۸ هفته‌ای است"
            },
            {
              "day": 5,
              "dayFa": "پنج‌شنبه",
              "kind": "exam",
              "subjectId": null,
              "lessonId": null,
              "minutes": 180,
              "plan": "🎯 روز آزمون — ۱۶ اردیبهشت ۱۴۰۶: با آرامش، سؤال‌های مطمئن را اول بزن"
            },
            {
              "day": 6,
              "dayFa": "جمعه",
              "kind": "exam",
              "subjectId": null,
              "lessonId": null,
              "minutes": 180,
              "plan": "🎯 روز آزمون — ۱۷ اردیبهشت ۱۴۰۶: مدیریت زمان و پرهیز از حدس کورکورانه (نمرهٔ منفی)"
            }
          ]
        }
      ]
    }
  },
  "weeklyPattern": [
    {
      "day": 6,
      "dayFa": "شنبه",
      "subjectId": null,
      "kind": "lesson",
      "note": "درس + مرور/تست (طبق تقویم هر هفته)"
    },
    {
      "day": 0,
      "dayFa": "یکشنبه",
      "subjectId": null,
      "kind": "lesson",
      "note": "درس + مرور/تست"
    },
    {
      "day": 1,
      "dayFa": "دوشنبه",
      "subjectId": null,
      "kind": "lesson",
      "note": "درس + مرور/تست"
    },
    {
      "day": 2,
      "dayFa": "سه‌شنبه",
      "subjectId": null,
      "kind": "review",
      "note": "مرور و تست هفته"
    },
    {
      "day": 3,
      "dayFa": "چهارشنبه",
      "subjectId": null,
      "kind": "rest",
      "note": "استراحت، جبران عقب‌افتادگی یا مرور سبک"
    },
    {
      "day": 4,
      "dayFa": "پنج‌شنبه",
      "subjectId": null,
      "kind": "lesson",
      "note": "درس + کارگاه تست (یا مرور عمیق در هفته‌های زوج)"
    },
    {
      "day": 5,
      "dayFa": "جمعه",
      "subjectId": "en",
      "kind": "english",
      "note": "زبان انگلیسی + جمع‌بندی هفتگی"
    }
  ],
  "subjects": [
    {
      "id": "prog",
      "title": "مبانی کامپیوتر و برنامه‌سازی",
      "en": "Computer & Programming Fundamentals",
      "coefficient": 4,
      "dayFa": "شنبه‌ها (هفته‌های فرد)",
      "icon": "💻",
      "color": "#D97706",
      "color2": "#FBBF24",
      "tagline": "از سخت‌افزار و الگوریتم تا اشاره‌گر، حافظهٔ پویا و شیءگرایی در C",
      "description": "درس تازهٔ کد ۱۲۷۷: مفاهیم پایهٔ کامپیوتر، الگوریتم، انواع داده، شرط و حلقه، تابع و بازگشت، آرایه و اشاره‌گر، struct و مبانی شیءگرایی — همه از صفر و با مثال‌های کوتاه C."
    },
    {
      "id": "logic",
      "title": "مدارهای منطقی",
      "en": "Digital Logic",
      "coefficient": 4,
      "dayFa": "یکشنبه‌ها (هفته‌های فرد)",
      "icon": "🧮",
      "color": "#0D9488",
      "color2": "#2DD4BF",
      "tagline": "گیت‌ها، جبر بول، نقشهٔ کارنو، MUX و دیکدر، جمع‌کننده‌ها و فلیپ‌فلاپ",
      "description": "از بیت و گیت تا مدارهای ترکیبی و ترتیبی: جبر بول و دمورگان، کارنو، مالتی‌پلکسر، جمع‌کننده، فلیپ‌فلاپ و شمارنده — کم‌حجم و پربازده در ۱۲۷۷."
    },
    {
      "id": "arch",
      "title": "معماری کامپیوتر",
      "en": "Computer Architecture",
      "coefficient": 4,
      "dayFa": "دوشنبه‌ها (هفته‌های فرد)",
      "icon": "🏗️",
      "color": "#4F46E5",
      "color2": "#818CF8",
      "tagline": "نمایش داده، ISA، سازمان CPU، پایپ‌لاین، کش و ارزیابی کارایی",
      "description": "پردازنده را از نزدیک می‌بینیم: مکمل ۲ و IEEE 754، مجموعه دستورات و آدرس‌دهی، واحد کنترل، خط لوله و مخاطرات، سلسله‌مراتب حافظه و کش، و فرمول‌های CPI/MIPS."
    },
    {
      "id": "dsa",
      "title": "داده‌ساختارها و الگوریتم‌ها",
      "en": "Data Structures & Algorithms",
      "coefficient": 4,
      "dayFa": "پنج‌شنبه‌ها (هفته‌های فرد)",
      "icon": "🧩",
      "color": "#DC2626",
      "color2": "#F87171",
      "tagline": "پرتست‌ترین درس تخصصی: پشته تا گراف، مرتب‌سازی و جست‌وجو",
      "description": "ساختمان داده و الگوریتم از صفر: آرایه، پشته و صف، لیست پیوندی، مرتب‌سازی و جست‌وجو، درخت BST، هیپ و AVL، گراف و جدول هش. بیشترین سهم تست را در ۱۲۷۷ دارد."
    },
    {
      "id": "toc",
      "title": "نظریه زبان‌ها و ماشین‌ها",
      "en": "Theory of Languages & Machines",
      "coefficient": 4,
      "dayFa": "شنبه‌ها (هفته‌های زوج)",
      "icon": "🔣",
      "color": "#C026D3",
      "color2": "#E879F9",
      "tagline": "DFA/NFA، عبارت منظم، لم تزریق، CFG و PDA، تورینگ و تصمیم‌پذیری",
      "description": "زبان‌های صوری و ماشین‌ها: DFA و NFA، عبارات منظم، لم تزریق، گرامر مستقل از متن و PDA، سلسله‌مراتب چامسکی، ماشین تورینگ، مسئلهٔ توقف و P/NP."
    },
    {
      "id": "os",
      "title": "سیستم‌های عامل",
      "en": "Operating Systems",
      "coefficient": 4,
      "dayFa": "یکشنبه‌ها (هفته‌های زوج)",
      "icon": "⚙️",
      "color": "#0284C7",
      "color2": "#38BDF8",
      "tagline": "از فرایند و زمان‌بندی تا هم‌زمانی، حافظهٔ مجازی و سیستم فایل",
      "description": "سیستم‌عامل از صفر: وظایف و انواع، فرایند و نخ، زمان‌بندی CPU، هم‌زمانی و بن‌بست، حافظهٔ مجازی و صفحه‌بندی، سیستم فایل و زمان‌بندی دیسک."
    },
    {
      "id": "ai",
      "title": "هوش مصنوعی",
      "en": "Artificial Intelligence",
      "coefficient": 4,
      "dayFa": "دوشنبه‌ها (هفته‌های زوج)",
      "icon": "🤖",
      "color": "#7C3AED",
      "color2": "#A78BFA",
      "tagline": "از جست‌وجو و A* تا شبکهٔ عصبی، سیستم خبره و یادگیری تقویتی",
      "description": "قلب هوش مصنوعی از الفبا: مفهوم AI، یادگیری ماشین، جست‌وجو و A*، شبکه‌های عصبی، سیستم‌های خبره و منطق، NLP و یادگیری تقویتی."
    },
    {
      "id": "en",
      "title": "زبان عمومی و تخصصی انگلیسی",
      "en": "General & Technical English",
      "coefficient": 1,
      "dayFa": "جمعه‌ها",
      "icon": "🔤",
      "color": "#DB2777",
      "color2": "#F472B6",
      "tagline": "ساختار جمله، واژگان تخصصی امنیت/معماری/AI، درک مطلب و کلوز تست",
      "description": "زبان کنکور از صفر: ساختار جمله، واژگان پایه و تخصصی، استراتژی خواندن، گرامرهای پرتکرار، درک مطلب و کلوز تست — ضریب ۱ اما اثرگذار بر تراز."
    }
  ],
  "lessons": [
    {
      "id": "prog-1",
      "subjectId": "prog",
      "week": 1,
      "order": 1,
      "title": "مبانی کامپیوتر: از سخت‌افزار تا اولین برنامه",
      "subtitle": "مدل فون نویمان، واحدهای حافظه (بیت تا گیگابایت)، نمایش داده و تفاوت کامپایلر و مفسر — شروع نرم از صفر.",
      "minutes": 16,
      "tags": [
        "مبانی کامپیوتر",
        "واحدهای حافظه",
        "کامپایلر و مفسر",
        "فون نویمان"
      ],
      "objectives": [
        "اجزای اصلی کامپیوتر را بر اساس مدل فون نویمان نام ببری",
        "واحدهای حافظه (بیت، بایت، کیلوبایت، مگابایت، گیگابایت) را تبدیل کنی",
        "تفاوت زبان ماشین، اسمبلی و زبان سطح بالا را بفهمی",
        "تفاوت کامپایلر و مفسر را با مثال توضیح بدهی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "قبل از نوشتن هر برنامه‌ای، یک تصویر ساده از کامپیوتر داشته باشیم: **سخت‌افزار** یعنی قطعه‌های فیزیکی (پردازنده، حافظه، صفحه‌کلید، صفحه‌نمایش) و **نرم‌افزار** یعنی دستورهایی که به سخت‌افزار می‌گویند چه کار کند. تقریباً هر کامپیوتر امروزی (لپ‌تاپ، گوشی، حتی مایکروویو هوشمند) بر اساس مدل **فون نویمان** ساخته شده است."
        },
        {
          "type": "analogy",
          "title": "آشپزخانه",
          "text": "پردازنده (CPU) آشپز است که دستورها را اجرا می‌کند؛ حافظهٔ اصلی (RAM) میز کار است که مواد لازم را جلوی دست آشپز نگه می‌دارد؛ حافظهٔ جانبی (SSD/هارد) انبار است که مواد اضافه در آن می‌ماند؛ ورودی مثل سفارش مشتری و خروجی مثل بشقاب غذای آماده است. دستور پخت همان «برنامه» است."
        },
        {
          "type": "h",
          "text": "مدل فون نویمان و چهار واحد اصلی"
        },
        {
          "type": "list",
          "items": [
            "**واحد ورودی (Input):** داده را از دنیای بیرون می‌گیرد؛ صفحه‌کلید، ماوس، میکروفون.",
            "**حافظهٔ اصلی (Memory / RAM):** برنامه و داده را در حال اجرا نگه می‌دارد؛ داده را با «آدرس» پیدا می‌کنیم.",
            "**واحد پردازش مرکزی (CPU):** محاسبه، مقایسه و تصمیم‌گیری؛ شامل ALU، واحد کنترل و ثبات‌ها.",
            "**واحد خروجی (Output):** نتیجه را نشان می‌دهد یا می‌فرستد؛ صفحه‌نمایش، چاپگر، بلندگو.",
            "**ویژگی مهم فون نویمان:** برنامه و داده در یک حافظهٔ مشترک هستند، پس یک دستور را می‌توان مثل داده به پردازنده داد (برنامه‌ریزی‌پذیر بودن کامپیوتر)."
          ]
        },
        {
          "type": "h",
          "text": "واحدهای حافظه"
        },
        {
          "type": "p",
          "text": "کوچک‌ترین واحد داده **بیت (Bit)** است که فقط ۰ یا ۱ است. هشت بیت کنار هم یک **بایت (Byte)** است و یک کاراکتر انگلیسی معمولاً در یک بایت جا می‌شود. واحدهای بزرگ‌تر ضریبی از ۱۰۲۴ (یعنی ۲^۱۰) هستند نه ۱۰۰۰: هر کیلوبایت (KB) ۱۰۲۴ بایت، هر مگابایت (MB) ۱۰۲۴ کیلوبایت، هر گیگابایت (GB) ۱۰۲۴ مگابایت و هر ترابایت (TB) ۱۰۲۴ گیگابایت."
        },
        {
          "type": "table",
          "head": [
            "واحد",
            "برابر با",
            "نکته"
          ],
          "rows": [
            [
              "۱ بایت",
              "۸ بیت",
              "یک کاراکتر انگلیسی"
            ],
            [
              "۱ کیلوبایت (KB)",
              "۲^۱۰ = ۱۰۲۴ بایت",
              "یک صفحه متن کوتاه"
            ],
            [
              "۱ مگابایت (MB)",
              "۱۰۲۴ KB",
              "یک عکس متوسط یا چند دقیقه موسیقی"
            ],
            [
              "۱ گیگابایت (GB)",
              "۱۰۲۴ MB",
              "چند ساعت ویدیو"
            ],
            [
              "۱ ترابایت (TB)",
              "۱۰۲۴ GB",
              "ظرفیت هاردهای امروزی"
            ]
          ]
        },
        {
          "type": "p",
          "text": "یک نکتهٔ مهم: **حافظهٔ اصلی (RAM) فرار (Volatile) است**؛ یعنی با خاموش شدن برق، محتوایش پاک می‌شود. ذخیره‌سازی جانبی (هارد و SSD) پایدار است. **کلمه (Word)** هم به مجموعه بیت‌هایی می‌گویند که پردازنده یک‌جا پردازش می‌کند (مثلاً پردازندهٔ ۶۴ بیتی با کلمه‌های ۶۴ بیتی کار می‌کند)."
        },
        {
          "type": "h",
          "text": "زبان‌های برنامه‌نویسی و مترجم‌ها"
        },
        {
          "type": "p",
          "text": "پردازنده فقط **زبان ماشین** (دنباله‌ای از ۰ و ۱) را می‌فهمد. **زبان اسمبلی** به‌جای ۰ و ۱ از نمادهای کوتاه مثل MOV و ADD استفاده می‌کند که هر کدام به یک دستور ماشین تبدیل می‌شوند (رابطهٔ یک‌به‌یک). زبان‌های **سطح بالا** مثل C، C++، Python و Java به انسان نزدیک‌اند و به مترجم نیاز دارند: **کامپایلر** کل برنامه را یک‌جا به زبان ماشین ترجمه می‌کند و بعد فایل اجرایی می‌سازد (سریع‌تر در اجرا)، ولی **مفسر** دستورها را خط‌به‌خط در حین اجرا ترجمه و اجرا می‌کند (کندتر، ولی راحت‌تر برای یادگیری و اشکال‌زدایی)."
        },
        {
          "type": "table",
          "head": [
            "ویژگی",
            "کامپایلر (Compiler)",
            "مفسر (Interpreter)"
          ],
          "rows": [
            [
              "زمان ترجمه",
              "قبل از اجرا، یک‌بار کل برنامه",
              "هم‌زمان با اجرا، خط‌به‌خط"
            ],
            [
              "خروجی",
              "فایل اجرایی مستقل (مثل exe)",
              "اجرای مستقیم کد منبع"
            ],
            [
              "سرعت اجرا",
              "بیشتر",
              "کمتر"
            ],
            [
              "نمونه",
              "C، C++",
              "Python، JavaScript"
            ]
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "تفاوت KB و kb را حتماً بدان: **بایت با B بزرگ** و **بیت با b کوچک**؛ پس ۸ کیلوبیت (8 kb) برابر ۱ کیلوبایت (1 KB) است و سرعت اینترنت که با مگابیت است با سرعت دانلود که با مگابایت است فرق می‌کند. در تبدیل واحدها همه‌جا ۱۰۲۴ = ۲^۱۰ به کار می‌رود نه ۱۰۰۰. برنامه = مجموعهٔ دستورها + داده؛ در مدل فون نویمان هر دو در یک حافظه‌اند."
        },
        {
          "type": "note",
          "text": "در درس‌های معماری کامپیوتر همین پردازنده را از نزدیک باز می‌کنیم: ثبات‌ها، چرخهٔ واکشی-اجرا، گذرگاه‌ها و حافظهٔ کش. در درس‌های برنامه‌سازی اینجا، از همان مدل ذهنی برای نوشتن اولین برنامه‌های C استفاده می‌کنیم."
        }
      ],
      "terms": [
        {
          "fa": "بیت",
          "en": "Bit",
          "meaning": "کوچک‌ترین واحد داده؛ یک مقدار ۰ یا ۱."
        },
        {
          "fa": "بایت",
          "en": "Byte",
          "meaning": "گروهی از ۸ بیت؛ واحد بنیادی اندازه‌گیری حافظه."
        },
        {
          "fa": "حافظهٔ فرار",
          "en": "Volatile Memory",
          "meaning": "حافظه‌ای مثل RAM که با قطع برق محتوایش از بین می‌رود."
        },
        {
          "fa": "کامپایلر",
          "en": "Compiler",
          "meaning": "مترجمی که کل برنامه را قبل از اجرا به زبان ماشین تبدیل می‌کند."
        },
        {
          "fa": "مفسر",
          "en": "Interpreter",
          "meaning": "برنامه‌ای که کد را خط‌به‌خط در حین اجرا ترجمه و اجرا می‌کند."
        }
      ],
      "goldenPoints": [
        "فون نویمان: ورودی، حافظه، پردازنده (ALU+کنترل+ثبات)، خروجی؛ برنامه و داده در یک حافظه.",
        "۱ بایت = ۸ بیت؛ ۱ KB = ۱۰۲۴ B؛ ۱ MB = ۱۰۲۴ KB؛ ۱ GB = ۱۰۲۴ MB؛ ۱ TB = ۱۰۲۴ GB.",
        "RAM فرار است؛ SSD/هارد پایدار.",
        "زبان ماشین ۰/۱؛ اسمبلی نمادین؛ زبان سطح بالا نیازمند مترجم.",
        "کامپایلر کل برنامه را قبل از اجرا ترجمه می‌کند (سریع‌تر)؛ مفسر خط‌به‌خط (کندتر و انعطاف‌پذیرتر)."
      ],
      "flashcards": [
        {
          "front": "چهار واحد اصلی کامپیوتر در مدل فون نویمان کدام‌اند؟",
          "back": "واحد ورودی، حافظه، واحد پردازش مرکزی (ALU + کنترل) و واحد خروجی."
        },
        {
          "front": "چند بیت در یک بایت است؟",
          "back": "۸ بیت."
        },
        {
          "front": "۱ کیلوبایت چند بایت است؟",
          "back": "۱۰۲۴ بایت (۲^۱۰)."
        },
        {
          "front": "تفاوت کامپایلر و مفسر در یک جمله؟",
          "back": "کامپایلر کل برنامه را یک‌بار قبل از اجرا به ماشین ترجمه می‌کند؛ مفسر خط‌به‌خط هم‌زمان با اجرا ترجمه می‌کند."
        },
        {
          "front": "چرا در مدل فون نویمان می‌شود برنامه را عوض کرد؟",
          "back": "چون برنامه هم مثل داده در حافظه ذخیره می‌شود و پردازنده می‌تواند هر داده‌ای را که دستور معتبر باشد اجرا کند."
        },
        {
          "front": "حافظهٔ RAM چه فرقی با هارد دارد؟",
          "back": "RAM سریع ولی فرار است و با قطع برق پاک می‌شود؛ هارد/SSD کندتر ولی پایدار است."
        }
      ],
      "quiz": [
        {
          "q": "۱ مگابایت برابر با چند بایت است؟",
          "options": [
            "۱۰۰۰",
            "۱۰۲۴",
            "۱٬۰۴۸٬۵۷۶ (۱۰۲۴×۱۰۲۴)",
            "۱۰۲۴×۱۰۲۴×۱۰۲۴"
          ],
          "answer": 2,
          "explanation": "هر MB = ۱۰۲۴ KB و هر KB = ۱۰۲۴ B؛ پس ۱ MB = ۱۰۲۴×۱۰۲۴ = ۱٬۰۴۸٬۵۷۶ بایت."
        },
        {
          "q": "کدام حافظه با قطع برق پاک می‌شود؟",
          "options": [
            "هارد دیسک",
            "SSD",
            "RAM",
            "فلش USB"
          ],
          "answer": 2,
          "explanation": "RAM حافظه‌ای فرار است و انرژی لازم برای نگه‌داشتن داده‌ها دارد؛ با قطع برق از دست می‌رود. بقیه پایدارند."
        },
        {
          "q": "کدام گزینه از مزایای مفسر نسبت به کامپایلر است؟",
          "options": [
            "سرعت اجرای بیشتر",
            "اجرای خط‌به‌خط و اشکال‌زدایی ساده‌تر",
            "ساخت فایل اجرایی مستقل",
            "نیاز به حافظه کمتر"
          ],
          "answer": 1,
          "explanation": "مفسر هم‌زمان اجرا و ترجمه می‌کند، پس می‌توان برنامه را خط‌به‌خط تست کرد؛ ولی سرعت اجرایش از کامپایلر کمتر است."
        },
        {
          "q": "ویژگی اصلی مدل فون نویمان چیست؟",
          "options": [
            "جدا بودن حافظهٔ دستور و داده",
            "ذخیرهٔ برنامه و داده در یک حافظهٔ مشترک",
            "استفادهٔ فقط از زبان ماشین",
            "نداشتن پردازنده"
          ],
          "answer": 1,
          "explanation": "در معماری فون نویمان برنامه و داده هر دو در یک حافظهٔ مشترک قرار می‌گیرند؛ این همان برنامه‌ریزی‌پذیری کامپیوتر است."
        },
        {
          "q": "زبان اسمبلی چه تفاوتی با زبان ماشین دارد؟",
          "options": [
            "اصلاً ربطی به ماشین ندارد",
            "به‌جای کد دودویی از نمادهای کوتاه مثل MOV استفاده می‌کند که معادل یک‌به‌یک دستور ماشین‌اند",
            "توسط هیچ مترجمی ترجمه نمی‌شود",
            "فقط برای وب استفاده می‌شود"
          ],
          "answer": 1,
          "explanation": "اسمبلی همان دستورهای ماشین را با نمادهای خواناتر نشان می‌دهد و معمولاً هر نماد با یک دستور ماشین متناظر است."
        }
      ]
    },
    {
      "id": "logic-1",
      "subjectId": "logic",
      "week": 1,
      "order": 1,
      "title": "مدارهای منطقی از صفر: بیت، گیت و جدول درستی",
      "subtitle": "سیگنال دیجیتال، گیت‌های پایه (NOT/AND/OR)، گیت‌های جهانی NAND و NOR، XOR و جدول درستی — همه با مثال روزمره.",
      "minutes": 16,
      "tags": [
        "گیت منطقی",
        "جدول درستی",
        "NAND",
        "XOR"
      ],
      "objectives": [
        "تفاوت سیگنال آنالوگ و دیجیتال را با مثال بگویی",
        "جدول درستی گیت‌های NOT، AND، OR، NAND، NOR، XOR و XNOR را بنویسی",
        "بگویی چرا NAND و NOR «گیت جهانی» هستند",
        "خروجی یک مدار ترکیبی ساده را با جدول درستی حساب کنی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "قلب هر کامپیوتر، از ساده‌ترین ماشین‌حساب تا قدرتمندترین پردازنده، از **مدارهای منطقی** ساخته شده است. مدار منطقی یعنی مداری که با دو سطح ولتاژ کار می‌کند: سطح بالا را **۱ (true)** و سطح پایین را **۰ (false)** می‌نامیم. هر ۰ یا ۱ را یک **بیت (Bit)** می‌گوییم. پس هر چیزی که کامپیوتر ذخیره یا پردازش می‌کند، در نهایت همین ۰ و ۱ است."
        },
        {
          "type": "analogy",
          "title": "چراغ راه‌پله با دو کلید",
          "text": "در راه‌پله، دو کلید در دو طبقه هست: اگر هر دو خاموش باشد چراغ خاموش است، اگر هر دو روشن باشد هم خاموش؛ فقط وقتی **یکی از دو کلید** روشن و دیگری خاموش باشد چراغ روشن می‌شود. این دقیقاً رفتار گیت **XOR** است: خروجی ۱ وقتی ورودی‌ها متفاوت باشند."
        },
        {
          "type": "h",
          "text": "سیگنال دیجیتال در برابر آنالوگ"
        },
        {
          "type": "p",
          "text": "سیگنال **آنالوگ** می‌تواند هر مقداری در یک بازهٔ پیوسته بگیرد (مثل ولوم صدا یا دمای اتاق). سیگنال **دیجیتال** فقط دو حالت مشخص دارد: ۰ و ۱. مزیت دیجیتال این است که خطای کوچک در ولتاژ، مقدار ۰ و ۱ را عوض نمی‌کند؛ به همین دلیل کامپیوترها دیجیتال‌اند و داده‌ها را دقیق و بدون خرابی جابه‌جا می‌کنند."
        },
        {
          "type": "h",
          "text": "سه گیت پایه و جدول درستی"
        },
        {
          "type": "p",
          "text": "**گیت منطقی (Logic Gate)** قطعه‌ای است که یک یا چند ورودی ۰/۱ می‌گیرد و یک خروجی ۰/۱ می‌دهد. سه گیت پایه این‌ها هستند: **NOT** (نقیض: ۰ را ۱ و ۱ را ۰ می‌کند؛ با خط روی متغیر مثل A′ نشان می‌دهیم)، **AND** (خروجی فقط وقتی ۱ است که همهٔ ورودی‌ها ۱ باشند؛ مثل A·B)، **OR** (خروجی وقتی ۱ است که دست‌کم یکی از ورودی‌ها ۱ باشد؛ مثل A+B)."
        },
        {
          "type": "table",
          "head": [
            "A",
            "B",
            "A AND B",
            "A OR B",
            "A XOR B",
            "A NAND B"
          ],
          "rows": [
            [
              "۰",
              "۰",
              "۰",
              "۰",
              "۰",
              "۱"
            ],
            [
              "۰",
              "۱",
              "۰",
              "۱",
              "۱",
              "۱"
            ],
            [
              "۱",
              "۰",
              "۰",
              "۱",
              "۱",
              "۱"
            ],
            [
              "۱",
              "۱",
              "۱",
              "۱",
              "۰",
              "۰"
            ]
          ]
        },
        {
          "type": "list",
          "items": [
            "**NAND:** وارونِ AND؛ خروجی فقط وقتی ۰ است که هر دو ورودی ۱ باشند.",
            "**NOR:** وارونِ OR؛ خروجی فقط وقتی ۱ است که هر دو ورودی ۰ باشند.",
            "**XOR (یا انحصاری):** خروجی ۱ وقتی ورودی‌ها با هم فرق دارند؛ برای تشخیص «تفاوت» و جمع بدون رقم نقلی عالی است.",
            "**XNOR:** وارونِ XOR؛ خروجی ۱ وقتی دو ورودی برابرند (مدار مقایسهٔ برابری)."
          ]
        },
        {
          "type": "h",
          "text": "گیت‌های جهانی: NAND و NOR"
        },
        {
          "type": "p",
          "text": "گیت **NAND** و **NOR** را «گیت جهانی (Universal)» می‌نامند، چون با تکرار فقط یکی از آن‌ها می‌توان هر گیت دیگری (NOT، AND، OR، XOR …) را ساخت. مثلاً با وصل کردن دو ورودی NAND به هم، یک NOT درست می‌شود؛ و NAND(NAND(A,B), NAND(A,B)) همان AND است. در فناوری CMOS، پیاده‌سازی NAND ساده‌تر و کم‌هزینه‌تر از AND است؛ به همین دلیل مدارهای واقعی پردازنده بیشتر با NAND ساخته می‌شوند."
        },
        {
          "type": "steps",
          "items": [
            "برای ساختن NOT با NAND: هر دو ورودی NAND را به یک سیگنال A وصل کن → خروجی A′.",
            "برای ساختن AND: اول NAND بگیر، بعد خروجی‌اش را با یک NAND دیگر (به‌عنوان NOT) وارون کن.",
            "برای ساختن OR: ورودی‌ها را اول با NAND وارون کن (A′ و B′)، بعد NAND کن → A+B (قانون دمورگان)."
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "تعداد سطرهای جدول درستی برای n ورودی برابر ۲^n است (۲ ورودی → ۴ سطر، ۳ ورودی → ۸ سطر، ۴ ورودی → ۱۶ سطر). XOR فقط با دو ورودی متفاوت ۱ می‌شود و **XOR با سه ورودی** وقتی ۱ است که تعداد ۱های ورودی فرد باشد. NAND و NOR هر دو جهانی‌اند؛ AND و OR جهانی نیستند."
        },
        {
          "type": "note",
          "text": "هر گیت تأخیر انتشار (Propagation Delay) دارد؛ خروجی بلافاصله عوض نمی‌شود. همین تأخیرهای کوچک در مدارهای بزرگ باعث پدیدهٔ **هاز (Hazard)** می‌شود که در درس‌های بعدی می‌بینیم."
        }
      ],
      "terms": [
        {
          "fa": "بیت",
          "en": "Bit",
          "meaning": "کوچک‌ترین واحد داده؛ یک مقدار ۰ یا ۱."
        },
        {
          "fa": "گیت منطقی",
          "en": "Logic Gate",
          "meaning": "مداری که روی ورودی‌های ۰/۱ عمل منطقی انجام می‌دهد و یک خروجی می‌دهد."
        },
        {
          "fa": "جدول درستی",
          "en": "Truth Table",
          "meaning": "جدولی که خروجی مدار را برای همهٔ حالت‌های ممکن ورودی‌ها نشان می‌دهد."
        },
        {
          "fa": "گیت جهانی",
          "en": "Universal Gate",
          "meaning": "گیتی مثل NAND یا NOR که هر مدار منطقی را فقط با آن می‌توان ساخت."
        },
        {
          "fa": "یا انحصاری",
          "en": "XOR",
          "meaning": "گیتی که فقط وقتی خروجی ۱ می‌دهد که ورودی‌ها متفاوت باشند."
        }
      ],
      "goldenPoints": [
        "دیجیتال = فقط ۰ و ۱؛ مقاوم به خطا و پایهٔ کار کامپیوتر.",
        "NOT = نقیض، AND = همه ۱، OR = دست‌کم یکی ۱.",
        "NAND و NOR گیت‌های جهانی هستند؛ با NAND می‌توان NOT، AND و OR ساخت.",
        "XOR = ۱ وقتی ورودی‌ها متفاوت‌اند؛ با سه ورودی = ۱ وقتی تعداد ۱ها فرد باشد.",
        "جدول درستی n ورودی دارد ۲^n سطر."
      ],
      "flashcards": [
        {
          "front": "گیت‌های جهانی کدام‌اند و چرا؟",
          "back": "NAND و NOR؛ چون فقط با آن‌ها می‌توان NOT، AND، OR و هر مدار منطقی دیگری را ساخت."
        },
        {
          "front": "خروجی XOR با سه ورودی A، B، C چه زمانی ۱ است؟",
          "back": "وقتی تعداد ۱های ورودی‌ها فرد باشد (۱ یا ۳ تا)."
        },
        {
          "front": "جدول درستی یک مدار با ۴ ورودی چند سطر دارد؟",
          "back": "۲^۴ = ۱۶ سطر."
        },
        {
          "front": "چگونه با NAND یک NOT می‌سازیم؟",
          "back": "دو ورودی NAND را به هم وصل می‌کنیم: NAND(A, A) = A′."
        },
        {
          "front": "تفاوت AND و OR در یک جمله؟",
          "back": "AND فقط وقتی ۱ می‌دهد که همهٔ ورودی‌ها ۱ باشند؛ OR وقتی دست‌کم یکی از ورودی‌ها ۱ باشد."
        },
        {
          "front": "XNOR چه کاری انجام می‌دهد؟",
          "back": "خروجی ۱ وقتی دو ورودی برابرند؛ وارون XOR است و برای مقایسهٔ برابری به کار می‌رود."
        }
      ],
      "quiz": [
        {
          "q": "کدام گیت فقط وقتی خروجی ۱ می‌دهد که هر دو ورودی ۰ باشند؟",
          "options": [
            "AND",
            "OR",
            "NOR",
            "NAND"
          ],
          "answer": 2,
          "explanation": "NOR وارون OR است؛ OR با ورودی‌های ۰ و ۰ خروجی ۰ دارد، پس NOR خروجی ۱ می‌دهد. NAND با ورودی‌های ۰ و ۰ خروجی ۱ دارد ولی با ۱ و ۱ هم خروجی ۰ می‌شود؛ پس فقط NOR این ویژگی را دارد."
        },
        {
          "q": "خروجی گیت XOR با ورودی‌های A=1 و B=0 چیست؟",
          "options": [
            "۰",
            "۱",
            "نمی‌دانیم",
            "همان A"
          ],
          "answer": 1,
          "explanation": "XOR وقتی ۱ است که ورودی‌ها متفاوت باشند؛ ۱ و ۰ متفاوت‌اند پس خروجی ۱ است."
        },
        {
          "q": "یک مدار منطقی با ۵ ورودی چند سطر در جدول درستی دارد؟",
          "options": [
            "۱۰",
            "۲۵",
            "۳۲",
            "۶۴"
          ],
          "answer": 2,
          "explanation": "تعداد سطرها ۲ به توان تعداد ورودی‌هاست: ۲^۵ = ۳۲ سطر."
        },
        {
          "q": "کدام گزینه دربارهٔ گیت‌های جهانی درست است؟",
          "options": [
            "AND و OR هر دو جهانی‌اند",
            "فقط NAND جهانی است و NOR نه",
            "هم NAND و هم NOR جهانی‌اند",
            "هیچ گیتی جهانی نیست"
          ],
          "answer": 2,
          "explanation": "هم NAND و هم NOR می‌توانند همهٔ گیت‌های دیگر را بسازند، پس هر دو جهانی‌اند."
        },
        {
          "q": "خروجی XNOR با ورودی‌های A=0 و B=0 چیست؟",
          "options": [
            "۰",
            "۱",
            "بستگی به ترتیب ورودی دارد",
            "تعریف نشده"
          ],
          "answer": 1,
          "explanation": "XNOR وارون XOR است؛ XOR با دو ورودی برابر ۰ می‌دهد، پس XNOR خروجی ۱ می‌دهد (برابری)."
        }
      ]
    },
    {
      "id": "arch-1",
      "subjectId": "arch",
      "week": 1,
      "order": 1,
      "title": "نمایش داده در کامپیوتر: دودویی، مکمل ۲ و IEEE 754",
      "subtitle": "از بیت و هگز تا اعداد علامت‌دار، ممیز شناور ۳۲ و ۶۴ بیتی، سرریز و کدهای متنی — زبان ماشین.",
      "minutes": 17,
      "tags": [
        "مکمل ۲",
        "IEEE 754",
        "سرریز",
        "دودویی"
      ],
      "objectives": [
        "عدد را بین دودویی، ده‌دهی و هگز تبدیل کنی",
        "عدد علامت‌دار را با مکمل ۲ بنویسی و بازهٔ آن را بگویی",
        "ساختار عدد ممیز شناور IEEE 754 را بشناسی",
        "تفاوت سرریز بی‌علامت و علامت‌دار را تشخیص بدهی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "معماری کامپیوتر با این سؤال شروع می‌شود: «کامپیوتر عدد و داده را چطور داخل خودش نگه می‌دارد؟» جواب، **دودویی** است: همه‌چیز با بیت‌های ۰ و ۱. در این درس عددها را از سه دید می‌بینیم: عدد صحیح بی‌علامت، عدد صحیح علامت‌دار با مکمل ۲، و عدد اعشاری شناور IEEE 754."
        },
        {
          "type": "analogy",
          "title": "هگز مثل کد رنگی",
          "text": "هر ۴ بیت را می‌شود با یک رقم هگز (۰ تا F) نشان داد، درست مثل اینکه هر ۴ خانهٔ پارکینگ را یک بلوک کنیم. آدرس‌ها و کدهای ماشین را به همین دلیل با هگز می‌نویسند: کوتاه‌تر و خواناتر می‌شود."
        },
        {
          "type": "h",
          "text": "دودویی و هگز"
        },
        {
          "type": "p",
          "text": "هر بیت جایگاهی با وزن توان ۲ دارد: از راست ۲^۰، ۲^۱، ۲^۲ و … . برای تبدیل دودویی به ده‌دهی، مجموع وزن بیت‌های ۱ را حساب می‌کنیم. برای هگز، بیت‌ها را از راست چهارتا چهارتا جدا می‌کنیم و هر چهارتا یک رقم هگز می‌شود (۰–۹ و A=۱۰، B=۱۱، C=۱۲، D=۱۳، E=۱۴، F=۱۵). مثلاً `1111 1010 = 0xFA`."
        },
        {
          "type": "h",
          "text": "اعداد علامت‌دار و مکمل ۲"
        },
        {
          "type": "p",
          "text": "برای نشان دادن عدد منفی، روش **مکمل ۲** استاندارد است: بیت پرارزش (MSB) علامت است (۰ مثبت، ۱ منفی) و برای منفی‌کردن یک عدد، همهٔ بیت‌ها را نقیض و بعد ۱ اضافه می‌کنیم. مثال ۴ بیتی: ۵ = `0101` → نقیض `1010` → +۱ = `1011` که ۵− است. مزیت بزرگ: جمع و تفریق یکی می‌شود و صفر فقط یک نمایش دارد (`0000`). در n بیت علامت‌دار، بازه از −۲^(n−1) تا ۲^(n−1)−۱ است؛ مثلاً برای ۸ بیت از −۱۲۸ تا ۱۲۷."
        },
        {
          "type": "table",
          "head": [
            "تعداد بیت",
            "بازهٔ بی‌علامت",
            "بازهٔ علامت‌دار (مکمل ۲)",
            "مثال"
          ],
          "rows": [
            [
              "۴",
              "۰ تا ۱۵",
              "−۸ تا ۷",
              "−۵ = 1011"
            ],
            [
              "۸",
              "۰ تا ۲۵۵",
              "−۱۲۸ تا ۱۲۷",
              "−۱ = 11111111"
            ],
            [
              "۱۶",
              "۰ تا ۶۵۵۳۵",
              "−۳۲۷۶۸ تا ۳۲۷۶۷",
              "−۱ = FFFF"
            ],
            [
              "۳۲",
              "۰ تا ۴٬۲۹۴٬۹۶۷٬۲۹۵",
              "−۲٬۱۴۷٬۴۸۳٬۶۴۸ تا ۲٬۱۴۷٬۴۸۳٬۶۴۷",
              "—"
            ]
          ]
        },
        {
          "type": "h",
          "text": "اعداد اعشاری: استاندارد IEEE 754"
        },
        {
          "type": "p",
          "text": "برای اعداد اعشاری، IEEE 754 سه بخش ذخیره می‌کند: **علامت (S)** یک بیت، **نما (Exponent)** و **مانتیس/معنادار (Mantissa/Significand)**. در دقت تک (Single، ۳۲ بیتی): ۱ بیت علامت + ۸ بیت نما (با بایاس ۱۲۷) + ۲۳ بیت مانتیس. در دقت مضاعف (Double، ۶۴ بیتی): ۱ + ۱۱ (بایاس ۱۰۲۳) + ۵۲. مانتیس یک ۱ پنهان دارد (نرمال‌شده) که ذخیره نمی‌شود؛ به همین دلیل دقت ۲۴ بیتی مؤثر داریم. مقدار واقعی: (−۱)^S × ۱٫M × ۲^(E−bias)."
        },
        {
          "type": "list",
          "items": [
            "**نما ۰ و مانتیس ۰:** عدد صفر (با علامت دلخواه).",
            "**نما ۰ و مانتیس غیرصفر:** عدد غیرنرمال‌شده (Denormal) نزدیک به صفر.",
            "**نما همه ۱:** بی‌نهایت (اگر مانتیس ۰) یا NaN (اگر مانتیس غیرصفر).",
            "**نکتهٔ دقت:** عدد ۰٫۱ در دودویی دقیق نیست؛ به همین خاطر جمع ۰٫۱ + ۰٫۲ در برنامه‌ها دقیقاً ۰٫۳ نمی‌شود."
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "در IEEE 754 تک: ۱ + ۸ + ۲۳ = ۳۲ بیت و بایاس ۱۲۷؛ در مضاعف: ۱ + ۱۱ + ۵۲ = ۶۴ بیت و بایاس ۱۰۲۳. مکمل ۲ یک نمایش یکتا برای صفر دارد و جمع/تفریق را یکی می‌کند. **سرریز (Overflow)** در بی‌علامت وقتی است که نقلی از بیت آخر بیرون بزند (Cout=1)؛ در علامت‌دار وقتی که دو هم‌علامت جمع شوند و نتیجه علامت مخالف بگیرد. **زیرریز (Underflow)** در ممیز شناور یعنی عدد از کوچک‌ترین عدد قابل نمایش هم کوچک‌تر شود."
        },
        {
          "type": "note",
          "text": "برای متن هم استاندارد داریم: ASCII هر کاراکتر را ۷ بیت (یک بایت با بیت ۰) کد می‌کند و فقط انگلیسی و چند نماد را پوشش می‌دهد؛ Unicode با UTF‑8/UTF‑16 همهٔ زبان‌ها را پوشش می‌دهد. در کنکور معماری، سؤال‌های تبدیل مبنا، بازهٔ مکمل ۲ و بیت‌های IEEE 754 پرتکرارترین‌ها هستند."
        }
      ],
      "terms": [
        {
          "fa": "مکمل ۲",
          "en": "Two’s Complement",
          "meaning": "روش نمایش اعداد علامت‌دار؛ نقیض همهٔ بیت‌ها به‌علاوهٔ یک. MSB علامت را نشان می‌دهد."
        },
        {
          "fa": "سرریز",
          "en": "Overflow",
          "meaning": "خارج شدن نتیجه از بازهٔ قابل نمایش؛ در علامت‌دار وقتی دو هم‌علامت نتیجهٔ با علامت مخالف بدهند."
        },
        {
          "fa": "ممیز شناور",
          "en": "Floating Point (IEEE 754)",
          "meaning": "نمایش اعداد اعشاری با علامت، نما و مانتیس؛ تک ۳۲ بیتی (۱+۸+۲۳) و مضاعف ۶۴ بیتی (۱+۱۱+۵۲)."
        },
        {
          "fa": "بایاس نما",
          "en": "Exponent Bias",
          "meaning": "عدد ثابتی که به نما اضافه می‌شود تا نماهای منفی هم مثبت ذخیره شوند؛ ۱۲۷ برای تک و ۱۰۲۳ برای مضاعف."
        },
        {
          "fa": "آسکی",
          "en": "ASCII",
          "meaning": "کد ۷ بیتی استاندارد برای کاراکترهای انگلیسی، ارقام و نمادها."
        }
      ],
      "goldenPoints": [
        "هر ۴ بیت = یک رقم هگز؛ F = ۱۵ = 1111.",
        "مکمل ۲: MSB علامت؛ بازهٔ n بیت: −۲^(n−1) تا ۲^(n−1)−۱.",
        "در مکمل ۲ صفر یکتا است و تفریق = جمع با مکمل ۲.",
        "IEEE 754 تک: ۱+۸+۲۳، بایاس ۱۲۷؛ مضاعف: ۱+۱۱+۵۲، بایاس ۱۰۲۳؛ یک ۱ پنهان در مانتیس.",
        "نما ۰ → صفر/غیرنرمال؛ نما همه ۱ → بی‌نهایت/NaN."
      ],
      "flashcards": [
        {
          "front": "بازهٔ اعداد علامت‌دار ۸ بیتی (مکمل ۲) چیست؟",
          "back": "از −۱۲۸ تا +۱۲۷ (یعنی −۲^۷ تا ۲^۷−۱)."
        },
        {
          "front": "IEEE 754 تک‌دقت چند بیت نما و چند بیت مانتیس دارد؟",
          "back": "۸ بیت نما (بایاس ۱۲۷) و ۲۳ بیت مانتیس؛ به‌اضافهٔ ۱ بیت علامت = ۳۲ بیت."
        },
        {
          "front": "چرا عدد ۰٫۱ در کامپیوتر دقیق ذخیره نمی‌شود؟",
          "back": "چون نمایش کسری در مبنای ۲ متناهی نیست؛ در ممیز شناور گرد می‌شود و خطای کوچک می‌ماند."
        },
        {
          "front": "در مکمل ۲ عدد −۱ در ۸ بیت چه نمایشی دارد؟",
          "back": "11111111 (نقیض ۰۰۰۰۰۰۰۱ = ۱۱۱۱۱۱۱۰ به‌اضافهٔ ۱)."
        },
        {
          "front": "سرریز علامت‌دار چه زمانی رخ می‌دهد؟",
          "back": "وقتی دو عدد هم‌علامت جمع شوند و نتیجه علامت مخالف بگیرد؛ مثلاً ۱۲۷ + ۱ در ۸ بیت می‌شود −۱۲۸."
        },
        {
          "front": "نما (Exponent) در IEEE 754 اگر همهٔ بیت‌هایش ۱ باشد چه معنایی دارد؟",
          "back": "اگر مانتیس صفر باشد بی‌نهایت؛ اگر غیرصفر باشد NaN (نه یک عدد)."
        }
      ],
      "quiz": [
        {
          "q": "بازهٔ عددهای علامت‌دار ۱۶ بیتی با مکمل ۲ کدام است؟",
          "options": [
            "−۳۲۷۶۷ تا ۳۲۷۶۷",
            "−۳۲۷۶۸ تا ۳۲۷۶۷",
            "۰ تا ۶۵۵۳۵",
            "−۶۵۵۳۵ تا ۶۵۵۳۵"
          ],
          "answer": 1,
          "explanation": "بازهٔ n بیتی مکمل ۲ از −۲^(n−1) تا ۲^(n−1)−۱ است؛ برای ۱۶ بیت −۳۲۷۶۸ تا ۳۲۷۶۷."
        },
        {
          "q": "عدد باینری 1010 در مکمل ۲ چهار بیتی چه عددی است؟",
          "options": [
            "+۱۰",
            "−۶",
            "−۵",
            "+۶"
          ],
          "answer": 1,
          "explanation": "MSB=1 پس منفی است؛ ۱۰۱۰ = نقیض ۰۱۰۱ + ۱ → عدد ۶−. مقدار ده‌دهی بی‌علامت ۱۰ است؛ با علامت −۱۶+۲ = −۶."
        },
        {
          "q": "در عدد ممیز شناور IEEE 754 تک‌دقت، ترتیب بخش‌ها از چپ به راست کدام است؟",
          "options": [
            "مانتیس، نما، علامت",
            "علامت، نما، مانتیس",
            "نما، علامت، مانتیس",
            "علامت، مانتیس، نما"
          ],
          "answer": 1,
          "explanation": "استاندارد IEEE 754: یک بیت علامت، بعد ۸ بیت نما، بعد ۲۳ بیت مانتیس."
        },
        {
          "q": "تفریق دو عدد علامت‌دار در پردازنده چگونه انجام می‌شود؟",
          "options": [
            "با مدار تفریق جداگانه",
            "با گرفتن مکمل ۲ عدد دوم و جمع‌کردن",
            "با ضرب در منفی یک",
            "با شیفت دادن عدد دوم"
          ],
          "answer": 1,
          "explanation": "A − B = A + مکمل۲(B)؛ به همین دلیل یک جمع‌کننده هم جمع و هم تفریق را انجام می‌دهد."
        },
        {
          "q": "کدام گزینه دربارهٔ مکمل ۲ درست نیست؟",
          "options": [
            "صفر فقط یک نمایش دارد",
            "جمع و تفریق را یکپارچه می‌کند",
            "بیت پرارزش علامت است",
            "عدد ۸ بیتی ۱۰۰۰۰۰۰۰ برابر +۱۲۸ است"
          ],
          "answer": 3,
          "explanation": "۱۰۰۰۰۰۰۰ در مکمل ۲ برابر −۱۲۸ است؛ چون بیت پرارزش ۱ یعنی منفی و بازهٔ مثبت تا ۱۲۷ است. بقیهٔ گزینه‌ها درست‌اند."
        }
      ]
    },
    {
      "id": "dsa-1",
      "subjectId": "dsa",
      "week": 1,
      "order": 1,
      "title": "ساختمان داده چیست؟ آرایه، پشته و صف",
      "subtitle": "ظرف و چیدمان داده‌ها: آرایه، پشته (LIFO)، صف (FIFO) و یک آشنایی ساده با Big-O.",
      "minutes": 14,
      "objectives": [
        "بگویی ساختمان داده چیست و چرا انتخاب آن مهم است",
        "آرایه و نحوهٔ دسترسی با اندیس را توضیح بدهی",
        "تفاوت پشته (LIFO) و صف (FIFO) را با مثال روزمره بگویی",
        "مفهوم پیچیدگی زمانی O(1)، O(n)، O(log n) و O(n²) را بشناسی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "در نام این درس دو کلمه هست: **ساختمان داده (Data Structure)** و **الگوریتم (Algorithm)**. اگر الگوریتم را «دستور پخت» بگیریم، ساختمان داده «ظرف و چیدمان مواد» است. اگر مواد را بی‌نظم بریزی، حتی بهترین دستور پخت هم کند می‌شود."
        },
        {
          "type": "analogy",
          "title": "آشپزخانه",
          "text": "تصور کن در آشپزخانه می‌خواهی سریع یک ادویه پیدا کنی. اگر ادویه‌ها در قفسه‌های برچسب‌دار باشند (ساختمان دادهٔ خوب) در یک لحظه پیدایش می‌کنی؛ اگر همه در یک کیسهٔ گره‌خورده ریخته باشند، باید کل کیسه را بگردی (ساختمان دادهٔ بد)."
        },
        {
          "type": "h",
          "text": "ساختمان داده چیست؟"
        },
        {
          "type": "p",
          "text": "**ساختمان داده** روش ذخیره و سازمان‌دهی داده‌ها در حافظه است طوری که بتوانیم عملیات لازم (دسترسی، جست‌وجو، درج، حذف) را **کارآمد** انجام دهیم. انتخاب درست، برنامه را سریع و کم‌حافظه می‌کند."
        },
        {
          "type": "h",
          "text": "آرایه (Array): ردیفی از خانه‌های پشت‌سرهم"
        },
        {
          "type": "p",
          "text": "**آرایه** مجموعه‌ای از خانه‌های هم‌نوع است که در حافظه **پشت سر هم** قرار گرفته‌اند و با یک نام شناخته می‌شوند. هر خانه یک **اندیس (Index)** دارد (معمولاً از صفر شروع می‌شود). دسترسی به خانه دلخواه با اندیس، در یک قدم انجام می‌شود؛ چون فاصلهٔ هر خانه از اول آرایه ثابت است. ولی اندازهٔ آرایه معمولاً ثابت است و اگر وسط آن یک عضو را درج یا حذف کنی، باید بقیه را جابه‌جا کنی."
        },
        {
          "type": "list",
          "items": [
            "دسترسی به خانه با اندیس: خیلی سریع (O(1)).",
            "جست‌وجوی یک مقدار در آرایهٔ نامرتب: باید خانه‌ها را یکی‌یکی دید (O(n)).",
            "درج یا حذف در میانه: باید بقیه را کنار زد (O(n)).",
            "اندازه: معمولاً ثابت."
          ]
        },
        {
          "type": "h",
          "text": "پشته (Stack): آخرین ورودی، اولین خروجی"
        },
        {
          "type": "p",
          "text": "**پشته** مثل دستهٔ بشقاب‌های روی هم است: هر بشقاب تازه را روی دسته می‌گذاری و برای برداشتن فقط بشقاب رویی را برمی‌داری. به این ترتیب **LIFO** می‌گویند: Last In, First Out (آخرین ورودی، اولین خروجی)."
        },
        {
          "type": "list",
          "items": [
            "**push:** افزودن به بالای پشته.",
            "**pop:** برداشتن از بالای پشته.",
            "**peek / top:** دیدن عنصر بالایی بدون برداشتن آن.",
            "**کاربردها:** دکمهٔ Undo در نرم‌افزارها، تاریخچهٔ برگشت مرورگر، **پشتهٔ فراخوانی (Call Stack)** برای اجرای تابع‌ها، ارزیابی عبارت‌های ریاضی و تبدیل‌های آن‌ها."
          ]
        },
        {
          "type": "h",
          "text": "صف (Queue): اولین ورودی، اولین خروجی"
        },
        {
          "type": "p",
          "text": "**صف** مثل صف نان‌فروشی است: نفر اول صف، اول از همه نوبتش می‌شود و تازه‌واردها به آخر صف می‌روند. به این ترتیب **FIFO** می‌گویند: First In, First Out (اولین ورودی، اولین خروجی)."
        },
        {
          "type": "list",
          "items": [
            "**enqueue:** افزودن به انتهای صف (عقب صف).",
            "**dequeue:** حذف از ابتدای صف (جلو صف).",
            "**front / rear:** دسترسی به عنصر جلو یا عقب بدون حذف.",
            "**کاربردها:** صف چاپگر (اولین سند اول چاپ می‌شود)، زمان‌بندی پردازنده (صف آماده)، صف پیام‌ها، مدیریت ورودی/خروجی."
          ]
        },
        {
          "type": "h",
          "text": "انواع دیگر صف"
        },
        {
          "type": "list",
          "items": [
            "**صف حلقوی (Circular Queue):** وقتی از انتها جا نیست، از خانه‌های خالی اول دوباره استفاده می‌کند؛ مثل صندلی‌های چرخشی دور میز.",
            "**صف دوطرفه (Deque):** درج و حذف از هر دو سر ممکن است.",
            "**صف اولویت‌دار (Priority Queue):** هر عضو اولویت دارد و عضو با بالاترین اولویت زودتر خارج می‌شود؛ پایهٔ ساختمان داده هیپ (Heap)."
          ]
        },
        {
          "type": "h",
          "text": "یک نگاه ساده به پیچیدگی زمانی (Big-O)"
        },
        {
          "type": "p",
          "text": "می‌خواهیم بفهمیم وقتی حجم داده بیشتر می‌شود، کار چقدر کندتر می‌شود؛ به این «مرتبهٔ رشد» یا **پیچیدگی زمانی (Time Complexity)** می‌گوییم:"
        },
        {
          "type": "table",
          "head": [
            "نماد",
            "نام",
            "به زبان ساده",
            "مثال"
          ],
          "rows": [
            [
              "O(1)",
              "ثابت",
              "مهم نیست داده‌ها چقدر زیاد شوند؛ همیشه یک قدم",
              "دسترسی به خانهٔ آرایه با اندیس"
            ],
            [
              "O(log n)",
              "لگاریتمی",
              "هر بار مسئله نصف می‌شود؛ خیلی سریع",
              "جست‌وجوی دودویی"
            ],
            [
              "O(n)",
              "خطی",
              "یک بار روی همهٔ داده‌ها می‌گردیم",
              "جست‌وجوی خطی در آرایه"
            ],
            [
              "O(n²)",
              "درجه‌دو",
              "با هر جفت داده کار می‌کنیم؛ با بزرگ شدن داده خیلی کند می‌شود",
              "مرتب‌سازی حبابی، انتخابی، درجی"
            ]
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "پشته = LIFO = بشقاب روی هم = push/pop. صف = FIFO = صف نان = enqueue/dequeue. آرایه دسترسی سریع با اندیس دارد ولی اندازه ثابت و درج در میانه‌اش کند است. صف اولویت‌دار عضو با اولویت بالاتر را زودتر خارج می‌کند."
        }
      ],
      "terms": [
        {
          "fa": "ساختمان داده",
          "en": "Data Structure",
          "meaning": "روش ذخیره و سازمان‌دهی داده‌ها در حافظه برای انجام کارآمد عملیات."
        },
        {
          "fa": "آرایه",
          "en": "Array",
          "meaning": "خانه‌های هم‌نوع و پشت‌سرهم با یک نام؛ دسترسی به هر خانه با اندیس سریع است."
        },
        {
          "fa": "اندیس",
          "en": "Index",
          "meaning": "شمارهٔ موقعیت هر خانهٔ آرایه؛ معمولاً از صفر شروع می‌شود."
        },
        {
          "fa": "پشته",
          "en": "Stack",
          "meaning": "ساختمان دادهٔ LIFO (آخرین ورودی، اولین خروجی) با عملیات push و pop."
        },
        {
          "fa": "LIFO",
          "en": "Last In, First Out",
          "meaning": "قاعدهٔ پشته: آخرین عنصری که وارد شد، اولین عنصری است که خارج می‌شود."
        },
        {
          "fa": "صف",
          "en": "Queue",
          "meaning": "ساختمان دادهٔ FIFO (اولین ورودی، اولین خروجی) با عملیات enqueue و dequeue."
        },
        {
          "fa": "FIFO",
          "en": "First In, First Out",
          "meaning": "قاعدهٔ صف: اولین عنصری که وارد شد، اولین عنصری است که خارج می‌شود."
        },
        {
          "fa": "صف اولویت‌دار",
          "en": "Priority Queue",
          "meaning": "صفی که هر عضو اولویت دارد و عضو با اولویت بالاتر زودتر خارج می‌شود."
        },
        {
          "fa": "پیچیدگی زمانی",
          "en": "Time Complexity",
          "meaning": "سنجش اینکه زمان اجرای الگوریتم با بزرگ شدن داده چطور رشد می‌کند (Big-O)."
        }
      ],
      "goldenPoints": [
        "ساختمان داده = چیدمان ظرف داده؛ الگوریتم = دستور پخت.",
        "آرایه: خانه‌های پشت‌سرهم، دسترسی به اندیس O(1)، درج/حذف در میانه O(n).",
        "پشته (Stack) = LIFO = بشقاب روی هم = push / pop؛ کاربرد: Undo، Call Stack.",
        "صف (Queue) = FIFO = صف نان = enqueue / dequeue؛ کاربرد: صف چاپگر، صف آمادهٔ پردازنده.",
        "صف اولویت‌دار: عضو با اولویت بالاتر زودتر خارج می‌شود (پایهٔ هیپ).",
        "Big-O: O(1) ثابت، O(log n) هر بار نصف، O(n) خطی، O(n²) درجه‌دو."
      ],
      "flashcards": [
        {
          "front": "پشته (Stack) چیست و از کدام قاعده پیروی می‌کند؟",
          "back": "ساختمان دادهٔ LIFO (آخرین ورودی، اولین خروجی)؛ مثل دستهٔ بشقاب روی هم. عملیات‌اش push (افزودن به بالا) و pop (برداشتن از بالا) است."
        },
        {
          "front": "صف (Queue) چیست و از کدام قاعده پیروی می‌کند؟",
          "back": "ساختمان دادهٔ FIFO (اولین ورودی، اولین خروجی)؛ مثل صف نان‌فروشی. با enqueue به ته صف اضافه و با dequeue از جلو حذف می‌شود."
        },
        {
          "front": "چرا دسترسی به خانهٔ آرایه با اندیس سریع است؟",
          "back": "چون خانه‌های آرایه در حافظه پشت سر هم‌اند و با محاسبهٔ یک فاصلهٔ ثابت از اول آرایه، آدرس خانه مستقیماً پیدا می‌شود (O(1))."
        },
        {
          "front": "دو کاربرد مهم پشته در برنامه‌نویسی نام ببر.",
          "back": "پشتهٔ فراخوانی توابع (Call Stack) برای برگشت از تابع‌ها؛ و دکمهٔ Undo / تاریخچهٔ مرورگر برای برگشت به عقب."
        },
        {
          "front": "صف اولویت‌دار (Priority Queue) با صف معمولی چه تفاوتی دارد؟",
          "back": "در صف معمولی نوبت به ترتیب ورود است؛ در صف اولویت‌دار هر عضو اولویت دارد و عضو با بالاترین اولویت زودتر خارج می‌شود."
        },
        {
          "front": "مرتبهٔ رشد O(log n) یعنی چه؟",
          "back": "با هر مرحله مسئله نصف می‌شود؛ مثلاً در جست‌وجوی دودویی هر بار نیمی از داده‌ها کنار می‌رود. خیلی سریع‌تر از O(n) و O(n²) است."
        }
      ],
      "quiz": [
        {
          "q": "کدام ساختمان داده بر اساس قاعدهٔ LIFO (آخرین ورودی، اولین خروجی) کار می‌کند؟",
          "options": [
            "صف (Queue)",
            "پشته (Stack)",
            "آرایه (Array)",
            "صف اولویت‌دار"
          ],
          "answer": 1,
          "explanation": "پشته مثل دستهٔ بشقاب است؛ آخرین بشقابی که گذاشته شده، اول برداشته می‌شود. صف FIFO است."
        },
        {
          "q": "در یک صف (Queue)، عنصر جدید با کدام عملیات اضافه می‌شود؟",
          "options": [
            "push در ابتدای صف",
            "pop از انتهای صف",
            "enqueue به انتهای صف",
            "peek از وسط صف"
          ],
          "answer": 2,
          "explanation": "در صف، enqueue عنصر را به انتهای صف (عقب) اضافه می‌کند و dequeue عنصر را از ابتدای صف (جلو) خارج می‌کند."
        },
        {
          "q": "کدام گزینه دربارهٔ آرایه درست است؟",
          "options": [
            "دسترسی به هر خانه با اندیس بسیار سریع است",
            "اندازهٔ آرایه همیشه در زمان اجرا تغییر می‌کند",
            "درج در میانهٔ آرایه هیچ هزینه‌ای ندارد",
            "خانه‌های آرایه لزوماً پشت سر هم نیستند"
          ],
          "answer": 0,
          "explanation": "خانه‌های آرایه پشت سر هم‌اند، پس آدرس هر خانه با اندیس مستقیماً محاسبه می‌شود و دسترسی O(1) است؛ ولی درج در میانه نیاز به جابه‌جایی دارد."
        },
        {
          "q": "دکمهٔ Undo در یک برنامه و پشتهٔ فراخوانی توابع (Call Stack) از کدام ساختمان داده استفاده می‌کنند؟",
          "options": [
            "صف",
            "پشته",
            "آرایه",
            "درخت فاقد ریشه"
          ],
          "answer": 1,
          "explanation": "آخرین کاری که انجام شده (آخرین ورودی) باید اول برگردانده شود؛ این رفتار LIFO پشته است."
        },
        {
          "q": "کدام گزینه ترتیب درستی از سریع به کند دارد (وقتی حجم داده بزرگ می‌شود)؟",
          "options": [
            "O(n²) < O(n) < O(log n) < O(1)",
            "O(1) < O(log n) < O(n) < O(n²)",
            "O(1) < O(n) < O(log n) < O(n²)",
            "O(log n) < O(1) < O(n²) < O(n)"
          ],
          "answer": 1,
          "explanation": "O(1) ثابت و سریع‌ترین است؛ O(log n) هر بار نصف می‌شود؛ O(n) خطی است و O(n²) با بزرگ شدن داده خیلی کند می‌شود."
        }
      ],
      "tags": [
        "پشته",
        "صف",
        "LIFO و FIFO",
        "مرورها"
      ]
    },
    {
      "id": "en-1",
      "subjectId": "en",
      "week": 1,
      "order": 1,
      "title": "ساختار جمله و واژگان پایهٔ فناوری اطلاعات",
      "subtitle": "Subject + Verb + Object، اجزای کلام و پرکاربردترین واژه‌های IT با معنی فارسی.",
      "minutes": 12,
      "objectives": [
        "ترتیب اصلی جملهٔ انگلیسی (فاعل + فعل + مفعول) را بشناسی",
        "اجزای کلام (اسم، فعل، صفت، قید و ...) را تشخیص بدهی",
        "واژگان پایهٔ فناوری اطلاعات را با معنی فارسی بگویی",
        "با ترکیب واژه‌های ساده، معنی واژه‌های مرکب را حدس بزنی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "درس‌نامهٔ **زبان عمومی و تخصصی** در کنکور ارشد کامپیوتر ضریب ۱ دارد، اما همین ضریب کم می‌تواند تراز شما را جابه‌جا کند. خبر خوب این است که زبان، برخلاف اسمش، یک مهارت «قاعده‌مند» است: با یاد گرفتن چند ساختار و واژهٔ پرتکرار خیلی سریع پیشرفت می‌کنی."
        },
        {
          "type": "h",
          "text": "ساختار پایهٔ جملهٔ انگلیسی: فاعل + فعل + مفعول"
        },
        {
          "type": "p",
          "text": "در فارسی معمولاً فعل آخر جمله می‌آید («سارا کتاب را خواند»)، ولی در انگلیسی فعل بعد از فاعل می‌آید: **Subject + Verb + Object**. مثال: `Sara reads the book.` (سارا کتاب را می‌خواند). این ترتیب، ستون اصلی جملهٔ انگلیسی است؛ با همین یک قاعده می‌توانی نقش کلمه‌ها را در جملات ساده تشخیص بدهی."
        },
        {
          "type": "table",
          "head": [
            "نقش",
            "انگلیسی",
            "مثال",
            "توضیح"
          ],
          "rows": [
            [
              "فاعل",
              "Subject",
              "The computer",
              "چه کسی/چه چیزی کار را انجام می‌دهد"
            ],
            [
              "فعل",
              "Verb",
              "processes",
              "کار اصلی جمله چیست"
            ],
            [
              "مفعول",
              "Object",
              "the data",
              "کار روی چه چیزی انجام می‌شود"
            ]
          ]
        },
        {
          "type": "h",
          "text": "اجزای کلام (Parts of Speech)"
        },
        {
          "type": "list",
          "items": [
            "**اسم (Noun):** نام شخص، چیز یا مفهوم؛ مثل computer، processor، data.",
            "**فعل (Verb):** انجام دادن کار یا بودن؛ مثل run، process، store.",
            "**صفت (Adjective):** ویژگی چیزی را می‌گوید؛ مثل fast, reliable, secure.",
            "**قید (Adverb):** چگونگی انجام کار را می‌گوید؛ مثل quickly، automatically.",
            "**ضمیر (Pronoun):** جای اسم می‌نشیند؛ مثل it، they، we.",
            "**حرف اضافه (Preposition):** رابطهٔ کلمه‌ها با هم؛ مثل in، on، with، from.",
            "**حرف ربط (Conjunction):** کلمه‌ها یا جمله‌ها را وصل می‌کند؛ مثل and، but، because."
          ]
        },
        {
          "type": "h",
          "text": "واژگان پایهٔ فناوری اطلاعات (باید حفظ باشند)"
        },
        {
          "type": "table",
          "head": [
            "انگلیسی",
            "فارسی",
            "انگلیسی",
            "فارسی"
          ],
          "rows": [
            [
              "Hardware",
              "سخت‌افزار",
              "Software",
              "نرم‌افزار"
            ],
            [
              "Input",
              "ورودی",
              "Output",
              "خروجی"
            ],
            [
              "Data",
              "داده",
              "Information",
              "اطلاعات"
            ],
            [
              "Device",
              "دستگاه",
              "Program",
              "برنامه"
            ],
            [
              "Application",
              "برنامهٔ کاربردی",
              "Operating System",
              "سیستم‌عامل"
            ],
            [
              "Memory",
              "حافظهٔ اصلی",
              "Storage",
              "ذخیره‌سازی"
            ],
            [
              "Cache",
              "حافظهٔ نهان",
              "Register",
              "ثبات"
            ],
            [
              "Algorithm",
              "الگوریتم",
              "Compiler",
              "کامپایلر"
            ],
            [
              "User",
              "کاربر",
              "Interface",
              "رابط"
            ],
            [
              "Processor (CPU)",
              "پردازنده",
              "Security",
              "امنیت"
            ]
          ]
        },
        {
          "type": "h",
          "text": "واژه‌های مرکب: دو کلمه، یک معنی تازه"
        },
        {
          "type": "list",
          "items": [
            "hard + ware ← Hardware (سخت‌افزار)",
            "soft + ware ← Software (نرم‌افزار)",
            "key + board ← Keyboard (صفحه‌کلید)",
            "pass + word ← Password (گذرواژه)",
            "fire + wall ← Firewall (دیوار آتش نرم‌افزاری)",
            "user + name ← Username (نام کاربری)",
            "key + word ← Keyword (کلیدواژه)",
            "inter + face ← Interface (رابط — چیزِ بین دو چیز)",
            "note + book ← Notebook (دفترچهٔ یادداشت)",
            "down + load / up + load ← Download / Upload (بارگیری / بارگذاری)"
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "ترتیب جمله: Subject + Verb + Object. در سؤالات واژگان، گزینه‌ها را در جای خالی جمله بگذار و ببین کدام معنی درست می‌دهد. واژه‌های جدول بالا را خوب مرور کن؛ پایهٔ خیلی از سؤال‌های تخصصی همین‌ها هستند."
        }
      ],
      "terms": [
        {
          "fa": "فاعل",
          "en": "Subject",
          "meaning": "انجام‌دهندهٔ کار در جمله؛ معمولاً قبل از فعل می‌آید."
        },
        {
          "fa": "فعل",
          "en": "Verb",
          "meaning": "کلمه‌ای که کار یا حالت را نشان می‌دهد؛ مثل process یا store."
        },
        {
          "fa": "مفعول",
          "en": "Object",
          "meaning": "چیزی که کار روی آن انجام می‌شود؛ بعد از فعل می‌آید."
        },
        {
          "fa": "اسم",
          "en": "Noun",
          "meaning": "نام شخص، چیز یا مفهوم؛ مثل computer و processor."
        },
        {
          "fa": "صفت",
          "en": "Adjective",
          "meaning": "کلمه‌ای که ویژگی را می‌گوید؛ مثل fast و reliable."
        },
        {
          "fa": "قید",
          "en": "Adverb",
          "meaning": "چگونگی انجام کار را می‌گوید؛ مثل quickly و automatically."
        },
        {
          "fa": "سخت‌افزار",
          "en": "Hardware",
          "meaning": "بخش‌های فیزیکی کامپیوتر؛ مثل CPU، حافظه و صفحه‌نمایش."
        },
        {
          "fa": "نرم‌افزار",
          "en": "Software",
          "meaning": "برنامه‌ها و دستورهایی که به کامپیوتر می‌گویند چه کند."
        },
        {
          "fa": "ورودی / خروجی",
          "en": "Input / Output",
          "meaning": "داده‌ای که وارد کامپیوتر می‌شود / نتیجه‌ای که از آن بیرون می‌آید."
        },
        {
          "fa": "حافظه",
          "en": "Memory",
          "meaning": "حافظهٔ اصلی (RAM) که داده و برنامهٔ در حال اجرا در آن قرار دارد."
        }
      ],
      "goldenPoints": [
        "ترتیب اصلی جملهٔ انگلیسی: فاعل (Subject) + فعل (Verb) + مفعول (Object).",
        "اجزای کلام: اسم، فعل، صفت، قید، ضمیر، حرف اضافه، حرف ربط.",
        "Hardware = سخت‌افزار؛ Software = نرم‌افزار؛ Input/Output = ورودی/خروجی.",
        "Memory = حافظهٔ اصلی؛ Storage = ذخیره‌سازی؛ Device = دستگاه.",
        "واژه‌های مرکب مثل Firewall، Password و Keyboard از دو کلمهٔ ساده ساخته شده‌اند.",
        "Application = برنامهٔ کاربردی؛ Operating System = سیستم‌عامل؛ Interface = رابط."
      ],
      "flashcards": [
        {
          "front": "ترتیب اصلی جمله در انگلیسی چیست؟",
          "back": "Subject (فاعل) + Verb (فعل) + Object (مفعول)؛ مثل: The computer processes the data."
        },
        {
          "front": "معنی Hardware و Software چیست؟",
          "back": "Hardware = سخت‌افزار (بخش‌های فیزیکی کامپیوتر)؛ Software = نرم‌افزار (برنامه‌ها و دستورها)."
        },
        {
          "front": "معنی واژه‌های Input و Output و Device چیست؟",
          "back": "Input = ورودی؛ Output = خروجی؛ Device = دستگاه."
        },
        {
          "front": "در جملهٔ «The firewall blocks dangerous traffic»، فاعل و فعل کدام‌اند؟",
          "back": "فاعل: The firewall (دیوار آتش)؛ فعل: blocks (مسدود می‌کند)؛ مفعول: dangerous traffic (ترافیک خطرناک)."
        },
        {
          "front": "صفت (Adjective) و قید (Adverb) چه تفاوتی دارند؟",
          "back": "صفت ویژگی اسم را می‌گوید (fast processor = پردازندهٔ سریع)؛ قید چگونگی انجام فعل را (runs fast = سریع اجرا می‌شود)."
        },
        {
          "front": "معنی Storage و Memory را بگو.",
          "back": "Storage = ذخیره‌سازی (دیسک و ...)؛ Memory = حافظهٔ اصلی (RAM)."
        }
      ],
      "quiz": [
        {
          "q": "ترتیب اصلی جمله در زبان انگلیسی کدام است؟",
          "options": [
            "Verb + Subject + Object",
            "Subject + Verb + Object",
            "Object + Verb + Subject",
            "Subject + Object + Verb"
          ],
          "answer": 1,
          "explanation": "در انگلیسی برخلاف فارسی، فعل بعد از فاعل می‌آید: فاعل + فعل + مفعول؛ مثل: The CPU processes the data."
        },
        {
          "q": "کدام کلمه یک «اسم (Noun)» است؟",
          "options": [
            "quickly",
            "run",
            "data",
            "with"
          ],
          "answer": 2,
          "explanation": "data (داده) اسم است؛ quickly قید، run فعل و with حرف اضافه است."
        },
        {
          "q": "معنی کلمهٔ «Storage» کدام است؟",
          "options": [
            "پردازنده",
            "ذخیره‌سازی",
            "چاپگر",
            "رابط"
          ],
          "answer": 1,
          "explanation": "Storage یعنی ذخیره‌سازی (مثل هارد دیسک و حافظه‌های پایدار)؛ Processor = پردازنده، Printer = چاپگر و Interface = رابط."
        },
        {
          "q": "در جملهٔ «The firewall blocks dangerous traffic»، کدام کلمه فعل است؟",
          "options": [
            "firewall",
            "blocks",
            "dangerous",
            "traffic"
          ],
          "answer": 1,
          "explanation": "blocks (مسدود می‌کند) فعل جمله است؛ firewall فاعل، dangerous صفت و traffic مفعول است."
        },
        {
          "q": "معنی واژهٔ مرکب «Interface» با توجه به بخش‌هایش چیست؟",
          "options": [
            "دیوار آتش",
            "فاصله بین دو چیز — رابط",
            "بارگیری",
            "نام کاربری"
          ],
          "answer": 1,
          "explanation": "inter (بین) + face (چهره/رو) ← چیزی که بین دو طرف قرار می‌گیرد؛ یعنی رابط. Firewall دیوار آتش، Download بارگیری و Username نام کاربری است."
        }
      ],
      "tags": [
        "واژگان پایه",
        "اجزای جمله",
        "SVO",
        "واژه‌های مرکب"
      ]
    },
    {
      "id": "toc-1",
      "subjectId": "toc",
      "week": 2,
      "order": 1,
      "title": "زبان‌ها و ماشین‌های متناهی: DFA از صفر",
      "subtitle": "الفبا، رشته، زبان، عملیات روی زبان‌ها و ماشین حالت قطعی (DFA) با مثال‌های ساده و قابل‌فهم.",
      "minutes": 17,
      "tags": [
        "DFA",
        "زبان منظم",
        "ماشین حالت",
        "الفبا و رشته"
      ],
      "objectives": [
        "مفاهیم الفبا، رشته، طول و زبان را تعریف کنی",
        "عملیات اتحاد، الحاق، ستاره (بستار کلینی) و مکمل را روی زبان‌ها انجام بدهی",
        "ساختار پنج‌جزئی DFA را بشناسی و کار آن را توضیح بدهی",
        "برای زبان‌های ساده مثل «تعداد زوج ۱ها» یا «رشته‌های مختوم به 01» DFA طراحی کنی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "نظریه زبان‌ها شاید اسمش ترسناک باشد، ولی با یک ایدهٔ ساده شروع می‌شود: کامپیوتر برای فهمیدن یا پردازش یک رشته، باید **آن را حرف‌به‌حرف بخواند و یادش بماند تا کجا آمده**. ساده‌ترین مدل این کار، **ماشین حالت متناهی (DFA)** است: یک ماشین با چند حالت مشخص که با هر حرف به یک حالت بعدی می‌رود. اگر در پایان رشته در حالت پایانی باشد، رشته **پذیرفته** می‌شود."
        },
        {
          "type": "analogy",
          "title": "چراغ اتاق با کلیدهای متعدد",
          "text": "فرض کن یک اتاق دو حالت دارد: «چراغ روشن» و «چراغ خاموش». هر بار کلید را بزنی، حالت عوض می‌شود. حالا اگر بخواهی بدانی بعد از چند بار زدن کلید، چراغ روشن است یا خاموش، فقط به **حالت فعلی** و **تعداد زوج یا فرد بودن کلیدها** نیاز داری. DFA هم دقیقاً همان دو حالت را دارد و با هر ورودی جابه‌جا می‌شود."
        },
        {
          "type": "h",
          "text": "الفبا، رشته و زبان"
        },
        {
          "type": "list",
          "items": [
            "**الفبا (Σ):** مجموعهٔ متناهی از نمادها؛ مثل `Σ = {a, b}` یا `Σ = {0, 1}`.",
            "**رشته:** دنباله‌ای از نمادهای الفبا با طول متناهی؛ مثل `0101`. **رشتهٔ تهی ε** طول صفر دارد.",
            "**طول رشته |w|:** تعداد نمادهای آن؛ |0101| = ۴ و |ε| = ۰.",
            "**مرتبه و توان:** Σ* همهٔ رشته‌های ساخته‌شده از Σ (با طول دلخواه، شامل ε)؛ Σ+ همه جز ε.",
            "**زبان:** هر زیرمجموعه از Σ*؛ مثلاً L = { w ∈ {0,1}* | تعداد ۱های w زوج است }."
          ]
        },
        {
          "type": "p",
          "text": "چهار عملیات اصلی روی زبان‌ها: **اتحاد** (L₁ ∪ L₂ = رشته‌هایی که در یکی از دو زبان‌اند)، **الحاق** (L₁·L₂ = چسباندن یک رشته از اولی به یک رشته از دومی)، **بستار کلینی** (L* = صفر یا چند بار تکرار رشته‌های L؛ همیشه ε را دارد) و **بستار مثبت** (L+ = یک یا چند بار، بدون ε). **مکمل** هم Σ* منهای L است و **معکوس (Reverse)** یعنی رشته را از آخر به اول بنویسی."
        },
        {
          "type": "h",
          "text": "ماشین حالت متناهی قطعی (DFA)"
        },
        {
          "type": "p",
          "text": "DFA با پنج جزء تعریف می‌شود: `M = (Q, Σ, δ, q0, F)`؛ Q مجموعهٔ حالت‌ها، Σ الفبا، δ تابع انتقال (حالت × نماد → یک حالت)، q0 حالت شروع و F مجموعهٔ حالت‌های پایانی. کلمهٔ کلیدی **قطعی (Deterministic)** است: برای هر حالت و هر نماد، **دقیقاً یک** انتقال داریم؛ هیچ حدس و انتخابی نیست. پذیرش یعنی: از q0 شروع کن، حرف‌به‌حرف δ را اجرا کن؛ اگر پس از پایان کل رشته در حالتی از F باشیم، رشته پذیرفته است."
        },
        {
          "type": "steps",
          "items": [
            "برای زبان «تعداد ۱های رشتهٔ دودویی زوج باشد»: دو حالت q0 (زوج) و q1 (فرد). q0 حالت شروع و پایانی است.",
            "از q0 با ۰ می‌مانیم q0؛ با ۱ می‌رویم q1.",
            "از q1 با ۰ می‌مانیم q1؛ با ۱ برمی‌گردیم q0.",
            "رشتهٔ ۱۰۱۱: q0 →(1) q1 →(0) q1 →(1) q0 →(1) q1؛ در q1 تمام شد که پایانی نیست، پس رد می‌شود (سه تا ۱، فرد).",
            "رشتهٔ ۱۱: q0 → q1 → q0؛ در حالت پایانی تمام شد، پس پذیرفته می‌شود."
          ]
        },
        {
          "type": "p",
          "text": "مثال دوم: زبان «رشته‌های باینری که به 01 ختم می‌شوند». به چهار حالت نیاز داریم: q0 (شروع/چیزی ندیده)، q1 (آخرین نماد 0 بود)، q2 (آخرین دو نماد 01 بود = پایانی)، q3 (شکست/غیرقابل بازگشت). از q0 با 0 → q1، با 1 → q0؛ از q1 با 0 → q1، با 1 → q2؛ از q2 با 0 → q1، با 1 → q0؛ از q3 بیرون نمی‌رویم. حالت q3 برای این زبان خاص لازم نیست چون با هر دو نماد می‌شود دوباره به مسیر برگشت؛ ولی در حالت کلی برای «قسم خورده‌ایم» لازم است."
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "تعداد حالت‌های DFA برای «تعداد ۰ها مضرب k» می‌شود k حالت (شمارش پیمانهٔ k)؛ برای «تعداد ۱ها زوج» فقط ۲ حالت. زبان رشته‌های تهی‌پذیر (به ε ختم‌شونده) هم فرق دارد: «مختوم به 0» یعنی حداقل یک نماد و آخرش ۰؛ «شامل 0» یعنی در هر جای رشته ۰ وجود دارد. در DFA هیچ انتقالی وجود ندارد که با یک نماد به دو حالت برود؛ اگر مجبور شدی انتخاب بگذاری، آن NFA است (درس بعد). هر DFA با n حالت زبانی متناهی دارد و رشته‌های با طول ≥ n را می‌توان با «قضیهٔ کبوتری» تحلیل کرد."
        },
        {
          "type": "note",
          "text": "در شکل سمت چپ، DFA زبان «تعداد ۱ها زوج» با دو حالت q0 و q1 رسم شده است: حلقه‌ها (self-loop) روی ۰ و یال‌های رفت‌وبرگشت با ۱. حالت پایانی با دایرهٔ دوتایی مشخص می‌شود."
        }
      ],
      "terms": [
        {
          "fa": "الفبا",
          "en": "Alphabet (Σ)",
          "meaning": "مجموعهٔ متناهی و غیرتهی از نمادها؛ مثل {0,1}."
        },
        {
          "fa": "رشته",
          "en": "String",
          "meaning": "دنبالهٔ متناهی از نمادهای الفبا؛ رشتهٔ تهی ε طول صفر دارد."
        },
        {
          "fa": "زبان",
          "en": "Language",
          "meaning": "مجموعه‌ای از رشته‌ها روی یک الفبا؛ زیرمجموعه‌ای از Σ*."
        },
        {
          "fa": "بستار کلینی",
          "en": "Kleene Star (L*)",
          "meaning": "مجموعهٔ همهٔ رشته‌های ساخته‌شده با تکرار صفر یا چند بار رشته‌های L؛ همیشه شامل ε."
        },
        {
          "fa": "DFA",
          "en": "Deterministic Finite Automaton",
          "meaning": "ماشین حالت متناهی قطعی با پنج جزء (Q, Σ, δ, q0, F) که برای هر حالت و نماد دقیقاً یک انتقال دارد."
        }
      ],
      "goldenPoints": [
        "Σ* همهٔ رشته‌ها با ε؛ Σ+ بدون ε؛ L* تکرار صفر یا چند بار (با ε)؛ L+ یک یا چند بار.",
        "DFA = (Q, Σ, δ, q0, F)؛ δ قطعی و یکتا برای هر (حالت، نماد).",
        "پذیرش: پس از خواندن کل رشته در حالتی از F باشیم.",
        "زبان «تعداد ۱های زوج» ۲ حالت؛ «مضرب ۳ بودن تعداد ۰ها» ۳ حالت؛ «مختوم به 01» ۳ یا ۴ حالت.",
        "هر DFA با n حالت، طول رشته‌های قابل تفکیک را محدود می‌کند (کبوتری)."
      ],
      "flashcards": [
        {
          "front": "DFA را با پنج جزء آن تعریف کن.",
          "back": "M = (Q, Σ, δ, q0, F): حالت‌ها، الفبا، تابع انتقال، حالت شروع و حالت‌های پایانی."
        },
        {
          "front": "تفاوت Σ* و Σ+ چیست؟",
          "back": "Σ* شامل رشتهٔ تهی ε هم می‌شود ولی Σ+ همهٔ رشته‌های با طول دست‌کم ۱ را دارد."
        },
        {
          "front": "زبان رشته‌های باینری با تعداد زوج ۱ها چند حالت DFA نیاز دارد؟",
          "back": "۲ حالت: زوج و فرد؛ حالت شروع همان حالت زوج است و پایانی هم هست."
        },
        {
          "front": "برای «تعداد ۰ها مضرب ۳ باشد» با الفبای {0,1} چند حالت لازم است؟",
          "back": "۳ حالت که شمارش تعداد ۰ها را پیمانهٔ ۳ نگه می‌دارند؛ ۱ها حالت را عوض نمی‌کنند."
        },
        {
          "front": "L* و L+ چه فرقی دارند؟",
          "back": "L* صفر یا چند بار تکرار (شامل ε)؛ L+ یک یا چند بار تکرار (بدون ε)."
        },
        {
          "front": "در DFA «مختوم به 01» بعد از دیدن 010 به کدام حالت می‌رویم؟",
          "back": "از حالت «آخرین دو نماد 01 بود» با 0 می‌رویم به حالت «آخرین نماد 0 بود» (تا اگر 1 آمد باز به 01 ختم شویم)."
        }
      ],
      "quiz": [
        {
          "q": "کدام گزینه جزء‌های DFA نیست؟",
          "options": [
            "حالت شروع q0",
            "تابع انتقال δ",
            "مجموعهٔ حالت‌های پایانی F",
            "پشته (Stack)"
          ],
          "answer": 3,
          "explanation": "DFA حافظهٔ اضافه‌ای ندارد و پنج جزء آن Q، Σ، δ، q0 و F است؛ پشته در ماشین PDA (نظریه درس ۵) مطرح می‌شود."
        },
        {
          "q": "بستار کلینی زبان L={ab} کدام رشته را حتماً شامل می‌شود؟",
          "options": [
            "ba",
            "ε",
            "aabb",
            "abababab فقط"
          ],
          "answer": 1,
          "explanation": "L* تکرار صفر یا چند بار است؛ تکرار صفر بار همان رشتهٔ تهی ε است."
        },
        {
          "q": "برای زبان رشته‌های باینری که تعداد ۱های آن‌ها زوج است، کدام رشته پذیرفته می‌شود؟",
          "options": [
            "۱",
            "۱۱۱",
            "۱۰۱۱",
            "۱۱۰"
          ],
          "answer": 3,
          "explanation": "۱۱۰ دو تا ۱ دارد (زوج) پس پذیرفته می‌شود؛ ۱ و ۱۱۱ سه/یک ۱ دارند (فرد) و ۱۰۱۱ هم سه ۱ دارد."
        },
        {
          "q": "تفاوت DFA و NFA در چیست؟",
          "options": [
            "DFA حافظه دارد، NFA ندارد",
            "در DFA برای هر حالت و نماد فقط یک انتقال داریم، در NFA چند انتقال",
            "DFA نمی‌تواند حلقه داشته باشد",
            "NFA هیچ حالت پایانی ندارد"
          ],
          "answer": 1,
          "explanation": "قطعی بودن یعنی δ برای هر (حالت، نماد) دقیقاً یک حالت بدهد؛ NFA می‌تواند چند انتقال یا انتقال ε داشته باشد."
        },
        {
          "q": "حاصل اتحاد زبان‌های L1={a} و L2={b} کدام است؟",
          "options": [
            "{ab}",
            "{a,b}",
            "{ε,a,b}",
            "{ba}"
          ],
          "answer": 1,
          "explanation": "اتحاد یعنی هر رشته‌ای که در یکی از دو زبان باشد؛ پس {a,b}. {ab} حاصل الحاق است نه اتحاد."
        }
      ]
    },
    {
      "id": "os-1",
      "subjectId": "os",
      "week": 2,
      "order": 1,
      "title": "سیستم‌عامل چیست و چه کارهایی می‌کند؟",
      "subtitle": "مدیر ساختمانِ کامپیوتر: از هسته و فراخوان سیستمی تا انواع سیستم‌عامل.",
      "minutes": 13,
      "objectives": [
        "تعریف سیستمعامل و جایگاه آن را بگویی",
        "وظایف اصلی سیستمعامل را فهرست کنی",
        "تفاوت حالت هسته و حالت کاربر و نقش فراخوان سیستمی را توضیح بدهی",
        "انواع سیستمعامل و ساختارهای آن را بشناسی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "وقتی کامپیوتر را روشن می‌کنی، پیش از آنکه بتوانی با برنامه‌ای کار کنی، یک نرم‌افزار بزرگ زمام همه‌چیز را به دست می‌گیرد: **سیستمعامل (Operating System)**. ویندوز، مک‌اواس، لینوکس و اندروید همه سیستمعامل‌اند."
        },
        {
          "type": "h",
          "text": "تعریف ساده و دقیق"
        },
        {
          "type": "p",
          "text": "سیستمعامل یک **نرم‌افزار سیستمی** است که دو نقش همزمان دارد: از یک سو **واسط (Interface)** بین کاربر و برنامه‌ها با سخت‌افزار است، و از سوی دیگر **مدیر منابع (Resource Manager)** کامپیوتر است؛ یعنی تصمیم می‌گیرد پردازنده، حافظه، دیسک و دستگاه‌های ورودی/خروجی بین برنامه‌ها چطور تقسیم شوند."
        },
        {
          "type": "analogy",
          "title": "رهبر ارکستر و مدیر ساختمان",
          "text": "نوازنده‌ها (سخت‌افزار) هر کدام ساز خودشان را می‌زنند، ولی بدون رهبر ارکستر (سیستمعامل) هماهنگی از بین می‌رود. یا مثل مدیر ساختمان: نه خودش ساکن است و نه اجازه دارد هر کسی بی‌حساب وارد هر اتاقی شود؛ او کلیدها، زمان و قوانین را مدیریت می‌کند."
        },
        {
          "type": "h",
          "text": "وظایف اصلی سیستمعامل"
        },
        {
          "type": "list",
          "items": [
            "**مدیریت فرایند و پردازنده (Process & CPU Management):** ساخت، اجرا، توقف و زمان‌بندی برنامه‌های در حال اجرا.",
            "**مدیریت حافظهٔ اصلی (Memory Management):** تعیین اینکه هر برنامه کجای حافظه قرار بگیرد و از حافظهٔ دیگران استفاده نکند.",
            "**مدیریت فایل (File Management):** ساخت، خواندن، نوشتن، حذف و سازمان‌دهی فایل‌ها و پوشه‌ها.",
            "**مدیریت دستگاه‌های ورودی/خروجی (I/O Management):** ارتباط با صفحه‌نمایش، صفحه‌کلید، چاپگر، دیسک و ... با کمک درایورها.",
            "**امنیت و کنترل دسترسی (Protection & Security):** اینکه هر برنامه فقط به چیزهایی که اجازه دارد دسترسی داشته باشد.",
            "**حسابداری منابع (Accounting):** ثبت میزان استفاده از پردازنده و حافظه و منابع.",
            "**رابط کاربری (User Interface):** رابط خط فرمان (CLI) یا گرافیکی (GUI)."
          ]
        },
        {
          "type": "h",
          "text": "هسته (Kernel) و دو حالت اجرا"
        },
        {
          "type": "p",
          "text": "**هسته (Kernel)** قلب سیستمعامل است؛ نزدیک‌ترین بخش به سخت‌افزار و تنها بخشی که دسترسی کامل و بی‌واسطه به آن دارد. پردازنده دو حالت اجرا دارد: **حالت هسته (Kernel Mode)** که در آن برنامه به همهٔ دستورها و همهٔ حافظه دسترسی دارد، و **حالت کاربر (User Mode)** که در آن برنامهٔ عادی محدود است و نمی‌تواند مستقیم به سخت‌افزار دست بزند."
        },
        {
          "type": "p",
          "text": "برنامهٔ عادی وقتی کار حساسی می‌خواهد (خواندن از دیسک، چاپ، ارتباط با دستگاه ورودی/خروجی، ساخت فرایند جدید) از طریق **فراخوان سیستمی (System Call)** از هسته درخواست می‌کند. پردازنده با این درخواست به حالت هسته می‌رود، هسته کار را انجام می‌دهد و بعد به حالت کاربر برمی‌گردد."
        },
        {
          "type": "analogy",
          "title": "باجهٔ بانک",
          "text": "مشتری (برنامهٔ کاربر) اجازهٔ ورود به گاوصندوق (سخت‌افزار) را ندارد؛ به باجه (فراخوان سیستمی) می‌رود و درخواست می‌دهد. کارمند بانک (هسته) بررسی می‌کند، کار را انجام می‌دهد و نتیجه را تحویل می‌دهد."
        },
        {
          "type": "h",
          "text": "انواع سیستمعامل"
        },
        {
          "type": "table",
          "head": [
            "نوع",
            "ویژگی اصلی",
            "مثال"
          ],
          "rows": [
            [
              "دسته‌ای (Batch)",
              "کارها به صورت گروهی و بدون تعامل کاربر اجرا می‌شوند",
              "سیستم پردازش حقوق ماهانه"
            ],
            [
              "اشتراک زمانی (Time-Sharing / Multitasking)",
              "پردازنده به هر برنامه نوبت‌های کوتاه می‌دهد؛ کاربر حس می‌کند همزمان چند برنامه باز است",
              "ویندوز، لینوکس، مک‌اواس"
            ],
            [
              "بلادرنگ (Real-Time — RTOS)",
              "باید تا مهلت مشخصی (Deadline) حتماً پاسخ بدهد؛ تاخیر غیرقابل‌قبول است",
              "سیستم ترمز خودرو، کنترل پرواز"
            ],
            [
              "توزیع‌شده (Distributed)",
              "چند کامپیوتر جدا مثل یک سیستم واحد برای کاربر دیده می‌شوند",
              "خوشه‌های سرور"
            ],
            [
              "توکار / نهفته (Embedded)",
              "داخل دستگاه‌ها و با منابع کم کار می‌کند",
              "ماشین لباسشویی، مایکروویو"
            ],
            [
              "توزیع‌شده (Distributed)",
              "روی چند کامپیوتر جدا اجرا می‌شود و کارها و منابع را میان آن‌ها تقسیم می‌کند",
              "سیستم‌های خوشه‌ای (Cluster)"
            ]
          ]
        },
        {
          "type": "h",
          "text": "ساختارهای سیستمعامل (فقط برای آشنایی)"
        },
        {
          "type": "list",
          "items": [
            "**یکپارچه / مونولیتیک (Monolithic):** همهٔ خدمات در یک هستهٔ بزرگ؛ سریع ولی تغییر و اشکال‌زدایی سخت‌تر (لینوکس کلاسیک).",
            "**لایه‌ای (Layered):** هسته به طبقات پشت‌سرهم با وظایف مشخص تقسیم می‌شود؛ ساخت و آزمایش راحت‌تر.",
            "**ریزکانه (Microkernel):** فقط کارهای ضروری (مثل ارتباط بین فرایندها و زمان‌بندی پایه) در هسته می‌ماند و بقیهٔ خدمات به‌صورت برنامه‌های جدا در حالت کاربر اجرا می‌شوند؛ پایدارتر و امن‌تر، ولی معمولاً کندتر.",
            "**ماشین مجازی (Virtual Machine):** سیستمعامل روی لایه‌ای اجرا می‌شود که سخت‌افزار را شبیه‌سازی می‌کند؛ چند سیستمعامل روی یک کامپیوتر."
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "سیستمعامل = واسط + مدیر منابع. دسترسی مستقیم به سخت‌افزار فقط در حالت هسته ممکن است؛ برنامهٔ کاربر برای کارهای حساس از System Call استفاده می‌کند. بلادرنگ یعنی پاسخ تا مهلت مشخص، نه فقط سریع بودن."
        }
      ],
      "terms": [
        {
          "fa": "سیستمعامل",
          "en": "Operating System (OS)",
          "meaning": "نرم‌افزار سیستمی که واسط کاربر/برنامه با سخت‌افزار و مدیر منابع کامپیوتر است."
        },
        {
          "fa": "هسته",
          "en": "Kernel",
          "meaning": "قلب سیستمعامل با دسترسی کامل به سخت‌افزار که در حالت هسته اجرا می‌شود."
        },
        {
          "fa": "فراخوان سیستمی",
          "en": "System Call",
          "meaning": "درخواست برنامهٔ کاربر از هسته برای انجام کارهای حساس مثل خواندن فایل یا چاپ."
        },
        {
          "fa": "حالت کاربر",
          "en": "User Mode",
          "meaning": "حالت محدود اجرای برنامه‌های عادی که اجازهٔ دسترسی مستقیم به سخت‌افزار ندارند."
        },
        {
          "fa": "اشتراک زمانی",
          "en": "Time-Sharing",
          "meaning": "نوعی سیستمعامل که با نوبت‌های کوتاه پردازنده میان برنامه‌ها، چندوظیفگی را ممکن می‌کند."
        },
        {
          "fa": "ریزکانه",
          "en": "Microkernel",
          "meaning": "ساختاری که فقط حداقل خدمات در هسته است و بقیه در حالت کاربر اجرا می‌شوند."
        },
        {
          "fa": "سیستمعامل بلادرنگ",
          "en": "Real-Time OS (RTOS)",
          "meaning": "سیستمعاملی که باید در مهلت زمانی مشخص و تضمین‌شده پاسخ بدهد."
        }
      ],
      "goldenPoints": [
        "سیستمعامل = واسط بین کاربر/برنامه و سخت‌افزار + مدیر منابع.",
        "وظایف: مدیریت فرایند، حافظه، فایل، ورودی/خروجی، امنیت، حسابداری.",
        "هسته در حالت هسته (Kernel Mode) دسترسی کامل دارد؛ برنامهٔ عادی در حالت کاربر است.",
        "پل بین این دو: فراخوان سیستمی (System Call).",
        "بلادرنگ = پاسخ تضمین‌شده تا مهلت مشخص (Deadline).",
        "ریزکانه: هستهٔ کوچک و امن‌تر؛ یکپارچه: هستهٔ بزرگ و معمولاً سریع‌تر."
      ],
      "flashcards": [
        {
          "front": "سیستمعامل دو نقش اصلی را دارد؛ آن‌ها را بگو.",
          "back": "۱) واسط بین کاربر/برنامه‌ها و سخت‌افزار ۲) مدیر منابع کامپیوتر (پردازنده، حافظه، فایل، ورودی/خروجی)."
        },
        {
          "front": "هسته (Kernel) چیست؟",
          "back": "قلب سیستمعامل و تنها بخشی که دسترسی کامل و مستقیم به سخت‌افزار دارد و در حالت هسته (Kernel Mode) اجرا می‌شود."
        },
        {
          "front": "تفاوت حالت هسته و حالت کاربر چیست؟",
          "back": "در حالت هسته همهٔ دستورها و حافظه در دسترس است؛ در حالت کاربر برنامهٔ عادی محدود است و برای کارهای حساس باید از فراخوان سیستمی استفاده کند."
        },
        {
          "front": "فراخوان سیستمی (System Call) چیست؟ با مثال.",
          "back": "درخواست برنامهٔ کاربر از هسته برای انجام کار حساس؛ مثل خواندن فایل از دیسک، چاپ یا ارتباط با دستگاه ورودی/خروجی."
        },
        {
          "front": "سیستمعامل بلادرنگ (RTOS) چه ویژگی دارد؟",
          "back": "باید پاسخ را تا مهلت زمانی مشخص و تضمین‌شده (Deadline) بدهد؛ مثل سیستم ترمز خودرو یا کنترل پرواز. مهم، تضمین زمان است نه فقط سرعت."
        },
        {
          "front": "تفاوت ریزکانه (Microkernel) و یکپارچه (Monolithic) چیست؟",
          "back": "ریزکانه فقط حداقل خدمات را در هسته دارد و بقیه در حالت کاربر اجرا می‌شوند (امن‌تر و پایدارتر ولی معمولاً کندتر)؛ یکپارچه همهٔ خدمات را در هستهٔ بزرگ دارد (معمولاً سریع‌تر)."
        }
      ],
      "quiz": [
        {
          "q": "کدام گزینه جزو وظایف سیستمعامل نیست؟",
          "options": [
            "مدیریت حافظه",
            "مدیریت فایل‌ها",
            "نوشتن خودکار برنامه‌های کاربردی برای کاربر",
            "زمان‌بندی فرایندها"
          ],
          "answer": 2,
          "explanation": "سیستمعامل منابع را مدیریت می‌کند و واسط است؛ نوشتن برنامه‌های کاربردی کار برنامه‌نویس است، نه سیستمعامل."
        },
        {
          "q": "برنامه‌ای که در حالت کاربر اجرا می‌شود برای خواندن یک فایل از دیسک از چه راهی استفاده می‌کند؟",
          "options": [
            "دسترسی مستقیم به دیسک",
            "فراخوان سیستمی (System Call)",
            "تغییر حالت هسته به‌طور دائم",
            "خاموش و روشن کردن پردازنده"
          ],
          "answer": 1,
          "explanation": "برنامهٔ کاربر اجازهٔ دسترسی مستقیم به سخت‌افزار ندارد؛ از طریق فراخوان سیستمی از هسته می‌خواهد کار را انجام دهد و هسته در حالت هسته این کار را می‌کند."
        },
        {
          "q": "سیستمعاملی که باید حتماً در زمان مشخص و تضمین‌شده‌ای به رویداد پاسخ بدهد، چه نام دارد؟",
          "options": [
            "سیستمعامل دسته‌ای",
            "سیستمعامل بلادرنگ (Real-Time)",
            "سیستمعامل توزیع‌شده",
            "سیستمعامل اشتراک زمانی"
          ],
          "answer": 1,
          "explanation": "در سیستم‌های بلادرنگ مهلت پاسخ (Deadline) اهمیت حیاتی دارد؛ مثل سیستم ترمز خودرو. تاخیر بیشتر از حد مجاز یعنی شکست سیستم."
        },
        {
          "q": "در کدام ساختار سیستمعامل، فقط کارهای ضروری در هسته می‌ماند و بقیهٔ خدمات در حالت کاربر اجرا می‌شوند؟",
          "options": [
            "یکپارچه (Monolithic)",
            "لایه‌ای (Layered)",
            "ریزکانه (Microkernel)",
            "توزیع‌شده (Distributed)"
          ],
          "answer": 2,
          "explanation": "در ساختار ریزکانه هسته کوچک است و خدمات مثل سیستم فایل و درایورها در حالت کاربر به صورت فرایندهای جدا اجرا می‌شوند؛ امن‌تر و پایدارتر ولی معمولاً کندتر."
        },
        {
          "q": "کدام مورد نمونه‌ای از سیستمعامل «دسته‌ای (Batch)» است؟",
          "options": [
            "ویندوز روی لپ‌تاپ",
            "سیستم پردازش حقوق ماهانهٔ یک سازمان که کارها را گروهی و بدون تعامل اجرا می‌کند",
            "اندروید روی گوشی",
            "سیستم ترمز خودرو"
          ],
          "answer": 1,
          "explanation": "در سیستم دسته‌ای، کارها از قبل آماده و در یک دسته بدون دخالت کاربر اجرا می‌شوند؛ پردازش ماهانهٔ حقوق مثال کلاسیک آن است."
        }
      ],
      "tags": [
        "مفاهیم سیستم‌عامل",
        "فراخوان سیستمی",
        "هسته",
        "انواع سیستم‌عامل"
      ]
    },
    {
      "id": "ai-1",
      "subjectId": "ai",
      "week": 2,
      "order": 1,
      "title": "هوش مصنوعی چیست؟ از صفر تا مفهوم",
      "subtitle": "اولین قدم: بفهمیم هوش مصنوعی چه هست، چه نیست و زیرمجموعه‌هایش کدام‌اند.",
      "minutes": 12,
      "objectives": [
        "تعریف ساده و درست هوش مصنوعی را بگویی",
        "تفاوت هوش مصنوعی، یادگیری ماشین و یادگیری عمیق را تشخیص بدهی",
        "آزمون تورینگ و سه سطح هوش مصنوعی را توضیح بدهی",
        "بگویی یک «عامل هوشمند» از چه بخش‌هایی ساخته شده است"
      ],
      "sections": [
        {
          "type": "p",
          "text": "قبل از هر اصطلاح فنی، یک تصویر ساده در ذهن بساز: **هوش مصنوعی (Artificial Intelligence)** یعنی کاری کنیم که کامپیوتر کارهایی را انجام بدهد که تا دیروز فقط انسان از عهده‌شان برمی‌آمد؛ مثل فهمیدن زبان، تشخیص چهره در عکس، ترجمه، پیشنهاد فیلم یا رانندگی."
        },
        {
          "type": "analogy",
          "title": "مثال روزمره",
          "text": "فیلتر هرزنامهٔ ایمیل را در نظر بگیر. کسی خط به خط به آن نگفته «اگر پیام کلمهٔ جایزه داشت، هرزنامه است». به جای آن، هزاران ایمیل هرز و سالم به آن نشان داده‌اند و خودش یاد گرفته چه پیام‌هایی شبیه هرزنامه‌اند. همین «یاد گرفتن از نمونه‌ها» قلب هوش مصنوعی امروزی است."
        },
        {
          "type": "h",
          "text": "تعریف دقیق‌تر"
        },
        {
          "type": "p",
          "text": "هوش مصنوعی شاخه‌ای از **علوم کامپیوتر (Computer Science)** است که می‌خواهد ماشین‌ها را طوری بسازد که بتوانند **درک کنند، تصمیم بگیرند، یاد بگیرند و مسئله حل کنند**. دقت کن: هوش مصنوعی یک زبان برنامه‌نویسی یا یک نرم‌افزار خاص نیست؛ یک «حوزه» است."
        },
        {
          "type": "h",
          "text": "سه دایرهٔ تو در تو: AI، ML و DL"
        },
        {
          "type": "list",
          "items": [
            "**هوش مصنوعی (AI):** بزرگ‌ترین دایره؛ هر روشی که ماشین را باهوش‌تر کند را شامل می‌شود؛ حتی قوانین دستی و «اگر-آنگاه»های ساده.",
            "**یادگیری ماشین (Machine Learning — ML):** زیرمجموعهٔ AI؛ در اینجا ماشین به جای اینکه قوانین را از حفظ کند، از روی داده‌ها الگو یاد می‌گیرد.",
            "**یادگیری عمیق (Deep Learning — DL):** زیرمجموعهٔ ML؛ از شبکه‌های عصبی بزرگ و چندلایه استفاده می‌کند؛ همین روش است که تشخیص گفتار، ترجمهٔ خودکار و ربات‌های گفت‌وگو را ممکن کرده است."
          ]
        },
        {
          "type": "analogy",
          "title": "عروسک‌های روسی",
          "text": "این سه را مثل عروسک‌های روسی (ماتریوشکا) تصور کن: AI عروسک بزرگ بیرونی است، ML داخل آن است و DL کوچک‌ترین عروسک که داخل ML قرار دارد. پس هر یادگیری عمیق، یادگیری ماشین است و هر یادگیری ماشین، هوش مصنوعی؛ ولی برعکسش درست نیست."
        },
        {
          "type": "h",
          "text": "آزمون تورینگ (Turing Test)"
        },
        {
          "type": "p",
          "text": "در سال ۱۹۵۰، آلن تورینگ (Alan Turing) پیشنهاد داد اگر در یک گفت‌وگوی متنی، انسان قادر نباشد تشخیص بدهد که طرف مقابل ماشین است یا یک انسان دیگر، باید بگوییم آن ماشین «هوشمند» است. این معیار ساده فقط توانایی در گفت‌وگو را می‌سنجد، نه درک واقعی را."
        },
        {
          "type": "h",
          "text": "سه سطح هوش مصنوعی"
        },
        {
          "type": "table",
          "head": [
            "سطح",
            "معنی",
            "وضعیت امروز"
          ],
          "rows": [
            [
              "هوش مصنوعی محدود (Narrow AI)",
              "در یک کار مشخص ماهر است (ترجمه، تشخیص تصویر، بازی شطرنج)",
              "همهٔ هوش مصنوعی امروزی همین نوع است"
            ],
            [
              "هوش مصنوعی عمومی (General AI)",
              "مثل انسان در هر زمینه‌ای انعطاف دارد و یاد می‌گیرد",
              "هنوز وجود ندارد"
            ],
            [
              "ابرهوش (Super AI)",
              "در همهٔ زمینه‌ها بسیار بهتر از بهترین انسان‌ها",
              "فعلاً یک فرضیه است"
            ]
          ]
        },
        {
          "type": "h",
          "text": "عامل هوشمند (Intelligent Agent)"
        },
        {
          "type": "p",
          "text": "به هر چیزی که با کمک هوش مصنوعی تصمیم می‌گیرد و کاری انجام می‌دهد «عامل هوشمند» می‌گوییم. هر عامل هوشمند سه بخش اصلی دارد: **حسگرها (Sensors)** که اطلاعات محیط را می‌گیرند، **مغز یا برنامهٔ تصمیم‌گیر** که روی آن اطلاعات فکر می‌کند، و **عملگرها (Actuators)** که در محیط وارد عمل می‌شوند."
        },
        {
          "type": "analogy",
          "title": "جاروبرقی هوشمند",
          "text": "جاروبرقی رباتیک خانه را با حسگرها می‌بیند (حس)، تشخیص می‌دهد اتاق تمیز است یا نه (تصمیم)، و چرخ‌ها و موتور را به کار می‌اندازد (عمل). یک چرخهٔ حس ← تصمیم ← عمل."
        },
        {
          "type": "h",
          "text": "هوش مصنوعی نمادین در برابر یادگیری ماشین"
        },
        {
          "type": "p",
          "text": "در گذشته، برنامه‌نویسان قوانین را یکی‌یکی می‌نوشتند (هوش مصنوعی نمادین یا قاعده‌محور)؛ مثلاً «اگر دما بالای ۳۰ باشد، کولر را روشن کن». این روش برای مسائل ساده و دقیق خوب است، ولی برای تشخیص چهره یا فهم زبان از پسش برنمی‌آید. امروزه به جای نوشتن قانون، دادهٔ زیاد می‌دهیم و ماشین خودش قانون را کشف می‌کند."
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "سه رابطهٔ کلیدی را حفظ کن: AI ⊃ ML ⊃ DL. آزمون تورینگ «توانایی فریب در گفت‌وگو» را می‌سنجد. همهٔ هوش مصنوعی امروزی از نوع Narrow است."
        },
        {
          "type": "note",
          "text": "در این درس هیچ محاسبه‌ای لازم نیست؛ فقط باید مفاهیم را بشناسی. در آزمون مرحله‌ای همین چند مفهوم را کمی جابه‌جا می‌پرسیم تا مطمئن شویم درست جا افتاده‌اند."
        }
      ],
      "terms": [
        {
          "fa": "هوش مصنوعی",
          "en": "Artificial Intelligence (AI)",
          "meaning": "شاخه‌ای از علوم کامپیوتر برای ساختن ماشین‌هایی که درک، یادگیری و تصمیم‌گیری کنند."
        },
        {
          "fa": "یادگیری ماشین",
          "en": "Machine Learning (ML)",
          "meaning": "زیرمجموعهٔ AI؛ یاد گرفتن الگوها از روی داده به جای نوشتن قانون دستی."
        },
        {
          "fa": "یادگیری عمیق",
          "en": "Deep Learning (DL)",
          "meaning": "زیرمجموعهٔ ML با شبکه‌های عصبی بزرگ و چندلایه."
        },
        {
          "fa": "آزمون تورینگ",
          "en": "Turing Test",
          "meaning": "معیاری برای سنجش توانایی گفت‌وگوی ماشین که در آن انسان تشخیص نمی‌دهد طرف انسان است یا ماشین."
        },
        {
          "fa": "عامل هوشمند",
          "en": "Intelligent Agent",
          "meaning": "سیستمی که با حسگرها اطلاعات می‌گیرد، تصمیم می‌گیرد و با عملگرها در محیط اثر می‌گذارد."
        }
      ],
      "goldenPoints": [
        "هوش مصنوعی شاخه‌ای از علوم کامپیوتر است، نه یک برنامهٔ خاص.",
        "سه دایرهٔ تو در تو: AI ⊃ ML ⊃ DL (هر DL، ML است؛ هر ML، AI است).",
        "آزمون تورینگ (۱۹۵۰، آلن تورینگ): اگر انسان در گفت‌وگو ماشین را از انسان تشخیص ندهد، ماشین هوشمند است.",
        "همهٔ هوش مصنوعی امروزی «محدود (Narrow)» است؛ هوش مصنوعی عمومی هنوز وجود ندارد.",
        "عامل هوشمند = حسگر (Sensors) + تصمیم‌گیر + عملگر (Actuators).",
        "هوش مصنوعی نمادین قانون‌محور است؛ یادگیری ماشین داده‌محور."
      ],
      "flashcards": [
        {
          "front": "هوش مصنوعی (AI) را در یک جمله تعریف کن.",
          "back": "شاخه‌ای از علوم کامپیوتر که ماشین‌ها را برای درک، یادگیری، تصمیم‌گیری و حل مسئله می‌سازد؛ انجام کارهایی که معمولاً به هوش انسان نیاز دارند."
        },
        {
          "front": "رابطهٔ AI، ML و DL چیست؟",
          "back": "سه دایرهٔ تو در تو: AI بزرگ‌ترین است، ML زیرمجموعهٔ آن و DL زیرمجموعهٔ ML است. یعنی DL ⊂ ML ⊂ AI."
        },
        {
          "front": "آزمون تورینگ چه چیزی را می‌سنجد؟",
          "back": "توانایی ماشین در گفت‌وگویی که انسان نتواند تشخیص دهد طرف مقابل انسان است یا ماشین (آلن تورینگ، ۱۹۵۰)."
        },
        {
          "front": "«هوش مصنوعی محدود (Narrow AI)» یعنی چه؟",
          "back": "سیستمی که فقط در یک کار مشخص ماهر است؛ مثل ترجمهٔ خودکار یا تشخیص چهره. همهٔ هوش مصنوعی امروزی از این نوع است."
        },
        {
          "front": "اجزای یک عامل هوشمند (Intelligent Agent) چیست؟",
          "back": "۱) حسگرها برای گرفتن اطلاعات محیط ۲) بخش تصمیم‌گیر ۳) عملگرها برای اثر گذاشتن روی محیط."
        },
        {
          "front": "تفاوت هوش مصنوعی قاعده‌محور و یادگیری ماشین چیست؟",
          "back": "قاعده‌محور: انسان قانون‌ها را می‌نویسد (اگر-آنگاه). یادگیری ماشین: ماشین از روی دادهٔ زیاد خودش الگو و قانون را کشف می‌کند."
        }
      ],
      "quiz": [
        {
          "q": "کدام رابطه درست است؟",
          "options": [
            "یادگیری ماشین زیرمجموعهٔ یادگیری عمیق است",
            "یادگیری عمیق زیرمجموعهٔ یادگیری ماشین است و یادگیری ماشین زیرمجموعهٔ هوش مصنوعی",
            "هوش مصنوعی فقط شامل شبکه‌های عصبی است",
            "یادگیری عمیق و هوش مصنوعی دو حوزهٔ کاملاً جدا هستند"
          ],
          "answer": 1,
          "explanation": "سه دایرهٔ تو در تو را به یاد بیاور: AI ⊃ ML ⊃ DL. پس یادگیری عمیق زیرمجموعهٔ یادگیری ماشین است و یادگیری ماشین زیرمجموعهٔ هوش مصنوعی."
        },
        {
          "q": "آزمون تورینگ مستقیماً چه چیزی را می‌سنجد؟",
          "options": [
            "سرعت پردازش کامپیوتر",
            "میزان حافظهٔ ماشین",
            "توانایی ماشین در گفت‌وگویی که از انسان قابل تشخیص نباشد",
            "توانایی ماشین در محاسبات پیچیدهٔ ریاضی"
          ],
          "answer": 2,
          "explanation": "تورینگ گفت اگر در یک گفت‌وگوی متنی انسان نتواند تشخیص دهد طرف ماشین است یا انسان، آن ماشین هوشمند محسوب می‌شود؛ یعنی معیار، رفتار گفت‌وگویی است."
        },
        {
          "q": "کدام گزینه نمونهٔ «هوش مصنوعی محدود (Narrow)» نیست؟",
          "options": [
            "سیستم تشخیص هرزنامهٔ ایمیل",
            "دستیار صوتی گوشی",
            "ماشینی که مثل انسان در هر زمینه‌ای انعطاف دارد و همه‌چیز یاد می‌گیرد",
            "برنامهٔ ترجمهٔ خودکار"
          ],
          "answer": 2,
          "explanation": "گزینهٔ ۳ تعریف هوش مصنوعی عمومی (General AI) است که هنوز وجود ندارد. سه گزینهٔ دیگر کارهای مشخص و محدود انجام می‌دهند."
        },
        {
          "q": "در یک عامل هوشمند، وظیفهٔ «حسگرها (Sensors)» چیست؟",
          "options": [
            "اثر گذاشتن و تغییر دادن محیط",
            "دریافت اطلاعات از محیط",
            "ذخیرهٔ دائمی داده‌ها",
            "پردازش تصویر فقط در دوربین"
          ],
          "answer": 1,
          "explanation": "چرخهٔ عامل هوشمند: حسگرها اطلاعات محیط را می‌گیرند، بخش تصمیم‌گیر تحلیل می‌کند و عملگرها (Actuators) در محیط عمل می‌کنند."
        },
        {
          "q": "سیستمی داریم که با دیدن هزاران عکس گربه و سگ، خودش یاد گرفته تفاوتشان را تشخیص بدهد. این رویکرد چه نام دارد؟",
          "options": [
            "برنامه‌نویسی قاعده‌محور",
            "یادگیری ماشین",
            "طراحی سیستم خبره",
            "سیستم‌عامل بلادرنگ"
          ],
          "answer": 1,
          "explanation": "در اینجا به جای نوشتن قانون دستی، دادهٔ زیاد به ماشین داده‌ایم تا الگو یاد بگیرد؛ این دقیقاً تعریف یادگیری ماشین (زیرمجموعهٔ هوش مصنوعی) است."
        }
      ],
      "tags": [
        "هوش مصنوعی",
        "آزمون تورینگ",
        "یادگیری ماشین",
        "تعریف AI"
      ]
    },
    {
      "id": "en-2",
      "subjectId": "en",
      "week": 2,
      "order": 2,
      "title": "خواندن متن‌های تخصصی: استراتژی و واژه‌سازی",
      "subtitle": "Skimming، Scanning، حدس معنا از بافت، پیشوندها و پسوندها و واژه‌های پرتکرار.",
      "minutes": 13,
      "objectives": [
        "تفاوت Skimming و Scanning را بگویی",
        "با بافت جمله معنی یک کلمهٔ ناآشنا را حدس بزنی",
        "معنی پیشوندها و پسوندهای پرکاربرد را بشناسی",
        "واژه‌های پرتکرار متن‌های فنی را ترجمه کنی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "در متن‌های تخصصی کنکور، قرار نیست همهٔ کلمات را بلد باشی؛ قرار است بتوانی «سؤال را از متن پیدا کنی». برای این کار دو مهارت لازم است: سریع خواندن و حدس زدن معنی از روی سرنخ‌ها."
        },
        {
          "type": "h",
          "text": "اسکیمینگ (Skimming): ایدهٔ کلی در چند ثانیه"
        },
        {
          "type": "p",
          "text": "**Skimming** یعنی خواندن سطحی و سریع برای فهمیدن موضوع کلی متن. به کجا نگاه می‌کنیم؟ عنوان، پاراگراف اول، **جملهٔ اول هر پاراگراف** (معمولاً موضوع آن پاراگراف را می‌گوید) و پاراگراف نتیجه‌گیری. مثل این است که قبل از خرید کتاب، فهرست و مقدمه‌اش را ورق بزنی."
        },
        {
          "type": "h",
          "text": "اسکنینگ (Scanning): پیدا کردن یک اطلاعات خاص"
        },
        {
          "type": "p",
          "text": "**Scanning** یعنی چشمت را سریع روی متن بگردانی تا یک چیز مشخص را پیدا کنی: یک عدد، یک نام، یک تاریخ یا یک کلمهٔ کلیدی. لازم نیست متن را بفهمی؛ فقط دنبال شکل کلمه یا عدد می‌گردی. مثل پیدا کردن شمارهٔ تلفن در دفترچه."
        },
        {
          "type": "h",
          "text": "حدس معنی از بافت (Context Clues)"
        },
        {
          "type": "list",
          "items": [
            "**مثال و توضیح:** after words like «for example» یا «such as»: خودِ مثال معنی کلمه را می‌رساند.",
            "**تضاد:** کلمات «but»، «however»، «unlike»، «whereas»، «on the other hand» نشان می‌دهند معنی در دو طرف مخالف هم است.",
            "**علت و نتیجه:** «because»، «therefore»، «as a result»، «so» رابطهٔ علت و نتیجه را نشان می‌دهند.",
            "**مترادف و بازگویی:** «in other words»، «that is»، «or» یعنی بعدش توضیح کلمهٔ قبلی می‌آید.",
            "**علائم نگارشی:** ویرگول یا خط تیره («—») معمولاً توضیح اضافه می‌آورد: The firewall — a software barrier — blocks attacks."
          ]
        },
        {
          "type": "h",
          "text": "پیشوندها (Prefixes): اول کلمه، معنی تازه می‌سازد"
        },
        {
          "type": "table",
          "head": [
            "پیشوند",
            "معنی",
            "مثال"
          ],
          "rows": [
            [
              "re-",
              "دوباره",
              "restart (راه‌اندازی مجدد)، reload، rewrite"
            ],
            [
              "un- / in- / im- / dis-",
              "نه / متضاد",
              "unable، incorrect، impossible، disconnect"
            ],
            [
              "pre-",
              "قبل",
              "preprocess (پیش‌پردازش)"
            ],
            [
              "post-",
              "بعد",
              "postgraduate"
            ],
            [
              "inter-",
              "بین",
              "internet، interface، interact"
            ],
            [
              "sub-",
              "زیر",
              "subset (زیرمجموعه)، subroutine، subnet"
            ],
            [
              "multi-",
              "چند",
              "multimedia، multitasking"
            ],
            [
              "over-",
              "بیش از حد / رو",
              "overflow (سرریز)، overload"
            ],
            [
              "under-",
              "کم / زیر",
              "underflow (زیرریز)، underline"
            ],
            [
              "auto-",
              "خودکار",
              "automatic، autonomous"
            ]
          ]
        },
        {
          "type": "h",
          "text": "پسوندها (Suffixes): آخر کلمه، نوع و معنی را تغییر می‌دهد"
        },
        {
          "type": "table",
          "head": [
            "پسوند",
            "می‌سازد",
            "مثال"
          ],
          "rows": [
            [
              "-er / -or",
              "کننده (اسم فاعلی)",
              "processor (پردازنده)، user، compiler"
            ],
            [
              "-tion / -sion",
              "اسم عمل",
              "connection، transmission، compression"
            ],
            [
              "-ment",
              "اسم عمل",
              "development، management"
            ],
            [
              "-ity",
              "اسم حالت",
              "security (امنیت)، reliability"
            ],
            [
              "-able / -ible",
              "قابل انجام",
              "portable (قابل حمل)، visible"
            ],
            [
              "-ive",
              "صفت",
              "interactive (تعاملی)"
            ],
            [
              "-ize / -ise",
              "فعل کردن",
              "optimize (بهینه‌سازی)، normalize"
            ],
            [
              "-ous",
              "صفت",
              "dangerous، famous"
            ],
            [
              "-ic / -al",
              "صفت",
              "basic، automatic، digital"
            ]
          ]
        },
        {
          "type": "analogy",
          "title": "واژه‌های منو",
          "text": "پیشوند و پسوند مثل «منو» و «نمک» در آشپزی‌اند: همان مواد اصلی (ریشه) با افزودن آن‌ها طعم‌های تازه می‌دهند. مثلاً «reusable» = re (دوباره) + use (استفاده) + able (قابل) = قابل استفادهٔ دوباره. وقتی ریشه و پیشوند و پسوند را بشناسی، خیلی از کلمات ناآشنا را حدس می‌زنی."
        },
        {
          "type": "h",
          "text": "واژه‌های پرتکرار متن‌های فنی و آکادمیک"
        },
        {
          "type": "table",
          "head": [
            "کلمه",
            "معنی",
            "کلمه",
            "معنی"
          ],
          "rows": [
            [
              "implement",
              "پیاده‌سازی کردن",
              "available",
              "در دسترس"
            ],
            [
              "require",
              "نیاز داشتن / ایجاب کردن",
              "perform",
              "انجام دادن"
            ],
            [
              "maintain",
              "نگهداری کردن",
              "efficient",
              "کارآمد"
            ],
            [
              "reliable",
              "قابل اعتماد",
              "significant",
              "قابل توجه / معنادار"
            ],
            [
              "various",
              "متنوع",
              "provide",
              "فراهم کردن"
            ],
            [
              "determine",
              "تعیین کردن",
              "increase / decrease",
              "افزایش دادن / کاهش دادن"
            ],
            [
              "occur",
              "رخ دادن",
              "enable",
              "قادر کردن / فعال کردن"
            ],
            [
              "support",
              "پشتیبانی کردن",
              "consume",
              "مصرف کردن"
            ]
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "برای سؤال «موضوع متن چیست؟» اسکیمینگ کن (جملهٔ اول پاراگراف‌ها)؛ برای سؤال «چه زمانی/چند؟» اسکن کن (عدد و نام). اگر کلمهٔ ناآشنا دیدی، قبل از ترجمه به پیشوند و پسوند و بافت نگاه کن."
        }
      ],
      "terms": [
        {
          "fa": "اسکیمینگ",
          "en": "Skimming",
          "meaning": "خواندن سطحی و سریع برای ذهنیت کلی متن؛ سراغ عنوان و جملهٔ اول پاراگراف‌ها می‌رویم."
        },
        {
          "fa": "اسکنینگ",
          "en": "Scanning",
          "meaning": "جست‌وجوی سریع متن برای یافتن یک اطلاعات خاص مثل عدد یا نام."
        },
        {
          "fa": "سرنخ‌های بافت",
          "en": "Context Clues",
          "meaning": "نشانه‌های داخل جمله (مثال، تضاد، علت و نتیجه) که به حدس معنی کلمهٔ ناآشنا کمک می‌کنند."
        },
        {
          "fa": "پیشوند",
          "en": "Prefix",
          "meaning": "بخشی که به اول کلمه اضافه می‌شود و معنی را تغییر می‌دهد؛ مثل re- (دوباره) و un- (نه)."
        },
        {
          "fa": "پسوند",
          "en": "Suffix",
          "meaning": "بخشی که به آخر کلمه اضافه می‌شود؛ مثل -er (کننده) و -tion (اسم عمل)."
        },
        {
          "fa": "واژهٔ مرکب",
          "en": "Compound Word",
          "meaning": "واژه‌ای که از ترکیب دو واژهٔ ساده ساخته می‌شود؛ مثل firewall و keyboard."
        }
      ],
      "goldenPoints": [
        "Skimming = ایدهٔ کلی (عنوان + جملهٔ اول هر پاراگراف)؛ Scanning = یافتن یک اطلاعات خاص.",
        "پیشوندها: re- (دوباره)، un-/in-/im-/dis- (نه)، pre- (قبل)، inter- (بین)، sub- (زیر)، multi- (چند).",
        "پسوندها: -er/-or (کننده)، -tion/-sion (اسم عمل)، -able (قابل)، -ity (حالت)، -ize (فعل کردن).",
        "راه حدس معنی: مثال، تضاد (but / however)، علت و نتیجه (because / therefore)، مترادف (in other words).",
        "واژه‌های پرتکرار: implement (پیاده‌سازی)، available (در دسترس)، require (نیاز داشتن)، efficient (کارآمد)، reliable (قابل اعتماد).",
        "در واژه‌های تخصصی، ریشه را پیدا کن و بعد پیشوند و پسوند را جدا کن."
      ],
      "flashcards": [
        {
          "front": "تفاوت Skimming و Scanning چیست؟",
          "back": "Skimming خواندن سریع برای فهم ایدهٔ کلی است (عنوان، جملهٔ اول پاراگراف‌ها)؛ Scanning جست‌وجوی سریع برای پیدا کردن یک اطلاعات خاص مثل عدد یا نام است."
        },
        {
          "front": "پیشوندهای re-، un- و inter- چه معنایی می‌دهند؟",
          "back": "re- = دوباره (restart)؛ un- = نه/متضاد (unable)؛ inter- = بین (internet، interface)."
        },
        {
          "front": "پسوند -er (یا -or) در کلماتی مثل processor چه معنایی می‌سازد؟",
          "back": "اسم فاعلی یا «کننده» می‌سازد: processor = پردازنده، user = کاربر، compiler = کامپایلر."
        },
        {
          "front": "اگر کلمهٔ ناآشنایی در متن دیدی، چطور معنی‌اش را حدس می‌زنی؟",
          "back": "از سرنخ‌های بافت: مثال (such as)، تضاد (but / however)، علت و نتیجه (because / therefore)، بازگویی (in other words) و همچنین پیشوند، پسوند و ریشه."
        },
        {
          "front": "معنی implement، require و available چیست؟",
          "back": "implement = پیاده‌سازی کردن؛ require = نیاز داشتن / ایجاب کردن؛ available = در دسترس."
        },
        {
          "front": "واژهٔ «reusable» از چه بخش‌هایی ساخته شده و یعنی چه؟",
          "back": "re (دوباره) + us (از use، استفاده) + able (قابل) = قابل استفادهٔ دوباره؛ مثلاً قابل بازیافت یا دوباره به‌کاربردی."
        }
      ],
      "quiz": [
        {
          "q": "برای پاسخ به سؤالی که می‌پرسد «موضوع اصلی متن چیست؟» کدام استراتژی مناسب‌تر است؟",
          "options": [
            "Scanning",
            "Skimming",
            "ترجمهٔ کلمه‌به‌کلمهٔ متن",
            "خواندن از آخر"
          ],
          "answer": 1,
          "explanation": "Skimming خواندن سریع برای گرفتن موضوع کلی است: عنوان و جملهٔ اول هر پاراگراف و نتیجه‌گیری. Scanning برای پیدا کردن یک اطلاعات خاص (عدد/نام) است."
        },
        {
          "q": "پیشوند «re-» در کلمهٔ restart چه معنایی می‌دهد؟",
          "options": [
            "نه",
            "دوباره",
            "بین",
            "زیر"
          ],
          "answer": 1,
          "explanation": "re- یعنی دوباره؛ restart = راه‌اندازی مجدد. un- یعنی نه، inter- یعنی بین و sub- یعنی زیر."
        },
        {
          "q": "کلمهٔ «processor» با کدام پسوند ساخته شده و چه معنایی دارد؟",
          "options": [
            "-tion؛ پردازش",
            "-er (کننده)؛ پردازنده",
            "-able؛ قابل پردازش",
            "-ment؛ پردازشگر"
          ],
          "answer": 1,
          "explanation": "پسوند -er (یا -or) «کننده» می‌سازد: process + or = پردازنده (کنندهٔ پردازش)."
        },
        {
          "q": "در جملهٔ «The new algorithm is faster; however, it uses more memory»، کلمهٔ however چه کمکی به فهم است؟",
          "options": [
            "نشان دادن تضاد بین دو بخش جمله",
            "نشان دادن مثال",
            "نشان دادن علت",
            "نشان دادن زمان"
          ],
          "answer": 0,
          "explanation": "however یکی از کلمات تضاد است؛ یعنی بخش دوم با بخش اول مخالف است: سریع‌تر است ولی حافظهٔ بیشتری می‌خواهد."
        },
        {
          "q": "معنی واژهٔ «reliable» کدام است؟",
          "options": [
            "سریع",
            "قابل اعتماد",
            "متنوع",
            "در دسترس"
          ],
          "answer": 1,
          "explanation": "reliable از فعل rely (تکیه کردن/اعتماد کردن) + پسوند -able (قابل) ساخته شده؛ یعنی قابل اعتماد."
        }
      ],
      "tags": [
        "Skimming و Scanning",
        "حدس معنا",
        "پیشوند و پسوند",
        "واژگان فنی"
      ]
    },
    {
      "id": "prog-2",
      "subjectId": "prog",
      "week": 3,
      "order": 2,
      "title": "الگوریتم، متغیر، انواع داده و عملگرها در C",
      "subtitle": "از پنج ویژگی الگوریتم و فلوچارت تا نوشتن متغیر و محاسبه در C؛ محاسبهٔ صحیح، تقسیم و عملگرهای ++ و %.",
      "minutes": 17,
      "tags": [
        "الگوریتم",
        "انواع داده",
        "عملگرها",
        "C"
      ],
      "objectives": [
        "الگوریتم را با پنج ویژگی آن تعریف کنی",
        "متغیر، نوع داده و اعلان در C را درست به کار ببری",
        "نتیجهٔ عملگرهای حسابی و منطقی و اولویت‌شان را حساب کنی",
        "دربارهٔ تقسیم صحیح و باقی‌مانده (%) و سرریز دقیق باشی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "**الگوریتم** مجموعه‌ای از گام‌های دقیق و مرتب برای حل یک مسئله است. هر الگوریتم درست پنج ویژگی دارد: **ورودی**، **خروجی**، **معین بودن (هر گام دقیق و بدون ابهام)**، **متناهی بودن (بعد از تعداد محدودی گام تمام شود)** و **اثربخشی (هر گام در عمل قابل اجرا باشد)**. الگوریتم را با **شبه‌کد** یا **فلوچارت** نشان می‌دهیم؛ در فلوچارت بیضی = شروع/پایان، متوازی‌الاضلاع = ورودی/خروجی، مستطیل = گام محاسباتی و لوزی = تصمیم (شرط)."
        },
        {
          "type": "analogy",
          "title": "دستور پخت",
          "text": "الگوریتم مثل دستور پخت یک غذای ساده است: مواد اولیه و ابزار (ورودی)، مرحله‌های پشت‌سرهم دقیق («۲ دقیقه هم بزن»، «اگر آب جوش آمد حرارت را کم کن» = شرط)، و غذای آماده در پایان (خروجی). اگر دستور «به‌اندازهٔ کافی بجوشان» باشد، ابهام دارد و معین نیست."
        },
        {
          "type": "h",
          "text": "متغیر و انواع داده در C"
        },
        {
          "type": "p",
          "text": "**متغیر** خانه‌ای در حافظه با نامی مشخص است که می‌توانیم در آن مقدار بگذاریم (انتساب با `=`) یا آن را بخوانیم. در C قبل از استفاده باید نوع متغیر را اعلام کنی: `int age = 20;`. نوع داده می‌گوید چه مقداری در آن جا می‌گیرد و چقدر جا می‌گیرد. مهم‌ترین نوع‌های پایه: `int` (عدد صحیح)، `float` و `double` (اعشاری؛ double دقیق‌تر و بزرگ‌تر)، `char` (یک کاراکتر، در حافظه یک عدد ASCII)، `bool` (در C99 با stdbool.h؛ درست/غلط)."
        },
        {
          "type": "table",
          "head": [
            "نوع",
            "معمولاً چند بایت",
            "بازهٔ تقریبی",
            "مثال"
          ],
          "rows": [
            [
              "char",
              "۱",
              "−۱۲۸ تا ۱۲۷ (یا ۰ تا ۲۵۵)",
              "‎'A'"
            ],
            [
              "int",
              "۴ (معمولاً)",
              "حدود ±۲ میلیارد",
              "‑۲۱۰۰۰۰۰۰۰۰…+۲۱۰۰۰۰۰۰۰۰ (۳۲ بیت)"
            ],
            [
              "float",
              "۴",
              "حدود ۷ رقم دهدهی دقیق",
              "۳٫۱۴f"
            ],
            [
              "double",
              "۸",
              "حدود ۱۵ رقم دقیق",
              "۳٫۱۴۱۵۹۲۶۵۳۵۸۹۷۹"
            ],
            [
              "bool",
              "۱",
              "true یا false",
              "true (1)، false (0)"
            ]
          ]
        },
        {
          "type": "h",
          "text": "عملگرها، اولویت و تله‌های کنکوری"
        },
        {
          "type": "list",
          "items": [
            "**حسابی:** `+`، `-`، `*`، `/` و `%` (باقی‌مانده). در تقسیم دو عدد صحیح، نتیجهٔ C **صحیح** است و قسمت اعشاری حذف می‌شود: `7/2 = 3`، نه ۳٫۵! برای اعشاری دست‌کم یکی را `double` کن: `7.0/2 = 3.5`.",
            "**باقی‌مانده (%):** فقط برای اعداد صحیح در C تعریف شده و علامتش مثل علامت مقسوم است: `7 % 3 = 1`، `-7 % 3 = -1`، `10 % 2 = 0`.",
            "**افزایش و کاهش:** `x++` (اول استفاده، بعد افزودن) و `++x` (اول افزودن، بعد استفاده). در عبارت `b = a++;` مقدار قبلی a به b می‌رود و بعد a یکی زیاد می‌شود؛ در `b = ++a;` اول a زیاد و بعد به b داده می‌شود.",
            "**رابطه‌ای:** `<`، `>`، `<=`، `>=`، `==` (مساوی) و `!=` (نامساوی)؛ نتیجه ۱ (درست) یا ۰ (غلط) است. حتماً `==` برای مقایسه و `=` برای انتساب.",
            "**منطقی:** `&&` (و)، `||` (یا)، `!` (نه). در `&&` اگر عملوند اول ۰ باشد، دوم اصلاً ارزیابی نمی‌شود (ارزیابی کوتاه‌شده / Short-circuit)؛ در `||` اگر اولی ۱ باشد دومی ارزیابی نمی‌شود.",
            "**اولویت:** `++`/`--` و پرانتز بالا؛ بعد ضرب/تقسیم/درصد؛ بعد جمع/تفریق؛ بعد رابطه‌ای؛ بعد `==`/`!=`؛ بعد `&&`؛ بعد `||`؛ و انتساب پایین‌ترین. مثال: `2 + 3 * 4 = 14`."
          ]
        },
        {
          "type": "code",
          "text": "#include <stdio.h>\nint main(void) {\n    int a = 7, b = 2;\n    printf(\"%d\\n\", a / b);      /* 3 */\n    printf(\"%d\\n\", a % b);      /* 1 */\n    printf(\"%.1f\\n\", 7.0 / 2);  /* 3.5 */\n    int x = 5;\n    int y = x++ + 2;            /* y = 7, x = 6 */\n    return 0;\n}"
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "سه تلهٔ پرتکرار C: ۱) `int / int` نتیجه‌اش صحیح است (بریدن اعشار، نه گرد کردن): `5/2 = 2` و `-5/2 = -2`. ۲) `%` فقط برای اعداد صحیح است؛ `5.0 % 2` خطای کامپایل است. ۳) عملگر `=` انتساب است و در شرط `if (x = 5)` مقدار ۵ به x می‌دهد و همیشه درست ارزیابی می‌شود؛ باید `if (x == 5)` نوشت. سرریز (Overflow) هم وقتی رخ می‌دهد که عدد از بازهٔ نوعش بزرگ‌تر شود (مثلاً int ۳۲ بیتی)."
        },
        {
          "type": "note",
          "text": "در C هیچ رشتهٔ رشته‌ای برای اعداد بزرگ‌تر از int32 ندارد مگر از long long یا کتابخانه‌های دیگر استفاده کنی. مقدار کاراکترها هم عدد است: `'A'` برابر ۶۵ و `'a'` برابر ۹۷ است؛ به همین دلیل `'a' - 'A' = 32`."
        }
      ],
      "terms": [
        {
          "fa": "الگوریتم",
          "en": "Algorithm",
          "meaning": "مجموعه گام‌های دقیق و متناهی برای حل مسئله؛ ورودی، خروجی، معین بودن، متناهی بودن و اثربخشی دارد."
        },
        {
          "fa": "انتساب",
          "en": "Assignment",
          "meaning": "قرار دادن مقدار در متغیر با عملگر =؛ مقدار قبلی جایگزین می‌شود."
        },
        {
          "fa": "باقی‌مانده",
          "en": "Modulo (%)",
          "meaning": "باقی‌ماندهٔ تقسیم صحیح؛ فقط برای اعداد صحیح در C."
        },
        {
          "fa": "ارزیابی کوتاه‌شده",
          "en": "Short-circuit Evaluation",
          "meaning": "در && اگر عملوند اول ۰ باشد دومی ارزیابی نمی‌شود؛ در || اگر اولی ۱ باشد دومی ارزیابی نمی‌شود."
        },
        {
          "fa": "سرریز",
          "en": "Overflow",
          "meaning": "خارج شدن مقدار از بازهٔ قابل نمایش نوع داده؛ در C علامت‌دار رفتار نامشخص دارد."
        }
      ],
      "goldenPoints": [
        "الگوریتم: ورودی، خروجی، معین بودن، متناهی بودن، اثربخشی.",
        "فلوچارت: بیضی شروع/پایان، متوازی‌الاضلاع ورودی/خروجی، مستطیل پردازش، لوزی تصمیم.",
        "تقسیم دو int در C صحیح است (اعشار بریده می‌شود)؛ % فقط برای صحیح.",
        "x++ اول مقدار قبلی، ++x اول افزودن؛ && و || کوتاه‌شده ارزیابی می‌شوند.",
        "== مقایسه است و = انتساب؛ در شرط اشتباه نشود."
      ],
      "flashcards": [
        {
          "front": "پنج ویژگی الگوریتم را نام ببر.",
          "back": "ورودی، خروجی، معین بودن (Definiteness)، متناهی بودن (Finiteness)، اثربخشی (Effectiveness)."
        },
        {
          "front": "در C حاصل 7/2 و 7%2 چیست؟",
          "back": "۷/۲ = ۳ (تقسیم صحیح) و ۷٪۲ = ۱ (باقی‌مانده)."
        },
        {
          "front": "تفاوت x++ و ++x چیست؟",
          "back": "x++ اول مقدار فعلی را برمی‌گرداند بعد x را زیاد می‌کند؛ ++x اول x را زیاد می‌کند بعد مقدار جدید را برمی‌گرداند."
        },
        {
          "front": "تفاوت = و == در C چیست؟",
          "back": "= انتساب (قرار دادن مقدار) است و == مقایسهٔ برابری؛ در شرط‌ها باید == نوشت."
        },
        {
          "front": "ارزیابی کوتاه‌شده در && یعنی چه؟",
          "back": "اگر عملوند سمت چپ ۰ باشد، کل عبارت ۰ است و عملوند سمت راست اصلاً ارزیابی نمی‌شود."
        },
        {
          "front": "حاصل 2 + 3 * 4 و (2 + 3) * 4 در C چیست؟",
          "back": "اولی ۱۴ (اولویت ضرب) و دومی ۲۰ (پرانتز اولویت را عوض می‌کند)."
        }
      ],
      "quiz": [
        {
          "q": "در C حاصل عبارت 9/2 چیست؟",
          "options": [
            "۴٫۵",
            "۴",
            "۵",
            "خطای کامپایل"
          ],
          "answer": 1,
          "explanation": "هر دو عملوند int هستند، پس تقسیم صحیح انجام می‌شود و قسمت اعشاری بریده می‌شود: ۹/۲ = ۴."
        },
        {
          "q": "پس از اجرای `int x=5; int y=x++ + 2;` مقدار y و x چه می‌شود؟",
          "options": [
            "y=7, x=6",
            "y=8, x=6",
            "y=7, x=5",
            "y=8, x=5"
          ],
          "answer": 0,
          "explanation": "در x++ اول مقدار فعلی (۵) استفاده می‌شود: y = ۵ + ۲ = ۷؛ بعد x یکی زیاد می‌شود: x=6."
        },
        {
          "q": "کدام گزینه دربارهٔ عملگر % در C درست است؟",
          "options": [
            "برای اعداد اعشاری هم کار می‌کند",
            "فقط برای اعداد صحیح است و 7%3=1",
            "همیشه مثبت است",
            "همان تقسیم است"
          ],
          "answer": 1,
          "explanation": "باقی‌مانده فقط روی اعداد صحیح تعریف شده؛ ۷ = ۳×۲ + ۱ پس ۷٪۳ = ۱. در C برای اعداد اعشاری از fmod استفاده می‌شود."
        },
        {
          "q": "کدام یک از عبارت‌های زیر در C به شرط تصمیم درست مربوط است؟",
          "options": [
            "if (a = 0)",
            "if (a == 0)",
            "if (a := 0)",
            "if (a <> 0)"
          ],
          "answer": 1,
          "explanation": "برای مقایسهٔ برابری از == استفاده می‌شود؛ a = 0 انتساب است و در شرط مقدار ۰ (غلط) برمی‌گرداند."
        },
        {
          "q": "حاصل عبارت `int a=2, b=3; int c = (a > b) && (a++ > 0);` کدام است؟",
          "options": [
            "c=0 و a=2",
            "c=0 و a=3",
            "c=1 و a=3",
            "خطای نحوی"
          ],
          "answer": 0,
          "explanation": "چون a>b یعنی ۲>۳ غلط (۰) است، ارزیابی کوتاه‌شده باعث می‌شود (a++ > 0) اصلاً اجرا نشود؛ پس c=0 و a همچنان ۲ می‌ماند."
        }
      ]
    },
    {
      "id": "logic-2",
      "subjectId": "logic",
      "week": 3,
      "order": 2,
      "title": "جبر بول و قضایای طلایی ساده‌سازی",
      "subtitle": "قوانین جبر بول، قضیهٔ دمورگان، جذب، توزیع‌پذیری و شکل‌های SOP و POS — کلید ساده‌کردن هر مدار.",
      "minutes": 16,
      "tags": [
        "جبر بول",
        "دمورگان",
        "SOP و POS",
        "ساده‌سازی"
      ],
      "objectives": [
        "قضیه‌های اصلی جبر بول را بنویسی و به کار ببری",
        "با قضیهٔ دمورگان عبارت‌های NOT-دار را باز کنی",
        "عبارت‌های بولی را با قوانین جذب و توزیع ساده کنی",
        "تفاوت شکل SOP و POS را تشخیص بدهی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "**جبر بول (Boolean Algebra)** همان جبر است، ولی با متغیرهایی که فقط ۰ یا ۱ هستند و عملگرهای AND (·)، OR (+) و NOT (′). با این جبر می‌توان مدارهای بزرگ را **ساده** کرد تا با گیت کمتر، ارزان‌تر و سریع‌تر ساخته شوند. تقریباً هر سال یک تست کنکور مستقیم از ساده‌سازی یا دمورگان می‌آید."
        },
        {
          "type": "h",
          "text": "قضیه‌های پایه که باید حفظ باشی"
        },
        {
          "type": "table",
          "head": [
            "نام قضیه",
            "شکل با AND و OR",
            "شکل با OR و AND"
          ],
          "rows": [
            [
              "همانی (Identity)",
              "A · 1 = A و A + 0 = A",
              "—"
            ],
            [
              "صفر و یک",
              "A · 0 = 0 و A + 1 = 1",
              "—"
            ],
            [
              "خودمکملی (Complement)",
              "A · A′ = 0",
              "A + A′ = 1"
            ],
            [
              "خودتوانی (Idempotent)",
              "A · A = A",
              "A + A = A"
            ],
            [
              "جابجایی",
              "A · B = B · A",
              "A + B = B + A"
            ],
            [
              "شرکت‌پذیری",
              "A · (B · C) = (A · B) · C",
              "A + (B + C) = (A + B) + C"
            ],
            [
              "توزیع‌پذیری",
              "A · (B + C) = A·B + A·C",
              "A + (B · C) = (A + B) · (A + C)"
            ],
            [
              "جذب (Absorption)",
              "A · (A + B) = A",
              "A + A·B = A"
            ],
            [
              "ساده‌سازی مفید",
              "A + A′·B = A + B",
              "A · (A′ + B) = A·B"
            ],
            [
              "دمورگان (DeMorgan)",
              "(A · B)′ = A′ + B′",
              "(A + B)′ = A′ · B′"
            ]
          ]
        },
        {
          "type": "p",
          "text": "قضیهٔ **دمورگان** مهم‌ترین قاعدهٔ کنکوری است: نقیض یک AND می‌شود OR دو نقیض، و نقیض یک OR می‌شود AND دو نقیض. به بیان ساده: «خط نقیض که روی کل عبارت است، وقتی می‌شکند، عملگر زیرش هم عوض می‌شود». دقت کن که دمورگان فقط برای NOT روی کل عبارت است، نه NOT روی یک متغیر."
        },
        {
          "type": "analogy",
          "title": "دمورگان مثل شکستن یک قانون ممنوعیت",
          "text": "«نه اینکه هم باران بیاید و هم چتر نداشته باشی» یعنی: یا باران نیاید، یا چتر داشته باشی. یعنی NOT(باران AND بدون‌چتر) = بدون‌باران OR چتر. همین دو جای عوض‌شدن، دقیقاً دمورگان است."
        },
        {
          "type": "h",
          "text": "شکل استاندارد SOP و POS"
        },
        {
          "type": "p",
          "text": "**SOP (مجموع حاصل‌ضرب‌ها):** خروجی را با OR از چند جملهٔ AND می‌سازیم؛ مثل `F = A·B + A′·C`. هر جملهٔ AND که همهٔ متغیرها را داشته باشد **مین‌ترم** است. **POS (حاصل‌ضرب مجموع‌ها):** خروجی را با AND از چند جملهٔ OR می‌سازیم؛ هر جملهٔ OR کامل **ماکس‌ترم** است. SOP با خواندن سطرهای خروجی ۱ از جدول درستی به دست می‌آید و POS از سطرهای خروجی ۰."
        },
        {
          "type": "steps",
          "items": [
            "ابتدا از جدول درستی، سطرهایی را که خروجی ۱ دارند پیدا کن (برای SOP).",
            "برای هر سطر یک مین‌ترم بساز: متغیر ۱ را بدون نقیض و متغیر ۰ را با نقیض بنویس (مثلاً A=1,B=0 → A·B′).",
            "همهٔ مین‌ترم‌ها را با OR به هم وصل کن.",
            "عبارت را با قضیه‌های بول (جذب، دمورگان، A + A′B = A + B) تا حد ممکن ساده کن."
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "دو قاعدهٔ پرکاربرد: `A + A′·B = A + B` و `A + A·B = A`. برای نقیض یک عبارت چندتکه، دمورگان را مرحله‌به‌مرحله اجرا کن: `(A′·B + C)′ = (A′·B)′ · C′ = (A + B′) · C′`. یادت باشد نقیضِ نقیض، خود عبارت است: `(A′)′ = A`."
        },
        {
          "type": "note",
          "text": "هر مدار منطقی را می‌توان فقط با دو سطح گیت (AND-OR یا NAND-NAND) پیاده کرد؛ اما تعداد گیت‌های لازم قبل و بعد از ساده‌سازی خیلی فرق می‌کند. همین ساده‌سازی است که هزینه و تأخیر پردازنده را پایین می‌آورد."
        }
      ],
      "terms": [
        {
          "fa": "جبر بول",
          "en": "Boolean Algebra",
          "meaning": "جبری با متغیرهای ۰/۱ و عملگرهای AND، OR و NOT برای تحلیل و ساده‌سازی مدارهای منطقی."
        },
        {
          "fa": "قضیهٔ دمورگان",
          "en": "DeMorgan’s Theorem",
          "meaning": "(A·B)′=A′+B′ و (A+B)′=A′·B′؛ قانون شکستن نقیض روی AND/OR."
        },
        {
          "fa": "مین‌ترم",
          "en": "Minterm",
          "meaning": "جملهٔ AND که همهٔ متغیرها را دارد؛ هر سطر خروجی ۱ در جدول درستی."
        },
        {
          "fa": "SOP",
          "en": "Sum of Products",
          "meaning": "شکل مجموع حاصل‌ضرب‌ها: OR از چند جملهٔ AND."
        },
        {
          "fa": "POS",
          "en": "Product of Sums",
          "meaning": "شکل حاصل‌ضرب مجموع‌ها: AND از چند جملهٔ OR."
        }
      ],
      "goldenPoints": [
        "A+0=A، A·1=A، A+1=1، A·0=0.",
        "A+A=A و A·A=A؛ A+A′=1 و A·A′=0.",
        "دمورگان: نقیضِ AND می‌شود ORِ نقیض‌ها و نقیضِ OR می‌شود ANDِ نقیض‌ها.",
        "A + A·B = A (جذب) و A + A′·B = A + B.",
        "SOP از سطرهای ۱ جدول درستی و POS از سطرهای ۰ ساخته می‌شود."
      ],
      "flashcards": [
        {
          "front": "قضیهٔ دمورگان را برای (A + B)′ بنویس.",
          "back": "(A + B)′ = A′ · B′."
        },
        {
          "front": "عبارت A + A·B را ساده کن.",
          "back": "A (قانون جذب)."
        },
        {
          "front": "عبارت A + A′·B را ساده کن.",
          "back": "A + B."
        },
        {
          "front": "مین‌ترم چیست؟",
          "back": "جملهٔ AND که همهٔ متغیرها را دارد (یا بدون نقیض یا با نقیض) و در جدول درستی برای یک سطر خروجی ۱ ساخته می‌شود."
        },
        {
          "front": "تفاوت SOP و POS در یک جمله؟",
          "back": "SOP: OR از چند جملهٔ AND (مجموع حاصل‌ضرب‌ها)؛ POS: AND از چند جملهٔ OR (حاصل‌ضرب مجموع‌ها)."
        },
        {
          "front": "نقیض عبارت (A·B′ + C)′ چیست؟",
          "back": "با دمورگان: (A·B′)′ · C′ = (A′ + B) · C′."
        }
      ],
      "quiz": [
        {
          "q": "ساده‌شدهٔ عبارت A + A·B کدام است؟",
          "options": [
            "A·B",
            "A",
            "B",
            "A + B"
          ],
          "answer": 1,
          "explanation": "طبق قانون جذب، A + A·B = A؛ چون وقتی A=1 عبارت قطعاً 1 است و وقتی A=0 هر دو جمله 0 می‌شوند."
        },
        {
          "q": "حاصل (A · B)′ کدام است؟",
          "options": [
            "A′ · B′",
            "A′ + B′",
            "A + B",
            "A · B"
          ],
          "answer": 1,
          "explanation": "دمورگان: نقیض AND می‌شود OR دو نقیض؛ پس (A·B)′ = A′ + B′."
        },
        {
          "q": "ساده‌شدهٔ A + A′·B چیست؟",
          "options": [
            "A·B",
            "A + B",
            "B",
            "A′ + B"
          ],
          "answer": 1,
          "explanation": "قاعدهٔ A + A′B = A + B؛ اگر A=1 خروجی 1 است و اگر A=0 عبارت B می‌شود، پس خروجی A OR B است."
        },
        {
          "q": "شکل SOP برای تابعی که فقط در سطر A=1,B=0 خروجی ۱ دارد، کدام است؟",
          "options": [
            "A + B′",
            "A·B′",
            "A′·B",
            "A·B"
          ],
          "answer": 1,
          "explanation": "در SOP برای هر سطر خروجی ۱ یک مین‌ترم می‌سازیم: متغیر ۱ بدون نقیض و متغیر ۰ با نقیض → A·B′."
        },
        {
          "q": "کدام‌یک از قضیه‌های زیر نادرست است؟",
          "options": [
            "A + 1 = 1",
            "A · 0 = 0",
            "A + A′ = 0",
            "A · A = A"
          ],
          "answer": 2,
          "explanation": "A + A′ همیشه ۱ است، نه ۰؛ ضرب A·A′ برابر ۰ می‌شود. بقیهٔ گزینه‌ها درست‌اند."
        }
      ]
    },
    {
      "id": "arch-2",
      "subjectId": "arch",
      "week": 3,
      "order": 2,
      "title": "مجموعه دستورات (ISA)، RISC و CISC و حالت‌های آدرس‌دهی",
      "subtitle": "دستورها و عملوندها، قالب‌های آدرس، تفاوت RISC و CISC، حالت‌های آدرس‌دهی، پشته و فراخوانی تابع.",
      "minutes": 17,
      "tags": [
        "ISA",
        "RISC",
        "CISC",
        "آدرس‌دهی"
      ],
      "objectives": [
        "ISA و اجزای یک دستور ماشین را توضیح بدهی",
        "RISC و CISC را از نظر اندازهٔ دستور، ثبات‌ها و پیچیدگی مقایسه کنی",
        "حالت‌های آدرس‌دهی رایج را بشناسی و مؤثرترین آدرس را حساب کنی",
        "نقش پشته و دستورهای CALL/RET در فراخوانی تابع را بگویی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "پردازندهٔ کامپیوتر زبان مخصوص خودش را دارد به نام **مجموعه دستورات (ISA — Instruction Set Architecture)**. ISA قرارداد بین نرم‌افزار (برنامهٔ کامپایل‌شده) و سخت‌افزار (پردازنده) است: چه دستورهایی وجود دارد، چند ثبات داریم، هر دستور چند بیت است و آدرس عملوندها چطور حساب می‌شود."
        },
        {
          "type": "analogy",
          "title": "ISA مثل منوی یک رستوران",
          "text": "پردازنده آشپز است و ISA منوی رستوران: مشتری (برنامه) فقط می‌تواند از منو سفارش بدهد. رستوران RISC منویی با تعداد کم و غذای ساده دارد (همهٔ کارها با دستورهای کوتاه و ثبات‌محور)؛ رستوران CISC منویی بزرگ با غذای آماده و پیچیده دارد (یک دستور می‌تواند چند کار بکند)."
        },
        {
          "type": "h",
          "text": "اجزای یک دستور"
        },
        {
          "type": "list",
          "items": [
            "**کد عملیات (Opcode):** می‌گوید چه کاری انجام شود (جمع، بارگذاری از حافظه، پرش).",
            "**عملوندها:** داده‌ها یا آدرسشان؛ می‌توانند ثبات، خانهٔ حافظه یا مقدار ثابت باشند.",
            "**قالب دستور:** بر اساس تعداد آدرس‌ها: سه‌آدرسی (مثل `ADD R1, R2, R3`)، دوآدرسی (`ADD R1, R2` که نتیجه در همان R1 می‌نشیند)، یک‌آدرسی (با انباره/Accumulator) و صفرآدرسی (پشته‌ای).",
            "**طول دستور:** ثابت (فراگیر در RISC) یا متغیر (فراگیر در CISC)."
          ]
        },
        {
          "type": "table",
          "head": [
            "ویژگی",
            "RISC",
            "CISC"
          ],
          "rows": [
            [
              "تعداد دستورها",
              "کم و ساده",
              "زیاد و پیچیده"
            ],
            [
              "طول دستور",
              "ثابت و معمولاً یک کلمه",
              "متغیر"
            ],
            [
              "دسترسی به حافظه",
              "فقط با LOAD و STORE",
              "دستورهای حسابی هم می‌توانند حافظه را بگیرند"
            ],
            [
              "تعداد ثبات‌ها",
              "زیاد (مثلاً ۳۲)",
              "کمتر"
            ],
            [
              "واحد کنترل",
              "سیم‌کشی‌شده (Hardwired) ساده",
              "میکروبرنامه‌نویسی (Microprogrammed)"
            ],
            [
              "قابلیت پایپلاین",
              "خیلی خوب و منظم",
              "دشوارتر به‌خاطر طول متغیر"
            ],
            [
              "نمونه‌ها",
              "ARM، MIPS، RISC‑V",
              "x86، اسکن‌های قدیمی VAX"
            ],
            [
              "فلسفه",
              "سخت‌افزار ساده، کامپایلر کارکشته",
              "دستورهای قوی برای برنامه‌نویس و کد کوچک‌تر"
            ]
          ]
        },
        {
          "type": "h",
          "text": "حالت‌های آدرس‌دهی (Addressing Modes)"
        },
        {
          "type": "p",
          "text": "هر عملوند باید مشخص کند داده را از کجا بیاوریم. مهم‌ترین حالت‌ها: **فوری (Immediate):** خود داده داخل دستور است (سریع‌ترین، بدون دسترسی حافظه)؛ **مستقیم:** آدرس دقیق خانه در دستور می‌آید؛ **غیرمستقیم:** در خانه‌ای که آدرسش در دستور است، آدرس واقعی داده را نگه می‌دارند (یک دسترسی اضافه برای آن آدرس)؛ **ثباتی:** داده در ثبات است (سریع)؛ **رجستر با جابجایی (Displacement):** آدرس = ثابت + محتوای ثبات پایه؛ **ایندکس:** آدرس = ثابت + ثبات ایندکس (برای آرایه‌ها عالی است)؛ **نسبی:** آدرس نسبـت به PC (برای پرش‌ها و دستورهای موقعیت‌مستقل)؛ **خودافزایشی/خودکاهشی:** ثبات قبل یا بعد از دسترسی یک واحد تغییر می‌کند."
        },
        {
          "type": "steps",
          "items": [
            "برای پیدا کردن Address effective یک حالت ایندکس با ثبات R و ثابت ۱۰۰ اگر R=۲۰۰ باشد: ۱۰۰ + ۲۰۰ = ۳۰۰.",
            "در حالت غیرمستقیم اگر دستور آدرس ۵۰۰ را بدهد: اول محتوای خانهٔ ۵۰۰ را بخوان (مثلاً ۷۴۰)، بعد داده را از خانهٔ ۷۴۰ بردار؛ دو دسترسی حافظه لازم است.",
            "در حالت نسبی برای پرش: آدرس بعد = PC (آدرس دستور بعدی) + جابجایی.",
            "برای آرایهٔ A[i]: حالت رجستر-با-جابجایی یا ایندکس با ثبات پایهٔ A و ثبات ایندکس i."
          ]
        },
        {
          "type": "h",
          "text": "پشته و فراخوانی تابع"
        },
        {
          "type": "p",
          "text": "**پشته (Stack)** بخشی از حافظه برای ذخیرهٔ موقت داده‌هاست که با نماینده‌اش SP (Stack Pointer) کار می‌کند و LIFO است (آخرین ورودی، اولین خروجی). دستورهای **PUSH** (کاهش SP یا نوشتن و افزایش SP بسته به معماری) و **POP** داده را می‌گذارند یا برمی‌دارند. برای فراخوانی تابع: **CALL** آدرس برگشت (در PC) را روی پشته می‌گذارد و پرش می‌کند؛ **RET** آدرس برگشت را از پشته برمی‌دارد و به آن برمی‌گردد. پارامترها و متغیرهای محلی هم روی پشته ذخیره می‌شوند (قاب پشته)."
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "حالت **فوری** سریع‌ترین است چون هیچ دسترسی حافظه‌ای ندارد، بعد ثباتی. حالت **غیرمستقیم** یک دسترسی حافظهٔ اضافه برای خواندن آدرس دارد. در RISC همهٔ عملیات حسابی فقط روی ثبات‌ها انجام می‌شود و دسترسی حافظه فقط با LOAD/STORE است؛ همین باعث سادگی پایپلاین می‌شود. تعداد دستور CALL/RET را با پشته یادت بماند: CALL پشته را یک واحد پر می‌کند، RET خالی می‌کند؛ به همین دلیل بازگشت بدون پایان درست، پشته را پر (Stack Overflow) می‌کند."
        },
        {
          "type": "note",
          "text": "کد زیر یک مثال کوچک از تفاوت RISC و CISC است: در RISC برای جمع دو عدد از حافظه باید اول هر دو را با LOAD به ثبات آورد و بعد ADD و دوباره STORE کرد؛ در CISC ممکن است یک دستور ADD مستقیم روی حافظه، همهٔ این کار را انجام دهد."
        },
        {
          "type": "code",
          "text": "; RISC (MIPS-like)\nLOAD  R1, A      ; R1 = [A]\nLOAD  R2, B      ; R2 = [B]\nADD   R3, R1, R2 ; R3 = R1 + R2\nSTORE R3, C      ; [C] = R3\n\n; CISC (x86-like)\nADD   C, A       ; [C] = [C] + [A]"
        }
      ],
      "terms": [
        {
          "fa": "مجموعه دستورات",
          "en": "ISA",
          "meaning": "قرارداد بین نرم‌افزار و سخت‌افزار: فهرست دستورها، ثبات‌ها، طول دستور و حالت‌های آدرس‌دهی."
        },
        {
          "fa": "حالت آدرس‌دهی",
          "en": "Addressing Mode",
          "meaning": "روشی که عملوند یک دستور با آن پیدا می‌شود (فوری، مستقیم، غیرمستقیم، ثباتی، ایندکس، نسبی)."
        },
        {
          "fa": "RISC",
          "en": "Reduced Instruction Set Computer",
          "meaning": "معماری با دستورهای کم، طول ثابت، ثبات‌های زیاد و دسترسی حافظه فقط با LOAD/STORE."
        },
        {
          "fa": "CISC",
          "en": "Complex Instruction Set Computer",
          "meaning": "معماری با دستورهای زیاد و پیچیده که خودشان کارهای متعددی را انجام می‌دهند."
        },
        {
          "fa": "پشته",
          "en": "Stack",
          "meaning": "حافظهٔ LIFO با نمایندهٔ SP برای ذخیرهٔ آدرس برگشت، پارامترها و متغیرهای محلی."
        }
      ],
      "goldenPoints": [
        "ISA = قرارداد نرم‌افزار و سخت‌افزار؛ کد عملیات + عملوندها.",
        "RISC: دستور کم و ثابت، ثبات‌محور، فقط LOAD/STORE به حافظه، پایپلاین منظم.",
        "CISC: دستور زیاد و متغیر، میکروبرنامه، کد کوتاه‌تر.",
        "فوری سریع‌ترین حالت آدرس‌دهی است؛ غیرمستقیم یک دسترسی حافظهٔ اضافه دارد.",
        "CALL آدرس برگشت را روی پشته می‌گذارد؛ RET آن را برمی‌دارد."
      ],
      "flashcards": [
        {
          "front": "تفاوت اصلی RISC و CISC در دسترسی به حافظه چیست؟",
          "back": "در RISC فقط دستورهای LOAD و STORE به حافظه دسترسی دارند و بقیه روی ثبات‌ها کار می‌کنند؛ در CISC دستورهای حسابی هم می‌توانند مستقیم با حافظه کار کنند."
        },
        {
          "front": "حالت آدرس‌دهی فوری چه ویژگی‌ای دارد؟",
          "back": "خود داده داخل خود دستور است؛ برای خواندنش به حافظه نیاز نیست، پس سریع‌ترین حالت است."
        },
        {
          "front": "حالت آدرس‌دهی غیرمستقیم چند دسترسی حافظه دارد؟",
          "back": "یکی برای خواندن آدرس مؤثر از خانه‌ای که در دستور آمده و یکی برای خواندن خود داده (در مجموع دو دسترسی)."
        },
        {
          "front": "دستور CALL چه کاری با پشته می‌کند؟",
          "back": "آدرس دستور برگشت (PC) را روی پشته ذخیره (PUSH) می‌کند و به آدرس تابع می‌پرد؛ RET آن را برمی‌دارد."
        },
        {
          "front": "در دستور سه‌آدرسی ADD R1, R2, R3 نتیجه کجا ذخیره می‌شود؟",
          "back": "در ثبات R1 (اولین عملوند مقصد است)؛ R2 و R3 عملوندهای ورودی‌اند."
        },
        {
          "front": "کدام معماری طول دستور ثابت دارد؟",
          "back": "RISC؛ در CISC طول دستورها متغیر است."
        }
      ],
      "quiz": [
        {
          "q": "کدام گزینه از ویژگی‌های RISC است؟",
          "options": [
            "دستورهای زیاد و طول متغیر",
            "دسترسی حافظه فقط با LOAD و STORE",
            "واحد کنترل میکروبرنامه‌ای",
            "تعداد ثبات کم"
          ],
          "answer": 1,
          "explanation": "RISC دستورهای کم، طول ثابت، ثبات‌های زیاد و معماری LOAD/STORE دارد؛ گزینه‌های دیگر ویژگی CISC هستند."
        },
        {
          "q": "اگر ثبات ایندکس مقدار ۲۰۰ و ثابت دستور ۱۰۰ باشد، آدرس مؤثر در حالت ایندکس چند است؟",
          "options": [
            "۱۰۰",
            "۲۰۰",
            "۳۰۰",
            "تفاضل آن‌ها"
          ],
          "answer": 2,
          "explanation": "در حالت ایندکس آدرس مؤثر = ثابت + مقدار ثبات ایندکس = ۱۰۰ + ۲۰۰ = ۳۰۰."
        },
        {
          "q": "کدام حالت آدرس‌دهی سریع‌ترین است؟",
          "options": [
            "غیرمستقیم",
            "مستقیم",
            "فوری",
            "نسبی"
          ],
          "answer": 2,
          "explanation": "در حالت فوری خود داده داخل دستور است و هیچ دسترسی حافظه‌ای لازم نیست؛ پس از همه سریع‌تر است."
        },
        {
          "q": "در فراخوانی تابع، دستور RET چه چیزی را از پشته برمی‌دارد؟",
          "options": [
            "پارامترهای تابع",
            "آدرس برگشت",
            "مقدار بازگشتی",
            "شمارهٔ خطای برنامه"
          ],
          "answer": 1,
          "explanation": "CALL آدرس برگشت را روی پشته می‌گذارد و RET همان را برمی‌دارد تا برنامه به نقطهٔ بعد از فراخوانی برگردد."
        },
        {
          "q": "دستور دوآدرسی ADD R1, R2 نتیجه را کجا می‌نویسد؟",
          "options": [
            "در R2",
            "در R1",
            "در حافظه",
            "در انباره"
          ],
          "answer": 1,
          "explanation": "در دستورهای دوآدرسی، مقصد معمولاً عملوند اول است: R1 = R1 + R2."
        }
      ]
    },
    {
      "id": "dsa-2",
      "subjectId": "dsa",
      "week": 3,
      "order": 2,
      "title": "لیست پیوندی و مقایسه با آرایه",
      "subtitle": "گره‌ها و اشاره‌گرها؛ چون قطار واگن‌ها: درج و حذف آسان، دسترسی خطی.",
      "minutes": 13,
      "objectives": [
        "بگویی لیست پیوندی چیست و هر گره از چه بخش‌هایی ساخته می‌شود",
        "انواع لیست پیوندی را نام ببری",
        "هزینهٔ عملیات اصلی لیست پیوندی را بگویی",
        "آرایه و لیست پیوندی را از نظر حافظه و سرعت مقایسه کنی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "در درس قبل دیدیم آرایه چقدر خوب است: دسترسی به هر خانه در یک قدم. اما یک مشکل جدی دارد: اندازه‌اش ثابت است و اگر بخواهی وسط آن یک عضو اضافه یا حذف کنی، باید همهٔ بقیه را جابه‌جا کنی. **لیست پیوندی (Linked List)** آمده تا همین مشکل را حل کند."
        },
        {
          "type": "h",
          "text": "لیست پیوندی (Linked List) چیست؟"
        },
        {
          "type": "p",
          "text": "لیست پیوندی زنجیره‌ای از **گره‌ها (Node)** است که لازم نیست در حافظه پشت سر هم باشند. هر گره دو بخش دارد: **داده (Data)** و یک **اشاره‌گر (Pointer)** به گرهٔ بعدی. گره اول را **سر (Head)** و گره آخر را **دنباله (Tail)** می‌گوییم؛ اشاره‌گر گرهٔ آخر مقدار **NULL** (تهی) است."
        },
        {
          "type": "analogy",
          "title": "قطار واگن‌ها",
          "text": "واگن‌های قطار با قلاب به هم وصل‌اند. برای اضافه کردن یک واگن جدید، لازم نیست کل قطار را جابه‌جا کنی؛ فقط قلاب را باز می‌کنی و واگن جدید را وصل می‌کنی. اما اگر بخواهی خانهٔ دهمین واگن را ببینی، باید از لوکوموتیو شروع کنی و واگن‌ها را بشماری؛ به همین دلیل دسترسی به اندیس در لیست پیوندی کند است."
        },
        {
          "type": "h",
          "text": "انواع لیست پیوندی"
        },
        {
          "type": "list",
          "items": [
            "**یک‌طرفه (Singly Linked List):** هر گره فقط به گره بعدی اشاره دارد؛ پیمایش فقط از سر به دنباله ممکن است.",
            "**دوطرفه (Doubly Linked List):** هر گره دو اشاره‌گر دارد: به گره قبلی و به گره بعدی؛ پیمایش در هر دو جهت ممکن است (ولی حافظهٔ بیشتری می‌خواهد).",
            "**حلقه‌ای (Circular Linked List):** اشاره‌گر گره آخر به جای NULL به گره اول برمی‌گردد؛ مثل دایره‌ای از بازیکنان که نوبت‌ها می‌چرخد."
          ]
        },
        {
          "type": "h",
          "text": "هزینهٔ عملیات (به زبان Big-O)"
        },
        {
          "type": "table",
          "head": [
            "عملیات",
            "لیست پیوندی",
            "توضیح"
          ],
          "rows": [
            [
              "دسترسی به عضو iام",
              "O(n)",
              "باید از سر شروع کنی و i قدم بیایی"
            ],
            [
              "جست‌وجوی یک مقدار",
              "O(n)",
              "باید گره‌ها را یکی‌یکی ببینی"
            ],
            [
              "درج در ابتدا",
              "O(1)",
              "فقط یک گره جدید بساز و به سر وصل کن"
            ],
            [
              "درج بعد از گرهٔ معلوم",
              "O(1)",
              "فقط اشاره‌گرها را عوض کن"
            ],
            [
              "حذف گره (با در دست داشتن قبلی)",
              "O(1)",
              "اشاره‌گر قبلی را به بعدی وصل کن"
            ],
            [
              "حافظهٔ اضافه",
              "دارد",
              "برای هر گره یک اشاره‌گر اضافه لازم است"
            ]
          ]
        },
        {
          "type": "h",
          "text": "مقایسهٔ آرایه و لیست پیوندی"
        },
        {
          "type": "table",
          "head": [
            "ویژگی",
            "آرایه (Array)",
            "لیست پیوندی (Linked List)"
          ],
          "rows": [
            [
              "قرارگیری در حافظه",
              "پیوسته و پشت سر هم",
              "پراکنده؛ گره‌ها با اشاره‌گر به هم وصل‌اند"
            ],
            [
              "دسترسی به اندیس",
              "خیلی سریع O(1)",
              "کند O(n)"
            ],
            [
              "اندازه",
              "معمولاً ثابت",
              "پویا؛ در هر لحظه می‌توان گره اضافه یا حذف کرد"
            ],
            [
              "درج و حذف در میانه",
              "گران (جابه‌جایی بقیه)",
              "ارزان (فقط تغییر اشاره‌گرها)"
            ],
            [
              "حافظهٔ اضافه",
              "ندارد",
              "برای هر گره یک اشاره‌گر"
            ],
            [
              "مناسب برای",
              "دسترسی تصادفی زیاد",
              "درج و حذف زیاد و اندازهٔ نامعلوم"
            ]
          ]
        },
        {
          "type": "h",
          "text": "کاربردهای لیست پیوندی"
        },
        {
          "type": "list",
          "items": [
            "پیاده‌سازی پشته و صف به صورت پویا.",
            "لیست مجاورت (Adjacency List) برای نمایش گراف‌ها.",
            "لیست پخش آهنگ (دکمهٔ بعدی و قبلی) و تاریخچهٔ مرور.",
            "مدیریت حافظهٔ آزاد و ساختارهای پویا مثل Hash Table (در موارد برخورد)."
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "لیست پیوندی: دسترسی به اندیس و جست‌وجو O(n)، ولی درج/حذف در ابتدا یا کنار گره معلوم O(1). آرایه حافظهٔ پیوسته و دسترسی سریع دارد؛ لیست پیوندی پویا است و درج/حذف سریع. لیست دوطرفه دو اشاره‌گر (قبلی و بعدی) دارد."
        }
      ],
      "terms": [
        {
          "fa": "لیست پیوندی",
          "en": "Linked List",
          "meaning": "دنباله‌ای از گره‌ها که هر گره با یک اشاره‌گر به گره بعدی وصل است؛ در حافظه پیوسته نیستند."
        },
        {
          "fa": "گره",
          "en": "Node",
          "meaning": "واحد سازندهٔ لیست پیوندی؛ شامل داده و یک (یا دو) اشاره‌گر."
        },
        {
          "fa": "اشاره‌گر",
          "en": "Pointer",
          "meaning": "متغیری که آدرس خانهٔ حافظهٔ عضو بعدی را نگه می‌دارد."
        },
        {
          "fa": "گره سر",
          "en": "Head",
          "meaning": "اولین گره لیست پیوندی؛ شروع هر پیمایش از همین گره است."
        },
        {
          "fa": "NULL",
          "en": "Null Pointer",
          "meaning": "اشاره‌گر تهی؛ نشان می‌دهد گره بعدی وجود ندارد (پایان لیست)."
        },
        {
          "fa": "لیست دوطرفه",
          "en": "Doubly Linked List",
          "meaning": "لیست پیوندی که هر گره به گره قبلی و بعدی اشاره دارد؛ پیمایش دو جهته ممکن است."
        },
        {
          "fa": "لیست حلقه‌ای",
          "en": "Circular Linked List",
          "meaning": "لیستی که گره آخر آن به جای NULL به گره اول وصل است."
        }
      ],
      "goldenPoints": [
        "هر گره = داده + اشاره‌گر به گره بعدی؛ گره آخر به NULL اشاره دارد.",
        "سر (Head) ابتدای لیست است؛ برای رسیدن به اندیس i باید از سر پیمایش کرد.",
        "درج در ابتدا و حذف با داشتن گره قبلی: O(1)؛ دسترسی به اندیس و جست‌وجو: O(n).",
        "انواع: یک‌طرفه، دوطرفه (قبلی و بعدی)، حلقه‌ای (آخر به اول وصل).",
        "آرایه: حافظه پیوسته، دسترسی O(1)، اندازه ثابت؛ لیست: حافظه پراکنده، اندازه پویا، درج/حذف سریع.",
        "لیست پیوندی برای درج و حذف زیاد خوب است، برای دسترسی تصادفی زیاد بد."
      ],
      "flashcards": [
        {
          "front": "هر گره در لیست پیوندی یک‌طرفه از چه بخش‌هایی تشکیل شده است؟",
          "back": "دو بخش: داده (Data) و اشاره‌گر (Pointer) به گره بعدی؛ گره آخر اشاره‌گر NULL دارد."
        },
        {
          "front": "چرا درج در ابتدای لیست پیوندی O(1) است ولی در آرایه O(n)؟",
          "back": "در لیست فقط یک گره جدید می‌سازیم و اشاره‌گرش را به سر فعلی وصل می‌کنیم؛ ولی در آرایه باید همهٔ خانه‌ها را یک قدم به جلو جابه‌جا کنیم."
        },
        {
          "front": "تفاوت لیست پیوندی یک‌طرفه و دوطرفه چیست؟",
          "back": "در دوطرفه هر گره دو اشاره‌گر دارد (به قبلی و بعدی) و پیمایش در هر دو جهت ممکن است؛ در یک‌طرفه فقط اشاره‌گر به بعدی وجود دارد."
        },
        {
          "front": "لیست حلقه‌ای (Circular Linked List) چیست؟",
          "back": "لیستی که در آن اشاره‌گر گره آخر به جای NULL به گره اول برمی‌گردد؛ پیمایش دوری ممکن می‌شود."
        },
        {
          "front": "دسترسی به عضو iام در لیست پیوندی چه پیچیدگی‌ای دارد و چرا؟",
          "back": "O(n)؛ چون حافظه پیوسته نیست و باید از سر شروع کنیم و i بار به اشاره‌گر بعدی برویم."
        },
        {
          "front": "برای چه کارهایی آرایهٔ پیوندی از آرایهٔ معمولی بهتر است؟",
          "back": "وقتی اندازهٔ داده معلوم نیست یا درج و حذف زیادی در میانه داریم؛ زیرا اندازه پویاست و درج/حذف فقط با تغییر اشاره‌گر انجام می‌شود."
        }
      ],
      "quiz": [
        {
          "q": "هر گره (Node) در یک لیست پیوندی یک‌طرفه از چه اجزایی تشکیل می‌شود؟",
          "options": [
            "فقط داده",
            "داده و یک اشاره‌گر به گره بعدی",
            "دو آرایه",
            "فقط اشاره‌گر"
          ],
          "answer": 1,
          "explanation": "هر گره دادهٔ خود را دارد به‌علاوهٔ یک اشاره‌گر که آدرس گره بعدی را نگه می‌دارد؛ گره آخر به NULL اشاره می‌کند."
        },
        {
          "q": "دسترسی به عضو iام در یک لیست پیوندی یک‌طرفه چه پیچیدگی زمانی دارد؟",
          "options": [
            "O(1)",
            "O(log n)",
            "O(n)",
            "O(n²)"
          ],
          "answer": 2,
          "explanation": "چون گره‌ها در حافظه پیوسته نیستند، باید از سر شروع کرد و i قدم به جلو رفت؛ پس O(n) است."
        },
        {
          "q": "در کدام ساختمان داده درج در ابتدا در زمان ثابت O(1) انجام می‌شود؟",
          "options": [
            "آرایهٔ معمولی",
            "لیست پیوندی",
            "آرایهٔ مرتب",
            "هیچ‌کدام"
          ],
          "answer": 1,
          "explanation": "در لیست پیوندی کافی است یک گره جدید بسازیم و به سر فعلی وصل کنیم؛ ولی در آرایه بابقیهٔ عناصر جابه‌جا شوندجا شوند."
        },
        {
          "q": "کدام گزینه تفاوت اصلی آرایه و لیست پیوندی را درست بیان می‌کند؟",
          "options": [
            "آرایه حافظهٔ پیوسته دارد و دسترسی تصادفی سریع؛ لیست پیوندی پویا است و درج/حذف سریع‌تری دارد",
            "لیست پیوندی دسترسی به اندیس سریع‌تر دارد",
            "آرایه هیچ‌وقت به حافظهٔ اضافه نیاز ندارد و لیست هم ندارد",
            "آرایه همیشه پویاست"
          ],
          "answer": 0,
          "explanation": "آرایه خانه‌های پیوسته دارد و با اندیس در O(1) پیدا می‌شود ولی اندازه‌اش ثابت است؛ لیست پیوندی اندازه پویا و درج/حذف سریع دارد ولی دسترسی‌اش O(n) است."
        },
        {
          "q": "در یک لیست پیوندی دوطرفه (Doubly Linked List)، هر گره چند اشاره‌گر دارد؟",
          "options": [
            "هیچ",
            "یکی",
            "دو (به گره قبلی و بعدی)",
            "سه"
          ],
          "answer": 2,
          "explanation": "در لیست دوطرفه هر گره یک اشاره‌گر به گره قبلی و یک اشاره‌گر به گره بعدی دارد؛ به همین دلیل پیمایش در دو جهت ممکن است."
        }
      ],
      "tags": [
        "لیست پیوندی",
        "لیست دوطرفه",
        "آرایه در برابر لیست",
        "حذف و درج"
      ]
    },
    {
      "id": "en-3",
      "subjectId": "en",
      "week": 3,
      "order": 3,
      "title": "گرامر ضروری متن‌های تخصصی: زمان‌ها، مجهول و وجهی",
      "subtitle": "حال ساده، مجهول (Passive)، افعال کمکی، شرطی، ضمایر موصولی و مقایسه‌ها.",
      "minutes": 14,
      "objectives": [
        "زمان‌های پرکاربرد متن‌های فنی را تشخیص بدهی",
        "جملهٔ مجهول (Passive) را بشناسی و بسازی",
        "کاربرد افعال وجهی (Modals) را بگویی",
        "ضمیر موصولی و جملهٔ شرطی را در متن تشخیص بدهی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "در متن‌های تخصصی انگلیسی، چند ساختار گرامری مدام تکرار می‌شوند. اگر همین چند ساختار را بشناسی، خواندن متن برایت روان می‌شود و سؤال‌های گرامری کنکور را هم راحت می‌زنی."
        },
        {
          "type": "h",
          "text": "زمان‌های پرکاربرد"
        },
        {
          "type": "table",
          "head": [
            "زمان",
            "ساختار",
            "کاربرد در متن فنی",
            "مثال"
          ],
          "rows": [
            [
              "حال ساده (Present Simple)",
              "فاعل + فعل ساده (با he/she/it + s)",
              "حقایق، تعریف‌ها و عملکردها",
              "The CPU executes instructions. (پردازنده دستورها را اجرا می‌کند.)"
            ],
            [
              "حال استمراری (Present Continuous)",
              "am/is/are + verb-ing",
              "کاری که همین حالا در جریان است",
              "The system is processing the request."
            ],
            [
              "گذشته ساده (Past Simple)",
              "فعل + ed (یا شکل دوم)",
              "کار تمام‌شده در گذشته",
              "The engineer fixed the bug."
            ],
            [
              "حال کامل (Present Perfect)",
              "have/has + past participle",
              "از گذشته تا حالا (with since / for)",
              "Researchers have developed new methods."
            ],
            [
              "آینده (Future)",
              "will + فعل ساده",
              "پیش‌بینی و آینده",
              "The update will improve security."
            ]
          ]
        },
        {
          "type": "h",
          "text": "مجهول (Passive Voice): ستارهٔ متن‌های علمی"
        },
        {
          "type": "p",
          "text": "در متن‌های علمی و فنی، معمولاً مهم است «چه اتفاقی افتاد»، نه «چه کسی انجامش داد». برای همین از **جملهٔ مجهول** استفاده می‌کنند: ساختار **be + past participle (اسم مفعول)**. مثال: معلوم `The CPU executes the instructions.` ← مجهول `The instructions are executed by the CPU.` (دستورها توسط CPU اجرا می‌شوند). اگر عامل ذکر نشود هم اشکالی ندارد: `Data is stored in memory.`"
        },
        {
          "type": "table",
          "head": [
            "معلوم (Active)",
            "مجهول (Passive)"
          ],
          "rows": [
            [
              "The system stores the data.",
              "The data is stored by the system."
            ],
            [
              "Programmers write the code.",
              "The code is written by programmers."
            ],
            [
              "The firewall blocks the attack.",
              "The attack is blocked by the firewall."
            ],
            [
              "They have built a new module.",
              "A new module has been built."
            ]
          ]
        },
        {
          "type": "h",
          "text": "افعال وجهی / کمکی (Modal Verbs)"
        },
        {
          "type": "list",
          "items": [
            "**can / could:** توانایی (می‌تواند)؛ 예: This device can process millions of requests.",
            "**may / might:** احتمال یا اجازه (ممکن است)؛ مثال: The process may terminate early.",
            "**must:** اجبار قطعی (باید)؛ مثال: The server must respond within one second.",
            "**should:** توصیه (بهتر است)؛ مثال: You should back up your data regularly.",
            "نکته: بعد از فعل وجهی، فعل به شکل سادهٔ خود می‌آید (بدون s و بدون to)."
          ]
        },
        {
          "type": "h",
          "text": "جملهٔ شرطی نوع اول (First Conditional)"
        },
        {
          "type": "p",
          "text": "ساختار: **If + حال ساده، will + فعل ساده**. برای شرایط واقعی و ممکن: `If the process needs memory, the system will allocate it.` (اگر بسته گم شود، فرستنده آن را دوباره می‌فرستد.)"
        },
        {
          "type": "h",
          "text": "ضمایر موصولی (Relative Pronouns)"
        },
        {
          "type": "list",
          "items": [
            "**who:** برای انسان‌ها — the engineer who designed the system.",
            "**which:** برای اشیاء — the protocol which controls traffic.",
            "**that:** برای هر دو (انسان و شیء) در جمله‌های توضیحی — the process that runs in memory.",
            "**whose:** برای مالکیت — the user whose password was changed.",
            "**where:** برای مکان — the server where the data is stored."
          ]
        },
        {
          "type": "p",
          "text": "جملهٔ موصولی (Relative Clause) اطلاعات بیشتری دربارهٔ یک اسم می‌دهد؛ دقیقاً مثل «فرایندی **که** در حافظه اجرا می‌شود» در فارسی."
        },
        {
          "type": "h",
          "text": "مقایسه‌ها (Comparatives & Superlatives)"
        },
        {
          "type": "list",
          "items": [
            "صفت کوتاه: fast ← faster ← the fastest.",
            "صفت بلند: efficient ← more efficient ← the most efficient.",
            "مثال: Fiber optic is faster than copper. (فیبر نوری از مس سریع‌تر است.) / This is the most reliable method."
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "دیدن «be + past participle» ← جملهٔ مجهول (مثل is stored, are executed). بعد از فعل وجهی (must، can، should) فعل ساده می‌آید. If + حال ساده، will + فعل ساده. who برای انسان، which برای شیء، that برای هر دو."
        }
      ],
      "terms": [
        {
          "fa": "حال ساده",
          "en": "Present Simple",
          "meaning": "زمانی برای بیان حقایق، تعریف‌ها و کارهای همیشگی؛ مثل The CPU executes instructions."
        },
        {
          "fa": "مجهول",
          "en": "Passive Voice",
          "meaning": "ساختار be + past participle که روی خود عمل تأکید دارد نه انجام‌دهنده؛ مثل Data is stored."
        },
        {
          "fa": "اسم مفعول",
          "en": "Past Participle",
          "meaning": "شکل سوم فعل؛ مثل stored، written، executed که در مجهول و حال کامل به کار می‌رود."
        },
        {
          "fa": "فعل وجهی",
          "en": "Modal Verb",
          "meaning": "افعال کمکی مثل can، may، must و should که توانایی، احتمال یا اجبار را می‌رسانند؛ بعد از آن‌ها فعل ساده می‌آید."
        },
        {
          "fa": "ضمیر موصولی",
          "en": "Relative Pronoun",
          "meaning": "کلمه‌ای مثل who، which و that که جملهٔ موصولی را به اسم وصل می‌کند."
        },
        {
          "fa": "جملهٔ شرطی",
          "en": "Conditional Sentence",
          "meaning": "جمله‌ای با if؛ نوع اول: If + حال ساده، will + فعل ساده."
        },
        {
          "fa": "حال کامل",
          "en": "Present Perfect",
          "meaning": "have/has + past participle؛ برای کارهایی از گذشته تا حالا (با since و for)."
        }
      ],
      "goldenPoints": [
        "حال ساده برای حقایق و تعریف‌ها؛ مثال: The CPU executes instructions.",
        "مجهول = be + past participle (اسم مفعول)؛ در متن علمی خیلی رایج است.",
        "معلوم: The CPU executes the instructions ← مجهول: The instructions are executed by the CPU.",
        "افعال وجهی: can (توانایی)، may/might (احتمال)، must (اجبار)، should (توصیه) + فعل ساده.",
        "شرطی نوع اول: If + حال ساده، will + فعل ساده.",
        "who برای انسان، which برای شیء، that برای هر دو؛ صفت کوتاه + er / صفت بلند + more.",
        "حال کامل: have/has + past participle برای کارهایی از گذشته تا حالا."
      ],
      "flashcards": [
        {
          "front": "ساختار جملهٔ مجهول (Passive Voice) چیست؟",
          "back": "be + past participle (اسم مفعول)؛ مثل: Data is stored in memory. یا The attack is blocked by the firewall."
        },
        {
          "front": "جملهٔ معلوم «The CPU executes the instructions» را به مجهول تبدیل کن.",
          "back": "The instructions are executed by the CPU. (دستورها توسط CPU اجرا می‌شوند.)"
        },
        {
          "front": "افعال وجهی must، can و should هر کدام چه معنایی دارند؟",
          "back": "must = باید (اجبار قطعی)؛ can = می‌تواند (توانایی)؛ should = بهتر است (توصیه). بعد از هر سه، فعل ساده می‌آید."
        },
        {
          "front": "جملهٔ شرطی نوع اول چه ساختاری دارد؟",
          "back": "If + حال ساده، will + فعل ساده؛ مثل: If the process needs memory, the system will allocate it."
        },
        {
          "front": "ضمایر موصولی who، which و that کجا به کار می‌روند؟",
          "back": "who برای انسان‌ها؛ which برای اشیاء؛ that برای هر دو. مثال: the process that runs in memory."
        },
        {
          "front": "تفاوت حال ساده و حال استمراری را با مثال بگو.",
          "back": "حال ساده برای حقایق و کارهای همیشگی: The system stores the data. حال استمراری (am/is/are + verb-ing) برای کار در جریان: The system is processing the request."
        }
      ],
      "quiz": [
        {
          "q": "کدام جمله مجهول (Passive) است؟",
          "options": [
            "The system stores the data.",
            "Data is stored in memory.",
            "Programmers write the code.",
            "The firewall blocks attacks."
          ],
          "answer": 1,
          "explanation": "در «Data is stored in memory» ساختار be (is) + past participle (stored) داریم و روی خود عمل تأکید است؛ سه گزینهٔ دیگر معلوم‌اند."
        },
        {
          "q": "کدام فعل وجهی «اجبار قطعی» را می‌رساند؟",
          "options": [
            "may",
            "can",
            "must",
            "might"
          ],
          "answer": 2,
          "explanation": "must یعنی باید (اجبار قطعی)؛ may/might احتمال و can توانایی را می‌رسانند."
        },
        {
          "q": "در جملهٔ «If the connection drops, the program _____ again»، کدام گزینه درست است؟",
          "options": [
            "will reconnect",
            "reconnect",
            "reconnected",
            "is reconnect"
          ],
          "answer": 0,
          "explanation": "در شرطی نوع اول، بعد از جملهٔ If + حال ساده، در جملهٔ اصلی will + فعل ساده می‌آید: will reconnect."
        },
        {
          "q": "کدام ضمیر موصولی به‌طور خاص برای «انسان» به کار می‌رود؟",
          "options": [
            "which",
            "who",
            "where",
            "whose"
          ],
          "answer": 1,
          "explanation": "who برای انسان‌هاست؛ which برای اشیاء و where برای مکان. whose برای مالکیت است."
        },
        {
          "q": "معادل مجهول جملهٔ «The firewall blocks the attack» کدام است؟",
          "options": [
            "The attack blocks the firewall.",
            "The attack is blocked by the firewall.",
            "The firewall is blocked the attack.",
            "The attack has block the firewall."
          ],
          "answer": 1,
          "explanation": "فعلی که مفعول جملهٔ معلوم است، به فاعل جملهٔ مجهول تبدیل می‌شود: The attack + is + blocked + by the firewall."
        }
      ],
      "tags": [
        "زمان‌ها",
        "مجهول",
        "وجهی‌ها",
        "گرامر تخصصی"
      ]
    },
    {
      "id": "toc-2",
      "subjectId": "toc",
      "week": 4,
      "order": 2,
      "title": "NFA و تبدیل آن به DFA",
      "subtitle": "ماشین غیرقطعی، انتقال ε، تفاوت NFA و DFA و روش ساخت‌وساز (Subset Construction) با مثال.",
      "minutes": 16,
      "tags": [
        "NFA",
        "تبدیل NFA به DFA",
        "ε-انتقال",
        "زیرمجموعه‌سازی"
      ],
      "objectives": [
        "تفاوت NFA و DFA را با مثال توضیح بدهی",
        "بگویی چرا هر NFA هم‌زبان یک DFA دارد",
        "مراحل تبدیل NFA به DFA (زیرمجموعه‌سازی) را انجام بدهی",
        "انتقال ε و بستار ε را حساب کنی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "**NFA (ماشین حالت متناهی غیرقطعی)** نسخهٔ آزادتر DFA است: می‌تواند برای یک حالت و یک نماد چند انتقال داشته باشد، می‌تواند **انتقال ε** (رفتن به حالت دیگر بدون خواندن نماد) داشته باشد، و می‌تواند اصلاً برای یک نماد انتقال نداشته باشد. یک رشته پذیرفته می‌شود اگر **حداقل یک مسیر** از حالت شروع تا حالت پایانی وجود داشته باشد."
        },
        {
          "type": "analogy",
          "title": "ذوق‌زدن در مسیر",
          "text": "NFA مثل کسی است که وقتی به دوراهی می‌رسد، هم‌زمان هر دو راه را امتحان می‌کند؛ اگر یکی از راه‌ها به مقصد برسد کافی است. DFA مثل کسی است که باید همان اول تصمیم بگیرد و یک راه برود، ولی با «گروهی‌کردن حالت‌های ممکن» همان نتیجه را می‌گیرد."
        },
        {
          "type": "h",
          "text": "چرا NFA برای طراحی راحت‌تر است؟"
        },
        {
          "type": "p",
          "text": "برای خیلی از زبان‌ها، طراحی NFA راحت‌تر از DFA است. مثال: زبان «رشته‌هایی که در سومین جایگاه از آخر، نماد ۱ دارند» (مثل ۱۰۱۱ که سومین از آخرش ۱ است). با DFA باید ۲^۳ = ۸ حالت برای نگه‌داشتن سه نماد آخر داشته باشیم، ولی NFA فقط با **حدس** می‌گوید: «شاید از اینجا ۳ نماد آخر شروع می‌شود» و شاخهٔ کنارش را هم ادامه می‌دهد. اگر مسیر حدسی درست باشد، رشته پذیرفته می‌شود."
        },
        {
          "type": "h",
          "text": "قضیهٔ مهم: قدرت NFA و DFA یکی است"
        },
        {
          "type": "p",
          "text": "هر DFA به‌طور بدیهی یک NFA است. قضیهٔ اصلی این است که هر NFA هم‌زبان یک DFA است؛ پس هر دو دقیقاً **زبان‌های منظم (Regular Languages)** را تعریف می‌کنند. تبدیل NFA به DFA با روش **زیرمجموعه‌سازی (Subset Construction)** انجام می‌شود: حالت‌های DFA مجموعه‌هایی از حالت‌های NFA هستند. اگر NFA n حالت داشته باشد، DFA حاصل حداکثر ۲^n حالت دارد (اغلب بسیار کمتر)."
        },
        {
          "type": "steps",
          "items": [
            "۱) حالت شروع DFA را «بستار ε از حالت شروع NFA» بگذار؛ منظور همهٔ حالت‌های قابل‌دسترسی با صفر یا چند انتقال ε است (خود حالت شروع هم داخلش است).",
            "۲) برای هر مجموعهٔ حالت S که هنوز بررسی نشده و هر نماد a از الفبا: از همهٔ حالت‌های S با a برو به حالت‌های بعدی در NFA، بعد بستار ε آن‌ها را بگیر؛ مجموعهٔ حاصل، حالت بعدی DFA روی a است.",
            "۳) اگر مجموعهٔ جدیدی به دست آمد آن را به فهرست حالت‌های DFA اضافه کن و بعداً بررسی‌اش کن.",
            "۴) حالت‌های پایانی DFA آن‌هایی هستند که مجموعه‌شان دست‌کم یک حالت پایانی NFA دارد.",
            "۵) مجموعه‌های خالی (اگر پیش بیایند) به یک حالت تله (Trap) می‌روند که غیرپایانی است."
          ]
        },
        {
          "type": "p",
          "text": "مثال کوچک: NFA با حالت‌های {q0, q1}، الفبای {0,1}، شروع q0 و پایانی q1؛ از q0 با 0 به q0 و q1، از q0 با 1 به q0، از q1 با 1 به q1 (زبان: رشته‌هایی که شامل 01 هستند).: حالت شروع DFA برابر {q0} است. از {q0} با 0 می‌رسیم به {q0,q1} و با 1 به {q0}. از {q0,q1} با 0 به {q0,q1}، با 1 به {q0,q1}. پس DFA سه حالت {q0}، {q0,q1} (پایانی) دارد؛ چون یک مجموعه شامل q1 است، پایانی است. همین‌جا دیدیم که NFA دو حالته به DFA دوزبانه ساده تبدیل شد."
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "برای «سومین نماد از آخر»: NFA با n+۱ حالت (برای n از آخر) کافی است ولی DFA حداقل ۲^n حالت لازم دارد؛ مثلاً ۳ نماد از آخر → حداقل ۸ حالت DFA. انتقال ε یعنی «بدون مصرف نماد جابه‌جا شو»؛ در بستار ε باید زنجیرهٔ εها را هم دنبال کنی. هر NFA با n حالت حداکثر ۲^n حالت DFA می‌دهد و حداقل حالت‌های DFA ممکن است به آن نرسد (بعضی مجموعه‌ها دست‌نیافتنی‌اند)."
        },
        {
          "type": "note",
          "text": "چرا نظریه‌پردازها NFA را دوست دارند؟ چون خیلی از ساخت‌ها (مثل الحاق و ستارهٔ عبارات منظم) با NFA طبیعی‌اند؛ بعد با زیرمجموعه‌سازی به DFA و بعد با کمینه‌سازی (درس ۳) به ماشین بهینه می‌رسیم."
        }
      ],
      "terms": [
        {
          "fa": "NFA",
          "en": "Nondeterministic Finite Automaton",
          "meaning": "ماشین حالت متناهی غیرقطعی با انتقال‌های چندگانه و ε؛ رشته وقتی پذیرفته می‌شود که یک مسیر پذیرش وجود داشته باشد."
        },
        {
          "fa": "انتقال ε",
          "en": "ε-Transition",
          "meaning": "جابه‌جایی بین حالت‌ها بدون خواندن هیچ نمادی از ورودی."
        },
        {
          "fa": "بستار ε",
          "en": "ε-Closure",
          "meaning": "مجموعهٔ همهٔ حالت‌هایی که با صفر یا چند انتقال ε از یک حالت قابل دسترسی‌اند."
        },
        {
          "fa": "زیرمجموعه‌سازی",
          "en": "Subset Construction",
          "meaning": "روش تبدیل NFA به DFA که حالت‌های DFA مجموعه‌هایی از حالت‌های NFA هستند."
        },
        {
          "fa": "زبان منظم",
          "en": "Regular Language",
          "meaning": "زبانی که با یک DFA (و معادل آن NFA یا عبارت منظم) قابل تعریف است."
        }
      ],
      "goldenPoints": [
        "NFA: چند انتقال برای یک نماد، انتقال ε، بدون محدودیت؛ پذیرش با وجود حداقل یک مسیر.",
        "هر NFA هم‌زبان یک DFA است؛ پس DFA و NFA قدرت یکسانی دارند.",
        "زیرمجموعه‌سازی: حالت‌های DFA = زیرمجموعه‌های حالت‌های NFA (حداکثر ۲^n).",
        "حالت پایانی DFA مجموعه‌ای است که دست‌کم یک حالت پایانی NFA دارد.",
        "زبان «n-اُم از آخر» با NFA ساده (n+۱ حالت) ولی DFA حداقل ۲^n حالت می‌خواهد."
      ],
      "flashcards": [
        {
          "front": "سه آزادی اصلی NFA نسبت به DFA چیست؟",
          "back": "چند انتقال برای یک نماد، انتقال ε، و نبودن انتقال برای بعضی نمادها (پذیرش با وجود یک مسیر)."
        },
        {
          "front": "بستار ε چیست؟",
          "back": "همهٔ حالت‌هایی که با صفر یا چند انتقال ε از یک حالت می‌توان به آن‌ها رسید؛ خود حالت هم شامل است."
        },
        {
          "front": "اگر NFA هفت حالت داشته باشد، DFA حاصل حداکثر چند حالت دارد؟",
          "back": "۲^۷ = ۱۲۸ حالت (در بدترین حالت؛ اغلب کمتر می‌شود)."
        },
        {
          "front": "DFA زبان «سومین نماد از آخر ۱ است» حداقل چند حالت دارد؟",
          "back": "۲^۳ = ۸ حالت؛ چون باید سه نماد آخر را به خاطر بسپارد."
        },
        {
          "front": "حالت پایانی در DFA ساخته‌شده از NFA چطور تعیین می‌شود؟",
          "back": "هر مجموعه‌حالتی که دست‌کم یک حالت پایانی NFA در آن باشد، در DFA پایانی است."
        },
        {
          "front": "آیا NFA می‌تواند زبانی غیرمنظم بشناسد؟",
          "back": "نه؛ هر NFA هم‌زبان یک DFA است، پس فقط زبان‌های منظم را می‌شناسد."
        }
      ],
      "quiz": [
        {
          "q": "کدام ویژگی مخصوص NFA است و DFA ندارد؟",
          "options": [
            "حالت پایانی",
            "تابع انتقال با چند خروجی برای یک نماد",
            "حالت شروع",
            "الفبای متناهی"
          ],
          "answer": 1,
          "explanation": "در DFA هر حالت و نماد دقیقاً یک حالت بعدی دارد؛ در NFA می‌توان چند انتقال (یا انتقال ε) داشت."
        },
        {
          "q": "اگر NFA چهار حالت داشته باشد، DFA حاصل حداکثر چند حالت دارد؟",
          "options": [
            "۴",
            "۸",
            "۱۶",
            "۶۴"
          ],
          "answer": 2,
          "explanation": "تعداد زیرمجموعه‌های یک مجموعهٔ ۴ عضوی ۲^۴ = ۱۶ است؛ پس DFA حداکثر ۱۶ حالت دارد."
        },
        {
          "q": "بستار ε از حالت q0 که انتقال ε به q1 و از q1 انتقال ε به q2 دارد، کدام است؟",
          "options": [
            "{q0}",
            "{q0,q1}",
            "{q0,q1,q2}",
            "{q1,q2}"
          ],
          "answer": 2,
          "explanation": "با صفر انتقال ε خود q0، با یکی q1 و با دو انتقال q2 قابل دسترسی است؛ پس بستار {q0,q1,q2}."
        },
        {
          "q": "زبان «رشته‌هایی که در دومین جایگاه از آخر نماد ۱ دارند» با DFA حداقل چند حالت دارد؟",
          "options": [
            "۲",
            "۳",
            "۴",
            "۸"
          ],
          "answer": 2,
          "explanation": "باید دو نماد آخر به خاطر سپرده شود؛ ۲^۲ = ۴ حالت. با NFA فقط ۳ حالت کافی است."
        },
        {
          "q": "در تبدیل NFA به DFA، حالت‌های DFA چه هستند؟",
          "options": [
            "همان حالت‌های NFA",
            "زیرمجموعه‌هایی از حالت‌های NFA",
            "رشته‌های ورودی",
            "نمادهای الفبا"
          ],
          "answer": 1,
          "explanation": "روش زیرمجموعه‌سازی: هر حالت DFA یک مجموعه از حالت‌های NFA است که نشان می‌دهد NFA پس از خواندن ورودی ممکن است در کدام حالت‌ها باشد."
        }
      ]
    },
    {
      "id": "os-2",
      "subjectId": "os",
      "week": 4,
      "order": 2,
      "title": "فرایند و نخ (Process و Thread)",
      "subtitle": "برنامهٔ روی دیسک چطور به یک برنامهٔ در حال اجرا تبدیل می‌شود؟",
      "minutes": 13,
      "objectives": [
        "تفاوت برنامه و فرایند را با مثال توضیح بدهی",
        "اجزای فرایند در حافظه و محتویات PCB را نام ببری",
        "پنج وضعیت فرایند و انتقال‌های بین آن‌ها را بگویی",
        "تفاوت فرایند و نخ را در سه ویژگی بگویی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "تا حالا بارها برنامه باز کرده‌ای. اما وقتی روی آیکون یک برنامه دوبار کلیک می‌کنی دقیقاً چه چیزی ساخته می‌شود؟ جواب: یک **فرایند (Process)**."
        },
        {
          "type": "h",
          "text": "برنامه در برابر فرایند"
        },
        {
          "type": "p",
          "text": "**برنامه (Program)** یک فایل روی دیسک است که دستورها را در خود دارد و به تنهایی هیچ کاری نمی‌کند. **فرایند (Process)** همان برنامه است به‌همراه همهٔ چیزهایی که برای اجرا لازم دارد (حافظه، ثبات‌های پردازنده، فایل‌های باز) و در حال اجراست. از یک برنامه می‌توان چند فرایند ساخت؛ مثلاً دو پنجرهٔ جدا از یک مرورگر، دو فرایند جدا هستند."
        },
        {
          "type": "analogy",
          "title": "دستور غذا و آشپزی",
          "text": "دستور غذا در کتاب (برنامه) قابل خوردن نیست؛ اما وقتی آشپز از روی آن در آشپزخانه با قابلمه و گاز روشن غذا می‌پزد، آن آشپزی «فرایند» است. دو آشپز می‌توانند از یک دستور، دو غذای جدا بپزند: یک برنامه، چند فرایند."
        },
        {
          "type": "h",
          "text": "فرایند در حافظه از چه بخش‌هایی ساخته شده؟"
        },
        {
          "type": "list",
          "items": [
            "**بخش متن (Text / Code):** دستورهای برنامه.",
            "**بخش داده (Data):** متغیرهای سراسری و ثابت‌ها.",
            "**پشته (Stack):** اطلاعات فراخوانی تابع‌ها و متغیرهای محلی؛ با هر تابع جدید یک قاب به آن اضافه و با برگشت حذف می‌شود.",
            "**هیپ (Heap):** حافظهٔ پویا که برنامه در زمان اجرا درخواست می‌کند (مثل ساختن اشیاء جدید)."
          ]
        },
        {
          "type": "h",
          "text": "شناسنامهٔ فرایند: بلوک کنترل فرایند (PCB)"
        },
        {
          "type": "p",
          "text": "سیستمعامل برای هر فرایند یک بلوک اطلاعاتی نگه می‌دارد به نام **بلوک کنترل فرایند (Process Control Block — PCB)**. مهم‌ترین چیزهای داخل PCB: شناسهٔ فرایند (PID)، **وضعیت** فرایند، **شمارندهٔ برنامه (Program Counter)** یعنی آدرس دستور بعدی، مقدار ثبات‌ها، اطلاعات حافظه (مثل جدول صفحات)، فهرست فایل‌های باز، و اولویت."
        },
        {
          "type": "p",
          "text": "وقتی پردازنده از فرایندی به فرایند دیگر می‌رود، سیستمعامل PCB فرایند فعلی را ذخیره می‌کند و PCB فرایند بعدی را بازیابی می‌کند. به این جابه‌جایی **تعویض زمینه (Context Switch)** می‌گویند. دقت کن: تعویض زمینه کار «مفیدی» انجام نمی‌دهد؛ فقط هزینهٔ زمان دارد (Overhead)."
        },
        {
          "type": "h",
          "text": "پنج وضعیت فرایند"
        },
        {
          "type": "list",
          "items": [
            "**جدید (New):** فرایند تازه ساخته شده است.",
            "**آماده (Ready):** همه‌چیز برای اجرا آماده است و در صف پردازنده منتظر نوبت است.",
            "**در حال اجرا (Running):** پردازندهٔ مرکزی همین حالا دستورهای آن را اجرا می‌کند.",
            "**در انتظار (Waiting / Blocked):** منتظر رویدادی است؛ مثل تمام شدن خواندن از دیسک یا ورود اطلاعات از کاربر.",
            "**خاتمه‌یافته (Terminated):** کارش تمام شده و منابعش آزاد می‌شود."
          ]
        },
        {
          "type": "p",
          "text": "انتقال‌های اصلی: از آماده به در حال اجرا (زمان‌بخش او را انتخاب کرد)؛ از در حال اجرا به آماده (وقت تمام شد یا فرایند بالاتر اولویت پیدا کرد)؛ از در حال اجرا به انتظار (درخواست ورودی/خروجی داد)؛ از انتظار به آماده (انتظار تمام شد)؛ از در حال اجرا به خاتمه‌یافته (پایان کار). فرایند در انتظار هیچ‌وقت مستقیم به «در حال اجرا» نمی‌رود؛ اول باید به آماده برگردد."
        },
        {
          "type": "h",
          "text": "نخ (Thread): فرایندِ سبک"
        },
        {
          "type": "p",
          "text": "هر فرایند می‌تواند چند مسیر اجرای همزمان داشته باشد که به هر کدام یک **نخ (Thread)** می‌گوییم. نخ‌ها **همهٔ حافظه و منابع فرایند را مشترک** دارند (کد، داده، فایل‌های باز)، ولی هر کدام **پشته، ثبات‌ها و شمارندهٔ برنامهٔ جداگانه** دارند."
        },
        {
          "type": "analogy",
          "title": "آشپزخانهٔ مشترک",
          "text": "فرایند مثل یک آشپزخانه است و نخ‌ها چند آشپز در همان آشپزخانه: قابلمه‌ها و مواد (حافظه) مشترک است، ولی هر آشپز دست خودش و کار خودش را دارد. ساختن یک آشپز جدید (فرایند جدید) گران است؛ اضافه کردن یک آشپز به آشپزخانهٔ موجود (نخ جدید) ارزان و سریع است — اما اگر آشپزخانه آتش بگیرد، همهٔ آشپزها در خطرند."
        },
        {
          "type": "table",
          "head": [
            "ویژگی",
            "فرایند (Process)",
            "نخ (Thread)"
          ],
          "rows": [
            [
              "حافظه",
              "مجزای خودش",
              "مشترک با نخ‌های همان فرایند"
            ],
            [
              "پشته و ثبات‌ها",
              "جدا برای هر فرایند",
              "جدا برای هر نخ"
            ],
            [
              "هزینهٔ ساخت و تعویض",
              "سنگین",
              "سبک و سریع"
            ],
            [
              "ارتباط",
              "نیازمند مکانیسم‌های بین‌فرایندی",
              "آسان، از طریق حافظهٔ مشترک"
            ],
            [
              "استقلال و امنیت",
              "خرابی یک فرایند روی بقیه اثر ندارد",
              "خرابی یک نخ می‌تواند کل فرایند را از کار بیندازد"
            ]
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "برنامه = ایستا روی دیسک؛ فرایند = در حال اجرا + منابع. PCB = شناسنامهٔ فرایند. تعویض زمینه = ذخیره و بازیابی PCB. نخ‌ها حافظه را مشترک دارند ولی پشته و ثبات‌ها جدا است. Waiting هرگز مستقیم به Running نمی‌رود."
        }
      ],
      "terms": [
        {
          "fa": "فرایند",
          "en": "Process",
          "meaning": "برنامهٔ در حال اجرا به‌همراه منابعش (حافظه، ثبات‌ها، فایل‌های باز)."
        },
        {
          "fa": "بلوک کنترل فرایند",
          "en": "Process Control Block (PCB)",
          "meaning": "ساختار دادهٔ سیستمعامل که اطلاعات هر فرایند مثل PID، وضعیت و شمارندهٔ برنامه را نگه می‌دارد."
        },
        {
          "fa": "تعویض زمینه",
          "en": "Context Switch",
          "meaning": "ذخیره کردن وضعیت فرایند فعلی و بازیابی وضعیت فرایند بعدی هنگام جابه‌جایی پردازنده."
        },
        {
          "fa": "نخ",
          "en": "Thread",
          "meaning": "واحد سبک اجرا داخل یک فرایند که حافظه را با نخ‌های دیگر مشترک دارد ولی پشته و ثبات‌های جدا دارد."
        },
        {
          "fa": "چندریسمانی",
          "en": "Multithreading",
          "meaning": "قابلیت اجرای چند نخ در یک فرایند به‌طور همزمان."
        },
        {
          "fa": "شمارندهٔ برنامه",
          "en": "Program Counter (PC)",
          "meaning": "ثبتی که آدرس دستور بعدی در حال اجرا را نگه می‌دارد."
        },
        {
          "fa": "وضعیت آماده",
          "en": "Ready State",
          "meaning": "فرایندی که همه‌چیز برای اجرا دارد و فقط منتظر نوبت پردازنده است."
        }
      ],
      "goldenPoints": [
        "برنامه یک فایل روی دیسک است؛ فرایند = برنامهٔ در حال اجرا + منابع.",
        "بخش‌های فرایند در حافظه: متن (کد)، داده، پشته (Stack)، هیپ (Heap).",
        "PCB: PID، وضعیت، شمارندهٔ برنامه، ثبات‌ها، اطلاعات حافظه، فایل‌های باز.",
        "پنج وضعیت: جدید، آماده، در حال اجرا، در انتظار، خاتمه‌یافته.",
        "انتظار (Waiting) فقط به آماده برمی‌گردد؛ هرگز مستقیم به در حال اجرا نمی‌رود.",
        "نخ‌ها حافظهٔ فرایند را مشترک دارند ولی پشته و ثبات‌های جدا؛ تعویض نخ از تعویض فرایند سبک‌تر است."
      ],
      "flashcards": [
        {
          "front": "تفاوت برنامه و فرایند چیست؟",
          "back": "برنامه یک فایل ایستا روی دیسک است؛ فرایند همان برنامه به‌همراه حافظه، ثبات‌ها و فایل‌های باز است که در حال اجراست."
        },
        {
          "front": "بخش‌های یک فرایند در حافظه کدام‌اند؟",
          "back": "بخش متن (کد)، بخش داده (متغیرهای سراسری)، پشته (Stack برای فراخوانی تابع‌ها) و هیپ (Heap برای حافظهٔ پویا)."
        },
        {
          "front": "PCB چیست و چه چیزهایی در آن نگه داشته می‌شود؟",
          "back": "بلوک کنترل فرایند؛ شناسنامهٔ فرایند شامل PID، وضعیت، شمارندهٔ برنامه، ثبات‌ها، اطلاعات حافظه، فایل‌های باز و اولویت."
        },
        {
          "front": "پنج وضعیت فرایند را نام ببر.",
          "back": "جدید (New)، آماده (Ready)، در حال اجرا (Running)، در انتظار (Waiting/Blocked)، خاتمه‌یافته (Terminated)."
        },
        {
          "front": "تعویض زمینه (Context Switch) چیست؟",
          "back": "ذخیره کردن PCB فرایند فعلی و بازیابی PCB فرایند بعدی هنگام جابه‌جایی پردازنده؛ زمان‌بر است و کار مفیدی انجام نمی‌دهد."
        },
        {
          "front": "در نخ (Thread)، چه چیزهایی مشترک و چه چیزهایی جدا هستند؟",
          "back": "حافظه، کد و فایل‌های باز فرایند مشترک است؛ پشته، ثبات‌ها و شمارندهٔ برنامه برای هر نخ جداست."
        }
      ],
      "quiz": [
        {
          "q": "کدام جمله دربارهٔ برنامه و فرایند درست است؟",
          "options": [
            "برنامه نسخهٔ در حال اجرای فرایند است",
            "از یک برنامه می‌توان چند فرایند ساخت",
            "هر فرایند فقط یک برنامهٔ منحصربه‌فرد دارد و برنامه‌ها فرایند نیستند",
            "فرایند همان فایل اجرایی روی دیسک است"
          ],
          "answer": 1,
          "explanation": "برنامه فایل ایستا روی دیسک است و فرایند نسخهٔ در حال اجرای آن با منابعش است؛ می‌توان یک برنامه را چند بار اجرا کرد و چند فرایند جدا داشت."
        },
        {
          "q": "شمارندهٔ برنامه (Program Counter) و اطلاعات وضعیت فرایند در کدام ساختار نگه داشته می‌شود؟",
          "options": [
            "هیپ",
            "پشته",
            "بلوک کنترل فرایند (PCB)",
            "جدول فایل‌ها"
          ],
          "answer": 2,
          "explanation": "PCB شناسنامهٔ فرایند است و شامل PID، وضعیت، شمارندهٔ برنامه، ثبات‌ها، اطلاعات حافظه و فایل‌های باز می‌شود."
        },
        {
          "q": "فرایندی که در وضعیت «در انتظار (Waiting)» است پس از تمام شدن انتظارش (مثلاً پایان خواندن از دیسک) به کدام وضعیت می‌رود؟",
          "options": [
            "مستقیم به در حال اجرا (Running)",
            "به آماده (Ready)",
            "به خاتمه‌یافته (Terminated)",
            "به جدید (New)"
          ],
          "answer": 1,
          "explanation": "فرایند منتظر پس از رفع انتظار اول به صف آماده برمی‌گردد و زمان‌بخش دوباره باید او را برای اجرا انتخاب کند؛ رفتن مستقیم از Waiting به Running در مدل پنج‌وضعیتی وجود ندارد."
        },
        {
          "q": "کدام مورد بین نخ‌های یک فرایند مشترک است؟",
          "options": [
            "پشته (Stack)",
            "ثبات‌های پردازنده",
            "شمارندهٔ برنامه",
            "حافظهٔ کد و داده و فایل‌های باز"
          ],
          "answer": 3,
          "explanation": "نخ‌ها فضای حافظه و منابع فرایند (کد، داده، فایل‌ها) را مشترک دارند، ولی پشته، ثبات‌ها و شمارندهٔ برنامهٔ هر نخ جداست."
        },
        {
          "q": "کدام گزینه دربارهٔ هزینهٔ تعویض نخ در مقایسه با تعویض فرایند درست است؟",
          "options": [
            "تعویض نخ سنگین‌تر است چون حافظهٔ مشترک دارد",
            "تعویض نخ سبک‌تر و سریع‌تر است",
            "هیچ تفاوتی ندارند",
            "تعویض فرایند اصلاً هزینه ندارد"
          ],
          "answer": 1,
          "explanation": "چون نخ‌ها فضای حافظه را مشترک دارند و تغییر جدول حافظه لازم نیست، تعویض بین نخ‌های یک فرایند سبک‌تر و سریع‌تر از تعویض بین دو فرایند است."
        }
      ],
      "tags": [
        "فرایند",
        "نخ (Thread)",
        "حالت‌های فرایند",
        "PCB"
      ]
    },
    {
      "id": "ai-2",
      "subjectId": "ai",
      "week": 4,
      "order": 2,
      "title": "یادگیری ماشین: ماشین چطور یاد می‌گیرد؟",
      "subtitle": "داده، ویژگی، برچسب، مدل؛ و اینکه چرا «حفظ کردن» بد است.",
      "minutes": 13,
      "objectives": [
        "بگویی یادگیری ماشین با داده چه کار می‌کند",
        "اجزای دادهٔ آموزشی (ویژگی و برچسب) را تشخیص بدهی",
        "سه نوع یادگیری ماشین را با مثال جدا کنی",
        "بیش‌برازش و راه‌های جلوگیری از آن را توضیح بدهی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "در درس قبل دیدیم که یادگیری ماشین (Machine Learning) زیرمجموعهٔ هوش مصنوعی است. حالا می‌خواهیم بفهمیم «یاد گرفتن» ماشین دقیقاً یعنی چه. جواب کوتاه: **ماشین از روی داده یاد می‌گیرد، نه از روی قانون‌هایی که ما می‌نویسیم.**"
        },
        {
          "type": "h",
          "text": "زبان مشترک ما با ماشین: داده"
        },
        {
          "type": "p",
          "text": "دادهٔ آموزشی معمولاً یک جدول است. هر ردیف یک **نمونه (Sample)** است. هر ستون یک **ویژگی (Feature)** و ستون آخر معمولاً **برچسب (Label)** است؛ یعنی همان جواب درست که ما می‌خواهیم ماشین یاد بگیرد پیش‌بینی کند."
        },
        {
          "type": "table",
          "head": [
            "ویژگی ۱: تعداد پا",
            "ویژگی ۲: جنس",
            "ویژگی ۳: رنگی؟",
            "برچسب (Label)"
          ],
          "rows": [
            [
              "۴",
              "چوب",
              "خیر",
              "میز"
            ],
            [
              "۴",
              "چوب",
              "خیر",
              "صندلی"
            ],
            [
              "۱",
              "فلز",
              "بله",
              "لامپ"
            ],
            [
              "۰",
              "پلاستیک",
              "بله",
              "توپ"
            ]
          ]
        },
        {
          "type": "analogy",
          "title": "جزوهٔ تمرین و آزمون",
          "text": "یادگیری ماشین مثل دانش‌آموزی است که با دفترچهٔ تمرین (دادهٔ آموزش) سر و کار دارد. ما وسط تمرین‌ها به او می‌گوییم «جواب این سؤال این است»؛ بعد سراغ تمرین‌های بعدی می‌رویم. امتحان اصلی هم داده‌ای است که او هرگز ندیده (دادهٔ آزمون). اگر دانش‌آموز فقط جواب تمرین‌ها را حفظ کند و در امتحان جدید خراب شود، به این می‌گوییم «بیش‌برازش»."
        },
        {
          "type": "h",
          "text": "مراحل یک پروژهٔ یادگیری ماشین (از صفر)"
        },
        {
          "type": "steps",
          "items": [
            "**جمع‌آوری داده (Data Collection):** دادهٔ کافی و متنوع جمع می‌کنیم.",
            "**آماده‌سازی داده (Preprocessing):** داده‌های ناقص یا اشتباه را تمیز می‌کنیم.",
            "**انتخاب ویژگی (Feature Selection):** ویژگی‌های به‌دردبخور را نگه می‌داریم.",
            "**آموزش مدل (Training):** الگوریتم را روی دادهٔ آموزش می‌گذاریم تا الگو پیدا کند.",
            "**ارزیابی (Evaluation):** مدل را روی دادهٔ آزمون که هرگز ندیده امتحان می‌کنیم.",
            "**استفاده / استنتاج (Inference):** مدل آماده را روی داده‌های واقعی جدید به کار می‌بریم."
          ]
        },
        {
          "type": "h",
          "text": "سه نوع یادگیری ماشین"
        },
        {
          "type": "table",
          "head": [
            "نوع",
            "برچسب دارد؟",
            "هدف",
            "مثال"
          ],
          "rows": [
            [
              "یادگیری نظارت‌شده (Supervised)",
              "بله",
              "پیش‌بینی برچسب: دسته‌بندی (Classification) یا پیش‌بینی عدد (Regression)",
              "تشخیص هرزنامه؛ پیش‌بینی قیمت خانه"
            ],
            [
              "یادگیری بدون نظارت (Unsupervised)",
              "خیر",
              "کشف ساختار پنهان؛ مثل خوشه‌بندی (Clustering)",
              "گروه‌بندی مشتریان مشابه"
            ],
            [
              "یادگیری تقویتی (Reinforcement)",
              "نه؛ فقط پاداش و تنبیه",
              "یاد گرفتن رفتار درست با آزمون و خطا",
              "ربات بازی‌کننده؛ رانندگی خودران"
            ]
          ]
        },
        {
          "type": "p",
          "text": "در **یادگیری نظارت‌شده** اگر خروجی یک دستهٔ مشخص باشد (مثل هرز/سالم یا گربه/سگ) اسمش **دسته‌بندی (Classification)** است؛ اگر خروجی یک عدد باشد (مثل قیمت یا دما) اسمش **رگرسیون (Regression)** است. در **یادگیری تقویتی**، عامل در محیط کار می‌کند و برای کار خوب پاداش و برای کار بد تنبیه می‌گیرد تا کم‌کم بهترین رفتار را یاد بگیرد."
        },
        {
          "type": "h",
          "text": "مهم‌ترین دشمن: بیش‌برازش (Overfitting)"
        },
        {
          "type": "list",
          "items": [
            "**بیش‌برازش (Overfitting):** مدل آن‌قدر دادهٔ آموزش را «حفظ» می‌کند که روی دادهٔ جدید ضعیف می‌شود؛ مثل دانش‌آموزی که فقط جواب‌های کتاب را حفظ کرده. راه‌حل: دادهٔ بیشتر، ساده‌تر کردن مدل، و همیشه ارزیابی روی دادهٔ آزمون جدا.",
            "**کم‌برازش (Underfitting):** مدل خیلی ساده است و حتی روی دادهٔ آموزش هم خوب یاد نمی‌گیرد؛ مثل کسی که برای همه سؤال‌ها یک جواب می‌دهد."
          ]
        },
        {
          "type": "h",
          "text": "چند الگوریتم نام‌دار (فقط برای آشنایی)"
        },
        {
          "type": "list",
          "items": [
            "**رگرسیون خطی (Linear Regression):** برای پیش‌بینی یک عدد؛ مثل کشیدن خطی که از میان داده‌ها می‌گذرد.",
            "**درخت تصمیم (Decision Tree):** مثل بازی حدس حیوان با سؤال‌های بله/خیر؛ هر گره یک سؤال و هر برگ یک جواب.",
            "**K نزدیک‌ترین همسایه (K-Nearest Neighbors — KNN):** برای یک نمونهٔ جدید، نگاه کن K نمونهٔ شبیه به آن چه برچسبی دارند؛ اکثریت برنده است.",
            "**K-Means:** یک روش خوشه‌بندی (بدون نظارت) که داده‌ها را به K گروه نزدیک به هم تقسیم می‌کند."
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "برچسب‌دار ← نظارت‌شده؛ بی‌برچسب ← بدون نظارت؛ پاداش و تنبیه ← تقویتی. دادهٔ آزمون همیشه جداست تا مدل را «تقلب» نکنیم. حفظ کردن دادهٔ تمرین ← بیش‌برازش."
        },
        {
          "type": "note",
          "text": "اگر جمله‌ای مثل «دسته‌بندی زیرمجموعهٔ یادگیری نظارت‌شده است» دیدی، درست است. رگرسیون هم زیرمجموعهٔ یادگیری نظارت‌شده است، چون برچسب عددی دارد."
        }
      ],
      "terms": [
        {
          "fa": "ویژگی",
          "en": "Feature",
          "meaning": "یکی از ستون‌های داده که برای پیش‌بینی استفاده می‌شود؛ مثل تعداد پا یا رنگ."
        },
        {
          "fa": "برچسب",
          "en": "Label",
          "meaning": "جواب درستی که مدل باید یاد بگیرد پیش‌بینی کند."
        },
        {
          "fa": "آموزش",
          "en": "Training",
          "meaning": "مرحله‌ای که مدل روی دادهٔ آموزشی الگو یاد می‌گیرد."
        },
        {
          "fa": "استنتاج",
          "en": "Inference",
          "meaning": "استفاده از مدل آموزش‌دیده روی دادهٔ جدید برای پیش‌بینی."
        },
        {
          "fa": "بیش‌برازش",
          "en": "Overfitting",
          "meaning": "مدل دادهٔ آموزش را حفظ می‌کند و روی دادهٔ جدید ضعیف عمل می‌کند."
        },
        {
          "fa": "خوشه‌بندی",
          "en": "Clustering",
          "meaning": "گروه‌بندی داده‌های مشابه بدون داشتن برچسب (یادگیری بدون نظارت)."
        },
        {
          "fa": "یادگیری تقویتی",
          "en": "Reinforcement Learning",
          "meaning": "یادگیری با آزمون و خطا و پاداش/تنبیه در محیط."
        }
      ],
      "goldenPoints": [
        "یادگیری ماشین = کشف الگو از داده، به جای نوشتن قانون دستی.",
        "هر نمونه چند ویژگی (Feature) و یک برچسب (Label) دارد.",
        "نظارت‌شده: برچسب دارد؛ دسته‌بندی (دسته) و رگرسیون (عدد).",
        "بدون نظارت: برچسب ندارد؛ مهم‌ترین کارش خوشه‌بندی (Clustering) است.",
        "تقویتی: عامل با پاداش و تنبیه در محیط یاد می‌گیرد.",
        "دادهٔ آموزش و آزمون باید جدا باشند؛ بیش‌برازش یعنی حفظ کردن دادهٔ آموزش."
      ],
      "flashcards": [
        {
          "front": "ویژگی (Feature) و برچسب (Label) چه تفاوتی دارند؟",
          "back": "ویژگیها ستون‌های ورودی داده هستند (مثل تعداد پا و جنس)؛ برچسب جواب درست است که مدل باید پیش‌بینی کند (مثل میز یا صندلی)."
        },
        {
          "front": "تفاوت دسته‌بندی (Classification) و رگرسیون (Regression) چیست؟",
          "back": "هر دو از یادگیری نظارت‌شده‌اند؛ در دسته‌بندی خروجی یک دستهٔ مشخص است (هرز/سالم) ولی در رگرسیون خروجی یک عدد است (قیمت خانه)."
        },
        {
          "front": "یادگیری بدون نظارت (Unsupervised) یعنی چه؟",
          "back": "یادگیری از داده‌های بدون برچسب برای کشف ساختار پنهان؛ مثل خوشه‌بندی مشتریان مشابه."
        },
        {
          "front": "یادگیری تقویتی (Reinforcement) چطور کار می‌کند؟",
          "back": "عامل در محیط کار می‌کند و برای عمل خوب پاداش و برای عمل بد تنبیه می‌گیرد و کم‌کم بهترین رفتار را یاد می‌گیرد."
        },
        {
          "front": "بیش‌برازش (Overfitting) چیست و چطور جلوگیری می‌شود؟",
          "back": "مدل دادهٔ آموزش را حفظ می‌کند ولی روی دادهٔ جدید ضعیف است. راه‌حل: دادهٔ بیشتر، مدل ساده‌تر و ارزیابی همیشگی روی دادهٔ آزمون جدا."
        },
        {
          "front": "چرا دادهٔ آزمون (Test) را از دادهٔ آموزش جدا می‌کنیم؟",
          "back": "تا عملکرد واقعی مدل روی داده‌های ندیده سنجیده شود؛ اگر با همان دادهٔ آموزش امتحان کنیم، مثل سنجش دانش‌آموز با سؤال‌های تمرین خودش است."
        }
      ],
      "quiz": [
        {
          "q": "در یک مسئلهٔ تشخیص هرزنامه، «برچسب (Label)» کدام است؟",
          "options": [
            "متن ایمیل",
            "طول ایمیل",
            "هرز یا سالم بودن ایمیل",
            "آدرس فرستنده فقط"
          ],
          "answer": 2,
          "explanation": "ویژگیها اطلاعات ورودی هستند (مثل متن و آدرس فرستنده)؛ برچسب همان جواب درست است که مدل باید یاد بگیرد: هرز یا سالم."
        },
        {
          "q": "پیش‌بینی قیمت یک خانه با استفاده از متراژ و تعداد اتاق، کدام نوع یادگیری است؟",
          "options": [
            "یادگیری نظارت‌شده و از نوع رگرسیون",
            "یادگیری نظارت‌شده و از نوع دسته‌بندی",
            "یادگیری بدون نظارت",
            "یادگیری تقویتی"
          ],
          "answer": 0,
          "explanation": "چون برچسب (قیمت) داریم، نظارت‌شده است؛ و چون خروجی یک عدد است نه یک دسته، رگرسیون نام دارد."
        },
        {
          "q": "گروه‌بندی مشتریان بانک بر اساس رفتار خریدشان، بدون اینکه از قبل گروهی مشخص شده باشد، کدام نوع یادگیری است؟",
          "options": [
            "یادگیری نظارت‌شده",
            "یادگیری تقویتی",
            "یادگیری بدون نظارت (خوشه‌بندی)",
            "رگرسیون خطی"
          ],
          "answer": 2,
          "explanation": "هیچ برچسبی وجود ندارد و هدف کشف گروه‌های طبیعی داده است؛ این خوشه‌بندی (Clustering) از نوع یادگیری بدون نظارت است."
        },
        {
          "q": "مدلی داریم که نمرهٔ ۱۰۰ روی دادهٔ آموزش می‌گیرد ولی روی دادهٔ آزمون خیلی ضعیف است. این پدیده چه نام دارد؟",
          "options": [
            "کم‌برازش (Underfitting)",
            "بیش‌برازش (Overfitting)",
            "خوشه‌بندی (Clustering)",
            "استنتاج (Inference)"
          ],
          "answer": 1,
          "explanation": "مدل دادهٔ آموزش را حفظ کرده و نتوانسته الگوی واقعی را یاد بگیرد؛ به این حالت بیش‌برازش می‌گوییم. راه‌حل: دادهٔ بیشتر، مدل ساده‌تر و ارزیابی روی دادهٔ آزمون جدا."
        },
        {
          "q": "رباتی که در یک محیط شبیه‌سازی‌شده با آزمون و خطا و گرفتن پاداش یاد می‌گیرد راه برود، از کدام نوع یادگیری استفاده می‌کند؟",
          "options": [
            "یادگیری نظارت‌شده",
            "خوشه‌بندی",
            "یادگیری تقویتی",
            "رگرسیون"
          ],
          "answer": 2,
          "explanation": "در یادگیری تقویتی، عامل با محیط تعامل دارد و برای عمل خوب پاداش و برای عمل بد تنبیه می‌گیرد؛ برچسب از قبل وجود ندارد."
        }
      ],
      "tags": [
        "یادگیری نظارت‌شده",
        "الگوریتم‌های یادگیری",
        "بیش‌برازش",
        "ارزیابی مدل"
      ]
    },
    {
      "id": "en-4",
      "subjectId": "en",
      "week": 4,
      "order": 4,
      "title": "واژگان تخصصی (۲): امنیت، معماری کامپیوتر و هوش مصنوعی",
      "subtitle": "واژه‌های پرتکرار کنکور در سه حوزهٔ امنیت، سخت‌افزار و معماری، و هوش مصنوعی + هم‌نشینی‌ها و خانوادهٔ واژه‌ها.",
      "minutes": 14,
      "tags": [
        "واژگان تخصصی",
        "امنیت",
        "معماری کامپیوتر",
        "هوش مصنوعی"
      ],
      "objectives": [
        "واژه‌های اصلی امنیت، معماری کامپیوتر و هوش مصنوعی را با معنی فارسی بشناسی",
        "هم‌نشینی‌های درست (Collocations) را در جمله به کار ببری",
        "خانوادهٔ واژه‌ها (اسم، فعل، صفت) را از هم تشخیص بدهی",
        "جملهٔ ناقص یا جای خالی متنی تخصصی را با دانش واژه پر کنی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "در کنکور ارشد کامپیوتر، سؤال‌های زبان تخصصی معمولاً از متن‌های واقعی دربارهٔ امنیت، سخت‌افزار و معماری کامپیوتر، و هوش مصنوعی می‌آیند. اگر واژه‌های کلیدی این سه حوزه و **هم‌نشینی‌ها** (کلمه‌هایی که طبیعی کنار هم می‌آیند) را بلد باشی، هم متن را سریع‌تر می‌فهمی و هم گزینهٔ درست را راحت‌تر پیدا می‌کنی."
        },
        {
          "type": "analogy",
          "title": "واژه‌های تخصصی مثل ابزارهای یک جعبه‌ابزار",
          "text": "برای هر حوزه یک جعبه ابزار داری: جعبهٔ امنیت، جعبهٔ معماری کامپیوتر، جعبهٔ هوش مصنوعی. در آزمون، سؤال از یکی از این جعبه‌هاست؛ اول ببین سؤال دربارهٔ کدام حوزه است، بعد ابزارش را بردار."
        },
        {
          "type": "h",
          "text": "واژگان حوزهٔ امنیت (Security)"
        },
        {
          "type": "table",
          "head": [
            "واژه",
            "معنی فارسی",
            "جملهٔ نمونه"
          ],
          "rows": [
            [
              "authentication",
              "احراز هویت (اینکه تو کیستی)",
              "Two-factor authentication makes login safer."
            ],
            [
              "authorization",
              "مجوزدهی (چه کاری می‌توانی بکنی)",
              "Authorization decides which files a user can open."
            ],
            [
              "vulnerability",
              "آسیب‌پذیری",
              "The update fixes a serious security vulnerability."
            ],
            [
              "malware",
              "بدافزار",
              "Malware can steal passwords or damage files."
            ],
            [
              "phishing",
              "فیشینگ (صید اطلاعات با ایمیل جعلی)",
              "Never click links in suspicious phishing emails."
            ],
            [
              "breach",
              "نشت / رخنهٔ داده",
              "The company reported a data breach to its users."
            ],
            [
              "hash",
              "هش (چکیدهٔ یک‌طرفه)",
              "Passwords should be stored as a hash, not as plain text."
            ],
            [
              "digital certificate",
              "گواهی دیجیتال",
              "A digital certificate proves the website's identity."
            ],
            [
              "encryption",
              "رمزنگاری",
              "Encryption protects data in transit."
            ],
            [
              "backup",
              "پشتیبان",
              "A regular backup protects data from loss."
            ]
          ]
        },
        {
          "type": "h",
          "text": "واژگان حوزهٔ معماری کامپیوتر و سخت‌افزار (Computer Architecture)"
        },
        {
          "type": "table",
          "head": [
            "واژه",
            "معنی فارسی",
            "جملهٔ نمونه"
          ],
          "rows": [
            [
              "processor / CPU",
              "پردازنده",
              "The CPU executes instructions one by one."
            ],
            [
              "register",
              "ثبات",
              "A register is the fastest storage inside the CPU."
            ],
            [
              "instruction",
              "دستور",
              "Each instruction is fetched, decoded, and executed."
            ],
            [
              "instruction set",
              "مجموعه دستورات",
              "RISC uses a small and simple instruction set."
            ],
            [
              "cache",
              "حافظهٔ نهان (کش)",
              "A cache stores frequently used data near the CPU."
            ],
            [
              "pipeline",
              "خط لوله",
              "Pipelining overlaps the stages of several instructions."
            ],
            [
              "clock cycle",
              "چرخهٔ ساعت",
              "A shorter clock cycle means a higher frequency."
            ],
            [
              "bus",
              "گذرگاه",
              "The address bus carries memory addresses."
            ],
            [
              "interrupt",
              "وقفه",
              "The device raises an interrupt when it is ready."
            ],
            [
              "flip-flop",
              "فلیپ‌فلاپ",
              "A flip-flop stores one bit of data."
            ],
            [
              "bottleneck",
              "گلوگاه",
              "Memory access is often the bottleneck of a program."
            ],
            [
              "latency",
              "تأخیر",
              "Cache latency is much lower than main memory latency."
            ]
          ]
        },
        {
          "type": "h",
          "text": "واژگان حوزهٔ هوش مصنوعی (Artificial Intelligence)"
        },
        {
          "type": "table",
          "head": [
            "واژه",
            "معنی فارسی",
            "جملهٔ نمونه"
          ],
          "rows": [
            [
              "machine learning",
              "یادگیری ماشین",
              "Machine learning lets programs improve from data."
            ],
            [
              "supervised learning",
              "یادگیری نظارت‌شده",
              "In supervised learning, every training example has a label."
            ],
            [
              "neural network",
              "شبکهٔ عصبی",
              "A deep neural network has many hidden layers."
            ],
            [
              "training data",
              "دادهٔ آموزش",
              "Poor training data leads to a biased model."
            ],
            [
              "overfitting",
              "بیش‌برازش",
              "Overfitting means the model memorizes the training data."
            ],
            [
              "heuristic",
              "مکاشفه‌ای (حدس هوشمندانه)",
              "A heuristic estimates how close a state is to the goal."
            ],
            [
              "inference",
              "استنتاج",
              "After training, the model is used for inference."
            ],
            [
              "agent",
              "عامل",
              "An intelligent agent perceives the environment and acts on it."
            ]
          ]
        },
        {
          "type": "h",
          "text": "هم‌نشینی‌ها (Collocations): چه فعلی کنار چه اسمی؟"
        },
        {
          "type": "table",
          "head": [
            "درست",
            "نادرست (رایج بین فارسی‌زبانان)"
          ],
          "rows": [
            [
              "make a request",
              "do a request"
            ],
            [
              "grant access (to)",
              "give access (قابل قبول ولی grant رایج‌تر)"
            ],
            [
              "execute an instruction",
              "do an instruction"
            ],
            [
              "store data in memory",
              "save data in memory (قابل قبول؛ store تخصصی‌تر است)"
            ],
            [
              "install software",
              "setup software"
            ],
            [
              "set a password",
              "make a password"
            ],
            [
              "log in to the system / log out",
              "enter to the system"
            ],
            [
              "allocate memory",
              "give memory"
            ],
            [
              "train a model",
              "teach a model"
            ],
            [
              "achieve accuracy",
              "gain accuracy"
            ]
          ]
        },
        {
          "type": "note",
          "text": "نکتهٔ املایی: **backup** (یک‌کلمه) اسم است و **back up** (دوتکه) فعل؛ مثل «a backup file» در برابر «back up your data». همچنین **log in** فعل و **login** اسم است. **setup** اسم و **set up** فعل است."
        },
        {
          "type": "h",
          "text": "خانوادهٔ واژه‌ها (Word Families)"
        },
        {
          "type": "table",
          "head": [
            "فعل",
            "اسم",
            "صفت"
          ],
          "rows": [
            [
              "encrypt",
              "encryption",
              "encrypted"
            ],
            [
              "authenticate",
              "authentication",
              "authentic / authenticated"
            ],
            [
              "authorize",
              "authorization",
              "authorized / unauthorized"
            ],
            [
              "execute",
              "execution",
              "executable"
            ],
            [
              "allocate",
              "allocation",
              "allocated"
            ],
            [
              "predict",
              "prediction",
              "predictive / predictable"
            ],
            [
              "train",
              "training",
              "trained"
            ],
            [
              "classify",
              "classification",
              "classified"
            ],
            [
              "compress",
              "compression",
              "compressed"
            ],
            [
              "verify",
              "verification",
              "verified / verifiable"
            ]
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "در سؤال‌های واژگان، اول حوزه را تشخیص بده: امنیت (authentication, vulnerability, phishing, encryption)، معماری (register, cache, pipeline, interrupt) یا هوش مصنوعی (training data, overfitting, heuristic, inference). در سؤال‌های جای خالی، به فعل قبل و حرف اضافهٔ بعد از اسم دقت کن: grant access **to**، depend **on**، compatible **with**، responsible **for**، protect **from**."
        },
        {
          "type": "analogy",
          "title": "خانوادهٔ واژه‌ها مثل خانوادهٔ فامیلی",
          "text": "همه یک ریشه دارند ولی نقششان فرق می‌کند: پدر خانواده (فعل) کار انجام می‌دهد، مادر (اسم) نام کار است و فرزند (صفت) حالت را می‌گوید: encrypt ← encryption ← encrypted."
        }
      ],
      "terms": [
        {
          "fa": "احراز هویت",
          "en": "Authentication",
          "meaning": "بررسی اینکه کاربر واقعاً همان شخصی است که ادعا می‌کند (رمز، اثر انگشت، کد یک‌بارمصرف)."
        },
        {
          "fa": "مجوزدهی",
          "en": "Authorization",
          "meaning": "تعیین اینکه کاربر پس از احراز هویت اجازهٔ چه کارها و دسترسی‌هایی را دارد."
        },
        {
          "fa": "آسیب‌پذیری",
          "en": "Vulnerability",
          "meaning": "ضعفی در سیستم که می‌تواند مورد سوءاستفادهٔ مهاجم قرار گیرد."
        },
        {
          "fa": "رمزنگاری",
          "en": "Encryption",
          "meaning": "تبدیل داده به شکل غیرقابل‌خواندن برای افراد غیرمجاز با کلید."
        },
        {
          "fa": "ثبات",
          "en": "Register",
          "meaning": "حافظهٔ کوچک و بسیار سریع داخل پردازنده برای نگه‌داشتن موقت داده و نتیجه."
        },
        {
          "fa": "خط لوله",
          "en": "Pipeline",
          "meaning": "اجرای هم‌پوشان مراحل چند دستور برای بالا بردن گذردهی پردازنده."
        },
        {
          "fa": "بیش‌برازش",
          "en": "Overfitting",
          "meaning": "وقتی مدل یادگیری ماشین دادهٔ آموزش را حفظ می‌کند و روی دادهٔ جدید ضعیف عمل می‌کند."
        },
        {
          "fa": "مکاشفه‌ای",
          "en": "Heuristic",
          "meaning": "قاعده یا حدس هوشمندانه که راه حل خوب (نه لزوماً بهترین) را سریع پیدا می‌کند."
        },
        {
          "fa": "هم‌نشینی",
          "en": "Collocation",
          "meaning": "ترکیب طبیعی کلمات که گویشوران انگلیسی همیشه کنار هم به کار می‌برند؛ مثل make a request."
        }
      ],
      "goldenPoints": [
        "Security: authentication (کیستی؟) در برابر authorization (چه می‌توانی؟)، vulnerability، phishing، malware، breach، encryption، hash.",
        "معماری: processor، register، instruction، cache، pipeline، clock cycle، bus، interrupt، flip-flop، latency، bottleneck.",
        "هوش مصنوعی: machine learning، supervised learning، neural network، training data، overfitting، heuristic، inference، agent.",
        "هم‌نشینی‌های مهم: make a request، grant access to، execute an instruction، allocate memory، train a model، achieve accuracy.",
        "املای درست: backup (اسم) / back up (فعل)؛ login (اسم) / log in (فعل)؛ setup (اسم) / set up (فعل)."
      ],
      "flashcards": [
        {
          "front": "تفاوت authentication و authorization چیست؟",
          "back": "Authentication بررسی می‌کند «تو کیستی؟» (رمز، اثر انگشت)؛ Authorization تعیین می‌کند «چه کاری می‌توانی بکنی؟»."
        },
        {
          "front": "معنی cache، pipeline و register چیست؟",
          "back": "cache = حافظهٔ نهان؛ pipeline = خط لوله؛ register = ثبات پردازنده."
        },
        {
          "front": "overfitting در یادگیری ماشین چه معنایی دارد؟",
          "back": "بیش‌برازش: مدل دادهٔ آموزش را حفظ می‌کند و روی دادهٔ جدید عملکرد ضعیفی دارد."
        },
        {
          "front": "ترجمهٔ in supervised learning, every training example has a label را بگو.",
          "back": "در یادگیری نظارت‌شده، هر نمونهٔ آموزش یک برچسب دارد."
        },
        {
          "front": "درست است بگوییم «do an instruction» یا «execute an instruction»؟",
          "back": "execute an instruction درست است (اجرای دستور)؛ do an instruction نادرست است."
        },
        {
          "front": "معنی heuristic در هوش مصنوعی چیست؟",
          "back": "قاعده یا تخمین هوشمندانه برای رسیدن سریع‌تر به جواب خوب؛ مثل تابع h(n) در جست‌وجوی A*."
        }
      ],
      "quiz": [
        {
          "q": "Two-factor ______ makes login safer. کدام واژه در جای خالی درست است؟",
          "options": [
            "authorization",
            "authentication",
            "allocation",
            "inference"
          ],
          "answer": 1,
          "explanation": "Two-factor authentication یعنی احراز هویت دو مرحله‌ای؛ authorization دربارهٔ مجوز دسترسی است و با login امن‌تر شدن تناسب ندارد."
        },
        {
          "q": "A small, fast memory that stores frequently used data near the CPU is called a ______.",
          "options": [
            "register file",
            "cache",
            "bus",
            "flip-flop"
          ],
          "answer": 1,
          "explanation": "cache حافظهٔ نهان بین CPU و RAM است که داده‌های پرکاربرد را نزدیک پردازنده نگه می‌دارد؛ bus مسیر انتقال و flip-flop یک بیت حافظه است."
        },
        {
          "q": "Overfitting means that the model ______.",
          "options": [
            "learns the training data too well and performs poorly on new data",
            "cannot run without a GPU",
            "uses only one hidden layer",
            "never needs training data"
          ],
          "answer": 0,
          "explanation": "overfitting یعنی مدل دادهٔ آموزش را خیلی خوب (حتی حفظ) یاد می‌گیرد ولی روی داده‌های جدید ضعیف عمل می‌کند."
        },
        {
          "q": "کدام هم‌نشینی درست است؟",
          "options": [
            "do an instruction",
            "execute an instruction",
            "make an instruction",
            "grant an instruction"
          ],
          "answer": 1,
          "explanation": "اجرای دستور در انگلیسی تخصصی execute an instruction است؛ do/make/grant با instruction هم‌نشینی طبیعی ندارند."
        },
        {
          "q": "A ______ estimates how close a state is to the goal in a search problem.",
          "options": [
            "heuristic",
            "register",
            "pipeline",
            "certificate"
          ],
          "answer": 0,
          "explanation": "heuristic (تابع مکاشفه‌ای) تخمین می‌زند یک حالت چقدر به هدف نزدیک است؛ در A* همین تابع راه را هوشمندانه انتخاب می‌کند."
        }
      ]
    },
    {
      "id": "prog-3",
      "subjectId": "prog",
      "week": 5,
      "order": 3,
      "title": "ساختارهای کنترلی: شرط، حلقه و ردیابی اجرا",
      "subtitle": "if/else، switch، حلقه‌های while/for/do-while، break و continue + روش ردیابی (Trace) برنامه.",
      "minutes": 17,
      "tags": [
        "if و else",
        "حلقه",
        "switch",
        "ردیابی اجرا"
      ],
      "objectives": [
        "ساختار شرطی if/else if/else و switch را درست بنویسی",
        "تفاوت while، for و do-while را بگویی",
        "نقش break و continue را در حلقه‌ها تشخیص بدهی",
        "خروجی یک حلقه را با جدول ردیابی اجرا حساب کنی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "برنامه‌ها بدون تصمیم و تکرار فقط خطی اجرا می‌شوند؛ قدرت واقعی برنامه‌نویسی از **ساختارهای کنترلی** می‌آید: ترتیب (اجرای بالا به پایین)، **شرط (انتخاب)** و **حلقه (تکرار)**. هر سه در C با دستورهای سادهٔ if، switch و while/for نوشته می‌شوند."
        },
        {
          "type": "h",
          "text": "شرط: if / else if / else و switch"
        },
        {
          "type": "code",
          "text": "if (score >= 90) {\n    grade = 'A';\n} else if (score >= 75) {\n    grade = 'B';\n} else if (score >= 50) {\n    grade = 'C';\n} else {\n    grade = 'F';\n}"
        },
        {
          "type": "p",
          "text": "شرط‌ها از بالا به پایین بررسی می‌شوند و **اولین شرط درست** وارد می‌شود؛ بقیه دیگر بررسی نمی‌شوند. `else` بخش اختیاری است و وقتی هیچ شرطی درست نبود اجرا می‌شود. `else if` را می‌شود تودرتو کرد ولی اگر تعداد حالت‌ها زیاد و مقدارها مشخص (مثل روز هفته یا منو) باشند، **switch** خواناتر است: `switch (expr) { case 1: ... break; default: ... }`. نکتهٔ حیاتی: اگر `break` را ننویسی، اجرا به case بعدی «می‌ریزد» (Fall-through) و همهٔ دستورها تا اولین break اجرا می‌شوند."
        },
        {
          "type": "h",
          "text": "حلقه‌ها: while، for و do-while"
        },
        {
          "type": "table",
          "head": [
            "حلقه",
            "شکل",
            "کِی از حلقه خارج می‌شود",
            "نکته"
          ],
          "rows": [
            [
              "while",
              "while (شرط) { بدنه }",
              "قبل از هر تکرار شرط بررسی می‌شود؛ اگر اول ۰ باشد بدنه هرگز اجرا نمی‌شود",
              "برای تکرار نامشخص"
            ],
            [
              "do-while",
              "do { بدنه } while (شرط);",
              "بدنه اول اجرا، بعد شرط",
              "حداقل یک بار بدنه اجرا می‌شود؛ دقت کن ; آخر لازم است"
            ],
            [
              "for",
              "for (مقداردهی؛ شرط؛ گام) { بدنه }",
              "مقداردهی یک‌بار، شرط قبل از هر تکرار، گام بعد از هر تکرار",
              "وقتی تعداد تکرار معلوم است (شمارنده)"
            ]
          ]
        },
        {
          "type": "p",
          "text": "**break** حلقه را کاملاً می‌شکند و اجرا به بعد از حلقه می‌رود؛ **continue** فقط تکرار جاری را رد می‌کند و سراغ گام بعدی (در for: اجرای گام؛ در while: بررسی شرط) می‌رود. حلقهٔ بی‌پایان مثل `for(;;)` یا `while(1)` وقتی پیش می‌آید که شرط هیچ‌وقت غلط نشود؛ باید با break خارج شویم."
        },
        {
          "type": "code",
          "text": "int sum = 0;\nfor (int i = 1; i <= 5; i++) {\n    if (i == 3) continue;\n    sum += i;\n}\n/* sum = 1+2+4+5 = 12 */"
        },
        {
          "type": "steps",
          "items": [
            "روش **ردیابی (Trace):** جدولی با ستون‌های متغیرهای حلقه و شرط بکش.",
            "در هر تکرار: اول شرط را حساب کن، اگر درست بود بدنه را اجرا کن و مقدار متغیرها را به‌روز کن، و گام حلقه را فراموش نکن.",
            "مثال: `sum = 0; for (i=1; i<=4; i++) sum += i;` سطرها: i=۱→sum=۱؛ i=۲→۳؛ i=۳→۶؛ i=۴→۱۰؛ i=۵ شرط غلط، خروج؛ خروجی ۱۰.",
            "مثال continue بالا: وقتی i=3 می‌شود، continue می‌زند و ۳ به جمع اضافه نمی‌شود؛ چون گام `i++` در for هست، حلقه گیر نمی‌کند.",
            "مثال while: `int n=10, c=0; while (n>0) { n/=2; c++; }` → n: 10→5→2→1→0، c=۴."
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "سؤال‌های ردیابی خیلی زیاد از حلقه‌های تو در تو می‌آید: تعداد اجرای بدنهٔ حلقهٔ داخلی را با شمارش دقیق بنویس؛ مثلاً برای `for(i=0;i<n;i++) for(j=0;j<i;j++)` تعداد کل اجراها n(n−1)/2 است. تفاوت do-while و while کلاسیک است: while ممکن است صفر بار اجرا شود ولی do-while حداقل یک بار. در switch فراموشی break = ریزش به case بعدی. در C99 می‌توان داخل for متغیر تعریف کرد (`for (int i=0; ...)`)."
        },
        {
          "type": "note",
          "text": "هر دستور if می‌تواند داخل خودش if دیگری داشته باشد (تودرتویی)؛ برای جلوگیری از پیچیدگی از تابع‌های کوچک و بازگشت زودهنگام (Early return) استفاده کن. در C هر شرطی که مقدار عددی ۰ باشد غلط و هر مقدار غیرصفر درست است (مثلاً `if (x)` یعنی `if (x != 0)`)."
        }
      ],
      "terms": [
        {
          "fa": "ساختار شرطی",
          "en": "Conditional (if/else)",
          "meaning": "انتخاب مسیر اجرا بر اساس درست یا غلط بودن یک شرط."
        },
        {
          "fa": "حلقه",
          "en": "Loop",
          "meaning": "اجرای مکرر بخشی از برنامه تا وقتی شرطی برقرار است؛ while، for و do-while."
        },
        {
          "fa": "ریزش (Fall-through)",
          "en": "Switch Fall-through",
          "meaning": "نبودن break در switch باعث اجرای case بعدی هم می‌شود."
        },
        {
          "fa": "ردیابی اجرا",
          "en": "Execution Trace",
          "meaning": "دنبال‌کردن گام‌به‌گام مقدار متغیرها برای فهم خروجی یا پیدا کردن خطا."
        },
        {
          "fa": "حلقهٔ بی‌پایان",
          "en": "Infinite Loop",
          "meaning": "حلقه‌ای که شرط خروجش هرگز برقرار نمی‌شود؛ مثل while(1) بدون break."
        }
      ],
      "goldenPoints": [
        "if/else if: اولین شرط درست اجرا می‌شود و بقیه رد می‌شوند.",
        "switch بدون break به case بعدی می‌ریزد؛ default برای بقیهٔ حالت‌هاست.",
        "while ممکن است صفر بار اجرا شود؛ do-while حداقل یک بار.",
        "for = مقداردهی یک‌بار + شرط + بدنه + گام.",
        "break خروج کامل از حلقه؛ continue رد کردن تکرار جاری."
      ],
      "flashcards": [
        {
          "front": "تفاوت while و do-while چیست؟",
          "back": "در while اول شرط بررسی می‌شود و ممکن است بدنه هرگز اجرا نشود؛ در do-while بدنه یک بار اجرا و سپس شرط بررسی می‌شود، پس حداقل یک بار اجرا دارد."
        },
        {
          "front": "اگر در switch بعد از یک case ننویسیم break چه می‌شود؟",
          "back": "اجرا به case بعدی می‌ریزد (Fall-through) و دستورهای آن را هم اجرا می‌کند."
        },
        {
          "front": "حاصل حلقهٔ for (i=1;i<=4;i++) sum+=i با sum=0 چیست؟",
          "back": "۱+۲+۳+۴ = ۱۰."
        },
        {
          "front": "نقش continue در حلقه چیست؟",
          "back": "تکرار جاری را رد می‌کند و حلقه را از بین نمی‌برد؛ سراغ تکرار بعدی می‌رود."
        },
        {
          "front": "مقدار شرط if (x) در C یعنی چه؟",
          "back": "اگر x غیرصفر باشد درست و اگر صفر باشد غلط است؛ معادل if (x != 0)."
        },
        {
          "front": "برای حلقهٔ mặt định với تعداد تکرار معلوم چه حلقه‌ای بهتر است؟",
          "back": "for؛ چون مقداردهی، شرط و گام در یک خط جمع‌اند و خواناتر است."
        }
      ],
      "quiz": [
        {
          "q": "پس از اجرای `int s=0; for(int i=1;i<=5;i++) s+=i;` مقدار s چند است؟",
          "options": [
            "۱۰",
            "۱۵",
            "۱۴",
            "۵"
          ],
          "answer": 1,
          "explanation": "جمع اعداد ۱ تا ۵ = ۱+۲+۳+۴+۵ = ۱۵."
        },
        {
          "q": "کدام حلقه حتی اگر شرط اولیه غلط باشد یک بار اجرا می‌شود؟",
          "options": [
            "while",
            "do-while",
            "for",
            "هیچ‌کدام"
          ],
          "answer": 1,
          "explanation": "در do-while بدنه قبل از بررسی شرط اجرا می‌شود، پس حداقل یک بار اجرا دارد؛ while و for شرط را قبل از بدنه چک می‌کنند."
        },
        {
          "q": "پس از اجرای `int i=0, s=0; while (i<10) { i++; if (i%2==0) continue; s+=i; }` مقدار s چیست؟",
          "options": [
            "۲۵",
            "۳۰",
            "۲۰",
            "۵۵"
          ],
          "answer": 0,
          "explanation": "continue اعداد زوج را رد می‌کند؛ s جمع اعداد فرد ۱ تا ۹ است: ۱+۳+۵+۷+۹ = ۲۵."
        },
        {
          "q": "کدام عبارات دربارهٔ switch در C درست است؟",
          "options": [
            "switch می‌تواند با رشته مقایسه کند",
            "دستور break از switch خارج می‌شود",
            "switch حتماً باید default داشته باشد",
            "case می‌تواند هر عبارتی باشد"
          ],
          "answer": 1,
          "explanation": "break از switch خارج می‌کند؛ switch فقط برای اعداد صحیح/کاراکتر است و default اختیاری است و case باید مقدار ثابت باشد."
        },
        {
          "q": "در حلقهٔ تو در تو `for(i=0;i<4;i++) for(j=0;j<i;j++) k++;` مقدار k پس از پایان چند است؟",
          "options": [
            "۴",
            "۶",
            "۱۰",
            "۱۲"
          ],
          "answer": 1,
          "explanation": "برای i=0،1،2،3 تعداد اجرای حلقهٔ داخلی برابر i است: ۰+۱+۲+۳ = ۶."
        }
      ]
    },
    {
      "id": "logic-3",
      "subjectId": "logic",
      "week": 5,
      "order": 3,
      "title": "نقشهٔ کارنو (Karnaugh): ساده‌سازی تصویری توابع",
      "subtitle": "مین‌ترم، نقشهٔ ۲، ۳ و ۴ متغیره، گروه‌بندی، خانه‌های بی‌اهمیت (don’t care) و آشنایی با Quine–McCluskey.",
      "minutes": 18,
      "tags": [
        "کارنو",
        "مین‌ترم",
        "don’t care",
        "ساده‌سازی"
      ],
      "objectives": [
        "نقشهٔ کارنو را برای ۲، ۳ و ۴ متغیر رسم کنی",
        "با گروه‌بندی درست، عبارت SOP کمینه را از نقشه بخوانی",
        "از خانه‌های بی‌اهمیت (X) برای ساده‌تر شدن استفاده کنی",
        "بگویی نقشهٔ کارنو با روش Quine–McCluskey چه فرقی دارد"
      ],
      "sections": [
        {
          "type": "p",
          "text": "ساده‌سازی با قضیه‌های بول گاهی شبیه حدس زدن است، ولی **نقشهٔ کارنو** یک روش تصویری و مطمئن برای رسیدن به کمینه‌ترین شکل SOP است. ایدهٔ ساده است: مین‌ترم‌های تابع را در یک جدول مخصوص می‌چینیم طوری که دو خانهٔ همسایه فقط در **یک متغیر** فرق داشته باشند؛ بعد خانه‌های ۱ را با گروه‌های بزرگ (۱، ۲، ۴، ۸، ۱۶ خانه‌ای) می‌پوشانیم. هر گروه یک جملهٔ AND ساده می‌دهد."
        },
        {
          "type": "analogy",
          "title": "نقشهٔ کارنو مثل جمع‌کردن آجرهای همسایه",
          "text": "تصور کن خانه‌های ۱ آجرهایی هستند که باید با کمترین تعداد جعبه پوشانده شوند. جعبه‌ها باید مستطیل و هم‌اندازه‌های توان ۲ باشند و می‌توانند لبه‌ها را هم دور بزنند. هرچه جعبه بزرگ‌تر باشد، متغیرهای کمتری در جملهٔ آن می‌ماند؛ یعنی جملهٔ ساده‌تر."
        },
        {
          "type": "h",
          "text": "چیدمان و شماره‌گذاری نقشه"
        },
        {
          "type": "p",
          "text": "در نقشهٔ ۲ متغیره (A روی سطر، B روی ستون) ترتیب ۰،۱ است. در نقشهٔ ۳ و ۴ متغیره باید ترتیب کد خاکستری را رعایت کنیم: **00, 01, 11, 10**. چرا؟ چون در این ترتیب دو خانهٔ همسایه همیشه فقط یک بیت تفاوت دارند. اگر اشتباهی 00, 01, 10, 11 بنویسی، همسایگی‌ها خراب می‌شود و جواب غلط می‌شود. شمارهٔ هر خانه همان عدد دودویی A B C D است؛ مثلاً خانهٔ 0110 همان مین‌ترم ۶ است."
        },
        {
          "type": "table",
          "head": [
            "نکته",
            "قاعده"
          ],
          "rows": [
            [
              "اندازهٔ گروه",
              "۱، ۲، ۴، ۸ یا ۱۶ خانه (توان ۲)؛ گروه ۳ خانه‌ای نداریم."
            ],
            [
              "همسایگی",
              "خانه‌های لبهٔ راست با چپ و بالا با پایین همسایه‌اند (نقشه روی استوانه و چنبره است)."
            ],
            [
              "شمردن متغیر",
              "اگر متغیری در گروه ثابت ۱ بود، بی‌نقیض؛ اگر ثابت ۰ بود، با نقیض؛ اگر عوض شد، حذف می‌شود."
            ],
            [
              "کمینگی",
              "بزرگ‌ترین گروه‌ها را اول انتخاب کن؛ هر ۱ باید حداقل در یک گروه باشد؛ گروه می‌تواند همپوشانی داشته باشد."
            ],
            [
              "خانه‌های X (don’t care)",
              "اگر برای ساده‌تر شدن گروه کمک کنند ۱ فرض کن؛ اگر نه، ۰. برای همهٔ Xها لازم نیست گروه بسازی."
            ]
          ]
        },
        {
          "type": "steps",
          "items": [
            "تابع را به SOP مین‌ترمی بنویس (از جدول درستی یا صورت مسئله).",
            "نقشه را با ترتیب خاکستری بکش و خانه‌های مین‌ترم‌ها را ۱ بگذار؛ بقیه ۰ (یا X برای حالت‌های بی‌اهمیت).",
            "بزرگ‌ترین گروه‌های مستطیلی توان‌دو (۸، سپس ۴، سپس ۲، سپس ۱) را روی ۱ها و Xهای مفید پیدا کن.",
            "برای هر گروه یک جمله بنویس: متغیر ثابت ۱ → مثبت، ثابت ۰ → منفی، متغیر متغیر → حذف.",
            "همهٔ جملات را با OR به هم وصل کن؛ عبارت نهایی کمینهٔ SOP است."
          ]
        },
        {
          "type": "p",
          "text": "مثال ۱: تابع `F(A,B,C) = Σm(1,3,5,7)`. این چهار مین‌ترم همه جایی هستند که C=1 است؛ یک گروه ۴خانه‌ای می‌سازند و متغیر A و B در گروه تغییر می‌کند، پس جواب ساده `F = C` است. مثال ۲: `F(A,B,C) = Σm(0,1,2,3)` همه خانه‌هایی که A=0 → یک گروه ۴خانه‌ای → `F = A′`."
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "نقشهٔ کارنو برای توابع SOP کمینه است؛ برای POS می‌توان نقشه را برای صفرها گروه کرد یا مکمل تابع را با کارنو ساده و بعد نقیض گرفت (دمورگان). روش **Quine–McCluskey** همان کار را با جدول و الگوریتم برای تعداد متغیرهای زیاد (۵ به بالا) انجام می‌دهد و مبنای برنامه‌های کامپیوتری است. اگر گروهی از ۱ها همسایهٔ پوشیده‌شدهٔ دیگری باشد، فقط تمام‌کننده‌ها (Essential Prime Implicants) واجب‌اند."
        },
        {
          "type": "note",
          "text": "نقشهٔ ۴ متغیره ۱۶ خانه دارد و در سمت صفحه رسم شده و همسایگی لبه‌ها را نشان می‌دهد؛ همان نکتهٔ مهم کنکور: خانه‌های گوشه‌ها هم با هم همسایه‌اند (چهار گوشه یک گروه ۴تایی می‌سازند)."
        }
      ],
      "terms": [
        {
          "fa": "نقشهٔ کارنو",
          "en": "Karnaugh Map",
          "meaning": "نمایش تصویری جدول درستی برای ساده‌سازی توابع بولی با گروه‌بندی خانه‌های همسایه."
        },
        {
          "fa": "کد خاکستری",
          "en": "Gray Code",
          "meaning": "ترتیب 00, 01, 11, 10 که دو عدد پشت‌سرهم فقط یک بیت تفاوت دارند."
        },
        {
          "fa": "حالت بی‌اهمیت",
          "en": "Don’t Care (X)",
          "meaning": "ورودی‌ای که خروجی آن مهم نیست؛ در کارنو آزادیم آن را ۰ یا ۱ فرض کنیم."
        },
        {
          "fa": "ایمپلیکنت اول",
          "en": "Prime Implicant",
          "meaning": "بزرگ‌ترین گروه ممکن از ۱ها که نباید زیرمجموعهٔ گروه بزرگ‌تری باشد."
        },
        {
          "fa": "کوئین–مک‌کلاسکی",
          "en": "Quine–McCluskey",
          "meaning": "روش جدولی و الگوریتمی ساده‌سازی؛ مناسب تعداد متغیرهای زیاد."
        }
      ],
      "goldenPoints": [
        "ترتیب نقشه همیشه کد خاکستری است: 00, 01, 11, 10.",
        "گروه فقط ۱، ۲، ۴، ۸ یا ۱۶ خانه‌ای؛ هرچه بزرگ‌تر، جمله ساده‌تر.",
        "لبه‌ها و گوشه‌های نقشه با هم همسایه‌اند.",
        "Xهای بی‌اهمیت را برای بزرگ‌تر کردن گروه‌ها ۱ فرض کن.",
        "کارنو برای SOP کمینه؛ Quine–McCluskey برای متغیرهای زیاد."
      ],
      "flashcards": [
        {
          "front": "ترتیب صحیح ستون‌های نقشهٔ کارنو چیست؟",
          "back": "کد خاکستری: 00, 01, 11, 10؛ چون دو خانهٔ همسایه فقط یک بیت فرق داشته باشند."
        },
        {
          "front": "چرا گروه ۳ خانه‌ای در کارنو نداریم؟",
          "back": "چون هر گروه باید توانی از ۲ (۱، ۲، ۴، ۸، ۱۶) باشد تا متغیرهای حذف‌شده جفت‌جفت از بین بروند."
        },
        {
          "front": "اگر متغیری در یک گروه هم ۰ دید و هم ۱، در جملهٔ آن گروه چه می‌شود؟",
          "back": "حذف می‌شود؛ فقط متغیرهای ثابت در گروه می‌مانند."
        },
        {
          "front": "چهار گوشهٔ نقشهٔ ۴ متغیره چه ویژگی‌ای دارند؟",
          "back": "همه با هم همسایه‌اند و می‌توانند یک گروه ۴تایی بسازند."
        },
        {
          "front": "خانهٔ X (don’t care) را در گروه‌بندی چطور استفاده کنیم؟",
          "back": "اگر به بزرگ‌تر شدن گروه کمک کند ۱ فرض می‌شود، وگرنه ۰؛ مجبور نیستیم همهٔ Xها را بپوشانیم."
        },
        {
          "front": "تفاوت کارنو و Quine–McCluskey؟",
          "back": "کارنو تصویری و مناسب ۳–۴ متغیر است؛ Quine–McCluskey جدولی و الگوریتمی و مناسب تعداد متغیرهای بیشتر."
        }
      ],
      "quiz": [
        {
          "q": "در نقشهٔ کارنو، کدام گروه‌بندی مجاز است؟",
          "options": [
            "گروه ۳ خانه‌ای",
            "گروه ۶ خانه‌ای",
            "گروه ۴ خانه‌ای",
            "گروه ۵ خانه‌ای"
          ],
          "answer": 2,
          "explanation": "اندازهٔ گروه در کارنو باید توانی از ۲ باشد: ۱، ۲، ۴، ۸، ۱۶. پس فقط ۴ خانه‌ای مجاز است."
        },
        {
          "q": "تابع F(A,B,C) = Σm(1,3,5,7) بعد از ساده‌سازی چه می‌شود؟",
          "options": [
            "A",
            "B",
            "C",
            "A + C"
          ],
          "answer": 2,
          "explanation": "مین‌ترم‌های ۱،۳،۵،۷ همه جاهایی هستند که C=1 است (001, 011, 101, 111)؛ یک گروه ۴تایی می‌سازند و جواب F = C است."
        },
        {
          "q": "ترتیب درست کدها روی محورهای نقشهٔ ۳ متغیره کدام است؟",
          "options": [
            "00, 01, 10, 11",
            "00, 01, 11, 10",
            "00, 11, 01, 10",
            "10, 11, 01, 00"
          ],
          "answer": 1,
          "explanation": "ترتیب کد خاکستری 00, 01, 11, 10 است تا همسایه‌ها فقط یک بیت تفاوت داشته باشند."
        },
        {
          "q": "تابع F(A,B,C) = Σm(0,1,2,3) ساده‌شده کدام است؟",
          "options": [
            "A",
            "A′",
            "B′",
            "C"
          ],
          "answer": 1,
          "explanation": "مین‌ترم‌های ۰ تا ۳ یعنی 000،001،010،011 که همه A=0 دارند؛ گروه ۴تایی می‌سازند و F = A′ می‌شود."
        },
        {
          "q": "کدام جمله دربارهٔ خانه‌های بی‌اهمیت (X) درست است؟",
          "options": [
            "باید حتماً ۰ در نظر گرفته شوند",
            "باید حتماً در گروه قرار بگیرند",
            "می‌توان برای بزرگ‌تر شدن گروه‌ها آن‌ها را ۱ فرض کرد",
            "فقط در نقشهٔ ۲ متغیره وجود دارند"
          ],
          "answer": 2,
          "explanation": "X یعنی خروجی مهم نیست؛ پس آزادیم برای ساده‌تر شدن گروه‌بندی آن را ۱ (یا ۰) فرض کنیم."
        }
      ]
    },
    {
      "id": "arch-3",
      "subjectId": "arch",
      "week": 5,
      "order": 3,
      "title": "سازمان CPU و واحد کنترل: از واکشی تا اجرا",
      "subtitle": "ALU، ثبات‌ها (PC، IR، MAR، MDR، SP)، چرخهٔ واکشی-رمزگشایی-اجرا و کنترل سخت‌افزاری در برابر میکروبرنامه‌نویسی.",
      "minutes": 17,
      "tags": [
        "واحد کنترل",
        "ثبات‌ها",
        "چرخه دستور",
        "میکروبرنامه"
      ],
      "objectives": [
        "اجزای اصلی پردازنده را نام ببری و کار هر کدام را بگویی",
        "چرخهٔ واکشی، رمزگشایی و اجرای دستور را مرحله‌به‌مرحله توضیح بدهی",
        "نقش ثبات‌های PC، IR، MAR، MDR و SP را تشخیص بدهی",
        "واحد کنترل سخت‌افزاری و میکروبرنامه‌نویسی را مقایسه کنی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "پردازنده (CPU) سه بخش اصلی دارد: **واحد حساب و منطق (ALU)** که محاسبه و مقایسه را انجام می‌دهد، **ثبات‌ها (Registers)** که داده‌های فوری را نگه می‌دارند، و **واحد کنترل (Control Unit)** که مثل رهبر ارکستر می‌گوید در هر لحظه کدام قطعه چه کاری بکند. همه‌چیز با یک سیگنال ساعت (Clock) هم‌زمان می‌شود."
        },
        {
          "type": "analogy",
          "title": "واحد کنترل مثل رهبر ارکستر",
          "text": "در ارکستر، نوازنده‌ها (ALU و حافظه) هر کدام کار خودشان را بلدند، ولی باید بدانند کِی وارد شوند. واحد کنترل با دست‌تکان دادن (سیگنال‌های کنترل) به هر بخش می‌گوید «الان بخوان»، «الان بنویس» یا «الان جمع کن». اگر رهبر نباشد، همه هم‌زمان و بی‌نظم کار می‌کنند."
        },
        {
          "type": "table",
          "head": [
            "ثبات",
            "نام کامل",
            "کار"
          ],
          "rows": [
            [
              "PC",
              "Program Counter",
              "آدرس دستور بعدی را نگه می‌دارد؛ پس از هر واکشی خودبه‌خود زیاد می‌شود (مگر در پرش)."
            ],
            [
              "IR",
              "Instruction Register",
              "دستور واکشی‌شده را نگه می‌دارد تا رمزگشایی و اجرا شود."
            ],
            [
              "MAR",
              "Memory Address Register",
              "آدرس خانهٔ حافظه‌ای که می‌خواهیم بخوانیم یا در آن بنویسیم."
            ],
            [
              "MDR / MBR",
              "Memory Data (Buffer) Register",
              "دادهٔ خوانده‌شده از حافظه یا آمادهٔ نوشتن در حافظه."
            ],
            [
              "SP",
              "Stack Pointer",
              "به بالای پشته اشاره می‌کند (برای PUSH/POP و CALL/RET)."
            ],
            [
              "ACC",
              "Accumulator",
              "ثبات انباره در معماری‌های یک‌آدرسی؛ نتیجهٔ محاسبه را نگه می‌دارد."
            ],
            [
              "FLAGS / PSW",
              "Status Register",
              "پرچم‌ها: صفر، منفی، نقلی، سرریز و … ."
            ]
          ]
        },
        {
          "type": "steps",
          "items": [
            "۱) **واکشی (Fetch):** آدرس PC روی MAR گذاشته می‌شود، دستور از حافظه در MDR خوانده می‌شود و به IR می‌رود؛ هم‌زمان PC به دستور بعدی اشاره می‌کند.",
            "۲) **رمزگشایی (Decode):** واحد کنترل کد عملیات IR را می‌فهمد و سیگنال‌های لازم را آماده می‌کند (جمع؟ بارگذاری؟ پرش؟).",
            "۳) **واکشی عملوند (Operand Fetch):** اگر عملوند در حافظه یا ثبات است، خوانده می‌شود (مثلاً از طریق MAR/MDR).",
            "۴) **اجرا (Execute):** ALU عملیات را انجام می‌دهد یا واحد مربوطه کار را می‌کند؛ پرچم‌ها به‌روز می‌شوند.",
            "۵) **ذخیره (Write-back):** نتیجه در ثبات یا حافظه نوشته می‌شود؛ بعد دوباره از واکشی شروع می‌شود."
          ]
        },
        {
          "type": "h",
          "text": "واحد کنترل: سخت‌افزاری یا میکروبرنامه‌ای؟"
        },
        {
          "type": "p",
          "text": "**واحد کنترل سخت‌افزاری (Hardwired):** یک شبکهٔ منطقی ثابت (با گیت‌ها) که سیگنال‌های کنترل را مستقیم از کد عملیات می‌سازد. خیلی سریع است ولی اگر بخواهی دستوری اضافه یا عوض کنی باید مدار را از نو طراحی کنی؛ مناسب RISC. **واحد کنترل میکروبرنامه‌ای (Microprogrammed):** هر دستور ماشین به چند «ریز‌دستور (Microinstruction)» شکسته می‌شود که در یک حافظهٔ کنترل (ROM) ذخیره شده‌اند. انعطاف‌پذیر است و اضافه‌کردن دستور آسان است، ولی کندتر از سخت‌افزاری است؛ مناسب CISC."
        },
        {
          "type": "h",
          "text": "گذرگاه و سیکل ساعت"
        },
        {
          "type": "p",
          "text": "اجزا با **گذرگاه (Bus)** به هم وصل می‌شوند: گذرگاه آدرس (یک‌طرفه از CPU به حافظه)، گذرگاه داده (دو‌طرفه) و گذرگاه کنترل (سیگنال‌های خواندن/نوشتن). هر دستور چند **سیکل ساعت** طول می‌کشد؛ زمان اجرای یک برنامه = تعداد دستورها × میانگین CPI × دورهٔ ساعت. اگر فرکانس (مثل ۳ گیگاهرتز) بالا برود، دورهٔ ساعت کوتاه‌تر و برنامه سریع‌تر می‌شود، ولی مصرف توان هم زیاد می‌شود."
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "سؤال‌های ثبات‌ها خیلی پرتکرارند: PC آدرس دستور بعدی، IR خود دستور، MAR آدرس حافظه، MDR دادهٔ حافظه. وقتی می‌گوییم «دستور از حافظه خوانده می‌شود»، مسیرش MDR → IR است. در هر واکشی معمولی PC به اندازهٔ طول دستور زیاد می‌شود (یک کلمه در RISC). میکروبرنامه‌نویسی انعطاف‌پذیر است و سخت‌افزاری سریع؛ اگر سؤال دربارهٔ «هزینهٔ تغییر دستور» بود، میکروبرنامه برنده است."
        },
        {
          "type": "note",
          "text": "وقفه (Interrupt) یعنی یک رویداد بیرونی (مثلاً تمام شدن تایمر یا ورود داده) باعث می‌شود CPU بعد از اتمام دستور جاری، آدرس برگشت را روی پشته بگذارد و سراغ برنامهٔ سرویس وقفه (ISR) برود. درس ورودی/خروجی این موضوع را کامل می‌کند."
        }
      ],
      "terms": [
        {
          "fa": "واحد کنترل",
          "en": "Control Unit",
          "meaning": "بخشی از CPU که دستور را رمزگشایی و سیگنال‌های کنترل اجزا را صادر می‌کند."
        },
        {
          "fa": "شمارندهٔ برنامه",
          "en": "Program Counter (PC)",
          "meaning": "ثباتی که آدرس دستور بعدی را نگه می‌دارد."
        },
        {
          "fa": "ثبات دستور",
          "en": "Instruction Register (IR)",
          "meaning": "دستور واکشی‌شده را تا زمان رمزگشایی و اجرا نگه می‌دارد."
        },
        {
          "fa": "میکروبرنامه",
          "en": "Microprogram",
          "meaning": "مجموعه‌ای از ریزدستورها در حافظهٔ کنترل که یک دستور ماشین را به‌صورت مرحله‌به‌مرحله اجرا می‌کنند."
        },
        {
          "fa": "CPI",
          "en": "Cycles Per Instruction",
          "meaning": "میانگین تعداد سیکل ساعت لازم برای اجرای هر دستور."
        }
      ],
      "goldenPoints": [
        "CPU = ALU + ثبات‌ها + واحد کنترل.",
        "چرخهٔ دستور: واکشی → رمزگشایی → واکشی عملوند → اجرا → ذخیرهٔ نتیجه.",
        "PC آدرس دستور بعدی، IR دستور جاری، MAR آدرس حافظه، MDR دادهٔ حافظه.",
        "کنترل سخت‌افزاری سریع و مناسب RISC؛ میکروبرنامه‌نویسی انعطاف‌پذیر و مناسب CISC.",
        "زمان اجرا = تعداد دستور × CPI × دورهٔ ساعت."
      ],
      "flashcards": [
        {
          "front": "کار ثبات MAR چیست؟",
          "back": "نگه‌داشتن آدرس خانهٔ حافظه‌ای که می‌خواهیم از آن بخوانیم یا در آن بنویسیم."
        },
        {
          "front": "مسیر واکشی یک دستور از حافظه به چه ترتیبی است؟",
          "back": "آدرس از PC به MAR، داده از حافظه به MDR، و بعد از MDR به IR؛ هم‌زمان PC زیاد می‌شود."
        },
        {
          "front": "تفاوت واحد کنترل سخت‌افزاری و میکروبرنامه‌ای؟",
          "back": "سخت‌افزاری شبکهٔ منطقی ثابت و سریع است (RISC)؛ میکروبرنامه‌ای ریزدستورها را از حافظهٔ کنترل می‌خواند، انعطاف‌پذیر است ولی کندتر (CISC)."
        },
        {
          "front": "فرمول زمان اجرای برنامه چیست؟",
          "back": "زمان = تعداد دستورها × CPI × دورهٔ ساعت (برایند فرکانس)."
        },
        {
          "front": "هنگام بروز وقفه، CPU چه می‌کند؟",
          "back": "بعد از اتمام دستور جاری، آدرس برگشت و وضعیت را ذخیره می‌کند، PC را به برنامهٔ سرویس وقفه می‌برد و بعد از پایان ISR به برنامهٔ اصلی برمی‌گردد."
        },
        {
          "front": "ثبات FLAGS چه کاربردی دارد؟",
          "back": "پرچم‌های وضعیت مثل صفر، منفی، نقلی و سرریز را نگه می‌دارد تا دستورهای شرطی و پرش از آن‌ها استفاده کنند."
        }
      ],
      "quiz": [
        {
          "q": "کدام ثبات آدرس دستور بعدی را نگه می‌دارد؟",
          "options": [
            "IR",
            "PC",
            "MAR",
            "MDR"
          ],
          "answer": 1,
          "explanation": "Program Counter آدرس دستور بعدی را دارد و در هر واکشی جلو می‌رود؛ IR خود دستور و MAR آدرس حافظه را نگه می‌دارد."
        },
        {
          "q": "دستور واکشی‌شده از حافظه ابتدا به کدام ثبات می‌رود؟",
          "options": [
            "IR",
            "PC",
            "SP",
            "FLAGS"
          ],
          "answer": 0,
          "explanation": "داده از حافظه به MDR و از آنجا به IR (ثبات دستور) می‌رود تا رمزگشایی شود. PC فقط آدرس را نگه می‌دارد."
        },
        {
          "q": "کدام واحد کنترل برای معماری RISC مناسب‌تر است؟",
          "options": [
            "میکروبرنامه‌ای، چون انعطاف‌پذیر است",
            "سخت‌افزاری، چون سریع و ساده است",
            "هیچ‌کدام",
            "کنترل با نرم‌افزار"
          ],
          "answer": 1,
          "explanation": "RISC دستورهای کم و ساده دارد؛ کنترل سخت‌افزاری سریع‌تر است و با دستورهای ثابت و منظم جور درمی‌آید."
        },
        {
          "q": "اگر برنامه‌ای ۱۰۰۰ دستور داشته باشد، CPI برابر ۲ و ساعت ۱ گیگاهرتز باشد، زمان اجرا چند میکروثانیه است؟",
          "options": [
            "۲",
            "۲۰۰۰",
            "۵۰۰",
            "۱"
          ],
          "answer": 0,
          "explanation": "دورهٔ ساعت = ۱ نانوثانیه؛ زمان = ۱۰۰۰ × ۲ × ۱ ns = ۲۰۰۰ ns = ۲ میکروثانیه."
        },
        {
          "q": "کدام مرحله بعد از رمزگشایی دستور می‌آید؟",
          "options": [
            "واکشی",
            "واکشی عملوند",
            "ذخیرهٔ نتیجه",
            "وقفه"
          ],
          "answer": 1,
          "explanation": "ترتیب چرخه: واکشی، رمزگشایی، واکشی عملوند، اجرا، ذخیرهٔ نتیجه."
        }
      ]
    },
    {
      "id": "dsa-3",
      "subjectId": "dsa",
      "week": 5,
      "order": 3,
      "title": "مرتب‌سازی و جست‌وجو: از حبابی تا دودویی",
      "subtitle": "مرتب‌سازی‌های ساده و کارآمد، پایداری و درجا بودن، و جست‌وجوی خطی در برابر دودویی.",
      "minutes": 15,
      "objectives": [
        "بگویی چرا مرتب‌سازی مهم است",
        "الگوریتم‌های حبابی، انتخابی، درجی، ادغامی و سریع را بشناسی",
        "تفاوت مرتب‌سازی ساده (O(n²)) و کارآمد (O(n log n)) را بگویی",
        "جست‌وجوی خطی و دودویی را مقایسه کنی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "**مرتب‌سازی (Sorting)** یعنی چیدن داده‌ها به ترتیب (مثلاً از کوچک به بزرگ یا الفبا). چرا اهمیت دارد؟ چون پیدا کردن یک داده در میان داده‌های مرتب خیلی سریع‌تر است؛ به‌طور خاص **جست‌وجوی دودویی** بدون دادهٔ مرتب اصلاً کار نمی‌کند."
        },
        {
          "type": "h",
          "text": "الگوریتم‌های ساده (مرتبهٔ O(n²))"
        },
        {
          "type": "list",
          "items": [
            "**مرتب‌سازی حبابی (Bubble Sort):** همسایه‌های کنار هم را مقایسه کن؛ اگر جابه‌جا هستند عوضشان کن. با هر دور، بزرگ‌ترین عضو مثل یک حباب به آخر می‌رسد. ساده‌ترین است ولی کند؛ با یک پرچم (تغییر نکردن در یک دور) می‌فهمیم کار تمام است.",
            "**مرتب‌سازی انتخابی (Selection Sort):** در هر دور، کوچک‌ترین (یا بزرگ‌ترین) عضو باقی‌مانده را پیدا کن و با جای فعلی عوض کن. تعداد جابه‌جایی‌اش کم است ولی همیشه باید کل باقی‌مانده را بگردد.",
            "**مرتب‌سازی درجی (Insertion Sort):** مثل مرتب کردن ورق‌های دست: هر ورق جدید را بردار و در جای درست بین ورق‌های مرتب‌شدهٔ قبلی بگذار. برای داده‌های «تقریباً مرتب» خیلی خوب است."
          ]
        },
        {
          "type": "h",
          "text": "الگوریتم‌های کارآمد (مرتبهٔ O(n log n))"
        },
        {
          "type": "list",
          "items": [
            "**مرتب‌سازی ادغامی (Merge Sort):** تقسیم و غلبه. فهرست را آن‌قدر نصف کن تا تک‌عضوی شود، بعد فهرست‌های مرتب را دوبه‌دو مثل درهم کردن دو دستهٔ برگهٔ مرتب، به هم ادغام کن. همیشه O(n log n) است، پایدار (Stable) است، ولی به حافظهٔ کمکی نیاز دارد.",
            "**مرتب‌سازی سریع (Quick Sort):** یک عضو را **محور (Pivot)** انتخاب کن؛ کوچک‌ترها را یک طرف و بزرگ‌ترها را طرف دیگر بگذار؛ همین کار را برای دو طرف تکرار کن. در حالت متوسط خیلی سریع است و بدون حافظهٔ کمکی زیاد (In-place) کار می‌کند؛ ولی در بدترین حالت (محور همیشه بدترین انتخاب، مثل کوچک‌ترین عضو در داده‌ی مرتب) به O(n²) می‌رسد.",
            "**مرتب‌سازی هرمی (Heap Sort):** با ساختمان دادهٔ هیپ؛ درجا و همیشه O(n log n) (فقط نام و ویژگی‌هایش را بدان)."
          ]
        },
        {
          "type": "analogy",
          "title": "دو دسته کارت",
          "text": "مرتب‌سازی ادغامی مثل این است که دو دستهٔ کارت مرتب داری و می‌خواهی یکی کنی: همیشه کارت رویی کوچک‌تر از دو دسته را برمی‌داری و می‌گذاری. حبابی مثل مقایسهٔ دو به دوی کارت‌های کنار هم است تا بزرگ‌ها کم‌کم به انتها بروند."
        },
        {
          "type": "h",
          "text": "دو ویژگی مهم: پایداری و درجا بودن"
        },
        {
          "type": "list",
          "items": [
            "**پایداری (Stability):** اگر دو عضو با کلید مساوی در ورودی به ترتیبی خاص بودند، در خروجی هم همان ترتیب را حفظ کنند. ادغامی، حبابی و درجی پایدارند؛ سریع و انتخابی معمولاً ناپایدار.",
            "**درجا (In-place):** الگوریتم بدون نیاز به حافظهٔ کمکی زیاد کار می‌کند. حبابی، انتخابی، درجی، سریع و هرمی درجا هستند؛ ادغامی معمولاً نیاز به حافظهٔ کمکی دارد."
          ]
        },
        {
          "type": "h",
          "text": "جست‌وجو (Searching)"
        },
        {
          "type": "list",
          "items": [
            "**جست‌وجوی خطی (Linear Search):** از اول تا آخر بگرد و مقایسه کن. روی هر آرایه‌ای (مرتب یا نامرتب) کار می‌کند و O(n) است.",
            "**جست‌وجوی دودویی (Binary Search):** فقط روی دادهٔ **مرتب**. عنصر وسط را نگاه کن: اگر مساوی بود پیدا شد؛ اگر بزرگ‌تر بود، نیمهٔ راست را دور بینداز؛ اگر کوچک‌تر بود، نیمهٔ چپ را. هر مرحله نصف می‌شود؛ پس O(log n) است."
          ]
        },
        {
          "type": "analogy",
          "title": "دفترچه تلفن",
          "text": "پیدا کردن یک اسم در دفترچهٔ تلفن با جست‌وجوی دودویی: دفتر را باز می‌کنی؛ اگر اسم در صفحهٔ وسط بود که تمام؛ اگر الفبا جلوتر بود، نیمهٔ اول را رها می‌کنی و در نیمهٔ دوم باز می‌کنی. اگر دفترچه مرتب نباشد این کار جواب نمی‌دهد!"
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "مرتب‌های ساده (حبابی، انتخابی، درجی) O(n²)؛ مرتب‌های کارآمد (ادغامی، سریع، هرمی) O(n log n). ادغامی پایدار است ولی حافظه کمکی می‌خواهد؛ سریع معمولاً درجا است ولی بدترین حالت O(n²) دارد. جست‌وجوی دودویی فقط روی آرایهٔ مرتب و O(log n)."
        }
      ],
      "terms": [
        {
          "fa": "مرتب‌سازی حبابی",
          "en": "Bubble Sort",
          "meaning": "مقایسه و جابه‌جایی همسایه‌ها تا رسیدن بزرگ‌ها به انتها؛ ساده و O(n²)."
        },
        {
          "fa": "مرتب‌سازی انتخابی",
          "en": "Selection Sort",
          "meaning": "در هر دور کوچک‌ترین باقی‌مانده انتخاب و با جای فعلی عوض می‌شود؛ O(n²)."
        },
        {
          "fa": "مرتب‌سازی درجی",
          "en": "Insertion Sort",
          "meaning": "مثل مرتب کردن ورق‌های دست؛ هر عضو در جای درست بین اعضای مرتب‌شده می‌نشیند؛ خوب برای داده‌های تقریباً مرتب."
        },
        {
          "fa": "مرتب‌سازی ادغامی",
          "en": "Merge Sort",
          "meaning": "تقسیم و غلبه: تقسیم تا تک‌عضوی و سپس ادغام دو فهرست مرتب؛ همیشه O(n log n) و پایدار."
        },
        {
          "fa": "مرتب‌سازی سریع",
          "en": "Quick Sort",
          "meaning": "انتخاب محور (Pivot) و تقسیم به کوچک‌تر و بزرگ‌تر؛ در حالت متوسط خیلی سریع، در بدترین حالت O(n²)."
        },
        {
          "fa": "جست‌وجوی خطی",
          "en": "Linear Search",
          "meaning": "بررسی تک‌تک عناصر تا پیدا شدن مقدار؛ روی داده غیرمرتب هم کار می‌کند و O(n) است."
        },
        {
          "fa": "جست‌وجوی دودویی",
          "en": "Binary Search",
          "meaning": "روی آرایهٔ مرتب با کنار گذاشتن نیمی از داده در هر مرحله؛ O(log n)."
        },
        {
          "fa": "پایداری",
          "en": "Stability",
          "meaning": "حفظ ترتیب نسبی اعضای مساوی پس از مرتب‌سازی."
        }
      ],
      "goldenPoints": [
        "مرتب‌سازی ساده: حبابی، انتخابی، درجی ← O(n²).",
        "مرتب‌سازی کارآمد: ادغامی، سریع، هرمی ← O(n log n).",
        "ادغامی پایدار است ولی حافظهٔ کمکی می‌خواهد؛ سریع درجا است ولی بدترین حالت O(n²) دارد.",
        "درجی برای داده‌های تقریباً مرتب عالی است؛ مثل مرتب کردن ورق‌های دست.",
        "جست‌وجوی خطی: روی هر داده‌ای، O(n).",
        "جست‌وجوی دودویی: فقط روی دادهٔ مرتب، هر مرحله نصف، O(log n)."
      ],
      "flashcards": [
        {
          "front": "مرتب‌سازی حبابی (Bubble Sort) چطور کار می‌کند؟",
          "back": "همسایه‌های کنار هم را مقایسه و اگر لازم بود جابه‌جا می‌کند؛ با هر دور بزرگ‌ترین عضو به انتها می‌رسد. ساده و O(n²)."
        },
        {
          "front": "کدام مرتب‌سازی مثل مرتب کردن ورق‌های دست است و برای داده‌های تقریباً مرتب خوب است؟",
          "back": "مرتب‌سازی درجی (Insertion Sort)؛ هر عضو جدید را در جای درست بین اعضای مرتب‌شدهٔ قبلی می‌گذارد."
        },
        {
          "front": "مرتب‌سازی ادغامی (Merge Sort) چه ویژگی‌هایی دارد؟",
          "back": "تقسیم و غلبه: تقسیم تا تک‌عضوی و سپس ادغام فهرست‌های مرتب؛ همیشه O(n log n)، پایدار، ولی نیازمند حافظهٔ کمکی."
        },
        {
          "front": "بدترین حالت مرتب‌سازی سریع (Quick Sort) چه زمانی و چقدر است؟",
          "back": "وقتی محور (Pivot) همیشه بدترین انتخاب باشد (مثل کوچک‌ترین عضو در دادهٔ مرتب)؛ بدترین حالت O(n²) می‌شود. در حالت متوسط O(n log n) و خیلی سریع است."
        },
        {
          "front": "شرط اصلی جست‌وجوی دودویی (Binary Search) چیست و چه پیچیدگی‌ای دارد؟",
          "back": "داده باید مرتب باشد؛ هر بار نصف داده کنار می‌رود، پس O(log n) است."
        },
        {
          "front": "پایداری (Stability) در مرتب‌سازی یعنی چه؟",
          "back": "اگر دو عضو با کلید مساوی در ورودی ترتیب خاصی داشتند، در خروجی هم همان ترتیب حفظ شود؛ مثل ادغامی و حبابی که پایدارند."
        }
      ],
      "quiz": [
        {
          "q": "کدام الگوریتم مرتب‌سازی در حالت متوسط سریع است و معمولاً بدون حافظهٔ کمکی (In-place) کار می‌کند؟",
          "options": [
            "ادغامی (Merge Sort)",
            "سریع (Quick Sort)",
            "حبابی (Bubble Sort)",
            "انتخابی (Selection Sort)"
          ],
          "answer": 1,
          "explanation": "Quick Sort با انتخاب محور و تقسیم داده‌ها به کوچک‌تر و بزرگ‌تر، در حالت متوسط O(n log n) و درجا کار می‌کند؛ ولی بدترین حالت O(n²) دارد."
        },
        {
          "q": "شرط لازم برای استفاده از جست‌وجوی دودویی (Binary Search) چیست؟",
          "options": [
            "آرایه باید مرتب باشد",
            "آرایه باید خالی باشد",
            "اندازهٔ آرایه فرد باشد",
            "آرایه باید حتماً عددی باشد"
          ],
          "answer": 0,
          "explanation": "جست‌وجوی دودویی با مقایسهٔ عنصر وسط و کنار گذاشتن یک نیمه کار می‌کند؛ این کار فقط وقتی درست است که داده مرتب باشد."
        },
        {
          "q": "کدام گزینه دربارهٔ مرتب‌سازی ادغامی (Merge Sort) درست است؟",
          "options": [
            "همیشه O(n log n) است و پایدار است",
            "بدترین حالت آن O(n²) است",
            "ناپایدار است",
            "فقط برای اعداد کار می‌کند"
          ],
          "answer": 0,
          "explanation": "Merge Sort با تقسیم و ادغام، همیشه O(n log n) است و ترتیب نسبی اعضای مساوی را حفظ می‌کند (پایدار)؛ عیبش نیاز به حافظهٔ کمکی است."
        },
        {
          "q": "مرتب‌سازی درجی (Insertion Sort) برای کدام نوع داده بهترین عملکرد را دارد؟",
          "options": [
            "داده‌های کاملاً تصادفی",
            "داده‌های تقریباً مرتب",
            "داده‌های با حجم خیلی زیاد",
            "داده‌های بدون مقدار"
          ],
          "answer": 1,
          "explanation": "وقتی داده تقریباً مرتب است، هر عضو نزدیک جای خودش قرار دارد و Insertion Sort با جابه‌جایی‌های کم سریع تمام می‌شود."
        },
        {
          "q": "پیچیدگی زمانی جست‌وجوی دودویی روی آرایه‌ای با n عضو چیست؟",
          "options": [
            "O(1)",
            "O(log n)",
            "O(n)",
            "O(n²)"
          ],
          "answer": 1,
          "explanation": "در هر مرحله نیمی از داده کنار گذاشته می‌شود؛ تعداد مراحل نصف کردن‌های پیاپی لگاریتمی است، پس O(log n)."
        }
      ],
      "tags": [
        "مرتب‌سازی",
        "جست‌وجوی دودویی",
        "پیچیدگی زمانی",
        "Sorting"
      ]
    },
    {
      "id": "en-5",
      "subjectId": "en",
      "week": 5,
      "order": 5,
      "title": "درک مطلب (Reading Comprehension): ایدهٔ اصلی، مرجع و استنباط",
      "subtitle": "استراتژی خواندن متن، انواع سؤال‌ها، کلمات ربط، مرجع ضمیرها و نمونه‌متن فناوری با تحلیل کامل.",
      "minutes": 14,
      "objectives": [
        "متن را با اسکیمینگ و اسکنینگ با سرعت مناسب بخوانی",
        "انواع سؤال درک مطلب (ایدهٔ اصلی، جزئیات، استنباط، مرجع ضمیر، واژگان) را تشخیص بدهی",
        "کلمات ربط (Transition Words) را برای فهم ساختار متن به کار ببری",
        "ضمیرهای ارجاعی و منظور نویسنده را در متن فنی پیدا کنی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "در بخش زبان کنکور، سؤال‌های **درک مطلب (Reading Comprehension)** دربارهٔ یک متن کوتاه یا بلند می‌آیند: «موضوع اصلی چیست؟»، «نویسنده چه منظوری دارد؟»، «ضمیر \"it\" به چه اشاره می‌کند؟» و «کدام گزینه نزدیک‌ترین معنی به کلمهٔ X است؟». برای این سؤال‌ها لازم نیست همهٔ کلمات را بدانی؛ باید **ساختار متن** را ببینی."
        },
        {
          "type": "analogy",
          "title": "متن مثل یک شهر است و تو نقشه‌خوان",
          "text": "برای پیدا کردن آدرس لازم نیست توپ‌به‌توپ شهر را بگردی؛ بزرگراه‌ها (کلمات ربط)، تابلوی ورودی (عنوان) و اول هر کوچه (جملهٔ اول پاراگراف) مسیر را نشان می‌دهند. اول نقشه، بعد میان‌برها."
        },
        {
          "type": "h",
          "text": "استراتژی خواندن در ۵ گام"
        },
        {
          "type": "steps",
          "items": [
            "**اسکیمِ سریع (Skim):** عنوان، زیرعنوان و **جملهٔ اول هر پاراگراف** را بخوان تا موضوع کلی دستت بیاید (۲۰–۳۰ ثانیه).",
            "**خواندن سؤال‌ها:** اول سؤال‌ها و گزینه‌ها را ببین تا بدانی دنبال چه چیزی می‌گردی (اسم خاص، عدد، سال، نام فناوری).",
            "**اسکن کردن (Scan):** با چشم به دنبال کلیدواژهٔ سؤال در متن بگرد و همان جمله و جملهٔ قبل و بعدش را دقیق بخوان.",
            "**حذف گزینه‌ها:** گزینه‌های خیلی کلی، خیلی جزئی یا بیرون از متن را خط بزن؛ مراقب گزینه‌هایی که «از خود متن درست است ولی جواب سؤال نیست».",
            "**بررسی نهایی:** جواب را با یک جملهٔ خود متن بسنج؛ برای سؤال‌های «NOT mentioned» فقط مطمئن شو سایر گزینه‌ها در متن آمده‌اند."
          ]
        },
        {
          "type": "h",
          "text": "انواع سؤال‌ها"
        },
        {
          "type": "table",
          "head": [
            "نوع سؤال",
            "چه می‌پرسد",
            "راهکار"
          ],
          "rows": [
            [
              "ایدهٔ اصلی / عنوان (Main Idea / Title)",
              "موضوع کلی متن چیست؟",
              "جملهٔ اول و آخر پاراگراف‌ها و نتیجه‌گیری؛ کلمه‌ای که در کل متن تکرار شده"
            ],
            [
              "جزئیات (Detail)",
              "طبق متن، کدام گزینه درست است؟",
              "اسکن کلیدواژه؛ دنبال «کلمهٔ دقیق» بگرد"
            ],
            [
              "استنباط (Inference)",
              "از متن چه می‌شود فهمید؟",
              "جواب مستقیم گفته نشده ولی با یک قدم منطقی از متن نتیجه می‌شود؛ نه حدس دور"
            ],
            [
              "مرجع (Reference)",
              "ضمیر \"they / it / this / such\" به چه اشاره دارد؟",
              "عبارت اسمی نزدیک‌تر قبل از ضمیر را جای ضمیر بگذار و معنی جمله را بسنج"
            ],
            [
              "واژگان در بافت (Vocabulary in Context)",
              "معنی کلمهٔ X نزدیک به کدام است؟",
              "از جملهٔ قبل و بعد، مفهوم کلی و کلمات مترادف/متضاد حدس بزن"
            ],
            [
              "منظور نویسنده (Author's Purpose / Tone)",
              "نویسنده چرا متن را نوشته (توضیح، مقایسه، هشدار، تبلیغ)؟",
              "لحن کلی: positive, negative, neutral؛ کلمات باردار مثل drawback, benefit, crucial"
            ],
            [
              "درست / غلط / ذکر نشده (True / False / Not Mentioned)",
              "کدام گزینه در متن گفته شده/نشده؟",
              "برای هر گزینه یک جملهٔ شاهد در متن پیدا کن؛ بی‌شاهد = Not Mentioned"
            ]
          ]
        },
        {
          "type": "h",
          "text": "کلمات ربط (Transition / Link Words): راهنمای مسیر متن"
        },
        {
          "type": "table",
          "head": [
            "نقش",
            "کلمات رایج",
            "معنی فارسی"
          ],
          "rows": [
            [
              "افزودن (Addition)",
              "in addition, moreover, furthermore, besides, also",
              "علاوه بر این، به‌علاوه"
            ],
            [
              "تضاد (Contrast)",
              "however, nevertheless, although, though, whereas, on the other hand, in contrast",
              "با این حال، اگرچه، در حالی که، از طرف دیگر"
            ],
            [
              "علت و نتیجه (Cause / Effect)",
              "because, since, therefore, thus, consequently, as a result, due to, owing to",
              "چون، بنابراین، در نتیجه، به دلیل"
            ],
            [
              "مثال (Example)",
              "for example, for instance, such as, namely",
              "مثلاً، مانند"
            ],
            [
              "ترتیب و زمان (Sequence)",
              "first, then, next, after that, finally, meanwhile",
              "اول، سپس، بعد، سرانجام"
            ],
            [
              "نتیجه‌گیری (Conclusion)",
              "in conclusion, in summary, overall, to sum up",
              "در نتیجه، به طور خلاصه"
            ],
            [
              "شرط (Condition)",
              "if, unless, provided that, otherwise",
              "اگر، مگر اینکه، به شرطی که، در غیر این صورت"
            ]
          ]
        },
        {
          "type": "note",
          "text": "تست سریع: اگر جملهٔ بعدی با «However» شروع شد، یعنی نویسنده می‌خواهد حرف قبلی را نقض یا محدود کند؛ پس جواب سؤال «نظر نویسنده» غالباً در همین جمله است. کلمهٔ «Therefore» یعنی نتیجه‌ای که قبل از آن آمده استدلال سؤال‌های استنباطی را می‌سازد."
        },
        {
          "type": "h",
          "text": "نمونه‌متن فناوری با تحلیل"
        },
        {
          "type": "code",
          "text": "Cloud computing lets companies rent computing resources over the Internet\ninstead of buying their own servers. However, outsourcing comes with a\nprice: customers must trust the provider with their data. Therefore,\nchoosing a provider requires more than comparing prices; security\npolicies, backup guarantees, and clear service agreements matter just\nas much. For many small businesses, the flexibility of paying only for\nwhat they use remains the strongest argument for the cloud."
        },
        {
          "type": "table",
          "head": [
            "پرسش",
            "تحلیل و پاسخ"
          ],
          "rows": [
            [
              "موضوع اصلی متن چیست؟",
              "سه جمله را کنار هم بگذار: مزیت (اجاره کردن به‌جای خریدن و پرداخت به‌مقدار مصرف)، شرط/هشدار (امنیت و پشتیبان و قرارداد)، نتیجه (برای کسب‌وکار کوچک، انعطاف‌پذیری مهم‌ترین مزیت). ایدهٔ اصلی: ابر رایانش انعطاف‌پذیری می‌آورد ولی انتخاب ارائه‌دهنده فقط مقایسهٔ قیمت نیست."
            ],
            [
              "در «their data»، ضمیر their به چه اشاره دارد؟",
              "«customers must trust the provider with their data» — کلمهٔ جمعِ نزدیک قبل از ضمیر، customers است: داده‌های مشتریان."
            ],
            [
              "مترادف «outsourcing» چیست؟",
              "سپردن کاری به یک شرکت بیرونی به‌جای انجام درون‌سازمانی؛ در جمله «instead of buying their own servers» سرنخ آن است."
            ],
            [
              "«Therefore» چه رابطه‌ای می‌سازد؟",
              "نتیجه: چون مشتری داده را به ارائه‌دهنده می‌سپارد، پس انتخاب ارائه‌دهنده باید فقط بر اساس قیمت نباشد؛ امنیت و پشتیبان هم مهم است."
            ],
            [
              "منظور نویسنده از جملهٔ آخر چیست؟",
              "استنباط: برای کسب‌وکارهای کوچک، «پرداخت فقط برای آنچه مصرف می‌کنند» مهم‌ترین انگیزهٔ رفتن به ابر است — حتی با وجود نگرانی‌های امنیتی."
            ],
            [
              "موضع نویسنده (Tone) چیست؟",
              "متعادل و احتیاط‌آمیز (cautious/neutral): هم مزیت را می‌بیند هم هشدار می‌دهد؛ نه کاملاً موافق و نه مخالف."
            ]
          ]
        },
        {
          "type": "h",
          "text": "مرجع ضمیرها (Reference Words) را چه‌طور پیدا کنیم؟"
        },
        {
          "type": "list",
          "items": [
            "**جای ضمیر بگذار:** «it → آن»، «they/them/their → آن‌ها»، «this/these → این»، «such → چنین»؛ بعد جمله را با عبارت نامزد بخوان؛ اگر معنی جور بود، درست است.",
            "**نزدیک‌ترین عبارت اسمی هم‌شمار (مفرد/جمع) قبل از ضمیر** معمولاً جواب است؛ ولی اگر معنی نخواند، یک جمله عقب‌تر برو.",
            "**the former / the latter:** اولی به مورد اول و دومی به مورد آخر در میان دو چیز برمی‌گردد.",
            "**this + اسم یا this به‌تنهایی:** غالباً به کل جملهٔ قبلی (یا نتیجهٔ آن) اشاره می‌کند، نه فقط یک اسم.",
            "**which در جمله‌های موصولی:** به اسم بلافاصله قبل یا (با کاما) به کل جملهٔ قبلی اشاره می‌کند."
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "برای «موضوع اصلی» عنوان و جملهٔ اول/آخر را ببین و از گزینه‌های خیلی جزئی یا خیلی کلی پرهیز کن. برای «مرجع ضمیر» عبارت نزدیک‌تر را جای ضمیر بگذار. «However» = تضاد، «Therefore» = نتیجه، «For example» = مثال. در «NOT mentioned» فقط گزینه‌ای را بزن که هیچ شاهدی در متن ندارد. جواب استنباطی باید یک قدم از متن دورتر باشد، نه دو قدم."
        },
        {
          "type": "note",
          "text": "در متن‌های تخصصی IT، واژه‌هایی مثل drawback، benefit، trade-off، crucial، remain و require بار معنایی مهمی دارند؛ به‌خصوص در سؤال‌های «منظور نویسنده» این کلمات را علامت بزن."
        }
      ],
      "terms": [
        {
          "fa": "اسکیمینگ",
          "en": "Skimming",
          "meaning": "خواندن سریع برای فهم ایدهٔ کلی (عنوان و جملهٔ اول پاراگراف‌ها)."
        },
        {
          "fa": "اسکن کردن",
          "en": "Scanning",
          "meaning": "جست‌وجوی سریع چشم برای یافتن یک اطلاعات خاص مثل عدد یا نام."
        },
        {
          "fa": "ایدهٔ اصلی",
          "en": "Main Idea",
          "meaning": "پیام کلی متن؛ معمولاً در جملهٔ موضوع (Topic Sentence) یا نتیجه‌گیری می‌آید."
        },
        {
          "fa": "استنباط",
          "en": "Inference",
          "meaning": "نتیجه‌گیری غیرمستقیم از متن با یک قدم منطقی."
        },
        {
          "fa": "مرجع ضمیر",
          "en": "Reference",
          "meaning": "کلمه یا عبارتی که ضمیر به آن اشاره می‌کند."
        },
        {
          "fa": "کلمهٔ ربط",
          "en": "Transition Word",
          "meaning": "کلمه‌ای مثل however و therefore که رابطهٔ جمله‌ها را نشان می‌دهد."
        },
        {
          "fa": "لحن نویسنده",
          "en": "Tone",
          "meaning": "نگرش نویسنده به موضوع: مثبت، منفی یا خنثی/احتیاط‌آمیز."
        },
        {
          "fa": "ذکر نشده",
          "en": "Not Mentioned",
          "meaning": "گزینه‌ای که هیچ اشاره یا شاهدی در متن ندارد."
        }
      ],
      "goldenPoints": [
        "اسکیم برای ایدهٔ کلی؛ اسکن برای یافتن جزئیات؛ اول سؤال‌ها را بخوان.",
        "ایدهٔ اصلی از عنوان، جملهٔ اول/آخر و کلمه‌های تکرارشده پیدا می‌شود؛ از گزینه‌های خیلی کلی/جزئی دوری کن.",
        "However = تضاد؛ Therefore/Thus/As a result = نتیجه؛ For example = مثال؛ In addition = افزودن.",
        "ضمیر را با نزدیک‌ترین عبارت اسمی هم‌شمار قبل از آن جای‌گذاری کن: their ← customers.",
        "استنباط = یک قدم فراتر از متن، نه حدس از دانش بیرونی.",
        "پاسخ «NOT mentioned» را فقط وقتی بزن که سایر گزینه‌ها شاهد متنی دارند.",
        "برای معنی واژه در بافت، جملهٔ قبل و بعد و کلمات مترادف/متضاد را ببین."
      ],
      "flashcards": [
        {
          "front": "برای پاسخ به سؤال «ایدهٔ اصلی متن چیست؟» از کدام بخش‌های متن کمک می‌گیری؟",
          "back": "عنوان، جملهٔ اول و آخر پاراگراف‌ها، کلمه‌های تکرارشونده و جملهٔ نتیجه‌گیری؛ گزینه‌های خیلی کلی یا خیلی جزئی را کنار می‌گذارم."
        },
        {
          "front": "چهار نوع رایج سؤال درک مطلب را نام ببر.",
          "back": "ایدهٔ اصلی/عنوان، جزئیات (Detail)، استنباط (Inference)، مرجع ضمیر (Reference)؛ همچنین واژگان در بافت، منظور/لحن نویسنده و True/False/Not Mentioned."
        },
        {
          "front": "کلمات however، therefore و in addition هر کدام چه رابطه‌ای می‌سازند؟",
          "back": "however = تضاد (با این حال)؛ therefore = نتیجه (بنابراین)؛ in addition = افزودن (به‌علاوه)."
        },
        {
          "front": "در جملهٔ «Customers must trust the provider with their data»، ضمیر their به چه اشاره دارد؟",
          "back": "به customers (مشتریان): «مشتریان باید ارائه‌دهنده را با داده‌های خودشان مورد اعتماد قرار دهند»."
        },
        {
          "front": "«استنباط (Inference)» یعنی چه و چه تفاوتی با حدس دارد؟",
          "back": "استنباط نتیجه‌ای است که مستقیم در متن نیامده ولی با یک قدم منطقی از جمله‌های متن نتیجه می‌شود؛ حدس از دانش بیرونی و بدون شاهد متنی است."
        },
        {
          "front": "برای پاسخ به سؤال «NOT mentioned» چه کنیم؟",
          "back": "برای هر گزینه به‌جز آن یکی شاهد در متن پیدا کن؛ گزینه‌ای که هیچ شاهدی در متن ندارد جواب است. گزینه‌های درست ولی بی‌ربط با سؤال را هم کنار بگذار."
        }
      ],
      "quiz": [
        {
          "q": "متن کوتاه: «Cloud computing lets companies rent computing resources over the Internet instead of buying their own servers. However, outsourcing comes with a price: customers must trust the provider with their data. Therefore, choosing a provider requires more than comparing prices; security policies, backup guarantees, and clear service agreements matter just as much.» ایدهٔ اصلی متن چیست؟",
          "options": [
            "ابر رایانش ارزان‌ترین راه برای همهٔ شرکت‌هاست.",
            "قیمت تنها عامل مهم در انتخاب ارائه‌دهندهٔ ابری است.",
            "همهٔ شرکت‌ها باید سرورهای خودشان را داشته باشند.",
            "ابر رایانش انعطاف‌پذیری می‌آورد، ولی انتخاب ارائه‌دهنده نیازمند توجه به امنیت و پشتیبان و قرارداد هم هست."
          ],
          "answer": 3,
          "explanation": "متن ابتدا مزیت اجارهٔ منابع را می‌گوید، با However هشدار امنیتی می‌دهد و با Therefore نتیجه می‌گیرد که انتخاب ارائه‌دهنده فقط مقایسهٔ قیمت نیست و امنیت و پشتیبان و قرارداد هم مهم‌اند. گزینهٔ «قیمت تنها عامل مهم است» برعکس نتیجهٔ متن است و «ارزان‌ترین راه» و «باید سرور شخصی داشت» در متن نیامده‌اند."
        },
        {
          "q": "در جملهٔ «customers must trust the provider with their data»، ضمیر their به کدام کلمه اشاره می‌کند؟",
          "options": [
            "customers",
            "provider",
            "prices",
            "servers"
          ],
          "answer": 0,
          "explanation": "نزدیک‌ترین عبارت اسمی جمع قبل از ضمیر «customers» است و معنی هم جور است: مشتریان باید ارائه‌دهنده را با داده‌های خودشان مورد اعتماد قرار دهند. provider مفرد است و با their جمع نمی‌خواند."
        },
        {
          "q": "در متن بالا، واژهٔ «outsourcing» به چه معناست؟",
          "options": [
            "خرید سرورهای گران‌قیمت",
            "سپردن یک کار به یک شرکت یا ارائه‌دهندهٔ بیرونی به‌جای انجام آن در داخل سازمان",
            "افزایش سرعت اینترنت",
            "رمزنگاری داده‌ها در سرور"
          ],
          "answer": 1,
          "explanation": "جملهٔ قبل سرنخ را می‌دهد: «rent computing resources instead of buying their own servers»؛ یعنی به‌جای انجام دادن کار با منابع خودی، آن را به بیرون می‌سپارند."
        },
        {
          "q": "کلمهٔ «Therefore» در متن چه رابطه‌ای بین جمله‌ها نشان می‌دهد؟",
          "options": [
            "تضاد و مخالفت",
            "افزودن اطلاعات بیشتر",
            "نتیجه و پیامد",
            "مثال"
          ],
          "answer": 2,
          "explanation": "Therefore (بنابراین) رابطهٔ علت-نتیجه را نشان می‌دهد: چون مشتری داده‌اش را به ارائه‌دهنده می‌سپارد، پس انتخاب ارائه‌دهنده باید فقط بر اساس قیمت نباشد. «However» برای تضاد و «For example» برای مثال است."
        },
        {
          "q": "با توجه به جملهٔ آخر متن، نویسنده دربارهٔ کسب‌وکارهای کوچک چه می‌گوید؟",
          "options": [
            "هیچ‌وقت نباید از ابر استفاده کنند.",
            "باید حتماً سرور شخصی بخرند.",
            "داده‌هایشان هرگز در خطر نیست.",
            "مهم‌ترین دلیل رفتن آن‌ها به ابر، پرداخت فقط برای مقداری است که مصرف می‌کنند."
          ],
          "answer": 3,
          "explanation": "جملهٔ آخر: «For many small businesses, the flexibility of paying only for what they use remains the strongest argument for the cloud» — یعنی انعطاف پرداخت به‌مقدار مصرف، قوی‌ترین استدلال است. «هیچ‌وقت نباید از ابر استفاده کنند» و «داده‌هایشان هرگز در خطر نیست» افراطی و بی‌شاهدند و «باید سرور شخصی بخرند» برخلاف متن است."
        }
      ],
      "tags": [
        "درک مطلب",
        "ایدهٔ اصلی",
        "مرجع ضمیر",
        "استنباط"
      ]
    },
    {
      "id": "en-6",
      "subjectId": "en",
      "week": 6,
      "order": 6,
      "title": "کلوز تست و گرامر پیشرفته‌تر: جمله‌واره، مصدر و حروف اضافه",
      "subtitle": "استراتژی پر کردن جای خالی، gerund و infinitive، شرطی نوع دوم، مجهول با وجهی، although/despite و هم‌نشینی‌های حرف اضافه.",
      "minutes": 14,
      "objectives": [
        "کلوز تست را با استراتژی مرحله‌به‌مرحله حل کنی",
        "کاربرد gerund و infinitive را بعد از فعل‌ها تشخیص بدهی",
        "جای خالی‌های گرامری را با although/despite، passiv، conditionals و حروف اضافه پر کنی",
        "هم‌نشینی‌های مهم فعل‌ها و صفت‌ها با حرف اضافه را در فناوری به کار ببری"
      ],
      "sections": [
        {
          "type": "p",
          "text": "در کنکور زبان، یکی از پرتکرارترین قالب‌ها **کلوز تست (Cloze Test)** است: یک متن کوتاه با چند جای خالی و برای هر جای خالی چهار گزینه. گاهی گزینه‌ها واژه‌اند (معنی/هم‌نشینی) و گاهی گرامری (زمان فعل، حرف اضافه، مصدر یا اسم‌مصدر). اگر نوع جای خالی را زود تشخیص بدهی، نصف راه رفته‌ای."
        },
        {
          "type": "analogy",
          "title": "کلوز تست مثل حل کردن جدول کلمات متقاطع با قطعه‌های موتور است",
          "text": "هر جای خالی فقط با قطعه‌ای جور می‌شود که هم از نظر معنی به جمله بخورد و هم از نظر گرامری با قبل و بعدش سازگار باشد. گاهی معنی چند گزینه را می‌دهد ولی فقط یکی از نظر گرامری جا می‌افتد."
        },
        {
          "type": "h",
          "text": "استراتژی حل کلوز تست"
        },
        {
          "type": "steps",
          "items": [
            "**کل متن را یک‌بار سریع بخوان** (بدون اینکه برای هر جای خالی توقف کنی) تا موضوع و زمان اصلی (حال/گذشته) دستت بیاید.",
            "**نوع جای خالی را تشخیص بده:** بعد از فعل خاص است؟ (مصدر/V-ing) حرف اضافه است؟ کلمهٔ ربط است؟ فعل کمکی؟",
            "**گزینه‌ها را با گرامری که می‌دانی حذف کن:** مثلاً بعد از modal فقط فعل ساده؛ بعد از participle باید be یا have بیاید؛ بعد از «despite» اسم یا V-ing.",
            "**کلمهٔ قبل و بعد را در نظر بگیر:** هم‌نشینی‌ها و حروف اضافه را با هم بخوان: compatible **with**، depend **on**، result **in**.",
            "**جملات بعد و قبل را برای معنی چک کن:** اگر گزینهٔ واژگانی است، مترادف یا تضاد را در جمله‌های اطراف ببین.",
            "**هر گزینه را داخل جملهٔ کامل جای‌گذاری کن و یک‌بار بخوان** (روش «گوش‌سنجی» زبان)؛ اگر جمله معنی‌دار و روان نشد، کنارش بگذار."
          ]
        },
        {
          "type": "h",
          "text": "Gerund (V-ing) و Infinitive (to + فعل): کدام بعد از کدام فعل؟"
        },
        {
          "type": "table",
          "head": [
            "الگو",
            "فعل‌های رایج",
            "مثال"
          ],
          "rows": [
            [
              "فعل + V-ing (Gerund)",
              "enjoy, avoid, consider, suggest, recommend, finish, mind, keep, involve, risk",
              "The system avoids storing passwords in plain text."
            ],
            [
              "فعل + to + فعل (Infinitive)",
              "want, decide, hope, plan, promise, agree, refuse, need, learn, manage, fail",
              "The manager decided to install the new software."
            ],
            [
              "فعل + مفعول + to + فعل",
              "ask, tell, allow, force, advise, encourage, remind, require, enable",
              "The update requires you to restart the computer."
            ],
            [
              "دو حالت با فرق معنی (stop, remember, forget, try)",
              "stop + V-ing = دست کشیدن از کار؛ stop + to V = ایستادن تا کاری انجام دهد",
              "He stopped smoking. (ترک کرد) / He stopped to check the log. (ایستاد تا بررسی کند)"
            ],
            [
              "بعد از حرف اضافه یا صفت+حرف اضافه",
              "good at, interested in, responsible for, before/after, without",
              "This tool is useful for monitoring system memory."
            ]
          ]
        },
        {
          "type": "h",
          "text": "ساختارهای گرامری پرتکرار در جای خالی‌ها"
        },
        {
          "type": "list",
          "items": [
            "**مجهول با افعال وجهی (Passive + Modal):** `must be installed`، `can be stored`، `should be updated` — فرمول: فعل وجهی + be + past participle.",
            "**شرطی نوع دوم (Second Conditional) برای وضعیت غیرواقعی در حال/آینده:** If + گذشتهٔ ساده، would + فعل ساده: «If the server had more memory, the query would run faster».",
            "**اگرچه/با وجود این‌که:** `although / though / even though + جمله (فعل‌دار)` ← `despite / in spite of + اسم یا V-ing`: «Although the machine is slow, we can still work» / «Despite having a small budget, the team built a prototype».",
            "**دلیل:** `because + جمله` ← `because of / due to + اسم`: «because it rained» / «because of the rain».",
            "**نتیجه و هدف:** `so + صفت/فعل` ← `such + اسم` ← `so that + جمله` (هدف): «so that users can log in».",
            "**حال کامل مجهول:** `has been done` / `have been updated` — برای کارهایی که از گذشته تا حالا انجام شده‌اند.",
            "**ضمایر موصولی:** `who` (انسان)، `which` (شیء)، `that` (هر دو)، `whose` (مالکیت)، `where` (مکان)؛ در جمله‌های غیرتعریف‌ساز (با کاما) از `that` استفاده نمی‌شود."
          ]
        },
        {
          "type": "h",
          "text": "هم‌نشینی‌های فعل/صفت با حرف اضافه در متن‌های IT"
        },
        {
          "type": "table",
          "head": [
            "الگو",
            "معنی",
            "مثال"
          ],
          "rows": [
            [
              "depend on",
              "بستگی داشتن به",
              "The speed depends on the bandwidth."
            ],
            [
              "contribute to",
              "کمک کردن به / سهم داشتن در",
              "Caching contributes to lower latency."
            ],
            [
              "result in",
              "منجر شدن به",
              "A missing index can result in slow queries."
            ],
            [
              "lead to",
              "به دنبال داشتن / منتهی شدن به",
              "Weak passwords lead to security breaches."
            ],
            [
              "compatible with",
              "سازگار با",
              "The old driver is not compatible with the new hardware."
            ],
            [
              "responsible for",
              "مسئولِ",
              "The kernel is responsible for memory management."
            ],
            [
              "different from",
              "متفاوت از",
              "Compiled code is different from interpreted code in many ways."
            ],
            [
              "similar to",
              "شبیه به",
              "This algorithm is similar to binary search."
            ],
            [
              "access to",
              "دسترسی به",
              "The policy restricts access to the internal storage."
            ],
            [
              "based on",
              "بر اساس",
              "The recommendation is based on user behavior."
            ],
            [
              "rely on",
              "تکیه کردن بر / اعتماد به",
              "The protocol relies on acknowledgments."
            ],
            [
              "protected from / against",
              "محافظت‌شده از",
              "Data is protected against unauthorized access."
            ]
          ]
        },
        {
          "type": "note",
          "text": "قاعدهٔ سریع برای سؤال‌های حرف اضافه: حرف اضافه را با «اسم/صفت» یاد بگیر، نه تنها؛ مثلاً «compatible with» را یک تکه حفظ کن. اگر گزینه‌ها حرف اضافه‌اند (with, to, for, of)، همان تکه را در جمله بگذار و بشنو."
        },
        {
          "type": "h",
          "text": "نمونهٔ کلوز تست با تحلیل"
        },
        {
          "type": "code",
          "text": "An index is a data structure that (1) ______ searching in a large table.\nWithout an index, the database must scan every row, which (2) ______ slow\nqueries when the table is huge. (3) ______ an index speeds up reading,\nit also slows down writing, because each change must update the index.\nFor this reason, developers should (4) ______ creating too many indexes.\nA good index is compatible (5) ______ the queries that run most often."
        },
        {
          "type": "table",
          "head": [
            "جای خالی",
            "پاسخ",
            "چرا؟"
          ],
          "rows": [
            [
              "1",
              "speeds up",
              "موضوع جمله «An index» مفرد است و حال ساده؛ «speeds up searching» = جست‌وجو را سریع‌تر می‌کند"
            ],
            [
              "2",
              "results in / leads to",
              "«که منجر به کوئری‌های کند می‌شود»؛ بعدش اسم «slow queries» آمده"
            ],
            [
              "3",
              "Although",
              "جملهٔ بعد «it also slows down…» تضاد است؛ بعد از Although جملهٔ کامل می‌آید"
            ],
            [
              "4",
              "avoid",
              "بعد از avoid مصدر با ing می‌آید: avoid creating (فعل + V-ing)"
            ],
            [
              "5",
              "with",
              "هم‌نشینی compatible with"
            ]
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "بعد از فعل‌های enjoy/avoid/suggest/consider/finish + V-ing؛ بعد از want/decide/hope/plan/agree + to + فعل؛ بعد از allow/require/ask + مفعول + to + فعل. مجهول با وجهی: modal + be + past participle. شرطی نوع دوم: If + گذشته، would + فعل ساده. Although + جمله در برابر Despite + اسم/V-ing. هم‌نشینی‌ها: compatible with، depend on، responsible for، result in، access to، based on."
        },
        {
          "type": "note",
          "text": "در کلوز تست، گاهی چند گزینه از نظر گرامر درست‌اند و فقط معنی/هم‌نشینی تعیین‌کننده است؛ گاهی هم معنی یکی است ولی گرامر فقط یکی را می‌پذیرد. همیشه هر دو فیلتر را روی گزینه‌ها اعمال کن."
        }
      ],
      "terms": [
        {
          "fa": "کلوز تست",
          "en": "Cloze Test",
          "meaning": "متنی با چند جای خالی که باید با گزینهٔ درست از نظر گرامر و معنی پر شود."
        },
        {
          "fa": "اسم‌مصدر",
          "en": "Gerund",
          "meaning": "شکل ing-دار فعل که نقش اسم می‌گیرد؛ بعد از فعل‌هایی مثل enjoy و avoid."
        },
        {
          "fa": "مصدر",
          "en": "Infinitive",
          "meaning": "شکل to + فعل؛ بعد از فعل‌هایی مثل want، decide و hope."
        },
        {
          "fa": "شرطی نوع دوم",
          "en": "Second Conditional",
          "meaning": "ساختار If + گذشتهٔ ساده، would + فعل ساده برای وضعیت غیرواقعی در حال/آینده."
        },
        {
          "fa": "مجهول با وجهی",
          "en": "Passive with Modal",
          "meaning": "ساختار modal + be + past participle مثل must be installed."
        },
        {
          "fa": "حرف ربط",
          "en": "Conjunction",
          "meaning": "کلمه‌ای مثل although و because که جمله‌ها را وصل می‌کند."
        },
        {
          "fa": "هم‌نشینی",
          "en": "Collocation",
          "meaning": "ترکیب طبیعی واژه‌ها که با هم به کار می‌روند؛ مثل compatible with."
        }
      ],
      "goldenPoints": [
        "کلوز تست: یک بار خواندن کل متن، تشخیص نوع جای خالی (گرامر/واژه/حرف اضافه)، حذف گزینه‌ها، جای‌گذاری و بازخوانی.",
        "Gerund بعد از enjoy, avoid, consider, suggest, finish, mind؛ Infinitive بعد از want, decide, hope, plan, agree, refuse.",
        "بعد از allow/require/ask/force: مفعول + to + فعل (allow you to restart).",
        "مجهول با وجهی: must/can/should + be + past participle.",
        "شرطی نوع دوم: If + گذشتهٔ ساده، would + فعل ساده.",
        "Although/though + جمله؛ despite/in spite of + اسم یا V-ing. Because + جمله؛ because of/due to + اسم.",
        "هم‌نشینی‌ها: compatible with، depend on، responsible for، contribute to، result in، lead to، access to، based on، similar to، different from."
      ],
      "flashcards": [
        {
          "front": "بعد از کدام فعل‌ها V-ing و بعد از کدام‌ها to + فعل می‌آید؟",
          "back": "پس از enjoy, avoid, consider, suggest, recommend, finish, mind, keep: V-ing. پس از want, decide, hope, plan, promise, agree, refuse, need, learn: to + فعل."
        },
        {
          "front": "ساختار مجهول با افعال وجهی چیست؟",
          "back": "modal (must/can/should…) + be + past participle: مثل «The update must be installed on every server.»"
        },
        {
          "front": "ساختار شرطی نوع دوم را با یک مثال بگو.",
          "back": "If + گذشتهٔ ساده، would + فعل ساده: «If the server had more memory, the query would run faster» (وضعیت غیرواقعی در حال/آینده)."
        },
        {
          "front": "تفاوت Although و Despite در ساختار جمله چیست؟",
          "back": "Although/though/even though + جملهٔ کامل (فعل‌دار): Although it rained…؛ Despite/in spite of + اسم یا V-ing: Despite the rain… / Despite having a small budget…"
        },
        {
          "front": "چهار هم‌نشینی مهم با حرف اضافه در متن‌های IT را با مثال بگو.",
          "back": "compatible with، depend on، responsible for، result in؛ مثلاً «The old driver is not compatible with the new hardware.»"
        },
        {
          "front": "استراتژی حل کلوز تست چیست؟",
          "back": "۱) کل متن را سریع بخوان. ۲) نوع جای خالی را تشخیص بده (گرامر/واژه/حرف اضافه). ۳) گزینه‌های ناسازگار با گرامر را حذف کن. ۴) کلمهٔ قبل و بعد و هم‌نشینی‌ها را چک کن. ۵) هر گزینه را در جملهٔ کامل جای‌گذاری و بازخوانی کن."
        }
      ],
      "quiz": [
        {
          "q": "The update must ______ on every server before Monday.",
          "options": [
            "install",
            "be installed",
            "installing",
            "to install"
          ],
          "answer": 1,
          "explanation": "بعد از فعل وجهی must فعل ساده می‌آید، ولی چون جمله مجهول است (به‌روزرسانی باید نصب «شود»)، ساختار modal + be + past participle به کار می‌رود: must be installed."
        },
        {
          "q": "Despite ______ a small budget, the team built a working prototype.",
          "options": [
            "they have",
            "have",
            "having",
            "to have"
          ],
          "answer": 2,
          "explanation": "بعد از Despite (در برابر Although) اسم یا اسم‌مصدر (V-ing) می‌آید، نه جملهٔ کامل: Despite having a small budget. اگر Although بود، جملهٔ کامل می‌آمد: Although they had a small budget."
        },
        {
          "q": "If the server had more memory, the query ______ faster.",
          "options": [
            "will run",
            "runs",
            "has run",
            "would run"
          ],
          "answer": 3,
          "explanation": "این یک شرطی نوع دوم است (وضعیت غیرواقعی در حال): If + گذشتهٔ ساده، would + فعل ساده ← would run. will run برای شرطی نوع اول است (If the server has…)."
        },
        {
          "q": "The manager decided ______ the new software next week.",
          "options": [
            "to install",
            "installing",
            "install",
            "that install"
          ],
          "answer": 0,
          "explanation": "بعد از فعل decide مصدر to + فعل می‌آید: decided to install. فعل‌های مشابه: want, hope, plan, agree, promise. برای فعل‌هایی مثل enjoy و avoid از V-ing استفاده می‌شود."
        },
        {
          "q": "The old protocol is not compatible ______ the new hardware.",
          "options": [
            "to",
            "with",
            "for",
            "of"
          ],
          "answer": 1,
          "explanation": "هم‌نشینی درست compatible with است: «سازگار با». حرف‌های اضافهٔ دیگر با این صفت استفاده نمی‌شوند؛ همین‌طور responsible for، depend on و access to را حفظ کن."
        }
      ],
      "tags": [
        "کلوز تست",
        "جمله‌واره",
        "مصدر",
        "حروف اضافه"
      ]
    },
    {
      "id": "prog-4",
      "subjectId": "prog",
      "week": 7,
      "order": 4,
      "title": "توابع، بازگشت (Recursion) و پشتهٔ فراخوانی",
      "subtitle": "تابع، پارامتر با مقدار و ارجاع، متغیر محلی و سراسری، بازگشت با شرط پایه و ردیابی پشتهٔ فراخوانی.",
      "minutes": 17,
      "tags": [
        "تابع",
        "بازگشت",
        "پشته فراخوانی",
        "Recursion"
      ],
      "objectives": [
        "تابع را تعریف کنی و فرق فراخوانی با مقدار و با ارجاع (&) را بگویی",
        "تفاوت متغیر محلی، سراسری و static را تشخیص بدهی",
        "تابع بازگشتی با شرط پایه بنویسی و خروجی‌اش را ردیابی کنی",
        "بدانی هر فراخوانی یک قاب روی پشتهٔ فراخوانی می‌سازد"
      ],
      "sections": [
        {
          "type": "p",
          "text": "**تابع** قطعه‌کدی با نام است که یک کار مشخص را انجام می‌دهد و می‌توان هر چند بار از آن استفاده کرد. مزیت‌ها: کد تمیزتر، تکرار کمتر، تست راحت‌تر. ساختار تابع: نوع بازگشتی + نام + پارامترها + بدنه. اگر تابع چیزی برنگرداند نوعش `void` است و با `return` زودهنگام می‌توان از آن خارج شد."
        },
        {
          "type": "code",
          "text": "int add(int a, int b) {\n    return a + b;\n}\nvoid greet(void) {\n    printf(\"Hello!\\n\");\n}\n/* فراخوانی: int s = add(3, 4); */"
        },
        {
          "type": "h",
          "text": "پارامتر با مقدار و با ارجاع"
        },
        {
          "type": "p",
          "text": "در C به‌طور پیش‌فرض پارامترها **با مقدار (Pass by Value)** کپی می‌شوند؛ یعنی تغییر پارامتر داخل تابع روی متغیر اصلی در بیرون اثری ندارد. اگر بخواهیم تابع اصل متغیر را عوض کند، باید **آدرس** آن را بفرستیم (اشاره‌گر) و در تابع با `*` به آن دسترسی داشته باشیم (**Pass by Reference** با نشانگر). این تفاوت خیلی مهم است: `swap(a, b)` با مقدار کار نمی‌کند ولی `swap(&a, &b)` اصل متغیرها را جابه‌جا می‌کند."
        },
        {
          "type": "code",
          "text": "void wrongSwap(int x, int y) { int t=x; x=y; y=t; }\nvoid rightSwap(int *x, int *y) { int t=*x; *x=*y; *y=t; }\n/* فراخوانی درست: rightSwap(&a, &b); */"
        },
        {
          "type": "h",
          "text": "حوزهٔ دید و متغیرها"
        },
        {
          "type": "list",
          "items": [
            "**متغیر محلی:** داخل تابع/بلوک تعریف می‌شود و فقط همان‌جا دیده می‌شود؛ عمرش با پایان تابع تمام می‌شود.",
            "**متغیر سراسری:** بیرون از همهٔ تابع‌ها؛ همه‌جا دیده می‌شود و تا پایان برنامه زنده است (کمتر استفاده کن، برنامه را پیچیده می‌کند).",
            "**static محلی:** داخل تابع ولی مقدارش بین فراخوانی‌ها حفظ می‌شود (فقط یک بار مقداردهی اولیه می‌شود).",
            "**پارامترها:** مثل متغیر محلی تابع‌اند."
          ]
        },
        {
          "type": "h",
          "text": "بازگشت (Recursion)"
        },
        {
          "type": "p",
          "text": "**تابع بازگشتی** تابعی است که خودش را صدا می‌زند. هر تابع بازگشتی درست دو جزء دارد: **شرط پایه (Base Case)** که بدون بازگشت جواب می‌دهد و جلوی بی‌پایانی را می‌گیرد، و **گام بازگشتی (Recursive Step)** که مسئله را کوچک‌تر می‌کند و دوباره تابع را صدا می‌زند. مثال‌های کلاسیک: فاکتوریل (`n! = n × (n−1)!` با پایه `0! = 1`)، فیبوناچی، بزرگ‌ترین مقسوم‌علیه مشترک (الگوریتم اقلیدس: `gcd(a,b) = gcd(b, a%b)` با پایه `b==0`)، توان سریع و برج هانوی."
        },
        {
          "type": "code",
          "text": "int fact(int n) {\n    if (n <= 1) return 1;      /* شرط پایه */\n    return n * fact(n - 1);     /* گام بازگشتی */\n}\n\nint gcd(int a, int b) {\n    if (b == 0) return a;\n    return gcd(b, a % b);\n}"
        },
        {
          "type": "p",
          "text": "**پشتهٔ فراخوانی (Call Stack):** با هر فراخوانی تابع، یک «قاب (Frame)» روی پشته ساخته می‌شود که پارامترها، متغیرهای محلی و آدرس برگشت را نگه می‌دارد. وقتی تابع تمام شد، قابش برداشته می‌شود و اجرا به آدرس برگشت برمی‌گردد. در بازگشت، قاب‌ها روی هم انباشته می‌شوند: `fact(4)` → قاب‌های fact(4)، fact(3)، fact(2)، fact(1) و بعد از پایه به ترتیب برمی‌گردند: ۱ → ۲ → ۶ → ۲۴. اگر شرط پایه نباشد یا هیچ‌وقت به آن نرسیم، پشته پر می‌شود و برنامه با **Stack Overflow** متوقف می‌شود."
        },
        {
          "type": "steps",
          "items": [
            "برای ردیابی `sum(n) = n + sum(n-1)` با پایه `sum(0)=0`: برای n=3 فراخوانی‌ها sum(3)→sum(2)→sum(1)→sum(0).",
            "در برگشت: sum(1)=1+0=1؛ sum(2)=2+1=3؛ sum(3)=3+3=6.",
            "عمق پشته برابر تعداد فراخوانی‌های هم‌زمان است (اینجا ۴ قاب).",
            "نکته: `printf` بعد از فراخوانی بازگشتی، ترتیب معکوس (از آخر به اول) چاپ می‌شود؛ قبل از فراخوانی، به ترتیب معمولی."
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "سؤال‌های بازگشت معمولاً «خروجی چیست؟» یا «چند بار تابع صدا زده می‌شود؟» هستند. برای فیبوناچی سادهٔ بازگشتی `fib(n)=fib(n-1)+fib(n-2)`، تعداد فراخوانی‌ها به‌صورت نمایی (حدود ۲^n) رشد می‌کند چون زیرمسئله‌ها دوباره حساب می‌شوند؛ اینجا بازگشت خوب نیست و باید با حافظه/برنامه‌نویسی پویا بهترش کرد. فراخوانی با مقدار در C پیش‌فرض است؛ برای تغییر متغیر اصل با اشاره‌گر آدرس بفرست. توابع بازگشتی همیشه با پشتهٔ فراخوانی کار می‌کنند و حافظهٔ پشته محدود است."
        },
        {
          "type": "note",
          "text": "در C اگر تابعی قبل از استفاده تعریف نشده باشد، باید **پروتوتایپ** آن را قبل از main بنویسی؛ مثلاً `int fact(int n);`. این کار به کامپایلر می‌گوید تابع چه تعداد پارامتر و از چه نوعی می‌گیرد."
        }
      ],
      "terms": [
        {
          "fa": "تابع",
          "en": "Function",
          "meaning": "قطعه‌کد نام‌دار با پارامتر و مقدار بازگشتی که یک کار مشخص انجام می‌دهد."
        },
        {
          "fa": "فراخوانی با مقدار",
          "en": "Pass by Value",
          "meaning": "پارامتر کپی می‌شود؛ تغییرش روی متغیر اصلی اثر ندارد (پیش‌فرض C)."
        },
        {
          "fa": "فراخوانی با ارجاع",
          "en": "Pass by Reference",
          "meaning": "آدرس متغیر به تابع فرستاده می‌شود و تابع می‌تواند اصل آن را تغییر دهد (با اشاره‌گر)."
        },
        {
          "fa": "بازگشت",
          "en": "Recursion",
          "meaning": "تابعی که خودش را با ورودی کوچک‌تر صدا می‌زند تا به شرط پایه برسد."
        },
        {
          "fa": "پشتهٔ فراخوانی",
          "en": "Call Stack",
          "meaning": "ساختاری برای نگه‌داشتن قاب‌های فراخوانی توابع؛ در بازگشت عمیق پر می‌شود."
        }
      ],
      "goldenPoints": [
        "تابع: نوع بازگشتی، نام، پارامترها، بدنه؛ void چیزی برنمی‌گرداند.",
        "C پیش‌فرض Pass by Value است؛ برای تغییر متغیر اصلی از & (اشاره‌گر) استفاده کن.",
        "متغیر محلی پایان تابع می‌میرد؛ static محلی مقدارش را حفظ می‌کند.",
        "بازگشت = شرط پایه + گام بازگشتی؛ بدون پایه → Stack Overflow.",
        "هر فراخوانی یک قاب روی پشته می‌سازد؛ فیبوناچی سادهٔ بازگشتی نمایی است."
      ],
      "flashcards": [
        {
          "front": "دو جزء لازم هر تابع بازگشتی چیست؟",
          "back": "شرط پایه (که بازگشت را متوقف می‌کند) و گام بازگشتی (که مسئله را کوچک‌تر می‌کند)."
        },
        {
          "front": "چرا swap با پارامتر معمولی کار نمی‌کند؟",
          "back": "چون C پارامتر را با مقدار (کپی) می‌فرستد؛ باید آدرس متغیرها را با & فرستاد و در تابع با * عوض کرد."
        },
        {
          "front": "متغیر static محلی چه ویژگی‌ای دارد؟",
          "back": "فقط داخل همان تابع دیده می‌شود ولی مقدارش بین فراخوانی‌های متوالی حفظ می‌شود و فقط یک بار مقداردهی اولیه می‌شود."
        },
        {
          "front": "خروجی fact(4) با تعریف `fact(n)=n*fact(n-1)` و پایه `fact(1)=1` چیست؟",
          "back": "۲۴ (۴×۳×۲×۱)."
        },
        {
          "front": "پشتهٔ فراخوانی چیست و چه زمانی سرریز می‌کند؟",
          "back": "محلی برای قاب‌های فراخوانی توابع؛ وقتی بازگشت شرط پایه نداشته باشد یا بیش از ظرفیت پشته عمیق شود، Stack Overflow رخ می‌دهد."
        },
        {
          "front": "چرا فیبوناچی بازگشتی ساده کند است؟",
          "back": "چون زیرمسئله‌ها چند بار دوباره محاسبه می‌شوند و تعداد فراخوانی‌ها به‌صورت نمایی (حدود ۲^n) رشد می‌کند."
        }
      ],
      "quiz": [
        {
          "q": "در زبان C پارامترهای تابع به‌طور پیش‌فرض چگونه منتقل می‌شوند؟",
          "options": [
            "با ارجاع",
            "با مقدار (کپی)",
            "با اشاره‌گر همیشه",
            "بسته به نوع تابع"
          ],
          "answer": 1,
          "explanation": "C پیش‌فرض Pass by Value است؛ پارامتر کپی می‌شود. برای ارجاع باید اشاره‌گر بفرستی."
        },
        {
          "q": "خروجی `fact(5)` با تابع بازگشتی فاکتوریل چند است؟",
          "options": [
            "۲۴",
            "۱۲۰",
            "۶۰",
            "۱۵"
          ],
          "answer": 1,
          "explanation": "۵! = ۵×۴×۳×۲×۱ = ۱۲۰."
        },
        {
          "q": "تابع زیر چه چیزی چاپ می‌کند؟ `void f(int n){ if(n==0) return; printf(\"%d\", n); f(n-1); }` با `f(3)`",
          "options": [
            "۱۲۳",
            "۳۲۱",
            "۳۳۳",
            "۱۲۳۴"
          ],
          "answer": 1,
          "explanation": "چون printf قبل از فراخوانی بازگشتی است، ابتدا ۳ بعد ۲ بعد ۱ چاپ می‌شود: ۳۲۱."
        },
        {
          "q": "اگر تابعی بنویسیم که با `n = n - 1` خودش را صدا بزند و هیچ شرط توقفی نداشته باشد چه اتفاقی می‌افتد؟",
          "options": [
            "برنامه ۰ برمی‌گرداند",
            "Stack Overflow رخ می‌دهد",
            "کامپایلر آن را خودکار اصلاح می‌کند",
            "حلقه بی‌پایان بدون خطا اجرا می‌شود"
          ],
          "answer": 1,
          "explanation": "هر فراخوانی یک قاب روی پشته می‌گذارد و بدون شرط پایه، پشته پر می‌شود → Stack Overflow."
        },
        {
          "q": "کدام جمله دربارهٔ متغیر سراسری درست است؟",
          "options": [
            "فقط داخل یک تابع دیده می‌شود",
            "در همهٔ توابع دیده می‌شود و تا پایان برنامه زنده است",
            "با پایان تابع از بین می‌رود",
            "باید حتماً static باشد"
          ],
          "answer": 1,
          "explanation": "متغیر سراسری بیرون توابع تعریف می‌شود، همه‌جا قابل دسترسی است و عمرش برابر عمر برنامه است."
        }
      ]
    },
    {
      "id": "logic-4",
      "subjectId": "logic",
      "week": 7,
      "order": 4,
      "title": "مدارهای ترکیبی: مالتی‌پلکسر، دیکدر، انکدر و مقایسه‌گر",
      "subtitle": "قطعه‌های پرکاربرد کنکور: MUX و DEMUX، دیکدر، انکدر اولویت‌دار، مقایسه‌گر و پیاده‌سازی تابع با مالتی‌پلکسر.",
      "minutes": 17,
      "tags": [
        "مالتی‌پلکسر",
        "دیکدر",
        "مدار ترکیبی",
        "مقایسه‌گر"
      ],
      "objectives": [
        "فرق مدار ترکیبی و ترتیبی را بگویی",
        "کار و تعداد خطوط انتخاب مالتی‌پلکسر و دیمالتی‌پلکسر را توضیح بدهی",
        "با دیکدر و انکدر آشنا شوی و تفاوت انکدر ساده و اولویت‌دار را بدانی",
        "یک تابع منطقی را با مالتی‌پلکسر پیاده کنی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "**مدار ترکیبی (Combinational)** مداری است که خروجی‌اش فقط به ورودی‌های **همین لحظه** بستگی دارد و حافظه ندارد. جمع‌کننده، مالتی‌پلکسر، دیکدر و مقایسه‌گر همه ترکیبی‌اند. در مقابل، مدار **ترتیبی** خروجی‌اش به حالت قبلی هم وابسته است و با فلیپ‌فلاپ حافظه دارد (درس ۶)."
        },
        {
          "type": "analogy",
          "title": "مالتی‌پلکسر مثل سوییچ چندکاناله",
          "text": "تصور کن چهار دوربین مداربسته داری و یک مانیتور. مالتی‌پلکسر مثل یک سوییچ است: با دو دکمه (خط انتخاب) تعیین می‌کنی تصویر کدام دوربین روی مانیتور برود. دیمالتی‌پلکسر برعکس است: یک ورودی را به یکی از چند خروجی می‌فرستد."
        },
        {
          "type": "h",
          "text": "مالتی‌پلکسر (MUX) و دیمالتی‌پلکسر (DEMUX)"
        },
        {
          "type": "p",
          "text": "**مالتی‌پلکسر ۲^n به ۱:** n خط انتخاب دارد، ۲^n خط ورودی داده و ۱ خروجی. عدد دودویی روی خطوط انتخاب می‌گوید کدام ورودی به خروجی وصل شود. برای n=۲، چهار ورودی داریم و دو خط انتخاب S1 S0: مقدار 00 ورودی 0، مقدار 01 ورودی 1، مقدار 10 ورودی 2 و مقدار 11 ورودی 3 را به خروجی می‌دهد. **دیمالتی‌پلکسر ۱ به ۲^n** برعکس عمل می‌کند و n خط انتخاب دارد که تعیین می‌کند ورودی داده به کدام خروجی برود."
        },
        {
          "type": "table",
          "head": [
            "قطعه",
            "ورودی‌ها",
            "خروجی",
            "کار"
          ],
          "rows": [
            [
              "MUX 2^n به 1",
              "۲^n داده + n انتخاب",
              "۱",
              "انتخاب یک ورودی از میان چند ورودی"
            ],
            [
              "DEMUX 1 به 2^n",
              "۱ داده + n انتخاب",
              "۲^n",
              "فرستادن یک ورودی به یکی از خروجی‌ها"
            ],
            [
              "دیکدر n به 2^n",
              "n ورودی + فعال‌ساز (Enable)",
              "۲^n",
              "روشن کردن خروجیِ متناظر با کد ورودی (فقط یکی ۱ می‌شود)"
            ],
            [
              "انکدر 2^n به n",
              "۲^n ورودی",
              "n",
              "گرفتن کدِ خطی که فعال است (مثلاً ۸ به ۳)"
            ],
            [
              "انکدر اولویت‌دار",
              "۲^n ورودی",
              "n + خط معتبر (Valid)",
              "اگر چند ورودی هم‌زمان فعال بودند، کد بالاترین اولویت را بدهد"
            ],
            [
              "مقایسه‌گر",
              "دو عدد n بیتی",
              "۳ خط (A>B، A=B، A<B)",
              "مقایسهٔ دو عدد دودویی (از بیت پرارزش شروع می‌کند)"
            ]
          ]
        },
        {
          "type": "h",
          "text": "دیکدر و انکدر"
        },
        {
          "type": "p",
          "text": "دیکدر ۲ به ۴ مثلاً با ورودی 00 خروجی Y0، با 01 خروجی Y1، با 10 خروجی Y2 و با 11 خروجی Y3 را ۱ می‌کند. اگر به دیکدر یک **Enable** اضافه کنیم و آن را صفر کنیم، همهٔ خروجی‌ها صفر می‌شوند؛ با همین خط Enable می‌توان از دیکدر به‌عنوان دیمالتی‌پلکسر استفاده کرد. انکدر همان کار دیکدر را برعکس انجام می‌دهد، ولی انکدر ساده اگر دو ورودی هم‌زمان ۱ باشند خروجی بی‌معنی می‌دهد؛ انکدر اولویت‌دار این مشکل را با خط Valid و اولویت‌بندی حل می‌کند."
        },
        {
          "type": "steps",
          "items": [
            "برای پیاده‌سازی تابع n متغیره با مالتی‌پلکسر ۲^n به ۱: متغیرها را به خطوط انتخاب بده و به هر ورودی داده، مقدار تابع در آن حالت (۰ یا ۱) را وصل کن.",
            "راه سریع‌تر: با MUX 2^(n−1) به ۱ هم می‌شود؛ یکی از متغیرها را به ورودی‌های داده بده (خودش یا نقیضش) و بقیه را انتخاب کن.",
            "برای تابع ۳ متغیره با MUX ۴ به ۱: دو متغیر A و B به انتخاب می‌روند، برای هر ترکیب AB مقدار C، C′، 0 یا 1 روی ورودی داده گذاشته می‌شود.",
            "مثال: F(A,B,C) = Σm(0,1,4,5) با MUX ۴ به ۱ (A,B انتخاب): در AB=00 هم C=0 و هم C=1 در تابع‌اند → ورودی I0 = 1؛ AB=01 هر دو نیستند → I1 = 0؛ AB=10 هر دو هستند → I2 = 1؛ AB=11 هیچ‌کدام نیستند → I3 = 0. پس MUX با I0=1, I1=0, I2=1, I3=0 تابع را می‌سازد."
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "تعداد خطوط انتخاب همیشه لگاریتم پایهٔ ۲ تعداد ورودی‌های داده است: MUX ۸ به ۱ سه خط انتخاب دارد و MUX ۱۶ به ۱ چهار خط. دیکدر n به 2^n با صفر بودن Enable همه خروجی‌ها را صفر می‌کند و با Enable=1 فقط یک خروجی ۱ دارد؛ حاصل‌ضرب مین‌ترم‌هاست. انکدر ۴ به ۲ در بدترین حالت (ورودی 0، یعنی هیچ خطی فعال نیست) خروجی 00 می‌دهد که با حالت Input=1 هم اشتباه می‌شود؛ خط Valid برای همین است."
        },
        {
          "type": "note",
          "text": "مقایسه‌گرهای بزرگتر را با کنار هم گذاشتن مقایسه‌گرهای ۱ بیتی می‌سازند و از بیت پرارزش (MSB) شروع می‌کنند؛ اولین بیتی که فرق داشت نتیجه را مشخص می‌کند."
        }
      ],
      "terms": [
        {
          "fa": "مدار ترکیبی",
          "en": "Combinational Circuit",
          "meaning": "مدار بدون حافظه که خروجی‌اش فقط به ورودی‌های فعلی بستگی دارد."
        },
        {
          "fa": "مالتی‌پلکسر",
          "en": "Multiplexer (MUX)",
          "meaning": "انتخاب‌کننده؛ از میان ۲^n ورودی یکی را با n خط انتخاب به خروجی می‌فرستد."
        },
        {
          "fa": "دیکدر",
          "en": "Decoder",
          "meaning": "رمزگشایی n بیت به ۲^n خط؛ فقط خروجی متناظر با کد ورودی فعال می‌شود."
        },
        {
          "fa": "انکدر اولویت‌دار",
          "en": "Priority Encoder",
          "meaning": "انکدری که اگر چند ورودی هم‌زمان فعال باشند، کد ورودی با بالاترین اولویت را خروجی می‌دهد."
        },
        {
          "fa": "مقایسه‌گر",
          "en": "Comparator",
          "meaning": "مدار مقایسهٔ دو عدد دودویی و تعیین بزرگ‌تر، مساوی یا کوچک‌تر بودن."
        }
      ],
      "goldenPoints": [
        "MUX با n خط انتخاب، ۲^n ورودی داده و ۱ خروجی دارد؛ DEMUX برعکس.",
        "دیکدر n به 2^n با Enable=1 فقط یک خروجی را ۱ می‌کند (خروجی i = مین‌ترم i).",
        "دیکدر با خط Enable می‌تواند نقش DEMUX را بازی کند.",
        "انکدر اولویت‌دار مشکل چند ورودی فعال هم‌زمان را با خط Valid حل می‌کند.",
        "مقایسهٔ دو عدد از MSB شروع می‌شود؛ اولین تفاوت تعیین‌کننده است."
      ],
      "flashcards": [
        {
          "front": "MUX 16 به 1 چند خط انتخاب دارد؟",
          "back": "۴ خط (چون 2^4 = 16)."
        },
        {
          "front": "تفاوت دیکدر و دیمالتی‌پلکسر چیست؟",
          "back": "دیکدر کد n بیتی را به ۲^n خط فعال تبدیل می‌کند؛ DEMUX یک ورودی داده را با n انتخاب به یکی از ۲^n خروجی می‌فرستد. دیکدر با Enable می‌تواند نقش DEMUX بگیرد."
        },
        {
          "front": "انکدر اولویت‌دار چه مشکل انکدر ساده را حل می‌کند؟",
          "back": "وقتی چند ورودی هم‌زمان فعال‌اند، انکدر ساده خروجی بی‌معنی می‌دهد؛ اولویت‌دار کد ورودی با بالاترین اولویت را می‌دهد و خط Valid هم فعال بودن ورودی را نشان می‌دهد."
        },
        {
          "front": "برای پیاده‌سازی تابع ۳ متغیره با MUX 4 به 1 چه می‌کنی؟",
          "back": "دو متغیر را به خطوط انتخاب می‌دهیم و ورودی‌های داده را با توجه به تابع، ۰، ۱، متغیر سوم یا نقیض آن قرار می‌دهیم."
        },
        {
          "front": "خروجی دیکدر 2 به 4 با ورودی 10 کدام است؟",
          "back": "Y2 = 1 و بقیه خروجی‌ها 0 (به شرط فعال بودن Enable)."
        },
        {
          "front": "مدار ترکیبی چه فرقی با ترتیبی دارد؟",
          "back": "ترکیبی حافظه ندارد و خروجی فقط به ورودی فعلی وابسته است؛ ترتیبی با فلیپ‌فلاپ حالت قبلی را نگه می‌دارد."
        }
      ],
      "quiz": [
        {
          "q": "یک مالتی‌پلکسر 8 به 1 چند خط انتخاب دارد؟",
          "options": [
            "۲",
            "۳",
            "۴",
            "۸"
          ],
          "answer": 1,
          "explanation": "n خط انتخاب ۲^n ورودی را کنترل می‌کند؛ ۲^۳ = ۸ پس ۳ خط انتخاب لازم است."
        },
        {
          "q": "کدام مدار دقیقاً یک خروجی را به ازای هر کد ورودی فعال (۱) می‌کند؟",
          "options": [
            "مالتی‌پلکسر",
            "دیکدر",
            "انکدر",
            "نیم‌جمع‌کننده"
          ],
          "answer": 1,
          "explanation": "دیکدر n به 2^n است؛ با فعال بودن Enable فقط خروجی متناظر با کد ورودی ۱ می‌شود."
        },
        {
          "q": "برای پیاده‌سازی یک تابع ۴ متغیره با MUX 8 به 1، چند متغیر به خطوط انتخاب می‌روند؟",
          "options": [
            "۱",
            "۲",
            "۳",
            "۴"
          ],
          "answer": 2,
          "explanation": "MUX 8 به 1 سه خط انتخاب دارد؛ سه متغیر انتخاب می‌شوند و متغیر چهارم به ورودی‌های داده می‌رود."
        },
        {
          "q": "خط Enable در دیکدر چه کاری می‌کند؟",
          "options": [
            "عدد ورودی را دو برابر می‌کند",
            "با صفر شدنش همهٔ خروجی‌ها صفر می‌شوند",
            "خروجی را معکوس می‌کند",
            "تعداد خروجی‌ها را زیاد می‌کند"
          ],
          "answer": 1,
          "explanation": "Enable فعال بودن دیکدر را کنترل می‌کند؛ اگر 0 باشد هیچ خروجی فعال نمی‌شود و همه ۰ می‌مانند."
        },
        {
          "q": "کدام مدار برای مقایسهٔ دو عدد ۴ بیتی از بیت پرارزش شروع می‌کند؟",
          "options": [
            "انکدر",
            "دیکدر",
            "مقایسه‌گر",
            "شیفت رجیستر"
          ],
          "answer": 2,
          "explanation": "مقایسه‌گر ابتدا MSB را بررسی می‌کند؛ اگر برابر بود سراغ بیت بعدی می‌رود و اولین تفاوت نتیجه را تعیین می‌کند."
        }
      ]
    },
    {
      "id": "arch-4",
      "subjectId": "arch",
      "week": 7,
      "order": 4,
      "title": "پایپ‌لاین (خط لوله): سرعت، مخاطرات و راه‌حل‌ها",
      "subtitle": "پنج مرحلهٔ IF/ID/EX/MEM/WB، سرعت ایده‌آل، مخاطرات ساختاری، داده‌ای و کنترلی، forwarding و پیش‌بینی پرش.",
      "minutes": 18,
      "tags": [
        "پایپ‌لاین",
        "مخاطره داده‌ای",
        "Forwarding",
        "Stall"
      ],
      "objectives": [
        "ایدهٔ پایپ‌لاین و پنج مرحلهٔ کلاسیک را توضیح بدهی",
        "تعداد سیکل اجرای n دستور در پایپ‌لاین k مرحله‌ای را حساب کنی",
        "سه نوع مخاطره (Hazard) را تشخیص بدهی و راه‌حلشان را بگویی",
        "بگویی forwarding و پیش‌بینی پرش چطور سرعت را بالا می‌برند"
      ],
      "sections": [
        {
          "type": "p",
          "text": "اگر بخواهیم هر دستور کاملاً تمام شود و بعد دستور بعدی شروع شود، بخش‌های مختلف پردازنده یکی‌یکی کار می‌کنند و بقیه بیکار می‌مانند. **پایپ‌لاین** مثل خط تولید کارخانه است: هم‌زمان که دستور اول در مرحلهٔ اجراست، دستور دوم رمزگشایی و دستور سوم واکشی می‌شود. این کار بدون اینکه ساعت را تندتر کنیم، **گذردهی (Throughput)** را چند برابر می‌کند."
        },
        {
          "type": "analogy",
          "title": "خط تولید لباس",
          "text": "در خط تولید، نفر اول پارچه را می‌برد، نفر دوم می‌دوزد، نفر سوم اتو می‌کشد و نفر چهارم بسته‌بندی می‌کند. لباس اول وقتی از خط بیرون می‌آید که چهار نفر کار کرده‌اند، ولی بعد از آن هر ساعت یک لباس تازه بیرون می‌آید؛ چون همه هم‌زمان روی لباس‌های مختلف کار می‌کنند. اگر یک نفر مریض شود (خرابی) یا لباس بعدی به دکمه‌ای از لباس قبل نیاز داشته باشد (مخاطرهٔ داده‌ای)، خط کمی می‌ایستد."
        },
        {
          "type": "h",
          "text": "پنج مرحلهٔ کلاسیک"
        },
        {
          "type": "table",
          "head": [
            "مرحله",
            "نام",
            "کار"
          ],
          "rows": [
            [
              "IF",
              "Instruction Fetch",
              "واکشی دستور از حافظه و افزایش PC"
            ],
            [
              "ID",
              "Instruction Decode",
              "رمزگشایی، خواندن ثبات‌ها و آماده‌سازی عملوندها"
            ],
            [
              "EX",
              "Execute",
              "عملیات ALU یا محاسبهٔ آدرس مؤثر"
            ],
            [
              "MEM",
              "Memory Access",
              "خواندن/نوشتن حافظهٔ داده (در صورت نیاز)"
            ],
            [
              "WB",
              "Write Back",
              "نوشتن نتیجه در ثبات مقصد"
            ]
          ]
        },
        {
          "type": "p",
          "text": "اگر هر پنج مرحله یک سیکل طول بکشد، یک دستور تنها ۵ سیکل می‌برد، ولی با پرشدن خط، **در حالت ایده‌آل هر سیکل یک دستور تمام می‌شود**. برای n دستور در پایپ‌لاین k مرحله‌ای (بدون توقف): تعداد سیکل‌ها = `k + (n − 1)` و سرعت ایده‌آل حداکثر k برابر حالت غیرپایپ‌لاین است. مثلاً برای ۱۰۰ دستور در پایپ‌لاین ۵ مرحله‌ای: ۵ + ۹۹ = ۱۰۴ سیکل (در برابر ۵۰۰ سیکل غیرپایپ‌لاین)."
        },
        {
          "type": "h",
          "text": "مخاطرات پایپ‌لاین (Hazards)"
        },
        {
          "type": "list",
          "items": [
            "**مخاطرهٔ ساختاری (Structural):** دو دستور هم‌زمان سر یک منبع (مثلاً یک حافظه یا یک واحد) دعوا دارند، مثل اینکه هم واکشی دستور و هم خواندن داده بخواهد از یک حافظه استفاده کند.",
            "**مخاطرهٔ داده‌ای (Data):** دستور بعدی به نتیجهٔ دستور قبلی نیاز دارد که هنوز نوشته نشده. مهم‌ترین نوع **RAW** است (خواندن بعد از نوشتن): `ADD R1, R2, R3` و بعد `SUB R4, R1, R5`. انواع دیگر WAR و WAW هستند که در پایپ‌لاین‌های درست‌ترتیب کمتر پیش می‌آیند.",
            "**مخاطرهٔ کنترلی (Control):** دستور پرش (branch) تصمیمش تا چند مرحله بعد معلوم نیست و معلوم نیست دستور بعدی کدام است؛ اگر اشتباه واکشی کنیم باید پایپ‌لاین را خالی (Flush) کنیم."
          ]
        },
        {
          "type": "steps",
          "items": [
            "**راه‌حل مخاطرهٔ دادهای — توقف (Stall/Bubble):** چند سیکل صبر می‌کنیم تا نتیجه نوشته شود (ساده ولی کند).",
            "**Forwarding / Bypassing:** نتیجهٔ ALU را مستقیم از خروجی مرحلهٔ EX به ورودی ALU دستور بعدی می‌دهیم، بدون اینکه منتظر WB بمانیم؛ خیلی از مخاطرات RAW را بدون توقف حل می‌کند.",
            "**راه‌حل مخاطرهٔ کنترلی — پیش‌بینی پرش (Branch Prediction):** حدس می‌زنیم پرش می‌شود یا نمی‌شود (مثلاً همیشه «نمی‌شود» یا با پیش‌بینی‌کنندهٔ پویا) و مسیر حدسی را واکشی می‌کنیم؛ اگر حدس غلط بود، پایپ‌لاین flush می‌شود.",
            "**تاخیر شاخه (Branch Delay Slot):** یک دستور بعد از پرش را همیشه اجرا کن (در بعضی معماری‌های RISC).",
            "**حل مخاطرهٔ ساختاری:** افزودن حافظهٔ کش جدا برای دستور و داده (هاروارد) یا افزودن واحد بیشتر و رجیستر فایل چنددرگاهی."
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "فرمول طلایی: بدون توقف، سیکل = k + (n−1). سرعت ایده‌آل = k (تعداد مراحل). طول هر مرحله را کندترین مرحله تعیین می‌کند (پس زمان سیکل = ماکس زمان مراحل) و همین سقف سرعت را می‌بندد. در سؤال‌های مخاطره، اگر دستور بعدی به ثبات مقصد دستور قبل وابسته باشد RAW است و forwardable معمولاً با یک stall یا حتی بدون stall حل می‌شود؛ اگر دستور قبل **LOAD** باشد، داده از حافظه در مرحلهٔ MEM می‌آید و forwarding کافی نیست و یک stall لازم است."
        },
        {
          "type": "note",
          "text": "در سمت چپ شکل یک پایپ‌لاین ۵ مرحله‌ای با چهار دستور رسم شده و مخاطرهٔ داده‌ای RAW بین دستور اول و دوم را نشان می‌دهد. عمق بیشتر پایپ‌لاین (Superpipeline) سرعت ایده‌آل را بیشتر می‌کند ولی هزینهٔ مخاطرات و مصرف توان را هم بالا می‌برد."
        }
      ],
      "terms": [
        {
          "fa": "پایپ‌لاین",
          "en": "Pipeline",
          "meaning": "تقسیم اجرای دستور به مراحل هم‌پوشان تا چند دستور هم‌زمان در مراحل مختلف باشند."
        },
        {
          "fa": "مخاطره",
          "en": "Hazard",
          "meaning": "وضعیتی که باعث می‌شود دستور بعدی در سیکل مورد انتظار اجرا نشود؛ ساختاری، داده‌ای یا کنترلی."
        },
        {
          "fa": "پیش‌رانی",
          "en": "Forwarding (Bypassing)",
          "meaning": "فرستادن مستقیم نتیجهٔ یک مرحله به ورودی دستور بعدی برای دور زدن توقف."
        },
        {
          "fa": "حباب / توقف",
          "en": "Stall / Bubble",
          "meaning": "یک سیکل بیکاری در پایپ‌لاین تا مشکل داده‌ای یا کنترلی برطرف شود."
        },
        {
          "fa": "پیش‌بینی پرش",
          "en": "Branch Prediction",
          "meaning": "حدس زدن نتیجهٔ دستور شرطی برای ادامهٔ واکشی بدون توقف."
        }
      ],
      "goldenPoints": [
        "پنج مرحله: IF, ID, EX, MEM, WB.",
        "بدون توقف برای n دستور و k مرحله: k + (n−1) سیکل؛ سرعت ایده‌آل حداکثر k.",
        "زمان سیکل پایپ‌لاین = زمان کندترین مرحله.",
        "سه مخاطره: ساختاری، داده‌ای (RAW)، کنترلی.",
        "Forwarding مخاطرهٔ RAW معمولی را حل می‌کند؛ بعد از LOAD یک stall لازم است؛ پرش با پیش‌بینی یا flush مدیریت می‌شود."
      ],
      "flashcards": [
        {
          "front": "مخاطرهٔ داده‌ای RAW چیست؟",
          "back": "دستور بعدی می‌خواهد از نتیجهٔ دستور قبلی که هنوز در پایپ‌لاین نوشته نشده استفاده کند؛ مثل ADD R1,... و بعد SUB ...R1."
        },
        {
          "front": "فرمول تعداد سیکل پایپ‌لاین k مرحله‌ای برای n دستور بدون توقف؟",
          "back": "k + (n − 1) سیکل."
        },
        {
          "front": "Forwarding چه کاری می‌کند؟",
          "back": "نتیجهٔ ALU یا MEM را بدون انتظار برای WB مستقیم به ورودی دستور بعدی می‌فرستد و خیلی از توقف‌های داده‌ای را حذف می‌کند."
        },
        {
          "front": "چرا بعد از دستور LOAD معمولاً یک Stall لازم است؟",
          "back": "چون دادهٔ LOAD تا پایان مرحلهٔ حافظه (MEM) آماده نیست و در همان چرخه نمی‌شود آن را به دستور بعدی داد؛ حتی با forwarding یک حباب لازم است."
        },
        {
          "front": "مخاطرهٔ کنترلی چگونه رخ می‌دهد؟",
          "back": "در دستورهای پرش، تا معلوم‌شدن نتیجه چند مرحله طول می‌کشد و پایپ‌لاین نمی‌داند دستور بعدی کدام است؛ اگر اشتباه واکشی کند باید flush کند."
        },
        {
          "front": "طول سیکل پایپ‌لاین را چه چیزی تعیین می‌کند؟",
          "back": "کندترین مرحله (بیشترین تأخیر)؛ چون همهٔ مراحل با یک ساعت مشترک جلو می‌روند."
        }
      ],
      "quiz": [
        {
          "q": "برای اجرای ۲۰ دستور در پایپ‌لاین ۴ مرحله‌ای بدون توقف چند سیکل لازم است؟",
          "options": [
            "۸۰",
            "۲۳",
            "۲۰",
            "۲۴"
          ],
          "answer": 1,
          "explanation": "k=4 و n=20 → ۴ + (۲۰−۱) = ۲۳ سیکل."
        },
        {
          "q": "کدام نوع مخاطره با Forwarding معمولاً بدون توقف حل می‌شود؟",
          "options": [
            "مخاطرهٔ ساختاری",
            "مخاطرهٔ داده‌ای RAW پس از عملیات ALU",
            "مخاطرهٔ داده‌ای پس از LOAD",
            "مخاطرهٔ کنترلی"
          ],
          "answer": 1,
          "explanation": "نتیجهٔ ALU در پایان مرحلهٔ EX آماده است و با forwarding به دستور بعدی می‌رسد؛ اما بعد از LOAD داده در MEM آماده می‌شود و یک stall لازم است."
        },
        {
          "q": "حداکثر سرعت ایده‌آل پایپ‌لاین ۵ مرحله‌ای نسبت به حالت غیرپایپ‌لاین چقدر است؟",
          "options": [
            "۲ برابر",
            "۵ برابر",
            "۲۵ برابر",
            "بستگی به تعداد دستورها ندارد و همیشه ۵ است"
          ],
          "answer": 1,
          "explanation": "در حالت ایده‌آل هر سیکل یک دستور تمام می‌شود در حالی که هر دستور ۵ مرحله دارد؛ پس سرعت ایده‌آل تا ۵ برابر است."
        },
        {
          "q": "کدام گزینه دربارهٔ مخاطرهٔ ساختاری درست است؟",
          "options": [
            "به دستورهای شرطی مربوط است",
            "وقتی دو دستور هم‌زمان به یک منبع مشترک نیاز داشته باشند رخ می‌دهد",
            "فقط در پایپ‌لاین‌های بدون کش رخ می‌دهد",
            "با تغییر دهندهٔ برنامه حل می‌شود"
          ],
          "answer": 1,
          "explanation": "مخاطرهٔ ساختاری دعوای دو دستور بر سر یک منبع سخت‌افزاری مثل یک حافظه یا واحد است؛ با افزودن منابع (مثل کش دستور/داده جدا) حل می‌شود."
        },
        {
          "q": "در پایپ‌لاین با LONGترین مرحلهٔ ۳ نانوثانیه، حداقل دورهٔ ساعت چند نانوثانیه است؟",
          "options": [
            "۱",
            "۳",
            "۱۵",
            "۰٫۳"
          ],
          "answer": 1,
          "explanation": "دورهٔ ساعت پایپ‌لاین برابر کندترین مرحله است؛ پس ۳ نانوثانیه."
        }
      ]
    },
    {
      "id": "dsa-4",
      "subjectId": "dsa",
      "week": 7,
      "order": 4,
      "title": "درخت‌ها و درخت جست‌وجوی دودویی (BST)",
      "subtitle": "ریشه، برگ، ارتفاع و پیمایش‌ها؛ چرا پیمایش میان‌ترتیب BST خروجی مرتب می‌دهد؟",
      "minutes": 15,
      "objectives": [
        "اجزای درخت، ارتفاع، درجه و انواع درخت دودویی را تعریف کنی",
        "چهار نوع پیمایش درخت را اجرا کنی و ترتیب هرکدام را بگویی",
        "درخت جست‌وجوی دودویی را بسازی و در آن جست‌وجو کنی",
        "تعداد گره‌های درخت کامل/پر را با فرمول ساده حساب کنی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "آرایه و لیست پیوندی داده‌ها را «خطی» نگه می‌دارند؛ اما خیلی از ساختارهای واقعی مثل شجره‌نامه، ساختار پوشه‌های سیستم‌عامل، عنوان‌های یک صفحهٔ وب و درخت حذف‌های یک تورنمنت **درختی** هستند. **درخت (Tree)** یک گراف بدون دور و متصل است که با یک **ریشه (Root)** شروع می‌شود و از آن به پایین شاخه می‌زند."
        },
        {
          "type": "analogy",
          "title": "درخت واقعی را وارونه تصور کن",
          "text": "ریشه در بالاست، از آن شاخه‌ها (یال‌ها) بیرون می‌آیند و به گره‌های فرزند وصل می‌شوند. برگ‌ها آخرین گره‌ها هستند که دیگر فرزندی ندارند — درست مثل برگ‌های یک درخت وارونه که پایین‌ترین نقطه‌اند."
        },
        {
          "type": "h",
          "text": "واژه‌نامهٔ درخت"
        },
        {
          "type": "list",
          "items": [
            "**گره (Node):** هر عنصر درخت، با یک مقدار و اشاره‌گر به فرزندان.",
            "**ریشه (Root):** بالاترین گره که هیچ والد ندارد.",
            "**برگ (Leaf):** گرهی که هیچ فرزندی ندارد.",
            "**والد و فرزند (Parent / Child):** گرهی که به گره دیگری وصل است و آن که از آن بیرون آمده.",
            "**زیردرخت (Subtree):** هر گره با همهٔ فرزندانش یک زیردرخت مستقل می‌سازد.",
            "**درجه (Degree):** تعداد فرزندان یک گره؛ **درجهٔ درخت** بیشترین درجه در میان گره‌هاست.",
            "**عمق/سطح (Depth / Level):** فاصلهٔ گره از ریشه (ریشه در سطح ۰).",
            "**ارتفاع (Height):** تعداد یال‌های بلندترین مسیر از گره تا دورترین برگ؛ در این درس ارتفاع درخت تک‌گرهی را ۰ می‌گیریم و ارتفاع درخت = ارتفاع ریشه است."
          ]
        },
        {
          "type": "h",
          "text": "انواع درخت دودویی"
        },
        {
          "type": "table",
          "head": [
            "نوع",
            "تعریف",
            "نمونهٔ شمردن"
          ],
          "rows": [
            [
              "درخت دودویی (Binary Tree)",
              "هر گره حداکثر دو فرزند دارد: چپ و راست",
              "—"
            ],
            [
              "کامل (Complete)",
              "همهٔ سطح‌ها پرند مگر آخرین سطح که از چپ به راست پر می‌شود",
              "شکل درختِ هیپ (که در درس بعد می‌آید)"
            ],
            [
              "پر (Full / Strict)",
              "هر گره یا ۰ فرزند دارد یا دقیقاً ۲ فرزند",
              "هیچ گرهی تنها یک فرزند ندارد"
            ],
            [
              "کاملِ پر (Perfect)",
              "همهٔ سطح‌ها پرند و همهٔ برگ‌ها در یک عمق‌اند",
              "با ارتفاع h دقیقاً ۲^(h+1) − ۱ گره دارد"
            ]
          ]
        },
        {
          "type": "h",
          "text": "چند عدد که باید حفظ کنی"
        },
        {
          "type": "list",
          "items": [
            "در هر سطح i حداکثر **۲^i** گره وجود دارد: سطح ۰ یک گره، سطح ۱ دو گره، سطح ۲ چهار گره، …",
            "درخت دودویی با ارتفاع h حداکثر **۲^(h+1) − ۱** گره دارد؛ مثلاً ارتفاع ۰ ← ۱ گره، ارتفاع ۱ ← ۳ گره، ارتفاع ۲ ← ۷ گره، ارتفاع ۳ ← ۱۵ گره.",
            "در درخت کاملِ پر با ارتفاع h تعداد برگ‌ها **۲^h** است (ارتفاع ۲ ← ۴ برگ).",
            "درخت با n گره دست‌کم ارتفاع «حداقل» را وقتی دارد که کامل باشد؛ درخت با n گره بدترین حالت (کج) ارتفاع n−۱ دارد.",
            "تعداد یال‌های هر درخت با n گره همیشه n−۱ است."
          ]
        },
        {
          "type": "h",
          "text": "پیمایش درخت (Traversal): چهار روش"
        },
        {
          "type": "p",
          "text": "«پیمایش» یعنی بازدید از همهٔ گره‌ها دقیقاً یک بار. سه روش اصلی بازگشتی‌اند و جای «خودِ گره» در میان فرزندان چپ و راست عوض می‌شود:"
        },
        {
          "type": "table",
          "head": [
            "روش",
            "ترتیب بازدید",
            "کاربرد"
          ],
          "rows": [
            [
              "پیش‌ترتیب (Preorder)",
              "گره ← چپ ← راست",
              "کپی کردن درخت، ساخت عبارت پیشوندی"
            ],
            [
              "میان‌ترتیب (Inorder)",
              "چپ ← گره ← راست",
              "در BST: خروجی به‌صورت مرتب صعودی!"
            ],
            [
              "پس‌ترتیب (Postorder)",
              "چپ ← راست ← گره",
              "حذف درخت، محاسبهٔ عبارت پسوندی (پاک کردن فرزندان قبل از والد)"
            ],
            [
              "سطح‌به‌سطح (Level-order / BFS)",
              "سطح به سطح از ریشه با صف",
              "پیدا کردن کوتاه‌ترین فاصله در درخت، چاپ سطحی"
            ]
          ]
        },
        {
          "type": "analogy",
          "title": "سه پیمایش مثل خواندن یک فرمول با پرانتز است",
          "text": "در «(۳ + (۴ × ۵))»: پیش‌ترتیب اول عملگر میانی، بعد چپ، بعد راست؛ میان‌ترتیب اول چپ، بعد عملگر، بعد راست (همان خواندن معمولی ما)؛ پس‌ترتیب اول چپ، بعد راست، بعد عملگر."
        },
        {
          "type": "h",
          "text": "درخت جست‌وجوی دودویی (Binary Search Tree — BST)"
        },
        {
          "type": "p",
          "text": "در BST قانون طلایی این است: **همهٔ کلیدهای زیردرخت چپ یک گره کوچک‌تر از آن گره‌اند و همهٔ کلیدهای زیردرخت راست بزرگ‌تر** (تکراری‌ها معمولاً مجاز نیستند یا یک طرف ثابت می‌مانند). همین قانون جست‌وجو را مثل جست‌وجوی دودویی می‌کند: در هر گره یکی از دو زیردرخت را کنار می‌گذاریم."
        },
        {
          "type": "steps",
          "items": [
            "**جست‌وجو:** از ریشه شروع کن؛ اگر مقدار مساوی گره بود پیدا شد؛ اگر کوچک‌تر بود به چپ برو، اگر بزرگ‌تر بود به راست.",
            "**درج:** مثل جست‌وجو جلو برو تا به جای خالی (NULL) برسی و گره جدید را همان‌جا بگذار.",
            "**حذف:** سه حالت دارد: برگ ← فقط پاکش کن؛ گره با یک فرزند ← فرزند جایش را بگیرد؛ گره با دو فرزند ← یا کوچک‌ترین گره زیردرخت راست (جانشین میان‌ترتیب) یا بزرگ‌ترین گره زیردرخت چپ را جایش بگذار و بعد آن گره را حذف کن.",
            "**کمترین/بیشترین:** کوچک‌ترین کلید با رفتن تا آخرین چپ و بزرگ‌ترین با رفتن تا آخرین راست به دست می‌آید."
          ]
        },
        {
          "type": "p",
          "text": "**مثال:** همین درخت را با درج به ترتیب ۵۰، ۳۰، ۷۰، ۲۰، ۴۰، ۶۰، ۸۰ بساز:"
        },
        {
          "type": "code",
          "text": "             50\n           /    \\\n         30      70\n        /  \\    /  \\\n      20   40  60   80\n\nPreorder  : 50 30 20 40 70 60 80\nInorder   : 20 30 40 50 60 70 80   <- مرتب صعودی\nPostorder : 20 40 30 60 80 70 50\nLevel     : 50 30 70 20 40 60 80"
        },
        {
          "type": "h",
          "text": "پیچیدگی زمانی BST"
        },
        {
          "type": "table",
          "head": [
            "عملیات",
            "حالت متوسط / متعادل",
            "بدترین حالت (درخت کج)"
          ],
          "rows": [
            [
              "جست‌وجو",
              "O(log n)",
              "O(n)"
            ],
            [
              "درج",
              "O(log n)",
              "O(n)"
            ],
            [
              "حذف",
              "O(log n)",
              "O(n)"
            ],
            [
              "پیمایش همهٔ گره‌ها",
              "O(n)",
              "O(n)"
            ]
          ]
        },
        {
          "type": "note",
          "text": "اگر اعداد «مرتب» وارد BST شوند (مثلاً ۱، ۲، ۳، ۴، ۵)، درخت به یک زنجیرهٔ کج تبدیل می‌شود و پیچیدگی از O(log n) به O(n) می‌رسد. راه‌حل این مشکل، درخت‌های متوازن مثل AVL و Red-Black است که در درس بعد می‌بینیم."
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "پیمایش میان‌ترتیب (Inorder) هر BST خروجی «مرتب صعودی» می‌دهد — پرتکرارترین نکتهٔ کنکور. ارتفاع h درخت کاملِ پر: ۲^(h+1)−۱ گره و ۲^h برگ. سطح i حداکثر ۲^i گره. پیمایش سطحی با «صف»؛ بازگشتی‌ها با «پشته». جست‌وجو در BST متوسط O(log n) و بدترین O(n)."
        },
        {
          "type": "note",
          "text": "قرارداد ارتفاع در این درس: تعداد یال‌های مسیر ریشه تا دورترین برگ؛ پس درخت تک‌گرهی ارتفاع ۰ دارد. اگر در کتابی ارتفاع را تعداد گره‌های مسیر تعریف کرده باشد، عددها یکی بیشتر می‌شوند؛ همیشه قرارداد سؤال را اول ببین."
        }
      ],
      "terms": [
        {
          "fa": "ریشه",
          "en": "Root",
          "meaning": "بالاترین گره درخت که والد ندارد."
        },
        {
          "fa": "برگ",
          "en": "Leaf",
          "meaning": "گرهی بدون فرزند."
        },
        {
          "fa": "ارتفاع",
          "en": "Height",
          "meaning": "تعداد یال‌های بلندترین مسیر از گره تا برگ؛ ارتفاع درخت = ارتفاع ریشه."
        },
        {
          "fa": "درخت دودویی کامل",
          "en": "Complete Binary Tree",
          "meaning": "همهٔ سطح‌ها پرند به‌جز آخرین سطح که از چپ به راست پر می‌شود."
        },
        {
          "fa": "پیمایش میان‌ترتیب",
          "en": "Inorder Traversal",
          "meaning": "چپ ← گره ← راست؛ در BST خروجی مرتب صعودی می‌دهد."
        },
        {
          "fa": "پیمایش پیش‌ترتیب",
          "en": "Preorder Traversal",
          "meaning": "گره ← چپ ← راست."
        },
        {
          "fa": "پیمایش پس‌ترتیب",
          "en": "Postorder Traversal",
          "meaning": "چپ ← راست ← گره."
        },
        {
          "fa": "درخت جست‌وجوی دودویی",
          "en": "Binary Search Tree (BST)",
          "meaning": "درختی که هر کلید زیردرخت چپ کوچک‌تر و هر کلید زیردرخت راست بزرگ‌تر از گره است."
        },
        {
          "fa": "پیمایش سطح‌به‌سطح",
          "en": "Level-order / BFS",
          "meaning": "بازدید سطح به سطح از ریشه با ساختمان دادهٔ صف."
        }
      ],
      "goldenPoints": [
        "درخت با n گره همیشه n−۱ یال دارد؛ ریشه والد ندارد و برگ فرزند ندارد.",
        "سطح i حداکثر ۲^i گره؛ درخت کاملِ پر با ارتفاع h دقیقاً ۲^(h+1)−۱ گره و ۲^h برگ دارد.",
        "ارتفاع درخت تک‌گرهی ۰ (قرارداد این درس)؛ درخت کج با n گره ارتفاع n−۱ دارد.",
        "پیش‌ترتیب: گره-چپ-راست؛ میان‌ترتیب: چپ-گره-راست؛ پس‌ترتیب: چپ-راست-گره؛ سطحی با صف.",
        "در هر BST، پیمایش میان‌ترتیب خروجی مرتب صعودی می‌دهد.",
        "BST: کلیدهای چپ کوچک‌تر و راست بزرگ‌تر؛ جست‌وجو/درج/حذف متوسط O(log n) و بدترین O(n).",
        "حذف گره با دو فرزند: جانشین میان‌ترتیب (کوچک‌ترین در زیردرخت راست یا بزرگ‌ترین در زیردرخت چپ)."
      ],
      "flashcards": [
        {
          "front": "درخت با n گره چند یال دارد و ریشه و برگ چه تفاوتی دارند؟",
          "back": "همیشه n−۱ یال. ریشه بالاترین گره و بدون والد است؛ برگ گرهی است که هیچ فرزندی ندارد."
        },
        {
          "front": "درخت دودویی کاملِ پر با ارتفاع h چند گره و چند برگ دارد؟",
          "back": "تعداد گره‌ها: ۲^(h+1) − ۱؛ تعداد برگ‌ها: ۲^h. (مثلاً ارتفاع ۳ ← ۱۵ گره و ۸ برگ.)"
        },
        {
          "front": "سه پیمایش بازگشتی درخت را با ترتیبشان بنویس و کدام برای BST خروجی مرتب می‌دهد؟",
          "back": "پیش‌ترتیب: گره ← چپ ← راست؛ میان‌ترتیب: چپ ← گره ← راست؛ پس‌ترتیب: چپ ← راست ← گره. در BST پیمایش میان‌ترتیب خروجی صعودی مرتب می‌دهد."
        },
        {
          "front": "پیمایش سطح‌به‌سطح (Level-order) با چه ساختمان داده‌ای انجام می‌شود؟",
          "back": "با صف (Queue): ریشه را به صف می‌دهیم، هر گره را بیرون می‌کشیم و فرزندانش را به صف اضافه می‌کنیم."
        },
        {
          "front": "ویژگی اصلی درخت جست‌وجوی دودویی (BST) چیست؟",
          "back": "برای هر گره، همهٔ کلیدهای زیردرخت چپ کوچک‌تر و همهٔ کلیدهای زیردرخت راست بزرگ‌تر از آن هستند؛ پس جست‌وجو در هر مرحله یک زیردرخت را حذف می‌کند."
        },
        {
          "front": "بدترین حالت جست‌وجو در BST چه زمانی و با چه پیچیدگی‌ای رخ می‌دهد؟",
          "back": "وقتی کلیدها مرتب وارد شوند و درخت به یک زنجیرهٔ کج تبدیل شود؛ آن‌وقت ارتفاع n−۱ و پیچیدگی O(n) می‌شود (در حالت متعادل O(log n))."
        }
      ],
      "quiz": [
        {
          "q": "کدام پیمایش درخت جست‌وجوی دودویی (BST) خروجی را به‌صورت مرتب صعودی می‌دهد؟",
          "options": [
            "میان‌ترتیب (Inorder)",
            "پیش‌ترتیب (Preorder)",
            "پس‌ترتیب (Postorder)",
            "سطح‌به‌سطح (Level-order)"
          ],
          "answer": 0,
          "explanation": "در پیمایش میان‌ترتیب ابتدا زیردرخت چپ، بعد خود گره و بعد زیردرخت راست بازدید می‌شود؛ در BST همهٔ چپ‌ها کوچک‌ترند، پس خروجی صعودی مرتب است."
        },
        {
          "q": "یک درخت دودویی کاملِ پر (Perfect) با ارتفاع ۳ چند گره دارد؟ (ارتفاع = تعداد یال‌های ریشه تا برگ)",
          "options": [
            "۷",
            "۱۵",
            "۸",
            "۳۱"
          ],
          "answer": 1,
          "explanation": "درخت کاملِ پر با ارتفاع h دقیقاً ۲^(h+1) − ۱ گره دارد: ۲^۴ − ۱ = ۱۶ − ۱ = ۱۵. تعداد برگ‌ها هم ۲^h = ۸ است."
        },
        {
          "q": "در بدترین حالت (درخت کاملاً کج)، پیچیدگی زمانی جست‌وجو در BST چقدر است؟",
          "options": [
            "O(1)",
            "O(log n)",
            "O(n)",
            "O(n²)"
          ],
          "answer": 2,
          "explanation": "وقتی درخت کج باشد (مثلاً کلیدها مرتب درج شده باشند)، هر گره فقط یک فرزند دارد و جست‌وجو باید تا انتهای زنجیره برود: O(n). در حالت متعادل O(log n) است."
        },
        {
          "q": "برای پیمایش سطح‌به‌سطح (Level-order) یک درخت از کدام ساختمان داده استفاده می‌شود؟",
          "options": [
            "پشته (Stack)",
            "درخت AVL",
            "جدول هش",
            "صف (Queue)"
          ],
          "answer": 3,
          "explanation": "پیمایش سطحی از صف استفاده می‌کند: ریشه را به صف می‌دهیم و هر بار گره را از ابتدای صف بیرون می‌کشیم و فرزندانش را به انتهای صف اضافه می‌کنیم. پیمایش‌های بازگشتی (پیش/میان/پس‌ترتیب) از پشتهٔ بازگشت استفاده می‌کنند."
        },
        {
          "q": "در یک درخت دودویی با ۳۱ گره که کاملاً پر (Perfect) است، ارتفاع درخت چند است؟",
          "options": [
            "۴",
            "۵",
            "۱۵",
            "۳۰"
          ],
          "answer": 0,
          "explanation": "فرمول درخت کاملِ پر: تعداد گره = ۲^(h+1) − ۱. با ۳۱ گره داریم ۲^(h+1) = ۳۲ = ۲^۵، پس h+1 = ۵ و h = ۴. (سطح‌ها از ۰ تا ۴ هستند و تعداد برگ‌ها ۲^۴ = ۱۶ است.)"
        }
      ],
      "tags": [
        "درخت دودویی",
        "BST",
        "پیمایش درخت",
        "ارتفاع درخت"
      ]
    },
    {
      "id": "toc-3",
      "subjectId": "toc",
      "week": 8,
      "order": 3,
      "title": "عبارات منظم (RegEx) و کمینه‌سازی DFA",
      "subtitle": "از تعریف عبارات منظم و قضیهٔ کلینی تا ساخت NFA و روش حداقل‌کردن DFA — ابزار عملی هر سؤال کنکور.",
      "minutes": 17,
      "tags": [
        "عبارت منظم",
        "RegEx",
        "کمینه‌سازی DFA",
        "قضیه کلینی"
      ],
      "objectives": [
        "عبارات منظم را بر اساس قواعد بازگشتی بسازی و بخوانی",
        "اولویت عملگرها و زبان هر عبارت منظم را تشخیص بدهی",
        "قضیهٔ کلینی (هم‌ارزی عبارات منظم، NFA و DFA) را توضیح بدهی",
        "مراحل کمینه‌سازی DFA و حذف حالت‌های غیرقابل‌دسترس/تمایزناپذیر را بدانی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "نوشتن زبان با گفتن حالت‌های DFA گاهی طولانی است؛ **عبارت منظم (Regular Expression)** راه کوتاه‌تری برای توصیف همان زبان‌هاست: یک عبارت کوتاه مثل `(0+1)*01` که می‌گوید «هر رشته‌ای از ۰ و ۱ که به 01 ختم شود». هر عبارت منظم یک زبان منظم می‌سازد و برعکس، هر زبان منظم یک عبارت منظم دارد."
        },
        {
          "type": "analogy",
          "title": "عبارت منظم مثل دستور آشپزی",
          "text": "در آشپزی، «تخم‌مرغ + پنیر» یعنی یا تخم‌مرغ یا پنیر؛ «تخم‌مرغ·پنیر» یعنی تخم‌مرغ و بعدش پنیر؛ «(تخم‌مرغ)*» یعنی هر تعداد تخم‌مرغ، حتی صفر تا. عبارات منظم هم همین کار را با رشته‌ها می‌کنند: اتحاد (+)، الحاق (چسبیدن کنار هم) و ستاره (*)."
        },
        {
          "type": "h",
          "text": "تعریف بازگشتی و اولویت عملگرها"
        },
        {
          "type": "list",
          "items": [
            "**اتمی‌ها:** ∅ (زبان خالی)، ε (رشتهٔ تهی) و هر نماد a از الفبا، عبارات منظم پایه‌اند.",
            "**اتحاد:** R + S یعنی رشته‌هایی که در R یا S هستند؛ مثل `a+b` = {a, b}.",
            "**الحاق:** R·S (یا RS) یعنی هر رشته از R را به هر رشته از S بچسبان؛ مثل `ab` = {ab}.",
            "**بستار کلینی:** R* یعنی صفر یا چند بار تکرار R؛ همیشه ε را شامل می‌شود.",
            "**اولویت:** ستاره (*) بالاترین اولویت، بعد الحاق، بعد اتحاد (+). پس `ab*` یعنی a(بعد) b* نه (ab)*؛ برای تغییر اولویت از پرانتز استفاده کن."
          ]
        },
        {
          "type": "table",
          "head": [
            "عبارت منظم",
            "زبان آن"
          ],
          "rows": [
            [
              "(0+1)*",
              "همهٔ رشته‌های باینری (با ε)"
            ],
            [
              "(0+1)+",
              "همهٔ رشته‌های باینری غیرتهی"
            ],
            [
              "0*1*",
              "چند تا ۰ و بعد چند تا ۱ (هرگز ۱ قبل از ۰ نمی‌آید)"
            ],
            [
              "(0+1)*01",
              "رشته‌های باینری مختوم به 01"
            ],
            [
              "1(0+1)*",
              "رشته‌های باینری که با 1 شروع می‌شوند"
            ],
            [
              "(ab)*",
              "ε، ab، abab، ababab و … (یک رشتهٔ تتایی)"
            ],
            [
              "(a+b)*abb",
              "رشته‌های a/b مختوم به abb"
            ],
            [
              "0(10)*",
              "0، 010، 01010 و … (صفر و بعد جفت‌های 10)"
            ]
          ]
        },
        {
          "type": "h",
          "text": "از عبارت منظم تا NFA و DFA: قضیهٔ کلینی"
        },
        {
          "type": "p",
          "text": "**قضیهٔ کلینی** می‌گوید سه چیز هم‌ارزند: زبان‌های قابل تعریف با عبارت منظم، زبان‌های قابل پذیرش با NFA و زبان‌های قابل پذیرش با DFA. برای ساختن NFA از عبارت منظم (روش تامسون) هر عملگر را با یک قطعهٔ کوچک NFA می‌سازیم: اتحاد → دو شاخهٔ موازی؛ الحاق → وصل کردن انتهای اولی به شروع دومی؛ ستاره → حلقهٔ برگشتی و یک مسیر ε برای رد شدن. بعد با زیرمجموعه‌سازی به DFA می‌رسیم."
        },
        {
          "type": "steps",
          "items": [
            "برای `(0+1)*01` یک قطعه برای (0+1)* بساز (حالت شروع، حلقه روی 0 و 1، برگشت با ε).",
            "بعد با الحاق، مسیر 0 و سپس 1 را به آن وصل کن.",
            "حالت پایانی تنها بعد از 01 قابل رسیدن است؛ پس زبان دقیقاً رشته‌های مختوم به 01 می‌شود.",
            "حالا می‌توانی NFA را به DFA تبدیل کنی و بعد کمینه کنی."
          ]
        },
        {
          "type": "h",
          "text": "کمینه‌سازی DFA"
        },
        {
          "type": "p",
          "text": "دو DFA ممکن است یک زبان را بشناسند ولی یکی حالت‌های بیشتری داشته باشد. DFA کمینه (حداقل حالت) **یکتا**ست. مراحل: ۱) حذف حالت‌های **غیرقابل‌دسترس** از حالت شروع؛ ۲) حذف حالت‌های **مرده/تله** (اگر باشند، در تکمیل DFA لازم‌اند ولی در کمینه‌سازی DFA کامل نگه داشته می‌شوند)؛ ۳) پیدا کردن حالت‌های **تمایزناپذیر (Equivalent)**: دو حالت هم‌ارزند اگر با هر رشتهٔ ادامه، یا هر دو پذیرفته شوند یا هر دو رد شوند. روش جدولی: اول دو حالت پایانی و غیرپایانی را جدا علامت بزن؛ بعد با هر نماد اگر مقصدها متمایز بودند آن جفت را هم متمایز کن؛ تا دیگر جفت جدیدی اضافه نشود. ۴) حالت‌های هم‌ارز را در یک حالت ادغام کن."
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "سؤال‌های رایج: «کدام عبارت زبان داده‌شده را می‌سازد؟» یا «حداقل تعداد حالت DFA چیست؟». نکته‌ها: `a(b+c)*` با `(ab+ac)*` فرق دارد! در `(0+1)*` همه‌چیز هست ولی `0*1*` فقط رشته‌های ۰ها-بعد-۱ها. حالت‌های غیرقابل‌دسترس را حتماً قبل از هر چیز حذف کن؛ ماشین کمینه یکتا است. تعداد حالت‌های DFA کمینه برای «مختوم به w با طول k» برابر ۲^k است (به‌جز حالت‌های مرده)."
        },
        {
          "type": "note",
          "text": "برای ساده‌کردن عبارات منظم قواعدی مثل `(R*)* = R*`، `(ε+R)* = R*`، `R + R = R` و `∅·R = ∅` به کار می‌آید. عملگر + در اینجا اتحاد است نه جمع؛ پس جابجایی دارد: `a+b = b+a` ولی الحاق جابجایی ندارد: `ab ≠ ba`."
        }
      ],
      "terms": [
        {
          "fa": "عبارت منظم",
          "en": "Regular Expression",
          "meaning": "عبارتی که با اتحاد، الحاق و ستاره زبانی منظم را توصیف می‌کند."
        },
        {
          "fa": "قضیهٔ کلینی",
          "en": "Kleene’s Theorem",
          "meaning": "هم‌ارزی زبان‌های عبارات منظم، NFA و DFA."
        },
        {
          "fa": "حالت غیرقابل‌دسترس",
          "en": "Unreachable State",
          "meaning": "حالتی که از حالت شروع با هیچ رشته‌ای نمی‌توان به آن رسید؛ در کمینه‌سازی حذف می‌شود."
        },
        {
          "fa": "حالت‌های هم‌ارز",
          "en": "Equivalent States",
          "meaning": "دو حالتی که برای هر رشتهٔ ادامه، رفتار پذیرشی یکسانی دارند و در کمینه‌سازی ادغام می‌شوند."
        },
        {
          "fa": "روش تامسون",
          "en": "Thompson Construction",
          "meaning": "روش ساخت NFA از عبارت منظم با ترکیب قطعه‌های کوچک برای اتحاد، الحاق و ستاره."
        }
      ],
      "goldenPoints": [
        "اولویت عملگرها: * سپس الحاق سپس +؛ پرانتز اولویت را عوض می‌کند.",
        "(0+1)* = همهٔ رشته‌های باینری با ε؛ (0+1)+ = بدون ε.",
        "قضیهٔ کلینی: عبارت منظم ↔ NFA ↔ DFA (همه یک خانواده‌اند).",
        "کمینه‌سازی: حذف حالت‌های غیرقابل‌دسترس، سپس ادغام حالت‌های هم‌ارز؛ DFA کمینه یکتاست.",
        "زبان مختوم به رشتهٔ k-حرفی با DFA حداقل ۲^k حالت (به‌علاوهٔ حالت‌های تله لازم)."
      ],
      "flashcards": [
        {
          "front": "اولویت عملگرها در عبارات منظم چیست؟",
          "back": "ستاره (*) بالاترین، بعد الحاق، بعد اتحاد (+). پس ab* یعنی a(بعد) b*."
        },
        {
          "front": "زبان عبارت `0*1*` چیست؟",
          "back": "چند ۰ (شاید هیچ) و بعد چند ۱ (شاید هیچ)؛ رشته‌هایی که هیچ ۱ی قبل از ۰ ندارند."
        },
        {
          "front": "قضیهٔ کلینی چه می‌گوید؟",
          "back": "زبان‌های قابل تعریف با عبارت منظم، زبان‌های NFA و زبان‌های DFA دقیقاً یکی هستند."
        },
        {
          "front": "چرا دو حالت در DFA کمینه ادغام می‌شوند؟",
          "back": "چون هم‌ارزند: با هر رشتهٔ ادامه رفتار پذیرشی یکسانی دارند."
        },
        {
          "front": "آیا DFA کمینه یکتاست؟",
          "back": "بله؛ برای هر زبان منظم یک DFA کمینه (تا حد نام‌گذاری حالت‌ها) منحصر به فرد وجود دارد."
        },
        {
          "front": "عبارت منظم زبان «رشته‌های باینری که با 0 شروع و به 1 ختم می‌شوند» چیست؟",
          "back": "0(0+1)*1؛ شامل «01» و رشته‌های بلندتر مثل 001، 011 و 0101."
        }
      ],
      "quiz": [
        {
          "q": "زبان عبارت منظم `a(b+c)*` کدام است؟",
          "options": [
            "رشته‌های ab و ac فقط",
            "رشته‌های شروع‌شده با a و ادامه‌شان هر ترکیبی از b و c",
            "رشته‌های ab، ac، abc، abcb و … شروع‌شده با a، بعد هر ترکیبی از b و c",
            "رشته‌های مختوم به a"
          ],
          "answer": 2,
          "explanation": "a در شروع، بعد هر تعداد (حتی صفر) از b یا c؛ پس ab، ac، abbc، acb و … را می‌گیرد و ab+c را نه."
        },
        {
          "q": "کدام عبارت معادل `(0+1)*01` است؟",
          "options": [
            "همهٔ رشته‌های باینری",
            "رشته‌های باینری مختوم به 01",
            "رشته‌های باینری که با 01 شروع می‌شوند",
            "رشته‌های باینری بدون 01"
          ],
          "answer": 1,
          "explanation": "(0+1)* هر پیشوندی را می‌سازد و 01 انتهای اجباری است؛ پس دقیقاً رشته‌های مختوم به 01."
        },
        {
          "q": "اولویت عملگرها در `ab*` چگونه است؟",
          "options": [
            "(ab)*",
            "a(b*)",
            "a+b",
            "(a+b)*"
          ],
          "answer": 1,
          "explanation": "ستاره بالاترین اولویت را دارد و فقط روی b اعمال می‌شود؛ پس ab* = a(بعد) b*، یعنی a، ab، abb، … ."
        },
        {
          "q": "برای کمینه‌سازی DFA اولین قدم چیست؟",
          "options": [
            "ادغام حالت‌های پایانی",
            "حذف حالت‌های غیرقابل‌دسترس",
            "افزودن حالت تله",
            "تبدیل به NFA"
          ],
          "answer": 1,
          "explanation": "اول حالت‌هایی را که از شروع قابل دسترسی نیستند حذف می‌کنیم؛ بعد سراغ ادغام حالت‌های هم‌ارز می‌رویم."
        },
        {
          "q": "چند حالت DFA کمینه برای زبان «رشته‌های باینری که به 101 ختم می‌شوند» لازم است؟",
          "options": [
            "۳",
            "۴",
            "۸",
            "۱۰"
          ],
          "answer": 2,
          "explanation": "۳ نماد از آخر باید حفظ شود؛ DFA کامل ۲^۳ = ۸ حالت دارد (با حالت شروع به‌عنوان بخشی از این ۸؛ اگر حالت‌های اضافی حساب شوند ۸ حالت کامل کافی است)."
        }
      ]
    },
    {
      "id": "os-3",
      "subjectId": "os",
      "week": 8,
      "order": 3,
      "title": "زمان‌بندی پردازنده (CPU Scheduling)",
      "subtitle": "وقتی چند فرایند آماده‌اند، نوبت اول به کی برسد؟ FCFS، SJF، Round Robin و اولویت.",
      "minutes": 14,
      "objectives": [
        "بگویی زمان‌بندی پردازنده چه مسئله‌ای را حل می‌کند",
        "معیارهای مقایسهٔ الگوریتم‌ها را تعریف کنی",
        "تفاوت پیش‌دستانه و غیرپیش‌دستانه را تشخیص بدهی",
        "الگوریتم‌های FCFS، SJF، Round Robin و اولویتی را با هم مقایسه کنی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "پردازندهٔ مرکزی (CPU) در هر لحظه فقط می‌تواند یک فرایند را اجرا کند، اما ده‌ها فرایند آمادهٔ اجرا در صف هستند. **زمان‌بند (Scheduler)** بخشی از سیستمعامل است که تصمیم می‌گیرد در هر لحظه نوبت اجرا به کدام فرایند برسد. الگوریتم‌های مختلف این تصمیم را به روش‌های متفاوتی می‌گیرند."
        },
        {
          "type": "analogy",
          "title": "صف نان‌فروشی",
          "text": "یک نان‌فروش (پردازنده) و چند مشتری (فرایندها). FCFS یعنی «هر که زودتر آمد، زودتر نوبتش می‌شود». SJF یعنی «اول کسی که سفارش کوچک‌تری دارد». Round Robin یعنی «به هر نفر چند دقیقه نوبت بده، بعد نفر بعد؛ اگر سفارشش تمام نشد دوباره به آخر صف برگردد»."
        },
        {
          "type": "h",
          "text": "زمان‌بندی چه زمانی انجام می‌شود؟"
        },
        {
          "type": "list",
          "items": [
            "وقتی فرایندی از «در حال اجرا» به «در انتظار» می‌رود (مثلاً منتظر ورودی/خروجی می‌شود).",
            "وقتی فرایندی از «در حال اجرا» به «آماده» برمی‌گردد (پایان بازهٔ زمانی یا رسیدن فرایند با اولویت بالاتر).",
            "وقتی فرایندی به «خاتمه» می‌رسد.",
            "وقتی فرایند جدیدی به صف «آماده» اضافه می‌شود (در سیستم‌های پیش‌دستانه)."
          ]
        },
        {
          "type": "h",
          "text": "معیارهای مقایسهٔ الگوریتم‌ها"
        },
        {
          "type": "table",
          "head": [
            "معیار",
            "معنی ساده",
            "هدف"
          ],
          "rows": [
            [
              "بهره‌وری پردازنده (CPU Utilization)",
              "درصد زمانی که پردازنده مشغول کار مفید است",
              "بیشتر باشد بهتر"
            ],
            [
              "توان عبور (Throughput)",
              "تعداد فرایندهای تمام‌شده در واحد زمان",
              "بیشتر باشد بهتر"
            ],
            [
              "زمان برگشت (Turnaround Time)",
              "از لحظهٔ ورود فرایند تا پایان کارش (شامل اجرا و انتظار)",
              "کمتر باشد بهتر"
            ],
            [
              "زمان انتظار (Waiting Time)",
              "مجموع مدت زمانی که فرایند در صف آماده منتظر بوده (بدون زمان اجرا)",
              "کمتر باشد بهتر"
            ],
            [
              "زمان پاسخ (Response Time)",
              "از ورود تا اولین لحظه‌ای که پردازنده به او نوبت می‌دهد",
              "کمتر باشد بهتر (برای سیستم‌های تعاملی حیاتی است)"
            ],
            [
              "انصاف و پیش‌بینی‌پذیری (Fairness)",
              "همهٔ فرایندها نوبت بگیرند و گرسنه نمانند",
              "مطلوب"
            ]
          ]
        },
        {
          "type": "p",
          "text": "**پیش‌دستانه (Preemptive)** یعنی زمان‌بخش می‌تواند وسط کار، پردازنده را از یک فرایند بگیرد و به دیگری بدهد (مثلاً وقتی بازهٔ زمانی‌اش تمام شد یا فرایند مهم‌تری رسید). **غیرپیش‌دستانه (Non-preemptive)** یعنی تا فرایند خودش تمام یا مسدود نشود، کسی نمی‌تواند پردازنده را از او بگیرد."
        },
        {
          "type": "h",
          "text": "الگوریتم‌های کلاسیک"
        },
        {
          "type": "list",
          "items": [
            "**اول‌آمد اول‌خدمت (First-Come, First-Served — FCFS):** مثل صف نان؛ ساده، غیرپیش‌دستانه و بدون گرسنگی (Starvation). عیبش «اثر کاروان (Convoy Effect)» است: اگر یک کار سنگین اول صف باشد، همهٔ کارهای کوتاه پشت سرش معطل می‌مانند و میانگین زمان انتظار بالا می‌رود.",
            "**کوتاه‌ترین کار اول (Shortest Job First — SJF):** از میان کارهای آماده، کار کوتاه‌تر جلو می‌افتد. اگر زمان اجرای کارها از قبل معلوم باشد، SJF **کمینه‌ترین میانگین زمان انتظار** را دارد. عیب‌ها: نیاز به دانستن زمان اجرای کارها از قبل، و خطر **گرسنگی (Starvation)** برای کارهای بلند. نسخهٔ پیش‌دستانهٔ آن **SRTF** (کوتاه‌ترین زمان باقی‌مانده اول) نام دارد.",
            "**نوبت گردشی (Round Robin — RR):** هر فرایند یک بازهٔ زمانی کوتاه به نام **کوانتوم زمانی (Time Quantum)** می‌گیرد و اجرا می‌شود؛ اگر تمام نشد، به انتهای صف آماده برمی‌گردد. پیش‌دستانه و بسیار منصفانه است و مناسب سیستم‌های اشتراک زمانی. اگر کوانتوم خیلی بزرگ باشد RR شبیه FCFS می‌شود؛ اگر خیلی کوچک باشد زمان زیادی صرف تعویض زمینه (Context Switch) می‌شود و بهره‌وری پایین می‌آید.",
            "**زمان‌بندی بر اساس اولویت (Priority Scheduling):** پردازنده به فرایندی با بالاترین اولویت می‌رسد (می‌تواند پیش‌دستانه یا غیرپیش‌دستانه باشد). خطر اصلی، **گرسنگی (Starvation)** فرایندهای کم‌اولویت است؛ راه‌حل کلاسیک **پیر شدن (Aging)** است: هرچه فرایند بیشتر منتظر بماند، اولویتش کم‌کم بالا می‌رود تا بالاخره نوبتش برسد.",
            "**صف‌های چندسطحی (Multilevel Queue):** فرایندها به گروه‌های مختلف (مثلاً تعاملی و پس‌زمینه) تقسیم می‌شوند و هر گروه صف و الگوریتم خودش را دارد."
          ]
        },
        {
          "type": "table",
          "head": [
            "الگوریتم",
            "پیش‌دستانه؟",
            "نقطهٔ قوت",
            "نقطهٔ ضعف"
          ],
          "rows": [
            [
              "FCFS",
              "خیر",
              "ساده؛ گرسنگی ندارد",
              "اثر کاروان؛ میانگین انتظار بالا"
            ],
            [
              "SJF / SRTF",
              "SJF خیر، SRTF بله",
              "کمینه‌ترین میانگین زمان انتظار",
              "نیاز به زمان اجرای از قبل؛ گرسنگی کارهای بلند"
            ],
            [
              "Round Robin",
              "بله",
              "منصفانه؛ زمان پاسخ خوب برای سیستم تعاملی",
              "حساس به اندازهٔ کوانتوم؛ هزینهٔ تعویض زمینه"
            ],
            [
              "اولویتی + Aging",
              "بسته به پیاده‌سازی",
              "کارهای مهم سریع‌تر جلو می‌افتند؛ Aging مانع گرسنگی است",
              "بدون Aging خطر گرسنگی دارد"
            ]
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "زمان انتظار = فقط مدت صف آماده (بدون اجرا). زمان برگشت = انتظار + اجرا. SJF کمترین میانگین انتظار را می‌دهد ولی گرسنگی می‌آورد؛ Aging درمان گرسنگی است. Round Robin منصفانه‌ترین برای سیستم اشتراک زمانی است؛ کوانتوم خیلی بزرگ ← FCFS، خیلی کوچک ← هزینهٔ تعویض زمینه."
        }
      ],
      "terms": [
        {
          "fa": "زمان‌بندی پردازنده",
          "en": "CPU Scheduling",
          "meaning": "تصمیم‌گیری سیستمعامل دربارهٔ اینکه نوبت پردازنده به کدام فرایند آماده برسد."
        },
        {
          "fa": "زمان برگشت",
          "en": "Turnaround Time",
          "meaning": "فاصلهٔ ورود فرایند تا پایان کارش؛ شامل زمان انتظار و زمان اجرا."
        },
        {
          "fa": "زمان انتظار",
          "en": "Waiting Time",
          "meaning": "مجموع مدت زمانی که فرایند در صف آماده منتظر پردازنده بوده است."
        },
        {
          "fa": "نوبت گردشی",
          "en": "Round Robin",
          "meaning": "الگوریتم نوبتی با بازهٔ زمانی که هر فرایند مقدار مشخصی زمان می‌گیرد و بعد نوبت به بعدی می‌رسد."
        },
        {
          "fa": "کوانتوم زمانی",
          "en": "Time Quantum",
          "meaning": "بازهٔ زمانی کوتاهی که در Round Robin به هر فرایند اختصاص می‌یابد."
        },
        {
          "fa": "گرسنگی",
          "en": "Starvation",
          "meaning": "وضعیتی که یک فرایند مدت نامحدودی منتظر می‌ماند و هرگز نوبت اجرا نمی‌گیرد."
        },
        {
          "fa": "پیر شدن",
          "en": "Aging",
          "meaning": "افزایش تدریجی اولویت فرایندهای منتظر برای جلوگیری از گرسنگی."
        }
      ],
      "goldenPoints": [
        "پردازنده یک نفر است و فرایندهای آماده زیاد؛ زمان‌بخش نوبت را تعیین می‌کند.",
        "زمان انتظار = فقط صف آماده؛ زمان برگشت = انتظار + اجرا؛ زمان پاسخ = تا اولین اجرا.",
        "FCFS ساده است ولی اثر کاروان دارد؛ غیرپیش‌دستانه است.",
        "SJF کمترین میانگین انتظار را دارد؛ نیازمند دانستن زمان اجرا و مستعد گرسنگی است.",
        "Round Robin پیش‌دستانه و منصفانه است؛ مناسب سیستم‌های اشتراک زمانی.",
        "گرسنگی در الگوریتم اولویتی با Aging (پیر شدن) درمان می‌شود.",
        "کوانتوم بزرگ ← شبیه FCFS؛ کوانتوم خیلی کوچک ← هزینهٔ زیاد تعویض زمینه."
      ],
      "flashcards": [
        {
          "front": "زمان انتظار (Waiting Time) و زمان برگشت (Turnaround Time) چه تفاوتی دارند؟",
          "back": "زمان انتظار فقط مدت حضور در صف آماده است (بدون اجرا)؛ زمان برگشت از ورود تا پایان کار است، یعنی مجموع انتظار و اجرا."
        },
        {
          "front": "اثر کاروان (Convoy Effect) مربوط به کدام الگوریتم است و چیست؟",
          "back": "FCFS؛ وقتی یک فرایند سنگین اول صف باشد، همهٔ فرایندهای کوتاه پشت سرش معطل می‌مانند و میانگین زمان انتظار بالا می‌رود."
        },
        {
          "front": "کدام الگوریتم کمینه‌ترین میانگین زمان انتظار را دارد و عیبش چیست؟",
          "back": "SJF (کوتاه‌ترین کار اول)؛ عیبش نیاز به دانستن زمان اجرای فرایندها از قبل و خطر گرسنگی (Starvation) برای کارهای بلند است."
        },
        {
          "front": "Round Robin چطور کار می‌کند؟",
          "back": "به هر فرایند یک کوانتوم زمانی (Time Quantum) کوتاه داده می‌شود؛ اگر تمام نشد به انتهای صف آماده برمی‌گردد. پیش‌دستانه و منصفانه است."
        },
        {
          "front": "اگر کوانتوم زمانی در Round Robin خیلی کوچک یا خیلی بزرگ باشد چه می‌شود؟",
          "back": "خیلی کوچک: زمان زیادی صرف تعویض زمینه می‌شود و بهره‌وری پایین می‌آید. خیلی بزرگ: رفتار شبیه FCFS می‌شود."
        },
        {
          "front": "گرسنگی (Starvation) چیست و با Aging چطور حل می‌شود؟",
          "back": "گرسنگی یعنی فرایند مدت طولانی یا نامحدود منتظر بماند (مثلاً اولویت پایین). با Aging اولویت فرایندهای منتظر به‌تدریج بالا می‌رود تا بالاخره نوبتشان برسد."
        }
      ],
      "quiz": [
        {
          "q": "کدام گزینه «زمان انتظار (Waiting Time)» را درست تعریف می‌کند؟",
          "options": [
            "از ورود فرایند تا پایان کارش",
            "مدت زمانی که فرایند در صف آماده منتظر پردازنده بوده بدون احتساب زمان اجرا",
            "مدت زمان واقعی اجرا روی پردازنده",
            "از ورود تا اولین لحظهٔ اجرا"
          ],
          "answer": 1,
          "explanation": "زمان انتظار فقط مدت حضور در صف آماده است. گزینهٔ ۱ زمان برگشت و گزینهٔ ۴ زمان پاسخ است."
        },
        {
          "q": "اثر کاروان (Convoy Effect) به کدام الگوریتم زمان‌بندی نسبت داده می‌شود؟",
          "options": [
            "Round Robin",
            "SJF",
            "FCFS",
            "SRTF"
          ],
          "answer": 2,
          "explanation": "در FCFS اگر یک کار سنگین اول صف باشد، همهٔ کارهای کوتاه پشت آن معطل می‌مانند؛ به این پدیده اثر کاروان می‌گویند."
        },
        {
          "q": "کدام الگوریتم برای سیستم‌های اشتراک زمانی (تعاملی) مناسب‌تر است و زمان پاسخ خوبی می‌دهد؟",
          "options": [
            "FCFS",
            "Round Robin",
            "SJF غیرپیش‌دستانه",
            "صف اولویت بدون Aging"
          ],
          "answer": 1,
          "explanation": "Round Robin با نوبت‌های کوتاه و برابر، به همهٔ فرایندها سریع نوبت می‌دهد و زمان پاسخ را پایین نگه می‌دارد؛ به همین دلیل در سیستم‌های تعاملی محبوب است."
        },
        {
          "q": "برای رفع مشکل گرسنگی (Starvation) در زمان‌بندی اولویتی از چه روشی استفاده می‌کنیم؟",
          "options": [
            "بزرگ کردن کوانتوم زمانی",
            "پیر شدن (Aging) یعنی افزایش تدریجی اولویت با گذشت زمان انتظار",
            "تبدیل به FCFS",
            "حذف فرایندهای کم‌اولویت"
          ],
          "answer": 1,
          "explanation": "Aging اولویت فرایندهای منتظر را کم‌کم بالا می‌برد تا بالاخره نوبتشان برسد و گرسنه نمانند."
        },
        {
          "q": "اگر اندازهٔ کوانتوم زمانی در Round Robin بیش از اندازه بزرگ انتخاب شود، این الگوریتم به کدام الگوریتم شبیه می‌شود؟",
          "options": [
            "SJF",
            "FCFS",
            "مینی‌ماکس",
            "اولویت با Aging"
          ],
          "answer": 1,
          "explanation": "وقتی کوانتوم خیلی بزرگ باشد، هر فرایند تا پایان کارش اجرا می‌شود و عملاً نوبتی/صفی می‌شود؛ یعنی رفتار شبیه FCFS پیدا می‌کند."
        }
      ],
      "tags": [
        "زمان‌بندی CPU",
        "SJF",
        "Round Robin",
        "صف آماده"
      ]
    },
    {
      "id": "ai-3",
      "subjectId": "ai",
      "week": 8,
      "order": 3,
      "title": "مسئله‌حل و جست‌وجو در هوش مصنوعی",
      "subtitle": "BFS، DFS، هیوریستیک، A* و مینی‌ماکس — همه با مثال گشتن در یک ساختمان.",
      "minutes": 14,
      "objectives": [
        "فضای حالت و اجزای یک مسئلهٔ جست‌وجو را نام ببری",
        "تفاوت BFS و DFS را از نظر ساختار داده، حافظه و کوتاه‌ترین مسیر بگویی",
        "نقش هیوریستیک و الگوریتم A* را توضیح بدهی",
        "ایدهٔ مینی‌ماکس و هرس آلفا-بتا را بفهمی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "یکی از قدیمی‌ترین و مهم‌ترین کارهای هوش مصنوعی «حل مسئله» است: وقتی جواب را نمی‌دانیم، اما می‌توانیم جواب‌های ممکن را یکی‌یکی امتحان کنیم. برای این کار مسئله را شبیه یک نقشه یا هزارتو مدل می‌کنیم و در آن می‌گردیم."
        },
        {
          "type": "h",
          "text": "فضای حالت (State Space)"
        },
        {
          "type": "list",
          "items": [
            "**حالت (State):** یک وضعیت از مسئله؛ مثلاً یک چیدمان خاص از مهره‌های پازل.",
            "**حالت شروع (Initial State):** وضعیتی که از آن شروع می‌کنیم.",
            "**حالت هدف (Goal State):** وضعیتی که می‌خواهیم به آن برسیم.",
            "**عمل (Action) و هزینهٔ مسیر (Path Cost):** هر جابه‌جایی از یک حالت به حالت بعدی؛ گاهی هر قدم هزینه‌ای دارد.",
            "**فضای حالت:** مجموعهٔ همهٔ حالت‌ها و مسیرهای بین آن‌ها؛ درست مثل نقشهٔ همهٔ اتاق‌ها و راهروهای یک ساختمان."
          ]
        },
        {
          "type": "analogy",
          "title": "گشتن در یک ساختمان ناآشنا",
          "text": "تصور کن کلیدت را در یک ساختمان بزرگ جا گذاشته‌ای. هر اتاق یک «حالت» است و هر در، یک «عمل». راهبرد گشتن تو همان «الگوریتم جست‌وجو» است."
        },
        {
          "type": "h",
          "text": "جست‌وجوی کورکورانه (Uninformed Search)"
        },
        {
          "type": "p",
          "text": "در این روش‌ها هیچ سرنخی از «کجای ساختمان به هدف نزدیک‌تر است» نداریم؛ فقط می‌گردیم. دو الگوریتم پایه: **BFS** و **DFS**."
        },
        {
          "type": "list",
          "items": [
            "**جست‌وجوی سطح‌اول (Breadth-First Search — BFS):** با یک **صف (Queue)** کار می‌کند. اول همهٔ همسایه‌های حالت شروع را بررسی می‌کند، بعد همسایه‌های همسایه‌ها و همین‌طور سطح‌به‌سطح جلو می‌رود. اگر هزینهٔ همهٔ قدم‌ها برابر باشد، اولین جوابی که پیدا می‌کند **کوتاه‌ترین مسیر** است؛ اما چون همهٔ سطح‌های قبلی را در حافظه نگه می‌دارد، **حافظهٔ زیادی** مصرف می‌کند.",
            "**جست‌وجوی عمق‌اول (Depth-First Search — DFS):** با یک **پشته (Stack)** کار می‌کند. تا ته یک شاخه می‌رود و وقتی به بن‌بست خورد برمی‌گردد. **حافظهٔ کمی** لازم دارد، ولی ممکن است در یک شاخهٔ بسیار عمیق یا بی‌پایان گیر کند و **کوتاه‌ترین مسیر را تضمین نمی‌کند**."
          ]
        },
        {
          "type": "table",
          "head": [
            "ویژگی",
            "BFS (سطح‌اول)",
            "DFS (عمق‌اول)"
          ],
          "rows": [
            [
              "ساختار داده",
              "صف (Queue)",
              "پشته (Stack) — یا بازگشت (Recursion)"
            ],
            [
              "ترتیب بررسی",
              "سطح‌به‌سطح",
              "شاخه به شاخه تا انتها"
            ],
            [
              "حافظه",
              "زیاد",
              "کم"
            ],
            [
              "کوتاه‌ترین مسیر",
              "بله (اگر هزینهٔ قدم‌ها برابر باشد)",
              "خیر، تضمین نمی‌کند"
            ],
            [
              "خطر",
              "انفجار حافظه",
              "گیر کردن در شاخهٔ عمیق یا بی‌پایان"
            ]
          ]
        },
        {
          "type": "h",
          "text": "جست‌وجوی آگاهانه (Informed) و هیوریستیک (Heuristic)"
        },
        {
          "type": "p",
          "text": "اگر یک سرنخ داشته باشیم خیلی سریع‌تر می‌رسیم. **هیوریستیک (Heuristic)** یک تخمین هوشمندانه است: «حدس می‌زنم از این حالت چقدر تا هدف مانده». مثل بوی غذا در راهروی ساختمان که به تو می‌گوید کدام راه احتمالاً زودتر به آشپزخانه می‌رسد. هیوریستیک خوب محاسبه را سریع‌تر می‌کند، ولی همیشه «حدس» است، نه یقین."
        },
        {
          "type": "p",
          "text": "**الگوریتم اِی‌ستاره (A* Search):** در هر حالت دو چیز را با هم در نظر می‌گیرد: **هزینه‌ای که تا اینجا پرداخته‌ای** + **تخمین هیوریستیک تا هدف**. از میان گزینه‌های پیش رو، آن را انتخاب می‌کند که مجموع این دو کمتر باشد. اگر هیوریستیک هرگز بیش از واقع تخمین نزند (به آن هیوریستیک مجاز یا قابل قبول می‌گویند)، A* مسیر بهینه را پیدا می‌کند. به همین دلیل A* محبوب‌ترین الگوریتم جست‌وجوی آگاهانه در کنکور است."
        },
        {
          "type": "h",
          "text": "بازی‌های دو نفره: مینی‌ماکس (Minimax) و هرس آلفا-بتا"
        },
        {
          "type": "p",
          "text": "در بازی‌هایی مثل شطرنج یا دوز، فقط ما تصمیم نمی‌گیریم؛ حریف هم با هوش خودش بازی می‌کند. **درخت بازی (Game Tree)** همهٔ حرکت‌های ممکن هر دو طرف را نشان می‌دهد. **مینی‌ماکس (Minimax)** فرض می‌کند هر دو بازیکن عاقل‌اند: من دنبال بیشترین امتیاز خودم هستم (Max) و حریف دنبال کمترین امتیاز من (Min). پس هر طرف بهترین حرکت خودش را انتخاب می‌کند."
        },
        {
          "type": "p",
          "text": "**هرس آلفا-بتا (Alpha-Beta Pruning):** وقتی در حال بررسی درخت بازی هستیم و می‌بینیم ادامهٔ یک شاخه دیگر نمی‌تواند نتیجه را عوض کند، همان شاخه را رها می‌کنیم و معطلش نمی‌شویم. مثل این است که وسط چیدن مهره‌ها ببینی حریف در چند حرکت برنده می‌شود و ادامهٔ آن بازی را بررسی نکنی. این هرس، همان نتیجهٔ مینی‌ماکس را می‌دهد ولی با بررسی شاخه‌های کمتر و سرعت بیشتر."
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "BFS = صف = کوتاه‌ترین مسیر (با هزینهٔ برابر) = حافظهٔ زیاد. DFS = پشته = حافظهٔ کم = بدون تضمین کوتاه‌ترین. A* = هزینهٔ تا اینجا + هیوریستیک. مینی‌ماکس = بازی دو نفرهٔ عاقلانه. آلفا-بتا = هرس درخت بازی بدون تغییر نتیجه."
        }
      ],
      "terms": [
        {
          "fa": "فضای حالت",
          "en": "State Space",
          "meaning": "مجموعهٔ همهٔ حالت‌ها و عمل‌های یک مسئله؛ نقشه‌ای که در آن جست‌وجو می‌کنیم."
        },
        {
          "fa": "جست‌وجوی سطح‌اول",
          "en": "Breadth-First Search (BFS)",
          "meaning": "جست‌وجو با صف، سطح‌به‌سطح؛ در گراف بدون وزن کوتاه‌ترین مسیر را پیدا می‌کند."
        },
        {
          "fa": "جست‌وجوی عمق‌اول",
          "en": "Depth-First Search (DFS)",
          "meaning": "جست‌وجو با پشته که تا ته یک شاخه می‌رود؛ حافظهٔ کم ولی بدون تضمین بهینگی."
        },
        {
          "fa": "هیوریستیک",
          "en": "Heuristic",
          "meaning": "تخمین آگاهانهٔ فاصلهٔ باقی‌مانده تا هدف که جست‌وجو را هدفمندتر می‌کند."
        },
        {
          "fa": "الگوریتم اِی‌ستاره",
          "en": "A* Search",
          "meaning": "جست‌وجوی آگاهانه که هزینهٔ طی‌شده را با هیوریستیک تا هدف ترکیب می‌کند."
        },
        {
          "fa": "مینی‌ماکس",
          "en": "Minimax",
          "meaning": "الگوریتم تصمیم‌گیری در بازی‌های دو نفره با فرض اینکه هر دو بازیکن بهترین حرکت خود را انجام می‌دهند."
        },
        {
          "fa": "هرس آلفا-بتا",
          "en": "Alpha-Beta Pruning",
          "meaning": "حذف شاخه‌های بی‌فایدهٔ درخت بازی بدون تغییر نتیجهٔ مینی‌ماکس."
        }
      ],
      "goldenPoints": [
        "مسئلهٔ جست‌وجو = حالت شروع + حالت هدف + عمل‌ها + فضای حالت.",
        "BFS با صف: سطح‌به‌سطح، کوتاه‌ترین مسیر در گراف بدون وزن، حافظهٔ زیاد.",
        "DFS با پشته: تا انتهای شاخه، حافظهٔ کم، بدون تضمین کوتاه‌ترین مسیر.",
        "هیوریستیک = تخمین فاصله تا هدف؛ جست‌وجوی آگاهانه را هدفمند می‌کند.",
        "A* = هزینهٔ تا اینجا + هیوریستیک؛ اگر هیوریستیک مجاز باشد بهینه است.",
        "مینی‌ماکس برای بازی دو نفره؛ هرس آلفا-بتا سرعت را بیشتر می‌کند بدون تغییر جواب."
      ],
      "flashcards": [
        {
          "front": "اجزای اصلی یک مسئلهٔ جست‌وجو در هوش مصنوعی را نام ببر.",
          "back": "حالت شروع، حالت هدف، عمل‌ها (و هزینهٔ مسیر) و فضای حالت (همهٔ حالت‌ها و مسیرها)."
        },
        {
          "front": "BFS از چه ساختار داده‌ای استفاده می‌کند و چه ویژگی‌ای دارد؟",
          "back": "از صف (Queue)؛ سطح‌به‌سطح پیش می‌رود، در گراف با هزینهٔ برابر کوتاه‌ترین مسیر را می‌یابد ولی حافظهٔ زیادی می‌خواهد."
        },
        {
          "front": "DFS از چه ساختار داده‌ای استفاده می‌کند و مشکلش چیست؟",
          "back": "از پشته (Stack)؛ تا ته یک شاخه می‌رود، حافظهٔ کم می‌خواهد ولی کوتاه‌ترین مسیر را تضمین نمی‌کند و ممکن است در شاخهٔ بی‌پایان گیر کند."
        },
        {
          "front": "هیوریستیک (Heuristic) یعنی چه؟",
          "back": "یک تخمین هوشمندانه از فاصلهٔ باقی‌مانده تا هدف؛ حدس است ولی جست‌وجو را هدفمند و سریع‌تر می‌کند."
        },
        {
          "front": "الگوریتم A* بر چه اساسی گزینهٔ بعدی را انتخاب می‌کند؟",
          "back": "مجموع «هزینه‌ای که تا اینجا پرداخته» و «تخمین هیوریستیک تا هدف» را در نظر می‌گیرد و کمترین مجموع را انتخاب می‌کند؛ با هیوریستیک مجاز، بهینه است."
        },
        {
          "front": "مینی‌ماکس و هرس آلفا-بتا چه ربطی دارند؟",
          "back": "مینی‌ماکس درخت بازی دو نفره را با فرض بازی عاقلانهٔ هر دو طرف بررسی می‌کند؛ هرس آلفا-بتا شاخه‌های بی‌فایده را حذف می‌کند تا همان نتیجه سریع‌تر به دست آید."
        }
      ],
      "quiz": [
        {
          "q": "کدام الگوریتم جست‌وجو از «صف (Queue)» استفاده می‌کند؟",
          "options": [
            "DFS",
            "BFS",
            "مینی‌ماکس",
            "الگوریتم K-Means"
          ],
          "answer": 1,
          "explanation": "BFS سطح‌به‌سطح پیش می‌رود؛ حالت‌های هم‌سطح را در صف نگه می‌دارد تا اول همهٔ نزدیک‌ها بررسی شوند. DFS از پشته استفاده می‌کند."
        },
        {
          "q": "در یک گراف که همهٔ یال‌ها هزینهٔ برابر دارند، کدام گزینه کوتاه‌ترین مسیر را تضمین می‌کند؟",
          "options": [
            "DFS",
            "BFS",
            "جست‌وجوی نمادین",
            "خوشه‌بندی"
          ],
          "answer": 1,
          "explanation": "BFS اول همهٔ حالت‌های یک قدمی، بعد دو قدمی و ... را می‌بیند؛ پس اولین بار که به هدف برسد، با کمترین تعداد قدم رسیده است."
        },
        {
          "q": "کدام جمله دربارهٔ DFS درست است؟",
          "options": [
            "همیشه کوتاه‌ترین مسیر را پیدا می‌کند",
            "حافظهٔ زیادی نسبت به BFS مصرف می‌کند",
            "از پشته استفاده می‌کند و ممکن است در شاخهٔ عمیق گیر کند",
            "بدون هیوریستیک کار نمی‌کند"
          ],
          "answer": 2,
          "explanation": "DFS با پشته (یا بازگشت) تا انتهای یک شاخه می‌رود؛ حافظهٔ کمی می‌خواهد ولی کوتاه‌ترین مسیر را تضمین نمی‌کند و خطر گیر کردن در شاخهٔ عمیق یا بی‌پایان دارد."
        },
        {
          "q": "در الگوریتم A*، کدام دو مقدار با هم ترکیب می‌شوند؟",
          "options": [
            "تعداد گره‌ها و تعداد یال‌ها",
            "هزینهٔ طی‌شده تا حالت فعلی و تخمین هیوریستیک تا هدف",
            "زمان اجرا و حافظهٔ مصرفی",
            "دو هیوریستیک متفاوت"
          ],
          "answer": 1,
          "explanation": "A* برای هر حالت مجموع «هزینهٔ مسیر تا اینجا» و «تخمین باقی‌مانده تا هدف (هیوریستیک)» را می‌سنجد و گزینهٔ کم‌هزینه‌تر را جلو می‌اندازد."
        },
        {
          "q": "هدف «هرس آلفا-بتا» در درخت بازی چیست؟",
          "options": [
            "تغییر نتیجهٔ مینی‌ماکس به نفع بازیکن اول",
            "کاهش تعداد شاخه‌های بررسی‌شده بدون تغییر نتیجه",
            "جایگزین کردن هیوریستیک با جست‌وجوی کورکورانه",
            "افزودن تصادفی‌بودن به بازی"
          ],
          "answer": 1,
          "explanation": "هرس آلفا-بتا شاخه‌هایی را که دیگر روی نتیجه اثر ندارند کنار می‌گذارد؛ همان جواب مینی‌ماکس را می‌دهد ولی سریع‌تر."
        }
      ],
      "tags": [
        "جست‌وجوی کورکورانه",
        "A*",
        "تابع مکاشفه‌ای",
        "BFS و DFS"
      ]
    },
    {
      "id": "prog-5",
      "subjectId": "prog",
      "week": 9,
      "order": 5,
      "title": "آرایه‌ها، رشته‌ها و اشاره‌گرها در C",
      "subtitle": "آرایه از اندیس صفر تا حافظهٔ پیوسته، رشتهٔ C با \\0، اشاره‌گر و رابطه‌اش با آرایه و محاسبات اشاره‌گر.",
      "minutes": 18,
      "tags": [
        "آرایه",
        "اشاره‌گر",
        "رشته",
        "sizeof"
      ],
      "objectives": [
        "آرایه را تعریف و مقداردهی کنی و اندیس‌های آن را درست حساب کنی",
        "رشتهٔ C را بشناسی و تفاوت sizeof و strlen را بگویی",
        "مفهوم اشاره‌گر، عملگرهای & و * و NULL را توضیح بدهی",
        "رابطهٔ آرایه و اشاره‌گر و اثر پارامتر آرایه در تابع را بفهمی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "وقتی بخواهیم به‌جای ۱۰۰ متغیر جدا، صد عدد را در کنار هم نگه داریم، از **آرایه (Array)** استفاده می‌کنیم: مجموعه‌ای از متغیرهای هم‌نوع در حافظهٔ پیوسته که با یک نام و اندیس دسترسی دارند. در C اندیس آرایه از **۰** شروع می‌شود: آرایهٔ `int a[5]` پنج خانه دارد: a[0] تا a[4]."
        },
        {
          "type": "code",
          "text": "int a[5] = {10, 20, 30, 40, 50};\nprintf(\"%d\", a[2]);  /* 30 */\n/* a[0]=10, a[1]=20, a[2]=30, a[3]=40, a[4]=50 */"
        },
        {
          "type": "p",
          "text": "در حافظه، خانه‌های آرایه پشت سر هم‌اند. اگر `a` از آدرس ۱۰۰۰ شروع شود و `int` چهار بایت باشد: a[0] در ۱۰۰۰، a[1] در ۱۰۰۴، a[2] در ۱۰۰۸ و … . اندیس‌گذاری اشتباه (مثلاً a[5] برای آرایهٔ ۵تایی) از محدودهٔ آرایه بیرون می‌زند و **رفتار نامشخص (Undefined Behavior)** دارد."
        },
        {
          "type": "h",
          "text": "رشته‌ها در C"
        },
        {
          "type": "p",
          "text": "در C نوع رشته‌ای جدا وجود ندارد: رشته همان **آرایه‌ای از char** است که با یک کاراکتر تهی **`\\0` (نال)** پایان می‌یابد. پس رشتهٔ \"سلام\" (چهار حرف) در حافظه ۵ خانه می‌خواهد (چهار حرف + نال). توابع `string.h` مثل `strlen` طول واقعی (بدون نال)، `strcpy` کپی، `strcmp` مقایسه و `strcat` چسباندن را انجام می‌دهند."
        },
        {
          "type": "list",
          "items": [
            "`char s[] = \"abc\";` → در حافظه: 'a'، 'b'، 'c'، '\\0'؛ `sizeof(s)` = ۴ ولی `strlen(s)` = ۳.",
            "`char s[10] = \"abc\";` → ظرفیت ۱۰، `sizeof`=۱۰ ولی `strlen`=۳.",
            "مقایسهٔ رشته‌ها با `==` مقایسهٔ آدرس است نه محتوا! باید از `strcmp(a,b) == 0` استفاده کنی.",
            "رشته‌ها را با `%s` در printf چاپ می‌کنیم؛ در scanf هم بدون & می‌نویسیم: `scanf(\"%s\", s)` چون نام آرایه خودش آدرس است."
          ]
        },
        {
          "type": "h",
          "text": "اشاره‌گر (Pointer)"
        },
        {
          "type": "p",
          "text": "هر متغیر در حافظه یک **آدرس** دارد. **اشاره‌گر** متغیری است که به‌جای مقدار، آدرس متغیر دیگری را نگه می‌دارد. دو عملگر کلیدی: `&x` یعنی «آدرس x» و `*p` یعنی «مقدار خانه‌ای که p به آن اشاره می‌کند» (باز کردن ارجاع / Dereference). تعریف: `int *p = &x;`. اشاره‌گر تهی `NULL` به هیچ‌جا اشاره نمی‌کند و باید قبل از استفاده مقدار بگیرد؛ استفاده از اشاره‌گر NULL خطای جدی است."
        },
        {
          "type": "code",
          "text": "int x = 10;\nint *p = &x;      /* p آدرس x را دارد */\nprintf(\"%d\", *p); /* 10 */\n*p = 25;          /* x هم 25 می‌شود */\nint **pp = &p;    /* اشاره‌گر به اشاره‌گر */"
        },
        {
          "type": "p",
          "text": "**رابطهٔ آرایه و اشاره‌گر:** نام آرایه در بیشتر عبارت‌ها به آدرس خانهٔ اول آن تبدیل می‌شود، پس `a[i]` معادل `*(a + i)` است. در محاسبات اشاره‌گر، اگر `p` به `int` اشاره کند و `p++` کنی، آدرسش ۴ بایت (اندازهٔ int) جلو می‌رود نه ۱ بایت! به همین دلیل `*(p+2)` خانهٔ دوم بعد از p را می‌دهد. وقتی آرایه را به تابع می‌فرستیم، در واقع آدرسش فرستاده می‌شود؛ پس تغییر در تابع روی آرایهٔ اصلی اثر می‌گذارد (برخلاف متغیر ساده)."
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "چهار چیزی که باید مثل آب خوردن بلد باشی: ۱) `sizeof` برای آرایهٔ char کل ظرفیت (با نال) را می‌دهد ولی `strlen` تعداد کاراکترهای قبل از نال. ۲) `a[i] == *(a+i)` و `&a[i] == a+i`. ۳) `p++` به اندازهٔ sizeof نوعی که p به آن اشاره می‌کند جلو می‌رود. ۴) آرایهٔ char را با `==` مقایسه نکن؛ `strcmp`. همچنین اگر `int a[3][4]` باشد، `sizeof(a)` = ۱۲×۴ = ۴۸ بایت (در int ۴ بایتی) و `a[1][2]` در محل `a + 1*4 + 2` قرار دارد."
        },
        {
          "type": "note",
          "text": "آرایه‌های دوبعدی در C در واقع آرایه‌ای از آرایه‌ها هستند و در حافظه سطری چیده می‌شوند (ردیف اول کامل، بعد ردیف دوم…). به همین دلیل در پیمایش ماتریسی، حلقهٔ ردیف بیرون و ستون داخل، دسترسی به حافظه را پیوسته و سریع‌تر می‌کند."
        }
      ],
      "terms": [
        {
          "fa": "آرایه",
          "en": "Array",
          "meaning": "مجموعه‌ای از عناصر هم‌نوع در حافظهٔ پیوسته با یک نام و اندیس از صفر."
        },
        {
          "fa": "اشاره‌گر",
          "en": "Pointer",
          "meaning": "متغیری که آدرس یک متغیر دیگر را در خود نگه می‌دارد."
        },
        {
          "fa": "باز کردن ارجاع",
          "en": "Dereference (*)",
          "meaning": "دسترسی به مقدار خانه‌ای که اشاره‌گر به آن اشاره می‌کند."
        },
        {
          "fa": "کاراکتر تهی",
          "en": "Null Terminator (\\0)",
          "meaning": "کاراکتر پایانی رشته‌های C با کد ۰ که نشان می‌دهد رشته تمام شده است."
        },
        {
          "fa": "اشاره‌گر تهی",
          "en": "NULL Pointer",
          "meaning": "اشاره‌گری که به هیچ آدرس معتبری اشاره نمی‌کند؛ استفاده از آن خطاست."
        }
      ],
      "goldenPoints": [
        "اندیس آرایه از ۰ شروع می‌شود؛ دسترسی بیرون از محدوده = رفتار نامشخص.",
        "رشتهٔ C = آرایهٔ char + \\0 در پایان.",
        "sizeof آرایهٔ char ظرفیت کل؛ strlen طول بدون نال.",
        "a[i] = *(a+i)؛ p++ به اندازهٔ sizeof(نوع) جلو می‌رود.",
        "پارامتر آرایه در تابع آدرس است، پس تغییر در تابع روی آرایهٔ اصلی اثر دارد."
      ],
      "flashcards": [
        {
          "front": "برای `char s[] = \"abc\";` مقدار sizeof و strlen چقدر است؟",
          "back": "sizeof برابر ۴ (سه حرف + نال) و strlen برابر ۳."
        },
        {
          "front": "رابطهٔ a[i] با اشاره‌گر چیست؟",
          "back": "a[i] معادل *(a + i) است؛ نام آرایه آدرس خانهٔ اول است."
        },
        {
          "front": "عملگر & و * چه کاری می‌کنند؟",
          "back": "&x آدرس x را می‌دهد؛ *p مقدار خانه‌ای را که p به آن اشاره می‌کند برمی‌گرداند."
        },
        {
          "front": "اگر p به int اشاره کند و p++ کنیم، آدرس چند بایت جلو می‌رود؟",
          "back": "به اندازهٔ sizeof(int) که معمولاً ۴ بایت است، نه ۱ بایت."
        },
        {
          "front": "چرا مقایسهٔ دو رشته با == در C اشتباه است؟",
          "back": "چون == آدرس دو آرایه را مقایسه می‌کند نه محتوایشان؛ باید از strcmp استفاده کرد."
        },
        {
          "front": "آرایهٔ `int a[2][3]` چند عضو دارد و چطور در حافظه چیده می‌شود؟",
          "back": "۶ عضو دارد و سطری (ردیفی) ذخیره می‌شود: ردیف ۰ سه عضو، بعد ردیف ۱ سه عضو."
        }
      ],
      "quiz": [
        {
          "q": "برای آرایهٔ `int a[6]` آخرین اندیس معتبر کدام است؟",
          "options": [
            "۶",
            "۵",
            "۷",
            "۰"
          ],
          "answer": 1,
          "explanation": "اندیس‌ها از ۰ شروع می‌شوند: a[0] تا a[5]؛ اندیس ۶ بیرون از محدوده است."
        },
        {
          "q": "برای `char s[10] = \"hello\";` حاصل strlen(s) و sizeof(s) به‌ترتیب چیست؟",
          "options": [
            "۵ و ۱۰",
            "۶ و ۱۰",
            "۵ و ۵",
            "۱۰ و ۵"
          ],
          "answer": 0,
          "explanation": "strlen طول واقعی بدون نال است (۵) ولی sizeof کل ظرفیت آرایه را می‌دهد (۱۰)."
        },
        {
          "q": "عبارت `*(a + 2)` معادل کدام است؟",
          "options": [
            "a[2]",
            "a[3]",
            "a[0] + 2",
            "آدرس خانهٔ دوم"
          ],
          "answer": 0,
          "explanation": "نام آرایه آدرس خانهٔ اول است و جمع با ۲ به خانهٔ سوم اشاره می‌کند؛ پس *(a+2) همان a[2] است."
        },
        {
          "q": "اگر `int x = 5; int *p = &x; *p = 8;` چه می‌شود؟",
          "options": [
            "x همچنان ۵ می‌ماند",
            "x برابر ۸ می‌شود",
            "خطای کامپایل",
            "p برابر ۸ می‌شود"
          ],
          "answer": 1,
          "explanation": "p به x اشاره می‌کند و *p مقدار x است؛ انتساب *p=8 مقدار x را ۸ می‌کند."
        },
        {
          "q": "تفاوت پیمایش آرایه در تابع با متغیر ساده چیست؟",
          "options": [
            "آرایه کپی می‌شود",
            "آرایه با آدرس فرستاده می‌شود و تغییر در تابع روی آرایهٔ اصلی اثر دارد",
            "هیچ فرقی ندارد",
            "فقط آرایه‌های int این‌طورند"
          ],
          "answer": 1,
          "explanation": "نام آرایه به آدرس تبدیل می‌شود، پس تابع روی همان حافظهٔ اصلی کار می‌کند؛ متغیر ساده به‌صورت مقداری کپی می‌شود."
        }
      ]
    },
    {
      "id": "logic-5",
      "subjectId": "logic",
      "week": 9,
      "order": 5,
      "title": "حساب دودویی و مدارهای جمع‌کننده",
      "subtitle": "نیم‌جمع، جمع کامل، جمع‌کنندهٔ موجی و پیش‌نگر (CLA)، تفریق با مکمل ۲ و سرریز — پایهٔ ALU.",
      "minutes": 17,
      "tags": [
        "نیم‌جمع",
        "جمع کامل",
        "مکمل ۲",
        "ALU"
      ],
      "objectives": [
        "جدول درستی و رابطه‌های نیم‌جمع و جمع کامل را بنویسی",
        "تفاوت جمع‌کنندهٔ موجی (Ripple) و پیش‌نگر (Carry-Lookahead) را توضیح بدهی",
        "جمع و تفریق دودویی با مکمل ۲ را انجام بدهی",
        "سرریز (Overflow) را در جمع اعداد علامت‌دار تشخیص بدهی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "پردازنده برای جمع و تفریق، مدارهای مخصوصی دارد که از گیت‌های منطقی ساخته شده‌اند. اگر این مدارها را خوب بفهمی، هم سؤال‌های مدار منطقی و هم بخش‌های ALU و معماری کامپیوتر را راحت‌تر می‌زنی. همه‌چیز با یک جمع سادهٔ دو بیت شروع می‌شود."
        },
        {
          "type": "h",
          "text": "نیم‌جمع‌کننده (Half Adder)"
        },
        {
          "type": "p",
          "text": "نیم‌جمع دو بیت A و B را جمع می‌کند و دو خروجی دارد: **S (مجموع)** و **C (رقم نقلی / Carry)**. رابطه‌های آن ساده‌اند: `S = A ⊕ B` و `C = A · B`. فقط وقتی هر دو بیت ۱ باشند، نقلی ۱ می‌شود. نیم‌جمع ورودی نقلی ندارد؛ برای همین برای بیت‌های بعدی کافی نیست."
        },
        {
          "type": "table",
          "head": [
            "A",
            "B",
            "نقلی ورودی Cin",
            "S",
            "نقلی خروجی Cout"
          ],
          "rows": [
            [
              "۰",
              "۰",
              "۰",
              "۰",
              "۰"
            ],
            [
              "۰",
              "۰",
              "۱",
              "۱",
              "۰"
            ],
            [
              "۰",
              "۱",
              "۰",
              "۱",
              "۰"
            ],
            [
              "۰",
              "۱",
              "۱",
              "۰",
              "۱"
            ],
            [
              "۱",
              "۰",
              "۰",
              "۱",
              "۰"
            ],
            [
              "۱",
              "۰",
              "۱",
              "۰",
              "۱"
            ],
            [
              "۱",
              "۱",
              "۰",
              "۰",
              "۱"
            ],
            [
              "۱",
              "۱",
              "۱",
              "۱",
              "۱"
            ]
          ]
        },
        {
          "type": "h",
          "text": "جمع‌کنندهٔ کامل (Full Adder)"
        },
        {
          "type": "p",
          "text": "جمع کامل سه ورودی دارد: A، B و نقلی ورودی Cin. دو خروجی دارد: `S = A ⊕ B ⊕ Cin` و `Cout = A·B + Cin·(A ⊕ B)`. هر جمع کامل از دو نیم‌جمع و یک گیت OR ساخته می‌شود: نیم‌جمع اول A و B را جمع می‌کند، نیم‌جمع دوم خروجی S اول را با Cin جمع می‌کند و OR دو نقلی، Cout را می‌سازد."
        },
        {
          "type": "p",
          "text": "**جمع‌کنندهٔ n بیتی موجی (Ripple-Carry):** n جمع کامل را کنار هم می‌گذاریم و Cout هر مرحله به Cin مرحلهٔ بعد می‌رود. ساده است ولی نقلی باید مرحله‌به‌مرحله موج بزند؛ پس تأخیر آن با n زیاد می‌شود. **جمع‌کنندهٔ پیش‌نگر (Carry-Lookahead / CLA):** با محاسبهٔ هم‌زمان روابط generate و propagate، نقلی‌ها را مستقیم از ورودی‌ها می‌سازد تا تأخیر کم شود؛ در عوض گیت بیشتری می‌خواهد. جمع‌کننده‌های سریع پردازنده‌های امروزی از همین ایده (CLA، prefix) استفاده می‌کنند."
        },
        {
          "type": "h",
          "text": "تفریق با مکمل ۲"
        },
        {
          "type": "p",
          "text": "در کامپیوتر برای A − B، عدد B را **مکمل ۲** می‌کنیم (همهٔ بیت‌ها را نقیض و بعد ۱ اضافه می‌کنیم) و با A جمع می‌زنیم: `A − B = A + (B′ + 1)`. مزیتش این است که به مدار تفریق جدا نیازی نداریم؛ همان جمع‌کننده با یک XOR روی ورودی B و Cin=1 کار تفریق را هم انجام می‌دهد. به همین دلیل تفریق‌کننده در ALU تقریباً همان جمع‌کننده است."
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "**تعداد جمع کامل** برای جمع دو عدد n بیتی: n جمع کامل (و اگر Cin بخواهی n+1). **سرریز (Overflow)** فقط در اعداد علامت‌دار معنا دارد: اگر دو عدد هم‌علامت را جمع کنی و نتیجه علامت مخالف بگیرد، سرریز رخ داده (مثلاً ۸ بیتی: ۱۲۷ + ۱ = −۱۲۸). در اعداد بی‌علامت، سرریز همان Cout=1 است. Cin به XOR با Cout را برای تشخیص بهتر به خاطر بسپار: overflow در جمع = Cin_last ⊕ Cout_last."
        },
        {
          "type": "note",
          "text": "برای ضرب، مدارهای ضرب‌کننده (آرایه‌ای یا Booth) از جمع و شیفت استفاده می‌کنند و در معماری Von Neumann، واحد ALU همین جمع‌کننده و تفریق‌کننده را در خود دارد. درس معماری ۱ همین مکمل ۲ و نمایش علامت‌دار را از دید پردازنده ادامه می‌دهد."
        }
      ],
      "terms": [
        {
          "fa": "نیم‌جمع‌کننده",
          "en": "Half Adder",
          "meaning": "مدار جمع دو بیت بدون ورودی نقلی: S=A⊕B و C=A·B."
        },
        {
          "fa": "جمع‌کنندهٔ کامل",
          "en": "Full Adder",
          "meaning": "جمع سه ورودی A، B و Cin؛ S=A⊕B⊕Cin و Cout=AB+Cin(A⊕B)."
        },
        {
          "fa": "جمع‌کنندهٔ موجی",
          "en": "Ripple-Carry Adder",
          "meaning": "زنجیره‌ای از جمع‌کننده‌های کامل که نقلی از هر مرحله به بعدی می‌رود؛ ساده ولی کندتر."
        },
        {
          "fa": "جمع‌کنندهٔ پیش‌نگر",
          "en": "Carry-Lookahead Adder",
          "meaning": "جمع‌کنندهٔ سریع که نقلی‌ها را با گیت بیشتر و به‌صورت مستقیم محاسبه می‌کند."
        },
        {
          "fa": "مکمل ۲",
          "en": "Two’s Complement",
          "meaning": "روش نمایش اعداد علامت‌دار و انجام تفریق با جمع: نقیض بیت‌ها به‌علاوهٔ یک."
        }
      ],
      "goldenPoints": [
        "نیم‌جمع: S = A⊕B و C = A·B؛ ورودی نقلی ندارد.",
        "جمع کامل: S = A⊕B⊕Cin و Cout = A·B + Cin(A⊕B).",
        "جمع کامل = دو نیم‌جمع + یک OR.",
        "تفریق A−B = A + مکمل ۲(B) = A + B′ + 1.",
        "سرریز اعداد علامت‌دار: جمع دو هم‌علامت نتیجه با علامت مخالف؛ معیار Cin_last ⊕ Cout_last."
      ],
      "flashcards": [
        {
          "front": "رابطه‌های نیم‌جمع‌کننده را بنویس.",
          "back": "S = A ⊕ B و C = A · B."
        },
        {
          "front": "برنامهٔ ساخت جمع کامل از نیم‌جمع چیست؟",
          "back": "دو نیم‌جمع + یک گیت OR: نیم‌جمع اول A و B، نیم‌جمع دوم S اول و Cin؛ OR دو نقلی Cout را می‌دهد."
        },
        {
          "front": "تفریق A−B را چطور با جمع انجام می‌دهیم؟",
          "back": "مکمل ۲ عدد B را می‌گیریم (B′ + 1) و با A جمع می‌زنیم: A + B′ + 1."
        },
        {
          "front": "چرا جمع‌کنندهٔ پیش‌نگر سریع‌تر از موجی است؟",
          "back": "چون نقلی‌ها را هم‌زمان و مستقیم از روی ورودی‌ها (با generate و propagate) محاسبه می‌کند و منتظر موج‌زدن نقلی نمی‌ماند؛ در عوض گیت بیشتری مصرف می‌کند."
        },
        {
          "front": "سرریز در جمع ۸ بیتی علامت‌دار را چطور تشخیص می‌دهی؟",
          "back": "اگر دو عدد هم‌علامت باشند و نتیجه علامت مخالف بگیرد؛ معیار مدار: Cin آخرین مرحله ⊕ Cout آخرین مرحله."
        },
        {
          "front": "برای جمع دو عدد ۱۶ بیتی چند جمع‌کنندهٔ کامل لازم است؟",
          "back": "۱۶ جمع کامل (به‌ازای هر بیت یکی)؛ برای ۱۶ بیت + نقلی ورودی ۱۶ جمع کامل کافی است و Cout نهایی خروجی نقلی است."
        }
      ],
      "quiz": [
        {
          "q": "خروجی نیم‌جمع‌کننده برای A=1 و B=1 چیست؟",
          "options": [
            "S=0, C=1",
            "S=1, C=0",
            "S=1, C=1",
            "S=0, C=0"
          ],
          "answer": 0,
          "explanation": "S=A⊕B=1⊕1=0 و C=A·B=1·1=1؛ چون ۱+۱ در دودویی ۱۰ می‌شود (رقم نقلی ۱ و مجموع ۰)."
        },
        {
          "q": "تفریق A−B با مکمل ۲ کدام است؟",
          "options": [
            "A + B",
            "A + B′",
            "A + B′ + 1",
            "A′ + B + 1"
          ],
          "answer": 2,
          "explanation": "مکمل ۲ عدد B برابر B′ + 1 است؛ پس A − B = A + B′ + 1."
        },
        {
          "q": "تفاوت اصلی جمع‌کنندهٔ موجی و پیش‌نگر چیست؟",
          "options": [
            "موجی گیت کمتری دارد ولی تأخیر بیشتری دارد",
            "موجی سریع‌تر است",
            "پیش‌نگر فقط برای یک بیت است",
            "هیچ فرقی ندارند"
          ],
          "answer": 0,
          "explanation": "موجی ساده و کم‌گیت است ولی نقلی مرحله‌به‌مرحله منتقل می‌شود و تأخیر زیاد است؛ پیش‌نگر گیت بیشتر دارد ولی سریع‌تر است."
        },
        {
          "q": "رابطهٔ خروجی مجموع S در جمع کامل کدام است؟",
          "options": [
            "A ⊕ B",
            "A·B·Cin",
            "A ⊕ B ⊕ Cin",
            "A + B + Cin"
          ],
          "answer": 2,
          "explanation": "مجموع سه ورودی با XOR محاسبه می‌شود: S = A ⊕ B ⊕ Cin."
        },
        {
          "q": "در جمع علامت‌دار ۸ بیتی، ۱۲۷ + ۱ چه وضعیتی دارد؟",
          "options": [
            "نتیجه ۱۲۸ صحیح است",
            "سرریز رخ می‌دهد چون نتیجه از بازهٔ مثبت بیرون می‌زند",
            "نقلی رخ نمی‌دهد",
            "نتیجه ۰ می‌شود"
          ],
          "answer": 1,
          "explanation": "بازهٔ مثبت ۸ بیتی تا ۱۲۷ است؛ ۱۲۷+۱ در نمایش علامت‌دار به −۱۲۸ تبدیل می‌شود که علامتش مخالف شده، پس سرریز رخ داده است."
        }
      ]
    },
    {
      "id": "arch-5",
      "subjectId": "arch",
      "week": 9,
      "order": 5,
      "title": "سلسله‌مراتب حافظه، حافظهٔ کش و نگاشت آن",
      "subtitle": "ثبات تا دیسک، اصول حافظهٔ کش، نگاشت مستقیم و مجموعه‌ای، خط کش، Hit/Miss، سیاست نوشتن و حافظهٔ مجازی.",
      "minutes": 18,
      "tags": [
        "حافظه کش",
        "نگاشت کش",
        "سلسله‌مراتب حافظه",
        "TLB"
      ],
      "objectives": [
        "سلسله‌مراتب حافظه را از نظر سرعت، حجم و هزینه توضیح بدهی",
        "انواع نگاشت کش (مستقیم، مجموعه‌ای، کاملاً انجمنی) را مقایسه کنی",
        "ساختار آدرس کش (برچسب، مجموعه، آفست) را تشخیص بدهی و Hit/Miss را حساب کنی",
        "تفاوت write-through و write-back و کار TLB را بگویی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "حافظه‌ای که خیلی سریع باشد گران است و حافظه‌ای که ارزان و حجیم باشد کند است. کامپیوتر این مشکل را با **سلسله‌مراتب حافظه** حل می‌کند: داده‌هایی که همین الان لازم‌اند در حافظهٔ کوچک و سریع (کش و ثبات) نگه داشته می‌شوند و بقیه در حافظهٔ اصلی و دیسک می‌مانند. ایدهٔ اصلی **اصل مکان‌محلی (Locality)** است: برنامه‌ها معمولاً دوباره به همان داده‌ها (مکان‌محلی زمانی) و به داده‌های نزدیک هم (مکان‌محلی مکانی) سر می‌زنند."
        },
        {
          "type": "analogy",
          "title": "میز کار، کمد و انبار",
          "text": "ثبات‌ها مثل چیزهایی هستند که در دستت داری؛ کش مثل کشوی میز کار است که پرکاربردترین کاغذها را در آن می‌گذاری؛ حافظهٔ اصلی (RAM) کمد اتاق است و دیسک، انبار زیرزمین. هر چه از انبار دورتر بروی، آوردن کاغذ طولانی‌تر است؛ پس عاقلانه است پرکاربردها را نزدیک دست نگه داری."
        },
        {
          "type": "table",
          "head": [
            "سطح",
            "نمونه",
            "زمان دسترسی (تقریبی)",
            "حجم",
            "قیمت هر بیت"
          ],
          "rows": [
            [
              "ثبات‌ها",
              "Registers",
              "کمتر از ۱ نانوثانیه",
              "چند صد بایت",
              "بسیار گران"
            ],
            [
              "کش L1",
              "داخل هر هسته",
              "حدود ۱ نانوثانیه",
              "۳۲ تا ۶۴ کیلوبایت",
              "گران"
            ],
            [
              "کش L2 / L3",
              "داخل هسته / مشترک",
              "چند نانوثانیه",
              "چند مگابایت",
              "متوسط"
            ],
            [
              "حافظهٔ اصلی",
              "RAM (DRAM)",
              "ده‌ها نانوثانیه (۱۰۰+ سیکل)",
              "گیگابایت",
              "ارزان‌تر"
            ],
            [
              "حافظهٔ جانبی",
              "SSD / HDD",
              "میکروثانیه تا میلی‌ثانیه",
              "ترابایت",
              "ارزان"
            ]
          ]
        },
        {
          "type": "h",
          "text": "حافظهٔ کش: چطور کار می‌کند؟"
        },
        {
          "type": "p",
          "text": "کش داده‌ها را نه بیت‌به‌بیت، بلکه در **خط کش (Cache Line / Block)** معمولاً ۶۴ بایتی نگه می‌دارد. آدرس حافظه به سه بخش تقسیم می‌شود: **آفست (Offset)** برای انتخاب بایت داخل خط، **ایندکس/مجموعه (Index/Set)** برای انتخاب خانهٔ کش، و **برچسب (Tag)** برای اینکه مطمئن شویم همان آدرس است. اگر برچسب با آدرس درخواستی بخواند و خط معتبر (Valid) باشد، **Hit** داریم (سریع)؛ اگر نخواند، **Miss** است و داده از حافظهٔ پایین‌تر آورده و در کش جایگزین می‌شود."
        },
        {
          "type": "table",
          "head": [
            "نوع نگاشت",
            "ساختار",
            "مزیت",
            "عیب"
          ],
          "rows": [
            [
              "مستقیم (Direct)",
              "هر آدرس فقط در یک خانهٔ مشخص می‌نشیند (Index = Address mod Number_of_Lines)",
              "سخت‌افزار ساده و جست‌وجوی سریع",
              "تعارض زیاد؛ دو آدرس هم‌ایندکس جای هم را تنگ می‌کنند (Conflict Miss)"
            ],
            [
              "کاملاً انجمنی (Fully Associative)",
              "هر خط می‌تواند در هر خانه‌ای از کش قرار بگیرد",
              "کمترین تعارض",
              "جست‌وجو باید همهٔ برچسب‌ها را هم‌زمان مقایسه کند؛ سخت‌افزار گران و پرمصرف"
            ],
            [
              "مجموعه‌ای (Set-Associative) با m راه",
              "کش به مجموعه‌هایی تقسیم می‌شود؛ هر خط در یکی از m خانهٔ مجموعهٔ خودش می‌نشیند (معمولاً ۲ تا ۱۶ راه)",
              "تعادل بین سرعت و تعارض؛ رایج در پردازنده‌ها",
              "کمی پیچیده‌تر از مستقیم"
            ]
          ]
        },
        {
          "type": "steps",
          "items": [
            "اگر کش ۱۶ خط و نگاشت مستقیم باشد، ایندکس ۴ بیت است؛ خط آدرس ۶۴ بایت → آفست ۶ بیت.",
            "آدرس را به سه بخش Tag | Index | Offset تقسیم کن (از راست: آفست، بعد ایندکس، بقیه برچسب).",
            "با ایندکس خانهٔ کش را پیدا کن؛ اگر Valid=1 و Tag با برچسب آدرس برابر بود → Hit؛ وگرنه Miss.",
            "در Miss، خط را از حافظه بیاور و طبق سیاست جایگزینی (LRU، FIFO، تصادفی) جایگزین کن.",
            "در نگاشت m راه، Tag باید با m برچسب مقایسه شود و یکی از راه‌ها انتخاب شود."
          ]
        },
        {
          "type": "p",
          "text": "**سیاست نوشتن:** در **Write-Through** هر نوشتن هم‌زمان در کش و حافظهٔ اصلی انجام می‌شود (ساده، همیشه به‌روز، ولی ترافیک زیاد)؛ در **Write-Back** نوشتن فقط در کش انجام می‌شود و خط اصلاح‌شده با برچسب Dirty فقط وقتی جابه‌جا شد به حافظه برمی‌گردد (سریع‌تر، ولی نیاز به همگام‌سازی). در چند هسته‌ای، سازگاری بین کش‌ها با پروتکل‌های هم‌توانی مثل MESI حفظ می‌شود."
        },
        {
          "type": "h",
          "text": "حافظهٔ مجازی و TLB (پیوند با سیستم‌عامل)"
        },
        {
          "type": "p",
          "text": "حافظهٔ مجازی به هر برنامه نشانی مستقل در فضای آدرس مجازی می‌دهد که با جدول صفحه به آدرس فیزیکی ترجمه می‌شود. برای سریع‌شدن این ترجمه، نتیجهٔ آدرس‌های اخیر در **TLB** (کش کوچک و سریع ترجمهٔ آدرس) ذخیره می‌شود. اگر ترجمه در TLB نبود (TLB Miss) و صفحه در حافظهٔ اصلی هم نبود، **خطای صفحه (Page Fault)** رخ می‌دهد و سیستم‌عامل صفحه را از دیسک می‌آورد."
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "فرمول تقسیم آدرس را یادت باشد: آفست = log2(اندازهٔ خط)، ایندکس = log2(تعداد مجموعه‌ها یا خط‌ها در مستقیم)، برچسب = بقیهٔ بیت‌ها. در نگاشت مستقیم تعداد خانه‌ها = تعداد ایندکس‌ها؛ در m-راه تعداد مجموعه‌ها × m = تعداد کل خطوط کش. سه دلیل Miss: سرد (Cold/Compulsory)، تعارض (Conflict) و ظرفیت (Capacity). کش‌های دستور و داده در سطوح اول معمولاً جدا هستند (هاروارد) تا هم‌زمان بتوانند کار کنند. TLB ترجمهٔ آدرس را کش می‌کند، نه داده را!"
        },
        {
          "type": "note",
          "text": "در شکل سمت چپ، هرم حافظه از ثبات تا دیسک رسم شده و زیر آن ساختار آدرس‌دهی یک کش مجموعه‌ای با خطوط و برچسب نشان داده شده است. حجم کش معمولاً با رابطهٔ `C = S × m × line_size` حساب می‌شود که S تعداد مجموعه‌ها و m تعداد راه‌هاست."
        }
      ],
      "terms": [
        {
          "fa": "خط کش",
          "en": "Cache Line / Block",
          "meaning": "واحد جابه‌جایی داده بین کش و حافظه؛ معمولاً ۳۲ یا ۶۴ بایت."
        },
        {
          "fa": "نگاشت مستقیم",
          "en": "Direct Mapping",
          "meaning": "هر آدرس فقط یک خانهٔ مشخص در کش دارد؛ ساده ولی مستعد تعارض."
        },
        {
          "fa": "مجموعه‌ای",
          "en": "Set-Associative",
          "meaning": "هر آدرس در یکی از چند راه (راه‌های یک مجموعه) می‌نشیند؛ تعادل تعارض و سرعت."
        },
        {
          "fa": "نوشتن بازگشتی",
          "en": "Write-Back",
          "meaning": "نوشتن فقط در کش ثبت و خط Dirty فقط هنگام جابه‌جایی به حافظه برگردانده می‌شود."
        },
        {
          "fa": "گذرگاه ترجمه",
          "en": "TLB",
          "meaning": "کش کوچکی برای نگه‌داشتن آخرین ترجمه‌های آدرس مجازی به فیزیکی."
        }
      ],
      "goldenPoints": [
        "هرچه بالاتر در هرم حافظه: سریع‌تر، گران‌تر، کم‌حجم‌تر.",
        "آدرس کش = Tag | Index/Set | Offset؛ آفست از اندازهٔ خط می‌آید.",
        "مستقیم: تعارض زیاد؛ کاملاً انجمنی: سخت‌افزار گران؛ مجموعه‌ای: رایج و متعادل.",
        "Write-back سریع‌تر ولی به برچسب Dirty نیاز دارد.",
        "TLB ترجمهٔ آدرس را کش می‌کند؛ TLB Miss + نبودن صفحه → Page Fault."
      ],
      "flashcards": [
        {
          "front": "سلسله‌مراتب حافظه را از سریع‌ترین به کندترین نام ببر.",
          "back": "ثبات‌ها ← کش L1 ← کش L2/L3 ← حافظهٔ اصلی (RAM) ← حافظهٔ جانبی (SSD/HDD)."
        },
        {
          "front": "خط کش چیست و معمولاً چند بایت است؟",
          "back": "واحد داده‌ای که بین کش و حافظه جابه‌جا می‌شود و معمولاً ۶۴ بایت است."
        },
        {
          "front": "تفاوت نگاشت مستقیم و مجموعه‌ای؟",
          "back": "در مستقیم هر آدرس فقط یک خانهٔ معین دارد (تعارض زیاد، ساده)؛ در مجموعه‌ای هر آدرس می‌تواند در یکی از m راه مجموعهٔ خود قرار بگیرد (تعارض کمتر، سخت‌افزار کمی پیچیده‌تر)."
        },
        {
          "front": "تفاوت Write-Through و Write-Back؟",
          "back": "در Write-Through هر نوشتن هم در کش و هم در حافظه انجام می‌شود؛ در Write-Back نوشتن فقط در کش انجام می‌شود و خط Dirty هنگام بیرون‌رفتن به حافظه نوشته می‌شود."
        },
        {
          "front": "TLB چیست؟",
          "back": "کش کوچکی برای آخرین ترجمه‌های آدرس مجازی به فیزیکی؛ اگر ترجمه نباشد TLB Miss و در صورت نبودن صفحه Page Fault رخ می‌دهد."
        },
        {
          "front": "سه نوع Miss در کش را نام ببر.",
          "back": "Cold (سرد/نخستین دسترسی)، Conflict (تعارض بر سر یک خانه)، Capacity (ظرفیت کش کم است)."
        }
      ],
      "quiz": [
        {
          "q": "آفست در آدرس کش چگونه تعیین می‌شود؟",
          "options": [
            "بر اساس تعداد مجموعه‌ها",
            "بر اساس اندازهٔ خط کش (log2)",
            "بر اساس اندازهٔ حافظهٔ اصلی",
            "بر اساس تعداد راه‌ها"
          ],
          "answer": 1,
          "explanation": "تعداد بیت‌های آفست = log2(اندازهٔ خط کش)؛ مثلاً برای خط ۶۴ بایتی، ۶ بیت آفست داریم."
        },
        {
          "q": "کدام نوع نگاشت کش سخت‌افزار گران‌تری دارد ولی تعارض کمتری؟",
          "options": [
            "مستقیم",
            "مجموعه‌ای",
            "کاملاً انجمنی",
            "هیچ‌کدام"
          ],
          "answer": 2,
          "explanation": "در کاملاً انجمنی هر خط می‌تواند هر جای کش بنشیند، پس کمترین تعارض را دارد اما برای جست‌وجو باید همهٔ برچسب‌ها با هم مقایسه شوند."
        },
        {
          "q": "در کدام سیاست نوشتن، خط اصلاح‌شده با برچسب Dirty در کش می‌ماند تا بعداً به حافظه نوشته شود؟",
          "options": [
            "Write-Through",
            "Write-Back",
            "Write-Once",
            "Direct Write"
          ],
          "answer": 1,
          "explanation": "در Write-Back نوشتن در کش ثبت می‌شود و خط Dirty فقط هنگام جایگزینی یا بیرون‌رفتن به حافظهٔ اصلی بازنویسی می‌شود."
        },
        {
          "q": "TLB کدام مورد را نگه می‌دارد؟",
          "options": [
            "داده‌های برنامه",
            "ترجمه‌های اخیر آدرس مجازی به فیزیکی",
            "دستورهای برنامه",
            "تنظیمات کش L1"
          ],
          "answer": 1,
          "explanation": "TLB یک کش کوچک برای آدرس‌های ترجمه‌شدهٔ مجازی به فیزیکی است؛ نه داده و نه دستور."
        },
        {
          "q": "کدام گزینه دربارهٔ حافظهٔ کش و حافظهٔ اصلی درست است؟",
          "options": [
            "کش بزرگ‌تر و کندتر است",
            "کش گران‌تر ولی سریع‌تر و کوچک‌تر است",
            "هر دو هم‌اندازه هستند",
            "کش فقط برای داده‌های بزرگ است"
          ],
          "answer": 1,
          "explanation": "کش نزدیک‌ترین سطح به CPU است: کوچک، سریع و گران‌تر از RAM؛ RAM بزرگ‌تر، ارزان‌تر و کندتر است."
        }
      ]
    },
    {
      "id": "dsa-5",
      "subjectId": "dsa",
      "week": 9,
      "order": 5,
      "title": "هیپ، صف اولویت و درخت‌های متوازن AVL",
      "subtitle": "هیپ بیشینه/کمینه در آرایه، درج و حذف O(log n)، چرا ساخت هیپ O(n) است و چرخش‌های AVL.",
      "minutes": 15,
      "objectives": [
        "هیپ بیشینه و کمینه را با شرط آن و نمایش آرایه‌ای توضیح بدهی",
        "درج و حذف در هیپ و پیچیدگی آن‌ها را بدانی",
        "صف اولویت و کاربرد هیپ را بگویی و هرمی‌سازی O(n) را بشناسی",
        "درخت AVL، ضریب تعادل و چهار نوع چرخش را بشناسی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "در درس قبل دیدیم اگر درخت BST کج شود پیچیدگی جست‌وجو به O(n) می‌رسد. دو راه‌حل معروف داریم: اول، ساختمان داده‌ای که همیشه متعادل می‌ماند (**AVL** و درخت‌های سرخ-سیاه)، دوم، **هیپ (Heap)** که شکل کاملی دارد و برای دسترسی سریع به «بزرگ‌ترین/کوچک‌ترین» عضو استفاده می‌شود."
        },
        {
          "type": "analogy",
          "title": "هیپ مثل یک هرم قهرمانی",
          "text": "قوی‌ترین بازیکن (بزرگ‌ترین عضو) همیشه در راس است. هر بازیکن از فرزندان خودش قوی‌تر (یا مساوی) است؛ ولی بین چپ و راست ترتیبی نیست. پس بزرگ‌ترین را داریم، ولی «مرتب» نیست."
        },
        {
          "type": "h",
          "text": "هیپ (Heap): درخت دودویی کامل با شرط هیپ"
        },
        {
          "type": "list",
          "items": [
            "**هیپ بیشینه (Max-Heap):** مقدار هر گره از همهٔ فرزندانش بزرگ‌تر یا مساوی است → ریشه بزرگ‌ترین عضو است.",
            "**هیپ کمینه (Min-Heap):** مقدار هر گره از همهٔ فرزندانش کوچک‌تر یا مساوی است → ریشه کوچک‌ترین عضو است.",
            "**شکل کامل (Complete):** همهٔ سطح‌ها پرند جز آخرین سطح که از چپ پر می‌شود؛ یعنی هیپ همیشه یک درخت کامل است و ارتفاعش O(log n).",
            "**بین فرزندان چپ و راست ترتیبی نیست:** فقط رابطهٔ والد-فرزند مهم است؛ درخت لزوماً مرتب نیست."
          ]
        },
        {
          "type": "h",
          "text": "نمایش هیپ در آرایه (بدون اشاره‌گر!)"
        },
        {
          "type": "p",
          "text": "چون هیپ یک درخت کامل است، می‌شود آن را در یک **آرایه** نگه داشت و رابطهٔ والد-فرزند را با شاخص (اندیس) حساب کرد. با شاخص‌گذاری از ۰:"
        },
        {
          "type": "table",
          "head": [
            "رابطه",
            "فرمول",
            "مثال برای آرایهٔ [50, 30, 40, 10, 20, 35]"
          ],
          "rows": [
            [
              "فرزند چپ گره i",
              "2i + 1",
              "فرزندان گرهٔ ۱ (30): شاخص‌های ۳ و ۴ ← 10 و 20"
            ],
            [
              "فرزند راست گره i",
              "2i + 2",
              "فرزند راست گرهٔ ۲ (40): شاخص ۶ (خالی)؛ فرزند چپش شاخص ۵ (35)"
            ],
            [
              "والد گره i",
              "⌊(i − 1) / 2⌋",
              "والد گرهٔ ۵ (35): ⌊(۵−۱)/۲⌋ = ۲ ← مقدار 40"
            ],
            [
              "ریشه",
              "i = 0",
              "بزرگ‌ترین در Max-Heap: 50"
            ]
          ]
        },
        {
          "type": "note",
          "text": "در کتاب‌هایی که آرایه را از ۱ شماره‌گذاری می‌کنند: فرزندان گرهٔ i می‌شوند 2i و 2i+1 و والد ⌊i/2⌋. همیشه اول ببین آرایه از ۰ شروع می‌شود یا ۱. آرایهٔ مثال یک Max-Heap معتبر است: ۵۰ ≥ ۳۰ و ۴۰؛ ۳۰ ≥ ۱۰ و ۲۰؛ ۴۰ ≥ ۳۵."
        },
        {
          "type": "h",
          "text": "عملیات هیپ و پیچیدگی‌ها"
        },
        {
          "type": "table",
          "head": [
            "عملیات",
            "روش",
            "پیچیدگی"
          ],
          "rows": [
            [
              "خواندن بیشینه/کمینه (Peek)",
              "ریشه (آرایه[۰]) را ببین",
              "O(1)"
            ],
            [
              "درج (Insert)",
              "عضو جدید را به انتهای آرایه اضافه کن (آخرین برگ) و تا وقتی از والدش بزرگ‌تر است با والد عوض کن (Bubble Up / Sift Up)",
              "O(log n)"
            ],
            [
              "حذف بیشینه/کمینه (Extract)",
              "ریشه را بردار، آخرین عضو را به ریشه بیاور و تا وقتی از فرزندان کوچک‌تر است پایین ببر (Heapify Down / Sift Down)",
              "O(log n)"
            ],
            [
              "ساخت هیپ از n عضو",
              "از آخرین گره غیربرگ تا ریشه، Heapify Down (روش پایین-به-بالا)",
              "O(n)"
            ],
            [
              "جست‌وجوی یک مقدار دلخواه",
              "باید همه‌جا بگردی (هیپ BST نیست)",
              "O(n)"
            ],
            [
              "مرتب‌سازی هرمی (Heap Sort)",
              "استخراج مکرر بیشینه n بار؛ ساخت هیپ O(n) + استخراج O(n log n)",
              "O(n log n)"
            ]
          ]
        },
        {
          "type": "steps",
          "items": [
            "**درج مثال:** در Max-Heap آرایهٔ [50, 30, 40, 10, 20, 35] می‌خواهیم ۶۰ را اضافه کنیم: ۶۰ به انتهای آرایه (شاخص ۶، فرزند راست ۴۰) اضافه می‌شود؛ ۶۰ از والدش (۴۰ در شاخص ۲) بزرگ‌تر است ← جابه‌جا می‌شوند؛ حالا والد ۶۰ ریشه (۵۰ در شاخص ۰) است؛ ۶۰ > ۵۰ ← جابه‌جا و ۶۰ ریشه می‌شود. نتیجه: [60, 30, 50, 10, 20, 35, 40].",
            "**حذف بیشینه:** ۶۰ بیرون می‌آید؛ آخرین عضو (۴۰) به ریشه می‌آید ← [40, 30, 50, 10, 20, 35]؛ ۴۰ از بزرگ‌ترین فرزندش (۵۰) کوچک‌تر است ← جابه‌جا ← [50, 30, 40, 10, 20, 35]؛ دوباره بررسی: ۴۰ از فرزندش ۳۵ بزرگ‌تر است و کار تمام است."
          ]
        },
        {
          "type": "h",
          "text": "صف اولویت (Priority Queue)"
        },
        {
          "type": "p",
          "text": "**صف اولویت** صفی است که عضو با **اولویت بیشتر** (یا کمتر) زودتر خارج می‌شود، نه عضو قدیمی‌تر. هیپ بهترین پیاده‌سازی برای آن است: `Push` = درج و `Pop` = حذف بیشینه، هر دو O(log n)، و دیدن بالاترین اولویت O(1). کاربردها: زمان‌بندی وظایف سیستم‌عامل (اولویت فرایندها)، الگوریتم دایکسترا، ادغام فایل‌های مرتب، شبیه‌سازی رخدادها."
        },
        {
          "type": "analogy",
          "title": "صف اولویت مثل اورژانس بیمارستان",
          "text": "بیمار با وضعیت اورژانی زودتر از کسی که صبح آمده دیده می‌شود. صف اولویت «وقتی فرد اورژانسی هست فوری برو سراغش، وگرنه بعدی را ببین». هیپ در آرایه همان صف است که در O(log n) می‌شود عضو اضافه یا حذف کرد."
        },
        {
          "type": "h",
          "text": "درخت متوازن AVL"
        },
        {
          "type": "p",
          "text": "**درخت AVL** (نامش از مخترعان آدلسون-ولسکی و لندیس گرفته شده) یک BST است که با هر درج/حذف، **متوازن نگه داشته می‌شود**. برای هر گره عددی به نام **ضریب تعادل (Balance Factor)** تعریف می‌شود:"
        },
        {
          "type": "code",
          "text": "Balance Factor = height(زیردرخت چپ) − height(زیردرخت راست)\nمقدار مجاز برای هر گره: −1، 0 یا +1"
        },
        {
          "type": "p",
          "text": "اگر بعد از درج یا حذف، ضریب تعادل گرهی از بازهٔ {−۱، ۰، +۱} بیرون بزند (یعنی ۲+ یا ۲−)، با یک یا دو **چرخش (Rotation)** تعادل برقرار می‌شود. چهار حالت داریم:"
        },
        {
          "type": "table",
          "head": [
            "حالت",
            "چه موقع؟",
            "چرخش"
          ],
          "rows": [
            [
              "LL (چپ-چپ)",
              "گره تازه در زیردرخت چپِ فرزند چپ درج شده",
              "یک چرخش راست در گره نامتعادل"
            ],
            [
              "RR (راست-راست)",
              "گره تازه در زیردرخت راستِ فرزند راست",
              "یک چرخش چپ در گره نامتعادل"
            ],
            [
              "LR (چپ-راست)",
              "گره تازه در زیردرخت راستِ فرزند چپ",
              "چرخش چپ در فرزند چپ، بعد چرخش راست در گره"
            ],
            [
              "RL (راست-چپ)",
              "گره تازه در زیردرخت چپِ فرزند راست",
              "چرخش راست در فرزند راست، بعد چرخش چپ در گره"
            ]
          ]
        },
        {
          "type": "p",
          "text": "**مثال LL:** درج ۳۰، ۲۰، ۱۰ در BST معمولی یک زنجیرهٔ چپ می‌سازد؛ گره ۳۰ ضریب تعادل ۲+ دارد (LL). با یک چرخش راست در ۳۰، گره ۲۰ ریشه می‌شود و ۱۰ و ۳۰ فرزندانش می‌شوند؛ ارتفاع از ۲ به ۱ برمی‌گردد."
        },
        {
          "type": "h",
          "text": "حداقل گره‌های یک درخت AVL با ارتفاع h"
        },
        {
          "type": "p",
          "text": "برای اینکه ببینیم AVL با n گره حداکثر چقدر ارتفاع می‌تواند داشته باشد، سؤال را برعکس می‌کنیم: یک AVL با ارتفاع h **حداقل** چند گره دارد؟ اگر ریشه را برداریم، دو زیردرخت با ارتفاع‌های حداکثر h−1 و h−2 داریم (چون ضریب تعادل حداکثر ۱ است). پس:"
        },
        {
          "type": "code",
          "text": "N(0) = 1                  (یک گره)\nN(1) = 2                  (ریشه + یک فرزند)\nN(h) = N(h−1) + N(h−2) + 1\n\nN(2) = 2 + 1 + 1 = 4\nN(3) = 4 + 2 + 1 = 7\nN(4) = 7 + 4 + 1 = 12"
        },
        {
          "type": "list",
          "items": [
            "ارتفاع درخت AVL همیشه O(log n) است؛ چون N(h) به‌طور فیبوناچی رشد می‌کند، h از حدود ۱٫۴۴×log₂n بیشتر نمی‌شود.",
            "جست‌وجو، درج و حذف در AVL همه O(log n) هستند.",
            "AVL سخت‌گیرانه‌تر از درخت سرخ-سیاه متوازن است؛ جست‌وجو سریع‌تر ولی درج/حذف با چرخش‌های بیشتر.",
            "نمونهٔ درخت‌های متعادل دیگر: درخت سرخ-سیاه (Red-Black) و B-Tree (برای ذخیره‌سازی روی دیسک و فایل‌سیستم)."
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "هیپ = درخت دودویی کامل + شرط والد-فرزند؛ در آرایه: فرزندان i ← 2i+1 و 2i+2 (از ۰)؛ والد ← (i−1)/2. درج و حذف O(log n)، خواندن ریشه O(1)، ساخت هیپ از n عضو O(n)، مرتب‌سازی هرمی O(n log n). هیپ BST نیست؛ جست‌وجوی دلخواه در آن O(n). AVL: ضریب تعادل ∈ {−1,0,+1}؛ چهار چرخش LL، RR، LR، RL؛ حداقل گره‌های AVL ارتفاع h: N(0)=1، N(1)=2، N(2)=4، N(3)=7، N(4)=12."
        },
        {
          "type": "note",
          "text": "«کامل (Complete)» را با «پر (Full/Perfect)» اشتباه نگیر: هیپ فقط کامل است (آخرین سطح ممکن است ناقص باشد و از چپ پر شده باشد)، لزوماً کاملِ پر نیست."
        }
      ],
      "terms": [
        {
          "fa": "هیپ بیشینه",
          "en": "Max-Heap",
          "meaning": "درخت دودویی کامل که هر والد از فرزندانش بزرگ‌تر یا مساوی است؛ ریشه بیشینه است."
        },
        {
          "fa": "هیپ کمینه",
          "en": "Min-Heap",
          "meaning": "درخت دودویی کامل که هر والد از فرزندانش کوچک‌تر یا مساوی است؛ ریشه کمینه است."
        },
        {
          "fa": "صف اولویت",
          "en": "Priority Queue",
          "meaning": "صفی که عضو با اولویت بالاتر زودتر خارج می‌شود؛ هیپ پیاده‌سازی کارای آن است."
        },
        {
          "fa": "بالا بردن/پایین بردن",
          "en": "Sift Up / Sift Down",
          "meaning": "جابه‌جایی تدریجی عضو تازه‌درج‌شده یا عضو جابه‌جاشده برای برقراری شرط هیپ."
        },
        {
          "fa": "مرتب‌سازی هرمی",
          "en": "Heap Sort",
          "meaning": "ساخت هیپ و استخراج مکرر بیشینه؛ O(n log n) و درجا."
        },
        {
          "fa": "ضریب تعادل",
          "en": "Balance Factor",
          "meaning": "اختلاف ارتفاع زیردرخت چپ و راست یک گره در AVL؛ باید یکی از −۱، ۰، +۱ باشد."
        },
        {
          "fa": "چرخش",
          "en": "Rotation",
          "meaning": "عملیات محلی برای متعادل کردن دوباره درخت AVL بعد از درج یا حذف."
        },
        {
          "fa": "درخت AVL",
          "en": "AVL Tree",
          "meaning": "درخت جست‌وجوی دودویی خودمتوازن که ارتفاعش همیشه O(log n) است."
        }
      ],
      "goldenPoints": [
        "هیپ = درخت دودویی کامل + شرط والد-فرزند؛ ریشه بیشینه (Max) یا کمینه (Min) است.",
        "در آرایه از ۰: فرزندان i ← 2i+1 و 2i+2؛ والد ← ⌊(i−1)/2⌋. (از ۱: 2i و 2i+1 و ⌊i/2⌋.)",
        "Peek = O(1)؛ درج (Sift Up) و حذف بیشینه (Sift Down) = O(log n)؛ ساخت هیپ = O(n)؛ هرمی‌سازی = O(n log n).",
        "هیپ BST نیست: جست‌وجوی مقدار دلخواه در آن O(n) است.",
        "AVL: ضریب تعادل = ارتفاع چپ − ارتفاع راست ∈ {−1، ۰، +1}؛ چرخش‌های LL، RR، LR، RL.",
        "حداقل گره‌های AVL با ارتفاع h: N(0)=1، N(1)=2، N(2)=4، N(3)=7، N(4)=12 (N(h)=N(h−1)+N(h−2)+1).",
        "در AVL جست‌وجو، درج و حذف همه O(log n) هستند."
      ],
      "flashcards": [
        {
          "front": "هیپ چیست و چه تفاوتی با BST دارد؟",
          "back": "هیپ یک درخت دودویی کامل است که در آن هر والد از فرزندانش بزرگ‌تر (یا کوچک‌تر) است؛ ولی ترتیب چپ/راست ندارد. BST ترتیب همهٔ چپ‌ها را کوچک‌تر و همهٔ راست‌ها را بزرگ‌تر می‌خواهد و برای جست‌وجو است؛ هیپ برای دسترسی سریع به بیشینه/کمینه است و جست‌وجوی دلخواه در آن O(n)."
        },
        {
          "front": "در آرایهٔ هیپ با شاخص‌گذاری از ۰، فرزندان و والد گره i کدام‌اند؟",
          "back": "فرزند چپ 2i+1، فرزند راست 2i+2 و والد ⌊(i−1)/2⌋. (اگر آرایه از ۱ باشد: فرزندان 2i و 2i+1 و والد ⌊i/2⌋.)"
        },
        {
          "front": "درج و حذف بیشینه در هیپ چند مرحله دارد و پیچیدگی‌اش چیست؟",
          "back": "درج: عضو به انتهای آرایه اضافه می‌شود و تا والدش بزرگ‌تر است بالا می‌رود (Sift Up) — O(log n). حذف بیشینه: ریشه برداشته می‌شود، آخرین عضو به ریشه می‌آید و پایین می‌رود (Sift Down) — O(log n)."
        },
        {
          "front": "چرا ساخت هیپ از n عضو O(n) است ولی مرتب‌سازی هرمی O(n log n)؟",
          "back": "ساخت هیپ از پایین به بالا (Heapify روی گره‌های غیربرگ از آخر به ریشه) جمعاً O(n) است؛ ولی مرتب‌سازی هرمی باید n بار بیشینه را استخراج کند و هر استخراج O(log n) است، پس O(n log n)."
        },
        {
          "front": "ضریب تعادل در AVL چیست و چهار نوع چرخش کدام‌اند؟",
          "back": "ضریب تعادل = ارتفاع زیردرخت چپ − ارتفاع زیردرخت راست و باید −۱، ۰ یا +۱ باشد. چهار حالت/چرخش: LL (چرخش راست)، RR (چرخش چپ)، LR (چپ سپس راست)، RL (راست سپس چپ)."
        },
        {
          "front": "حداقل تعداد گره‌های یک درخت AVL با ارتفاع ۳ چقدر است؟",
          "back": "۷ گره: N(0)=1، N(1)=2، N(2)=N(1)+N(0)+1=4، N(3)=N(2)+N(1)+1=4+2+1=7."
        }
      ],
      "quiz": [
        {
          "q": "در یک هیپ بیشینه (Max-Heap)، بزرگ‌ترین عضو در کجای درخت قرار دارد؟",
          "options": [
            "در فرزند چپ ریشه",
            "در آخرین برگ سمت راست",
            "در ریشه (ریشهٔ درخت)",
            "در میانهٔ آرایه"
          ],
          "answer": 2,
          "explanation": "شرط Max-Heap می‌گوید هر والد از فرزندانش بزرگ‌تر یا مساوی است؛ پس با رفتن از هر مسیر به بالا، مقدارها بزرگ‌تر می‌شوند و بزرگ‌ترین عضو همیشه در ریشه است."
        },
        {
          "q": "در نمایش آرایه‌ای هیپ با شاخص‌گذاری از ۰، فرزندان گرهٔ شاخص ۲ کدام شاخص‌ها هستند؟",
          "options": [
            "۴ و ۵",
            "۶ و ۷",
            "۳ و ۴",
            "۵ و ۶"
          ],
          "answer": 3,
          "explanation": "فرزند چپ = 2i+1 = 2×۲+۱ = ۵ و فرزند راست = 2i+2 = ۶. (برادرش یعنی فرزندان گرهٔ ۱ می‌شوند ۳ و ۴.)"
        },
        {
          "q": "حداقل تعداد گره‌های یک درخت AVL با ارتفاع ۳ چند است؟ (ارتفاع درخت تک‌گرهی را ۰ بگیر)",
          "options": [
            "۷",
            "۶",
            "۵",
            "۱۲"
          ],
          "answer": 0,
          "explanation": "رابطهٔ بازگشتی N(h) = N(h−1) + N(h−2) + 1 با N(0)=1 و N(1)=2: N(2)=2+1+1=4 و N(3)=4+2+1=7. (N(4) می‌شد ۷+۴+۱=۱۲.)"
        },
        {
          "q": "مقدار مجاز «ضریب تعادل (Balance Factor)» برای هر گره در درخت AVL چه مقادیری است؟",
          "options": [
            "هر عدد صحیحی",
            "−۱، ۰ یا +۱",
            "فقط ۰",
            "−۲ تا +۲"
          ],
          "answer": 1,
          "explanation": "در AVL اختلاف ارتفاع زیردرخت چپ و راست هر گره باید حداکثر ۱ باشد؛ یعنی ضریب تعادل یکی از −۱، ۰ یا +۱. اگر ۲+ یا ۲− شود، با چرخش تعادل برقرار می‌شود."
        },
        {
          "q": "ساخت هیپ (Heapify) از n عضو و مرتب‌سازی هرمی (Heap Sort) به‌ترتیب چه پیچیدگی‌ای دارند؟",
          "options": [
            "O(n²) و O(n log n)",
            "O(n log n) و O(n)",
            "O(n) و O(n log n)",
            "O(log n) و O(n)"
          ],
          "answer": 2,
          "explanation": "ساخت هیپ با روش پایین-به-بالا (Heapify روی گره‌های غیربرگ از آخر به ریشه) جمعاً O(n) است. اما مرتب‌سازی هرمی n بار بیشینه را استخراج می‌کند و هر استخراج O(log n) است، پس O(n log n)."
        }
      ],
      "tags": [
        "هیپ",
        "صف اولویت",
        "AVL",
        "درخت متوازن"
      ]
    },
    {
      "id": "toc-4",
      "subjectId": "toc",
      "week": 10,
      "order": 4,
      "title": "لم تزریق (Pumping Lemma) و تصمیم‌پذیری زبان‌های منظم",
      "subtitle": "چطور ثابت کنیم زبانی منظم نیست؟ ابزار لم تزریق + خواص بستاری + الگوریتم‌های تصمیم برای DFA.",
      "minutes": 16,
      "tags": [
        "لم تزریق",
        "Pumping Lemma",
        "زبان غیرمنظم",
        "خواص بستاری"
      ],
      "objectives": [
        "ایدهٔ لم تزریق را به زبان ساده توضیح بدهی",
        "با لم تزریق نشان بدهی زبانی مثل 0^n1^n منظم نیست",
        "خواص بستاری زبان‌های منظم را بدانی",
        "بگویی مسائل عضویت، تهی‌بودن و هم‌ارزی برای DFA تصمیم‌پذیرند"
      ],
      "sections": [
        {
          "type": "p",
          "text": "چطور می‌فهمیم زبانی **منظم نیست** و نمی‌شود با هیچ DFA (با هر تعداد حالت) آن را شناخت؟ جواب: **لم تزریق (Pumping Lemma)**. ایدهٔ ساده است: اگر زبانی با DFA ای با n حالت شناخته شود، هر رشتهٔ بلندتر از n در این زبان، وقتی DFA آن را می‌خواند، به‌ناچار به حالتی برمی‌گردد که قبلاً دیده (اصل کبوتری). آن بخش تکراری را می‌توان «پمپ» کرد (چند بار تکرار کرد) و باز رشته باید در زبان بماند."
        },
        {
          "type": "analogy",
          "title": "کبوترها و جعبه‌ها",
          "text": "اگر n+۱ کبوتر در n جعبه باشند، حتماً جعبه‌ای دو کبوتر دارد. در DFA هم اگر رشته‌ای بیش از n نماد داشته باشد، در مسیر خواندنش حتماً حالتی دو بار تکرار می‌شود؛ همان حلقه را می‌توان چند بار رفت و برگشت. اگر بتوانی رشته‌ای در زبان پیدا کنی که این پمپ‌کردن آن را از زبان بیرون بیندازد، آن زبان منظم نیست."
        },
        {
          "type": "h",
          "text": "صورت لم تزریق"
        },
        {
          "type": "p",
          "text": "اگر L زبان منظمی باشد، عددی n (طول پمپ) وجود دارد که برای هر رشتهٔ w در L با |w| ≥ n می‌توان w را به سه بخش `w = xyz` تقسیم کرد به‌طوری که: ۱) |xy| ≤ n، ۲) |y| ≥ ۱ (یعنی y تهی نیست)، ۳) برای هر k ≥ ۰ رشتهٔ `x y^k z` هم در L باشد. نکتهٔ مهم: **n را ما انتخاب نمی‌کنیم**؛ باید حکم برای هر n برقرار باشد. برای اثبات غیرمنظم بودن، برای هر n یک رشتهٔ مناسب انتخاب می‌کنیم و نشان می‌دهیم هر تقسیم‌بندی ممکن را می‌شکنیم."
        },
        {
          "type": "steps",
          "items": [
            "مثال: ثابت کن L = {0^n 1^n | n ≥ 1} منظم نیست.",
            "فرض کن منظم است و طول پمپ آن p باشد.",
            "رشتهٔ w = 0^p 1^p را انتخاب کن (طولش ۲p ≥ p).",
            "طبق لم، w = xyz با |xy| ≤ p؛ پس y فقط از ۰هاست و |y| ≥ ۱.",
            "اگر y را پمپ کنیم (k=۲)، رشتهٔ 0^(p+|y|) 1^p به دست می‌آید که تعداد ۰ها با ۱ها برابر نیست؛ پس در L نیست. تناقض! پس L منظم نیست.",
            "همین الگو برای {a^n b^n}، {0^n 1^n 2^n} (با |xyz|≤p باید y داخل یکی از بلوک‌ها باشد)، رشته‌های با تعداد مساوی a و b و زبان‌های متوازن پرانتز (تا حدی) کار می‌کند."
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "لم تزریق **شرط لازم** برای منظم‌بودن است، نه کافی! اگر زبانی شرط لم را ارضا کرد، نمی‌توان گفت منظم است؛ ولی اگر ارضا نکرد، قطعاً منظم نیست. برای اثبات منظم بودن همیشه DFA/عبارت منظم/NFA بساز. زبان‌هایی مثل {0^k | k مربع کامل} با همین لم (انتخاب 0^(n²)) رد می‌شوند. زبان‌های متناهی همیشه منظم‌اند؛ پس لم تزریق برای آن‌ها مسئله‌ای پیش نمی‌آورد (رشته‌های بلندتر از n ندارند)."
        },
        {
          "type": "h",
          "text": "خواص بستاری و تصمیم‌پذیری زبان‌های منظم"
        },
        {
          "type": "p",
          "text": "خانوادهٔ زبان‌های منظم تحت **اتحاد، اشتراک، مکمل، الحاق، ستاره، معکوس و تفاضل** بسته است (مثلاً مکمل L با پایانی‌کردن حالت‌های غیرپایانی و برعکس در DFA کامل به دست می‌آید). تحت **هم‌نهشتی (Homomorphism) و جای‌گذاری** هم بسته است. اما بستن تحت «نصف‌کردن» (Half: {x | xx ∈ L}) هم بسته است (قضیهٔ نه‌چندان ساده). تصمیم‌پذیری: برای DFA داده‌شده، مسائل **عضویت** (آیا w در L است؟)، **تهی‌بودن** (آیا L=∅؟)، **متناهی‌بودن** (آیا L متناهی است؟) و **هم‌ارزی دو DFA** همه با الگوریتم قطعی (مثلاً پیمایش گراف حالت‌ها) حل شدنی‌اند."
        },
        {
          "type": "note",
          "text": "یک کاربرد مهم: برای اثبات غیرمنظم بودن زبانی که با عملگر ساخته شده، می‌توان از خواص بستاری استفاده کرد (برهان خلف): اگر L غیرمنظم باشد ولی L′ منظم، و L از L′ با یک عمل کار بسته به دست آید، تناقض می‌شود. مثال: {w | تعداد a و b در w برابرند} منظم نیست چون اگر بود، اشتراکش با a*b* یعنی {a^n b^n} باید منظم می‌بود."
        }
      ],
      "terms": [
        {
          "fa": "لم تزریق",
          "en": "Pumping Lemma",
          "meaning": "شرط لازم برای منظم بودن: رشته‌های به‌اندازهٔ کافی بلند دارای بخش تکراری‌شونده y هستند که پمپ‌کردنش رشته را در زبان نگه می‌دارد."
        },
        {
          "fa": "طول پمپ",
          "en": "Pumping Length",
          "meaning": "عدد n در لم؛ معمولاً تعداد حالت‌های DFA یا بزرگ‌تر از آن."
        },
        {
          "fa": "خواص بستاری",
          "en": "Closure Properties",
          "meaning": "عملیاتی که نتیجهٔ آن‌ها روی یک زبان منظم، باز منظم است (اتحاد، مکمل، الحاق، ستاره و …)."
        },
        {
          "fa": "مسئلهٔ عضویت",
          "en": "Membership Problem",
          "meaning": "پرسش «آیا رشتهٔ w در زبان L است؟»؛ برای DFA همیشه تصمیم‌پذیر است."
        },
        {
          "fa": "هم‌ارزی DFAها",
          "en": "Equivalence",
          "meaning": "آیا دو DFA یک زبان را می‌شناسند؟ برای DFA الگوریتم‌پذیر است."
        }
      ],
      "goldenPoints": [
        "لم تزریق شرط لازم است نه کافی؛ ناموفق‌شدنش یعنی «غیرمنظم»، موفق‌شدنش یعنی «معلوم نیست».",
        "برای رد زبان با لم: برای هر n یک رشته انتخاب کن و همهٔ تقسیم‌های xyz را بشکن.",
        "{0^n1^n} و {a^nb^n} نمونه‌های کلاسیک غیرمنظم‌اند.",
        "زبان‌های منظم تحت اتحاد، اشتراک، مکمل، الحاق، ستاره، معکوس و تفاضل بسته‌اند.",
        "عضویت، تهی‌بودن، متناهی‌بودن و هم‌ارزی برای DFA تصمیم‌پذیرند."
      ],
      "flashcards": [
        {
          "front": "لم تزریق برای چه کاری است؟",
          "back": "برای اثبات اینکه یک زبان منظم نیست: اگر زبان منظم باشد باید بخش تکراری‌شونده y در رشته‌های بلند وجود داشته باشد که پمپ‌کردنش زبان را حفظ کند."
        },
        {
          "front": "سه شرط لم تزریق را بگو.",
          "back": "w=xyz با |xy|≤n، |y|≥۱، و برای هر k≥۰ رشتهٔ x y^k z در L باشد."
        },
        {
          "front": "آیا ارضا شدن شرط لم تزریق ثابت می‌کند زبان منظم است؟",
          "back": "نه؛ لم فقط شرط لازم است. برای منظم بودن باید DFA یا عبارت منظم ساخت."
        },
        {
          "front": "چرا {0^n1^n} منظم نیست؟",
          "back": "با انتخاب 0^p1^p در لم، بخش y فقط از ۰هاست؛ پمپ‌کردن آن تعداد ۰ها را بیشتر از ۱ها می‌کند و رشته از زبان خارج می‌شود."
        },
        {
          "front": "آیا زبان‌های منظم تحت مکمل بسته‌اند؟",
          "back": "بله؛ در DFA کامل کافی است حالت‌های پایانی و غیرپایانی را جابه‌جا کنی."
        },
        {
          "front": "کدام‌یک از مسائل زیر برای DFA تصمیم‌پذیر است: عضویت، هم‌ارزی، تهی‌بودن؟",
          "back": "هر سه؛ با پیمایش/مقایسهٔ گراف حالت‌ها الگوریتم قطعی دارند."
        }
      ],
      "quiz": [
        {
          "q": "لم تزریق چه نوع شرطی برای منظم‌بودن زبان است؟",
          "options": [
            "شرط کافی",
            "شرط لازم",
            "شرط لازم و کافی",
            "هیچ‌کدام"
          ],
          "answer": 1,
          "explanation": "لم تزریق فقط شرط لازم است؛ هر زبان منظم آن را ارضا می‌کند ولی بعضی زبان‌های غیرمنظم هم ممکن است ارضا کنند."
        },
        {
          "q": "برای اثبات غیرمنظم بودن {a^n b^n | n≥۰}، کدام رشته را انتخاب می‌کنیم؟",
          "options": [
            "a^p b^p",
            "a b",
            "ε",
            "a^p b^p c^p"
          ],
          "answer": 0,
          "explanation": "طول پمپ را p می‌گیریم و رشتهٔ a^p b^p را انتخاب می‌کنیم؛ |xy|≤p باعث می‌شود y فقط از aها باشد و پمپ‌کردنش تعادل را به هم بزند."
        },
        {
          "q": "کدام خانوادهٔ زبان زیر تحت مکمل بسته است؟",
          "options": [
            "زبان‌های مستقل از متن (CFL)",
            "زبان‌های منظم",
            "زبان‌های حساس به بافت",
            "هیچ‌کدام"
          ],
          "answer": 1,
          "explanation": "زبان‌های منظم تحت مکمل بسته‌اند (جابه‌جایی حالت‌های پایانی/غیرپایانی در DFA کامل). CFL تحت مکمل بسته نیست."
        },
        {
          "q": "کدام مسئله برای DFA تصمیم‌پذیر نیست؟",
          "options": [
            "آیا رشتهٔ w پذیرفته می‌شود؟",
            "آیا زبان تهی است؟",
            "آیا زبان برابر با یک زبان دیگر است؟",
            "هیچ‌کدام؛ همه تصمیم‌پذیرند"
          ],
          "answer": 3,
          "explanation": "برای DFA همهٔ این مسائل با الگوریتم قطعی حل می‌شوند؛ تصمیم‌ناپذیری در ماشین تورینگ و زبان‌های عمومی‌تر مطرح می‌شود."
        },
        {
          "q": "زبان L = {w ∈ {a,b}* | تعداد a و b برابر است} چه ویژگی‌ای دارد؟",
          "options": [
            "منظم است",
            "منظم نیست و می‌توان با لم تزریق یا اشتراک با a*b* نشان داد",
            "با DFA ۳ حالته شناخته می‌شود",
            "تهی است"
          ],
          "answer": 1,
          "explanation": "اگر L منظم بود، اشتراکش با a*b* یعنی {a^n b^n} هم منظم می‌بود (زبان‌های منظم تحت اشتراک بسته‌اند) که تناقض است."
        }
      ]
    },
    {
      "id": "os-4",
      "subjectId": "os",
      "week": 10,
      "order": 4,
      "title": "همزمانی: بخش بحرانی، سمافور و بن‌بست (Deadlock)",
      "subtitle": "وقتی چند فرایند هم‌زمان به یک داده دسترسی دارند: مسابقه، انحصار متقابل، سمافور، مونیتر و چهار شرط بن‌بست.",
      "minutes": 15,
      "objectives": [
        "مفهوم هم‌بستگی (Race Condition) و بخش بحرانی را توضیح بدهی",
        "سه شرط لازم برای حل مسئلهٔ بخش بحرانی را بگویی",
        "سمافور و عملیات wait/signal را توضیح بدهی و با مونیتر مقایسه کنی",
        "چهار شرط لازم بن‌بست و راه‌های پیشگیری و اجتناب از آن را بشناسی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "وقتی چند فرایند یا نخ به‌طور هم‌زمان اجرا می‌شوند و به یک **دادهٔ مشترک** دست می‌زنند، اگر بدون هماهنگی این کار را بکنند، نتیجه به زمان‌بندی وابسته می‌شود و برنامه‌های عجیبی پیش می‌آید. به این وضعیت **هم‌بستگی (Race Condition)** می‌گوییم."
        },
        {
          "type": "analogy",
          "title": "دفترچهٔ نوبت آرایشگاه",
          "text": "دو آرایشگر یک دفترچهٔ نوبت مشترک دارند. هر دو هم‌زمان نوبت خالی بعدی را می‌خوانند و هر دو به مشتری خودشان همان نوبت را می‌دهند. مشکل این است که خواندن و نوشتن نوبت یک عمل واحد نبوده و دو نفر وسط کار همدیگر پریده‌اند."
        },
        {
          "type": "h",
          "text": "بخش بحرانی (Critical Section)"
        },
        {
          "type": "p",
          "text": "به بخشی از کد که به منبع یا دادهٔ مشترک دسترسی دارد و نباید هم‌زمان دو فرایند در آن باشند، **بخش بحرانی** می‌گویند. ساختار کلی هر راه‌حل هماهنگی سه قسمت دارد: بخش ورود (Entry Section) که اجازه می‌گیرد، بخش بحرانی، و بخش خروج (Exit Section) که اجازه را برمی‌گرداند؛ بعد هم بقیهٔ کارها (بخش باقی‌مانده)."
        },
        {
          "type": "h",
          "text": "سه شرط لازم هر راه‌حل درست"
        },
        {
          "type": "list",
          "items": [
            "**انحصار متقابل (Mutual Exclusion):** در هر لحظه فقط یک فرایند در بخش بحرانی باشد.",
            "**پیشرفت (Progress):** اگر بخش بحرانی خالی است و چند فرایند می‌خواهند وارد شوند، یکی باید تردید نکردن وارد شود؛ هیچ فرایندی از ورود دیگران جلوگیری نکند.",
            "**انتظار کران‌دار (Bounded Waiting):** هیچ فرایندی نتواند بی‌نهایت پشت در بماند؛ بعد از یک سقف از ورود دیگران، نوبت خودش شود."
          ]
        },
        {
          "type": "h",
          "text": "راه‌حل‌های نرم‌افزاری و سخت‌افزاری"
        },
        {
          "type": "list",
          "items": [
            "**الگوریتم پترسون (Peterson):** یک راه‌حل نرم‌افزاری برای دو فرایند که با دو متغیر (پرچم علاقه و نوبت) هر سه شرط را برآورده می‌کند.",
            "**دستورهای اتمیک سخت‌افزاری:** مثل Test-and-Set و Compare-and-Swap که در یک دستور غیرقابل‌تقسیم، مهر «من گرفتم» را می‌گذارند و دیگران را می‌فهمند.",
            "**قفل چرخشی (Spinlock):** فرایند در حلقهٔ انتظار می‌ماند و مرتب می‌پرسد «آزاد شد؟»؛ برای انتظارهای کوتاه مناسب است ولی پردازنده را مصرف می‌کند."
          ]
        },
        {
          "type": "h",
          "text": "سمافور (Semaphore) و عملیات P و V"
        },
        {
          "type": "p",
          "text": "**سمافور** یک متغیر عددی است که فقط با دو عملیات اتمیک تغییر می‌کند: **wait (P)** که شمارنده را یکی کم می‌کند و **signal (V)** که یکی زیاد می‌کند. اگر بعد از کم شدن، شمارنده منفی شد، فرایند باید صبر کند تا کسی signal بدهد."
        },
        {
          "type": "table",
          "head": [
            "نوع سمافور",
            "مقدار اولیه",
            "کاربرد"
          ],
          "rows": [
            [
              "سمافور دودویی (Binary)",
              "۰ یا ۱",
              "دقیقاً مثل یک قفل انحصار متقابل؛ فقط یک فرایند اجازه دارد"
            ],
            [
              "سمافور شمارشی (Counting)",
              "n (تعداد منابع آزاد)",
              "مدیریت چند نمونه از یک منبع؛ مثلاً ۳ چاپگر یا ۵ جای پارک"
            ],
            [
              "سمافور برای ترتیب",
              "۰",
              "با signal از یک فرایند و wait در فرایند دیگر، ترتیب اجرا را تضمین می‌کند"
            ]
          ]
        },
        {
          "type": "analogy",
          "title": "سمافور شمارشی مثل سبد کلیدهای گردانندگان",
          "text": "سه کلید برای سه تاکسی روی تخته است. هر راننده که می‌خواهد برود یک کلید برمی‌دارد (wait). اگر کلیدی نماند، می‌ایستد تا کسی کلیدی برگرداند (signal)."
        },
        {
          "type": "h",
          "text": "مونیتر (Monitor): راه‌حل سطح بالا"
        },
        {
          "type": "p",
          "text": "**مونیتر** ساختاری شبیه یک کلاس است که خودش انحصار متقابل را تضمین می‌کند: در هر لحظه فقط یک فرایند می‌تواند داخل متدهای مونیتر باشد. برای صبر کردن داخل مونیتر از **متغیر شرطی (Condition Variable)** با دو عمل wait (صبر) و signal (بیدار کردن یکی) استفاده می‌شود. مونیتر نسبت به سمافور خواناتر است و سبب خطاهای هماهنگی کمتر می‌شود."
        },
        {
          "type": "h",
          "text": "بن‌بست (Deadlock): وقتی همه منتظر هم‌اند"
        },
        {
          "type": "p",
          "text": "**بن‌بست** یعنی مجموعه‌ای از فرایندها هر کدام منتظر منبعی هستند که در اختیار دیگری است و هیچ‌کدام نمی‌توانند جلو بروند. **چهار شرط لازم و کافی** بودن بن‌بست (شروط کافمن / Coffman) این‌هاست:"
        },
        {
          "type": "list",
          "items": [
            "**انحصار متقابل (Mutual Exclusion):** منبع فقط در اختیار یک فرایند باشد.",
            "**نگهداری و انتظار (Hold and Wait):** فرایندی که منبعی را در اختیار دارد، باز هم برای منبع دیگری در انتظار بماند.",
            "**عدم پیش‌دستی (No Preemption):** منابع را نتوان به زور از فرایند گرفت تا به دیگری داد.",
            "**انتظار چرخه‌ای (Circular Wait):** زنجیرهٔ چرخه‌ای از فرایندها که هر کدام منتظر منبعی است که فرایند بعدی گرفته: P۱ ← P۲ ← … ← P۱."
          ]
        },
        {
          "type": "analogy",
          "title": "چهارراه قفل‌شده",
          "text": "چهار ماشین هم‌زمان وارد چهارراه شده‌اند و هر کدام منتظر طرف مقابل است تا راه بدهد: هر ماشین فضایی را گرفته (نگهداری)، کسی عقب نمی‌رود (عدم پیش‌دستی)، هر کدام منتظر دیگری است (چرخه). ماشین‌ها از یک چیز یکی‌اند: انحصار تقاطع."
        },
        {
          "type": "h",
          "text": "سه راه برخورد با بن‌بست"
        },
        {
          "type": "table",
          "head": [
            "راهکار",
            "ایده",
            "مثال"
          ],
          "rows": [
            [
              "پیشگیری (Prevention)",
              "یکی از چهار شرط بن‌بست را از پایه ناممکن کن",
              "درخواست همهٔ منابع با هم (حذف Hold and Wait)؛ گرفتن منابع به ترتیب صعودی (حذف Circular Wait)؛ آزاد کردن اجباری منابع"
            ],
            [
              "اجتناب (Avoidance)",
              "قبل از هر تخصیص بررسی کن سیستم در «وضعیت امن» می‌ماند یا نه",
              "الگوریتم بانک‌دار (Banker's Algorithm) با حداکثر نیاز اعلام‌شدهٔ هر فرایند"
            ],
            [
              "تشخیص و بازیابی (Detection & Recovery)",
              "بگذار بن‌بست رخ دهد، بعد پیدایش کن و بشکن",
              "گراف تخصیص منابع (در حالت تک‌نمونه، وجود چرخه = بن‌بست)؛ سپس بستن یک فرایند یا پس گرفتن منبع"
            ],
            [
              "نادیده گرفتن (Ostrich)",
              "فرض کن بن‌بست نادر است و هزینهٔ پیشگیری را صرف نکن",
              "بسیاری از سیستم‌عامل‌های عمومی مثل UNIX/Linux و Windows"
            ]
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "سه شرط بخش بحرانی: انحصار متقابل، پیشرفت، انتظار کران‌دار. چهار شرط بن‌بست: انحصار متقابل، نگهداری و انتظار، عدم پیش‌دستی، انتظار چرخه‌ای. Banker = اجتناب. درخواست همهٔ منابع یک‌جا = پیشگیری از Hold and Wait. ترتیب منابع = پیشگیری از Circular Wait. سمافور دودویی = قفل؛ شمارشی = چند نمونه؛ wait (P) کم می‌کند و signal (V) زیاد."
        },
        {
          "type": "note",
          "text": "گرسنگی (Starvation) را با بن‌بست اشتباه نگیر: در گرسنگی فرایند می‌تواند جلو برود ولی نوبت‌اش هرگز نمی‌رسد (مثل صف اولویت‌دار بدون Aging)؛ در بن‌بست اصلاً حرکت چرخه‌ای وجود ندارد."
        }
      ],
      "terms": [
        {
          "fa": "هم‌بستگی",
          "en": "Race Condition",
          "meaning": "وضعیتی که نتیجهٔ کار به ترتیب و زمان دسترسی هم‌زمان فرایندها به دادهٔ مشترک وابسته می‌شود."
        },
        {
          "fa": "بخش بحرانی",
          "en": "Critical Section",
          "meaning": "بخشی از کد که به داده یا منبع مشترک دسترسی دارد و نباید هم‌زمان در اختیار دو فرایند باشد."
        },
        {
          "fa": "انحصار متقابل",
          "en": "Mutual Exclusion",
          "meaning": "در هر لحظه فقط یک فرایند در بخش بحرانی باشد."
        },
        {
          "fa": "سمافور",
          "en": "Semaphore",
          "meaning": "متغیر عددی هماهنگی با دو عملیات اتمیک wait (P) و signal (V)."
        },
        {
          "fa": "مونیتر",
          "en": "Monitor",
          "meaning": "ساختار سطح بالا شبیه کلاس که خودش انحصار متقابل را تضمین می‌کند و از متغیر شرطی استفاده می‌کند."
        },
        {
          "fa": "بن‌بست",
          "en": "Deadlock",
          "meaning": "چند فرایند منتظر منابعی هستند که یکدیگر در اختیار دارند و هیچ‌کدام پیش نمی‌روند."
        },
        {
          "fa": "نگهداری و انتظار",
          "en": "Hold and Wait",
          "meaning": "فرایند منبعی را نگه می‌دارد و هم‌زمان منتظر منبع دیگری است."
        },
        {
          "fa": "الگوریتم بانک‌دار",
          "en": "Banker's Algorithm",
          "meaning": "روش اجتناب از بن‌بست که با بررسی وضعیت امن، تخصیص را انجام می‌دهد."
        },
        {
          "fa": "گرسنگی",
          "en": "Starvation",
          "meaning": "فرایند آماده است ولی به دلیل اولویت‌بندی ناعادلانه هرگز نوبت اجرا نمی‌گیرد."
        }
      ],
      "goldenPoints": [
        "هم‌بستگی (Race Condition): نتیجه وابسته به زمان‌بندی دسترسی هم‌زمان به دادهٔ مشترک.",
        "سه شرط حل بخش بحرانی: انحصار متقابل، پیشرفت (Progress)، انتظار کران‌دار (Bounded Waiting).",
        "سمافور: wait(P) = کم کردن، signal(V) = زیاد کردن؛ دودویی = قفل، شمارشی = چند نمونهٔ منبع.",
        "چهار شرط بن‌بست: انحصار متقابل، نگهداری و انتظار، عدم پیش‌دستی، انتظار چرخه‌ای.",
        "پیشگیری = حذف یکی از چهار شرط؛ اجتناب = بررسی وضعیت امن مثل الگوریتم بانک‌دار؛ تشخیص = گراف تخصیص منابع.",
        "الگوریتم پترسون راه‌حل نرم‌افزاری دو فرایندی است؛ Spinlock پردازنده را در انتظار مصرف می‌کند.",
        "گرسنگی با بن‌بست فرق دارد: در گرسنگی فرایند آماده است ولی نوبت نمی‌گیرد؛ در بن‌بست چرخه‌ای از انتظار وجود دارد."
      ],
      "flashcards": [
        {
          "front": "هم‌بستگی (Race Condition) چیست؟",
          "back": "وقتی چند فرایند هم‌زمان به دادهٔ مشترک دسترسی دارند و نتیجهٔ نهایی به ترتیب و زمان اجرای آن‌ها وابسته می‌شود؛ مثل خواندن و نوشتن هم‌زمان یک موجودی."
        },
        {
          "front": "سه شرط لازم برای یک راه‌حل درست بخش بحرانی چیست؟",
          "back": "۱) انحصار متقابل: فقط یک فرایند در بخش بحرانی. ۲) پیشرفت: اگر کسی داخل نیست، یکی از متقاضیان باید وارد شود. ۳) انتظار کران‌دار: هیچ فرایندی بی‌نهایت منتظر نماند."
        },
        {
          "front": "عملیات wait و signal در سمافور چه می‌کنند؟",
          "back": "wait (P) شمارندهٔ سمافور را یکی کم می‌کند و اگر منفی شد فرایند می‌خوابد؛ signal (V) شمارنده را یکی زیاد می‌کند و یکی از منتظران را بیدار می‌کند."
        },
        {
          "front": "چهار شرط لازم بن‌بست (Deadlock) کدام‌اند؟",
          "back": "انحصار متقابل، نگهداری و انتظار (Hold and Wait)، عدم پیش‌دستی (No Preemption)، انتظار چرخه‌ای (Circular Wait)."
        },
        {
          "front": "فرق پیشگیری و اجتناب از بن‌بست چیست؟",
          "back": "پیشگیری یکی از چهار شرط را از پایه از بین می‌برد (مثلاً گرفتن همهٔ منابع با هم یا ترتیب صعودی منابع)؛ اجتناب با دانستن حداکثر نیاز، قبل از هر تخصیص بررسی می‌کند سیستم در وضعیت امن بماند (الگوریتم بانک‌دار)."
        },
        {
          "front": "مونیتر (Monitor) چگونه کار هماهنگی را ساده می‌کند؟",
          "back": "مونیتر خودش انحصار متقابل را تضمین می‌کند؛ فقط یک فرایند در متدهای آن است. برای صبر از متغیر شرطی با wait و signal استفاده می‌کند و از سمافور خواناتر و کم‌خطاتر است."
        }
      ],
      "quiz": [
        {
          "q": "کدام گزینه جزء چهار شرط لازم برای وقوع بن‌بست (Deadlock) نیست؟",
          "options": [
            "انحصار متقابل (Mutual Exclusion)",
            "گرسنگی (Starvation)",
            "انتظار چرخه‌ای (Circular Wait)",
            "نگهداری و انتظار (Hold and Wait)"
          ],
          "answer": 1,
          "explanation": "چهار شرط بن‌بست: انحصار متقابل، نگهداری و انتظار، عدم پیش‌دستی و انتظار چرخه‌ای. گرسنگی یک مشکل جداگانه است: فرایند آماده است ولی نوبت اجرا نمی‌گیرد."
        },
        {
          "q": "در سمافور، عملیات wait (همان P) چه کاری انجام می‌دهد؟",
          "options": [
            "شمارنده را یکی زیاد می‌کند و یک فرایند منتظر را بیدار می‌کند",
            "سمافور را به صفر برمی‌گرداند",
            "شمارنده را یکی کم می‌کند و اگر منفی شد، فرایند را در انتظار می‌گذارد",
            "همهٔ فرایندهای منتظر را هم‌زمان آزاد می‌کند"
          ],
          "answer": 2,
          "explanation": "wait (P) شمارنده را کم می‌کند؛ اگر بعد از کم شدن منفی شد یعنی منبعی آزاد نیست، پس فرایند می‌خوابد. زیاد کردن و بیدار کردن کار signal (V) است."
        },
        {
          "q": "کدام الگوریتم برای «اجتناب از بن‌بست» با بررسی وضعیت امن سیستم به کار می‌رود؟",
          "options": [
            "الگوریتم LRU",
            "الگوریتم زمان‌بندی Round Robin",
            "الگوریتم پترسون",
            "الگوریتم بانک‌دار (Banker's Algorithm)"
          ],
          "answer": 3,
          "explanation": "الگوریتم بانک‌دار قبل از هر تخصیص بررسی می‌کند آیا وضعیت سیستم «امن» می‌ماند (توالی‌ای از فرایندها که بتوانند تمام شوند)؛ پس از روش‌های اجتناب است. پترسون راه‌حل بخش بحرانی و LRU جایگزینی صفحه است."
        },
        {
          "q": "وقتی دو فرایند به‌طور هم‌زمان یک متغیر مشترک را بدون هماهنگی تغییر می‌دهند و نتیجه به ترتیب اجرا وابسته می‌شود، این وضعیت چه نام دارد؟",
          "options": [
            "هم‌بستگی (Race Condition)",
            "بن‌بست (Deadlock)",
            "گرسنگی (Starvation)",
            "تکه‌تکه شدن (Fragmentation)"
          ],
          "answer": 0,
          "explanation": "به وابستگی نتیجه به زمان‌بندی دسترسی هم‌زمان به دادهٔ مشترک، هم‌بستگی (Race Condition) می‌گوییم. بن‌بست انتظار چرخه‌ای برای منابع است و گرسنگی محرومیت از نوبت."
        },
        {
          "q": "برای پیشگیری از شرط «انتظار چرخه‌ای (Circular Wait)» در بن‌بست، کدام راهکار درست است؟",
          "options": [
            "درخواست همهٔ منابع به‌صورت یک‌جا قبل از شروع کار",
            "شماره‌گذاری منابع و درخواست آن‌ها فقط به ترتیب صعودی",
            "اجازه دادن به فرایندها که منابع را آزاد نکنند",
            "استفاده از زمان‌بندی Round Robin به‌جای اولویت"
          ],
          "answer": 1,
          "explanation": "اگر همهٔ منابع ترتیب کلی داشته باشند و هر فرایند فقط به ترتیب صعودی درخواست بدهد، چرخهٔ انتظار ناممکن می‌شود. درخواست همهٔ منابع به‌صورت یک‌جا شرط «نگهداری و انتظار» را حذف می‌کند، نه انتظار چرخه‌ای را."
        }
      ],
      "tags": [
        "بخش بحرانی",
        "سمافور",
        "بن‌بست",
        "هم‌زمانی"
      ]
    },
    {
      "id": "ai-4",
      "subjectId": "ai",
      "week": 10,
      "order": 4,
      "title": "شبکهٔ عصبی مصنوعی و یادگیری عمیق",
      "subtitle": "از نورون مصنوعی و پرسپترون تا لایه‌ها، پس‌انتشار خطا، CNN، RNN و ترنسفورمر — همه با زبان ساده.",
      "minutes": 15,
      "objectives": [
        "نورون مصنوعی (پرسپترون) و نقش وزن و بایاس را توضیح بدهی",
        "تابع فعال‌ساز و چند نمونهٔ مهم آن را بشناسی",
        "فرایند یادگیری شبکه (پیش‌رو، خطا، پس‌انتشار، نزول گرادیان) را بگویی",
        "تفاوت CNN، RNN و ترنسفورمر را در کاربرد بگویی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "در درس‌های قبل دیدیم یادگیری ماشین از داده الگو یاد می‌گیرد. حالا می‌رسیم به قوی‌ترین شاخهٔ آن: **یادگیری عمیق (Deep Learning)** که پشت تشخیص چهره، ترجمهٔ ماشینی، ربات‌های گفت‌وگو و حتی خودروهای خودران است. برای فهم آن فقط باید بدانیم یک **شبکهٔ عصبی مصنوعی (Artificial Neural Network)** از چه ساخته شده و چطور یاد می‌گیرد."
        },
        {
          "type": "analogy",
          "title": "شبکهٔ عصبی مثل یک تیم تصمیم‌گیری",
          "text": "تصور کن می‌خواهی تصمیم بگیری یک عکس، گربه است یا نه. چند نفر کارشناس (نورون‌ها) را در چند لایه می‌چینی: لایهٔ اول به گوشه‌ها و رنگ‌ها نگاه می‌کند، لایهٔ دوم از آن‌ها «گوش مثلثی» و «سبیل» می‌سازد، و نفر آخر همهٔ شواهد را جمع می‌کند و می‌گوید «گربه». هر نفر به هر شاهد یک **وزن (اهمیت)** می‌دهد."
        },
        {
          "type": "h",
          "text": "نورون مصنوعی و پرسپترون (Perceptron)"
        },
        {
          "type": "p",
          "text": "ساده‌ترین واحد شبکهٔ عصبی، **نورون مصنوعی** یا **پرسپترون** است. کارش سه گام است: ۱) عددهای ورودی را می‌گیرد (مثلاً ویژگی‌های یک خانه: متراژ، سن، فاصله از مرکز). ۲) هر ورودی را در **وزن (Weight)** خودش ضرب می‌کند و همه را با هم جمع می‌کند و یک عدد ثابت به اسم **بایاس (Bias)** اضافه می‌کند. ۳) نتیجه را از یک **تابع فعال‌ساز (Activation Function)** عبور می‌دهد و خروجی را می‌دهد."
        },
        {
          "type": "list",
          "items": [
            "**وزن (Weight):** اهمیت هر ورودی را نشان می‌دهد؛ وزن بزرگ‌تر یعنی این ورودی تأثیر بیشتری روی خروجی دارد.",
            "**بایاس (Bias):** عدد آستانه‌ای است که خروجی را به بالا یا پایین می‌برد؛ مثل «حوصله» یا «آستانهٔ تصمیم» نورون.",
            "**مجموع وزن‌دار:** جمع ورودی‌ها پس از ضرب در وزن‌ها، به‌علاوهٔ بایاس؛ همان «حاصل‌جمع» نورون.",
            "**تابع فعال‌ساز:** بدون آن، شبکه فقط یک خط ساده می‌شد؛ فعال‌ساز به شبکه امکان می‌دهد الگوهای پیچیده و غیرخطی یاد بگیرد."
          ]
        },
        {
          "type": "analogy",
          "title": "نورون مثل یک قاضی با چند شاهد",
          "text": "قاضی برای هر شاهد (ورودی) یک وزن (اعتبار) در نظر می‌گیرد، شواهد را جمع می‌زند و اگر مجموع از یک آستانه (بایاس) رد شد، رأی مثبت می‌دهد؛ رد نشد، رأی منفی. تابع فعال‌ساز همان «نحوهٔ رأی دادن» است."
        },
        {
          "type": "h",
          "text": "تابع‌های فعال‌ساز مهم"
        },
        {
          "type": "table",
          "head": [
            "تابع",
            "محدودهٔ خروجی",
            "ویژگی و کاربرد"
          ],
          "rows": [
            [
              "پله‌ای (Step)",
              "۰ یا ۱",
              "ساده‌ترین؛ اگر جمع از آستانه بیشتر بود ۱، وگرنه ۰؛ پرسپترون اولیه از همین استفاده می‌کرد"
            ],
            [
              "سیگموید (Sigmoid)",
              "بین ۰ و ۱",
              "خروجی را شبیه احتمال می‌کند؛ در لایهٔ خروجی مسائل دومتغیره (بله/خیر) رایج است"
            ],
            [
              "تانژانت هذلولی (Tanh)",
              "بین ۱− و ۱",
              "مثل سیگموید ولی خروجی منفی هم دارد؛ در لایه‌های میانی RNNها رایج"
            ],
            [
              "رِلو (ReLU)",
              "از ۰ به بالا",
              "اگر عدد منفی بود صفر، اگر مثبت بود خودش؛ ساده، سریع و امروز پیش‌فرض لایه‌های پنهان است"
            ],
            [
              "سافت‌مکس (Softmax)",
              "بین ۰ و ۱ و جمع ۱",
              "خروجی چند دسته‌ای را به احتمال تبدیل می‌کند (مجموع احتمال‌ها دقیقاً ۱)"
            ]
          ]
        },
        {
          "type": "note",
          "text": "نکتهٔ کنکوری: ReLU در سال‌های اخیر پرکاربردترین تابع فعال‌ساز لایه‌های پنهان است، چون محاسبه‌اش ساده است و مشکل «محو شدن گرادیان» را در شبکه‌های عمیق کمتر می‌کند. Softmax مخصوص لایهٔ خروجیِ طبقه‌بندی چنددسته‌ای است."
        },
        {
          "type": "h",
          "text": "ساختار شبکه: لایه‌ها"
        },
        {
          "type": "list",
          "items": [
            "**لایهٔ ورودی (Input Layer):** ویژگی‌های داده را می‌گیرد؛ تعدادش برابر تعداد ویژگی‌های ورودی است.",
            "**لایه‌های پنهان (Hidden Layers):** یک یا چند لایه بین ورودی و خروجی؛ هر چه بیشتر باشند شبکه «عمیق‌تر» است. **یادگیری عمیق** یعنی شبکه‌ای با چندین لایهٔ پنهان.",
            "**لایهٔ خروجی (Output Layer):** پیش‌بینی نهایی را می‌دهد؛ مثلاً یک نورون برای بله/خیر یا چند نورون با Softmax برای دسته‌بندی چندکلاسه.",
            "**شبکهٔ کاملاً متصل (Fully Connected / Dense):** هر نورون یک لایه به همهٔ نورون‌های لایهٔ قبل وصل است."
          ]
        },
        {
          "type": "h",
          "text": "شبکه چطور یاد می‌گیرد؟ چهار گام"
        },
        {
          "type": "steps",
          "items": [
            "**انتشار پیش‌رو (Forward Propagation):** ورودی از لایه‌ها عبور می‌کند و شبکه یک پیش‌بینی (خروجی) می‌دهد.",
            "**محاسبهٔ خطا (Loss):** پیش‌بینی با جواب واقعی مقایسه می‌شود و یک عدد به نام خطا (Loss) به دست می‌آید.",
            "**پس‌انتشار خطا (Backpropagation):** از خروجی به عقب برمی‌گردیم و می‌فهمیم هر وزن چقدر در این خطا سهم داشته (گرادیان خطا نسبت به وزن‌ها).",
            "**به‌روزرسانی وزن‌ها (Gradient Descent):** هر وزن کمی در جهت کم کردن خطا عوض می‌شود. تکرار این چرخه، شبکه را «آموزش‌دیده» می‌کند."
          ]
        },
        {
          "type": "list",
          "items": [
            "**نرخ یادگیری (Learning Rate):** اندازهٔ گامی که وزن‌ها در هر بار برداشته می‌شوند. خیلی بزرگ ← نوسان و واگرایی؛ خیلی کوچک ← یادگیری خیلی کند.",
            "**اپوک (Epoch):** یک بار عبور کامل از همهٔ دادهٔ آموزشی؛ آموزش شبکه معمولاً چندین اپوک طول می‌کشد.",
            "**دسته (Batch / Mini-batch):** به‌جای همهٔ داده یک‌جا، وزن‌ها را با دسته‌های کوچک‌تر به‌روز می‌کنند تا حافظه و سرعت بهتر شود.",
            "**یک‌داغ (One-hot):** دسته‌های اسمی را به بردار صفر و یک تبدیل می‌کند؛ مثلاً گربه = [۱،۰،۰]، سگ = [۰،۱،۰]."
          ]
        },
        {
          "type": "analogy",
          "title": "کوه‌نوردی در مه",
          "text": "نزول گرادیان مثل کوه‌نوردی در مه است که می‌خواهد به پایین‌ترین دره برسد: هر قدم با نگاه به شیب زمین (گرادیان) به سمت پایین برمی‌دارد. نرخ یادگیری اندازهٔ قدم است؛ قدم خیلی بزرگ از دره بیرون می‌پرد و قدم خیلی کوچک تا شب به ته نمی‌رسد."
        },
        {
          "type": "h",
          "text": "انواع مهم شبکه‌های عصبی"
        },
        {
          "type": "table",
          "head": [
            "نوع",
            "ویژگی کلیدی",
            "کاربرد معروف"
          ],
          "rows": [
            [
              "MLP (پرسپترون چندلایه)",
              "لایه‌های کاملاً متصل؛ ساده و پایه",
              "داده‌های جدولی، پیش‌بینی عدد"
            ],
            [
              "CNN (شبکهٔ پیچشی)",
              "لایه‌های کانولوشن و Pooling؛ تشخیص الگوهای محلی، وزن‌های مشترک، پارامتر کمتر",
              "تشخیص تصویر و ویدیو، تشخیص بیماری از عکس"
            ],
            [
              "RNN (شبکهٔ بازگشتی)",
              "حافظه از گام‌های قبل؛ برای دادهٔ ترتیبی و طول متغیر",
              "ترجمه، پیش‌بینی متن، سری‌های زمانی؛ نسخه‌های LSTM/GRU مشکل فراموشی را کم می‌کنند"
            ],
            [
              "Transformer (ترنسفورمر)",
              "سازوکار توجه (Attention)؛ پردازش موازی توالی",
              "مدل‌های زبانی بزرگ، ترجمهٔ ماشینی امروزی، ربات‌های گفت‌وگو"
            ],
            [
              "GAN (شبکهٔ مولد رقابتی)",
              "دو شبکهٔ مولد و تشخیص‌دهنده که با هم رقابت می‌کنند",
              "ساخت تصویر و ویدیوی مصنوعی"
            ]
          ]
        },
        {
          "type": "h",
          "text": "جلوگیری از بیش‌برازش (Overfitting) در شبکه‌ها"
        },
        {
          "type": "list",
          "items": [
            "**دادهٔ بیشتر** یا **افزایش داده (Data Augmentation)**: چرخش و برش تصاویر، یا تولید جمله‌های تازه.",
            "**دراپ‌اوت (Dropout):** در هر مرحلهٔ آموزش چند نورون به‌طور تصادفی خاموش می‌شوند تا شبکه به همهٔ آن‌ها وابسته نشود.",
            "**توقف زودهنگام (Early Stopping):** وقتی خطای دادهٔ اعتبارسنجی بالا رفت، آموزش را متوقف کن.",
            "**منظم‌سازی (Regularization):** جریمه کردن وزن‌های بزرگ (مثل L1 و L2)."
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "نورون = ورودی × وزن + بایاس ← تابع فعال‌ساز. ReLU پیش‌فرض لایه‌های پنهان؛ Softmax برای خروجی چنددسته‌ای؛ Sigmoid برای احتمالات دودویی. CNN برای تصویر، RNN/LSTM برای توالی، Transformer برای زبان و پردازش موازی. یادگیری = پیش‌رو ← خطا ← پس‌انتشار ← نزول گرادیان."
        },
        {
          "type": "note",
          "text": "در این درس هیچ فرمول و محاسبه‌ای لازم نیست؛ فقط نقش هر تکه را بدان: وزن (اهمیت)، بایاس (آستانه)، فعال‌ساز (تصمیم غیرخطی)، پس‌انتشار (نسبت دادن خطا به وزن‌ها) و نزول گرادیان (اصلاح وزن‌ها)."
        }
      ],
      "terms": [
        {
          "fa": "شبکهٔ عصبی مصنوعی",
          "en": "Artificial Neural Network (ANN)",
          "meaning": "شبکه‌ای از نورون‌های مصنوعی در چند لایه که از داده الگو یاد می‌گیرد."
        },
        {
          "fa": "پرسپترون",
          "en": "Perceptron",
          "meaning": "ساده‌ترین نورون مصنوعی؛ ورودی‌ها را در وزن ضرب، جمع و از تابع فعال‌ساز عبور می‌دهد."
        },
        {
          "fa": "وزن",
          "en": "Weight",
          "meaning": "عددی که اهمیت هر ورودی را در نورون نشان می‌دهد و در آموزش تنظیم می‌شود."
        },
        {
          "fa": "بایاس",
          "en": "Bias",
          "meaning": "عدد آستانه‌ای که به مجموع وزن‌دار اضافه می‌شود و خروجی را جابه‌جا می‌کند."
        },
        {
          "fa": "تابع فعال‌ساز",
          "en": "Activation Function",
          "meaning": "تابعی مثل ReLU یا Softmax که به نورون امکان تصمیم غیرخطی می‌دهد."
        },
        {
          "fa": "پس‌انتشار خطا",
          "en": "Backpropagation",
          "meaning": "انتقال خطا از خروجی به لایه‌های عقب‌تر برای فهم سهم هر وزن در خطا."
        },
        {
          "fa": "نزول گرادیان",
          "en": "Gradient Descent",
          "meaning": "روش به‌روزرسانی وزن‌ها در جهت کاهش خطا، با گام نرخ یادگیری."
        },
        {
          "fa": "شبکهٔ پیچشی",
          "en": "Convolutional Neural Network (CNN)",
          "meaning": "شبکهٔ مخصوص تصویر با لایه‌های کانولوشن و pooling و وزن‌های مشترک."
        },
        {
          "fa": "شبکهٔ بازگشتی",
          "en": "Recurrent Neural Network (RNN)",
          "meaning": "شبکه‌ای با حافظه از گام‌های قبلی برای داده‌های ترتیبی مثل متن و سری زمانی."
        }
      ],
      "goldenPoints": [
        "نورون مصنوعی: ورودی × وزن، جمع با بایاس، سپس تابع فعال‌ساز.",
        "وزن = اهمیت ورودی؛ بایاس = آستانه؛ تابع فعال‌ساز = تصمیم غیرخطی.",
        "ReLU رایج‌ترین تابع لایه‌های پنهان؛ Softmax مخصوص خروجی چنددسته‌ای با مجموع احتمال ۱.",
        "یادگیری شبکه: پیش‌رو (Forward) ← خطا (Loss) ← پس‌انتشار (Backpropagation) ← نزول گرادیان.",
        "CNN برای تصویر (کانولوشن و pooling)، RNN/LSTM برای توالی، Transformer برای زبان با مکانیزم توجه.",
        "یادگیری عمیق = شبکهٔ عصبی با چندین لایهٔ پنهان؛ هر چه عمیق‌تر، توان یادگیری الگوهای پیچیده‌تر بیشتر.",
        "اپوک = یک بار عبور کامل از کل دادهٔ آموزش؛ نرخ یادگیری زیاد ← نوسان، کم ← کندی."
      ],
      "flashcards": [
        {
          "front": "یک نورون مصنوعی (پرسپترون) چه گام‌هایی دارد؟",
          "back": "ورودی‌ها را در وزن‌هایشان ضرب می‌کند، همه را با بایاس جمع می‌کند و نتیجه را از تابع فعال‌ساز عبور می‌دهد و خروجی می‌دهد."
        },
        {
          "front": "نقش وزن (Weight) و بایاس (Bias) در نورون چیست؟",
          "back": "وزن اهمیت هر ورودی را تعیین می‌کند؛ بایاس یک عدد ثابت است که آستانهٔ تصمیم نورون را جابه‌جا می‌کند."
        },
        {
          "front": "چرا به تابع فعال‌ساز نیاز داریم و کدام‌ها رایج‌اند؟",
          "back": "بدون فعال‌ساز شبکه فقط ترکیب خطی یاد می‌گیرد؛ ReLU در لایه‌های پنهان، Sigmoid برای احتمال دودویی و Softmax برای خروجی چنددسته‌ای رایج‌اند."
        },
        {
          "front": "پس‌انتشار خطا (Backpropagation) چیست؟",
          "back": "روشی برای محاسبهٔ سهم هر وزن در خطای خروجی؛ خطا از لایهٔ خروجی به عقب منتقل می‌شود تا با نزول گرادیان وزن‌ها اصلاح شوند."
        },
        {
          "front": "تفاوت CNN، RNN و Transformer در یک جمله چیست؟",
          "back": "CNN برای تصویر با کانولوشن و pooling، RNN برای داده‌های ترتیبی با حافظهٔ گام‌های قبل، Transformer برای توالی با مکانیزم توجه و پردازش موازی."
        },
        {
          "front": "اپوک (Epoch) و نرخ یادگیری (Learning Rate) را تعریف کن.",
          "back": "اپوک یعنی یک بار عبور کامل از همهٔ دادهٔ آموزش. نرخ یادگیری اندازهٔ گام اصلاح وزن‌هاست: بزرگ ← نوسان یا واگرایی، کوچک ← یادگیری کند."
        }
      ],
      "quiz": [
        {
          "q": "در یک نورون مصنوعی، «وزن (Weight)» چه نقشی دارد؟",
          "options": [
            "اهمیت هر ورودی را در محاسبهٔ خروجی مشخص می‌کند",
            "تعداد لایه‌های شبکه را تعیین می‌کند",
            "سرعت یادگیری را ثابت نگه می‌دارد",
            "فقط برای تبدیل تصویر به متن استفاده می‌شود"
          ],
          "answer": 0,
          "explanation": "هر ورودی در وزن خودش ضرب می‌شود؛ وزن بزرگ‌تر یعنی آن ورودی تأثیر بیشتری روی خروجی نورون دارد. تعداد لایه‌ها و نرخ یادگیری مفاهیم جداگانه‌ای‌اند."
        },
        {
          "q": "کدام تابع فعال‌ساز امروز در لایه‌های پنهان شبکه‌های عمیق بیشتر از همه استفاده می‌شود؟",
          "options": [
            "پله‌ای (Step)",
            "ReLU",
            "Softmax",
            "سیگموید (Sigmoid)"
          ],
          "answer": 1,
          "explanation": "ReLU (اگر عدد منفی بود صفر، وگرنه خودش) محاسبهٔ ساده‌ای دارد و در شبکه‌های عمیق از محو شدن گرادیان جلوگیری می‌کند. Softmax مخصوص لایهٔ خروجی چنددسته‌ای است و پله‌ای و سیگموید بیشتر در حالت‌های ساده یا خروجی دودویی به کار می‌روند."
        },
        {
          "q": "کدام شبکهٔ عصبی برای تشخیص اشیاء در تصویر ساخته شده و از لایه‌های کانولوشن و pooling استفاده می‌کند؟",
          "options": [
            "RNN",
            "MLP",
            "CNN",
            "GAN"
          ],
          "answer": 2,
          "explanation": "CNN (شبکهٔ پیچشی) با کانولوشن الگوهای محلی تصویر را می‌یابد و با pooling اندازه را کم می‌کند؛ RNN برای داده‌های ترتیبی است و MLP لایه‌های کاملاً متصل دارد."
        },
        {
          "q": "در آموزش یک شبکهٔ عصبی، «پس‌انتشار خطا (Backpropagation)» چه کاری انجام می‌دهد؟",
          "options": [
            "ورودی را از لایهٔ اول به آخر می‌فرستد",
            "وزن‌ها را تصادفی انتخاب می‌کند",
            "داده‌ها را دسته‌بندی می‌کند و برچسب می‌زند",
            "خطا را از لایهٔ خروجی به لایه‌های عقب‌تر منتقل می‌کند تا سهم هر وزن مشخص شود"
          ],
          "answer": 3,
          "explanation": "در پس‌انتشار، خطای خروجی به صورت معکوس از لایهٔ آخر به قبل منتقل می‌شود و گرادیان خطا نسبت به هر وزن محاسبه می‌شود؛ بعد نزول گرادیان وزن‌ها را به‌روز می‌کند. فرستادن ورودی از لایهٔ اول به آخر همان انتشار پیش‌رو (Forward) است."
        },
        {
          "q": "تابع Softmax در لایهٔ خروجی چه خروجی‌ای می‌دهد؟",
          "options": [
            "احتمال هر دسته به‌گونه‌ای که مجموع همه دقیقاً ۱ شود",
            "عددی بین ۱− و ۱",
            "فقط صفر یا یک",
            "همیشه بزرگ‌تر از یک"
          ],
          "answer": 0,
          "explanation": "Softmax برای طبقه‌بندی چنددسته‌ای است و خروجی‌ها را به احتمال تبدیل می‌کند؛ مجموع همهٔ احتمال‌ها ۱ می‌شود. خروجی صفر/یک مربوط به تابع پله‌ای و بازهٔ ۱− تا ۱ مربوط به Tanh است."
        }
      ],
      "tags": [
        "شبکهٔ عصبی",
        "پرسپترون",
        "یادگیری عمیق",
        "تابع فعال‌ساز"
      ]
    },
    {
      "id": "prog-6",
      "subjectId": "prog",
      "week": 11,
      "order": 6,
      "title": "حافظهٔ پویا، struct، فایل و مبانی شیءگرایی",
      "subtitle": "پشته در برابر هیپ، malloc و free، struct و دسترسی با . و ->، کار با فایل و چهار ستون برنامه‌نویسی شیءگرا.",
      "minutes": 17,
      "tags": [
        "malloc و free",
        "struct",
        "حافظه پویا",
        "برنامه‌نویسی شیءگرا"
      ],
      "objectives": [
        "تفاوت حافظهٔ پشته (Stack) و هیپ (Heap) را توضیح بدهی",
        "با malloc، calloc و free حافظهٔ پویا مدیریت کنی",
        "struct را تعریف و با نقطه و فلش دسترسی پیدا کنی",
        "چهار مفهوم اصلی شیءگرایی را نام ببری و مثال بزنی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "تا اینجا آرایه‌ها اندازه‌شان را موقع کامپایل می‌گرفتیم. اما اگر اندازه فقط موقع اجرای برنامه معلوم شود چه؟ برای این حالت از **حافظهٔ پویا (Dynamic Memory)** استفاده می‌کنیم که از ناحیه‌ای به نام **هیپ (Heap)** گرفته می‌شود. دو ناحیهٔ مهم حافظه را از هم تشخیص بده: **پشته (Stack)** برای متغیرهای محلی و قاب‌های فراخوانی (سریع ولی محدود) و **هیپ** برای حافظه‌ای که خودمان درخواست می‌کنیم (بزرگ‌تر ولی باید آزادش کنیم)."
        },
        {
          "type": "h",
          "text": "مدیریت حافظهٔ پویا"
        },
        {
          "type": "list",
          "items": [
            "`malloc(size)` یک بلوک خام از هیپ می‌گیرد؛ اگر ناموفق باشد `NULL` برمی‌گرداند. `int *p = (int *) malloc(n * sizeof(int));`",
            "`calloc(n, size)` حافظه را می‌گیرد و **صفر** می‌کند؛ `realloc(p, newSize)` اندازهٔ بلوک را تغییر می‌دهد.",
            "`free(p)` بلوک را آزاد می‌کند؛ برای هر malloc باید یک free داشته باشیم.",
            "**نشت حافظه (Memory Leak):** اگر حافظه را نگیری و فراموش کنی آزاد کنی.",
            "**آویزان/معلق (Dangling Pointer):** اشاره‌گری که بعد از free هنوز به همان آدرس اشاره می‌کند؛ استفاده از آن خطاست.",
            "**دسترسی دوگانه (Double Free):** آزاد کردن یک بلوک دو بار، خطای جدی است."
          ]
        },
        {
          "type": "code",
          "text": "int n = 5;\nint *arr = (int *) malloc(n * sizeof(int));\nif (arr == NULL) return 1;   /* بررسی خطا */\nfor (int i = 0; i < n; i++) arr[i] = i * 2;\nfree(arr);\narr = NULL;                   /* جلوگیری از اشاره‌گر معلق */"
        },
        {
          "type": "h",
          "text": "ساختار (struct)"
        },
        {
          "type": "p",
          "text": "**struct** نوع داده‌ای سفارشی می‌سازد که چند عضو از نوع‌های مختلف را در یک واحد جمع می‌کند؛ مثل یک کارت هویتی که نام، سن و معدل دارد. اعضای یک struct را با نقطه `.` (روی خود متغیر) و با فلش `->` (روی اشاره‌گر به struct) دسترسی می‌گیریم: `s.name` یا `p->name`. `typedef` نام کوتاه‌تر می‌سازد و `union` هم شبیه struct است ولی همهٔ اعضایش یک فضای حافظه را به اشتراک می‌گذارند (فقط یکی در هر لحظه معتبر)."
        },
        {
          "type": "code",
          "text": "typedef struct {\n    char name[20];\n    int age;\n    float gpa;\n} Student;\n\nStudent s = {\"Ali\", 21, 17.5};\nprintf(\"%s\", s.name);\n\nStudent *p = &s;\np->age = 22;        /* معادل (*p).age = 22 */"
        },
        {
          "type": "h",
          "text": "فایل در C"
        },
        {
          "type": "p",
          "text": "برای کار با فایل، اشاره‌گر `FILE *` می‌گیریم: `FILE *fp = fopen(\"data.txt\", \"r\");`. حالت‌های باز کردن: `\"r\"` خواندن (فایل باید وجود داشته باشد)، `\"w\"` نوشتن (اگر نبود می‌سازد، اگر بود پاک می‌کند)، `\"a\"` اضافه‌کردن به انتهای فایل، `\"r+\"` خواندن و نوشتن. توابع `fscanf`/`fprintf` برای خواندن/نوشتن قالب‌دار، `fgets`/`fputs` برای خط، و `fclose(fp)` برای بستن. همیشه خروجی fopen را بررسی کن که NULL نباشد."
        },
        {
          "type": "h",
          "text": "چهار ستون برنامه‌نویسی شیءگرا (OOP)"
        },
        {
          "type": "table",
          "head": [
            "مفهوم",
            "معنی",
            "مثال"
          ],
          "rows": [
            [
              "کپسوله‌سازی (Encapsulation)",
              "داده و توابع مربوط را در یک کلاس جمع و جزئیات پیاده‌سازی را پنهان می‌کنیم",
              "کلاس BankAccount با متد سپرده‌گذاری که به موجودی خصوصی دسترسی امن می‌دهد"
            ],
            [
              "وراثت (Inheritance)",
              "کلاس فرزند ویژگی‌های کلاس پدر را به ارث می‌برد و می‌تواند گسترش دهد",
              "کلاس SavingsAccount از BankAccount ارث می‌برد"
            ],
            [
              "چندریختی (Polymorphism)",
              "یک نام متد، رفتار مناسب شیء خودش را اجرا می‌کند (بازنویسی/Overriding)",
              "متد area() برای شکل دایره و مربع خروجی متفاوت می‌دهد"
            ],
            [
              "انتزاع (Abstraction)",
              "فقط قابلیت‌های مهم را نشان می‌دهیم و جزئیات را پنهان می‌کنیم",
              "راننده با پدال گاز کار می‌کند بدون دانستن جزئیات موتور"
            ]
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "در C++ کلاس (class) عضوهای پیش‌فرض private دارند ولی struct همه‌چیز public است؛ در C کلاس و OOP وجود ندارد (فقط struct). `sizeof` یک struct ممکن است از جمع اعضا بیشتر باشد به‌خاطر **padding** برای هم‌ترازی حافظه (Alignment). یادت باشد: هر malloc → یک free؛ استفاده از حافظهٔ آزادشده = خطا؛ مقدار برگشتی malloc را حتماً بررسی کن. \"قالب پیاده‌سازی\" در C برای OOP با struct و اشاره‌گر به تابع ممکن است ولی زبان اصلی این شیوه C++ و Java و Python است."
        },
        {
          "type": "note",
          "text": "در امتحان، سؤال‌های «خروجی برنامه» با malloc و struct رایج‌اند: وقتی `p->age` را عوض می‌کنیم، چون p به همان s اشاره می‌کند، مقدار s.age هم عوض می‌شود؛ این همان نکتهٔ مقدمه‌ای درس اشاره‌گر است."
        }
      ],
      "terms": [
        {
          "fa": "هیپ",
          "en": "Heap",
          "meaning": "ناحیه‌ای از حافظه برای تخصیص پویا که با malloc/calloc گرفته و با free آزاد می‌شود."
        },
        {
          "fa": "نشت حافظه",
          "en": "Memory Leak",
          "meaning": "گرفتن حافظهٔ پویا و فراموش‌کردن آزادسازی آن؛ برنامه با گذشت زمان حافظه از دست می‌دهد."
        },
        {
          "fa": "ساختار",
          "en": "struct",
          "meaning": "نوع داده‌ای ترکیبی که چند عضو از نوع‌های مختلف را در یک واحد جمع می‌کند."
        },
        {
          "fa": "کپسوله‌سازی",
          "en": "Encapsulation",
          "meaning": "جمع‌کردن داده و متدها در یک کلاس و محدود کردن دسترسی مستقیم به جزئیات."
        },
        {
          "fa": "چندریختی",
          "en": "Polymorphism",
          "meaning": "یک رابط مشترک با رفتارهای متفاوت بسته به نوع شیء."
        }
      ],
      "goldenPoints": [
        "Stack: متغیرهای محلی و قاب‌ها (سریع، محدود)؛ Heap: حافظهٔ پویا با malloc/free (بزرگ‌تر).",
        "malloc خام، calloc صفرشده، realloc تغییر اندازه؛ هر malloc یک free.",
        "struct با . روی متغیر و با -> روی اشاره‌گر؛ sizeof ممکن است padding داشته باشد.",
        "فایل: fopen حالت‌ها r/w/a/r+، خواندن fscanf/fgets، بستن fclose.",
        "OOP: کپسوله‌سازی، وراثت، چندریختی، انتزاع."
      ],
      "flashcards": [
        {
          "front": "تفاوت Stack و Heap در حافظه چیست؟",
          "back": "Stack برای متغیرهای محلی و قاب‌های فراخوانی است، سریع و محدود؛ Heap برای حافظهٔ پویا است که با malloc می‌گیری و با free آزاد می‌کنی."
        },
        {
          "front": "تفاوت malloc و calloc چیست؟",
          "back": "calloc حافظه را صفر می‌کند ولی malloc بلوک خام (بدون مقداردهی) برمی‌گرداند."
        },
        {
          "front": "نشت حافظه (Memory Leak) چیست؟",
          "back": "وقتی حافظه‌ای را با malloc بگیری و هرگز free نکنی؛ برنامه حافظه از دست می‌دهد."
        },
        {
          "front": "برای دسترسی به عضو یک struct از طریق اشاره‌گر از چه عملگری استفاده می‌شود؟",
          "back": "فلش ->؛ مثلاً p->name معادل (*p).name است."
        },
        {
          "front": "حالت \"w\" در fopen چه می‌کند؟",
          "back": "فایل را برای نوشتن باز می‌کند؛ اگر فایل موجود باشد محتوایش پاک می‌شود و اگر نباشد فایل جدید ساخته می‌شود."
        },
        {
          "front": "چهار ستون شیءگرایی را نام ببر.",
          "back": "کپسوله‌سازی، وراثت، چندریختی و انتزاع."
        }
      ],
      "quiz": [
        {
          "q": "کدام تابع حافظهٔ پویا را صفرشده برمی‌گرداند؟",
          "options": [
            "malloc",
            "calloc",
            "realloc",
            "free"
          ],
          "answer": 1,
          "explanation": "calloc(n, size) حافظه را می‌گیرد و همهٔ بایت‌هایش را صفر می‌کند؛ malloc بلوک خام بدون مقداردهی می‌دهد."
        },
        {
          "q": "اگر اشاره‌گری به struct تعریف کنیم (`Student *p;`) برای دسترسی به age کدام درست است؟",
          "options": [
            "p.age",
            "p->age",
            "*p.age",
            "&p.age"
          ],
          "answer": 1,
          "explanation": "برای اشاره‌گر به struct از -> استفاده می‌شود: p->age معادل (*p).age است؛ . فقط برای خود متغیر struct است."
        },
        {
          "q": "در کدام حالت fopen اگر فایل وجود نداشته باشد، فایل جدید می‌سازد؟",
          "options": [
            "\"r\"",
            "\"w\" و \"a\"",
            "\"r\" و \"w\"",
            "فقط \"r+\""
          ],
          "answer": 1,
          "explanation": "حالت \"w\" برای نوشتن (فایل موجود را پاک و در صورت نبودن می‌سازد) و \"a\" برای افزودن (در صورت نبودن می‌سازد)؛ \"r\" باید فایل موجود باشد."
        },
        {
          "q": "کدام گزینه جزو چهار ستون برنامه‌نویسی شیءگرا نیست؟",
          "options": [
            "کپسوله‌سازی",
            "وراثت",
            "چندریختی",
            "بازگشت"
          ],
          "answer": 3,
          "explanation": "چهار ستون OOP: کپسوله‌سازی، وراثت، چندریختی و انتزاع. بازگشت یک تکنیک برنامه‌نویسی (تابع خودخوان) است نه مفهوم OOP."
        },
        {
          "q": "استفاده از اشاره‌گری که حافظه‌اش free شده چه نام دارد؟",
          "options": [
            "Memory Leak",
            "Dangling Pointer",
            "Stack Overflow",
            "Segfault نامعتبر"
          ],
          "answer": 1,
          "explanation": "اشاره‌گر معلق/آویزان (Dangling) بعد از free هنوز به آدرس آزادشده اشاره می‌کند؛ استفاده از آن رفتار نامشخص دارد. نشت حافظه فراموشی free است."
        }
      ]
    },
    {
      "id": "logic-6",
      "subjectId": "logic",
      "week": 11,
      "order": 6,
      "title": "مدارهای ترتیبی: فلیپ‌فلاپ‌ها، شمارنده‌ها و شیفت رجیستر",
      "subtitle": "لچ در برابر فلیپ‌فلاپ، جدول حالات SR/D/JK/T، فلیپ‌فلاپ D در لبهٔ کلاک، شمارنده‌های سنکرون و آسنکرون و شیفت رجیستر.",
      "minutes": 18,
      "tags": [
        "فلیپ‌فلاپ",
        "شمارنده",
        "JK",
        "شیفت رجیستر"
      ],
      "objectives": [
        "تفاوت مدار ترکیبی و ترتیبی و نقش کلاک را توضیح بدهی",
        "لچ و فلیپ‌فلاپ را مقایسه کنی و انواع SR، D، JK و T را بشناسی",
        "کار شمارندهٔ آسنکرون و سنکرون و مود شمارنده را بگویی",
        "شیفت رجیستر و کاربردهایش را بگویی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "تا اینجا مدارهایی داشتیم که حافظه نداشتند. اما کامپیوتر باید یادش بماند در چه مرحله‌ای است، پس به **مدار ترتیبی** نیاز دارد: مداری که خروجی‌اش به ورودی‌های فعلی **و** حالت قبلی‌اش بستگی دارد. عنصر پایهٔ حافظه در منطق دیجیتال، **فلیپ‌فلاپ** است که یک بیت را نگه می‌دارد."
        },
        {
          "type": "analogy",
          "title": "لچ و فلیپ‌فلاپ مثل در و قفل",
          "text": "لچ مثل دری است که تا وقتی سیگنال فعال (سطحی) است باز می‌ماند و تغییرات ورودی را عبور می‌دهد؛ فلیپ‌فلاپ مثل دری است که فقط در لحظهٔ یک «تیک» ساعت (لبهٔ کلاک) باز و بسته می‌شود و فقط همان لحظه ورودی را می‌گیرد. به همین دلیل فلیپ‌فلاپ خروجی را تا تیک بعدی ثابت نگه می‌دارد."
        },
        {
          "type": "h",
          "text": "لچ (Latch) در برابر فلیپ‌فلاپ (Flip-Flop)"
        },
        {
          "type": "p",
          "text": "**لچ** با سطح سیگنال کنترل کار می‌کند و در تمام مدتی که Enable فعال است شفاف است (تغییر ورودی به خروجی می‌رسد). **فلیپ‌فلاپ** با لبهٔ کلاک کار می‌کند (لبهٔ بالا رونده یا پایین رونده) و فقط در همان لحظه ورودی را می‌خواند. فلیپ‌فلاپ‌ها را لبه‌ای (Edge-Triggered) می‌نامند؛ به همین خاطر در طراحی مدارهای سنکرون (همه با یک کلاک) پایهٔ کار هستند."
        },
        {
          "type": "table",
          "head": [
            "نوع",
            "ورودی‌ها",
            "رفتار کوتاه",
            "کاربرد"
          ],
          "rows": [
            [
              "SR (لچ/فلیپ‌فلاپ)",
              "S، R",
              "S=1 → تنظیم (Q=1)، R=1 → ریست (Q=0)؛ حالت S=R=1 ممنوع/نامعتبر",
              "ساده‌ترین حافظهٔ یک‌بیتی"
            ],
            [
              "D (دیتا)",
              "D",
              "خروجی Q در لبهٔ کلاک برابر D می‌شود (Q_next = D)",
              "ثبات، لچ داده، پایهٔ رجیسترها"
            ],
            [
              "JK",
              "J، K",
              "J=K=0 نگه‌داری؛ J=0,K=1 ریست؛ J=1,K=0 تنظیم؛ J=K=1 تگل (معکوس) — S=R=1 را حل می‌کند",
              "شمارنده و تقسیم فرکانس"
            ],
            [
              "T (تگل)",
              "T",
              "T=0 نگه‌داری، T=1 معکوس شدن خروجی در هر لبهٔ کلاک",
              "شمارنده و مدارهای تگل"
            ]
          ]
        },
        {
          "type": "h",
          "text": "شمارنده‌ها (Counters)"
        },
        {
          "type": "p",
          "text": "**شمارندهٔ آسنکرون (موجی / Ripple):** خروجی هر فلیپ‌فلاپ، کلاک فلیپ‌فلاپ بعدی را می‌زند؛ مثل زنجیر دومینو. ساده و کم‌هزینه است ولی چون هر مرحله منتظر مرحلهٔ قبل است، در فرکانس بالا خطا و تأخیر دارد. **شمارندهٔ سنکرون:** کلاک همهٔ فلیپ‌فلاپ‌ها یکی است و منطق ترکیبی (مثلاً گیت‌های AND) تعیین می‌کند کدام فلیپ‌فلاپ در هر تیک تگل شود؛ سریع‌تر و قابل اعتمادتر ولی گیت بیشتری می‌خواهد. **مود شمارنده (Mod-N):** عددی که شمارنده در آن به صفر برمی‌گردد؛ مثلاً شمارندهٔ مود ۱۰ از ۰ تا ۹ می‌شمارد و با N فلیپ‌فلاپ حداکثر مود ۲^N قابل ساخت است (مود ۶ با ۳ فلیپ‌فلاپ)."
        },
        {
          "type": "p",
          "text": "**شمارندهٔ حلقوی (Ring)** یک بیت ۱ را در یک شیفت رجیستر می‌چرخاند (N فلیپ‌فلاپ → N حالت)؛ **شمارندهٔ جانسون (Johnson / Twisted-Ring)** خروجی آخر را نقیض‌شده به ورودی اول برمی‌گرداند و ۲N حالت دارد. **شیفت رجیستر (Shift Register):** با هر تیک کلاک، بیت‌ها یک خانه جابه‌جا می‌شوند (چپ یا راست)؛ برای تبدیل سریال↔موازی، تأخیر خطی و ضرب/تقسیم سریع استفاده می‌شود."
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "فلیپ‌فلاپ D ساده‌ترین است: Q_next = D. فلیپ‌فلاپ JK با J=K=1 تگل می‌کند و برای شمارنده‌ها و تقسیم فرکانس استفاده می‌شود؛ T هم دقیقاً همان حالت تگل JK است. در شمارندهٔ سنکرون n بیتی، تعداد حالت‌ها ۲^n و در جانسون ۲n و در حلقوی n است. برای ساخت شمارندهٔ مود ۶ با شمارندهٔ آسنکرون، وقتی به ۶ رسید (0110) باید ریست شود؛ ورودی ریست/کلیر این کار را انجام می‌دهد. حداکثر فرکانس شمارندهٔ موجی از فرکانس شمارندهٔ سنکرون کمتر است."
        },
        {
          "type": "note",
          "text": "جدول تحریک (Excitation Table) فلیپ‌فلاپ‌ها تعیین می‌کند برای رساندن Q فعلی به Q بعدی چه ورودی‌ای لازم است؛ سؤال‌های طراحی شمارنده در کنکور معمولاً از همین جدول‌ها می‌آیند. در سمت چپ، شکل فلیپ‌فلاپ D با لبهٔ کلاک و یک شمارندهٔ ۲ بیتی نمونه رسم شده است."
        }
      ],
      "terms": [
        {
          "fa": "مدار ترتیبی",
          "en": "Sequential Circuit",
          "meaning": "مدار دارای حافظه که خروجی‌اش به ورودی فعلی و حالت قبلی وابسته است."
        },
        {
          "fa": "لچ",
          "en": "Latch",
          "meaning": "عنصر حافظهٔ سطحی که تا وقتی Enable فعال است ورودی را به خروجی عبور می‌دهد."
        },
        {
          "fa": "فلیپ‌فلاپ",
          "en": "Flip-Flop",
          "meaning": "عنصر حافظهٔ لبه‌ای که فقط در لبهٔ کلاک ورودی را می‌گیرد و یک بیت نگه می‌دارد."
        },
        {
          "fa": "فلیپ‌فلاپ JK",
          "en": "JK Flip-Flop",
          "meaning": "فلیپ‌فلاپ دوورودی که حالت J=K=1 آن تگل (معکوس) می‌کند؛ پرکاربرد در شمارنده."
        },
        {
          "fa": "شمارنده",
          "en": "Counter",
          "meaning": "مدار ترتیبی که در هر تیک کلاک عدد را یکی جلو می‌برد؛ سنکرون یا آسنکرون."
        }
      ],
      "goldenPoints": [
        "ترکیبی = بدون حافظه؛ ترتیبی = با حافظه (فلیپ‌فلاپ + کلاک).",
        "لچ با سطح کنترل کار می‌کند؛ فلیپ‌فلاپ با لبهٔ کلاک.",
        "D: Q_next=D؛ JK با J=K=1 تگل می‌کند؛ T=1 تگل.",
        "شمارندهٔ سنکرون کلاک مشترک دارد و سریع‌تر است؛ آسنکرون نقلی و ساده‌تر.",
        "شمارندهٔ N فلیپ‌فلاپی: حداکثر ۲^N حالت؛ حلقوی N حالت؛ جانسون ۲N حالت."
      ],
      "flashcards": [
        {
          "front": "تفاوت لچ و فلیپ‌فلاپ چیست؟",
          "back": "لچ سطحی است و تا فعال بودن Enable شفاف می‌ماند؛ فلیپ‌فلاپ لبه‌ای است و فقط در لبهٔ کلاک مقدار ورودی را می‌گیرد."
        },
        {
          "front": "در فلیپ‌فلاپ JK وقتی J=K=1 باشد چه می‌شود؟",
          "back": "خروجی در هر لبهٔ کلاک معکوس (Toggle) می‌شود؛ همین حالت آن را برای شمارنده مناسب می‌کند."
        },
        {
          "front": "رابطهٔ فلیپ‌فلاپ D چیست؟",
          "back": "Q_next = D؛ در لبهٔ کلاک خروجی برابر ورودی D می‌شود."
        },
        {
          "front": "تفاوت شمارندهٔ سنکرون و آسنکرون؟",
          "back": "سنکرون کلاک مشترک دارد و تعیین تگل با گیت‌های ترکیبی است (سریع‌تر)؛ آسنکرون خروجی هر فلیپ‌فلاپ کلاک بعدی است (ساده‌تر ولی کندتر)."
        },
        {
          "front": "شمارندهٔ حلقوی و جانسون چند حالت دارند؟",
          "back": "حلقوی با N فلیپ‌فلاپ N حالت؛ جانسون با N فلیپ‌فلاپ ۲N حالت دارد."
        },
        {
          "front": "شمارندهٔ مود ۶ حداقل چند فلیپ‌فلاپ می‌خواهد؟",
          "back": "۳ فلیپ‌فلاپ؛ چون ۲^۲=۴ کمتر از ۶ است و ۲^۳=۸ ظرفیت لازم را دارد."
        }
      ],
      "quiz": [
        {
          "q": "کدام قطعه فقط در لبهٔ کلاک داده را می‌گیرد؟",
          "options": [
            "لچ",
            "فلیپ‌فلاپ لبه‌ای",
            "دیکدر",
            "مالتی‌پلکسر"
          ],
          "answer": 1,
          "explanation": "فلیپ‌فلاپ لبه‌ای فقط در لحظهٔ لبهٔ کلاک (بالا یا پایین رونده) ورودی را می‌خواند؛ لچ در تمام مدت فعال بودن Enable شفاف است."
        },
        {
          "q": "در فلیپ‌فلاپ JK با J=1 و K=0، خروجی بعدی چه می‌شود؟",
          "options": [
            "معکوس می‌شود",
            "۱ می‌شود (تنظیم)",
            "۰ می‌شود (ریست)",
            "تغییر نمی‌کند"
          ],
          "answer": 1,
          "explanation": "J=1 و K=0 حالت Set است؛ در تیک کلاک Q=1 می‌شود."
        },
        {
          "q": "شمارندهٔ جانسون با ۴ فلیپ‌فلاپ چند حالت دارد؟",
          "options": [
            "۴",
            "۸",
            "۱۶",
            "۶"
          ],
          "answer": 1,
          "explanation": "شمارندهٔ جانسون با N فلیپ‌فلاپ ۲N حالت دارد؛ ۲×۴ = ۸."
        },
        {
          "q": "کدام گزینه دربارهٔ شمارندهٔ سنکرون درست است؟",
          "options": [
            "کلاک هر فلیپ‌فلاپ از خروجی قبلی می‌آید",
            "همهٔ فلیپ‌فلاپ‌ها کلاک مشترک دارند",
            "هیچ گیتی ندارد",
            "فقط تا مود ۲ کار می‌کند"
          ],
          "answer": 1,
          "explanation": "در شمارندهٔ سنکرون کلاک همهٔ فلیپ‌فلاپ‌ها یکی است و منطق ترکیبی تعیین می‌کند کدام‌یک تگل کنند؛ این باعث سرعت و پایداری بیشتر می‌شود."
        },
        {
          "q": "فلیپ‌فلاپ T با T=1 چه کاری می‌کند؟",
          "options": [
            "خروجی را ثابت نگه می‌دارد",
            "خروجی را معکوس می‌کند",
            "خروجی را صفر می‌کند",
            "ورودی را به خروجی وصل می‌کند"
          ],
          "answer": 1,
          "explanation": "فلیپ‌فلاپ T (Toggle) با T=1 در هر لبهٔ کلاک خروجی را معکوس می‌کند؛ T=0 خروجی را نگه می‌دارد."
        }
      ]
    },
    {
      "id": "arch-6",
      "subjectId": "arch",
      "week": 11,
      "order": 6,
      "title": "ورودی/خروجی، وقفه، DMA و سنجش کارایی",
      "subtitle": "روش‌های I/O برنامه‌ریزی‌شده، وقفه‌ای و DMA، گذرگاه‌ها، دیسک، و فرمول‌های CPI و MIPS.",
      "minutes": 17,
      "tags": [
        "DMA",
        "وقفه",
        "CPI",
        "I/O"
      ],
      "objectives": [
        "سه روش ورودی/خروجی را مقایسه کنی",
        "بگویی DMA چرا و چگونه بار CPU را کم می‌کند",
        "اجزای گذرگاه و کار هر کدام را بشناسی",
        "با CPI، MIPS و زمان اجرا سرعت یک پردازنده را حساب کنی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "پردازنده باید بتواند با دنیای بیرون حرف بزند: صفحه‌کلید، دیسک، کارت گرافیک و … . به این ارتباط، **ورودی/خروجی (I/O)** می‌گویند. سه روش اصلی برای آن وجود دارد که هر سه در کنکور سؤال دارند: برنامه‌ریزی‌شده (Polling)، وقفه‌ای (Interrupt-Driven) و دسترسی مستقیم به حافظه (DMA)."
        },
        {
          "type": "table",
          "head": [
            "روش",
            "چطور کار می‌کند",
            "بار CPU",
            "مناسب برای"
          ],
          "rows": [
            [
              "برنامه‌ریزی‌شده (Polling)",
              "CPU مکرراً وضعیت دستگاه را می‌پرسد («آماده‌ای؟») تا وقتی آماده شود",
              "زیاد؛ CPU در حلقهٔ انتظار می‌ماند",
              "دستگاه‌های خیلی سریع یا کارهای ساده"
            ],
            [
              "وقفه‌ای (Interrupt)",
              "دستگاه وقتی آماده شد به CPU وقفه می‌دهد؛ CPU کار خودش را می‌کند و وسط آن سرویس دهنده را اجرا می‌کند",
              "متوسط؛ CPU بدون کار بیهوده منتظر نمی‌ماند",
              "صفحه‌کلید، ماوس، تایمر، بیشتر دستگاه‌ها"
            ],
            [
              "DMA (Direct Memory Access)",
              "یک کنترلر مستقل داده را مستقیم بین دستگاه و حافظه جابه‌جا می‌کند؛ CPU فقط شروع و پایان را می‌فهمد",
              "خیلی کم؛ فقط در ابتدا و انتهای انتقال",
              "دیسک، کارت گرافیک، انتقال‌های دادهٔ حجیم"
            ]
          ]
        },
        {
          "type": "analogy",
          "title": "سفارش پیک",
          "text": "Polling مثل این است که مدام به آشپزخانه زنگ بزنی و بپرسی غذا آماده شد؟ (خودت هم وقتت تلف می‌شود). Interrupt مثل این است که آشپزخانه وقتی غذا آماده شد صدایت کند. DMA مثل این است که پیک بگیرد و غذا را مستقیم به خانه‌ات بیاورد؛ تو فقط در و را باز می‌کنی و ناهار آماده است."
        },
        {
          "type": "h",
          "text": "گذرگاه‌ها (Buses)"
        },
        {
          "type": "p",
          "text": "**گذرگاه** مسیر مشترک ارتباطی بین اجزاست. سه نوع سیگنال دارد: **گذرگاه آدرس** که آدرس حافظه یا دستگاه را می‌فرستد (پهنا‌ی آن سقف فضای آدرس‌دهی را تعیین می‌کند؛ پهنای ۱۶ بیت → ۲^۱۶ آدرس)، **گذرگاه داده** که داده را جابه‌جا می‌کند (پهنای آن اندازهٔ کلمهٔ داده را می‌سازد) و **گذرگاه کنترل** که سیگنال‌های خواندن/نوشتن، وقفه و ساعت را می‌برد. اگر همه روی یک گذرگاه باشند (Van Neumann) واکشی دستور و داده نمی‌تواند هم‌زمان باشد؛ معماری هاروارد دو گذرگاه جدا دارد."
        },
        {
          "type": "h",
          "text": "کارایی پردازنده: CPI، MIPS و زمان اجرا"
        },
        {
          "type": "p",
          "text": "برای مقایسهٔ پردازنده‌ها سه عدد مهم داریم: **فرکانس (f)** یا دورهٔ ساعت (T = 1/f)، **CPI** (میانگین سیکل لازم برای هر دستور) و **تعداد دستورها (IC)**. مهم‌ترین فرمول: `زمان اجرا = IC × CPI × T` و با فرکانس: `زمان اجرا = IC × CPI ÷ f`. **MIPS** یعنی میلیون دستور در ثانیه: `MIPS = f ÷ (CPI × ۱۰^۶)`. در برنامه‌ها می‌توان نوع دستورها را جدا حساب کرد: CPI کل = مجموعِ (سهم هر نوع دستور × CPI آن نوع)."
        },
        {
          "type": "steps",
          "items": [
            "مثال ۱: برنامه‌ای ۲ میلیون دستور دارد، CPI=۲ و ساعت ۲ گیگاهرتز است → زمان = ۲×۱۰^۶ × ۲ ÷ (۲×۱۰^۹) = ۰٫۰۰۲ ثانیه = ۲ میلی‌ثانیه.",
            "مثال ۲: اگر ۳۰٪ دستورها حافظه‌ای با CPI=۴، ۵۰٪ حسابی با CPI=۱ و ۲۰٪ پرش با CPI=۳ باشند: CPI = ۰٫۳×۴ + ۰٫۵×۱ + ۰٫۲×۳ = ۱٫۲ + ۰٫۵ + ۰٫۶ = ۲٫۳.",
            "MIPS برای همان برنامه با f=۲۳۰ مگاهرتز؟ MIPS = f ÷ (CPI×۱۰^۶) = ۲۳۰ ÷ ۲٫۳ = ۱۰۰ MIPS.",
            "قانون آمدال (Amdahl): اگر بخشی از برنامه را k برابر سریع‌تر کنی، سود کل محدود به همان نسبت است؛ سرعت کل = ۱ ÷ ((۱−p) + p/k) که p سهم آن بخش است."
          ]
        },
        {
          "type": "p",
          "text": "**دیسک مغناطیسی** سه زمان دارد: زمان جست‌وجو (Seek، حرکت بازوی خواننده تا شیار)، زمان تأخیر چرخشی (Rotational Latency، رسیدن سکتور زیر هد) و زمان انتقال (Transfer). دیسک‌های SSD این تأخیر مکانیکی را ندارند. **وقفه سریع/غیرقابل‌پوشانی** هم یعنی وقفه‌های مهم را نمی‌شود موقتاً خاموش کرد؛ بعضی وقفه‌ها قابل پوشانی (Maskable) هستند."
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "DMA یعنی CPU داده را خودش جابه‌جا نمی‌کند؛ فقط به کنترلر DMA فرمان می‌دهد و بعد وقفهٔ اتمام می‌گیرد. در مقایسهٔ پردازنده‌ها، پردازنده‌ای که فرکانس بالا دارد ولی CPI بدی دارد ممکن است از پردازنده‌ای با فرکانس کمتر و CPI بهتر کندتر باشد؛ همیشه «زمان اجرا» را مقایسه کن نه فقط فرکانس را. MIPS با CPI نسبت عکس دارد: هرچه CPI کمتر، MIPS بیشتر. پهنای گذرگاه آدرس n بیت → ۲^n خانهٔ قابل آدرس‌دهی."
        },
        {
          "type": "note",
          "text": "در معماری‌های امروزی، بیشتر دستگاه‌های پرسرعت (SSD، گرافیک، کارت‌های توسعه) از DMA و وقفه‌های MSI استفاده می‌کنند. سؤال کنکور ممکن است بپرسد «کدام روش کمترین درگیری CPU را دارد؟» جواب: DMA؛ «کدام روش CPU را در حلقهٔ انتظار نگه می‌دارد؟» جواب: Polling."
        }
      ],
      "terms": [
        {
          "fa": "ورودی/خروجی برنامه‌ریزی‌شده",
          "en": "Programmed I/O (Polling)",
          "meaning": "CPU مکرراً وضعیت دستگاه را بررسی می‌کند و تا آماده‌شدن در حلقه می‌ماند."
        },
        {
          "fa": "وقفه",
          "en": "Interrupt",
          "meaning": "سیگنالی که دستگاه برای جلب توجه CPU می‌فرستد تا برنامهٔ سرویس وقفه اجرا شود."
        },
        {
          "fa": "دسترسی مستقیم به حافظه",
          "en": "DMA",
          "meaning": "کنترلر مستقل داده را بدون عبور از CPU بین دستگاه و حافظه منتقل می‌کند."
        },
        {
          "fa": "CPI",
          "en": "Cycles Per Instruction",
          "meaning": "میانگین تعداد سیکل‌های ساعت برای هر دستور."
        },
        {
          "fa": "MIPS",
          "en": "Million Instructions Per Second",
          "meaning": "تعداد میلیون دستور اجراشده در ثانیه: f ÷ (CPI × ۱۰^۶)."
        }
      ],
      "goldenPoints": [
        "Polling CPU را مشغول می‌کند؛ Interrupt و DMA CPU را آزاد می‌گذارند؛ DMA کمترین درگیری CPU را دارد.",
        "گذرگاه آدرس (پهنایش فضای آدرس)، داده (اندازهٔ کلمه)، کنترل (خواندن/نوشتن/وقفه).",
        "زمان اجرا = IC × CPI × T = IC × CPI ÷ f.",
        "CPI کل = مجموع سهم هر نوع دستور × CPI آن نوع.",
        "MIPS = f ÷ (CPI × ۱۰^۶)؛ پهنای گذرگاه آدرس n بیت → ۲^n خانه."
      ],
      "flashcards": [
        {
          "front": "کدام روش I/O کمترین درگیری CPU را دارد؟",
          "back": "DMA؛ کنترلر DMA خودش داده را جابه‌جا می‌کند و فقط ابتدا و انتهای انتقال به CPU خبر می‌دهد."
        },
        {
          "front": "فرمول زمان اجرای برنامه با CPU چیست؟",
          "back": "زمان = تعداد دستورها × CPI × دورهٔ ساعت = IC × CPI ÷ فرکانس."
        },
        {
          "front": "MIPS چطور محاسبه می‌شود؟",
          "back": "MIPS = فرکانس (هرتز) ÷ (CPI × ۱۰^۶)."
        },
        {
          "front": "اگر گذرگاه آدرس ۲۰ بیت باشد، چند خانه می‌توان آدرس داد؟",
          "back": "۲^۲۰ = حدود ۱ میلیون خانه (۱ مگابایت آدرس‌پذیری بایتی)."
        },
        {
          "front": "Polling چه فرقی با Interrupt دارد؟",
          "back": "در Polling خود CPU پیوسته وضعیت دستگاه را می‌پرسد و وقت تلف می‌شود؛ در Interrupt دستگاه وقتی آماده شد سیگنال می‌دهد و CPU تا آن موقع کار خودش را می‌کند."
        },
        {
          "front": "سه زمان اصلی دیسک مغناطیسی را نام ببر.",
          "back": "زمان جست‌وجو (Seek)، تأخیر چرخشی (Rotational Latency) و زمان انتقال (Transfer)."
        }
      ],
      "quiz": [
        {
          "q": "کدام روش انتقال داده بین دستگاه و حافظه کمترین استفاده از CPU را دارد؟",
          "options": [
            "Polling",
            "Interrupt-Driven هر داده",
            "DMA",
            "دستور PUSH"
          ],
          "answer": 2,
          "explanation": "DMA یک کنترلر مستقل دارد که داده را مستقیم جابه‌جا می‌کند؛ CPU فقط شروع و پایان را مدیریت می‌کند. Polling و وقفه‌به‌ازای‌هر‌داده درگیری بیشتری دارند."
        },
        {
          "q": "برنامه‌ای یک میلیون دستور دارد، CPI برابر ۲ و ساعت ۱ گیگاهرتز است؛ زمان اجرا چقدر است؟",
          "options": [
            "۲ میلی‌ثانیه",
            "۲ میکروثانیه",
            "۰٫۵ میلی‌ثانیه",
            "۲۰۰ میکروثانیه"
          ],
          "answer": 0,
          "explanation": "زمان = IC × CPI ÷ f = (۱۰^۶ × ۲) ÷ ۱۰^۹ = ۰٫۰۰۲ ثانیه = ۲ میلی‌ثانیه."
        },
        {
          "q": "کدام گذرگاه پهنای فضای آدرس‌دهی حافظه را تعیین می‌کند؟",
          "options": [
            "گذرگاه داده",
            "گذرگاه آدرس",
            "گذرگاه کنترل",
            "گذرگاه وقفه"
          ],
          "answer": 1,
          "explanation": "گذرگاه آدرس آدرس خانهٔ حافظه را می‌برد؛ تعداد بیت‌های آن تعیین می‌کند حداکثر چند خانه قابل آدرس‌دهی است (۲^n)."
        },
        {
          "q": "اگر ۴۰٪ دستورها CPI=۳ و ۶۰٪ CPI=۱ داشته باشند، CPI میانگین چند است؟",
          "options": [
            "۱٫۸",
            "۲",
            "۲٫۴",
            "۳"
          ],
          "answer": 0,
          "explanation": "CPI = ۰٫۴×۳ + ۰٫۶×۱ = ۱٫۲ + ۰٫۶ = ۱٫۸."
        },
        {
          "q": "کدام گزینه دربارهٔ وقفه (Interrupt) درست است؟",
          "options": [
            "CPU باید در حلقه منتظر بماند",
            "دستگاه با ارسال سیگنال CPU را از وقوع رویداد باخبر می‌کند",
            "فقط در DMA استفاده می‌شود",
            "وقفه همیشه قابل خاموش شدن است"
          ],
          "answer": 1,
          "explanation": "وقفه سیگنالی از دستگاه یا رویداد به CPU است تا CPU کار جاری را کنار بگذارد و برنامهٔ سرویس وقفه را اجرا کند؛ همهٔ وقفه‌ها لزوماً قابل پوشانی نیستند (مثلاً NMI)."
        }
      ]
    },
    {
      "id": "dsa-6",
      "subjectId": "dsa",
      "week": 11,
      "order": 6,
      "title": "گراف‌ها، پیمایش و جدول هش (Hash Table)",
      "subtitle": "گراف و نمایش‌هایش، BFS و DFS، درخت پوشای کمینه، کوتاه‌ترین مسیر، جدول هش و حل تداخل.",
      "minutes": 16,
      "objectives": [
        "گراف، درجه، مسیر، دور و گراف کامل را تعریف کنی و تعداد یال‌ها را حساب کنی",
        "نمایش ماتریس مجاورت و لیست مجاورت را مقایسه کنی",
        "BFS، DFS، درخت پوشای کمینه و کوتاه‌ترین مسیر را توضیح بدهی",
        "جدول هش، ضریب بار و روش‌های حل تداخل را بشناسی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "گراف‌ها عمومی‌ترین ساختمان داده برای نمایش **رابطه** هستند: دوستان یک گراف اجتماعی، شهرها و جاده‌ها، صفحه‌های وب و لینک‌ها، و پیش‌نیازهای درس‌ها همه گراف‌اند. از درخت‌ها به اینجا می‌رسیم: **درخت همان گراف متصل و بی‌دور است**؛ گراف می‌تواند دور داشته باشد، دو طرفه یا یک‌طرفه باشد و وزن داشته باشد."
        },
        {
          "type": "analogy",
          "title": "گراف مثل نقشهٔ شهر است",
          "text": "تقاطع‌ها راس‌ها (Vertex) و خیابان‌ها یال‌ها (Edge) هستند. اگر خیابان یک‌طرفه باشد گراف جهت‌دار است؛ اگر طول خیابان مهم باشد یال وزن‌دار است. پیمایش گراف یعنی ساختن مسیری که همهٔ تقاطع‌ها را ببیند."
        },
        {
          "type": "h",
          "text": "واژه‌نامهٔ گراف"
        },
        {
          "type": "list",
          "items": [
            "**راس (Vertex) و یال (Edge):** گره‌ها و اتصال‌های بین آن‌ها؛ گراف با V راس و E یال نشان داده می‌شود.",
            "**گراف جهت‌دار (Directed) / بدون جهت (Undirected):** یال یک‌طرفه یا دوطرفه.",
            "**گراف وزن‌دار (Weighted):** هر یال یک عدد (وزن/هزینه) دارد.",
            "**درجه (Degree):** تعداد یال‌های متصل به راس؛ در گراف بدون جهت مجموع درجهٔ همهٔ راس‌ها = ۲E (دست‌دهی / Handshaking). در جهت‌دار، درجهٔ ورودی (In-degree) و خروجی (Out-degree) داریم.",
            "**مسیر (Path) و دور (Cycle):** دنباله‌ای از یال‌ها؛ دور مسیری است که به راس شروع برمی‌گردد.",
            "**گراف همبند (Connected):** بین هر دو راس مسیری وجود دارد.",
            "**گراف کامل (Complete — Kₙ):** هر راس به همهٔ راس‌های دیگر یال دارد؛ تعداد یال‌ها = n(n−1)/2. مثلاً K₅ = ۱۰ یال و K₆ = ۱۵ یال.",
            "**درخت:** گراف همبند و بی‌دور؛ با n راس دقیقاً n−1 یال دارد."
          ]
        },
        {
          "type": "h",
          "text": "نمایش گراف در حافظه"
        },
        {
          "type": "table",
          "head": [
            "روش",
            "فضای حافظه",
            "بررسی وجود یال (u,v)",
            "مناسب چه زمانی؟"
          ],
          "rows": [
            [
              "ماتریس مجاورت (Adjacency Matrix)",
              "O(V²)",
              "O(1)",
              "گراف متراکم (یال‌های زیاد)؛ V کوچک"
            ],
            [
              "لیست مجاورت (Adjacency List)",
              "O(V + E)",
              "O(deg(u))",
              "گراف تُنُک (یال‌های کم)؛ اکثر گراف‌های واقعی"
            ]
          ]
        },
        {
          "type": "h",
          "text": "پیمایش گراف: BFS و DFS"
        },
        {
          "type": "table",
          "head": [
            "ویژگی",
            "BFS (جست‌وجوی سطح‌اول)",
            "DFS (جست‌وجوی عمق‌اول)"
          ],
          "rows": [
            [
              "ساختار داده",
              "صف (Queue)",
              "پشته (Stack) یا بازگشت (Recursion)"
            ],
            [
              "ترتیب",
              "لایه‌به‌لایه از راس شروع",
              "شاخه به شاخه تا انتها و بعد عقب‌گرد"
            ],
            [
              "کوتاه‌ترین مسیر در گراف بی‌وزن",
              "بله (تعداد یال کمینه)",
              "خیر"
            ],
            [
              "پیچیدگی با لیست مجاورت",
              "O(V + E)",
              "O(V + E)"
            ],
            [
              "کاربردها",
              "کوتاه‌ترین مسیر بی‌وزن، پخش (Broadcast)، گراف‌های اجتماعی (فاصله)",
              "تشخیص دور، مرتب‌سازی توپولوژیک، مؤلفه‌های همبند، حل maze"
            ],
            [
              "نکته",
              "باید راس‌های دیده‌شده را علامت زد",
              "با زمان پایان (Finishing Time) مرتب‌سازی توپولوژیک به دست می‌آید"
            ]
          ]
        },
        {
          "type": "p",
          "text": "**مرتب‌سازی توپولوژیک (Topological Sort):** برای گراف جهت‌دار بی‌دور (DAG) ترتیبی خطی از راس‌ها می‌سازد که برای هر یال u→v، راس u قبل از v بیاید — مثل ترتیب خواندن پیش‌نیازهای درس‌ها. اگر گراف دور داشته باشد، مرتب‌سازی توپولوژیک ممکن نیست."
        },
        {
          "type": "h",
          "text": "درخت پوشای کمینه (MST) و کوتاه‌ترین مسیرها"
        },
        {
          "type": "list",
          "items": [
            "**درخت پوشای کمینه (Minimum Spanning Tree):** زیرگراف همبند و بی‌دوری که همهٔ راس‌ها را با کمترین مجموع وزن وصل می‌کند؛ همیشه V−1 یال دارد.",
            "**الگوریتم پریم (Prim):** از یک راس شروع می‌کند و مثل رشد یک جزیره، هر بار کم‌وزن‌ترین یالی را که راس تازه‌ای را اضافه می‌کند انتخاب می‌کند (شبیه دایکسترا با صف اولویت). برای گراف متراکم مناسب است.",
            "**الگوریتم کروسکال (Kruskal):** همهٔ یال‌ها را به ترتیب وزن صعودی می‌بیند و اگر دو سرشان در دو مؤلفهٔ جدا بودند اضافه می‌کند (با ساختار Union-Find برای تشخیص دور)؛ برای گراف تُنُک مناسب است.",
            "**الگوریتم دایکسترا (Dijkstra):** کوتاه‌ترین مسیر از یک مبدأ به همهٔ راس‌ها در گراف وزن‌دار با وزن‌های **نامنفی**؛ با صف اولویت O((V+E) log V).",
            "**الگوریتم بلمن-فورد (Bellman-Ford):** کوتاه‌ترین مسیر با اجازهٔ وزن‌های منفی؛ اگر دور منفی وجود داشته باشد تشخیص می‌دهد؛ پیچیدگی O(V·E).",
            "**الگوریتم فلوید-وارشال (Floyd-Warshall):** کوتاه‌ترین مسیر بین همهٔ جفت‌راس‌ها؛ O(V³)."
          ]
        },
        {
          "type": "table",
          "head": [
            "مسئله",
            "الگوریتم‌ها",
            "نکتهٔ کلیدی"
          ],
          "rows": [
            [
              "درخت پوشای کمینه (MST)",
              "پریم، کروسکال",
              "MST همیشه V−1 یال دارد؛ وزن MST یکتاست (گرچه خود درخت ممکن است یکتا نباشد)"
            ],
            [
              "کوتاه‌ترین مسیر تک‌مبدأ",
              "دایکسترا (وزن نامنفی)، بلمن-فورد (وزن منفی)",
              "دایکسترا با صف اولویت (هیپ) سریع است"
            ],
            [
              "کوتاه‌ترین مسیر همهٔ جفت‌ها",
              "فلوید-وارشال (O(V³))",
              "برای گراف‌های کوچک با وزن منفی مناسب"
            ],
            [
              "پیمایش و مؤلفه‌ها",
              "BFS، DFS",
              "هر دو O(V+E) با لیست مجاورت"
            ]
          ]
        },
        {
          "type": "h",
          "text": "جدول هش (Hash Table): جست‌وجوی تقریباً ثابت"
        },
        {
          "type": "p",
          "text": "**جدول هش** داده‌ها را با یک **تابع هش (Hash Function)** به شاخص آرایه (سطل/خانه) نگاشت می‌کند: کلید ← هش ← شمارهٔ خانه. به همین دلیل جست‌وجو، درج و حذف به‌طور متوسط **O(1)** هستند — بدون اینکه داده‌ها مرتب باشند."
        },
        {
          "type": "list",
          "items": [
            "**ضریب بار (Load Factor):** α = n / m که n تعداد کلیدها و m تعداد خانه‌های جدول است؛ α کوچک‌تر ← تداخل کمتر ولی حافظهٔ بیشتر.",
            "**تداخل (Collision):** دو کلید به یک خانه هش شوند؛ اجتناب‌ناپذیر است (تعداد کلیدها می‌تواند از خانه‌ها بیشتر باشد).",
            "**تابع هش خوب:** یکنواخت پخش کند، سریع باشد و برای کلیدهای مشابه خروجی نزدیک ندهد.",
            "**بدترین حالت:** اگر همهٔ کلیدها به یک خانه بریزند، جست‌وجو O(n) می‌شود؛ پس میانگین O(1) است نه تضمینی."
          ]
        },
        {
          "type": "table",
          "head": [
            "روش حل تداخل",
            "ایده",
            "نکته"
          ],
          "rows": [
            [
              "زنجیره‌ای (Separate Chaining)",
              "هر خانه یک لیست پیوندی از کلیدها دارد",
              "میانگین جست‌وجو O(1 + α)؛ ساده و پرکاربرد"
            ],
            [
              "آزمایش خطی (Linear Probing)",
              "خانهٔ بعدی (i+1) را امتحان کن تا خالی پیدا شود",
              "ساده؛ ولی خوشه‌بندی اولیه (Primary Clustering) می‌سازد"
            ],
            [
              "آزمایش درجه‌دو (Quadratic Probing)",
              "با گام‌های ۱، ۴، ۹، … (i + k²) جست‌وجو کن",
              "خوشه‌بندی کمتر از خطی"
            ],
            [
              "هش مضاعف (Double Hashing)",
              "با تابع هش دوم، گام را تعیین کن",
              "بهترین پخش بین روش‌های Open Addressing"
            ]
          ]
        },
        {
          "type": "p",
          "text": "**مثال آزمایش خطی:** جدول ۷ خانه‌ای (شاخص ۰ تا ۶) و تابع `h(key) = key mod 7`. درج ۱۰: 10 mod 7 = 3 ← خانهٔ ۳. درج ۱۷: 17 mod 7 = 3 ← تداخل؛ خطی جلو برو ← خانهٔ ۴. درج ۲۴: 24 mod 7 = 3 ← خانهٔ ۳ پر، ۴ پر ← خانهٔ ۵."
        },
        {
          "type": "table",
          "head": [
            "شاخص",
            "۰",
            "۱",
            "۲",
            "۳",
            "۴",
            "۵",
            "۶"
          ],
          "rows": [
            [
              "مقدار",
              "—",
              "—",
              "—",
              "10",
              "17",
              "24",
              "—"
            ]
          ]
        },
        {
          "type": "note",
          "text": "در جدول هش، حذف با روش‌های Open Addressing باید با علامت «پاک‌شده (Deleted)» انجام شود نه خالی کردن ساده؛ وگرنه جست‌وجوی کلیدهایی که بعد از آن خانه آمده‌اند زنجیره را قطع می‌بیند و پیدایش نمی‌کند."
        },
        {
          "type": "analogy",
          "title": "جدول هش مثل کشوی بایگانی بر اساس حرف اول اسم",
          "text": "برای پیدا کردن «مریم» مستقیم سر کشوی «م» می‌روی (O(1)). اگر دو نفر هر دو با «م» باشند (تداخل)، یا در همان کشو پشت‌سر هم می‌گذاری (زنجیره‌ای) یا سراغ کشوی بعدی می‌روی (آزمایش خطی). اگر همه اسم‌ها با «م» باشند، همه در یک کشو می‌ریزند و جست‌وجو کند می‌شود (O(n))."
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "گراف کامل Kₙ: n(n−1)/2 یال (K₅=۱۰، K₆=۱۵)؛ مجموع درجه‌ها در گراف بدون جهت = ۲E. ماتریس مجاورت O(V²)، لیست مجاورت O(V+E). BFS با صف و کوتاه‌ترین مسیر بی‌وزن؛ DFS با پشته و مناسب برای دور/توپولوژیک؛ هر دو O(V+E). MST با پریم (رشد از یک راس) یا کروسکال (مرتب کردن یال‌ها + Union-Find)، همیشه V−1 یال. دایکسترا وزن نامنفی؛ بلمن-فورد وزن منفی؛ فلوید O(V³). جدول هش: میانگین O(1)؛ α = n/m؛ تداخل با زنجیره‌ای (O(1+α)) یا Open Addressing (خطی، درجه‌دو، هش مضاعف)."
        },
        {
          "type": "note",
          "text": "در گراف جهت‌دار بدون دور (DAG)، کوتاه‌ترین مسیر را می‌توان حتی با وزن منفی هم با یک مرتب‌سازی توپولوژیک و یک پاس به دست آورد؛ چون ترتیب راس‌ها مشخص است."
        }
      ],
      "terms": [
        {
          "fa": "گراف",
          "en": "Graph",
          "meaning": "ساختار داده‌ای از راس‌ها و یال‌ها برای نمایش رابطه‌ها."
        },
        {
          "fa": "درجه",
          "en": "Degree",
          "meaning": "تعداد یال‌های متصل به یک راس؛ در گراف بدون جهت مجموع درجه‌ها = ۲E."
        },
        {
          "fa": "گراف کامل",
          "en": "Complete Graph (Kₙ)",
          "meaning": "گرافی که هر راس به همهٔ راس‌های دیگر یال دارد؛ n(n−1)/2 یال."
        },
        {
          "fa": "ماتریس مجاورت",
          "en": "Adjacency Matrix",
          "meaning": "نمایش گراف به صورت ماتریس V×V؛ بررسی یال O(1) ولی حافظه O(V²)."
        },
        {
          "fa": "لیست مجاورت",
          "en": "Adjacency List",
          "meaning": "نمایش هر راس با فهرست همسایگانش؛ حافظه O(V+E)."
        },
        {
          "fa": "پیمایش سطح‌اول",
          "en": "Breadth-First Search (BFS)",
          "meaning": "پیمایش لایه‌به‌لایه با صف؛ کوتاه‌ترین مسیر در گراف بی‌وزن."
        },
        {
          "fa": "پیمایش عمق‌اول",
          "en": "Depth-First Search (DFS)",
          "meaning": "پیمایش شاخه‌به‌شاخه با پشته یا بازگشت؛ مناسب تشخیص دور و مرتب‌سازی توپولوژیک."
        },
        {
          "fa": "درخت پوشای کمینه",
          "en": "Minimum Spanning Tree (MST)",
          "meaning": "درخت همبند و بی‌دور با کمترین مجموع وزن که همهٔ راس‌ها را می‌پوشاند؛ V−1 یال."
        },
        {
          "fa": "الگوریتم دایکسترا",
          "en": "Dijkstra",
          "meaning": "کوتاه‌ترین مسیر تک‌مبدأ با وزن‌های نامنفی."
        },
        {
          "fa": "جدول هش",
          "en": "Hash Table",
          "meaning": "نگاشت کلید به شاخص با تابع هش برای جست‌وجوی میانگین O(1)."
        },
        {
          "fa": "ضریب بار",
          "en": "Load Factor (α)",
          "meaning": "نسبت تعداد کلیدها به تعداد خانه‌های جدول هش (n/m)."
        },
        {
          "fa": "تداخل",
          "en": "Collision",
          "meaning": "هش شدن دو کلید به یک خانه؛ با زنجیره‌ای یا Open Addressing حل می‌شود."
        }
      ],
      "goldenPoints": [
        "گراف کامل Kₙ: n(n−1)/2 یال؛ K₅=۱۰؛ مجموع درجه‌های گراف بدون جهت = ۲E؛ درخت با n راس = n−1 یال.",
        "ماتریس مجاورت O(V²) با بررسی یال O(1)؛ لیست مجاورت O(V+E) برای گراف‌های تُنُک.",
        "BFS با صف ← کوتاه‌ترین مسیر در گراف بی‌وزن؛ DFS با پشته ← تشخیص دور، مؤلفه‌ها، مرتب‌سازی توپولوژیک؛ هر دو O(V+E).",
        "MST: پریم (از یک راس رشد می‌کند) و کروسکال (مرتب‌سازی یال‌ها + Union-Find)؛ همیشه V−1 یال.",
        "دایکسترا فقط با وزن نامنفی؛ بلمن-فورد وزن منفی را هم می‌پذیرد و دور منفی را تشخیص می‌دهد؛ فلوید-وارشال O(V³) همهٔ جفت‌ها.",
        "جدول هش: میانگین O(1) و بدترین O(n)؛ α = n/m؛ زنجیره‌ای O(1+α)، آزمایش خطی/درجه‌دو/هش مضاعف از Open Addressing.",
        "مرتب‌سازی توپولوژیک فقط روی گراف جهت‌دار بی‌دور (DAG) ممکن است."
      ],
      "flashcards": [
        {
          "front": "گراف کامل K₅ چند یال دارد و درگراف بدون جهت مجموع درجه‌ها با تعداد یال‌ها چه رابطه‌ای دارد؟",
          "back": "K₅ = ۵×۴÷۲ = ۱۰ یال. در هر گراف بدون جهت، مجموع درجهٔ همهٔ راس‌ها = ۲×تعداد یال‌ها (دست‌دهی)."
        },
        {
          "front": "تفاوت ماتریس مجاورت و لیست مجاورت چیست؟",
          "back": "ماتریس مجاورت V×V است (حافظه O(V²)) ولی وجود یال را در O(1) بررسی می‌کند؛ لیست مجاورت حافظه O(V+E) دارد و برای گراف‌های تُنُک بهتر است."
        },
        {
          "front": "BFS با چه ساختار داده‌ای انجام می‌شود و چه کاربرد ویژه‌ای دارد؟",
          "back": "با صف (Queue). در گراف بدون وزن، کوتاه‌ترین مسیر (کمترین تعداد یال) را از مبدأ پیدا می‌کند؛ پیچیدگی O(V+E)."
        },
        {
          "front": "الگوریتم‌های پریم و کروسکال چه کاری انجام می‌دهند و تفاوتشان چیست؟",
          "back": "هر دو درخت پوشای کمینه (MST) با V−1 یال می‌سازند. پریم از یک راس شروع می‌کند و کم‌وزن‌ترین یال متصل به درخت را اضافه می‌کند (خوب برای گراف متراکم)؛ کروسکال یال‌ها را مرتب می‌کند و اگر دور نسازند اضافه می‌کند (خوب برای گراف تُنُک)."
        },
        {
          "front": "دایکسترا چه محدودیتی دارد و اگر وزن یال منفی باشد از چه الگوریتمی استفاده می‌کنیم؟",
          "back": "دایکسترا فقط برای وزن‌های نامنفی درست است (چون فرض می‌کند با اضافه شدن یال، فاصله کمتر نمی‌شود). برای وزن منفی از بلمن-فورد استفاده می‌کنیم که دور منفی را هم تشخیص می‌دهد (O(VE))."
        },
        {
          "front": "ضریب بار در جدول هش چیست و دو دستهٔ اصلی حل تداخل کدام‌اند؟",
          "back": "α = n/m (تعداد کلیدها ÷ تعداد خانه‌ها). حل تداخل: زنجیره‌ای (هر خانه یک لیست پیوندی؛ O(1+α)) و Open Addressing (آزمایش خطی، درجه‌دو و هش مضاعف). مثال خطی با جدول ۷ خانه‌ای و h(k)=k mod 7: درج 10 → خانهٔ ۳، درج 17 → خانهٔ ۴، درج 24 → خانهٔ ۵."
        }
      ],
      "quiz": [
        {
          "q": "گراف کامل (Complete Graph) با ۵ راس (K₅) چند یال دارد؟",
          "options": [
            "۱۰",
            "۵",
            "۱۵",
            "۲۰"
          ],
          "answer": 0,
          "explanation": "در گراف کامل هر جفت راس با یک یال وصل است: n(n−1)/2 = ۵×۴÷۲ = ۱۰ یال. (K₆ می‌شد ۱۵ یال.)"
        },
        {
          "q": "کدام گزینه دربارهٔ پیمایش سطح‌اول (BFS) درست است؟",
          "options": [
            "از پشته استفاده می‌کند و مناسب مرتب‌سازی توپولوژیک است",
            "از صف استفاده می‌کند و در گراف بی‌وزن کوتاه‌ترین مسیر را می‌یابد",
            "پیچیدگی آن O(V²) است حتی با لیست مجاورت",
            "فقط روی درخت کار می‌کند"
          ],
          "answer": 1,
          "explanation": "BFS با صف (Queue) کار می‌کند و چون لایه‌به‌لایه پیش می‌رود، اولین بار که راسی را می‌بیند کوتاه‌ترین مسیر (کمترین تعداد یال) از مبدأ است. پیچیدگی‌اش با لیست مجاورت O(V+E) است. استفاده از پشته مربوط به DFS است."
        },
        {
          "q": "کدام الگوریتم درخت پوشای کمینه (MST) را با مرتب کردن یال‌ها بر اساس وزن و افزودن یال‌هایی که دور نمی‌سازند می‌سازد؟",
          "options": [
            "دایکسترا",
            "پریم",
            "کروسکال",
            "بلمن-فورد"
          ],
          "answer": 2,
          "explanation": "کروسکال یال‌ها را از کم‌وزن به پرتکرار مرتب می‌کند و اگر دو سر یال در دو مؤلفهٔ جدا باشند (با Union-Find) آن را اضافه می‌کند. پریم از یک راس رشد می‌کند؛ دایکسترا و بلمن-فورد برای کوتاه‌ترین مسیرند."
        },
        {
          "q": "الگوریتم دایکسترا برای کوتاه‌ترین مسیر با کدام شرط روی وزن یال‌ها درست کار می‌کند؟",
          "options": [
            "گراف باید کامل باشد",
            "وزن‌ها باید حتماً منفی باشند",
            "گراف باید حتماً جهت‌دار و بی‌دور باشد",
            "وزن‌ها باید نامنفی باشند"
          ],
          "answer": 3,
          "explanation": "دایکسترا فرض می‌کند با اضافه شدن یال‌ها فاصله فقط بیشتر می‌شود؛ پس وزن منفی می‌تواند آن را به جواب غلط برساند. برای گراف با وزن منفی از بلمن-فورد استفاده می‌کنیم."
        },
        {
          "q": "جدول هشی با ۱۰ خانه و ۷ کلید داریم. ضریب بار (Load Factor) چقدر است؟",
          "options": [
            "۰٫۷",
            "۷",
            "۱٫۴۳",
            "۰٫۳"
          ],
          "answer": 0,
          "explanation": "ضریب بار α = تعداد کلیدها ÷ تعداد خانه‌ها = ۷ ÷ ۱۰ = ۰٫۷. هرچه α کوچک‌تر باشد تداخل کمتر است ولی حافظهٔ بیشتری هدر می‌رود."
        }
      ],
      "tags": [
        "گراف",
        "BFS و DFS",
        "جدول هش",
        "گراف پوشای کمینه"
      ]
    },
    {
      "id": "toc-5",
      "subjectId": "toc",
      "week": 13,
      "order": 5,
      "title": "گرامرهای مستقل از متن (CFG)، PDA و سلسله‌مراتب چامسکی",
      "subtitle": "گرامر، اشتقاق، ابهام، زبان‌های مستقل از متن، ماشین پشته‌ای PDA و چهار سطح چامسکی — همه با مثال فارسی‌پسند.",
      "minutes": 18,
      "tags": [
        "CFG",
        "PDA",
        "ابهام گرامر",
        "سلسله‌مراتب چامسکی"
      ],
      "objectives": [
        "گرامر مستقل از متن را تعریف کنی و برای زبان ساده بنویسی",
        "اشتقاق چپ و راست و درخت اشتقاق را رسم کنی و ابهام گرامر را تشخیص بدهی",
        "بگویی PDA چیست و با CFL چه رابطه‌ای دارد",
        "سلسله‌مراتب چامسکی و روابط زیرمجموعه‌ها را توضیح بدهی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "در درس‌های قبل دیدیم DFA و NFA فقط یک «حافظهٔ عدد ثابت» دارند و زبان‌هایی مثل {0^n1^n} را نمی‌فهمند. اما کامپیوتر باید پرانتزها، عبارت‌های ریاضی و ساختارهای تودرتو را بفهمد. برای این کار به **حافظهٔ نامحدود** نیاز داریم؛ ساده‌ترین شکل آن **پشته (Stack)** است. **گرامر مستقل از متن (CFG)** و **ماشین پشته‌ای (PDA)** دو مدل هم‌ارز برای توصیف این زبان‌ها هستند."
        },
        {
          "type": "analogy",
          "title": "پرانتزهای تو در تو و پشته",
          "text": "وقتی پرانتز باز می‌بینی، یک برگه (بازکردن پرانتز) را روی گودالی می‌گذاری. وقتی پرانتز بسته می‌بینی، باید آخرین برگه را برداری و ببینی پرانتز جفتش هست. همین «آخرین برگه، اول برداشته می‌شود» همان پشته است و برای جفت‌کردن پرانتزها یا فهم `a^n b^n` کافی است. برای زبان‌های پیچیده‌تر (مثل دو نوع پرانتز) پشته باید عمقش نامحدود باشد."
        },
        {
          "type": "h",
          "text": "گرامر مستقل از متن (CFG)"
        },
        {
          "type": "p",
          "text": "گرامر G چهار جزء دارد: `(V, T, P, S)`؛ V متغیرها (نمادهای غیرپایانی)، T پایانه‌ها (نمادهای واقعی مثل a، b، پرانتز)، P قواعد تولید و S متغیر شروع. هر قاعده به شکل `A → α` است که A یک متغیر و α رشته‌ای از متغیرها و پایانه‌هاست. «مستقل از متن» یعنی سمت چپ هر قاعده فقط **یک متغیر** است؛ در نتیجه می‌توان A را هر جای رشتهٔ کاری دید و با α عوض کرد. زبان گرامر، مجموعهٔ رشته‌های پایانه‌ای است که از S با صفر یا چند بار اعمال قاعده به دست می‌آید."
        },
        {
          "type": "list",
          "items": [
            "**اشتقاق (Derivation):** زنجیره‌ای از جایگزینی قواعد تا رسیدن به رشتهٔ نهایی؛ اشتقاق **چپ** همیشه سمت‌ترین متغیر و **راست** راست‌ترین متغیر را عوض می‌کند.",
            "**درخت اشتقاق (Parse Tree):** درخت ریشه S که فرزندان هر گره همان سمت راست قاعده‌اند؛ برگ‌ها پایانه‌ها هستند.",
            "**گرامر مبهم (Ambiguous):** اگر یک رشته **دو درخت اشتقاق متفاوت** داشته باشد؛ مثال کلاسیک: `E → E+E | E*E | id` که عبارت `id+id*id` را به دو شکل می‌سازد. برای زبان‌های برنامه‌نویسی گرامر غیرمبهم (یا با تقدم عملگر) می‌خواهیم.",
            "**ساده‌سازی:** حذف قواعد ε و یکانی، حذف متغیرهای بی‌فایده، و تبدیل به شکل‌های نرمال: **CNF** (قواعد دو حالته یا متغیر→پایانه) و **GNF** (هر قاعده با یک پایانه شروع می‌شود)."
          ]
        },
        {
          "type": "p",
          "text": "مثال ۱: گرامر زبان `{a^n b^n | n ≥ ۱}`: `S → aSb | ab`. هر بار a و b را با هم اضافه می‌کند تا به ab برسد؛ پس تعداد a و b برابر می‌ماند. مثال ۲: رشته‌های متوازن پرانتز: `S → SS | (S) | ε`. مثال ۳: زبان `a^n b^n c^n` **مستقل از متن نیست** (به دو پشته یا قدرتی بیشتر نیاز دارد)؛ این نکتهٔ پرتکرار کنکور است."
        },
        {
          "type": "h",
          "text": "ماشین پشته‌ای (PDA)"
        },
        {
          "type": "p",
          "text": "PDA مدلی مثل NFA است که کنارش یک **پشته** دارد: در هر گام، بسته به حالت فعلی، نماد ورودی و نماد روی پشته، می‌تواند نماد ورودی را بخواند (یا ε بخواند)، نماد روی پشته را بردارد (pop) و نمادی را بگذارد (push) و به حالت بعدی برود. پذیرش به دو شکل است: رسیدن به حالت پایانی پس از خواندن کل ورودی، یا **خالی شدن پشته**. قضیهٔ مهم: **هر زبان مستقل از متن (CFL) هم‌زبان یک PDA است و برعکس** (PDA قطعی زیرمجموعهٔ PDA غیرقطعی است؛ DCFL زیرمجموعهٔ سخت‌ترِ CFL است)."
        },
        {
          "type": "p",
          "text": "**سلسله‌مراتب چامسکی** چهار نوع گرامر (و چهار خانوادهٔ زبان) را بر اساس شکل قواعد از هم جدا می‌کند: نوع ۳ (منظم) ⊂ نوع ۲ (مستقل از متن) ⊂ نوع ۱ (حساس به بافت) ⊂ نوع ۰ (بازگشتی درشمارش / همهٔ زبان‌های قابل تشخیص با ماشین تورینگ). هر سطح شامل سطوح پایین‌تر است ولی برعکسش نه. ماشین معادل هر سطح: نوع ۳ → DFA/NFA؛ نوع ۲ → PDA؛ نوع ۱ → LBA (ماشین تورینگ با نوار خطی)؛ نوع ۰ → ماشین تورینگ."
        },
        {
          "type": "table",
          "head": [
            "نوع",
            "نام",
            "شکل قواعد",
            "ماشین معادل"
          ],
          "rows": [
            [
              "۳",
              "منظم (Regular)",
              "A → aB یا A → a (متناهی و راست‌خطی)",
              "DFA / NFA"
            ],
            [
              "۲",
              "مستقل از متن (CFL)",
              "A → α (سمت چپ فقط یک متغیر)",
              "PDA"
            ],
            [
              "۱",
              "حساس به بافت (CSL)",
              "αAβ → αγβ (طول سمت راست ≥ چپ)",
              "ماشین تورینگ خطی (LBA)"
            ],
            [
              "۰",
              "بازگشتی درشمارش (RE)",
              "هر قاعده‌ای روی رشته‌ها",
              "ماشین تورینگ"
            ]
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "خواص بستاری: CFLها تحت **اتحاد، الحاق، ستاره، معکوس و هم‌نهشتی** بسته‌اند، ولی تحت **اشتراک، مکمل و تفاضل بسته نیستند**! (اشتراک دو CFL لزوماً CFL نیست؛ مثلاً از a^n b^n و b^n c^n می‌شود a^n b^n c^n که CFL نیست). زبان‌های DCFL (پذیرش با PDA قطعی) تحت مکمل بسته‌اند. «ابهام» یک ویژگی گرامر است نه زبان؛ بعضی زبان‌های CFL **ذاتاً مبهم** هستند (هیچ گرامر غیرمبهمی ندارند). کتابخانه‌های برنامه‌نویسی با گرامر و پارسر کار می‌کنند؛ کامپایلرها از PDA برای تجزیهٔ کد استفاده می‌کنند."
        },
        {
          "type": "note",
          "text": "در شکل سمت چپ، سلسله‌مراتب چامسکی به صورت دایره‌های تودرتو رسم شده است: از درونی‌ترین (زبان‌های منظم) تا بیرونی‌ترین (زبان‌های قابل تشخیص). هر دایره شامل همهٔ دایره‌های داخل خودش است."
        }
      ],
      "terms": [
        {
          "fa": "گرامر مستقل از متن",
          "en": "CFG (Context-Free Grammar)",
          "meaning": "گرامر چهارجزئی با قواعد A→α که سمت چپ هر قاعده یک متغیر است."
        },
        {
          "fa": "اشتقاق",
          "en": "Derivation",
          "meaning": "زنجیرهٔ جایگزینی قواعد از متغیر شروع تا رسیدن به رشتهٔ پایانه‌ای."
        },
        {
          "fa": "گرامر مبهم",
          "en": "Ambiguous Grammar",
          "meaning": "گرامری که رشتهای با دو درخت اشتقاق متفاوت دارد."
        },
        {
          "fa": "ماشین پشته‌ای",
          "en": "PDA (Pushdown Automaton)",
          "meaning": "ماشین حالت متناهی به‌همراه پشته؛ هم‌ارز گرامرهای مستقل از متن."
        },
        {
          "fa": "سلسله‌مراتب چامسکی",
          "en": "Chomsky Hierarchy",
          "meaning": "چهار سطح زبان (منظم، CFL، حساس به بافت، بازگشتی درشمارش) با ماشین‌های معادل."
        }
      ],
      "goldenPoints": [
        "CFG = (V, T, P, S)؛ سمت چپ هر قاعده فقط یک متغیر.",
        "گرامر مبهم یعنی رشته‌ای با دو درخت اشتقاق؛ CFL ذاتاً مبهم هم داریم.",
        "CFL ↔ PDA؛ PDA قطعی (DCFL) زیرمجموعهٔ CFL است.",
        "CFL تحت اتحاد، الحاق، ستاره، معکوس بسته است؛ تحت اشتراک و مکمل بسته نیست.",
        "چامسکی: منظم ⊂ CFL ⊂ حساس به بافت ⊂ بازگشتی درشمارش؛ a^n b^n c^n CFL نیست."
      ],
      "flashcards": [
        {
          "front": "گرامر مستقل از متن را با چهار جزء نام ببر.",
          "back": "(V, T, P, S): متغیرها، پایانه‌ها، قواعد تولید و متغیر شروع."
        },
        {
          "front": "گرامر `S → aSb | ab` چه زبانی می‌سازد؟",
          "back": "زبان {a^n b^n | n ≥ ۱}؛ صورت‌های ab، aabb، aaabbb و … ."
        },
        {
          "front": "گرامر مبهم چیست؟",
          "back": "گرامری که برای یک رشته دست‌کم دو درخت اشتقاق متفاوت دارد."
        },
        {
          "front": "رابطهٔ CFL و PDA چیست؟",
          "back": "هر زبان مستقل از متن هم‌زبان یک PDA است و برعکس؛ PDA قطعی زبان‌های DCFL را می‌شناسد که زیرمجموعهٔ CFL است."
        },
        {
          "front": "آیا CFLها تحت اشتراک بسته‌اند؟",
          "back": "نه؛ اشتراک دو CFL ممکن است CFL نباشد (مثال: a^n b^n c^n)."
        },
        {
          "front": "چهار سطح سلسله‌مراتب چامسکی را نام ببر.",
          "back": "نوع ۳ منظم (DFA)، نوع ۲ مستقل از متن (PDA)، نوع ۱ حساس به بافت (LBA)، نوع ۰ بازگشتی درشمارش (ماشین تورینگ)."
        }
      ],
      "quiz": [
        {
          "q": "کدام قاعده یک گرامر مستقل از متن را می‌سازد؟",
          "options": [
            "AB → CD",
            "aB → b",
            "A → aAb | ε",
            "AB → a"
          ],
          "answer": 2,
          "explanation": "در CFG سمت چپ هر قاعده باید فقط یک متغیر باشد؛ فقط A → aAb | ε این شرط را دارد."
        },
        {
          "q": "زبان {a^n b^n c^n | n ≥ ۱} چه نوع زبانی است؟",
          "options": [
            "منظم",
            "مستقل از متن",
            "نه مستقل از متن (در سطح حساس به بافت)",
            "تهی"
          ],
          "answer": 2,
          "explanation": "a^n b^n c^n را نمی‌توان با یک پشته شناخت؛ چون باید دو توازن هم‌زمان (a با b و b با c) شمرده شود. این زبان در ردهٔ حساس به بافت است نه CFL."
        },
        {
          "q": "کدام عملیات زبان‌های مستقل از متن را همیشه در خانوادهٔ CFL نگه می‌دارد؟",
          "options": [
            "اشتراک",
            "مکمل",
            "الحاق",
            "تفاضل"
          ],
          "answer": 2,
          "explanation": "CFLها تحت اتحاد، الحاق، ستاره و معکوس بسته‌اند؛ اشتراک و مکمل و تفاضل نه."
        },
        {
          "q": "ماشین معادل گرامرهای مستقل از متن کدام است؟",
          "options": [
            "DFA",
            "PDA",
            "ماشین تورینگ با نوار خطی",
            "ماشین تورینگ"
          ],
          "answer": 1,
          "explanation": "PDA (ماشین پشته‌ای) هم‌ارز گرامرهای مستقل از متن است؛ LBA برای حساس به بافت و TM برای نوع ۰ است."
        },
        {
          "q": "کدام گرامر دربارهٔ ابهام گرامر درست است؟",
          "options": [
            "هر زبان مستقل از متن حتماً یک گرامر غیرمبهم دارد",
            "چند زبان CFL وجود دارند که هیچ گرامر غیرمبهمی ندارند",
            "ابهام یعنی رشته‌ای پذیرفته نشود",
            "گرامر مبهم خروجی متفاوتی می‌دهد"
          ],
          "answer": 1,
          "explanation": "ابهام ویژگی گرامر است؛ بعضی زبان‌های CFL ذاتاً مبهم‌اند (هیچ گرامر غیرمبهمی ندارند)، پس گزینهٔ ۱ غلط است."
        }
      ]
    },
    {
      "id": "os-5",
      "subjectId": "os",
      "week": 13,
      "order": 5,
      "title": "حافظهٔ اصلی، صفحه‌بندی و حافظهٔ مجازی",
      "subtitle": "آدرس منطقی و فیزیکی، MMU، تکه‌تکه شدن، جدول صفحه، TLB، نبود صفحه و بلادی (Belady).",
      "minutes": 15,
      "objectives": [
        "تفاوت آدرس منطقی و فیزیکی و نقش MMU را توضیح بدهی",
        "تکه‌تکه شدن داخلی و خارجی را با روش‌های تخصیص پیوسته مقایسه کنی",
        "صفحه‌بندی و قطعه‌بندی را با مثال عددی توضیح بدهی",
        "حافظهٔ مجازی، نبود صفحه، الگوریتم‌های جایگزینی و بلادی را بشناسی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "هر برنامه‌ای که اجرا می‌شود باید در **حافظهٔ اصلی (RAM)** جا بگیرد؛ ولی چند برنامه هم‌زمان باید در حافظه باشند و برنامه‌نویس هم نمی‌داند برنامه‌اش دقیقاً در کدام خانه‌های فیزیکی می‌نشیند. راه‌حل سیستم‌عامل این است که به هر برنامه **آدرس منطقی (Logical / Virtual Address)** جدا بدهد و ترجمه به **آدرس فیزیکی (Physical Address)** را خودش مدیریت کند."
        },
        {
          "type": "analogy",
          "title": "آدرس منطقی مثل شمارهٔ اتاق در هتل و آدرس فیزیکی مثل ساختمان واقعی",
          "text": "برنامه فکر می‌کند در یک دنیای مرتب با آدرس‌های ۰، ۱، ۲… زندگی می‌کند؛ سیستم‌عامل آن آدرس‌های خیالی را به خانه‌های واقعی رم (آدرس فیزیکی) ترجمه می‌کند. واحد سخت‌افزاری **MMU (Memory Management Unit)** همین مترجم را در هر دسترسی انجام می‌دهد."
        },
        {
          "type": "h",
          "text": "تخصیص پیوستهٔ حافظه (Contiguous Allocation)"
        },
        {
          "type": "list",
          "items": [
            "**First Fit (اولین تناسب):** از ابتدای حافظه به دنبال اولین حفرهٔ به‌اندازهٔ کافی بگرد و همان‌جا بگذار؛ سریع ولی حفره‌های ابتدای حافظه را خرد می‌کند.",
            "**Best Fit (بهترین تناسب):** کل حافظه را بگرد و کوچک‌ترین حفرهٔ کافی را انتخاب کن؛ حفره‌های کوچک زیادی جا می‌ماند.",
            "**Worst Fit (بدترین تناسب):** بزرگ‌ترین حفره را انتخاب کن؛ شاید جا برای فرایند بعدی بماند.",
            "**تکه‌تکه شدن داخلی (Internal Fragmentation):** فضای تخصیص‌یافته از نیاز فرایند بزرگ‌تر است و بخشی از آن هدر می‌رود (مثلاً در صفحه‌بندی).",
            "**تکه‌تکه شدن خارجی (External Fragmentation):** فضای خالی کافی هست ولی به صورت تکه‌های پراکنده است و یک درخواست بزرگ پیوسته جا نمی‌گیرد؛ با فشرده‌سازی (Compaction) می‌شود جبرانش کرد."
          ]
        },
        {
          "type": "h",
          "text": "صفحه‌بندی (Paging): تکه‌های هم‌اندازه"
        },
        {
          "type": "p",
          "text": "در **صفحه‌بندی**، حافظهٔ منطقی برنامه به قطعه‌های هم‌اندازه به نام **صفحه (Page)** و حافظهٔ فیزیکی به قطعه‌های هم‌اندازه به نام **قاب (Frame)** تقسیم می‌شود. هر صفحه می‌تواند در هر قاب آزاد (حتی غیرپیوسته) بنشیند. آدرس منطقی دو بخش دارد: **شمارهٔ صفحه (Page Number)** و **آفست (Offset)**. **جدول صفحه (Page Table)** برای هر صفحه نشان می‌دهد در کدام قاب است."
        },
        {
          "type": "table",
          "head": [
            "مفهوم",
            "توضیح"
          ],
          "rows": [
            [
              "ترجمهٔ آدرس",
              "آدرس منطقی = (شمارهٔ صفحه، آفست) ← جدول صفحه قاب را می‌دهد ← آدرس فیزیکی = (شمارهٔ قاب، همان آفست)"
            ],
            [
              "اندازهٔ صفحه",
              "معمولاً توانی از ۲ (مثلاً ۴ کیلوبایت)؛ تعداد بیت‌های آفست = log₂(اندازهٔ صفحه)"
            ],
            [
              "TLB (Translation Lookaside Buffer)",
              "کش سخت‌افزاریِ جدول صفحه؛ ترجمه‌های اخیر را نگه می‌دارد تا سراغ جدول صفحه در رم نرویم (TLB Hit سریع)"
            ],
            [
              "بیت معتبر (Valid / Present Bit)",
              "در ورودی جدول صفحه می‌گوید آن صفحه الان در رم هست یا نه"
            ],
            [
              "تکه‌تکه شدن",
              "فقط داخلی (در آخرین صفحهٔ برنامه)؛ تکه‌تکه شدن خارجی ندارد"
            ],
            [
              "اشتراک کد",
              "چون صفحه‌ها هم‌اندازه‌اند، چند فرایند می‌توانند صفحه‌های یکسان (مثل کتابخانهٔ مشترک) را به اشتراک بگذارند"
            ]
          ]
        },
        {
          "type": "h",
          "text": "مثال عددی: آدرس ۱۶ بیتی و صفحهٔ ۱ کیلوبایتی"
        },
        {
          "type": "p",
          "text": "فرض کن آدرس منطقی ۱۶ بیتی است و اندازهٔ صفحه ۱ کیلوبایت (۱۰۲۴ بایت = ۲^۱۰). یعنی هر صفحه ۲^۱۰ آدرس دارد؛ پس **۱۰ بیت آخر آفست** و **۶ بیت باقی‌مانده شمارهٔ صفحه** است. تعداد صفحه‌های ممکن = ۲^۶ = ۶۴ صفحه. اگر کل حافظهٔ فیزیکی ۶۴ کیلوبایت باشد، تعداد قاب‌ها = ۶۴ کیلوبایت ÷ ۱ کیلوبایت = ۶۴ قاب."
        },
        {
          "type": "table",
          "head": [
            "اندازهٔ صفحه",
            "بیت‌های آفست",
            "بیت‌های شمارهٔ صفحه (در آدرس ۱۶ بیتی)",
            "تعداد صفحه"
          ],
          "rows": [
            [
              "۵۱۲ بایت (۲^۹)",
              "۹ بیت",
              "۷ بیت",
              "۱۲۸"
            ],
            [
              "۱ کیلوبایت (۲^۱۰)",
              "۱۰ بیت",
              "۶ بیت",
              "۶۴"
            ],
            [
              "۲ کیلوبایت (۲^۱۱)",
              "۱۱ بیت",
              "۵ بیت",
              "۳۲"
            ],
            [
              "۴ کیلوبایت (۲^۱۲)",
              "۱۲ بیت",
              "۴ بیت",
              "۱۶"
            ]
          ]
        },
        {
          "type": "h",
          "text": "قطعه‌بندی (Segmentation): تکه‌های با معنی"
        },
        {
          "type": "p",
          "text": "در **قطعه‌بندی** برنامه به بخش‌های منطقی با اندازه‌های متفاوت (کد، داده، پشته، تابع‌ها) تقسیم می‌شود. هر قطعه یک **جدول قطعه (Segment Table)** با دو میدان **پایه (Base)** و **حد (Limit)** دارد؛ آدرس منطقی = (شمارهٔ قطعه، آفست). اگر آفست از حد بیشتر باشد، خطای حافظه رخ می‌دهد. عیب اصلی‌اش **تکه‌تکه شدن خارجی** است؛ مزیتش حفاظت و اشتراک‌گذاری معنادار قطعه‌ها است. ترکیب آن با صفحه‌بندی را **قطعه‌بندی صفحه‌ای (Segmented Paging)** می‌گویند."
        },
        {
          "type": "h",
          "text": "حافظهٔ مجازی (Virtual Memory) و تقاضای صفحه"
        },
        {
          "type": "p",
          "text": "**حافظهٔ مجازی** اجازه می‌دهد برنامه‌ای بزرگ‌تر از رم هم اجرا شود: فقط صفحه‌های موردنیاز در رم می‌مانند و بقیه روی دیسک (ناحیهٔ **Swap**) هستند. در **صفحه‌بندی تقاضایی (Demand Paging)**، صفحه فقط وقتی به آن نیاز شد به رم آورده می‌شود."
        },
        {
          "type": "steps",
          "items": [
            "پردازنده به آدرسی اشاره می‌کند که صفحه‌اش در رم نیست (بیت معتبر ۰ است) ← **نبود صفحه (Page Fault)** یک تله (Trap) است.",
            "سیستم‌عامل یک قاب آزاد پیدا می‌کند (یا با الگوریتم جایگزینی، یک قاب قربانی آزاد می‌کند).",
            "صفحهٔ موردنیاز از دیسک خوانده و در قاب بارگذاری می‌شود و جدول صفحه به‌روز می‌شود.",
            "دستور باعث‌شده از ابتدای همان دستور دوباره اجرا می‌شود؛ فرایند ادامه می‌دهد."
          ]
        },
        {
          "type": "list",
          "items": [
            "**جایگزینی صفحه (Page Replacement):** وقتی قاب آزاد نیست، باید صفحه‌ای را از رم بیرون کرد؛ الگوریتم‌ها: FIFO، بهینه (OPT)، LRU، ساعت (Clock).",
            "**FIFO (اول‌آمده اول‌خارج‌شو):** قدیمی‌ترین صفحهٔ واردشده خارج می‌شود؛ ساده است ولی ممکن است صفحه‌ای را بیرون کند که دوباره لازم است.",
            "**بهینه (OPT / Belady):** صفحه‌ای را بیرون کن که دیرتر از همه دوباره استفاده می‌شود؛ کمترین نبود صفحه را دارد ولی آینده را نمی‌دانیم (معیار سنجش است).",
            "**LRU (کم‌اخیر استفاده‌شده):** صفحه‌ای را بیرون کن که از همه دیرتر استفاده شده؛ تقریب خوبی از OPT است.",
            "**ساعت (Clock / Second Chance):** لیست چرخه‌ای و یک بیت ارجاع؛ اگر بیت ۱ بود صفرش کن و رد شو، وگرنه بیرونش کن."
          ]
        },
        {
          "type": "h",
          "text": "تولید بیش‌ازحد صفحه (Thrashing) و مجموعهٔ کاری"
        },
        {
          "type": "list",
          "items": [
            "**Thrashing:** فرایندها بیشتر وقت‌شان را صرف نبود صفحه و صفحه‌بندی می‌کنند تا اجرای واقعی؛ چون تعداد قاب‌های اختصاص‌یافته برای مجموعهٔ صفحه‌های فعال هر فرایند کم است.",
            "**مجموعهٔ کاری (Working Set):** صفحه‌هایی که فرایند در بازهٔ اخیر استفاده کرده؛ سیستم‌عامل باید قاب کافی برای آن بدهد.",
            "**درمان:** کم کردن درجهٔ همروندی (بستن چند فرایند) یا افزودن حافظه؛ نه اینکه الگوریتم جایگزینی را عوض کنیم.",
            "**اصل محلی بودن (Locality):** برنامه‌ها در هر لحظه به صفحه‌های نزدیک به هم و تکراری دسترسی دارند؛ همین اصل حافظهٔ مجازی را کارا می‌کند."
          ]
        },
        {
          "type": "analogy",
          "title": "حافظهٔ مجازی مثل میز پر از کتاب و قفسه",
          "text": "میز (رم) جا برای همهٔ کتاب‌ها (صفحه‌ها) ندارد؛ کتاب‌هایی که همین حالا لازم داری روی میزند و بقیه در قفسه (دیسک). اگر کتابی را بخواهی و روی میز نباشد، صفحه‌فالت رخ می‌دهد: یکی از کتاب‌های میز را برمی‌داری (جایگزینی) و کتاب تازه را می‌آوری. اگر مدام کتاب عوض کنی و به کار اصلی نرسی، در حال Thrashing هستی."
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "صفحه‌بندی = تکه‌تکه شدن داخلی و بدون خارجی؛ قطعه‌بندی = خارجی و حفاظت معنادار. آفست = log₂(اندازهٔ صفحه) بیت. TLB کش جدول صفحه است. نبود صفحه یک تله است و صفحه از دیسک (Swap) می‌آید. **ناهنجاری بلادی (Belady's Anomaly) فقط در FIFO**: با زیاد شدن تعداد قاب، ممکن است تعداد نبود صفحه بیشتر شود. Thrashing به خاطر قاب کم برای مجموعهٔ کاری است."
        },
        {
          "type": "note",
          "text": "در محاسبهٔ آدرس با صفحه‌بندی، متناظر بودن اندازهٔ صفحه و آفست را همیشه بررسی کن: ۱ کیلوبایت = ۲^۱۰ بایت → ۱۰ بیت آفست. اگر اندازهٔ صفحه ۴ کیلوبایت باشد → ۱۲ بیت آفست."
        }
      ],
      "terms": [
        {
          "fa": "آدرس منطقی",
          "en": "Logical Address",
          "meaning": "آدرسی که برنامه می‌بیند؛ با MMU به آدرس فیزیکی ترجمه می‌شود."
        },
        {
          "fa": "واحد مدیریت حافظه",
          "en": "Memory Management Unit (MMU)",
          "meaning": "سخت‌افزار ترجمهٔ آدرس منطقی به فیزیکی در هر دسترسی به حافظه."
        },
        {
          "fa": "تکه‌تکه شدن داخلی",
          "en": "Internal Fragmentation",
          "meaning": "هدر رفتن بخشی از فضای تخصیص‌یافته (مثل جای خالی آخرین صفحه)."
        },
        {
          "fa": "تکه‌تکه شدن خارجی",
          "en": "External Fragmentation",
          "meaning": "پراکندگی فضای خالی به تکه‌های کوچک که برای درخواست بزرگ پیوسته کافی نیست."
        },
        {
          "fa": "صفحه‌بندی",
          "en": "Paging",
          "meaning": "تقسیم حافظه به صفحه‌ها و قاب‌های هم‌اندازه و ترجمه با جدول صفحه."
        },
        {
          "fa": "جدول صفحه",
          "en": "Page Table",
          "meaning": "جدولی که برای هر صفحه شمارهٔ قاب فیزیکی را نگه می‌دارد."
        },
        {
          "fa": "کش ترجمه",
          "en": "Translation Lookaside Buffer (TLB)",
          "meaning": "کش سخت‌افزاری برای ترجمه‌های اخیر جدول صفحه."
        },
        {
          "fa": "نبود صفحه",
          "en": "Page Fault",
          "meaning": "تله‌ای که وقتی صفحهٔ درخواستی در رم نیست رخ می‌دهد و سیستم‌عامل آن را از دیسک می‌آورد."
        },
        {
          "fa": "قطعه‌بندی",
          "en": "Segmentation",
          "meaning": "تقسیم برنامه به قطعه‌های منطقی متغیر با جدول پایه و حد."
        },
        {
          "fa": "ناهنجاری بلادی",
          "en": "Belady's Anomaly",
          "meaning": "افزایش نبود صفحه با زیاد شدن قاب‌ها که در الگوریتم FIFO ممکن است رخ دهد."
        },
        {
          "fa": "تولید بیش‌ازحد صفحه",
          "en": "Thrashing",
          "meaning": "وضعیتی که سیستم بیشتر وقت خود را صرف صفحه‌بندی می‌کند و اجرای مفید کم است."
        }
      ],
      "goldenPoints": [
        "MMU آدرس منطقی برنامه را به آدرس فیزیکی ترجمه می‌کند.",
        "تخصیص پیوسته: First-fit / Best-fit / Worst-fit؛ تکه‌تکه شدن خارجی با فشرده‌سازی جبران می‌شود.",
        "صفحه‌بندی = صفحه و قاب هم‌اندازه، فقط تکه‌تکه شدن داخلی، بدون خارجی؛ آدرس = (شمارهٔ صفحه، آفست).",
        "آفست = log₂(اندازهٔ صفحه) بیت؛ ۱۶ بیت با صفحهٔ ۱KB → ۱۰ بیت آفست و ۶ بیت شمارهٔ صفحه (۶۴ صفحه).",
        "قطعه‌بندی = تکه‌های متغیر منطقی با پایه و حد؛ تکه‌تکه شدن خارجی دارد.",
        "TLB کش جدول صفحه است؛ نبود صفحه یک تله است و صفحه از دیسک Swap می‌آید.",
        "FIFO ← ناهنجاری بلادی؛ OPT بهترین ولی غیرعملی؛ LRU و Clock تقریب خوب؛ Thrashing = قاب کم برای مجموعهٔ کاری."
      ],
      "flashcards": [
        {
          "front": "نقش MMU چیست؟",
          "back": "واحد مدیریت حافظه (Memory Management Unit) در هر دسترسی، آدرس منطقی برنامه را با استفاده از جدول صفحه به آدرس فیزیکی رم ترجمه می‌کند."
        },
        {
          "front": "تفاوت تکه‌تکه شدن داخلی و خارجی چیست و هر کدام بیشتر در کدام روش دیده می‌شود؟",
          "back": "داخلی: بخشی از بلوک تخصیص‌یافته بی‌استفاده می‌ماند (صفحه‌بندی و تخصیص پیوسته). خارجی: فضای خالی پراکنده است و درخواست بزرگ پیوسته جا نمی‌گیرد (تخصیص پیوسته و قطعه‌بندی)؛ در صفحه‌بندی خارجی نداریم."
        },
        {
          "front": "در صفحه‌بندی با آدرس ۱۶ بیتی و اندازهٔ صفحهٔ ۱ کیلوبایت، آفست و شمارهٔ صفحه چند بیت‌اند؟",
          "back": "اندازهٔ صفحه ۲^۱۰ بایت است پس آفست ۱۰ بیت؛ ۱۶ − ۱۰ = ۶ بیت برای شمارهٔ صفحه؛ یعنی ۲^۶ = ۶۴ صفحهٔ ممکن."
        },
        {
          "front": "TLB چیست و چه فایده‌ای دارد؟",
          "back": "کش سخت‌افزاری کوچکی از ورودی‌های جدول صفحه؛ اگر ترجمه در TLB باشد (TLB hit) بدون مراجعه به جدول صفحه در رم انجام می‌شود و دسترسی سریع‌تر است."
        },
        {
          "front": "ناهنجاری بلادی (Belady's Anomaly) چیست و در کدام الگوریتم دیده می‌شود؟",
          "back": "در FIFO ممکن است با افزایش تعداد قاب‌های حافظه، تعداد نبود صفحه‌ها بیشتر شود؛ این خلاف انتظار را ناهنجاری بلادی می‌گویند. در OPT و LRU رخ نمی‌دهد."
        },
        {
          "front": "Thrashing چیست و علتش چیست؟",
          "back": "سیستم بیشتر وقت خود را صرف نبود صفحه و تعویض صفحه می‌کند و اجرای مفید بسیار کم می‌شود؛ علتش کم بودن قاب‌ها نسبت به مجموعهٔ کاری صفحه‌های فعال فرایندهاست. درمان: کم کردن همروندی یا افزودن حافظه."
        }
      ],
      "quiz": [
        {
          "q": "کدام الگوریتم جایگزینی صفحه ممکن است «ناهنجاری بلادی» نشان دهد (با زیاد شدن قاب‌ها، نبود صفحه بیشتر شود)؟",
          "options": [
            "بهینه (OPT)",
            "LRU",
            "Clock",
            "FIFO"
          ],
          "answer": 3,
          "explanation": "ناهنجاری بلادی فقط در FIFO دیده می‌شود: ممکن است با افزایش تعداد قاب‌ها، ترتیب خروج صفحه‌ها عوض شود و صفحه‌ها زودتر بیرون بیایند. OPT و LRU این خاصیت را ندارند (LRU جزو الگوریتم‌های پشته‌ای است)."
        },
        {
          "q": "در صفحه‌بندی با آدرس منطقی ۱۶ بیتی و اندازهٔ صفحهٔ ۱ کیلوبایت، آفست و شمارهٔ صفحه به‌ترتیب چند بیت‌اند؟",
          "options": [
            "۱۰ و ۶ بیت",
            "۶ و ۱۰ بیت",
            "۱۲ و ۴ بیت",
            "۸ و ۸ بیت"
          ],
          "answer": 0,
          "explanation": "۱ کیلوبایت = ۱۰۲۴ بایت = ۲^۱۰ بایت، پس آفست ۱۰ بیت است؛ ۱۶ − ۱۰ = ۶ بیت برای شمارهٔ صفحه می‌ماند (۶۴ صفحهٔ ممکن). برای صفحهٔ ۴ کیلوبایتی آفست ۱۲ بیت می‌شد."
        },
        {
          "q": "نقش TLB (Translation Lookaside Buffer) چیست؟",
          "options": [
            "ذخیرهٔ داده‌های کاربر روی دیسک",
            "کش سخت‌افزاری برای ترجمه‌های اخیر جدول صفحه",
            "مدیریت زمان‌بندی پردازنده",
            "ذخیرهٔ بیت‌های معتبر همهٔ صفحه‌ها در دیسک"
          ],
          "answer": 1,
          "explanation": "TLB یک کش کوچک و سریع از ورودی‌های جدول صفحه است؛ اگر ترجمه در آن باشد، بدون مراجعه به جدول صفحه در حافظهٔ اصلی انجام می‌شود."
        },
        {
          "q": "کدام روش حافظه «تکه‌تکه شدن خارجی» دارد ولی «تکه‌تکه شدن داخلی» ندارد؟",
          "options": [
            "صفحه‌بندی (Paging)",
            "کش TLB",
            "قطعه‌بندی (Segmentation)",
            "صفحه‌بندی تقاضایی (Demand Paging)"
          ],
          "answer": 2,
          "explanation": "در قطعه‌بندی اندازهٔ قطعه‌ها متغیر است و فضای خالی بین قطعه‌ها می‌ماند ← تکه‌تکه شدن خارجی؛ چون قطعه دقیقاً به‌اندازهٔ نیاز است، تکه‌تکه شدن داخلی ندارد. در صفحه‌بندی برعکس، فقط داخلی داریم."
        },
        {
          "q": "تولید بیش‌ازحد صفحه (Thrashing) عمدتاً چه زمانی رخ می‌دهد؟",
          "options": [
            "وقتی TLB خالی باشد",
            "وقتی اندازهٔ صفحه بیش از حد بزرگ باشد",
            "وقتی از الگوریتم LRU استفاده شود",
            "وقتی تعداد قاب‌های اختصاص‌یافته به فرایندها کمتر از مجموعهٔ کاری فعال آن‌ها باشد"
          ],
          "answer": 3,
          "explanation": "وقتی مجموع قاب‌ها برای مجموعهٔ صفحه‌های فعال فرایندها کافی نباشد، هر بار که صفحه‌ای می‌آید صفحه‌ای باید بیرون برود و سیستم مدام در حال نبود صفحه است. راه‌حل، کم کردن درجهٔ همروندی یا افزودن حافظه است."
        }
      ],
      "tags": [
        "حافظهٔ مجازی",
        "صفحه‌بندی",
        "Page Fault",
        "الگوریتم جایگزینی صفحه"
      ]
    },
    {
      "id": "ai-5",
      "subjectId": "ai",
      "week": 13,
      "order": 5,
      "title": "سیستم‌های خبره، بازنمایی دانش و منطق",
      "subtitle": "دانش‌نامه + موتور استنتاج؛ زنجیره‌روی پیش‌رو و پس‌رو، قواعد اگر-آنگاه و قیاس‌های منطقی.",
      "minutes": 14,
      "objectives": [
        "اجزای یک سیستم خبره را نام ببری و کار هر کدام را بگویی",
        "تفاوت زنجیره‌روی پیش‌رو (Forward) و پس‌رو (Backward) را تشخیص بدهی",
        "چند روش بازنمایی دانش (قاعده، شبکهٔ معنایی، فریم، منطق) را بشناسی",
        "قاعدهٔ Modus Ponens و Modus Tollens را درست به کار ببری"
      ],
      "sections": [
        {
          "type": "p",
          "text": "پیش از یادگیری ماشین، هوش مصنوعی رویکردی دیگر داشت: به‌جای اینکه ماشین از داده الگو یاد بگیرد، **دانش متخصص را به صورت صریح** به ماشین می‌دادیم. نتیجه، **سیستم خبره (Expert System)** بود: برنامه‌ای که در یک حوزهٔ باریک (مثل تشخیص بیماری یا پیکربندی کامپیوتر) مثل یک متخصص تصمیم می‌گیرد و حتی تصمیمش را توضیح می‌دهد."
        },
        {
          "type": "analogy",
          "title": "سیستم خبره مثل یک پزشک متخصص در جعبه",
          "text": "دفترچه‌ای از قواعد پزشکی (دانش‌نامه) و یک استدلال‌گر (موتور استنتاج) داخل جعبه گذاشته‌ای. بیمار علائمش را می‌گوید (حافظهٔ کاری)، استدلال‌گر قواعد را روی علائم اعمال می‌کند و تشخیص پیشنهاد می‌دهد؛ اگر بپرسی «چرا؟» می‌تواند مسیر استدلال را نشان بدهد."
        },
        {
          "type": "h",
          "text": "اجزای سیستم خبره"
        },
        {
          "type": "table",
          "head": [
            "جزء",
            "کار"
          ],
          "rows": [
            [
              "دانش‌نامه (Knowledge Base)",
              "مجموعهٔ واقعیت‌ها (Facts) و قواعد (Rules) دربارهٔ آن حوزه؛ «مغز ذخیره‌شده»"
            ],
            [
              "موتور استنتاج (Inference Engine)",
              "قواعد را روی دانش‌نامه و واقعیت‌های مسئله اجرا می‌کند و نتیجه می‌گیرد؛ «مغز استدلال‌کننده»"
            ],
            [
              "حافظهٔ کاری (Working Memory)",
              "اطلاعات و واقعیت‌های مسئلهٔ فعلی که کاربر یا حسگرها داده‌اند"
            ],
            [
              "رابط کاربری (User Interface)",
              "پرسیدن سؤال از کاربر و نمایش پاسخ و توضیح"
            ],
            [
              "قابلیت توضیح (Explanation Facility)",
              "نشان دادن «چطور به این نتیجه رسیدی؟» (چون مسیر قواعد را دارد)"
            ],
            [
              "بخش کسب دانش (Knowledge Acquisition)",
              "کمک به متخصص برای وارد کردن دانش و قواعد به دانش‌نامه"
            ],
            [
              "قابلیت یادگیری/ویرایش دانش",
              "اصلاح قواعد با تجربه (در نسخه‌های ساده، محدود یا دستی)"
            ]
          ]
        },
        {
          "type": "note",
          "text": "نمونه‌های تاریخی مشهور: **MYCIN** (تشخیص عفونت‌های خونی با قواعد و فاکتور قطعیت)، **DENDRAL** (تشخیص ساختار مولکول‌ها)، **XCON** (پیکربندی کامپیوترهای دیجیتال). این‌ها کلاسیک‌ترین مثال‌های کنکورند."
        },
        {
          "type": "h",
          "text": "بازنمایی دانش (Knowledge Representation)"
        },
        {
          "type": "list",
          "items": [
            "**قواعد اگر-آنگاه (Production Rules):** «اگر دما بالای ۳۸ و سرفه باشد، آنگاه احتمال آنفلوانزا هم وجود دارد». ساده و پرکاربردترین روش.",
            "**شبکه‌های معنایی (Semantic Networks):** گره‌ها (مفهوم‌ها) و یال‌های نام‌دار; مثلاً «گنجشک → is-a → پرنده»، «پرنده → can → پرواز».",
            "**فریم‌ها (Frames):** قالب‌هایی با نام و «شکاف» (Slot) و مقدار؛ مثل یک کارت مشخصات برای هر مفهوم (فریم «ماشین»: چرخ=۴، سوخت=بنزین، سرعت=…).",
            "**منطق (Logic):** منطق گزاره‌ای (جمله‌ها با AND، OR، NOT، →) و منطق محمولات (حروف، محمول، سورها مثل ∀ و ∃) برای بیان دقیق دانش.",
            "**درخت تصمیم (Decision Tree):** پرسش‌های بله/خیر درخت‌وار؛ در سیستم‌های خبرهٔ ساده و قواعد طبقه‌بندی رایج است."
          ]
        },
        {
          "type": "h",
          "text": "موتور استنتاج: پیش‌رو در برابر پس‌رو"
        },
        {
          "type": "table",
          "head": [
            "ویژگی",
            "زنجیره‌روی پیش‌رو (Forward Chaining)",
            "زنجیره‌روی پس‌رو (Backward Chaining)"
          ],
          "rows": [
            [
              "جهت حرکت",
              "از داده‌ها و واقعیت‌ها به طرف نتیجه (داده‌محور)",
              "از هدف/فرضیه به طرف واقعیت‌ها (هدف‌محور)"
            ],
            [
              "نقطهٔ شروع",
              "واقعیت‌های موجود در حافظهٔ کاری",
              "فرضیه یا هدف مورد سؤال"
            ],
            [
              "سؤال اصلی",
              "«از این واقعیت‌ها چه نتیجه‌ای می‌شود گرفت؟»",
              "«برای اثبات این هدف، چه چیزهایی باید درست باشند؟»"
            ],
            [
              "مثال روزمره",
              "پایش دما در کارخانه: دما بالا رفت ← هشدار بده",
              "پزشک: «شاید آنفلوانزا باشد؛ چه علائمی باید باشد؟»"
            ],
            [
              "زبان/ابزار معروف",
              "سیستم‌های قاعده‌محور پایش و کنترل، CLIPS",
              "Prolog (برنامه‌نویسی منطقی) و سیستم‌های تشخیص"
            ],
            [
              "هزینه",
              "اگر قواعد زیاد باشد، ممکن است نتیجه‌های بی‌ربط زیادی بسازد",
              "اگر هدف بزرگ باشد، می‌تواند به درخت جست‌وجوی بزرگی تبدیل شود"
            ]
          ]
        },
        {
          "type": "h",
          "text": "منطق گزاره‌ای و قواعد استنتاج"
        },
        {
          "type": "p",
          "text": "در منطق، هر جمله یا درست است یا نادرست (به این می‌گویند «ارزش درستی»). عملگرهای اصلی: **نقیض (NOT، ¬)**، **عطف (AND، ∧)**، **فصل (OR، ∨)** و **استلزام (اگر-آنگاه، →)**. جملهٔ `P → Q` فقط وقتی نادرست است که P درست و Q نادرست باشد."
        },
        {
          "type": "list",
          "items": [
            "**وضع مقدم (Modus Ponens):** از `P` و `P → Q` نتیجه می‌گیریم `Q`. (باران می‌آید؛ اگر باران بیاید زمین خیس می‌شود ← زمین خیس است.)",
            "**وضع مؤخر / عکس نقیض (Modus Tollens):** از `¬Q` و `P → Q` نتیجه می‌گیریم `¬P`. (زمین خیس نیست؛ اگر باران بیاید زمین خیس می‌شود ← باران نیامده.)",
            "**عکس نقیض (Contrapositive):** `P → Q` هم‌ارز `¬Q → ¬P` است؛ ولی عکس آن (`Q → P`) و نقیض آن (`¬P → ¬Q`) هم‌ارز نیستند.",
            "**استلزام صوری (Hypothetical Syllogism):** از `P → Q` و `Q → R` نتیجه می‌گیریم `P → R`.",
            "**قانون رفع (Resolution):** از `P ∨ Q` و `¬P ∨ R` نتیجه می‌گیریم `Q ∨ R`؛ پایهٔ بسیاری از اثبات‌گرهای خودکار و زبان Prolog."
          ]
        },
        {
          "type": "analogy",
          "title": "P → Q مثل یک قانون در اداره است",
          "text": "قانون: «اگر فرم پر باشد (P)، پرونده تأیید می‌شود (Q)». اگر فرم پر باشد (P) نتیجه می‌گیری تأیید می‌شود (Modus Ponens). اگر بدانی تأیید نشده (¬Q) می‌فهمی فرم پر نبوده (¬P) (Modus Tollens). اما از «تأیید شده» نمی‌توانی بگویی «حتماً فرم پر بود» (شاید استثنا داشته باشد) — عکس جمله درست نیست."
        },
        {
          "type": "h",
          "text": "مزیت‌ها و محدودیت‌های سیستم‌های خبره"
        },
        {
          "type": "list",
          "items": [
            "**مزیت:** توضیح‌پذیر است (مسیر استدلال را نشان می‌دهد)، دانش را از متخصص می‌گیرد، در حوزهٔ باریک دقیق عمل می‌کند و نیاز به دادهٔ آموزشی زیاد ندارد.",
            "**گلوگاه کسب دانش (Knowledge Acquisition Bottleneck):** بیرون کشیدن دانش از ذهن متخصص و تبدیل آن به قاعده، سخت و زمان‌بر است.",
            "**شکنندگی (Brittleness):** اگر مسئله کمی از محدودهٔ قواعد بیرون برود، سیستم یا جواب غلط می‌دهد یا هیچ جوابی ندارد.",
            "**نگهداری سخت:** با زیاد شدن قواعد، تضاد و تکراری بین قواعد پیش می‌آید.",
            "**عدم قطعیت:** خیلی از مسائل واقعی قطعی نیستند؛ برای همین سیستم‌هایی مثل MYCIN از **فاکتور قطعیت (Certainty Factor)** یا منطق فازی استفاده کردند."
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "دانش‌نامه = واقعیت + قاعده؛ موتور استنتاج = استدلال‌گر. Forward = داده‌محور (از واقعیت به نتیجه)؛ Backward = هدف‌محور (از هدف به واقعیت) و زبان Prolog. Modus Ponens: P و P→Q ⇒ Q؛ Modus Tollens: ¬Q و P→Q ⇒ ¬P. عکس نقیض ¬Q→¬P هم‌ارز P→Q است ولی عکس Q→P نیست. MYCIN = پزشکی، DENDRAL = شیمی."
        },
        {
          "type": "note",
          "text": "Prolog زبان برنامه‌نویسی منطقی است: برنامه را به صورت واقعیت‌ها و قواعد می‌نویسی و سیستم با «پس‌رو» (Backward Chaining) سؤال‌ها را اثبات می‌کند؛ به همین دلیل از آن به عنوان قلب موتور استنتاج سیستم‌های خبره‌ی پس‌رو یاد می‌شود."
        }
      ],
      "terms": [
        {
          "fa": "سیستم خبره",
          "en": "Expert System",
          "meaning": "برنامه‌ای با دانش‌نامهٔ قواعد و موتور استنتاج که در حوزهٔ باریک مثل متخصص تصمیم می‌گیرد."
        },
        {
          "fa": "دانش‌نامه",
          "en": "Knowledge Base",
          "meaning": "مجموعهٔ واقعیت‌ها و قواعد دربارهٔ حوزهٔ تخصصی."
        },
        {
          "fa": "موتور استنتاج",
          "en": "Inference Engine",
          "meaning": "بخشی که قواعد را روی دانش‌نامه و واقعیت‌ها اجرا می‌کند و نتیجه می‌گیرد."
        },
        {
          "fa": "حافظهٔ کاری",
          "en": "Working Memory",
          "meaning": "واقعیت‌ها و داده‌های مسئلهٔ جاری که در استنتاج استفاده می‌شود."
        },
        {
          "fa": "زنجیره‌روی پیش‌رو",
          "en": "Forward Chaining",
          "meaning": "استنتاج داده‌محور از واقعیت‌ها به نتیجه."
        },
        {
          "fa": "زنجیره‌روی پس‌رو",
          "en": "Backward Chaining",
          "meaning": "استنتاج هدف‌محور از هدف به واقعیت‌ها؛ روش اصلی Prolog."
        },
        {
          "fa": "شبکهٔ معنایی",
          "en": "Semantic Network",
          "meaning": "بازنمایی دانش با گره‌های مفهومی و یال‌های نام‌دار مثل is-a."
        },
        {
          "fa": "وضع مقدم",
          "en": "Modus Ponens",
          "meaning": "از P و P→Q نتیجه می‌گیریم Q."
        },
        {
          "fa": "وضع مؤخر",
          "en": "Modus Tollens",
          "meaning": "از ¬Q و P→Q نتیجه می‌گیریم ¬P."
        },
        {
          "fa": "فاکتور قطعیت",
          "en": "Certainty Factor",
          "meaning": "عددی برای درجهٔ اطمینان به یک نتیجه در سیستم‌های خبره مثل MYCIN."
        }
      ],
      "goldenPoints": [
        "سیستم خبره = دانش‌نامه (واقعیت + قاعده) + موتور استنتاج + حافظهٔ کاری + رابط کاربری + قابلیت توضیح.",
        "Forward Chaining: داده‌محور، از واقعیت‌ها به نتیجه؛ Backward Chaining: هدف‌محور، روش Prolog.",
        "MYCIN (پزشکی)، DENDRAL (شیمی)، XCON (پیکربندی) نمونه‌های کلاسیک سیستم خبره‌اند.",
        "Modus Ponens: P و P→Q ⇒ Q؛ Modus Tollens: ¬Q و P→Q ⇒ ¬P؛ عکس نقیض هم‌ارز است ولی عکس نیست.",
        "دو محدودیت اصلی: گلوگاه کسب دانش و شکنندگی (Brittleness).",
        "بازنمایی دانش: قواعد if-then، شبکه‌های معنایی، فریم‌ها، منطق، درخت تصمیم."
      ],
      "flashcards": [
        {
          "front": "اجزای اصلی سیستم خبره کدام‌اند؟",
          "back": "دانش‌نامه (واقعیت‌ها و قواعد)، موتور استنتاج، حافظهٔ کاری، رابط کاربری، بخش توضیح و بخش کسب دانش."
        },
        {
          "front": "تفاوت Forward Chaining و Backward Chaining چیست؟",
          "back": "پیش‌رو داده‌محور است: از واقعیت‌های موجود شروع می‌کند و نتیجه‌ها را می‌سازد. پس‌رو هدف‌محور است: از فرضیه/هدف شروع می‌کند و به دنبال واقعیت‌هایی می‌گردد که آن را اثبات کنند (روش Prolog)."
        },
        {
          "front": "قاعدهٔ Modus Ponens و Modus Tollens را با نماد بنویس.",
          "back": "Modus Ponens: از P و P→Q نتیجه Q. Modus Tollens: از ¬Q و P→Q نتیجه ¬P."
        },
        {
          "front": "چهار روش بازنمایی دانش را نام ببر.",
          "back": "قواعد اگر-آنگاه (Production Rules)، شبکه‌های معنایی (گره و یال نام‌دار مثل is-a)، فریم‌ها (شکاف و مقدار)، منطق (گزاره‌ای و محمولات)."
        },
        {
          "front": "محدودیت‌های اصلی سیستم‌های خبره چیست؟",
          "back": "گلوگاه کسب دانش (سخت بودن استخراج دانش از متخصص)، شکنندگی در مسائل بیرون از حوزه، دشواری نگهداری قواعد فراوان و ضعف در عدم قطعیت."
        },
        {
          "front": "MYCIN و DENDRAL چه بودند؟",
          "back": "MYCIN یک سیستم خبرهٔ پزشکی برای تشخیص عفونت‌های خونی (با فاکتور قطعیت) و DENDRAL یک سیستم خبرهٔ شیمی برای تشخیص ساختار مولکول‌ها بود."
        }
      ],
      "quiz": [
        {
          "q": "در یک سیستم خبره، کدام بخش قواعد را روی دانش‌نامه و واقعیت‌ها اجرا می‌کند و نتیجه می‌گیرد؟",
          "options": [
            "حافظهٔ کاری",
            "رابط کاربری",
            "موتور استنتاج (Inference Engine)",
            "بخش کسب دانش"
          ],
          "answer": 2,
          "explanation": "موتور استنتاج استدلال‌گر سیستم است: قواعد دانش‌نامه را روی واقعیت‌ها (حافظهٔ کاری) اعمال می‌کند تا نتیجه بسازد. دانش‌نامه فقط ذخیره‌گاه قواعد و واقعیت‌هاست."
        },
        {
          "q": "سیستمی که از واقعیت‌های موجود در پایگاه دانش شروع می‌کند و با اعمال قواعد به نتیجه‌های تازه می‌رسد، از کدام روش استنتاج استفاده می‌کند؟",
          "options": [
            "زنجیره‌روی پس‌رو (Backward Chaining)",
            "نزول گرادیان",
            "جست‌وجوی دودویی",
            "زنجیره‌روی پیش‌رو (Forward Chaining)"
          ],
          "answer": 3,
          "explanation": "زنجیره‌روی پیش‌رو داده‌محور است: از واقعیت‌ها به سمت نتیجه حرکت می‌کند. پس‌رو برعکس، از هدف/فرضیه شروع می‌کند (روش Prolog)."
        },
        {
          "q": "با داشتن جملهٔ «اگر باران بیاید، زمین خیس می‌شود» و واقعیت «باران آمده است»، با کدام قاعده به «زمین خیس است» می‌رسیم؟",
          "options": [
            "Modus Ponens",
            "Modus Tollens",
            "قانون عکس (Converse)",
            "قانون نقیض"
          ],
          "answer": 0,
          "explanation": "Modus Ponens می‌گوید از P و P→Q نتیجه Q. اینجا P = «باران می‌آید» و Q = «زمین خیس است». Modus Tollens با ¬Q به ¬P می‌رسد، نه این حالت."
        },
        {
          "q": "کدام گزینه جزء اجزای یک سیستم خبره نیست؟",
          "options": [
            "دانش‌نامه (Knowledge Base)",
            "کش پردازنده (CPU Cache)",
            "موتور استنتاج (Inference Engine)",
            "حافظهٔ کاری (Working Memory)"
          ],
          "answer": 1,
          "explanation": "کش پردازنده بخشی از سخت‌افزار کامپیوتر است و ربطی به اجزای نرم‌افزاری سیستم خبره ندارد. دانش‌نامه، موتور استنتاج، حافظهٔ کاری، رابط کاربری و قابلیت توضیح از اجزای سیستم خبره‌اند."
        },
        {
          "q": "زبان برنامه‌نویسی Prolog بیشتر بر کدام روش استنتاج استوار است؟",
          "options": [
            "شبکهٔ عصبی پیچشی",
            "زنجیره‌روی پیش‌رو (داده‌محور)",
            "زنجیره‌روی پس‌رو (هدف‌محور)",
            "درخت تصمیم"
          ],
          "answer": 2,
          "explanation": "Prolog سؤال (هدف) را می‌گیرد و با قواعد به عقب برمی‌گردد تا ببیند آیا واقعیت‌ها آن هدف را اثبات می‌کنند؛ پس روش اصلی آن زنجیره‌روی پس‌رو است."
        }
      ],
      "tags": [
        "سیستم خبره",
        "بازنمایی دانش",
        "منطق گزاره‌ای",
        "استنتاج"
      ]
    },
    {
      "id": "toc-6",
      "subjectId": "toc",
      "week": 14,
      "order": 6,
      "title": "ماشین تورینگ، تصمیم‌پذیری و کلاس‌های P و NP",
      "subtitle": "قدرتمندترین مدل محاسبه، مسئلهٔ توقف، زبان‌های بازگشتی و بازگشتی درشمارش و آشنایی با P، NP و NP-Complete.",
      "minutes": 18,
      "tags": [
        "ماشین تورینگ",
        "تصمیم‌پذیری",
        "مسئله توقف",
        "NP-Complete"
      ],
      "objectives": [
        "ماشین تورینگ و اجزایش را توضیح بدهی",
        "تفاوت زبان‌های بازگشتی (تصمیم‌پذیر) و بازگشتی درشمارش را بگویی",
        "بگویی چرا مسئلهٔ توقف تصمیم‌ناپذیر است",
        "مفهوم کلاس‌های P، NP و NP-Complete را با مثال توضیح بدهی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "آیا هر چیزی که «الگوریتم» نامیده می‌شود، قابل محاسبه است؟ **ماشین تورینگ (TM)** مدل ریاضی همهٔ محاسبات است: یک نوار نامتناهی که با نمادهای متناهی پر شده، یک هد که می‌خواند/می‌نویسد و چپ/راست می‌رود، و یک واحد کنترل با حالت‌های متناهی و جدول انتقال. **فرضیهٔ چرچ–تورینگ** می‌گوید هر چیزی که با هر الگوریتمی قابل محاسبه باشد، با ماشین تورینگ هم قابل محاسبه است (قدرت محاسباتی برابر با کامپیوترهای امروزی)."
        },
        {
          "type": "analogy",
          "title": "نوار بی‌پایان و مداد پاک‌کن",
          "text": "ماشین تورینگ مثل کسی است که یک نوار کاغذ بی‌نهایت بلند در دست دارد و یک نشانگر که فقط روی یک خانه می‌ایستد. در هر گام، خانهٔ زیر نشانگر را می‌خواند، بسته به قانونش یک حرف می‌نویسد، نشانگر را یک خانه چپ یا راست می‌برد و به حالت بعدی می‌رود. اگر نوار تمام‌نشدنی است، به این معناست که این مدل می‌تواند حافظه‌اش را تا بی‌نهایت زیاد کند، چیزی که DFA و PDA نمی‌توانستند."
        },
        {
          "type": "h",
          "text": "انواع ماشین تورینگ و هم‌ارزی"
        },
        {
          "type": "list",
          "items": [
            "**TM چندنواری:** چند نوار جدا دارد؛ سرعت را بیشتر می‌کند ولی قدرت زبان‌هایش همان است.",
            "**TM غیرقطعی (NTM):** در هر گام چند حرکت ممکن دارد؛ هر زبان پذیرفته‌شده با NTM با یک TM قطعی هم پذیرفته می‌شود (هم‌قدرت بودن، اگرچه ممکن است زمان بیشتر شود).",
            "**ماشین تورینگ با نوار محدود خطی (LBA):** نوار به اندازهٔ ورودی محدود است؛ زبان‌های حساس به بافت را می‌شناسد.",
            "**دستگاه‌های Turing-complete:** هر سیستم محاسباتی که بتواند یک TM را شبیه‌سازی کند؛ زبان‌های برنامه‌نویسی عمومی هم این قدرت را دارند."
          ]
        },
        {
          "type": "h",
          "text": "تصمیم‌پذیری و مسئلهٔ توقف"
        },
        {
          "type": "p",
          "text": "یک زبان **تصمیم‌پذیر (Decidable / Recursive)** است اگر ماشین تورینگی باشد که برای هر ورودی همیشه متوقف شود و درست جواب بدهد (بپذیرد یا رد کند). یک زبان **بازگشتی درشمارش (RE / Recognizable)** است اگر ماشینی باشد که برای رشته‌های در زبان بالاخره بپذیرد، ولی ممکن است برای رشته‌های خارج از زبان هرگز متوقف نشود. پس هر زبان تصمیم‌پذیر، RE هم هست؛ ولی عکسش درست نیست."
        },
        {
          "type": "p",
          "text": "**مسئلهٔ توقف (Halting Problem):** آیا می‌شود برنامه‌ای نوشت که برای هر برنامهٔ دلخواه P و ورودی x بگوید P متوقف می‌شود یا برای همیشه می‌چرخد؟ قضیهٔ تورینگ: **نه، تصمیم‌ناپذیر است.** اثبات با **برهان قطری (خودارجاعی)**: فرض کن چنین ماشینی H داریم؛ از آن یک ماشین بدقلق D بساز که اگر H گفت D متوقف می‌شود، D چرخ بینهایت کند و اگر گفت نمی‌شود، متوقف شود. بعد H را به خود D بده (D روی کد خودش) → تناقض. با **کاهش (Reduction)** می‌شود از تصمیم‌ناپذیری توقف، تصمیم‌ناپذیری ده‌ها مسئلهٔ دیگر را نتیجه گرفت."
        },
        {
          "type": "table",
          "head": [
            "مسئله",
            "وضعیت",
            "توضیح کوتاه"
          ],
          "rows": [
            [
              "عضویت رشته در زبان DFA",
              "تصمیم‌پذیر",
              "با پیمایش حالت‌ها"
            ],
            [
              "تهی‌بودن زبان CFG",
              "تصمیم‌پذیر",
              "با الگوریتم روی گرامر"
            ],
            [
              "توقف ماشین تورینگ (HALT)",
              "تصمیم‌ناپذیر، ولی RE",
              "با برهان قطری"
            ],
            [
              "پذیرش ماشین تورینگ (A_TM)",
              "تصمیم‌ناپذیر (RE، ولی نه Decidable)",
              "شبیه‌سازی و توقف در پذیرش"
            ],
            [
              "هم‌ارزی دو TM یا دو CFG",
              "تصمیم‌ناپذیر",
              "کاهش از HALT"
            ],
            [
              "هم‌ارزی دو DFA",
              "تصمیم‌پذیر",
              "با کمینه‌سازی/ضرب"
            ]
          ]
        },
        {
          "type": "h",
          "text": "کلاس‌های P، NP و NP-Complete"
        },
        {
          "type": "p",
          "text": "**کلاس P:** مسائلی که در زمان چندجمله‌ای (Polynomial) روی TM قطعی حل می‌شوند؛ مثل مرتب‌سازی، کوتاه‌ترین مسیر (دایکسترا)، عضویت در CFL. **کلاس NP:** مسائلی که «اگر جواب بله باشد» می‌شود یک **گواهی** کوتاه (چندجمله‌ای) برایش نشان داد و در زمان چندجمله‌ای آن گواهی را بررسی کرد؛ مثل مسئلهٔ فروشندهٔ دوره‌گرد (TSP)، کوله‌پشتی، ۳-رنگ‌پذیری گراف و SAT. معلوم است P ⊆ NP؛ آیا P=NP؟ یکی از بزرگ‌ترین سؤال‌های باز ریاضی/کامپیوتر است."
        },
        {
          "type": "p",
          "text": "**NP-Complete:** مسائلی در NP که هر مسئلهٔ NP دیگری را می‌توان در زمان چندجمله‌ای به آن **کاهش** داد؛ یعنی «سخت‌ترین مسائل NP». اگر برای یکی از آن‌ها الگوریتم چندجمله‌ای پیدا شود، P=NP می‌شود. **SAT** (ارضایپذیری فرمول‌های بولی) اولین مسئله‌ای است که NP-Complete ثابت شد (قضیهٔ کوک–لِوین). **NP-Hard:** حداقل به‌سختی NP-Complete است ولی لازم نیست خودش در NP باشد. **co-NP:** مکمل مسائل NP؛ معلوم نیست NP=co-NP."
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "سه رابطهٔ کلیدی: «تصمیم‌پذیر» با توقف همیشگی؛ «بازگشتی درشمارش» ممکن است روی ورودی رد هرگز متوقف نشود. زبان‌های منظم و CFL همیشه تصمیم‌پذیرند. NP یعنی «جواب بله گواهی کوتاه دارد و سریع بررسی می‌شود»، نه «به‌سرعت حل می‌شود». هر مسئلهٔ P در NP است؛ NP-Complete در NP است و از همهٔ NPها سخت‌تر. برای نشان دادن NP-Complete بودن یک مسئله: اول نشان بده در NP است، بعد یک NP-Complete شناخته‌شده (مثل SAT یا 3-SAT) را به آن کاهش بده."
        },
        {
          "type": "note",
          "text": "گواهی (Certificate) در NP مثل رسید خرید است: پیدا کردن رسید سخت است ولی نگاه‌کردن به آن و جمع‌زدن مبلغ در چند ثانیه ممکن است. برای TSP، گواهی همان «مسیر پیشنهادی» است؛ با شمردن طولش در زمان چندجمله‌ای بررسی می‌شود که کمتر از حد K هست یا نه."
        }
      ],
      "terms": [
        {
          "fa": "ماشین تورینگ",
          "en": "Turing Machine (TM)",
          "meaning": "مدل محاسباتی با نوار نامتناهی، هد خواندن/نوشتن و حالت‌های متناهی؛ معادل توان محاسباتی هر کامپیوتر."
        },
        {
          "fa": "تصمیم‌پذیر",
          "en": "Decidable / Recursive",
          "meaning": "زبانی که ماشین تورینگی همیشه متوقف‌شونده و درست آن را تشخیص می‌دهد."
        },
        {
          "fa": "بازگشتی درشمارش",
          "en": "Recursively Enumerable (RE)",
          "meaning": "زبانی که ماشینی برای رشته‌های آن بالاخره می‌پذیرد؛ ممکن است روی بقیه متوقف نشود."
        },
        {
          "fa": "مسئلهٔ توقف",
          "en": "Halting Problem",
          "meaning": "تشخیص توقف یا غیرتوقف یک برنامهٔ دلخواه؛ تصمیم‌ناپذیر است."
        },
        {
          "fa": "NP-Complete",
          "en": "NP-Complete",
          "meaning": "مسائلی در NP که هر مسئلهٔ NP به آن‌ها کاهش می‌یابد؛ سخت‌ترین‌های NP."
        }
      ],
      "goldenPoints": [
        "TM = نوار نامتناهی + هد + حالت‌ها؛ فرضیهٔ چرچ–تورینگ: قدرت آن برابر هر الگوریتم است.",
        "تصمیم‌پذیر ⊂ بازگشتی درشمارش؛ هر تصمیم‌پذیر RE است ولی برعکس نه.",
        "مسئلهٔ توقف تصمیم‌ناپذیر است (برهان قطری)؛ A_TM تصمیم‌ناپذیر ولی RE است.",
        "P ⊆ NP؛ P=NP یک پرسش باز است.",
        "NP = جواب بله‌اش گواهی کوتاه قابل‌بررسی دارد؛ SAT اولین NP-Complete است."
      ],
      "flashcards": [
        {
          "front": "تفاوت زبان تصمیم‌پذیر و بازگشتی درشمارش؟",
          "back": "در تصمیم‌پذیر ماشین برای هر ورودی می‌ایستد و درست جواب می‌دهد؛ در RE فقط برای رشته‌های موجود در زبان بالاخره می‌پذیرد و ممکن است روی بقیه نایستد."
        },
        {
          "front": "مسئلهٔ توقف چیست و چرا تصمیم‌ناپذیر است؟",
          "back": "پرسش «آیا برنامهٔ P روی ورودی x متوقف می‌شود؟»؛ با برهان قطری/خودارجاعی (ساختن ماشین D از فرض وجود H) تناقض می‌شود."
        },
        {
          "front": "NP چه معنایی دارد؟",
          "back": "دسته‌ای از مسائل که اگر جواب بله باشد، می‌توان گواهی کوتاه (چندجمله‌ای) داد و آن را سریع (چندجمله‌ای) بررسی کرد."
        },
        {
          "front": "NP-Complete یعنی چه؟",
          "back": "مسئله‌ای که در NP است و هر مسئلهٔ NP دیگر را می‌توان در زمان چندجمله‌ای به آن کاهش داد؛ سخت‌ترین‌های NP."
        },
        {
          "front": "اولین مسئله‌ای که NP-Complete ثابت شد کدام است؟",
          "back": "SAT (ارضای‌پذیری فرمول‌های بولی) در قضیهٔ کوک–لوین."
        },
        {
          "front": "آیا TM غیرقطعی از TM قطعی قدرت بیشتری دارد؟",
          "back": "از نظر زبان‌های قابل تشخیص نه؛ هر زبان NTM با یک TM قطعی هم پذیرفته می‌شود (شاید با زمان بیشتر)."
        }
      ],
      "quiz": [
        {
          "q": "کدام گزینه دربارهٔ زبان‌های بازگشتی درشمارش (RE) درست است؟",
          "options": [
            "ماشین برای هر ورودی قطعاً متوقف می‌شود",
            "ماشین برای رشته‌های در زبان بالاخره می‌پذیرد ولی ممکن است روی بقیه متوقف نشود",
            "همهٔ زبان‌های RE تصمیم‌پذیرند",
            "RE با P برابر است"
          ],
          "answer": 1,
          "explanation": "تعریف RE: پذیرش رشته‌های عضو زبان تضمین‌شده است، ولی برای رشته‌های غیرعضو ممکن است متوقف نشود؛ به همین دلیل RE بزرگ‌تر از Decidable است."
        },
        {
          "q": "مسئلهٔ توقف (Halting) چه وضعیتی دارد؟",
          "options": [
            "تصمیم‌پذیر است",
            "تصمیم‌ناپذیر ولی بازگشتی درشمارش است",
            "در P است",
            "فقط برای برنامه‌های کوتاه تصمیم‌پذیر است"
          ],
          "answer": 1,
          "explanation": "می‌توان با شبیه‌سازی، حالات پذیرش (توقف) را تشخیص داد پس RE است؛ ولی تورینگ ثابت کرد که تصمیم‌پذیر نیست."
        },
        {
          "q": "کدام مسئله در کلاس P قرار دارد؟",
          "options": [
            "مسئلهٔ فروشندهٔ دوره‌گرد (TSP)",
            "SAT",
            "کوتاه‌ترین مسیر بین دو گره با وزن غیرمنفی (دایکسترا)",
            "کوله‌پشتی"
          ],
          "answer": 2,
          "explanation": "کوتاه‌ترین مسیر با الگوریتم‌های چندجمله‌ای حل می‌شود (O(E log V)) پس در P است؛ بقیه NP-Complete/سخت هستند."
        },
        {
          "q": "کدام جمله دربارهٔ NP-Complete درست است؟",
          "options": [
            "الگوریتم چندجمله‌ای قطعی برایشان وجود دارد",
            "در NP هستند و همهٔ مسائل NP به آن‌ها کاهش می‌یابند",
            "خارج از NP هستند",
            "با P برابرند"
          ],
          "answer": 1,
          "explanation": "تعریف: در NP بودن + NP-Hard بودن (کاهش هر مسئلهٔ NP به آن‌ها). اگر برای یکی الگوریتم چندجمله‌ای پیدا شود P=NP می‌شود."
        },
        {
          "q": "کلاس‌ها کدام رابطه قطعی را دارند؟",
          "options": [
            "NP ⊂ P",
            "P ⊆ NP",
            "P = NP",
            "NP-Complete ⊆ P"
          ],
          "answer": 1,
          "explanation": "هر مسئله‌ای که در زمان چندجمله‌ای حل شود، گواهی‌اش هم (خود مسیر حل) سریع بررسی می‌شود، پس P زیرمجموعهٔ NP است؛ برابری P=NP هنوز اثبات نشده."
        }
      ]
    },
    {
      "id": "os-6",
      "subjectId": "os",
      "week": 14,
      "order": 6,
      "title": "سیستم فایل، حافظهٔ جانبی و زمان‌بندی دیسک",
      "subtitle": "روش‌های تخصیص فضا، inode و محاسبهٔ حجم فایل، الگوریتم‌های FCFS، SSTF، SCAN و C-SCAN و نگاهی به RAID.",
      "minutes": 15,
      "objectives": [
        "روش‌های تخصیص فضای فایل (پیوسته، پیوندی، نمایه‌ای) را مقایسه کنی",
        "ساختار inode و محاسبهٔ بیشترین حجم فایل را با مثال انجام بدهی",
        "الگوریتم‌های زمان‌بندی دیسک را با مثال عددی اجرا کنی",
        "سطوح مهم RAID را بشناسی"
      ],
      "sections": [
        {
          "type": "p",
          "text": "فایل‌ها روی دیسک ذخیره می‌شوند، ولی دیسک نه مثل یک آرایهٔ ساده است و نه پیدا کردن فایل‌ها روی آن رایگان. سیستم‌عامل باید تصمیم بگیرد فایل‌ها را چطور روی بلوک‌های دیسک بچیند (**تخصیص فضا**)، اطلاعات هر فایل را کجا نگه دارد (**ساختار دایرکتوری و inode**) و درخواست‌های خواندن/نوشتن چند سکتور را به چه ترتیبی به بازوی دیسک برساند (**زمان‌بندی دیسک**)."
        },
        {
          "type": "analogy",
          "title": "دیسک مثل یک قفسهٔ بایگانی بزرگ با قفسه‌های شماره‌دار",
          "text": "هر فایل را می‌توان یک‌جا گذاشت (تخصیص پیوسته)، یا به صورت برگه‌های پراکنده که هر کدام آدرس برگهٔ بعدی را دارد (پیوندی)، یا با یک فهرست اصلی و چند فهرست فرعی که آدرس همهٔ برگه‌ها را می‌دهد (نمایه‌ای)."
        },
        {
          "type": "h",
          "text": "روش‌های تخصیص فضای فایل"
        },
        {
          "type": "table",
          "head": [
            "روش",
            "ایده",
            "مزیت",
            "عیب"
          ],
          "rows": [
            [
              "پیوسته (Contiguous)",
              "هر فایل در بلوک‌های پشت‌سرهم",
              "خواندن سریع و دسترسی مستقیم (Random) آسان",
              "تکه‌تکه شدن خارجی؛ بزرگ شدن فایل سخت است"
            ],
            [
              "پیوندی (Linked)",
              "بلوک‌ها پراکنده‌اند؛ هر بلوک اشاره‌گر به بلوک بعدی دارد (مثل FAT)",
              "بدون تکه‌تکه شدن خارجی؛ فایل به‌راحتی بزرگ می‌شود",
              "دسترسی مستقیم ندارد (باید از اول پیمایش کرد)؛ جای اشاره‌گر و خرابی زنجیره"
            ],
            [
              "نمایه‌ای (Indexed)",
              "یک بلوک نمایه آدرس همهٔ بلوک‌های فایل را دارد (inode در UNIX)",
              "دسترسی مستقیم و بدون تکه‌تکه شدن خارجی",
              "هزینهٔ فضای بلوک نمایه؛ برای فایل‌های خیلی بزرگ به نمایهٔ چندسطحی نیاز است"
            ]
          ]
        },
        {
          "type": "h",
          "text": "ساختار دایرکتوری و inode"
        },
        {
          "type": "list",
          "items": [
            "**دایرکتوری (Directory):** جدولی از «نام فایل ← شمارهٔ inode». یعنی **نام فایل در دایرکتوری ذخیره می‌شود، نه در inode** — نکتهٔ کلاسیک کنکور!",
            "**inode:** جایی که همهٔ فراداده‌های فایل (مالک، دسترسی‌ها، اندازه، زمان‌ها و اشاره‌گرهای بلوک‌های داده) نگه داشته می‌شود. هر فایل یک inode یکتا دارد.",
            "**پیوند سخت (Hard Link):** یک نام دیگر در دایرکتوری که به همان inode اشاره می‌کند؛ با حذف یک نام، فایل تا وقتی نام دیگری هست پاک نمی‌شود.",
            "**پیوند نمادین (Symbolic Link):** فایلی پر از مسیر فایل مقصد است؛ مستقل از inode و اگر مقصد حذف شود، «شکسته» می‌شود.",
            "**ساختارهای دایرکتوری:** تک‌سطحی، دوسطحی، درختی (رایج)، گراف بی‌دور (اشتراک)، گراف عمومی.",
            "**مدیریت فضای آزاد:** بیت‌مپ (یک بیت برای هر بلوک: ۱ آزاد/پر)، فهرست پیوندی بلوک‌های آزاد، شمارش/گروه‌بندی."
          ]
        },
        {
          "type": "h",
          "text": "محاسبهٔ بیشترین حجم فایل از روی inode"
        },
        {
          "type": "p",
          "text": "فرض کن اندازهٔ هر بلوک ۱ کیلوبایت باشد، اشاره‌گر (آدرس بلوک) ۴ بایت باشد و inode دارای ۱۰ اشاره‌گر مستقیم، یک اشاره‌گر غیرمستقیم یگانه (Single Indirect) و یک غیرمستقیم دوگانه (Double Indirect) باشد."
        },
        {
          "type": "steps",
          "items": [
            "**ظرفیت یک بلوک اشاره‌گر:** ۱ کیلوبایت ÷ ۴ بایت = ۱۰۲۴ ÷ ۴ = **۲۵۶** اشاره‌گر در هر بلوک.",
            "**اشاره‌گرهای مستقیم:** ۱۰ بلوک × ۱ کیلوبایت = ۱۰ کیلوبایت.",
            "**غیرمستقیم یگانه:** ۲۵۶ اشاره‌گر ← ۲۵۶ بلوک ← ۲۵۶ کیلوبایت.",
            "**غیرمستقیم دوگانه:** ۲۵۶ × ۲۵۶ = ۶۵٬۵۳۶ بلوک ← ۶۵٬۵۳۶ کیلوبایت (حدود ۶۴ مگابایت).",
            "**جمع کل:** ۱۰ + ۲۵۶ + ۶۵٬۵۳۶ = **۶۵٬۸۰۲ بلوک** ≡ ۶۵٬۸۰۲ کیلوبایت ≈ ۶۴٫۲۶ مگابایت."
          ]
        },
        {
          "type": "note",
          "text": "اگر inode غیرمستقیم سه‌گانه هم داشته باشد، ۲۵۶³ = ۱۶٬۷۷۷٬۲۱۶ بلوک (حدود ۱۶ گیگابایت با بلوک ۱ کیلوبایتی) اضافه می‌شود. در کنکور همیشه اول اندازهٔ بلوک و اندازهٔ هر اشاره‌گر را بخوان و تعداد اشاره‌گرهای یک بلوک را حساب کن."
        },
        {
          "type": "h",
          "text": "زمان‌بندی دیسک (Disk Scheduling)"
        },
        {
          "type": "p",
          "text": "هزینهٔ اصلی روی دیسک مکانیکی، **جابه‌جایی بازو (Seek Time)** است. سیستم‌عامل ترتیب رسیدگی به درخواست‌ها را طوری انتخاب می‌کند که مجموع جابه‌جایی بازو کم شود."
        },
        {
          "type": "table",
          "head": [
            "الگوریتم",
            "روش",
            "ویژگی"
          ],
          "rows": [
            [
              "FCFS (نوبتی)",
              "به همان ترتیب رسیدن درخواست‌ها",
              "ساده و منصفانه؛ ولی جابه‌جایی زیاد"
            ],
            [
              "SSTF (نزدیک‌ترین اول)",
              "از موقعیت فعلی، نزدیک‌ترین درخواست بعدی",
              "میانگین جابه‌جایی کم؛ ولی ممکن است درخواست‌های دور را گرسنه کند"
            ],
            [
              "SCAN (آسانسوری)",
              "در یک جهت تا لبهٔ دیسک می‌رود و بعد برمی‌گردد",
              "منصفانه‌تر؛ به آن الگوریتم آسانسور می‌گویند"
            ],
            [
              "C-SCAN (اسکن دایره‌ای)",
              "در یک جهت تا لبه می‌رود، سپس سریع به ابتدای دیگر برمی‌گردد و دوباره در همان جهت",
              "زمان انتظار یکنواخت‌تر برای همهٔ نواحی"
            ],
            [
              "LOOK / C-LOOK",
              "مثل SCAN/C-SCAN ولی فقط تا آخرین درخواست در آن جهت، نه تا لبهٔ دیسک",
              "جابه‌جایی بیشتر کم می‌شود"
            ]
          ]
        },
        {
          "type": "p",
          "text": "**مثال عددی:** سر دیسک در سیلندر ۵۳ است و صف درخواست‌ها (محدودهٔ سیلندر ۰ تا ۱۹۹) این است: ۹۸، ۱۸۳، ۳۷، ۱۲۲، ۱۴، ۱۲۴، ۶۵، ۶۷."
        },
        {
          "type": "table",
          "head": [
            "الگوریتم",
            "ترتیب رسیدگی",
            "مجموع جابه‌جایی (سیلندر)"
          ],
          "rows": [
            [
              "FCFS",
              "53 ← 98 ← 183 ← 37 ← 122 ← 14 ← 124 ← 65 ← 67",
              "640"
            ],
            [
              "SSTF",
              "53 ← 65 ← 67 ← 37 ← 14 ← 98 ← 122 ← 124 ← 183",
              "236"
            ],
            [
              "SCAN (به‌سمت ۰)",
              "53 ← 37 ← 14 ← 0 ← 65 ← 67 ← 98 ← 122 ← 124 ← 183",
              "236"
            ],
            [
              "C-SCAN",
              "53 ← 37 ← 14 ← 0 ← 199 ← 183 ← 124 ← 122 ← 98 ← 67 ← 65",
              "386"
            ],
            [
              "LOOK (به‌سمت ۰)",
              "53 ← 37 ← 14 ← 65 ← 67 ← 98 ← 122 ← 124 ← 183",
              "208"
            ]
          ]
        },
        {
          "type": "note",
          "text": "در محاسبه همیشه فاصله‌ها را جدا بنویس: SSTF: ۱۲+۲+۳۰+۲۳+۸۴+۲۴+۲+۵۹ = ۲۳۶. C-SCAN چون از ۰ به ۱۹۹ «پرش» می‌کند، در این الگوریتم پرش هم در مجموع جابه‌جایی حساب می‌شود (۱۹۹ سیلندر)."
        },
        {
          "type": "h",
          "text": "نگاهی به RAID (آرایهٔ دیسک‌ها)"
        },
        {
          "type": "table",
          "head": [
            "سطح",
            "ویژگی",
            "تحمل خرابی"
          ],
          "rows": [
            [
              "RAID 0",
              "نواری‌سازی (Striping) بین چند دیسک؛ سرعت بیشتر",
              "ندارد؛ خرابی یک دیسک = از دست رفتن داده‌ها"
            ],
            [
              "RAID 1",
              "آینه‌ای (Mirroring): کپی کامل روی دیسک دوم",
              "خرابی یک دیسک در هر جفت"
            ],
            [
              "RAID 5",
              "نواری‌سازی + بیت‌های توازن (Parity) توزیع‌شده؛ حداقل ۳ دیسک",
              "خرابی یک دیسک؛ ظرفیت مفید = (n−۱) دیسک"
            ],
            [
              "RAID 6",
              "دو بیت توازن؛ حداقل ۴ دیسک",
              "خرابی هم‌زمان دو دیسک"
            ],
            [
              "RAID 10",
              "آینه‌ای از نواری‌ها (1+0)؛ حداقل ۴ دیسک",
              "خرابی یک دیسک در هر آینه؛ سرعت و امنیت بالا"
            ]
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "پیوسته ← تکه‌تکه شدن خارجی و دسترسی مستقیم؛ پیوندی ← بدون خارجی ولی بدون دسترسی مستقیم (FAT)؛ نمایه‌ای ← inode با اشاره‌گر مستقیم/غیرمستقیم. نام فایل در دایرکتوری است نه inode. تعداد اشاره‌گر یک بلوک = اندازهٔ بلوک ÷ اندازهٔ اشاره‌گر (مثلاً ۱KB/4B = ۲۵۶). SSTF = نزدیک‌ترین (گرسنگی ممکن)، SCAN = آسانسور، C-SCAN = انتظار یکنواخت‌تر. RAID 0 فقط سرعت؛ RAID 1 آینه؛ RAID 5 توازن توزیع‌شده با تحمل یک خرابی."
        },
        {
          "type": "note",
          "text": "زمان دسترسی دیسک از سه بخش است: زمان جست‌وجو (Seek — جابه‌جایی بازو)، زمان چرخش (Rotational Latency — رسیدن سکتور به زیر سر) و زمان انتقال (Transfer). الگوریتم‌های زمان‌بندی فقط روی مؤلفهٔ Seek اثر می‌گذارند."
        }
      ],
      "terms": [
        {
          "fa": "تخصیص پیوسته",
          "en": "Contiguous Allocation",
          "meaning": "قرار دادن هر فایل در بلوک‌های پشت‌سرهم؛ دسترسی مستقیم سریع ولی دچار تکه‌تکه شدن خارجی."
        },
        {
          "fa": "تخصیص پیوندی",
          "en": "Linked Allocation",
          "meaning": "هر بلوک آدرس بلوک بعدی را دارد (مثل FAT)؛ بدون تکه‌تکه شدن خارجی ولی بدون دسترسی مستقیم."
        },
        {
          "fa": "تخصیص نمایه‌ای",
          "en": "Indexed Allocation",
          "meaning": "بلوک نمایه آدرس بلوک‌های فایل را نگه می‌دارد؛ روش inode در UNIX."
        },
        {
          "fa": "گره نمایه",
          "en": "inode",
          "meaning": "ساختار نگهداری فرادادهٔ فایل در UNIX شامل اشاره‌گرهای مستقیم و غیرمستقیم؛ نام فایل در دایرکتوری است."
        },
        {
          "fa": "پیوند سخت",
          "en": "Hard Link",
          "meaning": "نام دیگری در دایرکتوری که به همان inode اشاره می‌کند."
        },
        {
          "fa": "پیوند نمادین",
          "en": "Symbolic Link",
          "meaning": "فایلی که مسیر فایل مقصد را نگه می‌دارد؛ با حذف مقصد شکسته می‌شود."
        },
        {
          "fa": "گرسنگی در زمان‌بندی دیسک",
          "en": "Starvation",
          "meaning": "وضعیتی که یک درخواست دور هرگز رسیدگی نمی‌شود؛ در SSTF ممکن است رخ دهد."
        },
        {
          "fa": "اسکن (آسانسور)",
          "en": "SCAN",
          "meaning": "الگوریتم زمان‌بندی دیسک که بازو را در یک جهت تا لبه می‌برد و سپس برمی‌گرداند."
        },
        {
          "fa": "اسکن دایره‌ای",
          "en": "C-SCAN",
          "meaning": "SCAN که پس از رسیدن به لبه، به ابتدای دیگر برمی‌گردد و دوباره در همان جهت حرکت می‌کند."
        },
        {
          "fa": "آرایهٔ دیسک",
          "en": "RAID",
          "meaning": "ترکیب چند دیسک فیزیکی برای افزایش سرعت و/یا تحمل خرابی (سطوح ۰، ۱، ۵، ۶، ۱۰)."
        }
      ],
      "goldenPoints": [
        "پیوسته: دسترسی مستقیم سریع ولی تکه‌تکه شدن خارجی؛ پیوندی: بدون خارجی ولی بدون دسترسی مستقیم (FAT)؛ نمایه‌ای: inode.",
        "نام فایل در دایرکتوری ذخیره می‌شود؛ inode فراداده و اشاره‌گرها را دارد.",
        "تعداد اشاره‌گر یک بلوک = اندازهٔ بلوک ÷ اندازهٔ اشاره‌گر؛ ۱KB با اشاره‌گر ۴ بایتی ← ۲۵۶.",
        "مثال inode با ۱۰ مستقیم + ۱ یگانه + ۱ دوگانه ← ۱۰ + ۲۵۶ + ۶۵٬۵۳۶ = ۶۵٬۸۰۲ بلوک ≈ ۶۴ مگابایت.",
        "SSTF نزدیک‌ترین (گرسنگی ممکن)؛ SCAN = آسانسور؛ C-SCAN انتظار یکنواخت‌تر؛ FCFS ساده ولی پرجابه‌جایی.",
        "مثال صف {98,183,37,122,14,124,65,67} از ۵۳: FCFS=640، SSTF=236، SCAN=236، C-SCAN=386، LOOK=208.",
        "RAID 0 = نواری بدون تحمل خرابی؛ RAID 1 = آینه؛ RAID 5 = نواری + توازن توزیع‌شده، تحمل یک خرابی؛ RAID 10 = آینه‌ای از نواری‌ها."
      ],
      "flashcards": [
        {
          "front": "سه روش تخصیص فضای فایل و عیب اصلی هر کدام چیست؟",
          "back": "پیوسته: تکه‌تکه شدن خارجی و سخت شدن بزرگ کردن فایل؛ پیوندی: نداشتن دسترسی مستقیم و آسیب‌پذیری زنجیره؛ نمایه‌ای: هزینهٔ فضای بلوک(های) نمایه برای فایل‌های خیلی بزرگ."
        },
        {
          "front": "در UNIX نام فایل کجا ذخیره می‌شود؟",
          "back": "در دایرکتوری (به صورت نگاشت نام ← شمارهٔ inode). inode فراداده‌ها مثل اندازه، دسترسی، زمان و اشاره‌گرهای بلوک داده را نگه می‌دارد، ولی نام فایل در آن نیست."
        },
        {
          "front": "با بلوک ۱ کیلوبایتی و اشاره‌گر ۴ بایتی، یک بلوک غیرمستقیم چند اشاره‌گر دارد؟",
          "back": "۲۵۶ اشاره‌گر: ۱۰۲۴ ÷ ۴ = ۲۵۶. پس یک اشاره‌گر غیرمستقیم یگانه می‌تواند به ۲۵۶ بلوک داده اشاره کند."
        },
        {
          "front": "تفاوت SSTF و SCAN در زمان‌بندی دیسک چیست؟",
          "back": "SSTF از موقعیت فعلی همیشه نزدیک‌ترین درخواست را می‌گیرد و ممکن است درخواست‌های دور را گرسنه کند؛ SCAN مثل آسانسور در یک جهت تا لبه می‌رود و بعد برمی‌گردد و منصفانه‌تر است."
        },
        {
          "front": "تفاوت C-SCAN و C-LOOK چیست؟",
          "back": "C-SCAN تا لبهٔ دیسک می‌رود و برمی‌گردد؛ C-LOOK فقط تا آخرین درخواست در آن جهت می‌رود و بعد به ابتدای آخرین درخواست برمی‌گردد (بدون رفتن تا ۰ و ۱۹۹)."
        },
        {
          "front": "RAID 0، RAID 1 و RAID 5 چه تفاوت‌هایی دارند؟",
          "back": "RAID 0: نواری‌سازی برای سرعت، بدون تحمل خرابی. RAID 1: آینه‌ای، هر دیسک کپی کامل دیگری، تحمل خرابی یک دیسک. RAID 5: نواری‌سازی با بیت توازن توزیع‌شده، حداقل ۳ دیسک، تحمل یک خرابی و ظرفیت مفید (n−۱) دیسک."
        }
      ],
      "quiz": [
        {
          "q": "کدام روش تخصیص فضای فایل بیشتر دچار «تکه‌تکه شدن خارجی» می‌شود ولی دسترسی مستقیم (Random Access) سریعی دارد؟",
          "options": [
            "تخصیص پیوندی (Linked)",
            "تخصیص پیوسته (Contiguous)",
            "تخصیص نمایه‌ای (Indexed)",
            "inode"
          ],
          "answer": 1,
          "explanation": "تخصیص پیوسته فایل را در بلوک‌های پشت‌سرهم می‌گذارد؛ دسترسی مستقیم آسان است ولی با حذف و درج فایل‌ها حفره‌های پراکنده (تکه‌تکه شدن خارجی) می‌ماند. پیوندی و نمایه‌ای تکه‌تکه شدن خارجی ندارند."
        },
        {
          "q": "در سیستم‌های فایل UNIX/Linux، نام فایل در کجا ذخیره می‌شود؟",
          "options": [
            "در inode فایل",
            "در بلوک دادهٔ اول فایل",
            "در دایرکتوری (ورودی دایرکتوری به inode اشاره می‌کند)",
            "در جدول بیت‌مپ دیسک"
          ],
          "answer": 2,
          "explanation": "دایرکتوری جدولی از «نام فایل ← شمارهٔ inode» است. inode فراداده‌ها و اشاره‌گرهای بلوک‌های داده را نگه می‌دارد ولی نام فایل در آن نیست."
        },
        {
          "q": "کدام الگوریتم زمان‌بندی دیسک به «الگوریتم آسانسور» معروف است؟",
          "options": [
            "FCFS",
            "SSTF",
            "LRU",
            "SCAN"
          ],
          "answer": 3,
          "explanation": "SCAN مثل آسانسور بازو را در یک جهت تا لبهٔ دیسک می‌برد و سپس برمی‌گرداند؛ به همین دلیل الگوریتم آسانسور نامیده می‌شود. SSTF نزدیک‌ترین درخواست را انتخاب می‌کند و LRU مربوط به جایگزینی صفحه است."
        },
        {
          "q": "کدام الگوریتم زمان‌بندی دیسک ممکن است باعث «گرسنگی (Starvation)» درخواست‌های دور شود؟",
          "options": [
            "SSTF",
            "FCFS",
            "C-SCAN",
            "SCAN"
          ],
          "answer": 0,
          "explanation": "SSTF همیشه نزدیک‌ترین درخواست به موقعیت فعلی بازو را انتخاب می‌کند؛ اگر درخواست‌های نزدیک پیوسته برسند، درخواست‌های دور ممکن است هرگز نوبت نگیرند. FCFS و SCAN/C-SCAN برای هر درخواست نوبت منظمی دارند."
        },
        {
          "q": "اندازهٔ هر بلوک دیسک ۱ کیلوبایت و اندازهٔ هر اشاره‌گر ۴ بایت است. یک بلوک غیرمستقیم (Indirect Block) به چند بلوک داده می‌تواند اشاره کند؟",
          "options": [
            "۱۲۸",
            "۲۵۶",
            "۵۱۲",
            "۱۰۲۴"
          ],
          "answer": 1,
          "explanation": "۱۰۲۴ بایت ÷ ۴ بایت = ۲۵۶ اشاره‌گر در هر بلوک؛ پس یک بلوک غیرمستقیم یگانه به ۲۵۶ بلوک داده اشاره می‌کند (۲۵۶ کیلوبایت داده)."
        }
      ],
      "tags": [
        "سیستم فایل",
        "inode",
        "زمان‌بندی دیسک",
        "حافظهٔ جانبی"
      ]
    },
    {
      "id": "ai-6",
      "subjectId": "ai",
      "week": 14,
      "order": 6,
      "title": "از NLP تا یادگیری تقویتی: کاربردها و اخلاق هوش مصنوعی",
      "subtitle": "پردازش زبان طبیعی، بینایی ماشین، یادگیری تقویتی، سیستم‌های پیشنهاددهنده و نگاهی به اخلاق هوش مصنوعی.",
      "minutes": 14,
      "objectives": [
        "مراحل پردازش زبان طبیعی و کاربردهایش را توضیح بدهی",
        "تفاوت طبقه‌بندی، تشخیص شیء و قطعه‌بندی در بینایی ماشین را بگویی",
        "اجزای یادگیری تقویتی (عامل، محیط، حالت، عمل، پاداش) را بشناسی",
        "چند چالش اخلاقی هوش مصنوعی را نام ببری"
      ],
      "sections": [
        {
          "type": "p",
          "text": "تا اینجا ابزارها را شناختیم: جست‌وجو، یادگیری ماشین، شبکه‌های عصبی، سیستم‌های خبره و منطق. حالا می‌بینیم این ابزارها در چه کارهایی به کار می‌روند و هوش مصنوعی امروزی چه چهره‌هایی دارد: از فهمیدن زبان ما تا دیدن تصاویر، یاد گرفتن با پاداش و ساختن پیشنهاد."
        },
        {
          "type": "analogy",
          "title": "هوش مصنوعی مثل یک کارآموز باهوش با چند تخصص",
          "text": "یک کارآموز می‌تواند نامه بنویسد (زبان)، عکس‌ها را بشناسد (بینایی)، با آزمون‌وخطا بازی یاد بگیرد (تقویتی) و بگوید چه چیزی ممکن است برای تو جذاب باشد (پیشنهاددهنده). همهٔ این‌ها یک چیز مشترک دارند: یادگیری از داده و تجربه."
        },
        {
          "type": "h",
          "text": "پردازش زبان طبیعی (NLP)"
        },
        {
          "type": "p",
          "text": "**پردازش زبان طبیعی (Natural Language Processing)** شاخه‌ای است که به کامپیوتر یاد می‌دهد زبان انسان را بفهمد و تولید کند. برای این کار، متن خام اول باید تمیز و قطعه‌قطعه شود:"
        },
        {
          "type": "steps",
          "items": [
            "**توکن‌سازی (Tokenization):** جمله به واحدهای کوچک‌تر (کلمه یا زیرکلمه) شکسته می‌شود: «دانشجو کتاب خواند» ← [دانشجو، کتاب، خواند].",
            "**حذف کلمات توقف (Stop Words):** کلمه‌های پربسامد و کم‌معنی مثل «از، به، در» (در زبان‌های دیگر: the, is, and) کنار گذاشته می‌شوند.",
            "**ریشه‌یابی (Stemming) و لماتیزاسیون (Lemmatization):** کلمات به شکل پایه برمی‌گردند؛ Stemming سریع‌تر و خشن‌تر است (خواند → خوان)، Lemmatization دقیق‌تر و بر اساس واژه‌نامه و دستور زبان است (books → book).",
            "**برچسب‌زنی اجزای کلام (POS Tagging):** نقش هر کلمه مشخص می‌شود (اسم، فعل، صفت، …).",
            "**تشخیص موجودیت‌های نام‌دار (NER):** نام افراد، مکان‌ها، سازمان‌ها و تاریخ‌ها در متن پیدا می‌شود («سارا» ← شخص، «تهران» ← مکان).",
            "**تحلیل نحوی (Parsing):** ساختار جمله (فاعل، مفعول، فعل) مشخص می‌شود تا معنی جمله فهمیده شود."
          ]
        },
        {
          "type": "table",
          "head": [
            "کاربرد NLP",
            "نمونه"
          ],
          "rows": [
            [
              "تحلیل احساسات (Sentiment Analysis)",
              "تشخیص مثبت یا منفی بودن نظر مشتری"
            ],
            [
              "ترجمهٔ ماشینی (Machine Translation)",
              "ترجمهٔ خودکار متن از فارسی به انگلیسی"
            ],
            [
              "پرسش و پاسخ (Question Answering)",
              "پاسخ به سؤال کاربر از میان متن‌ها"
            ],
            [
              "چت‌بات و دستیار صوتی",
              "گفت‌وگوی خودکار و تبدیل گفتار به متن"
            ],
            [
              "خلاصه‌سازی متن (Text Summarization)",
              "ساختن خلاصه از یک مقالهٔ طولانی"
            ],
            [
              "بازنمایی واژه (Word Embedding)",
              "تبدیل کلمه به بردار عددی که معنای نزدیک را در جای نزدیک قرار می‌دهد (مثل Word2Vec)"
            ]
          ]
        },
        {
          "type": "note",
          "text": "**کیسهٔ کلمات (Bag of Words)** و **TF-IDF** از روش‌های کلاسیک بازنمایی متن هستند: Bag of Words فقط تعداد (فراوانی) کلمه‌ها را می‌شمارد و ترتیب را نادیده می‌گیرد؛ TF-IDF به کلماتی که در یک سند زیاد ولی در بقیهٔ سندها کم هستند وزن بیشتر می‌دهد. امروزه مدل‌های زبانی بزرگ مبتنی بر **Transformer** (که در درس ۴ دیدیم) جای این روش‌ها را در کارهای پیچیده گرفته‌اند."
        },
        {
          "type": "h",
          "text": "بینایی ماشین (Computer Vision)"
        },
        {
          "type": "table",
          "head": [
            "کار",
            "خروجی",
            "مثال"
          ],
          "rows": [
            [
              "طبقه‌بندی تصویر (Image Classification)",
              "یک برچسب برای کل تصویر",
              "این عکس گربه است یا سگ؟"
            ],
            [
              "تشخیص شیء (Object Detection)",
              "جعبه‌های مرزی و نام چند شیء در تصویر",
              "در این خیابان دو ماشین و یک عابر است"
            ],
            [
              "قطعه‌بندی (Segmentation)",
              "برچسب برای هر پیکسل (مرز دقیق شیء)",
              "جداسازی دقیق اندام‌ها در عکس پزشکی"
            ],
            [
              "تشخیص چهره (Face Recognition)",
              "گفتن اینکه چهره متعلق به چه کسی است",
              "باز کردن گوشی با صورت"
            ],
            [
              "OCR (بازشناسی متن)",
              "تبدیل تصویر متن به متن قابل‌ویرایش",
              "خواندن پلاک خودرو یا قبض"
            ]
          ]
        },
        {
          "type": "p",
          "text": "قلب بیشتر سیستم‌های بینایی ماشین امروزی **شبکه‌های عصبی پیچشی (CNN)** هستند که در درس ۴ دیدیم: لایه‌های کانولوشن الگوهای محلی (لبه، بافت، شکل) را می‌یابند و لایه‌های بعدی این الگوها را به اشیای کامل می‌رسانند."
        },
        {
          "type": "h",
          "text": "یادگیری تقویتی (Reinforcement Learning)"
        },
        {
          "type": "p",
          "text": "در **یادگیری تقویتی**، برخلاف یادگیری نظارت‌شده، خبری از «جواب درست برای هر نمونه» نیست. یک **عامل (Agent)** در یک **محیط (Environment)** قرار می‌گیرد، کاری انجام می‌دهد و در پاسخ یک **پاداش (Reward)** یا تنبیه می‌گیرد؛ هدفش یاد گرفتن سیاستی است که در طولانی‌مدت بیشترین پاداش را جمع کند."
        },
        {
          "type": "table",
          "head": [
            "جزء",
            "معنی",
            "مثال بازی شطرنج"
          ],
          "rows": [
            [
              "عامل (Agent)",
              "تصمیم‌گیرنده",
              "بازیکن کامپیوتری"
            ],
            [
              "محیط (Environment)",
              "دنیایی که عامل در آن عمل می‌کند",
              "صفحهٔ شطرنج و حریف"
            ],
            [
              "حالت (State)",
              "وضعیت فعلی",
              "چیدمان مهره‌ها"
            ],
            [
              "عمل (Action)",
              "کاری که عامل انجام می‌دهد",
              "حرکت دادن یک مهره"
            ],
            [
              "پاداش (Reward)",
              "بازخورد عددی که عامل دنبال بیشینه‌کردن آن است",
              "برد = ۱+، باخت = ۱−"
            ],
            [
              "سیاست (Policy)",
              "قاعده‌ای که در هر حالت عمل را انتخاب می‌کند",
              "استراتژی بازی"
            ]
          ]
        },
        {
          "type": "list",
          "items": [
            "**کاوش در برابر بهره‌برداری (Exploration vs Exploitation):** عامل باید هم گزینه‌های تازه را امتحان کند (کاوش) و هم از خوب‌ترین راه شناخته‌شده استفاده کند (بهره‌برداری).",
            "**یادگیری Q (Q-Learning):** روشی ساده برای یاد دادن «ارزش هر عمل در هر حالت» به عامل؛ پایهٔ بسیاری از سیستم‌های تقویتی.",
            "**نمونه‌های مشهور:** آلفاگو (بازی گو)، ربات‌های پیاده‌رو، خودروهای خودران، رتر و همساز کردن موتورهای جست‌وجو.",
            "**تفاوت با نظارت‌شده:** در تقویتی بازخورد «تأخیری و عددی» است (پاداش)، نه برچسب درست برای هر ورودی؛ و دادهٔ آموزشی از تجربهٔ خود عامل ساخته می‌شود."
          ]
        },
        {
          "type": "analogy",
          "title": "یادگیری تقویتی مثل آموزش دوچرخه به یک بچه",
          "text": "هیچ‌کس به بچه لیست جواب درست نمی‌دهد؛ زمین می‌خورد (تنبیه) و تعادلش را درست می‌کند (پاداش). کم‌کم سیاست حفظ تعادل را یاد می‌گیرد. یعنی همان چرخهٔ عمل ← نتیجه ← بازخورد ← اصلاح."
        },
        {
          "type": "h",
          "text": "سیستم‌های پیشنهاددهنده (Recommender Systems)"
        },
        {
          "type": "list",
          "items": [
            "**پالایش مشارکتی (Collaborative Filtering):** «کاربرانی شبیه تو این کالا را دوست داشتند» — بر اساس رفتار کاربران دیگر. (پربازدیدترین روش در فروشگاه‌ها و فیلم‌ها.)",
            "**پالایش محتوامحور (Content-based Filtering):** «این کالا شبیه چیزهایی است که قبلاً پسندیدی» — بر اساس ویژگی‌های خود کالا.",
            "**ترکیبی (Hybrid):** ترکیب هر دو برای دقت بیشتر و رفع مشکل «شروع سرد» (کاربر یا کالای تازه‌ای که سابقه ندارد)."
          ]
        },
        {
          "type": "h",
          "text": "اخلاق و چالش‌های هوش مصنوعی"
        },
        {
          "type": "list",
          "items": [
            "**سوگیری (Bias):** اگر دادهٔ آموزشی با انصاف نباشد (مثلاً در استخدام یا تشخیص پزشکی)، مدل همان تبعیض را یاد می‌گیرد و بازتولید می‌کند.",
            "**حریم خصوصی (Privacy):** مدل‌ها با داده‌های شخصی آموزش می‌ببینند؛ خطر افشای اطلاعات یا استفاده بدون اجازه وجود دارد.",
            "**شفافیت و توضیح‌پذیری (Explainability):** مدل‌های عمیق «جعبهٔ سیاه» هستند؛ فهمیدن دلیل تصمیم‌شان سخت است.",
            "**توهم‌زایی (Hallucination):** مدل‌های زبانی بزرگ می‌توانند جواب‌های کاملاً غلط ولی ظاهراً باورپذیر بسازند.",
            "**جعل عمیق (Deepfake) و اطلاعات نادرست:** تولید تصویر و ویدیو و صدای تقلبی که می‌تواند برای فریب استفاده شود.",
            "**اتوماسیون شغل‌ها و مسئولیت:** چه کسی وقتی سیستم اشتباه کرد مسئول است؟ انسان یا سازندهٔ مدل؟"
          ]
        },
        {
          "type": "tip",
          "title": "نکتهٔ طلایی برای کنکور",
          "text": "NLP: توکن‌سازی ← حذف کلمات توقف ← ریشه‌یابی/لماتیزاسیون ← POS ← NER ← تحلیل نحوی. کاربردها: ترجمه، تحلیل احساسات، پرسش‌وپاسخ، خلاصه‌سازی. بینایی: طبقه‌بندی (یک برچسب)، تشخیص شیء (جعبه و چند شیء)، قطعه‌بندی (برچسب هر پیکسل)؛ CNN قلعهٔ اصلی. یادگیری تقویتی: عامل + محیط + حالت + عمل + پاداش + سیاست؛ کاوش در برابر بهره‌برداری؛ آلفاگو نمونهٔ مشهور. پالایش مشارکتی = شبیه کاربران؛ محتوامحور = شبیه کالاها."
        },
        {
          "type": "note",
          "text": "سؤال‌های این درس بیشتر مفهومی و دسته‌بندی‌محورند: بدان هر کاربرد در کدام دسته می‌افتد و هر جزء یادگیری تقویتی چه نام دارد؛ این تفکیک‌ها همان چیزی است که در کنکور جابه‌جا پرسیده می‌شود."
        }
      ],
      "terms": [
        {
          "fa": "پردازش زبان طبیعی",
          "en": "Natural Language Processing (NLP)",
          "meaning": "شاخه‌ای از هوش مصنوعی برای فهم و تولید زبان انسان توسط کامپیوتر."
        },
        {
          "fa": "توکن‌سازی",
          "en": "Tokenization",
          "meaning": "شکستن متن به واحدهای کوچک‌تر مثل کلمه یا زیرکلمه."
        },
        {
          "fa": "ریشه‌یابی",
          "en": "Stemming",
          "meaning": "کوتاه کردن کلمه به ریشهٔ آن با روش ساده (گاهی خشن)."
        },
        {
          "fa": "لماتیزاسیون",
          "en": "Lemmatization",
          "meaning": "برگرداندن کلمه به شکل پایهٔ واژه‌نامه‌ای با توجه به دستور زبان."
        },
        {
          "fa": "تشخیص موجودیت نام‌دار",
          "en": "Named Entity Recognition (NER)",
          "meaning": "یافتن نام افراد، مکان‌ها، سازمان‌ها و تاریخ‌ها در متن."
        },
        {
          "fa": "بینایی ماشین",
          "en": "Computer Vision",
          "meaning": "شاخه‌ای که به کامپیوتر یاد می‌دهد تصویر و ویدیو را بفهمد."
        },
        {
          "fa": "یادگیری تقویتی",
          "en": "Reinforcement Learning",
          "meaning": "یادگیری عامل از طریق تعامل با محیط و دریافت پاداش و تنبیه."
        },
        {
          "fa": "عامل",
          "en": "Agent",
          "meaning": "تصمیم‌گیرنده‌ای که در محیط عمل می‌کند و پاداش می‌گیرد."
        },
        {
          "fa": "سیاست",
          "en": "Policy",
          "meaning": "قاعده‌ای که عامل بر اساس آن در هر حالت عمل را انتخاب می‌کند."
        },
        {
          "fa": "پالایش مشارکتی",
          "en": "Collaborative Filtering",
          "meaning": "پیشنهاد دادن بر اساس رفتار کاربران مشابه دیگر."
        },
        {
          "fa": "توهم‌زایی",
          "en": "Hallucination",
          "meaning": "تولید پاسخ نادرست ولی باورپذیر توسط مدل زبانی."
        }
      ],
      "goldenPoints": [
        "NLP: توکن‌سازی، حذف کلمات توقف، Stemming/Lemmatization، POS Tagging، NER، Parsing.",
        "بات‌گرام (Bag of Words) فقط فراوانی کلمه را می‌شمارد؛ TF-IDF کلمهٔ خاصِ سند را وزن بیشتری می‌دهد.",
        "بینایی: طبقه‌بندی = یک برچسب؛ تشخیص شیء = جعبه و چند شیء؛ قطعه‌بندی = برچسب پیکسل‌به‌پیکسل؛ CNN ابزار اصلی.",
        "یادگیری تقویتی = عامل + محیط + حالت + عمل + پاداش + سیاست؛ هدف: بیشینه کردن پاداش بلندمدت.",
        "کاوش (Exploration) در برابر بهره‌برداری (Exploitation)؛ آلفاگو نمونهٔ مشهور؛ Q-Learning روش پایه.",
        "پالایش مشارکتی بر اساس کاربران شبیه؛ محتوامحور بر اساس ویژگی‌های کالا؛ ترکیبی برای رفع شروع سرد.",
        "چالش‌های اخلاقی: سوگیری، حریم خصوصی، توضیح‌پذیری، توهم‌زایی، جعل عمیق و مسئولیت."
      ],
      "flashcards": [
        {
          "front": "مراحل اصلی پردازش زبان طبیعی (NLP) را نام ببر.",
          "back": "توکن‌سازی، حذف کلمات توقف، ریشه‌یابی (Stemming) یا لیماتیزاسیون، برچسب‌زنی اجزای کلام (POS)، تشخیص موجودیت‌های نام‌دار (NER) و تحلیل نحوی (Parsing)."
        },
        {
          "front": "تفاوت Stemming و Lemmatization چیست؟",
          "back": "Stemming با بریدن پسوندها سریع ولی خشن ریشهٔ کلمه را می‌سازد (خواند ← خوان)؛ Lemmatization با واژه‌نامه و دستور زبان شکل پایهٔ درست (لم) را برمی‌گرداند (books ← book) و دقیق‌تر است."
        },
        {
          "front": "تفاوت طبقه‌بندی تصویر، تشخیص شیء و قطعه‌بندی چیست؟",
          "back": "طبقه‌بندی: یک برچسب برای کل تصویر. تشخیص شیء: چند شیء با جعبهٔ مرزی و نام. قطعه‌بندی: برچسب برای هر پیکسل و مرز دقیق شیء."
        },
        {
          "front": "اجزای اصلی یادگیری تقویتی را نام ببر.",
          "back": "عامل (Agent)، محیط (Environment)، حالت (State)، عمل (Action)، پاداش (Reward) و سیاست (Policy)."
        },
        {
          "front": "کاوش (Exploration) و بهره‌برداری (Exploitation) در یادگیری تقویتی یعنی چه؟",
          "back": "کاوش یعنی امتحان کردن گزینه‌های تازه برای یادگیری بیشتر؛ بهره‌برداری یعنی انتخاب بهترین گزینهٔ شناخته‌شده برای گرفتن پاداش. عامل باید بین این دو تعادل برقرار کند."
        },
        {
          "front": "تفاوت پالایش مشارکتی و محتوامحور در سیستم‌های پیشنهاددهنده چیست؟",
          "back": "پالایش مشارکتی بر اساس رفتار کاربران شبیه («کسانی که این را دیدند، آن را هم دیدند»)؛ محتوامحور بر اساس شباهت ویژگی‌های کالا با چیزهایی که کاربر پیش‌تر پسندیده است."
        }
      ],
      "quiz": [
        {
          "q": "کدام گام در پردازش زبان طبیعی، متن را به واحدهای کوچک‌تر (مثل کلمه یا زیرکلمه) می‌شکند؟",
          "options": [
            "توکن‌سازی (Tokenization)",
            "لماتیزاسیون (Lemmatization)",
            "تحلیل احساسات",
            "تشخیص موجودیت نام‌دار (NER)"
          ],
          "answer": 0,
          "explanation": "توکن‌سازی اولین گام NLP است و جمله را به توکن‌های کوچک‌تر می‌شکند. لیماتیزاسیون شکل پایهٔ کلمه را برمی‌گرداند و NER نام‌ها و مکان‌ها را پیدا می‌کند."
        },
        {
          "q": "کدام روش یادگیری ماشین بر پایهٔ تعامل عامل با محیط و دریافت پاداش یا تنبیه است؟",
          "options": [
            "یادگیری نظارت‌شده",
            "یادگیری تقویتی (Reinforcement Learning)",
            "یادگیری بدون نظارت",
            "شبکهٔ عصبی پیچشی (CNN)"
          ],
          "answer": 1,
          "explanation": "در یادگیری تقویتی عامل در محیط عمل می‌کند و بر اساس پاداش/تنبیه سیاست خود را اصلاح می‌کند (مثل آلفاگو). یادگیری نظارت‌شده برچسب دارد، بدون نظارت خوشه‌بندی می‌کند و CNN یک معماری شبکه است نه نوع یادگیری."
        },
        {
          "q": "در یک سیستم تشخیص عابر پیاده در تصویر که دور هر عابر یک جعبه می‌کشد و نام «عابر» را می‌نویسد، از کدام وظیفهٔ بینایی ماشین استفاده شده است؟",
          "options": [
            "طبقه‌بندی تصویر (Image Classification)",
            "قطعه‌بندی (Segmentation)",
            "تشخیص شیء (Object Detection)",
            "OCR"
          ],
          "answer": 2,
          "explanation": "تشخیص شیء هم مکان (جعبهٔ مرزی) و هم نوع چند شیء را در تصویر می‌دهد. طبقه‌بندی فقط یک برچسب برای کل تصویر دارد؛ قطعه‌بندی برای هر پیکسل برچسب می‌دهد؛ OCR برای خواندن متن از تصویر است."
        },
        {
          "q": "فروشگاهی به کاربر می‌گوید: «کاربرانی که این کالا را خریدند، این کالا را هم پسندیدند». این روش پیشنهاددهی چه نام دارد؟",
          "options": [
            "پالایش محتوامحور (Content-based)",
            "خوشه‌بندی K-Means",
            "طبقه‌بندی چندکلاسه",
            "پالایش مشارکتی (Collaborative Filtering)"
          ],
          "answer": 3,
          "explanation": "پالایش مشارکتی بر اساس رفتار کاربران مشابه دیگر پیشنهاد می‌دهد. پالایش محتوامحور بر اساس شبیه بودن ویژگی‌های کالا با چیزهایی است که همان کاربر قبلاً پسندیده است."
        },
        {
          "q": "کدام گزینه نمونه‌ای از چالش‌های «اخلاقی» هوش مصنوعی است، نه چالش فنی؟",
          "options": [
            "سوگیری مدل بر اساس داده‌های ناعادلانه و تبعیض‌آمیز",
            "کندی محاسبات روی پردازندهٔ بدون GPU",
            "نبود اینترنت در محل نصب مدل",
            "کوتاه بودن کابل برق سرور"
          ],
          "answer": 0,
          "explanation": "سوگیری الگوریتمی (Bias) یک مسئلهٔ اخلاقی جدی است: اگر دادهٔ آموزشی ناعادلانه باشد، مدل تبعیض را یاد می‌گیرد و بازتولید می‌کند. سه گزینهٔ دیگر مسائل فنی یا سخت‌افزاری‌اند."
        }
      ],
      "tags": [
        "NLP",
        "یادگیری تقویتی",
        "اخلاق هوش مصنوعی",
        "کاربردهای AI"
      ]
    }
  ]
};
  global.ARSHAD_1277_CONTENT = CONTENT;
  if (typeof module !== 'undefined' && module.exports) { module.exports = CONTENT; }
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));

package {{APP_ID}}.widgets

import {{APP_ID}}.MainActivity
import {{APP_ID}}.R
import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.Context
import android.content.Intent
import android.os.Bundle
import android.view.View
import android.widget.RemoteViews
import java.util.Calendar

/**
 * ویجت صفحهٔ خانهٔ «تقویم سه‌گانه» (triple-calendar)
 * -----------------------------------------------------------------------------
 * • تاریخ‌ها را خود ویجت و بدون نیاز به باز بودن اپ محاسبه می‌کند:
 *   - شمسی: الگوریتم jalaali-js/بورکوفسکی (همان کد core اپ)
 *   - قمری: تقویم حسابی/جدولی (Kuwaiti algorithm) — دقیقاً همان خروجی اپ، با پشتیبانی از
 *     «تنظیم قمری» (hijriOffset در payload، بین ۲− و ۲+)
 *   - میلادی: java.util.Calendar دستگاه
 * • از payload فقط «eventText» (یادداشت رویداد/مناسبت پیش‌رو) و «hijriOffset» خوانده می‌شود؛
 *   نبودشان هم مشکلی نیست (رویداد پنهان می‌شود).
 * • updatePeriodMillis = ۳۰ دقیقه تا تاریخ‌ها بعد از نیمه‌شب هم به‌روز شوند.
 */
abstract class TripleCalendarWidgetBase : AppWidgetProvider() {

    protected abstract val smallLayout: Int
    protected abstract val wideLayout: Int
    protected open val supportsWide: Boolean get() = true

    override fun onUpdate(context: Context, appWidgetManager: AppWidgetManager, appWidgetIds: IntArray) {
        for (widgetId in appWidgetIds) updateWidget(context, appWidgetManager, widgetId)
    }

    override fun onAppWidgetOptionsChanged(context: Context, appWidgetManager: AppWidgetManager, appWidgetId: Int, newOptions: Bundle?) {
        updateWidget(context, appWidgetManager, appWidgetId)
    }

    private fun updateWidget(context: Context, manager: AppWidgetManager, widgetId: Int) {
        val snapshot = WidgetStore.read(context, SLUG)
        val widthDp = manager.getAppWidgetOptions(widgetId).getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 0)
        val wide = supportsWide && widthDp >= WIDE_MIN_DP
        val views = RemoteViews(context.packageName, if (wide) wideLayout else smallLayout)

        val now = Calendar.getInstance()
        val gy = now.get(Calendar.YEAR)
        val gm = now.get(Calendar.MONTH) + 1
        val gd = now.get(Calendar.DAY_OF_MONTH)
        val jdn = Cal.g2d(gy, gm, gd)
        val jalali = Cal.d2j(jdn)
        val offset = snapshot.optInt("hijriOffset", 0).coerceIn(-2, 2)
        val hijri = Cal.jdToHijri(jdn + offset)

        val dow = now.get(Calendar.DAY_OF_WEEK)
        val weekday = WEEKDAYS[if (dow == Calendar.SATURDAY) 0 else dow]

        val jalaliMonth = JALALI_MONTHS[(jalali[1] - 1).coerceIn(0, 11)]
        val gregorianLine = faDigits(gd) + " " + GREGORIAN_MONTHS[(gm - 1).coerceIn(0, 11)] + " " + faDigits(gy)
        val hijriLine = faDigits(hijri[2]) + " " + HIJRI_MONTHS[(hijri[1] - 1).coerceIn(0, 11)] + " " + faDigits(hijri[0])

        views.setTextViewText(R.id.wgt_cal_day, faDigits(jalali[2]))
        views.setTextViewText(R.id.wgt_cal_month_year, jalaliMonth + " " + faDigits(jalali[0]))
        views.setTextViewText(R.id.wgt_cal_weekday, weekday)
        views.setTextViewText(
            R.id.wgt_cal_greg,
            if (wide) context.getString(R.string.widget_cal_greg_label) + " · " + gregorianLine else gregorianLine
        )
        views.setTextViewText(
            R.id.wgt_cal_hijri,
            if (wide) context.getString(R.string.widget_cal_hijri_label) + " · " + hijriLine else hijriLine
        )

        val eventText = snapshot.optString("eventText", "").trim()
        val hasEvent = eventText.isNotEmpty()
        views.setTextViewText(R.id.wgt_cal_event, eventText)
        views.setViewVisibility(R.id.wgt_cal_event, if (hasEvent) View.VISIBLE else View.GONE)

        views.setOnClickPendingIntent(R.id.wgt_cal_root, openIntent(context))
        manager.updateAppWidget(widgetId, views)
    }

    private fun openIntent(context: Context): PendingIntent {
        val intent = Intent(context, MainActivity::class.java).apply {
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP or Intent.FLAG_ACTIVITY_SINGLE_TOP)
            action = Intent.ACTION_MAIN
            addCategory(Intent.CATEGORY_LAUNCHER)
        }
        return PendingIntent.getActivity(
            context,
            0,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
    }

    companion object {
        const val SLUG = "triple-calendar"
        const val APP_ID = "{{APP_ID}}"
        private const val WIDE_MIN_DP = 220

        private val WEEKDAYS = arrayOf("شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه")
        private val JALALI_MONTHS = arrayOf(
            "فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور",
            "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"
        )
        private val GREGORIAN_MONTHS = arrayOf(
            "ژانویه", "فوریه", "مارس", "آوریل", "مه", "ژوئن",
            "ژوئیه", "اوت", "سپتامبر", "اکتبر", "نوامبر", "دسامبر"
        )
        private val HIJRI_MONTHS = arrayOf(
            "محرم", "صفر", "ربیع‌الاول", "ربیع‌الثانی", "جمادی‌الاول", "جمادی‌الثانی",
            "رجب", "شعبان", "رمضان", "شوال", "ذی‌القعده", "ذی‌الحجه"
        )
    }
}

/** ویجت ۲×۲: عدد بزرگ روز شمسی + میلادی و قمری + یادداشت رویداد. */
class TripleCalendarWidgetProvider : TripleCalendarWidgetBase() {
    override val smallLayout: Int get() = R.layout.widget_triple_calendar_small
    override val wideLayout: Int get() = R.layout.widget_triple_calendar_medium
}

/** ویجت افقی ۴×۲. */
class TripleCalendarWidgetWideProvider : TripleCalendarWidgetBase() {
    override val smallLayout: Int get() = R.layout.widget_triple_calendar_medium
    override val wideLayout: Int get() = R.layout.widget_triple_calendar_medium
    override val supportsWide: Boolean get() = false
}

/**
 * ریاضی تقویم — ترجمهٔ خط‌به‌خط توابع app.js اپ triple-calendar (بدون وابستگی خارجی).
 * jdn = شمارهٔ روز ژولینی (Gregorian JDN).
 */
internal object Cal {

    private val BREAKS = intArrayOf(
        -61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635,
        2060, 2097, 2192, 2262, 2324, 2394, 2456, 3178
    )

    /** تقسیم رو به صفر (مثل Math.trunc در جاوااسکریپت). */
    private fun div(a: Int, b: Int): Int = a / b

    private fun mod(a: Int, b: Int): Int = a - div(a, b) * b

    private class JalCal(val leap: Int, val gy: Int, val march: Int)

    private fun jalCal(jy: Int): JalCal {
        val bl = BREAKS.size
        val gy = jy + 621
        var leapJ = -14
        var jp = BREAKS[0]
        var jump = 0
        if (jy < jp || jy >= BREAKS[bl - 1]) throw IllegalArgumentException("Invalid Jalaali year $jy")
        var i = 1
        while (i < bl) {
            val jm = BREAKS[i]
            jump = jm - jp
            if (jy < jm) break
            leapJ = leapJ + div(jump, 33) * 8 + div(mod(jump, 33), 4)
            jp = jm
            i += 1
        }
        var n = jy - jp
        leapJ = leapJ + div(n, 33) * 8 + div(mod(n, 33) + 3, 4)
        if (mod(jump, 33) == 4 && jump - n == 4) leapJ += 1
        val leapG = div(gy, 4) - div((div(gy, 100) + 1) * 3, 4) - 150
        val march = 20 + leapJ - leapG
        if (jump - n < 6) n = n - jump + div(jump + 4, 33) * 33
        var leap = mod(mod(n + 1, 33) - 1, 4)
        if (leap == -1) leap = 4
        return JalCal(leap, gy, march)
    }

    /** میلادی → JDN */
    fun g2d(gy: Int, gm: Int, gd: Int): Int {
        var d = div((gy + div(gm - 8, 6) + 100100) * 1461, 4) + div(153 * mod(gm + 9, 12) + 2, 5) + gd - 34840408
        d = d - div(div(gy + 100100 + div(gm - 8, 6), 100) * 3, 4) + 752
        return d
    }

    /** JDN → میلادی [y, m, d] */
    fun d2g(jdn: Int): IntArray {
        var j = 4 * jdn + 139361631
        j = j + div(div(4 * jdn + 183187720, 146097) * 3, 4) * 4 - 3908
        val i = div(mod(j, 1461), 4) * 5 + 308
        val gd = div(mod(i, 153), 5) + 1
        val gm = mod(div(i, 153), 12) + 1
        val gy = div(j, 1461) - 100100 + div(8 - gm, 6)
        return intArrayOf(gy, gm, gd)
    }

    /** JDN → شمسی [jy, jm, jd] */
    fun d2j(jdn: Int): IntArray {
        val gy = d2g(jdn)[0]
        var jy = gy - 621
        val r = jalCal(jy)
        val jdn1f = g2d(gy, 3, r.march)
        var k = jdn - jdn1f
        if (k >= 0) {
            if (k <= 185) return intArrayOf(jy, 1 + div(k, 31), mod(k, 31) + 1)
            k -= 186
        } else {
            jy -= 1
            k += 179
            if (r.leap == 1) k += 1
        }
        return intArrayOf(jy, 7 + div(k, 30), mod(k, 30) + 1)
    }

    /** JDN → قمری حسابی (Kuwaiti algorithm) [hy, hm, hd] */
    fun jdToHijri(jd: Int): IntArray {
        var l = jd - 1948440 + 10632
        val n = Math.floorDiv(l - 1, 10631)
        l = l - 10631 * n + 354
        val j = Math.floorDiv(10985 - l, 5316) * Math.floorDiv(50 * l, 17719) +
            Math.floorDiv(l, 5670) * Math.floorDiv(43 * l, 15238)
        l = l - Math.floorDiv(30 - j, 15) * Math.floorDiv(17719 * j, 50) -
            Math.floorDiv(j, 16) * Math.floorDiv(15238 * j, 43) + 29
        val m = Math.floorDiv(24 * l, 709)
        val d = l - Math.floorDiv(709 * m, 24)
        val y = 30 * n + j - 30
        return intArrayOf(y, m, d)
    }
}

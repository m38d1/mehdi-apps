package {{APP_ID}}.widgets

import {{APP_ID}}.MainActivity
import {{APP_ID}}.R
import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.widget.RemoteViews

/**
 * ویجت صفحهٔ خانهٔ «معلم آفلاین ارشد IT (کد ۱۲۷۶)» (arshad-it-offline) — ۴×۲
 * -----------------------------------------------------------------------------
 * • نمایش: تعداد کارت‌های سررسید لایتنر + زنجیرهٔ روزها + نوار پیشرفت هفته
 * • داده از SharedPreferences («mehdi_widgets» → «snap:arshad-it-offline») خوانده می‌شود:
 *     { "dueCards": 28, "weekDays": 4, "weekSpan": 7, "weekPercent": 57, "streakDays": 6 }
 * • نبود داده → حالت صفر امن (۰ کارت، ۰٪، ۰ از ۷ روز)؛ هیچ دادهٔ واقعی هاردکد نشده است.
 * • دکمهٔ «شروع ۱۰ دقیقه‌ای» → deep-link «{{APP_ID}}://widget/quick».
 */
class ArshadWidgetProvider : AppWidgetProvider() {

    override fun onUpdate(context: Context, appWidgetManager: AppWidgetManager, appWidgetIds: IntArray) {
        for (widgetId in appWidgetIds) updateWidget(context, appWidgetManager, widgetId)
    }

    override fun onAppWidgetOptionsChanged(context: Context, appWidgetManager: AppWidgetManager, appWidgetId: Int, newOptions: Bundle?) {
        updateWidget(context, appWidgetManager, appWidgetId)
    }

    private fun updateWidget(context: Context, manager: AppWidgetManager, widgetId: Int) {
        val snapshot = WidgetStore.read(context, SLUG)
        val views = RemoteViews(context.packageName, R.layout.widget_arshad_it_offline_medium)

        val dueCards = snapshot.optInt("dueCards", 0).coerceAtLeast(0)
        val weekSpan = snapshot.optInt("weekSpan", 0).let { if (it > 0) it else 7 }
        val weekDays = snapshot.optInt("weekDays", 0).coerceIn(0, weekSpan)
        val weekPercent = snapshot.optInt("weekPercent", -1).let {
            if (it >= 0) it.coerceIn(0, 100) else Math.round(weekDays * 100.0 / weekSpan).toInt()
        }
        val streakDays = snapshot.optInt("streakDays", 0).coerceAtLeast(0)

        views.setTextViewText(R.id.wgt_ars_due_value, faDigits(dueCards))
        views.setTextViewText(R.id.wgt_ars_streak, context.getString(R.string.widget_ars_streak_fmt, faDigits(streakDays)))
        views.setTextViewText(R.id.wgt_ars_week_value, context.getString(R.string.widget_ars_week_value_fmt, faDigits(weekPercent)))
        views.setTextViewText(R.id.wgt_ars_week_sub, context.getString(R.string.widget_ars_week_sub_fmt, faDigits(weekDays), faDigits(weekSpan)))
        views.setProgressBar(R.id.wgt_ars_week_bar, 100, weekPercent, false)

        views.setOnClickPendingIntent(R.id.wgt_ars_root, openIntent(context, null))
        views.setOnClickPendingIntent(R.id.wgt_ars_quick_btn, openIntent(context, ACTION_QUICK))
        manager.updateAppWidget(widgetId, views)
    }

    /**
     * لمس کارت = باز کردن اپ؛ دکمهٔ «شروع ۱۰ دقیقه‌ای» = ACTION_VIEW با آدرس
     * «{{APP_ID}}://widget/quick» تا در وب‌اپ رویداد appUrlOpen فعال شود.
     */
    private fun openIntent(context: Context, widgetAction: String?): PendingIntent {
        val intent = Intent(context, MainActivity::class.java).apply {
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP or Intent.FLAG_ACTIVITY_SINGLE_TOP)
            if (widgetAction == null) {
                action = Intent.ACTION_MAIN
                addCategory(Intent.CATEGORY_LAUNCHER)
            } else {
                action = Intent.ACTION_VIEW
                data = Uri.parse("$APP_ID://widget/$widgetAction")
            }
        }
        val requestCode = if (widgetAction == null) 0 else widgetAction.hashCode()
        return PendingIntent.getActivity(
            context,
            requestCode,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
    }

    companion object {
        const val SLUG = "arshad-it-offline"
        const val APP_ID = "{{APP_ID}}"
        const val ACTION_QUICK = "quick"
    }
}

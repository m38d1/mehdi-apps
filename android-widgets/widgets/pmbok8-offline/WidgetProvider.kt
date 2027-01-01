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
 * ویجت صفحهٔ خانهٔ «راهنمای PMBOK ویرایش هشتم» (pmbok8-offline) — ۴×۲
 * -----------------------------------------------------------------------------
 * • نمایش: درصد تسلط کلی + فرآیندهای خوانده‌شده از ۴۰ + زنجیرهٔ روزهای مطالعه
 * • داده از SharedPreferences («mehdi_widgets» → «snap:pmbok8-offline») خوانده می‌شود:
 *     { "percent": 32, "learned": 13, "total": 40, "streak": 5 }
 * • نبود داده → حالت صفر امن (۰٪، ۰ از ۴۰، ۰ روز)؛ هیچ دادهٔ واقعی هاردکد نشده است.
 * • دکمهٔ «ادامه مطالعه» → deep-link «{{APP_ID}}://widget/continue».
 */
class PmbokWidgetProvider : AppWidgetProvider() {

    override fun onUpdate(context: Context, appWidgetManager: AppWidgetManager, appWidgetIds: IntArray) {
        for (widgetId in appWidgetIds) updateWidget(context, appWidgetManager, widgetId)
    }

    override fun onAppWidgetOptionsChanged(context: Context, appWidgetManager: AppWidgetManager, appWidgetId: Int, newOptions: Bundle?) {
        updateWidget(context, appWidgetManager, appWidgetId)
    }

    private fun updateWidget(context: Context, manager: AppWidgetManager, widgetId: Int) {
        val snapshot = WidgetStore.read(context, SLUG)
        val views = RemoteViews(context.packageName, R.layout.widget_pmbok8_offline_medium)

        val percent = snapshot.optInt("percent", 0).coerceIn(0, 100)
        val total = snapshot.optInt("total", 0).let { if (it > 0) it else 40 }
        val learned = snapshot.optInt("learned", 0).coerceIn(0, total)
        val streak = snapshot.optInt("streak", 0).coerceAtLeast(0)

        views.setTextViewText(R.id.wgt_pmb_percent, context.getString(R.string.widget_pmb_percent_fmt, faDigits(percent)))
        views.setTextViewText(R.id.wgt_pmb_proc_value, context.getString(R.string.widget_pmb_proc_fmt, faDigits(learned), faDigits(total)))
        views.setTextViewText(R.id.wgt_pmb_streak_value, context.getString(R.string.widget_pmb_streak_fmt, faDigits(streak)))
        views.setProgressBar(R.id.wgt_pmb_progress_bar, 100, percent, false)

        views.setOnClickPendingIntent(R.id.wgt_pmb_root, openIntent(context, null))
        views.setOnClickPendingIntent(R.id.wgt_pmb_continue_btn, openIntent(context, ACTION_CONTINUE))
        manager.updateAppWidget(widgetId, views)
    }

    /**
     * لمس کارت = باز کردن اپ؛ دکمهٔ «ادامه مطالعه» = ACTION_VIEW با آدرس
     * «{{APP_ID}}://widget/continue» تا در وب‌اپ رویداد appUrlOpen فعال شود.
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
        const val SLUG = "pmbok8-offline"
        const val APP_ID = "{{APP_ID}}"
        const val ACTION_CONTINUE = "continue"
    }
}

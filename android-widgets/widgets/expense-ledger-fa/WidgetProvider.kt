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
import android.view.View
import android.widget.RemoteViews
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

/**
 * ویجت صفحهٔ خانهٔ «دخل‌وخرج ماهانه» (expense-ledger-fa)
 * -----------------------------------------------------------------------------
 * • دو اندازه: کوچک ۲×۲ (ExpenseLedgerWidgetProvider) و افقی ۴×۲ (ExpenseLedgerWidgetWideProvider)
 * • داده از SharedPreferences («mehdi_widgets» → «snap:expense-ledger-fa») خوانده می‌شود؛
 *   این snapshot را پل جاوااسکریپت (widget-bridge.js + MehdiWidgetsPlugin) می‌نویسد.
 * • هر مقدار ناموجود/خراب → پیش‌فرض امن («—» و نوار صفر)؛ هیچ داده‌ای هاردکد نشده است.
 * • لمس کارت = باز کردن اپ؛ دکمهٔ «+ ثبت هزینه» = deep-link «{{APP_ID}}://widget/add».
 */
abstract class ExpenseLedgerWidgetBase : AppWidgetProvider() {

    /** لایهٔ کوچک ۲×۲ */
    protected abstract val smallLayout: Int

    /** لایهٔ افقی ۴×۲ */
    protected abstract val wideLayout: Int

    /** آیا اگر ویجت پهن‌تر از یک خانه شد، لایهٔ افقی نشان داده شود؟ */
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

        val hasBudget = snapshot.optBoolean("hasBudget", false)
        val overBudget = snapshot.optBoolean("overBudget", false)
        val sameDay = snapshot.optString("todayDate", "") == todayIso()
        val todayText = if (sameDay) snapshot.optString("todayAmount", "") else ""
        val remainingText = if (hasBudget) snapshot.optString("remainingAmount", "") else ""
        val percent = snapshot.optInt("budgetPercent", 0).coerceIn(0, 100)
        val empty = context.getString(R.string.widget_empty)

        views.setTextViewText(R.id.wgt_exp_today_amount, todayText.ifBlank { empty })
        views.setTextViewText(R.id.wgt_exp_month, snapshot.optString("monthLabel", ""))

        val labelRes = when {
            !hasBudget -> R.string.widget_exp_no_budget
            overBudget -> R.string.widget_exp_over_budget
            else -> R.string.widget_exp_remaining
        }
        views.setTextViewText(R.id.wgt_exp_remaining_label, context.getString(labelRes))
        views.setTextViewText(R.id.wgt_exp_remaining_amount, remainingText.ifBlank { empty })
        views.setTextColor(
            R.id.wgt_exp_remaining_amount,
            context.getColor(if (overBudget) R.color.widget_danger else R.color.widget_accent_text)
        )

        if (wide) {
            val caption = if (hasBudget) {
                context.getString(R.string.widget_exp_used_fmt, faDigits(percent))
            } else {
                context.getString(R.string.widget_exp_no_budget_long)
            }
            views.setTextViewText(R.id.wgt_exp_used_caption, caption)
        }

        views.setViewVisibility(R.id.wgt_exp_budget_bar, if (hasBudget) View.VISIBLE else View.INVISIBLE)
        views.setProgressBar(R.id.wgt_exp_budget_bar, 100, percent, false)

        views.setOnClickPendingIntent(R.id.wgt_exp_root, openIntent(context, null))
        views.setOnClickPendingIntent(R.id.wgt_exp_add_btn, openIntent(context, ACTION_ADD))
        manager.updateAppWidget(widgetId, views)
    }

    /**
     * قصد باز کردن اپ. وقتی widgetAction داده شود، آدرس «{{APP_ID}}://widget/<action>»
     * با ACTION_VIEW فرستاده می‌شود تا در وب‌اپ رویداد appUrlOpen (پل ویجت) فعال شود.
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
        const val SLUG = "expense-ledger-fa"
        const val APP_ID = "{{APP_ID}}"
        const val ACTION_ADD = "add"
        private const val WIDE_MIN_DP = 220

        private fun todayIso(): String = SimpleDateFormat("yyyy-MM-dd", Locale.US).format(Date())
    }
}

/** ویجت ۲×۲ (و هر اندازهٔ باریکی که کاربر انتخاب کند). */
class ExpenseLedgerWidgetProvider : ExpenseLedgerWidgetBase() {
    override val smallLayout: Int get() = R.layout.widget_expense_ledger_fa_small
    override val wideLayout: Int get() = R.layout.widget_expense_ledger_fa_medium
}

/** ویجت افقی ۴×۲. */
class ExpenseLedgerWidgetWideProvider : ExpenseLedgerWidgetBase() {
    override val smallLayout: Int get() = R.layout.widget_expense_ledger_fa_medium
    override val wideLayout: Int get() = R.layout.widget_expense_ledger_fa_medium
    override val supportsWide: Boolean get() = false
}

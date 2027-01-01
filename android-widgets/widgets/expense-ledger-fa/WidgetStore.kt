package {{APP_ID}}.widgets

import android.content.Context
import org.json.JSONObject

/**
 * خواندن آخرین snapshot که پل جاوااسکریپت (widget-bridge.js → MehdiWidgetsPlugin) ذخیره کرده است.
 * -----------------------------------------------------------------------------
 * مکان ذخیره: SharedPreferences با نام «mehdi_widgets» و کلید «snap:<slug>».
 * هر خطا، مقدار نبودن یا JSON خراب → شیء خالی؛ ویجت‌ها با مقدارهای پیش‌فرض امن نمایش داده می‌شوند.
 */
internal object WidgetStore {
    const val PREFS_NAME = "mehdi_widgets"
    private const val KEY_PREFIX = "snap:"

    fun read(context: Context, slug: String): JSONObject {
        val raw: String? = try {
            context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE).getString(KEY_PREFIX + slug, null)
        } catch (e: Exception) {
            null
        }
        if (raw.isNullOrBlank()) return JSONObject()
        return try {
            JSONObject(raw)
        } catch (e: Exception) {
            JSONObject()
        }
    }
}

/** تبدیل ارقام لاتین به ارقام فارسی برای نمایش عددهای جمع‌شده در ویجت. */
internal fun faDigits(value: Int): String {
    val s = value.toString()
    val out = StringBuilder(s.length)
    for (ch in s) {
        if (ch in '0'..'9') out.append('۰' + (ch - '0')) else out.append(ch)
    }
    return out.toString()
}

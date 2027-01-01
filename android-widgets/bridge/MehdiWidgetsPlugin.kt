package {{APP_ID}}

import android.appwidget.AppWidgetManager
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin

/**
 * پلاگین کوچک Capacitor به نام «MehdiWidgets» — پل بین وب‌اپ و ویجت‌های صفحهٔ خانه
 * -----------------------------------------------------------------------------
 * متدها (از JS با MehdiWidgetBridge.push صدا زده می‌شوند):
 *   push({ slug, payload })  →  نوشتن snapshot در SharedPreferences «mehdi_widgets»
 *                               با کلید «snap:<slug>» + بیدار کردن receiver همان اپ
 *   clear({ slug })          →  حذف snapshot (ویجت به حالت پیش‌فرض امن برمی‌گردد)
 *   get({ slug })            →  خواندن snapshot ذخیره‌شده (دیباگ)
 *
 * پیدا کردن receiver: هر receiver در AndroidManifest.xml متادیتای
 *   <meta-data android:name="ir.mehdiaskari.widget.slug" android:value="<slug>" />
 * دارد؛ پس این پلاگین بدون هیچ کد اختصاصیِ هر اپ کار می‌کند.
 *
 * ثبت پلاگین: در MainActivity.java (فایل کنار همین) پیش از super.onCreate:
 *   registerPlugin(MehdiWidgetsPlugin.class);
 *
 * نکتهٔ امنیتی: هیچ کلید، رمز یا آدرس شبکه‌ای در این پلاگین نیست؛ فقط SharedPreferences
 * خصوصی خود اپ و broadcast صریح به receiver همان اپ.
 */
@CapacitorPlugin(name = "MehdiWidgets")
class MehdiWidgetsPlugin : Plugin() {

    @PluginMethod
    fun push(call: PluginCall) {
        val slug = call.getString("slug")
        val payload = call.getObject("payload")
        if (slug.isNullOrBlank() || payload == null) {
            call.reject("slug و payload لازم‌اند")
            return
        }
        val prefs = context.applicationContext.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val saved = prefs.edit().putString(KEY_PREFIX + slug, payload.toString()).commit()
        val refreshed = refreshWidgets(context.applicationContext, slug)
        val result = JSObject()
        result.put("ok", saved)
        result.put("refreshed", refreshed)
        result.put("key", KEY_PREFIX + slug)
        call.resolve(result)
    }

    @PluginMethod
    fun clear(call: PluginCall) {
        val slug = call.getString("slug")
        if (slug.isNullOrBlank()) {
            call.reject("slug لازم است")
            return
        }
        val prefs = context.applicationContext.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        prefs.edit().remove(KEY_PREFIX + slug).commit()
        val refreshed = refreshWidgets(context.applicationContext, slug)
        val result = JSObject()
        result.put("ok", true)
        result.put("refreshed", refreshed)
        call.resolve(result)
    }

    @PluginMethod
    fun get(call: PluginCall) {
        val slug = call.getString("slug")
        if (slug.isNullOrBlank()) {
            call.reject("slug لازم است")
            return
        }
        val prefs = context.applicationContext.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val raw = prefs.getString(KEY_PREFIX + slug, null)
        val result = JSObject()
        result.put("ok", true)
        result.put("payload", raw)
        call.resolve(result)
    }

    /**
     * برای هر receiver همین اپ که متادیتای slug آن برابر مقدار داده‌شده است،
     * broadcast صریح ACTION_APPWIDGET_UPDATE می‌فرستد تا ویجت‌ها snapshot تازه را بخوانند.
     * خروجی: تعداد نمونه‌های ویجتِ به‌روزشده روی صفحهٔ خانه.
     */
    private fun refreshWidgets(appContext: Context, slug: String): Int {
        var refreshed = 0
        try {
            val manager = AppWidgetManager.getInstance(appContext)
            val pkgInfo = appContext.packageManager.getPackageInfo(
                appContext.packageName,
                PackageManager.GET_RECEIVERS or PackageManager.GET_META_DATA
            )
            val receivers = pkgInfo.receivers ?: return 0
            for (info in receivers) {
                val meta = info.metaData ?: continue
                if (meta.getString(META_SLUG) != slug) continue
                val component = ComponentName(appContext.packageName, info.name)
                val ids = manager.getAppWidgetIds(component)
                if (ids == null || ids.isEmpty()) continue
                val intent = Intent(AppWidgetManager.ACTION_APPWIDGET_UPDATE)
                intent.component = component
                intent.putExtra(AppWidgetManager.EXTRA_APPWIDGET_IDS, ids)
                appContext.sendBroadcast(intent)
                refreshed += ids.size
            }
        } catch (e: Exception) {
            // packageManager/ویجت در دسترس نبود → push همچنان موفق است؛ ویجت در نوبت بعدی به‌روز می‌شود.
        }
        return refreshed
    }

    companion object {
        const val PREFS_NAME = "mehdi_widgets"
        const val KEY_PREFIX = "snap:"
        const val META_SLUG = "ir.mehdiaskari.widget.slug"
    }
}

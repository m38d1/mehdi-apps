package {{APP_ID}};

import android.os.Bundle;

import com.getcapacitor.BridgeActivity;

/**
 * MainActivity جایگزین فایل تولیدشدهٔ «cap add android» — تنها یک خط با فایل پیش‌فرض
 * تفاوت دارد: ثبت پلاگین MehdiWidgets پیش از super.onCreate.
 * (فایل overlay این نسخه را روی MainActivity تولیدشده کپی می‌کند؛ cap sync آن را برنمی‌گرداند.)
 */
public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(MehdiWidgetsPlugin.class);
        super.onCreate(savedInstanceState);
    }
}

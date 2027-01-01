#!/usr/bin/env bash
# ==========================================================================
# make-keystore.sh — ساخت امن keystore برای امضای APK (بدون رمز هاردکدشده)
# --------------------------------------------------------------------------
# استفاده:
#   bash scripts/make-keystore.sh [--out mehdi-release.jks] [--alias mehdi-release]
# رمزها را خودتان در ترمینال (بدون نمایش) وارد می‌کنید و جایی ذخیره نمی‌شود.
# خروجی: فایل .jks + فایل .b64 برای GitHub Secret به نام ANDROID_KEYSTORE_BASE64
#
# ⚠️ هرگز فایل .jks / .b64 را در گیت پوش نکنید و از آن پشتیبان امن بگیرید؛
#    اگر گم شود، دیگر نمی‌توانید همین اپ را در بازار/مایکت آپدیت کنید.
# ==========================================================================
set -euo pipefail

OUT="mehdi-release.jks"
ALIAS="mehdi-release"
while [[ $# -gt 0 ]]; do
  case "$1" in
    --out) OUT="$2"; shift 2 ;;
    --alias) ALIAS="$2"; shift 2 ;;
    -h|--help) echo "استفاده: bash scripts/make-keystore.sh [--out file.jks] [--alias alias]"; exit 0 ;;
    *) echo "گزینهٔ ناشناس: $1" >&2; exit 1 ;;
  esac
done

if ! command -v keytool >/dev/null 2>&1; then
  echo "❌ keytool پیدا نشد. JDK 21 نصب کنید (مثلاً: sudo apt install temurin-21-jdk یا از adoptium.net)." >&2
  exit 1
fi
if [[ -e "$OUT" ]]; then
  echo "❌ فایل $OUT از قبل وجود دارد. برای جلوگیری از بازنویسی، نام دیگری با --out بدهید." >&2
  exit 1
fi

read -r -s -p "رمز keystore (حداقل ۶ نویسه): " STORE_PASS; echo
read -r -s -p "تکرار رمز keystore: " STORE_PASS2; echo
[[ "$STORE_PASS" == "$STORE_PASS2" ]] || { echo "❌ رمزها یکسان نیستند." >&2; exit 1; }
[[ ${#STORE_PASS} -ge 6 ]] || { echo "❌ رمز کوتاه‌تر از ۶ نویسه است." >&2; exit 1; }

read -r -p "نام و نام خانوادگی (CN) [Mehdi Askari]: " CN; CN="${CN:-Mehdi Askari}"
read -r -p "نام سازمان (O) [mehdiaskari.ir]: " ORG; ORG="${ORG:-mehdiaskari.ir}"
read -r -p "کشور (C دوحرفی) [IR]: " COUNTRY; COUNTRY="${COUNTRY:-IR}"

# رمز کی را همان رمز keystore می‌گذاریم تا مدیریتش ساده‌تر باشد (برای PKCS12 هم لازم است)
keytool -genkeypair -v \
  -keystore "$OUT" -storetype PKCS12 \
  -alias "$ALIAS" -keyalg RSA -keysize 4096 -validity 10000 \
  -storepass "$STORE_PASS" -keypass "$STORE_PASS" \
  -dname "CN=${CN}, O=${ORG}, C=${COUNTRY}"

chmod 600 "$OUT" 2>/dev/null || true

# تبدیل به base64 یک‌خطی برای GitHub Secret
if base64 --help >/dev/null 2>&1 && base64 -w0 </dev/null >/dev/null 2>&1; then
  base64 -w0 "$OUT" > "${OUT}.b64"
else
  base64 "$OUT" | tr -d '\n' > "${OUT}.b64"
fi
chmod 600 "${OUT}.b64" 2>/dev/null || true

cat <<EOF

✅ keystore ساخته شد: $OUT  (alias: $ALIAS)
   فایل base64: ${OUT}.b64

گام بعدی — تنظیم GitHub Secrets (در صفحهٔ Settings → Secrets and variables → Actions → New repository secret):
   1) ANDROID_KEYSTORE_BASE64  ← محتوای فایل ${OUT}.b64 (یک خط طولانی)
   2) ANDROID_KEYSTORE_PASSWORD ← همان رمزی که وارد کردید
   3) ANDROID_KEY_ALIAS         ← $ALIAS
   4) ANDROID_KEY_PASSWORD      ← همان رمزی که وارد کردید (رمز key)

یا با GitHub CLI:
   gh secret set ANDROID_KEYSTORE_BASE64 --repo <owner>/<repo> < "${OUT}.b64"
   gh secret set ANDROID_KEYSTORE_PASSWORD --repo <owner>/<repo>
   gh secret set ANDROID_KEY_ALIAS --repo <owner>/<repo> --body "$ALIAS"
   gh secret set ANDROID_KEY_PASSWORD --repo <owner>/<repo>

⚠️  از $OUT و رمزها پشتیبان امن بگیرید و هرگز آن‌ها را در ریپو پوش نکنید.
EOF

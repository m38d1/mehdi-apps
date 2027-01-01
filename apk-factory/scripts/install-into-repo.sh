#!/usr/bin/env bash
# ==========================================================================
# install-into-repo.sh — نصب کارخانه داخل ریپوی mehdi-apps
# --------------------------------------------------------------------------
# استفاده:
#   bash scripts/install-into-repo.sh /path/to/mehdi-apps
#
# کارها:
#   1) کپی این پوشه به <repo>/apk-factory/  (اگر از قبل همان‌جا است، رد می‌شود)
#   2) کپی workflow به <repo>/.github/workflows/build-standalone-apk.yml
#      (چون GitHub فقط workflowهای ریشهٔ ریپو را اجرا می‌کند)
# ==========================================================================
set -euo pipefail

TARGET="${1:-}"
if [[ -z "$TARGET" ]]; then
  echo "استفاده: bash scripts/install-into-repo.sh /path/to/mehdi-apps" >&2
  exit 1
fi
if [[ ! -d "$TARGET" ]]; then
  echo "❌ پوشهٔ هدف پیدا نشد: $TARGET" >&2
  exit 1
fi
SRC="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TARGET="$(cd "$TARGET" && pwd)"
DEST="$TARGET/apk-factory"

if [[ "$SRC" == "$DEST" ]]; then
  echo "ℹ️  کارخانه از قبل داخل $DEST است؛ فقط workflow کپی می‌شود."
else
  echo "📦 کپی کارخانه → $DEST"
  mkdir -p "$DEST"
  if command -v rsync >/dev/null 2>&1; then
    rsync -a --delete --exclude build --exclude node_modules --exclude .git --exclude dist "$SRC"/ "$DEST"/
  else
    (cd "$SRC" && tar --exclude='./build' --exclude='./node_modules' --exclude='./.git' --exclude='./dist' -cf - .) | (cd "$DEST" && tar -xf -)
  fi
fi

mkdir -p "$TARGET/.github/workflows"
cp -f "$SRC/.github/workflows/build-standalone-apk.yml" "$TARGET/.github/workflows/build-standalone-apk.yml"

echo "✅ نصب شد:"
echo "   - $DEST"
echo "   - $TARGET/.github/workflows/build-standalone-apk.yml"
if [[ ! -d "$TARGET/apps" ]]; then
  echo "⚠️  پوشهٔ $TARGET/apps پیدا نشد؛ prepare-app به apps/<slug>/index.html نیاز دارد."
fi
cat <<EOF

گام بعدی:
   1) اپ‌ها را در apps/<slug>/ داشته باشید (همان ساختار ریپوی mehdi-apps)
   2) تغییرات را commit و push کنید
   3) در GitHub → Actions → «Build standalone APK» → Run workflow
      slug را انتخاب کنید (یک اپ یا batch-top6) و build_type را debug یا release بگذارید.
EOF

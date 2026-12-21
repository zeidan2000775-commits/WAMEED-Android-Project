# دليل بناء ملفات APK و AAB لتطبيق وَمِيض | WAMEED

بما أن بيئة التحويل الحالية لا تحتوي على `Android SDK`، تم تجهيز المشروع بالكامل ليُنتج لك **Debug APK** و**Release APK** و**Android App Bundle (AAB)** بطريقتين مضمونتين ومجانيتين (0 ريال):

---

## الطريقة 1 (الأسرع — بدون تثبيت Android Studio): عبر GitHub Actions مجانًا
1. أنشئ مستودعًا خاصًا (Private Repo) على GitHub وارفع ملفات مجلد `WAMEED_Android_Project`.
2. من إعدادات المستودع في GitHub: **Settings → Secrets and variables → Actions → New repository secret**:
   - الاسم: `WAMEED_OAUTH_CLIENT_ID`
   - القيمة: معرّف Android OAuth Client ID من Google Cloud Console (اختياري للبناء، ومطلوب فقط لتسجيل الدخول بـ Google).
3. افتح تبويب **Actions** → اختر **WAMEED Android CI (APK & AAB)** → اضغط **Run workflow**.
4. خلال ~3 دقائق ستظهر حزمة **wameed-android-builds** جاهزة للتنزيل وتحتوي على:
   - `app-debug.apk` (للتثبيت المباشر والتجربة على جوالك فورًا)
   - `app-release-unsigned.apk` (أو موقّع عند إضافة Keystore)
   - `app-release.aab` (للنشر على Google Play)

---

## الطريقة 2: عبر Android Studio على جهازك
1. افتح مجلد `WAMEED_Android_Project` داخل **Android Studio** (سيتعرف على Gradle 8.10.2 وJDK 17 وAndroid SDK 35 تلقائيًا).
2. انسخ `local.properties.example` إلى `local.properties` وأضف `WAMEED_OAUTH_CLIENT_ID`.
3. لتوليد مفتاح التوقيع الخاص بك (للنشر فقط):
   ```bash
   ./scripts/generate-release-keystore.sh
   ```
4. من قائمة **Build** في Android Studio:
   - **Build APK(s)** → يولّد `Debug APK` في `app/build/outputs/apk/debug/`.
   - **Generate Signed App Bundle / APK** → يولّد `Release APK` و`AAB` الموقّعين.

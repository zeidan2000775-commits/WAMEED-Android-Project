# وَمِيض | WAMEED — Android Production Project

تطبيق Android متكامل لمشروع **وَمِيض | WAMEED** مبني بمعمارية هجينة أصلية (**Kotlin + AndroidX WebViewAssetLoader + Jetpack MVVM + Room + DataStore + Android Keystore + AppAuth OAuth 2.0 PKCE**) مع الحفاظ الكامل على الهوية البصرية الأصلية، لوحة الألوان، الخطوط، العدسات الزجاجية السائلة، وجميع الميزات دون استبدالها.

---

## 1. المعمارية والتقنيات (Architecture)

- **الواجهة المحفوظة:** ملفات `app/src/main/assets/www/` تُقدّم عبر `WebViewAssetLoader` على النطاق الآمن `https://appassets.androidplatform.net/` (ما يمنع أخطاء YouTube Error 153/150 الناتجة عن `file://`).
- **التخزين المحلي الآمن:**
  - **Room (SQLite):** سجل المشاهدة المحلي، سجل YouTube Takeout المستورد، ملاحظات الطابع الزمني، الاشتراكات المحلية، قوائم الانتظار، وقوائم التشغيل.
  - **Jetpack DataStore:** تفضيلات التطبيق ولقطة الحالة.
  - **Android Keystore (`EncryptedSharedPreferences`):** تخزين مشفر (AES256-GCM) لرموز OAuth (`access_token`, `refresh_token`) ومفتاح YouTube Data API v3.
- **Google OAuth 2.0 الحقيقي:** عبر **AppAuth-Android + Chrome Custom Tabs (Authorization Code + PKCE)** بالصلاحية الدنيا `https://www.googleapis.com/auth/youtube.readonly` (دون أي مفاتيح سرية داخل التطبيق أو GitHub).
- **تكاملات Android الأصلية:**
  - دعم **Picture-in-Picture (PiP)** التلقائي واليدوي.
  - ملء الشاشة مع قفل الاتجاه الأفقي وإخفاء أشرطة النظام (`WindowInsetsControllerCompat`).
  - تفعيل أعلى معدل تحديث مدعوم للشاشة (**60Hz / 90Hz / 120Hz**).
  - ربط زر الرجوع (Back) بهرمية النوافذ والمشغل المصغر (Mini Player).
  - إدارة **AudioFocus** ورصد حالة الشبكة الفورية (`ConnectivityManager.NetworkCallback`).
  - نسخ احتياطي واستعادة آمنة (بدون مفاتيح/توكنات) واستيراد Takeout عبر **Android SAF**.

---

## 2. توضيح شفاف حول سجل المشاهدة (YouTube Data API v3)

لا توفر واجهة **YouTube Data API v3** أي نقطة نهاية عامة لقراءة سجل المشاهدة الأصلي للحساب (`Watch History`). لذلك يلتزم تطبيق وَمِيض بما يلي:
1. تسجيل المشاهدات التي تتم داخل وَمِيض في قاعدة بيانات Room بوسم `WAMEED_LOCAL` (**سجل وَمِيض المحلي**).
2. دعم استيراد سجل YouTube الأصلي عبر ملف `watch-history.json` من **Google Takeout** بوسم `YOUTUBE_TAKEOUT` (**مستورد من YouTube Takeout**).
3. التمييز البصري والنصي الواضح بين المصدرين دون عرض أي بيانات وهمية.

---

## 3. الإعداد والبناء (Setup & Build)

### المتطلبات
- **Android Studio Ladybug / Meerkat** أو أحدث
- **JDK 17**
- **Android SDK 35** (Android 15)

### إعداد Google OAuth 2.0 (بدون وضع أسرار في Git)
1. من **Google Cloud Console** أنشئ **OAuth 2.0 Client ID** من نوع **Android** لاسم الحزمة `com.wameed.app` (و`com.wameed.app.debug` للنسخة التجريبية) مع بصمة `SHA-1`.
2. انسخ ملف القالب:
   ```bash
   cp local.properties.example local.properties
   ```
3. أضف قيمة `WAMEED_OAUTH_CLIENT_ID` في `local.properties` (الملف مُستبعد في `.gitignore` ولن يُرفع إلى GitHub).

### أوامر البناء (APK & AAB)
```bash
# تشغيل الاختبارات الوحدوية
./gradlew testDebugUnitTest

# بناء Debug APK للتجربة والتثبيت
./gradlew assembleDebug

# بناء Release APK
./gradlew assembleRelease

# بناء Android App Bundle (AAB) للنشر على Google Play
./gradlew bundleRelease
```

أو ارفع المستودع إلى GitHub وسيقوم ملف `.github/workflows/android-build.yml` ببناء `Debug APK` و`Release APK` و`AAB` تلقائيًا في تبويب **Actions**.

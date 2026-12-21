# WAMEED (وَمِيض) — Phase 1: Project Audit, Feature Inventory & Android Migration Plan

**المشروع:** وَمِيض | WAMEED  
**الملف الأصلي المرجعي:** `وَمِيض _ WAMEED (10).html` (النسخة الاحتياطية المحفوظة: `backup_original/wameed_original_v10.html`)  
**الحجم:** `770,785` بايت | `13,500` سطر | `301` دالة JavaScript | `1` كتلة `<style>` (2,715 سطرًا) | `9` كتل `<script>`  
**تاريخ التدقيق:** 2026-12-21  

---

## 1. ملخص الهوية البصرية المحفوظة (Identity Preservation Contract)

لا يجوز تغيير أي من العناصر التالية أثناء التحويل إلى Android:

- **لوحة الألوان الأساسية (3 Primary):**
  - Royal Midnight Navy: `#162238` (الخلفية الداكنة `#152236` / `#090C12`)
  - Brushed Antique Gold: `#B8965A` (والإبراز الذهبي `#C9A96E` / `#E4C88B`)
  - Deep Slate Indigo: `#2B3B55`
- **الألوان الثانوية (5 Secondary):** `#7D6342` (Muted Bronze)، `#3F4E4A` (Smoked Sage)، `#46384B` (Velvet Plum-Slate)، `#C8BFA8` (Warm Sandstone)، `#5D697A` (Cool Pewter)، والخلفية الفاتحة `#F7F5F0`.
- **الخطوط:** `IBM Plex Sans Arabic` (عربي RTL) + `Plus Jakarta Sans` (إنجليزي/أرقام) — يجب تضمينها محليًا في `assets/fonts/` بدل الاعتماد على Google Fonts CDN.
- **ترتيب شريط التنقل السفلي (`#waterDock`):**
  1. `الرئيسية` (`home`)
  2. `الاشتراكات` (`subscriptions`)
  3. `المكتبة` (`library`)
  4. `بحث` (`search`)
- **فيزياء الزجاج السائل (`Liquid Glass / Droplet Lens`):** العدسات المنزلقة في شريط التنقل السفلي، كبسولات التصنيفات العلوية، تبويبات الإعدادات، وصناديق الـ 2×2.

---

## 2. جرد الميزات الكامل (Complete Feature Inventory — 0 ميزات مفقودة)

| القسم | الميزات الموثقة في الكود الأصلي |
|---|---|
| **الواجهات الرئيسية (Views)** | `view-home` (الرئيسية + شريط الاختصارات السريعة + رف Shorts + متابعة المشاهدة Continue Watching + تصنيفات عليا)، `view-watch` (المشاهدة + الشبكة الجانبية)، `view-subscriptions` (الاشتراكات + شريط الشعارات الكامل)، `view-library` (المكتبة + إحصائيات المشاهدة + التبويبات)، `view-search` (البحث + الفلاتر + البحث السريع)، `view-channel` (صفحة القناة)، `view-shorts` (مشغل Shorts). |
| **مشغل الفيديو (Player)** | تشغيل YouTube IFrame API، إيقاف/استئناف، شريط التقدم (Scrubbing)، التحكم بالسرعة، الجودة والترجمة (حسب دعم المصدر)، وضع الصوت (`audioModeOverlay`)، ملء الشاشة (`hudFullscreenBtn`)، قفل الشاشة (`lockOverlay` / `playerLockOverlay`)، إيماءات اللمس (تقديم/ترجيع بالضغط المزدوج، سطوع/صوت)، Stats for Nerds (`statsForNerdsOverlay`)، تكرار المقطع A-B Loop، تكرار الفيديو Loop، التشغيل التلقائي للتالي، مؤقت النوم (`sleepTimerSheet`)، قوائم الانتظار (`queueIds`)، Mini Player قابل للسحب (`miniPlayerDock`). |
| **الملاحظات واللحظات (Moments & Notes)** | إضافة ملاحظات مرتبطة بالطابع الزمني (`videoNotesList` + `wameed_ts_bookmarks_v1`)، مركز اللحظات (`wmOpenMomentsHub`)، تصدير الملاحظات بصيغة Markdown (`exportMomentsMarkdown`)، استوديو الدراسة (`studyStudioModal`). |
| **الحساب و YouTube** | ربط Google OAuth (`googleOAuthSignInBtn`)، جلب القناة والاشتراكات والفيديوهات المعجب بها، البحث عبر YouTube Data API v3، جلب التعليقات (`commentThreads`)، جلب الشائع حسب الدولة (`mostPopular`) مع الكشف التلقائي أو اليدوي للدولة (`wameed_region`)، سجل المشاهدة المحلي + استيراد Google Takeout 3-in-1 (`subscriptions.csv`, `watch-history.json`, `playlists.csv`). |
| **الإعدادات والنسخ الاحتياطي** | نافذة الإعدادات الموحدة (`settingsWindowOverlay`) مع 5 تبويبات (المظهر والزجاج، الحساب و API، المشغل، السجل والخصوصية، النسخ الاحتياطي ولمحة)، مركز التحكم (`controlCenterOverlay`)، لوحة الأوامر (`commandPaletteModal`)، تبديل اللغة عربي/إنجليزي، تبديل الوضع الداكن/الفاتح، تصدير واستيراد النسخة الاحتياطية JSON الآمنة (بدون مفاتيح/توكنات). |

---

## 3. التدقيق العميق ومصفوفة المشاكل الدقيقة (13 محورًا)

### 3.1 بنية HTML (`Lines 1–4003`)
- **المشكلة H1 — ملف أحادي ضخم (Monolithic 770 KB):** دمج CSS (2,715 سطرًا) وHTML (1,272 سطرًا) وJS (9,496 سطرًا) في ملف واحد يمنع التخزين المؤقت المستقل ويؤخر First Contentful Paint في WebView.
  - **الإصلاح:** فصل نظيف إلى `assets/www/` (`index.html`, `css/`, `js/core/`, `js/bridge/`) دون تغيير بنية الـ DOM أو الهوية.
- **المشكلة H2 — اعتماد كلي على 4 شبكات CDN خارجية (`Lines 7–14, 4004`):** `cdn.tailwindcss.com/3.4.17` (يقوم بترجمة CSS وقت التشغيل في المتصفح!), `unpkg.com/lucide@0.460.0`, `fonts.googleapis.com`, `youtube.com/iframe_api`. عند انقطاع الإنترنت أو بطئه ينهار التصميم والأيقونات بالكامل.
  - **الإصلاح:** تجميع Tailwind CSS مسبقًا في ملف CSS ثابت محلي، تضمين `lucide.min.js` وخطوط `IBM Plex Sans Arabic` و`Plus Jakarta Sans` محليًا داخل `assets/www/vendor/`.
- **المشكلة H3 — غياب دعم Android Edge-to-Edge Safe Areas:** لا توجد متغيرات `env(safe-area-inset-top/bottom)` في الهيدر و`#waterDock`، ما يسبب تداخل شريط الحالة (Status Bar) وشريط الإيماءات السفلي مع الواجهة على Android 15+.
  - **الإصلاح:** تمرير أبعاد `WindowInsetsCompat` من Kotlin عبر CSS variables (`--safe-top`, `--safe-bottom`) إلى WebView.

### 3.2 معمارية CSS (`Lines 15–2730`)
- **المشكلة C1 — تضخم `!important` (`504` موضعًا):** تراكم قواعد V9–V50 فوق القواعد الأساسية باستخدام `!important` يسبب تعارضات صعبة الصيانة.
  - **الإصلاح:** دمج القواعد المتعارضة في طبقات CSS مرتبة (`tokens.css` → `base.css` → `components.css` → `liquid-glass.css`) وإزالة التكرارات الميتة.
- **المشكلة C2 — إرهاق الـ GPU بـ `backdrop-filter` (`79` موضعًا):** تكديس 3–5 طبقات `backdrop-filter: blur(22px)` فوق بعضها (خصوصًا فوق مشغل الفيديو) يسبب هبوط معدل الإطارات (Jank) على أجهزة Android المتوسطة عند 90Hz/120Hz.
  - **الإصلاح:** تقليل التداخل الطبقي، استخدام `will-change: transform` و`contain: layout style paint` على الكبسولات والبطاقات، وتوفير خيار تقليل الشفافية تلقائيًا عند تفعيل وضع توفير الطاقة في Android.

### 3.3 منطق JavaScript (`Lines 4005–13497`)
- **المشكلة J1 — سلسلة تعديلات طبقية متراكمة (39 دالة `init*V*`):** دوال مثل `playVideo` أعيد تعريفها/تغليفها **8 مرات** (`L4949, 6831, 7472, 8097, 8791, 12528, 12955, 12974`)، و`setView` **10 مرات** (`L9173` إلى `L12022`)، و`renderSettingsWindow` **6 مرات** (`L8983` إلى `L11459`)، و`renderHomeFeed` **7 مرات** (`L8114` إلى `L12278`). أي خطأ في طبقة وسطى يكسر السلسلة كلها.
  - **الإصلاح:** توحيد السلوك النهائي المعتمد في وحدات نظيفة قابلة للاختبار دون سلاسل تغليف دائرية.
- **المشكلة J2 — ازدواجية كاملة بين `initWameedV41Features` (`L12438`) و`initWameedV43PolishedFeatures` (`L12575`):** كلاهما يعرّف `loadBms`, `saveBms`, `fmtTs`, `ensureBookmarkBar`, `renderBookmarkBar` على نفس المفتاح `wameed_ts_bookmarks_v1` ويغلف `playVideo` مرتين.
  - **الإصلاح:** الإبقاء على النسخة الأحدث (`V43` + `V44`) وحذف الازدواجية في `V41`.
- **المشكلة J3 — تعارض مفاتيح API Key في التخزين (`L7057, 7967, 8566, 8858` vs `L10454, 10624, 10769, 10923, 11467`):** نصف الكود يقرأ `wameed_yt_api_key_v1` بينما واجهة الإعدادات (V15/V16/V23) تحفظ في `wameed_yt_api_key`! النتيجة: المستخدم يدخل المفتاح في الإعدادات لكن البحث والتعليقات لا يجدانه أحيانًا.
  - **الإصلاح:** توحيد التخزين عبر Native Keystore Bridge (`WameedNative.saveApiKey` / `getApiKey`) مع ترحيل تلقائي لأي مفتاح قديم من كلا المفتاحين.

### 3.4 مستمعو الأحداث والمؤقتات (`Event Listeners & Timers`)
- **المشكلة E1 — تسرب مستمعي الأحداث (`468` `addEventListener` مقابل `0` `removeEventListener`):** خاصة داخل دوال إعادة الرسم (`renderSettingsWindow`, `renderHomeFeed`) و`V24/V36/V50`.
- **المشكلة E2 — تسرب المؤقتات (`12` `setInterval` مقابل `5` `clearInterval`):** مؤقتات دائمة في `L6490, 6933, 8083, 9169, 9213, 9482, 11392, 11403, 11439` تعمل حتى عندما يكون التطبيق في الخلفية! هذا يستنزف البطارية في Android.
  - **الإصلاح:** إيقاف جميع المؤقتات غير النشطة عند `visibilitychange` و`onPause()` من Android، واستبدال الفحص الدوري (Polling) بأحداث مباشرة.
- **المشكلة E3 — `7` كائنات `MutationObserver` بلا `.disconnect()` (`L10230, 11250, 11421, 11711, 12251, 13318, 13473`):** بعضها يراقب `document.body` بالكامل ويعيد تشغيل دوال تخطيط DOM عند كل تغيير بسيط، مما يسبب Layout Thrashing.
  - **الإصلاح:** حصر المراقبة في الحاويات المحددة مع Debounce وفصل المراقبين غير الضروريين.

### 3.5 نظام التنقل (`Navigation System`)
- **المشكلة N1 — انعدام دعم زر الرجوع في Android (`0` `popstate` / `pushState`):** الضغط على زر Back في Android سيغلق التطبيق فورًا بدل إغلاق النافذة المفتوحة (`settingsWindowOverlay`, `accountModal`, `wmGlassSelectModal`) أو تصغير المشغل إلى Mini Player أو الرجوع للرئيسية.
  - **الإصلاح:** ربط `OnBackPressedDispatcher` في Kotlin بدالة `window.WameedBridge.handleBackPress()` التي تتبع هرمية دقيقة: (إغلاق Modals/Sheets → الخروج من Fullscreen → تصغير Watch إلى Mini Player → الرجوع من أي تبويب إلى Home → تأكيد الخروج المزدوج).

### 3.6 مشغل الفيديو (`Video Player — Lines 4744–5360`)
- **المشكلة P1 — خطأ YouTube Error 153 / 150 داخل Android WebView (`L4853–4855`):** تحميل HTML عبر `file://` يجعل `window.location.origin === "null"` فيرفض YouTube تشغيل كثير من الفيديوهات المضمنة.
  - **الإصلاح:** تقديم ملفات الواجهة عبر AndroidX `WebViewAssetLoader` على النطاق الآمن `https://appassets.androidplatform.net/` مع ضبط `origin` و`Referer` الصحيحين.
- **المشكلة P2 — غياب تكامل Android الأصلي للمشغل:**
  - ملء الشاشة (`L6279`) لا يدعم `WebChromeClient.onShowCustomView()` ولا قفل الاتجاه الأفقي (`SCREEN_ORIENTATION_SENSOR_LANDSCAPE`) ولا إخفاء أشرطة النظام (`WindowInsetsControllerCompat`).
  - لا يوجد دعم حقيقي لـ **Picture-in-Picture (PiP)** في Android (`enterPictureInPictureMode` + `PictureInPictureParams`).
  - لا يوجد تكامل مع `AudioManager` (Audio Focus عند ورود مكالمة) أو `MediaSessionCompat`.
  - دالة `ytPlayer.setPlaybackQuality()` (`L4923, 11326`) مهملة من YouTube IFrame API منذ سنوات، لذا يجب عرض الجودة المتاحة بصدق حسب دعم المشغل دون إيهام المستخدم.
  - **الإصلاح:** تنفيذ جميع هذه التكاملات في Kotlin (المرحلة 2 و4) مع الالتزام التام بسياسات YouTube IFrame API (بدون تشغيل خلفي محظور أو تحميل غير مصرح).

### 3.7 تسجيل الدخول Google OAuth 2.0 (`Lines 6656–6729`)
- **المشكلة O1 — حظر Google Identity Services (`gsi/client`) داخل WebView:** سياسة Google تمنع OAuth داخل WebView بخطأ `403: disallowed_useragent`.
- **المشكلة O2 — غياب Refresh Token:** تدفق GIS Implicit Flow يعطي `access_token` مؤقتًا (ساعة واحدة) فقط دون `refresh_token`، ما يجبر المستخدم على تسجيل الدخول باستمرار.
- **المشكلة O3 — سقف 25 اشتراكًا و15 إعجابًا (`L6701, 6706`):** لا يوجد ترقيم صفحات (`pageToken`).
  - **الإصلاح:** تنفيذ **OAuth 2.0 Authorization Code Flow + PKCE** أصليًا في Kotlin باستخدام **AppAuth-Android + Chrome Custom Tabs**، وتخزين `access_token` و`refresh_token` مشفرين في **Android Keystore (`EncryptedSharedPreferences`)**، مع تجديد تلقائي للرموز وتمرير البيانات الآمنة عبر Bridge دون كشف الأسرار.

### 3.8 تكامل YouTube Data API وسجل المشاهدة
- **المشكلة Y1 — قيود YouTube Data API v3 الحقيقية:** لا توفر واجهة YouTube Data API v3 أي نقطة نهاية رسمية لجلب سجل المشاهدة الكامل للحساب (Watch History).
  - **الالتزام الصارم:** الحفاظ على نظام سجل المشاهدة المحلي في WAMEED، الحفاظ على استيراد `watch-history.json` من Google Takeout، تسجيل المشاهدات الجديدة محليًا، والتمييز البصري والنصي الواضح بين «سجل وَمِيض المحلي» و«سجل YouTube المستورد من Takeout» دون أي بيانات وهمية.
- **المشكلة Y2 — حدود الحصة (Quota 403/429):** لا توجد معالجة منظمة لانتهاء حصة API Key اليومية (10,000 وحدة) ولا تخزين مؤقت ذكي (Caching) لتقليل الاستهلاك.
  - **الإصلاح:** إضافة طبقة Caching محلية في Room/OkHttp وتنبيه واضح للمستخدم عند نفاد الحصة.

### 3.9 التخزين المحلي (`localStorage` & `IndexedDB`)
- **المشكلة S1 — غياب IndexedDB (`0` استخدام) وتجزئة `15` مفتاحًا في `localStorage`:** بما في ذلك المفتاح القديم `shafaq_official_v3` (`L4421`). استيراد ملف `watch-history.json` كبير من Takeout (قد يتجاوز 5–20 MB) سيتسبب في `QuotaExceededError` في `localStorage` ويفقد البيانات!
  - **الإصلاح:** إنشاء قاعدة بيانات **Room (SQLite)** أصلية في Kotlin لتخزين سجل المشاهدة، الملاحظات الزمنية، الاشتراكات المحلية، القوائم، والكاش، مع **Jetpack DataStore** للإعدادات، وترحيل تلقائي (Migration) من `localStorage` مع نظام نسخ احتياطي واستعادة كامل بصيغة JSON عبر Android Storage Access Framework (SAF).

### 3.10 التجاوب والأحجام (`Responsive Behavior`)
- **المشكلة R1 — أحجام اللمس وأبعاد الشاشات:** بعض أزرار المشغل والإعدادات أصغر من معيار الوصولية في Android (`48dp × 48dp`)، كما أن نافذة الإعدادات تحتاج ضبطًا أفضل على الشاشات الصغيرة والوضع الأفقي (Landscape) والأجهزة اللوحية.

### 3.11 الأنيميشن وإيماءات اللمس (`Animations & 60/90/120Hz`)
- **المشكلة A1 — تحديث شريط التقدم كل `150ms` (`L4781`) وانتقالات `0.03s` للعدسة:** عند سحب العدسة على شاشات 90Hz/120Hz، استخدام `transition: transform 0.03s linear` يتعارض مع `requestAnimationFrame` ويسبب تقطعًا طفيفًا.
  - **الإصلاح:** تفعيل تسريع العتاد (`LAYER_TYPE_HARDWARE` بحذر)، استخدام `transform: translate3d()` حصريًا في `requestAnimationFrame` أثناء السحب، ودعم تردد الشاشة الأقصى عبر `Window.Attributes.preferredDisplayModeId` في Kotlin.

### 3.12 معالجة الأخطاء والعمل دون إنترنت (`Error Handling & Offline`)
- **المشكلة ER1 — انعدام رصد حالة الشبكة (`0` `online`/`offline` listeners):** عند انقطاع الإنترنت تفشل استدعاءات `fetch` بصمت أو تظهر أخطاء غير واضحة.
  - **الإصلاح:** استخدام `ConnectivityManager.NetworkCallback` في Kotlin لإرسال حالة الاتصال الفورية إلى الواجهة وعرض شريط حالة أنيق مع إتاحة تصفح المكتبة والملاحظات والسجل المحلي دون إنترنت.

### 3.13 الأمان (`Security`)
- **المشكلة SEC1 — تخزين `ytApiKey` بنص صريح في `localStorage`:** عرضة للقراءة من أي سكربت. → **الإصلاح:** النقل إلى `EncryptedSharedPreferences` المدعوم بـ Android Keystore.
- **المشكلة SEC2 — `130` موضعًا لـ `.innerHTML` (منها `10` مواضع تحتوي `${...}` دون `escapeHtml`):** خطر XSS إذا احتوى عنوان فيديو أو اسم قناة أو ملف Takeout على HTML خبيث. → **الإصلاح:** تمرير كل نص خارجي عبر `escapeHtml()` وتطبيق سياسة أمان محتوى صارمة (CSP).
- **المشكلة SEC3 — استدعاءات خارجية غير ضرورية للخصوصية (`ipapi.co`, `api.country.is`, `noembed.com`):** في Android يمكن قراءة رمز الدولة محليًا من `Locale.getDefault().country` أو `TelephonyManager` دون إرسال IP المستخدم لخدمات خارجية!
- **المشكلة SEC4 — أمان JavaScript Bridge:** يجب تقييد `@JavascriptInterface` ليقبل الاستدعاءات فقط من الأصل الموثوق `https://appassets.androidplatform.net/` مع التحقق الصارم من جميع المدخلات ومنع طباعة أي توكنات أو مفاتيح في `Logcat` في إصدارات Release.

---

## 4. القرار المعماري للمرحلة الثانية (Android Architecture Decision)

| الخيار | التقييم | القرار |
|---|---|---|
| **إعادة كتابة كاملة بـ Jetpack Compose** | ستفقد فيزياء الزجاج السائل المخصصة والعدسات المنزلقة وتفاصيل WAMEED البصرية، وتخالف القاعدة الأساسية بعدم استبدال التصميم. | مرفوض |
| **Capacitor / Cordova** | يضيف طبقة Node/NPM وطبقات إضافية غير ضرورية ويصعّب التحكم الدقيق في PiP وCustom Tabs وKeystore وRoom وWebViewAssetLoader. | غير مثالي |
| **معمارية هجينة أصلية: Kotlin + AndroidX WebView (`WebViewAssetLoader`) + Jetpack (MVVM / Clean Architecture)** | **الأمثل للإنتاج:** تحافظ 100% على هوية وتصميم WAMEED الأصلي، بينما تنقل جميع المهام الحرجة (OAuth 2.0 + PKCE عبر Chrome Custom Tabs، Android Keystore، Room DB، DataStore، PiP، Fullscreen + Orientation Lock، AudioFocus، Back Stack، Network Monitor، File Picker/Backup عبر SAF، و60/90/120Hz Display Sync) إلى كود **Kotlin أصلي** محمي بـ Bridge آمن. | **معتمد للمرحلة 2** |

---

## 5. الإفصاح التقني الشفاف حول بيئة التنفيذ (وفق القاعدة 8)

- **المتوفر حاليًا في بيئة العمل (VM):** `OpenJDK 17.0.21`، `Node.js`، `npm`، `Python 3`.
- **غير المثبت مسبقًا في بيئة العمل:** `Gradle` و`Android SDK` (`ANDROID_HOME` غير مضبوط، ولا يوجد محاكي Android أو `adb`).
- **خطة التعامل الاحترافية في المراحل 2–6:**
  1. بناء مشروع Android Studio متكامل وحقيقي 100% (`Kotlin`, `Gradle Kotlin DSL`, `AndroidManifest.xml`, `Room`, `DataStore`, `AppAuth`, `EncryptedSharedPreferences`, `WebViewAssetLoader`, `Unit Tests`, `Instrumented Tests`).
  2. في المرحلة 6، سنفحص إمكانية تنزيل Gradle Wrapper + Android Command-Line Tools داخل `$HOME` لبناء `Debug APK` و`Release APK` و`AAB` فعليًا هنا؛ وإن كانت قيود الشبكة في البيئة تمنع تحميل Android SDK، فسنوثّق ذلك بوضوح ونسلّم مشروعًا جاهزًا للبناء الفوري بضغطة زر في Android Studio + ملف **GitHub Actions CI/CD** يولّد APK وAAB تلقائيًا ومجانًا.

---
**حالة بوابة الانتقال للمرحلة 1:** مكتمل (تم فحص الملف الأصلي بالكامل، حفظ النسخة الاحتياطية، توثيق جميع الميزات والمشاكل الدقيقة، ووضع الخطة المعمارية للمرحلة 2).

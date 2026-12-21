# WAMEED Release ProGuard / R8 Rules
-keepattributes *Annotation*,Signature,InnerClasses,EnclosingMethod

# Keep @JavascriptInterface bridge methods
-keepclassmembers class com.wameed.app.bridge.WameedJsBridge {
    @android.webkit.JavascriptInterface <methods>;
}

# Keep Room entities & Gson models
-keep class com.wameed.app.data.local.db.** { *; }
-keep class com.wameed.app.data.repository.** { *; }

# AppAuth
-keep class net.openid.appauth.** { *; }

# Strip debug/verbose logs in release builds
-assumenosideeffects class android.util.Log {
    public static int v(...);
    public static int d(...);
    public static int i(...);
}

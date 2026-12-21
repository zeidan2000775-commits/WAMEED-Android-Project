# WAMEED Android — Phase 5 Security, Performance & Reliability Audit

## 1. Security Controls Implemented

| Control | Implementation | File |
|---|---|---|
| **Encrypted Token & Key Storage** | `EncryptedSharedPreferences` backed by Android Keystore (`AES256_GCM` + `AES256_SIV`) for OAuth `access_token`, `refresh_token`, and YouTube Data API key. | `SecureTokenStore.kt` |
| **OAuth 2.0 PKCE (No Secrets in APK)** | AppAuth-Android + Chrome Custom Tabs (`Authorization Code + PKCE`). Client ID injected from `local.properties` / CI Secrets; `.gitignore` blocks all keystores & secrets. | `GoogleOAuthManager.kt`, `app/build.gradle.kts`, `.gitignore` |
| **HTTPS-Only Transport** | `usesCleartextTraffic="false"` + `network_security_config.xml` + `MIXED_CONTENT_NEVER_ALLOW` in WebView. | `AndroidManifest.xml`, `network_security_config.xml`, `MainActivity.kt` |
| **Hardened JavaScript Bridge** | Origin check (`https://appassets.androidplatform.net/`), strict `videoId` regex, length bounds on every string argument, HTTPS URL check on `openExternalUrl`. | `WameedJsBridge.kt` |
| **No Log Leakage** | ProGuard/R8 strips `Log.v/d/i` in Release builds; zero token/key printing anywhere in Kotlin. | `app/proguard-rules.pro` |
| **Zero Secret Export in Backups** | `WameedRepository.stripSecretsFromWebState()` removes `ytApiKey`, `oauthAccessToken`, and `oauthRefreshToken` before writing SAF JSON backups. | `WameedRepository.kt` |
| **Local Region Privacy** | Reads device region via `Locale.getDefault().country` instead of leaking user IP to `ipapi.co` / `api.country.is`. | `WameedJsBridge.kt`, `wameed-android-bridge.js` |

## 2. Performance & Battery Optimizations (60Hz / 90Hz / 120Hz)

- **Display Refresh Rate:** `MainActivity.requestHighestRefreshRate()` negotiates the device's highest supported `Display.Mode` (`60Hz`, `90Hz`, or `120Hz`).
- **GPU Compositing:** `wameed-android.css` applies `will-change: transform, width` + `translate3d(0,0,0)` on sliding liquid-glass lenses and `contain: layout style` on feed cards.
- **Lifecycle Timer Suspension:** `MainActivity.onPause()` emits `wameed-lifecycle` (`paused`) and calls `webView.onPause()` (when not in PiP) so background polling stops and battery drain is eliminated.
- **Network Quota Savings:** `YouTubeApiClient` uses a 15 MB OkHttp HTTP cache (`max-age=300`) and explicitly detects HTTP `403 quotaExceeded` / `429`.
- **Memory & Leak Prevention:** `MainActivity.onDestroy()` unregisters `NetworkMonitor`, abandons `AudioFocus`, disposes `AuthorizationService`, releases `MediaSessionCompat`, and destroys `WebView`.

## 3. Data Migration & Backup/Restore

- Legacy `localStorage` API keys (`wameed_yt_api_key` and `wameed_yt_api_key_v1`) are automatically migrated into Android Keystore and removed from plaintext `localStorage`.
- Local watch history (`WAMEED_LOCAL`), Takeout imports (`YOUTUBE_TAKEOUT`), timestamp notes, local subscriptions, playback queue, and local playlists are stored in Room (`wameed_local.db`) and exported/restored atomically via Android Storage Access Framework (SAF).

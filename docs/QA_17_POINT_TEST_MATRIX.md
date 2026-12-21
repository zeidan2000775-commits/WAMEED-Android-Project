# WAMEED Android — Phase 6 17-Point QA & Release Verification Matrix

Use this checklist on physical Android devices (60Hz, 90Hz, and 120Hz; phone + tablet) before publishing to production.

| # | Test Area | Verification Steps | Expected Result |
|---|---|---|---|
| 1 | **Install & Launch** | Install `app-debug.apk` / `app-release.apk` on Android 8.0–15. | Launches cleanly in Midnight Navy (`#090C12`) with zero crash and intact WAMEED branding. |
| 2 | **Page Navigation** | Tap all 4 bottom dock tabs (`الرئيسية` → `الاشتراكات` → `المكتبة` → `بحث`), Channel, Watch, Shorts. | Smooth liquid-glass lens slide, zero flicker, correct RTL layout. |
| 3 | **Google OAuth 2.0** | Tap Sign in with Google in Account modal. | Opens Chrome Custom Tabs (never WebView 403), exchanges PKCE code, saves tokens in Keystore. |
| 4 | **YouTube Integration** | Verify channel name, paginated subscriptions, liked videos, search, and video metadata. | Real YouTube Data API v3 data loads; quota 403/429 shows clear message. |
| 5 | **Video Playback** | Play 5+ different YouTube videos from Home, Search, and Subscriptions. | Plays smoothly via `https://appassets.androidplatform.net/` with zero Error 153. |
| 6 | **All Player Controls** | Test Play/Pause, Scrubbing, Speed, Quality/Captions (per source), Screen Lock, Sleep Timer, A-B Loop, Timestamp Notes, Queue. | Every control responds accurately; AudioFocus pauses video on incoming call. |
| 7 | **Mini Player** | Minimize Watch view while playing. | Video continues seamlessly in draggable `#miniPlayerDock`. |
| 8 | **Picture-in-Picture (PiP)** | Tap `PiP` button or press Home while playing. | Enters 16:9 Android PiP window with Play/Pause RemoteAction; full-bleed player hides UI chrome. |
| 9 | **Storage & Restore** | Export JSON backup via SAF, clear app data, restore JSON backup. | Settings, local history, notes, subs, queue, and playlists restore cleanly; zero secrets in JSON. |
| 10 | **Watch History Honesty** | Watch a video in WAMEED, then import `watch-history.json` from Takeout. | Local watches tagged `WAMEED_LOCAL` and Takeout tagged `YOUTUBE_TAKEOUT` with clear UI distinction. |
| 11 | **Touch & Animations** | Drag liquid-glass lens across dock/categories/settings on 90Hz/120Hz device. | Smooth 90/120fps tracking with subtle haptic ticks and zero jank. |
| 12 | **Back Button** | Press Back from: Modal → Fullscreen → Watch → Library → Home (x2). | Follows exact hierarchy and prompts double-back to exit on Home. |
| 13 | **Screen Rotation** | Rotate portrait ↔ landscape during playback and browsing. | `configChanges` prevents WebView reload; fullscreen locks landscape cleanly. |
| 14 | **Offline Handling** | Enable Airplane Mode while browsing Library and Notes. | Offline banner appears; local Library, Notes, and History remain browsable without crash. |
| 15 | **Memory & Performance** | Monitor Android Studio Profiler over 15 min playback + backgrounding. | Background `onPause()` halts timers; no monotonic memory leak. |
| 16 | **Security & Permissions** | Inspect `AndroidManifest.xml`, Logcat (Release), and exported JSON. | Only `INTERNET` and `ACCESS_NETWORK_STATE`; zero tokens/keys in Logcat or backup files. |
| 17 | **Multi-Screen Layouts** | Test on compact phone (360dp), flagship phone (412dp), and tablet (800dp+). | Edge-to-edge `--safe-top`/`--safe-bottom` insets prevent system-bar overlap on all sizes. |

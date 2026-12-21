package com.wameed.app.ui

import android.Manifest
import android.annotation.SuppressLint
import android.app.PendingIntent
import android.app.PictureInPictureParams
import android.app.RemoteAction
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.pm.ActivityInfo
import android.content.pm.PackageManager
import android.content.res.Configuration
import android.graphics.Color
import android.graphics.drawable.Icon
import android.media.AudioAttributes
import android.media.AudioFocusRequest
import android.media.AudioManager
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.PowerManager
import android.support.v4.media.session.MediaSessionCompat
import android.support.v4.media.session.PlaybackStateCompat
import android.util.Rational
import android.view.HapticFeedbackConstants
import android.view.View
import android.view.ViewGroup
import android.view.WindowManager
import android.webkit.*
import android.widget.FrameLayout
import android.widget.Toast
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts
import androidx.activity.viewModels
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.lifecycle.lifecycleScope
import androidx.webkit.WebViewAssetLoader
import com.google.gson.Gson
import com.wameed.app.R
import com.wameed.app.WameedApplication
import com.wameed.app.auth.GoogleOAuthManager
import com.wameed.app.bridge.WameedJsBridge
import com.wameed.app.media.WameedMediaService
import com.wameed.app.network.NetworkMonitor
import com.wameed.app.ui.viewmodel.MainViewModel
import com.wameed.app.util.YouTubeUrlParser
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

/**
 * MainActivity hosting WAMEED's preserved visual identity inside a hardened AndroidX WebView
 * served over https://appassets.androidplatform.net/ (eliminating YouTube Error 153/150)
 * with native OAuth 2.0 PKCE, Keystore, Room, DataStore, PiP (+ RemoteAction Play/Pause),
 * MediaSessionCompat, Fullscreen/Landscape, 60/90/120Hz refresh rate, AudioFocus, Back-Stack,
 * Deep Links, Share-to-WAMEED, App Shortcuts, Native Share Sheet, Brightness/Volume, Power Save, and SAF.
 */
class MainActivity : AppCompatActivity(), WameedJsBridge.NativeCallbacks {

    companion object {
        private const val TRUSTED_HOST = "appassets.androidplatform.net"
        private const val ENTRY_URL = "https://$TRUSTED_HOST/assets/www/index.html"
        private const val ACTION_PIP_TOGGLE_PLAY = "com.wameed.app.ACTION_PIP_TOGGLE_PLAY"
    }

    private val viewModel: MainViewModel by viewModels {
        MainViewModel.Factory((application as WameedApplication).repository)
    }

    private lateinit var rootContainer: FrameLayout
    private lateinit var fullscreenContainer: FrameLayout
    private lateinit var webView: WebView
    private lateinit var oauthManager: GoogleOAuthManager
    private lateinit var networkMonitor: NetworkMonitor
    private lateinit var audioManager: AudioManager
    private lateinit var powerManager: PowerManager
    private lateinit var mediaSession: MediaSessionCompat
    private var audioFocusRequest: AudioFocusRequest? = null

    private var customFullscreenView: View? = null
    private var customViewCallback: WebChromeClient.CustomViewCallback? = null
    private var lastBackPressAt: Long = 0L
    private var pendingBackupWebStateJson: String = ""
    private var pendingDeepLinkVideoId: String? = null
    private var pendingShortcutTab: String? = null
    private var isWebPageLoaded: Boolean = false
    private val gson = Gson()
    private val notifPermissionLauncher = registerForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { /* Media notification displays automatically when granted */ }

    private val pipActionReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            if (intent?.action == ACTION_PIP_TOGGLE_PLAY) {
                dispatchJsEvent("wameed-media-toggle-play", emptyMap<String, Any>())
            }
        }
    }

    // --- Activity Result Launchers (OAuth + SAF Backup/Restore/Takeout) ---
    private val oauthLauncher = registerForActivityResult(
        ActivityResultContracts.StartActivityForResult()
    ) { result ->
        val data = result.data ?: run {
            dispatchJsEvent("wameed-oauth-error", mapOf("message" to "OAuth canceled"))
            return@registerForActivityResult
        }
        lifecycleScope.launch {
            val res = oauthManager.handleAuthorizationResponse(data)
            res.onSuccess { token ->
                dispatchJsEvent("wameed-oauth-success", mapOf("accessToken" to token))
            }.onFailure { err ->
                dispatchJsEvent(
                    "wameed-oauth-error",
                    mapOf("message" to (err.localizedMessage ?: "OAuth failed"))
                )
            }
        }
    }

    private val exportBackupLauncher = registerForActivityResult(
        ActivityResultContracts.CreateDocument("application/json")
    ) { uri ->
        if (uri == null) return@registerForActivityResult
        lifecycleScope.launch(Dispatchers.IO) {
            val backupJson = viewModel.repository.exportSafeBackupJson(pendingBackupWebStateJson)
            try {
                contentResolver.openOutputStream(uri)?.use { out ->
                    out.write(backupJson.toByteArray(Charsets.UTF_8))
                }
                withContext(Dispatchers.Main) {
                    Toast.makeText(this@MainActivity, R.string.backup_saved, Toast.LENGTH_SHORT).show()
                }
            } catch (e: Exception) {
                withContext(Dispatchers.Main) {
                    Toast.makeText(this@MainActivity, e.localizedMessage ?: "Export error", Toast.LENGTH_SHORT).show()
                }
            }
        }
    }

    private val importBackupLauncher = registerForActivityResult(
        ActivityResultContracts.OpenDocument()
    ) { uri ->
        if (uri == null) return@registerForActivityResult
        lifecycleScope.launch(Dispatchers.IO) {
            val raw = contentResolver.openInputStream(uri)?.bufferedReader(Charsets.UTF_8)?.use { it.readText() }
                ?: return@launch
            val ok = viewModel.repository.importSafeBackupJson(raw)
            withContext(Dispatchers.Main) {
                if (ok) {
                    Toast.makeText(this@MainActivity, R.string.backup_restored, Toast.LENGTH_SHORT).show()
                    webView.reload()
                }
            }
        }
    }

    private val importTakeoutLauncher = registerForActivityResult(
        ActivityResultContracts.OpenDocument()
    ) { uri ->
        if (uri == null) return@registerForActivityResult
        lifecycleScope.launch(Dispatchers.IO) {
            val raw = contentResolver.openInputStream(uri)?.bufferedReader(Charsets.UTF_8)?.use { it.readText() }
                ?: return@launch
            val count = viewModel.repository.importTakeoutWatchHistoryJson(raw)
            withContext(Dispatchers.Main) {
                Toast.makeText(this@MainActivity, R.string.takeout_imported, Toast.LENGTH_SHORT).show()
                dispatchJsEvent("wameed-takeout-imported", mapOf("count" to count))
            }
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        WindowCompat.setDecorFitsSystemWindows(window, false)
        requestHighestRefreshRate()

        audioManager = getSystemService(AUDIO_SERVICE) as AudioManager
        powerManager = getSystemService(POWER_SERVICE) as PowerManager
        oauthManager = GoogleOAuthManager(this, viewModel.repository.secureStore)
        networkMonitor = NetworkMonitor(this)
        setupMediaSession()
        registerPipReceiver()

        buildLayout()
        configureWebView()
        setupInsets()
        setupBackNavigation()
        observeNetwork()

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU &&
            ContextCompat.checkSelfPermission(this, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED
        ) {
            notifPermissionLauncher.launch(Manifest.permission.POST_NOTIFICATIONS)
        }
        handleIncomingIntent(intent)
        webView.loadUrl(ENTRY_URL)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        handleIncomingIntent(intent)
    }

    private fun handleIncomingIntent(incoming: Intent?) {
        if (incoming == null) return
        val tab = incoming.getStringExtra("wameed_tab")
        if (!tab.isNullOrBlank()) {
            if (isWebPageLoaded) {
                dispatchJsEvent("wameed-open-tab", mapOf("tab" to tab))
            } else {
                pendingShortcutTab = tab
            }
            return
        }

        val rawText = when (incoming.action) {
            Intent.ACTION_SEND -> incoming.getStringExtra(Intent.EXTRA_TEXT)
            Intent.ACTION_VIEW -> incoming.dataString
            else -> null
        }
        val videoId = YouTubeUrlParser.extractVideoId(rawText)
        if (!videoId.isNullOrBlank()) {
            if (isWebPageLoaded) {
                dispatchJsEvent("wameed-open-video-id", mapOf("videoId" to videoId))
            } else {
                pendingDeepLinkVideoId = videoId
            }
        }
    }

    private fun setupMediaSession() {
        mediaSession = MediaSessionCompat(this, "WameedMediaSession").apply {
            setCallback(object : MediaSessionCompat.Callback() {
                override fun onPlay() {
                    dispatchJsEvent("wameed-media-command", mapOf("cmd" to "play"))
                }
                override fun onPause() {
                    dispatchJsEvent("wameed-media-command", mapOf("cmd" to "pause"))
                }
            })
            isActive = true
        }
    }

    private fun updateMediaSessionState(isPlaying: Boolean) {
        val state = PlaybackStateCompat.Builder()
            .setActions(PlaybackStateCompat.ACTION_PLAY or PlaybackStateCompat.ACTION_PAUSE or PlaybackStateCompat.ACTION_PLAY_PAUSE)
            .setState(
                if (isPlaying) PlaybackStateCompat.STATE_PLAYING else PlaybackStateCompat.STATE_PAUSED,
                PlaybackStateCompat.PLAYBACK_POSITION_UNKNOWN,
                1.0f
            )
            .build()
        mediaSession.setPlaybackState(state)
    }

    private fun registerPipReceiver() {
        ContextCompat.registerReceiver(
            this,
            pipActionReceiver,
            IntentFilter(ACTION_PIP_TOGGLE_PLAY),
            ContextCompat.RECEIVER_NOT_EXPORTED
        )
    }

    private fun buildLayout() {
        rootContainer = FrameLayout(this).apply {
            setBackgroundColor(Color.parseColor("#090C12"))
            layoutParams = ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
        }
        webView = WebView(this).apply {
            setBackgroundColor(Color.parseColor("#090C12"))
            layoutParams = FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.MATCH_PARENT
            )
        }
        fullscreenContainer = FrameLayout(this).apply {
            setBackgroundColor(Color.BLACK)
            visibility = View.GONE
            layoutParams = FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.MATCH_PARENT
            )
        }
        rootContainer.addView(webView)
        rootContainer.addView(fullscreenContainer)
        setContentView(rootContainer)
    }

    @SuppressLint("SetJavaScriptEnabled")
    private fun configureWebView() {
        val assetLoader = WebViewAssetLoader.Builder()
            .setDomain(TRUSTED_HOST)
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            databaseEnabled = true
            mediaPlaybackRequiresUserGesture = false
            useWideViewPort = true
            loadWithOverviewMode = true
            builtInZoomControls = false
            displayZoomControls = false
            allowFileAccess = false
            allowContentAccess = false
            mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
            cacheMode = WebSettings.LOAD_DEFAULT
        }

        webView.overScrollMode = View.OVER_SCROLL_NEVER
        webView.isVerticalScrollBarEnabled = false
        webView.isHorizontalScrollBarEnabled = false

        val bridge = WameedJsBridge(viewModel.repository, lifecycleScope, this)
        webView.addJavascriptInterface(bridge, "WameedAndroid")

        webView.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(
                view: WebView,
                request: WebResourceRequest
            ): WebResourceResponse? {
                return assetLoader.shouldInterceptRequest(request.url)
            }

            override fun shouldOverrideUrlLoading(
                view: WebView,
                request: WebResourceRequest
            ): Boolean {
                val url = request.url.toString()
                val host = request.url.host.orEmpty()
                if (host == TRUSTED_HOST || host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
                    return false
                }
                if (url.startsWith("https://")) {
                    onOpenExternalUrl(url)
                    return true
                }
                return true
            }

            override fun onPageFinished(view: WebView, url: String) {
                super.onPageFinished(view, url)
                isWebPageLoaded = true
                dispatchJsEvent("wameed-network-status", mapOf("online" to viewModel.uiState.value.isOnline))
                dispatchJsEvent("wameed-power-save", mapOf("enabled" to isPowerSaveMode()))

                pendingShortcutTab?.let { tab ->
                    pendingShortcutTab = null
                    dispatchJsEvent("wameed-open-tab", mapOf("tab" to tab))
                }
                pendingDeepLinkVideoId?.let { vid ->
                    pendingDeepLinkVideoId = null
                    dispatchJsEvent("wameed-open-video-id", mapOf("videoId" to vid))
                }
            }
        }

        webView.webChromeClient = object : WebChromeClient() {
            override fun onShowCustomView(view: View?, callback: CustomViewCallback?) {
                if (view == null) return
                if (customFullscreenView != null) {
                    callback?.onCustomViewHidden()
                    return
                }
                customFullscreenView = view
                customViewCallback = callback
                fullscreenContainer.addView(view)
                fullscreenContainer.visibility = View.VISIBLE
                webView.visibility = View.GONE
                onSetFullscreen(enabled = true, lockLandscape = true)
            }

            override fun onHideCustomView() {
                exitCustomFullscreenView()
            }
        }
    }

    private fun exitCustomFullscreenView() {
        if (customFullscreenView == null) return
        fullscreenContainer.removeView(customFullscreenView)
        fullscreenContainer.visibility = View.GONE
        webView.visibility = View.VISIBLE
        customFullscreenView = null
        customViewCallback?.onCustomViewHidden()
        customViewCallback = null
        onSetFullscreen(enabled = false, lockLandscape = false)
    }

    private fun setupInsets() {
        ViewCompat.setOnApplyWindowInsetsListener(rootContainer) { _, insets ->
            val bars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            val density = resources.displayMetrics.density
            val topDp = (bars.top / density).toInt()
            val bottomDp = (bars.bottom / density).toInt()
            val js = """
                (function(){
                  document.documentElement.style.setProperty('--safe-top', '${topDp}px');
                  document.documentElement.style.setProperty('--safe-bottom', '${bottomDp}px');
                })();
            """.trimIndent()
            webView.post { webView.evaluateJavascript(js, null) }
            insets
        }
    }

    private fun setupBackNavigation() {
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (customFullscreenView != null) {
                    exitCustomFullscreenView()
                    return
                }
                webView.evaluateJavascript(
                    "(window.WameedBridge && typeof window.WameedBridge.handleBackPress === 'function') ? window.WameedBridge.handleBackPress() : false"
                ) { result ->
                    val handled = result?.trim() == "true"
                    if (!handled) {
                        val now = System.currentTimeMillis()
                        if (now - lastBackPressAt < 2000L) {
                            finish()
                        } else {
                            lastBackPressAt = now
                            Toast.makeText(
                                this@MainActivity,
                                R.string.back_press_again_to_exit,
                                Toast.LENGTH_SHORT
                            ).show()
                        }
                    }
                }
            }
        })
    }

    private fun observeNetwork() {
        networkMonitor.start()
        lifecycleScope.launch {
            networkMonitor.isOnline.collect { online ->
                viewModel.updateNetworkStatus(online)
                dispatchJsEvent("wameed-network-status", mapOf("online" to online))
            }
        }
    }

    private fun requestHighestRefreshRate() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            val modes = display?.supportedModes ?: return
            val best = modes.maxByOrNull { it.refreshRate } ?: return
            val params = window.attributes
            params.preferredDisplayModeId = best.modeId
            window.attributes = params
        }
    }

    // --- Picture-in-Picture (PiP) with RemoteAction Play/Pause ---
    private fun buildPipParams(isPlaying: Boolean): PictureInPictureParams {
        val toggleIntent = PendingIntent.getBroadcast(
            this,
            101,
            Intent(ACTION_PIP_TOGGLE_PLAY).setPackage(packageName),
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        val iconRes = if (isPlaying) android.R.drawable.ic_media_pause else android.R.drawable.ic_media_play
        val label = if (isPlaying) "Pause" else "Play"
        val action = RemoteAction(Icon.createWithResource(this, iconRes), label, label, toggleIntent)

        val builder = PictureInPictureParams.Builder()
            .setAspectRatio(Rational(16, 9))
            .setActions(listOf(action))
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            builder.setAutoEnterEnabled(isPlaying)
        }
        return builder.build()
    }

    override fun onUserLeaveHint() {
        super.onUserLeaveHint()
        if (viewModel.uiState.value.isPlayingVideo) {
            onEnterPiPMode()
        }
    }

    override fun onPictureInPictureModeChanged(
        isInPictureInPictureMode: Boolean,
        newConfig: Configuration
    ) {
        super.onPictureInPictureModeChanged(isInPictureInPictureMode, newConfig)
        viewModel.updatePiP(isInPictureInPictureMode)
        dispatchJsEvent("wameed-pip-changed", mapOf("inPiP" to isInPictureInPictureMode))
    }

    // --- WameedJsBridge.NativeCallbacks ---
    override fun isTrustedOrigin(): Boolean {
        var trusted = false
        val latch = java.util.concurrent.CountDownLatch(1)
        runOnUiThread {
            val url = webView.url.orEmpty()
            trusted = url.startsWith("https://$TRUSTED_HOST/")
            latch.countDown()
        }
        latch.await()
        return trusted
    }

    override fun isPowerSaveMode(): Boolean = powerManager.isPowerSaveMode

    override fun onStartGoogleOAuth(overrideClientId: String?) {
        runOnUiThread {
            val intent = oauthManager.buildAuthorizationIntent(overrideClientId)
            if (intent == null) {
                Toast.makeText(this, R.string.oauth_missing_client_id, Toast.LENGTH_LONG).show()
                dispatchJsEvent("wameed-oauth-error", mapOf("message" to getString(R.string.oauth_missing_client_id)))
            } else {
                oauthLauncher.launch(intent)
            }
        }
    }

    override fun onSignOutGoogleOAuth() {
        oauthManager.signOut()
        dispatchJsEvent("wameed-oauth-signed-out", emptyMap<String, Any>())
    }

    override fun onRequestFreshOAuthToken() {
        lifecycleScope.launch {
            val token = oauthManager.getFreshAccessToken()
            if (!token.isNullOrBlank()) {
                dispatchJsEvent("wameed-oauth-token", mapOf("accessToken" to token))
            } else {
                dispatchJsEvent("wameed-oauth-error", mapOf("message" to "Session expired"))
            }
        }
    }

    override fun onEnterPiPMode() {
        runOnUiThread {
            if (!packageManager.hasSystemFeature(PackageManager.FEATURE_PICTURE_IN_PICTURE)) {
                Toast.makeText(this, R.string.pip_not_supported, Toast.LENGTH_SHORT).show()
                return@runOnUiThread
            }
            try {
                enterPictureInPictureMode(buildPipParams(viewModel.uiState.value.isPlayingVideo))
            } catch (_: Exception) {
            }
        }
    }

    override fun onSetFullscreen(enabled: Boolean, lockLandscape: Boolean) {
        runOnUiThread {
            viewModel.updateFullscreen(enabled)
            val controller = WindowInsetsControllerCompat(window, rootContainer)
            if (enabled) {
                controller.hide(WindowInsetsCompat.Type.systemBars())
                controller.systemBarsBehavior =
                    WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
                if (lockLandscape) {
                    requestedOrientation = ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE
                }
            } else {
                controller.show(WindowInsetsCompat.Type.systemBars())
                requestedOrientation = ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED
            }
        }
    }

    override fun onSetScreenKeepOn(keepOn: Boolean) {
        runOnUiThread {
            if (keepOn) {
                window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
            } else {
                window.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
            }
        }
    }

    override fun onTriggerHaptic(type: String) {
        runOnUiThread {
            val flag = when (type) {
                "confirm" -> HapticFeedbackConstants.CONFIRM
                "reject" -> HapticFeedbackConstants.REJECT
                else -> HapticFeedbackConstants.CLOCK_TICK
            }
            webView.performHapticFeedback(flag)
        }
    }

    override fun onRequestBackupExport(currentStateJson: String) {
        pendingBackupWebStateJson = currentStateJson
        runOnUiThread {
            exportBackupLauncher.launch("wameed-backup.json")
        }
    }

    override fun onRequestBackupImport() {
        runOnUiThread {
            importBackupLauncher.launch(arrayOf("application/json", "*/*"))
        }
    }

    override fun onRequestTakeoutImport() {
        runOnUiThread {
            importTakeoutLauncher.launch(arrayOf("application/json", "text/csv", "*/*"))
        }
    }

    override fun onPlaybackStateChanged(isPlaying: Boolean, videoId: String, title: String) {
        viewModel.updatePlayback(isPlaying, videoId, title)
        runOnUiThread {
            onSetScreenKeepOn(isPlaying)
            updateMediaSessionState(isPlaying)
            if (isPlaying) {
                requestAudioFocus()
                WameedMediaService.startOrUpdate(this, title.ifBlank { getString(R.string.app_name) }, true)
            } else {
                abandonAudioFocus()
                if (isInPictureInPictureMode) {
                    WameedMediaService.startOrUpdate(this, title.ifBlank { getString(R.string.app_name) }, false)
                } else {
                    WameedMediaService.stop(this)
                }
            }
            if (packageManager.hasSystemFeature(PackageManager.FEATURE_PICTURE_IN_PICTURE)) {
                try {
                    setPictureInPictureParams(buildPipParams(isPlaying))
                } catch (_: Exception) {
                }
            }
        }
    }

    override fun onOpenExternalUrl(url: String) {
        runOnUiThread {
            try {
                startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)))
            } catch (_: Exception) {
            }
        }
    }

    override fun onShareVideo(title: String, url: String) {
        runOnUiThread {
            val shareIntent = Intent(Intent.ACTION_SEND).apply {
                type = "text/plain"
                putExtra(Intent.EXTRA_SUBJECT, title)
                putExtra(Intent.EXTRA_TEXT, "$title\n$url")
            }
            try {
                startActivity(Intent.createChooser(shareIntent, getString(R.string.share_video_chooser)))
            } catch (_: Exception) {
            }
        }
    }

    override fun onSetWindowBrightness(level: Float) {
        runOnUiThread {
            val lp = window.attributes
            lp.screenBrightness = level.coerceIn(0.05f, 1.0f)
            window.attributes = lp
        }
    }

    override fun onSetMediaVolume(level: Float) {
        runOnUiThread {
            val max = audioManager.getStreamMaxVolume(AudioManager.STREAM_MUSIC)
            val target = (level.coerceIn(0.0f, 1.0f) * max).toInt()
            audioManager.setStreamVolume(AudioManager.STREAM_MUSIC, target, 0)
        }
    }

    private fun requestAudioFocus() {
        val attrs = AudioAttributes.Builder()
            .setUsage(AudioAttributes.USAGE_MEDIA)
            .setContentType(AudioAttributes.CONTENT_TYPE_MOVIE)
            .build()
        val req = AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN)
            .setAudioAttributes(attrs)
            .setOnAudioFocusChangeListener { change ->
                if (change == AudioManager.AUDIOFOCUS_LOSS || change == AudioManager.AUDIOFOCUS_LOSS_TRANSIENT) {
                    dispatchJsEvent("wameed-audio-focus-lost", emptyMap<String, Any>())
                }
            }
            .build()
        audioFocusRequest = req
        audioManager.requestAudioFocus(req)
    }

    private fun abandonAudioFocus() {
        audioFocusRequest?.let { audioManager.abandonAudioFocusRequest(it) }
        audioFocusRequest = null
    }

    private fun dispatchJsEvent(eventName: String, payload: Any) {
        val json = gson.toJson(payload)
        val js = "window.dispatchEvent(new CustomEvent('$eventName', { detail: $json }));"
        webView.post { webView.evaluateJavascript(js, null) }
    }

    override fun onPause() {
        super.onPause()
        webView.evaluateJavascript("window.WameedResume && window.WameedResume.flushNow && window.WameedResume.flushNow();", null)
        dispatchJsEvent("wameed-lifecycle", mapOf("state" to "paused"))
        if (!isInPictureInPictureMode) {
            webView.onPause()
        }
    }

    override fun onStop() {
        webView.evaluateJavascript("window.WameedResume && window.WameedResume.flushNow && window.WameedResume.flushNow();", null)
        super.onStop()
    }

    override fun onResume() {
        super.onResume()
        webView.onResume()
        dispatchJsEvent("wameed-power-save", mapOf("enabled" to isPowerSaveMode()))
        dispatchJsEvent("wameed-lifecycle", mapOf("state" to "resumed"))
    }

    override fun onDestroy() {
        try {
            unregisterReceiver(pipActionReceiver)
        } catch (_: Exception) {
        }
        mediaSession.isActive = false
        WameedMediaService.stop(this)
        mediaSession.release()
        networkMonitor.stop()
        abandonAudioFocus()
        oauthManager.dispose()
        webView.destroy()
        super.onDestroy()
    }
}

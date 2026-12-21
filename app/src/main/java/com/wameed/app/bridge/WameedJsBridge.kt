package com.wameed.app.bridge

import android.webkit.JavascriptInterface
import com.wameed.app.data.local.db.TimestampNoteEntity
import com.wameed.app.data.repository.WameedRepository
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.runBlocking
import java.util.Locale

/**
 * Security-hardened JavaScript <-> Kotlin Bridge for WAMEED.
 * Only exposed to the trusted WebViewAssetLoader origin (https://appassets.androidplatform.net).
 * All inputs are validated and length-bounded; no secrets are ever written to logs.
 */
class WameedJsBridge(
    private val repository: WameedRepository,
    private val scope: CoroutineScope,
    private val callbacks: NativeCallbacks
) {
    interface NativeCallbacks {
        fun onStartGoogleOAuth(overrideClientId: String?)
        fun onSignOutGoogleOAuth()
        fun onRequestFreshOAuthToken()
        fun onEnterPiPMode()
        fun onSetFullscreen(enabled: Boolean, lockLandscape: Boolean)
        fun onSetScreenKeepOn(keepOn: Boolean)
        fun onTriggerHaptic(type: String)
        fun onRequestBackupExport(currentStateJson: String)
        fun onRequestBackupImport()
        fun onRequestTakeoutImport()
        fun onPlaybackStateChanged(isPlaying: Boolean, videoId: String, title: String)
        fun onOpenExternalUrl(url: String)
        fun onShareVideo(title: String, url: String)
        fun onSetWindowBrightness(level: Float)
        fun onSetMediaVolume(level: Float)
        fun isPowerSaveMode(): Boolean
        fun isTrustedOrigin(): Boolean
    }

    private fun guardOrigin(): Boolean = callbacks.isTrustedOrigin()

    @JavascriptInterface
    fun isNativeAndroid(): Boolean = true

    @JavascriptInterface
    fun isPowerSaveMode(): Boolean {
        if (!guardOrigin()) return false
        return callbacks.isPowerSaveMode()
    }

    @JavascriptInterface
    fun getDeviceRegionCode(): String {
        val code = Locale.getDefault().country.uppercase(Locale.US)
        return if (code.length == 2) code else "SA"
    }

    // --- Secure Android Keystore API Key ---
    @JavascriptInterface
    fun saveApiKey(apiKey: String) {
        if (!guardOrigin()) return
        if (apiKey.length > 256) return
        repository.secureStore.saveYouTubeApiKey(apiKey)
    }

    @JavascriptInterface
    fun getApiKey(): String {
        if (!guardOrigin()) return ""
        return repository.secureStore.getYouTubeApiKey()
    }

    // --- Native Google OAuth 2.0 (PKCE via Chrome Custom Tabs) ---
    @JavascriptInterface
    fun startGoogleOAuth(clientId: String?) {
        if (!guardOrigin()) return
        val safeId = clientId?.take(200)
        callbacks.onStartGoogleOAuth(safeId)
    }

    @JavascriptInterface
    fun signOutGoogleOAuth() {
        if (!guardOrigin()) return
        callbacks.onSignOutGoogleOAuth()
    }

    @JavascriptInterface
    fun requestFreshOAuthToken() {
        if (!guardOrigin()) return
        callbacks.onRequestFreshOAuthToken()
    }

    @JavascriptInterface
    fun hasStoredOAuthSession(): Boolean {
        if (!guardOrigin()) return false
        return repository.secureStore.getRefreshToken().isNotBlank() ||
            repository.secureStore.hasValidAccessToken()
    }

    // --- Room Watch History (Explicitly tagged WAMEED_LOCAL) ---
    @JavascriptInterface
    fun recordLocalWatch(
        videoId: String,
        title: String,
        channelName: String,
        watchedSeconds: Int,
        durationSeconds: Int
    ) {
        if (!guardOrigin()) return
        if (!videoId.matches(Regex("^[A-Za-z0-9_-]{6,20}$"))) return
        scope.launch(Dispatchers.IO) {
            repository.recordLocalWatch(
                videoId = videoId,
                title = title.take(240),
                channelName = channelName.take(120),
                watchedSeconds = watchedSeconds,
                durationSeconds = durationSeconds
            )
        }
    }

    @JavascriptInterface
    fun getWatchHistoryJson(sourceFilter: String?): String {
        if (!guardOrigin()) return "[]"
        return runBlocking(Dispatchers.IO) {
            repository.getWatchHistoryJson(sourceFilter)
        }
    }

    
    // --- Permanent Video Playback Resume Memory (Room SQLite) ---
    @JavascriptInterface
    fun saveVideoProgress(
        videoId: String,
        positionSeconds: Int,
        durationSeconds: Int,
        title: String,
        channelName: String
    ) {
        if (!guardOrigin()) return
        if (!videoId.matches(Regex("^[A-Za-z0-9_-]{6,20}$"))) return
        scope.launch(Dispatchers.IO) {
            repository.saveVideoProgress(
                videoId = videoId,
                positionSeconds = positionSeconds,
                durationSeconds = durationSeconds,
                title = title,
                channelName = channelName
            )
        }
    }

    @JavascriptInterface
    fun getVideoProgressSeconds(videoId: String): Int {
        if (!guardOrigin()) return 0
        if (!videoId.matches(Regex("^[A-Za-z0-9_-]{6,20}$"))) return 0
        return runBlocking(Dispatchers.IO) {
            repository.getResumeSeconds(videoId)
        }
    }

    @JavascriptInterface
    fun getAllVideoProgressJson(): String {
        if (!guardOrigin()) return "[]"
        return runBlocking(Dispatchers.IO) {
            repository.getAllVideoProgressJson()
        }
    }

    // --- Room Timestamp Notes ---
    @JavascriptInterface
    fun saveTimestampNote(id: String, videoId: String, videoTitle: String, seconds: Int, text: String) {
        if (!guardOrigin()) return
        if (id.isBlank() || videoId.isBlank() || text.isBlank()) return
        scope.launch(Dispatchers.IO) {
            repository.saveTimestampNote(
                TimestampNoteEntity(
                    id = id.take(80),
                    videoId = videoId.take(20),
                    videoTitle = videoTitle.take(240),
                    timestampSeconds = seconds.coerceAtLeast(0),
                    noteText = text.take(2000)
                )
            )
        }
    }

    @JavascriptInterface
    fun deleteTimestampNote(id: String) {
        if (!guardOrigin()) return
        scope.launch(Dispatchers.IO) { repository.deleteNote(id.take(80)) }
    }

    @JavascriptInterface
    fun getAllNotesJson(): String {
        if (!guardOrigin()) return "[]"
        return runBlocking(Dispatchers.IO) { repository.getAllNotesJson() }
    }

    // --- DataStore Snapshot & Backup/Restore (SAF) ---
    @JavascriptInterface
    fun syncWebStateSnapshot(stateJson: String) {
        if (!guardOrigin()) return
        if (stateJson.length > 4_000_000) return
        scope.launch(Dispatchers.IO) {
            repository.saveWebStateSnapshot(stateJson)
        }
    }

    @JavascriptInterface
    fun getWebStateSnapshot(): String {
        if (!guardOrigin()) return ""
        return runBlocking(Dispatchers.IO) { repository.getWebStateSnapshot() }
    }

    @JavascriptInterface
    fun exportBackup(currentStateJson: String) {
        if (!guardOrigin()) return
        callbacks.onRequestBackupExport(currentStateJson)
    }

    @JavascriptInterface
    fun importBackup() {
        if (!guardOrigin()) return
        callbacks.onRequestBackupImport()
    }

    @JavascriptInterface
    fun importTakeoutFile() {
        if (!guardOrigin()) return
        callbacks.onRequestTakeoutImport()
    }

    // --- Player, PiP, Fullscreen, Share Sheet, Brightness, Volume & Haptics ---
    @JavascriptInterface
    fun enterPictureInPicture() {
        if (!guardOrigin()) return
        callbacks.onEnterPiPMode()
    }

    @JavascriptInterface
    fun setFullscreen(enabled: Boolean, lockLandscape: Boolean) {
        if (!guardOrigin()) return
        callbacks.onSetFullscreen(enabled, lockLandscape)
    }

    @JavascriptInterface
    fun setKeepScreenOn(keepOn: Boolean) {
        if (!guardOrigin()) return
        callbacks.onSetScreenKeepOn(keepOn)
    }

    @JavascriptInterface
    fun notifyPlaybackState(isPlaying: Boolean, videoId: String, title: String) {
        if (!guardOrigin()) return
        callbacks.onPlaybackStateChanged(isPlaying, videoId.take(20), title.take(200))
    }

    @JavascriptInterface
    fun triggerHaptic(type: String) {
        if (!guardOrigin()) return
        callbacks.onTriggerHaptic(type.take(24))
    }

    @JavascriptInterface
    fun openExternalUrl(url: String) {
        if (!guardOrigin()) return
        if (url.startsWith("https://")) {
            callbacks.onOpenExternalUrl(url.take(512))
        }
    }

    @JavascriptInterface
    fun shareVideo(title: String, url: String) {
        if (!guardOrigin()) return
        if (!url.startsWith("https://")) return
        callbacks.onShareVideo(title.take(200), url.take(300))
    }

    @JavascriptInterface
    fun setWindowBrightness(level: Float) {
        if (!guardOrigin()) return
        callbacks.onSetWindowBrightness(level.coerceIn(0.05f, 1.0f))
    }

    @JavascriptInterface
    fun setMediaVolume(level: Float) {
        if (!guardOrigin()) return
        callbacks.onSetMediaVolume(level.coerceIn(0.0f, 1.0f))
    }
}

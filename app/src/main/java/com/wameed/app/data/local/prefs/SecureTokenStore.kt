package com.wameed.app.data.local.prefs

import android.content.Context
import com.wameed.app.BuildConfig
import android.content.SharedPreferences
import androidx.security.crypto.EncryptedSharedPreferences
import androidx.security.crypto.MasterKey

/**
 * Stores sensitive credentials (OAuth Access Token, Refresh Token, Token Expiry,
 * OAuth Client ID, and YouTube Data API v3 Key) encrypted with Android Keystore (AES256-GCM).
 * Never logs or exports these secrets in backups.
 */
class SecureTokenStore(context: Context) {

    private val masterKey = MasterKey.Builder(context.applicationContext)
        .setKeyScheme(MasterKey.KeyScheme.AES256_GCM)
        .build()

    private val prefs: SharedPreferences = EncryptedSharedPreferences.create(
        context.applicationContext,
        "wameed_secure_vault",
        masterKey,
        EncryptedSharedPreferences.PrefKeyEncryptionScheme.AES256_SIV,
        EncryptedSharedPreferences.PrefValueEncryptionScheme.AES256_GCM
    )

    companion object {
        private const val KEY_OAUTH_ACCESS_TOKEN = "oauth_access_token"
        private const val KEY_OAUTH_REFRESH_TOKEN = "oauth_refresh_token"
        private const val KEY_OAUTH_EXPIRES_AT = "oauth_expires_at"
        private const val KEY_OAUTH_AUTH_STATE = "oauth_auth_state_json"
        private const val KEY_OAUTH_CLIENT_ID = "oauth_client_id"
        private const val KEY_YT_API_KEY = "yt_api_key"
    }

    fun saveYouTubeApiKey(apiKey: String) {
        val clean = apiKey.trim()
        if (clean.isEmpty()) {
            prefs.edit().remove(KEY_YT_API_KEY).apply()
        } else {
            prefs.edit().putString(KEY_YT_API_KEY, clean).apply()
        }
    }

    fun getYouTubeApiKey(): String {
        val stored = prefs.getString(KEY_YT_API_KEY, "") ?: ""
        if (stored.isNotBlank()) return stored
        val fallback = BuildConfig.DEFAULT_YT_API_KEY.trim()
        if (fallback.isNotBlank()) {
            saveYouTubeApiKey(fallback)
            return fallback
        }
        return ""
    }

    fun saveOAuthClientId(clientId: String) {
        prefs.edit().putString(KEY_OAUTH_CLIENT_ID, clientId.trim()).apply()
    }

    fun getOAuthClientId(): String = prefs.getString(KEY_OAUTH_CLIENT_ID, "") ?: ""

    fun saveOAuthTokens(accessToken: String, refreshToken: String?, expiresAtMillis: Long) {
        prefs.edit()
            .putString(KEY_OAUTH_ACCESS_TOKEN, accessToken)
            .apply {
                if (!refreshToken.isNullOrBlank()) {
                    putString(KEY_OAUTH_REFRESH_TOKEN, refreshToken)
                }
            }
            .putLong(KEY_OAUTH_EXPIRES_AT, expiresAtMillis)
            .apply()
    }

    fun getAccessToken(): String = prefs.getString(KEY_OAUTH_ACCESS_TOKEN, "") ?: ""

    fun getRefreshToken(): String = prefs.getString(KEY_OAUTH_REFRESH_TOKEN, "") ?: ""

    fun getTokenExpiresAt(): Long = prefs.getLong(KEY_OAUTH_EXPIRES_AT, 0L)

    fun saveAuthStateJson(json: String) {
        prefs.edit().putString(KEY_OAUTH_AUTH_STATE, json).apply()
    }

    fun getAuthStateJson(): String? = prefs.getString(KEY_OAUTH_AUTH_STATE, null)

    fun hasValidAccessToken(bufferMs: Long = 60_000L): Boolean {
        val token = getAccessToken()
        val exp = getTokenExpiresAt()
        return token.isNotBlank() && exp > System.currentTimeMillis() + bufferMs
    }

    fun clearOAuthSession() {
        prefs.edit()
            .remove(KEY_OAUTH_ACCESS_TOKEN)
            .remove(KEY_OAUTH_REFRESH_TOKEN)
            .remove(KEY_OAUTH_EXPIRES_AT)
            .remove(KEY_OAUTH_AUTH_STATE)
            .apply()
    }
}

package com.wameed.app.auth

import android.content.Context
import android.content.Intent
import android.net.Uri
import com.wameed.app.BuildConfig
import com.wameed.app.data.local.prefs.SecureTokenStore
import kotlinx.coroutines.suspendCancellableCoroutine
import net.openid.appauth.*
import kotlin.coroutines.resume

/**
 * Production Google OAuth 2.0 Authorization Code Flow + PKCE using AppAuth-Android
 * and Chrome Custom Tabs (never inside WebView, avoiding 403 disallowed_useragent).
 *
 * Scopes are strictly minimal: youtube.readonly (channel, subscriptions, liked videos).
 * No client secret is embedded in the APK (native Android PKCE public client).
 */
class GoogleOAuthManager(
    private val context: Context,
    private val tokenStore: SecureTokenStore
) {
    companion object {
        private val AUTH_ENDPOINT = Uri.parse("https://accounts.google.com/o/oauth2/v2/auth")
        private val TOKEN_ENDPOINT = Uri.parse("https://oauth2.googleapis.com/token")
        const val SCOPE_YOUTUBE_READONLY = "https://www.googleapis.com/auth/youtube.readonly"
    }

    private val authService = AuthorizationService(context.applicationContext)

    private val serviceConfig = AuthorizationServiceConfiguration(AUTH_ENDPOINT, TOKEN_ENDPOINT)

    fun resolveClientId(overrideClientId: String? = null): String {
        val candidate = overrideClientId?.trim().orEmpty()
        if (candidate.endsWith(".apps.googleusercontent.com")) {
            tokenStore.saveOAuthClientId(candidate)
            return candidate
        }
        val stored = tokenStore.getOAuthClientId()
        if (stored.endsWith(".apps.googleusercontent.com")) return stored
        return BuildConfig.OAUTH_CLIENT_ID
    }

    fun buildAuthorizationIntent(overrideClientId: String? = null): Intent? {
        val clientId = resolveClientId(overrideClientId)
        if (!clientId.endsWith(".apps.googleusercontent.com")) return null

        val redirectUri = Uri.parse(BuildConfig.OAUTH_REDIRECT_URI)
        val authRequest = AuthorizationRequest.Builder(
            serviceConfig,
            clientId,
            ResponseTypeValues.CODE,
            redirectUri
        )
            .setScopes(SCOPE_YOUTUBE_READONLY)
            .setPrompt("select_account consent")
            .setAdditionalParameters(mapOf("access_type" to "offline"))
            .build()

        return authService.getAuthorizationRequestIntent(authRequest)
    }

    suspend fun handleAuthorizationResponse(data: Intent): Result<String> {
        val response = AuthorizationResponse.fromIntent(data)
        val exception = AuthorizationException.fromIntent(data)

        if (exception != null || response == null) {
            return Result.failure(exception ?: IllegalStateException("OAuth canceled or failed"))
        }

        val authState = AuthState(response, null)
        return suspendCancellableCoroutine { cont ->
            val tokenRequest = response.createTokenExchangeRequest()
            authService.performTokenRequest(tokenRequest) { tokenResponse, tokenEx ->
                if (tokenEx != null || tokenResponse == null) {
                    if (cont.isActive) {
                        cont.resume(Result.failure(tokenEx ?: IllegalStateException("Token exchange failed")))
                    }
                    return@performTokenRequest
                }
                authState.update(tokenResponse, null)
                val accessToken = tokenResponse.accessToken.orEmpty()
                val refreshToken = tokenResponse.refreshToken
                val expiresAt = tokenResponse.accessTokenExpirationTime
                    ?: (System.currentTimeMillis() + 3500_000L)

                tokenStore.saveOAuthTokens(accessToken, refreshToken, expiresAt)
                tokenStore.saveAuthStateJson(authState.jsonSerializeString())

                if (cont.isActive) cont.resume(Result.success(accessToken))
            }
        }
    }

    /**
     * Returns a valid access token, automatically refreshing via the encrypted refresh_token
     * if the current access_token is expired or close to expiry.
     */
    suspend fun getFreshAccessToken(): String? {
        if (tokenStore.hasValidAccessToken()) {
            return tokenStore.getAccessToken()
        }
        val stateJson = tokenStore.getAuthStateJson() ?: return null
        val authState = try {
            AuthState.jsonDeserialize(stateJson)
        } catch (_: Exception) {
            return null
        }

        return suspendCancellableCoroutine { cont ->
            authState.performActionWithFreshTokens(authService) { accessToken, _, ex ->
                if (ex != null || accessToken.isNullOrBlank()) {
                    if (cont.isActive) cont.resume(null)
                } else {
                    val exp = authState.accessTokenExpirationTime
                        ?: (System.currentTimeMillis() + 3500_000L)
                    tokenStore.saveOAuthTokens(accessToken, authState.refreshToken, exp)
                    tokenStore.saveAuthStateJson(authState.jsonSerializeString())
                    if (cont.isActive) cont.resume(accessToken)
                }
            }
        }
    }

    fun signOut() {
        tokenStore.clearOAuthSession()
    }

    fun dispose() {
        authService.dispose()
    }
}

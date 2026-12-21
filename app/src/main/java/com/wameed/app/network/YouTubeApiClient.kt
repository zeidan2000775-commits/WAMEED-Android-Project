package com.wameed.app.network

import android.content.Context
import android.content.pm.PackageManager
import android.os.Build
import okhttp3.Cache
import okhttp3.OkHttpClient
import okhttp3.Request
import java.io.File
import java.security.MessageDigest
import java.util.concurrent.TimeUnit

/**
 * Production HTTPS-only OkHttp client for YouTube Data API v3 with:
 * - 15 MB HTTP disk cache to minimize redundant quota usage
 * - X-Android-Package & X-Android-Cert headers for Google Cloud Console Android App Key Restriction
 * - Explicit HTTP 403/429 Quota Exceeded detection
 * - Zero token/key logging
 */
class YouTubeApiClient(private val context: Context) {

    sealed class ApiResult {
        data class Success(val body: String, val fromCache: Boolean) : ApiResult()
        data class QuotaExceeded(val message: String) : ApiResult()
        data class Unauthorized(val message: String) : ApiResult()
        data class Failure(val code: Int, val message: String) : ApiResult()
    }

    private val signingSha1: String by lazy { computeAppSha1(context.applicationContext) }

    private val client: OkHttpClient = OkHttpClient.Builder()
        .cache(Cache(File(context.cacheDir, "wameed_yt_http_cache"), 15L * 1024L * 1024L))
        .connectTimeout(12, TimeUnit.SECONDS)
        .readTimeout(15, TimeUnit.SECONDS)
        .retryOnConnectionFailure(true)
        .build()

    fun executeGet(url: String, bearerToken: String? = null): ApiResult {
        if (!url.startsWith("https://www.googleapis.com/youtube/v3/")) {
            return ApiResult.Failure(400, "Blocked non-YouTube API URL")
        }
        val reqBuilder = Request.Builder()
            .url(url)
            .header("Accept", "application/json")
            .header("Cache-Control", "max-age=300")
            .header("X-Android-Package", context.packageName)

        if (signingSha1.isNotEmpty()) {
            reqBuilder.header("X-Android-Cert", signingSha1)
        }

        if (!bearerToken.isNullOrBlank()) {
            reqBuilder.header("Authorization", "Bearer $bearerToken")
        }

        return try {
            client.newCall(reqBuilder.build()).execute().use { resp ->
                val body = resp.body?.string().orEmpty()
                when {
                    resp.isSuccessful -> ApiResult.Success(body, resp.cacheResponse != null)
                    resp.code == 401 -> ApiResult.Unauthorized("OAuth token expired or revoked")
                    resp.code == 403 && body.contains("quotaExceeded", ignoreCase = true) ->
                        ApiResult.QuotaExceeded("YouTube Data API daily quota exceeded")
                    resp.code == 429 ->
                        ApiResult.QuotaExceeded("Too many YouTube API requests; please retry shortly")
                    else -> ApiResult.Failure(resp.code, "YouTube API HTTP ${resp.code}")
                }
            }
        } catch (e: Exception) {
            ApiResult.Failure(-1, e.localizedMessage ?: "Network error")
        }
    }

    @Suppress("DEPRECATION")
    private fun computeAppSha1(ctx: Context): String {
        return try {
            val pm = ctx.packageManager
            val sigBytes = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                val info = pm.getPackageInfo(ctx.packageName, PackageManager.GET_SIGNING_CERTIFICATES)
                info.signingInfo?.apkContentsSigners?.firstOrNull()?.toByteArray()
            } else {
                val info = pm.getPackageInfo(ctx.packageName, PackageManager.GET_SIGNATURES)
                info.signatures?.firstOrNull()?.toByteArray()
            } ?: return ""
            val digest = MessageDigest.getInstance("SHA-1").digest(sigBytes)
            digest.joinToString("") { "%02X".format(it) }
        } catch (_: Exception) {
            ""
        }
    }
}

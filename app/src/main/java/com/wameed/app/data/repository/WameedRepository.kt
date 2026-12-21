package com.wameed.app.data.repository

import com.google.gson.Gson
import com.google.gson.JsonArray
import com.google.gson.JsonObject
import com.google.gson.JsonParser
import com.wameed.app.data.local.db.*
import com.wameed.app.data.local.prefs.SecureTokenStore
import com.wameed.app.data.local.prefs.WameedPreferencesDataStore

data class SafeBackupPayload(
    val schemaVersion: Int = 3,
    val exportedAt: Long = System.currentTimeMillis(),
    val app: String = "WAMEED_ANDROID",
    val webStateJson: String = "",
    val watchHistory: List<WatchHistoryEntity> = emptyList(),
    val videoProgress: List<VideoProgressEntity> = emptyList(),
    val notes: List<TimestampNoteEntity> = emptyList(),
    val subscriptions: List<LocalSubscriptionEntity> = emptyList(),
    val queue: List<QueueItemEntity> = emptyList(),
    val playlists: List<LocalPlaylistEntity> = emptyList()
)

class WameedRepository(
    private val dao: WameedDao,
    private val prefs: WameedPreferencesDataStore,
    val secureStore: SecureTokenStore,
    private val gson: Gson = Gson()
) {
    companion object {
        /**
         * Determines whether a video is effectively finished (>= 96% watched or within last 10s
         * for videos longer than 30s) so re-opening it starts cleanly from 0:00.
         */
        fun isVideoCompleted(positionSeconds: Int, durationSeconds: Int): Boolean {
            if (durationSeconds <= 0) return false
            if (durationSeconds > 30 && positionSeconds >= durationSeconds - 10) return true
            return positionSeconds.toFloat() / durationSeconds.toFloat() >= 0.96f
        }

        /**
         * Returns the exact resume second (0 if completed or < 2 seconds).
         */
        fun computeResumeSeconds(progress: VideoProgressEntity?): Int {
            if (progress == null || progress.completed) return 0
            if (progress.positionSeconds < 2) return 0
            if (isVideoCompleted(progress.positionSeconds, progress.durationSeconds)) return 0
            return progress.positionSeconds
        }
    }

    suspend fun saveVideoProgress(
        videoId: String,
        positionSeconds: Int,
        durationSeconds: Int,
        title: String = "",
        channelName: String = ""
    ) {
        if (videoId.isBlank()) return
        val safePos = positionSeconds.coerceAtLeast(0)
        val safeDur = durationSeconds.coerceAtLeast(0)
        val completed = isVideoCompleted(safePos, safeDur)
        dao.upsertVideoProgress(
            VideoProgressEntity(
                videoId = videoId.trim(),
                positionSeconds = if (completed) 0 else safePos,
                durationSeconds = safeDur,
                title = title.take(240),
                channelName = channelName.take(120),
                completed = completed,
                updatedAt = System.currentTimeMillis()
            )
        )
    }

    suspend fun getResumeSeconds(videoId: String): Int {
        if (videoId.isBlank()) return 0
        return computeResumeSeconds(dao.getVideoProgress(videoId.trim()))
    }

    suspend fun getAllVideoProgressJson(): String {
        return gson.toJson(dao.getAllVideoProgress(2000))
    }

    suspend fun recordLocalWatch(
        videoId: String,
        title: String,
        channelName: String,
        watchedSeconds: Int,
        durationSeconds: Int
    ) {
        if (videoId.isBlank()) return
        dao.insertWatchHistory(
            WatchHistoryEntity(
                videoId = videoId.trim(),
                title = title.ifBlank { videoId },
                channelName = channelName.ifBlank { "YouTube" },
                watchedSeconds = watchedSeconds.coerceAtLeast(0),
                durationSeconds = durationSeconds.coerceAtLeast(0),
                watchedAt = System.currentTimeMillis(),
                source = WatchHistoryEntity.SOURCE_WAMEED_LOCAL
            )
        )
    }

    suspend fun importTakeoutWatchHistoryJson(rawJson: String): Int {
        val root = JsonParser.parseString(rawJson)
        if (!root.isJsonArray) return 0
        val arr: JsonArray = root.asJsonArray
        val entries = mutableListOf<WatchHistoryEntity>()
        val videoIdRegex = Regex("""[?&]v=([A-Za-z0-9_-]{11})""")

        for (el in arr) {
            if (!el.isJsonObject) continue
            val obj: JsonObject = el.asJsonObject
            val titleUrl = obj.get("titleUrl")?.asString ?: continue
            val match = videoIdRegex.find(titleUrl) ?: continue
            val vid = match.groupValues[1]
            val rawTitle = obj.get("title")?.asString ?: vid
            val cleanTitle = rawTitle
                .removePrefix("Watched ")
                .removePrefix("شاهدت ")
                .trim()
                .ifBlank { vid }
            val channel = try {
                obj.getAsJsonArray("subtitles")
                    ?.firstOrNull()?.asJsonObject
                    ?.get("name")?.asString ?: "YouTube"
            } catch (_: Exception) {
                "YouTube"
            }
            entries.add(
                WatchHistoryEntity(
                    videoId = vid,
                    title = cleanTitle,
                    channelName = channel,
                    source = WatchHistoryEntity.SOURCE_YOUTUBE_TAKEOUT,
                    watchedAt = System.currentTimeMillis()
                )
            )
            if (entries.size >= 2000) break
        }
        if (entries.isNotEmpty()) {
            dao.insertWatchHistoryBatch(entries)
        }
        return entries.size
    }

    suspend fun getWatchHistoryJson(sourceFilter: String? = null): String {
        val list = if (sourceFilter.isNullOrBlank()) {
            dao.getAllWatchHistory(500)
        } else {
            dao.getWatchHistoryBySource(sourceFilter, 500)
        }
        return gson.toJson(list)
    }

    suspend fun saveTimestampNote(note: TimestampNoteEntity) {
        dao.upsertNote(note)
    }

    suspend fun getAllNotesJson(): String = gson.toJson(dao.getAllNotes())

    suspend fun deleteNote(id: String) = dao.deleteNote(id)

    suspend fun saveWebStateSnapshot(json: String) {
        prefs.saveWebStateSnapshot(json)
    }

    suspend fun getWebStateSnapshot(): String = prefs.getWebStateSnapshot()

    suspend fun exportSafeBackupJson(currentWebStateJson: String): String {
        val sanitizedWebState = stripSecretsFromWebState(currentWebStateJson)
        val payload = SafeBackupPayload(
            webStateJson = sanitizedWebState,
            watchHistory = dao.getAllWatchHistory(2000),
            videoProgress = dao.getAllVideoProgress(2000),
            notes = dao.getAllNotes(),
            subscriptions = dao.getAllSubscriptions(),
            queue = dao.getQueue(),
            playlists = dao.getAllPlaylists()
        )
        return gson.toJson(payload)
    }

    suspend fun importSafeBackupJson(rawJson: String): Boolean {
        return try {
            val payload = gson.fromJson(rawJson, SafeBackupPayload::class.java) ?: return false
            if (payload.webStateJson.isNotBlank()) {
                prefs.saveWebStateSnapshot(stripSecretsFromWebState(payload.webStateJson))
            }
            if (payload.watchHistory.isNotEmpty()) {
                dao.insertWatchHistoryBatch(payload.watchHistory)
            }
            if (payload.videoProgress.isNotEmpty()) {
                dao.upsertVideoProgressBatch(payload.videoProgress)
            }
            if (payload.notes.isNotEmpty()) {
                dao.upsertNotes(payload.notes)
            }
            if (payload.subscriptions.isNotEmpty()) {
                dao.upsertSubscriptions(payload.subscriptions)
            }
            if (payload.queue.isNotEmpty()) {
                dao.clearQueue()
                dao.insertQueueItems(payload.queue)
            }
            if (payload.playlists.isNotEmpty()) {
                dao.upsertPlaylists(payload.playlists)
            }
            true
        } catch (_: Exception) {
            false
        }
    }

    private fun stripSecretsFromWebState(rawJson: String): String {
        if (rawJson.isBlank()) return ""
        return try {
            val obj = JsonParser.parseString(rawJson).asJsonObject
            obj.remove("ytApiKey")
            obj.remove("oauthAccessToken")
            obj.remove("oauthRefreshToken")
            gson.toJson(obj)
        } catch (_: Exception) {
            rawJson
        }
    }
}

package com.wameed.app.data.local.db

import androidx.room.Entity
import androidx.room.Index
import androidx.room.PrimaryKey

/**
 * Local Watch History record stored in Room.
 * Strictly separates WAMEED local watches from YouTube Takeout JSON imports
 * because YouTube Data API v3 does NOT expose a user's native Watch History.
 */
@Entity(
    tableName = "watch_history",
    indices = [
        Index(value = ["videoId"]),
        Index(value = ["source"]),
        Index(value = ["watchedAt"])
    ]
)
data class WatchHistoryEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val videoId: String,
    val title: String,
    val channelName: String,
    val channelId: String = "",
    val watchedSeconds: Int = 0,
    val durationSeconds: Int = 0,
    val watchedAt: Long = System.currentTimeMillis(),
    /** One of SOURCE_WAMEED_LOCAL or SOURCE_YOUTUBE_TAKEOUT */
    val source: String = SOURCE_WAMEED_LOCAL
) {
    companion object {
        const val SOURCE_WAMEED_LOCAL = "WAMEED_LOCAL"
        const val SOURCE_YOUTUBE_TAKEOUT = "YOUTUBE_TAKEOUT"
    }
}

/**
 * Permanent per-video playback position memory.
 * Remembers the exact second where the user left off across all sessions, restarts,
 * rotations, and backups.
 */
@Entity(
    tableName = "video_progress",
    indices = [Index(value = ["updatedAt"])]
)
data class VideoProgressEntity(
    @PrimaryKey val videoId: String,
    val positionSeconds: Int,
    val durationSeconds: Int,
    val title: String = "",
    val channelName: String = "",
    val completed: Boolean = false,
    val updatedAt: Long = System.currentTimeMillis()
)

@Entity(
    tableName = "timestamp_notes",
    indices = [Index(value = ["videoId"])]
)
data class TimestampNoteEntity(
    @PrimaryKey val id: String,
    val videoId: String,
    val videoTitle: String,
    val timestampSeconds: Int,
    val noteText: String,
    val createdAt: Long = System.currentTimeMillis()
)

@Entity(tableName = "local_subscriptions")
data class LocalSubscriptionEntity(
    @PrimaryKey val channelKey: String,
    val channelId: String = "",
    val channelTitle: String,
    val avatarUrl: String = "",
    /** LOCAL, TAKEOUT, or YOUTUBE_OAUTH */
    val source: String = "LOCAL",
    val addedAt: Long = System.currentTimeMillis()
)

@Entity(tableName = "playback_queue")
data class QueueItemEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val videoId: String,
    val title: String,
    val channelName: String,
    val position: Int
)

@Entity(tableName = "local_playlists")
data class LocalPlaylistEntity(
    @PrimaryKey val id: String,
    val name: String,
    val videoIdsJson: String,
    val updatedAt: Long = System.currentTimeMillis()
)

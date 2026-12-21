package com.wameed.app.data.local.db

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query

@Dao
interface WameedDao {
    // --- Watch History (Strict separation between WAMEED_LOCAL and YOUTUBE_TAKEOUT) ---
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertWatchHistory(entry: WatchHistoryEntity): Long

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertWatchHistoryBatch(entries: List<WatchHistoryEntity>)

    @Query("SELECT * FROM watch_history ORDER BY watchedAt DESC LIMIT :limit")
    suspend fun getAllWatchHistory(limit: Int = 500): List<WatchHistoryEntity>

    @Query("SELECT * FROM watch_history WHERE source = :source ORDER BY watchedAt DESC LIMIT :limit")
    suspend fun getWatchHistoryBySource(source: String, limit: Int = 500): List<WatchHistoryEntity>

    @Query("DELETE FROM watch_history WHERE source = :source")
    suspend fun clearWatchHistoryBySource(source: String)

    @Query("DELETE FROM watch_history")
    suspend fun clearAllWatchHistory()

    // --- Permanent Video Playback Resume Memory ---
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertVideoProgress(progress: VideoProgressEntity)

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertVideoProgressBatch(items: List<VideoProgressEntity>)

    @Query("SELECT * FROM video_progress WHERE videoId = :videoId LIMIT 1")
    suspend fun getVideoProgress(videoId: String): VideoProgressEntity?

    @Query("SELECT * FROM video_progress ORDER BY updatedAt DESC LIMIT :limit")
    suspend fun getAllVideoProgress(limit: Int = 2000): List<VideoProgressEntity>

    @Query("DELETE FROM video_progress WHERE videoId = :videoId")
    suspend fun deleteVideoProgress(videoId: String)

    // --- Timestamp Notes ---
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertNote(note: TimestampNoteEntity)

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertNotes(notes: List<TimestampNoteEntity>)

    @Query("SELECT * FROM timestamp_notes ORDER BY createdAt DESC")
    suspend fun getAllNotes(): List<TimestampNoteEntity>

    @Query("SELECT * FROM timestamp_notes WHERE videoId = :videoId ORDER BY timestampSeconds ASC")
    suspend fun getNotesForVideo(videoId: String): List<TimestampNoteEntity>

    @Query("DELETE FROM timestamp_notes WHERE id = :id")
    suspend fun deleteNote(id: String)

    // --- Local Subscriptions ---
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertSubscriptions(subs: List<LocalSubscriptionEntity>)

    @Query("SELECT * FROM local_subscriptions ORDER BY addedAt DESC")
    suspend fun getAllSubscriptions(): List<LocalSubscriptionEntity>

    @Query("DELETE FROM local_subscriptions WHERE channelKey = :channelKey")
    suspend fun deleteSubscription(channelKey: String)

    // --- Playback Queue ---
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertQueueItems(items: List<QueueItemEntity>)

    @Query("SELECT * FROM playback_queue ORDER BY position ASC")
    suspend fun getQueue(): List<QueueItemEntity>

    @Query("DELETE FROM playback_queue")
    suspend fun clearQueue()

    // --- Local Playlists ---
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertPlaylists(playlists: List<LocalPlaylistEntity>)

    @Query("SELECT * FROM local_playlists ORDER BY updatedAt DESC")
    suspend fun getAllPlaylists(): List<LocalPlaylistEntity>
}

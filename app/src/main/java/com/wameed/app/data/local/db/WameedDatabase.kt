package com.wameed.app.data.local.db

import android.content.Context
import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase

@Database(
    entities = [
        WatchHistoryEntity::class,
        VideoProgressEntity::class,
        TimestampNoteEntity::class,
        LocalSubscriptionEntity::class,
        QueueItemEntity::class,
        LocalPlaylistEntity::class
    ],
    version = 2,
    exportSchema = false
)
abstract class WameedDatabase : RoomDatabase() {
    abstract fun wameedDao(): WameedDao

    companion object {
        @Volatile
        private var INSTANCE: WameedDatabase? = null

        fun getInstance(context: Context): WameedDatabase {
            return INSTANCE ?: synchronized(this) {
                INSTANCE ?: Room.databaseBuilder(
                    context.applicationContext,
                    WameedDatabase::class.java,
                    "wameed_local.db"
                )
                    .fallbackToDestructiveMigration()
                    .build()
                    .also { INSTANCE = it }
            }
        }
    }
}

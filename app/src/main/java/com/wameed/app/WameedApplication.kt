package com.wameed.app

import android.app.Application
import com.wameed.app.data.local.db.WameedDatabase
import com.wameed.app.data.local.prefs.SecureTokenStore
import com.wameed.app.data.local.prefs.WameedPreferencesDataStore
import com.wameed.app.data.repository.WameedRepository
import com.wameed.app.network.YouTubeApiClient

class WameedApplication : Application() {

    lateinit var database: WameedDatabase
        private set

    lateinit var preferencesDataStore: WameedPreferencesDataStore
        private set

    lateinit var secureTokenStore: SecureTokenStore
        private set

    lateinit var youTubeApiClient: YouTubeApiClient
        private set

    lateinit var repository: WameedRepository
        private set

    override fun onCreate() {
        super.onCreate()
        database = WameedDatabase.getInstance(this)
        preferencesDataStore = WameedPreferencesDataStore(this)
        secureTokenStore = SecureTokenStore(this)
        youTubeApiClient = YouTubeApiClient(this)
        repository = WameedRepository(
            dao = database.wameedDao(),
            prefs = preferencesDataStore,
            secureStore = secureTokenStore
        )
    }
}

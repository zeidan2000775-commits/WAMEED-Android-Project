package com.wameed.app.data.local.prefs

import android.content.Context
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.map

private val Context.wameedDataStore: DataStore<Preferences> by preferencesDataStore(name = "wameed_prefs")

class WameedPreferencesDataStore(private val context: Context) {

    companion object {
        val KEY_THEME = stringPreferencesKey("theme")
        val KEY_LANGUAGE = stringPreferencesKey("language")
        val KEY_REGION_CODE = stringPreferencesKey("region_code")
        val KEY_REGION_MODE = stringPreferencesKey("region_mode")
        val KEY_WEB_STATE_SNAPSHOT = stringPreferencesKey("web_state_snapshot")
        val KEY_MIGRATED_FROM_WEB = booleanPreferencesKey("migrated_from_web_v1")
    }

    val themeFlow: Flow<String> = context.wameedDataStore.data.map { it[KEY_THEME] ?: "dark" }
    val languageFlow: Flow<String> = context.wameedDataStore.data.map { it[KEY_LANGUAGE] ?: "ar" }

    suspend fun saveWebStateSnapshot(json: String) {
        context.wameedDataStore.edit { prefs ->
            prefs[KEY_WEB_STATE_SNAPSHOT] = json
            prefs[KEY_MIGRATED_FROM_WEB] = true
        }
    }

    suspend fun getWebStateSnapshot(): String {
        return context.wameedDataStore.data.first()[KEY_WEB_STATE_SNAPSHOT] ?: ""
    }

    suspend fun saveRegion(code: String, mode: String) {
        context.wameedDataStore.edit { prefs ->
            prefs[KEY_REGION_CODE] = code
            prefs[KEY_REGION_MODE] = mode
        }
    }

    suspend fun getRegion(): Pair<String, String> {
        val data = context.wameedDataStore.data.first()
        return (data[KEY_REGION_CODE] ?: "") to (data[KEY_REGION_MODE] ?: "auto")
    }
}

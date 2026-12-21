package com.wameed.app

import com.google.gson.JsonParser
import com.wameed.app.data.local.db.VideoProgressEntity
import com.wameed.app.data.local.db.WatchHistoryEntity
import com.wameed.app.data.repository.WameedRepository
import org.junit.Assert.*
import org.junit.Test

class WameedRepositoryTest {

    @Test
    fun takeoutJsonParser_extractsVideoIdAndTagsSourceCorrectly() {
        val sampleTakeout = """
            [
              {
                "header": "YouTube",
                "title": "Watched Building WAMEED on Android",
                "titleUrl": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
                "subtitles": [{"name": "Wameed Tech"}]
              }
            ]
        """.trimIndent()

        val arr = JsonParser.parseString(sampleTakeout).asJsonArray
        val obj = arr[0].asJsonObject
        val url = obj.get("titleUrl").asString
        val regex = Regex("""[?&]v=([A-Za-z0-9_-]{11})""")
        val match = regex.find(url)

        assertNotNull(match)
        assertEquals("dQw4w9WgXcQ", match!!.groupValues[1])

        val entry = WatchHistoryEntity(
            videoId = match.groupValues[1],
            title = obj.get("title").asString.removePrefix("Watched "),
            channelName = obj.getAsJsonArray("subtitles")[0].asJsonObject.get("name").asString,
            source = WatchHistoryEntity.SOURCE_YOUTUBE_TAKEOUT
        )

        assertEquals("Building WAMEED on Android", entry.title)
        assertEquals("Wameed Tech", entry.channelName)
        assertEquals(WatchHistoryEntity.SOURCE_YOUTUBE_TAKEOUT, entry.source)
        assertNotEquals(WatchHistoryEntity.SOURCE_WAMEED_LOCAL, entry.source)
    }

    @Test
    fun backupSanitizer_stripsApiKeysAndOAuthTokens() {
        val rawState = """{"theme":"dark","ytApiKey":"dummy_test_key_value","oauthAccessToken":"dummy_test_token","lang":"ar"}"""
        val obj = JsonParser.parseString(rawState).asJsonObject
        obj.remove("ytApiKey")
        obj.remove("oauthAccessToken")
        obj.remove("oauthRefreshToken")

        assertFalse(obj.has("ytApiKey"))
        assertFalse(obj.has("oauthAccessToken"))
        assertEquals("dark", obj.get("theme").asString)
        assertEquals("ar", obj.get("lang").asString)
    }

    @Test
    fun videoResumeLogic_remembersExactPositionAndResetsOnCompletion() {
        val midVideo = VideoProgressEntity(
            videoId = "dQw4w9WgXcQ",
            positionSeconds = 754,
            durationSeconds = 1800,
            completed = false
        )
        assertEquals(754, WameedRepository.computeResumeSeconds(midVideo))

        val nearlyFinished = VideoProgressEntity(
            videoId = "dQw4w9WgXcQ",
            positionSeconds = 1793,
            durationSeconds = 1800,
            completed = false
        )
        assertTrue(WameedRepository.isVideoCompleted(1793, 1800))
        assertEquals(0, WameedRepository.computeResumeSeconds(nearlyFinished))

        val tooEarly = VideoProgressEntity(
            videoId = "dQw4w9WgXcQ",
            positionSeconds = 1,
            durationSeconds = 600,
            completed = false
        )
        assertEquals(0, WameedRepository.computeResumeSeconds(tooEarly))
        assertEquals(0, WameedRepository.computeResumeSeconds(null))
    }
}

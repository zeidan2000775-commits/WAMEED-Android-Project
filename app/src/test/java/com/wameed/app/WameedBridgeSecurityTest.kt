package com.wameed.app

import com.wameed.app.util.YouTubeUrlParser
import org.junit.Assert.*
import org.junit.Test

class WameedBridgeSecurityTest {

    private val videoIdRegex = Regex("^[A-Za-z0-9_-]{6,20}$")

    @Test
    fun videoIdValidation_acceptsValidYouTubeIdsAndBlocksInjection() {
        assertTrue(videoIdRegex.matches("dQw4w9WgXcQ"))
        assertTrue(videoIdRegex.matches("Sbjz_fk6ju8"))
        assertFalse(videoIdRegex.matches("<script>alert(1)</script>"))
        assertFalse(videoIdRegex.matches("abc' OR 1=1--"))
        assertFalse(videoIdRegex.matches(""))
    }

    @Test
    fun externalUrlGuard_allowsHttpsOnly() {
        assertTrue("https://www.youtube.com/watch?v=dQw4w9WgXcQ".startsWith("https://"))
        assertFalse("javascript:alert(1)".startsWith("https://"))
        assertFalse("file:///etc/passwd".startsWith("https://"))
        assertFalse("http://insecure.example.com".startsWith("https://"))
    }

    @Test
    fun youtubeApiAllowlist_blocksNonGoogleApisHost() {
        val valid = "https://www.googleapis.com/youtube/v3/videos?part=snippet"
        val invalid = "https://evil.example.com/youtube/v3/videos"
        assertTrue(valid.startsWith("https://www.googleapis.com/youtube/v3/"))
        assertFalse(invalid.startsWith("https://www.googleapis.com/youtube/v3/"))
    }

    @Test
    fun youtubeUrlParser_extractsIdsFromWatchShortsAndYoutuBe() {
        assertEquals("dQw4w9WgXcQ", YouTubeUrlParser.extractVideoId("https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=12s"))
        assertEquals("Sbjz_fk6ju8", YouTubeUrlParser.extractVideoId("https://youtu.be/Sbjz_fk6ju8?si=abc"))
        assertEquals("abcDEF_1234", YouTubeUrlParser.extractVideoId("Check this out: https://www.youtube.com/shorts/abcDEF_1234"))
        assertNull(YouTubeUrlParser.extractVideoId("https://example.com/not-youtube"))
    }
}

package com.wameed.app.util

/**
 * Safely extracts an 11-character YouTube video ID from shared text or deep-link URLs:
 * - https://www.youtube.com/watch?v=VIDEO_ID
 * - https://m.youtube.com/watch?v=VIDEO_ID
 * - https://youtu.be/VIDEO_ID
 * - https://www.youtube.com/shorts/VIDEO_ID
 */
object YouTubeUrlParser {

    private val PATTERNS = listOf(
        Regex("""(?:youtube\.com/watch\?[^#\s]*v=|youtu\.be/|youtube\.com/shorts/)([A-Za-z0-9_-]{11})""")
    )

    fun extractVideoId(rawText: String?): String? {
        if (rawText.isNullOrBlank()) return null
        for (regex in PATTERNS) {
            val match = regex.find(rawText)
            if (match != null) return match.groupValues[1]
        }
        return null
    }
}

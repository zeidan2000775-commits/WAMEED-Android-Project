package com.wameed.app.ui.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import com.wameed.app.data.repository.WameedRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

data class WameedUiState(
    val isOnline: Boolean = true,
    val isPlayingVideo: Boolean = false,
    val activeVideoId: String = "",
    val activeVideoTitle: String = "",
    val isFullscreen: Boolean = false,
    val isInPiP: Boolean = false
)

class MainViewModel(val repository: WameedRepository) : ViewModel() {

    private val _uiState = MutableStateFlow(WameedUiState())
    val uiState: StateFlow<WameedUiState> = _uiState.asStateFlow()

    fun updateNetworkStatus(online: Boolean) {
        _uiState.value = _uiState.value.copy(isOnline = online)
    }

    fun updatePlayback(isPlaying: Boolean, videoId: String, title: String) {
        _uiState.value = _uiState.value.copy(
            isPlayingVideo = isPlaying,
            activeVideoId = videoId,
            activeVideoTitle = title
        )
    }

    fun updateFullscreen(fullscreen: Boolean) {
        _uiState.value = _uiState.value.copy(isFullscreen = fullscreen)
    }

    fun updatePiP(inPiP: Boolean) {
        _uiState.value = _uiState.value.copy(isInPiP = inPiP)
    }

    class Factory(private val repository: WameedRepository) : ViewModelProvider.Factory {
        @Suppress("UNCHECKED_CAST")
        override fun <T : ViewModel> create(modelClass: Class<T>): T {
            return MainViewModel(repository) as T
        }
    }
}

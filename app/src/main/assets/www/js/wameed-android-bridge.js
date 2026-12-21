/* ==========================================================================
   WAMEED — Android Native Bridge Integration (Phases 2–5)
   Connects WAMEED's preserved web UI to Kotlin AndroidX services:
   - Android Keystore (API Key & OAuth Tokens)
   - AppAuth + Chrome Custom Tabs OAuth 2.0 PKCE (replaces WebView-blocked GIS)
   - Room Database (Local Watch History + Takeout Import + Timestamp Notes)
   - Jetpack DataStore (Preferences & State Persistence)
   - Android Back Button Hierarchy, PiP, Fullscreen Landscape Lock, AudioFocus
   - Offline NetworkMonitor, Local Region Detection, SAF Backup/Restore
   ========================================================================== */

(function initWameedAndroidBridge() {
  const nativeApi = window.WameedAndroid;
  const isAndroid = Boolean(nativeApi && typeof nativeApi.isNativeAndroid === 'function' && nativeApi.isNativeAndroid());

  let isFullscreenActive = false;
  let lastNotifiedPlaying = null;

  
  // --- 0. Permanent Video Playback Resume Engine (Room SQLite + localStorage Mirror) ---
  const RESUME_LS_KEY = 'wameed_resume_memory_v1';
  let resumeCache = {};
  try {
    resumeCache = JSON.parse(localStorage.getItem(RESUME_LS_KEY) || '{}') || {};
  } catch (_) {
    resumeCache = {};
  }

  function hydrateResumeFromRoom() {
    if (!isAndroid || typeof nativeApi.getAllVideoProgressJson !== 'function') return;
    try {
      const rows = JSON.parse(nativeApi.getAllVideoProgressJson() || '[]');
      if (Array.isArray(rows)) {
        rows.forEach((r) => {
          if (!r || !r.videoId) return;
          resumeCache[r.videoId] = {
            time: r.completed ? 0 : Math.floor(r.positionSeconds || 0),
            duration: Math.floor(r.durationSeconds || 0),
            completed: Boolean(r.completed),
            updatedAt: r.updatedAt || Date.now()
          };
          if (window.state && window.state.continueMap && !r.completed && r.positionSeconds >= 2) {
            window.state.continueMap[r.videoId] = {
              time: Math.floor(r.positionSeconds),
              duration: Math.floor(r.durationSeconds || 0),
              titleAr: r.title || r.videoId,
              titleEn: r.title || r.videoId,
              channel: r.channelName || 'YouTube',
              updatedAt: r.updatedAt || Date.now()
            };
          }
        });
        try { localStorage.setItem(RESUME_LS_KEY, JSON.stringify(resumeCache)); } catch (_) {}
      }
    } catch (_) {}
  }

  function getResumeSeconds(videoId) {
    if (!videoId) return 0;
    if (isAndroid && typeof nativeApi.getVideoProgressSeconds === 'function') {
      try {
        const sec = Number(nativeApi.getVideoProgressSeconds(String(videoId))) || 0;
        if (sec >= 2) return Math.floor(sec);
      } catch (_) {}
    }
    const rec = resumeCache[videoId] || (window.state && window.state.continueMap && window.state.continueMap[videoId]);
    if (!rec || rec.completed) return 0;
    const pos = Math.floor(rec.time || 0);
    const dur = Math.floor(rec.duration || 0);
    if (pos < 2) return 0;
    if (dur > 30 && pos >= dur - 10) return 0;
    if (dur > 0 && pos / dur >= 0.96) return 0;
    return pos;
  }

  function saveProgress(videoId, posSec, durSec) {
    if (!videoId || posSec < 2) return;
    const pos = Math.floor(posSec);
    const dur = Math.floor(durSec || 0);
    const completed = (dur > 30 && pos >= dur - 10) || (dur > 0 && pos / dur >= 0.96);
    const vObj = (window.state && window.state.videos || []).find((v) => v.id === videoId);
    const title = vObj ? (vObj.titleAr || vObj.titleEn || videoId) : videoId;
    const channel = vObj ? (vObj.channel || 'YouTube') : 'YouTube';

    resumeCache[videoId] = { time: completed ? 0 : pos, duration: dur, completed, updatedAt: Date.now() };
    try { localStorage.setItem(RESUME_LS_KEY, JSON.stringify(resumeCache)); } catch (_) {}

    if (window.state && window.state.continueMap) {
      if (completed) {
        delete window.state.continueMap[videoId];
      } else {
        window.state.continueMap[videoId] = {
          time: pos,
          duration: dur,
          titleAr: title,
          titleEn: title,
          channel,
          updatedAt: Date.now()
        };
      }
    }

    if (isAndroid && typeof nativeApi.saveVideoProgress === 'function') {
      try {
        nativeApi.saveVideoProgress(String(videoId), pos, dur, String(title), String(channel));
      } catch (_) {}
    }
  }

  function flushNow() {
    try {
      if (!window.state || !window.state.currentVideoId) return;
      if (typeof window.ytPlayer !== 'undefined' && window.ytPlayer && typeof window.ytPlayer.getCurrentTime === 'function') {
        const cur = window.ytPlayer.getCurrentTime() || 0;
        const dur = window.ytPlayer.getDuration() || 0;
        if (cur >= 2) {
          saveProgress(window.state.currentVideoId, cur, dur);
        }
      }
    } catch (_) {}
  }

  function markCompleted(videoId) {
    if (!videoId) return;
    resumeCache[videoId] = { time: 0, duration: 0, completed: true, updatedAt: Date.now() };
    try { localStorage.setItem(RESUME_LS_KEY, JSON.stringify(resumeCache)); } catch (_) {}
    if (window.state && window.state.continueMap) delete window.state.continueMap[videoId];
    if (isAndroid && typeof nativeApi.saveVideoProgress === 'function') {
      try { nativeApi.saveVideoProgress(String(videoId), 100, 100, '', ''); } catch (_) {}
    }
  }

  window.WameedResume = {
    getResumeSeconds,
    saveProgress,
    flushNow,
    markCompleted,
    hydrateResumeFromRoom
  };

  // Flush automatically every 2 seconds during playback + on pagehide/visibilitychange/seek
  setInterval(() => {
    if (window.state && window.state.isPlaying) flushNow();
  }, 2000);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushNow();
  });
  window.addEventListener('pagehide', flushNow);
  window.addEventListener('beforeunload', flushNow);
  hydrateResumeFromRoom();

  // --- 1. Offline Status Banner ---
  function ensureOfflineBar() {
    let bar = document.getElementById('wmAndroidOfflineBar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'wmAndroidOfflineBar';
      bar.setAttribute('role', 'status');
      bar.setAttribute('aria-live', 'polite');
      bar.textContent = 'وضع عدم الاتصال — يمكنك تصفح المكتبة والملاحظات والسجل المحلي';
      document.body.appendChild(bar);
    }
    return bar;
  }

  window.addEventListener('wameed-network-status', (ev) => {
    const online = ev && ev.detail ? Boolean(ev.detail.online) : navigator.onLine;
    const bar = ensureOfflineBar();
    bar.classList.toggle('visible', !online);
  });

  // --- 2. Android Hardware/Gesture Back Button Hierarchy ---
  const MODAL_IDS = [
    'wmGlassSelectModal',
    'accountProfileModal',
    'commandPaletteModal',
    'studyStudioModal',
    'fullHistoryModal',
    'sleepTimerSheet',
    'videoMenuSheet',
    'feedCommentsSheet',
    'commenterCardModal',
    'allSubsModal',
    'subBellSheet',
    'shortsCommentsModal',
    'urlModal',
    'accountModal',
    'settingsWindowOverlay',
    'controlCenterOverlay',
    'playerSettingsSheet'
  ];

  function handleBackPress() {
    // 1) Close topmost open modal/sheet
    for (let i = 0; i < MODAL_IDS.length; i++) {
      const el = document.getElementById(MODAL_IDS[i]);
      if (el && !el.classList.contains('hidden') && getComputedStyle(el).display !== 'none') {
        el.classList.add('hidden');
        return true;
      }
    }

    // 2) Exit fullscreen player if active
    if (isFullscreenActive) {
      isFullscreenActive = false;
      if (isAndroid) nativeApi.setFullscreen(false, false);
      return true;
    }

    // 3) Minimize Watch view into Mini Player
    const watchSec = document.getElementById('view-watch');
    if (watchSec && !watchSec.classList.contains('hidden')) {
      const minBtn = document.getElementById('minimizeWatchBtn') || document.getElementById('hudMinimizeBtn');
      if (minBtn) {
        minBtn.click();
        return true;
      }
      if (typeof window.setView === 'function') {
        window.setView('home');
        return true;
      }
    }

    // 4) Return to Home from any secondary tab
    const homeSec = document.getElementById('view-home');
    if (homeSec && homeSec.classList.contains('hidden') && typeof window.setView === 'function') {
      window.setView('home');
      return true;
    }

    // 5) Not handled -> Kotlin shows double-back exit confirmation
    return false;
  }

  window.WameedBridge = {
    handleBackPress,
    isAndroid
  };

  if (!isAndroid) return;

  // --- 3. Hydrate API Key securely from Android Keystore & migrate legacy localStorage key ---
  try {
    const legacyKey = (localStorage.getItem('wameed_yt_api_key') || localStorage.getItem('wameed_yt_api_key_v1') || '').trim();
    const vaultKey = (nativeApi.getApiKey() || '').trim();
    if (!vaultKey && legacyKey) {
      nativeApi.saveApiKey(legacyKey);
    }
    const activeKey = vaultKey || legacyKey;
    if (activeKey && typeof window.state === 'object' && window.state) {
      window.state.ytApiKey = activeKey;
    }
    // Remove plaintext API key from localStorage once secured in Android Keystore
    if (vaultKey) {
      localStorage.removeItem('wameed_yt_api_key');
      localStorage.removeItem('wameed_yt_api_key_v1');
    }
  } catch (_) {}

  // Intercept localStorage.setItem for API key so Settings UI automatically writes to Android Keystore
  const origSetItem = Storage.prototype.setItem;
  const origGetItem = Storage.prototype.getItem;
  Storage.prototype.setItem = function (k, v) {
    if (k === 'wameed_yt_api_key' || k === 'wameed_yt_api_key_v1') {
      try {
        nativeApi.saveApiKey(String(v || ''));
        if (typeof window.state === 'object' && window.state) {
          window.state.ytApiKey = String(v || '');
        }
      } catch (_) {}
      return;
    }
    return origSetItem.call(this, k, v);
  };
  Storage.prototype.getItem = function (k) {
    if (k === 'wameed_yt_api_key' || k === 'wameed_yt_api_key_v1') {
      try {
        return nativeApi.getApiKey() || '';
      } catch (_) {
        return '';
      }
    }
    return origGetItem.call(this, k);
  };

  // --- 4. Native Region Detection (Zero IP tracker leakage) ---
  try {
    const deviceRegion = nativeApi.getDeviceRegionCode();
    if (deviceRegion && !localStorage.getItem('wameed_region')) {
      origSetItem.call(localStorage, 'wameed_region', deviceRegion);
      origSetItem.call(localStorage, 'wameed_region_source', 'android-locale');
    }
  } catch (_) {}

  // --- 5. Native Google OAuth 2.0 (AppAuth + Chrome Custom Tabs PKCE) ---
  async function syncYouTubeAccountWithToken(accessToken) {
    if (!accessToken) return;
    const headers = { Authorization: 'Bearer ' + accessToken };
    const statusEl = document.getElementById('googleOAuthStatus');
    try {
      if (statusEl) statusEl.textContent = 'جاري مزامنة قناتك واشتراكاتك وإعجاباتك من YouTube...';

      // 1) Channel Profile
      const chRes = await fetch('https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true', { headers });
      const chData = await chRes.json();
      const ch = chData.items && chData.items[0];
      if (ch && window.state) {
        window.state.googleProfile = { id: ch.id, name: ch.snippet.title };
        const topName = document.getElementById('topAccountName');
        const topAv = document.getElementById('topAccountAvatar');
        if (topName) topName.textContent = ch.snippet.title;
        if (topAv) topAv.textContent = ch.snippet.title.charAt(0);
      }

      // 2) Paginated Subscriptions (up to 3 pages = 150 channels)
      const subNames = [];
      let nextPageToken = '';
      for (let page = 0; page < 3; page++) {
        const pageParam = nextPageToken ? '&pageToken=' + encodeURIComponent(nextPageToken) : '';
        const subRes = await fetch(
          'https://www.googleapis.com/youtube/v3/subscriptions?part=snippet&mine=true&maxResults=50' + pageParam,
          { headers }
        );
        const subData = await subRes.json();
        (subData.items || []).forEach((item) => {
          const title = item.snippet && item.snippet.title;
          if (title) subNames.push(title);
        });
        nextPageToken = subData.nextPageToken || '';
        if (!nextPageToken) break;
      }
      if (subNames.length && window.state) {
        window.state.subscribedChannels = [...new Set([...subNames, ...(window.state.subscribedChannels || [])])];
      }

      // 3) Liked Videos
      const likeRes = await fetch('https://www.googleapis.com/youtube/v3/videos?part=snippet&myRating=like&maxResults=25', { headers });
      const likeData = await likeRes.json();
      if (window.state) {
        (likeData.items || []).forEach((it) => {
          if (!window.state.videos.some((v) => v.id === it.id)) {
            window.state.videos.unshift({
              id: it.id,
              titleAr: it.snippet.title,
              titleEn: it.snippet.title,
              channel: it.snippet.channelTitle,
              channelShort: (it.snippet.channelTitle || 'YT').slice(0, 2),
              category: 'custom',
              duration: 'HD',
              publishedAr: 'من إعجابات حسابك في YouTube',
              publishedEn: 'Liked on your YouTube'
            });
          }
          if (!window.state.likedIds.includes(it.id)) {
            window.state.likedIds.unshift(it.id);
          }
        });
      }

      if (typeof window.savePrefs === 'function') window.savePrefs();
      if (typeof window.renderAll === 'function') window.renderAll(false);
      if (statusEl) {
        statusEl.textContent = `تم الربط بنجاح عبر OAuth الآمن (${subNames.length} اشتراك). ملاحظة: سجل المشاهدة الأصلي غير متاح في YouTube API ويُحفظ محلياً في وَمِيض أو عبر Takeout.`;
      }
      if (typeof window.showToast === 'function') {
        window.showToast('تم ربط حساب Google / YouTube بنجاح');
      }
    } catch (err) {
      if (statusEl) statusEl.textContent = 'تعذّر مزامنة بيانات YouTube: ' + (err.message || err);
    }
  }

  window.addEventListener('wameed-oauth-success', (ev) => {
    const token = ev && ev.detail ? ev.detail.accessToken : '';
    syncYouTubeAccountWithToken(token);
  });

  window.addEventListener('wameed-oauth-token', (ev) => {
    const token = ev && ev.detail ? ev.detail.accessToken : '';
    if (token && window.state) window.state.oauthAccessToken = token;
  });

  window.addEventListener('wameed-oauth-error', (ev) => {
    const msg = (ev && ev.detail && ev.detail.message) || 'تعذّر تسجيل الدخول عبر Google';
    const statusEl = document.getElementById('googleOAuthStatus');
    if (statusEl) statusEl.textContent = msg;
    if (typeof window.showToast === 'function') window.showToast(msg);
  });

  // Override WebView-blocked GIS click handler in capture phase
  document.addEventListener('click', (e) => {
    const oauthBtn = e.target && e.target.closest ? e.target.closest('#googleOAuthSignInBtn') : null;
    if (oauthBtn) {
      e.preventDefault();
      e.stopImmediatePropagation();
      const cidInp = document.getElementById('googleClientIdInput');
      const clientId = cidInp ? cidInp.value.trim() : '';
      nativeApi.startGoogleOAuth(clientId);
      return;
    }

    // Native Fullscreen + Landscape Lock
    const fsBtn = e.target && e.target.closest ? e.target.closest('#hudFullscreenBtn') : null;
    if (fsBtn) {
      e.preventDefault();
      e.stopImmediatePropagation();
      isFullscreenActive = !isFullscreenActive;
      nativeApi.setFullscreen(isFullscreenActive, isFullscreenActive);
      nativeApi.triggerHaptic('tick');
      return;
    }

    // Native SAF Backup Export
    const expBtn = e.target && e.target.closest ? e.target.closest('#exportBackupBtn, #v16ExportBtn') : null;
    if (expBtn) {
      e.preventDefault();
      e.stopImmediatePropagation();
      const safeState = Object.assign({}, window.state || {}, { ytApiKey: '', oauthAccessToken: '' });
      nativeApi.exportBackup(JSON.stringify(safeState));
      return;
    }

    // Subtle haptic on Bottom Dock switch
    const dockBtn = e.target && e.target.closest ? e.target.closest('#waterDock button') : null;
    if (dockBtn) {
      nativeApi.triggerHaptic('tick');
    }
  }, true);

  // --- 6. Inject Native Picture-in-Picture (PiP) Button into Player HUD ---
  function injectPiPButton() {
    const fsBtn = document.getElementById('hudFullscreenBtn');
    if (!fsBtn || document.getElementById('hudAndroidPipBtn')) return;
    const pipBtn = document.createElement('button');
    pipBtn.id = 'hudAndroidPipBtn';
    pipBtn.type = 'button';
    pipBtn.className = fsBtn.className;
    pipBtn.title = 'صورة داخل صورة (PiP)';
    pipBtn.setAttribute('aria-label', 'Picture in Picture');
    pipBtn.textContent = 'PiP';
    pipBtn.style.fontSize = '11px';
    pipBtn.style.fontWeight = '700';
    pipBtn.style.padding = '0 8px';
    pipBtn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      nativeApi.triggerHaptic('confirm');
      nativeApi.enterPictureInPicture();
    });
    fsBtn.parentElement.insertBefore(pipBtn, fsBtn);
  }

  window.addEventListener('wameed-pip-changed', (ev) => {
    const inPiP = Boolean(ev && ev.detail && ev.detail.inPiP);
    document.body.classList.toggle('wm-android-pip', inPiP);
  });

  // Pause video cleanly if Android AudioFocus is lost (incoming call / other media)
  window.addEventListener('wameed-audio-focus-lost', () => {
    try {
      if (typeof window.ytPlayer !== 'undefined' && window.ytPlayer && typeof window.ytPlayer.pauseVideo === 'function') {
        window.ytPlayer.pauseVideo();
      }
    } catch (_) {}
  });

  
  // Handle PiP RemoteAction Play/Pause & MediaSessionCompat hardware buttons
  window.addEventListener('wameed-media-toggle-play', () => {
    try {
      if (typeof window.ytPlayer !== 'undefined' && window.ytPlayer) {
        if (window.state && window.state.isPlaying) window.ytPlayer.pauseVideo();
        else window.ytPlayer.playVideo();
      }
    } catch (_) {}
  });

  window.addEventListener('wameed-media-command', (ev) => {
    const cmd = ev && ev.detail ? ev.detail.cmd : '';
    try {
      if (typeof window.ytPlayer !== 'undefined' && window.ytPlayer) {
        if (cmd === 'play') window.ytPlayer.playVideo();
        else if (cmd === 'pause') window.ytPlayer.pauseVideo();
      }
    } catch (_) {}
  });

  // --- 7. Honest Watch History Source Banner + Room Local Watch Recording ---
  function injectHistoryHonestyBanner() {
    const libGrid = document.getElementById('libraryGrid');
    if (!libGrid || document.getElementById('wmHistorySourceBanner')) return;
    const banner = document.createElement('div');
    banner.id = 'wmHistorySourceBanner';
    banner.className = 'wm-history-source-banner';
    banner.innerHTML =
      '<span class="wm-history-badge-local">سجل وَمِيض المحلي</span> ' +
      '<span class="wm-history-badge-takeout">مستورد من YouTube Takeout</span><br/>' +
      'لا توفر واجهة YouTube Data API الرسمية وصولاً لسجل المشاهدة الأصلي للحساب؛ لذلك يُسجّل وَمِيض مشاهداتك هنا محلياً مع دعم استيراد سجل YouTube عبر ملف <code>watch-history.json</code> من Google Takeout بتمييز واضح بين المصدرين.';
    libGrid.parentElement.insertBefore(banner, libGrid);
  }

  // Hook playVideo to log local WAMEED watches into Room DB
  if (typeof window.playVideo === 'function') {
    const origPlay = window.playVideo;
    window.playVideo = function (vidId, openView) {
      try { flushNow(); } catch (_) {}
      const res = origPlay.apply(this, arguments);
      try {
        const vObj = (window.state && window.state.videos || []).find((v) => v.id === vidId);
        nativeApi.recordLocalWatch(
          String(vidId || ''),
          vObj ? (vObj.titleAr || vObj.titleEn || vidId) : String(vidId || ''),
          vObj ? (vObj.channel || 'YouTube') : 'YouTube',
          0,
          0
        );
      } catch (_) {}
      return res;
    };
  }

  // Sync DataStore snapshot whenever savePrefs runs
  if (typeof window.savePrefs === 'function') {
    const origSavePrefs = window.savePrefs;
    window.savePrefs = function () {
      const res = origSavePrefs.apply(this, arguments);
      try {
        if (window.state) {
          const safeState = Object.assign({}, window.state, { ytApiKey: '', oauthAccessToken: '' });
          nativeApi.syncWebStateSnapshot(JSON.stringify(safeState));
        }
      } catch (_) {}
      return res;
    };
  }

  // Lightweight playback state sync to Kotlin (PiP auto-enter & AudioFocus)
  let playbackPollHandle = null;
  function startPlaybackSync() {
    if (playbackPollHandle) return;
    playbackPollHandle = setInterval(() => {
      if (!window.state) return;
      const playing = Boolean(window.state.isPlaying);
      if (playing !== lastNotifiedPlaying) {
        lastNotifiedPlaying = playing;
        const vidId = String(window.state.currentVideoId || '');
        const vObj = (window.state.videos || []).find((v) => v.id === vidId);
        const title = vObj ? (vObj.titleAr || vObj.titleEn || vidId) : vidId;
        nativeApi.notifyPlaybackState(playing, vidId, title);
      }
    }, 1000);
  }

  window.addEventListener('wameed-lifecycle', (ev) => {
    const st = ev && ev.detail ? ev.detail.state : '';
    if (st === 'paused' && playbackPollHandle) {
      clearInterval(playbackPollHandle);
      playbackPollHandle = null;
    } else if (st === 'resumed') {
      startPlaybackSync();
    }
  });

  
  // --- 8. Deep Links, Share-to-WAMEED, App Shortcuts & Battery Saver ---
  window.addEventListener('wameed-open-video-id', (ev) => {
    const vid = ev && ev.detail ? ev.detail.videoId : '';
    if (vid && typeof window.playVideo === 'function') {
      window.playVideo(vid, true);
      if (typeof window.showToast === 'function') window.showToast('تم فتح الفيديو في وَمِيض');
    }
  });

  window.addEventListener('wameed-open-tab', (ev) => {
    const tab = ev && ev.detail ? ev.detail.tab : '';
    if (tab && typeof window.setView === 'function') {
      window.setView(tab);
    }
  });

  window.addEventListener('wameed-power-save', (ev) => {
    const enabled = Boolean(ev && ev.detail && ev.detail.enabled);
    document.body.classList.toggle('wm-power-save', enabled);
  });

  // Expose native Android Share Sheet helper for share buttons
  window.wameedNativeShare = function (title, videoId) {
    if (isAndroid && typeof nativeApi.shareVideo === 'function') {
      nativeApi.shareVideo(String(title || 'WAMEED'), 'https://youtu.be/' + String(videoId || ''));
      return true;
    }
    return false;
  };

  // Initialize once DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      injectPiPButton();
      injectHistoryHonestyBanner();
      startPlaybackSync();
    });
  } else {
    injectPiPButton();
    injectHistoryHonestyBanner();
    startPlaybackSync();
  }
})();

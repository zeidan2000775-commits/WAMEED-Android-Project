/* ==========================================================================
   WAMEED — Offline Runtime Resilience Shim
   Prevents runtime crashes when offline (if external Lucide CDN or YouTube
   IFrame API script cannot load) and provides clean fallback SVG icons.
   ========================================================================== */
(function initWameedOfflineShim() {
  if (!window.lucide) {
    window.lucide = {
      createIcons: function () {
        // Lightweight offline fallback: render subtle minimal dots/chevrons for missing icon nodes
        document.querySelectorAll('[data-lucide]').forEach(function (el) {
          if (el.querySelector('svg') || el.dataset.wmFallbackDone) return;
          el.dataset.wmFallbackDone = '1';
          el.innerHTML =
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<circle cx="12" cy="12" r="4"></circle></svg>';
        });
      }
    };
  }

  // Global safe HTML escaper available to all WAMEED modules
  if (typeof window.wmSafeEsc !== 'function') {
    window.wmSafeEsc = function (str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    };
  }
})();

try {
  var ua = navigator.userAgent || navigator.vendor || window.opera || '';
  if (/FBAN|FBAV|FB_IAB|FB4A|FBIOS|Instagram|Barcelon/i.test(ua)) {
    document.documentElement.classList.add('in-app-browser');
  }
} catch {
  // Ignore errors in unsupported environments
}
try {
  window.addEventListener('beforeinstallprompt', function(event) {
    event.preventDefault();
    window.__pwaDeferredPrompt = event;
    window.dispatchEvent(new CustomEvent('hc:pwa-prompt-available'));
  });
  window.addEventListener('appinstalled', function() {
    window.__pwaDeferredPrompt = null;
    try {
      localStorage.setItem('hc_app_installed', 'true');
    } catch {
      // Storage unavailable or disabled
    }
    window.dispatchEvent(new CustomEvent('hc:pwa-installed'));
  });
} catch {
  // Event listener registration fallback
}

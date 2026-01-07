// YouTube Shorts Blocker - Content Script

const DEFAULT_SETTINGS = {
  enabled: true,
  hideHome: true,
  hideSidebar: true,
  hideSearch: true,
  hideRecommendations: true,
  hideSubscriptions: true,
  hideTabs: true
};

const CLASS_MAP = {
  hideHome: 'ysb-hide-home',
  hideSidebar: 'ysb-hide-sidebar',
  hideSearch: 'ysb-hide-search',
  hideRecommendations: 'ysb-hide-recommendations',
  hideSubscriptions: 'ysb-hide-subscriptions',
  hideTabs: 'ysb-hide-tabs'
};

function applySettings(settings) {
  const mergedSettings = { ...DEFAULT_SETTINGS, ...settings };

  Object.entries(CLASS_MAP).forEach(([key, className]) => {
    if (mergedSettings.enabled && mergedSettings[key]) {
      document.body.classList.add(className);
    } else {
      document.body.classList.remove(className);
    }
  });
}

function init() {
  chrome.storage.sync.get(DEFAULT_SETTINGS, (settings) => {
    if (document.body) {
      applySettings(settings);
    } else {
      document.addEventListener('DOMContentLoaded', () => {
        applySettings(settings);
      });
    }
  });
}

// Listen for settings changes
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === 'sync') {
    chrome.storage.sync.get(DEFAULT_SETTINGS, applySettings);
  }
});

// Initialize
init();

// Re-apply on body available (for SPA navigation)
if (document.body) {
  chrome.storage.sync.get(DEFAULT_SETTINGS, applySettings);
} else {
  const observer = new MutationObserver((mutations, obs) => {
    if (document.body) {
      chrome.storage.sync.get(DEFAULT_SETTINGS, applySettings);
      obs.disconnect();
    }
  });
  observer.observe(document.documentElement, { childList: true });
}

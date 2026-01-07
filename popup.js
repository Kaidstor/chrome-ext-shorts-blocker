// YouTube Shorts Blocker - Popup Script

const DEFAULT_SETTINGS = {
  enabled: true,
  hideHome: true,
  hideSidebar: true,
  hideSearch: true,
  hideRecommendations: true,
  hideSubscriptions: true,
  hideTabs: true
};

const SETTING_KEYS = [
  'enabled',
  'hideHome',
  'hideSidebar',
  'hideSearch',
  'hideRecommendations',
  'hideSubscriptions',
  'hideTabs'
];

function updateStatus(enabled) {
  const status = document.getElementById('status');
  const settings = document.getElementById('settings');

  if (enabled) {
    status.textContent = 'Shorts скрыты';
    status.className = 'status active';
    settings.classList.remove('disabled');
  } else {
    status.textContent = 'Расширение отключено';
    status.className = 'status inactive';
    settings.classList.add('disabled');
  }
}

function loadSettings() {
  chrome.storage.sync.get(DEFAULT_SETTINGS, (settings) => {
    SETTING_KEYS.forEach(key => {
      const checkbox = document.getElementById(key);
      if (checkbox) {
        checkbox.checked = settings[key];
      }
    });
    updateStatus(settings.enabled);
  });
}

function saveSetting(key, value) {
  chrome.storage.sync.set({ [key]: value }, () => {
    if (key === 'enabled') {
      updateStatus(value);
    }
  });
}

function init() {
  loadSettings();

  SETTING_KEYS.forEach(key => {
    const checkbox = document.getElementById(key);
    if (checkbox) {
      checkbox.addEventListener('change', (e) => {
        saveSetting(key, e.target.checked);
      });
    }
  });
}

document.addEventListener('DOMContentLoaded', init);

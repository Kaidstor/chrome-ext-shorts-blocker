# YouTube Shorts Blocker

<img width="288" height="424" alt="image" src="https://github.com/user-attachments/assets/0d9f972e-7d63-4adc-96b6-9bc51c5b6db3" />

A browser extension that hides YouTube Shorts from your feed. Works with Chrome, Arc, Brave, Edge, and other Chromium-based browsers.

## Features

- Hide Shorts from the home page
- Hide Shorts from the sidebar menu
- Hide Shorts from search results
- Hide Shorts from recommendations
- Hide Shorts from subscriptions feed
- Hide Shorts tabs on channel pages
- Toggle individual settings via popup menu
- Master switch to enable/disable all blocking
- Settings sync across devices
- Instant apply without page reload

## Installation

### From source (Developer mode)

1. Download or clone this repository
2. Open your browser's extensions page:
   - Chrome: `chrome://extensions`
   - Arc: `arc://extensions`
   - Brave: `brave://extensions`
   - Edge: `edge://extensions`
3. Enable **Developer mode**
4. Click **Load unpacked**
5. Select the extension folder

## Usage

Click the extension icon in your toolbar to open the settings popup:

- **Main toggle** (top right) — enable/disable all blocking
- **Individual checkboxes** — control where Shorts are hidden:
  - Home page
  - Sidebar menu
  - Search results
  - Recommendations
  - Subscriptions
  - Channel tabs

Settings are saved automatically and apply instantly.

## Permissions

- `storage` — save your preferences
- `activeTab` — apply styles to YouTube pages
- `host_permissions` for `youtube.com` — inject content scripts

## License

MIT

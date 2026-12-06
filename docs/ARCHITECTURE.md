# CyberScout architecture

The entry point loads the app shell; the shell owns navigation and chat state. Feature screens use shared UI and core browser adapters. Chat can show device coordinates on explicit request. Application assets are cached by the service worker after the first online load. Document blobs remain in IndexedDB. Preferences and other browser records retain their existing keys. AI keys remain in memory only.

Register new modules in `src/app/modules.ts`. Place feature UI and behavior under `src/features/` and reusable browser adapters under `src/core/`.

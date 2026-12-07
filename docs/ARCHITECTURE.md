# CyberScout architecture

The shell owns navigation. Feature screens are lazy loaded; reusable browser adapters live under src/core. Built-in reference modules remain offline-first, documents stay in IndexedDB, preferences retain existing keys and AI keys stay in memory.

Maps is online-only. [Online Maps](MAPS.md) is the canonical map architecture. The service worker caches application and knowledge assets, not external geographic requests, and retires obsolete map downloads and prior shell generations. Register modules in src/app/modules.ts.
